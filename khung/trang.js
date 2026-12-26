import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import * as D from './do-nghe.js';

const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.localClippingEnabled = true; r.shadowMap.type = THREE.PCFShadowMap;
document.body.append(r.domElement);
let hien = null;

window.nap = async (ma, w = 960, h = 540) => {
  await Promise.all([800, 600].map((d) => document.fonts.load(`${d} 40px "Be Vietnam Pro"`, 'Ệ')));
  const n = ma.slice(0, 2);
  const m = (await import(`/tai-san/${n.toLowerCase()}.js`)).default[ma];
  if (!m) throw new Error('chưa có ' + ma);
  r.setSize(w, h, false); r.setPixelRatio(1);
  const scene = new THREE.Scene();
  const s = await m({ r, scene, w, h });
  const c = s.may || {};
  const cam = s.cam || new THREE.PerspectiveCamera(c.fov ?? 35, w / h, c.gan ?? 0.05, c.xa ?? 3000);
  if (!s.cam) { cam.position.set(...(c.tu || [0, 1.2, 6])); cam.lookAt(...(c.nhin || [0, 0, 0])); }
  if (s.g) scene.add(s.g);
  const nen = s.nen ?? 'sao';
  if (nen === 'sao') { const t = await D.tex('nen_ngan_ha'); t.mapping = THREE.EquirectangularReflectionMapping; scene.background = t; scene.backgroundIntensity = s.saoSang ?? 0.35; scene.backgroundRotation.set(...(s.saoXoay ?? [0.6, 1.1, 0.35])); }
  else if (nen === 'studio') { scene.background = new THREE.Color(s.mauNen || '#d9d2c6'); const f = new THREE.Mesh(new THREE.CircleGeometry(60, 48), new THREE.ShadowMaterial({ opacity: 0.28 })); f.rotation.x = -Math.PI / 2; f.receiveShadow = true; f.position.y = s.sanY ?? 0; if (s.coSan !== false) scene.add(f); }
  else if (nen instanceof THREE.Texture) scene.background = nen;
  else if (nen) scene.background = new THREE.Color(nen);
  if (s.moiTruong) { scene.environment = await D.hdr(s.moiTruong); scene.environmentIntensity = s.mtSang ?? 0.6; }
  if (s.suong) scene.fog = new THREE.FogExp2(s.suong[0], s.suong[1]);
  D.denSang(s.sang ?? 'vu-tru', scene);
  r.toneMappingExposure = s.phoi ?? 1;
  let ve = () => r.render(scene, cam);
  if (s.hao) {
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
    const k = new EffectComposer(r, rt); k.setPixelRatio(1); k.setSize(w, h);
    k.addPass(new RenderPass(scene, cam)); k.addPass(new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), s.hao[0], s.hao[1] ?? 0.6, s.hao[2] ?? 0.85)); k.addPass(new OutputPass());
    ve = () => k.render();
  }
  hien = { s, cam, scene, ve, h };
  scene.traverse((o) => { const u = o.material?.uniforms; if (u?.caoK) u.caoK.value = h; });
  return { t: s.t ?? 2, tam: 0, ra: s.ra || null };
};
window.ve = async (t, q = 0.92, dinhdang = 'image/jpeg') => {
  const { s, cam, scene, ve } = hien;
  await s.cap?.(t, cam, scene); D.capHat(scene, t);
  ve();
  if (s.phu) { // tài sản có lớp phủ 2D: ghép canvas 2D lên trên
    const c = document.createElement('canvas'); c.width = r.domElement.width; c.height = r.domElement.height; const x = c.getContext('2d');
    x.drawImage(r.domElement, 0, 0); s.phu(x, c.width, c.height, t); return c.toDataURL(dinhdang, q);
  }
  return r.domElement.toDataURL(dinhdang, q);
};
window.datMay = ([x, y, z, a, b, c, f]) => { const m = hien.cam; m.position.set(x, y, z); m.fov = f || m.fov; m.updateProjectionMatrix(); m.lookAt(a, b, c); };
window.xong = () => { if (!hien) return; hien.scene.traverse((o) => { o.geometry?.dispose?.(); for (const m of [o.material].flat()) m?.dispose?.(); }); r.renderLists.dispose(); hien = null; };
window.san_sang = true;
