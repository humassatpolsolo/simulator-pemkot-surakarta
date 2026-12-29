// Susunan jabatan di bawah pimpinan perangkat daerah.
// Sumber: Perwali 12/2023 (dinas), 13/2023 (badan), 14/2023 (setda dan setwan), 43/2021 (inspektorat).
// sek = subbagian di sekretariat. b = bidang: [nama singkat, [seksi atau subbidang, singkatannya]...]. Urutan b mengikuti O[id].b.
const AU = ['Administrasi dan Umum', 'Administrasi dan Umum'], PP = ['Perencanaan dan Penganggaran', 'Perencanaan'], KO = ['Kepegawaian dan Organisasi', 'Kepegawaian'], AKO = ['Administrasi, Kepegawaian dan Organisasi', 'Kepegawaian'], PK = ['Perencanaan dan Keuangan', 'Keuangan'], UK = ['Umum dan Kepegawaian', 'Umum'];
const SOTK = {
 setda: {asisten: 1, b: [['Tata Pemerintahan', ['Administrasi Kewilayahan']], ['Kesejahteraan Rakyat', ['Kesejahteraan Sosial dan Masyarakat', 'Kesejahteraan Sosial']], ['Hukum', ['Dokumentasi dan Informasi Hukum', 'Dokumentasi Hukum']], ['Perekonomian dan Sumber Daya Alam', ['Pengembangan Sumber Daya Alam', 'Sumber Daya Alam']], ['Administrasi Pembangunan', ['Evaluasi dan Pelaporan']], ['Pengadaan Barang dan Jasa', ['Pengelolaan Layanan Pengadaan Secara Elektronik', 'Layanan Pengadaan Elektronik']], ['Umum', ['Administrasi dan Perlengkapan']], ['Organisasi', ['Kinerja dan Reformasi Birokrasi', 'Kinerja dan RB']], ['Prokompim', ['Protokol dan Rumah Tangga', 'Protokol']]]},
 setwan: {bagian: 1, b: [['Persidangan'], ['Penganggaran dan Pengawasan'], ['Umum dan Keuangan', ['Administrasi, Perencanaan dan Keuangan', 'Keuangan']]]},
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

// Bagian di bawah Sekretariat Daerah menurut Perwali 14/2023 Pasal 3. AST: urutan bagian yang dikoordinasikan tiap asisten.
const LENGKAPB = {Prokompim: 'Protokol, Komunikasi dan Administrasi Pimpinan'};
const AST = [[0, 1, 2], [3, 4, 5], [8, 6, 7]], ASTN = ['Asisten Pemerintahan dan Kesra', 'Asisten Ekbang', 'Asisten Administrasi Umum'];
const URAIB = ['Tata pemerintahan, kewilayahan, kerja sama, dan otonomi daerah', 'Kesejahteraan sosial, mental spiritual, dan kemasyarakatan', 'Perundang-undangan, bantuan hukum, dan dokumentasi hukum', 'Perekonomian, BUMD dan BLUD, serta sumber daya alam', 'Penyusunan, pengendalian, dan evaluasi program pembangunan', 'Kebijakan pengadaan, pembinaan, dan layanan pengadaan elektronik', 'Perencanaan, keuangan, kepegawaian, aset, dan perlengkapan Setda', 'Kelembagaan, analisis jabatan, pelayanan publik, dan reformasi birokrasi', 'Tata usaha, komunikasi, dokumentasi, protokol, dan rumah tangga pimpinan'];
// Staf ahli wali kota. Nama bidang disederhanakan untuk permainan.
const STAH = [['Pemerintahan, Hukum dan Politik', 'Pemerintahan'], ['Ekonomi, Pembangunan dan Keuangan', 'Ekonomi'], ['Kemasyarakatan dan SDM', 'Kemasyarakatan']];
// Bidang kota yang dikoordinasikan asisten (a) dan ditelaah staf ahli (h)
const KOOR = {a0: ['sosial', 'didik', 'sehat', 'tertib', 'layanan'], a1: ['ekonomi', 'banjir', 'lalin', 'sampah', 'hunian', 'budaya'], a2: ['layanan', 'budaya'], h0: ['layanan', 'tertib', 'hunian'], h1: ['ekonomi', 'lalin', 'sampah', 'banjir'], h2: ['sosial', 'didik', 'sehat', 'budaya']};
// UPTD kelas A menurut Perwali 15/2022 jo. 11/2023: [nama, singkatan, tugas]
const UPT = {
 dkpp: [['Aneka Usaha Perikanan', 'Perikanan', 'Pembenihan dan usaha perikanan'], ['Rumah Pemotongan Hewan dan Puskeswan', 'RPH', 'Pemotongan hewan yang sehat dan layanan kesehatan hewan']],
 dinkes: [['Instalasi Farmasi', 'Farmasi', 'Penyimpanan dan pengiriman obat ke puskesmas'], ['Laboratorium Kesehatan', 'Labkes', 'Pemeriksaan sampel air, makanan, dan penyakit']],
 disbudpar: [['Kawasan Wisata', 'Kawasan Wisata', 'Mengelola kawasan wisata, termasuk Taman Balekambang, dan pergelarannya'], ['Museum', 'Museum', 'Merawat koleksi dan melayani pengunjung museum']],
 dishub: [['Transportasi', 'Transportasi', 'Angkutan massal dan angkutan wisata'], ['Pengelolaan Perparkiran', 'Perparkiran', 'Pengelolaan titik parkir dan petugasnya']],
 dlh: [['Pengelolaan Tempat Pemrosesan Akhir Sampah', 'TPA Putri Cempo', 'Pengelolaan TPA Putri Cempo di Mojosongo']],
 dinkop: [['Sentra Industri Kecil dan Menengah', 'Sentra IKM', 'Tempat produksi bersama dan pendampingan perajin']],
 dp3a: [['Pelindungan Perempuan dan Anak', 'PPA', 'Pendampingan korban kekerasan']],
 disdik: [['Pusat Layanan Disabilitas dan Pendidikan Inklusi', 'PLDPI', 'Asesmen dan terapi untuk anak berkebutuhan khusus']],
 perkim: [['Rumah Sewa', 'Rumah Sewa', 'Pengelolaan rusunawa milik kota']],
 disdag: [['Metrologi Legal', 'Metrologi', 'Tera timbangan, takaran, dan pompa ukur']],
 brida: [['Kawasan Sains dan Teknologi Solo Technopark', 'Solo Technopark', 'Pelatihan, inkubasi, dan kerja sama industri']],
 bpkad: [['Pengelolaan Aset Daerah', 'Aset Daerah', 'Pemanfaatan dan pengamanan aset kota']]};
for (const o in UPT) SOTK[o].upt = UPT[o];
// Contoh jabatan fungsional di tiap perangkat daerah. Setda dibedakan menurut bagiannya, UPTD menurut tugasnya.
const JFN = {setda: 'Analis Kebijakan', setwan: 'Analis Kebijakan', inspektorat: 'Auditor', disdik: 'Pamong Belajar', dinkes: 'Epidemiolog Kesehatan', dpupr: 'Pembina Jasa Konstruksi', perkim: 'Perencana', dinsos: 'Pekerja Sosial', satpol: 'Polisi Pamong Praja', damkar: 'Analis Kebakaran', dp3a: 'Penyuluh Keluarga Berencana', dkpp: 'Penyuluh Pertanian', dlh: 'Pengendali Dampak Lingkungan', dukcapil: 'Administrator Database Kependudukan', dishub: 'Perencana', diskominfo: 'Pranata Komputer', dinkop: 'Pengembang Kewirausahaan', disnaker: 'Mediator Hubungan Industrial', dpmptsp: 'Penata Perizinan', dispora: 'Analis Kebijakan', dispersip: 'Pustakawan', disdag: 'Analis Perdagangan', disbudpar: 'Pamong Budaya', bappeda: 'Perencana', brida: 'Analis Kebijakan', bapenda: 'Analis Keuangan Pusat dan Daerah', bpkad: 'Analis Keuangan Pusat dan Daerah', bkpsdm: 'Analis SDM Aparatur', kesbangpol: 'Analis Kebijakan', bpbd: 'Penata Penanggulangan Bencana'};
const JFU = {'setda.b2': 'Perancang Peraturan Perundang-undangan', 'setda.b4': 'Perencana', 'setda.b5': 'Pengelola Pengadaan Barang/Jasa', 'setda.b6': 'Arsiparis', 'setda.b8': 'Pranata Humas', 'dinkes.t0': 'Apoteker', 'dinkes.t1': 'Pranata Laboratorium Kesehatan', 'dkpp.t1': 'Medik Veteriner', 'disdag.t0': 'Penera', 'dp3a.t0': 'Pekerja Sosial', 'diskominfo.b1': 'Pranata Humas', 'diskominfo.b2': 'Statistisi', 'dispersip.b1': 'Arsiparis', 'dispersip.b2': 'Arsiparis'};
const AHLI = ['', 'Ahli Pertama', 'Ahli Muda', 'Ahli Madya'], namaJF = (o, u) => JFU[o + '.' + (u || '').replace(/s\d+$/, '')] || JFN[o] || 'Analis Kebijakan';

/* Kode unit: sek = sekretariat, sek0 = subbagian pertama, b1 = bidang atau bagian kedua, b1s0 = seksi atau subbagian pertama di dalamnya, s2 = seksi langsung di bawah pimpinan, a1 = asisten, h1 = staf ahli, t0 = UPTD, t0s0 = subbagian tata usaha UPTD. */
const uraiUnit = u => { const m = /^(sek|b|s|a|h|t)(\d+)?(?:s(\d+))?$/.exec(u || ''); return m && {j: m[1], n: m[2] === undefined ? -1 : +m[2], s: m[3] === undefined ? -1 : +m[3]}; };
const unitSah = (o, u) => { const t = SOTK[o], x = uraiUnit(u); if (!t || !x) return false; return x.j === 'sek' ? x.n < 0 ? !!(t.sek || t.kec || t.pel) : !!t.sek?.[x.n] : x.j === 'a' || x.j === 'h' ? !!t.asisten && x.n < 3 : x.j === 't' ? !!t.upt?.[x.n] && x.s < 1 : x.j === 's' ? !!t.seksi?.[x.n] : !!t.b[x.n] && (x.s < 0 || !!t.b[x.n][x.s + 1]); };
// Unit yang tersedia untuk tiap jenjang: 0 staf, 1 ahli muda, 2 kasubag, kasi, atau kepala UPTD, 3 sekretaris, kabid, atau kabag, 4 asisten dan staf ahli.
function unitJen(o, j) {
  const t = SOTK[o], sek = (t.sek || []).map((_, i) => 'sek' + i), bid = t.b.map((_, i) => 'b' + i), seksi = [...t.b.flatMap((b, i) => b.slice(1).map((_, s) => `b${i}s${s}`)), ...(t.seksi || []).map((_, i) => 's' + i)], S0 = t.sek || t.kec || t.pel ? ['sek'] : [], up = (t.upt || []).map((_, i) => 't' + i);
  if (j > 4) return []; if (j === 4) return t.asisten ? ['a0', 'a1', 'a2', 'h0', 'h1', 'h2'] : []; if (j === 3) return t.kec ? ['sek'] : [...S0, ...bid];
  if (j === 2) return [...sek, ...seksi].length ? [...sek, ...seksi, ...up, ...up.map(u => u + 's0')] : S0; if (j === 1) return [...(bid.length ? bid : S0), ...(t.seksi ? seksi : []), ...up]; return [...(sek.length ? sek : S0), ...bid.filter((b, i) => t.b[i].length < 2), ...seksi, ...up];
}
const unitJF = o => { const t = SOTK[o]; return t.kec ? [] : [...t.b.map((_, i) => 'b' + i), ...(t.seksi || []).map((_, i) => 's' + i), ...(t.b.length ? [] : ['sek']), ...(t.upt || []).map((_, i) => 't' + i)]; };
const namaUnit = (o, u) => { const t = SOTK[o], x = uraiUnit(u); if (!x || !unitSah(o, u)) return ''; return x.j === 'a' ? O.setda.b[x.n] : x.j === 'h' ? 'Staf Ahli Bidang ' + STAH[x.n][0] : x.j === 't' ? x.s < 0 ? 'UPTD ' + t.upt[x.n][0] : 'Subbagian Tata Usaha UPTD ' + t.upt[x.n][1] : x.j === 'sek' ? x.n < 0 ? 'Sekretariat' : 'Subbagian ' + t.sek[x.n][0] : x.j === 's' ? 'Seksi ' + t.seksi[x.n] : x.s >= 0 ? (t.sub ? 'Subbidang ' : t.asisten || t.bagian ? 'Subbagian ' : 'Seksi ') + t.b[x.n][x.s + 1][0] : t.asisten ? 'Bagian ' + (LENGKAPB[t.b[x.n][0]] || t.b[x.n][0]) : O[o].b[x.n]; };
const gelarJF = (o, u, jf, ketua) => { const n = `${namaJF(o, u)} ${AHLI[jf]}`, un = namaUnit(o, u); return [`${n}${un && un !== 'Sekretariat' ? ', ' + un : ''}, ${O[o].n}${jf === 3 ? ', Ketua Kelompok Jabatan Fungsional' : ketua ? ', Ketua Tim Kerja' : ''}`, `${n}${jf === 3 ? ', ketua kelompok' : ketua ? ', ketua tim' : ''}, ${O[o].s}`]; };
// [nama jabatan lengkap, nama singkat untuk bilah atas]
function gelarUnit(o, j, u) {
  const t = SOTK[o], x = uraiUnit(u), op = O[o].s; if (!x || !unitSah(o, u)) return null;
  const bag = t.asisten || t.bagian, sb = x.j === 'b' ? t.b[x.n][0] : '', nb = x.j === 'b' ? t.asisten ? 'Bagian ' + (LENGKAPB[sb] || sb) : O[o].b[x.n] : '', sk = x.j === 'b' && x.s >= 0 ? t.b[x.n][x.s + 1] : null, sg = x.j === 'sek' && x.n >= 0 ? t.sek[x.n] : null, js = t.sub ? 'Subbidang' : bag ? 'Subbagian' : 'Seksi', sekt = 'Sekretariat ' + op, kj = t.sub ? 'Kasubbid' : bag ? 'Kasubag' : 'Kasi', up = x.j === 't' ? t.upt[x.n] : null;
  if (x.j === 'a') return [O.setda.b[x.n] + ' Sekretariat Daerah', ASTN[x.n]];
  if (x.j === 'h') return ['Staf Ahli Wali Kota Bidang ' + STAH[x.n][0], 'Staf Ahli Bidang ' + STAH[x.n][1]];
  if (j === 3) return x.j === 'sek' ? [t.kec ? 'Sekretaris Kecamatan ' + O[o].kec : t.pel ? 'Sekretaris Pelaksana BPBD' : 'Sekretaris ' + O[o].n, 'Sekretaris ' + op] : t.irban ? ['Inspektur Pembantu ' + sb, 'Inspektur Pembantu ' + sb] : ['Kepala ' + nb + (t.asisten ? ' Sekretariat Daerah' : ''), bag ? 'Kabag ' + sb : `Kabid ${sb}, ${op}`];
  if (j === 2) return up ? x.s < 0 ? [`Kepala UPTD ${up[0]} ${O[o].n}`, `Kepala UPTD ${up[1]}`] : [`Kepala Subbagian Tata Usaha UPTD ${up[0]}`, `Kasubag TU UPTD ${up[1]}`] : sg ? [`Kepala Subbagian ${sg[0]} ${O[o].n}`, `Kasubag ${sg[1]}, ${op}`] : sk ? [`Kepala ${js} ${sk[0]}${bag ? ', ' + nb : ''}`, `${kj} ${sk[1] || sk[0]}, ${bag ? 'Bagian ' + sb : op}`] : x.j === 's' ? [`Kepala Seksi ${t.seksi[x.n]} ${O[o].n}`, `Kasi ${t.seksi[x.n]}, ${op}`] : ['Kepala Subbagian di ' + sekt, 'Kasubag di ' + op];
  const dm = up ? ['UPTD ' + up[0], 'UPTD ' + up[1]] : sg ? ['Subbagian ' + sg[0], 'Subbag ' + sg[1]] : sk ? [`${js} ${sk[0]}`, `${js} ${sk[1] || sk[0]}`] : x.j === 's' ? ['Seksi ' + t.seksi[x.n], 'Seksi ' + t.seksi[x.n]] : x.j === 'sek' ? ['Sekretariat', 'Sekretariat'] : [t.irban ? 'Inspektorat Pembantu ' + sb : nb, t.irban ? 'Irban ' + sb : bag ? 'Bagian ' + sb : 'Bidang ' + sb];
  if (j) return gelarJF(o, u, 2); return [`Staf ${dm[0]}, ${op}`, `Staf ${dm[1]}, ${op}`];
}
// Bawahan langsung menurut jabatan
function bawahanUnit(o, j, u) {
  const t = SOTK[o], x = uraiUnit(u), bag = t.asisten || t.bagian, jf = namaJF(o, u);
  if (x?.j === 'h') return ['Staf pengolah data', 'Staf administrasi'];
  if (x?.j === 't') return x.s < 0 ? ['Kasubag Tata Usaha', jf + ' Ahli Pertama', 'Staf operasional', 'Staf pelayanan'] : ['Staf administrasi', 'Bendahara', 'Staf kepegawaian'];
  if (j === 4) { if (t.asisten) return AST[x?.n ?? 0].map(i => 'Kabag ' + t.b[i][0]); if (t.pel) return ['Sekretaris Pelaksana', ...t.seksi.map(s => 'Kasi ' + s)]; const l = t.b.map(b => t.irban ? 'Inspektur Pembantu ' + b[0] : bag ? 'Kabag ' + b[0] : 'Kabid ' + b[0]); return [...(t.sek ? ['Sekretaris'] : []), ...l, ...(l.length ? [] : ['Ahli Madya penanaman modal', 'Ahli Muda perizinan', 'Ahli Muda pengaduan'])]; }
  if (j === 3) { if (t.kec) return x?.j === 'sek' ? ['Staf kepegawaian', 'Bendahara', 'Staf perencanaan'] : ['Sekretaris Kecamatan', ...t.seksi.map(s => 'Kasi ' + s)]; if (x?.j === 'sek') return [...(t.sek || []).map(s => 'Kasubag ' + s[1]), 'Bendahara', 'Ahli Muda perencana'].slice(0, 5); const b = t.b[x?.n] || []; return [...b.slice(1).map(s => (t.sub ? 'Kasubbid ' : bag ? 'Kasubag ' : 'Kasi ') + (s[1] || s[0])), 'Ahli Muda ' + jf, 'Ahli Pertama ' + jf, 'Staf administrasi']; }
  return x?.j === 'sek' ? ['Staf administrasi', 'Bendahara', 'Staf kepegawaian'] : ['Ahli Pertama ' + jf, 'Staf lapangan', 'Staf administrasi'];
}
const timJF = (o, u, jf) => { const n = namaJF(o, u); return jf === 3 ? ['Ahli Muda ' + n + ', ketua tim', 'Ahli Muda ' + n, 'Ahli Pertama ' + n, 'Staf pengolah data'] : ['Ahli Pertama ' + n, 'Ahli Pertama ' + n, 'Staf pengolah data']; };
/* Bagan susunan untuk halaman perangkat daerah: [judul, isi, keterangan]. Isi boleh berupa [nama, keterangan]. */
function baganUnit(o) {
  const t = SOTK[o], x = O[o], js = t.sub ? 'Kepala Subbidang' : t.asisten || t.bagian ? 'Kepala Subbagian' : 'Kepala Seksi', r = [], jf = u => `Kelompok Jabatan Fungsional: ${namaJF(o, u)} dan lainnya`, fung = u => [jf(u), 'Pelaksana'], upt = () => (t.upt || []).map((p, i) => ['Kepala UPTD ' + p[0], ['Kepala Subbagian Tata Usaha', jf('t' + i), 'Pelaksana'], p[2]]);
  if (t.asisten) return [...AST.map((l, i) => [O.setda.b[i], l.map(n => [`Kepala Bagian ${LENGKAPB[t.b[n][0]] || t.b[n][0]}`, `${URAIB[n]}. Membawahkan Subbagian ${t.b[n][1][0]} dan kelompok jabatan fungsional.`]), `Membawahkan ${l.length} bagian`]), ['Staf Ahli Wali Kota', STAH.map(s => 'Bidang ' + s[0]), 'Memberi telaahan kepada Wali Kota di luar tugas perangkat daerah'], ['Staf pimpinan', ['Sekretaris pribadi', 'Ajudan', 'Tata usaha pimpinan'], 'Melayani Sekda, asisten, dan staf ahli']];
  if (t.kec) return [['Sekretaris Kecamatan', ['Pelaksana']], ...t.seksi.map(s => ['Kepala Seksi ' + s, ['Pelaksana']]), ['Lurah', ['Sekretaris kelurahan', 'Kepala seksi kelurahan', 'Pelaksana']]];
  if (t.sek || t.pel) r.push([t.pel ? 'Sekretaris Pelaksana' : 'Sekretaris', (t.sek || []).length ? t.sek.map(s => 'Kepala Subbagian ' + s[0]) : fung()]);
  for (const s of t.seksi || []) r.push(['Kepala Seksi ' + s, fung()]);
  t.b.forEach((b, i) => r.push([t.irban ? x.b[i] : 'Kepala ' + x.b[i], [...b.slice(1).map(s => `${js} ${s[0]}`), ...(o === 'disdag' && i === 1 ? [['Tim Kerja Pembinaan Pedagang Kaki Lima', 'Pendataan, penataan, dan pembinaan PKL']] : []), ...fung('b' + i)]])); if (o === 'dpmptsp') r.push(['Kelompok Jabatan Fungsional', ['Penata Perizinan', 'Penata Kelola Penanaman Modal', 'Pengelola pengaduan']]); return [...r, ...upt()];
}
