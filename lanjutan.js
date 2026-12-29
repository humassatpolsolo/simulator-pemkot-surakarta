// Karir setelah Sekda: Provinsi Jawa Tengah dan kementerian (dicontohkan Kementerian Dalam Negeri). Semua kasus dan tokoh rekaan.
const NASJ = [
 {n: 'Pimpinan tinggi pratama provinsi atau pusat', sub: 'Kepala dinas atau badan Provinsi Jawa Tengah, atau direktur di kementerian', min: 10, isu: 0, ok: 0, rata: 0, lulus: 3},
 {n: 'Pimpinan tinggi madya', sub: 'Sekretaris Daerah Provinsi, atau Staf Ahli Menteri', min: 10, isu: 10, ok: 6, rata: 56, lulus: 3},
 {n: 'Direktur Jenderal atau Kepala Badan', sub: 'Pimpinan unit utama kementerian', min: 11, isu: 12, ok: 8, rata: 60, lulus: 4},
 {n: 'Sekretaris Jenderal', sub: 'Jabatan karir tertinggi di kementerian', min: 11, isu: 14, ok: 10, rata: 64, lulus: 4}];
// [tingkat, wilayah, nama jabatan, nama singkat]
const NASP = [
 [0, 'prov', 'Kepala Satuan Polisi Pamong Praja Provinsi Jawa Tengah', 'Kasatpol PP Jawa Tengah'], [0, 'prov', 'Kepala Dinas Perhubungan Provinsi Jawa Tengah', 'Kadishub Jawa Tengah'], [0, 'prov', 'Kepala Dinas Kesehatan Provinsi Jawa Tengah', 'Kadinkes Jawa Tengah'], [0, 'prov', 'Kepala Dinas Pendidikan Provinsi Jawa Tengah', 'Kadisdik Jawa Tengah'], [0, 'prov', 'Kepala Dinas Sosial Provinsi Jawa Tengah', 'Kadinsos Jawa Tengah'], [0, 'prov', 'Kepala Pelaksana Harian Badan Penanggulangan Bencana Daerah Provinsi Jawa Tengah', 'Kalakhar BPBD Jawa Tengah'], [0, 'prov', 'Kepala Badan Perencanaan Pembangunan Daerah Provinsi Jawa Tengah', 'Kepala Bappeda Jawa Tengah'], [0, 'prov', 'Kepala Biro Organisasi Sekretariat Daerah Provinsi Jawa Tengah', 'Karo Organisasi Jawa Tengah'], [0, 'prov', 'Kepala Biro Hukum Sekretariat Daerah Provinsi Jawa Tengah', 'Karo Hukum Jawa Tengah'],
 [0, 'pus', 'Direktur Polisi Pamong Praja dan Pelindungan Masyarakat, Ditjen Bina Administrasi Kewilayahan', 'Direktur Pol PP dan Linmas'], [0, 'pus', 'Direktur Manajemen Penanggulangan Bencana dan Kebakaran, Ditjen Bina Administrasi Kewilayahan', 'Direktur MPBK'], [0, 'pus', 'Direktur Kawasan, Perkotaan dan Batas Negara, Ditjen Bina Administrasi Kewilayahan', 'Direktur Kawasan dan Perkotaan'], [0, 'pus', 'Direktur Kewaspadaan Nasional, Ditjen Politik dan Pemerintahan Umum', 'Direktur Kewaspadaan Nasional'],
 [1, 'prov', 'Sekretaris Daerah Provinsi Jawa Tengah', 'Sekda Provinsi Jawa Tengah'], [1, 'pus', 'Staf Ahli Menteri Bidang Pemerintahan', 'Staf Ahli Bidang Pemerintahan'], [1, 'pus', 'Staf Ahli Menteri Bidang Ekonomi dan Pembangunan', 'Staf Ahli Bidang Ekonomi'], [1, 'pus', 'Staf Ahli Menteri Bidang Aparatur dan Pelayanan Publik', 'Staf Ahli Bidang Aparatur'],
 [2, 'pus', 'Direktur Jenderal Bina Administrasi Kewilayahan', 'Dirjen Bina Adwil'], [2, 'pus', 'Direktur Jenderal Otonomi Daerah', 'Dirjen Otonomi Daerah'], [2, 'pus', 'Direktur Jenderal Bina Pembangunan Daerah', 'Dirjen Bina Bangda'], [2, 'pus', 'Direktur Jenderal Bina Pemerintahan Desa', 'Dirjen Bina Pemdes'], [2, 'pus', 'Direktur Jenderal Bina Keuangan Daerah', 'Dirjen Bina Keuda'], [2, 'pus', 'Direktur Jenderal Kependudukan dan Pencatatan Sipil', 'Dirjen Dukcapil'], [2, 'pus', 'Direktur Jenderal Politik dan Pemerintahan Umum', 'Dirjen Polpum'], [2, 'pus', 'Kepala Badan Pengembangan Sumber Daya Manusia', 'Kepala BPSDM'], [2, 'pus', 'Kepala Badan Strategi Kebijakan Dalam Negeri', 'Kepala BSKDN'],
 [3, 'pus', 'Sekretaris Jenderal Kementerian Dalam Negeri', 'Sekjen Kemendagri']];
const NASU = {
 prov: {bpbd: 'BPBD Provinsi', dpu: 'Dinas PUPR Provinsi', dik: 'Dinas Pendidikan Provinsi', kes: 'Dinas Kesehatan Provinsi', tani: 'Dinas Pertanian dan Peternakan', ikan: 'Dinas Kelautan dan Perikanan', hub: 'Dinas Perhubungan Provinsi', lh: 'Dinas LH dan Kehutanan', pol: 'Satpol PP Provinsi', kerja: 'Dinas Tenaga Kerja dan Transmigrasi', keu: 'BPKAD Provinsi', wis: 'Dinas Kebudayaan, Pariwisata dan Ekraf', des: 'Dinas Pemberdayaan Masyarakat dan Desa', pangan: 'Dinas Ketahanan Pangan', sos: 'Dinas Sosial Provinsi', komdigi: 'Dinas Komunikasi, Informatika dan Digital'},
 pus: {adwil: 'Ditjen Bina Adwil', otda: 'Ditjen Otonomi Daerah', bangda: 'Ditjen Bina Bangda', pemdes: 'Ditjen Bina Pemdes', keuda: 'Ditjen Bina Keuda', dukcapil: 'Ditjen Dukcapil', polpum: 'Ditjen Polpum', itjen: 'Inspektorat Jenderal', bpsdm: 'BPSDM', bskdn: 'BSKDN'}};
/* wilayah | bidang | pengampu | daerah (kosong: semua) | judul | cerita. Berikutnya empat tindakan: teks | mutu 0-2 | hasil. */
const NASK = `
prov|banjir|bpbd|Demak,Kota Semarang,Kota Pekalongan,Pekalongan,Jepara|Rob masuk permukiman pesisir|Air laut naik setiap sore. Anak-anak {r} berangkat sekolah membawa sandal di tangan.
Gabungkan tanggul, pompa, dan rencana relokasi bersama kabupaten dan pusat|2|Tiga anggaran akhirnya bicara dalam satu peta.
Kirim pompa tambahan selama musim rob|1|Airnya surut, lalu datang lagi bulan depan.
Minta kabupaten menangani sendiri|0|Air laut tidak membaca batas kewenangan.
Tinggikan jalan provinsi saja|0|Jalannya kering, rumah di kanan kirinya jadi kolam.

prov|banjir|dpu|Grobogan,Kudus,Demak,Pati,Blora|Tanggul sungai kritis|Retakan tanggul di {r} sudah selebar telapak tangan. Hujan diperkirakan turun tiga hari lagi.
Perkuat darurat malam ini, siapkan jalur evakuasi, dan koordinasikan dengan balai sungai|2|Tanggul bertahan. Warga ronda sambil membagikan ubi rebus.
Pasang karung pasir di titik retak|1|Titik itu aman, titik sebelahnya mulai merembes.
Tunggu hasil kajian bulan depan|0|Kajiannya selesai setelah tanggulnya tidak ada.
Umumkan bahwa warga tidak perlu khawatir|0|Warga justru mulai mengemas televisi.

prov|sehat|kes||Rujukan pasien antarkabupaten macet|Pasien dari {r} ditolak tiga rumah sakit karena data tempat tidur tidak sama.
Satukan data tempat tidur dan aturan rujukan semua rumah sakit|2|Ambulans berikutnya langsung tahu tujuannya.
Tambah petugas telepon rujukan|1|Lebih cepat, asal petugasnya tidak sedang makan siang.
Minta keluarga mencari rumah sakit sendiri|0|Keluarga pasien menemukan wartawan lebih dulu.
Tegur satu rumah sakit di media|0|Dua rumah sakit lain ikut menutup telepon.

prov|didik|dik||SMA kekurangan guru matematika|Satu guru di {r} mengajar sebelas kelas dan mulai menamai muridnya dengan variabel.
Petakan kebutuhan, pindahkan guru berlebih secara sukarela dengan insentif|2|Guru itu kini tahu nama semua muridnya.
Buka kelas gabungan daring|1|Terbantu, kecuali saat sinyal menghitung sendiri.
Kurangi jam matematika|0|Orang tua menghitung kerugiannya dengan sangat teliti.
Minta guru olahraga merangkap|0|Muridnya sehat, nilainya pingsan.

prov|ekonomi|tani|Sragen,Grobogan,Karanganyar,Klaten,Sukoharjo,Blora,Boyolali|Pupuk terlambat datang|Petani di {r} sudah tanam. Pupuknya masih terjebak di urusan data.
Cocokkan data petani di desa dan buka jalur distribusi cepat|2|Pupuk tiba sebelum padinya ikut mengeluh.
Pinjam stok kabupaten tetangga|1|Sawah selamat, tetangga menagih bulan depan.
Imbau petani bersabar|0|Padi tidak mengenal imbauan.
Biarkan pedagang mengatur harga|0|Harganya naik lebih cepat daripada padinya.

prov|ekonomi|pangan|Brebes,Tegal,Pati,Temanggung,Demak|Harga bawang jatuh saat panen|Petani {r} menumpahkan bawang di jalan sebagai protes. Satu provinsi mendadak menangis.
Serap lewat gudang bersama dan sambungkan ke pasar kota lain|2|Harga naik perlahan. Air matanya kini karena memasak.
Bagikan bawang gratis kepada pegawai|1|Kantor harum selama sepekan, petani lega sedikit.
Minta petani menanam yang lain|0|Musim depan semua menanam cabai, dan harganya jatuh.
Bersihkan jalannya lalu selesai|0|Mereka kembali dengan dua truk.

prov|lalin|hub|Batang,Kendal,Brebes,Tegal,Kota Semarang,Semarang|Truk bermuatan lebih merusak jalan|Jalan provinsi di {r} bergelombang. Sopir menyebutnya “wahana gratis”.
Aktifkan jembatan timbang, sepakati muatan dengan pengusaha, dan perbaiki jalannya|2|Truk lewat lebih ringan dan jalannya bertahan.
Tambal jalan pada malam hari|1|Rata sampai truk berikutnya datang.
Tilang sopirnya saja|0|Sopir bertanya siapa yang memerintah muatannya.
Pasang spanduk “hati-hati”|0|Spanduknya ikut bergelombang.

prov|sampah|lh||Tempat pembuangan akhir hampir penuh|TPA di {r} tinggal menampung empat bulan. Tetangganya enggan berbagi lahan.
Bangun pengolahan bersama antarkabupaten dengan pembagian biaya tertulis|2|Empat kabupaten patungan. Baunya ikut terbagi, lalu hilang.
Perpanjang umur TPA dengan penataan ulang|1|Dapat tambahan setahun untuk berpikir.
Tutup TPA pekan ini|0|Sampahnya mencari tempat sendiri di pinggir jalan.
Kirim diam-diam ke kabupaten lain|0|Truknya diikuti warga sampai ke meja Anda.

prov|tertib|pol|Rembang,Blora,Klaten,Magelang,Wonosobo|Tambang tanpa izin merusak bukit|Bukit di {r} berkurang satu tiap bulan. Warga menghitungnya dari teras.
Hentikan bersama ESDM dan polisi, lalu dampingi pekerjanya mencari usaha baru|2|Bukitnya tinggal setengah, tetapi berhenti di situ.
Pasang papan larangan|1|Dipatuhi pada hari kerja.
Beri waktu tanpa batas|0|Bukitnya habis lebih dulu.
Terima “sumbangan” pengelola|0|Sumbangan itu tercatat di berkas pemeriksaan.

prov|ekonomi|kerja|Boyolali,Sukoharjo,Semarang,Karanganyar,Kota Pekalongan,Pekalongan|Pabrik tekstil merumahkan pekerja|Seribu orang di {r} pulang membawa kardus. Pesangonnya belum jelas.
Pertemukan perusahaan dan serikat, pastikan haknya, dan buka pelatihan alih kerja|2|Hak dibayar bertahap dan 400 orang sudah bekerja lagi.
Gelar bursa kerja besok|1|Ramai, tetapi lowongannya jauh dari rumah.
Serahkan pada mekanisme pasar|0|Pasarnya berkumpul di depan kantor gubernur.
Minta pekerja tidak bicara ke media|0|Medianya sudah ada di rumah mereka.

prov|budaya|wis|Wonosobo,Banjarnegara,Magelang,Karanganyar,Jepara|Wisata ramai, sampahnya juga|Libur panjang di {r}: 40 ribu pengunjung, enam toilet, dan satu petugas yang sangat sabar.
Batasi kuota, tambah toilet dan jalur satu arah, lalu bagi hasil dengan desa|2|Pengunjung turun sedikit, belanjanya naik banyak.
Tambah petugas kebersihan saat libur|1|Bersih sampai libur berikutnya.
Tutup semua wisata|0|Pedagang jagung mengirim perwakilan.
Naikkan tiket saja|0|Tetap ramai, kini sambil mengomel.

prov|sosial|sos|Wonogiri,Kebumen,Brebes,Pemalang,Banjarnegara|Data kemiskinan berbeda-beda|{r} punya tiga angka kemiskinan. Semuanya ditandatangani dan semuanya yakin.
Cocokkan data dari rumah ke rumah bersama desa dan tetapkan satu angka|2|Angkanya kini satu, dan ada nama orangnya.
Ambil rata-rata ketiganya|1|Rapi di tabel, meleset di lapangan.
Pakai angka yang paling kecil|0|Ribuan keluarga hilang dari daftar, bukan dari kenyataan.
Tunda bantuan sampai datanya sempurna|0|Perut warga tidak menunggu pembaruan data.

prov|banjir|bpbd|Boyolali,Klaten,Magelang|Gunung menunjukkan peningkatan aktivitas|Warga lereng di {r} mengungsi, tetapi sapinya belum.
Siapkan pengungsian yang sekaligus menampung ternak|2|Tidak ada yang nekat pulang mencari sapi.
Siapkan truk untuk warga saja|1|Warganya turun, lalu naik lagi mengurus sapi.
Tunggu sampai abunya terlihat|0|Terlihat, dan sudah sampai di atap.
Minta warga menjual sapinya|0|Pembelinya hanya satu dan ia menawar kejam.

prov|layanan|komdigi||Situs layanan provinsi tumbang|Pendaftaran sekolah dari {r} gagal berjamaah pada hari terakhir.
Perpanjang waktu, buka loket bantuan, dan tambah kapasitas|2|Tidak ada murid yang hilang karena tombol “muat ulang”.
Minta orang tua mencoba tengah malam|1|Sebagian berhasil, semuanya mengantuk.
Umumkan bahwa itu salah jaringan warga|0|Tangkapan layar dari 11 ribu warga berkata lain.
Tutup pendaftaran sesuai jadwal|0|Antreannya pindah ke halaman kantor Anda.

prov|layanan|keu||Bantuan keuangan desa terlambat|Desa-desa di {r} sudah membangun setengah jembatan. Setengah sisanya menunggu transfer.
Bereskan syarat yang kurang bersama kabupaten dan cairkan bertahap|2|Jembatannya kini sampai ke seberang.
Kirim surat edaran percepatan|1|Suratnya cepat, uangnya menyusul.
Minta desa berutang dulu|0|Tukang batu mulai tidur di balai desa.
Alihkan dananya ke kegiatan lain|0|Setengah jembatan itu jadi tempat wisata yang memalukan.

pus|layanan|dukcapil|Papua Pegunungan,Papua Tengah,Papua Selatan,Maluku,Nusa Tenggara Timur|Warga pedalaman belum punya KTP|Di {r}, perjalanan ke tempat perekaman memakan dua hari dan satu perahu.
Kirim tim keliling dengan alat luring dan jadwal gereja serta pasar|2|Seorang kakek 81 tahun memotret KTP pertamanya.
Tambah alat di ibu kota provinsi|1|Alatnya bagus dan jauh.
Wajibkan mendaftar lewat aplikasi|0|Aplikasinya meminta sinyal, sinyalnya meminta menara.
Tunggu warga datang|0|Yang datang hanya surat pengaduan.

pus|tertib|adwil|Kalimantan Utara,Kalimantan Barat,Kalimantan Timur,Papua Selatan,Nusa Tenggara Timur,Kepulauan Riau|Pos lintas batas sepi petugas|Di perbatasan {r}, warga belanja ke negara tetangga karena jalannya lebih dekat.
Padukan pos, jalan, pasar, dan layanan kesehatan dalam satu rencana kawasan|2|Pasar perbatasan ramai, uangnya beredar di dalam negeri.
Tambah petugas pos|1|Posnya terisi. Mereka juga belanja ke sebelah.
Larang warga menyeberang|0|Beras warga habis pada hari ketiga.
Cat ulang gapuranya|0|Gapuranya cantik, dilewati sambil keluar.

pus|layanan|adwil||Batas dua kabupaten diperebutkan|Dua kabupaten di {r} mengaku punya satu bukit. Bukitnya diam saja.
Pertemukan keduanya dengan peta, dokumen sejarah, dan pengukuran bersama|2|Pilar dipasang dan kedua bupati makan siang di atas bukit.
Tetapkan status quo sementara|1|Tenang, sampai ada yang menemukan mata air.
Serahkan kepada yang lebih kuat|0|Dua desa berhenti saling menikahkan anaknya.
Undi dengan koin|0|Koinnya menggelinding ke kabupaten ketiga.

pus|ekonomi|keuda|Sulawesi Selatan,Jawa Barat,Sumatera Utara,Jawa Timur,Banten,Riau|APBD belum disahkan|Pemda dan DPRD di {r} belum sepakat. Gaji pegawai menunggu ketukan palu.
Fasilitasi mediasi dengan tenggat dan pastikan belanja wajib tetap berjalan|2|Palu diketuk pukul 23.40. Semua bernapas.
Kirim surat teguran|1|Dibaca, difotokopi, dan dirapatkan.
Potong anggaran seluruh daerah|0|Yang terpotong lebih dulu adalah layanan puskesmas.
Biarkan sampai selesai sendiri|0|Selesai, sesudah sekolah berhenti membayar listrik.

pus|ekonomi|keuda||Uang daerah mengendap di bank|Triwulan ketiga, belanja {r} baru 31 persen. Bunganya rajin, proyeknya tidur.
Dampingi pengadaan sejak awal tahun dan pantau tiap pekan|2|Belanja mengalir dan toko bangunan buka lebih pagi.
Umumkan peringkat serapan|1|Yang terbawah malu, lalu membeli banyak kursi.
Perintahkan habiskan sebelum Desember|0|Desember penuh seminar di hotel.
Tarik semua dananya|0|Jalan desa berhenti di tikungan.

pus|tertib|polpum||Ketegangan antarkelompok menjelang pilkada|Baliho di {r} saling menutupi. Warganya juga mulai saling mendiamkan.
Aktifkan forum kerukunan, dengarkan kedua pihak, dan jaga netralitas ASN|2|Kedua kubu menonton bola bersama. Balihonya dibongkar bersama juga.
Tambah patroli gabungan|1|Aman di jalan, panas di grup pesan.
Dukung pihak yang lebih besar|0|Netralitas Anda disidangkan.
Matikan internet daerah|0|Kabar burung terbang tanpa internet.

pus|banjir|adwil|Sulawesi Tengah,Nusa Tenggara Barat,Sumatera Barat,Aceh,Maluku Utara,Bengkulu|Pos bencana hanya papan nama|Kunjungan ke {r}: posnya ada, perahu karetnya bocor, petugasnya merangkap penjaga parkir.
Tetapkan standar layanan, latih petugas, dan bantu alat bersama daerah|2|Simulasi berikutnya selesai dalam sebelas menit.
Kirim perahu baru|1|Perahunya bagus. Pompanya tertinggal.
Beri penghargaan supaya semangat|0|Pialanya dipakai mengganjal perahu bocor.
Tutup posnya|0|Gempa datang tanpa memeriksa jadwal penutupan.

pus|sehat|bangda|Nusa Tenggara Timur,Papua Pegunungan,Sulawesi Barat,Kalimantan Barat,Aceh|Angka stunting sulit turun|{r} punya 14 program stunting dan 14 rapat, tetapi satu timbangan rusak.
Satukan program sampai posyandu dan perbaiki alat ukurnya|2|Datanya jujur dan anak-anaknya mulai naik berat.
Bagikan makanan tambahan sebulan|1|Naik sebulan, lalu turun lagi.
Ganti nama programnya|0|Namanya segar, angkanya sama.
Minta laporan yang lebih baik|0|Laporannya jauh lebih baik daripada anaknya.

pus|didik|bpsdm||Pelatihan camat dan lurah tidak dipakai|Peserta dari {r} pulang membawa tas dan sertifikat. Tasnya paling sering dipakai.
Ubah jadi latihan kasus nyata dengan pendampingan tiga bulan|2|Peserta menyelesaikan satu masalah warganya sebagai ujian.
Tambah satu hari praktik|1|Lebih baik, meski praktiknya di hotel.
Perbagus tasnya|0|Ada yang mendaftar dua kali.
Hapus pelatihannya|0|Lurah baru belajar dari grup pesan.

pus|layanan|pemdes||Kepala desa bingung aturan dana desa|Kepala desa di {r} menerima enam pedoman dari empat kantor. Semuanya “terbaru”.
Satukan pedoman jadi satu buku pendek dan buka layanan tanya|2|Bukunya 24 halaman dan benar-benar dibaca.
Kirim tim sosialisasi|1|Paham siang itu, lupa ketika timnya pulang.
Tambah pedoman ketujuh|0|Kepala desa memakainya sebagai alas gelas.
Ancam dengan sanksi|0|Dana desa berhenti karena semua takut tanda tangan.

pus|tertib|otda||Peraturan daerah saling bertentangan|Di {r}, satu perda mewajibkan pedagang tutup malam, perda lain mewajibkan pasar malam.
Kaji bersama biro hukum daerah dan dampingi perubahannya|2|Pedagang kini hanya melanggar jam tidurnya.
Terbitkan surat penjelasan|1|Surat itu dipajang oleh kedua pihak.
Batalkan semua perda|0|Kewenangannya tidak begitu, dan daerah menggugat.
Biarkan petugas memilih|0|Petugas memilih libur.

pus|layanan|itjen||Aduan jual beli jabatan|Surat dari {r} menyebut tarif lengkap, seperti daftar menu.
Turunkan tim periksa, lindungi pelapor, dan hentikan pelantikan sementara|2|Tiga nama dibatalkan. Pelapornya tetap aman.
Minta penjelasan tertulis kepala daerah|1|Penjelasannya sembilan halaman dan tidak menjawab.
Teruskan nama pelapornya ke daerah|0|Pelapornya dimutasi ke pulau terluar.
Simpan sampai pilkada usai|0|Tarifnya naik karena dianggap restu.

pus|lalin|bangda|DKI Jakarta,Jawa Barat,Banten,Jawa Timur,Sumatera Utara,Sulawesi Selatan|Angkutan antarkota tidak tersambung|Bus kota di {r} berhenti tepat di garis batas. Penumpangnya jalan kaki 300 meter.
Fasilitasi kerja sama antardaerah untuk rute dan biaya|2|Busnya melewati batas dan tidak ada yang marah.
Bangun halte besar di perbatasan|1|Teduh untuk berjalan kaki.
Minta warga membeli motor|0|Macetnya kini lintas kabupaten.
Tunggu pemekaran daerah|0|Nanti garis batasnya malah bertambah.

pus|hunian|bskdn||Inovasi daerah berhenti di piala|{r} menang lomba inovasi tiga kali. Aplikasinya tidak bisa dibuka sejak lomba.
Nilai ulang dari manfaat dan sebarkan yang masih dipakai warga|2|Yang menang ternyata papan tulis di sebuah kelurahan.
Beri dana lanjutan untuk semua|1|Sebagian hidup lagi, sebagian ganti logo.
Tambah kategori lomba|0|Pialanya kini lebih banyak daripada penggunanya.
Hapus arsip aplikasinya|0|Hilang juga data 4.000 warga.
`.trim().split('\n\n').map(b => { const [h, ...a] = b.split('\n'), [w, k, pj, r, t, q] = h.split('|'); return {w, k, pj, r: r ? r.split(',') : [], t, q, a: a.map(x => { const [n, m, z] = x.split('|'); return [n, +m, z]; })}; });
// Program bulanan: [nama, bidang, keterangan]
const NASG = {
 prov: [['Perbaikan jalan provinsi', 'lalin', 'Tambal, lebarkan, dan sambungkan antarkabupaten'], ['Bantuan pompa dan tanggul', 'banjir', 'Untuk pesisir dan daerah aliran sungai'], ['Dokter keliling', 'sehat', 'Layanan spesialis untuk kecamatan jauh'], ['Beasiswa SMK dan magang', 'didik', 'Lulusan langsung terhubung dengan pabrik'], ['Pasar tani antarkabupaten', 'ekonomi', 'Panen satu daerah dibeli daerah lain'], ['Rumah layak huni', 'hunian', 'Gotong royong bersama desa'], ['Pengolahan sampah regional', 'sampah', 'Patungan beberapa kabupaten'], ['Pelatihan Satlinmas', 'tertib', 'Kesiapsiagaan sampai tingkat desa'], ['Satu data bantuan sosial', 'sosial', 'Semua kabupaten memakai data yang sama'], ['Loket terpadu keliling', 'layanan', 'Pajak, perizinan, dan kependudukan'], ['Festival budaya kabupaten', 'budaya', 'Kesenian desa naik panggung provinsi']],
 pus: [['Pembinaan standar pelayanan minimal', 'layanan', 'Pendidikan, kesehatan, dan layanan dasar lain terukur di daerah'], ['Kerja sama angkutan antardaerah', 'lalin', 'Rute menembus batas kota'], ['Penguatan pos bencana dan pemadam', 'banjir', 'Alat, pelatihan, dan waktu tanggap'], ['Pendampingan penurunan stunting', 'sehat', 'Data satu pintu sampai posyandu'], ['Sekolah lapangan camat', 'didik', 'Belajar dari kasus nyata'], ['Percepatan belanja daerah', 'ekonomi', 'Pengadaan dimulai sejak awal tahun'], ['Penataan kawasan perbatasan', 'hunian', 'Jalan, pasar, dan rumah warga'], ['Kerja sama pengolahan sampah', 'sampah', 'Pendampingan perjanjian antardaerah'], ['Pembinaan Satpol PP dan Satlinmas', 'tertib', 'Pelatihan humanis dan standar yang sama'], ['Perlindungan sosial terpadu', 'sosial', 'Data kependudukan dipakai bersama'], ['Forum kerukunan daerah', 'budaya', 'Ruang bertemu sebelum ada masalah']]};
const NASQ = [
 ['Selain memimpin provinsi, gubernur juga berperan sebagai apa?', ['Wakil pemerintah pusat di daerah', 'Atasan langsung semua kepala desa', 'Ketua DPRD provinsi'], 0],
 ['Siapa yang mengevaluasi rancangan APBD kabupaten dan kota?', ['Gubernur', 'Ketua DPR', 'Camat'], 0],
 ['Siapa yang mengevaluasi rancangan APBD provinsi?', ['Menteri Dalam Negeri', 'Bupati terdekat', 'Gubernur provinsi tetangga'], 0],
 ['Manakah yang termasuk urusan pemerintahan absolut?', ['Pertahanan', 'Kebersihan', 'Perpustakaan'], 0],
 ['Urusan yang dampaknya lintas kabupaten dan kota dalam satu provinsi menjadi kewenangan siapa?', ['Pemerintah provinsi', 'Pemerintah desa', 'Kelurahan'], 0],
 ['Pengelolaan SMA dan SMK menjadi kewenangan siapa?', ['Pemerintah provinsi', 'Pemerintah kota', 'Kecamatan'], 0],
 ['Undang-undang yang mengatur pemerintahan daerah adalah?', ['UU 23 Tahun 2014', 'UU 5 Tahun 1960', 'UU 13 Tahun 2003'], 0],
 ['Pelimpahan sebagian urusan pusat kepada gubernur sebagai wakil pemerintah pusat disebut?', ['Dekonsentrasi', 'Desentralisasi fiskal', 'Pemekaran'], 0],
 ['Penugasan dari pemerintah pusat kepada daerah untuk melaksanakan sebagian urusannya disebut?', ['Tugas pembantuan', 'Mutasi', 'Audiensi'], 0],
 ['Peraturan tentang standar pelayanan minimal adalah?', ['PP 2 Tahun 2018', 'PP 94 Tahun 2021', 'PP 28 Tahun 2018'], 0],
 ['Siapa yang mengoordinasikan pembinaan penyelenggaraan pemerintahan daerah secara nasional?', ['Menteri Dalam Negeri', 'Menteri Luar Negeri', 'Panglima TNI'], 0],
 ['Urusan wajib pelayanan dasar mencakup hal berikut, kecuali?', ['Pariwisata', 'Kesehatan', 'Pendidikan'], 0],
 ['Dirjen di kementerian termasuk jabatan apa?', ['Pimpinan tinggi madya', 'Pengawas', 'Pelaksana'], 0],
 ['Dua provinsi bersengketa soal batas. Langkah awal yang tepat?', ['Mempertemukan keduanya dengan peta dan dokumen', 'Mendukung provinsi yang lebih besar', 'Membiarkan sampai reda'], 0]];
// Surat dan undangan khusus tingkat provinsi dan kementerian (format sama dengan SURATMEJA)
const SURATNAS = `
n|Undangan|Kepala daerah wilayah binaan|Peresmian jembatan gantung|“Mohon berkenan menjadi orang pertama yang menyeberang.” Tidak dijelaskan alasannya.
Hadir setelah hasil uji bebannya dikirim|Jembatannya aman. Anda menyeberang ditemani dua kambing.|c5 d1 b1
Wakilkan kepada pejabat teknis|Ia memeriksa bautnya sambil memotong pita.|c2 k1
Menolak karena takut ketinggian|Alasannya bocor ke media lokal.|c-3 s2

n|Memo|Sekretariat pimpinan|Bahan paparan diminta malam ini|Diminta 40 halaman. Biasanya yang dibaca halaman pertama.
Kirim satu halaman inti dengan lampiran data|Pimpinan membacanya sampai selesai. Itu jarang.|k5 b1
Kirim 40 halaman penuh|Halaman 23 berisi resep rendang. Tidak ada yang sadar.|k1 s8
Kirim paparan tahun lalu|Tahunnya masih tertulis besar di sampul.|k-5 i-4

n|Permintaan|Rombongan DPRD kabupaten|Konsultasi 35 orang|Topiknya satu kalimat. Rombongannya dua bus.
Terima perwakilan dan sediakan jawaban tertulis untuk semua|Selesai satu jam dan jawabannya bisa dipakai ulang.|k3 c2 b1
Terima semuanya di aula|Sesi foto lebih lama daripada konsultasinya.|k-1 s5
Alihkan ke pertemuan daring|Hemat dua bus. Tiga orang lupa menutup kamera.|k2 c1

n|Telepon|Teman lama di Surakarta|“Kapan pulang?”|Di belakang suaranya terdengar penjual tahu kupat yang Anda kenal.
Pulang akhir pekan dan sarapan bersama|Balaikota masih sama. Anda ditanya jalan oleh wisatawan.|s-14 u-3 b1
Janji bulan depan|Ia tertawa. Bulan lalu juga begitu.|s2
Minta dikirimi tahu kupat|Datang dalam keadaan pasrah, tetapi enak.|s-6 u-1

n|Undangan|Universitas|Diskusi kebijakan daerah|Pembicara lainnya seorang pengkritik Anda yang paling rajin.
Hadir dan jawab dengan data|Kalian bertukar nomor dan satu usulannya Anda pakai.|c5 m3 b1
Hadir dan membacakan sambutan|Mahasiswa mulai menghitung lampu gantung.|c-1
Minta pembicaranya diganti|Undangannya dibacakan di atas panggung.|c-6

n|Surat|Perangkat desa terluar|Kiriman foto dan satu pertanyaan|“Kami sudah mengisi laporan 12 kali. Apakah ada yang membaca?”
Telepon langsung dan pangkas laporannya jadi satu|Mereka mengirim madu hutan. Anda laporkan sebagai gratifikasi, lalu dibagikan.|c6 i3 k2 b1
Balas dengan ucapan terima kasih|Balasannya dipajang. Laporan ke-13 tetap diminta.|c1
Minta mereka mengisi survei kepuasan|Itu menjadi laporan ke-13.|c-5

n|Penawaran|Perusahaan konsultan|Kajian cepat untuk semua daerah|“Tiga hari jadi. Nama daerahnya tinggal diganti.”
Tolak dan pakai data dinas serta kampus daerah|Lebih lama, tetapi isinya benar.|k4 i4 b1
Coba untuk satu daerah|Kajiannya menyebut pantai di kabupaten pegunungan.|k-2
Setujui untuk semua|Pemeriksa menemukan 38 kajian kembar.|i-12 k-5

n|Laporan|Staf ahli muda|Menemukan salah hitung di laporan Anda|Ia berdiri di pintu sambil memegang kertas dan keberanian terakhirnya.
Ucapkan terima kasih dan perbaiki hari itu juga|Laporannya benar dan ia berani bicara lagi.|i5 k3 b1
Minta ia menulis nota dinas|Notanya sampai setelah laporannya dikirim.|k-2
Katakan itu sudah disengaja|Menteri menemukan salah hitung yang sama.|i-8 k-4
`.trim().split('\n\n').map(b => { const [j, ...p] = b.split('\n'), [u, jn, dr, n, q] = j.split('|'); return {u, jn, dr, n, q, p: p.map(x => { const [a, h, e] = x.split('|'); return [a, h, Object.fromEntries(e.split(' ').map(y => [y[0], +y.slice(1)]))]; })}; });
SURATMEJA.push(...SURATNAS);
