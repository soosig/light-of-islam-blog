"""Build the brand-assets package for The Seal identity.

usage: python3 export.py OUTDIR [green|navy]
"""
import sys, os, json, io, shutil
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from brand import *
import cairosvg
from PIL import Image

PALETTES = {
    "green": dict(
        primary=("Seal Green", "#143D31"), night=("Night", "#071A13"), ivory=("Ivory", "#F4EFE4"),
        bronze=("Bronze", "#8A5F21"), gilt=("Gilt", "#E4B65C"), charcoal=("Charcoal", "#2B2A27"), paper=("Paper", "#FBFAF7")),
    "navy": dict(
        primary=("Seal Navy", "#1B2A40"), night=("Night", "#141F30"), ivory=("Ivory", "#F4EFE4"),
        bronze=("Bronze", "#A27B42"), gilt=("Gilt", "#D4A965"), charcoal=("Charcoal", "#2B2A27"), paper=("Paper", "#FBFAF7")),
}

def variants(p):
    return {
        "color": {"P": p["primary"][1], "A": p["bronze"][1], "K": p["ivory"][1]},
        "reversed": {"P": p["ivory"][1], "A": p["gilt"][1], "K": p["night"][1]},
        "black": {"P": "#000000", "A": "#000000", "K": "#FFFFFF"},
        "white": {"P": "#FFFFFF", "A": "#FFFFFF", "K": "#000000"},
    }

def marks():
    m = mono()
    return {
        "hn-primary-horizontal": (lockup_horizontal(m), "Primary logo: monogram seal, rule, name and descriptor", [800, 1600, 3200], 0.0),
        "hn-secondary-stacked": (lockup_stacked(m), "Secondary logo: stacked", [600, 1200, 2400], 0.0),
        "hn-secondary-compact": (lockup_compact(m), "Secondary logo: compact, one line", [800, 1600, 3200], 0.0),
        "hn-monogram": (m, "HN monogram seal", [256, 512, 1024, 2048], 0.0),
        "hn-monogram-small": (mono_small(), "HN monogram, small-size cut for 32px and below", [64, 128, 256], 0.0),
        "hn-seal": (seal(), "The Seal: emblem with name and descriptor on the ring", [512, 1024, 2048, 4096], 0.0),
    }

def png(svg_str, path, width=None, height=None):
    cairosvg.svg2png(bytestring=svg_str.encode(), write_to=path, output_width=width, output_height=height)

def tile(art, cols, size, bg=None, inset=0.18, circle=False, radius=0):
    """Square canvas with the art centred, inset as a fraction of the side."""
    side = 1000.0
    s = side * (1 - 2*inset) / max(art.w, art.h)
    a = Art()
    if bg:
        if circle: a.add(circle_d(side/2, side/2, side/2), "BG", (0, 0, side, side))
        else:
            r = radius * side
            a.add(f"M{r} 0H{side-r}A{r} {r} 0 0 1 {side} {r}V{side-r}A{r} {r} 0 0 1 {side-r} {side}H{r}A{r} {r} 0 0 1 0 {side-r}V{r}A{r} {r} 0 0 1 {r} 0Z" if r else f"M0 0H{side}V{side}H0Z", "BG", (0, 0, side, side))
    a.b = (0, 0, side, side)
    a.place(art, s, side/2 - art.cx*s, side/2 - art.cy*s)
    a.b = (0, 0, side, side)
    c = dict(cols); c["BG"] = bg or "none"
    return to_svg(a, c)

def canvas(w, h, bg, placements, extra=""):
    """placements: list of (art, colors, scale, tx, ty)."""
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">',
           f'<rect width="{w}" height="{h}" fill="{bg}"/>']
    for art, cols, s, tx, ty in placements:
        out.append(f"<g transform=\"translate({fmt(tx)} {fmt(ty)}) scale({s:.6f})\">")
        for d, role, eo in art.items:
            out.append(f'<path fill="{cols.get(role, cols["P"])}"{" fill-rule=\"evenodd\"" if eo else ""} d="{d}"/>')
        out.append("</g>")
    out.append(extra)
    out.append("</svg>")
    return "".join(out)

def fit(art, box_w, box_h, x, y, align="center"):
    """Scale + translate to fit art into a box; returns (s, tx, ty)."""
    s = min(box_w / art.w, box_h / art.h)
    if align == "center":
        tx = x + (box_w - art.w*s)/2 - art.b[0]*s
    elif align == "left":
        tx = x - art.b[0]*s
    ty = y + (box_h - art.h*s)/2 - art.b[1]*s
    return s, tx, ty

def build(out, pal_name="green"):
    p = PALETTES[pal_name]
    V = variants(p)
    M = marks()
    for d in ("svg", "png", "favicon", "social", "templates", "palette", "source"):
        os.makedirs(os.path.join(out, d), exist_ok=True)
    index = []
    # ---- logos: SVG + transparent PNG in every variant
    for name, (art, desc, widths, pad) in M.items():
        for vn, cols in V.items():
            svg_s = to_svg(art, cols, pad=pad, title=f"Hamza Nasir | {desc} ({vn})")
            fn = f"{name}-{vn}"
            open(os.path.join(out, "svg", fn + ".svg"), "w").write(svg_s)
            for w in widths:
                png(svg_s, os.path.join(out, "png", f"{fn}-{w}w.png"), width=w)
        index.append((name, desc))
    # ---- favicons
    fav = os.path.join(out, "favicon")
    small_cols = V["color"]
    filled = mono_filled()
    fsvg = tile(filled, V["color"], 64, inset=0.02)
    # favicon.svg: disc version works on light and dark tab bars
    open(os.path.join(fav, "favicon.svg"), "w").write(fsvg)
    for px in (16, 32, 48, 64, 96, 128, 256):
        png(fsvg, os.path.join(fav, f"favicon-{px}.png"), width=px, height=px)
    imgs = [Image.open(os.path.join(fav, f"favicon-{px}.png")) for px in (16, 32, 48)]
    imgs[2].save(os.path.join(fav, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)], append_images=imgs[:2])
    app = tile(mono_small(), V["reversed"], 180, bg=p["primary"][1], inset=0.17)
    png(app, os.path.join(fav, "apple-touch-icon.png"), 180, 180)
    for px in (192, 512):
        png(app, os.path.join(fav, f"icon-{px}.png"), px, px)
    mask = tile(mono(), V["reversed"], 512, bg=p["primary"][1], inset=0.26)
    png(mask, os.path.join(fav, "icon-maskable-512.png"), 512, 512)
    open(os.path.join(fav, "site.webmanifest"), "w").write(json.dumps({
        "name": "Hamza Nasir | Writings & Reflections", "short_name": "Hamza Nasir",
        "icons": [{"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
                  {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
                  {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
        "theme_color": p["primary"][1], "background_color": p["paper"][1], "display": "standalone"}, indent=2))
    # ---- social
    soc = os.path.join(out, "social")
    for nm, art, ins in (("avatar-monogram", mono(), 0.25), ("avatar-seal", seal(), 0.17)):
        s_ = tile(art, V["reversed"], 800, bg=p["primary"][1], inset=ins)
        open(os.path.join(soc, nm + ".svg"), "w").write(s_)
        png(s_, os.path.join(soc, nm + "-800.png"), 800, 800)
        s2 = tile(art, V["color"], 800, bg=p["ivory"][1], inset=ins)
        png(s2, os.path.join(soc, nm + "-light-800.png"), 800, 800)
    # YouTube banner 2560x1440, logo inside the 1546x423 safe area
    hz = lockup_horizontal(mono())
    s_, tx, ty = fit(hz, 1240, 300, 660, 570)
    star_line = ""
    banner = canvas(2560, 1440, p["night"][1], [(hz, V["reversed"], s_, tx, ty)])
    open(os.path.join(soc, "youtube-banner-2560x1440.svg"), "w").write(banner)
    png(banner, os.path.join(soc, "youtube-banner-2560x1440.png"), 2560, 1440)
    # Open Graph / link preview 1200x630
    s_, tx, ty = fit(hz, 700, 120, 96, 120, "left")
    og = canvas(1200, 630, p["paper"][1], [(hz, V["color"], s_, tx, ty)],
                f'<rect x="0" y="0" width="1200" height="10" fill="{p["primary"][1]}"/>'
                f'<rect x="96" y="318" width="120" height="3" fill="{p["bronze"][1]}"/>'
                f'<text x="96" y="400" font-family="Spectral, Georgia, serif" font-style="italic" font-size="38" fill="{p["charcoal"][1]}">Essays, research and talks on faith, modernity</text>'
                f'<text x="96" y="452" font-family="Spectral, Georgia, serif" font-style="italic" font-size="38" fill="{p["charcoal"][1]}">and the questions of our time.</text>')
    open(os.path.join(soc, "og-image-1200x630.svg"), "w").write(og)
    png(og, os.path.join(soc, "og-image-1200x630.png"), 1200, 630)
    # ---- templates (editable SVG; text uses Spectral, install it to edit)
    tpl = os.path.join(out, "templates")
    sl = seal(); mn = mono(); st = lockup_stacked(mn); cp = lockup_compact(mn)
    F = "font-family=\"Spectral, Georgia, serif\""
    def T(x, y, size, txt, fill, weight=500, anchor="start", ls=0, italic=False):
        return (f'<text x="{x}" y="{y}" {F} font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"'
                f'{f" letter-spacing=\"{ls}\"" if ls else ""}{" font-style=\"italic\"" if italic else ""}>{txt}</text>')
    # YouTube thumbnail 1280x720
    s1, x1, y1 = fit(sl, 96, 96, 1140, 590)
    thumb = canvas(1280, 720, p["night"][1], [(sl, V["reversed"], s1, x1, y1)],
        f'<rect x="80" y="300" width="90" height="3" fill="{p["gilt"][1]}"/>'
        + T(80, 270, 30, "SERIES OR TOPIC", p["gilt"][1], 500, ls=6)
        + T(80, 400, 84, "Video title goes here", p["ivory"][1], 600)
        + T(80, 490, 84, "on two lines", p["ivory"][1], 600))
    open(os.path.join(tpl, "youtube-thumbnail-1280x720.svg"), "w").write(thumb)
    png(thumb, os.path.join(tpl, "youtube-thumbnail-1280x720.png"))
    # Instagram / X square post 1080x1080
    s1, x1, y1 = fit(cp, 360, 48, 360, 940)
    post = canvas(1080, 1080, p["ivory"][1], [(cp, V["color"], s1, x1, y1)],
        f'<rect x="490" y="250" width="100" height="2" fill="{p["bronze"][1]}"/>'
        + T(540, 400, 54, "“A short quotation or", p["primary"][1], 500, "middle", italic=True)
        + T(540, 470, 54, "reflection set here,", p["primary"][1], 500, "middle", italic=True)
        + T(540, 540, 54, "in three lines.”", p["primary"][1], 500, "middle", italic=True)
        + T(540, 640, 22, "SOURCE OR ESSAY TITLE", p["bronze"][1], 500, "middle", ls=5))
    open(os.path.join(tpl, "social-post-1080x1080.svg"), "w").write(post)
    png(post, os.path.join(tpl, "social-post-1080x1080.png"))
    # Article / essay cover 1600x900
    s1, x1, y1 = fit(sl, 150, 150, 1360, 660)
    cover = canvas(1600, 900, p["primary"][1], [(sl, V["reversed"], s1, x1, y1)],
        T(110, 230, 26, "ESSAY", p["gilt"][1], 500, ls=7)
        + f'<rect x="110" y="262" width="110" height="3" fill="{p["gilt"][1]}"/>'
        + T(110, 390, 96, "Essay title in", p["ivory"][1], 600)
        + T(110, 500, 96, "two lines", p["ivory"][1], 600)
        + T(110, 600, 34, "A one-line subtitle or standfirst", p["ivory"][1], 400, italic=True))
    open(os.path.join(tpl, "article-cover-1600x900.svg"), "w").write(cover)
    png(cover, os.path.join(tpl, "article-cover-1600x900.png"))
    # Presentation title slide 1920x1080
    s1, x1, y1 = fit(hz, 560, 120, 140, 110, "left")
    slide = canvas(1920, 1080, p["paper"][1], [(hz, V["color"], s1, x1, y1)],
        f'<rect x="140" y="560" width="140" height="3" fill="{p["bronze"][1]}"/>'
        + T(140, 500, 104, "Presentation title", p["primary"][1], 600)
        + T(140, 650, 40, "Subtitle, venue or date", p["charcoal"][1], 400, italic=True)
        + f'<rect x="0" y="1040" width="1920" height="40" fill="{p["primary"][1]}"/>')
    open(os.path.join(tpl, "presentation-title-1920x1080.svg"), "w").write(slide)
    png(slide, os.path.join(tpl, "presentation-title-1920x1080.png"))
    # PDF report cover, A4 portrait in mm (210x297)
    s1, x1, y1 = fit(sl, 46, 46, 82, 30)
    rep = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">'
           f'<rect width="210" height="297" fill="{p["ivory"][1]}"/>'
           f'<rect x="0" y="0" width="210" height="108" fill="{p["primary"][1]}"/>'
           + canvas_group(sl, V["reversed"], s1, x1, y1)
           + f'<text x="24" y="150" {F} font-size="5" letter-spacing="1.4" fill="{p["bronze"][1]}" font-weight="500">RESEARCH PAPER</text>'
           + f'<rect x="24" y="156" width="26" height="0.8" fill="{p["bronze"][1]}"/>'
           + f'<text x="24" y="178" {F} font-size="13" font-weight="600" fill="{p["primary"][1]}">Report title set</text>'
           + f'<text x="24" y="194" {F} font-size="13" font-weight="600" fill="{p["primary"][1]}">across two lines</text>'
           + f'<text x="24" y="208" {F} font-size="5.5" font-style="italic" fill="{p["charcoal"][1]}">Subtitle or summary line</text>'
           + f'<text x="24" y="276" {F} font-size="4" letter-spacing="1.2" fill="{p["charcoal"][1]}" font-weight="500">HAMZA NASIR · WRITINGS &amp; REFLECTIONS · 2026</text>'
           + "</svg>")
    open(os.path.join(tpl, "report-cover-a4.svg"), "w").write(rep)
    png(rep, os.path.join(tpl, "report-cover-a4.png"), 1240)
    # Letterhead, A4 portrait in mm
    s1, x1, y1 = fit(hz, 70, 16, 20, 16, "left")
    lh = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 297" width="210mm" height="297mm">'
          f'<rect width="210" height="297" fill="#FFFFFF"/>' + canvas_group(hz, V["color"], s1, x1, y1)
          + f'<rect x="20" y="40" width="170" height="0.3" fill="{p["bronze"][1]}"/>'
          + f'<rect x="20" y="279" width="170" height="0.3" fill="{p["bronze"][1]}"/>'
          + f'<text x="20" y="285" {F} font-size="3" letter-spacing="0.6" fill="{p["charcoal"][1]}">[email address]   ·   soosig.github.io/light-of-islam-blog   ·   youtube.com/@hamzanasir3068</text>'
          + "</svg>")
    open(os.path.join(tpl, "letterhead-a4.svg"), "w").write(lh)
    png(lh, os.path.join(tpl, "letterhead-a4.png"), 1240)
    # Business card 85x55mm, front and back (no bleed; add 3mm when sending to a printer)
    s1, x1, y1 = fit(sl, 30, 30, 27.5, 12.5)
    front = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="85mm" height="55mm">'
             f'<rect width="85" height="55" fill="{p["primary"][1]}"/>' + canvas_group(sl, V["reversed"], s1, x1, y1) + "</svg>")
    s2, x2, y2 = fit(cp, 44, 6, 8, 8, "left")
    back = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 55" width="85mm" height="55mm">'
            f'<rect width="85" height="55" fill="{p["ivory"][1]}"/>' + canvas_group(cp, V["color"], s2, x2, y2)
            + f'<rect x="8" y="22" width="10" height="0.35" fill="{p["bronze"][1]}"/>'
            + f'<text x="8" y="30" {F} font-size="3.6" font-weight="600" fill="{p["primary"][1]}">Hamza Nasir</text>'
            + f'<text x="8" y="34.5" {F} font-size="2.4" font-style="italic" fill="{p["charcoal"][1]}">Writer and independent researcher</text>'
            + f'<text x="8" y="43" {F} font-size="2.2" fill="{p["charcoal"][1]}">[email address]</text>'
            + f'<text x="8" y="46.5" {F} font-size="2.2" fill="{p["charcoal"][1]}">soosig.github.io/light-of-islam-blog</text>'
            + "</svg>")
    open(os.path.join(tpl, "business-card-front-85x55.svg"), "w").write(front)
    open(os.path.join(tpl, "business-card-back-85x55.svg"), "w").write(back)
    png(front, os.path.join(tpl, "business-card-front-85x55.png"), 1004)
    png(back, os.path.join(tpl, "business-card-back-85x55.png"), 1004)
    # ---- palette
    pal = {k: {"name": n, "hex": h} for k, (n, h) in p.items()}
    open(os.path.join(out, "palette", "palette.json"), "w").write(json.dumps(pal, indent=2))
    css = ":root {\n" + "".join(f"  --hn-{k}: {h};\n" for k, (n, h) in p.items()) + "}\n"
    open(os.path.join(out, "palette", "palette.css"), "w").write(css)
    sw = "".join(f'<rect x="{i*200}" y="0" width="200" height="200" fill="{h}"/><text x="{i*200+16}" y="236" font-family="Spectral, serif" font-size="20" font-weight="600" fill="#2B2A27">{n}</text><text x="{i*200+16}" y="264" font-family="monospace" font-size="16" fill="#555">{h}</text>' for i, (k, (n, h)) in enumerate(p.items()))
    palsvg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {len(p)*200} 290" width="{len(p)*200}" height="290"><rect width="100%" height="100%" fill="#fff"/>{sw}</svg>'
    open(os.path.join(out, "palette", "palette.svg"), "w").write(palsvg)
    png(palsvg, os.path.join(out, "palette", "palette.png"))
    # ---- source: generator scripts and the OFL fonts they outline
    src = os.path.join(out, "source")
    os.makedirs(os.path.join(src, "fonts"), exist_ok=True)
    here = os.path.dirname(os.path.abspath(__file__))
    import typo
    for f in ("brand.py", "typo.py", "export.py", "make_logo_tsx.py"):
        if os.path.abspath(os.path.join(here, f)) != os.path.abspath(os.path.join(src, f)):
            shutil.copy(os.path.join(here, f), os.path.join(src, f))
    for f in ("Spectral-Regular.ttf", "Spectral-Italic.ttf", "Spectral-Medium.ttf", "Spectral-MediumItalic.ttf",
              "Spectral-SemiBold.ttf", "Spectral-SemiBoldItalic.ttf", "OFL-Spectral.txt"):
        a, b = os.path.join(typo.FONTS, f), os.path.join(src, "fonts", f)
        if os.path.exists(a) and os.path.abspath(a) != os.path.abspath(b):
            shutil.copy(a, b)
    return index

def canvas_group(art, cols, s, tx, ty):
    out = [f'<g transform="translate({fmt(tx)} {fmt(ty)}) scale({s:.6f})">']
    for d, role, eo in art.items:
        out.append(f'<path fill="{cols.get(role, cols["P"])}"{" fill-rule=\"evenodd\"" if eo else ""} d="{d}"/>')
    out.append("</g>")
    return "".join(out)

if __name__ == "__main__":
    out = sys.argv[1]; pal = sys.argv[2] if len(sys.argv) > 2 else "green"
    build(out, pal)
    print("built", out, pal)
