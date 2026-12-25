#!/usr/bin/env python3
"""Generate the 1200x630 Open Graph card for GreenFDE (Pillow, macOS fonts)."""
from PIL import Image, ImageDraw, ImageFont
import os

W, H = 1200, 630
paper = (243, 239, 228)
ink = (20, 37, 30)
green = (12, 100, 75)
deep = (6, 41, 31)
lime = (217, 243, 107)
muted = (89, 102, 94)

img = Image.new("RGB", (W, H), paper)
d = ImageDraw.Draw(img)

# Fine paper dots
for y in range(0, H, 11):
    for x in range(0, W, 11):
        d.ellipse((x, y, x + 1, y + 1), fill=(232, 227, 214))

# Soft highlight glow, upper right
for r in range(240, 80, -20):
    c = (227, 233, 185)
    d.ellipse((W - 60 - r, -230 - r // 3, W + 160 + r, 280 + r // 3), fill=c if r == 240 else None)

# Brand mark + word
d.rounded_rectangle((72, 48, 112, 88), radius=10, fill=green)
d.rectangle((97, 56, 105, 56), fill=lime)
# 'G' mark
try:
    mark_font = ImageFont.truetype("/System/Library/Fonts/NewYork.ttf", 31)
    d.text((80, 49), "N", font=mark_font, fill=paper)
except Exception:
    d.text((80, 52), "N", fill=paper)

brand_font = ImageFont.truetype("/System/Library/Fonts/NewYork.ttf", 34)
d.text((124, 48), "GreenFDE", font=brand_font, fill=ink)

mono = ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", 14)
sans_bold = ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", 17, index=1)
sans = ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", 22, index=0)

# Eyebrow
d.line((72, 129, 98, 129), fill=green, width=1)
d.text((110, 121), "FORWARD-DEPLOYED AI ENGINEERING", font=mono, fill=green)

# Headline
head_font = ImageFont.truetype("/System/Library/Fonts/NewYork.ttf", 82)
head_italic = ImageFont.truetype("/System/Library/Fonts/NewYorkItalic.ttf", 82)
d.text((68, 173), "AI that works", font=head_font, fill=ink)
d.text((68, 258), "where your business", font=head_font, fill=ink)
d.text((68, 343), "actually runs.", font=head_italic, fill=green)

# Bottom line
d.line((72, 489, 688, 489), fill=(190, 185, 172), width=1)
d.text((72, 512), "AI agents  /  Automation  /  Custom software", font=sans, fill=muted)
d.text((72, 557), "greenfde.com", font=ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", 19), fill=green)

# Right field-card
x0, y0, x1, y1 = 802, 123, 1128, 555
d.rounded_rectangle((x0 + 7, y0 + 8, x1 + 7, y1 + 8), radius=20, fill=(223, 218, 205))
d.rounded_rectangle((x0, y0, x1, y1), radius=20, fill=deep)
# grid
for gx in range(x0 + 20, x1, 28):
    d.line((gx, y0 + 1, gx, y1 - 1), fill=(14, 60, 46), width=1)
for gy in range(y0 + 22, y1, 28):
    d.line((x0 + 1, gy, x1 - 1, gy), fill=(14, 60, 46), width=1)

card = ImageDraw.Draw(img)
card.text((x0 + 22, y0 + 20), "FIELD LOG", font=mono, fill=(154, 174, 158))
card.text((x1 - 145, y0 + 20), "WF-01 / 5 DAYS", font=mono, fill=(154, 174, 158))
card.line((x0 + 22, y0 + 46, x1 - 22, y0 + 46), fill=(41, 85, 66), width=1)
# status pill
card.rounded_rectangle((x0 + 22, y0 + 62, x0 + 154, y0 + 88), radius=12, fill=(22, 72, 49), outline=(94, 122, 58))
card.ellipse((x0 + 31, y0 + 71, x0 + 38, y0 + 78), fill=lime)
card.text((x0 + 46, y0 + 67), "IN PRODUCTION", font=ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", 11), fill=lime)

rows = [
    ("TUE", "Shadow the team.", "Map the real workflow."),
    ("WED", "Wire the prototype", "to live data."),
    ("THU", "Eval set: 48 cases.", "Failures named."),
    ("FRI", "Decision: ship,", "fix, or stop."),
]
ry = y0 + 108
for day, l1, l2 in rows:
    card.text((x0 + 22, ry), day, font=ImageFont.truetype("/System/Library/Fonts/SFNSMono.ttf", 11), fill=lime)
    card.text((x0 + 63, ry - 3), l1, font=ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", 15, index=0), fill=(232, 237, 222))
    card.text((x0 + 63, ry + 14), l2, font=ImageFont.truetype("/System/Library/Fonts/Avenir Next.ttc", 15, index=0), fill=(191, 208, 191))
    card.line((x0 + 22, ry + 39, x1 - 22, ry + 39), fill=(38, 82, 63), width=1)
    ry += 49

# price stamp
stamp_y = y1 - 77
card.line((x0 + 22, stamp_y - 12, x1 - 22, stamp_y - 12), fill=(48, 91, 71), width=1)
card.text((x0 + 22, stamp_y), "FIXED-SCOPE START", font=mono, fill=(144, 167, 149))
card.text((x0 + 22, stamp_y + 21), "US$490", font=ImageFont.truetype("/System/Library/Fonts/NewYork.ttf", 44), fill=lime)
card.text((x1 - 100, stamp_y + 41), "5 DAYS", font=mono, fill=(232, 237, 222))

img.save(os.path.join(os.path.dirname(__file__), "..", "public", "og.png"), optimize=True)
print("wrote public/og.png")
