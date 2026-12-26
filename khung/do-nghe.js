// Đồ nghề dùng chung cho mọi tài sản: nạp mẫu, vật liệu, hình khối, hạt, chữ.
// Mọi chuyển động tính thẳng từ thời gian t (giây), không cộng dồn, nên vẽ khung nào trước cũng được.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
// Vật liệu có đoạn GLSL riêng thì phải có chương trình riêng. three.js chỉ so chữ của hàm onBeforeCompile, không thấy tham số đã nướng vào GLSL,
// nên hai mặt nước khác độ sóng từng dùng nhầm chung một chương trình.
const KHONG_SUA = THREE.Material.prototype.onBeforeCompile;
THREE.Material.prototype.customProgramCacheKey = function () { return this.onBeforeCompile === KHONG_SUA ? '' : 'rieng' + this.id; };

export { THREE, SkeletonUtils, mergeVertices, RoundedBoxGeometry };

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const mau = (m) => new THREE.Color(m);
export const kep = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const muot = (a, b, x) => { const t = kep((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const tron = (a, b, t) => a + (b - a) * t;
export function ngau(hat = 1) { // số ngẫu nhiên có hạt giống, lần nào chạy cũng như nhau
  let s = hat >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// ---------- nạp tệp ----------
const nho = new Map();
const mot = (k, f) => { if (!nho.has(k)) nho.set(k, f()); return nho.get(k); };
const T = new THREE.TextureLoader();
export const tex = (ten, o = {}) => texf(`/tai-ve/dung/${ten}.jpg`, o);
export async function texf(p, { srgb = true, lap = null, guong = false } = {}) {
  const g = await mot('t' + p, () => T.loadAsync(p));
  const t = g.clone();
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.wrapS = guong ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping;
  t.wrapT = lap ? t.wrapS : THREE.ClampToEdgeWrapping;
  if (lap) t.repeat.set(lap[0], lap[1] ?? lap[0]);
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}
export async function f16(ten, w = 2048, h = 1024) { // bản đồ độ cao, đơn vị mét
  const b = await mot('f' + ten, async () => (await fetch(`/tai-ve/dung/${ten}.f16`)).arrayBuffer());
  const a = new Uint16Array(b), d = new Uint16Array(a.length);
  for (let y = 0; y < h; y++) d.set(a.subarray(y * w, y * w + w), (h - 1 - y) * w);
  const t = new THREE.DataTexture(d, w, h, THREE.RedFormat, THREE.HalfFloatType);
  t.wrapS = THREE.RepeatWrapping; t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}
const draco = new DRACOLoader().setDecoderPath('/node_modules/three/examples/jsm/libs/draco/');
const G = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).setDRACOLoader(draco);
const F = new FBXLoader(), S = new STLLoader();
const ma_hoa = (p) => p.split('/').map(encodeURIComponent).join('/');
export async function glb(p) {
  const g = await mot('g' + p, () => G.loadAsync(ma_hoa(p)));
  const s = SkeletonUtils.clone(g.scene); s.animations = g.animations; return s;
}
export async function fbx(p) {
  const g = await mot('x' + p, () => F.loadAsync(ma_hoa(p)));
  const s = SkeletonUtils.clone(g); s.animations = g.animations; return s;
}
export async function obj(p) {
  const g = await mot('o' + p, async () => {
    const thu = p.slice(0, p.lastIndexOf('/') + 1), l = new OBJLoader();
    try { const m = await new MTLLoader().setPath(ma_hoa(thu)).loadAsync(encodeURIComponent(p.slice(thu.length).replace(/\.obj$/i, '.mtl'))); m.preload(); l.setMaterials(m); } catch { /* không có tệp màu */ }
    return l.loadAsync(ma_hoa(p));
  });
  return g.clone(true);
}
export async function stl(p, vatlieu, lam_muot = false) {
  let g = await mot('s' + p, () => S.loadAsync(ma_hoa(p)));
  if (lam_muot) { g = g.clone(); g.deleteAttribute('normal'); g = mergeVertices(g); g.computeVertexNormals(); }
  return new THREE.Mesh(g, vatlieu);
}
export async function hdr(ten) {
  const t = await mot('h' + ten, () => new HDRLoader().loadAsync(`/tai-ve/hdri/${ten}.hdr`));
  t.mapping = THREE.EquirectangularReflectionMapping; return t;
}
const DINH = { 'furniture-kit': 'GLTF format', 'space-kit': 'GLTF format', 'nature-kit': 'GLTF format' };
export const kn = (bo, ten, o = {}) => glb(`/tai-ve/kenney/${bo}/Models/${DINH[bo] || 'GLB format'}/${ten}.glb`).then((g) => chuan(g, o));
export const ph = async (ten, o = {}) => {
  const ds = await mot('ds', async () => (await fetch('/khung/ds-polyhaven.json')).json());
  const g = await glb('/' + ds[ten]); g.traverse((m) => { if (m.isMesh && /glass|lens/i.test(m.material.name)) m.material = kinh('#ffffff', { opacity: 0.12 }); }); return chuan(g, o);
};
export const nasa = async (p, o = {}) => {
  const g = await glb(`/tai-ve/nasa-3d/3D Models/${p}.glb`);
  const c = (m) => { // vật liệu tự phát sáng thì đổi sang vật liệu nhận sáng; tím lạ của tấm pin thì đổi về xanh
    const n = m.isMeshBasicMaterial ? new THREE.MeshStandardMaterial({ name: m.name, map: m.map, color: m.color, side: m.side, transparent: m.transparent, opacity: m.opacity, roughness: 0.6 }) : m.clone();
    if (n.emissive) n.emissive.set(0); const h = { h: 0, s: 0, l: 0 }; n.color.getHSL(h); if (!n.map && h.s > 0.25 && h.h > 0.62 && h.h < 0.85) n.color.set(o.pin || '#26376f'); return n;
  };
  g.traverse((m) => { if (m.isMesh) m.material = Array.isArray(m.material) ? m.material.map(c) : c(m.material); }); return chuan(g, o);
};
// Ống đổi cỡ dọc theo đường cong: thân thú, vòi, cổ, đuôi. ds: [x, y, z, bán kính, độ dẹt ngang (mặc định 1)]
export function ongDoi(ds, m, { doan = 60, vong = 24, kin = true, go = 0 } = {}) {
  const c = new THREE.CatmullRomCurve3(ds.map((p) => V(p[0], p[1], p[2])), false, 'centripetal'), n = ds.length, p = [], u = [], ix = []; const tn = V(), bn = V(), nn = V(), t = V();
  const nd = (k, j) => { const x = k * (n - 1), i = Math.min(n - 2, Math.floor(x)), f = x - i, a = ds[Math.max(0, i - 1)][j] ?? 1, b = ds[i][j] ?? 1, d = ds[i + 1][j] ?? 1, e = ds[Math.min(n - 1, i + 2)][j] ?? 1; return Math.max(0, 0.5 * (2 * b + (d - a) * f + (2 * a - 5 * b + 4 * d - e) * f * f + (3 * b - a - 3 * d + e) * f ** 3)); };
  let truoc = null;
  for (let i = 0; i <= doan; i++) { const k = i / doan; c.getPoint(k, t); c.getTangent(k, tn); if (!truoc) { nn.set(0, 1, 0); if (Math.abs(tn.y) > 0.9) nn.set(0, 0, 1); } else nn.copy(truoc); bn.crossVectors(tn, nn).normalize(); nn.crossVectors(bn, tn).normalize(); truoc = nn.clone(); const r = nd(k, 3), w = nd(k, 4); for (let j = 0; j <= vong; j++) { const a = (j / vong) * Math.PI * 2, g = go ? 1 + go * fbm3(t.x * 9 + Math.cos(a), t.y * 9 + Math.sin(a), t.z * 9, 3) : 1; p.push(t.x + (nn.x * Math.cos(a) + bn.x * Math.sin(a) * w) * r * g, t.y + (nn.y * Math.cos(a) + bn.y * Math.sin(a) * w) * r * g, t.z + (nn.z * Math.cos(a) + bn.z * Math.sin(a) * w) * r * g); u.push(j / vong, k); } }
  for (let i = 0; i < doan; i++) for (let j = 0; j < vong; j++) { const a = i * (vong + 1) + j, b = a + vong + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  if (kin) for (const [i, d] of [[0, 1], [doan, -1]]) { const k = i / doan; c.getPoint(k, t); const s = p.length / 3; p.push(t.x, t.y, t.z); u.push(0.5, k); for (let j = 0; j < vong; j++) { const a = i * (vong + 1) + j; d > 0 ? ix.push(s, a + 1, a) : ix.push(s, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals();
  const q = g.attributes.normal; for (let i = 0; i <= doan; i++) { const a = i * (vong + 1), b = a + vong; const x = q.getX(a) + q.getX(b), y = q.getY(a) + q.getY(b), z = q.getZ(a) + q.getZ(b), l = Math.hypot(x, y, z) || 1; q.setXYZ(a, x / l, y / l, z / l); q.setXYZ(b, x / l, y / l, z / l); } return luoi(g, m);
}

// Đưa mẫu về cỡ mong muốn: cao, dai (cạnh lớn nhất). san: đáy chạm y = 0.
export function chuan(o, { cao, dai, rong, san = true, xoay = 0, tai = null, giua = true, giu = false, bong = true } = {}) {
  const n = new THREE.Group(); n.add(o);
  if (!giu) {
    o.updateMatrixWorld(true);
    const b = hopBao(o), k = b.getSize(V());
    const ti = cao ? cao / k.y : dai ? dai / Math.max(k.x, k.y, k.z) : rong ? rong / k.x : 1;
    const c = b.getCenter(V());
    const g = new THREE.Group(); n.remove(o); g.add(o); n.add(g);
    g.scale.setScalar(ti);
    g.position.set(giua ? -c.x * ti : 0, san ? -b.min.y * ti : giua ? -c.y * ti : 0, giua ? -c.z * ti : 0);
  }
  n.rotation.y = xoay; if (tai) n.position.set(...tai);
  n.animations = o.animations || [];
  if (bong) n.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } });
  return n;
}
export function hopBao(o) { // hộp bao tính cả xương, để mẫu có xương không bị sai cỡ
  const b = new THREE.Box3(), v = V();
  o.traverse((m) => {
    if (!m.isMesh || !m.geometry.attributes.position) return;
    if (m.isSkinnedMesh) { m.skeleton.update(); const p = m.geometry.attributes.position, buoc = Math.max(1, Math.floor(p.count / 1500)); for (let i = 0; i < p.count; i += buoc) { m.getVertexPosition(i, v); b.expandByPoint(v.applyMatrix4(m.matrixWorld)); } }
    else { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); }
  });
  return b;
}
export function dong(o, ten, lech = 0) { // chạy động tác có sẵn của mẫu, trả về hàm đặt thời gian
  const clip = typeof ten === 'number' ? o.animations[ten] : o.animations.find((a) => a.name.toLowerCase().includes(ten.toLowerCase())) || o.animations[0];
  if (!clip) return () => {};
  const m = new THREE.AnimationMixer(o); m.clipAction(clip).play();
  return (t) => m.setTime((t + lech) % clip.duration);
}
export function son(o, m) { o.traverse((x) => { if (x.isMesh) x.material = typeof m === 'function' ? m(x.material, x) : m; }); return o; }

// ---------- vật liệu ----------
export const vl = (m, o = {}) => new THREE.MeshStandardMaterial({ color: m, roughness: 0.65, metalness: 0, ...o });
export const vlDa = (m, o = {}) => new THREE.MeshPhysicalMaterial({ color: m, roughness: 0.5, sheen: 0.4, sheenRoughness: 0.5, sheenColor: mau('#ff9a7a'), ...o });
export const kinh = (m = '#ffffff', o = {}) => new THREE.MeshPhysicalMaterial({ color: m, roughness: 0.04, metalness: 0, transparent: true, opacity: 0.22, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, ...o });
export const sangRuc = (m, manh = 1) => new THREE.MeshBasicMaterial({ color: mau(m).multiplyScalar(manh), toneMapped: manh <= 1 ? true : true });
export async function pbr(id, { lap = [1, 1], ...o } = {}) {
  const p = `/tai-ve/ambientcg/${id}/${id}_1K-JPG_`;
  const co = async (k, s) => { try { return await texf(p + k + '.jpg', { srgb: s, lap }); } catch { return null; } };
  const [map, normalMap, roughnessMap, metalnessMap] = await Promise.all([co('Color', true), co('NormalGL', false), co('Roughness', false), /^Metal/.test(id) ? co('Metalness', false) : null]);
  return new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap, metalnessMap, metalness: metalnessMap ? 1 : 0, roughness: 1, ...o });
}

// ---------- hình khối ----------
export const nhom = (...a) => { const g = new THREE.Group(); a.flat(9).forEach((x) => x && g.add(x)); return g; };
export const dat = (o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s); return o; };
const luoi = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
export { luoi };
export const hop = (w, h, d, m, bo = 0) => luoi(bo ? new RoundedBoxGeometry(w, h, d, 4, bo) : new THREE.BoxGeometry(w, h, d), m);
export const tru = (r1, r2, h, m, n = 40, ho = false) => luoi(new THREE.CylinderGeometry(r1, r2, h, n, 1, ho), m);
export const cau = (r, m, n = 48) => luoi(new THREE.SphereGeometry(r, n, n / 2), m);
export const nang = (r, l, m) => luoi(new THREE.CapsuleGeometry(r, l, 8, 20), m); // viên nang, tay chân
export const xuyen = (R, r, m, n = 64, cung = Math.PI * 2) => luoi(new THREE.TorusGeometry(R, r, 16, n, cung), m);
export const tien = (ds, m, n = 64) => luoi(new THREE.LatheGeometry(ds.map((p) => new THREE.Vector2(p[0], p[1])), n), m); // tiện tròn
export const ong = (ds, r, m, n = 64, kin = false) => luoi(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ds.map((p) => V(...p)), kin), n, r, 10, kin), m);
export const san = (w, d, m, chia = 1) => { const o = luoi(new THREE.PlaneGeometry(w, d, chia, chia), m); o.rotation.x = -Math.PI / 2; return o; };
export function don(ds, day, m, vat = 0) { // đùn một hình phẳng
  const s = new THREE.Shape(ds.map((p) => new THREE.Vector2(p[0], p[1])));
  return luoi(new THREE.ExtrudeGeometry(s, { depth: day, bevelEnabled: vat > 0, bevelSize: vat, bevelThickness: vat, bevelSegments: 3, curveSegments: 24 }), m);
}
export function nhieu(khuon, n, ham) { // nhân bản một mẫu nhiều lần mà vẫn nhẹ
  const g = new THREE.Group(), o = new THREE.Object3D(), c = [];
  for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); if (ham(o, i) === false) continue; o.updateMatrix(); c.push(o.matrix.clone()); }
  khuon.updateMatrixWorld(true);
  khuon.traverse((m) => {
    if (!m.isMesh) return;
    const im = new THREE.InstancedMesh(m.geometry, m.material, c.length), t = new THREE.Matrix4();
    c.forEach((x, i) => im.setMatrixAt(i, t.multiplyMatrices(x, m.matrixWorld)));
    im.castShadow = im.receiveShadow = true; im.frustumCulled = false; g.add(im);
  });
  return g;
}
export function matDat({ w = 60, chia = 220, cao = 1, tan = 0.12, hat = 1, m, phang = 0, them = null }) { // mặt đất gồ ghề
  const g = new THREE.PlaneGeometry(w, w, chia, chia); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); let y = fbm(x * tan + hat * 13.7, z * tan - hat * 7.3, 5) * cao; if (phang) y *= muot(phang * 0.4, phang, Math.hypot(x, z)); if (them) y += them(x, z); p.setY(i, y); }
  g.computeVertexNormals(); const o = luoi(g, m); o.castShadow = false; return o;
}
const bam = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function nh2(x, y) { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return tron(tron(bam(i, j), bam(i + 1, j), u), tron(bam(i, j + 1), bam(i + 1, j + 1), u), v) * 2 - 1; }
export function fbm(x, y, n = 5) { let a = 0.5, s = 0; for (let k = 0; k < n; k++) { s += a * nh2(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.4; a *= 0.5; } return s; }
const bam3 = (x, y, z) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
export function nh3(x, y, z) { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = x - i, g = y - j, h = z - k, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), w = h * h * (3 - 2 * h); const m = (a) => tron(tron(bam3(i, j, a), bam3(i + 1, j, a), u), tron(bam3(i, j + 1, a), bam3(i + 1, j + 1, a), u), v); return tron(m(k), m(k + 1), w) * 2 - 1; }
export function fbm3(x, y, z, n = 4) { let a = 0.5, s = 0; for (let k = 0; k < n; k++) { s += a * nh3(x, y, z); x = x * 2.03 + 17.1; y = y * 2.03 - 9.4; z = z * 2.03 + 4.7; a *= 0.5; } return s; }
export function hoLom(r, sau) { // miệng hố va chạm: trả về độ cao theo khoảng cách d
  return (d) => { const x = d / r; if (x > 2.2) return 0; return x < 1 ? sau * (x * x * 1.25 - 1) : sau * 0.25 * Math.exp(-(x - 1) * 3.2); };
}

// ---------- đoạn mã tô bóng dùng chung ----------
export const NHIEU = /* glsl */`
vec3 h33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float nh(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(mix(dot(h33(i),f),dot(h33(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h33(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h33(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
 mix(mix(dot(h33(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h33(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h33(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h33(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<8;i++){if(i>=n)break;s+=a*nh(p);p=p*2.03+17.1;a*=.5;}return s;}
float gan(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<8;i++){if(i>=n)break;s+=a*(1.-abs(nh(p))*2.);p=p*2.07+9.2;a*=.5;}return s;}
`;
export const RA = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
export const to = (o) => new THREE.ShaderMaterial(o);

export function khiQuyen(r, m = '#6fb4ff', { manh = 1, day = 0.09, huong = V(1, 0.25, 0.6), dem = 0 } = {}) { // viền khí quyển
  const o = new THREE.Mesh(new THREE.SphereGeometry(r * (1 + day), 96, 64), to({
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    uniforms: { m: { value: mau(m) }, k: { value: manh }, r: { value: r }, R: { value: r * (1 + day) }, sun: { value: huong.clone().normalize() }, dem: { value: dem } },
    vertexShader: 'varying vec3 vW;varying vec3 vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=(modelMatrix*vec4(0,0,0,1)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform vec3 m,sun;uniform float k,r,R,dem;varying vec3 vW,vC;
    void main(){vec3 d=normalize(vW-cameraPosition);vec3 o=cameraPosition-vC;float b=dot(o,d);vec3 g=o-b*d;float h=length(g);float x=(h-r)/(R-r);if(x>1.)discard;
    float a=x<0.?exp(x*6.):pow(1.-x,2.6);float s=dot(normalize(g),sun);float l=smoothstep(-.35,.55,s)*(1.-dem)+dem;
    vec3 c=mix(m,vec3(1.,.45,.2),smoothstep(.35,-.15,s)*.55*step(0.,s+.4));gl_FragColor=vec4(c*a*l*k*1.35,1.);${RA}}`,
  }));
  o.renderOrder = 3; return o;
}
export function quang(m, co, manh = 1, mu = 2.2) { // quầng sáng luôn quay về máy
  const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), to({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { m: { value: mau(m) }, k: { value: manh }, co: { value: co }, mu: { value: mu } },
    vertexShader: 'varying vec2 u;uniform float co;void main(){u=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0,0,0,1);p.xy+=position.xy*co*2.;gl_Position=projectionMatrix*p;}',
    fragmentShader: `varying vec2 u;uniform vec3 m;uniform float k,mu;void main(){float d=length(u);if(d>1.)discard;gl_FragColor=vec4(m*k*pow(1.-d,mu),1.);${RA}}`,
  }));
  s.frustumCulled = false; s.renderOrder = 4; return s;
}

// Hạt: vị trí tính trong card vẽ từ hạt giống r (4 số 0..1) và thời gian t. ham: đoạn GLSL gán p (vị trí), s (cỡ), c (màu, độ đục).
export function hat(n, ham, { cong = true, hat: g = 7, mem = 1.6, u = {}, them = '', cat = '' } = {}) {
  const r = ngau(g), a = new Float32Array(n * 4); for (let i = 0; i < a.length; i++) a[i] = r();
  const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); b.setAttribute('r', new THREE.BufferAttribute(a, 4));
  const m = to({
    transparent: true, depthWrite: false, blending: cong ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: { t: { value: 0 }, caoK: { value: 540 }, ...Object.fromEntries(Object.entries(u).map(([k, v]) => [k, { value: v }])) },
    vertexShader: `attribute vec4 r;uniform float t,caoK;varying vec4 vc;varying float vr;${them}\n${NHIEU}
    void main(){vec3 p=vec3(0.);float s=.1;vec4 c=vec4(1.);${ham}\nvec4 e=modelViewMatrix*vec4(p,1.);vc=c;vr=r.w;gl_Position=projectionMatrix*e;gl_PointSize=clamp(s*caoK*projectionMatrix[1][1]*.5/max(.001,-e.z),0.,caoK*1.6);if(c.a<=0.)gl_PointSize=0.;}`,
    fragmentShader: `varying vec4 vc;varying float vr;uniform float t;${cat ? NHIEU : ''}void main(){vec2 q=gl_PointCoord*2.-1.;float d=length(q);if(d>1.)discard;float a=pow(1.-d,${mem.toFixed(2)});vec4 c=vc;${cat}gl_FragColor=vec4(c.rgb${cong ? '*c.a*a' : ''},${cong ? '1.' : 'c.a*a'});${RA}}`,
  });
  const o = new THREE.Points(b, m); o.frustumCulled = false; o.renderOrder = 5; o.dat = (t) => { m.uniforms.t.value = t; }; return o;
}
export function capHat(goc, t) { goc.traverse((o) => { if (o.dat) o.dat(t); const u = o.material?.uniforms; if (u?.uT) u.uT.value = t; }); }

// ---------- chữ ----------
export function bangChu(w, h, ham, { px = 256, trong = true } = {}) { // tấm phẳng w x h, vẽ bằng canvas
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px);
  const x = c.getContext('2d'); x.textAlign = 'center'; x.textBaseline = 'middle'; ham(x, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, transparent: trong, roughness: 0.8, side: THREE.DoubleSide, alphaTest: trong ? 0.02 : 0 }));
  o.ctx = x; o.tex = t; return o;
}
export const FONT = '"Be Vietnam Pro", "Noto Sans", "DejaVu Sans", sans-serif';
export const chuTam = (s, w, h, { nen = null, m = '#fff', co = 0.6, dam = 800 } = {}) => bangChu(w, h, (x, W, H) => {
  if (nen) { x.fillStyle = nen; x.fillRect(0, 0, W, H); } x.fillStyle = m;
  const ds = s.split('\n'); let f = (H * co) / ds.length; x.font = `${dam} ${f}px ${FONT}`;
  const mx = Math.max(...ds.map((d) => x.measureText(d).width)); if (mx > W * 0.92) { f *= (W * 0.92) / mx; x.font = `${dam} ${f}px ${FONT}`; }
  ds.forEach((d, i) => x.fillText(d, W / 2, H / 2 + (i - (ds.length - 1) / 2) * f * 1.18));
});

// ---------- ánh sáng ----------
export function denSang(kieu, scene) {
  const them = (l, x, y, z) => { l.position.set(x, y, z); scene.add(l); return l; };
  const mt = (m, k, x, y, z, vung = 14) => { const l = them(new THREE.DirectionalLight(m, k), x, y, z); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, { left: -vung, right: vung, top: vung, bottom: -vung, near: 0.1, far: 120 }); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.03; return l; };
  const bk = (a, b, k) => scene.add(new THREE.HemisphereLight(a, b, k));
  if (kieu === 'vu-tru') { them(new THREE.DirectionalLight('#fff6e8', 3.4), 10, 2.5, 6); bk('#8fa8d8', '#0a0c14', 0.06); }
  else if (kieu === 'tau') { them(new THREE.DirectionalLight('#fff6e8', 3.6), 8, 6, 7); them(new THREE.DirectionalLight('#6f9cff', 0.7), -8, -2, -6); bk('#a8bbe0', '#20242e', 0.35); }
  else if (kieu === 'studio') { mt('#fff2df', 2.6, 4, 7, 5, 6); them(new THREE.DirectionalLight('#8db4ff', 0.9), -6, 3, -4); bk('#ffffff', '#8a8078', 0.9); }
  else if (kieu === 'ngay') { mt('#fff1d6', 3.2, 9, 14, 8, 16); bk('#bcd9ff', '#8a7a62', 1.15); }
  else if (kieu === 'chieu') { mt('#ffc58a', 3, 12, 7, 6, 16); bk('#9db4dc', '#6a5648', 0.85); }
  else if (kieu === 'dem') { mt('#9db8ff', 0.9, -8, 14, 6, 16); bk('#3a4d7a', '#141420', 0.75); }
  else if (kieu === 'nha') { mt('#ffe2ba', 2, 3, 7, 4, 9); them(new THREE.DirectionalLight('#bcd2ff', 0.6), -5, 4, 3); bk('#fff0dc', '#6d5a4a', 1.05); }
  else if (kieu === 'khong') { them(new THREE.DirectionalLight('#ff7a48', 1.6), 5, 3, -12); bk('#7a3a34', '#20100e', 0.8); }
  else if (kieu === 'trang') { mt('#fffaf0', 4, 12, 7, 5, 18); bk('#808898', '#30302e', 0.12); }
}
