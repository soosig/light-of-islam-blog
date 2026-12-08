"""Final construction of The Seal identity, as true-curve SVG.

Everything is built in a unit system where the seal has radius 100.
Letterforms come from OFL fonts (Spectral) converted to outlines, so the SVGs
need no fonts installed.
"""
import math, sys
sys.path.insert(0, "/home/user/brand/src")
from typo import shape, text_path, text_geom
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.misc.transform import Transform
from shapely.geometry import LineString

SEMI = ("Spectral-SemiBold.ttf", None)
MED = ("Spectral-Medium.ttf", None)

def fmt(v):
    s = f"{v:.2f}".rstrip("0").rstrip(".")
    return "0" if s in ("-0", "") else s

def round_d(d):
    import re
    return re.sub(r"-?\d+\.\d+", lambda m: fmt(float(m.group())), d)

# ---------------------------------------------------------------- primitives
class Art:
    """A list of path items in one coordinate system, with bounds."""
    def __init__(self):
        self.items = []  # (d, role, evenodd)
        self.b = None
    def add(self, d, role, bounds, evenodd=False):
        self.items.append((d, role, evenodd))
        self._grow(bounds)
        return self
    def _grow(self, b):
        if b is None: return
        self.b = b if self.b is None else (min(self.b[0], b[0]), min(self.b[1], b[1]), max(self.b[2], b[2]), max(self.b[3], b[3]))
    def place(self, other, s=1.0, tx=0.0, ty=0.0):
        """Add another Art scaled by s then translated."""
        t = Transform().translate(tx, ty).scale(s)
        for d, role, eo in other.items:
            self.items.append((transform_d(d, t), role, eo))
        ob = other.b
        self._grow((ob[0]*s+tx, ob[1]*s+ty, ob[2]*s+tx, ob[3]*s+ty))
        return self
    @property
    def w(self): return self.b[2] - self.b[0]
    @property
    def h(self): return self.b[3] - self.b[1]
    @property
    def cx(self): return (self.b[0] + self.b[2]) / 2
    @property
    def cy(self): return (self.b[1] + self.b[3]) / 2

def transform_d(d, t):
    """Apply an affine Transform to an absolute path string (M L H V C Q Z, and A for circles)."""
    import re
    toks = re.findall(r"[MLCQZAHV]|-?\d*\.?\d+(?:e-?\d+)?", d)
    out = []; i = 0; cmd = None
    a, b, c, dd, e, f = t
    sx = math.hypot(a, b)
    cur = (0.0, 0.0); start = (0.0, 0.0)
    while i < len(toks):
        tk = toks[i]
        if tk.isalpha():
            cmd = tk; i += 1
            if cmd == "Z":
                out.append("Z"); cur = start; continue
            out.append("L" if cmd in "HV" else cmd)
        if cmd in "MLCQ":
            x = float(toks[i]); y = float(toks[i+1]); i += 2
            cur = (x, y)
            if cmd == "M": start = cur
            X, Y = t.transformPoint(cur); out.append(f"{fmt(X)} {fmt(Y)}")
        elif cmd in "HV":
            v = float(toks[i]); i += 1
            cur = (v, cur[1]) if cmd == "H" else (cur[0], v)
            X, Y = t.transformPoint(cur); out.append(f"{fmt(X)} {fmt(Y)}")
        elif cmd == "A":
            rx, ry, rot, la, sw, x, y = toks[i:i+7]; i += 7
            cur = (float(x), float(y))
            X, Y = t.transformPoint(cur)
            out.append(f"{fmt(float(rx)*sx)} {fmt(float(ry)*sx)} {rot} {la} {sw} {fmt(X)} {fmt(Y)}")
        else:
            raise ValueError(cmd)
    return " ".join(out).replace(" Z", "Z").replace("Z ", "Z")

def circle_d(cx, cy, r):
    return (f"M{fmt(cx-r)} {fmt(cy)}A{fmt(r)} {fmt(r)} 0 1 0 {fmt(cx+r)} {fmt(cy)}"
            f"A{fmt(r)} {fmt(r)} 0 1 0 {fmt(cx-r)} {fmt(cy)}Z")

def ring(art, cx, cy, ro, ri, role="P"):
    art.add(circle_d(cx, cy, ro) + circle_d(cx, cy, ri), role, (cx-ro, cy-ro, cx+ro, cy+ro), evenodd=True)

def star8_d(cx, cy, r):
    """Eight-point star (two overlapping squares): the khatam, literally 'seal'."""
    pts = []
    ri = r * math.cos(math.pi/4) / math.cos(math.pi/8)
    for k in range(16):
        rr = r if k % 2 == 0 else ri
        a = -math.pi/2 + k * math.pi/8
        pts.append((cx + rr*math.cos(a), cy + rr*math.sin(a)))
    return "M" + "L".join(f"{fmt(x)} {fmt(y)}" for x, y in pts) + "Z"

def rhombus_d(cx, cy, w, h):
    return f"M{fmt(cx)} {fmt(cy-h/2)}L{fmt(cx+w/2)} {fmt(cy)}L{fmt(cx)} {fmt(cy+h/2)}L{fmt(cx-w/2)} {fmt(cy)}Z"

def text(art, font, s, size, x, y, tracking=0.0, anchor="start", role="P"):
    f, ax = font
    d, w, bb = text_path(f, s, size, x, y, ax, tracking, anchor=anchor)
    art.add(round_d(d), role, bb)
    return bb

def ring_text(art, font, s, size, r_center, tracking, where="top", role="P"):
    """Set text along a circle centred on the origin. Caps are centred on r_center."""
    f, ax = font
    tt, glyphs, width, sc = shape(f, s, size, ax, tracking)
    gs = tt.getGlyphSet()
    cap = tt["OS/2"].sCapHeight * sc
    width_ink = width  # tracking is only added between glyphs
    pen = SVGPathPen(gs); bp = BoundsPen(gs)
    if where == "top":
        rb = r_center - cap / 2  # baseline radius; letters grow outward
    else:
        rb = r_center + cap / 2  # baseline radius; letters grow inward
    for g, gx, gy in glyphs:
        adv = gs[g].width * sc
        mid = gx + adv / 2 - width_ink / 2
        if where == "top":
            ang = math.degrees(mid / rb)
            t = Transform().rotate(math.radians(ang)).translate(0, -rb).translate(-adv/2, 0).scale(sc, -sc)
        else:
            ang = -math.degrees(mid / rb)
            t = Transform().rotate(math.radians(ang)).translate(0, rb).translate(-adv/2, 0).scale(sc, -sc)
        gs[g].draw(TransformPen(pen, t)); gs[g].draw(TransformPen(bp, t))
    art.add(round_d(pen.getCommands()), role, bp.bounds)
    return math.degrees(width_ink / rb)

def stems_and_bar(font, size):
    """Horizontal extents of H and N stems and the H crossbar's vertical range (for the bridge)."""
    f, ax = font
    gH, _ = text_geom(f, "H", size, 0, 0, ax)
    y = gH.bounds[1] * 0.25
    def segs(g, line):
        inter = g.intersection(line)
        return sorted([s.bounds for s in getattr(inter, "geoms", [inter])], key=lambda b: b[0])
    hs = segs(gH, LineString([(-999, y), (999, y)]))
    cxH = (gH.bounds[0] + gH.bounds[2]) / 2
    bar = segs(gH, LineString([(cxH, -999), (cxH, 999)]))
    return hs, bar[0]

# ---------------------------------------------------------------- the marks
R = 100.0

def hn_letters(art, size, cx=0.0, cy=0.0, tracking=0.03, bridge=False, role="P"):
    """HN set optically centred on (cx, cy); optional crossbar running through to the N."""
    f, ax = SEMI
    d, w, bb = text_path(f, "HN", size, 0, 0, ax, tracking)
    capH = -bb[1]
    x0 = cx - (bb[0] + bb[2]) / 2
    y0 = cy + capH / 2
    art.add(round_d(transform_d(round_d(d), Transform().translate(x0, y0))), role, (bb[0]+x0, bb[1]+y0, bb[2]+x0, bb[3]+y0))
    if bridge:
        hs, bar = stems_and_bar(SEMI, size)
        gN, _ = text_geom(f, "HN", size, 0, 0, ax, tracking)
        y = bb[1] * 0.25
        inter = gN.intersection(LineString([(-999, y), (999, y)]))
        sg = sorted([s.bounds for s in getattr(inter, "geoms", [inter])], key=lambda b: b[0])
        x1 = sg[1][2] - 0.5; x2 = sg[2][0] + 0.5  # H right stem -> N left stem
        y1, y2 = bar[1], bar[3]
        X1, X2, Y1, Y2 = x1+x0, x2+x0, y1+y0, y2+y0
        art.add(f"M{fmt(X1)} {fmt(Y1)}L{fmt(X2)} {fmt(Y1)}L{fmt(X2)} {fmt(Y2)}L{fmt(X1)} {fmt(Y2)}Z", role, (X1, Y1, X2, Y2))
    return capH

def seal(bridge=False, hn_size=60, star_r=4.2, hn_tr=-0.02):
    """Full seal: outer band, ring lettering, hairline inner ring, HN centre."""
    a = Art()
    ring(a, 0, 0, R, R - 6.2)                       # outer band
    ring(a, 0, 0, R - 34.2, R - 35.8)               # inner hairline ring
    band_c = (R - 6.2 + R - 34.2) / 2               # centreline of the lettering band
    ring_text(a, MED, "HAMZA NASIR", 15.2, band_c, 0.34, "top")
    ring_text(a, MED, "WRITINGS & REFLECTIONS", 11.4, band_c, 0.17, "bottom")
    for sx in (-1, 1):                              # eight-point stars (khatam) at 3 and 9 o'clock
        a.add(star8_d(sx * band_c, 0, star_r), "A", (sx*band_c-star_r, -star_r, sx*band_c+star_r, star_r))
    hn_letters(a, hn_size, tracking=hn_tr, bridge=bridge)
    return a

def mono(bridge=False, ring_w=7.5, hn_size=78, hair=False, hn_tr=-0.01):
    """Monogram seal: ring + HN. For favicons, avatars and small sizes."""
    a = Art()
    ring(a, 0, 0, R, R - ring_w)
    if hair: ring(a, 0, 0, R - ring_w - 5, R - ring_w - 6.6)
    hn_letters(a, hn_size, tracking=hn_tr, bridge=bridge)
    return a

def wordmark(name_size=100, gap=0.62, desc_tr=0.24, align="start"):
    a = Art()
    f, ax = SEMI
    d, w, bb = text_path(f, "HAMZA NASIR", name_size, 0, 0, ax, 0.12)
    nw = bb[2] - bb[0]; capH = -bb[1]
    # descriptor: Spectral Medium, size chosen so its ink width matches the name
    fm, axm = MED
    d0, w0, b0 = text_path(fm, "WRITINGS & REFLECTIONS", 10, 0, 0, axm, desc_tr)
    dsz = 10 * nw / (b0[2] - b0[0])
    a.add(round_d(transform_d(round_d(d), Transform().translate(-bb[0], capH))), "P", (0, 0, nw, capH + bb[3]))
    dd, dw, db = text_path(fm, "WRITINGS & REFLECTIONS", dsz, 0, 0, axm, desc_tr)
    dcap = -db[1]
    y = capH + capH * gap + dcap
    a.add(round_d(transform_d(round_d(dd), Transform().translate(-db[0], y))), "P", (0, y - dcap, db[2]-db[0], y + db[3]))
    return a, capH

def name_only(name_size=100):
    a = Art(); f, ax = SEMI
    d, w, bb = text_path(f, "HAMZA NASIR", name_size, 0, 0, ax, 0.12)
    capH = -bb[1]
    a.add(round_d(transform_d(round_d(d), Transform().translate(-bb[0], capH))), "P", (0, 0, bb[2]-bb[0], capH + bb[3]))
    return a, capH

def lockup_horizontal(mark, mark_ratio=1.95, gap_ratio=0.62, rule=True):
    """Seal mark | rule | wordmark. mark height = mark_ratio x wordmark block height."""
    wm, capH = wordmark()
    a = Art()
    s = wm.h * mark_ratio / mark.h
    a.place(mark, s, -mark.b[0]*s, wm.cy - mark.cy*s)
    x = a.b[2] + wm.h * gap_ratio
    if rule:
        rw = 2.2; top = a.b[1] + a.h*0.16; bot = a.b[3] - a.h*0.16
        a.add(f"M{fmt(x)} {fmt(top)}L{fmt(x+rw)} {fmt(top)}L{fmt(x+rw)} {fmt(bot)}L{fmt(x)} {fmt(bot)}Z", "A", (x, top, x+rw, bot))
        x += rw + wm.h * gap_ratio
    a.place(wm, 1, x, 0)
    return a

def lockup_compact(mark, gap_ratio=0.55):
    """Seal mark + name on one line (no descriptor). For tight headers and mobile."""
    nm, capH = name_only()
    a = Art()
    s = capH * 1.9 / mark.h
    a.place(mark, s, -mark.b[0]*s, capH/2 - mark.cy*s)
    a.place(nm, 1, a.b[2] + capH * gap_ratio, 0)
    return a

def lockup_stacked(mark, mark_w_ratio=0.36, gap_ratio=0.5):
    wm, capH = wordmark()
    a = Art()
    s = wm.w * mark_w_ratio / mark.w
    mh = mark.h * s
    a.place(mark, s, wm.w/2 - mark.cx*s, -mh - wm.h*gap_ratio - mark.b[1]*s)
    a.place(wm, 1, 0, 0)
    return a

# ---------------------------------------------------------------- output
def to_svg(art, colors, pad=0.0, title=None, size=None, bg=None, square=False):
    """colors: dict role->hex. Roles: P (primary), A (accent)."""
    x0, y0, x1, y1 = art.b
    if square:
        side = max(x1-x0, y1-y0)
        cx, cy = (x0+x1)/2, (y0+y1)/2
        x0, x1, y0, y1 = cx-side/2, cx+side/2, cy-side/2, cy+side/2
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad
    w, h = x1-x0, y1-y0
    dims = ""
    if size: dims = f' width="{fmt(size)}" height="{fmt(size*h/w)}"'
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{fmt(x0)} {fmt(y0)} {fmt(w)} {fmt(h)}"{dims}>']
    if title: out.append(f"<title>{title}</title>")
    if bg: out.append(f'<rect x="{fmt(x0)}" y="{fmt(y0)}" width="{fmt(w)}" height="{fmt(h)}" fill="{bg}"/>')
    for d, role, eo in art.items:
        c = colors.get(role, colors["P"])
        out.append(f'<path fill="{c}"{" fill-rule=\"evenodd\"" if eo else ""} d="{d}"/>')
    out.append("</svg>")
    return "".join(out)


def mono_small():
    """Small-size cut of the monogram (<= 32px): heavier ring, larger HN."""
    return mono(ring_w=9.5, hn_size=84, hn_tr=-0.02)

def mono_filled():
    """Disc with the monogram knocked out, for favicons and app icons on any background."""
    a = Art()
    a.add(circle_d(0, 0, R), "P", (-R, -R, R, R))
    ring(a, 0, 0, R - 9, R - 14, "K")
    hn_letters(a, 80, tracking=-0.02, role="K")
    return a
