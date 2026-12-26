// Vẽ tài sản ra ảnh hoặc clip.
//   node khung/ve.mjs TT01 MC01                ảnh xem thử, ghi vào out/xem/
//   node khung/ve.mjs TT --kho 960x540          cả nhóm
//   node khung/ve.mjs HU01 --luc 0.5,1.5,3      nhiều thời điểm
//   node khung/ve.mjs NV01 --may 0.3,1.5,1.2,0,1.4,0,30   tự đặt máy: vị trí, điểm nhìn, góc mở
//   node khung/ve.mjs TT DV --nguon data/tep-tung-mon.json   ghi lại từng món dùng những tệp tải về nào (mở trang mới cho mỗi món)
//   node khung/ve.mjs TT01 --clip 6 --fps 30 --kho 1920x1080   clip MP4 6 giây
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process';
import { chromium } from 'playwright-core';
const GOC = path.resolve(import.meta.dirname, '..');
const a = process.argv.slice(2), co = (k, m) => { const i = a.indexOf('--' + k); return i < 0 ? m : a.splice(i, 2)[1]; };
const [W, H] = co('kho', '960x540').split('x').map(Number), luc = co('luc'), can = co('may'), clip = +co('clip', 0), fps = +co('fps', 30), ra = path.resolve(GOC, co('ra', 'out/xem')), nguon = co('nguon'); let tep = new Set();
const loai = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.wasm': 'application/wasm' };
const sv = http.createServer((q, s) => {
  const p = path.join(GOC, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (p.includes('/tai-ve/')) tep.add(decodeURIComponent(p.split('/tai-ve/')[1]));
  if (!p.startsWith(GOC)) return s.writeHead(403).end();
  fs.stat(p, (e, st) => { if (e || !st.isFile()) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': loai[path.extname(p).toLowerCase()] || 'application/octet-stream', 'content-length': st.size, 'cache-control': 'max-age=3600' }); fs.createReadStream(p).pipe(s); });
}).listen(0, '127.0.0.1');
await new Promise((r) => sv.once('listening', r));
fs.mkdirSync(ra, { recursive: true });
const b = await chromium.launch({ executablePath: process.env.CHROMIUM || (fs.existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined), args: ['--ignore-gpu-blocklist'] });
let ds = [];
for (const x of a) { if (/^[A-Z]{2}$/.test(x)) { const m = fs.readFileSync(path.join(GOC, 'tai-san', x.toLowerCase() + '.js'), 'utf8'); ds.push(...[...m.matchAll(new RegExp(`^\\s*${x}\\d\\d(?=\\s*[:(,])`, 'gm'))].map((k) => k[0].trim())); } else ds.push(x); }
ds = [...new Set(ds)];
let trang, dem = 0, hong = 0;
const mo = async () => { trang = await b.newPage({ viewport: { width: W, height: H } }); trang.on('console', (m) => { if (m.type() === 'error' && !/404/.test(m.text())) console.log('   [trang]', m.text().slice(0, 600)); }); trang.on('pageerror', (e) => console.log('   [lỗi]', e.message.slice(0, 400))); await trang.goto(`http://127.0.0.1:${sv.address().port}/khung/trang.html`); await trang.waitForFunction('window.san_sang', null, { timeout: 60000 }); };
await mo();
const SO = {};
for (const ma of ds) {
  const t0 = Date.now();
  if (nguon) { await trang.close(); tep = new Set(); await mo(); await trang.evaluate((m) => window.nap(m, 320, 180), ma).then(() => { SO[ma] = [...tep].sort(); }, (e) => { hong++; console.log('HỎNG ', ma, e.message.split('\n')[0].slice(0, 200)); }); continue; }
  if (dem++ && dem % 12 === 0) { await trang.close(); await mo(); } // mở trang mới cho nhẹ bộ nhớ
  try {
    const i = await trang.evaluate(([m, w, h]) => window.nap(m, w, h), [ma, W, H]); const t1 = Date.now();
    if (can) await trang.evaluate((c) => window.datMay(c), can.split(',').map(Number));
    const lay = async (t, q) => Buffer.from((await trang.evaluate(([x, y]) => window.ve(x, y), [t, q])).split(',')[1], 'base64');
    if (clip) {
      const f = path.join(ra, ma + '.mp4'), ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', fps, '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f + '.tam.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let k = 0; k < clip * fps; k++) if (!ff.stdin.write(await lay(k / fps, 0.95))) await new Promise((r) => ff.stdin.once('drain', r));
      ff.stdin.end(); const m = await new Promise((r) => ff.on('close', r)); if (m) throw new Error('ffmpeg ' + m); fs.renameSync(f + '.tam.mp4', f);
    } else {
      const tt = luc ? luc.split(',').map(Number) : [i.t].flat(); let k = 0;
      for (const t of tt) fs.writeFileSync(path.join(ra, tt.length > 1 ? `${ma}_${++k}.jpg` : `${ma}.jpg`), await lay(t, 0.92));
    }
    console.log('ĐƯỢC ', ma, `nạp ${((t1 - t0) / 1000).toFixed(1)}s vẽ ${((Date.now() - t1) / 1000).toFixed(1)}s`);
  } catch (e) { hong++; console.log('HỎNG ', ma, e.message.split('\n')[0].slice(0, 300)); if (trang.isClosed()) await mo(); }
  await trang.evaluate(() => window.xong()).catch(() => {});
}
if (nguon) fs.writeFileSync(path.resolve(GOC, nguon), '{\n' + Object.entries(SO).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}\n');
await b.close(); sv.close(); console.log(`Xong ${ds.length} món, hỏng ${hong}.`); process.exit(hong ? 1 : 0);
