// Susunan jabatan di bawah pimpinan perangkat daerah.
// Sumber: Perwali 12/2023 (dinas), 13/2023 (badan), 14/2023 (setda dan setwan), 43/2021 (inspektorat).
// sek = subbagian di sekretariat. b = bidang: [nama singkat, [seksi atau subbidang, singkatannya]...]. Urutan b mengikuti O[id].b.
const AU = ['Administrasi dan Umum', 'Administrasi dan Umum'], PP = ['Perencanaan dan Penganggaran', 'Perencanaan'], KO = ['Kepegawaian dan Organisasi', 'Kepegawaian'], AKO = ['Administrasi, Kepegawaian dan Organisasi', 'Kepegawaian'], PK = ['Perencanaan dan Keuangan', 'Keuangan'], UK = ['Umum dan Kepegawaian', 'Umum'];
const SOTK = {
 setda: {asisten: 1, b: [['Tata Pemerintahan', ['Administrasi Kewilayahan']], ['Kesejahteraan Rakyat', ['Kesejahteraan Sosial dan Masyarakat', 'Kesejahteraan Sosial']], ['Hukum', ['Dokumentasi dan Informasi Hukum', 'Dokumentasi Hukum']], ['Perekonomian dan Sumber Daya Alam', ['Pengembangan Sumber Daya Alam', 'Sumber Daya Alam']], ['Administrasi Pembangunan', ['Evaluasi dan Pelaporan']], ['Pengadaan Barang dan Jasa', ['Pengelolaan Layanan Pengadaan Secara Elektronik', 'Layanan Pengadaan Elektronik']], ['Umum', ['Administrasi dan Perlengkapan']], ['Organisasi', ['Kinerja dan Reformasi Birokrasi', 'Kinerja dan RB']]]},
 setwan: {bagian: 1, b: [['Persidangan'], ['Penganggaran dan Pengawasan'], ['Umum dan Keuangan', ['Administrasi, Perencanaan dan Keuangan', 'Keuangan']]]},
 prokompim: {bagian: 1, b: [['Prokompim', ['Protokol dan Rumah Tangga', 'Protokol']]]},
 inspektorat: {irban: 1, sek: [['Administrasi Umum dan Keuangan', 'Umum dan Keuangan'], ['Analisis dan Evaluasi', 'Analisis dan Evaluasi']], b: [['I'], ['II'], ['III'], ['IV'], ['Khusus']]},
 disdik: {sek: [AU], b: [['Pendidikan SD', ['Manajemen dan Peningkatan Mutu Sekolah Dasar', 'Mutu SD'], ['Pendidik dan Tenaga Kependidikan Sekolah Dasar', 'Guru SD']], ['Pendidikan SMP', ['Manajemen dan Peningkatan Mutu Sekolah Menengah Pertama', 'Mutu SMP'], ['Pendidik dan Tenaga Kependidikan Sekolah Menengah Pertama', 'Guru SMP']], ['PAUD dan Nonformal', ['Pendidikan Anak Usia Dini', 'PAUD'], ['Pendidikan Nonformal']], ['Pengembangan Pendidikan', ['Pengembangan Kurikulum dan Pengendalian Perizinan', 'Kurikulum'], ['Pemerataan Pendidik dan Tenaga Kependidikan', 'Pemerataan Guru']]]},
 dinkes: {sek: [AU, PP], b: [['Kesehatan Masyarakat'], ['Pengendalian Penyakit'], ['Pelayanan Kesehatan'], ['Sumber Daya Kesehatan']]},
 dpupr: {sek: [AKO, PK], b: [['Bina Marga'], ['Sumber Daya Air'], ['Cipta Karya'], ['Penataan Ruang']]},
 perkim: {sek: [AU, PP], b: [['Perumahan'], ['Kawasan Permukiman'], ['Pertanahan']]},
 dinsos: {sek: [AU], b: [['Pemberdayaan Sosial'], ['Rehabilitasi Sosial'], ['Perlindungan dan Jaminan Sosial']]},
 satpol: {sek: [AU, PP, KO], b: [['Trantibum', ['Pencegahan Gangguan Ketenteraman dan Ketertiban Umum', 'Pencegahan'], ['Penindakan Gangguan Ketenteraman dan Ketertiban Umum', 'Penindakan']], ['Penegakan Perda', ['Pengawasan dan Penanganan Pelanggaran Perda dan/atau Perkada', 'Pengawasan Perda'], ['Pembinaan Penyidik Pegawai Negeri Sipil', 'Pembinaan PPNS']], ['Pelindungan Masyarakat', ['Peningkatan Kapasitas SDM Satpol PP dan Satlinmas', 'Kapasitas SDM'], ['Pemberdayaan Pelindungan Masyarakat', 'Pemberdayaan Linmas']]]},
 damkar: {sek: [AKO, PK], b: [['Penyelamatan dan Penanganan Kebakaran', ['Pencegahan, Pengendalian, Pemadaman, Penyelamatan, dan Penanganan Bahan Berbahaya dan Beracun Kebakaran', 'Pemadaman dan Penyelamatan'], ['Sarana dan Prasarana Pencegahan dan Penanggulangan Kebakaran', 'Sarana dan Prasarana']], ['Inspeksi dan Pemberdayaan', ['Inspeksi Peralatan Proteksi Kebakaran', 'Inspeksi Proteksi'], ['Pemberdayaan Masyarakat dalam Pencegahan Kebakaran', 'Pemberdayaan Masyarakat']]]},
 dp3a: {sek: [AU], b: [['Pelindungan Perempuan'], ['Pelindungan Anak'], ['Pengendalian Penduduk'], ['Keluarga Berencana'], ['Kesejahteraan Keluarga']]},
 dkpp: {sek: [AU], b: [['Ketahanan Pangan'], ['Pertanian dan Perikanan'], ['Veteriner']]},
 dlh: {sek: [AU, PP], b: [['Tata Kelola Lingkungan'], ['Sampah dan Limbah B3'], ['Pengendalian Lingkungan']]},
 dukcapil: {sek: [UK, PK], b: [['Pendaftaran Penduduk'], ['Pencatatan Sipil'], ['Informasi Kependudukan']]},
 dishub: {sek: [AU, PP, KO], b: [['Lalu Lintas', ['Manajemen dan Rekayasa Lalu Lintas', 'Rekayasa Lalu Lintas'], ['Pusat Pengendalian dan Pengembangan', 'Pusat Pengendalian']], ['Angkutan', ['Pengembangan Angkutan'], ['Pengendalian dan Pengawasan Angkutan', 'Pengawasan Angkutan']], ['Pengujian Kendaraan', ['Teknik Kendaraan dan Perbengkelan', 'Teknik Kendaraan'], ['Pengujian Kendaraan']]]},
 diskominfo: {sek: [AU], b: [['Teknologi dan Informatika'], ['Komunikasi Publik'], ['Statistik']]},
 dinkop: {sek: [AU, PP], b: [['Koperasi'], ['UMKM'], ['Perindustrian']]},
 disnaker: {sek: [AKO, PK], b: [['Produktivitas Tenaga Kerja'], ['Hubungan Industrial']]},
 dpmptsp: {sek: [AU], b: []},
 dispora: {sek: [AU], b: [['Kepemudaan'], ['Olahraga Prestasi'], ['Sarana Olahraga']]},
 dispersip: {sek: [AU], b: [['Perpustakaan'], ['Penyelamatan Arsip'], ['Pengelolaan Arsip']]},
 disdag: {sek: [AU, PP], b: [['Ekspor dan Pemasaran'], ['Sarana Perdagangan'], ['Pengembangan Perdagangan']]},
 disbudpar: {sek: [AU], b: [['Seni dan Budaya'], ['Cagar Budaya'], ['Destinasi Wisata'], ['Ekonomi Kreatif']]},
 bappeda: {sek: [AU, PP], b: [['Perencanaan dan Evaluasi'], ['Infrastruktur'], ['Pembangunan Manusia'], ['Perekonomian']]},
 brida: {sek: [AKO], b: [['Riset'], ['Inovasi']]},
 bapenda: {sek: [AKO], sub: 1, b: [['Pendataan', ['Pengembangan Potensi Pendapatan', 'Potensi Pendapatan'], ['Pendaftaran, Pendataan dan Sistem Informasi', 'Pendataan Pajak']], ['Penetapan', ['Perhitungan dan Penetapan'], ['Dokumentasi dan Pelaporan']], ['Penagihan', ['Penagihan dan Keberatan'], ['Pemeriksaan dan Pengawasan']]]},
 bpkad: {sek: [AKO], sub: 1, b: [['Anggaran', ['Perencanaan Anggaran'], ['Pengelolaan Sistem Informasi Keuangan Daerah', 'Sistem Keuangan']], ['Perbendaharaan', ['Perbendaharaan'], ['Akuntansi']], ['Aset', ['Penatalaksanaan Barang Milik Daerah', 'Penatalaksanaan Aset'], ['Penilaian dan Pengawasan Barang Milik Daerah', 'Pengawasan Aset']]]},
 bkpsdm: {sek: [AU, PP], b: [['Pengadaan dan Informasi'], ['Mutasi dan Promosi'], ['Penilaian Kinerja'], ['Pengembangan SDM']]},
 kesbangpol: {sek: [AKO], b: [['Kesatuan Bangsa'], ['Politik dan Ormas']]},
 bpbd: {pel: 1, seksi: ['Pencegahan dan Kesiapsiagaan', 'Kedaruratan dan Logistik', 'Rehabilitasi dan Rekonstruksi'], b: []}};
for (const o of OPD) if (o.kec) SOTK[o.id] = {kec: 1, seksi: o.b.filter(b => b.startsWith('Seksi')).map(b => b.slice(6)), b: []};

/* Kode unit: sek = sekretariat, sek0 = subbagian pertama, b1 = bidang kedua, b1s0 = seksi pertama di bidang kedua, s2 = seksi langsung di bawah pimpinan, a1 = asisten. */
const uraiUnit = u => { const m = /^(sek|b|s|a)(\d+)?(?:s(\d+))?$/.exec(u || ''); return m && {j: m[1], n: m[2] === undefined ? -1 : +m[2], s: m[3] === undefined ? -1 : +m[3]}; };
const unitSah = (o, u) => { const t = SOTK[o], x = uraiUnit(u); if (!t || !x) return false; return x.j === 'sek' ? x.n < 0 ? !!(t.sek || t.kec || t.pel) : !!t.sek?.[x.n] : x.j === 'a' ? !!t.asisten && x.n < 3 : x.j === 's' ? !!t.seksi?.[x.n] : !!t.b[x.n] && (x.s < 0 || !!t.b[x.n][x.s + 1]); };
// Unit yang tersedia untuk tiap jenjang: 0 staf, 1 ahli muda, 2 kasubag atau kasi, 3 sekretaris atau kabid.
function unitJen(o, j) {
  const t = SOTK[o], sek = (t.sek || []).map((_, i) => 'sek' + i), bid = t.b.map((_, i) => 'b' + i), seksi = [...t.b.flatMap((b, i) => b.slice(1).map((_, s) => `b${i}s${s}`)), ...(t.seksi || []).map((_, i) => 's' + i)], S0 = t.sek || t.kec || t.pel ? ['sek'] : [];
  if (j > 4) return []; if (j === 4) return t.asisten ? ['a0', 'a1', 'a2'] : []; if (j === 3) return t.kec ? ['sek'] : o === 'prokompim' ? [] : [...S0, ...bid];
  if (j === 2) return [...sek, ...seksi].length ? [...sek, ...seksi] : S0; if (j === 1) return [...(bid.length ? bid : S0), ...(t.seksi ? seksi : [])]; return [...(sek.length ? sek : S0), ...bid.filter((b, i) => t.b[i].length < 2), ...seksi];
}
// [nama jabatan lengkap, nama singkat untuk bilah atas]
function gelarUnit(o, j, u) {
  const t = SOTK[o], x = uraiUnit(u), op = O[o].s; if (!x || !unitSah(o, u)) return null;
  const bag = t.asisten || t.bagian, nb = x.j === 'b' ? t.asisten ? 'Bagian ' + t.b[x.n][0] : O[o].b[x.n] : '', sb = x.j === 'b' ? t.b[x.n][0] : '', sk = x.j === 'b' && x.s >= 0 ? t.b[x.n][x.s + 1] : null, sg = x.j === 'sek' && x.n >= 0 ? t.sek[x.n] : null, js = t.sub ? 'Subbidang' : bag ? 'Subbagian' : 'Seksi', sekt = t.kec ? 'Sekretariat ' + op : 'Sekretariat ' + op, kj = t.sub ? 'Kasubbid' : bag ? 'Kasubag' : 'Kasi';
  if (x.j === 'a') return [O.setda.b[x.n].replace('Asisten', 'Asisten'), ['Asisten Pemerintahan dan Kesra', 'Asisten Ekbang', 'Asisten Administrasi Umum'][x.n]];
  if (j === 3) return x.j === 'sek' ? [t.kec ? 'Sekretaris Kecamatan ' + O[o].kec : t.pel ? 'Sekretaris Pelaksana BPBD' : 'Sekretaris ' + O[o].n, t.kec ? 'Sekretaris ' + op : 'Sekretaris ' + op] : t.irban ? ['Inspektur Pembantu ' + sb, 'Inspektur Pembantu ' + sb] : ['Kepala ' + nb, bag ? 'Kabag ' + sb : `Kabid ${sb}, ${op}`];
  if (j === 2) return sg ? [`Kepala Subbagian ${sg[0]} ${O[o].n}`, `Kasubag ${sg[1]}, ${op}`] : sk ? [`Kepala ${js} ${sk[0]}`, `${kj} ${sk[1] || sk[0]}, ${op}`] : x.j === 's' ? [`Kepala Seksi ${t.seksi[x.n]} ${O[o].n}`, `Kasi ${t.seksi[x.n]}, ${op}`] : ['Kepala Subbagian di ' + sekt, 'Kasubag di ' + op];
  const dm = sg ? ['Subbagian ' + sg[0], 'Subbag ' + sg[1]] : sk ? [`${js} ${sk[0]}`, `${js} ${sk[1] || sk[0]}`] : x.j === 's' ? ['Seksi ' + t.seksi[x.n], 'Seksi ' + t.seksi[x.n]] : x.j === 'sek' ? ['Sekretariat', 'Sekretariat'] : [t.irban ? 'Inspektorat Pembantu ' + sb : nb, t.irban ? 'Irban ' + sb : bag ? 'Bagian ' + sb : 'Bidang ' + sb];
  return [`${j ? 'Ahli Muda' : 'Staf'} ${dm[0]}, ${op}`, `${j ? 'Ahli Muda' : 'Staf'} ${dm[1]}, ${op}`];
}
const namaUnit = (o, u) => { const t = SOTK[o], x = uraiUnit(u); if (!x || !unitSah(o, u)) return ''; return x.j === 'a' ? O.setda.b[x.n] : x.j === 'sek' ? x.n < 0 ? 'Sekretariat' : 'Subbagian ' + t.sek[x.n][0] : x.j === 's' ? 'Seksi ' + t.seksi[x.n] : x.s >= 0 ? (t.sub ? 'Subbidang ' : t.asisten || t.bagian ? 'Subbagian ' : 'Seksi ') + t.b[x.n][x.s + 1][0] : t.asisten ? 'Bagian ' + t.b[x.n][0] : O[o].b[x.n]; };
// Bawahan langsung menurut jabatan
function bawahanUnit(o, j, u) {
  const t = SOTK[o], x = uraiUnit(u), bag = t.asisten || t.bagian;
  if (j === 4) { if (t.asisten) return x?.n === 1 ? ['Kabag Perekonomian', 'Kabag Administrasi Pembangunan', 'Kabag Pengadaan Barang dan Jasa'] : x?.n === 2 ? ['Kabag Prokompim', 'Kabag Umum', 'Kabag Organisasi'] : ['Kabag Tata Pemerintahan', 'Kabag Kesejahteraan Rakyat', 'Kabag Hukum']; if (t.pel) return ['Sekretaris Pelaksana', ...t.seksi.map(s => 'Kasi ' + s)]; const l = t.b.map(b => t.irban ? 'Inspektur Pembantu ' + b[0] : bag ? 'Kabag ' + b[0] : 'Kabid ' + b[0]); return [...(t.sek ? ['Sekretaris'] : []), ...l, ...(l.length ? [] : ['Ahli Madya penanaman modal', 'Ahli Muda perizinan', 'Ahli Muda pengaduan'])]; }
  if (j === 3) { if (t.kec) return x?.j === 'sek' ? ['Staf kepegawaian', 'Bendahara', 'Staf perencanaan'] : ['Sekretaris Kecamatan', ...t.seksi.map(s => 'Kasi ' + s)]; if (o === 'prokompim') return ['Kasubag Protokol', 'Ahli Muda komunikasi pimpinan', 'Ahli Muda tata usaha pimpinan']; if (x?.j === 'sek') return [...(t.sek || []).map(s => 'Kasubag ' + s[1]), 'Bendahara', 'Ahli Muda perencana'].slice(0, 5); const b = t.b[x?.n] || []; return [...b.slice(1).map(s => (t.sub ? 'Kasubbid ' : bag ? 'Kasubag ' : 'Kasi ') + (s[1] || s[0])), 'Ahli Muda', 'Ahli Pertama', 'Staf administrasi']; }
  return x?.j === 'sek' ? ['Staf administrasi', 'Bendahara', 'Staf kepegawaian'] : ['Ahli Pertama', 'Staf lapangan', 'Staf administrasi'];
}
/* Bagan susunan untuk halaman perangkat daerah. */
function baganUnit(o) {
  const t = SOTK[o], x = O[o], js = t.sub ? 'Kepala Subbidang' : t.asisten || t.bagian ? 'Kepala Subbagian' : 'Kepala Seksi', r = [], fung = ['Pejabat fungsional dan pelaksana'];
  if (t.asisten) return [['Asisten Pemerintahan dan Kesejahteraan Rakyat', ['Bagian Tata Pemerintahan', 'Bagian Kesejahteraan Rakyat', 'Bagian Hukum']], ['Asisten Perekonomian dan Pembangunan', ['Bagian Perekonomian dan Sumber Daya Alam', 'Bagian Administrasi Pembangunan', 'Bagian Pengadaan Barang dan Jasa']], ['Asisten Administrasi Umum', ['Bagian Protokol, Komunikasi dan Administrasi Pimpinan', 'Bagian Umum', 'Bagian Organisasi']], ['Setiap bagian', ['Dipimpin kepala bagian, dibantu satu kepala subbagian dan pejabat fungsional']]];
  if (t.kec) return [['Sekretaris Kecamatan', fung], ...t.seksi.map(s => ['Kepala Seksi ' + s, fung]), ['Lurah', ['Sekretaris kelurahan', 'Kepala seksi kelurahan', 'Pelaksana']]];
  if (t.sek || t.pel) r.push([t.pel ? 'Sekretaris Pelaksana' : 'Sekretaris', (t.sek || []).length ? t.sek.map(s => 'Kepala Subbagian ' + s[0]) : fung]);
  for (const s of t.seksi || []) r.push(['Kepala Seksi ' + s, fung]);
  t.b.forEach((b, i) => r.push([t.irban ? x.b[i] : o === 'prokompim' ? 'Kepala Bagian' : 'Kepala ' + x.b[i], b.length > 1 ? b.slice(1).map(s => `${js} ${s[0]}`) : fung])); if (o === 'dpmptsp') r.push(['Kelompok Jabatan Fungsional', ['Penata perizinan', 'Pengelola penanaman modal', 'Pengelola pengaduan']]); return r;
}
