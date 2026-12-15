#!/usr/bin/env python3
"""Generate FreeAtlas OG image (1200x630) and PWA icons (192/512) with PIL.
Usage: python3 scripts/build-images.py"""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
NAVY = (10, 17, 40)
BLUE = (37, 99, 235)
SKY = (96, 165, 250)
WHITE = (255, 255, 255)
MIST = (191, 219, 254)

# Brand plane mark, same geometry as the site favicon (64x64 box).
MARK = [(8, 44), (30, 14), (38, 14), (22, 38), (34, 38), (52, 16), (56, 30), (40, 50), (14, 50)]


def draw_mark(draw, x, y, size, color):
    pts = [(x + px * size / 64, y + py * size / 64) for px, py in MARK]
    draw.polygon(pts, fill=color)


def gradient(w, h, top, bottom):
    img = Image.new("RGB", (w, h), top)
    d = ImageDraw.Draw(img)
    for yy in range(h):
        t = yy / max(h - 1, 1)
        d.line([(0, yy), (w, yy)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return img


def og():
    img = gradient(1200, 630, (10, 17, 40), (18, 48, 110))
    d = ImageDraw.Draw(img, "RGBA")
    # decorative rings, right side
    for r, a in [(330, 26), (250, 36), (175, 48)]:
        d.ellipse([1200 - 300 - r, 315 - r, 1200 - 300 + r, 315 + r], outline=(96, 165, 250, a), width=3)
    # mark tile
    d.rounded_rectangle([828, 190, 1078, 440], radius=56, fill=(255, 255, 255, 16), outline=(96, 165, 250, 90), width=2)
    draw_mark(d, 868, 230, 170, SKY)
    # brand row
    draw_mark(d, 72, 66, 54, SKY)
    d.text((142, 70), "FreeAtlas", font=ImageFont.truetype(BOLD, 46), fill=WHITE)
    d.text((142 + d.textlength("FreeAtlas ", font=ImageFont.truetype(BOLD, 46)), 78),
           "deal", font=ImageFont.truetype(BOLD, 34), fill=SKY)
    # headline
    d.text((72, 190), "Digital Deals,", font=ImageFont.truetype(BOLD, 92), fill=WHITE)
    d.text((72, 292), "Sorted.", font=ImageFont.truetype(BOLD, 92), fill=SKY)
    d.text((74, 420), "3,285 verified free deals, startup credits", font=ImageFont.truetype(REG, 34), fill=MIST)
    d.text((74, 466), "and referral codes for builders.", font=ImageFont.truetype(REG, 34), fill=MIST)
    # pills
    x = 72
    for label in ["Promo Codes", "No Credit Card", "Student Deals"]:
        f = ImageFont.truetype(BOLD, 25)
        w = d.textlength(label, font=f) + 44
        d.rounded_rectangle([x, 536, x + w, 588], radius=26, fill=(37, 99, 235, 255))
        d.text((x + 22, 548), label, font=f, fill=WHITE)
        x += w + 18
    img.save(ROOT / "og.png")
    print("og.png", img.size)


def icon(size):
    img = gradient(size, size, (10, 17, 40), (18, 48, 110)).convert("RGBA")
    d = ImageDraw.Draw(img, "RGBA")
    pad = size * 0.16
    draw_mark(d, pad, pad, size - 2 * pad, SKY)
    img.save(ROOT / f"icon-{size}.png")
    print(f"icon-{size}.png", img.size)


if __name__ == "__main__":
    og()
    icon(192)
    icon(512)
