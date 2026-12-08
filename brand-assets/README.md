# Hamza Nasir · Writings & Reflections: brand assets

This folder holds the identity for Hamza Nasir: **The Seal**. The full guidelines are in
[`guidelines/hamza-nasir-brand-guidelines.pdf`](guidelines/hamza-nasir-brand-guidelines.pdf), with each page also saved as a PNG. This file is the short version.

## The idea

Scholars once closed their manuscripts with a personal seal, a *khātam*. This is a modern author's seal: the name and the descriptor
*Writings & Reflections* run around a ring, with the initials HN at the centre. The two eight-pointed stars on the ring are the only
ornament in the system. In Islamic geometric art that star is itself called the *khātam*, the seal.

## Logo system

| | File | Use |
|---|---|---|
| A · Primary | `svg/hn-primary-horizontal-*.svg` | Website header, official documents, title pages |
| B · Secondary, stacked | `svg/hn-secondary-stacked-*.svg` | Covers, posters, centred layouts |
| B · Secondary, compact | `svg/hn-secondary-compact-*.svg` | Narrow headers, mobile, document footers |
| C · Monogram | `svg/hn-monogram-*.svg` | Avatars, stamps, small spaces (33 px and up) |
| C · Monogram, small cut | `svg/hn-monogram-small-*.svg` | 16 to 32 px: heavier ring, larger letters |
| D · The Seal (emblem) | `svg/hn-seal-*.svg` | Standalone mark for book spines, merchandise, end cards and covers (96 px and up) |

Every logo comes in four versions:

- `-color` goes on light grounds.
- `-reversed` goes on dark grounds.
- `-black` and `-white` are for one-colour use.

Transparent PNGs are in `png/`, where the number before `w` is the width in pixels.

**Clear space:** keep a quarter of the seal's diameter clear on every side.

**Minimum sizes:**

| Logo | Screen | Print |
|---|---|---|
| Primary | 160 px | 40 mm |
| Compact | 130 px | 32 mm |
| Stacked | 110 px | 28 mm |
| Seal | 96 px | 25 mm |

Don't stretch, rotate, recolour, outline or add effects to the logo. Don't reset the lettering in another typeface, and always start from these files.

## Colour

| Name | HEX | Use |
|---|---|---|
| Seal Green | `#143D31` | Primary brand colour; the logo on light |
| Night | `#071A13` | Deep backgrounds: footer, banners, thumbnails |
| Ivory | `#F4EFE4` | Paper; the logo on dark |
| Bronze | `#8A5F21` | Accent on light (stars, rules, small labels) |
| Gilt | `#E4B65C` | Accent on dark |
| Charcoal | `#2B2A27` | Body text in print |
| Paper | `#FBFAF7` | Website page background |

These are the website's own colours. The palette is also in `palette/palette.css` and `palette/palette.json`. Proof the greens and the bronze on paper before printing.

## Typography

| Typeface | Use |
|---|---|
| Spectral SemiBold | The name, headlines, book and essay titles |
| Spectral Medium | Descriptors and labels in tracked capitals |
| Source Serif 4 | Long-form body text |
| Inter | Interface text, navigation and captions |
| Amiri | Arabic |

All are free under the SIL Open Font License. The Spectral files are included in `source/fonts`.

## Files

- `favicon/`: favicon.svg, favicon.ico (16/32/48), PNGs from 16 to 256 px, apple-touch-icon, Android icons and site.webmanifest.
- `social/`:
  - profile pictures, 800 × 800, in two styles: the monogram and the full seal, each on green and on ivory;
  - YouTube banner, 2560 × 1440, with the logo inside the safe area;
  - link-preview image, 1200 × 630.
- `templates/`: editable SVG layouts for a YouTube thumbnail, a social post, an article cover, a presentation title slide, a report cover, a letterhead and a business card (front and back). Their text is live Spectral: install the fonts from `source/fonts` to edit them.
- `source/`: the Python scripts that draw every file from exact geometry. Rebuild with:

  ```sh
  pip install fonttools uharfbuzz shapely cairosvg pillow
  HN_FONTS=source/fonts python3 source/export.py OUTDIR
  ```

  Running it on a copy of this folder is safest. A rebuild writes logos and PNGs only. The guidelines PDF was made separately.
