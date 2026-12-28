/* Musik latar dan efek suara. Dua lagu asli diputar bergantian; efek dihitung langsung, tanpa berkas.
   Peramban baru mengizinkan suara setelah sentuhan pertama. Pilihan pemain disimpan per perangkat. */
const SUARA = (() => {
  const LAGU = ['musik-pagi.mp3', 'musik-sore.mp3'], KUNCI = 'simpemkot-suara';
  let pil = {musik: 1, efek: 1}, au = null, ctx = null, induk = null, lagu = 0, mulai = false, jeda = 0, coba = 0, terakhir = 0;
  try { pil = {...pil, ...JSON.parse(localStorage.getItem(KUNCI))}; } catch {}
  const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(pil)); } catch {} };

  function pasang() {
    au = new Audio(); au.preload = 'auto'; au.volume = .55;
    au.onended = () => { lagu = (lagu + 1) % LAGU.length; jeda = setTimeout(putar, 2500); au.dataset.ganti = 1; };
    // Bila berkas tidak bisa diputar langsung, unduh dulu lalu putar dari memori
    au.onerror = async () => { if (coba++ > 1) return; try { const r = await fetch(LAGU[lagu]); if (!r.ok) return; au.src = URL.createObjectURL(await r.blob()); au.play().catch(() => {}); } catch {} };
  }
  function putar() {
    clearTimeout(jeda); if (!pil.musik || !mulai || document.hidden) return; if (!au) pasang();
    if (!au.src || au.dataset.ganti) { delete au.dataset.ganti; au.src = LAGU[lagu]; }
    au.play().catch(() => {});
  }
  const henti = () => { clearTimeout(jeda); au?.pause(); };

  function siap() {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return false; ctx = new A(); induk = ctx.createGain(); induk.gain.value = .5; const k = ctx.createDynamicsCompressor(); induk.connect(k).connect(ctx.destination); }
    if (ctx.state !== 'running') ctx.resume().catch(() => {}); return true;
  }
  const lepas = (g, t, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
  // bilah logam seperti gamelan: nada dasar, ombak tipis, dan dua nada atas yang cepat padam
  function bilah(f, w = 0, d = .9, v = .3) { const t = ctx.currentTime + w; for (const [r, a, q] of [[1, 1, 1], [1.004, .5, 1], [2.75, .28, .3], [5.3, .1, .12]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * r; lepas(g, t, v * a, d * q); o.connect(g).connect(induk); o.start(t); o.stop(t + d * q + .02); } }
  function kulit(f, w = 0, d = .2, v = .5) { const t = ctx.currentTime + w, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + .04); lepas(g, t, v, d); o.connect(g).connect(induk); o.start(t); o.stop(t + d + .02); }
  let derau = null;
  function desis(f1, f2, w = 0, d = .2, v = .2, q = 1) {
    if (!derau) { derau = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const x = derau.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
    const t = ctx.currentTime + w, s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = derau; b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f1, t); b.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(induk); s.start(t, Math.random() * .5); s.stop(t + d + .02);
  }
  const N = {f: 698.5, g: 784, a: 880, c: 1046.5, d: 1174.7, f2: 1396.9};
  const BUNYI = {
    ketuk() { kulit(520, 0, .06, .8); desis(2600, 1800, 0, .035, .4); },
    buka() { desis(900, 2600, 0, .16, .5); },
    tutup() { desis(2200, 800, 0, .13, .4); },
    kabar() { bilah(N.a, 0, .5, .16); bilah(N.d, .09, .6, .16); },
    baik() { [N.f, N.a, N.c].forEach((f, i) => bilah(f, i * .1, .9, .24)); },
    hebat() { [N.f, N.g, N.a, N.c, N.f2].forEach((f, i) => bilah(f, i * .085, 1.2, .24)); kulit(110, .34, .3, .4); },
    cukup() { bilah(N.g, 0, .7, .2); bilah(N.a, .12, .8, .2); },
    buruk() { bilah(330, 0, .8, .24); bilah(277, .17, 1.1, .24); kulit(82, .17, .35, .45); },
    pekan() { for (const [r, a, d] of [[1, .55, 3], [1.012, .35, 2.8], [2.02, .2, 1.6], [2.7, .08, .8]]) { const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 98 * r; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(a, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(induk); o.start(t); o.stop(t + d + .05); } },
    ramai() { [0, .16, .32, .56, .72].forEach((w, i) => kulit(i % 2 ? 210 : 105, w, .16, .5)); desis(500, 1100, 0, 1.1, .3, .7); },
  };
  function bunyi(n) { if (!pil.efek || !mulai || !BUNYI[n]) return; try { if (siap()) { BUNYI[n](); terakhir = performance.now(); } } catch {} }
  // Satu ketukan ringan untuk tombol yang belum punya bunyi sendiri
  addEventListener('click', e => { const b = e.target.closest?.('button, label.ung'); if (!mulai) { mulai = true; putar(); } if (!b || b.disabled) return; const t = performance.now(); setTimeout(() => { if (terakhir < t) bunyi('ketuk'); }, 0); }, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { henti(); ctx?.suspend?.().catch?.(() => {}); } else putar(); });
  function ubah(k) { pil[k] = pil[k] ? 0 : 1; simpan(); if (k === 'musik') pil.musik ? putar() : henti(); if (k === 'efek') bunyi('kabar'); }
  // Tombol pengeras suara: mematikan atau menyalakan semuanya sekaligus
  function semua() { const n = pil.musik || pil.efek ? 0 : 1; pil.musik = pil.efek = n; simpan(); n ? (putar(), bunyi('kabar')) : henti(); }
  const hidup = () => !!(pil.musik || pil.efek);
  const ikon = () => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>${hidup() ? '<path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/>' : '<path d="M16 9.5l5 5M21 9.5l-5 5"/>'}</svg>`;
  const tombol = (k = 'ikb') => `<button class="${k} sra" data-a="suara" aria-pressed="${hidup()}" aria-label="${hidup() ? 'Matikan musik dan suara' : 'Nyalakan musik dan suara'}">${ikon()}</button>`;
  return {bunyi, ubah, semua, hidup, tombol, pil, status: () => ({mulai, main: !!au && !au.paused, lagu: LAGU[lagu], t: au?.currentTime || 0, ctx: ctx?.state})};
})();
