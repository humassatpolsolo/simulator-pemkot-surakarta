// Peta ringan: gambar datar dengan batas kelurahan, geser dan cubit. Antarmukanya sama dengan kota3d.js.
const W = 985, H = 723, BALAI = [575.5, 449];
function dalam([x, y], pg) { let c = false; for (let i = 0, j = pg.length - 1; i < pg.length; j = i++) { const [a, b] = pg[i], [e, f] = pg[j]; if ((b > y) !== (f > y) && x < (e - a) * (y - b) / (f - b) + a) c = !c; } return c; }
const titikJalur = d => { const n = d.split('Z')[0].match(/-?[\d.]+/g).map(Number), p = []; for (let i = 0; i < n.length; i += 2) p.push([n[i], n[i + 1]]); return p; };

export async function bukaKota(wadah, {maju = () => {}, klik = () => {}, pin: klikPin = () => {}} = {}) {
  const map = await fetch('map3d.json').then(r => r.json()); maju(.5, 'Memuat peta ringan');
  const kel = map.kel.map(k => ({n: k.n, k: k.k, c: k.c, pts: titikJalur(k.d)})), byN = Object.fromEntries(kel.map(k => [k.n, k]));
  const alas = document.createElement('div'); alas.className = 'datar';
  alas.innerHTML = `<div class="lembar"><img src="peta-ringan.jpg" alt="" draggable="false"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${map.kel.map(k => `<path d="${k.d}"/>`).join('')}</svg></div><img class="fotobalai" src="${wadah.clientWidth < wadah.clientHeight ? 'balai-tegak.jpg' : 'balai-lebar.jpg'}" alt="Balaikota Surakarta">`;
  const lap = document.createElement('div'); lap.className = 'lapis'; wadah.append(alas, lap);
  const lembar = alas.firstChild, jalur = [...alas.querySelectorAll('path')], tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  await Promise.all([...alas.querySelectorAll('img')].map(i => i.decode().catch(() => {}))); maju(1);
  const label = map.lm.map(l => { const d = document.createElement('span'); d.className = 'tempat'; d.textContent = l.n.replace(' (CFD)', ''); lap.append(d); return {d, x: l.x, y: l.y, u: /Balaikota|Manahan|Keraton|Balapan|UNS/.test(l.n)}; });
  let pins = [], v = {x: W / 2, y: H / 2, s: 1}, jalan = 0, w = 1, h = 1;
  const dasar = () => Math.max(w / 860, h / 650), jepit = q => ({x: Math.max(0, Math.min(W, q.x)), y: Math.max(0, Math.min(H, q.y)), s: Math.max(Math.min(w / W, h / H), Math.min(9, q.s))});
  function gambar() {
    lembar.style.transform = `translate(${w / 2 - v.x * v.s}px,${h / 2 - v.y * v.s}px) scale(${v.s})`;
    const taruh = (e, x, y, ok = true) => { const a = (x - v.x) * v.s + w / 2, b = (y - v.y) * v.s + h / 2; ok &&= a > -20 && b > -20 && a < w + 20 && b < h + 60; e.style.display = ok ? '' : 'none'; if (ok) e.style.transform = `translate(${a}px,${b}px)`; };
    for (const l of label) taruh(l.d, l.x, l.y, v.s > 1.6 || (l.u && v.s > .55)); for (const p of pins) taruh(p.d, ...p.xy);
  }
  function ke(q, ms = 380) { cancelAnimationFrame(jalan); q = jepit(q); if (tenang || !ms) { v = q; return gambar(); } const a = {...v}, t0 = performance.now(); (function langkah() { const p = Math.min(1, (performance.now() - t0) / ms), k = 1 - (1 - p) ** 3; v = {x: a.x + (q.x - a.x) * k, y: a.y + (q.y - a.y) * k, s: a.s * (q.s / a.s) ** k}; gambar(); if (p < 1) jalan = requestAnimationFrame(langkah); })(); }
  const ro = new ResizeObserver(() => { w = wadah.clientWidth || 1; h = wadah.clientHeight || 1; v = jepit(v); gambar(); }); ro.observe(wadah); w = wadah.clientWidth || 1; h = wadah.clientHeight || 1;
  // geser satu jari, cubit dua jari, roda tetikus
  const jari = new Map(); let geserJauh = 0, awal = null;
  const mulai = () => { const p = [...jari.values()], [a, b = a] = p; awal = {v: {...v}, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, d: p.length > 1 ? Math.hypot(a[0] - b[0], a[1] - b[1]) : 0}; };
  alas.addEventListener('pointerdown', e => { cancelAnimationFrame(jalan); if (!jari.size) geserJauh = 0; alas.setPointerCapture(e.pointerId); jari.set(e.pointerId, [e.clientX, e.clientY]); mulai(); });
  alas.addEventListener('pointermove', e => { if (!jari.has(e.pointerId)) return; jari.set(e.pointerId, [e.clientX, e.clientY]); const p = [...jari.values()], [a, b = a] = p, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, r = wadah.getBoundingClientRect(), s = jepit({...awal.v, s: awal.d ? awal.v.s * Math.hypot(a[0] - b[0], a[1] - b[1]) / awal.d : awal.v.s}).s; geserJauh = Math.max(geserJauh, Math.hypot(x - awal.x, y - awal.y), awal.d ? 99 : 0);
    const mx = awal.v.x + (awal.x - r.left - w / 2) / awal.v.s, my = awal.v.y + (awal.y - r.top - h / 2) / awal.v.s; v = jepit({x: mx - (x - r.left - w / 2) / s, y: my - (y - r.top - h / 2) / s, s}); gambar(); });
  const lepas = e => { if (!jari.delete(e.pointerId)) return; if (jari.size) return mulai(); if (e.type === 'pointerup' && geserJauh < 8) { const r = wadah.getBoundingClientRect(), q = [v.x + (e.clientX - r.left - w / 2) / v.s, v.y + (e.clientY - r.top - h / 2) / v.s], k = kel.find(k => dalam(q, k.pts)); if (k) klik(k.n); } };
  alas.addEventListener('pointerup', lepas); alas.addEventListener('pointercancel', lepas);
  alas.addEventListener('wheel', e => { e.preventDefault(); const r = wadah.getBoundingClientRect(), dx = e.clientX - r.left - w / 2, dy = e.clientY - r.top - h / 2, s = jepit({...v, s: v.s * Math.exp(-e.deltaY / 500)}).s; v = jepit({x: v.x + dx / v.s - dx / s, y: v.y + dy / v.s - dy / s, s}); gambar(); }, {passive: false});
  const api = {
    kel, byN, kota(ms) { ke({x: 500, y: 365, s: dasar()}, ms); }, balaikota(ms) { ke({x: BALAI[0], y: BALAI[1], s: 6}, ms); }, depan() {},
    kelurahan(n) { const k = byN[n]; if (!k) return; api.pilih(n); ke({x: k.c[0], y: k.c[1], s: Math.min(w, h) / 130}); },
    pilih(n) { jalur.forEach((p, i) => p.classList.toggle('on', kel[i].n === n)); },
    titik(n, benih = 0) { const k = byN[n], a = benih * 2.4, rr = 5 + benih % 5 * 2.4; for (const s of [1, .6, .3, 0]) { const q = [k.c[0] + Math.cos(a) * rr * s, k.c[1] + Math.sin(a) * rr * s]; if (dalam(q, k.pts) || !s) return q; } },
    setPin(l) { pins.forEach(p => p.d.remove()); pins = l.map(x => { const d = document.createElement('button'); d.type = 'button'; d.className = 'pin' + (x.darurat ? ' darurat' : '') + (x.milik ? ' milik' : ''); d.style.setProperty('--c', x.c); d.title = x.t; d.setAttribute('aria-label', x.t); d.innerHTML = '<i></i>'; d.onclick = () => klikPin(x.id); lap.append(d); return {d, xy: x.xy}; }); gambar(); },
    geser() {}, putar() {}, segar: gambar, buang() { cancelAnimationFrame(jalan); ro.disconnect(); alas.remove(); lap.remove(); }
  };
  api.kota(0); return api;
}
