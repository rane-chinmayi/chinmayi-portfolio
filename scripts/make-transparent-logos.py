"""Make transparent-background copies of the marquee logos (public/logos/<name>-transparent.png).

Run from the repo root:  python scripts/make-transparent-logos.py
(Pillow, not sharp: sharp is not installed and we add no dependencies.)

Modes: "white" / "black" flood-fill the background colour from the image edge (soft edge,
so anti-aliased pixels fade instead of leaving a halo); white or black areas INSIDE a logo
are kept. "map" keeps only dark or saturated pixels (for a logo over a pale grey map).
`crop` (left, top, right, bottom in source pixels) is applied first. Output is trimmed and
scaled down so the long side is at most `long` px. Originals are untouched.
"""
from collections import deque
from PIL import Image

HARD, SOFT = 18, 60  # distance from the background colour: <=HARD transparent, >=SOFT opaque

# name: (mode, crop or None, long side)
LOGOS = {
    "ypoint-combinator": ("white", None, 160),
    "osu": ("white", None, 160),
    "nsf": ("white", None, 160),
    "osu-innovation-foundation": ("white", None, 160),
    "spit": ("white", None, 160),
    "vjti": ("white", None, 160),
    "mcgm": ("white", (52, 52, 166, 158), 160),       # central emblem only
    "bitgenie": ("white", None, 160),
    "glas": ("black", (0, 0, 447, 285), 160),         # big GLAS letters only
    "iso-osu": ("map", (60, 40, 370, 262), 160),      # the "iSo" mark only
}


def dist_from(bg, p):
    return max(abs(p[0] - bg[0]), abs(p[1] - bg[1]), abs(p[2] - bg[2]))


def flood(im, bg):
    w, h = im.size
    px = im.load()
    seen = [[False] * w for _ in range(h)]
    q = deque()
    for x in range(w):
        q.extend([(x, 0), (x, h - 1)])
    for y in range(h):
        q.extend([(0, y), (w - 1, y)])
    while q:
        x, y = q.popleft()
        if not (0 <= x < w and 0 <= y < h) or seen[y][x]:
            continue
        r, g, b, a = px[x, y]
        d = dist_from(bg, (r, g, b)) if a else 0
        if d >= SOFT:
            continue
        seen[y][x] = True
        alpha = 0 if d <= HARD else int(255 * (d - HARD) / (SOFT - HARD))
        if 0 < alpha < 255:
            # Edge pixel = logo colour blended with the background: take the background
            # back out, so no light (or dark) fringe is left around the logo.
            f = alpha / 255
            r, g, b = (max(0, min(255, round((c - bgc * (1 - f)) / f))) for c, bgc in zip((r, g, b), bg))
        px[x, y] = (r, g, b, min(a, alpha))
        q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])


def map_mode(im):
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            lum = (r + g + b) / 3
            sat = max(r, g, b) - min(r, g, b)
            if sat > 60:                      # orange: keep
                continue
            alpha = 0 if lum >= 190 else (255 if lum <= 140 else int(255 * (190 - lum) / 50))
            px[x, y] = (r, g, b, min(a, alpha))


def apli():
    """Apli AI wordmark: EVERY near-white pixel goes (including the holes in "a" and "p"),
    not just the background. Alpha comes from the red channel (the logo is blue, so red
    carries the contrast) and the colour is flat, so there is no grey fringe.
    Writes apli-transparent.png (the original blue)."""
    src = Image.open("public/logos/apli.png").convert("RGB").crop((0, 0, 200, 131))  # no "An iCIMS company"
    blue = (51, 71, 255)
    alpha = src.getchannel("R").point(lambda r: 0 if r >= 235 else min(255, round(255 * (255 - r) / (255 - blue[0]))))
    box = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
    for suffix, colour in (("", blue),):
        out = Image.new("RGBA", src.size, colour + (0,))
        out.putalpha(alpha)
        out = out.crop(box)
        scale = min(1, 160 / max(out.size))
        out = out.resize((round(out.width * scale), round(out.height * scale)), Image.LANCZOS)
        out.save(f"public/logos/apli{suffix}-transparent.png")
        print("apli" + suffix, "->", out.size)


apli()


def mbf_mark():
    """Maker Bhavan Foundation: just the hexagon "MM" mark (no text), margins trimmed. Kept on its
    white background (the white "MM" letters are part of the mark), for use on a white tile."""
    src = Image.open("public/logos/mbf.png").convert("RGB").crop((0, 0, 290, 330))
    box = src.point(lambda v: 255 if v < 245 else 0).convert("L").getbbox()
    out = src.crop(box)
    out.save("public/logos/mbf-mark.png")
    print("mbf-mark ->", out.size)


mbf_mark()

for name, (mode, crop, long_side) in LOGOS.items():
    try:
        im = Image.open(f"public/logos/{name}.png").convert("RGBA")
    except FileNotFoundError:
        print(name, "SKIPPED (public/logos/%s.png missing)" % name)
        continue
    if crop:
        im = im.crop(crop)
    if mode == "white":
        flood(im, (255, 255, 255))
    elif mode == "black":
        flood(im, (0, 0, 0))
    else:
        map_mode(im)
    box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    out = im.crop(box)
    scale = min(1, long_side / max(out.size))
    if scale < 1:
        out = out.resize((round(out.width * scale), round(out.height * scale)), Image.LANCZOS)
    out.save(f"public/logos/{name}-transparent.png")
    print(name, "->", out.size)
