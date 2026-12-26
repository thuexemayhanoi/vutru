// TT: thiên thể. Bản đồ thật của NASA và Solar System Scope; thứ chưa ai chụp gần thì ghi là tưởng tượng.
import * as D from '../khung/do-nghe.js';
const { THREE, V, tex, vl, nhom, khiQuyen, quang, to, NHIEU, RA } = D;
export const NANG = V(1, 0.25, 0.6).normalize(); // hướng nắng chuẩn của cảnh vũ trụ

// ---------- Trái Đất đa năng: một mẫu, đổi số là đổi trạng thái ----------
export async function traiDat(o = {}) {
  const c = { r: 1, ngay: 'dat_ngay', dem: 'dat_dem', pt: 'dat_pt', cao: 'do_cao_0', bang: 0, nong: 0, mucNuoc: 0, may: 0.9, den: 1, khi: 1, toi: 0, huong: NANG, bienCo: 1, quay: 0.02, ...o };
  const [ngay, dem, may, bien, pt, cao] = await Promise.all([tex(c.ngay), tex(c.dem), tex('dat_may', { srgb: false }), tex('dat_bien', { srgb: false }), tex(c.pt, { srgb: false }), D.f16(c.cao)]);
  const m = to({
    uniforms: { ngay: { value: ngay }, dem: { value: dem }, may: { value: may }, bien: { value: bien }, pt: { value: pt }, cao: { value: cao }, sun: { value: c.huong.clone().normalize() }, uMay: { value: c.may }, uDen: { value: c.den }, uBang: { value: c.bang }, uNong: { value: c.nong }, uMuc: { value: c.mucNuoc }, uKhi: { value: c.khi }, uToi: { value: c.toi }, uCo: { value: c.bienCo }, uT: { value: 0 } },
    vertexShader: 'varying vec2 vUv;varying vec3 vP,vW;varying mat3 vM;void main(){vUv=uv;vP=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vM=mat3(modelMatrix);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform sampler2D ngay,dem,may,bien,pt,cao;uniform vec3 sun;uniform float uMay,uDen,uBang,uNong,uMuc,uKhi,uToi,uCo,uT;varying vec2 vUv;varying vec3 vP,vW;varying mat3 vM;${NHIEU}
    void main(){vec3 T=normalize(cross(vec3(0,1,0),vP)+vec3(1e-5,0,0)),B=cross(vP,T);vec3 q=texture2D(pt,vUv).xyz*2.-1.;
     float h=texture2D(cao,vUv).r;float nc=uCo>.5?texture2D(bien,vUv).r:step(h,0.);float n4=fbm(vP*9.,5);
     float nuoc=abs(uMuc)>1.?1.-smoothstep(uMuc-14.,uMuc+14.,h+n4*30.):nc;
     vec3 nn=normalize(vM*normalize(T*q.x*1.3+B*q.y*1.3+vP*max(.2,q.z)));vec3 ng=normalize(vM*vP);
     vec3 col=texture2D(ngay,vUv).rgb;vec3 sau=mix(vec3(.02,.10,.20),vec3(.004,.02,.07),smoothstep(0.,-4000.,h-uMuc));
     if(uMuc>1.){col=mix(col,sau*1.3,nuoc);}
     if(uMuc<-1.){float d=clamp(-h/5200.,0.,1.);vec3 day=mix(vec3(.60,.50,.36),vec3(.34,.25,.19),d)*(.8+.45*n4);day=mix(day,vec3(.80,.77,.70),smoothstep(.05,.35,fbm(vP*22.,4))*.55);col=mix(col,day,nc);col=mix(col,sau,nuoc*nc);}
     float nuocThat=uMuc<-1.?nuoc*nc:max(nuoc,uMuc>1.?0.:nc);
     // băng lan từ hai cực
     float vi=abs(vP.y)+.20*fbm(vP*3.3,5)+.05*n4;float ng2=1.12-uBang*1.5;float b=smoothstep(ng2-.02,ng2+.05,vi)*step(.001,uBang);
     float nut=smoothstep(.80,.97,D_gan(vP*7.));vec3 bang=mix(vec3(.52,.60,.67),vec3(.20,.34,.46),nut*nuocThat)*(.86+.34*n4);col=mix(col,bang,b*.96);
     // nóng chảy
     float g=D_gan(vP*4.2+vec3(uT*.012));float kheN=smoothstep(.70,.98,g+uNong*.24-.10);vec3 vo=mix(vec3(.05,.035,.03),vec3(.13,.08,.06),n4*.5+.5);
     float uN=smoothstep(0.,.35,uNong);col=mix(col,vo,uN);
     float L=dot(nn,sun),Lg=dot(ng,sun);float sang=smoothstep(-.08,.22,Lg)*max(0.,L*.92+.08);
     vec3 v=normalize(cameraPosition-vW);vec3 hv=normalize(sun+v);float bong=pow(max(dot(ng,hv),0.),260.)*nuocThat*(1.-b)*(1.-uN);
     vec3 c=col*sang*2.5*(1.-uToi)+vec3(1.,.93,.8)*bong*.9*sang*(1.-uToi);
     float toi=1.-smoothstep(-.10,.12,Lg);toi=max(toi,uToi);vec3 den=texture2D(dem,vUv).rgb;c+=pow(den,vec3(1.5))*vec3(1.35,1.02,.62)*3.0*toi*uDen*(1.-b*.7)*(1.-uN);
     c+=col*vec3(.05,.08,.14)*(uToi*.5+.10*toi);
     vec2 uvm=vec2(vUv.x+uT*.0006,vUv.y);float mm=texture2D(may,uvm).r*uMay*(1.-uN);float bm=texture2D(may,uvm-vec2(.0016,.0012)).r*uMay*(1.-uN);
     c*=1.-.45*bm*sang;vec3 cm=vec3(1.)*(smoothstep(-.12,.45,Lg)*max(.25,Lg)*1.35*(1.-uToi)+.006);cm=mix(cm,cm*vec3(1.3,.72,.45),smoothstep(.22,-.02,Lg)*.8);c=mix(c,cm,mm*.92);
     c+=vec3(1.9,.40,.05)*kheN*uN*(1.+.3*sin(uT*1.3+n4*9.))+vec3(.55,.09,.012)*smoothstep(.40,.85,g+uNong*.2-.1)*uN;
     float f=pow(1.-max(dot(ng,v),0.),3.2);c+=vec3(.16,.40,1.)*f*uKhi*(smoothstep(-.25,.4,Lg)*.95*(1.-uToi)+.02);gl_FragColor=vec4(c,1.);${RA}}`.replaceAll('D_gan(', 'gan5(').replace('void main(){vec3 T', 'float gan5(vec3 p){return gan(p,5);}\nvoid main(){vec3 T'),
  });
  const g = new THREE.Group(), q = new THREE.Mesh(new THREE.SphereGeometry(c.r, 128, 96), m); g.add(q);
  if (c.khi > 0.01) g.add((g.vien = khiQuyen(c.r, c.mauKhi || '#5aa2ff', { manh: c.khi * 0.95, day: 0.055, huong: c.huong })));
  g.dat_cau = q; g.u = m.uniforms; g.cap = (t) => { m.uniforms.uT.value = t; q.rotation.y = (o.kinhDo ?? -2.6) + t * c.quay; }; g.cap(0);
  return g;
}

// ---------- hành tinh, vệ tinh thường ----------
export async function hanhTinh({ map, pt, r = 1, m = '#ffffff', nham = 1, nghieng = 0, quay = 0.03, khi = null, doNoi = 1, tu = 0, bump = 0 }) {
  const o = new THREE.MeshStandardMaterial({ map: await tex(map), color: m, roughness: nham });
  if (pt) { o.normalMap = await tex(pt, { srgb: false }); o.normalScale.setScalar(doNoi); }
  if (bump) { o.bumpMap = await tex(map, { srgb: false }); o.bumpScale = bump; }
  const q = new THREE.Mesh(new THREE.SphereGeometry(r, 128, 96), o), g = nhom(q); g.rotation.z = nghieng;
  const n = nhom(g); if (khi) n.add(khiQuyen(r, khi[0], { manh: khi[1], day: khi[2] ?? 0.05, huong: NANG }));
  n.cau = q; n.cap = (t) => { q.rotation.y = tu + t * quay; }; n.cap(0); return n;
}
export async function vanhDai(r1, r2, { map = '/tai-ve/dung/vanh_sao_tho.png', m = '#ffffff', duc = 1, bongR = 1, huong = NANG } = {}) {
  const t = await D.texf(map); const g = new THREE.RingGeometry(r1, r2, 256, 4); g.rotateX(-Math.PI / 2);
  return new THREE.Mesh(g, to({
    side: THREE.DoubleSide, transparent: true, depthWrite: false, uniforms: { t: { value: t }, a: { value: r1 }, b: { value: r2 }, m: { value: D.mau(m) }, d: { value: duc }, sun: { value: huong.clone().normalize() }, R: { value: bongR } },
    vertexShader: 'varying vec3 vP,vW,vC,vN;void main(){vP=position;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=(modelMatrix*vec4(0,0,0,1)).xyz;vN=normalize(mat3(modelMatrix)*vec3(0,1,0));gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform sampler2D t;uniform float a,b,d,R;uniform vec3 m,sun;varying vec3 vP,vW,vC,vN;void main(){float k=(length(vP)-a)/(b-a);vec4 c=texture2D(t,vec2(k,.5));
     vec3 p=vW-vC;float s=dot(p,sun);float bg=s<0.?smoothstep(R*.985,R*1.02,length(p-sun*s)):1.;float l=abs(dot(vN,sun))*.8+.45;gl_FragColor=vec4(c.rgb*m*l*2.1*(bg*.97+.03),c.a*d);${RA}}`,
  }));
}

// ---------- sao: bề mặt sôi, tối dần ra mép ----------
export function ngoiSao({ r = 1, m1 = '#ffd27a', m2 = '#ff7a18', m3 = '#fff6d8', hatTo = 9, dom = 0.3, sang = 0.95, quangM = '#ff9a3c', quangCo = 2.2, quangManh = 0.42, soi = 0.12, map = null, tai = 0.35 }) {
  const u = { a: { value: D.mau(m1) }, b: { value: D.mau(m2) }, c: { value: D.mau(m3) }, h: { value: hatTo }, d: { value: dom }, k: { value: sang }, uT: { value: 0 }, s: { value: soi }, tai: { value: tai }, map: { value: map }, co: { value: map ? 1 : 0 } };
  const q = new THREE.Mesh(new THREE.SphereGeometry(r, 128, 96), to({
    uniforms: u, vertexShader: 'varying vec3 vP,vW,vN;varying vec2 vUv;void main(){vUv=uv;vP=normalize(position);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*vP);gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform vec3 a,b,c;uniform float h,d,k,uT,s,tai,co;uniform sampler2D map;varying vec3 vP,vW,vN;varying vec2 vUv;${NHIEU}
    void main(){vec3 q=vP*h;vec3 w=vec3(fbm(q+uT*s,4),fbm(q+7.+uT*s*.8,4),fbm(q+13.,3));float n=fbm(q*1.6+w*2.2+vec3(0,uT*s*1.7,0),5)*.5+.5;float g=gan(vP*h*.55+w,4)*.5+.5;
     float mu=max(0.,dot(normalize(cameraPosition-vW),vN));float dm=smoothstep(.58,.70,fbm(vP*2.6+3.1,4)*.5+.62)*d;
     vec3 e=mix(b,a,smoothstep(.25,.62,n));e=mix(e,c,smoothstep(.55,.95,g*n*1.7));if(co>.5)e=mix(e,texture2D(map,vUv).rgb*1.5,.55);e*=1.-dm*.75;
     e*=mix(tai,1.12,pow(mu,.55));e+=b*pow(1.-mu,4.)*.8;gl_FragColor=vec4(e*k,1.);${RA}}`,
  }));
  const g = nhom(q, quang(quangM, r * quangCo, quangManh, 2.6)); g.cau = q; g.u = u; g.cap = (t) => { u.uT.value = t; q.rotation.y = t * 0.02; }; return g;
}

// ---------- hố đen: dò đường ánh sáng bị bẻ cong ----------
export async function hoDen({ r = 0.5, dia = [3, 11], m1 = '#ffd9a0', m2 = '#ff6a1c', sang = 1, day = 0.0, xoay = 1, nen = 'nen_ngan_ha', nenSang = 0.35, co = 13, buoc = 150, nghieng = 0, trongSuot = false } = {}) {
  const t = await tex(nen); const u = { rs: { value: r }, da: { value: dia[0] }, db: { value: dia[1] }, a: { value: D.mau(m1) }, b: { value: D.mau(m2) }, k: { value: sang }, uT: { value: 0 }, nen: { value: t }, ns: { value: nenSang }, xo: { value: xoay }, im: { value: new THREE.Matrix4() }, R: { value: co }, trong: { value: trongSuot ? 1 : 0 } };
  const o = new THREE.Mesh(new THREE.SphereGeometry(r * co, 48, 32), to({
    uniforms: u, side: THREE.BackSide, transparent: true, depthWrite: false,
    vertexShader: 'varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform float rs,da,db,k,uT,ns,xo,R,trong;uniform vec3 a,b;uniform sampler2D nen;uniform mat4 im;varying vec3 vW;${NHIEU}
    mat3 rx(float x){float c=cos(x),s=sin(x);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float x){float c=cos(x),s=sin(x);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float x){float c=cos(x),s=sin(x);return mat3(c,s,0,-s,c,0,0,0,1);}
    vec3 troi(vec3 d){d=transpose(rx(.6)*ry(1.1)*rz(.35))*d;vec2 uv=vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5);return textureLod(nen,uv,0.).rgb*ns;}
    vec4 dia(vec3 p,vec3 d){float q=length(p.xz);float x=(q-da)/(db-da);if(x<0.||x>1.)return vec4(0.);float w=xo*2.6/pow(q,1.5);float g=atan(p.z,p.x)+uT*w;
     float n=fbm(vec3(cos(g)*q*1.1,sin(g)*q*1.1,q*2.2),5)*.5+.5;float v=fbm(vec3(q*6.,0.,1.),3)*.5+.5;float al=smoothstep(0.,.05,x)*pow(1.-x,1.25)*(.35+1.1*n*v*1.6);
     vec3 t=normalize(vec3(-p.z,0.,p.x))*-xo;float dop=pow(1.+dot(t,d)*-.62/sqrt(q*.35),3.);vec3 c=mix(b,a,pow(1.-x,2.2)*.9+.1*n);c=mix(c,vec3(1.,.96,.9),pow(1.-x,7.)*.8);return vec4(c*dop*(1.15*pow(1.-x,1.6)+.10)*k,clamp(al*1.5,0.,1.));}
    void main(){vec3 o=(im*vec4(cameraPosition,1.)).xyz/rs;vec3 d=normalize((im*vec4(vW,1.)).xyz/rs-o);float bb=dot(o,d);float cc=dot(o,o)-R*R;float h=bb*bb-cc;if(h<0.)discard;float t0=max(0.,-bb-sqrt(h));vec3 p=o+d*t0;vec3 d0=d;
     vec3 hh=cross(p,d);float h2=dot(hh,hh);vec3 col=vec3(0.);float al=0.;bool roi=false;float gn=9e9;
     for(int i=0;i<${buoc};i++){float q=length(p);gn=min(gn,q);if(q<1.){roi=true;break;}if(q>R&&dot(p,d)>0.)break;float st=clamp((q-.9)*.16,.02,.75);if(da<R)st=min(st,max(.03,abs(p.y)*.55+.04));vec3 ac=-1.5*h2*p/pow(q,5.);vec3 dn=d+ac*st;vec3 pn=p+dn*st;
      if(p.y*pn.y<0.){float f=p.y/(p.y-pn.y);vec4 e=dia(mix(p,pn,f),normalize(dn));col+=(1.-al)*e.rgb*e.a;al+=(1.-al)*e.a;if(al>.985)break;}p=pn;d=dn;}
     vec3 df=normalize(d);float mep=1.-smoothstep(R*.55,R*.98,length(cross(o,d0)));vec3 nenC=roi?vec3(0.):troi(normalize(transpose(mat3(im))*mix(d0,df,1.)));nenC+=roi?vec3(0.):a*.35*exp(-pow((gn-1.5)*5.,2.))*k;col+=(1.-al)*nenC*(trong>.5&&!roi?0.:1.);float ap=trong>.5?(roi?1.:min(1.,max(al,max(col.r,max(col.g,col.b))))):max(al,mep);gl_FragColor=vec4(trong>.5?col/max(ap,.001):col,ap);${RA}}`,
  }));
  o.rotation.x = nghieng; o.renderOrder = 1; o.onBeforeRender = () => { u.im.value.copy(o.matrixWorld).invert(); }; const g = nhom(o); g.u = u; g.cap = (x) => { u.uT.value = x; }; return g;
}

// ---------- lỗ sâu: quả cầu nhìn thấy bầu trời bên kia ----------
export async function loSau({ r = 1, ben = 'anh_webb-carina', nen = 'nen_ngan_ha', sang = 1 } = {}) {
  const u = { a: { value: await tex(ben) }, b: { value: await tex(nen) }, r: { value: r }, uT: { value: 0 }, k: { value: sang } };
  const o = new THREE.Mesh(new THREE.SphereGeometry(r * 3, 48, 32), to({
    uniforms: u, transparent: true, depthWrite: false, side: THREE.BackSide, vertexShader: 'varying vec3 vW,vC;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vC=(modelMatrix*vec4(0,0,0,1)).xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `uniform sampler2D a,b;uniform float r,uT,k;varying vec3 vW,vC;${NHIEU}
    mat3 rx(float x){float c=cos(x),s=sin(x);return mat3(1,0,0,0,c,s,0,-s,c);}mat3 ry(float x){float c=cos(x),s=sin(x);return mat3(c,0,-s,0,1,0,s,0,c);}mat3 rz(float x){float c=cos(x),s=sin(x);return mat3(c,s,0,-s,c,0,0,0,1);}
    vec3 troi(vec3 d){d=transpose(rx(.6)*ry(1.1)*rz(.35))*d;return textureLod(b,vec2(atan(d.z,d.x)*.1591549+.5,asin(clamp(d.y,-1.,1.))*.3183099+.5),0.).rgb*.35;}
    void main(){vec3 o=cameraPosition-vC;vec3 d=normalize(vW-cameraPosition);float bb=dot(o,d);vec3 g=o-bb*d;float x=length(g)/r;if(x>3.)discard;vec3 e=normalize(g);
     if(x<1.){float w=asin(min(x,.9999));float ng=w*2.4+pow(x,8.)*3.;vec3 n=normalize(d*cos(ng)+e*sin(ng));vec2 uv=vec2(atan(n.x,-n.z)*.1591549*2.+.5+uT*.004,n.y*.42+.5);vec3 c=textureLod(a,abs(fract(uv*.5)*2.-1.),0.).rgb;c*=1.05-.35*pow(x,6.);c+=vec3(.55,.75,1.)*pow(x,26.)*1.4;gl_FragColor=vec4(c*k,1.);}
     else{float ng=1.1/(x*x*x)*2.2;vec3 n=normalize(d*cos(ng)-e*sin(ng));vec3 c=troi(n)+vec3(.45,.65,1.)*exp(-(x-1.)*13.)*.9;gl_FragColor=vec4(c,1.-smoothstep(2.2,3.,x));}${RA}}`,
  }));
  const g = nhom(o); g.cap = (t) => { u.uT.value = t; }; return g;
}

// ---------- đá, tiểu hành tinh ----------
export const daXam = (m = '#8a8278') => vanDa(m);
export function daNgau(hat = 1, r = 1, m = daXam(), chi = 24, meo = 0.42, min = false) { // tảng đá tự sinh
  const g = D.mergeVertices(new THREE.IcosahedronGeometry(1, chi).deleteAttribute('uv').deleteAttribute('normal')), p = g.attributes.position, v = V(), rn = D.ngau(hat), k = [0.75 + rn() * 0.6, 0.7 + rn() * 0.5, 0.75 + rn() * 0.6], z = rn() * 90;
  const ho = Array.from({ length: min ? 0 : 14 }, () => ({ d: V(rn() - 0.5, rn() - 0.5, rn() - 0.5).normalize(), r: 0.12 + rn() * rn() * 0.42 }));
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let s = 1 + meo * D.fbm3(v.x * 1.4 + z, v.y * 1.4, v.z * 1.4, 2) + (min ? 0.02 : 0.12) * D.fbm3(v.x * 5 + z, v.y * 5, v.z * 5, 3); for (const h of ho) { const a = v.angleTo(h.d); if (a < h.r * 2.2) s += D.hoLom(h.r, h.r * 0.28)(a); } v.multiplyScalar(s * r); p.setXYZ(i, v.x * k[0], v.y * k[1], v.z * k[2]); }
  g.computeVertexNormals(); return D.luoi(g, m);
}
export async function saoChoi({ duoi = true, dai = 9 } = {}) {
  const nhan = nhanSaoChoi(0.55); const g = nhom(nhan);
  if (duoi) {
    const bui = D.hat(5200, `float k=fract(r.x+t*.05);float w=pow(r.y,.6)*(.10+k*1.25);float g=r.z*6.2832;p=vec3(-k*${dai.toFixed(1)},k*k*1.5,0.)+vec3(0.,cos(g)*w,sin(g)*w)+vec3(0,0,nh(vec3(k*3.,r.y*4.,t*.1))*.4*k);s=.10+k*.55;c=vec4(1.,.90,.72,(1.-k)*(1.-k)*.055);`);
    const khi = D.hat(3200, `float k=fract(r.x+t*.12);float w=pow(r.y,.7)*(.06+k*.42);float g=r.z*6.2832;p=vec3(-k*${(dai * 1.25).toFixed(1)},-k*.5,0.)+vec3(0.,cos(g)*w,sin(g)*w);s=.10+k*.34;c=vec4(.35,.62,1.,(1.-k)*.06);`, { hat: 3 });
    const phun = D.hat(1400, `float k=fract(r.x+t*.35);float g=r.y*6.2832,f=acos(1.-2.*r.z);vec3 d=vec3(sin(f)*cos(g),cos(f),sin(f)*sin(g));d.x=abs(d.x);p=d*(.5+k*1.2)-vec3(k*k*1.4,0.,0.);s=.12+k*.35;c=vec4(.85,.95,1.,(1.-k)*.10);`, { hat: 5 });
    g.add(bui, khi, phun, quang('#cfe6ff', 1.9, 0.5, 2.2));
  }
  g.cap = (t) => { nhan.rotation.y = t * 0.12; nhan.rotation.z = 0.5; }; return g;
}
export function nhanSaoChoi(r = 1) { // hai thuỳ dính nhau như 67P; dựng theo dáng chung, không phải bản đo đạc
  const m = daXam('#5a544e'); const a = daNgau(67, r * 0.78, m, 40, 0.5), b = daNgau(68, r * 0.56, m, 36, 0.5), c = daNgau(69, r * 0.36, m, 20, 0.3);
  a.position.set(-r * 0.5, -r * 0.08, 0); b.position.set(r * 0.62, r * 0.26, 0.05); c.position.set(r * 0.16, r * 0.12, 0); return nhom(a, b, c);
}
export async function nganHa({ r = 5, n = 60000, xoan = 2.6 } = {}) {
  const g = nhom(
    D.hat(n, `float k=pow(r.x,.62);float ta=floor(r.y*4.)*1.5708;float lech=(r.z-.5)*abs(r.z-.5)*4.6;float g=ta+log(k*8.+.35)*${xoan.toFixed(2)}+lech*(1.2-k*.6)-t*.02;float q=k*${r.toFixed(1)};float d=(fract(r.w*7.13)-.5)*(fract(r.w*17.7)-.5)*4.;p=vec3(cos(g)*q,d*(.16+.5*exp(-k*6.)),sin(g)*q);float tre=step(.72,fract(r.w*31.7));s=.028+.05*fract(r.w*91.3)+tre*.03;vec3 w=mix(vec3(1.,.80,.55),vec3(.62,.76,1.),smoothstep(.08,.5,k));w=mix(w,vec3(1.,.45,.62),tre*.6*step(.25,k));c=vec4(w*w,.24*(1.-k*.5));`, { mem: 2 }),
    D.hat(1600, `float k=pow(r.x,.7);float ta=floor(r.y*4.)*1.5708;float g=ta+log(k*8.+.35)*${xoan.toFixed(2)}+(r.z-.5)*.5-t*.02;float q=k*${r.toFixed(1)};p=vec3(cos(g)*q,(r.w-.5)*.1,sin(g)*q);s=.7+.7*r.w;c=vec4(mix(vec3(1.,.72,.45),vec3(.38,.52,1.),smoothstep(.1,.5,k)),.016);`, { hat: 11, mem: 1.4 }),
    quang('#ffc27a', r * 0.4, 0.8, 2.6));
  return g;
}
const may = (z = 3.4, x = 0, y = 0.25, fov = 38) => ({ tu: [x, y, z], nhin: [0, 0, 0], fov });
const HT = (o, z = 3.3, hao = [0.25, 0.5, 0.9]) => async () => { const g = await hanhTinh(o); return { g, cap: g.cap, may: may(z), hao }; };
const SAO = (o, z = 4.2, hao = [0.3, 0.7, 0.85]) => async () => { const g = ngoiSao(o); return { g, cap: g.cap, may: may(z), hao, saoSang: 0.22 }; };
const ANH = (ten, z = 1) => async () => { // ảnh thật, máy lướt chậm
  const t = await tex(ten), ti = t.image.width / t.image.height; const o = new THREE.Mesh(new THREE.PlaneGeometry(2 * ti, 2), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
  const h = Math.min(1, ti / (16 / 9)); return { g: o, nen: '#000', cap: (x, cam) => { const k = (h / z) * (1 - 0.012 * x); cam.position.set(0.02 * x - 0.05, 0, k / Math.tan((35 * Math.PI) / 360)); cam.lookAt(cam.position.x, 0, 0); } };
};

export default {
  TT01: async () => { const g = await traiDat(); return { g, cap: g.cap, may: may(3.3), hao: [0.12, 0.6, 0.95] }; },
  TT02: async () => { const g = await traiDat({ huong: V(-1, 0.1, -0.35), kinhDo: -3.35, may: 0.35 }); return { g, cap: g.cap, may: may(3.1), hao: [0.4, 0.5, 0.75], saoSang: 0.45 }; },
  TT03: HT({ map: 'mat_trang', pt: 'mat_trang_pt', doNoi: 1.5, tu: -1.6 }),
  TT04: async () => { const g = ngoiSao({ map: await tex('mat_troi'), hatTo: 11, dom: 0.15 }); return { g, cap: g.cap, may: may(4.2), hao: [0.3, 0.7, 0.85], saoSang: 0.2 }; },
  TT05: HT({ map: 'sao_thuy', pt: 'sao_thuy_pt', doNoi: 1.3, m: '#e9ddd0' }),
  TT06: HT({ map: 'sao_kim_may', m: '#fff0d2', khi: ['#ffdf9a', 0.7, 0.05], quay: -0.04 }),
  TT07: HT({ map: 'sao_kim_dat', pt: 'sao_kim_dat_pt', doNoi: 1.2, khi: ['#ff9a40', 0.5, 0.05] }),
  TT08: HT({ map: 'sao_hoa', pt: 'sao_hoa_pt', doNoi: 1.1, khi: ['#ffb48a', 0.32, 0.03], nghieng: -0.44, tu: 1.4 }),
  TT09: HT({ map: 'sao_moc', khi: ['#ffd9b0', 0.22, 0.02], tu: 2.2, quay: 0.08 }),
  TT10: async () => { const g = await saoTho(); return { g, cap: g.cap, may: { tu: [0, 1.15, 5.4], nhin: [0, 0, 0], fov: 38 }, hao: [0.2, 0.5, 0.9] }; },
  TT11: async () => { const g = await hanhTinh({ map: 'sao_thien_vuong', khi: ['#a8f0ff', 0.35, 0.03] }); const v = await vanhDai(1.6, 2.02, { duc: 0.2, m: '#9fb6c8' }); v.rotation.z = 1.35; g.add(v); return { g, cap: g.cap, may: may(4.6), hao: [0.2, 0.5, 0.9] }; },
  TT12: HT({ map: 'sao_hai_vuong', khi: ['#5a8cff', 0.5, 0.03], nghieng: -0.49 }),
  TT13: HT({ map: 'diem_vuong', bump: 1.5, khi: ['#8ab8ff', 0.14, 0.03], tu: 1.2 }),
  TT14: HT({ map: 'charon', bump: 1.5, tu: 1.0 }),
  TT15: HT({ map: 'sao_kim_may', m: '#e8a03c', khi: ['#ffb45a', 0.8, 0.08] }),
  TT16: HT({ map: 'europa', bump: 1.2, m: '#fff6ea' }),
  TT17: HT({ map: 'io', bump: 1 }),
  TT18: async () => { const g = await hanhTinh({ map: 'enceladus', bump: 4, m: '#aab2bd' }); const p = D.hat(3200, `float k=fract(r.x+t*.10);float v5=floor(r.y*5.)/5.-.4;float g=v5*.55+(r.w-.5)*k*.5;float w=(r.z-.5)*.35;p=vec3(g*(1.+k*2.2),-.93-k*1.25,w*(1.+k*2.));s=.10+k*.34;c=vec4(.62,.80,1.,(1.-k)*(1.-k)*.045);`); g.add(p); return { g, cap: g.cap, may: { tu: [0, -0.25, 3.9], nhin: [0, -0.35, 0], fov: 38 }, hao: [0.3, 0.6, 0.85] }; },
  TT19: async () => { const p = daNgau(19, 1, vl('#ffffff', { map: null, color: '#8b7f74', roughness: 1 }), 48, 0.34), d = daNgau(23, 0.5, vl('#a1917f', { roughness: 1 }), 40, 0.22); p.position.set(-0.75, 0, 0); d.position.set(1.6, 0.35, -0.4); return { g: nhom(p, d), cap: (t) => { p.rotation.y = t * 0.1; d.rotation.y = -t * 0.08; }, may: may(4.4) }; },
  TT20: async () => { const a = await stlDa('Asteroid 101955 Bennu', '#5f5b57', 1), b = nhom(D.dat(daNgau(41, 0.85, daXam('#94866f'), 40, 0.3), 0.32, 0, 0, 0, 0, 0, [1.15, 0.8, 0.85]), D.dat(daNgau(42, 0.5, daXam('#94866f'), 30, 0.3), -0.78, 0.12, 0)); a.position.x = -1.35; b.position.x = 1.35; return { g: nhom(a, b), cap: (t) => { a.rotation.y = t * 0.15; b.rotation.y = 0.6 + t * 0.12; }, may: may(5) }; },
  TT21: async () => { const a = await stlDa('Asteroid 101955 Bennu', '#8a8177', 1.1), b = daNgau(33, 0.22, daXam('#938a80'), 24, 0.2); a.position.x = -0.5; return { g: nhom(a, b), cap: (t) => { a.rotation.y = t * 0.3; const k = 0.5 - t * 0.12; b.position.set(-0.5 + Math.cos(k) * 2.1, 0.1, Math.sin(k) * 2.1); }, may: may(4.6) }; },
  TT22: async () => { const g = nhanSaoChoi(1.15); return { g, cap: (t) => { g.rotation.y = 0.35 + t * 0.12; }, may: may(4.6) }; },
  TT23: async () => { const g = await saoChoi(); g.position.x = 2.3; g.rotation.z = -0.22; return { g, cap: g.cap, may: may(8.2, 0, 0.6), hao: [0.45, 0.7, 0.7], t: 6 }; },
  TT24: async () => { const da = [1, 2, 3, 4, 5].map((i) => daNgau(i, 1, daXam(['#8a8074', '#756c63', '#94897b', '#6a645e', '#80776d'][i - 1]), 10)); const r = D.ngau(5); const g = nhom(da.map((d) => D.nhieu(d, 260, (o) => { const a = r() * 6.283, q = 7 + r() * 9; o.position.set(Math.cos(a) * q, (r() - 0.5) * 1.6, Math.sin(a) * q); o.rotation.set(r() * 6, r() * 6, r() * 6); o.scale.setScalar(0.03 + Math.pow(r(), 5) * 0.55); }))); const to_ = da[2].clone(); to_.position.set(-2.4, 0.2, 10.2); to_.scale.setScalar(0.85); g.add(to_); return { g, cap: (t) => { g.rotation.y = t * 0.01; }, may: { tu: [0, 1.6, 14.6], nhin: [0, 0, 0], fov: 45 } }; },
  TT25: async () => { const g = nhom(D.hat(9000, `float g=r.x*6.2832,f=acos(1.-2.*r.y);float q=2.0+pow(r.z,.5)*2.4;p=vec3(sin(f)*cos(g),cos(f),sin(f)*sin(g))*q;s=.018+.03*r.w*r.w;c=vec4(.72,.86,1.,.75);`), D.hat(500, `float g=r.x*6.2832,f=acos(1.-2.*r.y);float q=2.2+r.z*2.2;p=vec3(sin(f)*cos(g),cos(f),sin(f)*sin(g))*q;s=1.6;c=vec4(.25,.42,.8,.016);`, { hat: 9 }), quang('#ffe2a8', 0.35, 1.8, 2.4), D.xuyen(0.34, 0.004, D.sangRuc('#7fb0ff')), D.xuyen(0.5, 0.004, D.sangRuc('#7fb0ff'))); g.children[3].rotation.x = g.children[4].rotation.x = 1.35; return { g, cap: (t) => { g.rotation.y = t * 0.03; }, may: may(8.6, 0, 1.4, 45), hao: [0.4, 0.6, 0.6] }; },
  TT26: SAO({ m1: '#ff6a2c', m2: '#8a1405', m3: '#ffa060', dom: 0.8, sang: 0.95, quangM: '#ff4a1c', hatTo: 7 }),
  TT27: async () => { const g = await hanhTinh({ map: 'tuong_makemake', bump: 2, m: '#c98a6a', khi: ['#ff7a4a', 0.55, 0.05] }); const s = ngoiSao({ r: 0.35, m1: '#ff8a4a', m2: '#a81d08', quangM: '#ff4a1c', quangManh: 0.9 }); s.position.set(3.4, 1.0, -5); return { g: nhom(g, s), cap: (t) => { g.cap(t); s.cap(t); }, may: may(3.6, -0.5), hao: [0.5, 0.7, 0.75] }; },
  TT28: SAO({ m1: '#ff7a30', m2: '#7a1204', m3: '#ffc890', hatTo: 2.3, dom: 0.5, sang: 0.95, quangM: '#ff5018', quangCo: 2.8, quangManh: 0.7, soi: 0.18 }),
  TT29: SAO({ m1: '#ff6a24', m2: '#8a1803', m3: '#ffb060', hatTo: 3.4, dom: 0.35, sang: 0.9, quangM: '#ff3c0c', quangCo: 3, quangManh: 0.85, soi: 0.2 }),
  TT30: SAO({ r: 0.75, m1: '#dfeaff', m2: '#8fb4ff', m3: '#ffffff', hatTo: 14, dom: 0, sang: 1.15, quangM: '#9cc0ff', quangCo: 3.2, quangManh: 0.6, soi: 0.05, tai: 0.7 }),
  TT31: async () => { const g = await hanhTinh({ map: 'sao_moc', m: '#ff5a3a' }); g.cau.material.emissiveMap = g.cau.material.map; g.cau.material.emissive = D.mau('#ff3410'); g.cau.material.emissiveIntensity = 0.75; g.add(quang('#c42a10', 2.1, 0.5)); return { g, cap: g.cap, may: may(3.8), hao: [0.5, 0.7, 0.7] }; },
  TT32: async () => { const g = saoNeutron(); return { g, cap: g.cap, may: may(5.2, 0, 0.8), hao: [0.6, 0.7, 0.7] }; },
  TT33: async () => { const a = ngoiSao({ r: 0.95, m1: '#ffd27a', m2: '#ff8a1c', quangManh: 0.55 }), b = ngoiSao({ r: 0.55, m1: '#ff8a4a', m2: '#a81d08', quangM: '#ff4a1c', quangManh: 0.55 }); return { g: nhom(a, b), cap: (t) => { const k = 0.5 + t * 0.15; a.position.set(Math.cos(k) * -0.95, 0, Math.sin(k) * -0.95); b.position.set(Math.cos(k) * 1.85, 0.1, Math.sin(k) * 1.85); a.cap(t); b.cap(t); }, may: may(7), hao: [0.55, 0.7, 0.75] }; },
  TT34: async () => { const g = await hanhTinh({ map: 'sao_hai_vuong', m: '#33405e' }); g.add(khiQuyen(1, '#6f8cff', { manh: 0.25, day: 0.04, dem: 0.6 })); return { g, cap: g.cap, may: may(3.4), hao: [0.3, 0.6, 0.6], saoSang: 1.1, phoi: 0.75 }; },
  TT35: async () => { const g = await traiDat({ ngay: 'dat_150', pt: 'dat_150_pt', cao: 'do_cao_150', bienCo: 0, den: 0, r: 1.35, mauKhi: '#7ad0ff', khi: 1.25 }); const e = await traiDat({ r: 0.72 }); e.position.set(2.5, 0, 0); g.position.x = -0.75; return { g: nhom(g, e), cap: (t) => { g.cap(t); e.cap(t); }, may: may(5.6), hao: [0.22, 0.6, 0.9] }; },
  TT36: async () => { const g = await hanhTinh({ map: 'sao_tho', m: '#ffc4dc', khi: ['#ffc2e2', 0.9, 0.16] }); g.add(khiQuyen(1.02, '#ffe0f0', { manh: 0.35, day: 0.4 })); return { g, cap: g.cap, may: may(3.9), hao: [0.35, 0.7, 0.8] }; },
  TT37: async () => { const g = await hanhTinh({ map: 'sao_hai_vuong', m: '#8fe0d0', khi: ['#8affea', 0.6, 0.06] }); const s = ngoiSao({ r: 0.4, m1: '#ff9a5a', m2: '#c43a10', quangM: '#ff5a24', quangManh: 0.9 }); s.position.set(3.6, 1.0, -5.5); return { g: nhom(g, s), cap: (t) => { g.cap(t); s.cap(t); }, may: may(3.6, -0.5), hao: [0.5, 0.7, 0.75] }; },
  TT38: async () => { const g = await hoDen(); return { g, cap: g.cap, may: { tu: [0, 0.95, 9.2], nhin: [0, 0, 0], fov: 50 }, hao: [0.28, 0.7, 0.8] }; },
  TT39: async () => { const a = await hoDen({ r: 0.32, co: 9, dia: [2.4, 7], m1: '#ffd9a0', m2: '#ff6a1c' }), b = await hoDen({ r: 0.24, co: 9, dia: [2.4, 7], m1: '#cfe4ff', m2: '#3c7cff' }); return { g: nhom(a, b), cap: (t) => { const k = 0.35 + t * 0.35; a.position.set(Math.cos(k) * -1.75, 0, Math.sin(k) * -1.75); b.position.set(Math.cos(k) * 2.3, 0, Math.sin(k) * 2.3); a.cap(t); b.cap(t); }, may: { tu: [0, 1.0, 8], nhin: [0, 0, 0], fov: 48 }, hao: [0.5, 0.7, 0.75] }; },
  TT40: async () => { const g = await hoDen({ r: 0.5, dia: [3, 12], m1: '#fff0d0', m2: '#ff8a34', sang: 0.62 }); const tia = (h) => D.hat(2600, `float k=fract(r.x+t*.25);float w=pow(r.y,.7)*(.05+k*.42);float g=r.z*6.2832+k*5.;p=vec3(cos(g)*w,${h}*(.35+k*5.),sin(g)*w);s=.12+k*.5;c=vec4(.45,.66,1.,(1.-k)*.05);`); const n = nhom(g, tia('1.'), tia('-1.')); n.rotation.z = 0.3; return { g: n, cap: g.cap, may: { tu: [0, 1.5, 10.5], nhin: [0, 0, 0], fov: 50 }, hao: [0.4, 0.8, 0.75] }; },
  TT41: async () => { const g = await hoDen({ r: 0.085, dia: [2.6, 6], co: 10, m1: '#fff0d8', m2: '#ff9a4a', sang: 1.2, trongSuot: true }); g.position.y = 0.95; const tay = D.dat(D.hop(3, 0.12, 2, vl('#8a6a4a')), 0, 0, 0); return { g: nhom(g, tay), cap: g.cap, nen: 'studio', mauNen: '#2b2f3a', sang: 'studio', may: { tu: [0, 1.25, 3.2], nhin: [0, 0.75, 0], fov: 38 }, hao: [0.5, 0.6, 0.8] }; },
  TT42: async () => { const g = await loSau(); return { g, cap: g.cap, may: may(5.4), hao: [0.3, 0.6, 0.8] }; },
  TT43: async () => { const g = await nganHa(); g.rotation.x = 0.1; return { g, may: { tu: [0, 4.6, 8.4], nhin: [0, -0.3, 0], fov: 45 }, hao: [0.2, 0.6, 0.7], nen: '#020308' }; },
  TT44: ANH('anh_andromeda', 1.05),
  TT45: async () => { const s = await ANH('anh_webb-cas-a', 1)(); return s; },
  TT46: ANH('anh_webb-carina', 1.05),
  TT47: ANH('anh_webb-sau', 1.7),
  TT48: async () => { const g = ngoiSao({ r: 0.8, m1: '#ffc27a', m2: '#e8601c', quangM: '#ff8a3c', quangManh: 0.8 }); const e = await traiDat({ r: 0.16 }); e.position.set(-1.15, -0.35, 1.6); return { g: nhom(g, e), cap: (t) => { g.cap(t); e.cap(t); g.position.x = 0.9 - t * 0.03; }, may: may(5.4), hao: [0.55, 0.7, 0.75] }; },
  TT49: async () => ({ g: nhom(), saoSang: 1.6, saoXoay: [0, 0, 0], cap: (t, cam) => { cam.rotation.set(0, -Math.PI / 2 - 0.25 + t * 0.012, 0.28, 'YXZ'); }, may: { tu: [0, 0, 0.1], nhin: [0, 0, 0], fov: 62 }, hao: [0.3, 0.5, 0.7] }),
};
export async function stlDa(ten, m, r) { const o = await D.stl(`/tai-ve/nasa-3d/3D Printing/${ten}/${ten}.stl`, vanDa(m), true); return D.chuan(o, { dai: r * 2, san: false }); }
export function vanDa(m = '#8a8278', ti = 2.2, sau = 0.9) { // đá có vân sần, không cần toạ độ ảnh
  const v = vl(m, { roughness: 1 });
  v.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOp=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOp;${NHIEU}float cc(vec3 p){return fbm(p*${ti.toFixed(2)}*3.,5)+.5*gan(p*${ti.toFixed(2)}*1.4,4);}`)
      .replace('#include <normal_fragment_maps>', `{float e=.012;float h=cc(vOp);vec3 g=vec3(cc(vOp+vec3(e,0,0))-h,cc(vOp+vec3(0,e,0))-h,cc(vOp+vec3(0,0,e))-h)/e;normal=normalize(normal-mat3(viewMatrix)*g*${(sau * 0.09).toFixed(4)});}`)
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=.72+.6*(fbm(vOp*4.1,5)*.5+.5);');
  }; return v;
}
export async function saoTho(o = {}) {
  const g = await hanhTinh({ map: 'sao_tho', quay: 0.08 }); g.cau.scale.y = 0.91; const v = await vanhDai(1.24, 2.27, o); const n = nhom(g, v); n.rotation.z = 0.32; n.rotation.x = 0.12; n.vanh = v; const cap = g.cap; n.cap = cap; return n;
}
export function saoNeutron(r = 0.5) {
  const g = ngoiSao({ r, m1: '#d8ecff', m2: '#6aa8ff', m3: '#ffffff', hatTo: 18, dom: 0, sang: 1.2, quangM: '#7ab4ff', quangCo: 3.2, quangManh: 0.6, soi: 0.02, tai: 0.8 });
  const tia = (h) => D.hat(2200, `float k=r.x;float w=pow(r.y,.7)*(.03+k*.42);float g=r.z*6.2832;p=vec3(cos(g)*w,${h}*(${(r * 0.9).toFixed(2)}+k*3.6),sin(g)*w);s=.10+k*.42;c=vec4(.42,.66,1.,(1.-k)*.10);`);
  const truc = nhom(tia('1.'), tia('-1.'));
  const duong = [0, 1, 2, 3, 4, 5].flatMap((i) => [1.5, 2.3].map((L) => { const ds = []; for (let a = 0.32; a <= Math.PI - 0.32; a += 0.08) { const q = r * L * 1.35 * Math.sin(a) ** 2; ds.push([Math.sin(a) * q, Math.cos(a) * q, 0]); } const o = D.ong(ds, 0.006, new THREE.MeshBasicMaterial({ color: '#5a9cff', transparent: true, opacity: 0.55 }), 60); o.rotation.y = (i / 6) * Math.PI * 2; o.castShadow = false; return o; }));
  const n = nhom(g, truc, duong); const goc = nhom(n); n.rotation.z = 0.42; goc.cap = (t) => { g.cap(t); goc.rotation.y = t * 2.2; }; return goc;
}
