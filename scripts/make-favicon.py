"""Regenerate the site icons from public/profile-avatar.jpg.

Run from the repo root:  python scripts/make-favicon.py
(Pillow, not sharp: sharp is not installed and we add no dependencies.)

Writes app/icon.png (512, transparent corners), app/apple-icon.png (180, solid
page background) and app/favicon.ico (16/32/48). Each is a circular crop with an
accent ring. Small sizes crop tighter on the face and use a ring ~6% of the size.
"""
from PIL import Image, ImageDraw

ACCENT = (0x8B, 0x5C, 0xF6)   # --accent
BG = (0x08, 0x08, 0x0B)       # --bg
SRC = "public/profile-avatar.jpg"
FACE = (128, 120)             # face centre in the 256px avatar
SS = 4                        # supersampling for a smooth circle edge


def render(size, crop, ring, background=None):
    """size px icon: photo (square `crop` px box around FACE) in a circle with an accent ring."""
    big = size * SS
    src = Image.open(SRC).convert("RGB")
    cx, cy = FACE
    half = crop / 2
    cy = min(max(cy, half), 256 - half)
    cx = min(max(cx, half), 256 - half)
    photo = src.crop((cx - half, cy - half, cx + half, cy + half))
    inner = big - 2 * round(ring * SS)
    photo = photo.resize((inner, inner), Image.LANCZOS)

    canvas = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    d = ImageDraw.Draw(canvas)
    d.ellipse((0, 0, big - 1, big - 1), fill=ACCENT + (255,))
    off = round(ring * SS)
    mask = Image.new("L", (big, big), 0)
    ImageDraw.Draw(mask).ellipse((off, off, big - off - 1, big - off - 1), fill=255)
    canvas.paste(photo, (off, off), mask.crop((off, off, big - off, big - off)))

    out = canvas.resize((size, size), Image.LANCZOS)
    if background:
        flat = Image.new("RGBA", (size, size), background + (255,))
        flat.alpha_composite(out)
        out = flat
    return out


# Large: roughly the whole avatar. Small: tighter on the face, ring ~2px at 32px.
icon = render(512, crop=236, ring=22)
icon.save("app/icon.png")
render(180, crop=236, ring=8, background=BG).save("app/apple-icon.png")

ico = {16: render(16, crop=150, ring=1.2), 32: render(32, crop=170, ring=2), 48: render(48, crop=190, ring=3)}
ico[48].save("app/favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)],
             append_images=[ico[16], ico[32]])
print("done")
