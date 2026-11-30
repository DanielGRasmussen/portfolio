"""Regenerates src/assets/images/og-image.jpg (the 1200x630 social share card).

Needs Pillow (pip install pillow). Run from the repo root:
    python scripts/make-og-image.py

Uses the self-hosted Titillium Web fonts in src/fonts and the profile photo in
src/assets/images/profile.webp, so updating the photo and re-running this keeps
the share card in sync.
"""
from PIL import Image, ImageDraw, ImageFont

W, H = 1200, 630
FONT = "src/fonts/titillium-web-latin-%s-normal.woff2"
PROFILE = "src/assets/images/profile.webp"
OUT = "src/assets/images/og-image.jpg"

# Diagonal gradient from the site's primary blue to a darker navy
start, end = (29, 85, 135), (15, 45, 69)
card = Image.new("RGB", (W, H))
px = card.load()
for y in range(H):
    for x in range(W):
        t = x / W * 0.6 + y / H * 0.4
        px[x, y] = tuple(round(start[i] + (end[i] - start[i]) * t) for i in range(3))

draw = ImageDraw.Draw(card)
bold, regular = ImageFont.truetype(FONT % "700", 80), ImageFont.truetype(FONT % "400", 42)
small = ImageFont.truetype(FONT % "400", 32)
draw.text((80, 200), "Daniel Rasmussen", font=bold, fill=(244, 244, 244))
draw.text((82, 314), "Software Engineer", font=regular, fill=(160, 197, 243))
draw.text((82, 368), "Full-stack web development", font=regular, fill=(234, 242, 251))
draw.rectangle((82, 470, 142, 476), fill=(255, 107, 107))
draw.text((82, 496), "danielgrasmussen.com", font=small, fill=(234, 242, 251))

# Circular profile photo with a light ring
size, ring = 320, 344
photo = Image.open(PROFILE).convert("RGB").resize((size, size), Image.LANCZOS)
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
badge = Image.new("RGBA", (ring, ring), (0, 0, 0, 0))
ImageDraw.Draw(badge).ellipse((0, 0, ring - 1, ring - 1), fill=(160, 197, 243, 255))
x0, y0 = 810, (H - ring) // 2
card.paste(badge, (x0, y0), badge)
card.paste(photo, (x0 + 12, y0 + 12), mask)

card.save(OUT, quality=85, optimize=True)
print("wrote", OUT)
