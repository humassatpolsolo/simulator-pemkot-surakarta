// Berkas permohonan per unit kerja. Setiap berkas hanya sampai ke meja yang memang mengurusnya.
/* siapa | judul | isi | 1 layak, 2 layak dengan catatan, 0 kembalikan | alasan | jawaban bila ditanya dulu
   tim = semua yang punya bawahan; peg = umum dan kepegawaian; keu = perencanaan dan keuangan; pim = kepala perangkat daerah; o.bN, o.tN, o.sN = bidang, UPTD, seksi;
   kel.x = seksi di kelurahan; kec.x = seksi di kecamatan; sekda, atas (Sekda dan Wali Kota), wali, wkl; prov dan pus = sesudah naik ke provinsi atau kementerian. */
{
  // Berkas lama dipindahkan ke unit yang mengurusnya. Urutannya tidak berubah.
  const PINDAH = `tim:Surat jawaban aduan,Laporan kegiatan,Cuti staf,Usulan penghargaan,Cuti melahirkan {n},Izin tidak masuk {n}; ketiga kali bulan ini,Pencairan lembur 12 orang,Penilaian kinerja {n},Surat teguran pertama untuk {n}
peg:Nota dinas perjalanan,Berita acara serah terima
keu:Rencana belanja kursi,Pembayaran pekerjaan,Honor narasumber
kel.mas:Daftar penerima bantuan,Surat keterangan tidak mampu,Laporan pendataan lansia
kel.pem:Undangan rapat warga,Surat edaran iuran,Surat keterangan usaha warung,Izin keramaian hajatan di jalan kampung,Penggunaan balai kelurahan
kel.bang:Rencana kerja bakti,Dana kerja bakti RW
dpmptsp:Jadwal piket pelayanan
diskominfo.b1:Unggahan media sosial,Pengumuman pemeliharaan sistem
diskominfo.b0:Aplikasi ke-41
kec.s0:Rekomendasi izin kegiatan pasar malam
kec.s1:
kec.s2:Laporan musyawarah rencana pembangunan
kec.s3:Pembagian bantuan alat posyandu,Penggantian ketua lembaga warga
damkar.b1:Jadwal inspeksi gedung bertingkat,Sertifikat proteksi kebakaran sebuah mal,Pelatihan pemadaman di kampung padat
damkar.b0:Penggantian selang bocor,Regu piket malam,Laporan evakuasi sarang tawon
satpol.b0:Surat perintah penertiban PKL,Penertiban tanpa surat perintah,Rencana patroli Car Free Day
satpol.b1:Pengembalian barang sitaan,Berkas penyidikan pelanggaran perda
satpol.b2:Pelatihan komunikasi anggota
dishub.b0:Penutupan jalan untuk syuting,Perubahan waktu lampu lalu lintas
dishub.b1:Usulan halte dekat puskesmas
dishub.b2:Hasil uji kendaraan sebuah bus
dishub.t1:Tarif parkir acara konser
dinkes.t0:Obat puskesmas hampir kedaluwarsa
dinkes.b1:Jadwal vaksin keliling,Siaran pers kasus demam berdarah
dinkes.b2:Kerja sama rumah sakit untuk rujukan malam
disdik.b1:Izin studi wisata sekolah
disdik.b0:Penempatan guru pengganti,Perbaikan toilet sekolah,Seragam wajib dari satu toko
dpupr.b1:Pembayaran proyek saluran,Pengerukan saluran sebelum hujan
dpupr.b0:Tambal jalan darurat,Perubahan desain jembatan
perkim.b0:Penerima rumah tidak layak huni
perkim.t0:Penghuni baru rusunawa
dinsos.b2:Usulan penerima bantuan
dinsos.b1:Pemulangan orang telantar
dp3a.b1:Rilis kasus kekerasan anak
dp3a.b4:Kelas pengasuhan untuk ayah
dkpp.b0:Pasar pangan murah
dkpp.b2:Surat kesehatan hewan kurban
dlh.b2:Izin pembuangan limbah usaha batik
dlh.b1:Jadwal baru truk sampah
dukcapil.b1:Perubahan data tanpa dokumen
dukcapil.b0:Layanan jemput bola ke panti
dinkop.b1:Kurasi produk UMKM untuk pameran,Pendampingan izin edar sambal
disnaker.b0:Rekomendasi perusahaan penyalur kerja,Pelatihan las bersertifikat
dispora.b2:Sewa stadion untuk konser
dispersip.b1:Pemusnahan arsip lama
disdag.b1:Kontrak kios pasar,Relokasi pedagang selama renovasi
disbudpar.b1:Pemakaian bangunan cagar budaya
disbudpar.b0:Honor kelompok seni kampung
bappeda.b0:Usulan program dadakan
brida.b0:Kajian transportasi pelajar
bapenda.b2:Penghapusan denda pajak kafe
bapenda.b0:Pemasangan alat rekam transaksi
bpkad.b1:Pencairan dana akhir tahun
bpkad.b2:Penghapusan mobil dinas tua
bkpsdm.b1:Mutasi mendadak
bkpsdm.b0:Pengumuman kelulusan CPNS
kesbangpol.b1:Dana hibah ormas
kesbangpol.b0:Dialog lintas agama
bpbd.s0:Status siaga hujan deras
bpbd.s1:Logistik pengungsian
setwan.b0:Risalah rapat komisi
setda.b2:Rancangan keputusan tim kerja`;
  for (const l of PINDAH.split('\n')) { const i = l.indexOf(':'), w = l.slice(0, i); for (const j of l.slice(i + 1).split(',').filter(Boolean)) { const p = PARAF.find(p => p[0] === j.replace(';', ',')); if (p) p[4] = w; else console.warn('Berkas tidak ada: ' + j); } }
}
for (const b of `
tim|Surat tugas survei lapangan|Dua staf berangkat hari Rabu. Tujuan, lokasi, dan hasil yang diminta sudah tertulis.|1|Tugasnya jelas dan hasilnya bisa ditagih.|“Kami sudah janjian dengan ketua RT-nya.”
tim|Laporan harian {n}|Isinya “melaksanakan tugas sesuai arahan” selama 20 hari berturut-turut.|0|Laporan harus menyebut pekerjaan yang dikerjakan.|“Arahannya memang selalu ada, saya selalu sesuai.”
tim|Tukar jadwal kerja {n}|Rekannya sudah setuju, tetapi serah terima pekerjaannya belum ditulis.|2|Boleh, asal serah terimanya dilengkapi.|“Nanti saya titip pesan lewat grup saja.”
tim|Bahan paparan rapat|Datanya benar, tetapi 64 halaman untuk waktu bicara sepuluh menit.|2|Isinya benar dan perlu diringkas.|“Halaman 40 ke atas cadangan kalau ada yang bertanya.”
peg|Usulan kenaikan pangkat {n}|Angka kreditnya cukup, penilaian dua tahun terakhir baik, dan berkasnya lengkap.|1|Syarat kenaikan pangkatnya terpenuhi.|“Beliau sudah mengecek tiga kali sebelum menyerahkan.”
peg|Daftar inventaris ruangan|Empat laptop tercatat ada, tetapi tidak ditemukan saat dihitung.|0|Barangnya harus dicari dan dibuatkan berita acara.|“Mungkin sedang dibawa pulang. Oleh siapa, masih kami ingat-ingat.”
peg|Jadwal petugas kebersihan|Semua lantai terbagi, tetapi toilet lantai tiga belum ada petugasnya.|2|Tinggal menambah satu petugas.|“Pantas lantai tiga jarang ada yang rapat.”
keu|Rencana kerja dan anggaran tahun depan|Setiap kegiatan punya sasaran, hitungan biaya, dan penanggung jawab.|1|Anggarannya berdasar kebutuhan.|“Yang tidak ada hasilnya sudah kami coret sendiri.”
keu|Pertanggungjawaban perjalanan dinas|Tiket dan hotel lengkap, tetapi satu nota makan belum ada tanggalnya.|2|Lengkapi satu nota, sisanya sah.|“Warungnya memang tidak kenal tanggal.”
keu|Belanja konsumsi rapat|Rapat 15 orang, kotak makannya 60.|0|Jumlahnya tidak sesuai peserta.|“Takutnya nanti ada yang datang mendadak. Empat puluh lima orang.”
keu|Laporan realisasi triwulan|Serapan 38 persen, penyebab dan rencana percepatannya ditulis jujur.|1|Laporannya jujur dan ada rencana perbaikan.|“Angkanya jelek, Pak, Bu. Tetapi memang segitu.”
pim|Usulan kegiatan bersama dua dinas|Tujuannya sama, biayanya dibagi, tetapi penanggung jawab akhirnya belum ditunjuk.|2|Tunjuk dulu satu penanggung jawab.|“Kami saling mempersilakan.”
pim|Standar pelayanan yang baru|Waktu, biaya, dan syaratnya tertulis, serta sudah diuji di loket.|1|Warga tahu haknya dengan jelas.|“Yang paling lama ternyata mencari map.”
kel.pem|Pengantar pindah domisili|Alamat tujuan jelas dan tidak ada tunggakan administrasi.|1|Berkasnya lengkap.|“Beliau pamit sambil membawa lumpia untuk loket.”
kel.pem|Usulan pemberhentian ketua RT|Alasannya “galak”. Tidak ada berita acara musyawarah.|0|Pergantian ketua RT lewat musyawarah warga.|“Yang mengusulkan baru saja ditagih iuran sampah.”
kel.pem|Jadwal siskamling|Jadwalnya rapi, tetapi satu warga berumur 78 tahun ikut ronda tiga malam.|2|Perbaiki pembagian yang memberatkan lansia.|“Mbah-nya sendiri yang minta. Katanya di rumah sepi.”
kel.bang|Usulan pavingisasi gang|Lebar gang, foto, dan jumlah rumah lengkap. Warga sepakat soal saluran airnya.|1|Manfaatnya jelas dan airnya tidak ke rumah orang.|“Gang itu kalau hujan bisa untuk lomba perahu kertas.”
kel.bang|Gapura kelurahan Rp90 juta|Saluran di sebelahnya masih mampet dan tidak masuk usulan.|0|Dahulukan kebutuhan yang paling mendesak.|“Gapuranya nanti ada lampunya, Pak, Bu.”
kel.bang|Perbaikan lampu gang|Delapan titik sudah didata, tetapi satu titik ternyata di halaman pribadi.|2|Titik di halaman pribadi dicoret dulu.|“Itu halaman saya. Maaf, terbawa.”
kel.mas|Rencana kelas posyandu lansia|Kader, jadwal, alat ukur, dan petugas puskesmas sudah siap.|1|Pelaksanaannya siap.|“Pesertanya minta senamnya jangan terlalu pagi. Setengah enam saja.”
kel.mas|Bantuan modal kelompok usaha|Kelompoknya baru dibentuk kemarin dan belum pernah rapat.|0|Kelompoknya perlu dibina dulu.|“Kemarin sore, tepatnya setelah dengar ada bantuan.”
kel.mas|Pelatihan karang taruna|Materinya bagus, tetapi jadwalnya bentrok dengan jam kuliah peserta.|2|Geser jadwalnya ke akhir pekan.|“Yang bisa datang hari Selasa hanya ketuanya.”
kel.sekre|Laporan keuangan kelurahan|Setiap belanja punya nota dan saldonya cocok dengan buku kas.|1|Buku dan bukti cocok.|“Sampai uang parkir pun ada catatannya.”
kel.sekre|Pinjam kursi kelurahan|Diminta warga untuk hajatan, tetapi tanggal kembalinya belum ditulis.|2|Lengkapi tanggal dan penanggung jawab.|“Kursi yang tahun lalu juga belum pulang semua.”
kel.sekre|Rapat koordinasi di hotel|Kelurahan punya aula kosong pada hari yang sama.|0|Pakai aula sendiri yang sudah ada.|“Di aula tidak ada roti kecil-kecilnya.”
kec.s0|Surat dukungan batas wilayah|Peta, saksi dua lurah, dan titik koordinatnya lengkap.|1|Batasnya jelas dan disepakati.|“Dua lurah itu akhirnya foto berdua di tiang batas.”
kec.s0|Laporan ketertiban warung malam|Tertulis aman, padahal ada enam aduan bulan ini.|0|Laporan harus memuat aduan yang masuk.|“Warungnya memang aman. Tetangganya yang tidak tidur.”
kec.s1|Pelimpahan legalisasi dokumen|Petugasnya terlatih dan waktunya paling lama satu hari.|1|Warga tidak perlu ke kantor lain.|“Kemarin ada yang selesai sebelum tehnya dingin.”
kec.s1|Loket prioritas|Jalurnya sudah ada, tetapi tulisannya terlalu kecil untuk lansia.|2|Perbesar tulisannya.|“Yang butuh loket itu justru tidak bisa membacanya.”
kec.s1|Biaya legalisir Rp5.000|Ditarik “seikhlasnya” tanpa dasar aturan.|0|Layanan ini tidak boleh dipungut.|“Yang tidak ikhlas juga kami layani, Pak, Bu.”
kec.s2|Usulan talud Kali Anyar|Foto lapangan lengkap, tetapi panjangnya berbeda di dua halaman.|2|Samakan dulu ukuran panjangnya.|“Halaman pertama diukur jalan kaki, halaman kedua pakai meteran.”
kec.s2|Pengecekan pekerjaan jalan lingkungan|Tim mengecek tebal beton di lima titik dan semuanya sesuai.|1|Hasilnya sudah dibuktikan di lapangan.|“Satu titik kami bor sambil ditonton satu kampung.”
kec.s3|Lomba kampung bersih|Jurinya semua dari satu kelurahan peserta.|0|Juri harus netral.|“Mereka yang paling semangat mendaftar jadi juri.”
kec.s3|Pelatihan kader PKK|Materi pencatatan gizi balita, lengkap dengan alat ukur.|1|Materinya berguna untuk posyandu.|“Kadernya sudah hafal nama balitanya, tinggal beratnya.”
kec.sek|Pembagian kendaraan lapangan|Dua motor untuk lima seksi, tetapi jadwal pakainya belum dibuat.|2|Tambahkan jadwal pemakaian.|“Selama ini siapa cepat, dia dapat helm.”
damkar.b0|Pembelian baju tahan panas|Sesuai ukuran petugas, bersertifikat, dan tiga penawaran dibandingkan.|1|Melindungi keselamatan petugas.|“Yang lama lubangnya sudah kami beri nama.”
damkar.b0|Pemeriksaan mobil tangga|Laporannya lengkap, tetapi uji rem belum dilakukan.|2|Setujui setelah uji remnya selesai.|“Tangganya naik turun lancar. Mobilnya belum kami suruh berhenti mendadak.”
damkar.b1|Pembentukan relawan kebakaran RW|Daftar anggota, nomor telepon, dan alatnya sudah ada.|1|Warga bisa bertindak sebelum mobil datang.|“Satu relawan umurnya 70 dan paling cepat larinya.”
damkar.b1|Pemeriksaan APAR gratis dari satu toko|Syaratnya semua kios wajib membeli tabung dari toko itu.|0|Petugas tidak boleh menjadi perantara penjualan.|“Tokonya hanya menitip brosur. Seribu lembar.”
satpol.b0|Pengamanan unjuk rasa|Jalur, titik kumpul, dan tim perunding jelas. Pentungan ditinggal di mobil.|1|Mengutamakan pendekatan damai.|“Koordinator aksinya malah minta foto bersama.”
satpol.b0|Patroli gabungan tempat hiburan|Timnya lengkap, tetapi petugas perempuannya belum ada.|2|Tambahkan petugas perempuan sebelum berangkat.|“Dua orang sudah siap, hanya belum ditulis.”
satpol.b1|Penyegelan bangunan tanpa izin|Tiga surat peringatan sudah lewat waktu dan berita acaranya ditandatangani.|1|Tahapan peringatannya terpenuhi.|“Pemiliknya mengakui. Ia kira peringatan itu undangan.”
satpol.b1|Denda di tempat tanpa tanda terima|Uangnya dikumpulkan petugas dan disetor “kalau sudah banyak”.|0|Uang denda wajib berbukti dan masuk kas daerah.|“Sudah lumayan banyak, kok, Pak, Bu.”
satpol.b2|Pelatihan Satlinmas kelurahan|Materi keamanan TPS, pertolongan pertama, dan kebencanaan untuk 54 kelurahan.|1|Sesuai tugas pelindungan masyarakat.|“Satu peserta sudah Satlinmas sejak zaman hansip.”
satpol.b2|Seragam Satlinmas baru|Ukurannya sudah didata, tetapi 30 orang tercatat berukuran sama persis.|2|Cek ulang ukuran 30 orang itu.|“Mereka diukur waktu berbaris, jadi dikira-kira.”
dishub.b0|Pemasangan rambu depan sekolah|Letaknya tepat, tetapi satu rambu tertutup dahan pohon.|2|Koordinasikan pemangkasan dengan DLH.|“Kalau angin kencang rambunya kelihatan.”
dishub.b0|Jalur searah selama kirab|Peta, papan petunjuk, dan jalur ambulansnya siap.|1|Lalu lintas dan keadaan darurat sudah diatur.|“Kudanya juga sudah kami beri tahu jalurnya.”
dishub.b1|Perubahan rute angkutan pengumpan|Rute baru melewati pasar dan dua sekolah, hasil survei penumpang terlampir.|1|Rutenya mengikuti kebutuhan penumpang.|“Sopirnya hanya minta satu halte dekat soto.”
dishub.b1|Izin trayek kendaraan tua|Umur kendaraannya melewati batas dan uji berkalanya mati.|0|Kendaraan tidak layak tidak boleh mengangkut penumpang.|“Mesinnya klasik, Pak, Bu. Peminatnya banyak.”
dishub.b2|Kalibrasi alat uji emisi|Dilakukan lembaga berwenang dan layanan dialihkan satu hari.|1|Hasil uji harus bisa dipercaya.|“Terakhir dikalibrasi waktu saya masih kurus.”
dishub.b2|Jalur cepat uji kendaraan|Mempercepat antrean, tetapi pemeriksaan ban dilewati.|0|Pemeriksaan keselamatan tidak boleh dikurangi.|“Bannya kelihatan bulat semua.”
dishub.t0|Jadwal baru Batik Solo Trans|Jam sibuk ditambah, tetapi waktu istirahat sopir hanya sepuluh menit.|2|Tambah waktu istirahat sopirnya.|“Sepuluh menit cukup untuk pesan makan. Belum untuk makannya.”
dishub.t1|Setoran parkir harian|Karcis habis 400 lembar, setorannya setara 210 lembar.|0|Selisihnya harus dijelaskan.|“Mungkin 190 lembarnya terbang. Anginnya kencang.”
dinkes.b0|Kelas ibu hamil di kelurahan|Bidan, alat peraga, dan jadwal kunjungannya siap.|1|Mencegah risiko sejak awal kehamilan.|“Bapaknya boleh ikut. Ada yang mencatat paling lengkap.”
dinkes.b0|Senam kesehatan 5.000 peserta|Tempatnya cukup, tetapi pos kesehatannya baru satu.|2|Tambah pos kesehatannya.|“Satu pos cukup kalau pingsannya bergantian.”
dinkes.b1|Pengasapan seluruh kota|Tanpa data kasus dan tanpa pemberantasan sarang nyamuk.|0|Pengasapan harus mengikuti hasil penyelidikan kasus.|“Asapnya bikin warga merasa kami bekerja.”
dinkes.b2|Izin operasional klinik|Dokternya ada, tetapi izin praktik satu perawat habis bulan depan.|2|Terbitkan dengan catatan perpanjangan.|“Perpanjangannya sudah diajukan, buktinya ada.”
dinkes.b2|Tarif tambahan pasien BPJS|Diminta membayar “biaya percepatan” di luar aturan.|0|Pasien tidak boleh dipungut di luar ketentuan.|“Yang tidak membayar tetap dilayani, hanya lebih sabar.”
dinkes.b3|Pemerataan bidan puskesmas|Dipindah menurut beban layanan dan sudah diajak bicara.|1|Tenaganya mengikuti kebutuhan warga.|“Dua bidan malah minta duluan karena dekat rumah.”
dinkes.b3|Pembelian alat rontgen|Harganya wajar, tetapi ruangannya belum memenuhi syarat.|0|Ruangan harus siap sebelum alatnya dibeli.|“Alatnya bisa kami taruh di gudang dulu.”
dinkes.t0|Pengiriman obat antarpuskesmas|Jumlahnya cocok, suhu pengiriman dicatat, dan penerimanya jelas.|1|Obat sampai dalam keadaan baik.|“Sopirnya sampai hafal suhu kulkasnya.”
dinkes.t1|Hasil uji air sumur warga|Hasilnya sah, tetapi satuan ukurnya salah ketik.|2|Perbaiki satuannya sebelum dikirim.|“Kalau menurut ketikan ini, sumurnya berisi besi semua.”
dinkes.t1|Hasil uji jajanan sekolah|Satu contoh hilang, tetapi tetap ditulis “aman”.|0|Hasil tidak boleh dibuat tanpa pengujian.|“Contohnya bakso. Hilangnya jam makan siang.”
disdik.b0|Program membaca 15 menit|Buku sudah dibagi menurut kelas dan guru punya daftar bacaannya.|1|Kegiatannya sederhana dan terukur.|“Murid kelas dua minta tambah jadi 20 menit.”
disdik.b1|Rapor digital SMP|Sistemnya siap, tetapi data 40 murid pindahan belum masuk.|2|Lengkapi data murid pindahan.|“Mereka pindahnya hari Jumat sore semua.”
disdik.b1|Penerimaan murid lewat jalur titipan|Daftarnya berisi 12 nama dan nama penitipnya.|0|Penerimaan murid mengikuti jalur resmi.|“Penitipnya sudah kami urutkan menurut jabatan.”
disdik.b2|Izin PAUD baru|Guru, ruang, dan alat bermainnya aman. Pagar sudah dipasang.|1|Memenuhi syarat keamanan anak.|“Perosotannya sudah dicoba kepala bidang.”
disdik.b2|Kelas kejar paket di pasar|Pesertanya pedagang, jamnya malam, tetapi tempatnya belum pasti.|2|Pastikan tempatnya bersama pengelola pasar.|“Ada kios kosong, lampunya sedang kami pinjam.”
disdik.b3|Muatan lokal bahasa Jawa|Bahan ajarnya disusun guru dan diuji di enam sekolah.|1|Sudah diuji dan sesuai kebutuhan.|“Murid paling senang bab unggah-ungguh minta uang saku.”
disdik.b3|Buku pendamping wajib|Penulisnya pejabat penguji buku itu sendiri.|0|Ada benturan kepentingan.|“Beliau menguji dengan sangat objektif, katanya.”
disdik.t0|Jadwal terapi anak|Setiap anak punya rencana belajar dan pendamping tetap.|1|Layanannya sesuai kebutuhan tiap anak.|“Satu anak akhirnya mau bersalaman minggu ini.”
disdik.t0|Pembelian alat bantu dengar|Jumlahnya tepat, tetapi belum ada pemeriksaan ukuran tiap anak.|2|Periksa ukurannya sebelum dipesan.|“Kami kira ukurannya seperti kaus, S, M, L.”
dpupr.b0|Pengaspalan jalan lingkungan|Jalannya baru diaspal delapan bulan lalu dan masih baik.|0|Dahulukan jalan yang rusak.|“Yang tinggal di situ sering bertanya, Pak, Bu.”
dpupr.b1|Pompa air di titik rendah|Kapasitasnya sudah dihitung, tetapi petugas jaganya belum ada.|2|Tunjuk petugas jaganya dulu.|“Pompanya otomatis, asal ada yang menyalakan.”
dpupr.b2|Sumur resapan di kantor kelurahan|Lima belas titik, gambar teknis, dan perawatannya jelas.|1|Mengurangi genangan dengan biaya wajar.|“Pak Lurah minta satu lagi di dekat parkiran.”
dpupr.b2|Rehab gedung layanan|Pekerjaannya jelas, tetapi jalur kursi roda belum digambar.|2|Tambahkan jalur kursi roda.|“Di gambar ada tangga, cukup indah.”
dpupr.b3|Kesesuaian tata ruang gudang|Lokasinya di zona permukiman padat.|0|Tidak sesuai rencana tata ruang.|“Gudangnya bercat hijau supaya menyatu.”
dpupr.b3|Peta sempadan sungai|Diukur ulang bersama warga dan patoknya sudah terpasang.|1|Dasarnya jelas untuk semua pihak.|“Satu patok sempat dipakai jemuran, sudah kembali.”
perkim.b0|Bantuan perbaikan rumah|Penerimanya layak, tetapi surat tanahnya masih atas nama kakek.|2|Lengkapi surat pernyataan ahli waris.|“Kakeknya masih hidup dan sangat mendukung.”
perkim.b1|Penataan kampung tepi rel|Warga ikut menggambar, jadwal dan tahapannya jelas.|1|Warga terlibat sejak awal.|“Anak-anak menggambar lapangan paling besar.”
perkim.b1|Taman kota berbayar|Diusulkan memasang loket di ruang terbuka publik.|0|Ruang publik harus bisa dipakai semua warga.|“Hanya untuk menutup biaya loketnya.”
perkim.b2|Pengukuran tanah kas daerah|Batasnya sudah ditunjukkan dan tetangganya menandatangani.|1|Batas tanahnya aman dari sengketa.|“Pohon mangganya sepakat dibagi dua.”
perkim.b2|Ganti rugi pelebaran jalan|Nilainya diambil dari taksiran pegawai, bukan penilai resmi.|0|Nilainya harus dari penilai yang berwenang.|“Taksiran saya biasanya tidak jauh meleset.”
perkim.t0|Keringanan sewa rusunawa|Penyewanya kena PHK dan buktinya ada, jangka waktunya belum ditulis.|2|Tentukan batas waktu keringanannya.|“Beliau minta sampai dapat kerja. Kami bantu carikan juga.”
dinsos.b0|Pendampingan karang taruna|Kegiatannya jelas dan ada peserta penyandang disabilitas.|1|Pemberdayaannya terbuka untuk semua.|“Ketuanya anak muda yang paling susah dibilang capek.”
dinsos.b0|Pengumpulan sumbangan di lampu merah|Izinnya belum ada dan rekeningnya atas nama pribadi.|0|Pengumpulan sumbangan harus berizin dan rekeningnya resmi.|“Rekening saya yang paling dekat ATM-nya.”
dinsos.b1|Penempatan lansia di panti|Pemeriksaan kesehatannya ada, tetapi keluarga belum dihubungi semua.|2|Hubungi keluarga yang tersisa dulu.|“Satu anaknya ganti nomor sejak lebaran.”
dinsos.b2|Dapur umum korban banjir|Menu, relawan, dan kebutuhan bayi sudah dihitung.|1|Siap dijalankan hari ini.|“Popok kami taruh di daftar paling atas.”
dp3a.b0|Kerja sama rumah aman|Alamatnya dirahasiakan dan pendampingnya berpengalaman.|1|Keamanan korban terjaga.|“Kami pun menyebutnya hanya dengan kode.”
dp3a.b0|Rilis angka kekerasan perempuan|Datanya benar, tetapi satu tabel menyebut kelurahan dengan satu kasus saja.|2|Samarkan data yang bisa menunjuk korban.|“Di kelurahan itu semua orang saling kenal.”
dp3a.b1|Forum anak ikut musyawarah kota|Pendamping dan waktunya sesuai, tidak mengganggu sekolah.|1|Suara anak didengar dengan aman.|“Usulan pertama mereka taman tanpa asap rokok.”
dp3a.b2|Data keluarga berisiko|Hasil kunjungan rumah dan cocok dengan data kelurahan.|1|Datanya siap dipakai semua dinas.|“Kader berjalan 11 kilometer. Ada catatan langkahnya.”
dp3a.b2|Survei kependudukan|Pertanyaannya menanyakan nama ibu kandung dan nomor kartu bank.|0|Data yang tidak perlu tidak boleh diminta.|“Biar lengkap sekalian.”
dp3a.b3|Pelayanan KB keliling|Tenaga dan alatnya siap, ruang konsultasinya belum tertutup.|2|Sediakan ruang yang menjaga kerahasiaan.|“Ada tirai, tetapi agak transparan.”
dp3a.b4|Lomba keluarga harmonis|Syaratnya hanya pasangan berfoto mesra di media sosial.|0|Penilaiannya tidak menggambarkan kesejahteraan keluarga.|“Tahun lalu juaranya sekarang pisah.”
dp3a.t0|Pendampingan korban ke pengadilan|Pendamping hukum, psikolog, dan kendaraan sudah siap.|1|Korban tidak berjalan sendirian.|“Pendampingnya membawa boneka untuk adiknya.”
dp3a.t0|Permintaan salinan berkas korban|Diminta tetangga dengan alasan ingin membantu.|0|Berkas korban hanya untuk pihak yang berwenang.|“Tetangganya memang perhatian. Pada semua orang.”
dkpp.b0|Laporan stok beras kota|Jumlahnya cukup, tetapi satu gudang belum dihitung ulang.|2|Hitung ulang satu gudang itu.|“Gudangnya dijaga kucing, kami segan masuk.”
dkpp.b1|Bibit cabai untuk pekarangan|Penerimanya sudah dilatih dan ada pendamping panen.|1|Bantuannya dipakai, bukan dipajang.|“Satu RW sudah saling pamer cabai.”
dkpp.b1|Bantuan kolam lele|Lokasinya di halaman rumah pegawai dinas.|0|Ada benturan kepentingan.|“Halaman saya kebetulan paling cocok, Pak, Bu.”
dkpp.b2|Vaksin rabies kucing dan anjing|Vaksin, dokter hewan, dan jadwal lima kecamatan siap.|1|Mencegah penyakit pada hewan dan warga.|“Sebagian kucingnya sudah didaftarkan dengan nama belakang.”
dkpp.t0|Penjualan benih ikan|Harganya sesuai tarif, tetapi buku penjualannya masih di kertas kalender.|2|Pindahkan ke pembukuan resmi.|“Kalendernya masih bagus, bulan Juni ada gambar kolam.”
dkpp.t1|Pemotongan hewan tanpa pemeriksaan|Pemiliknya minta dilayani malam ini tanpa dokter hewan.|0|Hewan harus diperiksa sebelum dan sesudah dipotong.|“Sapinya terlihat sehat dan sangat tenang.”
dkpp.t1|Perbaikan saluran limbah RPH|Gambar kerja dan pengujian airnya lengkap.|1|Limbahnya tidak lagi mengganggu warga.|“Tetangga RPH sampai ikut menghitung semennya.”
dlh.b0|Dokumen lingkungan sebuah hotel|Kajiannya lengkap, tetapi rencana sumur dalamnya belum dihitung.|2|Lengkapi hitungan pemakaian air tanahnya.|“Hotelnya bilang tamu Solo mandinya sebentar.”
dlh.b0|Sekolah peduli lingkungan|Penilaiannya terbuka dan pembinanya jelas.|1|Kegiatannya berkelanjutan.|“Bank sampah murid saldonya mengalahkan koperasi guru.”
dlh.b1|Pengangkutan limbah medis|Memakai truk sampah biasa supaya hemat.|0|Limbah berbahaya butuh pengangkut berizin.|“Truknya kan sudah kami cuci.”
dlh.b2|Alat pantau air sungai|Dipasang di tiga titik dan datanya bisa dilihat warga.|1|Pencemaran cepat ketahuan.|“Pemancing yang paling rajin membukanya.”
dukcapil.b0|Rekam KTP di sekolah|Jadwalnya siap, tetapi surat izin dua sekolah belum masuk.|2|Lengkapi izin dua sekolah.|“Muridnya sudah siap, sudah pakai bedak.”
dukcapil.b1|Akta kelahiran bayi panti|Laporan polisi dan surat panti lengkap.|1|Setiap anak berhak punya identitas.|“Pengurus panti menamainya Bagas. Doakan sehat.”
dukcapil.b2|Permintaan data warga oleh perusahaan|Diminta 2.000 nama dan nomor telepon untuk promosi.|0|Data pribadi tidak boleh diberikan untuk promosi.|“Mereka janji hanya menelepon di jam kerja.”
dukcapil.b2|Pemutakhiran data penduduk|Data ganda dibersihkan dan ada cadangannya.|1|Datanya lebih bersih dan aman.|“Ada satu orang tinggal di tiga kelurahan sekaligus.”
diskominfo.b0|Akun admin bersama|Satu kata sandi dipakai 14 orang.|0|Setiap petugas harus punya akun sendiri.|“Sandinya mudah diingat, ditempel di monitor.”
diskominfo.b0|Wifi gratis taman kota|Titik dan biayanya jelas, penyaring situsnya belum dipasang.|2|Pasang penyaring sebelum dibuka.|“Anak-anak sudah menunggu sejak kabelnya datang.”
diskominfo.b1|Klarifikasi kabar bohong|Memuat sumber, data, dan nomor yang bisa dihubungi.|1|Jawabannya jelas dan bisa dicek.|“Kabar bohongnya sudah sampai ke grup keluarga saya.”
diskominfo.b2|Data kemiskinan untuk publikasi|Angkanya diturunkan agar terlihat membaik.|0|Data harus disampaikan apa adanya.|“Turunnya sedikit saja, tidak sampai mencolok.”
diskominfo.b2|Portal satu data|Formatnya seragam, tetapi tanggal pembaruannya belum ditampilkan.|2|Tambahkan tanggal pembaruannya.|“Supaya tidak ketahuan yang terakhir tahun lalu.”
dinkop.b0|Pengesahan rapat anggota koperasi|Anggota hadir lengkap dan laporan keuangannya diperiksa.|1|Rapatnya sah dan terbuka.|“Pembagian sisa usahanya disambut tepuk tangan.”
dinkop.b0|Koperasi berbunga 10 persen per bulan|Bentuknya koperasi, cara kerjanya rentenir.|0|Merugikan anggota dan melanggar aturan.|“Anggotanya bertambah terus. Yang keluar tidak bisa.”
dinkop.b1|Gerobak bantuan UMKM|Penerimanya tepat, tetapi tiga gerobak belum bernomor aset.|2|Beri nomor aset sebelum dibagikan.|“Yang tiga itu warnanya paling laris.”
dinkop.b2|Pendataan industri tahu|Memuat jumlah pekerja, bahan baku, dan pengolahan limbah.|1|Datanya berguna untuk pembinaan.|“Petugas kami pulang membawa bau dan dua bungkus tahu.”
dinkop.b2|Sertifikat batik cap sebagai batik tulis|Diminta agar harganya naik.|0|Pembeli berhak tahu yang sebenarnya.|“Capnya ditulisi tangan, jadi kami bingung.”
dinkop.t0|Jadwal mesin sentra industri|Pembagiannya adil, tetapi petugas perawatannya belum ada.|2|Tunjuk petugas perawatannya.|“Mesinnya paling rusak setelah hari Jumat.”
dinkop.t0|Uji coba kemasan bersama|Dua belas usaha memakai alat bergantian dan biayanya terbuka.|1|Alatnya bermanfaat untuk banyak usaha.|“Keripiknya sekarang bisa bertahan lebih lama dari promosinya.”
disnaker.b0|Bursa kerja kota|Perusahaannya resmi, tetapi 11 lowongan menarik biaya daftar.|2|Coret lowongan yang menarik biaya.|“Biayanya katanya untuk map.”
disnaker.b1|Risalah perundingan pesangon|Dua pihak menandatangani dan jadwal bayarnya jelas.|1|Kesepakatannya sah dan bisa ditagih.|“Awalnya duduk berjauhan, pulangnya satu mobil.”
disnaker.b1|Anjuran perselisihan upah|Hanya memuat keterangan perusahaan.|0|Keterangan pekerja harus ikut didengar.|“Perusahaannya datang duluan, membawa kue.”
dpmptsp|Izin reklame di trotoar|Tiangnya tepat di jalur pemandu tunanetra.|0|Jalur pejalan kaki tidak boleh terhalang.|“Reklamenya iklan kacamata, Pak, Bu.”
dpmptsp|Layanan izin di mal|Petugas dan jaringannya siap, jam istirahatnya belum diatur.|2|Atur gantian istirahat agar loket tidak kosong.|“Istirahatnya di tempat yang ada diskon.”
dpmptsp|Izin praktik bidan|Ijazah, surat registrasi, dan lokasinya sesuai.|1|Syaratnya lengkap.|“Beliau menolong persalinan ponakan saya.”
dispora.b0|Pelatihan kepemimpinan pemuda|Pesertanya dari lima kecamatan dan dipilih terbuka.|1|Kesempatannya merata.|“Peserta termuda paling banyak bertanya.”
dispora.b0|Perkemahan pemuda|Acaranya bagus, izin orang tua peserta di bawah umur belum lengkap.|2|Lengkapi izin orang tuanya.|“Ada yang tanda tangan ibunya mirip tulisan sendiri.”
dispora.b1|Atlet titipan untuk kejuaraan|Tidak ikut seleksi, tetapi “anaknya semangat”.|0|Atlet dipilih lewat seleksi.|“Waktunya lari memang belum kami catat.”
dispora.b1|Bonus atlet peraih medali|Daftar medali, nama, dan besarannya sesuai keputusan.|1|Haknya sesuai prestasi.|“Atlet angkat besinya menangis. Kami ikut.”
dispora.b2|Jadwal lapangan Manahan|Klub besar mendapat semua jam sore, klub anak hanya jam satu siang.|2|Bagi ulang jam sorenya.|“Anak-anak bilang bolanya ikut kepanasan.”
dispersip.b0|Perpustakaan keliling|Rutenya melewati tujuh sekolah tanpa perpustakaan.|1|Menjangkau yang paling butuh.|“Buku paling dicari tentang dinosaurus.”
dispersip.b0|Pembelian 500 buku|Judulnya sama semua, penulisnya teman panitia.|0|Koleksi harus sesuai kebutuhan pembaca.|“Bukunya bisa untuk ganjal juga, katanya.”
dispersip.b1|Pengalihan foto kota lama|Pemiliknya setuju, tetapi hak pakainya belum ditulis.|2|Tuliskan hak pakainya.|“Beliau hanya minta namanya disebut.”
dispersip.b2|Penataan arsip dinas|Daftar isi, label, dan jadwal simpannya lengkap.|1|Arsip mudah ditemukan.|“Kini mencari surat hanya dua menit, dulu dua orang.”
dispersip.b2|Pemindaian arsip penting|Aslinya hendak dibuang setelah dipindai.|0|Arsip asli bernilai tetap harus disimpan.|“Kan sudah ada di flashdisk saya.”
disdag.b0|Pameran dagang antarkota|Pesertanya terpilih, tetapi dua produk belum punya izin edar.|2|Dampingi izin edarnya sebelum berangkat.|“Rasanya sudah diizinkan semua orang.”
disdag.b0|Surat keterangan asal barang ekspor|Dokumen batiknya sesuai dan pemeriksaannya selesai.|1|Barang siap dikirim.|“Tujuannya Belanda. Pembuatnya belum pernah naik pesawat.”
disdag.b1|Jual beli kios di bawah tangan|Penyewa lama minta namanya diganti diam-diam.|0|Pengalihan kios harus lewat dinas.|“Mereka sudah salaman, Pak, Bu.”
disdag.b2|Pemantauan harga bahan pokok|Delapan pasar dipantau, harga cabai naik dan sebabnya dicatat.|1|Datanya cepat dan bisa dipakai.|“Penjual cabainya ikut kaget.”
disdag.b2|Operasi pasar minyak goreng|Stoknya ada, tetapi pembatasan per orang belum ditulis.|2|Tuliskan batas pembeliannya.|“Tahun lalu satu keluarga datang tujuh kali ganti topi.”
disdag.t0|Tera timbangan pedagang|Timbangan yang meleset tetap diberi cap sah.|0|Pembeli dirugikan oleh timbangan yang salah.|“Melesetnya hanya satu ons. Tiap kilo.”
disbudpar.b0|Pentas ketoprak keliling|Jadwal, kelompok, dan izin kampungnya siap.|1|Seniman dan warga sama-sama untung.|“Pemeran rajanya sehari-hari jual soto.”
disbudpar.b1|Kajian bangunan tua|Tim ahlinya lengkap, tetapi foto bagian belakang belum ada.|2|Lengkapi fotonya.|“Bagian belakangnya ada anjing galak.”
disbudpar.b2|Paket wisata kampung batik|Pemandunya warga setempat dan harganya terbuka.|1|Warga ikut menikmati hasilnya.|“Tamunya pulang dengan jari berwarna.”
disbudpar.b2|Tarif khusus turis asing di loket|Dinaikkan lima kali lipat tanpa aturan.|0|Tarif harus sesuai ketentuan.|“Kursnya sedang bagus, Pak, Bu.”
disbudpar.b3|Festival musik anak muda|Kuratornya jelas, rencana sampahnya belum ada.|2|Tambahkan rencana pengelolaan sampah.|“Tahun lalu sampahnya tampil paling lama.”
disbudpar.b3|Studio bersama pekerja kreatif|Jadwal, alat, dan aturan pakainya terbuka.|1|Banyak pekerja kreatif yang terbantu.|“Yang paling ramai studio rekaman, kebanyakan rekaman batuk.”
disbudpar.t0|Tiket masuk rombongan sekolah|Potongannya sesuai aturan dan pengawasnya cukup.|1|Aman dan ramah untuk murid.|“Satu guru untuk 15 murid dan seekor rusa.”
disbudpar.t1|Pinjam koleksi museum|Diminta untuk hiasan pesta pernikahan.|0|Koleksi museum bukan hiasan pesta.|“Kerisnya katanya cocok dengan pelaminan.”
disbudpar.t1|Pameran koleksi baru|Naskahnya bagus, tetapi keterangan huruf braille belum ada.|2|Tambahkan keterangan braille.|“Pengunjung pertama yang bertanya justru tunanetra.”
bappeda.b0|Rancangan rencana kerja tahunan|Sasarannya terukur, satu dinas belum mengirim angka awal.|2|Lengkapi angka dari satu dinas.|“Dinasnya bilang angkanya masih malu-malu.”
bappeda.b1|Prioritas drainase lintas kecamatan|Disusun dari peta genangan dan usulan warga.|1|Datanya kuat dan usulannya nyata.|“Peta dan cerita warga cocok sampai ke pohonnya.”
bappeda.b1|Jalan layang baru|Kajian lalu lintasnya dibuat untuk kota lain.|0|Kajian harus sesuai keadaan Surakarta.|“Kotanya mirip, sama-sama ada lampu merah.”
bappeda.b2|Peta jalan penurunan stunting|Setiap dinas punya tugas dan target bulanan.|1|Pembagian kerjanya jelas.|“Sasarannya sampai nama posyandu.”
bappeda.b2|Program beasiswa kota|Sasarannya bagus, tetapi tumpang tindih dengan beasiswa Disdik.|2|Gabungkan agar tidak ganda.|“Namanya beda, orangnya sama.”
bappeda.b3|Kajian pasar wisata|Kesimpulannya ditulis sebelum datanya dikumpulkan.|0|Kesimpulan harus mengikuti data.|“Supaya penelitinya punya arah.”
bappeda.b3|Rencana ekonomi kampung|Usaha, pembeli, dan pendampingnya dipetakan.|1|Programnya siap dijalankan.|“Kampung keripik ternyata lebih banyak jual sambal.”
brida.b0|Kerja sama riset kampus|Topiknya sesuai, tetapi hak atas hasilnya belum diatur.|2|Atur hak pemakaian hasilnya.|“Kampusnya bilang nanti kita suit saja.”
brida.b1|Lomba inovasi pelayanan|Peserta wajib menunjukkan bukti pemakaian oleh warga.|1|Yang dinilai manfaatnya.|“Juara tahun lalu masih dipakai, ini langka.”
brida.b1|Inovasi aplikasi antre|Dibuat dua minggu, belum pernah dicoba satu warga pun.|0|Inovasi harus diuji sebelum dipamerkan.|“Tampilannya sudah menang penghargaan, kok.”
brida.t0|Sewa laboratorium Technopark|Perusahaannya jelas, asuransi alatnya belum dilampirkan.|2|Lampirkan asuransi alatnya.|“Alatnya mahal, mereka janji pelan-pelan.”
brida.t0|Kelas pelatihan mesin|Pengajarnya bersertifikat dan pesertanya sesuai syarat.|1|Pelatihannya siap.|“Peserta perempuan paling rapi las-lasannya.”
bapenda.b0|Pendataan objek pajak baru|Hasil kunjungan lapangan cocok dengan foto dan luas bangunan.|1|Datanya lengkap dan adil.|“Yang terdata gudang jadi kafe dua lantai.”
bapenda.b1|Penetapan pajak reklame|Luasnya benar, tetapi kelas jalannya salah satu tingkat.|2|Perbaiki kelas jalannya.|“Pemiliknya bilang jalannya memang tidak berkelas.”
bapenda.b1|Penetapan pajak restoran|Omzetnya ditulis menurut perkiraan pemilik.|0|Dasarnya harus catatan transaksi.|“Perkiraannya selalu bulat dan selalu rendah.”
bapenda.b2|Angsuran tunggakan PBB|Pemohonnya pensiunan, jadwal bayarnya jelas dan sesuai aturan.|1|Keringanannya punya dasar.|“Beliau membayar angsuran pertama di tempat.”
bpkad.b0|Pergeseran anggaran kegiatan|Alasannya jelas, tetapi persetujuan dinas asal belum dilampirkan.|2|Lampirkan persetujuannya.|“Dinas asalnya sudah mengangguk di parkiran.”
bpkad.b0|Anggaran cadangan 40 persen|Setiap kegiatan ditambahi “untuk jaga-jaga”.|0|Anggaran harus sesuai kebutuhan nyata.|“Kalau tidak ditambah, nanti dipotong.”
bpkad.b1|Pembayaran gaji pegawai kontrak|Daftar hadir dan jumlahnya cocok.|1|Haknya dibayar tepat waktu.|“Ini berkas yang paling sering ditanyakan.”
bpkad.b2|Kendaraan dinas pejabat pensiun|Mobilnya belum dikembalikan setelah lima bulan, usulannya “biarkan dulu”.|0|Aset daerah harus dikembalikan.|“Beliau bilang mobilnya sudah kerasan.”
bpkad.t0|Sewa gedung daerah|Tarifnya sesuai, uang jaminan kebersihannya belum disebut.|2|Tambahkan uang jaminan kebersihan.|“Penyewa kemarin meninggalkan 40 balon.”
bpkad.t0|Pemasangan pelang tanah pemkot|Titiknya cocok dengan sertifikat.|1|Asetnya aman dan jelas.|“Di satu titik ternyata sudah ada warung enaknya.”
bkpsdm.b0|Formasi pegawai baru|Kebutuhan guru dan tenaga kesehatan dihitung dari data layanan.|1|Formasinya mengikuti kebutuhan.|“Dinas yang minta paling banyak ternyata paling longgar.”
bkpsdm.b1|Usulan promosi keluarga pejabat|Nilainya kalah dari tiga calon lain.|0|Promosi mengikuti penilaian, bukan hubungan keluarga.|“Surat pengantarnya wangi.”
bkpsdm.b2|Penilaian kinerja sebuah dinas|Semua pegawai mendapat nilai sama, 98.|0|Penilaian harus membedakan capaian.|“Biar tidak ada yang iri.”
bkpsdm.b2|Penegakan disiplin pegawai|Pemeriksaannya lengkap, hak jawab yang bersangkutan belum dicatat.|2|Catat dulu jawabannya.|“Beliau bilang jawabannya panjang.”
bkpsdm.b3|Pelatihan kepemimpinan|Peserta dipilih dari hasil pemetaan kemampuan.|1|Pelatihannya sesuai kebutuhan.|“Satu peserta sudah menyiapkan sepatu olahraga.”
bkpsdm.b3|Pelatihan pelayanan di luar pulau|Materinya ada di balai pelatihan sendiri.|0|Lebih hemat dilaksanakan di dalam kota.|“Di sini tidak ada pantainya, Pak, Bu.”
kesbangpol.b0|Sekolah kebangsaan|Pesertanya beragam, tetapi satu narasumber calon peserta pemilu.|2|Ganti narasumbernya agar netral.|“Beliau janji tidak membawa stiker.”
kesbangpol.b1|Pendaftaran ormas|Alamat sekretariatnya ternyata warung kosong.|0|Alamat dan pengurusnya harus jelas.|“Warungnya nanti buka lagi, katanya.”
kesbangpol.b1|Pemantauan suasana menjelang pemilu|Laporannya berimbang dan tidak memihak.|1|Bahannya aman dipakai.|“Kami catat semua, termasuk lomba spanduk paling besar.”
bpbd.s0|Simulasi gempa di sekolah|Jalur evakuasinya jelas, titik kumpulnya masih di bawah tiang listrik.|2|Pindahkan titik kumpulnya.|“Itu satu-satunya tempat yang teduh.”
bpbd.s1|Pembelian perahu karet|Sesuai kebutuhan, ada pelatihan, dan pembandingnya lengkap.|1|Peralatannya siap dipakai.|“Dayungnya sudah kami coba di kolam renang.”
bpbd.s2|Bantuan perbaikan rumah pascabanjir|Rumahnya sudah dinilai, dua alamat tertukar.|2|Betulkan dua alamat itu.|“Dua-duanya Pak Slamet.”
bpbd.s2|Laporan kerusakan bencana|Angkanya digandakan supaya bantuan cepat turun.|0|Angka kerusakan harus sesuai kenyataan.|“Kalau dipotong setengah nanti pas.”
bpbd.s2|Pemulihan sekolah terdampak|Jadwal, biaya, dan tempat belajar sementaranya jelas.|1|Murid tetap belajar.|“Tempat sementaranya di pendapa. Muridnya betah.”
inspektorat|Permintaan menunda pemeriksaan|Unit yang diperiksa minta mundur karena “pegawainya sedang rapi-rapi”.|0|Penundaan memberi waktu mengubah bukti.|“Rapi-rapinya sejak kami kirim surat.”
inspektorat|Pendampingan pengadaan|Jadwalnya jelas, tetapi satu pemeriksa saudara penyedia.|2|Ganti pemeriksanya.|“Saudara jauh. Rumahnya sebelahan.”
inspektorat|Laporan pengaduan pegawai|Identitas pelapor disamarkan dan buktinya terkunci.|1|Pelapor terlindungi.|“Kuncinya hanya dua, satu di tangan Inspektur.”
setwan.b0|Jadwal masa sidang|Semua komisi mendapat waktu dan bahan dikirim lebih awal.|1|Rapatnya siap.|“Komisi yang paling cepat selesai selalu dekat jam makan.”
setwan.b0|Rapat paripurna istimewa|Susunannya baik, juru bahasa isyarat belum dipesan.|2|Pesan juru bahasa isyarat.|“Terakhir kali beliau yang paling banyak ditonton.”
setwan.b1|Bahan rapat anggaran|Memuat perbandingan tahun lalu dan penjelasan tiap kenaikan.|1|Anggota bisa membahas dengan data.|“Kami tandai yang naiknya bikin alis ikut naik.”
setwan.b1|Kunjungan kerja komisi|Tujuannya lima kota dalam tiga hari, hasil yang diminta kosong.|0|Kunjungan harus punya tujuan dan hasil.|“Kotanya dekat-dekat pantai, Pak, Bu.”
setwan.b2|Pembayaran tenaga ahli|Kontraknya sah, laporan bulan ini belum masuk.|2|Bayar setelah laporannya masuk.|“Beliau bilang laporannya masih di kepala.”
setwan.b2|Perbaikan pengeras suara ruang sidang|Tiga penawaran dan garansinya jelas.|1|Kebutuhannya nyata.|“Kalau tidak diperbaiki, sidangnya seperti radio lama.”
setda.b0|Batas dua kelurahan|Peta sudah cocok, satu tanda tangan ketua RW belum ada.|2|Lengkapi satu tanda tangan.|“Beliau sedang panen lele.”
setda.b0|Laporan penyelenggaraan pemerintahan|Capaian dinas disalin dari tahun lalu.|0|Capaian harus memakai data tahun berjalan.|“Tahunnya sudah kami ganti semua.”
setda.b1|Pemberangkatan jamaah haji|Kendaraan, petugas kesehatan, dan jadwal pengantar siap.|1|Persiapannya lengkap.|“Pengantarnya tiga kali lipat jamaahnya.”
setda.b1|Beasiswa santri dan siswa kurang mampu|Datanya benar, batas akhir pencairannya belum ditulis.|2|Tuliskan batas pencairannya.|“Supaya tidak ada yang menunggu di depan bank.”
setda.b2|Rancangan peraturan wali kota|Bertentangan dengan perda yang masih berlaku.|0|Aturan di bawah tidak boleh menabrak perda.|“Perdanya memang agak lama, tetapi masih hidup.”
setda.b2|Bantuan hukum warga miskin|Kerja sama lembaganya sah, daftar perkaranya belum diperbarui.|2|Perbarui daftar perkaranya.|“Dua perkara sudah damai sambil makan soto.”
setda.b3|Evaluasi tarif air minum|Memuat biaya produksi, perlindungan warga miskin, dan pembanding.|1|Bahannya cukup untuk diputuskan.|“Pelanggan paling hemat ternyata tukang cuci.”
setda.b3|Kerja sama gas untuk UMKM|Penyalurnya jelas, harga jualnya belum dikunci.|2|Kunci harganya di perjanjian.|“Kata penyalurnya, percaya saja.”
setda.b4|Laporan pekerjaan terlambat|Usulannya mengganti warna merah menjadi hijau.|0|Laporan harus sesuai keadaan.|“Hijau lebih enak dilihat pimpinan.”
setda.b4|Rapat evaluasi proyek triwulan|Daftar pekerjaan ada, penanggung jawab dua proyek kosong.|2|Isi penanggung jawabnya.|“Dua-duanya bilang bukan saya.”
setda.b5|Spesifikasi mengarah ke satu merek|Ukurannya sampai milimeter dan hanya satu merek yang cocok.|0|Spesifikasi harus membuka persaingan.|“Kebetulan brosurnya ada di meja kami.”
setda.b5|Dokumen tender jembatan|Syarat, jadwal, dan cara penilaiannya terbuka.|1|Pengadaannya siap diumumkan.|“Pertanyaan peserta akan kami jawab terbuka.”
setda.b6|Pemakaian pendapa untuk resepsi pejabat|Tanpa sewa dan memakai petugas kantor.|0|Fasilitas daerah tidak untuk acara pribadi gratis.|“Undangannya sudah dicetak, Pak, Bu.”
setda.b6|Jadwal kendaraan operasional|Pembagiannya rapi, servis dua mobil lewat waktu.|2|Servis dulu dua mobil itu.|“Bunyinya masih bisa ditutup radio.”
setda.b7|Survei kepuasan warga|Respondennya semua pegawai kantor.|0|Yang ditanya harus warga pengguna layanan.|“Pegawai kan juga warga, Pak, Bu.”
setda.b7|Penyederhanaan prosedur|Tujuh langkah menjadi tiga, dasar hukumnya belum ditulis.|2|Cantumkan dasar hukumnya.|“Empat langkah yang hilang ternyata hanya pindah meja.”
setda.a|Bahan rapat lintas dinas|Masalah, data, dan pilihan keputusannya ada di dua halaman.|1|Rapatnya bisa langsung memutuskan.|“Dua halaman ini hasil memotong 45 halaman.”
setda.a|Rekomendasi penggabungan kegiatan|Penghematannya jelas, satu dinas belum menyatakan setuju.|2|Minta persetujuan dinas itu dulu.|“Dinasnya masih berduka karena namanya hilang dari spanduk.”
setda.h|Kajian dampak kebijakan parkir|Membandingkan data sebelum dan sesudah, lalu memberi dua pilihan.|1|Wali Kota mendapat pilihan yang jelas.|“Responden tukang parkir menjawab paling jujur.”
setda.h|Tanggapan staf ahli untuk media|Menyatakan kebijakan baru yang belum diputuskan Wali Kota.|0|Staf ahli memberi saran, bukan mengumumkan keputusan.|“Wartawannya ramah sekali, jadi terbawa.”
setda.h|Telaahan kerja sama kampus|Isinya baik, sumber datanya belum dicantumkan.|2|Cantumkan sumbernya.|“Sumbernya ada di kepala Prof.”
sekda|Evaluasi rancangan anggaran dinas|Belanja pegawai, layanan, dan modalnya sesuai batas yang ditetapkan.|1|Siap dibahas tim anggaran.|“Dinas yang dipangkas sudah selesai protesnya.”
sekda|Usulan jadwal cuti kepala dinas|Lima kepala dinas cuti pada pekan yang sama.|0|Pelayanan tidak boleh kehilangan banyak pimpinan sekaligus.|“Anak mereka satu sekolah, jadi liburnya sama.”
sekda|Penunjukan pelaksana tugas kepala dinas|Orangnya memenuhi syarat, batas waktunya belum ditulis.|2|Tuliskan batas waktu penugasannya.|“Yang dulu lupa ditulis, jadinya dua tahun.”
sekda|Penyelesaian sengketa tugas dua dinas|Pembagiannya berdasar tupoksi di perwali.|1|Dasarnya jelas untuk kedua dinas.|“Mereka berebut menolak, bukan berebut mengerjakan.”
atas|Rancangan perubahan APBD|Sumber dananya jelas, lampiran satu dinas belum lengkap.|2|Lengkapi lampirannya sebelum ke DPRD.|“Dinasnya minta waktu sampai habis Magrib.”
atas|Kerja sama dengan kota tetangga|Pembagian biaya sampah dan angkutannya tertulis.|1|Manfaat dan bebannya seimbang.|“Bupatinya sudah setuju sambil makan sate.”
wali|Rancangan peraturan daerah baru|Kajiannya baik, masukan warga belum dilampirkan.|2|Lampirkan masukan warga dulu.|“Masukannya banyak, sebagian memakai huruf besar semua.”
wali|Izin penyelidikan pejabat|Diusulkan ditahan karena pejabatnya “masih dibutuhkan”.|0|Proses hukum tidak boleh dihalangi.|“Beliau memang pandai bernyanyi di acara kantor.”
wkl|Rencana kunjungan pembinaan wilayah|Lokasinya tepat, tetapi dua kelurahan didatangi pada jam yang sama.|2|Atur ulang jamnya.|“Kami kira Bapak, Ibu bisa cepat.”
prov|Keputusan bantuan keuangan kabupaten|Kriterianya terbuka dan dua belas kabupaten dinilai dengan ukuran sama.|1|Pembagiannya punya dasar yang sama.|“Kabupaten yang tidak dapat pun mengakui nilainya.”
prov|Evaluasi rancangan perda kabupaten|Dua pasal bertentangan dengan aturan yang lebih tinggi, tetapi diusulkan lolos.|0|Pasal yang bertentangan harus diperbaiki.|“Bupatinya sudah menelepon tiga kali.”
prov|Rakor perangkat daerah se-Jawa Tengah|Materinya siap, tautan untuk daerah kepulauan belum dibuat.|2|Siapkan sambungan daring untuk Karimunjawa.|“Kapalnya tergantung ombak, Pak, Bu.”
prov|Perbaikan jalan lintas kabupaten|Data kerusakan dan pembagian tanggung jawabnya jelas.|1|Batas kewenangannya tepat.|“Lubangnya persis di garis batas. Sudah kami bagi dua.”
prov|Perjalanan 40 pegawai meninjau satu desa|Desanya punya 38 rumah.|0|Jumlah pesertanya berlebihan.|“Satu rumah satu pegawai, masih kurang dua.”
prov|Rekomendasi penghargaan daerah|Buktinya baik, satu kota belum diperiksa di lapangan.|2|Periksa dulu kota itu.|“Fotonya bagus sekali. Terlalu bagus.”
prov|Penugasan tim pembina kabupaten|Tugas, waktu, dan laporan akhirnya jelas.|1|Pembinaannya bisa diukur.|“Kabupatennya minta tim yang sama seperti tahun lalu.”
pus|Fasilitasi rancangan peraturan daerah|Catatannya lengkap dengan pasal dan saran perbaikan.|1|Daerah tahu yang harus diperbaiki.|“Daerahnya hanya minta hurufnya diperbesar.”
pus|Persetujuan mutasi menjelang pilkada|Tanpa alasan mendesak dan di luar waktu yang diizinkan.|0|Mutasi menjelang pilkada dibatasi aturan.|“Suratnya ditandai ‘segera’ dengan tiga tanda seru.”
pus|Surat edaran untuk semua daerah|Isinya tepat, tetapi mengutip aturan yang sudah dicabut.|2|Perbarui dasar hukumnya.|“Aturan lama itu saya hafal, Pak, Bu.”
pus|Pembinaan kinerja pemerintah daerah|Nilainya dari data yang sama untuk 38 provinsi.|1|Ukurannya adil bagi semua daerah.|“Yang nilainya turun paling dulu menelepon.”
pus|Batas wilayah dua kabupaten|Titik koordinatnya ditentukan dari peta mencetak ulang tahun 1980.|0|Batas perlu pengukuran dan kesepakatan kedua daerah.|“Petanya sudah dilaminasi, jadi awet.”
pus|Bimbingan teknis kepala daerah baru|Materinya sesuai, sesi antikorupsi hanya 15 menit.|2|Tambah waktu sesi antikorupsi.|“Sesi foto bersamanya 90 menit.”
pus|Bantuan sistem layanan untuk daerah terpencil|Alat, jaringan, dan pelatihnya sudah disiapkan.|1|Daerah bisa langsung memakainya.|“Pelatihnya naik perahu enam jam dan tetap semangat.”
`.trim().split('\n')) { const [w, j, i, y, a, t] = b.split('|'); PARAF.push([j, i, +y, a, w, t]); }

/* Permintaan bantuan hanya datang bila berhubungan dengan tugas penerima. nomor lama: tujuan; '' = semua. */
const TUJUM = {3: 'bpbd kec dlh perkim satpol', 4: 'dpupr kec dispora satpol bpbd dinkes', 5: 'disdag dinkop kec diskominfo setda', 7: 'kec dp3a dinkes dukcapil', 10: 'satpol disbudpar kec setda', 1: 'dp3a kec disdik diskominfo', 0: 'disnaker damkar satpol dinkes dukcapil bkpsdm dpupr'};
for (const i in TUJUM) MINTA[i][3] = TUJUM[i];
for (const b of `
dinsos|damkar bpbd satpol|Ada lansia terkunci di rumahnya sejak pagi. Kami perlu tim penyelamat.|Pintunya terbuka dalam tujuh menit. Mbah-nya sedang tidur siang.
dinkes|dkpp|Ada kasus gigitan hewan. Tolong lacak hewannya bersama kami.|Hewannya ditemukan sehat dan kini sudah divaksin.
disdag|damkar|Mohon cek instalasi listrik dan hidran sebelum pasar ramai.|Tiga kabel berbahaya diganti sebelum lebaran.
disdag|dkpp dinkes|Tolong periksa daging dan ikan di dua pasar.|Pedagang yang jujur paling senang diperiksa.
dishub|dpupr dlh|Ada dahan dan lubang yang menutup rambu di jalur sekolah.|Rambunya terlihat lagi dan antrean pagi memendek.
satpol|dinsos dp3a|Kami menemukan anak jalanan dan perlu pendamping sosial.|Anaknya pulang dengan pendamping, bukan dengan surat pernyataan.
satpol|dpmptsp dpupr|Tolong cek izin bangunan yang diadukan warga.|Datanya cocok, dan penertibannya punya dasar.
bapenda|dpmptsp disdag disbudpar diskominfo|Kami perlu data usaha baru untuk pendataan pajak.|Dua puluh usaha terdata dan mendapat penjelasan tarif.
bapenda|bpkad|Tolong cocokkan setoran pajak dengan kas daerah.|Selisihnya ketemu. Salah satu angka terbalik.
bpkad|perkim dpupr inspektorat|Mohon bantu cek tanah pemkot yang dipakai pihak lain.|Batasnya dipasang ulang dan perjanjiannya diperbarui.
dukcapil|diskominfo bkpsdm kec dinsos|Banyak lansia belum rekam KTP. Mohon data dan ruang layanan.|Empat puluh lansia terekam tanpa harus antre.
dp3a|disdik dinkes dinsos|Kami menangani anak korban perundungan dan butuh pendamping.|Anak itu kembali ke sekolah dengan teman baru.
disdik|dukcapil dinsos|Ada murid tanpa akta kelahiran yang hendak mendaftar ujian.|Aktanya terbit dua hari sebelum batas waktu.
disdik|perkim dpupr damkar|Tolong nilai keamanan bangunan sekolah tua.|Dua kelas dipindah sebelum atapnya bermasalah.
perkim|dinsos dinkes kec dpupr|Kami menata kampung padat dan butuh data warga rentan.|Rumah lansia dan difabel didahulukan.
dlh|dinkop dpmptsp dinkes|Bantu kami mendampingi usaha tahu mengolah limbahnya.|Air selokannya kembali tidak berwarna.
disbudpar|dishub satpol dlh dinkop|Festival akhir pekan butuh pengaturan parkir, sampah, dan lapak.|Acara selesai pukul sepuluh, jalannya bersih pukul sebelas.
dinkop|disdag brida disnaker dpmptsp disbudpar|Pelaku usaha baru perlu pelatihan, izin, dan pasar.|Tujuh usaha mendapat izin dan pembeli pertama.
disnaker|disdik dinkop brida dinsos|Kami mencari peserta pelatihan kerja yang paling membutuhkan.|Dua puluh peserta langsung dapat tawaran magang.
dispora|dinkes disdik satpol bpkad|Kejuaraan pelajar butuh petugas kesehatan dan pengamanan.|Yang cedera hanya satu piala.
dispersip|disdik disbudpar setda setwan bkpsdm|Kami menyelamatkan arsip lama dan perlu berkas dari dinas Anda.|Foto tahun 1970-an ditemukan dalam map pajak.
bkpsdm|bappeda bpkad inspektorat setda|Mohon masukan soal kebutuhan pegawai tahun depan.|Formasinya akhirnya mengikuti beban kerja.
bappeda|brida bpkad bapenda dpupr dinkes disdik|Kami perlu angka capaian terbaru sebelum rapat anggaran.|Angkanya masuk tepat waktu dan tidak dibulatkan.
kesbangpol|satpol kec setda diskominfo|Ada kabar bohong yang memecah warga. Mari redakan bersama.|Kedua kelompok akhirnya ronda bersama.
inspektorat|bpkad setda bkpsdm bapenda|Mohon dampingi kami menelusuri temuan aset dan setoran.|Dua temuan selesai tanpa drama.
setwan|bappeda bpkad setda bapenda|Komisi menanyakan realisasi anggaran. Mohon bahan jawaban.|Rapatnya selesai sebelum makan siang.
setda|dishub satpol diskominfo dlh disbudpar|Tamu daerah datang Sabtu. Mohon dukungan jalur dan kebersihan.|Tamunya pulang membawa batik dan cerita baik.
damkar|dpupr perkim kec satpol diskominfo|Gang sempit menghambat mobil pemadam. Mohon bantu data jalurnya.|Peta jalur darurat baru dipakai malam itu juga.
bpbd|dinsos dinkes dpupr damkar kec|Permukaan air naik. Mohon siagakan petugas dan peralatan.|Warga mengungsi sebelum air masuk rumah.
brida|dinkop disnaker disdik diskominfo bappeda|Kami menguji temuan mahasiswa dan perlu tempat percobaan.|Alatnya berhasil, kecuali saat didemonstrasikan ke pimpinan.
dkpp|disdag dinkes kec dinsos|Harga cabai melonjak. Mari buka pasar pangan murah.|Stok habis pukul sembilan, antreannya tetap rapi.
`.trim().split('\n')) { const [o, k, t, h] = b.split('|'); MINTA.push([o, t, h, k]); }

/* Kejadian kantor yang bisa dialami semua dinas. Tiap judul muncul paling cepat 18 pekan sekali. */
for (const b of `
serahterima|layanan|bkpsdm||1|2|Berkas pegawai pensiun tidak ditemukan|Beliau hafal semua letaknya. Kemarin hari terakhirnya.|PermenPANRB 6/2022; tertib arsip dinamis
2|Kunjungi beliau, catat letak berkas, dan buat daftar arsip|Semua berkas ketemu, plus resep sambal dari istrinya.
2|Bagi rak kepada tim dan daftar ulang dalam tiga hari|Rak paling bawah menyimpan surat yang dicari sejak 2019.
1|Telepon beliau setiap butuh berkas|Beliau senang ditelepon. Pada telepon kesebelas, agak berkurang.
1|Minta salinan dari dinas lain|Sebagian ada, sebagian juga menunggu Anda.
0|Buat berkas baru dengan tanggal lama|Tanggalnya lama, kertasnya masih licin.
0|Biarkan sampai ada yang menanyakan|Yang menanyakan datang esok paginya, dari Inspektorat.

loketpenuh|layanan|setda+diskominfo||2|1|Antrean layanan mengular sejak pagi|Nomor antrean habis pukul 08.20. Kursinya habis pukul 08.05.|UU 25/2009 tentang Pelayanan Publik
2|Buka loket tambahan dan dahulukan lansia serta ibu hamil|Antreannya selesai sebelum Zuhur.
2|Pisahkan urusan cepat dan urusan panjang|Yang hanya butuh cap pulang dalam lima menit.
1|Bagikan air minum sambil minta maaf|Warga tersenyum, antreannya tetap.
1|Sarankan datang lagi besok pagi|Besok pagi antreannya lebih panjang satu orang.
0|Tutup pintu lebih awal|Foto pintunya sampai ke Wali Kota dalam sepuluh menit.
0|Dahulukan yang punya kenalan di dalam|Seluruh ruang tunggu melihatnya.

sistemmati|layanan|diskominfo||2|1|Sistem layanan mati di jam sibuk|Layarnya bertuliskan “mohon tunggu” sejak satu jam lalu.|Perpres 95/2018 tentang SPBE
2|Layani secara manual, catat rapi, dan beri tahu perkiraan pulihnya|Warga pulang dengan tanda terima dan nomor bantuan.
2|Hubungi Diskominfo dan aktifkan sistem cadangan|Pulih dalam 40 menit, datanya utuh.
1|Minta warga menunggu di ruang ber-AC|Nyaman, tetapi belum terlayani.
1|Nyalakan ulang komputer satu per satu|Dua menyala. Satu malah minta kata sandi.
0|Tulis “tutup karena gangguan” tanpa keterangan|Warga mengira yang terganggu petugasnya.
0|Masukkan data asal supaya kelihatan berjalan|Sore harinya ada 40 warga bernama Tes.

aplikasiaduan|layanan|diskominfo||1|2|Aduan warga tertulis selesai padahal belum|Statusnya hijau. Masalahnya masih merah.|Perpres 76/2013 tentang Pengelolaan Pengaduan Pelayanan Publik
2|Buka lagi aduannya, cek lapangan, lalu jawab dengan foto|Pelapornya mengubah bintang satu menjadi lima.
2|Wajibkan bukti sebelum aduan ditutup|Aduan yang selesai kini benar-benar selesai.
1|Kirim permintaan maaf|Dimaafkan, sambil menunggu perbaikan.
1|Teruskan ke petugas berikutnya|Petugas berikutnya meneruskan lagi.
0|Hapus komentar pelapor|Tangkapan layarnya sudah lebih dulu beredar.
0|Jawab dengan kalimat otomatis|“Terima kasih atas kepuasan Anda,” kata balasan itu.

kebocorandata|layanan|diskominfo+inspektorat||2|1|Berkas warga terkirim ke grup yang salah|Isinya nama, alamat, dan nomor telepon 60 orang.|UU 27/2022 tentang Pelindungan Data Pribadi
2|Tarik berkasnya, laporkan, dan beri tahu warga yang terdampak|Warga menghargai kejujurannya.
2|Kunci akses berkas dan latih petugas pengirimnya|Berkas kini hanya bisa dibuka yang berhak.
1|Minta anggota grup menghapusnya|Sebagian menghapus. Sebagian bertanya isinya apa.
1|Ganti nama grup supaya tidak tertukar|Membantu, sedikit terlambat.
0|Diam saja, semoga tidak ada yang sadar|Yang sadar pertama kali adalah wartawan.
0|Salahkan ponsel petugas|Ponselnya tidak bisa membela diri, warganya bisa.

gedungbocor|layanan|dpupr+bpkad||1|2|Atap ruang pelayanan bocor|Embernya sudah enam. Yang ketujuh sedang dicari.|Permendagri 7/2024 tentang Pengelolaan Barang Milik Daerah
2|Pindahkan loket ke ruang aman dan ajukan perbaikan hari ini|Pelayanan jalan terus, dokumennya kering.
2|Periksa seluruh atap dan perbaiki bersama DPUPR|Ternyata penyebabnya satu genting dan satu sarang burung.
1|Tambah ember dan pasang tanda licin|Aman sebentar, bunyinya seperti gamelan.
1|Tutup kebocoran dengan terpal|Terpalnya bekas spanduk. Wajah kepala dinas lama kini di langit-langit.
0|Lanjutkan seperti biasa|Berkas warga ikut basah.
0|Minta warga membawa payung ke dalam|Satu warga benar-benar melakukannya dan difoto.
`.trim().split('\n\n')) { const [h, ...a] = b.split('\n'), [id, k, p, w, s, tg, t, q, d] = h.split('|'); KASUS.push({id, k, t, o: '*', p: p.split('+'), d, w: w ? w.split(',') : [], s: +s, h: +tg, q, a: a.map(x => { const [y, i, e] = x.split('|'); return [i, +y, e]; })}); }
