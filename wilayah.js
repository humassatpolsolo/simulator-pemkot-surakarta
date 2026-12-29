// Peran lurah dan lurah pasar lebih dalam, serta ajakan kerja sama. Semua tokoh dan peristiwa rekaan.
// "Lurah pasar" dipakai sebagai sebutan sehari-hari untuk pengelola pasar rakyat di bawah Dinas Perdagangan.
const PASAR = ['Pasar Gede', 'Pasar Klewer', 'Pasar Legi', 'Pasar Nusukan', 'Pasar Jongke', 'Pasar Kadipolo', 'Pasar Gading', 'Pasar Harjodaksino', 'Pasar Triwindu', 'Pasar Depok'];
/* Dua wilayah kecil memakai aturan yang sama.
   ind: [kunci, nama, bidang kota], tokoh: [nama peran, kesukaan], prog: [nama, keterangan, indikator, indikator kedua, pekan] */
const WK = {
 kel: {j: 'Kelurahan', ind: [['guyub', 'Kerukunan warga', 'sosial'], ['bersih', 'Kebersihan kampung', 'sampah'], ['posy', 'Posyandu dan lansia', 'sehat'], ['aman', 'Keamanan lingkungan', 'tertib'], ['data', 'Data dan surat warga', 'layanan'], ['usaha', 'Usaha warga', 'ekonomi']],
  tokoh: [['Ketua RW', 'aman', ['Tanya kabar ronda malam', 'Bahas jalan gang yang rusak', 'Minta tolong menagih iuran']], ['Ketua PKK', 'posy', ['Bahas jadwal posyandu', 'Puji sambal lomba memasak', 'Titip kerja tambahan']], ['Ketua LPMK', 'bersih', ['Susun usulan pembangunan', 'Dengar keluhannya soal saluran', 'Bicara soal warna cat gapura']], ['Ketua karang taruna', 'usaha', ['Tanya rencana pemuda', 'Izinkan pakai balai kelurahan', 'Suruh mengecat balai tanpa cat']], ['Sesepuh kampung', 'guyub', ['Dengar ceritanya sampai selesai', 'Minta nasihat soal warga yang berselisih', 'Pamit di tengah cerita']], ['Bhabinkamtibmas dan Babinsa', 'aman', ['Atur sambang bersama', 'Bahas anak muda yang balapan', 'Bahas skor bola semalam']]],
  prog: [['Kampung bersih tiap Jumat', 'Kerja bakti bergiliran per RW', 'bersih', 'guyub', 4], ['Siskamling digital', 'Jadwal ronda dan panggilan darurat lewat grup', 'aman', 'data', 4], ['Dapur sehat balita', 'Menu murah untuk balita berisiko', 'posy', 'usaha', 5], ['Pasar tiban kelurahan', 'Warga berjualan tiap Minggu pagi', 'usaha', 'guyub', 4], ['Pendataan dari pintu ke pintu', 'Alamat, pekerjaan, dan kebutuhan warga', 'data', 'posy', 4], ['Sinau malam', 'Mahasiswa mengajar di balai kelurahan', 'guyub', 'data', 5], ['Lomba gapura dan gang', 'Setiap gang menghias dengan bahan bekas', 'bersih', 'usaha', 4], ['Sekolah lansia', 'Senam, melukis, dan cek kesehatan', 'posy', 'guyub', 5]],
  tur: 'Keliling kampung', turk: 'Sapa warga dan lihat gang yang jarang dilewati', loket: 'Layani warga di balai kelurahan', loketk: 'Hadapi urusan yang datang hari ini'},
 pasar: {j: 'Pasar', ind: [['bersih', 'Kebersihan los', 'sampah'], ['kios', 'Kios yang buka', 'ekonomi'], ['harga', 'Harga terkendali', 'ekonomi'], ['rukun', 'Kerukunan pedagang', 'tertib'], ['karcis', 'Retribusi tertib', 'layanan'], ['ramai', 'Pengunjung', 'budaya']],
  tokoh: [['Ketua paguyuban pedagang', 'rukun', ['Bahas pembagian los', 'Dengar daftar keluhannya', 'Tanya harga emasnya']], ['Juragan bumbu', 'harga', ['Tanya stok cabai dan bawang', 'Bahas pemasok dari Boyolali', 'Menawar satu ons']], ['Buruh gendong', 'ramai', ['Tanya upah dan kesehatannya', 'Bahas jalur angkut barang', 'Titip mengangkat lemari kantor']], ['Petugas kebersihan', 'bersih', ['Bahas alat yang rusak', 'Sarapan bersama', 'Tegur tanpa bertanya']], ['Juru pungut', 'karcis', ['Cocokkan setoran dan karcis', 'Bahas pembayaran digital', 'Minta “dibulatkan saja”']], ['Penjual jamu tertua', 'rukun', ['Dengar sejarah pasar', 'Minum beras kencur', 'Tanya resep rahasia']]],
  prog: [['Bayar pakai QRIS', 'Retribusi dan belanja tanpa uang tunai', 'karcis', 'ramai', 4], ['Jumat bersih los', 'Semua pedagang tutup pukul tiga sore', 'bersih', 'rukun', 4], ['Papan harga harian', 'Harga bahan pokok ditulis setiap pagi', 'harga', 'ramai', 4], ['Tera ulang timbangan', 'Bersama UPTD Metrologi', 'harga', 'rukun', 4], ['Tata ulang zonasi', 'Ikan tidak lagi bersebelahan dengan kebaya', 'bersih', 'kios', 5], ['Malam wisata pasar', 'Kuliner, lampu, dan keroncong', 'ramai', 'kios', 5], ['Pasar daring', 'Belanja lewat pesan, diantar buruh gendong', 'ramai', 'karcis', 4], ['Kios kosong untuk pemula', 'Tiga bulan pertama lebih ringan', 'kios', 'rukun', 5]],
  tur: 'Keliling los pagi buta', turk: 'Pukul empat pagi, saat pasar paling jujur', loket: 'Buka pos pelayanan pedagang', loketk: 'Hadapi keluhan pedagang dan pembeli hari ini'}};
// Urusan yang datang ke balai kelurahan: judul | cerita | indikator, lalu tiga jawaban
const LOKETK = bacaTiga(`
Surat domisili untuk kucing|Seorang anak meminta surat domisili bagi kucingnya “supaya tidak diusir Pak RT”.|guyub
Buatkan kartu ronda kehormatan, lalu bicara dengan Pak RT|2|Kucingnya kini anggota ronda. Kasus tikus di gang itu turun drastis.
Jelaskan dengan ramah bahwa kucing tidak punya KTP|1|Anaknya mengerti, kucingnya tidak.
Suruh pulang karena mengganggu antrean|0|Seluruh antrean memihak kucing.

Dua warga berebut jemuran|Tali jemuran melewati batas rumah. Yang basah bukan hanya bajunya.|guyub
Ukur bersama, sepakati jadwal, dan tulis di depan Ketua RT|2|Senin dan Kamis untuk rumah kiri. Perdamaian dijemur sampai kering.
Pasang tali baru di tanah kosong|1|Damai, sampai tanah kosongnya diparkiri gerobak.
Putuskan talinya|0|Sekarang ada dua masalah dan nol jemuran.

Nama di akta berbeda satu huruf|Di akta tertulis “Sugeng”, di ijazah “Soegeng”. Besok terakhir pendaftaran kerja.|data
Buat surat pengantar hari ini dan antar ke loket Dispendukcapil|2|Selesai pukul tiga. Ia diterima bekerja, memakai huruf yang mana pun.
Minta datang lagi membawa berkas lengkap|1|Berkasnya lengkap lusa. Pendaftarannya tutup besok.
Ganti hurufnya dengan pulpen|0|Pulpennya hitam. Masalahnya sekarang merah.

Tamu 24 jam tidak melapor|Kos di ujung gang dihuni sebelas orang. Pemiliknya mengira tiga.|aman
Datangi bersama RT dan minta semua penghuni mendata diri|2|Sebelas orang terdata. Dua di antaranya saling baru berkenalan.
Titip pesan lewat grup RT|1|Pesannya terkirim, dibaca, dan diberi jempol.
Umumkan nama kosnya dengan pengeras suara|0|Pemiliknya datang membawa pengeras suara sendiri.

Lansia tinggal sendiri|Tetangga tidak melihat Mbah Karto sejak Selasa.|posy
Datangi sekarang bersama kader dan petugas puskesmas|2|Mbah Karto demam dan tidak punya pulsa. Kini ada jadwal kunjungan tiap hari.
Telepon anaknya di luar kota|1|Anaknya cemas dan berjanji pulang akhir bulan.
Tunggu sampai Jumat|0|Tetangganya tidak menunggu. Mereka juga tidak lupa.

Izin hajatan menutup jalan|Panggungnya selebar jalan. Ambulans biasanya lewat sana.|aman
Geser panggung dan sisakan jalur darurat|2|Pengantinnya duduk miring sedikit, tetapi semua bisa lewat.
Izinkan dengan jalan memutar|1|Jalan memutarnya melewati hajatan yang lain.
Izinkan saja karena diundang|0|Ambulansnya ikut terjebak di antrean prasmanan.

Usaha rumahan minta surat|Ibu Sumi ingin menjual rempeyek ke toko besar. Ia tidak tahu harus mulai dari mana.|usaha
Bantu daftar nomor induk berusaha saat itu juga|2|Nomornya terbit dalam 20 menit. Rempeyeknya terbit di meja semua petugas.
Beri alamat kantor Dinas Koperasi|1|Alamatnya benar. Ibu Sumi datang saat jam istirahat.
Minta contoh rempeyek dulu|0|Contohnya habis, suratnya belum ada.

Sampah menumpuk di lahan kosong|Pemilik lahannya tinggal di luar kota dan tidak mengangkat telepon.|bersih
Ajak warga membersihkan, pasang pagar bambu, dan surati pemiliknya|2|Lahannya jadi kebun cabai. Pemiliknya menelepon meminta sekilo.
Pasang papan larangan|1|Papannya bagus. Sampahnya bersandar di situ.
Bakar tumpukannya|0|Asapnya sampai ke posyandu.

Bantuan sosial salah alamat|Pemilik mobil menerima beras. Tetangganya yang buruh cuci tidak.|data
Usulkan perbaikan data lewat musyawarah kelurahan|2|Datanya diperbaiki. Berasnya bulan depan sampai ke rumah yang benar.
Minta pemilik mobil berbagi|1|Ia membagi dua liter dan memotretnya enam kali.
Diamkan karena datanya dari pusat|0|Buruh cucinya tidak marah. Itu justru yang membuat Anda sulit tidur.

Anak muda minta lapangan futsal|Mereka membawa proposal 12 halaman, delapan di antaranya foto pemain.|guyub
Pakai halaman balai dua malam sepekan dengan jadwal tertulis|2|Balai kelurahan ramai. Keluhan anak nongkrong di jembatan hilang.
Masukkan ke usulan tahun depan|1|Mereka mengangguk. Tahun depan mereka sudah kuliah.
Tolak karena berisik|0|Mereka bermain di jalan depan rumah Anda.
`, 0);
const LOKETP = bacaTiga(`
Timbangan yang terlalu ramah|Pembeli mengadu: satu kilo jeruk di sini tujuh ons di rumah.|harga
Uji timbangannya bersama petugas tera di depan umum|2|Timbangannya disegel ulang. Penjualnya mendadak sering memberi bonus.
Minta penjual menambah tiga ons|1|Pembelinya puas. Timbangannya tidak berubah.
Bilang mungkin jeruknya menguap|0|Kalimat itu dicetak di kaus paguyuban.

Berebut lapak di depan pintu|Dua penjual kembang mengaku sudah di situ sejak zaman neneknya.|rukun
Buka buku penempatan dan undi sisa tempat secara terbuka|2|Kedua nenek ternyata bersaudara. Lapaknya kini berdampingan.
Bagi pagi dan siang|1|Pergantiannya damai, kecuali saat menjelang ziarah.
Berikan kepada yang datang paling pagi|0|Besoknya keduanya menginap di pasar.

Los ikan bersebelahan dengan batik|Pembeli batik menawar sambil menutup hidung.|bersih
Pindahkan los ikan ke zona basah dengan saluran sendiri|2|Batiknya kembali wangi malam, bukan bandeng.
Pasang kipas besar|1|Baunya sekarang merata.
Minta penjual batik memakai pengharum|0|Lahirlah aroma bandeng melati.

Listrik los padam|Freezer daging mati. Pedagang menatap Anda, lalu menatap dagingnya.|kios
Nyalakan genset, panggil teknisi, dan cek beban listrik los|2|Penyebabnya sebelas penanak nasi di satu stopkontak.
Pinjam es dari pedagang es teh|1|Dagingnya selamat. Es tehnya jadi hangat.
Suruh jual cepat dengan diskon|0|Dagingnya habis, kepercayaan pembelinya ikut.

Copet di hari ramai|Tiga pembeli kehilangan dompet sebelum pukul tujuh.|ramai
Tambah penjagaan, pasang kamera, dan umumkan ciri pelakunya|2|Pelakunya tertangkap ibu penjual tempe, memakai cobek sebagai tameng.
Umumkan agar menjaga barang|1|Semua orang memegang kantong. Belanjanya jadi lambat.
Diamkan supaya pasar tidak terlihat rawan|0|Unggahan warganet lebih cepat daripada diamnya Anda.

Kabar harga minyak naik|Belum naik, tetapi semua orang sudah membeli tiga jeriken.|harga
Tulis harga resmi dan stok di papan, lalu batasi pembelian|2|Antrean bubar. Tiga jeriken itu kini jadi hiasan dapur.
Imbau agar tenang lewat pengeras suara|1|Suaranya tenang. Yang mendengar tidak.
Beli dulu untuk kantor|0|Antreannya sekarang mengikuti Anda.

Pedagang tua tidak bisa QRIS|“Saya percaya uang yang bunyinya kresek,” kata Mbah Sinem.|karcis
Dampingi pelan-pelan dan tetap terima tunai berkarcis|2|Mbah Sinem kini memamerkan bunyi “uang masuk” kepada semua pembeli.
Titipkan pembayarannya ke kios sebelah|1|Kios sebelah menjadi bank tidak resmi.
Wajibkan mulai hari ini|0|Mbah Sinem mogok, dan sebelas pedagang ikut duduk di sampingnya.

Pengamen menyetel suara penuh|Suaranya bagus. Pengerasnya mengalahkan azan dan penjual obat.|ramai
Beri panggung kecil dengan jadwal dan batas suara|2|Hari Minggu pasar punya konser. Penjual cendol paling bahagia.
Minta mengecilkan suara|1|Mengecil sampai Anda berbelok.
Sita gitarnya|0|Seluruh pasar mendadak hafal lagunya.
`, 0);
// Bahan pokok untuk papan harga pasar: [nama, satuan, harga acuan permainan dalam ribu rupiah]
const POKOK = [['Beras medium', 'kg', 13], ['Cabai rawit', 'kg', 48], ['Bawang merah', 'kg', 34], ['Telur ayam', 'kg', 28], ['Minyak goreng', 'liter', 17], ['Gula pasir', 'kg', 17]];

/* Ajakan kerja sama yang datang. untuk (kode kantor dipisah koma, * semua) | bidang | pengirim | judul | tawaran | nilai: 2 bagus, 1 perlu syarat, 0 janggal | kabar bila tepat | kabar bila keliru */
const AJAK = `
*|didik|Perguruan tinggi|Magang mahasiswa satu semester|Dua belas mahasiswa siap membantu. Mereka hanya meminta meja dan sinyal.|2|Mereka merapikan data tiga tahun dalam sebulan, sambil menulis skripsi.|Meja kosongnya tetap kosong. Kampus sebelah yang mendapat bantuan.
*|layanan|Perusahaan aplikasi|Aplikasi gratis untuk kantor Anda|Gratis selamanya. Syaratnya, seluruh data warga disimpan di server mereka.|0|Data warga aman. Penawar berikutnya datang membawa syarat yang lebih sopan.|Pekan berikutnya warga ditelepon penjual panci.
*|layanan|Media lokal|Rubrik tanya jawab mingguan|Kantor Anda menjawab pertanyaan warga setiap Kamis.|2|Pertanyaan pertama tentang jam buka. Kunjungan warga menjadi lebih teratur.|Rubriknya tetap terbit, berjudul “Kami Sudah Bertanya”.
*|budaya|Komunitas film|Film pendek tentang pelayanan kota|Mereka ingin merekam di kantor tanpa mengganggu loket.|1|Dengan jadwal dan naskah yang jelas, filmnya menang festival kecil.|Tanpa jadwal, adegan kejar-kejarannya melewati antrean warga.
*|sosial|Bank swasta|Tanggung jawab sosial perusahaan|Bantuan kursi roda. Mereka meminta logo sebesar gerbang.|1|Logonya disepakati seukuran buku. Kursi rodanya 30.|Gerbang Anda kini lebih mirip cabang bank.
dlh,kec,setda|sampah|Komunitas sungai|Bersih sungai tiap Minggu|Relawan 60 orang. Mereka butuh karung, sarung tangan, dan truk.|2|Terangkat dua ton sampah dan satu sepeda yang masih bisa dikayuh.|Relawannya tetap turun, dengan spanduk yang menyindir Anda.
dlh|sampah|Pabrik daur ulang|Beli plastik terpilah dari bank sampah|Harga tetap setahun dan dijemput tiap pekan.|2|Bank sampah punya kas. Ibu-ibunya langsung merencanakan piknik.|Plastiknya menumpuk menunggu keputusan.
dlh,dpupr|sampah|Investor mesin pembakar|Mesin ajaib tanpa asap|Presentasinya berasap sedikit. Izin lingkungannya “menyusul”.|0|Izinnya memang tidak pernah menyusul. Kota terhindar dari masalah.|Mesinnya datang. Asapnya lebih dulu.
dishub|lalin|Perusahaan ojek daring|Titik jemput di stasiun dan pasar|Mereka membuat marka dan rambu, Anda menentukan lokasinya.|2|Pengemudi tidak lagi menunggu di tengah tikungan.|Tikungannya kini resmi menjadi pangkalan.
dishub|lalin|Pengembang mal|Pintu keluar baru ke jalan utama|Kajian lalu lintasnya setebal dua halaman, satu di antaranya sampul.|1|Setelah kajian lengkap, pintunya digeser 80 meter dan jalan tetap lancar.|Setiap Sabtu malam jalan itu berubah menjadi area parkir.
dishub,diskominfo|lalin|Kampus teknik|Lampu lalu lintas yang menyesuaikan antrean|Uji coba di tiga simpang tanpa biaya.|2|Waktu tunggu turun. Penjual tisu di lampu merah mengajukan keberatan.|Uji cobanya pindah ke kota tetangga dan berhasil.
disdag|ekonomi|Paguyuban pedagang|Festival kuliner semalam suntuk|Mereka mengurus peserta, Anda mengurus lokasi dan retribusi.|2|Habis 4.000 porsi. Karcis retribusinya juga habis.|Festivalnya berjalan di trotoar tanpa tata letak.
disdag|ekonomi|Pengembang besar|Pasar rakyat jadi pertokoan modern|Pedagang lama “bisa menyewa kembali”, dengan harga baru yang tidak disebut.|0|Pedagang tetap di tempatnya. Pengembangnya mencari kota lain.|Pedagang membaca daftar harganya, lalu datang bersama-sama ke kantor.
disdag,dinkop|ekonomi|Lokapasar daring|Kelas jualan bagi pedagang pasar|Pelatihan gratis dan ongkos kirim ringan sebulan.|2|Kebaya Klewer terkirim sampai Papua.|Pedagangnya belajar sendiri dan salah menulis harga: Rp150.
dinkop|ekonomi|Jaringan hotel|Sarapan dari UMKM|Mereka butuh 300 kotak tiap hari dan pembayaran 60 hari kemudian.|1|Dengan pembayaran tiap pekan, dapur sebelas ibu mengepul.|Enam puluh hari terlalu lama bagi penjual lemper.
dinkes|sehat|Klinik swasta|Pemeriksaan mata gratis untuk pelajar|Dokternya siap, tinggal jadwal sekolah.|2|Lima puluh anak ternyata duduk di belakang karena tidak tahu mereka rabun.|Kliniknya memeriksa siswa sekolah swasta saja.
dinkes|sehat|Penjual suplemen|Seminar hidup sehat di puskesmas|Pesertanya wajib membeli satu paket. Khasiatnya untuk segala penyakit.|0|Puskesmas tetap tempat berobat, bukan tempat promosi.|Lansia pulang membawa paket dan cicilan.
disdik|didik|Penerbit buku|Pojok baca di 30 sekolah|Buku cerita dan rak, tanpa kewajiban membeli.|2|Buku paling laris: kisah kancil yang bertobat.|Raknya dikirim ke kabupaten tetangga.
disdik|didik|Lembaga les|Les wajib di sekolah negeri|Orang tua membayar “sukarela” dengan jumlah yang sudah ditentukan.|0|Sekolah tetap gratis. Kata sukarela kembali ke arti aslinya.|Wali murid datang membawa kuitansi dan wartawan.
dinsos,dp3a|sosial|Yayasan sosial|Rumah singgah tambahan|Mereka punya bangunan, belum punya izin dan pendamping.|1|Setelah izin dan pendampingnya lengkap, 14 orang punya tempat pulang.|Tanpa izin, rumah singgahnya disegel oleh Anda sendiri.
dpupr,perkim|hunian|Asosiasi arsitek|Desain rumah murah gratis|Dua puluh gambar rumah tumbuh untuk warga berpenghasilan rendah.|2|Rumahnya kecil, terang, dan tidak pengap. Tukangnya memuji gambarnya.|Gambarnya dipakai kota lain dan masuk majalah.
dpupr|banjir|Balai sungai|Normalisasi kali bersama|Biaya dibagi, lahan dibebaskan bersama.|2|Kalinya melebar tiga meter. Musim hujan tahun ini tidurnya nyenyak.|Pusat menunggu tanda tangan. Air tidak menunggu.
damkar,bpbd|banjir|Komunitas radio|Jaringan komunikasi darurat|Mereka siap siaga saat sinyal telepon mati.|2|Saat listrik padam, suara mereka yang pertama terdengar.|Saat listrik padam, semua orang saling menunggu sinyal.
bpbd|banjir|Pabrik mi instan|Gudang logistik bersama|Seribu dus tersedia, kedaluwarsa bulan depan.|1|Ditukar dengan stok baru sebelum disimpan. Gudang aman.|Bulan depan gudangnya penuh mi yang tidak boleh dimakan.
satpol|tertib|Paguyuban PKL|Jam dagang yang disepakati bersama|Mereka menertibkan anggotanya sendiri, Anda mengawasi.|2|Trotoar kosong sampai pukul lima sore. Teguran turun separuh.|Kesepakatannya batal. Kejar-kejaran kembali ke jadwal semula.
satpol|tertib|Pemilik kafe|Uang lelah untuk patroli|“Supaya sering lewat,” katanya sambil menggeser amplop.|0|Amplopnya kembali ke pemiliknya. Patroli tetap lewat, gratis.|Kafe lain bertanya berapa tarifnya.
satpol,kesbangpol|tertib|Kepolisian dan TNI|Patroli gabungan malam Minggu|Jadwal tiga bulan, titik rawan sudah dipetakan.|2|Balap liar pindah ke gim di ponsel.|Balap liar punya jadwal, patrolinya tidak.
dkpp|ekonomi|Kelompok tani Boyolali|Sayur langsung dari kebun|Harga lebih murah karena tanpa perantara.|2|Bayamnya masih berembun saat sampai di pasar murah.|Bayamnya berembun di kota lain.
disbudpar|budaya|Sanggar tari|Pentas rutin di Balekambang|Dua kali sebulan, penari dari kampung sekitar.|2|Penonton tetapnya 200 orang dan seekor rusa.|Sanggarnya pentas di halaman mal.
disbudpar|budaya|Rumah produksi|Syuting di bangunan cagar budaya|Mereka ingin mengecat satu dinding “supaya cocok kamera”.|1|Dindingnya diganti latar buatan. Bangunannya masuk film tanpa berubah warna.|Dinding abad ke-19 itu kini berwarna telur asin.
dispora|sehat|Klub sepak bola|Akademi gratis untuk 50 anak|Mereka memakai lapangan Pemkot dua kali sepekan.|2|Seorang penjaga gawang kecil menepis segalanya, termasuk rasa malu.|Lapangannya kosong, anak-anaknya di layar ponsel.
dispersip|didik|Kafe buku|Pojok pinjam buku perpustakaan|Buku Pemkot dipajang dan dipinjamkan gratis.|2|Buku yang lama tidur di rak akhirnya melihat matahari.|Buku itu genap 12 tahun tidak dipinjam.
dukcapil|layanan|Rumah sakit|Akta lahir sebelum pulang|Data dikirim langsung dari ruang bersalin.|2|Bayi umur dua hari sudah punya akta. Namanya empat kata.|Orang tuanya tetap antre sambil menggendong.
dpmptsp|ekonomi|Kawasan industri|Pameran investasi bersama|Biaya pameran dibagi tiga daerah.|2|Dua pabrik datang meninjau. Satu langsung menanyakan warung makan.|Dua daerah lain yang mendapat pabriknya.
disnaker|ekonomi|Agen kerja luar negeri|Berangkat dalam dua minggu|Izin agennya “sedang diperpanjang” sejak tahun lalu.|0|Agen itu ternyata masuk daftar hitam. Dua puluh warga selamat.|Keluarga mereka mendatangi kantor Anda, menanyakan nomor yang tidak aktif.
bapenda|ekonomi|Bank daerah|Bayar pajak di ATM dan gerai ritel|Tanpa biaya bagi warga.|2|Pembayaran terbanyak pukul 23.58, dua menit sebelum jatuh tempo.|Warga tetap antre, dan tetap mengeluh.
bpkad|layanan|Perusahaan penilai|Menilai ulang aset daerah|Laporannya cepat. Contoh laporannya untuk kota lain, dengan nama kota lain.|1|Dengan pemeriksaan ulang, nilai aset akhirnya masuk akal.|Balaikota tercatat memiliki pelabuhan.
bkpsdm|layanan|Lembaga pelatihan|Pelatihan pelayanan prima|Tiga hari di hotel pantai, materinya satu jam.|1|Dipindah ke aula sendiri dan materinya tiga hari penuh.|Pegawai pulang dengan kulit lebih cokelat.
inspektorat|layanan|Perguruan tinggi|Kelas antikorupsi untuk pegawai baru|Memakai kasus nyata tanpa menyebut nama.|2|Pegawai baru pulang dengan catatan penuh dan amplop kosong.|Pegawai barunya belajar dari senior, sayangnya.
brida,bappeda|layanan|Kampus negeri|Riset bersama soal kota|Dosennya punya data, Anda punya masalah.|2|Hasilnya dipakai menyusun program, bukan mengganjal meja.|Risetnya terbit di luar negeri. Anda membacanya dari berita.
setwan|layanan|Komunitas pelajar|Parlemen remaja sehari|Mereka duduk di kursi dewan dan bersidang sungguhan.|2|Keputusan sidangnya keluar dalam satu jam. Dewan sungguhan bertanya caranya.|Pelajarnya bersidang di kantin.
kel,kec|sosial|Kampus kesehatan|KKN 40 hari di kampung|Dua puluh mahasiswa, satu motor, dan banyak semangat.|2|Posyandunya punya mural baru dan data yang lengkap.|Mereka KKN di kampung sebelah. Mural kampung sebelah bagus sekali.
kel,kec|ekonomi|Perusahaan properti|Taman bermain gratis untuk warga|Letaknya persis di depan proyek perumahan mereka yang belum berizin.|0|Izinnya diperiksa dulu. Ternyata tamannya di atas saluran air.|Tamannya diresmikan. Saluran airnya marah saat hujan.
pasar|ekonomi|Komunitas pelukis|Mural di pintu pasar|Mereka hanya meminta cat dan sarapan.|2|Pintu pasar jadi tempat berfoto. Penjual serabi ikut terkenal.|Muralnya pindah ke tembok pasar lain.
pasar|ekonomi|Pemasok besar|Satu pemasok untuk semua cabai|Harganya murah bulan pertama. Bulan kedua “menyesuaikan”.|0|Pemasoknya tetap banyak dan harganya tetap wajar.|Bulan kedua datang. Harganya benar-benar menyesuaikan.
setda,wali|budaya|Kota sahabat di luar negeri|Pertukaran seniman dan pelajar|Tiket ditanggung sendiri, penginapan saling menyediakan.|2|Dua puluh penari pulang dengan sahabat baru dan koper kelebihan berat.|Undangannya dikirim ke kota lain, lengkap dengan perangkonya.
setda,wali|ekonomi|Konsorsium besar|Kelola semua parkir kota 30 tahun|Uang mukanya menggiurkan. Aturan tarifnya ditulis dengan huruf sangat kecil.|0|Huruf kecilnya dibaca Bagian Hukum memakai kaca pembesar. Kota selamat.|Tarif parkir naik tiga kali setahun, dan Anda tidak bisa membatalkannya.
setda,wali|lalin|Pemerintah pusat|Tambahan rute kereta pinggiran|Pusat membangun relnya, kota menyiapkan lahan dan angkutan pengumpan.|2|Warga Mojosongo tiba di Purwosari sebelum kopinya dingin.|Relnya dibangun di provinsi lain.
`.trim().split('\n').map(b => { const [u, k, d, n, q, y, b1, b0] = b.split('|'); return {u: u.split(','), k, d, n, q, y: +y, b1, b0}; });
// Kerja sama antardaerah tambahan dan kota mitra tambahan
KOTA.push({n: 'Kota Salatiga', b: 0}, {n: 'Kota Magelang', b: 0}, {n: 'Kota Malang', b: 0}, {n: 'Kota Madiun', b: 0}, {n: 'Kota Denpasar', b: 0}, {n: 'Kota Banjarmasin', b: 0}, {n: 'Kab. Ngawi', b: 0});
TOPIK.push({id: 'air', n: 'Air baku untuk air minum', k: 'hunian', b: 1, o: 'dpupr', biaya: 1}, {id: 'siaga', n: 'Bantuan pemadam dan bencana lintas batas', k: 'banjir', b: 1, o: 'damkar', biaya: 0}, {id: 'trantib', n: 'Penertiban bersama di perbatasan', k: 'tertib', b: 1, o: 'satpol', biaya: 0}, {id: 'rujuk', n: 'Rujukan rumah sakit dan ambulans', k: 'sehat', b: 1, o: 'dinkes', biaya: 0},
 {id: 'sekolah', n: 'Pertukaran guru dan siswa', k: 'didik', b: 0, o: 'disdik', biaya: 0}, {id: 'umkm', n: 'Pameran dagang dan UMKM bersama', k: 'ekonomi', b: 0, o: 'dinkop', biaya: 0}, {id: 'data', n: 'Pertukaran data kependudukan sesuai aturan', k: 'layanan', b: 0, o: 'dukcapil', biaya: 0}, {id: 'telantar', n: 'Pemulangan warga telantar', k: 'sosial', b: 0, o: 'dinsos', biaya: 0},
 {id: 'pajakb', n: 'Penagihan pajak lintas daerah', k: 'layanan', b: 1, o: 'bapenda', biaya: 0}, {id: 'pasarb', n: 'Jaringan pasar induk', k: 'ekonomi', b: 1, o: 'disdag', biaya: 1}, {id: 'seni', n: 'Festival seni antarkota', k: 'budaya', b: 0, o: 'disbudpar', biaya: 1}, {id: 'asn', n: 'Pertukaran dan pelatihan ASN', k: 'layanan', b: 0, o: 'bkpsdm', biaya: 0}, {id: 'olahraga', n: 'Pekan olahraga pelajar antardaerah', k: 'didik', b: 0, o: 'dispora', biaya: 0}, {id: 'riset', n: 'Riset kota bersama', k: 'layanan', b: 0, o: 'brida', biaya: 0});
