"""Ghép ảnh xem thử trong out/xem/ thành bảng: python3 tools/bang_anh.py TT [cột] [rộng ô]"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
G = Path(__file__).resolve().parent.parent
ma, cot, w = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 6, int(sys.argv[3]) if len(sys.argv) > 3 else 320
fs = [f for k in ma.split(",") for f in sorted((G / "out/xem").glob(f"{k}*.jpg")) if "bang" not in f.name]
h = w * 9 // 16
b = Image.new("RGB", (cot * w, -(-len(fs) // cot) * h), "#111")
d = ImageDraw.Draw(b)
p = ImageFont.truetype(str(G / "khung/phong-chu/BeVietnamPro-SemiBold.ttf"), 15)
for i, f in enumerate(fs):
    x, y = i % cot * w, i // cot * h
    b.paste(Image.open(f).convert("RGB").resize((w - 2, h - 2), Image.LANCZOS), (x, y))
    d.text((x + 6, y + 3), f.stem, fill="white", font=p, stroke_width=2, stroke_fill="black")
b.save(G / f"out/bang_{ma.replace(',', '_')[:20]}.jpg", quality=88)
print(b.size, len(fs))
