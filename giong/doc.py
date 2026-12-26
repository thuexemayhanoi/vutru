"""Đọc lời thoại nhiều vai bằng giọng trong giong.json, chạy trên CPU, không cần mạng sau khi cài.
Dùng:  ~/.vieneu-tts/venv/bin/python giong/doc.py loi.txt -o out/giong/ten
Mỗi dòng một câu:   CHÚ BẢY {vui}: Trà đá năm nghìn.      [nghỉ 0.6] đứng riêng là khoảng lặng.
Tên vai có thể thay bằng tên giọng gốc hoặc mã GIONG-001. Số nên viết thành chữ. Ra: loi_thoai.wav, loi_thoai.mp3, gio.json, loi_thoai.srt."""
import argparse, hashlib, json, re, subprocess
from pathlib import Path
import numpy as np, soundfile as sf
from scipy import signal
G = Path(__file__).resolve().parent; FS = 48000; TAU = 2 * np.pi; D = json.loads((G / 'giong.json').read_text()); KHO = Path.home() / '.cache' / 'vutru-giong'
VAI = {**{x['ma']: x for x in D['xalo2097']}, **D['vai']}

def ff(x, loc): return np.frombuffer(subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-f', 'f32le', '-ar', str(FS), '-ac', '1', '-i', 'pipe:0', '-af', loc, '-f', 'f32le', '-ar', str(FS), '-ac', '1', 'pipe:1'], input=np.asarray(x, np.float32).tobytes(), stdout=subprocess.PIPE, check=True).stdout, np.float32).astype(float)
def uon(x, nhip, ban, co):  # nhịp, cao độ, cỡ thanh quản chỉnh riêng
    p = 2 ** (ban / 12)
    if abs(co - 1) < .004 and abs(ban) < .05: return ff(x, f'atempo={nhip:.5f}') if abs(nhip - 1) > .004 else x
    return ff(x, f'asetrate={round(FS * co)},aresample={FS},rubberband=tempo={nhip / co:.6f}:pitch={p / co:.6f}:formant=preserved:pitchq=quality:transients=mixed')
def thi_tham(x, g):
    f, _, Z = signal.stft(x, FS, nperseg=1024, noverlap=768); m = signal.convolve2d(np.abs(Z), np.ones((9, 1)) / 9, 'same', 'symm') * np.interp(f, [0, 250, 900, 5000, 24000], [0, .15, 1, 1.25, .8])[:, None]
    y = signal.istft(m * np.exp(1j * TAU * g.random(Z.shape)), FS, nperseg=1024, noverlap=768)[1]; return np.pad(y, (0, max(0, len(x) - len(y))))[:len(x)]
def khan(x, a, g): r = signal.sosfilt(signal.butter(2, [38, 120], 'bandpass', fs=FS, output='sos'), g.standard_normal(len(x))); r /= r.std(); return x * (1 + a * 1.1 * np.clip(r, -2, 2)) + a * .22 * thi_tham(x, g)
def rung(x, s, f=5.2): n = len(x); t = np.arange(n) / FS; w = np.sin(TAU * f * t + .7 * np.sin(TAU * .9 * t)); d = (.0011 * s / .14 * w + .0013) * FS; return np.interp(np.clip(np.arange(n) - d, 0, n - 1), np.arange(n), x) * (1 + s * .9 * w)
def dai(x, lo, hi): return signal.sosfilt(signal.butter(3, [lo, hi], 'bandpass', fs=FS, output='sos'), x)
def kieu(x, k, g):
    if k == 'bo_dam': y = dai(x, 330, 3300); y = np.tanh(1.9 * y / (np.abs(y).max() + 1e-9)); return y * .8 + dai(g.standard_normal(len(x)), 500, 4000) * .012
    if k == 'nguoi_la':
        for d in (.0043, .0067): b = np.zeros(int(d * FS) + 1); b[-1] = .3; a = np.zeros(int(d * FS) + 1); a[0] = 1; a[-1] = -.5; x = x + signal.lfilter(b, a, x)
        return x * (1 + .09 * np.sin(TAU * 63 * np.arange(len(x)) / FS))
    return x
def gon(x, db=-21.):  # cắt lặng hai đầu, cân âm lượng, chặn đỉnh
    e = np.convolve(np.abs(x), np.ones(480) / 480, 'same'); q = np.where(e > e.max() * .012)[0]; x = x[max(0, q[0] - 1200):q[-1] + 4800].copy(); n = 480; x[:n] *= np.linspace(0, 1, n); x[-2400:] *= np.linspace(1, 0, 2400)
    v = np.abs(x) > np.abs(x).max() * .05; x *= 10 ** (db / 20) / np.sqrt(np.mean(x[v] ** 2)); tr = .66; s = tr * .72; m = np.abs(x) > s; return np.where(m, np.sign(x) * (s + (tr - s) * np.tanh((np.abs(x) - s) / (tr - s))), x)
_may = None
def tho(cau, goc, nhiet, hat):
    global _may
    KHO.mkdir(parents=True, exist_ok=True); p = KHO / (hashlib.sha256(json.dumps([cau, goc, nhiet, hat, 'v3']).encode()).hexdigest()[:24] + '.wav')
    if not p.exists():
        if _may is None: from vieneu import Vieneu; _may = Vieneu(device='cpu', backend='onnx', precision='int8', threads=2)
        np.random.seed(hat); sf.write(p, np.asarray(_may.infer(cau, voice=goc, temperature=nhiet), float), FS, subtype='PCM_24')
    return sf.read(p)[0]
def doc(ten, cau, cx='bình tĩnh', hat=1):
    v = VAI.get(ten) or dict(giong_goc=ten, nhip=1, ban_am=0, co_thanh_quan=1, hoi=0, khan=0, rung=0); c = D['cam_xuc'][cx]; g = np.random.default_rng(hat)
    x = uon(tho(cau, v['giong_goc'], .7 if cx in ('bình tĩnh', 'lạnh lùng', 'mệt mỏi', 'buồn') else .9, hat), v['nhip'] * c['nhip'], v['ban_am'] + c['ban_am'], v['co_thanh_quan'])
    k, r, h = v['khan'] + c['khan'], max(v['rung'], c['rung']), min(.45, v['hoi'] + c['hoi'])
    if k > .01: x = khan(x, k, g)
    if r > .01: x = rung(x, r)
    if h > .01: x = (1 - .55 * h) * x + 1.5 * h * thi_tham(x, g)
    return gon(kieu(x, v.get('kieu'), g), -21 + c['them_db'])
def gio(s): return f'{int(s // 3600):02d}:{int(s // 60 % 60):02d}:{int(s % 60):02d},{int(s % 1 * 1000):03d}'
if __name__ == '__main__':
    p = argparse.ArgumentParser(); p.add_argument('loi'); p.add_argument('-o', required=True); p.add_argument('--nghi', type=float, default=.45); a = p.parse_args(); ra = Path(a.o); ra.mkdir(parents=True, exist_ok=True); am, ds, t = [], [], 0.
    for i, d in enumerate(l.strip() for l in Path(a.loi).read_text().splitlines()):
        if not d or d.startswith('//'): continue
        if m := re.fullmatch(r'\[nghỉ ([\d.]+)\]', d): x = np.zeros(int(float(m[1]) * FS)); am.append(x); t += len(x) / FS; continue
        m = re.fullmatch(r'([^:{]+?)\s*(?:\{([^}]+)\})?\s*:\s*(.+)', d); ten, cx, cau = m[1], m[2] or 'bình tĩnh', m[3]; x = doc(ten, cau, cx, 100 + i); L = len(x) / FS; ds.append(dict(vai=ten, cam_xuc=cx, cau=cau, bat_dau=round(t, 3), het=round(t + L, 3))); am += [x, np.zeros(int(a.nghi * FS))]; t += L + int(a.nghi * FS) / FS; print(f'{ten}: {L:.1f}s', flush=True)
    sf.write(ra / 'loi_thoai.wav', np.concatenate(am), FS, subtype='PCM_24'); (ra / 'gio.json').write_text(json.dumps(ds, ensure_ascii=False, indent=1)); (ra / 'loi_thoai.srt').write_text('\n'.join(f"{i}\n{gio(x['bat_dau'])} --> {gio(x['het'])}\n{x['cau']}\n" for i, x in enumerate(ds, 1)))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', str(ra / 'loi_thoai.wav'), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', str(FS), '-b:a', '192k', str(ra / 'loi_thoai.mp3')], check=True); print(f'Xong {len(ds)} câu, {t:.1f} giây.')
