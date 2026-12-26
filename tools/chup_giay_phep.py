"""Chụp lại các trang giấy phép trong data/giay-phep.json làm bằng chứng.

Chạy tất cả:      python3 tools/chup_giay_phep.py
Chạy vài trang:   python3 tools/chup_giay_phep.py nasa-hinh-anh eso
Cần: pip install playwright pillow && playwright install chromium

Mỗi ảnh có dải ghi địa chỉ và giờ chụp ở trên cùng. Trang nào từ chối thì ghi lỗi, không tìm cách vượt chặn.
"""
import hashlib, io, json, sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright

GOC = Path(__file__).resolve().parent.parent
RA = GOC / "docs/giay-phep"
RA.mkdir(parents=True, exist_ok=True)
CAO_TOI_DA = 5200


def phong(co):
    for p in ("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "C:/Windows/Fonts/arial.ttf"):
        if Path(p).exists():
            return ImageFont.truetype(p, co)
    return ImageFont.load_default()


def main():
    danh_sach = json.loads((GOC / "data/giay-phep.json").read_text(encoding="utf-8"))
    kq_file = RA / "bang-chung.json"
    kq = json.loads(kq_file.read_text(encoding="utf-8")) if kq_file.exists() else {}
    chon = set(sys.argv[1:])
    with sync_playwright() as p:
        b = p.chromium.launch()
        for m in danh_sach["muc"]:
            if not m.get("trang") or (chon and m["ma"] not in chon):
                continue
            gio = datetime.now(timezone(timedelta(hours=7)))
            tr = b.new_page(viewport={"width": 1200, "height": 1000}, locale="en-US")
            try:
                r = tr.goto(m["trang"], wait_until="domcontentloaded", timeout=60000)
                tr.wait_for_timeout(3500)
                if r is None or r.status >= 400:
                    raise RuntimeError(f"trang trả mã {r.status if r else '?'}")
                cao = min(CAO_TOI_DA, tr.evaluate("document.documentElement.scrollHeight"))
                tr.set_viewport_size({"width": 1200, "height": max(1000, cao)})
                tr.wait_for_timeout(1500)
                anh = Image.open(io.BytesIO(tr.screenshot())).convert("RGB")
                to = Image.new("RGB", (anh.width, anh.height + 74), "#101826")
                ve = ImageDraw.Draw(to)
                ve.text((16, 10), tr.url[:120], fill="white", font=phong(19))
                ve.text((16, 42), "Chụp lúc " + gio.strftime("%H:%M ngày %d/%m/%Y (giờ Việt Nam)"), fill="#9fd0ff", font=phong(18))
                to.paste(anh, (0, 74))
                f = RA / f"{m['ma']}.jpg"
                to.save(f, quality=72, optimize=True)
                kq[m["ma"]] = {"trang": tr.url, "chup_luc": gio.isoformat(timespec="seconds"), "tep": f.name,
                               "sha256": hashlib.sha256(f.read_bytes()).hexdigest()}
                print("ĐƯỢC ", m["ma"], to.size, f.stat().st_size // 1024, "KB")
            except Exception as e:
                kq.setdefault(m["ma"], {"trang": m["trang"], "loi": str(e).split("\n")[0][:160], "thu_luc": gio.isoformat(timespec="seconds")})
                print("KHÔNG", m["ma"], str(e).split("\n")[0][:120])
            finally:
                tr.close()
        b.close()
    kq_file.write_text(json.dumps(kq, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
