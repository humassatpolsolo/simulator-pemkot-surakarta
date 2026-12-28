// Simulator Pemkot Surakarta: aturan main dan tampilan. Data ada di data.js, kelurahan.js, warga.js, dan tambahan.js, dan misi.js, gambar di gambar.js, peta di kota3d.js.
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), pilih = a => a[ri(0, a.length - 1)];
const batas = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x)), bulat = x => Math.round(x * 10) / 10, acak = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const angka = x => (bulat(x) || 0).toLocaleString('id-ID');
const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], HR = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
const KEL = {}; let kota = null, S = null, tab = 'meja', D = null, awan = null;
const KD = Object.fromEntries(KASUS.map(k => [k.id, k]));
const DARI = {Banjarsari: 'kec-banjarsari', Jebres: 'kec-jebres', Laweyan: 'kec-laweyan', 'Pasar Kliwon': 'kec-pasarkliwon', Serengan: 'kec-serengan'};
const CURANG = new Set(['miras', 'pengadaan', 'disiplin', 'ppdb', 'pajak', 'ktp', 'umkm', 'gratifikasi', 'lkjip', 'stunting', 'mutasiasn', 'lurahwarga']);

/* ---------- orang ---------- */
const orang = () => ({n: `${pilih(NAMA_D)} ${pilih(NAMA_B)}`, g: pilih(GELAR), kom: ri(48, 92), int: ri(50, 95), masa: ri(8, 90)});
/* ---------- jabatan dan wewenang ---------- */
const maksJen = o => O[o].kec || o === 'prokompim' ? 3 : 4;
function namaJab(j, o, kl, si) {
  const x = O[o];
  if (x.kec && j < 3) { const di = kl ? 'Kel. ' + kl : 'kelurahan, Kec. ' + x.kec; if (j === 2) return kl ? 'Lurah ' + kl : 'Lurah di Kec. ' + x.kec; if (j === 1) return si === 'sekre' ? 'Sekretaris ' + (kl ? 'Kelurahan ' + kl : di) : `Kepala Seksi ${si ? SEKSI[si].s : ''} ${di}`; return `Staf ${si === 'sekre' ? 'Sekretariat' : 'Seksi ' + (si ? SEKSI[si].s : 'Pelayanan')} ${di}`; }
  if (j === 5) return 'Sekretaris Daerah';
  if (j === 4) return o === 'setda' ? 'Asisten Sekretaris Daerah' : o === 'inspektorat' ? 'Inspektur' : o === 'satpol' ? 'Kepala Satpol PP' : o === 'setwan' ? 'Sekretaris DPRD' : o === 'bpbd' ? 'Kepala Pelaksana BPBD' : 'Kepala ' + x.s;
  if (j === 3) return x.kec ? 'Camat ' + x.kec : o === 'prokompim' ? 'Kepala Bagian Prokompim' : o === 'setda' ? 'Kepala Bagian di Setda' : o === 'inspektorat' ? 'Inspektur Pembantu' : 'Kepala Bidang di ' + x.s;
  if (j === 2) return 'Kepala Subbagian di ' + x.s;
  return (j ? 'Ahli Muda di ' : 'Staf di ') + x.s;
}
const jabatan = () => S.r === 'wali' ? 'Wali Kota Surakarta' : S.r === 'wakil' ? 'Wakil Wali Kota Surakarta' : namaJab(S.jen, S.opd, S.kl, S.si);
const jabDari = (j, e) => { const [o, kl, si] = e.split('|'); return namaJab(j, o, kl, si); };
const kelu = () => !politik() && !!S.kl && S.jen < 3;                       // bertugas di kelurahan
const staf = () => !politik() && (S.jen === 0 || (S.jen === 1 && !kelu()));    // pelaksana, belum memegang bawahan
const bertim = () => !politik() && !staf() && S.jen < 5;                    // pejabat dengan bawahan langsung
const diKec = kec => Object.keys(KEL).filter(n => KEL[n] === kec);
const seksiK = d => d.si || BIDSEKSI[d.k];
const cocokKel = d => (d.o === '*' || d.o === 'kec' || d.p.includes('kec')) && (S.jen === 2 || (S.si === 'sekre' ? d.o === '*' || d.si === 'sekre' : (d.o === '*' && !d.si) || seksiK(d) === S.si));
const politik = () => S.r !== 'asn', pimpinan = () => politik() || S.jen === 5, kepala = () => pimpinan() || S.jen === 4 || (S.jen === 3 && S.jen === maksJen(S.opd)) || (S.jen === 2 && kelu());
const bisa = {
  bawahan: () => pimpinan(), rapat: () => politik() || S.jen >= 3, kerjasama: () => pimpinan(),
  jadwal: () => politik() || S.opd === 'prokompim', pegawai: () => S.r === 'wali' || S.jen === 5 || (S.opd === 'bkpsdm' && S.jen >= 2),
  apbd: () => S.r === 'wali' || S.jen === 5 || (['bappeda', 'bpkad'].includes(S.opd) && S.jen >= 4)};
const predikat = (k = S.kin) => PREDIKAT.find(p => k >= p[0]);
const tgl = (p = S.pekan) => ({b: Math.floor(p / 4) % 12, m: p % 4 + 1, t: 2027 + Math.floor(p / 48)});
const kapan = p => { const t = tgl(p); return `${BLN[t.b]} ${t.t}, pekan ${t.m}`; };
const puas = () => Object.values(S.kota).reduce((a, b) => a + b, 0) / Object.keys(S.kota).length;
const pengampu = k => { const d = KD[k.id]; return d.o === '*' ? S.opd : d.o === 'kec' ? DARI[KEL[k.kel]] : d.o; };
const mitra = k => KD[k.id].p.map(p => p === 'kec' ? DARI[KEL[k.kel]] : p).filter((p, i, a) => p !== pengampu(k) && a.indexOf(p) === i);
const milikku = k => politik() || S.jen === 5 || (kelu() ? k.kel === S.kl && cocokKel(KD[k.id]) : pengampu(k) === S.opd || mitra(k).includes(S.opd));

/* ---------- mulai permainan ---------- */
function mulai(x) {
  const {nama, r = 'asn', opd = 'setda', jen = 0, pk = 4, sek = 'S1', kl = null, si = null, foto = '', jk = '', benih = '', baju = 'khaki'} = x;
  S = {v: 1, no: Date.now(), awal: {...x, foto: ''}, foto, jk, benih, baju, bukti: [], nama, r, opd, jen, pk, sek, ak: 0, akTotal: 0, kin: 68, kom: Math.min(80, 55 + jen * 6), int: 80, masa: 0, diklat: Math.max(0, jen - 1), hari: 5, pekan: 24, kota: {}, o: {}, kasus: [], surat: [], log: [], misi: [], ks: [], uid: 1, st: {kasus: 0, bintang: 0, rapat: 0, bantu: 0}, fr: {}, akhir: {}, pkl: {}, baru: 1};
  for (const b in BID) S.kota[b] = ri(48, 64);
  for (const o of OPD) S.o[o.id] = {kin: ri(50, 80), hub: ri(42, 60), peg: ri(66, 100), kep: orang()};
  for (const f of FRAKSI) S.fr[f.id] = ri(44, 56);
  tempatkan(opd, kl, si); S.apbd = baruApbd(); S.lowong = lowongan(); S.jad = jadwalBaru(); S.usul = usulMutasi();
  for (let i = 0; i < 9; i++) munculkan(i < 4);
  lengkapi(); suratBaru(); catat(`${nama} mulai bertugas sebagai ${jabatan()}.`); simpan(); masuk();
}
const baruApbd = () => ({th: tgl().t + 1, kua: 0, sah: 0, coba: 0, pos: Object.fromEntries(POS.map(p => [p[0], p[2]])), peg: 33, def: 3, suara: null, pesan: ''});
const catat = (t, j = '') => { S.log.unshift({p: S.pekan, t, j}); S.log.length = Math.min(S.log.length, 60); };
function simpan() { if (!S) return; S.simpan = Date.now(); const t = JSON.stringify(S); try { localStorage.setItem('simpemkot', t); } catch { if (!awan && !simpan.g) { simpan.g = 1; setTimeout(() => kabar('Peramban ini tidak menyimpan permainan. Jangan tutup halaman sebelum selesai.'), 1500); } } if (awan) { clearTimeout(simpan.t); simpan.t = setTimeout(() => awan.set({isi: t, pada: S.simpan}).catch(() => {}), 2500); } }

function munculkan(milik) {
  const b = tgl().b + 1, ada = new Set(S.kasus.map(k => k.id));
  let c = KASUS.filter(k => !ada.has(k.id) && !(politik() && k.o === '*') && (!k.m || k.m.includes(b)) && (S.akhir[k.id] ?? -99) < S.pekan - (milik ? 3 : 6));
  if (milik) { const kec = O[S.opd].kec; if (kelu()) c = c.filter(k => cocokKel(k) && (!k.w.length || k.w.includes(S.kl))); const m = c.filter(k => politik() || S.jen === 5 || [k.o, ...k.p].some(o => o === S.opd || o === '*' || (o === 'kec' && kec))); const utama = m.filter(k => k.o === S.opd || k.o === '*' || (k.o === 'kec' && kec)); c = utama.length && Math.random() < .7 ? utama : m; }
  if (!c.length) return;
  const d = pilih(c.flatMap(k => Array(k.m ? 2 : 1).fill(k)));
  let kel = d.w.length ? pilih(d.w) : pilih(Object.keys(KEL)); if (milik && kelu()) kel = S.kl; else if (milik && O[S.opd].kec) { const di = (d.w.length ? d.w : Object.keys(KEL)).filter(n => KEL[n] === O[S.opd].kec); kel = di.length ? pilih(di) : pilih(Object.keys(KEL).filter(n => KEL[n] === O[S.opd].kec)); }
  S.kasus.push({u: S.uid++, id: d.id, kel, tg: S.pekan + d.h, ur: acak([...d.a.keys()]).slice(0, 5), w: pilih(NAMA_D) + ' ' + pilih(NAMA_B)});
}
function suratBaru() { const c = MINTA.filter(m => m[0] !== S.opd && !S.surat.some(s => s.o === m[0])); if (c.length && S.surat.length < 4) { const m = pilih(c); S.surat.push({u: S.uid++, o: m[0], i: MINTA.indexOf(m), tg: S.pekan + 1}); } }
function lowongan() {
  if (politik() || S.jen >= 5) return []; const j = S.jen + 1; if (j === 5) return ['setda'];
  const isi = (o, sama) => { const kec = O[o].kec; if (!kec || j > 2) return o; const kl = sama && S.kl && j === 1 ? S.kl : pilih(diKec(kec)); return j === 2 ? `${o}|${kl}` : `${o}|${kl}|${sama && S.si ? S.si : pilih(Object.keys(SEKSI))}`; };
  const c = OPD.filter(o => maksJen(o.id) >= j && o.id !== S.opd).map(o => o.id); return [...(maksJen(S.opd) >= j ? [isi(S.opd, 1)] : []), ...acak(c).map(o => isi(o))].slice(0, 4);
}
/* Penempatan: unit, kelurahan, seksi, atasan, dan bawahan. */
function tempatkan(o, kl, si) {
  const x = O[o]; S.opd = o; S.kl = S.si = null; S.bos = orang(); S.paraf = [];
  if (!politik() && x.kec && S.jen < 3 && Object.keys(KEL).length) { S.kl = kl && KEL[kl] === x.kec ? kl : pilih(diKec(x.kec)); S.si = S.jen === 2 ? null : si && SEKSI[si] ? si : pilih(Object.keys(SEKSI)); }
  S.bd = x.b?.length && !x.kec ? pilih(x.b) : ''; S.tim = timBaru();
}
function timBaru() {
  if (!bertim()) return []; const x = O[S.opd], kep = b => b === 'Sekretariat' ? 'Sekretaris' : /^(Asisten|Inspektur)/.test(b) ? b : 'Kepala ' + b;
  const j = kelu() ? S.jen === 2 ? ['Sekretaris Kelurahan', 'Kasi Pemerintahan', 'Kasi Pembangunan', 'Kasi Pemberdayaan'] : ['Staf pelayanan', 'Staf lapangan'] : x.kec ? ['Sekretaris Kecamatan', 'Kasi Pemerintahan', 'Kasi Pelayanan Publik', 'Kasi Pembangunan', 'Kasi Pemberdayaan'] : S.jen === 4 && x.b?.length > 1 ? x.b.slice(0, 5).map(kep) : S.jen === 2 ? ['Staf administrasi', 'Staf keuangan', 'Staf data'] : ['Ahli Muda', 'Ahli Muda', 'Ahli Pertama', 'Staf administrasi'];
  return j.map(jab => ({n: pilih(NAMA_D) + ' ' + pilih(NAMA_B), jab, kom: ri(48, 88), sem: ri(50, 80)}));
}
function atasan() {
  const m = maksJen(S.opd), kp = S.o[S.opd].kep, b = S.bos;
  if (S.jen === 5) return [b.n, 'Wali Kota Surakarta', 'emas']; if (S.jen >= m) return [b.n, 'Sekretaris Daerah', 'merah']; if (S.jen === m - 1) return [kp.n, namaJab(m, S.opd), latKep(S.opd)];
  if (kelu()) return [b.n, S.jen ? namaJab(2, S.opd, S.kl) : namaJab(1, S.opd, S.kl, S.si), 'hijau']; return S.jen === 2 ? [b.n, 'Sekretaris ' + O[S.opd].s, 'biru'] : [b.n, 'Ketua tim kerja', 'abu'];
}
const mukaAtasan = rasa => { const [n, , lat] = atasan(); return wajah(n, lat === 'emas' ? 'pim' : 'asn', {lat, rasa}); };
const latKep = o => latarJen(maksJen(o)), latTim = j => /^Staf/.test(j) ? 'oranye' : /^Ahli/.test(j) ? 'abu' : /^(Kasi|Sekretaris Kelurahan)/.test(j) ? 'hijau' : /^Asisten/.test(j) ? 'merah' : 'biru';
const latDiri = t => t.r === 'wali' || t.r === 'wakil' ? 'emas' : latarJen(t.jen || 0, O[t.opd]?.kec);
function usulMutasi() { return Array.from({length: 3}, () => { const [a, b] = acak(OPD).slice(0, 2); return {n: `${pilih(NAMA_D)} ${pilih(NAMA_B)}`, dari: a.id, ke: b.id, kin: ri(45, 92), masa: ri(3, 60), alasan: pilih(['Ingin sesuai dengan latar pendidikan', 'Mengikuti pasangan yang pindah tugas', 'Ingin tantangan baru', 'Jarak rumah terlalu jauh']), h: null}; }); }
function jadwalBaru() { const u = acak(UNDANGAN.map((_, i) => i)).slice(0, 8), sl = acak([...Array(10).keys()]), J = u.map((i, n) => ({i, s: sl[n < 6 ? n : n - 6], k: ''})); return {kirim: 0, a: J.sort((a, b) => a.s - b.s)}; }

/* ---------- mekanik ---------- */
function pakai(n) { if (S.hari < n) { kabar(`Sisa hari kerja tidak cukup. Butuh ${n} hari.`); return false; } S.hari -= n; S.stres = batas(S.stres + n * 3); return true; }
// Angka kredit dikumpulkan sebagai bukti kerja, lalu diajukan pemain untuk dinilai.
function tambahAK(x, ket = 'Kegiatan kedinasan') { if (politik()) return 0; const n = bulat(x * predikat()[2] * (S.potong > S.pekan ? .5 : 1)); if (n <= 0) return 0; S.bukti.push({t: ket, n, ok: Math.random() > .14}); return n; }
const jmlBukti = (f = () => 1) => bulat(S.bukti.filter(f).reduce((a, b) => a + b.n, 0));
const ubah = (k, d) => { S.kota[k] = batas(S.kota[k] + d); }, kinerja = d => { S.kin = batas(S.kin + d); }, hub = (o, d) => { if (S.o[o]) S.o[o].hub = batas(S.o[o].hub + d); };
const hapus = k => { S.kasus = S.kasus.filter(x => x !== k); S.akhir[k.id] = S.pekan; };

function kerjakan(k, i, mit) {
  const d = KD[k.id], [, mutu, ket] = d.a[i], perlu = mitra(k).filter(o => o !== S.opd), siap = [], tolak = [];
  for (const o of mit) (S.o[o].hub < 30 && Math.random() < .6 ? tolak : siap).push(o);
  const kena = siap.filter(o => perlu.includes(o)).length, salah = mit.filter(o => !perlu.includes(o)).length;
  const f = perlu.length ? batas(kena / perlu.length - salah * .2, 0, 1) : 1;
  const b = mutu === 2 ? (f >= .6 ? 3 : 2) : mutu === 1 ? (f >= .6 ? 2 : 1) : 0;
  for (const o of siap) hub(o, perlu.includes(o) ? 3 : -1);
  let ak = 0;
  if (b) { ak = tambahAK((d.s + b) * 1.25, d.t); if (b < 3) { S.tl.unshift({u: S.uid++, id: k.id, kel: k.kel, b, tg: S.pekan + 4}); S.tl.length = Math.min(S.tl.length, 5); } kinerja([0, 1, 3, 5][b]); ubah(d.k, d.s * b * .7); S.st.kasus++; S.st.bintang += b; citra(b - 1); } else { kinerja(-8); citra(-4); lalai(CURANG.has(k.id) ? 2 : 1, `Salah menangani “${d.t}”`); ubah(d.k, -d.s * 2.2); if (CURANG.has(k.id)) S.int = batas(S.int - 15); }
  catat(`${d.t} di ${k.kel}: ${b ? 'selesai dengan ' + b + ' bintang' : 'penanganan bermasalah'}.`, b ? 'baik' : 'buruk');
  hapus(k); if (b) { hitung('kasus', 1, 0, b * 3); if (b === 3) hitung('b3'); if (f >= .6) hitung('mitra'); dukung(d.k, b); S.bid[d.k] = 1; } else hitung('gagal'); susulan(k); return {b, ak, ket, perlu, siap, tolak, i, mutu, k};
}

function akhirPekan() {
  const L = {selesai: [], lewat: [], berita: [], pu: puas(), kin: S.kin, ci: S.citra};
  for (const k of [...S.kasus]) {
    const d = KD[k.id], o = pengampu(k), q = S.o[o], mm = k.oleh && S.tim.find(t => t.n === k.oleh); if (k.disp) {
      if (mm) { const ok = Math.random() < .3 + mm.kom / 220 + mm.sem / 400; mm.sem = batas(mm.sem - 5); if (ok) { const b = mm.kom + ri(-12, 12) > 74 ? 3 : mm.kom > 52 ? 2 : 1; ubah(d.k, d.s * b * .6); kinerja(b - .5); mm.kom = batas(mm.kom + 1.5); citra(b > 1 ? .6 : 0); const a = tambahAK(d.s + b * .6, d.t); S.st.kasus++; S.st.bintang += b; hitung('turun', 1, 0, 2); dukung(d.k, 1); L.selesai.push(`${d.t} oleh ${mm.n}, ${b} bintang${a ? `, +${angka(a)} AK` : ''}`); hapus(k); } else { L.berita.push(`${mm.n} belum menyelesaikan “${d.t}”. Tugas kembali ke meja Anda.`); k.disp = k.oleh = null; k.tg = Math.max(k.tg, S.pekan + 1); } continue; }
      if (k.disp !== o) { L.berita.push(`${O[k.disp].s} mengembalikan disposisi “${d.t}” karena bukan kewenangannya.`); k.disp = null; kinerja(-2); continue; }
      const ok = Math.random() < .45 + q.kin / 180; if (ok) { const b = q.kin > 72 ? 3 : q.kin > 50 ? 2 : 1; ubah(d.k, d.s * b * .6); q.kin = batas(q.kin + 2); kinerja(1.5); const a = tambahAK(d.s + 1); S.st.kasus++; hitung('turun', 1, 0, 2); dukung(d.k, 1); L.selesai.push(`${d.t} (${k.kel}) oleh ${O[o].s}, ${b} bintang${a ? `, +${angka(a)} AK` : ''}`); hapus(k); } else L.berita.push(`${O[o].s} masih mengerjakan “${d.t}”.`); continue; }
    if (S.pekan + 1 > k.tg) { hapus(k); const m = milikku(k) && (politik() || pengampu(k) === S.opd); ubah(d.k, -d.s * 1.3); if (m) { kinerja(politik() ? -1 : -4); citra(politik() ? -.7 : -2); lalai(politik() ? .4 : bertim() ? .6 : 1, `“${d.t}” lewat tenggat`); } L.lewat.push(`${d.t} (${k.kel})`); (L.lw ??= []).push(k); continue; }
    if (!milikku(k) && Math.random() < q.kin / 160) { ubah(d.k, d.s * .8); hapus(k); }
  }
  for (const k in S.kota) ubah(k, (50 - S.kota[k]) * .035 + (S.o[pilih(OPD).id].kin - 65) / 60);
  for (const m of [...S.misi]) { ubah(m.k, S.o[m.o].kin / 60); if (S.kota[m.k] >= m.t) { S.misi = S.misi.filter(x => x !== m); S.o[m.o].kin = batas(S.o[m.o].kin + 6); hub(m.o, 4); L.berita.push(`Misi ${O[m.o].s} berhasil: ${BID[m.k].n} mencapai ${m.t}.`); kinerja(4); } else if (S.pekan >= m.tg) { S.misi = S.misi.filter(x => x !== m); S.o[m.o].kin = batas(S.o[m.o].kin - 5); L.berita.push(`Misi ${O[m.o].s} belum tercapai sampai tenggat.`); } }
  for (const s of S.surat.filter(s => s.tg <= S.pekan)) hub(s.o, -4); S.surat = S.surat.filter(s => s.tg > S.pekan);
  for (const o of OPD) { const q = S.o[o.id]; q.kep.masa++; q.kin = batas(q.kin + (q.kep.kom - 65) / 30 + (q.peg - 80) / 40 + ri(-2, 2), 15, 98); q.peg = batas(q.peg - (Math.random() < .12 ? 4 : 0), 40); if (q.rekrut && --q.rekrut === 0) { delete q.rekrut; q.peg = batas(q.peg + 16); L.berita.push(`CPNS baru mulai bertugas di ${o.s}.`); } }
  if (S.pekan % 6 === 0) { const o = pilih(OPD.filter(o => o.id !== S.opd && !S.o[o.id].kosong)); S.o[o.id].kosong = 1; S.o[o.id].kin = batas(S.o[o.id].kin - 6); L.berita.push(`Pimpinan ${o.s} memasuki masa pensiun. Jabatannya diisi pelaksana tugas.`); }
  else if (!bisa.pegawai()) for (const o of OPD) if (S.o[o.id].kosong && Math.random() < .3) { S.o[o.id].kosong = 0; S.o[o.id].kep = {...orang(), masa: 0}; L.berita.push(`${S.o[o.id].kep.n} dilantik memimpin ${o.s}.`); }
  if (S.mut && S.mut.tg <= S.pekan + 1) { const ke = S.mut.ke, t = S.o[ke], ok = S.int >= 50 && S.kin >= 65 && (t.peg < 92 || S.kom >= 70); S.mut = null; if (ok) { const lama = S.opd; S.o[lama].peg -= 3; t.peg = batas(t.peg + 3); tempatkan(ke); S.masa = 0; S.lowong = lowongan(); L.sk = `Mutasi disetujui. Mulai pekan ini Anda bertugas sebagai ${jabatan()}.`; catat(L.sk, 'baik'); } else L.berita.push(`Mutasi ke ${O[ke].s} belum disetujui karena formasi penuh atau syarat kinerja belum terpenuhi. Kompetensi 70 membuka peluang lebih besar.`); }
  apbdPekan(L); wargaPekan(L); kantorPekan(L);
  if (!L.selesai.length && S.st.kasus === (S.stLalu ?? 0)) kinerja(-4); S.stLalu = S.st.kasus;
  if (S.kin < 35) lalai(1, 'Kinerja di bawah 35'); S.kin += (62 - S.kin) * .05; S.pekan++; S.masa++; S.hari = S.stres > 85 ? 4 : 5; if (S.stres > 85) L.berita.push('Anda kelelahan dan izin sakit satu hari. Ambil cuti atau wedangan bersama rekan.'); S.rapatIni = 0; S.agenda = {}; S.balas = 0; S.jad = jadwalBaru(); if (S.pekan % 2 === 0) S.usul = usulMutasi(); if (S.pekan % 4 === 0) S.lowong = lowongan();
  for (let i = 0; i < 2; i++) munculkan(false); let n = 0; while (S.kasus.filter(milikku).length < (politik() || S.jen === 5 ? 7 : staf() ? 4 : kelu() ? 5 : 6) && n++ < 12) munculkan(true); if (S.kasus.length > 16) S.kasus = [...S.kasus.filter(milikku), ...S.kasus.filter(k => !milikku(k))].slice(0, 16);
  tantanganBaru(L); periksaSanksi(L);
  suratBaru(); if (Math.random() < .5) suratBaru();
  L.pu2 = puas(); L.kin2 = S.kin; misiPekan(L); simpan(); S.tamat ? tampilTamat() : laporan(L);
}

/* APBD: KUA-PPAS disepakati Agustus, persetujuan bersama paling lambat akhir November (UU 23/2014, PP 12/2019). */
const langgar = a => { const e = []; const inf = a.pos.infra + .4 * (a.pos.didik + a.pos.sehat); if (a.pos.didik < 20) e.push('Pendidikan kurang dari 20 persen.'); if (a.peg > 30) e.push('Belanja pegawai lebih dari 30 persen.'); if (inf < 40) e.push(`Infrastruktur pelayanan publik baru ${angka(inf)} persen, minimal 40 persen.`); if (a.def > 5) e.push('Defisit melewati batas permainan 5 persen.'); return e; };
function sikap(a) { return FRAKSI.map(f => { const v = 47 + (S.fr[f.id] - 50) * .6 + f.mau.reduce((s, m) => s + (a.pos[m] - POS.find(p => p[0] === m)[2]) * 3.2, 0) + (puas() - 58) * .35 + (S.citra - 55) * .12 - Math.max(0, a.def - 3) * 5; return {...f, v, ya: v >= 50}; }); }
function sidang(a) { const s = sikap(a), ya = s.filter(f => f.ya).reduce((n, f) => n + f.k, 0); a.suara = Object.fromEntries(s.map(f => [f.id, f.ya])); a.coba++; a.ya = ya; return ya >= 23; }
function berlaku(a) { const peta = {didik: ['didik'], sehat: ['sehat'], infra: ['lalin', 'banjir', 'sampah'], sosial: ['sosial', 'hunian'], ekonomi: ['ekonomi', 'budaya'], tertib: ['tertib'], umum: ['layanan']}; for (const p of POS) for (const b of peta[p[0]]) ubah(b, 2 + (a.pos[p[0]] - p[2]) * .8); }
function apbdPekan(L) {
  const a = S.apbd, {b, m} = tgl();
  if (b === 6 && a.th <= tgl().t) S.apbd = baruApbd();
  if (b === 7 && m === 2 && !a.kua) { if (bisa.apbd()) { a.kua = 2; for (const f in S.fr) S.fr[f] -= 4; L.berita.push('KUA-PPAS tidak disepakati tepat waktu. Rancangan APBD disusun dari usulan kepala daerah.'); } else { a.kua = 1; L.berita.push('Wali Kota dan DPRD menandatangani KUA-PPAS.'); } }
  if (b === 10 && m === 2 && !bisa.apbd() && !a.sah) { a.sah = 1; a.peg = 30; a.ya = ri(29, 45); berlaku(a); L.berita.push(`DPRD menyetujui APBD ${a.th} dengan ${a.ya} dari 45 suara.`); }
  if (b === 10 && m === 4 && !a.sah) { a.sah = 2; for (const k in S.kota) ubah(k, -4); kinerja(-10); if (bisa.apbd()) lalai(3, 'APBD tidak disetujui tepat waktu'); L.berita.push(`Sampai akhir November tidak ada persetujuan bersama. Belanja ${a.th} memakai Peraturan Kepala Daerah, paling tinggi sebesar APBD tahun lalu. Program baru tertunda.`); }
}

/* ---------- tampilan utama ---------- */
let kt; function kabar(t) { SUARA.bunyi('kabar'); const k = $('#kabar'); k.textContent = t; k.classList.add('on'); clearTimeout(kt); kt = setTimeout(() => k.classList.remove('on'), 3200); }
const bar = (n, v, c) => `<div class="br"><span>${esc(n)}</span><span><i style="width:${batas(v)}%;${c ? '--c:' + c : ''}"></i></span><b>${Math.round(v)}</b></div>`;
const bintang = n => `<svg viewBox="0 0 96 30" width="${96}" role="img" aria-label="${n} dari 3 bintang">${[0, 1, 2].map(i => `<path transform="translate(${i * 32 + 16} 15)" d="M0-13l3.8 8.4 9.2 1-6.8 6.2 1.9 9L0 7l-8.1 4.6 1.9-9L-13-3.6l9.2-1z" fill="${i < n ? '#f4c22b' : '#d5ded8'}"/>`).join('')}</svg>`;
const cap = k => `<span class="cap" style="--c:${BID[k].c}"><i></i>${BID[k].n}</span>`;
function lengkapi() { S.citra ??= 55; S.umpan ??= []; S.tt ??= []; S.agenda ??= {}; S.poin ??= 0; S.sebab ??= []; S.lv ??= 0; S.demo ??= S.pekan; S.balas ??= 0; S.lastSk ??= S.pekan - 3; S.bukti ??= []; S.tl ??= []; S.stres ??= 20; S.foto ??= ''; S.no ??= Date.now(); S.awal ??= {nama: S.nama, r: S.r, opd: S.opd, jen: 0, sek: S.sek}; S.jad ??= jadwalBaru();
  if (!S.bos || (!politik() && O[S.opd].kec && S.jen < 3 && !S.kl)) { tempatkan(S.opd); S.lowong = lowongan(); } S.tim ??= timBaru(); if (!S.paraf.length && bertim() && S.parafP !== S.pekan) parafBaru(); if (!S.umpan.length) isiUmpan([]); lengkapiMisi(); }
const tombolSuara = () => { for (const b of document.querySelectorAll('.sra')) b.outerHTML = SUARA.tombol(); };
function masuk() { lengkapi(); document.body.classList.remove('awal'); $('#awal').hidden = true; jejak = []; for (const i of ['#hud', '#panel', '#alat']) $(i).hidden = false; $('#rumah').hidden = !kelu(); tab = 'meja'; if (kota) { kota.putar(false); kota.geser(0); kota.kota(); } segar(); if (S.tamat) return tampilTamat(); if (S.baru) { S.baru = 0; simpan(); sambut(); } }
function segar() {
  if (!S) return; const p = PANGKAT[S.pk], jt = tgl(), jb = politik() ? 0 : jmlBukti();
  $('#hud').innerHTML = `<button class="ikb" data-a="balik" aria-label="${jejak.length ? 'Kembali ke halaman sebelumnya' : 'Buka menu'}">${jejak.length ? PANAH : GARIS}</button><span class="lgh">${logo(politik() ? "pemkot" : S.opd, 46)}</span><button class="aku" data-a="foto" aria-label="Foto dan wajah">${mukaku()}<span><b>${esc(S.nama)}</b><small>${esc(jabatan())}</small></span></button>
  ${politik() ? '' : `<div class="ukr"><small>${p[0]} · AK ${angka(S.ak)}${p[2] ? '/' + p[2] : ''}</small><div><i style="width:${p[2] ? batas(S.ak / p[2] * 100) : 100}%"></i></div></div>`}
  <div class="ukr"><small>Kepuasan warga ${Math.round(puas())}</small><div><i style="width:${puas()}%"></i></div></div>
  <div class="hari" role="img" aria-label="Sisa ${S.hari} hari kerja">${HR.map((h, i) => `<span class="${i < S.hari ? 'on' : ''}">${h[0]}</span>`).join('')}</div><div class="tgl"><b>${BLN[jt.b]} ${jt.t}</b><small>Pekan ${jt.m}, sisa ${S.hari} hari</small></div><button class="btn k ${S.hari ? '' : 'dny'}" data-a="akhir">Akhiri pekan</button><button class="btn mn" data-a="menu">Menu</button>`;
  const T = [['meja', innerWidth > 820 ? 'Meja kerja' : 'Meja', S.kasus.filter(k => milikku(k) && !k.disp).length + S.surat.length + S.tt.length]]; if (!politik() && S.jen < 5) T.push(['kantor', 'Kantor', bertim() ? S.paraf.filter(x => x.h === null).length : 0]);
  T.push(['kegiatan', 'Kegiatan']); if (!politik()) T.push(['karir', 'Karir', jb >= 8 && !S.pak ? '!' : 0]); if (bisa.bawahan()) T.push(['dinas', 'Pejabat']);
  T.push(['misi', 'Misi', S.kj ? '!' : 0], ['warga', 'Warga']); if (!bisa.bawahan()) T.push(['dinas', 'Dinas']); if (bisa.jadwal()) T.push(['jadwal', 'Jadwal']); if (bisa.pegawai()) T.push(['pegawai', 'Pegawai']);
  if (politik() || S.jen >= 3 || ['setwan', 'bappeda', 'bpkad'].includes(S.opd)) T.push(['dprd', 'DPRD']); T.push(['kota', 'Kota']);
  if (!T.some(t => t[0] === tab)) tab = 'meja'; TABS = T;
  $('#tab').innerHTML = T.map((t, i) => `<button class="${i > 3 ? 'sisa' : ''}" data-a="tab:${t[0]}" aria-current="${t[0] === tab}">${ikon(t[0])}<span>${t[1]}</span>${t[2] ? `<em>${t[2]}</em>` : ''}</button>`).join('') + `<button class="lain" data-a="lainnya" aria-current="${T.findIndex(t => t[0] === tab) > 3}">${ikon('lain')}<span>Lainnya</span></button>`;
  $('#isi').innerHTML = HAL[tab](); if (kota) kota.setPin(S.kasus.filter(k => !k.disp).map(k => { const d = KD[k.id]; return {id: k.u, c: BID[d.k].c, t: `${d.t}, ${k.kel}`, xy: kota.titik(k.kel, k.u), darurat: k.tg <= S.pekan && milikku(k), milik: milikku(k)}; }).concat(S.tt.map(x => ({id: 't' + x.u, c: '#c4232f', t: TANTANG[x.j].n, xy: kota.titik(x.kel, x.u), darurat: 1, milik: 1}))));
}
const kartuKasus = k => { const d = KD[k.id], s = k.tg - S.pekan; return `<button class="itm ks" style="--c:${BID[d.k].c}" data-a="kasus:${k.u}"><span class="kt">${ikon(d.k, 26)}</span><span class="brs ant">${cap(d.k)}<span class="tg ${s <= 0 ? 'd' : ''}">${k.oleh ? 'Di ' + esc(k.oleh) : k.disp ? 'Di ' + O[k.disp].s : s <= 0 ? 'Harus pekan ini' : s + ' pekan lagi'}</span></span><b>${esc(d.t)}</b><span class="kcl">Kel. ${esc(k.kel)} · ${pengampu(k) === S.opd && !politik() ? staf() ? 'ditugaskan kepada Anda' : 'tugas kantor Anda' : pimpinan() ? 'perlu disposisi' : 'membantu ' + O[pengampu(k)].s}</span></button>`; };
const HAL = {
  meja() {
    const m = S.kasus.filter(milikku).sort((a, b) => a.tg - b.tg), l = S.kasus.filter(k => !milikku(k));
    return `<h2>Meja kerja</h2><p class="kcl">${politik() || S.jen === 5 ? 'Disposisikan masalah ke dinas pengampu atau tangani langsung.' : staf() ? 'Telaah masalah, lalu ajukan usulan penanganan kepada atasan.' : 'Tugaskan bawahan atau putuskan sendiri.'}</p>${ringkasMisi()}${kartuKejadian()}${kartuTantang()}<div class="dft">${m.map(kartuKasus).join('') || '<p>Semua tugas selesai. Bantu dinas lain atau akhiri pekan.</p>'}</div>
    ${staf() ? tugasStaf() : ''}${kartuTL()}
    <h3>Surat dari dinas lain</h3><div class="dft">${S.surat.map(s => `<div class="itm pt"><b>${O[s.o].s}</b><span>${esc(MINTA[s.i][1])}</span><div class="brs"><button class="btn u" data-a="bantu:${s.u}">Bantu, 1 hari</button><button class="btn" data-a="tolak:${s.u}">Belum bisa</button></div></div>`).join('') || '<p class="kcl">Tidak ada surat baru.</p>'}</div>
    ${l.length ? `<h3>Masalah kota di luar tugas Anda</h3><p class="kcl">Teruskan ke dinas yang berwenang untuk mendapat angka kredit kecil.</p><div class="dft">${l.map(k => `<button class="itm" data-a="terus:${k.u}">${cap(KD[k.id].k)}<b>${esc(KD[k.id].t)}</b><span class="kcl">Kel. ${esc(k.kel)}</span></button>`).join('')}</div>` : ''}`;
  },
  karir() {
    const p = PANGKAT[S.pk], n = PANGKAT[S.pk + 1], pr = predikat(), j = JENJANG[S.jen + 1], cukup = n && S.ak >= p[2], sy = j ? syarat() : [];
    return `<h2>Karir ASN</h2><div class="sk"><div class="brs ant"><div><div class="bsr">${p[0]}</div>${p[1]}</div><div class="kn2"><b>${esc(jabatan())}</b><br>Masa tugas ${S.masa} pekan</div></div>
      ${n ? `<div class="ukr" style="margin-top:14px"><small>Angka kredit ${angka(S.ak)} dari ${p[2]} menuju ${n[0]}</small><div><i style="width:${batas(S.ak / p[2] * 100)}%"></i></div></div>` : ''}</div>
    <div class="brs" style="margin-top:10px"><button class="btn u" data-a="pangkat" ${cukup && S.kin >= 65 && !S.up ? '' : 'disabled'}>Usulkan naik pangkat</button><span class="kcl">${!n ? 'Pangkat tertinggi tercapai.' : S.kin < 65 ? 'Predikat minimal Baik.' : cukup ? 'Syarat lengkap.' : `Kurang ${angka(p[2] - S.ak)} angka kredit.`}</span></div>
    ${papanAK()}<h3>Penilaian</h3>${bar('Kinerja', S.kin)}${bar('Kompetensi', S.kom)}${bar('Integritas', S.int, S.int < 50 ? '#c4232f' : '')}<p class="kcl">Predikat ${pr[1]}: angka kredit dari setiap pekerjaan dikalikan ${pr[2] * 100} persen.${S.potong > S.pekan ? ` Dipotong separuh sampai ${kapan(S.potong)} karena sanksi.` : ''}</p>
    ${papanSanksi()}<h3>Jenjang jabatan</h3><div class="tangga">${JENJANG.map((x, i) => `<div class="${i === S.jen ? 'kn' : i < S.jen ? 'lw' : ''}" style="margin-left:${i * 14}px">${x.n}<br><span style="font-weight:400">${x.sub}</span></div>`).reverse().join('')}</div>
    ${j ? `<h3>Naik ke ${j.n}</h3><ul class="sr">${sy.map(s => `<li class="${s[1] ? 'ok' : ''}">${s[0]}</li>`).join('')}</ul><div class="dft">${S.lowong.map(o => `<button class="itm" data-a="seleksi:${o}" ${sy.every(s => s[1]) ? '' : 'disabled'}><b>${esc(jabDari(S.jen + 1, o))}</b><span class="kcl">Seleksi memakai 1 hari kerja</span></button>`).join('')}</div>` : '<p>Anda berada di jabatan tertinggi ASN kota.</p>'}
    <h3>Kembangkan diri</h3><div class="dft">
      <button class="itm" data-a="diklat"><b>Pelatihan kepemimpinan tingkat ${S.diklat + 1}</b><span class="kcl">2 hari · kompetensi +8 dan membuka jenjang berikutnya</span></button>
      <button class="itm" data-a="inovasi"><b>Buat inovasi layanan</b><span class="kcl">3 hari · sampai 12 angka kredit, sekali tiap 8 pekan</span></button>
      ${S.sek !== 'S1' ? '<button class="itm" data-a="kuliah"><b>Lanjut kuliah S1</b><span class="kcl">5 hari · syarat jabatan Pengawas, bonus 25 persen angka kredit</span></button>' : ''}
      <button class="itm" data-a="mutasi" ${S.jen === 5 ? 'disabled' : ''}><b>${S.mut ? 'Mutasi ke ' + O[S.mut.ke].s + ' sedang diproses' : 'Ajukan mutasi'}</b><span class="kcl">Masa tugas minimal 8 pekan, kinerja 65, integritas 50</span></button></div>`;
  },
  dinas() {
    const g = [...new Set(OPD.map(o => o.g))], pim = bisa.bawahan();
    return `<h2>${pim ? 'Pejabat dan perangkat daerah' : 'Dinas dan mitra kerja'}</h2><p class="kcl">${pim ? 'Pilih pejabat untuk memanggil, menilai, atau memberi misi.' : 'Hubungan baik membuat dinas lain lebih siap membantu Anda.'}</p><label class="f" style="margin-top:12px">Cari<input type="search" id="cari" placeholder="Misalnya Dishub"></label>
    ${S.misi.length ? `<h3>Misi berjalan</h3>${S.misi.map(m => `<p class="brt"><b>${O[m.o].s}</b>: ${BID[m.k].n} dari ${Math.round(S.kota[m.k])} menjadi ${m.t}<small>Tenggat ${kapan(m.tg)}</small></p>`).join('')}` : ''}
    ${g.map(x => `<div class="gr"><h3>${x}</h3><div class="dft">${OPD.filter(o => o.g === x).map(o => { const q = S.o[o.id]; return `<button class="itm wjh" data-cr="${esc((o.n + ' ' + o.s).toLowerCase())}" data-a="opd:${o.id}">${kepalaku(o.id) ? mukaku() : wajah(q.kep.n, 'asn', {lat: latKep(o.id)})}<span><b>${esc(o.s)}</b>${o.id === S.opd && !politik() ? ' <span class="tg">kantor Anda</span>' : ''}<br><span class="kcl">${kepalaku(o.id) ? 'Anda pimpin' : q.kosong ? 'Dipimpin pelaksana tugas' : esc(q.kep.n)} · kinerja ${Math.round(q.kin)} · hubungan ${Math.round(q.hub)}</span></span>${logo(o.id, 40)}</button>`; }).join('')}</div></div>`).join('')}`;
  },
  kegiatan() {
    return `<h2>Kegiatan</h2>${daftarKegiatan()}${bisa.rapat() ? `<h3>Rapat koordinasi antardinas</h3><p class="kcl">Undang dinas yang tepat, lalu putuskan pembagian peran. Satu rapat setiap pekan.</p><div class="brs" style="margin-top:8px"><button class="btn u" data-a="rapat" ${S.rapatIni ? 'disabled' : ''}>Adakan rapat, 1 hari</button></div>` : ''}
    <h3>Bidang yang paling perlu perhatian</h3>${Object.entries(S.kota).sort((a, b) => a[1] - b[1]).slice(0, 4).map(([k, v]) => bar(BID[k].n, v, BID[k].c)).join('')}
    ${bisa.kerjasama() ? `<h3>Kerja sama dengan daerah lain</h3><p class="kcl">Jika belum dianggarkan atau membebani daerah, kerja sama perlu persetujuan DPRD (PP 28/2018).</p><div class="dft">${S.ks.map((k, i) => { const t = TOPIK.find(x => x.id === k.t); return `<div class="itm"><b>${esc(t.n)}</b><span class="kcl">${esc(KOTA[k.k].n)} · ${['Kesepakatan bersama', 'Persetujuan DPRD', 'Perjanjian kerja sama', 'Berjalan'][k.h]}</span>${k.h < 3 ? `<div class="brs"><button class="btn u" data-a="lanjutks:${i}">${['Tanda tangani kesepakatan', 'Minta persetujuan DPRD', 'Tanda tangani perjanjian'][k.h]}, 1 hari</button></div>` : ''}</div>`; }).join('')}<button class="btn" data-a="barks" ${S.ks.filter(k => k.h < 3).length > 1 ? 'disabled' : ''}>Jajaki kerja sama baru</button></div>` : ''}`;
  },
  warga: halWarga,
  misi: halMisi,
  kantor: halKantor,
  jadwal() {
    const J = S.jad, btr = tabrak();
    return `<h2>Jadwal Wali Kota</h2><p class="kcl">Tentukan siapa yang hadir. Satu orang hanya bisa di satu acara pada jam yang sama.</p><div class="jdw" style="margin-top:12px">${J.a.map((x, n) => { const u = UNDANGAN[x.i]; return `<div class="${btr.has(n) ? 'bt' : ''}"><div class="brs ant"><span class="kcl">${HR[x.s >> 1]}, ${x.s % 2 ? '13.00' : '09.00'}</span>${cap(u[2])}</div><b>${esc(u[0])}</b><div class="chp">${[['wk', 'Wali Kota'], ['wakil', 'Wakil'], ['opd', 'Kepala dinas'], ['tunda', 'Jadwal ulang']].map(o => `<button data-a="jdw:${n}:${o[0]}" aria-pressed="${x.k === o[0]}" ${J.kirim ? 'disabled' : ''}>${o[1]}</button>`).join('')}</div>${btr.has(n) ? '<span class="tg d">Bentrok pada jam yang sama</span>' : ''}</div>`; }).join('')}</div><div class="brs" style="margin-top:12px"><button class="btn u" data-a="kirimjdw" ${J.kirim || btr.size || J.a.some(x => !x.k) ? 'disabled' : ''}>${J.kirim ? 'Jadwal pekan ini sudah berjalan' : 'Tetapkan jadwal, 1 hari'}</button></div>`;
  },
  pegawai() {
    const ks = OPD.filter(o => S.o[o.id].kosong), kr = [...OPD].sort((a, b) => S.o[a.id].peg - S.o[b.id].peg).slice(0, 5);
    return `<h2>Kepegawaian</h2><p class="kcl">${S.r === 'wali' ? 'Sebagai Pejabat Pembina Kepegawaian, keputusan ada pada Anda.' : 'Usulan Anda diputuskan Wali Kota sebagai Pejabat Pembina Kepegawaian.'}</p>
    <h3>Jabatan pimpinan kosong</h3><div class="dft">${ks.map(o => `<button class="itm" data-a="terbuka:${o.id}"><b>${esc(namaJab(maksJen(o.id), o.id))}</b><span class="kcl">Buka seleksi, 1 hari</span></button>`).join('') || '<p class="kcl">Semua jabatan terisi.</p>'}<button class="btn" data-a="tukar">Tukar dua pejabat</button></div>
    <h3>Usulan mutasi pegawai</h3><p class="kcl">Setujui bila kinerja minimal 65, masa tugas minimal 12 pekan, dan unit asal tidak kekurangan pegawai (kecukupan minimal 75).</p><div class="dft">${S.usul.map((u, i) => `<div class="itm"><b>${esc(u.n)}</b><span>${O[u.dari].s} ke ${O[u.ke].s}</span><span class="kcl">Kinerja ${u.kin} · ${u.masa} pekan · kecukupan unit asal ${Math.round(S.o[u.dari].peg)}<br>${u.alasan}</span>${u.h ? `<span class="tg ${u.h[0] ? '' : 'd'}">${u.h[1]}</span>` : `<div class="brs"><button class="btn u" data-a="usul:${i}:1">Setujui</button><button class="btn" data-a="usul:${i}:0">Tolak</button></div>`}</div>`).join('')}</div>
    <h3>Rekrut CPNS</h3><p class="kcl">Unit dengan kecukupan pegawai paling rendah. Pegawai baru datang tiga pekan kemudian.</p><div class="dft">${kr.map(o => `<div class="itm">${bar(o.s, S.o[o.id].peg)}<div class="brs"><button class="btn" data-a="rekrut:${o.id}" ${S.o[o.id].rekrut ? 'disabled' : ''}>${S.o[o.id].rekrut ? 'Seleksi berjalan' : 'Buka formasi, 1 hari'}</button></div></div>`).join('')}</div>`;
  },
  dprd() {
    const a = S.apbd, s = sikap(a), e = langgar(a), tot = Object.values(a.pos).reduce((x, y) => x + y, 0), {b} = tgl(), bl = b === 6 || (b === 7 && !a.kua), boleh = bisa.apbd();
    let kr = []; for (const f of s) for (let i = 0; i < f.k; i++) kr.push(f); const L = [[12, 62], [15, 80], [18, 98]]; let q = 0;
    const kursi = []; for (const [n, r] of L) for (let i = 0; i < n; i++) kursi.push([i / (n - 1), r]); kursi.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    const T = a.sah === 1 ? `APBD ${a.th} disetujui dengan ${a.ya} dari 45 suara.` : a.sah === 2 ? `APBD ${a.th} memakai Peraturan Kepala Daerah.` : b < 6 ? `Pembahasan APBD ${a.th > tgl().t ? a.th : tgl().t + 1} dimulai bulan Juli.` : bl ? `KUA-PPAS ${a.th} harus disepakati paling lambat pekan kedua Agustus.` : `Rancangan APBD ${a.th} harus disetujui bersama paling lambat akhir November.`;
    return `<div class="kpl">${logo("dprd", 64)}<div><h2>DPRD Kota Surakarta</h2><p class="kcl">45 kursi. Semua nama fraksi dalam permainan ini fiktif.</p></div></div><svg class="kursi" viewBox="0 0 240 122" role="img" aria-label="Susunan 45 kursi menurut fraksi">${kursi.map(([p, r], i) => { const t = Math.PI * (1 - p), f = kr[i]; return `<circle cx="${120 + Math.cos(t) * r * 1.12}" cy="${112 - Math.sin(t) * r}" r="5.2" fill="${f.c}" ${a.suara && !a.suara[f.id] ? 'fill-opacity=".28"' : ''}/>`; }).join('')}<text x="120" y="108" text-anchor="middle" font-size="22" font-weight="750" fill="#13231d">${a.suara ? a.ya : 45}</text><text x="120" y="119" text-anchor="middle" font-size="9" fill="#53645c">${a.suara ? 'suara setuju, minimal 23' : 'kursi'}</text></svg>
    ${s.map(f => `<div class="brt brs ant"><span class="cap" style="--c:${f.c}"><i></i>${f.n}, ${f.k} kursi</span><span class="kcl">${f.v >= 58 ? 'Mendukung' : f.v >= 50 ? 'Cenderung setuju' : f.v >= 42 ? 'Ragu' : 'Menolak'}</span><small style="flex-basis:100%">Memperjuangkan ${f.mau.map(m => POS.find(p => p[0] === m)[1].toLowerCase()).join(' dan ')}</small>${boleh && !a.sah ? `<button class="btn" data-a="lobi:${f.id}">Audiensi, 1 hari</button>` : ''}</div>`).join('')}
    <h3>Pembahasan anggaran</h3><p>${T}</p>${a.pesan ? `<p class="itm pt" style="margin-top:8px">${esc(a.pesan)}</p>` : ''}
    ${boleh && !a.sah && b >= 6 ? `<div style="margin-top:12px">${POS.map(p => `<label class="f">${p[1]}: ${a.pos[p[0]]} persen<input type="range" min="2" max="45" value="${a.pos[p[0]]}" data-pos="${p[0]}"></label>`).join('')}<label class="f">Belanja pegawai: ${a.peg} persen dari total<input type="range" min="22" max="45" value="${a.peg}" data-pos="peg"></label><label class="f">Defisit: ${a.def} persen<input type="range" min="0" max="8" value="${a.def}" data-pos="def"></label></div>
      <ul class="sr"><li class="${tot === 100 ? 'ok' : ''}">Total semua pos ${tot} persen, harus tepat 100</li><li class="${a.pos.didik >= 20 ? 'ok' : ''}">Pendidikan minimal 20 persen</li><li class="${a.peg <= 30 ? 'ok' : ''}">Belanja pegawai maksimal 30 persen</li><li class="${a.pos.infra + .4 * (a.pos.didik + a.pos.sehat) >= 40 ? 'ok' : ''}">Infrastruktur pelayanan publik minimal 40 persen, termasuk perkiraan gedung sekolah dan puskesmas</li><li class="${a.def <= 5 ? 'ok' : ''}">Defisit maksimal 5 persen (batas permainan)</li></ul>
      <button class="btn u" data-a="sidang" ${tot === 100 && (bl || b >= 8) ? '' : 'disabled'}>${bl ? 'Bawa KUA-PPAS ke rapat paripurna' : b < 8 ? 'Rancangan APBD dibahas mulai September' : 'Mintakan persetujuan bersama'}, 1 hari</button>` : boleh ? '' : '<p class="kcl">Wali Kota, Sekda, Bappeda, dan BPKAD yang menyusun anggaran. Hasilnya memengaruhi seluruh dinas.</p>'}`;
  },
  kota() {
    return `<h2>Keadaan kota</h2><p class="kcl">Angka 0 sampai 100 adalah nilai permainan, bukan data resmi.</p>${Object.entries(S.kota).map(([k, v]) => bar(BID[k].n, v, BID[k].c)).join('')}
    <h3>Rekam jejak</h3><div class="lapor"><div><b>${S.st.kasus}</b>masalah selesai</div><div><b>${S.st.bintang}</b>bintang</div><div><b>${S.st.bantu}</b>bantuan ke dinas lain</div><div><b>${S.st.rapat}</b>rapat dan kegiatan</div></div>
    ${politik() ? papanSanksi() : ''}<h3>Catatan kerja</h3>${S.log.slice(0, 14).map(l => `<p class="brt">${esc(l.t)}<small>${kapan(l.p)}</small></p>`).join('')}
    <h3>Dasar aturan</h3><p class="kcl">Perangkat daerah mengikuti Perda 8/2021 jo. 6/2023. Susunan mengikuti Perwali 12, 13, 14, dan 15 Tahun 2023 serta perubahan Perwali 37 dan 38 Tahun 2025. Susunan kelurahan mengikuti Perwali 25.6 Tahun 2021. Kebutuhan angka kredit mengikuti Peraturan BKN 3/2023. Dalam aturan nyata angka kredit berlaku untuk jabatan fungsional; di game ini dipakai untuk semua ASN agar jenjang karir lebih singkat, lengkap dengan pengajuan bukti kerja. Semua tokoh fiktif.</p><p class="kcl" style="margin-top:8px">Peta: kontributor OpenStreetMap (ODbL) melalui Overture Maps. Model Balaikota: Tim Humas Satpol PP Kota Surakarta.</p>
    <div class="brs" style="margin-top:14px"><button class="btn" data-a="menu">Menu permainan</button></div>`;
  }};
function syarat() { const j = JENJANG[S.jen + 1]; return [[`Pangkat minimal ${PANGKAT[j.min][0]}`, S.pk >= j.min], ['Predikat kinerja minimal Baik', S.kin >= 65], ['Integritas minimal 60', S.int >= 60], [`Menuntaskan 8 masalah di jabatan sekarang (${Math.min(8, S.st.kasus - (S.sejak || 0))}/8)`, S.st.kasus - (S.sejak || 0) >= 8], ...(j.diklat ? [[`Pelatihan kepemimpinan tingkat ${j.diklat}`, S.diklat >= j.diklat]] : []), ...(S.jen >= 1 ? [['Pendidikan S1', S.sek === 'S1']] : []), ...(S.tahan > S.pekan ? [[`Sanksi selesai (${kapan(S.tahan)})`, false]] : []), ...(S.gagal > S.pekan ? [['Masa tunggu seleksi ulang selesai', false]] : [])]; }
function tabrak() { const J = S.jad.a, b = new Set(); J.forEach((x, i) => J.forEach((y, j) => { if (i !== j && x.s === y.s && x.k === y.k && (x.k === 'wk' || x.k === 'wakil')) b.add(i); })); return b; }

/* ---------- dialog ---------- */
const PANAH = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>', GARIS = PANAH.replace('M15 5l-7 7 7 7', 'M4 7h16M4 12h16M4 17h16');
let jejak = [], TABS = [];
// balik: aksi tombol kembali di dalam dialog; c: warna bidang
const KOP = `<div class="kop">${logo('pemkot', 58)}<span><b>Pemerintah Kota Surakarta</b><small>Surat simulasi, bukan dokumen resmi</small></span></div>`;
const kepalaD = (muka, j, sub, balik = '', c = '') => `<div class="dh" ${c ? `style="--c:${c}"` : ''}>${balik ? `<button class="tutup bl" data-a="${balik}" aria-label="Kembali">${PANAH}</button>` : ''}${muka}<div><h2>${j}</h2><p>${sub}</p></div><button class="tutup" data-a="tutup" aria-label="Tutup">×</button></div>`;
function dialog(h) { const d = $('#dlg'), b = h.includes('class="surat mrh') ? 'buruk' : h.includes('<h2>Surat Keputusan') ? 'hebat' : d.open ? '' : 'buka'; d.innerHTML = h; if (!d.open) d.showModal(); d.scrollTop = 0; if (b) SUARA.bunyi(b); }
const bunyiHasil = b => SUARA.bunyi(['buruk', 'cukup', 'baik', 'hebat'][b]);
const tutup = () => { $('#dlg').close(); }; $('#dlg').addEventListener('close', () => { if (!$('#dlg').open) SUARA.bunyi('tutup'); const main = S && !document.body.classList.contains('awal'); D = null; segar(); if (S?.tamat && main) return tampilTamat(); if (main && !$('#dlg').open) { const h = kabarHadiah(); if (S.kj?.buka) { S.kj.buka = 0; AKSI.kejadian(); } else if (h) kabar(h); } });
function sambut() {
  const kp = politik() ? ['Ajudan', 'Selamat bertugas. Ada masalah kota yang menunggu disposisi, pejabat yang bisa dipanggil, dan APBD yang harus dibahas dengan DPRD.', 'Anda memutuskan arah kota. Pekerjaan teknis dikerjakan dinas.'] : staf() ? [atasan()[0], 'Selamat bergabung. Telaah masalah di meja kerja, lalu ajukan usulannya ke saya. Kalau belum tepat, saya kembalikan.', 'Sebagai staf, Anda menelaah, mengurus berkas, dan ikut turun ke lapangan. Keputusan ada pada atasan.'] : [S.tim[0]?.n || 'Ajudan', kelu() && S.jen === 2 ? `Selamat datang di Kelurahan ${S.kl}. Warga sudah menunggu dan stempelnya sudah saya siapkan.` : 'Selamat bertugas. Tim siap menerima pembagian tugas dan beberapa konsep surat menunggu persetujuan.', 'Sebagai pejabat, Anda membagi tugas kepada bawahan, menyetujui konsep, dan menanggung hasilnya.'];
  dialog(kepalaD(wajah(kp[0], 'asn', {lat: staf() ? atasan()[2] : S.tim[0] ? latTim(S.tim[0].jab) : 'abu'}), esc(kp[0]), politik() ? 'Ajudan pimpinan' : staf() ? esc(atasan()[1]) : esc(S.tim[0]?.jab || 'Ajudan')) + `<div class="db"><p class="ucap">${esc(kp[1])}</p><p>${kp[2]}</p><p>Anda punya lima hari kerja setiap pekan. Setelah habis, akhiri pekan untuk melihat laporan. ${politik() ? '' : 'Bukti pekerjaan dikumpulkan di menu Karir, lalu Anda ajukan sendiri sebagai angka kredit.'}</p><p>Setiap pekan ada tiga misi dan setiap bulan ada satu tantangan kota. Selesaikan untuk mengumpulkan poin, lencana, dan naik tingkat. Semuanya ada di menu Misi.</p><button class="btn u" data-a="tutup">Mulai bekerja</button></div>`);
}
function bukaKasus(u) {
  if (String(u)[0] === 't') return hadapi(String(u).slice(1));
  const k = S.kasus.find(x => x.u === +u); if (!k) return; if (!milikku(k)) return teruskan(u); kota?.kelurahan(k.kel);
  if (S.siap) { S.siap = 0; k.tinjau = 1; coret(k); simpan(); }
  const pj = pengampu(k), pr = mitra(k).filter(o => o !== S.opd), lain = acak(OPD.filter(o => ![S.opd, pj, ...pr].includes(o.id) && !o.kec)).slice(0, Math.max(2, 5 - pr.length)).map(o => o.id);
  D = {j: 'kasus', k, mit: new Set(), i: null, ops: acak([...pr, ...lain, ...(pj !== S.opd && !politik() ? [pj] : [])]), disp: acak([pj, ...acak(OPD.filter(o => o.id !== pj && !o.kec)).slice(0, 3).map(o => o.id)])}; if (pj !== S.opd) D.pj = pj; gambarKasus();
}
function gambarKasus() {
  const {k} = D, d = KD[k.id], sf = staf(), at = sf && atasan(), pim = pimpinan() || bertim(), cr = k.cr || [], bebas = pim && !pimpinan() ? S.tim.filter(t => !S.kasus.some(x => x.oleh === t.n)) : [];
  dialog(kepalaD(wajah(k.w, 'warga'), esc(d.t), `${cap(d.k)} · Kel. ${esc(k.kel)}`, '', BID[d.k].c) + `<div class="db"><p class="ucap">“${esc(d.q)}”</p>
   ${k.disp ? `<p>Masalah ini sedang dikerjakan ${k.oleh ? esc(k.oleh) : O[k.disp].s}. Hasilnya keluar di akhir pekan.</p>` : `${pim ? `<div><h3>${pimpinan() ? 'Disposisikan ke dinas pengampu' : 'Tugaskan bawahan'}</h3><p class="kcl">Tidak memakai hari kerja. Hasil keluar akhir pekan dan bergantung pada ${pimpinan() ? 'kinerja dinas' : 'kemampuan orangnya'}.</p><div class="chp" style="margin-top:8px">${pimpinan() ? D.disp.map(o => `<button data-a="disp:${o}">${O[o].s}</button>`).join('') : bebas.map(t => `<button data-a="oleh:${S.tim.indexOf(t)}">${esc(t.n)} <small>${esc(t.jab)}, ${Math.round(t.kom)}</small></button>`).join('') || '<span class="kcl">Semua bawahan sedang mengerjakan tugas lain.</span>'}</div></div><h3>Atau putuskan sendiri</h3>` : ''}
   <div><p class="tb">Dinas mana yang perlu dilibatkan?</p><div class="chp" style="margin-top:8px">${D.ops.map(o => `<button data-a="mit:${o}" aria-pressed="${D.mit.has(o)}">${O[o].s}</button>`).join('')}</div></div>
   <div><p class="tb">${sf ? 'Usulan Anda kepada ' + esc(at[1]) : 'Tindakan Anda'}</p><div class="plh" style="margin-top:8px">${k.ur.map(i => `<button data-a="tin:${i}" aria-pressed="${D.i === i}" class="${cr.includes(i) ? 'crt' : ''}" ${cr.includes(i) ? 'disabled' : ''}>${esc(d.a[i][0])}</button>`).join('')}</div></div>
   ${k.tinjau ? `<p class="itm pt">Hasil tinjauan: ${mitra(k).filter(o => o !== S.opd).length + (D.pj && !politik() ? 1 : 0)} dinas perlu dilibatkan. Tindakan yang terbukti merugikan warga sudah dicoret.</p>` : ''}
   <div class="brs"><button class="btn u" data-a="kerja" ${D.i === null ? 'disabled' : ''}>${sf ? 'Ajukan ke atasan' : 'Laksanakan'}, 1 hari</button>${k.tinjau ? '' : '<button class="btn" data-a="tinjau">Tinjau lapangan dulu, 1 hari</button>'}</div>`}
   <p class="kcl">Dasar: ${esc(d.d)}</p></div>`);
}
function hasilKasus(h, k) {
  const d = KD[k.id]; D = null;
  bunyiHasil(h.b); dialog(kepalaD(wajah(k.w, 'warga', {rasa: h.b === 3 ? 'senang' : h.b ? 'biasa' : 'marah'}), h.b === 3 ? 'Tuntas dan warga puas' : h.b === 2 ? 'Masalah tertangani' : h.b ? 'Baru selesai sebagian' : 'Tindakan ini bermasalah', bintang(h.b), '', BID[d.k].c) + `<div class="db"><p class="ucap">${esc(h.ket)}</p>${staf() && h.b ? `<p class="kcl">Usulan disetujui ${esc(atasan()[0])}, lalu dilaksanakan bersama tim.</p>` : ''}
  <div class="lapor">${politik() ? '' : `<div><b>+${angka(h.ak)}</b>bukti angka kredit</div>`}<div><b>${Math.round(S.kota[d.k])}</b>${BID[d.k].n}</div><div><b>${Math.round(S.kin)}</b>kinerja Anda</div></div>
  ${caraLain(h, d, k)}${h.perlu.length ? `<div><p class="tb">Mitra yang tepat</p><p>${h.perlu.map(o => O[o].s).join(', ')}</p></div>` : ''}${h.tolak.length ? `<p>${h.tolak.map(o => O[o].s).join(', ')} belum bersedia membantu karena hubungan kerja kurang baik.</p>` : ''}${h.b && h.b < 3 ? '<p class="itm pt">Belum tuntas benar. Lanjutkan lewat koordinasi lanjutan di meja kerja, paling lambat empat pekan.</p>' : ''}${hadiah()}<p class="kcl">Dasar: ${esc(d.d)}</p><button class="btn u" data-a="tutup">Kembali bekerja</button></div>`);
}
function teruskan(u) { const k = S.kasus.find(x => x.u === +u); if (!k) return; kota?.kelurahan(k.kel); const d = KD[k.id], pj = pengampu(k); D = {k}; dialog(kepalaD(wajah(k.w, 'warga'), esc(d.t), `Kel. ${esc(k.kel)}`) + `<div class="db"><p class="ucap">“${esc(d.q)}”</p><p class="tb">Ini di luar tugas kantor Anda. Diteruskan ke mana?</p><div class="plh">${acak([pj, ...acak(OPD.filter(o => o.id !== pj && o.id !== S.opd && !o.kec)).slice(0, 3).map(o => o.id)]).map(o => `<button data-a="keopd:${o}">${esc(O[o].n)}</button>`).join('')}</div></div>`); }
function bukaOpd(o) {
  const x = O[o], q = S.o[o], pim = bisa.bawahan(), sendiri = !politik() && o === S.opd; D = {o};
  dialog(kepalaD(kepalaku(o) ? mukaku() : wajah(q.kep.n, 'asn', {lat: latKep(o)}), esc(x.s), `${kepalaku(o) ? esc(S.nama) : q.kosong ? 'Pelaksana tugas' : esc(q.kep.n + ', ' + q.kep.g)}<br><span class="kcl">${esc(namaJab(maksJen(o), o))}</span>`) + `<div class="db"><div class="kpl">${logo(o, 64)}<p class="tb">${esc(x.n)}</p></div><div>${bar('Kinerja', q.kin)}${bar('Hubungan', q.hub)}${bar('Kecukupan pegawai', q.peg)}</div>
  ${pim ? `<div><p class="tb">Panggil pejabat</p><div class="plh" style="margin-top:8px"><button data-a="panggil:tanya">Minta penjelasan soal kinerja</button><button data-a="panggil:puji">Beri apresiasi</button><button data-a="panggil:tegur">Beri teguran dan target perbaikan</button><button data-a="misi">Beri misi</button><button data-a="nilai">Evaluasi kinerja</button></div><p class="kcl" style="margin-top:6px">Pertemuan memakai 1 hari kerja. Memberi misi tidak memakai hari.</p></div>` : sendiri ? '' : `<div class="plh"><button data-a="kunjung">Ajak koordinasi rutin, 1 hari<br><span class="kcl">Hubungan +8</span></button><button data-a="tawar">Tawarkan bantuan tenaga, 1 hari<br><span class="kcl">Hubungan +11 dan sedikit angka kredit</span></button></div>`}
  <div><p class="tb">Susunan</p><ul style="margin:4px 0;padding-left:20px">${x.b.map(b => `<li>${esc(b)}</li>`).join('')}</ul>${x.c ? `<p class="kcl">${x.c}</p>` : ''}</div></div>`);
}
const bilang = (o, t, lanjut = '', balik = '') => dialog(kepalaD(wajah(S.o[o].kep.n, 'asn', {lat: latKep(o)}), esc(S.o[o].kep.n), esc(O[o].s), balik) + `<div class="db"><p class="ucap">“${t}”</p>${lanjut || '<button class="btn u" data-a="tutup">Selesai</button>'}</div>`);
const bidOpd = o => { const b = [...new Set(KASUS.filter(k => k.o === o || (k.o === 'kec' && O[o].kec)).map(k => k.k))]; return b.length ? b : [o === 'dinkop' ? 'ekonomi' : 'layanan']; };
function laporan(L) { SUARA.bunyi('pekan');
  const s = (a, b) => (b - a >= 0 ? '+' : '') + angka(b - a);
  dialog(`<div class="db"><h2 style="font-size:28px">Laporan akhir pekan</h2><p class="kcl">Sekarang ${kapan(S.pekan)}</p>${L.sk ? `<div class="surat">${KOP}<h2>Surat Keputusan Mutasi</h2><p>${esc(L.sk)}</p></div>` : ''}${L.sanksi ? `<div class="surat mrh">${politik() ? '<b>Catatan pengawasan</b>' : KOP}<h2>${L.sanksi[0]}</h2><p>${L.sanksi[1]}</p><p class="kcl">Penyebab: ${esc(L.sanksi[2])}</p></div>` : ''}${S.tt.length ? `<div class="itm pt"><b>Harus dihadapi pekan ini</b><span>${S.tt.map(x => TANTANG[x.j].n).join(', ')}</span></div>` : ''}<div class="lapor"><div><b>${Math.round(L.pu2)}</b>kepuasan warga (${s(L.pu, L.pu2)})</div><div><b>${Math.round(L.kin2)}</b>kinerja Anda (${s(L.kin, L.kin2)})</div><div><b>${Math.round(S.citra)}</b>kepercayaan warga (${s(L.ci, S.citra)})</div>${politik() ? '' : `<div><b>${angka(S.ak)}</b>angka kredit dinilai</div>`}</div>${!politik() && jmlBukti() >= 5 ? `<div class="itm pt"><b>Ada ${angka(jmlBukti())} angka kredit yang belum diajukan</b><div class="brs"><button class="btn u" data-a="ajukan">Ajukan sekarang</button></div></div>` : ''}
  ${[['Misi dan tantangan', L.mis || []], ['Penilaian angka kredit', L.pak || []], [bertim() ? 'Selesai oleh bawahan' : 'Selesai lewat disposisi', L.selesai], ['Lewat tenggat', L.lewat], ['Kabar kota', L.berita]].filter(x => x[1].length).map(x => `<div><h3>${x[0]}</h3>${x[1].map(t => `<p class="brt">${esc(t)}</p>`).join('')}</div>`).join('')}${hadiah()}<div class="brs"><button class="btn u" data-a="tutup">Mulai pekan baru</button>${L.rapor ? '<button class="btn" data-a="rapor">Lihat rapor tahunan</button>' : ''}</div></div>`);
}
function kuis() {
  const {q, n} = D, j = JENJANG[S.jen + 1]; if (n >= q.length) return hasilSeleksi(); const s = KUIS[q[n]]; D.ur ??= acak([0, 1, 2]);
  dialog(`<div class="db"><p class="kcl">Uji kompetensi ${j.n}, soal ${n + 1} dari ${q.length}</p><p class="ucap tb">${esc(s[0])}</p><div class="plh">${D.ur.map(i => `<button data-a="jawab:${i}" class="${D.jw === undefined ? '' : i === s[2] ? 'bnr' : i === D.jw ? 'slh' : ''}" ${D.jw === undefined ? '' : 'disabled'}>${esc(s[1][i])}</button>`).join('')}</div>${D.jw === undefined ? '' : '<button class="btn u" data-a="soal">Lanjut</button>'}</div>`);
}
function hasilSeleksi() {
  const j = JENJANG[S.jen + 1], nl = Math.round(D.bn / D.q.length * 50 + S.kin * .3 + S.kom * .2), rv = ri(52, 66 + S.jen * 2), lulus = D.bn >= j.lulus && nl >= rv;
  if (lulus) { const o = D.o; S.jen++; S.sejak = S.st.kasus; S.masa = 0; tempatkan(...o.split('|')); S.jab = jabatan(); parafBaru(); S.lowong = lowongan(); S.kin = Math.max(S.kin, 70); catat(`Dilantik sebagai ${jabatan()}.`, 'baik'); simpan(); kota?.balaikota(); dialog(`<div class="db"><div class="surat">${`<div class="pf">${mukaku('pim')}</div>`}${KOP}<b>Pelantikan di Balaikota Surakarta</b><h2>${esc(S.nama)}</h2><p class="ucap">resmi menjabat sebagai</p><h2>${esc(jabatan())}</h2><p>Nilai akhir ${nl}, pesaing terdekat ${rv}.</p></div><p>${bertim() && S.tim.length ? `Anda memimpin ${S.tim.length} bawahan. ` : ''}${S.jen === 3 ? 'Anda kini bisa memimpin rapat koordinasi antardinas.' : S.jen === 5 ? 'Anda kini memimpin seluruh ASN kota, menyusun anggaran, dan mengoordinasikan semua dinas.' : 'Tanggung jawab dan peluang Anda bertambah.'}</p><button class="btn u" data-a="tutup">Mulai bertugas</button></div>`); }
  else { S.gagal = S.pekan + 2; simpan(); dialog(`<div class="db"><h2>Belum lolos seleksi</h2><p class="ucap">Jawaban benar ${D.bn}, minimal ${j.lulus}. Nilai akhir Anda ${nl}, pesaing terdekat ${rv}.</p><p>Naikkan kinerja dan kompetensi, lalu coba lagi dua pekan kemudian.</p><button class="btn u" data-a="tutup">Kembali bekerja</button></div>`); }
}
const pilihOpd = (j, ket, a, daftar) => dialog(kepalaD('', j, ket) + `<div class="db"><div class="plh">${daftar.map(o => `<button class="dgl" data-a="${a}:${o}">${logo(o, 40)}<span>${esc(O[o].n)}<br><span class="kcl">Kinerja ${Math.round(S.o[o].kin)} · kecukupan pegawai ${Math.round(S.o[o].peg)}</span></span></button>`).join('')}</div></div>`);
function gambarRapat() {
  const c = D.tema; dialog(kepalaD('', 'Rapat koordinasi', c ? BID[c].n : 'Pilih masalah yang dibahas', c ? 'rapat' : '', c ? BID[c].c : '') + `<div class="db">${!c ? `<div class="chp">${Object.entries(S.kota).sort((a, b) => a[1] - b[1]).map(([k, v]) => `<button data-a="tema:${k}">${BID[k].n} ${Math.round(v)}</button>`).join('')}</div>` : `<div><p class="tb">Undang tiga sampai lima dinas</p><div class="chp" style="margin-top:8px">${D.ops.map(o => `<button data-a="und:${o}" aria-pressed="${D.mit.has(o)}">${O[o].s}</button>`).join('')}</div></div><div><p class="tb">Keputusan rapat</p><div class="plh" style="margin-top:8px">${D.kp.map(i => `<button data-a="kep:${i}" aria-pressed="${D.i === i}">${KEP[i][0]}</button>`).join('')}</div></div><button class="btn u" data-a="gelar" ${D.i === null || D.mit.size < 3 || D.mit.size > 5 ? 'disabled' : ''}>Gelar rapat, 1 hari</button>`}</div>`);
}
const KEP = [['Tetapkan tugas, penanggung jawab, tenggat, dan jadwal evaluasi', 1], ['Bentuk grup pesan dan saling mengabari bila ada kendala', .55], ['Dengarkan laporan semua dinas, keputusan menyusul', .3]];


/* ---------- kegiatan, suara warga, dan sanksi ---------- */
const citra = d => { S.citra = batas(S.citra + d); }, lalai = (n, sebab) => { S.poin = bulat(S.poin + n); S.lalaiIni = 1; S.sebab.unshift(sebab); S.sebab.length = Math.min(S.sebab.length, 3); };
const isiKel = (t, k) => t.replaceAll('{k}', k), batasPoin = () => politik() ? 5 : 3, daftarSanksi = () => politik() ? SANKSI_POL : SANKSI_ASN;
const pakaiAgenda = (id, hari) => { if (S.agenda[id]) { kabar('Kegiatan ini sudah dilakukan pekan ini.'); return false; } if (!pakai(hari)) return false; S.agenda[id] = 1; return true; };
const berwenang = o => pimpinan() || o.includes(S.opd) || (o.includes('kec') && O[S.opd].kec);
function daftarKegiatan() {
  const sf = staf(), pim = kepala() ? 'Pimpin' : 'Ikuti', t = (id, a, n, ket, hari, mati = 0) => `<button class="itm" data-a="${a}" ${S.agenda[id] || mati ? 'disabled' : ''}><span class="brs ant"><b>${n}</b><span class="tg">${S.agenda[id] ? 'Sudah pekan ini' : mati || hari + ' hari'}</span></span><span class="kcl">${ket}</span></button>`;
  const jeda = (k, n) => (S[k] ?? -99) > S.pekan - n ? `${S[k] + n - S.pekan} pekan lagi` : 0;
  return `<p class="kcl">Tiap kegiatan bisa dilakukan sekali setiap pekan.</p><h3>Lapangan</h3><div class="dft">
  ${t('sidak', 'sidak', pim + ' sidak', sf ? 'Dampingi tim, catat temuan, lalu usulkan tindakan kepada ketua tim' : 'Datang tanpa pemberitahuan, periksa temuan, lalu ambil keputusan di tempat', 1)}
  ${t('gabung', 'gabung', pim + ' kegiatan gabungan', sf ? 'Bertugas sebagai anggota tim di operasi, kerja bakti, atau layanan keliling' : 'Operasi gabungan, kerja bakti, pasar murah, layanan keliling, dan lainnya', sf ? 1 : 2)}
  ${t('forum', 'forum', sf ? 'Bantu temu warga' : 'Temu warga', 'Dengarkan warga langsung. Menurunkan amarah dan peluang demo', 1)}
  ${kelu() && S.jen === 2 ? t('rembuk', 'rembuk', 'Rembuk warga: dana kelurahan', 'Pilih usulan warga yang paling bermanfaat dengan dana terbatas', 1, jeda('rembukP', 4)) : ''}</div>
  <h3>Koordinasi</h3><div class="dft">
  ${t('tl', 'tlanjut', 'Koordinasi lanjutan', S.tl.length ? `${S.tl.length} masalah belum tuntas benar. Pastikan dinas lain menepati bagiannya` : 'Semua pekerjaan sudah tuntas', 1, S.tl.length ? 0 : 'Kosong').replace('Sudah pekan ini', '1 hari')}
  ${t('tim', 'tim', sf ? 'Ikut rapat tim' : 'Rapat tim kantor', 'Masalah berikutnya yang Anda buka langsung disertai hasil tinjauan', 1)}
  ${politik() ? '' : t('konsul', 'konsul', 'Konsultasi dengan atasan', 'Dapat arahan untuk satu masalah di meja dan kompetensi +2', 1)}
  ${t('apel', 'apel', sf ? 'Ikut apel pagi' : 'Apel pagi dan arahan', 'Kinerja Anda dan kantor naik sedikit', 1)}
  ${t('banding', 'studi', 'Studi banding ke kota lain', 'Pelajari cara daerah lain, lalu terapkan pada bidang terlemah', 3, jeda('studiP', 10))}</div>
  <h3>Diri dan rekan kerja</h3>${bar('Stres', S.stres, S.stres > 70 ? '#c4232f' : '#d07a12')}<p class="kcl">Setiap hari kerja menambah stres. Di atas 85, Anda kehilangan satu hari kerja karena sakit.</p><div class="dft">
  ${t('wedang', 'wedang', 'Wedangan bersama rekan', 'Stres turun, kabar dari dinas lain bertambah', 1)}
  ${t('duel', 'duel', 'Ngajak berantem', 'Selesaikan kekesalan lewat adu mulut. Main tangan berarti sanksi disiplin', 1)}
  ${t('cuti', 'cuti', 'Ambil cuti', 'Stres turun banyak dan kinerja tidak terpengaruh', 3, jeda('cutiP', 8))}</div>`;
}
function halWarga() {
  const c = S.citra, muka = c >= 65 ? 'Warga percaya pada kerja Anda.' : c >= 45 ? 'Warga menunggu bukti.' : 'Warga mulai kehilangan kesabaran. Risiko demo naik.';
  return `<h2>Suara warga</h2>${bar('Kepercayaan', c, c < 40 ? '#c4232f' : '')}<p class="kcl">${muka}</p>${kartuTantang()}
  ${S.janji ? `<div class="itm pt" style="margin-top:10px"><b>Janji kepada warga</b><span>${BID[S.janji.k].n} harus naik dari ${Math.round(S.kota[S.janji.k])} menjadi ${S.janji.t} paling lambat ${kapan(S.janji.tg)}.</span></div>` : ''}
  <h3>Kata warganet</h3><p class="kcl">Balas paling banyak dua komentar setiap pekan. Tidak memakai hari kerja. Semua akun fiktif.</p><div class="umpan">${S.umpan.map(p => `<article><div class="brs ant"><b>@${p.a}</b><span class="kcl">${p.s ? BID[p.k].n : 'Umum'} · ${angka(p.n)} suka</span></div><p>${esc(p.t)}</p>${p.jw ? `<div class="jwb"><p><b>Anda:</b> ${esc(p.jw[0])}</p><p><b>@${p.a}:</b> ${esc(p.jw[1])}</p></div>` : p.b ? '' : `<button class="btn" data-a="balas:${p.u}" ${S.balas >= 2 ? 'disabled' : ''}>Balas</button>`}</article>`).join('')}</div>`;
}
function isiUmpan(lw) {
  const ur = Object.keys(S.kota).sort((a, b) => S.kota[a] - S.kota[b]), kl = () => pilih(Object.keys(KEL).length ? Object.keys(KEL) : ['Jebres']), baru = [];
  const tambah = (t, k, b, s = 1) => baru.push({u: S.uid++, a: pilih(AKUN), t, k, b, s, n: ri(12, 900)});
  for (const k of lw.slice(0, 2)) tambah(pilih(NYINYIR_LEWAT).replace('{t}', KD[k.id].t).replaceAll('{k}', k.kel), KD[k.id].k, 0);
  const n1 = pilih(ur.slice(0, 4)); tambah(isiKel(pilih(NYINYIR[n1]), kl()), n1, 0);
  if (S.citra < 60 || Math.random() < .4) tambah(pilih(NYINYIR_UMUM), n1, 0, 0);
  const n2 = ur[ur.length - 1 - ri(0, 1)]; if (S.kota[n2] > 58) tambah(isiKel(PUJI[n2], kl()), n2, 1);
  const lama = new Set(S.umpan.map(p => p.t)); S.umpan = [...acak(baru.filter(p => !lama.has(p.t))), ...S.umpan].slice(0, 9);
}
const kartuTantang = () => S.tt.length ? `<h3>Harus dihadapi pekan ini</h3><div class="dft">${S.tt.map(x => `<button class="itm mrh" data-a="hadapi:${x.u}"><span class="brs ant">${cap(x.k)}<span class="tg d">Pekan ini, 1 hari</span></span><b>${TANTANG[x.j].n}</b><span class="kcl">${esc(ucapT(x))}</span></button>`).join('')}</div>` : '';
const ucapT = x => x.j === 'komplain' ? KELUHAN[x.k] : x.j === 'viral' ? isiKel(NYINYIR[x.k][x.v], x.kel) : x.j === 'demo' ? `${x.n} orang menuntut perbaikan ${BID[x.k].n.toLowerCase()}${x.ulang ? ' dan menagih janji Anda' : ''}.` : `Fraksi-fraksi meminta penjelasan tentang ${BID[x.k].n.toLowerCase()}.`;
function tantangBaru(j, k, x = {}) { const l = TANTANG[j].l.map(b => ri(0, b.length - 1)); S.tt.push({u: S.uid++, j, k, kel: j === 'demo' || j === 'interpelasi' ? 'Kampung Baru' : x.kel || (kelu() ? S.kl : pilih(Object.keys(KEL))), am: TANTANG[j].am + (S.citra < 40 ? 8 : 0), n: j === 'demo' ? ri(6, 40) * 10 : 0, v: ri(0, 2), h: 0, l, ur: TANTANG[j].l.map((b, i) => acak([...b[l[i]].keys()])), ...x}); }
function tantanganBaru(L) {
  const lw = L.lw || [], ur = Object.keys(S.kota).sort((a, b) => S.kota[a] - S.kota[b]);
  if (S.janji && S.kota[S.janji.k] >= S.janji.t) { citra(7); kinerja(3); L.berita.push(`Janji kepada pengunjuk rasa terpenuhi: ${BID[S.janji.k].n} mencapai ${S.janji.t}.`); S.janji = null; }
  else if (S.janji && S.pekan > S.janji.tg) { citra(-8); lalai(1, 'Janji kepada pengunjuk rasa tidak ditepati'); tantangBaru('demo', S.janji.k, {ulang: 1, am: 88}); S.demo = S.pekan; S.janji = null; }
  else if ((politik() || S.jen >= 2) && S.pekan - S.demo >= 6 && Math.random() < (S.citra < 40 ? .55 : S.kota[ur[0]] < 42 ? .35 : .07)) { S.demo = S.pekan; tantangBaru('demo', ur[0]); }
  if (!staf() && S.tt.length < 2 && lw.length && Math.random() < .3) { const k = pilih(lw); tantangBaru('viral', KD[k.id].k, {kel: k.kel}); }
  if (S.tt.length < 2 && Math.random() < (S.citra < 45 ? .4 : .22)) tantangBaru('komplain', pilih(ur.slice(0, 5)));
}
function wargaPekan(L) {
  for (const x of S.tt) { const p = politik() ? 1 : 1.5; citra(-7); kinerja(-4); lalai(x.j === 'interpelasi' ? 3 : p, `${TANTANG[x.j].n} tidak dihadapi`); ubah(x.k, -3); L.berita.push(`${TANTANG[x.j].n} tidak Anda hadapi. Kepercayaan warga turun.`); } S.tt = [];
  S.citra += (puas() - S.citra) * .06; isiUmpan(L.lw || []);
}
function periksaSanksi(L) {
  if (!S.lalaiIni) S.poin = Math.max(0, bulat(S.poin - .5)); S.lalaiIni = 0; S.poin = Math.min(S.poin, batasPoin());
  if (S.poin >= batasPoin() && S.pekan - S.lastSk < 3) return;
  if (S.poin < batasPoin()) { if (S.lv && S.pekan - S.lastSk >= 10) { S.lv--; S.lastSk = S.pekan; L.berita.push('Sepuluh pekan tanpa sanksi baru. Catatan Anda turun satu tingkat.'); } return; }
  const d = daftarSanksi(), x = d[Math.min(S.lv, d.length - 1)]; S.lv++; S.poin = 0; S.lastSk = S.pekan; L.sanksi = [x[0], x[1], S.sebab.join('; ')]; S.sebab = [];
  if (politik()) { if (S.lv === 1) for (const f in S.fr) S.fr[f] = batas(S.fr[f] - 4); if (S.lv === 2) { kinerja(-6); citra(-5); } if (S.lv === 3) tantangBaru('interpelasi', Object.keys(S.kota).sort((a, b) => S.kota[a] - S.kota[b])[0]); if (S.lv === 4) for (const f in S.fr) S.fr[f] = batas(S.fr[f] - 8); }
  else { if (S.lv < 4) kinerja([0, -3, -5, -5][S.lv]); if (S.lv === 3) S.tahan = S.pekan + 4; if (S.lv === 4) S.potong = S.pekan + 8; if (S.lv === 5) turun(1); if (S.lv === 6) turun(9); }
  catat(`Mendapat sanksi: ${x[0]}.`, 'buruk'); if (S.lv >= d.length) S.tamat = {n: x[0], t: x[1], s: L.sanksi[2]};
}
function turun(n) { if (S.jen) { S.jen = Math.max(0, S.jen - n); tempatkan(S.opd, S.kl, S.si); S.sejak = S.st.kasus; S.masa = 0; S.mut = null; } else S.ak = bulat(S.ak / 2); S.tahan = S.pekan + 8; S.lowong = lowongan(); }
function papanSanksi() {
  const d = daftarSanksi(), m = batasPoin();
  return `<h3>${politik() ? 'Pengawasan terhadap Anda' : 'Catatan disiplin'}</h3><p>${S.poin ? `Catatan lalai ${angka(S.poin)} dari ${m}. ${S.poin >= m ? 'Sanksi berikutnya sedang diproses' : 'Jika penuh'}: ${kecil(d[Math.min(S.lv, d.length - 1)][0])}.` : S.lv ? 'Tidak ada catatan lalai baru.' : 'Bersih, tidak ada catatan lalai.'}</p><div class="bts"><i style="width:${batas(S.poin / m * 100)}%"></i></div>${S.sebab.length && S.poin ? `<p class="kcl">${S.sebab.map(esc).join('<br>')}</p>` : ''}<ol class="snk">${d.map((x, i) => `<li class="${i < S.lv ? 'kena' : ''}">${x[0]}</li>`).join('')}</ol><p class="kcl">${politik() ? 'Urutan disederhanakan dari pengawasan kepala daerah dalam UU 23/2014.' : 'Urutan disederhanakan dari jenis hukuman disiplin PP 94/2021.'} Sepuluh pekan tanpa sanksi baru menghapus satu tingkat.</p>`;
}
function tampilTamat() {
  const t = S.tamat, bd = !politik() && !S.banding;
  dialog(`<div class="db"><div class="surat mrh"><div class="pf">${mukaku()}</div><b>${kapan(S.pekan)}</b><h2>${t.n}</h2><p class="ucap">${esc(S.nama)}, ${esc(jabatan())}</p><p>${t.t}</p><p class="kcl">Penyebab: ${esc(t.s)}</p></div><div class="lapor"><div><b>${S.pekan - 24}</b>pekan bertugas</div><div><b>${S.st.kasus}</b>masalah selesai</div><div><b>${Math.round(S.citra)}</b>kepercayaan warga</div><div><b>${angka(S.pp)}</b>poin pengabdian</div><div><b>${S.len.length}</b>lencana</div></div>${bd ? '<p>Anda boleh mengajukan banding satu kali. Peluangnya mengikuti nilai integritas Anda. Jika diterima, Anda kembali bekerja sebagai pelaksana.</p>' : ''}<div class="brs">${bd ? '<button class="btn u" data-a="banding">Ajukan banding</button>' : ''}<button class="btn" data-a="rapor">Lihat rapor akhir</button><button class="btn" data-a="reset">Ulang dari awal</button><button class="btn" data-a="ganti">Ganti karakter</button></div></div>`);
}
const kecil = t => t[0].toLowerCase() + t.slice(1);
const pilihNama = u => NAMA_D[u % NAMA_D.length] + ' ' + u;
const kerumunan = x => `<div class="massa" aria-hidden="true">${Array.from({length: 7}, (_, i) => `<span>${i % 2 ? `<em>${POSTER[(i + x.u) % POSTER.length]}</em>` : ''}${wajah(['Joko', 'Sari', 'Bagus', 'Endah', 'Agung', 'Tri', 'Rina'][i] + ' ' + x.u, 'warga')}</span>`).join('')}</div>`;
function gambarHadapi() {
  const {x, akhir} = D, T = TANTANG[x.j], nm = pilihNama(x.u), warna = x.am > 60 ? '#c4232f' : x.am > 30 ? '#d07a12' : '#13654f';
  if (x.j === 'demo' && !x.h && !$('#dlg').open) SUARA.bunyi('ramai'); dialog((x.j === 'demo' ? kerumunan(x) : '') + kepalaD(x.j === 'demo' ? '' : wajah(nm, x.j === 'interpelasi' ? 'dprd' : 'warga', {rasa: x.am > 50 ? 'marah' : x.am > 20 ? 'biasa' : 'senang'}), T.n, `${cap(x.k)} · Kel. ${esc(x.kel)}`, '', BID[x.k].c) + `<div class="db"><p class="ucap">${D.kata || (x.j === 'demo' || x.j === 'interpelasi' ? esc(ucapT(x)) : `“${esc(ucapT(x))}”`)}</p>${bar(x.j === 'interpelasi' ? 'Ketegangan' : 'Amarah', x.am, warna)}${akhir ? `<div><h3>${akhir[0]}</h3><p>${akhir[1]}</p></div><div class="lapor"><div><b>${Math.round(S.citra)}</b>kepercayaan warga</div><div><b>${Math.round(S.kin)}</b>kinerja Anda</div>${politik() ? '' : `<div><b>+${angka(akhir[2])}</b>bukti angka kredit</div>`}</div>${hadiah()}<button class="btn u" data-a="tutup">Kembali bekerja</button>` : `<div><p class="tb">Apa yang Anda lakukan? Babak ${x.h + 1} dari 3</p><div class="plh" style="margin-top:8px">${x.ur[x.h].map(i => `<button data-a="babak:${i}">${T.l[x.h][x.l[x.h]][i][0]}</button>`).join('')}</div></div>${x.h ? '' : '<p class="kcl">Menghadapi langsung memakai 1 hari kerja. Jika dibiarkan sampai akhir pekan, menjadi catatan lalai.</p>'}`}</div>`);
}
function hadapi(u) { const x = S.tt.find(y => y.u === +u); if (!x) return; kota?.kelurahan(x.kel); D = {x}; gambarHadapi(); }
function gambarSidak() {
  const {s, kel} = D; dialog(kepalaD(wajah(pilihNama(s.id.length * 7 + kel.length), 'asn', {lat: 'abu'}), s.n, `${cap(s.k)} · Kel. ${esc(kel)}`, '', BID[s.k].c) + `<div class="db"><p class="tb">Temuan di lapangan</p><p class="ucap">${s.q}</p><p class="tb">${staf() ? 'Usul Anda kepada ketua tim' : 'Keputusan Anda di tempat'}</p><div class="plh">${D.ur.map(i => `<button data-a="sidakpil:${i}">${s.a[i][0]}</button>`).join('')}</div></div>`);
}
function gambarGabung() {
  const g = D.g; dialog(kepalaD('', g.n, cap(g.k), 'gabung', BID[g.k].c) + `<div class="db"><p>Kantor Anda ikut otomatis. Pilih dua sampai empat perangkat daerah yang paling tepat.</p><div class="chp">${D.ops.map(o => `<button data-a="gund:${o}" aria-pressed="${D.mit.has(o)}">${O[o].s}</button>`).join('')}</div><button class="btn u" data-a="gjalan" ${D.mit.size < 2 || D.mit.size > 4 ? 'disabled' : ''}>Laksanakan, 2 hari</button></div>`);
}
const hasilKeg = (j, ucap, b, isi, ket = '') => { if (b !== null) bunyiHasil(b); dialog(`<div class="db"><h2>${j}</h2>${b === null ? '' : bintang(b)}<p class="ucap">${ucap}</p><div class="lapor">${isi.map(x => `<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>${ket}${hadiah()}<button class="btn u" data-a="tutup">Selesai</button></div>`); };
const akKotak = a => politik() ? [] : [['+' + angka(a), 'bukti angka kredit']];

/* ---------- misi, poin, lencana, dan kejadian ---------- */
// S.hit: hitungan pekan ini. S.tot: hitungan sepanjang karir. S.pp: poin terkumpul. S.dana: poin yang bisa ditukar.
let antreHadiah = [];
function lengkapiMisi() {
  S.hit ??= {}; S.tot ??= {}; S.bid ??= {}; S.pp ??= 0; S.dana ??= 0; S.len ??= []; S.rt ??= 0; S.beruntun ??= 0; S.bmenang ??= 0; S.jen0 ??= S.jen; S.pk0 ??= S.pk; S.awalKota ??= Math.round(puas());
  if (!S.mp) misiBaru(); if (!S.bulan) bulanBaru();
}
const peranMisi = () => pimpinan() ? 'w' : staf() ? 's' : 'p';
const cocokMisi = w => w === '*' || w === peranMisi() || (w === 'a' && !pimpinan());
const bisaMisi = m => cocokMisi(m[4]) && !(m[0] === 'apel' && politik()) && !(m[0] === 'rapat' && !bisa.rapat()) && !(['tugas', 'bina'].includes(m[0]) && !S.tim.length) && !(m[0] === 'paraf' && S.paraf.filter(x => x.h === null).length < m[1]) && !(m[0] === 'bantu' && !S.surat.length) && !(m[0] === 'terus' && S.kasus.filter(k => !milikku(k)).length < m[1]) && !(['kasus', 'b3', 'mitra', 'tugas', 'disp'].includes(m[0]) && S.kasus.filter(k => milikku(k) && !k.disp).length < m[1] + 1);
function misiBaru() {
  const l = acak(MISI.map((m, i) => i).filter(i => bisaMisi(MISI[i]))), khas = l.filter(i => MISI[i][4] !== '*'), kerja = l.filter(i => ['kasus', 'b3', 'mitra'].includes(MISI[i][0])), p = [];
  for (const i of [kerja[0], khas[0], ...l]) if (i !== undefined && p.length < 3 && !p.some(j => MISI[j][0] === MISI[i][0])) p.push(i);
  S.mp = p.map(i => ({i, h: 0})); S.hit = {};
}
function bulanBaru() { const {b} = tgl(), x = BULANAN[b], sisa = 4 - S.pekan % 4; S.bulan = {b, n: 0, t: Math.max(3, Math.round((pimpinan() ? 16 : bertim() ? 12 : 9) * sisa / 4)), h: 0}; ubah(x[0], -3); }
const dapat = (n, t) => { S.pp = Math.round(S.pp + n); S.dana = Math.round(S.dana + n); if (t) antreHadiah.push([t, Math.round(n)]); };
// Catat satu kegiatan. n menambah hitungan; diam dipakai bila tidak perlu memeriksa misi; p memberi poin langsung.
function hitung(k, n = 1, diam = 0, p = 0) { S.hit[k] = (S.hit[k] || 0) + n; S.tot[k] = (S.tot[k] || 0) + n; if (p > 0) dapat(p); if (!diam) cekMisi(); }
function dukung(bid, n) {
  const x = S.bulan; if (!x || x.h) return; x.n += BULANAN[x.b][0] === bid ? n * 2 : 1;
  if (x.n >= x.t) { x.h = 1; S.bmenang++; ubah(BULANAN[x.b][0], 5); citra(3); dapat(40, `Tantangan bulanan: ${BULANAN[x.b][1]}`); catat(`Menyelesaikan tantangan bulanan ${BULANAN[x.b][1]}.`, 'baik'); }
}
const tingkat = (p = S.pp) => { let i = 0; while (TINGKAT[i + 1] && p >= TINGKAT[i + 1][0]) i++; return i; };
const RANTAI = () => politik() ? [
  ['Tangani masalah pertama', () => S.st.kasus >= 1, 15], ['Beri misi kepada satu dinas', () => S.tot.misi >= 1, 20], ['Hadapi satu tantangan warga', () => S.st.hadap >= 1, 25], ['Kepuasan warga mencapai 60', () => puas() >= 60, 40], ['Jalankan satu kerja sama daerah', () => S.tot.kerjasama >= 1, 50],
  ['Kepercayaan warga mencapai 65', () => S.citra >= 65, 50], ['APBD disahkan DPRD', () => S.tot.apbd >= 1, 80], ['Selesaikan 100 masalah kota', () => S.st.kasus >= 100, 80], ['Kepuasan warga mencapai 72', () => puas() >= 72, 120], ['Semua bidang minimal 60', () => Object.values(S.kota).every(v => v >= 60), 150]] : [
  ['Tangani masalah pertama', () => S.st.kasus >= 1, 15], ['Ajukan angka kredit pertama', () => S.tot.ajukan >= 1, 20], ['Hadapi satu tantangan warga', () => S.st.hadap >= 1, 25], ['Selesaikan 15 masalah', () => S.st.kasus >= 15, 40], ['Naik pangkat satu tingkat', () => S.pk > S.pk0 || S.pk >= PANGKAT.length - 1, 50],
  ['Predikat kinerja mencapai 75', () => S.kin >= 75, 40], ['Naik jabatan lewat seleksi', () => S.jen > S.jen0 || S.jen === 5, 80], ['Kepercayaan warga mencapai 65', () => S.citra >= 65, 50], ['Selesaikan 60 masalah', () => S.st.kasus >= 60, 80], ['Pimpin perangkat daerah atau kecamatan', () => kepala() && !kelu(), 150]];
const ATURLEN = {awal: () => S.st.kasus >= 1, tuntas10: () => S.tot.b3 >= 10, kasus50: () => S.st.kasus >= 50, semua: () => Object.keys(S.bid).length >= Object.keys(BID).length, demo: () => S.tot.demo >= 1, tantang10: () => S.st.hadap >= 10, sidak5: () => S.tot.sidak >= 5, gabung5: () => S.tot.gabung >= 5, bantu10: () => S.st.bantu >= 10, balas20: () => S.tot.balas >= 20, kejadian15: () => S.tot.kejadian >= 15, jujur: () => S.int >= 95,
  puas70: () => puas() >= 70, percaya80: () => S.citra >= 80, santai: () => S.stres < 5 && S.pekan >= 32 && S.st.kasus >= 15, beruntun4: () => S.beruntun >= 4, bulan3: () => S.bmenang >= 3, baikan: () => S.tot.baikan >= 1, naik: () => S.jen > S.jen0 || S.tot.apbd >= 1, setahun: () => S.pekan >= 72};
function cekMisi() {
  const a = tingkat();
  for (const m of S.mp) { const x = MISI[m.i]; if (!m.h && (S.hit[x[0]] || 0) >= x[1]) { m.h = 1; dapat(x[3], x[2]); if (S.mp.every(y => y.h)) { S.beruntun++; dapat(10 * Math.min(S.beruntun, 5), S.beruntun > 1 ? `Semua misi pekanan, ${S.beruntun} pekan berturut-turut` : 'Semua misi pekanan selesai'); } } }
  const R = RANTAI(); while (S.rt < R.length && R[S.rt][1]()) { dapat(R[S.rt][2], `Misi karir: ${R[S.rt][0]}`); S.rt++; }
  for (const l of LENCANA) if (!S.len.includes(l[0]) && ATURLEN[l[0]]()) { S.len.push(l[0]); dapat(15, `Lencana: ${l[1]}`); }
  if (tingkat() > a) antreHadiah.push([`Tingkat baru: ${TINGKAT[tingkat()][1]}`, 0]);
}
const hadiah = () => { const l = antreHadiah; antreHadiah = []; return l.length ? `<div class="hdh">${l.map(x => `<div>${ikon('misi', 22)}<span>${esc(x[0])}</span>${x[1] ? `<b>+${x[1]}</b>` : ''}</div>`).join('')}</div>` : ''; };
const kabarHadiah = () => { const l = antreHadiah; antreHadiah = []; return l.length ? `${l[0][0]}${l.length > 1 ? ` dan ${l.length - 1} lainnya` : ''}, +${l.reduce((a, x) => a + x[1], 0)} poin` : ''; };
function misiPekan(L) {
  L.mis = []; if (S.apbd.sah === 1 && S.apbdHit !== S.apbd.th) { S.apbdHit = S.apbd.th; hitung('apbd'); }
  if (S.mp.every(m => m.h)) L.mis.push('Semua misi pekanan selesai.'); else { const n = S.mp.filter(m => m.h).length; L.mis.push(`${n} dari ${S.mp.length} misi pekanan selesai.`); S.beruntun = 0; }
  if (S.pekan % 4 === 0) {
    const x = S.bulan, B = BULANAN[x.b]; if (x.h) L.mis.push(`${B[1]} berhasil Anda lewati.`); else { ubah(B[0], -4); citra(-3); L.mis.push(`${B[1]} belum tertangani: ${Math.round(x.n)} dari ${x.t} dukungan. ${BID[B[0]].n} dan kepercayaan warga turun.`); }
    bulanBaru(); L.mis.push(`Tantangan bulan ini: ${BULANAN[S.bulan.b][1]}.`);
  }
  cekMisi(); misiBaru(); if ((S.pekan - 24) % 48 === 0) { S.rapor = isiRapor(); L.rapor = 1; }
  if (!S.tamat && Math.random() < .6) kejadianBaru('K', KANTOR); else S.kj = null; catatSkor();
}
/* Kejadian: jenis S sesudah menangani masalah, K sepanjang pekan. */
const cocokKj = e => e.u === '*' || (e.u === 'a' && !politik()) || (e.u === 's' && staf()) || (e.u === 'p' && bertim()) || (e.u === 'w' && politik()) || (e.u === 'l' && kelu());
function kejadianBaru(j, l, kel) {
  S.kjl ??= []; const c = l.map((e, i) => i).filter(i => cocokKj(l[i]) && !S.kjl.includes(j + i)); if (!c.length) return;
  const i = pilih(c); S.kjl = [j + i, ...S.kjl].slice(0, 22); S.kj = {j, i, kel: kel || (kelu() ? S.kl : pilih(Object.keys(KEL))), n: /Bawahan/.test(l[i].n) && S.tim.length ? pilih(S.tim).n : `${pilih(NAMA_D)} ${pilih(NAMA_B)}`, ur: acak([0, 1, 2, 3]), buka: 1};
}
function susulan(k) { if (Math.random() < .45) kejadianBaru('S', SUSULAN, k.kel); }
const isiKj = () => (S.kj.j === 'S' ? SUSULAN : KANTOR)[S.kj.i], teksKj = t => esc(t).replaceAll('{n}', esc(S.kj.n)).replaceAll('{k}', esc(S.kj.kel));
const kartuKejadian = () => S.kj ? `<button class="itm pt" data-a="kejadian"><b>${esc(isiKj().n)}</b><span class="kcl">Baru saja terjadi. Tanggapi, tidak memakai hari kerja</span></button>` : '';
const NAMAP = {c: 'kepercayaan warga', s: 'stres', k: 'kinerja', i: 'integritas', h: 'hubungan antardinas', t: 'semangat tim', m: 'kompetensi'};
function pengaruh(e) {
  return Object.entries(e).map(([k, v]) => {
    let n = NAMAP[k]; if (k === 'c') citra(v); if (k === 's') S.stres = batas(S.stres + v); if (k === 'k') kinerja(v); if (k === 'i') S.int = batas(S.int + v); if (k === 'm') S.kom = batas(S.kom + v);
    if (k === 'h' || (k === 't' && !S.tim.length)) { const o = pilih(OPD.filter(o => o.id !== S.opd)).id; hub(o, v); n = 'hubungan ' + O[o].s; } else if (k === 't') for (const t of S.tim) t.sem = batas(t.sem + v);
    return [(v > 0 ? '+' : '') + v, n];
  });
}
const caraLain = (h, d, k) => { const l = d.a.filter((a, i) => a[1] === 2 && i !== h.i); return h.mutu === 2 ? (l.length ? `<div><p class="tb">Cara lain yang juga berhasil</p><p>${esc(l[0][0])}</p></div>` : '') : `<div><p class="tb">Tindakan yang lebih tepat</p><p>${esc((l.find(a => k.ur.includes(d.a.indexOf(a))) || l[0])[0])}</p></div>`; };
/* Rapor dan catatan skor di perangkat ini */
function isiRapor() {
  const p = Math.round(puas()), nl = Math.round(p * .3 + S.citra * .25 + S.kin * .25 + S.int * .2), hr = nl >= 80 ? 'A' : nl >= 70 ? 'B' : nl >= 60 ? 'C' : nl >= 50 ? 'D' : 'E';
  return {hr, nl, p, ci: Math.round(S.citra), kin: Math.round(S.kin), int: Math.round(S.int), ks: S.st.kasus, bt: S.st.bintang, pp: S.pp, tk: TINGKAT[tingkat()][1], len: S.len.length, w: S.pekan - 24, jab: jabatan()};
}
const teksRapor = r => `Rapor Simulator Pemkot Surakarta\n${S.nama}, ${r.jab}\nNilai ${r.hr} (${r.nl}) setelah ${r.w} pekan\nKepuasan warga ${r.p}, kepercayaan ${r.ci}\n${r.ks} masalah selesai, ${r.len} lencana, ${angka(r.pp)} poin\nTingkat: ${r.tk}`;
const KATAR = {A: 'Warga menyebut nama Anda di angkringan, dan nadanya bagus.', B: 'Kerja Anda terasa di banyak kampung. Tinggal dirapikan di beberapa tempat.', C: 'Kota tetap berjalan. Warga berharap tahun depan lebih cepat.', D: 'Banyak janji masih menunggu. Tahun depan perlu cara kerja baru.', E: 'Tahun yang berat bagi Anda dan bagi warga.'};
const skor = () => { try { return JSON.parse(localStorage.getItem('simpemkot-skor')) || []; } catch { return []; } };
function catatSkor() { const l = skor().filter(x => x.no !== S.no); l.push({no: S.no, n: S.nama, j: jabatan(), p: S.pp, w: S.pekan - 24}); l.sort((a, b) => b.p - a.p); try { localStorage.setItem('simpemkot-skor', JSON.stringify(l.slice(0, 5))); } catch {} }
/* Halaman misi */
const barisMisi = m => { const x = MISI[m.i], n = Math.min(x[1], S.hit[x[0]] || 0); return `<div class="ms ${m.h ? 'ok' : ''}"><span>${x[2]}<small>${m.h ? 'Selesai' : `${n} dari ${x[1]}`}</small></span><b>+${x[3]}</b></div>`; };
const ringkasMisi = () => `<button class="itm rms" data-a="tab:misi">${ikon('misi', 28)}<span><b>Misi pekan ini ${S.mp.filter(m => m.h).length} dari ${S.mp.length}</b><span class="kcl">${esc((S.mp.find(m => !m.h) ? MISI[S.mp.find(m => !m.h).i][2] : 'Semua selesai. Lanjutkan misi karir'))}</span></span><span class="kn2"><b>${angka(S.pp)}</b><br><span class="kcl">poin</span></span></button>`;
function halMisi() {
  const t = tingkat(), nx = TINGKAT[t + 1], R = RANTAI(), x = S.bulan, B = BULANAN[x.b], sk = skor();
  return `<h2>Misi dan poin</h2><div class="sk"><div class="brs ant"><div><div class="bsr">${angka(S.pp)}</div>poin pengabdian</div><div class="kn2"><b>${TINGKAT[t][1]}</b><br>Tingkat ${t + 1} dari ${TINGKAT.length}</div></div>${nx ? `<div class="ukr" style="margin-top:14px"><small>${angka(nx[0] - S.pp)} poin lagi menuju ${nx[1]}</small><div><i style="width:${batas((S.pp - TINGKAT[t][0]) / (nx[0] - TINGKAT[t][0]) * 100)}%"></i></div></div>` : ''}</div>
  <h3>Misi pekan ini</h3><p class="kcl">Selesaikan semuanya untuk bonus.${S.beruntun ? ` Sudah ${S.beruntun} pekan berturut-turut.` : ''}</p><div class="dft">${S.mp.map(barisMisi).join('')}</div>
  <h3>Tantangan ${BLN[x.b]}: ${B[1]}</h3><p>${B[2]}</p><div class="bts aman"><i style="width:${batas(x.n / x.t * 100)}%"></i></div><p class="kcl">${x.h ? 'Selesai. Bidang ini dan kepercayaan warga sudah naik.' : `Dukungan ${Math.round(x.n)} dari ${x.t}. Masalah, sidak, dan kegiatan soal ${BID[B[0]].n.toLowerCase()} dihitung lebih besar. Hadiah 40 poin. Jika gagal, bidang ini turun.`}</p>
  <h3>Misi karir</h3><div class="dft">${R.map((r, i) => i < S.rt - 1 || i > S.rt + 1 ? '' : `<div class="ms ${i < S.rt ? 'ok' : i > S.rt ? 'nt' : ''}"><span>${r[0]}<small>${i < S.rt ? 'Selesai' : i > S.rt ? 'Berikutnya' : `Langkah ${i + 1} dari ${R.length}`}</small></span><b>+${r[2]}</b></div>`).join('')}</div>
  <h3>Tukar poin</h3><p class="kcl">Anda punya ${angka(S.dana)} poin untuk ditukar. Menukar tidak menurunkan tingkat. Tiap hadiah sekali dalam sepekan.</p><div class="dft">${TUKAR.map(y => `<button class="itm tkr" data-a="tukarpoin:${y[0]}" ${S.dana < y[3] || S.agenda['tk' + y[0]] || (y[0] === 'tim' && S.hari > 4) ? 'disabled' : ''}><span><b>${y[1]}</b><span class="kcl">${S.agenda['tk' + y[0]] ? 'Sudah ditukar pekan ini' : y[0] === 'tim' && S.hari > 4 ? 'Tersedia setelah satu hari terpakai' : y[2]}</span></span><b>${y[3]}</b></button>`).join('')}</div>
  <h3>Lencana ${S.len.length} dari ${LENCANA.length}</h3><div class="lcn">${LENCANA.map(l => `<div class="${S.len.includes(l[0]) ? 'on' : ''}"><i>${ikon(l[3], 26)}</i><b>${l[1]}</b><small>${l[2]}</small></div>`).join('')}</div>
  <h3>Rapor</h3><p class="kcl">Rapor resmi keluar setiap 48 pekan. Nilai sementara bisa dilihat kapan saja.</p><div class="brs" style="margin-top:8px"><button class="btn" data-a="rapor">Lihat rapor sementara</button></div>
  ${sk.length ? `<h3>Skor tertinggi di perangkat ini</h3>${sk.map((y, i) => `<p class="brt brs ant"><span>${i + 1}. <b>${esc(y.n)}</b><small>${esc(y.j)}, ${y.w} pekan</small></span><b>${angka(y.p)}</b></p>`).join('')}` : ''}`;
}

/* ---------- aksi tombol ---------- */
const AKSI = {
  tab(t) { if (t !== tab) { jejak.push(tab); if (jejak.length > 12) jejak.shift(); } $('#dlg').open && $('#dlg').close(); document.body.classList.remove('luas'); tab = t; segar(); $('#isi').scrollTop = 0; }, kota() { kota?.pilih(null); kota?.kota(); }, balai() { kota?.balaikota(); }, tutup, akhir: () => S.tamat ? tampilTamat() : akhirPekan(),
  kasus: bukaKasus, terus: teruskan,
  mit(o) { D.mit.has(o) ? D.mit.delete(o) : D.mit.add(o); const y = $('#dlg').scrollTop; gambarKasus(); $('#dlg').scrollTop = y; }, tin(i) { D.i = +i; const y = $('#dlg').scrollTop; gambarKasus(); $('#dlg').scrollTop = y; },
  tinjau() { if (!pakai(1)) return; const k = D.k; k.tinjau = 1; hitung('tinjau'); coret(k); if (k.cr.includes(D.i)) D.i = null; simpan(); gambarKasus(); },
  kerja() { const k = D.k, m = [...D.mit]; if (!pakai(1)) return; if (staf() && !KD[k.id].a[D.i][1]) return ditolak(k, D.i); const h = kerjakan(k, D.i, m.filter(o => o !== D.pj)); if (D.pj && !politik() && m.includes(D.pj)) hub(D.pj, 4); simpan(); hasilKasus(h, k); },
  oleh(i) { const t = S.tim[i]; D.k.oleh = t.n; D.k.disp = S.opd; hitung('tugas'); simpan(); kabar(`${t.n} menerima tugas ini.`); tutup(); },
  disp(o) { D.k.disp = o; hitung('disp'); simpan(); kabar(`Disposisi dikirim ke ${O[o].s}.`); tutup(); },
  keopd(o) { const k = D.k, ok = o === pengampu(k); if (ok) { const a = tambahAK(1.5, 'Meneruskan aduan'); hub(o, 3); ubah(KD[k.id].k, 1); hitung('terus', 1, 0, 1); hapus(k); kabar(`Tepat. ${O[o].s} menindaklanjuti${a ? `, +${angka(a)} angka kredit` : ''}.`); } else { hub(o, -2); kabar(`${O[o].s} menjawab: ini bukan kewenangan kami.`); } simpan(); tutup(); },
  bantu(u) { const s = S.surat.find(x => x.u === +u); if (!s || !pakai(1)) return; S.surat = S.surat.filter(x => x !== s); hub(s.o, 10); S.st.bantu++; hitung('bantu', 1, 0, 2); kinerja(1.5); const a = tambahAK(2.5, 'Membantu ' + O[s.o].s); simpan(); bilang(s.o, esc(MINTA[s.i][2]), `<p class="tg">Hubungan +10${a ? `, angka kredit +${angka(a)}` : ''}</p><button class="btn u" data-a="tutup">Selesai</button>`); },
  tolak(u) { const s = S.surat.find(x => x.u === +u); if (!s) return; S.surat = S.surat.filter(x => x !== s); hub(s.o, -3); simpan(); segar(); },
  opd: bukaOpd,
  kunjung() { if (!pakai(1)) return; hitung('kunjung'); hub(D.o, 8); simpan(); bilang(D.o, 'Senang bisa bertukar kabar. Kalau ada urusan bersama, langsung hubungi kami.'); },
  tawar() { if (!pakai(1)) return; hub(D.o, 11); S.o[D.o].kin = batas(S.o[D.o].kin + 3); S.st.bantu++; hitung('bantu', 1, 0, 2); tambahAK(2); simpan(); bilang(D.o, 'Tenaga Anda sangat membantu tim kami pekan ini. Suatu saat kami balas.'); },
  panggil(c) { if (!pakai(1)) return; hitung('panggil'); const q = S.o[D.o]; let t; if (c === 'tanya') { t = q.kep.kom < 62 ? 'Terus terang, kami masih kesulitan mengatur prioritas. Kami butuh arahan yang lebih rinci.' : q.peg < 78 ? 'Tim kami kekurangan orang. Bila formasi terisi, target bisa dikejar.' : 'Program berjalan. Kendala terbesar kami justru koordinasi dengan dinas lain.'; q.kin = batas(q.kin + 2); } else if (c === 'puji') { if (q.kin >= 70) { t = 'Terima kasih. Apresiasi ini akan saya sampaikan ke seluruh tim.'; q.kin = batas(q.kin + 4); hub(D.o, 6); } else { t = 'Terima kasih, meski sebenarnya target kami masih banyak yang tertinggal.'; q.kin = batas(q.kin - 2); hub(D.o, 2); } } else if (q.kin < 62) { t = 'Baik. Saya terima tegurannya dan kami perbaiki dalam sebulan.'; q.kin = batas(q.kin + 8); hub(D.o, -4); } else { t = 'Mohon izin, target kami sebenarnya sudah tercapai. Teguran ini membuat tim bingung.'; q.kin = batas(q.kin - 3); hub(D.o, -10); } kinerja(1); tambahAK(1); simpan(); bilang(D.o, t); },
  misi() { const o = D.o; if (S.misi.some(m => m.o === o)) return kabar('Dinas ini masih menjalankan misi.'); if (S.misi.length >= 4) return kabar('Maksimal empat misi berjalan bersamaan.'); bilang(o, 'Siap menerima arahan. Bidang mana yang menjadi target kami?', `<div class="plh">${bidOpd(o).flatMap(k => [[6, 6], [10, 9]].map(([n, w]) => `<button data-a="kmisi:${k}:${n}:${w}">${BID[k].n} dari ${Math.round(S.kota[k])} menjadi ${Math.min(98, Math.round(S.kota[k]) + n)} dalam ${w} pekan</button>`)).join('')}</div>`, 'opd:' + o); },
  kmisi(k, n, w) { hitung('misi'); S.misi.push({o: D.o, k, t: Math.min(98, Math.round(S.kota[k]) + +n), tg: S.pekan + +w}); simpan(); bilang(D.o, 'Misi kami terima. Laporan perkembangan akan masuk setiap akhir pekan.'); },
  nilai() { const q = S.o[D.o]; if ((q.nilai ?? -9) > S.pekan - 4) return kabar('Dinas ini sudah dievaluasi bulan ini.'); bilang(D.o, `Kinerja kami bulan ini ${Math.round(q.kin)}. Kami siap dinilai.`, `<div class="plh">${[['Baik', 65, 101], ['Butuh Perbaikan', 50, 65], ['Kurang', 0, 50]].map(x => `<button data-a="knilai:${x[1]}:${x[2]}">Predikat ${x[0]}</button>`).join('')}</div><p class="kcl">Baik mulai 65, Butuh Perbaikan mulai 50.</p>`, 'opd:' + D.o); },
  knilai(a, b) { if (!pakai(1)) return; hitung('nilai'); const q = S.o[D.o], ok = q.kin >= +a && q.kin < +b; q.nilai = S.pekan; q.kin = batas(q.kin + (ok ? 5 : -2)); hub(D.o, ok ? 2 : -7); kinerja(ok ? 2 : -2); tambahAK(ok ? 1.5 : 0); simpan(); bilang(D.o, ok ? 'Penilaiannya adil dan sesuai data. Kami susun langkah berikutnya.' : 'Dengan hormat, penilaian ini tidak sesuai dengan data capaian kami.'); },
  rapat() { D = {tema: null, mit: new Set(), i: null, kp: acak([0, 1, 2])}; gambarRapat(); },
  tema(k) { const n = {}; for (const c of KASUS) if (c.k === k) for (const o of [c.o, c.o, ...c.p]) if (O[o]) n[o] = (n[o] || 0) + 1; D.ideal = Object.entries(n).sort((a, b) => b[1] - a[1]).slice(0, 5).map(x => x[0]); D.tema = k; D.ops = acak([...D.ideal, ...acak(OPD.filter(o => !n[o.id] && !o.kec)).slice(0, 5).map(o => o.id)]); gambarRapat(); },
  und(o) { D.mit.has(o) ? D.mit.delete(o) : D.mit.add(o); gambarRapat(); }, kep(i) { D.i = +i; gambarRapat(); },
  gelar() { if (!pakai(1)) return; const k = D.tema, ok = [...D.mit].filter(o => D.ideal.includes(o)), f = ok.length / D.mit.size * Math.min(1, ok.length / 3), n = f * KEP[D.i][1]; ubah(k, n * 6); for (const o of ok) hub(o, 2); kinerja(n * 4 - 1); const a = tambahAK(n * 6); S.st.rapat++; S.rapatIni = 1; hitung('rapat', 1, 0, n * 6); dukung(k, 2); catat(`Memimpin rapat ${BID[k].n}.`); const id = D.ideal; simpan(); D = null; dialog(`<div class="db"><h2>${n > .75 ? 'Rapat menghasilkan keputusan yang jelas' : n > .4 ? 'Rapat cukup berguna' : 'Rapat selesai tanpa arah yang jelas'}</h2><div class="lapor"><div><b>+${angka(n * 6)}</b>${BID[k].n}</div>${politik() ? '' : `<div><b>+${angka(a)}</b>angka kredit</div>`}</div><p>Dinas yang paling terkait: ${id.map(o => O[o].s).join(', ')}.</p><p>Rapat yang baik berakhir dengan pembagian tugas, tenggat, dan penanggung jawab.</p><button class="btn u" data-a="tutup">Tutup rapat</button></div>`); },
  barks() { D = {}; dialog(kepalaD('', 'Kerja sama baru', 'Pilih kebutuhan kota') + `<div class="db"><div class="plh">${TOPIK.filter(t => !S.ks.some(k => k.t === t.id)).map(t => `<button data-a="ktopik:${t.id}">${esc(t.n)}<br><span class="kcl">${t.b ? 'Lebih tepat dengan daerah yang berbatasan' : 'Bisa dengan daerah mana pun'}${t.biaya ? ' · belum dianggarkan' : ''}</span></button>`).join('')}</div></div>`); },
  ktopik(t) { D = {t}; dialog(kepalaD('', 'Pilih mitra', esc(TOPIK.find(x => x.id === t).n), 'barks') + `<div class="db"><div class="plh">${KOTA.map((k, i) => `<button data-a="kkota:${i}">${esc(k.n)}${k.b ? '<br><span class="kcl">Berbatasan langsung</span>' : ''}</button>`).join('')}</div></div>`); },
  kkota(i) { const t = TOPIK.find(x => x.id === D.t); if (t.b && !KOTA[i].b) { kabar(`${KOTA[i].n} tidak berbatasan. Manfaat untuk masalah lintas batas ini terlalu kecil.`); return; } if (!pakai(1)) return; S.ks.push({t: D.t, k: +i, h: 0}); simpan(); kabar(`${KOTA[i].n} menyambut baik penjajakan ini.`); tutup(); },
  lanjutks(i) { const k = S.ks[i], t = TOPIK.find(x => x.id === k.t); if (!pakai(1)) return; if (k.h === 0) k.h = t.biaya ? 1 : 2; else if (k.h === 1) { const ya = FRAKSI.filter(f => S.fr[f.id] + (puas() - 55) * .5 + ri(-6, 10) >= 48).reduce((n, f) => n + f.k, 0); if (ya >= 23) { k.h = 2; kabar(`DPRD menyetujui dengan ${ya} suara.`); } else kabar(`Baru ${ya} suara setuju. Lakukan audiensi dengan fraksi lebih dulu.`); } else { k.h = 3; hitung('kerjasama', 1, 0, 15); ubah(t.k, 7); ubah('layanan', 2); kinerja(5); tambahAK(6); hub(t.o, 4); catat(`Kerja sama ${t.n.toLowerCase()} dengan ${KOTA[k.k].n} dimulai.`, 'baik'); kabar(`Perjanjian ditandatangani. ${BID[t.k].n} +7.`); } simpan(); segar(); },
  jdw(n, k) { S.jad.a[n].k = k; simpan(); segar(); },
  kirimjdw() { if (!pakai(1)) return; const w = {wk: 2, wakil: 1, opd: 0}; let n = 0, m = 0; for (const x of S.jad.a) { const u = UNDANGAN[x.i], b = u[3]; m += b; const ada = S.jad.a.some(y => y !== x && y.s === x.s && y.k === u[1] && UNDANGAN[y.i][3] >= b); const v = x.k === u[1] ? 1 : x.k === 'tunda' ? (ada ? .7 : .2) : Math.abs(w[x.k] - w[u[1]]) === 1 ? (ada ? .85 : .5) : .15; n += b * v; ubah(u[2], (v - .4) * b * .5); } const f = n / m; S.jad.kirim = 1; kinerja(f * 8 - 4); const a = tambahAK(f * 8); hub('setda', f > .7 ? 3 : -2); simpan(); dialog(`<div class="db"><h2>${f > .8 ? 'Jadwal berjalan rapi' : f > .55 ? 'Jadwal cukup lancar' : 'Banyak undangan salah sasaran'}</h2><div class="lapor"><div><b>${Math.round(f * 100)}</b>ketepatan jadwal</div>${politik() ? '' : `<div><b>+${angka(a)}</b>angka kredit</div>`}</div><p>Wali Kota sebaiknya hadir pada urusan yang memerlukan keputusan atau mewakili kota. Acara seremonial bisa diwakilkan secara resmi.</p><button class="btn u" data-a="tutup">Selesai</button></div>`); },
  usul(i, y) { const u = S.usul[i], layak = u.kin >= 65 && u.masa >= 12 && S.o[u.dari].peg >= 75, ok = layak === !!+y; u.h = [ok, ok ? 'Keputusan tepat' : layak ? 'Seharusnya disetujui karena semua syarat terpenuhi' : 'Seharusnya ditolak karena ada syarat yang belum terpenuhi']; if (+y) { S.o[u.dari].peg = batas(S.o[u.dari].peg - 4); S.o[u.ke].peg = batas(S.o[u.ke].peg + 4); } kinerja(ok ? 1.5 : -3); tambahAK(ok ? 1.5 : 0); simpan(); segar(); },
  rekrut(o) { if (OPD.filter(x => S.o[x.id].rekrut).length >= 2) return kabar('Maksimal dua seleksi CPNS bersamaan.'); if (!pakai(1)) return; S.o[o].rekrut = 3; kinerja(1); tambahAK(2); simpan(); segar(); kabar(`Formasi ${O[o].s} dibuka. Seleksi memakai sistem berbasis komputer.`); },
  terbuka(o) { D = {o, c: [orang(), orang(), orang()]}; dialog(kepalaD('', 'Seleksi pimpinan', esc(O[o].n)) + `<div class="db"><p>Panitia seleksi mengajukan tiga nama. Pilih menurut kompetensi dan integritas.</p>${D.c.map((c, i) => `<button class="itm wjh" data-a="lantik:${i}">${wajah(c.n, 'asn', {lat: 'biru', baju: 'khaki'})}<span><b>${esc(c.n)}</b><br>Kompetensi ${c.kom} · integritas ${c.int}</span></button>`).join('')}</div>`); },
  lantik(i) { const c = D.c[i], q = S.o[D.o], n = (c.kom + c.int) / 2, baik = n >= Math.max(...D.c.map(x => (x.kom + x.int) / 2)) - 3; if (!pakai(1)) return; if (S.r !== 'wali' && n < 62) { simpan(); kabar('Wali Kota mengembalikan usulan. Calonnya belum memenuhi harapan.'); return tutup(); } q.kep = {...c, masa: 0}; q.kosong = 0; q.kin = batas(q.kin + (c.kom - 60) / 4); kinerja(baik ? 4 : -4); tambahAK(baik ? 5 : 1); catat(`${c.n} dilantik memimpin ${O[D.o].s}.`); simpan(); bilang(D.o, 'Terima kasih atas kepercayaannya. Saya siap bekerja dan siap dievaluasi.'); },
  tukar() { D = {t: []}; pilihOpd('Tukar dua pejabat', 'Pilih pejabat pertama. Masa jabatan minimal 12 pekan.', 'ktukar', layakTukar()); },
  ktukar(o) { D.t.push(o); if (D.t.length < 2) return pilihOpd('Tukar dua pejabat', `Tukar ${esc(S.o[o].kep.n)} (${O[o].s}, kompetensi ${S.o[o].kep.kom}) dengan siapa?`, 'ktukar', layakTukar().filter(x => x !== o && maksJen(x) === maksJen(o))); if (!pakai(1)) return tutup(); const [a, b] = D.t, x = S.o[a], y = S.o[b]; [x.kep, y.kep] = [{...y.kep, masa: 0}, {...x.kep, masa: 0}]; for (const q of [x, y]) q.kin = batas(q.kin - 2); kinerja(1); tambahAK(2); catat(`${x.kep.n} dan ${y.kep.n} bertukar jabatan.`); simpan(); kabar('Kedua pejabat dilantik di tempat baru.'); tutup(); },
  lobi(f) { if (!pakai(1)) return; const x = FRAKSI.find(y => y.id === f); S.fr[f] = batas(S.fr[f] + ri(9, 15)); simpan(); segar(); kabar(`${x.n} mengapresiasi keterbukaan Anda dan meminta perhatian pada ${POS.find(p => p[0] === x.mau[0])[1].toLowerCase()}.`); },
  sidang() { if (!pakai(1)) return; const a = S.apbd, {b} = tgl(), kua = b === 6 || (b === 7 && !a.kua), ok = sidang(a), e = langgar(a); if (!ok) { a.pesan = `Paripurna belum menyetujui: ${a.ya} dari 45 suara, minimal 23. Sesuaikan prioritas atau lakukan audiensi.`; kinerja(-2); } else if (e.length) { a.pesan = kua ? `DPRD menunda kesepakatan karena rancangan belum sesuai ketentuan. ${e.join(' ')}` : `DPRD setuju, tetapi evaluasi Gubernur mengembalikan rancangan. ${e.join(' ')}`; kinerja(-1); } else if (kua) { a.kua = 1; a.suara = null; a.pesan = `KUA-PPAS ${a.th} disepakati dengan ${a.ya} suara. Rancangan APBD dibahas mulai September.`; kinerja(4); tambahAK(6); } else { a.sah = 1; a.pesan = ''; berlaku(a); kinerja(8); tambahAK(12); for (const f of FRAKSI) S.fr[f.id] = batas(S.fr[f.id] + (a.suara[f.id] ? 3 : -4)); catat(`APBD ${a.th} disetujui DPRD dengan ${a.ya} suara.`, 'baik'); kabar(`APBD ${a.th} sah. Program kota mulai berjalan.`); } simpan(); segar(); },
  pangkat() { const p = PANGKAT[S.pk]; if (S.ak < p[2] || S.kin < 65) return; S.ak = bulat(S.ak - p[2]); S.pk++; const n = PANGKAT[S.pk]; catat(`Naik pangkat menjadi ${n[1]}, ${n[0]}.`, 'baik'); simpan(); dialog(`<div class="db"><div class="surat">${KOP}<h2>Surat Keputusan Kenaikan Pangkat</h2><div style="width:110px;margin:auto">${mukaku()}</div><p class="ucap">${esc(S.nama)}</p><p>terhitung mulai ${kapan(S.pekan)} naik menjadi</p><h2>${n[1]}, ${n[0]}</h2></div><p>Kelebihan ${angka(S.ak)} angka kredit dibawa ke pangkat berikutnya.</p><button class="btn u" data-a="tutup">Terima SK</button></div>`); },
  seleksi(o) { if (!syarat().every(s => s[1]) || !pakai(1)) return; D = {o, q: acak([...KUIS.keys()]).slice(0, 5), n: 0, bn: 0}; simpan(); kuis(); },
  jawab(i) { D.jw = +i; if (+i === KUIS[D.q[D.n]][2]) D.bn++; kuis(); }, soal() { D.n++; D.jw = undefined; D.ur = null; kuis(); },
  diklat() { if (S.diklat >= S.jen + 1) return kabar('Pelatihan berikutnya terbuka setelah Anda naik jenjang.'); if (!pakai(2)) return; S.diklat++; S.kom = batas(S.kom + 8); tambahAK(2); simpan(); segar(); kabar('Pelatihan selesai. Kompetensi +8.'); },
  inovasi() { if ((S.ino ?? -9) > S.pekan - 8) return kabar(`Inovasi berikutnya bisa dimulai ${S.ino + 8 - S.pekan} pekan lagi.`); if (!pakai(3)) return; S.ino = S.pekan; const b = S.kom + ri(-15, 20) >= 62, a = tambahAK(b ? 12 : 5); S.kom = batas(S.kom + 3); ubah('layanan', b ? 4 : 1); hub('brida', 4); simpan(); segar(); kabar(b ? `Inovasi dipakai warga. +${angka(a)} angka kredit.` : `Uji coba belum berhasil, tetapi pelajarannya berguna. +${angka(a)} angka kredit.`); },
  kuliah() { if (!pakai(5)) return; S.sek = 'S1'; S.kom = batas(S.kom + 10); S.ak = bulat(S.ak + PANGKAT[S.pk][2] * .25); simpan(); segar(); kabar('Lulus S1. Bonus 25 persen angka kredit sudah masuk.'); },
  mutasi() { if (S.mut) return kabar('Usulan mutasi masih diproses BKPSDM.'); if (S.masa < 8 || S.kin < 65 || S.int < 50) return kabar('Syarat mutasi belum terpenuhi.'); D = {}; pilihOpd('Ajukan mutasi', 'Peluang lebih besar di unit yang kekurangan pegawai.', 'kmutasi', OPD.filter(o => o.id !== S.opd && maksJen(o.id) >= S.jen).map(o => o.id)); },
  kmutasi(o) { S.mut = {ke: o, tg: S.pekan + 2}; simpan(); kabar('Usulan diterima BKPSDM. Hasilnya keluar dua pekan lagi.'); tutup(); },
  keawal() { $('#dlg').close(); location.hash = ''; try { sessionStorage.removeItem('main'); } catch {} document.body.classList.add('awal'); $('#awal').hidden = false; for (const i of ['#hud', '#panel', '#alat']) $(i).hidden = true; kota?.setPin([]); document.body.classList.remove('luas'); muka(); posisiAwal(); },
  siapkan(m) { W = {...W, m, r: m === 'kota' ? 'wali' : 'lurah'}; atur(); }, sek(x) { W.sek = x; atur(1); }, peran(r) { W.r = r; atur(1); }, muka: () => muka(), pilihsi(x) { W.si = x; atur(1); },
  acaknama() { W.nama = pilih(NAMA_D) + ' ' + pilih(NAMA_B); W.jk = ''; atur(1); }, lanjut() { S = cadangan(); masuk(); },
  tugas() {
    const nama = ($('#nama').value.trim() || 'Bagus Pratama').slice(0, 28), x = {nama, foto: W.foto, jk: W.jk, benih: W.benih, baju: W.baju}, lama = cadangan(), {opd: wo, kl: wk, si: ws, sek} = W, m = W.m, wr = W.r; if (lama?.v) arsipkan(lama);
    W = {...W, nama: '', foto: '', jk: '', benih: '', baju: 'khaki'};
    if (m === 'asn') return mulai({...x, opd: wo, pk: {SMA: 0, D3: 2, S1: 4}[sek], sek, kl: wk, si: ws});
    const p = PERAN.find(y => y[0] === wr); if (p[0] === 'wali' || p[0] === 'wakil') return mulai({...x, r: p[0]});
    const opd = p[0] === 'lurah' || p[0] === 'kasi' ? DARI[KEL[wk]] : p[3] || wo, jen = p[4]; mulai({...x, opd, jen, pk: [4, 6, 7, 8, 10, 11][jen], kl: wk, si: ws});
  },
};
Object.assign(AKSI, {
  hadapi,
  babak(i) {
    const x = D.x, T = TANTANG[x.j], p = T.l[x.h][x.l[x.h]][+i]; if (!x.h && !pakai(1)) return;
    x.am = batas(x.am + [14, -12, -28][p[1]]); x.h++; D.kata = p[2]; if (p[1] === 0 && /uang|proyek/.test(p[0])) S.int = batas(S.int - 15);
    if (x.h >= 3) { S.tt = S.tt.filter(y => y !== x); const b = x.am <= 20 ? 2 : x.am <= 50 ? 1 : 0, besar = x.j === 'demo' || x.j === 'interpelasi'; citra(b === 2 ? (besar ? 8 : 5) : b ? 1 : -6); kinerja([-4, 1, 4][b]); const a = b ? tambahAK(b * (besar ? 3 : 2)) : 0; if (!b) lalai(1, `${T.n} berakhir ricuh`); if (b === 2 && x.j === 'interpelasi') { S.lv = Math.max(0, S.lv - 1); for (const f in S.fr) S.fr[f] = batas(S.fr[f] + 5); }
      if (x.j === 'demo' && b && !x.ulang) S.janji = {k: x.k, t: Math.min(95, Math.round(S.kota[x.k]) + 4), tg: S.pekan + 6}; S.st.hadap = (S.st.hadap || 0) + 1; hitung('hadap', 1, 0, [0, 5, 12][b] * (besar ? 1.5 : 1)); if (x.j === 'demo') hitung('demo'); if (b) dukung(x.k, 2); catat(`${T.n}: ${['berakhir ricuh', 'mereda sementara', 'selesai dengan baik'][b]}.`, b ? 'baik' : 'buruk');
      D.akhir = [['Situasi memburuk', 'Mereda, belum tuntas', x.j === 'interpelasi' ? 'Penjelasan Anda diterima' : 'Warga pulang dengan tenang'][b], b === 0 ? 'Kejadian ini masuk catatan lalai dan ramai dibicarakan warganet.' : S.janji && x.j === 'demo' && !x.ulang ? `Anda berjanji menaikkan ${BID[x.k].n.toLowerCase()} menjadi ${S.janji.t} dalam enam pekan. Jika gagal, massa datang lagi.` : 'Kepercayaan warga ikut berubah.', a]; }
    simpan(); gambarHadapi();
  },
  balas(u) { const p = S.umpan.find(y => y.u === +u); if (!p || S.balas >= 2) return; D = {p, s: ri(0, 2)}; dialog(kepalaD(wajah(p.a, 'warga'), '@' + p.a, p.s ? BID[p.k].n : 'Umum') + `<div class="db"><p class="ucap">“${esc(p.t)}”</p><p class="tb">${staf() ? 'Usulkan balasan kepada admin humas' : 'Balas sebagai akun resmi'}</p><div class="plh">${acak([...BALASAN[D.s].keys()]).map(i => `<button data-a="kbalas:${i}">${BALASAN[D.s][i][0]}</button>`).join('')}</div></div>`); },
  kbalas(i) { const p = D.p, b = BALASAN[D.s][+i]; if (S.balas >= 2) return; S.balas++; hitung('balas', 1, 0, 1); if (staf() && !b[1]) { p.jw = ['(usulan balasan Anda ditolak admin humas)', 'Halo? Ada orang?']; kinerja(-1); simpan(); kabar('Admin humas menolak usulan balasan itu.'); return tutup(); } p.jw = [b[0], b[2]]; citra([-5, .3, 2][b[1]]); if (!b[1]) { p.n = p.n * 7 + 900; if (S.tt.length < 2) tantangBaru('viral', p.k); kabar('Balasan Anda viral dan harus dihadapi pekan ini.'); } simpan(); tutup(); },
  sidak() { if (S.agenda.sidak) return; const c = SIDAK.filter(s => berwenang(s.o)), l = c.length ? c : SIDAK.filter(s => s.id === 'loket'); D = {}; dialog(kepalaD('', 'Sidak', 'Pilih sasaran. Memakai 1 hari kerja.') + `<div class="db"><div class="plh">${acak(l).slice(0, 4).map(s => `<button data-a="ksidak:${s.id}">${s.n}<br><span class="kcl">${BID[s.k].n}</span></button>`).join('')}</div></div>`); },
  ksidak(id) { const s = SIDAK.find(y => y.id === id); if (!pakaiAgenda('sidak', 1)) return; const w = s.w.filter(n => KEL[n]), kc = kelu() ? [S.kl] : O[S.opd].kec && !politik() ? diKec(O[S.opd].kec) : null, kel = pilih(kc || (w.length ? w : Object.keys(KEL))); D = {s, kel, ur: acak([...s.a.keys()])}; kota?.kelurahan(kel); simpan(); gambarSidak(); },
  sidakpil(i) { const s = D.s, p = s.a[+i]; if (staf() && !p[1]) { D.ur = D.ur.filter(y => y !== +i); kinerja(-1); kabar('Ketua tim menggeleng. Coba usul lain.'); return gambarSidak(); } const b = p[1], a = b ? tambahAK(b * 2.5) : 0; ubah(s.k, [-3, 2, 5][b]); citra([-5, 1, 3][b]); kinerja([-6, 1, 3][b]); if (!b) { lalai(1, `Sidak ${s.n.toLowerCase()} salah prosedur`); if (['proyek', 'resto', 'pungutan', 'singgah'].includes(s.id)) S.int = batas(S.int - 15); } S.st.rapat++; hitung('sidak', 1, 0, b * 3); if (b) dukung(s.k, 2); catat(`Sidak ${s.n.toLowerCase()} di ${D.kel}.`, b ? 'baik' : 'buruk'); simpan(); D = null; hasilKeg(['Sidak bermasalah', 'Sidak cukup berguna', 'Sidak tepat sasaran'][b], p[2], b + (b ? 1 : 0), [[Math.round(S.kota[s.k]), BID[s.k].n], [Math.round(S.citra), 'kepercayaan warga'], ...akKotak(a)], b < 2 ? `<p><b>Tindakan terbaik:</b> ${s.a.find(y => y[1] === 2)[0]}.</p>` : ''); },
  gabung() { if (S.agenda.gabung) return; const l = pimpinan() ? GABUNG : [...GABUNG.filter(g => g.ideal.includes(S.opd)), ...acak(GABUNG.filter(g => !g.ideal.includes(S.opd)))]; D = {}; dialog(kepalaD('', 'Kegiatan gabungan', 'Memakai 2 hari kerja') + `<div class="db"><div class="plh">${(pimpinan() ? l : l.slice(0, 5)).map(g => `<button data-a="kgabung:${g.id}">${g.n}<br><span class="kcl">${BID[g.k].n} ${Math.round(S.kota[g.k])}</span></button>`).join('')}</div></div>`); },
  kgabung(id) { const g = GABUNG.find(y => y.id === id); if (staf()) return ikutGabung(g); const i = g.ideal.filter(o => politik() || o !== S.opd); D = {g, id: i, mit: new Set(), ops: acak([...i, ...acak(OPD.filter(o => !o.kec && !g.ideal.includes(o.id) && o.id !== S.opd)).slice(0, 5).map(o => o.id)])}; gambarGabung(); },
  gund(o) { D.mit.has(o) ? D.mit.delete(o) : D.mit.add(o); gambarGabung(); },
  gjalan() { const {g, id, mit} = D; if (!pakaiAgenda('gabung', 2)) return; const mau = [...mit].filter(o => S.o[o].hub >= 30 || Math.random() < .5), ok = mau.filter(o => id.includes(o)), f = batas(ok.length / id.length - (mau.length - ok.length) * .12, 0, 1), b = f > .8 ? 3 : f > .45 ? 2 : 1; ubah(g.k, f * 8); citra(f * 5); kinerja(f * 5 - 1); for (const o of ok) hub(o, 5); const a = tambahAK(f * 9); S.st.rapat++; hitung('gabung', 1, 0, b * 4); dukung(g.k, 2); catat(`${g.n} bersama ${mau.map(o => O[o].s).join(', ') || 'kantor sendiri'}.`, 'baik'); simpan(); D = null; const abs = [...mit].filter(o => !mau.includes(o)); hasilKeg(g.n, b === 3 ? g.h : b === 2 ? 'Kegiatan berjalan, tetapi ada bagian yang tidak tertangani karena dinas kuncinya tidak ada.' : 'Banyak yang datang, sedikit yang tahu tugasnya. Foto bersamanya bagus.', b, [['+' + angka(f * 8), BID[g.k].n], ['+' + angka(f * 5), 'kepercayaan warga'], ...akKotak(a)], `${abs.length ? `<p>${abs.map(o => O[o].s).join(', ')} tidak hadir karena hubungan kerja kurang baik.</p>` : ''}${b < 3 ? `<p><b>Mitra yang tepat:</b> ${id.map(o => O[o].s).join(', ')}.</p>` : ''}`); },
  forum() { if (!pakaiAgenda('forum', 1)) return; const k = Object.entries(S.kota).sort((a, b) => a[1] - b[1])[0][0]; citra(6); ubah(k, 1.5); if (S.poin) S.poin = Math.max(0, bulat(S.poin - .5)); const a = tambahAK(2); S.st.rapat++; hitung('forum', 1, 0, 3); dukung(k, 2); catat('Mengadakan temu warga.', 'baik'); simpan(); hasilKeg('Temu warga', `“${KELUHAN[k]}” Keluhan terbanyak malam ini soal ${BID[k].n.toLowerCase()}. Warga lega karena didengar.`, null, [['+6', 'kepercayaan warga'], ...akKotak(a)]); },
  tim() { if (!pakaiAgenda('tim', 1)) return; S.siap = 1; for (const y of S.tim) y.sem = batas(y.sem + 5); if (S.o[S.opd]) S.o[S.opd].kin = batas(S.o[S.opd].kin + 2); const a = tambahAK(1.5); S.st.rapat++; simpan(); hasilKeg('Rapat tim kantor', 'Tugas sudah dibagi. Tim meninjau lokasi masalah berikutnya sebelum Anda memutuskan.', null, [['1', 'tinjauan gratis'], ...akKotak(a)]); },
  apel() { if (!pakaiAgenda('apel', 1)) return; hitung('apel'); kinerja(2.5); S.o[S.opd].kin = batas(S.o[S.opd].kin + 3); const a = tambahAK(1); simpan(); hasilKeg('Apel pagi', 'Barisan rapi, arahan singkat, semua tahu target pekan ini.', null, [['+2,5', 'kinerja Anda'], ['+3', 'kinerja ' + O[S.opd].s], ...akKotak(a)]); },
  banding() { S.banding = 1; const t = S.tamat; if (Math.random() * 100 < S.int - 20) { S.tamat = null; S.jen = 0; tempatkan(S.opd, S.kl, S.si); S.lv = 3; S.poin = 0; S.lastSk = S.pekan; S.kin = 60; S.sejak = S.st.kasus; S.lowong = lowongan(); catat('Banding diterima. Kembali bekerja sebagai pelaksana.', 'baik'); simpan(); dialog(`<div class="db"><h2>Banding diterima</h2><p class="ucap">Anda kembali bekerja sebagai ${esc(jabatan())}. Kesempatan ini hanya sekali.</p><button class="btn u" data-a="tutup">Kembali bekerja</button></div>`); } else { t.t = 'Banding Anda ditolak. Keputusan berlaku tetap.'; simpan(); tampilTamat(); } },
});
const layakTukar = () => OPD.filter(o => !S.o[o.id].kosong && S.o[o.id].kep.masa >= 12 && (politik() || o.id !== S.opd)).map(o => o.id);

/* ---------- wajah pemain, foto, dan menu ---------- */
const fotoSah = f => typeof f === 'string' && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f);
function mukaDari(t, gaya) { return fotoSah(t.foto) ? `<svg viewBox="0 0 100 100" aria-hidden="true"><image href="${t.foto}" width="100" height="100" preserveAspectRatio="xMidYMid slice"/><path d="M0 0h100v100H0z" fill="none" stroke="${LATAR[latDiri(t)]}" stroke-width="13"/></svg>` : wajah(t.nama || 'Bagus', gaya, {jk: t.jk, benih: t.benih, lat: latDiri(t), baju: t.baju || 'khaki'}); }
function mukaku(gaya = politik() ? 'pim' : 'asn') { return mukaDari(S, gaya); }
const kepalaku = o => !politik() && o === S.opd && S.jen === maksJen(o);
const KETLATAR = {merah: 'Latar merah untuk pimpinan tinggi pratama', biru: 'Latar biru untuk administrator', hijau: 'Latar hijau untuk pengawas', oranye: 'Latar oranye untuk pelaksana', abu: 'Latar abu-abu untuk pejabat fungsional', emas: 'Aturan latar foto berlaku untuk ASN, bukan kepala daerah'}; for (const k in KETLATAR) if (k !== 'emas') KETLATAR[k] += ' (Perwali 46/2025).';
let F = null; const awal = () => document.body.classList.contains('awal'), sasaran = () => awal() ? W : S;
function gambarFoto() {
  const t = sasaran(), pr = t.jk ? t.jk === 'p' : PEREMPUAN.has((t.nama || '').split(' ')[0]);
  dialog(kepalaD('', 'Foto dan wajah', F?.img ? 'Geser foto dan atur besarnya' : 'Pakai foto sendiri atau wajah gambar') + `<div class="db">${F?.img ? `<canvas id="potong" width="240" height="240" aria-label="Potongan foto"></canvas><label class="f">Perbesar<input type="range" id="zoom" min="1" max="4" step=".02" value="${F.z}"></label><div class="brs"><button class="btn u" data-a="simpanfoto">Pakai foto ini</button><button class="btn" data-a="foto">Batal</button></div>`
  : `<div class="pf">${mukaDari(awal() ? calon() : t, awal() ? (W.m === 'kota' ? 'pim' : 'asn') : politik() ? 'pim' : 'asn')}</div><label class="btn u ung">Unggah foto sendiri<input type="file" id="berkas" accept="image/*"></label><p class="kcl">Foto hanya disimpan bersama permainan Anda.</p>${fotoSah(t.foto) ? '<button class="btn" data-a="hapusfoto">Kembali ke wajah gambar</button>' : `<div class="chp"><button data-a="jk:l" aria-pressed="${!pr}">Laki-laki</button><button data-a="jk:p" aria-pressed="${pr}">Perempuan</button></div><button class="btn" data-a="acakwajah">Acak wajah</button>${latDiri(awal() ? calon() : t) === 'emas' ? '' : `<p class="tb">Pakaian</p><div class="chp">${[['khaki', 'Khaki'], ['putih', 'Putih'], ['korpri', 'Batik Korpri']].map(b => `<button data-a="baju:${b[0]}" aria-pressed="${(t.baju || 'khaki') === b[0]}">${b[1]}</button>`).join('')}</div>`}`}<p class="kcl">${KETLATAR[latDiri(awal() ? calon() : t)]}</p><button class="btn k" data-a="tutup">Selesai</button>`}</div>`);
  if (F?.img) gambarPotong();
}
function gambarPotong(c = $('#potong')) {
  if (!c) return; const g = c.getContext('2d'), n = c.width, {img} = F, k = n / Math.min(img.width, img.height) * F.z, w = img.width * k, h = img.height * k, m = n / 240;
  F.x = batas(F.x, -(w / m - 240) / 2, (w / m - 240) / 2); F.y = batas(F.y, -(h / m - 240) / 2, (h / m - 240) / 2); g.fillStyle = '#e4efe6'; g.fillRect(0, 0, n, n); g.drawImage(img, (n - w) / 2 + F.x * m, (n - h) / 2 + F.y * m, w, h);
}
function bacaFoto(f) {
  if (!f) return; const gagal = () => kabar('Foto ini tidak bisa dibaca. Coba pakai JPG atau PNG.'); if (f.size > 25e6) return kabar('Foto terlalu besar. Pilih foto di bawah 25 MB.');
  const r = new FileReader(); r.onerror = gagal; r.onload = () => { const i = new Image(); i.onerror = gagal; i.onload = () => { F = {img: i, z: 1, x: 0, y: 0}; gambarFoto(); }; i.src = r.result; }; r.readAsDataURL(f);
}
addEventListener('pointerdown', e => { if (e.target.id !== 'potong') return; e.target.setPointerCapture(e.pointerId); F.t = [e.clientX - F.x, e.clientY - F.y]; });
addEventListener('pointermove', e => { if (e.target.id !== 'potong' || !F?.t) return; F.x = e.clientX - F.t[0]; F.y = e.clientY - F.t[1]; gambarPotong(); });
addEventListener('pointerup', () => { if (F) F.t = null; });
const usaiFoto = () => { if (awal()) atur(1); else { simpan(); segar(); } };

/* ---------- kantor: atasan, bawahan, dan pekerjaan harian ---------- */
const coret = k => { k.cr = KD[k.id].a.map((a, i) => a[1] ? -1 : i).filter(i => i >= 0); };
function parafBaru(p = S.pekan) { S.parafP = p; S.paraf = bertim() ? acak([...PARAF.keys()]).slice(0, 2).map(i => ({i, h: null})) : []; }
const TUGASJ = () => kelu() ? S.jen === 2 ? [['Memimpin pelayanan dan pembangunan di kelurahan', 'Membina RT, RW, LPMK, dan kegiatan warga', 'Membagi tugas kepada sekretaris dan kepala seksi', 'Menetapkan usulan dana kelurahan lewat rembuk warga'], ['Memerintah dinas lain. Anda hanya dapat meminta bantuan', 'Memutuskan hal lintas kelurahan. Itu wewenang Camat']]
  : S.jen === 1 ? [SEKSI[S.si].t.concat('Membagi tugas kepada staf seksi'), ['Menandatangani surat kelurahan. Itu wewenang Lurah', 'Menangani urusan seksi lain tanpa perintah Lurah']] : [SEKSI[S.si].t, ['Memutuskan penanganan. Anda mengajukan usulan', 'Memberi tugas kepada pegawai lain']]
  : staf() ? [['Menelaah aduan dan menyusun usulan', 'Memeriksa berkas dan menyortir surat', 'Bertugas sebagai anggota tim lapangan'], ['Memutuskan penanganan. Anda mengajukan usulan', 'Memberi tugas kepada pegawai lain', 'Memimpin rapat antardinas']]
  : S.jen === 2 ? [['Membagi tugas dan memeriksa hasil kerja staf', 'Menyetujui konsep surat dan laporan', 'Menjaga pelayanan harian tetap berjalan'], ['Memimpin rapat antardinas', 'Menetapkan anggaran']]
  : S.jen === 3 ? [['Mengendalikan program dan membagi tugas tim', 'Memimpin rapat koordinasi antardinas', 'Menyetujui konsep sebelum naik ke pimpinan'], ['Memutasi pejabat', 'Menetapkan APBD']] : [['Memimpin perangkat daerah dan bertanggung jawab atas kinerjanya', 'Memimpin sidak, rapat, dan kegiatan gabungan', 'Menyetujui konsep kebijakan dinas'], ['Memerintah dinas lain. Itu wewenang Sekda dan Wali Kota', 'Menetapkan APBD tanpa persetujuan DPRD']];
function halKantor() {
  const [n, j] = atasan(), [ya, tdk] = TUGASJ(), kt = (m, a, b, k = '') => `<div class="org ${k}">${m}<span><b>${esc(a)}</b><small>${esc(b)}</small></span></div>`;
  return `<div class="kpl">${logo(S.opd, 64)}<div><h2>${kelu() ? 'Kelurahan ' + esc(S.kl) : esc(O[S.opd].s)}</h2><p class="kcl">${S.si ? esc(SEKSI[S.si].n) : S.bd && S.jen < 3 ? esc(S.bd) : esc(O[S.opd].n)}</p></div></div>
  <div class="bagan">${kt(mukaAtasan(), n, 'Atasan Anda, ' + j)}${kt(mukaku(), S.nama, jabatan(), 'aku2')}</div>
  ${S.tim.length ? `<h3>Bawahan Anda</h3><p class="kcl">Tugaskan masalah kepada mereka dari meja kerja. Kemampuan menentukan mutu, semangat menentukan kecepatan.</p><div class="dft">${S.tim.map((t, i) => { const k = S.kasus.find(x => x.oleh === t.n); return `<div class="itm wjh ats">${wajah(t.n, 'asn', {lat: latTim(t.jab), rasa: t.sem > 65 ? 'senang' : t.sem > 35 ? 'biasa' : 'marah'})}<div><b>${esc(t.n)}</b><div class="kcl">${esc(t.jab)}${k ? ` · mengerjakan “${esc(KD[k.id].t)}”` : ''}</div>${bar('Kemampuan', t.kom)}${bar('Semangat', t.sem, t.sem < 35 ? '#c4232f' : '#d07a12')}<div class="brs"><button class="btn" data-a="bina:${i}">Bina, 1 hari</button><button class="btn" data-a="puji:${i}" ${S.agenda['puji' + i] ? 'disabled' : ''}>Apresiasi</button></div></div></div>`; }).join('')}</div>
  <h3>Menunggu persetujuan Anda</h3><p class="kcl">Baca isinya sebelum menyetujui. Tidak memakai hari kerja.</p><div class="dft">${S.paraf.map((x, i) => { const p = PARAF[x.i]; return `<div class="itm ${x.h === null ? 'pt' : ''}"><b>${p[0]}</b><span>${p[1]}</span>${x.h === null ? `<div class="brs"><button class="btn u" data-a="paraf:${i}:1">Setujui</button><button class="btn" data-a="paraf:${i}:0">Kembalikan</button></div>` : `<span class="tg ${x.h ? '' : 'd'}">${x.h ? 'Tepat.' : 'Kurang tepat.'} ${p[3]}</span>`}</div>`; }).join('')}</div>` : ''}
  <h3>Tugas Anda</h3><ul class="sr">${ya.map(t => `<li class="ok">${t}</li>`).join('')}</ul><h3>Di luar wewenang Anda</h3><ul class="sr">${tdk.map(t => `<li>${t}</li>`).join('')}</ul>`;
}
const tugasStaf = () => `<h3>Pekerjaan harian staf</h3><div class="dft dua">${[['berkas', 'Periksa berkas permohonan', 'Empat berkas menunggu diperiksa'], ['suratin', 'Sortir surat masuk', 'Tentukan mana yang mendesak']].map(x => `<button class="itm" data-a="${x[0]}" ${S.agenda[x[0]] ? 'disabled' : ''}><b>${x[1]}</b><span class="kcl">${S.agenda[x[0]] ? 'Selesai pekan ini' : x[2] + ', 1 hari'}</span></button>`).join('')}</div>`;
const kartuTL = () => S.tl.length ? `<h3>Belum tuntas benar</h3><div class="dft">${S.tl.slice(0, 3).map(x => `<button class="itm" data-a="ktl:${x.u}"><b>${esc(KD[x.id].t)}</b><span class="kcl">Kel. ${esc(x.kel)} · koordinasi lanjutan, sisa ${Math.max(0, x.tg - S.pekan)} pekan</span></button>`).join('')}</div>` : '';
function papanAK() {
  const g = {}; for (const b of S.bukti) { const x = g[b.t] ??= {n: 0, c: 0, k: 0}; x.n += b.n; x.c++; if (!b.ok) x.k++; } const l = Object.entries(g).sort((a, b) => b[1].k - a[1].k || b[1].n - a[1].n), kr = S.bukti.filter(b => !b.ok).length;
  return `<h3>Pengajuan angka kredit</h3><p class="kcl">Setiap pekerjaan menghasilkan bukti. Ajukan ke tim penilai agar masuk ke pangkat Anda.</p>${S.pak ? `<div class="itm pt"><b>${angka(S.pak.reduce((a, b) => a + b.n, 0))} angka kredit sedang dinilai</b><span class="kcl">Hasilnya keluar di laporan akhir pekan.</span></div>` : ''}
  ${l.length ? `<div class="bkt">${l.slice(0, 6).map(([t, x]) => `<div><span>${esc(t)}${x.c > 1 ? ` (${x.c}x)` : ''}${x.k ? '<small class="tg d">Bukti belum lengkap</small>' : ''}</span><b>+${angka(x.n)}</b></div>`).join('')}${l.length > 6 ? `<p class="kcl">dan ${l.length - 6} pekerjaan lain</p>` : ''}</div><div class="brs" style="margin-top:10px"><button class="btn u" data-a="ajukan">Ajukan ${angka(jmlBukti())} angka kredit</button>${kr ? `<button class="btn" data-a="lengkap">Lengkapi ${kr} bukti, 1 hari</button>` : ''}</div>` : '<p style="margin-top:8px">Belum ada bukti baru. Selesaikan pekerjaan di meja kerja.</p>'}`;
}
function kantorPekan(L) {
  S.stres = batas(S.stres - 9);
  if (S.pak) { const ok = S.pak.filter(b => b.ok), no = S.pak.filter(b => !b.ok), n = bulat(ok.reduce((a, b) => a + b.n, 0)); S.ak = bulat(S.ak + n); S.akTotal = bulat(S.akTotal + n); S.bukti.unshift(...no); S.pak = null; L.pak = [`${angka(n)} angka kredit disetujui tim penilai.`, ...(no.length ? [`${no.length} bukti dikembalikan karena belum lengkap: ${[...new Set(no.map(b => b.t))].slice(0, 3).join(', ')}. Lengkapi di menu Karir.`] : [])]; }
  for (const x of S.tl.filter(x => x.tg <= S.pekan)) if (Math.random() < .4 && S.tt.length < 2 && !L.tlk) { L.tlk = x; L.berita.push(`“${KD[x.id].t}” di ${x.kel} kambuh karena tidak dilanjutkan.`); ubah(KD[x.id].k, -2); } S.tl = S.tl.filter(x => x.tg > S.pekan);
  if (bertim()) { const b = S.paraf.filter(x => x.h === null).length; if (b) { kinerja(-b); L.berita.push(`${b} konsep surat belum Anda putuskan dan pekerjaan bawahan tertunda.`); } for (const t of S.tim) t.sem = batas(t.sem + (62 - t.sem) * .15); parafBaru(S.pekan + 1); }
}
function ditolak(k, i) {
  const d = KD[k.id], [n, j] = atasan(); (k.cr ??= []).push(i); k.cr = [...new Set(k.cr)]; kinerja(-2); if (CURANG.has(k.id)) S.int = batas(S.int - 10); simpan(); D = null;
  dialog(kepalaD(mukaAtasan('marah'), 'Usulan dikembalikan', `${esc(n)}, ${esc(j)}`, '', '#c4232f') + `<div class="db"><p class="ucap">“Kalau ini dijalankan, begini jadinya. ${esc(d.a[i][2])}”</p><p>Usulan itu dicoret dari pilihan. Perbaiki lalu ajukan lagi.${CURANG.has(k.id) ? ' Integritas Anda turun karena usulannya melanggar aturan.' : ''}</p><div class="brs"><button class="btn u" data-a="kasus:${k.u}">Perbaiki usulan</button><button class="btn" data-a="tutup">Nanti saja</button></div></div>`);
}
/* Rangkaian pertanyaan singkat untuk pekerjaan harian. q: [isi, pilihan[], benar, alasan] */
function kk() {
  const {q, n, jw} = D; if (n >= q.length) { const f = D.bn / q.length, a = tambahAK(f * D.ak, D.jd); kinerja(f * 4 - 1.5); ubah('layanan', f * 1.5); S.kom = batas(S.kom + f); const {jd, bn} = D; simpan(); D = null; return hasilKeg(jd, f === 1 ? 'Semua tepat. Atasan Anda sampai menurunkan kacamatanya.' : f > .5 ? 'Sebagian besar tepat. Sisanya kembali ke meja Anda besok.' : 'Banyak yang harus diperiksa ulang. Kopi pertama belum bekerja.', f === 1 ? 3 : f > .7 ? 2 : f > .4 ? 1 : 0, [[`${bn}/${q.length}`, 'tepat'], ...akKotak(a)]); }
  const s = q[n]; dialog(kepalaD('', D.jd, `${n + 1} dari ${q.length}`) + `<div class="db"><p class="ucap krs">${s[0]}</p><div class="plh">${s[1].map((t, i) => `<button data-a="kkj:${i}" class="${jw === undefined ? '' : i === s[2] ? 'bnr' : i === jw ? 'slh' : ''}" ${jw === undefined ? '' : 'disabled'}>${t}</button>`).join('')}</div>${jw === undefined ? '' : `<p>${s[3]}</p><button class="btn u" data-a="kkl">Lanjut</button>`}</div>`);
}
function ikutGabung(g) { if (!pakaiAgenda('gabung', 1)) return; D = {g, p: pilih(POSTAF)}; D.ur = acak([...D.p[1].keys()]); simpan(); dialog(kepalaD('', g.n, 'Anda bertugas sebagai anggota tim', '', BID[g.k].c) + `<div class="db"><p class="ucap">${D.p[0]}</p><div class="plh">${D.ur.map(i => `<button data-a="postaf:${i}">${D.p[1][i][0]}</button>`).join('')}</div></div>`); }
function gambarRembuk() {
  const b = [...D.pil].reduce((a, i) => a + REMBUK[i][1], 0); dialog(kepalaD('', 'Rembuk warga', 'Dana kelurahan tahap ini Rp100 juta') + `<div class="db"><p>Pilih usulan yang paling banyak manfaatnya. Warga menulis dukungan di papan.</p><div class="bts ${b > 100 ? '' : 'aman'}"><i style="width:${batas(b)}%"></i></div><p class="tb">Terpakai Rp${b} juta dari Rp100 juta</p><div class="plh">${D.r.map(i => { const x = REMBUK[i]; return `<button data-a="rpil:${i}" aria-pressed="${D.pil.has(i)}">${x[0]}<br><span class="kcl">Rp${x[1]} juta · didukung ${x[2] * 13 + i} keluarga · ${BID[x[3]].n}</span></button>`; }).join('')}</div><button class="btn u" data-a="rputus" ${!b || b > 100 ? 'disabled' : ''}>Tetapkan hasil rembuk, 1 hari</button></div>`);
}
function gambarDuel() {
  const x = D, sk = SIKAP[x.sk], h = x.usai; dialog(kepalaD(wajah(x.nm, x.l[0].startsWith('Warganet') ? 'warga' : 'asn', {rasa: h ? (h[2] ? 'senang' : 'marah') : x.emo > 45 ? 'marah' : 'biasa'}), esc(x.nm), x.l[0], '', '#c4232f') + `<div class="db"><div class="dua2"><div>${bar('Emosi lawan', x.emo, '#c4232f')}</div><div>${bar('Wibawa Anda', x.wib, '#13654f')}</div></div>${x.kata ? `<p class="kcl">${x.kata}</p>` : `<p>${x.l[1]}</p>`}
  ${h ? `<h3>${h[0]}</h3><p class="ucap">${h[1]}</p><button class="btn u" data-a="tutup">Kembali bekerja</button>` : `<p class="ucap">Lawan ${sk[0]}. ${sk[1]}</p><p class="tb">Balasan Anda, babak ${x.bb}</p><div class="plh">${Object.entries(JURUS).map(([k, j]) => `<button data-a="jurus:${k}">${j[0]}${x.lalu === k ? '<br><span class="kcl">Baru dipakai, efeknya tinggal separuh</span>' : ''}</button>`).join('')}<button data-a="jurus:ngopi">Ajak ngopi dan baikan</button><button class="bhy" data-a="jurus:tonjok">Main tangan</button></div>`}</div>`);
}
function usaiDuel(j, t, baik) { D.usai = [j, t, baik]; simpan(); gambarDuel(); }

Object.assign(AKSI, {
  balik() { if (!jejak.length) return AKSI.menu(); tab = jejak.pop(); segar(); $('#isi').scrollTop = 0; },
  luas() { document.body.classList.toggle('luas'); $('#luas').textContent = document.body.classList.contains('luas') ? 'Kecilkan' : 'Perbesar'; }, rumah() { if (S.kl) kota?.kelurahan(S.kl); },
  lainnya() { dialog(kepalaD('', 'Menu lainnya', esc(jabatan())) + `<div class="db"><div class="kisi">${TABS.slice(4).map(t => `<button data-a="tab:${t[0]}">${ikon(t[0], 28)}<span>${t[1]}</span>${t[2] ? `<em>${t[2]}</em>` : ''}</button>`).join('')}</div><button class="btn" data-a="menu">Menu permainan</button></div>`); },
  menu() { dialog(kepalaD(mukaku(), esc(S.nama), esc(jabatan())) + `<div class="db"><div class="plh"><button data-a="tutup"><b>Lanjut bermain</b></button><button data-a="foto"><b>Foto dan wajah</b><br><span class="kcl">Unggah foto sendiri atau ganti wajah</span></button><button data-a="ganti"><b>Ganti karakter</b><br><span class="kcl">Permainan ${esc(S.nama)} tetap tersimpan dan bisa dibuka lagi</span></button><button data-a="reset"><b>Ulang dari awal</b><br><span class="kcl">Tetap sebagai ${esc(S.nama)}, semua kemajuan dihapus</span></button><button data-a="keawal"><b>Halaman muka</b></button><button data-a="ptoggle"><b>${petaRingan() ? 'Pakai peta 3D' : 'Pakai peta ringan'}</b><br><span class="kcl">${petaRingan() ? 'Lebih menarik, unduhan sekitar 8 MB' : 'Lebih lancar dan hemat kuota di HP'}</span></button><button data-a="ubahsuara:musik"><b>Musik: ${SUARA.pil.musik ? 'menyala' : 'mati'}</b><br><span class="kcl">Tekan untuk ${SUARA.pil.musik ? 'mematikan' : 'menyalakan'} lagu latar</span></button><button data-a="ubahsuara:efek"><b>Efek suara: ${SUARA.pil.efek ? 'menyala' : 'mati'}</b><br><span class="kcl">Bunyi tombol, hasil kerja, dan gong akhir pekan</span></button><button data-a="bantuan"><b>Cara bermain</b></button></div></div>`); },
  suara() { SUARA.semua(); tombolSuara(); }, ubahsuara(k) { SUARA.ubah(k); tombolSuara(); const y = $('#dlg').scrollTop; AKSI.menu(); $('#dlg').scrollTop = y; }, bantuan: sambut, ptoggle() { $('#dlg').open && tutup(); pilihPeta(petaRingan() ? 'penuh' : 'ringan'); }, pringan() { pilihPeta('ringan'); },
  ganti() { simpan(); AKSI.keawal(); },
  reset() { dialog(kepalaD(mukaku(), 'Ulang dari awal?', esc(S.nama), S.tamat ? '' : 'menu') + `<div class="db"><p>Pangkat, jabatan, dan ${S.st.kasus} masalah yang sudah selesai akan dihapus. Anda mulai lagi pada Juli 2027. Ini tidak bisa dibatalkan.</p><div class="brs"><button class="btn m" data-a="resetya">Ya, ulang dari awal</button><button class="btn" data-a="${S.tamat ? 'tutup' : 'menu'}">Batal</button></div></div>`); },
  resetya() { const {foto, jk, benih, baju, awal: a, nama} = S; mulai({...a, nama, foto, jk, benih, baju}); },
  ambil(no) { const x = arsip().find(y => y.no === +no), c = cadangan(); if (!x) return; arsipkan(c?.v && c.no !== x.no ? c : null, x.no); S = x; masuk(); simpan(); },
  foto() { F = null; gambarFoto(); }, baju(x) { sasaran().baju = x; usaiFoto(); gambarFoto(); }, jk(x) { sasaran().jk = x; usaiFoto(); gambarFoto(); }, acakwajah() { sasaran().benih = ri(1, 99999); usaiFoto(); gambarFoto(); }, hapusfoto() { sasaran().foto = ''; usaiFoto(); gambarFoto(); },
  simpanfoto() { const c = document.createElement('canvas'); c.width = c.height = 192; gambarPotong(c); sasaran().foto = c.toDataURL('image/jpeg', .86); F = null; usaiFoto(); gambarFoto(); },
  /* angka kredit */
  ajukan() { if (!S.bukti.length) return; S.pak = [...(S.pak || []), ...S.bukti]; S.bukti = []; hitung('ajukan'); simpan(); kabar('Bukti kerja diterima tim penilai. Hasilnya di laporan akhir pekan.'); $('#dlg').open ? tutup() : segar(); },
  lengkap() { if (!pakai(1)) return; for (const b of S.bukti) b.ok = true; simpan(); segar(); kabar('Semua bukti lengkap dan siap diajukan.'); },
  /* bawahan */
  bina(i) { if (!pakai(1)) return; hitung('bina'); const t = S.tim[i]; t.kom = batas(t.kom + 6); t.sem = batas(t.sem + 4); tambahAK(1, 'Pembinaan bawahan'); simpan(); segar(); kabar(`${t.n} belajar banyak hari ini. Kemampuan +6.`); },
  puji(i) { const t = S.tim[i]; S.agenda['puji' + i] = 1; t.sem = batas(t.sem + 8); simpan(); segar(); kabar(`${t.n} pulang sambil bersiul. Semangat +8.`); },
  paraf(i, y) { const x = S.paraf[i], ok = PARAF[x.i][2] === +y; x.h = ok; if (ok) hitung('paraf', 1, 0, 1); kinerja(ok ? 1 : -2.5); if (ok) tambahAK(.7, 'Pemeriksaan konsep'); else if (+y) lalai(.5, `Menyetujui konsep bermasalah: ${kecil(PARAF[x.i][0])}`); simpan(); segar(); },
  /* pekerjaan harian staf */
  berkas() { if (!pakaiAgenda('berkas', 1)) return; hitung('berkas'); D = {jd: 'Periksa berkas permohonan', ak: 3, n: 0, bn: 0, q: acak(BERKAS).slice(0, 4).map(b => [b[0], ['Kembalikan untuk dilengkapi', 'Lengkap, teruskan'], b[1], b[2]])}; simpan(); kk(); },
  suratin() { if (!pakaiAgenda('suratin', 1)) return; hitung('suratin'); D = {jd: 'Sortir surat masuk', ak: 3, n: 0, bn: 0, q: acak(SURATIN).slice(0, 5).map(b => [b[0], ['Mendesak, naikkan ke atasan sekarang', 'Kerjakan sesuai jadwal', 'Arsipkan'], b[1], b[2]])}; simpan(); kk(); },
  kkj(i) { D.jw = +i; if (+i === D.q[D.n][2]) D.bn++; kk(); }, kkl() { D.n++; D.jw = undefined; kk(); },
  postaf(i) { const {g, p} = D, x = p[1][i], b = x[1], a = tambahAK([0, 2, 4][b], g.n); ubah(g.k, b * 1.5); citra([-2, 1, 2][b]); kinerja([-3, 1, 3][b]); S.st.rapat++; hitung('gabung', 1, 0, b * 3); if (b) dukung(g.k, 2); catat(`Bertugas di kegiatan ${kecil(g.n)}.`, b ? 'baik' : 'buruk'); simpan(); D = null; hasilKeg(g.n, x[2], b + (b ? 1 : 0), [['+' + angka(b * 1.5), BID[g.k].n], ...akKotak(a)]); },
  /* koordinasi lanjutan */
  tlanjut() { dialog(kepalaD('', 'Koordinasi lanjutan', 'Masalah yang belum tuntas benar') + `<div class="db"><div class="plh">${S.tl.map(x => `<button data-a="ktl:${x.u}">${esc(KD[x.id].t)}<br><span class="kcl">Kel. ${esc(x.kel)} · ${x.b} bintang · sisa ${Math.max(0, x.tg - S.pekan)} pekan</span></button>`).join('')}</div></div>`); },
  ktl(u) { const x = S.tl.find(y => y.u === +u); if (!x) return; const d = KD[x.id], bk = acak([0, 1]); D = {x, o: acak([bk[0], ...acak([2, 3]).slice(0, 2), ...acak([4, 5, 6]).slice(0, 2)])}; kota?.kelurahan(x.kel); dialog(kepalaD('', esc(d.t), `${cap(d.k)} · Kel. ${esc(x.kel)}`, 'tlanjut', BID[d.k].c) + `<div class="db"><p>Pekerjaan utama sudah jalan, tetapi bagian ${mitra(x).filter(o => o !== S.opd).map(o => O[o].s).join(', ') || 'kantor lain'} belum selesai. Bagaimana Anda menagihnya?</p><div class="plh">${D.o.map(i => `<button data-a="tlpil:${i}">${KANAL[i][0]}</button>`).join('')}</div><p class="kcl">Memakai 1 hari kerja.</p></div>`); },
  tlpil(i) { if (!pakai(1)) return; const {x} = D, d = KD[x.id], [, m, t] = KANAL[i], a = m ? tambahAK(m * 1.6, 'Koordinasi lanjutan') : 0; ubah(d.k, m * d.s * .5); kinerja([-1, 1, 3][m]); if (m) S.tl = S.tl.filter(y => y !== x); if (m === 2) S.st.bintang += 3 - x.b; for (const o of mitra(x)) if (o !== S.opd) hub(o, [-4, 0, 4][m]); catat(`Koordinasi lanjutan “${d.t}”: ${['gagal', 'cukup', 'tuntas'][m]}.`, m ? 'baik' : 'buruk'); simpan(); D = null; hasilKeg(['Belum ada kemajuan', 'Bergerak pelan', 'Tuntas sampai akhir'][m], t, m ? m + 1 : 0, [[Math.round(S.kota[d.k]), BID[d.k].n], ...akKotak(a)]); },
  konsul() { const k = S.kasus.filter(k => milikku(k) && !k.disp && !k.tinjau).sort((a, b) => a.tg - b.tg)[0]; if (!pakaiAgenda('konsul', 1)) return; hitung('konsul'); S.kom = batas(S.kom + 2); kinerja(1); const [n, j] = atasan(); let t = 'Kerjaanmu sudah rapi. Pulang tepat waktu juga bagian dari kinerja.'; if (k) { k.tinjau = 1; coret(k); const m = mitra(k).filter(o => o !== S.opd).map(o => O[o].s); t = `Soal “${KD[k.id].t}” di ${k.kel}, ${m.length ? 'jangan sendirian. Libatkan ' + m.join(', ') : 'itu cukup ditangani kantor kita'}. Beberapa cara yang keliru sudah saya coret.`; } simpan(); dialog(kepalaD(mukaAtasan(), esc(n), esc(j)) + `<div class="db"><p class="ucap">“${esc(t)}”</p><p class="tg">Kompetensi +2</p><div class="brs">${k ? `<button class="btn u" data-a="kasus:${k.u}">Buka masalahnya</button>` : ''}<button class="btn" data-a="tutup">Selesai</button></div></div>`); },
  studi() { if ((S.studiP ?? -99) > S.pekan - 10 || !pakai(3)) return; S.studiP = S.pekan; const k = Object.entries(S.kota).sort((a, b) => a[1] - b[1])[0][0], kt = pilih(KOTA); ubah(k, 4); S.kom = batas(S.kom + 4); const a = tambahAK(4, 'Studi banding'); simpan(); hasilKeg('Studi banding ke ' + kt.n, `Anda pulang membawa catatan soal ${BID[k].n.toLowerCase()}, bukan hanya oleh-oleh. Dua cara langsung dipakai pekan ini.`, null, [['+4', BID[k].n], ['+4', 'kompetensi'], ...akKotak(a)]); },
  wedang() { if (!pakaiAgenda('wedang', 1)) return; hitung('wedang'); S.stres = batas(S.stres - 21); const o = pilih(OPD.filter(o => o.id !== S.opd)).id; hub(o, 6); for (const t of S.tim) t.sem = batas(t.sem + 6); simpan(); hasilKeg('Wedangan bersama rekan', pilih(WEDANGAN), null, [[Math.round(S.stres), 'stres'], ['+6', 'hubungan ' + O[o].s]]); },
  cuti() { if ((S.cutiP ?? -99) > S.pekan - 8 || !pakai(3)) return; S.cutiP = S.pekan; S.stres = batas(S.stres - 55); simpan(); hasilKeg('Cuti', pilih(LIBUR), null, [[Math.round(S.stres), 'stres']]); },
  /* rembuk warga */
  rembuk() { D = {r: acak([...REMBUK.keys()]).slice(0, 7), pil: new Set()}; gambarRembuk(); },
  rpil(i) { i = +i; D.pil.has(i) ? D.pil.delete(i) : D.pil.add(i); const y = $('#dlg').scrollTop; gambarRembuk(); $('#dlg').scrollTop = y; },
  rputus() { if (!pakaiAgenda('rembuk', 1)) return; let mx = 0; const r = D.r; for (let m = 1; m < 1 << r.length; m++) { let b = 0, v = 0; r.forEach((i, n) => { if (m >> n & 1) { b += REMBUK[i][1]; v += REMBUK[i][2]; } }); if (b <= 100) mx = Math.max(mx, v); } const pl = [...D.pil], v = pl.reduce((a, i) => a + REMBUK[i][2], 0), f = v / mx, b = f > .93 ? 3 : f > .75 ? 2 : 1; S.rembukP = S.pekan; for (const i of pl) ubah(REMBUK[i][3], REMBUK[i][2] * .35); citra(b * 2.5); kinerja(b * 2 - 1); const a = tambahAK(b * 3, 'Rembuk dana kelurahan'); catat('Menetapkan hasil rembuk dana kelurahan.', 'baik'); simpan(); D = null; hasilKeg('Hasil rembuk warga', b === 3 ? 'Hampir semua warga mengangguk. Yang tidak setuju pun ikut membawa kue.' : b === 2 ? 'Sebagian besar warga setuju, beberapa masih menghitung ulang di papan.' : 'Dananya habis, tetapi kebutuhan yang paling banyak didukung malah tertinggal.', b, [[Math.round(f * 100) + '%', 'dari manfaat terbaik'], ['+' + angka(b * 2.5), 'kepercayaan warga'], ...akKotak(a)]); },
  /* adu mulut */
  duel() { D = {p: acak(LAWAN).slice(0, 4)}; dialog(kepalaD('', 'Ngajak berantem', 'Pilih lawan. Adu mulut memakai 1 hari kerja.') + `<div class="db"><div class="plh">${D.p.map((l, i) => `<button data-a="kduel:${i}">${l[0]}<br><span class="kcl">${l[1]}</span></button>`).join('')}</div></div>`); },
  kduel(i) { const l = D.p[i]; if (!pakaiAgenda('duel', 1)) return; D = {l, nm: pilih(NAMA_D) + ' ' + pilih(NAMA_B), emo: 85, wib: 70, bb: 1, gb: 0, sk: pilih(Object.keys(SIKAP))}; simpan(); gambarDuel(); },
  jurus(j) {
    const x = D; if (!x || x.usai) return;
    if (j === 'tonjok') { S.stres = batas(S.stres - 5); citra(-15); S.int = batas(S.int - 20); kinerja(-10); lalai(3, 'Berkelahi di jam kerja'); catat('Berkelahi di jam kerja.', 'buruk'); return usaiDuel('Anda kalah oleh rekaman ponsel', 'Dua detik memukul, dua pekan menulis berita acara. Kejadian ini masuk catatan disiplin.', 0); }
    if (j === 'ngopi') { if (x.emo <= 50) { S.stres = batas(S.stres - 18); hub(pilih(OPD).id, 8); citra(1); hitung('baikan', 1, 0, 5); return usaiDuel('Baikan di warung kopi', 'Ternyata kalian sama-sama kesal pada mesin fotokopi. Hubungan dengan salah satu dinas ikut membaik.', 1); } x.wib = batas(x.wib - 10); x.kata = 'Lawan masih panas. “Ngopi? Selesaikan dulu ini!”'; }
    else { const J = JURUS[j], [e, w] = J[1][x.sk], f = x.lalu === j ? .5 : 1; x.emo = batas(x.emo - e * f); x.wib = batas(x.wib - w); x.kata = J[2]; if (j === 'gebrak') x.gb++; x.lalu = j; }
    x.bb++; x.sk = pilih(Object.keys(SIKAP).filter(k => k !== x.sk));
    if (x.emo <= 0) { S.stres = batas(S.stres - 24); citra(x.gb > 1 ? -2 : 2); kinerja(1); if (x.gb > 1) lalai(.5, 'Keributan di kantor'); catat('Menang adu mulut.', 'baik'); return usaiDuel('Lawan kehabisan kata', x.gb > 1 ? 'Anda menang, mejanya kalah. Bagian rumah tangga mencatat kerusakannya.' : 'Lawan menunduk, lalu mengirim permintaan maaf berisi tiga stiker.', 1); }
    if (x.wib <= 0) { S.stres = batas(S.stres + 10); citra(-2); return usaiDuel('Wibawa Anda habis', 'Anda salah menyebut nama sendiri di kalimat terakhir. Satu lorong menahan tawa.', 0); }
    gambarDuel();
  },
});

Object.assign(AKSI, {
  kejadian() { if (!S.kj) return tutup(); S.kj.buka = 0; const e = isiKj(); D = null; dialog(kepalaD(wajah(S.kj.n, e.u === 'p' ? 'asn' : 'warga', {rasa: e.r}), esc(e.n), S.kj.j === 'S' ? 'Kel. ' + esc(S.kj.kel) : 'Sehari-hari') + `<div class="db"><p class="ucap krs">${teksKj(e.q)}</p><p class="tb">Apa yang Anda lakukan?</p><div class="plh">${S.kj.ur.map(i => `<button data-a="pilkj:${i}">${esc(e.p[i][0])}</button>`).join('')}</div></div>`); },
  pilkj(i) { if (!S.kj) return tutup(); const e = isiKj(), p = e.p[+i], v = p[2], buruk = (v.i || 0) <= -10, isi = pengaruh(v), jl = (v.c || 0) + (v.k || 0) + (v.i || 0) + (v.t || 0) + (v.h || 0) - (v.s || 0) / 3; if (buruk) lalai(1, e.n); catat(`${e.n}: ${kecil(p[0])}.`, buruk ? 'buruk' : ''); S.kj = null; hitung('kejadian', 1, 0, jl > 0 ? 4 : 1); simpan(); hasilKeg(esc(e.n), esc(p[1]), null, isi, buruk ? '<p>Pilihan ini masuk catatan lalai karena melanggar integritas.</p>' : ''); },
  tukarpoin(k) {
    const x = TUKAR.find(y => y[0] === k); if (S.dana < x[3] || S.agenda['tk' + k]) return; if (k === 'tim' && S.hari > 4) return; S.dana -= x[3]; S.agenda['tk' + k] = 1;
    if (k === 'kopi') S.stres = batas(S.stres - 25); if (k === 'ahli') S.siap = 1; if (k === 'kursus') S.kom = batas(S.kom + 5); if (k === 'tim') S.hari++; if (k === 'pameran') citra(5);
    cekMisi(); simpan(); const y = $('#isi').scrollTop; segar(); $('#isi').scrollTop = y; kabar(`${x[1]}: ${kecil(x[2])}.`);
  },
  rapor() { const r = isiRapor(), th = S.rapor && (S.pekan - 24) % 48 === 0; dialog(kepalaD(mukaku(), S.tamat ? 'Rapor akhir' : th ? 'Rapor tahunan' : 'Rapor sementara', `${esc(S.nama)}, ${esc(r.jab)}`) + `<div class="db"><div class="rpr"><b>${r.hr}</b><span>Nilai ${r.nl}<br>${r.tk}</span></div><p class="ucap">${KATAR[r.hr]}</p><div>${bar('Kepuasan', r.p)}${bar('Kepercayaan', r.ci)}${bar('Kinerja', r.kin)}${bar('Integritas', r.int)}</div><div class="lapor"><div><b>${angka(r.pp)}</b>poin pengabdian</div><div><b>${r.ks}</b>masalah selesai</div><div><b>${r.len}</b>lencana</div><div><b>${r.w}</b>pekan bertugas</div></div><p class="kcl">Kepuasan warga saat Anda mulai bertugas: ${S.awalKota}.</p><div class="brs"><button class="btn u" data-a="salinrapor">Salin hasil untuk dibagikan</button><button class="btn" data-a="tutup">Tutup</button></div></div>`); },
  async salinrapor() { const t = teksRapor(isiRapor()); try { await navigator.clipboard.writeText(t); kabar('Hasil rapor tersalin. Tempel di pesan Anda.'); } catch { const a = document.createElement('textarea'); a.value = t; a.rows = 7; a.readOnly = true; a.className = 'sln'; a.setAttribute('aria-label', 'Teks rapor'); $('#dlg .db').append(a); a.focus(); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} kabar(ok ? 'Hasil rapor tersalin. Tempel di pesan Anda.' : 'Salin teks di bagian bawah.'); } },
});

addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [f, ...a] = b.dataset.a.split(':'); AKSI[f]?.(...a); });
addEventListener('input', e => { const t = e.target; if (t.id === 'cari') { const q = t.value.toLowerCase().trim(); for (const b of document.querySelectorAll('[data-cr]')) b.hidden = !b.dataset.cr.includes(q); for (const g of document.querySelectorAll('.gr')) g.hidden = !g.querySelector('[data-cr]:not([hidden])'); } if (t.id === 'nama') W.nama = t.value; if (t.id === 'zoom' && F) { F.z = +t.value; gambarPotong(); } if (t.dataset.pos) t.parentElement.firstChild.textContent = t.parentElement.firstChild.textContent.replace(/: \d+/, ': ' + t.value); });
addEventListener('change', e => { const t = e.target; if (t.id === 'opd') { W.opd = t.value; W.kl = null; return atur(1); } if (t.id === 'kl') { W.kl = t.value; return; } if (t.id === 'berkas') return bacaFoto(t.files[0]); const p = e.target.dataset?.pos; if (!p) return; const a = S.apbd, v = +e.target.value; if (p === 'peg' || p === 'def') a[p] = v; else a.pos[p] = v; simpan(); const y = $('#isi').scrollTop; segar(); $('#isi').scrollTop = y; document.querySelector(`[data-pos="${p}"]`)?.focus({preventScroll: true}); });

/* ---------- halaman muka ---------- */
const PERAN = [['wali', 'Wali Kota', 'Memutuskan, memanggil pejabat, rapat, misi, kerja sama, dan APBD'], ['wakil', 'Wakil Wali Kota', 'Mengoordinasikan dan mengevaluasi perangkat daerah'], ['kasi', 'Kepala Seksi Kelurahan', 'Memimpin satu seksi dan turun langsung ke warga', '', 1], ['lurah', 'Lurah', 'Memimpin satu kelurahan pilihan Anda', '', 2], ['camat', 'Camat', 'Menangani masalah di satu kecamatan', '', 3], ['prokompim', 'Kabag Prokompim', 'Mengatur jadwal Wali Kota', 'prokompim', 3], ['kadis', 'Kepala dinas atau badan', 'Memimpin satu perangkat daerah pilihan Anda', '', 4], ['bkpsdm', 'Kepala BKPSDM', 'Merekrut, memutasi, dan mengisi jabatan', 'bkpsdm', 4], ['sekda', 'Sekretaris Daerah', 'Memimpin ASN dan menyusun anggaran', 'setda', 5]];
let W = {m: 'asn', nama: '', r: 'lurah', opd: 'dishub', sek: 'S1', kl: null, si: 'pem', foto: '', jk: '', benih: ''};
function cadangan() { try { return JSON.parse(localStorage.getItem('simpemkot')); } catch { return null; } }
// Karakter lama disimpan di perangkat ini, paling banyak empat.
const arsip = () => { try { return JSON.parse(localStorage.getItem('simpemkot-lama')) || []; } catch { return []; } };
function arsipkan(s, buang) { const l = arsip().filter(x => x.no !== s?.no && x.no !== buang); if (s) l.unshift({...s, no: s.no || Date.now()}); try { localStorage.setItem('simpemkot-lama', JSON.stringify(l.slice(0, 4))); } catch {} }
function denganS(c, f) { const s = S; S = c; try { return f(); } finally { S = s; } }
function muka() {
  const c = cadangan(), kartu = (a, j, k, t, m) => `<button class="krt ${k}" data-a="${a}">${m}<span><b>${j}</b><small>${t}</small></span></button>`, lama = arsip().filter(x => x.no !== c?.no);
  $('#awal').className = 'depan'; $('#awalisi').innerHTML = `${SUARA.tombol()}<div class="jdl">${logo("pemkot", 96)}<div><h1>Simulator Pemkot Surakarta</h1><p>Jalani hari kerja di Balaikota, kecamatan, dan 54 kelurahan. Warga menunggu keputusan Anda.</p></div></div>
  <div class="rak"><div class="kartu">${c?.v ? kartu('lanjut', 'Lanjutkan ' + esc(c.nama), 'ljt', denganS(c, () => esc(jabatan()) + '<br>' + kapan(c.pekan)), denganS(c, () => mukaku())) : ''}
  ${kartu('siapkan:asn', 'Mulai sebagai staf', 'kng', 'Telaah masalah, urus berkas, lalu naik jabatan', wajah('Wulan Kusuma', 'asn', {lat: 'oranye', baju: 'khaki'}))}${kartu('siapkan:jabat', 'Mulai sebagai pejabat', 'mrh', 'Kepala seksi, lurah, camat, sampai Sekda', wajah('Agung Wijaya', 'asn', {lat: 'hijau', baju: 'khaki'}))}${kartu('siapkan:kota', 'Pimpin kota', 'hjo', 'Wali Kota atau Wakil Wali Kota', wajah('Bagus Santoso', 'pim'))}</div>
  ${lama.length ? `<div class="lama"><span>Karakter lain</span>${lama.map(x => `<button data-a="ambil:${x.no}">${denganS(x, () => mukaku())}<span>${esc(x.nama)}<small>${denganS(x, () => esc(jabatan()))}</small></span></button>`).join('')}</div>` : ''}
  <div class="bwh"><p class="kaki">Tim Humas Satpol PP Kota Surakarta. Permainan simulasi, bukan kanal aduan resmi. Semua tokoh dan fraksi fiktif. Permainan tersimpan di perangkat ini.</p><button data-a="ptoggle">${petaRingan() ? 'Pakai peta 3D' : 'Pakai peta ringan'}</button></div></div>`;
}
// Penampilan karakter yang sedang disiapkan mengikuti kantor pilihannya
const calon = () => ({...W, r: W.m === 'kota' ? W.r : 'asn', jen: W.m === 'jabat' ? PERAN.find(p => p[0] === W.r)[4] : 0, opd: W.m === 'jabat' && (W.r === 'lurah' || W.r === 'kasi') ? 'kec-jebres' : W.opd});
function atur(tetap) {
  if (!W.nama) W.nama = pilih(NAMA_D) + ' ' + pilih(NAMA_B); const asn = W.m === 'asn', isi = $('#awalisi'), y = tetap ? isi.scrollTop : 0, p = PERAN.filter(x => W.m === 'kota' ? !x[4] : x[4]);
  const ops = asn ? OPD : W.m === 'kota' ? null : W.r === 'camat' ? OPD.filter(o => o.kec) : W.r === 'kadis' ? OPD.filter(o => maksJen(o.id) === 4 && o.id !== 'setda') : null; if (ops && !ops.some(o => o.id === W.opd)) W.opd = ops[0].id;
  const keL = W.m === 'jabat' && (W.r === 'lurah' || W.r === 'kasi'), kec = asn && O[W.opd].kec, daftar = Object.keys(KEL).filter(n => keL || KEL[n] === kec).sort(); if ((keL || kec) && !daftar.includes(W.kl)) W.kl = daftar[0];
  const opt = n => `<option ${n === W.kl ? 'selected' : ''}>${esc(n)}</option>`;
  $('#awal').className = 'siap'; isi.innerHTML = `<div><button class="btn" data-a="muka">${PANAH} Kembali</button></div><h2>${asn ? 'Mulai sebagai staf' : W.m === 'kota' ? 'Pimpin kota' : 'Mulai sebagai pejabat'}</h2>
  <div class="diri"><button data-a="foto" class="bft" aria-label="Ganti foto atau wajah">${mukaDari(calon(), W.m === 'kota' ? 'pim' : 'asn')}<span>Ganti foto</span></button><div><label class="f" for="nama">Nama karakter<input type="text" id="nama" maxlength="28" value="${esc(W.nama)}" autocomplete="off"></label><button class="btn" data-a="acaknama">Acak nama</button></div></div>
  ${asn ? `<h3>Pendidikan</h3><div class="dft tiga">${[['S1', 'S1', 'Penata Muda, III/a'], ['D3', 'D3', 'Pengatur, II/c'], ['SMA', 'SMA', 'Pengatur Muda, II/a']].map(x => `<button class="itm" data-a="sek:${x[0]}" aria-pressed="${W.sek === x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div>` : `<h3>Jabatan</h3><div class="dft dua">${p.map(x => `<button class="itm" data-a="peran:${x[0]}" aria-pressed="${W.r === x[0]}"><b>${x[1]}</b><span>${x[2]}</span></button>`).join('')}</div>`}
  ${ops ? `<label class="f" for="opd">${asn ? 'Penempatan pertama' : 'Perangkat daerah'}<select id="opd">${ops.map(o => `<option value="${o.id}" ${o.id === W.opd ? 'selected' : ''}>${esc(o.n)}</option>`).join('')}</select></label><div class="kpl">${logo(W.opd, 56)}<p class="kcl">${esc(O[W.opd].n)}</p></div>` : ''}
  ${keL || kec ? `<label class="f" for="kl">Kelurahan<select id="kl">${keL ? [...new Set(Object.values(KEL))].sort().map(k => `<optgroup label="Kecamatan ${k}">${daftar.filter(n => KEL[n] === k).map(opt).join('')}</optgroup>`).join('') : daftar.map(opt).join('')}</select></label>` : ''}
  ${kec || (keL && W.r === 'kasi') ? `<p class="tb">Seksi</p><div class="chp">${Object.entries(SEKSI).map(([k, x]) => `<button data-a="pilihsi:${k}" aria-pressed="${W.si === k}">${x.s}</button>`).join('')}</div><p class="kcl">${SEKSI[W.si].n}</p>` : ''}
  <button class="btn k bsr2" data-a="tugas" id="tugas">Mulai bertugas</button>`; isi.scrollTop = y;
}
/* Peta penuh memakai 3D. Peta ringan memakai gambar datar, tanpa mengunduh model dan bangunan. Pilihan disimpan per perangkat. */
let nomorPeta = 0;
const petaRingan = () => { let p = ''; try { p = localStorage.getItem('simpemkot-peta'); } catch {} return p ? p === 'ringan' : !!navigator.connection?.saveData || (navigator.deviceMemory || 8) <= 3; };
function pilihPeta(p) { try { localStorage.setItem('simpemkot-peta', p); } catch {} muatPeta(); }
async function muatPeta(gagal) {
  const no = ++nomorPeta, rg = gagal || petaRingan(); kota?.buang(); kota = null; window.KOTA3D = null; document.body.classList.toggle('ringan', rg); $('#muat').hidden = false; $('#muat span').textContent = 'Memuat kota'; $('#muat .btn').hidden = rg; if (awal() && $('#awal').className === 'depan') muka();
  try {
    const m = await import(rg ? './petaringan.js' : './kota3d.js'); if (no !== nomorPeta) return;
    const k = await m.bukaKota($('#peta'), {batal: () => no !== nomorPeta, maju(p, t) { if (no !== nomorPeta) return; $('#muat b').style.width = p * 100 + '%'; if (t) $('#muat span').textContent = t; }, klik(n) { if (S && !awal()) { kota.kelurahan(n); const k = S.kasus.filter(x => x.kel === n); kabar(`Kelurahan ${n}, Kecamatan ${KEL[n]}. ${k.length ? k.length + ' masalah berjalan.' : 'Tidak ada masalah baru.'}`); } }, pin(u) { bukaKasus(u); }});
    if (no !== nomorPeta) return k.buang(); kota = k; window.KOTA3D = k; $('#muat').hidden = true; if (awal()) posisiAwal(); else { k.geser(0); k.kota(0); segar(); }
  } catch (e) { if (no !== nomorPeta) return; console.error('Peta', e); if (!rg) { muatPeta(true); return kabar('Peta 3D tidak bisa dibuka di perangkat ini. Memakai peta ringan.'); } $('#muat span').textContent = 'Peta gagal dimuat. Permainan tetap bisa dijalankan.'; }
}
function posisiAwal() { if (!kota) return; kota.pilih(null); kota.geser(innerWidth > 820 ? -.16 : 0, innerWidth > 820 ? .1 : .2); kota.depan(); kota.putar(true); }

/* ---------- jalan ---------- */
document.body.classList.add('awal'); $('#srp').innerHTML = SUARA.tombol();
const ambilKel = async () => {
  for (let i = 0; i < 4; i++) { try { const r = await fetch('map3d.json'); if (r.ok) { for (const k of (await r.json()).kel) KEL[k.n] = k.k; return true; } } catch {} await new Promise(t => setTimeout(t, 800 * (i + 1))); }
};
const cekSiap = ambilKel();
async function buka(d) {
  if (!await cekSiap) { $('#muat span').textContent = 'Sambungan internet terputus. Periksa sinyal, lalu muat ulang halaman.'; return; }
  muka(); let main = 0; try { main = sessionStorage.getItem('main'); } catch {}
  const s = d?.S || (main && cadangan()); if (s?.v) { S = s; masuk(); }
  muatPeta();
}
const asliMasuk = masuk; masuk = function () { try { sessionStorage.setItem('main', 1); } catch {} asliMasuk(); };
window.claude?.hot?.snapshot?.(() => ({S: document.body.classList.contains('awal') ? null : S}));
window.claude?.hot?.ready ? window.claude.hot.ready(buka) : buka(window.claude?.hot?.data);
// Simpanan awan pribadi: permainan yang sama bisa dilanjutkan di perangkat lain
(async () => { try { const u = await window.claude?.use?.('user'), db = await window.claude?.use?.('db'); const id = await u?.id(); if (!db || !id) return; const r = db.doc(`data/users/${id}/simpan`), s = await r.get(); const x = s.exists ? s.data() : null; awan = {set: v => r.set(v)}; const l = cadangan(); if (x?.isi && (!l || x.pada > (l.simpan || 0)) && !S) { localStorage.setItem('simpemkot', x.isi); if (document.body.classList.contains('awal') && $('#awalisi h1')) muka(); } } catch (e) { console.warn('Simpanan awan', e?.message); } })();
