// Isi meja kerja: konsep dan usulan yang menunggu persetujuan, surat dan undangan, pinjaman pegawai, dan belanja pribadi.
/* Persetujuan. siapa | judul | isi | 1 layak, 0 kembalikan | alasan | jawaban bila ditanya dulu
   siapa: peg = kasubag, sekretaris, pimpinan unit; kel = lurah dan kasi kelurahan; kec = kecamatan; pim = kepala perangkat daerah; atas = Sekda dan kepala daerah; selain itu id perangkat daerah. */
const PARAF_LAMA = PARAF.length;
for (const b of `
peg|Kenaikan gaji berkala {n}|Masa kerja genap dua tahun, SK terakhir dan penilaian kinerja terlampir.|1|Haknya sudah jatuh tempo dan berkasnya lengkap.|“SK terakhir sudah saya cocokkan dengan arsip.”
peg|Izin belajar S2 {n}|Kuliahnya malam, biaya sendiri, jurusannya sesuai tugas, dan tidak mengganggu jam kerja.|1|Izin belajar atas biaya sendiri tidak mengganggu pelayanan.|“Kuliahnya Jumat malam dan Sabtu. Jadwalnya terlampir.”
peg|Cuti melahirkan {n}|Diajukan bulan ini dengan surat dokter. Tugasnya sudah dibagi kepada dua rekan.|1|Cuti melahirkan adalah hak pegawai.|“Rekan satu ruangan sudah tahu bagiannya masing-masing.”
peg|Izin tidak masuk {n}, ketiga kali bulan ini|Alasannya “urusan keluarga”. Dua izin sebelumnya jatuh pada hari Jumat.|0|Polanya perlu dibicarakan dulu, bukan langsung disetujui.|“Kalau boleh jujur, saya juga belum pernah diberi tahu urusannya apa.”
peg|Pencairan lembur 12 orang|Tertulis lembur sampai pukul 23.00, padahal mesin absen mencatat pulang pukul 17.10.|0|Lembur harus sesuai catatan kehadiran.|“Daftarnya disalin dari bulan lalu, Pak, Bu. Belum sempat dicek.”
peg|Lembur piket malam tahun baru|Enam orang, jam kerja sesuai absen, surat tugas terlampir.|1|Surat tugas dan catatan kehadirannya cocok.|“Absennya sudah saya lampirkan per orang.”
peg|Usulan pensiun {n}|Mencapai batas usia pensiun enam bulan lagi. Berkas keluarga dan SK lengkap.|1|Pengajuan lebih awal membuat hak pensiun tidak terlambat.|“Beliau hanya minta acara perpisahannya jangan pakai organ tunggal.”
peg|Pembelian kertas dan tinta|Jumlahnya dua kali lipat triwulan lalu, sementara surat sekarang banyak yang elektronik.|0|Kebutuhannya perlu dihitung ulang.|“Kami pakai angka tahun kemarin supaya aman.”
peg|Servis kendaraan dinas|Rem mobil layanan sudah tipis. Ada tiga penawaran dan dipilih bengkel dengan harga wajar.|1|Menyangkut keselamatan dan penawarannya wajar.|“Penawaran ketiga lebih murah, tetapi tidak bergaransi.”
peg|Peminjaman mobil dinas untuk mudik|{n} berjanji mengisi bensin sendiri dan mencuci mobilnya.|0|Kendaraan dinas tidak dipakai untuk kepentingan pribadi.|“Kata beliau, tahun-tahun dulu biasanya boleh.”
peg|Laporan harta kekayaan pejabat|Dua pejabat belum melapor, tetapi konsep surat menyebut “semua sudah lapor”.|0|Laporannya tidak sesuai kenyataan.|“Rencananya mereka lapor besok. Jadi saya tulis sudah.”
peg|Penunjukan pelaksana harian|Kepala bidang cuti lima hari. Penggantinya setingkat dan surat perintahnya jelas masa berlakunya.|1|Pekerjaan bidang tetap berjalan.|“Penggantinya sudah bersedia dan sudah tahu berkas yang mendesak.”
peg|Honor narasumber|Narasumbernya pegawai kantor sendiri dan materinya dibacakan dari internet.|0|Tidak layak dibayar sebagai narasumber.|“Yang tanda tangan daftar hadir memang hanya panitia.”
peg|Penilaian kinerja {n}|Diberi predikat Sangat Baik, tetapi empat dari enam targetnya belum tercapai.|0|Predikat harus mengikuti capaian.|“Orangnya baik sekali. Saya tidak enak menulis yang lain.”
peg|Pindah ruang kerja|Ruang arsip lembap. Berkas dipindah ke lantai dua dan ada daftar isinya.|1|Arsip lebih aman dan mudah dicari.|“Semut di ruang lama sudah punya struktur organisasi sendiri.”
peg|Surat teguran pertama untuk {n}|Terlambat sebelas kali sebulan. Sudah dipanggil dan ada berita acaranya.|1|Tegurannya bertahap dan berdasar catatan.|“Yang bersangkutan mengakui dan minta dibina.”
kel|Surat keterangan tidak mampu|Pemohon memiliki dua mobil di alamat yang sama. Pengantar RT ada.|0|Keadaan pemohon perlu dicek ke rumahnya.|“Ketua RT-nya sungkan menolak karena masih saudara.”
kel|Surat keterangan usaha warung|Warungnya sudah difoto petugas, KTP dan pengantar RT lengkap.|1|Usahanya ada dan berkasnya lengkap.|“Saya sekalian beli gorengan waktu mengecek.”
kel|Izin keramaian hajatan di jalan kampung|Jalan ditutup semalam. Ada jalur pengganti, izin tetangga, dan nomor panitia.|1|Warga lain tetap bisa lewat.|“Tetangganya setuju asal organ tunggal berhenti pukul sepuluh.”
kel|Penggunaan balai kelurahan|Dipakai jualan produk kesehatan dengan hadiah panci untuk lansia.|0|Fasilitas umum tidak untuk promosi yang berisiko menipu lansia.|“Pancinya bagus, tetapi obatnya tidak ada izin edarnya.”
kel|Dana kerja bakti RW|Rincian konsumsi, sapu, dan karung jelas. Nilainya sesuai kegiatan.|1|Rinciannya wajar dan bisa dicek.|“Sisanya dikembalikan ke kas RW.”
kel|Laporan pendataan lansia|Jumlahnya persis sama dengan tahun lalu, sampai ke tanda bacanya.|0|Pendataannya belum dilakukan ulang.|“Kami yakin lansianya masih sama.”
kec|Rekomendasi izin kegiatan pasar malam|Belum ada persetujuan warga sekitar, parkirnya direncanakan di trotoar.|0|Dampak ke warga dan pejalan kaki belum diatur.|“Penyelenggaranya bilang trotoar kan lebar.”
kec|Pembagian bantuan alat posyandu|Dibagi menurut jumlah balita, daftarnya ditandatangani semua lurah.|1|Pembagiannya punya dasar yang jelas.|“Satu kelurahan malah menyerahkan jatahnya untuk yang lebih butuh.”
kec|Laporan musyawarah rencana pembangunan|Usulan prioritas lengkap dengan lokasi, foto, dan jumlah penerima manfaat.|1|Siap dibawa ke tingkat kota.|“Peserta perempuan dan penyandang disabilitas juga hadir.”
kec|Penggantian ketua lembaga warga|Diusulkan oleh dua orang tanpa musyawarah. Ketua lama tidak diberi tahu.|0|Pergantian pengurus harus lewat musyawarah.|“Mereka bilang nanti saja diberi tahu kalau sudah jadi.”
damkar|Jadwal inspeksi gedung bertingkat|Dimulai dari rumah sakit, hotel, dan pasar yang belum pernah diperiksa tahun ini.|1|Prioritasnya tepat menurut risiko.|“Pasar kami dahulukan karena kabelnya paling ruwet.”
damkar|Penggantian selang bocor|Hasil uji tekanan menunjukkan empat selang rusak. Harga sesuai katalog.|1|Peralatan yang rusak membahayakan petugas.|“Selang nomor tujuh sudah seperti air mancur.”
damkar|Sertifikat proteksi kebakaran sebuah mal|Dua hidran kering saat diuji, tetapi konsepnya menyatakan layak.|0|Belum layak sampai hidrannya berfungsi.|“Pengelola berjanji memperbaiki bulan depan.”
damkar|Regu piket malam|Satu regu hanya tiga orang, minimal enam untuk satu mobil pemadam.|0|Personel yang kurang membahayakan regu.|“Yang lain ikut lomba voli, Komandan.”
damkar|Pelatihan pemadaman di kampung padat|Melibatkan RT, memakai alat sederhana, dan ada lahan aman untuk praktik.|1|Warga jadi penolong pertama yang siap.|“Ibu-ibu minta sesi khusus tabung gas.”
damkar|Laporan evakuasi sarang tawon|Lengkap dengan waktu, lokasi, foto, dan nama petugas.|1|Laporannya bisa dipakai untuk evaluasi.|“Petugasnya disengat dua kali dan tetap tersenyum di foto.”
satpol|Surat perintah penertiban PKL|Sudah ada sosialisasi, peringatan tertulis, dan lokasi pindah. Tim memakai atribut lengkap.|1|Tahapannya terpenuhi dan ada jalan keluarnya.|“Pedagang sudah melihat tempat barunya kemarin.”
satpol|Penertiban tanpa surat perintah|Usulan berangkat malam ini, suratnya “menyusul besok”.|0|Penertiban harus memiliki dasar tugas tertulis.|“Kami khawatir kalau besok mereka sudah pindah.”
satpol|Pengembalian barang sitaan|Gerobak dikembalikan setelah pemilik mengikuti sidang dan menunjukkan bukti.|1|Prosesnya selesai dan barangnya jelas.|“Pemiliknya sekalian minta diajari aturan jam jualannya.”
satpol|Berkas penyidikan pelanggaran perda|Keterangan saksi belum ditandatangani dan foto lokasinya tidak bertanggal.|0|Bukti seperti ini mudah dibatalkan.|“Saksinya bilang nanti saja kalau sudah pulang kampung.”
satpol|Pelatihan komunikasi anggota|Materinya menghadapi warga marah dan pemakaian kamera badan.|1|Mendukung penertiban yang manusiawi.|“Simulasinya pakai emak-emak sungguhan sebagai pemeran.”
satpol|Rencana patroli Car Free Day|Pembagian titik, jam, dan pos anak hilang sudah ada di peta.|1|Pembagian tugasnya jelas.|“Tahun lalu ada tujuh anak hilang dan satu suami.”
dishub|Penutupan jalan untuk syuting|Hari Senin pukul 07.00 di jalur menuju sekolah, jalan pengganti belum dibuat.|0|Waktunya bertabrakan dengan jam sekolah.|“Sutradaranya suka cahaya pagi, katanya.”
dishub|Perubahan waktu lampu lalu lintas|Berdasarkan hitungan kendaraan tujuh hari dan sudah diuji satu simpang.|1|Datanya cukup dan sudah diuji.|“Antreannya turun dari 90 meter menjadi 40.”
dishub|Hasil uji kendaraan sebuah bus|Remnya di bawah batas, tetapi ditulis “lulus dengan catatan”.|0|Rem tidak boleh lulus dengan catatan.|“Sopirnya bilang remnya hanya malu kalau dites.”
dishub|Tarif parkir acara konser|Dipatok lebih tinggi dari tarif daerah dan tanpa karcis.|0|Tarif harus sesuai peraturan dan memakai karcis.|“Panitianya bilang penonton konser biasanya tidak menawar.”
dishub|Usulan halte dekat puskesmas|Ada data penumpang lansia, luas trotoar cukup, dan warga mendukung.|1|Kebutuhannya jelas dan lokasinya memungkinkan.|“Usulannya datang dari kader posyandu lansia.”
dinkes|Obat puskesmas hampir kedaluwarsa|Usul dibagikan cepat-cepat ke pasien supaya tidak terbuang.|0|Obat harus sesuai kebutuhan pasien, sisanya dimusnahkan sesuai prosedur.|“Tanggalnya masih aman sampai Kamis, Dok.”
dinkes|Jadwal vaksin keliling|Rantai dingin, tenaga, dan kelurahan sasaran sudah lengkap.|1|Pelaksanaannya siap.|“Termos vaksinnya sudah kami uji semalaman.”
dinkes|Kerja sama rumah sakit untuk rujukan malam|Nomor petugas, waktu tanggap, dan pembagian biaya tertulis jelas.|1|Pasien malam hari mendapat kepastian.|“Sudah kami coba telepon pukul dua pagi. Diangkat.”
dinkes|Siaran pers kasus demam berdarah|Mencantumkan nama dan alamat lengkap pasien.|0|Data pasien wajib dilindungi.|“Biar warga percaya kasusnya sungguhan.”
disdik|Izin studi wisata sekolah|Biayanya wajib untuk semua murid, yang tidak ikut diberi tugas pengganti 40 halaman.|0|Memberatkan orang tua dan menghukum yang tidak mampu.|“Sekolahnya bilang orang tua tidak ada yang protes di grup.”
disdik|Penempatan guru pengganti|Menutup kekosongan dua guru cuti di sekolah yang berdekatan.|1|Murid tetap belajar.|“Gurunya bersedia dan rumahnya hanya sepuluh menit.”
disdik|Perbaikan toilet sekolah|Foto kerusakan, hitungan biaya, dan jadwal kerja saat libur sudah lengkap.|1|Dikerjakan tanpa mengganggu pelajaran.|“Murid kelas satu yang paling semangat menandatangani usulannya.”
disdik|Seragam wajib dari satu toko|Surat meminta orang tua membeli di toko yang ditunjuk sekolah.|0|Sekolah tidak boleh mewajibkan toko tertentu.|“Tokonya memberi diskon untuk ruang guru.”
dpupr|Pembayaran proyek saluran|Foto lapangan menunjukkan panjang 80 meter, tagihannya 120 meter.|0|Volume tagihan harus sama dengan pekerjaan.|“Kontraktornya bilang yang 40 meter ada di bawah tanah.”
dpupr|Tambal jalan darurat|Tiga lubang di jalur ambulans, dikerjakan malam ini dengan rambu dan lampu.|1|Mendesak dan aman dikerjakan.|“Rumah sakitnya yang pertama kali melapor.”
dpupr|Perubahan desain jembatan|Lebar trotoar dihapus agar biaya turun, tanpa kajian keselamatan.|0|Penghapusan trotoar perlu kajian lebih dulu.|“Pejalan kakinya kan bisa jalan di pinggir.”
dpupr|Pengerukan saluran sebelum hujan|Titiknya diambil dari catatan genangan tiga tahun terakhir.|1|Prioritasnya berdasar data.|“Kami mulai dari saluran yang warganya sudah hafal nama kodoknya.”
perkim|Penerima rumah tidak layak huni|Dipilih dari hasil kunjungan rumah dan diumumkan di kelurahan.|1|Pemilihannya terbuka.|“Satu penerima mundur karena anaknya sudah mapan. Kami salut.”
perkim|Penghuni baru rusunawa|Tiga penghuni ternyata sudah punya rumah sendiri.|0|Rusunawa untuk warga yang belum memiliki rumah.|“Katanya rumah yang itu mau dikontrakkan.”
dinsos|Usulan penerima bantuan|Datanya belum dicocokkan. Dua penerima sudah meninggal.|0|Data harus diperbarui sebelum bantuan disalurkan.|“Keluarganya masih rajin datang mengambil.”
dinsos|Pemulangan orang telantar|Keluarganya sudah dihubungi, ada pendamping, dan tiket sesuai tujuan.|1|Aman bagi yang dipulangkan.|“Adiknya menangis di telepon. Sudah empat tahun tidak bertemu.”
dp3a|Rilis kasus kekerasan anak|Menyebut nama sekolah, kelas, dan inisial lengkap korban.|0|Korban mudah dikenali. Identitasnya harus dilindungi.|“Wartawannya minta yang lengkap.”
dp3a|Kelas pengasuhan untuk ayah|Jadwalnya Sabtu pagi, ada tempat bermain anak.|1|Waktunya cocok dan anaknya terurus.|“Pendaftarnya kebanyakan didaftarkan istri.”
dkpp|Pasar pangan murah|Harga di bawah pasar, stok dibatasi per keluarga, dan lokasinya bergilir.|1|Bantuannya lebih merata.|“Batasnya lima kilo supaya tidak diborong tengkulak.”
dkpp|Surat kesehatan hewan kurban|Diterbitkan untuk 40 ekor, yang diperiksa baru 12 ekor.|0|Semua hewan harus diperiksa sebelum surat terbit.|“Yang 28 kelihatannya sehat dari jauh.”
dlh|Izin pembuangan limbah usaha batik|Alat pengolahnya belum terpasang, pemilik berjanji menyusul.|0|Limbah pewarna tidak boleh dibuang sebelum diolah.|“Sungainya memang jadi berwarna, tetapi katanya cantik.”
dlh|Jadwal baru truk sampah|Mengikuti jam pasar dan sudah disepakati pedagang.|1|Sampah terangkut tanpa menghambat pasar.|“Sopirnya senang karena tidak lagi parkir di tengah lapak bayam.”
dukcapil|Perubahan data tanpa dokumen|Pemohon minta tahun lahirnya dimudakan lima tahun untuk melamar kerja.|0|Perubahan data wajib punya bukti sah.|“Beliau bilang jiwanya memang masih muda.”
dukcapil|Layanan jemput bola ke panti|Alat rekam, jadwal, dan pendamping panti sudah siap.|1|Lansia mendapat dokumen tanpa harus antre.|“Ada 27 penghuni yang belum punya KTP elektronik.”
diskominfo|Aplikasi ke-41|Fungsinya sama dengan dua aplikasi yang sudah ada.|0|Lebih baik menyempurnakan yang sudah dipakai.|“Yang ini warnanya beda.”
diskominfo|Pengumuman pemeliharaan sistem|Jam gangguan, layanan pengganti, dan nomor bantuan tertulis jelas.|1|Warga tahu harus ke mana.|“Kami pilih Minggu dini hari, pemakainya paling sedikit.”
dinkop|Kurasi produk UMKM untuk pameran|Semua yang lolos ternyata satu keluarga.|0|Kurasinya perlu diulang dengan penilai yang netral.|“Keluarganya memang banyak yang usaha, sih.”
dinkop|Pendampingan izin edar sambal|Ada jadwal uji, biaya, dan pendamping untuk 15 pelaku usaha.|1|Pendampingannya sampai selesai.|“Kami sudah mencicipi. Tiga orang izin pulang cepat.”
disnaker|Rekomendasi perusahaan penyalur kerja|Izinnya sudah habis tiga bulan.|0|Penyalur tanpa izin membahayakan pencari kerja.|“Katanya perpanjangannya tinggal tanda tangan.”
disnaker|Pelatihan las bersertifikat|Pesertanya lulusan SMK yang belum bekerja, dan ada perusahaan yang siap menerima.|1|Pelatihannya terhubung dengan lowongan.|“Dua perusahaan sudah minta daftar pesertanya.”
dpmptsp|Izin usaha kafe di permukiman|Dokumen lengkap, tetapi lokasinya di zona yang melarang musik hidup.|0|Izinnya harus sesuai tata ruang.|“Pemiliknya bilang musiknya hanya akustik, tetapi ada drumnya.”
dpmptsp|Pemangkasan syarat ganda|Menghapus fotokopi yang datanya sudah ada di sistem.|1|Pelayanan lebih cepat tanpa mengurangi pemeriksaan.|“Selama ini fotokopinya kami pakai buat ganjal pintu.”
dispora|Sewa stadion untuk konser|Uang jaminan perbaikan rumput belum dicantumkan.|0|Risiko kerusakan lapangan belum dijamin.|“Penyelenggaranya janji penontonnya melompat pelan-pelan.”
dispersip|Pemusnahan arsip lama|Sudah lewat masa simpan, dinilai tim, dan ada berita acaranya.|1|Pemusnahannya sesuai prosedur.|“Tim menilai satu per satu, sampai menemukan foto pelantikan tahun 1987.”
disdag|Kontrak kios pasar|Satu nama menyewa sebelas kios dengan alamat yang sama.|0|Penguasaan kios oleh satu orang perlu diperiksa.|“Katanya buat sepuluh keponakannya.”
disdag|Relokasi pedagang selama renovasi|Tempat sementara, listrik, dan undian lapaknya diatur terbuka.|1|Pedagang tetap bisa berjualan.|“Undiannya disaksikan semua pedagang dan disiarkan langsung.”
disbudpar|Pemakaian bangunan cagar budaya|Panitia hendak memaku spanduk di dinding asli.|0|Bangunan cagar budaya tidak boleh dirusak.|“Pakunya kecil, katanya.”
disbudpar|Honor kelompok seni kampung|Tarifnya sesuai standar dan dibayar langsung ke kelompok.|1|Seniman menerima haknya penuh.|“Yang paling senior menari sejak tahun 1968.”
bappeda|Usulan program dadakan|Tidak ada dalam rencana kerja dan tidak ada datanya.|0|Program harus punya dasar perencanaan.|“Idenya muncul waktu sarapan tadi.”
brida|Kajian transportasi pelajar|Metode, responden, dan jadwalnya jelas.|1|Hasilnya bisa dipakai membuat kebijakan.|“Respondennya 600 murid. Jawaban paling jujur datang dari SMP.”
bapenda|Penghapusan denda pajak kafe|Diajukan tanpa alasan. Pemiliknya teman lama pegawai.|0|Keringanan harus punya dasar dan berlaku sama.|“Kami dulu satu bangku waktu SMA.”
bapenda|Pemasangan alat rekam transaksi|Lokasinya dipilih dari usaha dengan laporan yang tidak wajar.|1|Pengawasannya berdasar data.|“Restoran itu selalu antre, tetapi laporannya sepi terus.”
bpkad|Pencairan dana akhir tahun|Bukti pertanggungjawaban tahap sebelumnya belum masuk.|0|Tahap berikutnya menunggu bukti tahap sebelumnya.|“Kata mereka buktinya masih di mobil.”
bpkad|Penghapusan mobil dinas tua|Dinilai resmi dan dijual lewat lelang terbuka.|1|Penghapusan aset dilakukan terbuka.|“Mobilnya masih jalan, tetapi hanya mau belok kiri.”
bkpsdm|Mutasi mendadak|Memindahkan pegawai yang baru saja melaporkan pelanggaran.|0|Bisa dianggap balas dendam dan melemahkan pelaporan.|“Atasannya bilang ini penyegaran.”
bkpsdm|Pengumuman kelulusan CPNS|Nilai, peringkat, dan masa sanggah dicantumkan.|1|Pengumumannya terbuka dan bisa disanggah.|“Kami cocokkan tiga kali dengan data panitia pusat.”
kesbangpol|Dana hibah ormas|Laporan hibah tahun lalu belum diserahkan.|0|Laporan lama harus selesai lebih dulu.|“Ketuanya bilang bendaharanya sedang umrah.”
kesbangpol|Dialog lintas agama|Undangannya merata dan narasumbernya seimbang.|1|Kegiatannya merangkul semua pihak.|“Konsumsinya sudah kami pastikan bisa dimakan semua orang.”
bpbd|Status siaga hujan deras|Berdasar peringatan cuaca, tinggi air, dan kesiapan posko.|1|Dasarnya cukup dan warga perlu bersiap.|“Air di pos pantau naik 40 sentimeter sejak subuh.”
bpbd|Logistik pengungsian|Daftar bantuannya mencantumkan 300 selimut, gudang hanya mengeluarkan 180.|0|Jumlah di laporan dan gudang harus sama.|“Sisanya masih dicari yang tanda tangan.”
inspektorat|Laporan hasil pemeriksaan|Temuan utama dihapus dari ringkasan atas permintaan yang diperiksa.|0|Temuan tidak boleh dihilangkan.|“Mereka minta bahasanya diperhalus, lalu halus sekali sampai hilang.”
inspektorat|Rencana pemeriksaan berbasis risiko|Mendahulukan belanja besar dan unit yang sering diadukan.|1|Prioritas pemeriksaannya masuk akal.|“Ada dua unit yang langsung merapikan arsip begitu mendengar.”
setwan|Risalah rapat komisi|Pernyataan satu anggota diubah agar terdengar lebih sopan.|0|Risalah harus mencatat yang sebenarnya.|“Aslinya memakai kata yang tidak ada di kamus resmi.”
setda.b8|Sambutan Wali Kota|Datanya sudah dicek ke dinas dan panjangnya tiga menit.|1|Isinya benar dan ringkas.|“Bapak-bapak di belakang pasti berterima kasih.”
setda.b8|Susunan acara peresmian|Ada sembilan sambutan berurutan pada pukul satu siang.|0|Terlalu panjang dan tidak ramah tamu.|“Semua yang diundang minta bicara sebentar saja.”
setda|Rancangan keputusan tim kerja|Tugas, anggota, masa kerja, dan anggarannya jelas.|1|Siap ditetapkan.|“Anggotanya kami batasi sembilan supaya rapatnya selesai.”
pim|Perjanjian kinerja tahunan|Targetnya terukur, ada angka awal, dan penanggung jawabnya disebut.|1|Capaiannya bisa ditagih.|“Kepala bidang sudah menandatangani semuanya.”
pim|Perjalanan belajar ke luar daerah|Peserta 28 orang untuk melihat satu loket pelayanan.|0|Jumlah pesertanya tidak sebanding dengan manfaatnya.|“Loketnya kecil, jadi melihatnya bergantian.”
pim|Tanggapan temuan pemeriksa|Memuat bukti setoran, perbaikan prosedur, dan tenggat.|1|Tanggapannya lengkap.|“Bukti setorannya sudah dicek bank.”
pim|Penunjukan langsung pekerjaan|Pekerjaannya dipecah tiga agar tidak perlu tender.|0|Memecah paket untuk menghindari tender melanggar aturan.|“Penyedianya sama semua, jadi koordinasinya mudah.”
pim|Usulan promosi {n}|Nilai kinerjanya konsisten, rekam jejaknya bersih, dan sudah ikut pelatihan.|1|Syaratnya terpenuhi.|“Timnya malah takut kehilangan beliau.”
atas|Rancangan peraturan tarif baru|Kajian dampak ke warga miskin belum ada.|0|Dampaknya perlu dihitung lebih dulu.|“Kajiannya menyusul setelah peraturannya jadi.”
atas|Keputusan tanggap darurat banjir|Wilayah, masa berlaku, dan sumber dananya jelas.|1|Dana darurat bisa segera dipakai.|“Tiga posko sudah menunggu nomor keputusannya.”
atas|Pemberian penghargaan warga|Penerimanya diusulkan masyarakat dan sudah diverifikasi.|1|Usulannya terbuka dan layak.|“Penerimanya tukang tambal ban yang menambal lubang jalan sendiri.”
atas|Hibah tanah kota|Tanahnya masih bersengketa di pengadilan.|0|Aset yang bersengketa tidak bisa dihibahkan.|“Pemohonnya yakin pasti menang.”
atas|Seleksi terbuka kepala dinas|Panitia, jadwal, dan cara penilaian diumumkan sejak awal.|1|Seleksinya terbuka.|“Pendaftarnya sudah sebelas orang.”
atas|Kontrak iklan di gedung pemerintah|Pengiklannya perusahaan milik kerabat pejabat, tanpa penawaran lain.|0|Ada benturan kepentingan.|“Katanya biar cepat, tidak usah diumumkan.”
`.trim().split('\n')) { const [w, j, i, y, a, t] = b.split('|'); PARAF.push([j, i, +y, a, w, t]); }

/* Surat, undangan, dan telepon di meja. Baris pertama: siapa | jenis | dari | judul | isi. Berikutnya: respons | akibat | pengaruh.
   siapa: * semua, a ASN, s staf, p pejabat berbawahan, k pimpinan unit, w kepala daerah atau Sekda, l kelurahan, atau id perangkat daerah.
   Pengaruh: c k i s h t m seperti kejadian, d hari kerja, u uang pribadi dalam ratus ribu rupiah, b1 respons yang paling tepat. */
const SURATMEJA = `
*|Undangan|Panitia Hari Jadi Kota|Gladi bersih upacara, Sabtu pukul 05.30|Mohon hadir memakai batik Korpri. Konsumsi disediakan setelah gladi, “bukan sebelumnya”.
Hadir dan datang lebih awal|Anda dapat barisan depan dan kotak nasi pertama.|k3 c1 s5 b1
Minta perwakilan kantor yang hadir|Perwakilannya hafal lagu mars lebih baik daripada Anda.|t-2 k1
Jawab “siap” lalu ketiduran|Nama Anda dibacakan dua kali di pengeras suara.|k-4 c-2 s4

*|Undangan|Warga RW 07|Mantu, resepsi di gedung kelurahan|“Kedatangan Bapak/Ibu adalah kado terindah.” Di bawahnya ada nomor rekening.
Datang sebentar dan titip amplop pribadi|Tuan rumah bangga. Anda pulang dengan suvenir gelas.|c3 u-2 s-2 b1
Kirim karangan bunga atas nama pribadi|Bunganya lebih besar dari pelaminan.|c2 u-5
Pakai anggaran kantor untuk amplopnya|Bendahara menatap Anda lama sekali.|i-10 k-3
Tidak menjawab|Ada yang bertanya di grup RT: “Beliau sehat?”|c-2

*|Nota dinas|Bagian Umum|Hemat listrik gedung|AC disetel 25 derajat dan lampu dimatikan saat istirahat.
Terapkan dan jadwalkan petugas pengecek|Tagihan turun. Kipas angin pribadi bermunculan.|k2 i1 b1
Tempel pengumumannya saja|Dibaca oleh semua orang yang menunggu lift.|k0 s-1
Abaikan, ruangan Anda panas|Ruangan Anda disebut sebagai contoh. Contoh yang kurang baik.|k-2 h-1

*|Telepon|Wartawan media lokal|Minta tanggapan sore ini|“Cukup dua kalimat, Pak, Bu. Naskahnya tayang pukul empat.”
Minta pertanyaan tertulis, jawab dengan data|Beritanya berimbang dan kutipan Anda tidak dipotong.|c4 k1 s2 b1
Arahkan ke Diskominfo SP|Jawaban resminya keluar pukul lima. Beritanya sudah tayang.|c0 h1
Jawab spontan di telepon|Judul beritanya memakai kalimat yang Anda kira bercanda.|c-4 s6
Tidak diangkat|Beritanya menulis “belum dapat dihubungi”.|c-3

*|Undangan|Kampus di Surakarta|Menjadi pembicara kuliah umum|Temanya “Birokrasi Tanpa Basa-basi”. Honorariumnya sesuai standar kampus.
Hadir di luar jam kerja dan laporkan honornya|Mahasiswa bertanya tajam. Anda belajar juga.|m4 c2 s2 b1
Tawarkan rekan yang lebih paham|Rekan Anda tampil hebat dan mentraktir bakso.|h2 t1
Minta honornya dilipatgandakan|Kampus mengundang orang lain.|i-6 c-2

*|Surat pembaca|Bu Tarmi, pensiunan guru|Terima kasih dan satu koreksi|“Pelayanannya ramah. Hanya saja, di spanduk tertulis ‘apotik’, yang benar ‘apotek’.”
Balas dengan tulisan tangan dan perbaiki spanduknya|Suratnya dipajang Bu Tarmi di ruang tamu.|c4 k1 b1
Teruskan ke bagian humas|Spanduk baru datang. Kini tertulis “apootek”.|c1
Simpan sebagai kenang-kenangan|Bu Tarmi masih melewati spanduk itu setiap pagi.|c-1

a|Edaran|BKPSDM|Pengisian sasaran kinerja, tenggat Jumat|Sistem biasanya sibuk pada Jumat sore.
Isi hari ini juga|Selesai dalam sebelas menit. Rasanya seperti menang undian.|k3 s-2 b1
Isi Jumat pukul 16.00 bersama seluruh kota|Layarnya berputar. Anda dan 6.000 pegawai saling mendoakan.|s7 k-1
Salin punya tahun lalu|Targetnya masih menyebut kegiatan tahun 2025.|i-5 k-3

*|Surat|Forum anak kota|Minta audiensi soal taman bermain|Ditulis dengan spidol warna-warni dan ditandatangani 31 anak.
Terima mereka dan ajak melihat rencananya|Mereka menemukan perosotan yang menghadap tembok.|c5 s-3 d1 b1
Balas dengan surat resmi berkop|Mereka bangga, meski tidak paham artinya.|c1
Minta mereka mengisi formulir lebih dulu|Formulirnya kembali penuh gambar kucing.|c-2

*|Undangan|Pengurus Korpri|Donor darah di pendapa|Yang tekanan darahnya normal dapat susu dan telur.
Ikut donor|Kantong ke-200 milik Anda. Petugas bertepuk tangan.|c2 s-3 b1
Ajak satu ruangan|Tujuh orang ikut. Dua batal setelah melihat jarumnya.|t4 c2
Datang untuk telurnya saja|Petugas mencatat Anda sebagai “tamu tetap”.|c-1 s-2

*|Proposal|Panitia pengajian akbar|Permohonan sumbangan|Diantar langsung oleh lima orang, semuanya tersenyum.
Sumbang dari uang pribadi semampunya|Panitia mendoakan panjang umur dan lancar rezeki.|c2 u-1 b1
Jelaskan jalur hibah resmi beserta syaratnya|Mereka mengangguk dan mencatat tenggatnya.|k2 i2
Janjikan dana kantor tanpa dasar|Janji itu ditagih setiap pekan, juga oleh pemeriksa.|i-8 k-2

a|Undangan|Kelas olahraga pegawai|Senam Jumat pagi|Instrukturnya baru dan kabarnya sangat bersemangat.
Ikut sampai selesai|Otot yang Anda lupakan ikut melapor.|s-7 b1
Ikut sepuluh menit pertama|Cukup untuk foto kehadiran.|s-3 i-1
Pura-pura menerima telepon|Telepon itu berlangsung selama tiga lagu.|k-1 s-2

a|Surat|Bendahara kantor|Potongan iuran|Ada iuran dana sosial yang jumlahnya naik tanpa pemberitahuan.
Tanyakan rinciannya baik-baik|Ternyata salah ketik. Kelebihannya dikembalikan.|u1 i2 b1
Protes di grup besar|Rinciannya dibalas dengan foto buku kas dan nama Anda ditandai.|h-2 s3
Biarkan saja|Bulan depan naik lagi, juga salah ketik.|u-1

a|Undangan|Rekan satu angkatan|Reuni CPNS di warung soto|“Patungan. Yang jabatannya paling tinggi bayar parkir.”
Datang dan mendengarkan cerita lama|Anda pulang dengan tiga kontak dinas baru.|h4 s-6 u-1 b1
Titip salam|Salam Anda dibalas foto semangkuk soto.|s1
Datang lalu menawarkan investasi|Grup angkatan mendadak sepi.|h-5 c-1

s|Nota|Atasan|Tolong ketik ulang notulen|Tulisan tangan beliau menyerupai grafik gempa.
Ketik, lalu konfirmasi bagian yang tidak terbaca|Beliau sendiri juga tidak bisa membacanya. Kalian menyepakati isinya.|k3 m1 b1
Tebak isinya|“Rapat dihadiri 40 orang” ternyata “rapat dihadiri Pak Orang”.|k-3 s2
Minta rekaman suaranya|Rekamannya ada, lengkap dengan suara kerupuk.|k2 m1

s|Titipan|Warga di loket|Berkas ditinggal di meja Anda|“Tolong diurus ya, Mas, Mbak.” Di dalam map terselip uang lima puluh ribu.
Kejar warganya dan kembalikan uangnya|Ia kaget, lalu berkas aslinya diterima lewat jalur biasa.|i6 c3 b1
Serahkan kepada atasan bersama saksi|Tercatat sebagai penolakan gratifikasi.|i6 k1
Anggap uang kopi|Kopinya pahit. Mapnya dibawa petugas pengawas.|i-15 k-4 u1

s|Undangan|Karang taruna|Diminta jadi juri lomba kerupuk|Pesertanya 60 anak, dan setiap ibu merasa anaknya menang.
Terima dan bawa peraturan tertulis|Tidak ada banding. Anda dijuluki hakim kerupuk.|c3 s2 b1
Tawarkan jadi pembawa acara saja|Lebih aman dan suara Anda terkenal sekampung.|c2 s-2
Menilai sambil makan kerupuk peserta|Protes resmi diajukan oleh kelas satu SD.|c-3 s-3

p|Surat|Bawahan Anda|Usul kerja dari rumah setiap Senin|Alasannya, “Senin adalah hari yang berat bagi semua makhluk.”
Bahas target dan coba bergiliran sebulan|Targetnya tercapai dan loket tetap terisi.|t5 k1 b1
Tolak dengan penjelasan|Mereka paham, sambil menghela napas serempak.|t-2 k1
Setujui semua sekaligus|Senin itu Anda sendirian bersama telepon yang berdering.|t4 k-4 c-2

p|Laporan|Bawahan Anda|Dua staf tidak saling bicara|Gara-gara kursi dekat jendela. Pekerjaan mereka saling menunggu.
Ajak keduanya bicara dan atur kursi bergilir|Mereka baikan dan bersama-sama mengeluhkan AC.|t6 s2 b1
Pindahkan kursinya ke gudang|Keduanya bersatu, melawan Anda.|t-3 s2
Tunggu reda sendiri|Kini mereka berkirim surat resmi antarmeja.|t-5 k-2

p|Undangan|Inspektorat|Pembahasan tindak lanjut temuan|Tiga temuan lama masih terbuka. Mohon membawa bukti.
Hadir sendiri membawa bukti lengkap|Dua temuan ditutup hari itu juga.|k5 i3 d1 b1
Kirim staf tanpa berkas|Ia pulang membawa daftar pertanyaan baru.|k-3 t-3
Minta waktu satu pekan dan tepati|Temuan ditutup pekan berikutnya.|k2 i1

p|Memo|Pimpinan di atas Anda|“Tolong diperhatikan ya, ini saudara saya”|Terlampir lamaran magang seseorang.
Arahkan ke jalur magang yang terbuka untuk umum|Ia mendaftar seperti yang lain, dan ternyata memang pintar.|i5 s2 b1
Terima langsung tanpa seleksi|Pelamar lain bertanya di kolom komentar.|i-8 c-3
Balas “siap” dan tidak melakukan apa-apa|Pertanyaan yang sama datang lagi pekan depan.|s5

p|Telepon|Sekretariat|Data harus masuk satu jam lagi|Permintaannya bertanggal tiga hari lalu dan baru diteruskan.
Bagi tugas tiga orang dan kirim yang sudah pasti|Data utama terkirim, sisanya diberi catatan.|k4 t1 s3 b1
Kirim angka perkiraan|Angkanya dibacakan di rapat. Seseorang tahu angka sebenarnya.|i-5 k-3
Marah kepada yang meneruskan|Ia meminta maaf. Datanya tetap belum ada.|t-3 h-3 s4

k|Undangan|DPRD Kota|Rapat dengar pendapat komisi|Ada pertanyaan soal capaian dan keluhan warga.
Hadir sendiri dengan angka terbaru|Pertanyaannya tajam, jawabannya siap.|k5 c3 s4 d1 b1
Wakilkan ke sekretaris dengan bahan lengkap|Komisi menerima, dengan satu sindiran.|k1 t1
Minta dijadwal ulang mendadak|Rapat berikutnya dihadiri lebih banyak wartawan.|k-3 c-3

k|Surat|Serikat pekerja harian|Upah petugas harian terlambat|Sudah lewat sepekan. Mereka tetap bekerja sambil menulis surat ini.
Panggil bendahara hari ini dan beri tanggal pasti|Upah masuk lusa. Mereka mengirim pesan terima kasih.|t6 c3 k2 b1
Jelaskan bahwa sistem sedang gangguan|Mereka juga sedang gangguan, di dapur.|t-3 c-1
Minta mereka bersabar|Kesabaran tidak bisa dibelikan beras.|t-7 c-4

k|Penawaran|Penyedia barang|Demo produk sambil makan malam|“Santai saja, hanya perkenalan.” Lelangnya dibuka pekan depan.
Tolak dan undang presentasi terbuka di kantor|Empat penyedia datang dan harga turun.|i6 k2 b1
Datang, tetapi bayar sendiri|Makanannya enak. Fotonya beredar tanpa keterangan “bayar sendiri”.|i-3 c-3 u-3
Datang dan dibayari|Pemeriksa menanyakan menu yang Anda pesan.|i-14 k-4

k|Undangan|Dinas tetangga|Studi tiru ke kantor Anda|Tiga puluh orang ingin melihat cara kerja tim Anda.
Terima dan ajak staf yang bercerita|Staf Anda bangga dan bertukar nomor.|t5 h5 d1 b1
Kirimkan bahan lengkap dan tawarkan pertemuan daring|Pertemuannya lancar, kecuali yang lupa mematikan mikrofon.|h3
Tolak karena sibuk|Mereka pergi ke kota lain dan memujinya di media.|h-4

w|Undangan|Gubernur|Rapat koordinasi kepala daerah|Membahas banjir lintas wilayah dan harga pangan.
Hadir sendiri membawa usulan konkret|Usulan kota Anda masuk notulen halaman satu.|c4 k5 d1 b1
Wakilkan kepada pejabat yang menguasai data|Hasilnya baik, meski kursi depan kosong.|k2
Tidak mengirim siapa pun|Usulan kota lain yang dipakai.|k-5 c-2

w|Surat terbuka|Paguyuban difabel|Trotoar belum ramah kursi roda|“Kami mengundang Anda mencoba satu ruas saja dengan kursi roda.”
Terima undangannya dan coba sendiri|Dua ratus meter terasa dua kilometer. Perbaikannya langsung dijadwalkan.|c8 d1 s2 b1
Kirim tim teknis untuk mengukur|Laporannya rapi dan perbaikannya masuk antrean.|c2 k1
Balas dengan ucapan terima kasih|Suratnya dibalas foto trotoar yang sama.|c-4

w|Permintaan|Investor|Bertemu berdua di hotel|“Lebih nyaman tanpa staf, supaya bisa bicara terbuka.”
Undang ke Balaikota bersama DPMPTSP dan notulen|Pembicaraannya terbuka, dan memang terbuka.|i6 k3 b1
Datang berdua|Besoknya beredar foto tanpa penjelasan.|i-12 c-6
Minta proposal tertulis dulu|Proposalnya datang, tiga halaman pertama berisi foto matahari terbit.|i2 k1

w|Undangan|Panitia kirab|Naik kuda di barisan depan|Kudanya bernama Slamet. Kata panitia, ia “cukup sabar”.
Terima dan latihan dulu pagi harinya|Slamet memang sabar. Warga bersorak.|c6 s3 b1
Pilih berjalan kaki bersama warga|Anda bersalaman dengan empat ratus orang.|c6 s4
Naik tanpa latihan|Slamet memilih rute sendiri.|c2 s10

l|Undangan|Ibu-ibu PKK|Diminta mencicipi 14 jenis bubur|Lomba menu balita. Semua peserta memperhatikan ekspresi Anda.
Cicipi semua dan catat dengan adil|Pemenangnya bubur labu. Anda tidak makan malam.|c5 s2 b1
Ajak bidan ikut menilai gizinya|Penilaiannya lebih kuat dan Anda selamat dari tujuh mangkuk.|c4 m2
Bilang semuanya enak|Empat belas peserta menagih piala.|c-1 s4

l|Laporan|Ketua RT 03|Ayam tetangga berkokok pukul dua pagi|Pelapor melampirkan rekaman suara berdurasi 47 menit.
Datangi keduanya dan sepakati kandang dipindah|Ayamnya kini berkokok ke arah sawah.|c4 s1 b1
Minta ketua RT menyelesaikan|Ia yang punya ayamnya.|c-2 s2
Dengarkan seluruh rekamannya|Pada menit ke-31 terdengar pelapor ikut berkokok.|s-4 c0

l|Permintaan|Warga lansia|Minta diantar ke bank|“Anak saya jauh. Saya tidak paham mesin yang ada tombolnya itu.”
Tugaskan kader mendampingi dan kabari anaknya|Uang pensiunnya aman dan ia belajar satu tombol.|c5 b1
Antar sendiri siang itu|Ia bercerita tentang kota ini tahun 1961.|c6 d1 s-3
Sarankan ia mencoba sendiri|Kartunya tertelan mesin.|c-4

damkar|Telepon|Warga Jebres|Kucing di atas tiang lampu|Pelapornya anak enam tahun dan ia menunggu di telepon.
Kirim regu dengan tangga|Kucing turun sendiri begitu tangga dipasang. Anaknya tetap berterima kasih.|c5 b1
Pandu lewat telepon dengan ikan asin|Berhasil. Regu piket mencatat metode baru.|c4 s-2
Jelaskan bahwa ini bukan kebakaran|Kucingnya mengeong di latar belakang.|c-4

damkar|Undangan|TK Melati|Kunjungan anak-anak ke pos pemadam|Mereka ingin mencoba helm dan menekan sirene.
Terima dan ajarkan cara menelepon darurat|Tiga puluh anak hafal nomor pos Anda.|c6 t3 b1
Batasi sirene satu kali per anak|Tiga puluh kali. Tetangga pos mengirim surat.|c3 s6
Tolak karena sibuk siaga|Bu guru mengerti. Anak-anak belum.|c-3

satpol|Surat|Paguyuban PKL|Usul jam jualan bersama|Mereka menulis sendiri jadwal bersih-bersih dan batas lapaknya.
Undang berunding dan uji coba dua pekan|Trotoar lega pada pagi hari, sate laris pada malam hari.|c6 k3 b1
Teruskan ke Dinas Perdagangan|Dinasnya menjawab, “Bagus, ayo bareng.”|h3 c1
Tetapkan jadwal sendiri tanpa mereka|Jadwalnya dipatuhi oleh dua lapak.|c-4

satpol|Telepon|Kafe di Laweyan|“Anggota Bapak minta jatah kopi”|Penelepon punya rekaman kamera dan nada suaranya tenang.
Minta rekamannya dan periksa anggota itu hari ini|Pelakunya diproses. Kafenya mengirim kopi, dan Anda menolaknya dengan sopan.|i7 c4 t-1 b1
Minta maaf dan bayar kopinya|Kafe menerima. Kebiasaannya belum berhenti.|i-2 u-1
Bilang itu pasti anggota palsu|Seragamnya jelas dan namanya terbaca.|i-8 c-6

dishub|Keluhan|Sopir angkutan|Rute baru membuat penumpang bingung|Terlampir gambar rute buatan sopir sendiri, lengkap dengan warung.
Ikut satu putaran bersama sopirnya|Anda paham masalahnya sebelum halte ketiga.|c4 k3 d1 b1
Pasang papan informasi baru|Papannya jelas. Panahnya ke arah sebaliknya.|c1
Minta sopir menyesuaikan diri|Mereka menyesuaikan dengan berhenti di mana saja.|c-4

dinkes|Pesan|Bidan puskesmas|Kulkas vaksin berbunyi aneh|Suhunya naik satu derajat setiap jam.
Pindahkan vaksin sekarang dan panggil teknisi|Semua vaksin selamat dalam termos cadangan.|c4 k5 b1
Catat suhunya sampai sore|Catatannya rapi. Sebagian vaksin harus dibuang.|k-5 c-2
Tepuk-tepuk kulkasnya|Bunyinya berhenti, begitu juga kulkasnya.|k-7

disdik|Surat|Murid kelas 5|Jajan kantin kemahalan|“Es teh naik jadi empat ribu, padahal gelasnya mengecil.”
Panggil pengelola kantin dan pajang daftar harga|Harga turun dan ukuran gelas ikut dipajang.|c5 b1
Balas suratnya dengan bangga|Ia membacakannya di depan kelas dan harga tetap sama.|c2
Sarankan membawa bekal|Ibunya yang membalas surat Anda.|c-3

dpupr|Foto|Pengendara ojek|Lubang jalan sudah ditanami pisang|Pohonnya mulai berdaun tiga.
Tambal malam ini dan pindahkan pisangnya ke taman|Pisang itu kini punya papan nama.|c6 k3 b1
Pasang rambu hati-hati|Rambunya dipakai menjemur helm.|c-1
Tanyakan siapa yang menanam|Jawabannya, “Yang sabar menunggu perbaikan.”|c-5

dukcapil|Telepon|Calon pengantin|Akta lahirnya salah satu huruf|Nikahnya lusa. Namanya tertulis “Sitit”.
Periksa bukti dan terbitkan koreksi besok|Undangan pernikahannya sampai ke loket Anda.|c6 k2 b1
Minta mengurus sesuai antrean biasa|Penghulu membaca “Sitit” dengan suara lantang.|c-4
Sarankan ganti nama panggilan|Calon mertuanya ikut menelepon.|c-3 s3

dlh|Laporan|Pemancing Kali Pepe|Air berubah warna setiap Selasa|Ia mencatat warnanya: merah, cokelat, “hijau pesta”.
Ambil contoh air Selasa pagi bersama kelurahan|Sumbernya ketemu: saluran satu usaha pewarna.|c5 k4 d1 b1
Minta ia mengirim foto|Fotonya bagus dan dipakai kalender RT.|c1
Tunggu laporan kedua|Laporan keduanya masuk televisi.|c-6

bkpsdm|Surat|Pelamar magang|Menanyakan hasil sejak tiga bulan lalu|“Saya hanya ingin tahu, supaya ibu saya berhenti bertanya.”
Balas hari ini dan kirim hasilnya|Ibunya ikut mengucapkan terima kasih.|c4 b1
Buat halaman pengumuman untuk semua pelamar|Dua ratus ibu berhenti bertanya.|c5 k2
Balas “masih diproses”|Itu juga jawaban tiga bulan lalu.|c-3

setda.b8|Telepon|Tiga panitia berbeda|Semua yakin Wali Kota hadir pukul 09.00|Tempatnya berjauhan dan undangannya sudah dicetak.
Pilih satu, wakilkan dua, dan telepon ketiganya|Semua acara berjalan dan tidak ada kursi kosong.|k5 s3 b1
Rapatkan jadwal agar semua kebagian 15 menit|Rombongan tiba saat acara kedua sudah doa penutup.|k-2 s6
Tunggu salah satu batal|Tidak ada yang batal.|k-5
`.trim().split('\n\n').map(b => { const [j, ...p] = b.split('\n'), [u, jn, dr, n, q] = j.split('|'); return {u, jn, dr, n, q, p: p.map(x => { const [a, h, e] = x.split('|'); return [a, h, Object.fromEntries(e.split(' ').map(y => [y[0], +y.slice(1)]))]; })}; });

/* Uang pribadi dan pinjaman. Semua angka dalam ratus ribu rupiah dan hanya angka permainan, bukan ketentuan resmi lembaga. */
const LEMBAGA = [
 {id: 'kokarda', n: 'Koperasi Kokarda', w: '#b4371f', ket: 'Koperasi pegawai. Plafon kecil, persyaratan ringan, sisa usaha kembali ke anggota.', maks: 300, jasa: .8, tenor: [5, 10, 20], nilai: 45},
 {id: 'solo', n: 'Bank Solo', w: '#0f6a50', ket: 'Bank milik Pemkot. Plafon menengah dan prosesnya dekat.', maks: 1000, jasa: 1, tenor: [10, 20, 36], nilai: 55},
 {id: 'jateng', n: 'Bank Jateng', w: '#1f63b5', ket: 'Bank daerah penyalur gaji. Plafon besar, SK pegawai dijadikan jaminan.', maks: 3000, jasa: .7, tenor: [20, 36, 60], nilai: 60}];
// Penghasilan pegawai yang mengusulkan pinjaman; penghasilan pemain dihitung di gaji.js
const GAJI = [25, 26, 28, 29, 32, 34, 36, 38, 40, 42, 44, 46, 49], TUNJ = [36, 52, 62, 92, 165, 340];
// [id, nama, harga, keterangan, akibat, pengaruh, sekali saja]
const BELANJA = [
 ['makan', 'Traktir satu ruangan', 4, 'Soto dan es jeruk untuk semua', 'Pelayan menghitung mangkuknya dua kali.', {t: 6, h: 2, s: -4}, 0],
 ['liburan', 'Liburan keluarga ke Tawangmangu', 15, 'Dua hari tanpa grup kantor', 'Anak Anda bertanya, “Kok tidak ada yang telepon?”', {s: -30}, 0],
 ['laptop', 'Laptop baru', 90, 'Kompetensi naik dan stres kerja berkurang', 'Menyala dalam delapan detik. Anda terharu.', {m: 6, s: -5}, 1],
 ['motor', 'Motor untuk berangkat kerja', 200, 'Stres turun sedikit setiap pekan', 'Tidak perlu lagi menebeng di depan minimarket.', {s: -8}, 1],
 ['rumah', 'Renovasi rumah', 600, 'Stres turun lebih cepat setiap pekan', 'Atap tidak bocor lagi. Ember-ember pensiun.', {s: -15}, 1],
 ['kuliah', 'Kuliah S2 malam hari', 350, 'Kompetensi naik banyak', 'Tesisnya tentang antrean. Anda menulisnya sambil mengantre.', {m: 14, s: 6}, 1],
 ['mobil', 'Mobil keluarga', 1800, 'Keluarga senang dan stres turun setiap pekan', 'Cicilannya ikut berjalan-jalan setiap bulan.', {s: -14}, 1],
 ['tanah', 'Uang muka rumah', 1200, 'Tidak perlu mengontrak lagi. Pengeluaran bulanan turun', 'Kunci pertama Anda. Pintunya agak seret, tetapi milik sendiri.', {s: -20}, 1]];
// Kebutuhan mendadak: [judul, cerita, biaya, akibat bila dibayar, akibat bila ditunda, stres bila ditunda]
const DADAKAN = [
 ['Uang masuk sekolah anak', 'Pengumuman diterima datang bersama rincian biayanya.', 35, 'Seragamnya kebesaran sedikit, supaya awet.', 'Sekolah memberi waktu dua pekan. Anak Anda pura-pura tidak mendengar.', 14],
 ['Atap rumah bocor', 'Tepat di atas tempat tidur dan tepat pukul dua pagi.', 25, 'Tukang datang dan menemukan sandal di atap.', 'Tiga ember dan satu panci bertugas bergantian.', 10],
 ['Ibu perlu berobat', 'Sebagian besar ditanggung jaminan kesehatan, sisanya obat dan ongkos.', 20, 'Ibu sudah bisa memarahi Anda soal jam makan.', 'Kakak Anda membayar lebih dulu dan mengingatnya.', 16],
 ['Motor mogok', 'Montir berkata, “Waduh”, lalu diam lama.', 12, 'Motornya sehat. Montirnya juga.', 'Anda berangkat bersama tiga orang di mobil tetangga.', 7],
 ['Sumbangan mantu tiga keluarga', 'Tiga undangan pada pekan yang sama, semuanya dekat.', 9, 'Anda hafal lagu pembuka organ tunggal.', 'Anda datang ke satu acara dan dibicarakan di dua acara lain.', 6],
 ['Biaya wisuda adik', 'Ia lulus tepat waktu, setelah tujuh tahun.', 18, 'Ia menangis. Dosennya juga.', 'Ia menunda foto studio dan mengunggah foto lama.', 9]];
const ALASAN_UTANG = [['biaya sekolah dua anak', 1], ['renovasi atap rumah orang tua', 1], ['modal warung istrinya', 1], ['modal katering suaminya', 1], ['menutup utang di tiga aplikasi pinjaman', 0], ['uang muka rumah pertama', 1], ['biaya pengobatan keluarga', 1], ['ganti ponsel terbaru', 0], ['pesta ulang tahun kucing', 0], ['membantu teman yang “pasti mengembalikan”', 0], ['biaya melahirkan', 1], ['ikut investasi untung 30 persen sebulan', 0]];
