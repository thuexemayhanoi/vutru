"""Xử lý bản đồ vừa tải trong tai-ve/ thành cỡ dễ dùng, ghi vào tai-ve/dung/. Chạy: python3 tools/chuan_bi.py
Cần: numpy, opencv-python, pillow, h5py."""
import zipfile
from pathlib import Path

import cv2
import h5py
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
GOC = Path(__file__).resolve().parent.parent
VE = GOC / "tai-ve"
RA = VE / "dung"
RA.mkdir(parents=True, exist_ok=True)


def doc(p):
    return np.array(Image.open(p).convert("RGB"))


def ghi(ten, a, q=92):
    Image.fromarray(a).save(RA / f"{ten}.jpg", quality=q, subsampling=0)


def co(a, w):
    return cv2.resize(a, (w, w // 2), interpolation=cv2.INTER_AREA) if a.shape[1] != w else a


def phap_tuyen(h, manh):
    """Bản đồ độ cao thành bản đồ pháp tuyến, có bù méo gần hai cực."""
    h = h.astype(np.float32)
    vi = np.linspace(np.pi / 2, -np.pi / 2, h.shape[0], dtype=np.float32)[:, None]
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) / np.maximum(np.cos(vi), 0.08)
    dy = np.gradient(h, axis=0) * 2
    n = np.dstack([-dx * manh, dy * manh, np.ones_like(h)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return ((n * 0.5 + 0.5) * 255).astype(np.uint8)


def ban_do():
    ten = dict(mat_troi="8k_sun", sao_thuy="8k_mercury", sao_kim_dat="8k_venus_surface", sao_kim_may="4k_venus_atmosphere", dat_ngay="8k_earth_daymap",
               dat_dem="8k_earth_nightmap", dat_may="8k_earth_clouds", mat_trang="8k_moon", sao_hoa="8k_mars", sao_moc="8k_jupiter", sao_tho="8k_saturn",
               sao_thien_vuong="2k_uranus", sao_hai_vuong="2k_neptune", nen_ngan_ha="8k_stars_milky_way", nen_sao="8k_stars",
               tuong_ceres="4k_ceres_fictional", tuong_haumea="4k_haumea_fictional", tuong_makemake="4k_makemake_fictional", tuong_eris="4k_eris_fictional")
    for k, v in ten.items():
        a = doc(VE / f"ban-do/{v}.jpg")
        ghi(k, co(a, min(4096, a.shape[1])))
        if k in ("mat_trang", "sao_hoa", "sao_thuy", "sao_kim_dat"):
            g = cv2.GaussianBlur(cv2.cvtColor(co(a, 4096), cv2.COLOR_RGB2GRAY), (0, 0), 1.2)
            ghi(k + "_pt", phap_tuyen(g, 0.035))
    ghi("dat_bien", co(doc(VE / "ban-do/8k_earth_specular_map.tif"), 4096))
    v = Image.open(VE / "ban-do/8k_saturn_ring_alpha.png").convert("RGBA").resize((2048, 4), Image.LANCZOS)
    v.save(RA / "vanh_sao_tho.png")
    n = VE / "nasa-3d/Images and Textures"
    for k, v in dict(europa="Jupiter - Europa", io="Jupiter - Io (A)", ganymede="Jupiter - Ganymede", callisto="Jupiter - Callisto", phobos="Mars - Phobos",
                     deimos="Mars - Deimos", titan="Saturn - Titan", enceladus="Saturn - Enceladus", iapetus="Saturn - Iapetus", triton="Neptune - Triton",
                     diem_vuong="Pluto", charon="Pluto - Charon", mimas="Saturn - Mimas").items():
        f = n / v / f"{v}.tif"
        ghi(k, doc(f if f.exists() else f.with_suffix(".jpg")))
    ghi("dau_chan", cv2.resize(doc(n / "Moon - Apollo Astronaut Bootprint/Moon - Apollo Astronaut Bootprint.jpg"), None, fx=0.5, fy=0.5, interpolation=cv2.INTER_AREA))


def do_cao():
    """PaleoDEM (Scotese và Wright 2018, CC BY 4.0): hôm nay, 65 và 150 triệu năm trước."""
    with zipfile.ZipFile(VE / "goc/paleodem-6min.zip") as z:
        for n in z.namelist():
            for ma, _ in (("0", 0), ("65", 65), ("150", 150)):
                if n.endswith(f"_{ma}Ma.nc") and "__MACOSX" not in n:
                    f = z.extract(n, VE / "goc")
                    with h5py.File(f) as nc:
                        v = {k: nc[k][()] for k in nc}
                    h = next(a for a in v.values() if a.ndim == 2).astype(np.float32)
                    vi = next(a for k, a in v.items() if k.lower().startswith("lat"))
                    if vi[0] < vi[-1]:
                        h = h[::-1]
                    h = cv2.resize(h, (2048, 1024), interpolation=cv2.INTER_AREA)
                    h.astype(np.float16).tofile(RA / f"do_cao_{ma}.f16")
                    print("độ cao", ma, "triệu năm:", h.min(), h.max(), f"đất nổi {np.mean(h > 0):.2f}")
                    if ma == "0":
                        ghi("dat_pt", phap_tuyen(np.maximum(h, 0), 0.0022))
                    else:
                        ghi(f"dat_{ma}", to_mau(h))
                        ghi(f"dat_{ma}_pt", phap_tuyen(np.maximum(h, 0), 0.0022))


def to_mau(h):
    """Tô màu lục địa cổ theo độ cao và vĩ độ. Màu là phỏng đoán, hình bờ biển là của PaleoDEM."""
    H, W = h.shape
    r = np.random.default_rng(66)
    nh = sum(cv2.resize(r.random((H >> s, W >> s), np.float32), (W, H), interpolation=cv2.INTER_CUBIC) * w for s, w in ((6, .5), (4, .3), (2, .2)))
    vi = np.abs(np.linspace(90, -90, H, dtype=np.float32))[:, None] + (nh - .5) * 22
    kho = np.exp(-((vi - 24) / 9) ** 2)[..., None]
    lanh = np.clip((vi - 58) / 22, 0, 1)[..., None]
    m = lambda *c: np.array(c, np.float32)
    dat = m(46, 78, 34) * (1 - kho) + m(176, 142, 92) * kho
    dat = dat * (1 - lanh * .6) + m(96, 104, 74) * lanh * .6
    nui = np.clip((h - 900) / 2600, 0, 1)[..., None]
    dat = dat * (1 - nui) + m(128, 108, 88) * nui
    sau = np.clip(-h / 3800, 0, 1)[..., None] ** .55
    bien = m(58, 132, 140) * (1 - sau) + m(8, 26, 62) * sau
    a = np.where(h[..., None] > 0, dat * (0.82 + nh[..., None] * .36), bien)
    return np.clip(a, 0, 255).astype(np.uint8)


def anh():
    for f in sorted((VE / "anh").glob("*.jpg")):
        a = doc(f)
        s = 2560 / max(a.shape[:2])
        Image.fromarray(cv2.resize(a, None, fx=s, fy=s, interpolation=cv2.INTER_AREA) if s < 1 else a).save(RA / f"anh_{f.stem}.jpg", quality=92)


if __name__ == "__main__":
    ban_do(), do_cao(), anh()
    print(len(list(RA.iterdir())), "tệp trong", RA.relative_to(GOC))
