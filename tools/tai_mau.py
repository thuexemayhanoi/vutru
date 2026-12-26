"""Tải mẫu miễn phí trong data/nguon-mau.json về tai-ve/ (không đưa vào Git).

Chạy tất cả:     python3 tools/tai_mau.py
Chạy vài mục:    python3 tools/tai_mau.py kenney:food-kit polyhaven:ceiling_fan
Cần: pip install playwright  &&  playwright install chromium

Tệp đã có thì bỏ qua. Mã SHA-256 và ngày tải ghi vào data/nguon-mau.khoa.json để kiểm lại về sau.
"""
import hashlib, json, re, subprocess, sys, time, urllib.request, zipfile
from datetime import date
from pathlib import Path

GOC = Path(__file__).resolve().parent.parent
VE = GOC / "tai-ve"
DS = json.loads((GOC / "data/nguon-mau.json").read_text(encoding="utf-8"))
KHOA = GOC / "data/nguon-mau.khoa.json"
khoa = json.loads(KHOA.read_text(encoding="utf-8")) if KHOA.exists() else {}
UA = {"User-Agent": "vutru-tai-mau/1.0 (+https://github.com/thuexemayhanoi/vutru)"}


def lay(url, tep):
    tep.parent.mkdir(parents=True, exist_ok=True)
    if tep.exists() and tep.stat().st_size:
        return tep
    tam = tep.with_name(tep.name + ".tam")
    for lan in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180) as r, open(tam, "wb") as f:
                while b := r.read(1 << 20):
                    f.write(b)
            tam.rename(tep)
            return tep
        except Exception:
            if lan == 2:
                raise
            time.sleep(3)


def giai(zip_, ra):
    """Giải nén, chặn đường dẫn trèo ra ngoài."""
    ra.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(zip_) as z:
        for n in z.namelist():
            if (ra / n).resolve().is_relative_to(ra.resolve()):
                z.extract(n, ra)


def kenney(ma, tuy):
    from playwright.sync_api import sync_playwright
    z = VE / "goc" / f"kenney-{ma}.zip"
    if not z.exists():
        z.parent.mkdir(parents=True, exist_ok=True)
        with sync_playwright() as p:
            b = p.chromium.launch()
            t = b.new_context(accept_downloads=True).new_page()
            t.goto(f"https://kenney.nl/assets/{ma}", wait_until="domcontentloaded", timeout=60000)
            t.wait_for_timeout(700)
            t.get_by_text("Download", exact=False).first.click(timeout=8000)
            t.wait_for_timeout(400)
            with t.expect_download(timeout=120000) as d:
                t.get_by_text(re.compile("Continue", re.I)).first.click(timeout=8000)
            d.value.save_as(z)
            b.close()
    ra = VE / "kenney" / ma
    if not ra.exists():
        giai(z, ra)
    return [z]


def polyhaven(ma, tuy):
    co = tuy.get("co", "1k")
    d = json.load(urllib.request.urlopen(urllib.request.Request(f"https://api.polyhaven.com/files/{ma}", headers=UA), timeout=60))
    ra = VE / "polyhaven" / ma
    if "gltf" in d:
        m = d["gltf"].get(co) or next(iter(d["gltf"].values()))
        m = m["gltf"]
        ds = [lay(m["url"], ra / Path(m["url"]).name)]
        ds += [lay(x["url"], ra / k) for k, x in m.get("include", {}).items()]
        return ds[:1]
    h = d["hdri"].get(co) or next(iter(d["hdri"].values()))
    return [lay(h["hdr"]["url"], VE / "hdri" / f"{ma}.hdr")]


def ambientcg(ma, tuy):
    z = lay(f"https://ambientcg.com/get?file={ma}_{tuy.get('co', '1K')}-JPG.zip", VE / "goc" / f"ambientcg-{ma}.zip")
    ra = VE / "ambientcg" / ma
    if not ra.exists():
        giai(z, ra)
    return [z]


def oga(ma, tuy):
    """OpenGameArt: các bộ tác giả tự đăng với giấy phép CC0."""
    z = lay(tuy["url"], VE / "goc" / f"oga-{ma}.zip")
    ra = VE / "oga" / ma
    if not ra.exists():
        giai(z, ra)
    return [z]


def url(ma, tuy):
    z = lay(tuy["url"], VE / tuy["tep"])
    if tuy.get("giai") and not (VE / tuy["giai"]).exists():
        giai(z, VE / tuy["giai"])
    return [z]


def nasa3d(ma, tuy):
    """Mẫu của kho GitHub nasa/NASA-3D-Resources, lấy bằng git sparse-checkout."""
    kho = VE / "nasa-3d"
    if not (kho / ".git").exists():
        subprocess.run(["git", "clone", "-q", "--depth", "1", "--filter=blob:none", "--no-checkout",
                        "https://github.com/nasa/NASA-3D-Resources", str(kho)], check=True, timeout=600)
        subprocess.run(["git", "-C", str(kho), "sparse-checkout", "init", "--no-cone"], check=True)
        dong = [f"/{x['duong']}" for x in DS["muc"] if x["kho"] == "nasa3d"]
        (kho / ".git/info/sparse-checkout").write_text("\n".join(dong) + "\n", encoding="utf-8")
        nhanh = subprocess.run(["git", "-C", str(kho), "symbolic-ref", "--short", "HEAD"], capture_output=True, text=True).stdout.strip()
        subprocess.run(["git", "-C", str(kho), "checkout", "-q", nhanh], check=True, timeout=900)
    return sorted(p for p in kho.glob(tuy["duong"].rstrip("/") + ("/*" if tuy["duong"].endswith("/") else "")) if p.is_file())


def main():
    chon = set(sys.argv[1:])
    hong = []
    for m in DS["muc"]:
        ten = f"{m['kho']}:{m['ma']}"
        if chon and ten not in chon and m["kho"] not in chon:
            continue
        try:
            ds = globals()[m["kho"]](m["ma"], m)
            h = hashlib.sha256()
            for f in ds:
                h.update(f.read_bytes())
            khoa[ten] = {"tai_ngay": khoa.get(ten, {}).get("tai_ngay", date.today().isoformat()), "so_tep": len(ds), "sha256": h.hexdigest()}
            print("ĐƯỢC ", ten, len(ds), "tệp", flush=True)
        except Exception as e:
            hong.append(ten)
            print("HỎNG ", ten, str(e).split("\n")[0][:160], flush=True)
        KHOA.write_text(json.dumps(khoa, ensure_ascii=False, indent=1, sort_keys=True), encoding="utf-8")
    print("Xong.", len(hong), "mục hỏng:", hong)


if __name__ == "__main__":
    main()
