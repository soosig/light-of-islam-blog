"""Text -> SVG outline paths using HarfBuzz shaping + fontTools outlines."""
import os, functools
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

FONTS = os.environ.get("HN_FONTS", "/home/user/brand/fonts")

@functools.lru_cache(None)
def load(fname, axes=None):
    path = os.path.join(FONTS, fname)
    tt = TTFont(path)
    ax = dict(axes or ())
    if "fvar" in tt:
        tt = instancer.instantiateVariableFont(tt, ax or {a.axisTag: a.defaultValue for a in tt["fvar"].axes}, inplace=False)
    blob = hb.Blob.from_file_path(path)
    face = hb.Face(blob)
    font = hb.Font(face)
    if ax:
        font.set_variations(ax)
    return tt, font

def shape(fname, text, size, axes=None, tracking=0.0, features=None):
    """Return list of (glyphname, x) and total advance in px. tracking in em."""
    tt, font = load(fname, tuple(sorted((axes or {}).items())))
    upem = tt["head"].unitsPerEm
    buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
    hb.shape(font, buf, features or {"kern": True, "liga": True})
    order = tt.getGlyphOrder()
    s = size / upem
    x = 0.0; out = []
    n = len(buf.glyph_infos)
    for i, (info, pos) in enumerate(zip(buf.glyph_infos, buf.glyph_positions)):
        out.append((order[info.codepoint], x + pos.x_offset * s, pos.y_offset * s))
        x += pos.x_advance * s
        if i < n - 1:
            x += tracking * size
    return tt, out, x, s

def text_path(fname, text, size, x0=0, y0=0, axes=None, tracking=0.0, features=None, anchor="start"):
    """Return (d, width, bbox) for text with baseline at y0."""
    tt, glyphs, width, s = shape(fname, text, size, axes, tracking, features)
    if anchor == "middle": x0 -= width / 2
    elif anchor == "end": x0 -= width
    gs = tt.getGlyphSet()
    pen = SVGPathPen(gs)
    bp = BoundsPen(gs)
    for g, gx, gy in glyphs:
        t = (s, 0, 0, -s, x0 + gx, y0 - gy)
        gs[g].draw(TransformPen(pen, t))
        gs[g].draw(TransformPen(bp, t))
    return pen.getCommands(), width, bp.bounds

def metrics(fname, axes=None):
    tt, _ = load(fname, tuple(sorted((axes or {}).items())))
    os2 = tt["OS/2"]; upem = tt["head"].unitsPerEm
    return dict(cap=getattr(os2, "sCapHeight", 0) / upem, x=getattr(os2, "sxHeight", 0) / upem)

def glyph_list(fname, text, size, axes=None, tracking=0.0):
    """Per-glyph (d at origin baseline, x, advance)."""
    tt, glyphs, width, s = shape(fname, text, size, axes, tracking)
    gs = tt.getGlyphSet()
    res = []
    for g, gx, gy in glyphs:
        pen = SVGPathPen(gs)
        gs[g].draw(TransformPen(pen, (s, 0, 0, -s, 0, -gy)))
        res.append((pen.getCommands(), gx, gs[g].width * s))
    return res, width

def glyph_outline(fname, ch, size, axes=None):
    """Single glyph path at origin baseline plus bounds."""
    d, w, b = text_path(fname, ch, size, 0, 0, axes)
    return d, w, b

from fontTools.pens.basePen import BasePen
from shapely.geometry import Polygon as _Poly
from shapely import affinity as _aff

class FlattenPen(BasePen):
    def __init__(self, gs, steps=24):
        super().__init__(gs); self.contours = []; self.cur = []; self.steps = steps
    def _moveTo(self, p): self.cur = [p]
    def _lineTo(self, p): self.cur.append(p)
    def _curveToOne(self, p1, p2, p3):
        p0 = self.cur[-1]
        for i in range(1, self.steps + 1):
            t = i / self.steps; u = 1 - t
            self.cur.append((u**3*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t**3*p3[0], u**3*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t**3*p3[1]))
    def _qCurveToOne(self, p1, p2):
        p0 = self.cur[-1]
        for i in range(1, self.steps + 1):
            t = i / self.steps; u = 1 - t
            self.cur.append((u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0], u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]))
    def _closePath(self):
        if len(self.cur) > 2: self.contours.append(self.cur)
        self.cur = []
    _endPath = _closePath

def text_geom(fname, text, size, x0=0, y0=0, axes=None, tracking=0.0, anchor="start"):
    """Text as a shapely geometry (y down, baseline y0)."""
    tt, glyphs, width, s = shape(fname, text, size, axes, tracking)
    if anchor == "middle": x0 -= width / 2
    elif anchor == "end": x0 -= width
    gs = tt.getGlyphSet()
    geom = None
    for g, gx, gy in glyphs:
        fp = FlattenPen(gs)
        gs[g].draw(TransformPen(fp, (s, 0, 0, -s, x0 + gx, y0 - gy)))
        gg = None
        def _area(c):
            return sum(c[i][0]*c[(i+1)%len(c)][1]-c[(i+1)%len(c)][0]*c[i][1] for i in range(len(c)))/2
        cs = [(c, _area(c)) for c in fp.contours if len(c) > 2]
        if cs:
            ref = max(cs, key=lambda t: abs(t[1]))[1]
            pos = [_Poly(c).buffer(0) for c, a in cs if a * ref > 0]
            neg = [_Poly(c).buffer(0) for c, a in cs if a * ref <= 0]
            from shapely.ops import unary_union as _uu
            gg = _uu(pos)
            if neg: gg = gg.difference(_uu(neg))
        if gg is not None:
            geom = gg if geom is None else geom.union(gg)
    return geom, width
