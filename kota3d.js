// Peta 3D Kota Surakarta: 54 kelurahan, bangunan OpenStreetMap, dan model Balaikota.
import * as THREE from 'three';
import {OrbitControls} from './lib/jsm/controls/OrbitControls.js';
import {GLTFLoader} from './lib/jsm/loaders/GLTFLoader.js';

const W = 985, H = 723, CX = W / 2, CY = H / 2, BALAI = [575.5, 449];
const KEC = {Banjarsari: 0xfff0b8, Jebres: 0xd3f0b4, Laweyan: 0xffd3ae, 'Pasar Kliwon': 0xc4ecec, Serengan: 0xf7cfe0};
const ATAP = [0xd9552f, 0xc8432a, 0xe8783a, 0xb93a2b, 0x5f8fa8, 0x7b8f9c, 0xe0a24a, 0xd9c7a0, 0x4d9a86, 0xa8322a];
const DINDING = [0xfff6e2, 0xffe3b0, 0xf8f8f2, 0xffd2ba, 0xd5ecdf, 0xcfe6f5, 0xfbe9a6, 0xf3d9e4];
const parse = d => d.split('M').filter(Boolean).map(s => s.replace(/Z/g, '').split('L').map(p => p.split(',').map(Number)));
const kecil = matchMedia('(max-width:820px)').matches || matchMedia('(pointer:coarse)').matches;

// Kisi kota: 1 = bangunan, 2 = jalan atau sungai. Dipakai supaya pohon tidak tumbuh di atap atau di jalan.
const kisi = new Uint8Array(W * H), isi = (x, y, v) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < W && y < H) kisi[y * W + x] ||= v; };
function garisKisi(jalur, lebar) { for (const p of jalur) for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c, d] = p[i], n = Math.ceil(Math.hypot(c - a, d - b) * 1.5); for (let k = 0; k <= n; k++) for (let u = -lebar; u <= lebar; u++) for (let w = -lebar; w <= lebar; w++) isi(a + (c - a) * k / n + u, b + (d - b) * k / n + w, 2); } }
// Acak tetap: kota selalu tampil sama setiap kali dibuka.
let bn = 7; const rnd = () => { bn = (bn * 1664525 + 1013904223) >>> 0; return bn / 4294967296; };

function dalam([x, y], pg) { let c = false; for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) { const [a, b] = pg[i], [e, f] = pg[j]; if ((b > y) !== (f > y) && x < (e - a) * (y - b) / (f - b) + a) c = !c; } return c; }

async function unduh(url, total, maju) {
  const r = await fetch(url); if (!r.ok) throw new Error(url);
  const rd = r.body.getReader(), ch = []; let n = 0;
  for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); n += value.length; maju(Math.min(1, n / total)); }
  return new Blob(ch).text();
}
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

// Bangunan satu kelurahan menjadi satu mesh. Di HP hanya bangunan yang cukup besar yang dibuat.
function bangunan(dv, o, n, ki, mat) {
  const P = [], N = [], C = [], c = new THREE.Color();
  const tri = (a, b, d, w, atas) => {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const L = Math.hypot(x, y, z) || 1;
    if (atas && y < 0) { x = -x; y = -y; z = -z; [b, d] = [d, b]; }
    P.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) { N.push(x / L * 127, y / L * 127, z / L * 127, 0); C.push(w[0], w[1], w[2]); }
  };
  const warna = h => { c.setHex(h); return [c.r * 255, c.g * 255, c.b * 255]; };
  for (let b = 0; b < n; b++) {
    let h = dv.getUint8(o + 1) / 10 * 1.5; const nv = dv.getUint8(o), fl = dv.getUint8(o + 2); o += 3;
    const rt = fl & 7, ci = fl >> 3, pt = [];
    for (let i = 0; i < nv; i++) { pt.push([dv.getUint16(o, true) / 32 - CX, dv.getUint16(o + 2, true) / 32 - CY]); o += 4; }
    let ar = 0; for (let i = 0; i < nv; i++) { const a = pt[i], d = pt[(i + 1) % nv]; ar += a[0] * d[1] - d[0] * a[1]; }
    if (kecil && Math.abs(ar) < 3.2) continue;
    const bx = pt[0][0] - BALAI[0] + CX, bz = pt[0][1] - BALAI[1] + CY, jb = Math.hypot(bx, bz); if (Math.abs(bx) < 13.5 && bz > -14 && bz < 22) continue;
    if (jb < 70) h = Math.min(h, 3 + jb * .05);
    { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pt) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } for (let x = x0; x <= x1 + 1; x++) for (let y = y0; y <= y1 + 1; y++) isi(x + CX, y + CY, 1); }
    if (ar > 0) pt.reverse();
    const w = warna(DINDING[(b * 7 + ki) % DINDING.length]), a = warna(ATAP[ci % ATAP.length]);
    for (let i = 0; i < nv; i++) { const p = pt[i], q = pt[(i + 1) % nv]; tri([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], h, q[1]], w); tri([p[0], 0, p[1]], [q[0], h, q[1]], [p[0], h, p[1]], w); }
    if ((rt === 1 || rt === 3) && nv === 4) {
      const l0 = Math.hypot(pt[1][0] - pt[0][0], pt[1][1] - pt[0][1]), l1 = Math.hypot(pt[2][0] - pt[1][0], pt[2][1] - pt[1][1]);
      const Q = (l0 >= l1 ? pt : [pt[1], pt[2], pt[3], pt[0]]).map(p => [p[0], h, p[1]]), lo = Math.max(l0, l1) || 1, sh = Math.min(l0, l1);
      const mx = (pt[0][0] + pt[2][0]) / 2, mz = (pt[0][1] + pt[2][1]) / 2, dx = (Q[1][0] - Q[0][0]) / lo, dz = (Q[1][2] - Q[0][2]) / lo;
      const hf = rt === 3 ? 0 : Math.max(0, lo / 2 - sh / 2), top = h + (rt === 3 ? sh * .55 : Math.min(sh * .38, 3.3));
      const A = [mx - dx * hf, top, mz - dz * hf], B = [mx + dx * hf, top, mz + dz * hf];
      tri(Q[0], Q[1], B, a, 1); tri(Q[0], B, A, a, 1); tri(Q[2], Q[3], A, a, 1); tri(Q[2], A, B, a, 1); tri(Q[1], Q[2], B, a, 1); tri(Q[3], Q[0], A, a, 1);
    } else for (const t of THREE.ShapeUtils.triangulateShape(pt.map(p => new THREE.Vector2(p[0], p[1])), [])) tri(...t.map(i => [pt[i][0], h, pt[i][1]]), a, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(N), 4, true));
  g.setAttribute('color', new THREE.BufferAttribute(new Uint8Array(C), 3, true));
  const m = new THREE.Mesh(g, mat); m.castShadow = !kecil; m.receiveShadow = true;
  return [m, o];
}

// Jendela digambar oleh shader pada dinding, jadi tidak menambah segitiga.
function jendela(m) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec3 vN;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vN = normal;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec3 vN;').replace('#include <color_fragment>', `#include <color_fragment>
      vec3 nn = normalize(vN);
      if (abs(nn.y) < .3) {
        vec2 q = vec2(dot(vP.xz, vec2(-nn.z, nn.x)) / .62, vP.y / .72); vec2 f = fract(q); float w = max(fwidth(q.x), fwidth(q.y));
        float k = step(.28, f.x) * step(f.x, .72) * step(.3, f.y) * step(f.y, .78) * (1. - smoothstep(.18, .5, w));
        float g = fract(sin(dot(floor(q), vec2(12.9, 78.2))) * 43758.5);
        diffuseColor.rgb = mix(diffuseColor.rgb, g > .82 ? vec3(1., .78, .36) : vec3(.16, .34, .46), k * .85);
        diffuseColor.rgb *= mix(.8, 1., smoothstep(0., .5, vP.y));
      } else if (nn.y > .3 && nn.y < .98) { float g = fract(vP.y * 5.); float w = fwidth(vP.y * 5.); diffuseColor.rgb *= 1. - .16 * step(.72, g) * (1. - smoothstep(.2, .6, w)); }`);
  };
  return m;
}
function langit(scene) {
  const c = document.createElement('canvas'); c.width = 4; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512);
  for (const [p, w] of [[0, '#1f8fd6'], [.3, '#5cbcec'], [.46, '#b5e6f3'], [.5, '#ffe9bf'], [.54, '#d9f1f5'], [1, '#d9f1f5']]) g.addColorStop(p, w); x.fillStyle = g; x.fillRect(0, 0, 4, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const b = new THREE.Mesh(new THREE.SphereGeometry(3000, 24, 32), new THREE.MeshBasicMaterial({map: t, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false})); b.renderOrder = -2; scene.add(b);
  const a = document.createElement('canvas'); a.width = 256; a.height = 128; const y = a.getContext('2d');
  for (const [u, v, d] of [[70, 82, 36], [110, 62, 46], [158, 72, 42], [196, 88, 28], [128, 90, 38]]) { const q = y.createRadialGradient(u, v, d * .3, u, v, d); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)'); y.fillStyle = q; y.fillRect(0, 0, 256, 128); }
  const tw = new THREE.CanvasTexture(a); tw.colorSpace = THREE.SRGBColorSpace;
  for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283 + rnd() * .3, sp = new THREE.Sprite(new THREE.SpriteMaterial({map: tw, fog: false, depthWrite: false, transparent: true, opacity: .9, toneMapped: false})); sp.position.set(Math.cos(an) * 2100, 300 + rnd() * 620, Math.sin(an) * 2100); const l = 480 + rnd() * 420; sp.scale.set(l, l * .42, 1); sp.renderOrder = -1; scene.add(sp); }
}
const instan = (induk, geo, mat, list, bayang) => { const m = new THREE.InstancedMesh(geo, mat, list.length), d = new THREE.Object3D(), c = new THREE.Color(); list.forEach((p, i) => { d.position.set(p[0], p[1], p[2]); d.scale.set(p[3], p[4] ?? p[3], p[5] ?? p[3]); d.rotation.set(0, p[7] || 0, 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); m.setColorAt(i, c.setHex(p[6])); }); m.castShadow = !!bayang; m.receiveShadow = true; induk.add(m); return m; };
const HIJAU = [0x3f9b3c, 0x5db545, 0x2f8748, 0x82c24a, 0x4aa65a];
function pepohonan(scene, map) {
  const L = [], n = kecil ? 1500 : 4200; let coba = 0;
  const kosong = (x, y) => { for (let u = -1; u < 2; u++) for (let w = -1; w < 2; w++) if (kisi[((y | 0) + w) * W + (x | 0) + u]) return false; return true; };
  const kota = parse(map.city)[0]; while (L.length < n && coba++ < n * 14) { const x = rnd() * W, y = rnd() * H; if (!kosong(x, y) || !dalam([x, y], kota)) continue; if (Math.abs(x - BALAI[0]) < 14 && y - BALAI[1] > -15 && y - BALAI[1] < 23) continue; const s = .7 + rnd() * .75; L.push([x - CX, 1.4 + s * 1.15, y - CY, s, s * 1.15, s, rnd() > .965 ? 0xf2a93b : HIJAU[rnd() * 5 | 0], rnd() * 6]); }
  instan(scene, new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({roughness: 1, flatShading: true}), L, !kecil);
  instan(scene, new THREE.CylinderGeometry(.13, .18, 1, 5), new THREE.MeshStandardMaterial({roughness: 1}), L.map(p => [p[0], 1.7, p[2], p[3], 1, p[3], 0x7a5230]), false);
}
function kendaraan(scene, map) {
  const J = [...parse(map.r0), ...parse(map.r1), ...parse(map.r3)].map(p => { const q = [0]; for (let i = 1; i < p.length; i++) q.push(q[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return {p, q, L: q.at(-1)}; }).filter(j => j.L > 9), WR = [0xe5322d, 0xffffff, 0xf4c22b, 0x2f6fd0, 0x2a9d6f, 0x30343b, 0xff8a3c];
  const n = kecil ? 170 : 520, V = Array.from({length: n}, (_, i) => ({j: J[rnd() * J.length | 0], s: rnd(), v: .9 + rnd() * 1.3, a: i % 2 ? 1 : -1, b: i % 11 === 0}));
  const g = new THREE.BoxGeometry(.36, .3, .78); g.translate(0, .16, 0); const m = instan(scene, g, new THREE.MeshStandardMaterial({roughness: .45}), V.map((v, i) => [0, -20, 0, 1, 1, 1, v.b ? 0x1f7fd0 : WR[i % 7]]), false); m.frustumCulled = false; const d = new THREE.Object3D();
  const maju = t => { V.forEach((v, i) => { const {p, q, L} = v.j; let s = ((v.s * L + v.a * v.v * t) % L + L) % L, k = 1; while (k < q.length - 1 && q[k] < s) k++; const f = (s - q[k - 1]) / (q[k] - q[k - 1] || 1), a = p[k - 1], b = p[k], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; d.position.set(a[0] + dx * f - dy / l * .32 * v.a - CX, 1.45, a[1] + dy * f + dx / l * .32 * v.a - CY); d.rotation.set(0, Math.atan2(dx, dy), 0); d.scale.set(v.b ? 1.4 : 1, v.b ? 2 : 1, v.b ? 2.3 : 1); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); m.instanceMatrix.needsUpdate = true; };
  maju(0); return maju;
}
// Halaman Balaikota: rumput, jalan masuk, taman bunga, air mancur, dan umbul-umbul. Satuan mengikuti model (skala .2).
function halaman(g, M) {
  const datar = (w, l, x, z, y, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, l), M(c)); m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true; g.add(m); return m; };
  datar(134, 180, 0, 18, .1, 0xe9dcc2); for (const s of [-1, 1]) datar(42, 62, s * 40, 68, .3, 0x6cc04a); datar(20, 66, 0, 72, .35, 0xf6e7c8); datar(134, 9, 0, 105, .4, 0x5b6470); for (let x = -60; x <= 60; x += 12) datar(6, .9, x, 105, .55, 0xffffff);
  const bunga = [], BW = [0xd9252b, 0xffffff, 0xffc21c]; for (const s of [-1, 1]) { for (let z = 42; z < 98; z += 2) for (let k = 0; k < 2; k++) bunga.push([s * (13 + k * 2) + rnd(), 1, z + rnd(), 1.1, 1, 1.1, BW[(z / 6 | 0) % 3]]); for (let x = 22; x < 60; x += 2) bunga.push([s * x, 1, 98, 1.1, 1, 1.1, BW[(x / 6 | 0) % 3]]); }
  instan(g, new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({roughness: 1, flatShading: true}), bunga, false);
  const ph = []; for (const s of [-1, 1]) for (const [x, z] of [[58, 62], [34, 54], [60, 30], [60, 8], [60, -20], [58, -45]]) ph.push([s * x, 11, z, 5.4 + rnd() * 2, 7, 5.4 + rnd() * 2, HIJAU[rnd() * 5 | 0], rnd() * 6]);
  instan(g, new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({roughness: 1, flatShading: true}), ph, true); instan(g, new THREE.CylinderGeometry(.7, 1, 9, 6), new THREE.MeshStandardMaterial({roughness: 1}), ph.map(p => [p[0], 4, p[2], 1, 1, 1, 0x7a5230]), true);
  // Umbul-umbul merah putih: bagian atas merah, bagian bawah putih.
  const um = []; for (const s of [-1, 1]) for (let i = 0; i < 8; i++) um.push([s * (i < 5 ? 19 : 30 + (i - 5) * 13), 0, i < 5 ? 62 + i * 9 : 101, s]);
  const lebar = y => y < 12 ? 6.8 * (1 - y / 12) * (y / 12) * .75 + 2.4 * y / 12 : 2.4 * Math.sqrt((18 - y) / 6), kain = (a, b) => { const p = new THREE.Shape(); p.moveTo(0, a); for (let i = 0; i <= 12; i++) { const y = a + (b - a) * i / 12; p.lineTo(lebar(y), y); } p.lineTo(0, b); return new THREE.ShapeGeometry(p); };
  const helai = [[kain(0, 9), 0xffffff], [kain(9, 18), 0xd9252b]].map(([geo, color]) => [geo, new THREE.MeshStandardMaterial({color, side: THREE.DoubleSide, roughness: .8})]), ti = new THREE.CylinderGeometry(.16, .2, 20, 5);
  for (const [x, , z, s] of um) { for (const [geo, bahan] of helai) { const f = new THREE.Mesh(geo, bahan); f.position.set(x, 2.5, z); f.scale.set(s * .8, .8, .8); f.castShadow = true; g.add(f); } const t = new THREE.Mesh(ti, M(0xf6e7c8)); t.position.set(x, 10, z); g.add(t); }
  const kl = new THREE.Mesh(new THREE.CylinderGeometry(7, 7.6, 1.6, 28), M(0xffffff)), ar = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.2, .3, 28), M(0x36b6e6, {roughness: .2})), pc = new THREE.Mesh(new THREE.ConeGeometry(1.8, 7, 12, 1, true), new THREE.MeshStandardMaterial({color: 0xe8fbff, transparent: true, opacity: .75, side: THREE.DoubleSide}));
  kl.position.set(0, .9, 76); ar.position.set(0, 1.7, 76); pc.position.set(0, 4.8, 76); pc.rotation.x = Math.PI; g.add(kl, ar, pc);
}

export async function bukaKota(wadah, {maju = () => {}, batal = () => false, klik = () => {}, pin: klikPin = () => {}} = {}) {
  const tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const map = JSON.parse(await unduh('map3d.json', 201484, p => maju(p * .06, 'Memuat 54 kelurahan')));
  const [bldT, tex] = await Promise.all([
    unduh('osm-bld.json', 3730122, p => maju(.06 + p * .7, 'Memuat bangunan kota')),
    new THREE.TextureLoader().loadAsync('peta-siang.jpg')]);
  maju(.8, 'Menyusun kota'); await new Promise(r => setTimeout(r, 30)); if (batal()) return {buang() {}};

  const r = new THREE.WebGLRenderer({antialias: !kecil, powerPreference: 'high-performance'});
  r.setPixelRatio(Math.min(devicePixelRatio, kecil ? 1.5 : 2)); r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false;
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1.06; wadah.prepend(r.domElement);
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog(0xd9f1f5, 900, 3200);
  const cam = new THREE.PerspectiveCamera(36, 1, 1, 4000), ctl = new OrbitControls(cam, r.domElement);
  ctl.enableDamping = !tenang; ctl.maxPolarAngle = 1.38; ctl.minDistance = 18; ctl.maxDistance = 1150;
  scene.add(new THREE.HemisphereLight(0xcfeaff, 0xc9b27a, 1.75));
  const sun = new THREE.DirectionalLight(0xffe9bd, 3); sun.position.set(-330, 520, 260); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(kecil ? 2048 : 4096); sun.shadow.bias = -.0005; sun.shadow.normalBias = .5;
  Object.assign(sun.shadow.camera, {left: -560, right: 560, top: 470, bottom: -470, near: 50, far: 1500}); scene.add(sun);

  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const M = (color, o = {}) => new THREE.MeshStandardMaterial({color, roughness: .92, ...o});
  const tanah = new THREE.Mesh(new THREE.CircleGeometry(2600, 64), M(0xa4bd62)); tanah.rotation.x = -Math.PI / 2; tanah.position.y = -3; tanah.receiveShadow = true; scene.add(tanah);
  const alas = new THREE.Mesh(new THREE.PlaneGeometry(W, H), M(0xc4e29a, {map: tex})); alas.rotation.x = -Math.PI / 2; alas.position.y = -.6; alas.receiveShadow = true; scene.add(alas);
  const texK = tex.clone(); texK.repeat.set(1 / W, 1 / H); texK.offset.set(.5, .5); texK.needsUpdate = true;

  const kel = map.kel.map((k, i) => ({i, n: k.n, k: k.k, c: k.c, pts: parse(k.d)[0]}));
  const byN = Object.fromEntries(kel.map(k => [k.n, k])), tiles = [];
  const bentuk = pts => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x - CX, CY - y)); return s; };
  const buf = b64(JSON.parse(bldT).b64), dv = new DataView(buf.buffer); let o = 4 + 54 * 4;
  const matB = jendela(new THREE.MeshStandardMaterial({vertexColors: true, roughness: .85}));
  langit(scene); garisKisi([...parse(map.r0), ...parse(map.r1), ...parse(map.r2)], 0); garisKisi(parse(map.rivl), 1); garisKisi(parse(map.riva), 2);
  for (const k of kel) {
    const g = new THREE.ExtrudeGeometry(bentuk(k.pts), {depth: 1.4, bevelEnabled: false}); g.rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(g, [M(KEC[k.k], {map: texK}), M(0xc79a5c)]); m.receiveShadow = true; m.userData.k = k; scene.add(m); tiles.push(m); k.m = m;
    k.garis = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(k.pts.map(([x, y]) => new THREE.Vector3(x - CX, 1.9, y - CY))), new THREE.LineBasicMaterial({color: 0x8a4b1c, transparent: true, opacity: .5})); scene.add(k.garis);
    const n = dv.getUint32(4 + k.i * 4, true); let b; [b, o] = bangunan(dv, o, n, k.i, matB); b.position.y = 1.4; scene.add(b);
    if (k.i % 6 === 5) { maju(.8 + k.i / 54 * .15, 'Menyusun kota'); await new Promise(r => setTimeout(r)); }
  }

  // Balaikota, sedikit diperbesar supaya mudah dikenali
  const balai = new THREE.Group(); balai.position.set(BALAI[0] - CX, 1.5, BALAI[1] - CY); balai.scale.setScalar(.2); scene.add(balai);
  try {
    const j = await (await fetch('balaikota.json')).json();
    const g = await new GLTFLoader().parseAsync(b64(j.b64).buffer, '');
    g.scene.traverse(x => { if (x.isMesh) { x.castShadow = x.receiveShadow = true; if (/bendera/.test(x.material.name)) x.material.side = THREE.DoubleSide; } });
    balai.add(g.scene);
    halaman(balai, M);
  } catch (e) { console.warn('Balaikota', e.message); }

  pepohonan(scene, map); const mobil = kendaraan(scene, map);

  // Label dan pin memakai HTML supaya mudah disentuh dan dibaca pembaca layar
  const lap = document.createElement('div'); lap.className = 'lapis'; wadah.append(lap);
  const label = map.lm.map(l => { const d = document.createElement('span'); d.className = 'tempat'; d.textContent = l.n.replace(' (CFD)', ''); lap.append(d); return {d, p: new THREE.Vector3(l.x - CX, /Balaikota/.test(l.n) ? 7 : 8, l.y - CY), u: /Balaikota|Manahan|Keraton|Balapan|UNS/.test(l.n)}; });
  let pins = [], kotor = 2, terbang = null, pilih = null, geser = 0, geserY = 0, mode = 'kota', putar = false;
  const v = new THREE.Vector3();
  const segar = () => { kotor = 2; };
  function letak(e, p, tampil) {
    v.copy(p).project(cam); const ok = tampil && v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
    e.style.display = ok ? '' : 'none'; if (ok) e.style.transform = `translate(${(v.x + 1) / 2 * wadah.clientWidth}px,${(1 - v.y) / 2 * wadah.clientHeight}px)`;
  }
  function ukur() { const w = wadah.clientWidth, h = wadah.clientHeight; if (!w || !h) return; r.setSize(w, h); cam.aspect = w / h; if (geser || geserY) cam.setViewOffset(w, h, geser * w, geserY * h, w, h); else cam.clearViewOffset(); cam.updateProjectionMatrix(); segar(); }
  const ro = new ResizeObserver(ukur); ro.observe(wadah);
  function ke(t, p, ms = 1100) { const T = new THREE.Vector3(...t), Q = new THREE.Vector3(...p); if (tenang || !ms) { ctl.target.copy(T); cam.position.copy(Q); terbang = null; } else terbang = {t0: ctl.target.clone(), p0: cam.position.clone(), T, Q, s: performance.now(), ms}; segar(); }
  const luas = () => Math.max(1, 1.35 / cam.aspect);
  const api = {
    kel, byN,
    kota(ms) { mode = 'kota'; const f = Math.min(1.7, luas()); ke([0, 0, 10], [20 * f, 470 * f, 520 * f], ms); },
    balaikota(ms) { mode = 'balai'; const x = BALAI[0] - CX, z = BALAI[1] - CY, f = Math.min(1.9, Math.max(1, 1.1 / cam.aspect)); const hp = cam.aspect < 1; ke([x, hp ? 1 : 5.4, z], [x - 13 * f, (hp ? 9 : 7.5) * f, z + 33 * f], ms); },
    // Halaman muka: kamera rendah di depan pendopo supaya langit terlihat di belakang judul
    depan() { mode = 'balai'; const x = BALAI[0] - CX, z = BALAI[1] - CY; if (cam.aspect < 1) ke([x, 4.5, z], [x - 5, 7.5, z + 41], 0); else ke([x, 5.2, z], [x - 5, 5, z + 27], 0); },
    kelurahan(n) { const k = byN[n]; if (!k) return; mode = 'kel'; api.pilih(n); const x = k.c[0] - CX, z = k.c[1] - CY; ke([x, 0, z], [x + 30, 120, z + 120]); },
    pilih(n) { if (pilih) { pilih.garis.material.color.set(0x7a5a34); pilih.garis.material.opacity = .45; pilih.m.material[0].emissive.set(0); } pilih = byN[n] || null; if (pilih) { pilih.garis.material.color.set(0xd11f3a); pilih.garis.material.opacity = 1; pilih.m.material[0].emissive.set(0x3a2a00); } segar(); },
    titik(n, benih = 0) { const k = byN[n]; const a = benih * 2.4, rr = 5 + benih % 5 * 2.4; for (const s of [1, .6, .3, 0]) { const q = [k.c[0] + Math.cos(a) * rr * s, k.c[1] + Math.sin(a) * rr * s]; if (dalam(q, k.pts) || !s) return q; } },
    setPin(list) { pins.forEach(p => p.d.remove()); pins = list.map(x => { const d = document.createElement('button'); d.type = 'button'; d.className = 'pin' + (x.darurat ? ' darurat' : '') + (x.milik ? ' milik' : ''); d.style.setProperty('--c', x.c); d.title = x.t; d.setAttribute('aria-label', x.t); d.innerHTML = '<i></i>'; d.onclick = () => klikPin(x.id); lap.append(d); return {d, p: new THREE.Vector3(x.xy[0] - CX, 5, x.xy[1] - CY)}; }); segar(); },
    geser(x, y = 0) { geser = x; geserY = y; ukur(); }, putar(x) { putar = x && !tenang; segar(); }, segar,
    buang() { r.setAnimationLoop(null); ro.disconnect(); ctl.dispose(); lap.remove(); r.domElement.remove(); r.dispose(); r.forceContextLoss(); },
  };
  let turun = null, akhir = 0; const t0 = performance.now(); const el = r.domElement, ray = new THREE.Raycaster();
  el.addEventListener('pointerdown', e => { turun = [e.clientX, e.clientY]; putar = false; terbang = null; });
  el.addEventListener('pointerup', e => {
    if (!turun || Math.hypot(e.clientX - turun[0], e.clientY - turun[1]) > 6) return;
    const b = el.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2), cam);
    const h = ray.intersectObjects(tiles)[0]; if (h) klik(h.object.userData.k.n);
  });
  ctl.addEventListener('change', segar);
  ukur(); api.balaikota(0); r.shadowMap.needsUpdate = true;
  r.setAnimationLoop(() => {
    if (document.hidden || !wadah.clientWidth) return;
    if (terbang) { let p = Math.min(1, (performance.now() - terbang.s) / terbang.ms); const q = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; ctl.target.lerpVectors(terbang.t0, terbang.T, q); cam.position.lerpVectors(terbang.p0, terbang.Q, q); if (p >= 1) terbang = null; segar(); }
    if (putar) { const a = Math.sin((performance.now() - t0) / 9000) * .3 - .12, q = ctl.target, d = Math.hypot(cam.position.x - q.x, cam.position.z - q.z); if (!terbang) { cam.position.x = q.x + Math.sin(a) * d; cam.position.z = q.z + Math.cos(a) * d; } segar(); }
    ctl.update(); const jr = cam.position.distanceTo(ctl.target);
    if (!tenang && jr < 260 && performance.now() - akhir > 32) { akhir = performance.now(); mobil(akhir / 1000); if (!kotor) kotor = 1; }
    if (kotor <= 0) return; kotor--;
    r.render(scene, cam);
    const j = cam.position.distanceTo(ctl.target);
    for (const l of label) letak(l.d, l.p, mode !== 'balai' && (j < 330 || (l.u && j < 900)));
    for (const p of pins) letak(p.d, p.p, mode !== 'balai' || j > 120);
  });
  maju(1, 'Kota siap');
  return api;
}
