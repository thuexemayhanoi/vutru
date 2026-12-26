"""Sinh lại docs/CHU_DE.md, docs/GIAY_PHEP.md và docs/TAI_SAN.md từ các tệp JSON trong data/. Chạy: python3 tools/tao_tai_lieu.py"""
import json
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
d = json.loads((GOC / "data/chu-de.json").read_text(encoding="utf-8"))
theo_id = {c["id"]: c for c in d["chu_de"]}
ra = [
    "# 100 chủ đề",
    "",
    "> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/chu-de.json`. Muốn sửa chủ đề thì sửa JSON rồi chạy lại lệnh đó.",
    "",
    "**Cách đọc**",
    "",
    "- **Đoán → Lật:** người xem đoán gì, và cú lật ngược của video. Đây là xương sống của kịch bản.",
    "- **Kiến thức:** phần sự thật dùng cho khoảng 20% thời lượng.",
    "- **Mức chắc**, ghi trong ngoặc sau cú lật: *chắc* (có đo đạc hoặc nguồn rõ), *ước tính* (tính ra, có sai số), *giả thuyết* (còn tranh cãi, trong video phải nói rõ).",
    "- **Tất cả là video dài 15–30 phút.** Số phút ghi ở mỗi mục là mục tiêu để lên kế hoạch, co giãn được trong khoảng đó.",
    "- **Sườn 6 chương:** mỗi chương 2,5–4 phút, có một cú lật nhỏ riêng. Được đổi thứ tự hoặc thay chương nếu tra ra chuyện hay hơn.",
    "- **★** là đề tài thế giới đã làm rất nhiều, phải có góc riêng kiểu Việt Nam.",
    "- Mọi con số phải tra lại nguồn gốc trước khi thu giọng, kể cả mục ghi *chắc*.",
    "",
    "## Nên làm trước",
    "",
    "| Thứ tự | Mã | Chủ đề | Vì sao |",
    "|---|---|---|---|",
]
for i, t in enumerate(d["lam_truoc"], 1):
    ra.append(f"| {i} | {t['id']} | {theo_id[t['id']]['tieu_de']} | {t['vi_sao']} |")
for s in d["series"]:
    ra += ["", f"## Series {s['ma']}: {s['ten']}", ""]
    for c in d["chu_de"]:
        if c["series"] != s["ma"]:
            continue
        sao = " ★" if c["da_lam_nhieu"] else ""
        ra += [
            f"### {c['id']}. {c['tieu_de']}{sao}",
            "",
            f"- **Đoán:** {c['doan']} → **Lật:** {c['lat']} *({c['muc_chac']})*",
            f"- **Kiến thức:** {c['kien_thuc']}",
            f"- **Tra lại ở:** {c['tra_lai']}",
            f"- **Hài:** {c['hai']}",
            "- **Sườn 6 chương:**",
            *[f"  {i}. {x}" for i, x in enumerate(c["chuong"], 1)],
            f"- **Dài:** khoảng {c['phut_muc_tieu']} phút · **Độ khó:** {c['do_kho']} · **Hình:** {c['hinh']} · **Trạng thái:** {c['trang_thai']}",
            "",
        ]
(GOC / "docs/CHU_DE.md").write_text("\n".join(ra).rstrip() + "\n", encoding="utf-8")
print("Đã viết docs/CHU_DE.md:", len(d["chu_de"]), "chủ đề")

# ---- giấy phép ----
g = json.loads((GOC / "data/giay-phep.json").read_text(encoding="utf-8"))
bc = json.loads((GOC / "docs/giay-phep/bang-chung.json").read_text(encoding="utf-8"))
ra = [
    "# Giấy phép các nguồn",
    "",
    "> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/giay-phep.json`. Muốn sửa thì sửa JSON rồi chạy lại lệnh đó.",
    "",
    "Cột **Bằng chứng** là ảnh chụp trang giấy phép, có ghi địa chỉ và giờ chụp ở trên cùng, hoặc văn bản giấy phép lấy từ chính gói phần mềm. Mã SHA-256 của từng ảnh nằm trong `docs/giay-phep/bang-chung.json`.",
    "",
    "Đây là ghi chú để làm việc, không phải tư vấn pháp lý. Giấy phép có thể đổi, nên chụp lại trước khi dùng một nguồn lần đầu: `python3 tools/chup_giay_phep.py <mã>`.",
    "",
    "## Bốn điều dễ sai nhất",
    "",
    "1. **ESA/Webb, ESA/Hubble, ESO:** nguồn phải hiện trong video. Chỉ ghi ở phần mô tả là không đủ.",
    "2. **Video NASA:** tắt tiếng gốc, vì một số video có nhạc mua bản quyền. Cắt bỏ logo và người nhận ra được.",
    "3. **ESA trang chính (esa.int):** không dùng cho kênh kiếm tiền, trừ ảnh ghi rõ CC BY-SA 3.0 IGO.",
    "4. **Mô hình AI cùng tên khác bản:** FLUX.1 *schnell* được, FLUX.1 *dev* không. Depth Anything V2 *Small* được, *Base* không.",
]
nhom = {"hình": "Hình ảnh, video, bản đồ", "âm thanh": "Âm thanh", "mô hình AI": "Mô hình AI", "công cụ": "Công cụ viết code", "YouTube": "Quy định của YouTube"}
thieu = []
for k, ten in nhom.items():
    ra += ["", f"## {ten}", "", "| Nguồn | Giấy phép | Dùng cho kênh kiếm tiền | Ghi nguồn | Lưu ý | Bằng chứng |", "|---|---|---|---|---|---|"]
    for m in g["muc"]:
        if m["nhom"] != k:
            continue
        b = bc.get(m["ma"], {})
        if b.get("tep"):
            cm = f"[ảnh chụp](giay-phep/{b['tep']}) · [trang gốc]({m['trang']})"
        elif (GOC / f"docs/giay-phep/van-ban/{m['ma']}.txt").exists():
            cm = f"[văn bản](giay-phep/van-ban/{m['ma']}.txt)"
        else:
            cm = f"chưa có · [trang gốc]({m['trang']})"
            thieu.append(m["ten"])
        ra.append("| " + " | ".join(x or "–" for x in (m["ten"], m["giay_phep"], m["kiem_tien"], m["ghi_nguon"], m["luu_y"], cm)) + " |")
ra += [
    "",
    "## Chưa chụp được",
    "",
    "Các trang này từ chối máy chụp tự động ngày 27/12/2026. Mở bằng điện thoại rồi chụp tay, bỏ ảnh vào `docs/giay-phep/` trước khi dùng nguồn đó.",
    "",
    "| Nguồn | Trang | Ghi chú |",
    "|---|---|---|",
]
for t in g["chua_chup"]:
    ra.append(f"| {t['ten']} | {t['trang']} | {t['ghi_chu']} |")
(GOC / "docs/GIAY_PHEP.md").write_text("\n".join(ra).rstrip() + "\n", encoding="utf-8")
print("Đã viết docs/GIAY_PHEP.md:", len(g["muc"]), "nguồn; chưa có bằng chứng:", thieu or "không")

# ---- tài sản ----
t = json.loads((GOC / "data/tai-san.json").read_text(encoding="utf-8"))
ts = t["tai_san"]
hinh = [x for x in ts if x["nhom"] not in ("AN", "AT")]
dung = [x for x in hinh if x["cach"] == "tự dựng"]


def can(ma):
    return {x["ma"] for x in dung if x["dung_chung"] or ma in x["video"]}


ra = [
    "# Tài sản cần cho 100 video",
    "",
    "> File này do `tools/tao_tai_lieu.py` sinh ra từ `data/tai-san.json`. Muốn sửa thì sửa JSON rồi chạy lại lệnh đó.",
    "",
    f"**Tổng: {len(ts)} tài sản dùng chung**, gồm {len(hinh)} thứ để nhìn và {len(ts) - len(hinh)} thứ để nghe. Trong {len(hinh)} thứ để nhìn, {len(hinh) - len(dung)} thứ lấy sẵn miễn phí, {len(dung)} thứ phải tự dựng.",
    "",
    "Con số này đếm từ sườn 6 chương, chưa phải từ kịch bản trọn vẹn, nên sẽ thay đổi. Viết xong kịch bản nào thì soát lại danh sách cho video đó.",
    "",
    "| Mã | Nhóm | Số lượng | Lấy sẵn | Tự dựng | Chỉ dùng cho 1 video |",
    "|---|---|---|---|---|---|",
]
for n in t["nhom"]:
    x = [a for a in ts if a["nhom"] == n["ma"]]
    am = n["ma"] in ("AN", "AT")
    ra.append(f"| {n['ma']} | {n['ten']}: {n['mo_ta']} | {len(x)} | {'–' if am else sum(a['cach'] == 'lấy sẵn' for a in x)} | {'–' if am else sum(a['cach'] == 'tự dựng' for a in x)} | {sum(len(a['video']) == 1 and not a['dung_chung'] for a in x)} |")
ra += [
    "",
    "## Dựng theo thứ tự nào",
    "",
    "Không dựng hết một lượt. Làm tới video nào dựng cho video đó, đồ dựng rồi dùng lại cho video sau.",
    "",
    "| Thứ tự | Video | Phải dựng mới | Cộng dồn |",
    "|---|---|---|---|",
]
co = set()
for i, v in enumerate(d["lam_truoc"], 1):
    moi = can(v["id"]) - co
    co |= moi
    ra.append(f"| {i} | {v['id']} {theo_id[v['id']]['tieu_de']} | {len(moi)} | {len(co)} trên {len(dung)} |")
ra += [
    "",
    "Thứ chỉ dùng cho một video thì dựng đơn giản, hoặc thay bằng ảnh AI.",
    "",
    "## Phần riêng của từng video",
    "",
    "Ngoài kho chung, mỗi video 20 phút cần thêm, tính theo mỗi cảnh khoảng 6 giây:",
    "",
    "| Thứ | Một video | 100 video |",
    "|---|---|---|",
    "| Lượt cảnh | khoảng 200 | khoảng 20.000 |",
    "| trong đó: đoạn cảnh thật NASA và đài thiên văn | khoảng 65 | khoảng 6.600 |",
    "| trong đó: cảnh 3D quay từ kho chung | khoảng 65 | khoảng 6.600 |",
    "| trong đó: ảnh tĩnh có máy quay chuyển động | khoảng 65 | khoảng 6.600 |",
    "| Lời đọc | khoảng 4.400 tiếng | khoảng 440.000 tiếng |",
    "| Thumbnail, phụ đề, mô tả | 1 bộ | 100 bộ |",
    "",
    "Đề tài Tết và đời thường hầu như không có cảnh NASA, nên phải thêm cảnh 3D và ảnh.",
]
for n in t["nhom"]:
    ra += ["", f"## {n['ma']}: {n['ten']}", "", "| Mã | Tên | Cách có | Dùng cho | Trạng thái |", "|---|---|---|---|---|"]
    for a in ts:
        if a["nhom"] == n["ma"]:
            v = "tất cả video" if a["dung_chung"] else f"{len(a['video'])} video: " + ", ".join(x[3:] for x in a["video"])
            ra.append(f"| {a['ma']} | {a['ten']} | {a['cach']} | {v} | {a['trang_thai']} |")
(GOC / "docs/TAI_SAN.md").write_text("\n".join(ra).rstrip() + "\n", encoding="utf-8")
print("Đã viết docs/TAI_SAN.md:", len(ts), "tài sản")
