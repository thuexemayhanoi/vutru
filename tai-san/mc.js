// MC: bổ đôi ra xem bên trong. Tỉ lệ các lớp lấy theo số liệu đo hoặc mô hình đang được chấp nhận, ghi ở cột lop.
import * as D from '../khung/do-nghe.js';
import { traiDat, hanhTinh, vanhDai, ngoiSao, daXam, daNgau, NANG } from './tt.js';
const { THREE, V, tex, vl, nhom, to, NHIEU, RA } = D;

// Nửa quả cầu giữ nguyên bản đồ: mỗi nửa chỉ lấy một nửa kinh độ
function nuaCau(r, phi, n = 128) {
  const g = new THREE.SphereGeometry(r, n / 2, n / 2 + 32, phi, Math.PI), u = g.attributes.uv;
  for (let i = 0; i < u.count; i++) u.setX(i, (phi + u.getX(i) * Math.PI) / (2 * Math.PI));
  return g;
}
// Mặt cắt tròn. lop: [bán kính ngoài (0..1), màu trong, màu ngoài, độ nóng 0..1, độ cuộn, kiểu vân]
export function matCat(r, lop, { sang = 1, vien = 0.6 } = {}) {
  const n = lop.length, L = (i, k) => lop[Math.min(i, n - 1)][k];
  const mang = (f) => Array.from({ length: 8 }, (_, i) => f(i));
  return new THREE.Mesh(new THREE.CircleGeometry(r, 160), to({
    side: THREE.DoubleSide,
    uniforms: { b: { value: mang((i) => (i < n ? L(i, 0) : 9)) }, a1: { value: mang((i) => D.mau(L(i, 1))) }, a2: { value: mang((i) => D.mau(L(i, 2))) }, nong: { value: mang((i) => L(i, 3)) }, cuon: { value: mang((i) => L(i, 4)) }, kieu: { value: mang((i) => L(i, 5) ?? 0) }, uT: { value: 0 }, R: { value: r }, k: { value: sang }, ve: { value: vien }, sun: { value: NANG } },
    vertexShader: 'varying vec2 q;varying vec3 vN,vW;uniform float R;void main(){q=position.xy/R;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform float b[8],nong[8],cuon[8],kieu[8];uniform vec3 a1[8],a2[8],sun;uniform float uT,k,ve;varying vec2 q;varying vec3 vN,vW;${NHIEU}
    void main(){float d=length(q);float g=atan(q.y,q.x);float lech=.006*fbm(vec3(q*7.,1.),4);float x=d+lech;int l=0;float tr=0.;for(int i=0;i<8;i++){if(x>b[i]){tr=b[i];l=i+1;}}if(l>7)l=7;
     float B=min(1.,b[l]);float y=clamp((x-tr)/max(.001,B-tr),0.,1.);vec3 c=vec3(0.);float no=0.,cu=0.,kk=0.;c=mix(a1[l],a2[l],y);no=nong[l];cu=cuon[l];kk=kieu[l];
     vec3 p=vec3(cos(g)*d,sin(g)*d,0.);float n=0.;
     if(kk<.5){vec3 w=vec3(fbm(p*5.+uT*.04,4),fbm(p*5.+9.-uT*.03,4),0.);n=fbm(p*9.+w*cu*2.4+uT*.02,5);}
     else if(kk<1.5){float o=fbm(vec3(g*3.,d*5.,uT*.03),4);n=sin(g*26.+o*7.+sin(d*22.)*1.4)*.22+fbm(vec3(p.xy*13.,uT*.05),4)*.7;}
     else if(kk<2.5){n=sin(d*150.+fbm(p*6.,4)*7.)*.13+fbm(p*17.,5)*.55;}
     else{n=gan(p*8.,5)*.6-.1;}
     c*=1.+n*(.55+.45*cu);float e=9.;for(int i=0;i<8;i++){e=min(e,abs(x-b[i]));}c*=mix(1.,.62,exp(-pow(e/.0045,2.))*ve);
     float L=max(0.,dot(normalize(vN),sun))*.55+.62;vec3 s=mix(c*L,c*(1.25+.9*max(0.,n))+c*c*.5,no);s*=mix(1.,1.-.35*pow(d,6.),1.-no);gl_FragColor=vec4(s*k,1.);${RA}}`,
  }));
}
// mo: 0 còn nguyên, 1 mở hết. vo(phi) trả về nửa vỏ ngoài
export async function boDoi({ r = 1, vo, lop, sang = 1, rong = 1, dep = 1, khe = 0.62 }) {
  const g = new THREE.Group(), nua = [];
  for (const i of [0, 1]) {
    const n = new THREE.Group(), v = await vo(i ? Math.PI : 0), c = matCat(r * 0.999, lop, { sang });
    // SphereGeometry phi 0..pi nằm phía z > 0 của trục; mặt cắt là mặt phẳng z = 0
    v.rotation.y = 0; c.rotation.y = i ? 0 : Math.PI; n.add(v, c); n.scale.y = dep; nua.push(n); g.add(n);
  }
  g.dat_ = (m) => { // m: độ mở
    const k = D.muot(0, 1, m); nua[0].rotation.y = Math.PI / 2 + k * 0.7; nua[1].rotation.y = Math.PI / 2 - k * 0.7;
    nua[0].position.x = r * (0.22 + khe) * k * rong; nua[1].position.x = -r * (0.22 + khe) * k * rong;
  };
  g.nua = nua; g.dat_(1); return g;
}
const voAnh = (map, o = {}) => async (phi) => { // vỏ là hành tinh có bản đồ
  const m = new THREE.MeshStandardMaterial({ map: await tex(map), color: o.m || '#fff', roughness: 1, side: THREE.DoubleSide });
  if (o.pt) { m.normalMap = await tex(o.pt, { srgb: false }); } if (o.bump) { m.bumpMap = await tex(map, { srgb: false }); m.bumpScale = o.bump; }
  return new THREE.Mesh(nuaCau(1, phi), m);
};
const voTraiDat = async (phi) => { const g = await traiDat({ kinhDo: 0, quay: 0, khi: 0, may: 0.55 }); g.dat_cau.geometry = nuaCau(1, phi); g.dat_cau.material.side = THREE.DoubleSide; g.cap = (t) => { g.u.uT.value = t; g.dat_cau.rotation.y = 0; }; g.cap(0); return g; };

export const LOP = { // bán kính theo phần của bán kính hành tinh
  // nguồn chung: NASA Science (từng thiên thể); Sao Thổ và Sao Mộc: mô hình lõi loãng từ Cassini và Juno; Europa, Titan: mô hình đại dương ngầm
  trai_dat: [[0.192, '#fff6c8', '#ffe08a', 1, 0.25], [0.546, '#ffc04a', '#ff7a1c', 1, 1], [0.895, '#e2470f', '#a82a0c', 0.75, 0.9, 1], [0.994, '#7a3018', '#5a2a18', 0.2, 0.4], [1, '#6a5238', '#6a5238', 0, 0.2]],
  mat_troi: [[0.25, '#ffffff', '#fff3b8', 1, 0.15], [0.7, '#ffe58a', '#ffb42e', 1, 0.25, 2], [0.995, '#ff9a1c', '#ff5a08', 1, 1.2, 1], [1, '#ffd070', '#ffd070', 1, 0.2]],
  mat_trang: [[0.14, '#ffcf6a', '#ffb04a', 0.8, 0.2], [0.19, '#f0701c', '#d8500f', 0.8, 0.6], [0.28, '#9a4a28', '#84452c', 0.3, 0.4], [0.97, '#6f6660', '#8a817a', 0, 0.4], [1, '#b8b2aa', '#b8b2aa', 0, 0.3]],
  sao_tho: [[0.6, '#fff0c8', '#c99a5a', 0.7, 0.5], [0.72, '#8fa4b8', '#7c93b4', 0.35, 0.5], [0.97, '#c8b48a', '#e2cd9c', 0.15, 0.5, 2], [1, '#e8d8ae', '#e8d8ae', 0, 0.2]],
  sao_moc: [[0.5, '#fff2d0', '#e0a468', 0.75, 0.6], [0.84, '#8ba0bc', '#5f7ea8', 0.4, 0.8], [0.985, '#c49a74', '#dcbb94', 0.1, 0.6, 2], [1, '#e6cfae', '#e6cfae', 0, 0.2]],
  sao_hoa: [[0.5, '#ffb04a', '#ff7a24', 0.85, 0.7], [0.985, '#a04424', '#7a3420', 0.15, 0.5, 1], [1, '#c4683c', '#c4683c', 0, 0.3]],
  sao_neutron: [[0.3, '#f6faff', '#cfe0ff', 1, 0.3], [0.9, '#9ec2ff', '#4a7ce0', 1, 0.9, 1], [0.985, '#35508c', '#5a78b4', 0.6, 0.4, 3], [1, '#dfeaff', '#dfeaff', 1, 0.2]],
  sao_choi: [[0.94, '#6d7680', '#4c5258', 0, 0.9, 3], [1, '#2c2826', '#2c2826', 0, 0.4]],
  europa: [[0.4, '#c9774a', '#a65a34', 0.35, 0.5], [0.92, '#7c5c48', '#6a5244', 0.05, 0.4], [0.985, '#0c4f8c', '#1f86c8', 0.35, 0.8], [1, '#e8f2fa', '#ffffff', 0, 0.3]],
  titan: [[0.8, '#7f6552', '#6d5a4c', 0.05, 0.5], [0.86, '#8fb0c4', '#a8c6d6', 0, 0.3], [0.97, '#0d4a80', '#2a83b4', 0.3, 0.8], [1, '#cfe2ee', '#e2d2b0', 0, 0.3]],
  diem_vuong: [[0.7, '#7a6658', '#6b5a50', 0.05, 0.5], [0.82, '#174f82', '#2f86b8', 0.2, 0.7], [0.995, '#b9d3e4', '#dbeaf2', 0, 0.3], [1, '#e6d2ba', '#e6d2ba', 0, 0.2]],
};
const MO = (f, { z = 5.3, sang = 'tau', hao = [0.3, 0.6, 0.85], t = 6 } = {}) => async () => {
  const g = await f(); g.rotation.x = 0.16; const n = nhom(g);
  return { g: n, sang, hao, t, cap: (x) => { g.dat_(D.kep(x / 5)); g.traverse((o) => o.cap?.(x)); }, may: { tu: [0, 0.55, z], nhin: [0, 0, 0], fov: 38 } };
};
const sieuMong = (k) => k;
export default {
  MC01: MO(() => boDoi({ vo: voTraiDat, lop: LOP.trai_dat })),
  MC02: MO(() => boDoi({ vo: async (phi) => { const s = ngoiSao({ map: await tex('mat_troi'), hatTo: 11, dom: 0.15, quangManh: 0 }); s.cau.geometry = nuaCau(1, phi); s.cau.material.side = THREE.DoubleSide; const c = s.cap; s.cap = (t) => { c(t); s.cau.rotation.y = 0; }; return s; }, lop: LOP.mat_troi, sang: 0.7 }), { hao: [0.2, 0.7, 0.9] }),
  MC03: MO(() => boDoi({ vo: voAnh('mat_trang', { pt: 'mat_trang_pt' }), lop: LOP.mat_trang })),
  MC04: MO(async () => { const g = await boDoi({ vo: voAnh('sao_tho'), lop: LOP.sao_tho, dep: 0.92, khe: 0.7 }); const v = await vanhDai(1.24, 2.27, { bongR: 0.01 }); const h = nhom(v); h.position.y = 0; h.scale.setScalar(1.18); g.add(h); const d = g.dat_; g.dat_ = (m) => { d(m); const k = D.muot(0, 1, m); h.position.y = -0.2 - k * 1.25; h.rotation.x = 0.1; }; return g; }, { z: 7 }),
  MC05: MO(() => boDoi({ vo: voAnh('sao_moc'), lop: LOP.sao_moc, dep: 0.94 })),
  MC06: MO(() => boDoi({ vo: voAnh('sao_hoa', { pt: 'sao_hoa_pt' }), lop: LOP.sao_hoa })),
  MC07: MO(() => boDoi({ vo: async (phi) => { const s = ngoiSao({ m1: '#d8ecff', m2: '#6aa8ff', m3: '#ffffff', hatTo: 18, dom: 0, sang: 0.7, soi: 0.02, tai: 0.8, quangManh: 0 }); s.cau.geometry = nuaCau(1, phi); s.cau.material.side = THREE.DoubleSide; const c = s.cap; s.cap = (t) => { c(t); s.cau.rotation.y = 0; }; return s; }, lop: LOP.sao_neutron, sang: 0.55 }), { hao: [0.18, 0.6, 0.9] }),
  MC08: MO(() => saoChoiDoi(), { z: 5.4 }),
  MC09: MO(() => boDoi({ vo: voAnh('europa', { bump: 1.2 }), lop: LOP.europa })),
  MC10: MO(() => boDoi({ vo: voAnh('sao_kim_may', { m: '#e8a03c' }), lop: LOP.titan })),
  MC11: MO(() => boDoi({ vo: voAnh('diem_vuong', { bump: 1.5 }), lop: LOP.diem_vuong })),
};
async function saoChoiDoi() { // nhân sao chổi cắt đôi: băng bẩn, nhiều lỗ rỗng
  const g = new THREE.Group(), nua = [];
  for (const i of [0, 1]) {
    const m = daXam('#4b4642'); m.side = THREE.DoubleSide; const mp = new THREE.Plane(V(0, 0, i ? -1 : 1), 0); m.clippingPlanes = [mp];
    const d = daNgau(8, 1, m, 48, 0.3), n = nhom(d); const c = matCat(0.985, LOP.sao_choi); n.add(c);
    // mặt cắt ép theo mép đá
    const p = c.geometry.attributes.position, q = d.geometry.attributes.position, R = new Float32Array(72).fill(0.6);
    for (let k = 0; k < q.count; k++) { const z = q.getZ(k); if (Math.abs(z) < 0.03) { const a = Math.atan2(q.getY(k), q.getX(k)), b = Math.round((a / 6.28319) * 72 + 72) % 72; R[b] = Math.max(R[b], Math.hypot(q.getX(k), q.getY(k))); } }
    for (let k = 1; k < p.count; k++) { const a = Math.atan2(p.getY(k), p.getX(k)), b = ((a / 6.28319) * 72 + 72) % 72, l = Math.floor(b), f = b - l, z = D.tron(R[l], R[(l + 1) % 72], f) * 0.985; p.setXY(k, Math.cos(a) * z, Math.sin(a) * z); }
    c.material.uniforms.R.value = 1.05; c.rotation.y = 0; n.mp = mp; n.goc = mp.clone(); nua.push(n); g.add(n);
  }
  g.dat_ = (m) => { const k = D.muot(0, 1, m); nua[0].rotation.y = Math.PI - k * 1.0 + Math.PI / 2 * 0; nua[1].rotation.y = -Math.PI + Math.PI + k * 1.0 - Math.PI * 0; nua[0].position.x = 0.95 * k; nua[1].position.x = -0.95 * k; };
  g.capCat = () => { g.updateWorldMatrix(true, true); for (const n of nua) n.mp.copy(n.goc).applyMatrix4(n.matrixWorld); };
  const d0 = g.dat_; g.dat_ = (m) => { d0(m); g.capCat(); }; g.canCat = true; return g;
}
