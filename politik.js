// Suap dan gratifikasi, gerbong ASN, penilaian bawahan, staf pribadi, dukungan kelurahan, kampanye, DPRD, serta jabatan provinsi dan kementerian menurut pangkat.
// Semua tokoh, partai, gerbong, dan peristiwa rekaan.
/* untuk | pengirim | judul | cerita | jenis (s suap, g gratifikasi, w hadiah wajar) | nilai ratus ribu | kabar bila ditolak */
const SUAP = `
*|Rekanan lama|Amplop di dalam map|Mapnya berisi proposal tiga lembar dan amplop yang lebih tebal dari proposalnya.|s|80|Amplopnya kembali ke pengirim dengan tanda terima. Proposalnya dinilai seperti yang lain.
*|Kenalan sekolah|Titip keponakan|“Dia pintar, cuma tidak lolos tes,” katanya, sambil menaruh kunci motor di meja.|s|150|Kunci motornya dibawa pulang. Keponakannya mendaftar lagi tahun depan, dan belajar.
*|Penyedia katering|Parsel lebaran sebesar kulkas|Isinya kue, sirup, dan jam tangan yang tidak biasa ada di parsel.|g|60|Parselnya difoto, dicatat, dan dilaporkan. Jam tangannya berhenti berdetak karena gugup.
*|Warga yang tertolong|Seikat pisang dan ucapan terima kasih|“Dari kebun sendiri,” katanya. Urusannya sudah selesai kemarin.|w|1|Ia sedikit kecewa, lalu mengerti. Pisangnya dimakan bersama di ruang tunggu.
*|Kolega|Undangan jalan-jalan|Tiket ke Bali untuk “studi banding”. Yang membayar perusahaan yang sedang ikut lelang.|g|120|Tiketnya ditolak. Fotonya di pantai tidak pernah ada, dan itu bagus.
*|Nomor tak dikenal|Transfer nyasar|Ada Rp5 juta masuk ke rekening Anda. Pesannya: “Mohon dibantu.”|s|50|Bank mengembalikan uangnya. Nomornya langsung tidak aktif.
*|Panitia hajatan|Kotak suvenir|Mug bertuliskan nama pengantin. Semua tamu mendapat yang sama.|w|1|Mugnya Anda tinggalkan. Pengantinnya sempat bertanya apa salah mereka.
dishub|Pengelola parkir|Setoran di luar karcis|“Titik depan pasar jangan sering diperiksa ya,” katanya sambil menyodorkan kantong recehan.|s|70|Titik itu diperiksa sore harinya. Ternyata ada alasan mengapa ia gugup.
dpmptsp,dpupr|Pengembang|Izin yang dipercepat|Bangunannya menempel sungai. Amplopnya menempel di berkas.|s|200|Berkasnya dikembalikan lengkap dengan garis sempadan sungai berwarna merah.
satpol|Penjual miras|Uang kopi patroli|Jumlahnya cukup untuk membeli kedai kopinya.|s|90|Patrolinya tetap datang malam itu, tanpa kopi.
bapenda|Pemilik restoran|Pajak yang dinegosiasikan|“Daripada masuk kas daerah semua, kita bagi saja,” bisiknya.|s|180|Omzetnya diperiksa ulang dari awal. Ia mendadak mengaku salah hitung.
disdag,pasar|Pencari kios|Kios nomor strategis|Ia menawarkan emas dari kios sebelahnya.|s|130|Kiosnya diundi terbuka. Emasnya tetap di etalase.
bkpsdm|Pegawai ambisius|Daftar harga jabatan|Ia bertanya dengan polos, “Untuk jadi kabid berapa, Pak, Bu?”|s|250|Jawabannya: lima soal seleksi dan kinerja yang baik. Ia mencatatnya dengan kecewa.
disdik|Wali murid|Kursi sekolah favorit|Di dalam tas anaknya ada rapor. Di bawah rapor ada amplop.|s|60|Anaknya diterima di sekolah dekat rumah dan bisa bangun lebih siang.
dinkes|Pemasok alat|Sampel alat kesehatan|Sampelnya sebuah televisi 65 inci.|g|110|Televisinya kembali. Tekanan darah bisa diukur tanpa layar lebar.
inspektorat|Dinas yang diperiksa|Makan siang istimewa|Kepiting, udang, dan permintaan agar satu halaman laporan “terbang”.|g|15|Anda membawa bekal. Halamannya tetap di tempatnya.
dlh|Pemilik pabrik|Hasil uji air|“Angkanya boleh dibulatkan ke bawah,” katanya. Amplopnya sudah dibulatkan ke atas.|s|140|Air limbahnya tetap ungu di laporan.
dpupr,perkim|Kontraktor|Tebal aspal|Kurang dua sentimeter. Ia menawarkan menambalnya dengan uang tunai.|s|220|Aspalnya ditambah dua sentimeter. Uangnya tidak ikut digilas.
kel|Warga baru|Surat tanah yang terburu-buru|“Lurah yang dulu bisa,” katanya sambil tersenyum lebar.|s|80|Surat tanahnya diproses menurut urutan. Senyumnya menyempit.
kel|Ibu-ibu PKK|Tumpeng syukuran|Sisa lomba, dibagi rata ke semua petugas.|w|1|Tumpengnya kembali ke dapur. Ibu-ibu butuh penjelasan panjang.
wali|Pengusaha besar|Lahan strategis|Ia menawarkan “saham kosong” atas nama siapa saja yang Anda sebut.|s|500|Anda menyebut nama kota ini. Rapatnya berakhir cepat.
wali|Calon investor|Mobil contoh|Mobilnya “dipinjamkan” tanpa batas waktu, sudah lengkap dengan parfum.|g|400|Mobilnya dijemput sopirnya sendiri. Parfumnya masih tercium di halaman.
setda|Rekanan lelang|Bocoran pemenang|Ia tidak meminta menang, hanya meminta “diberi tahu lebih awal”.|s|160|Panitia lelang diganti jadwalnya. Semua peserta tahu pada jam yang sama.
setwan|Biro perjalanan|Kuitansi kosong|Sudah ditandatangani dan tinggal diisi angkanya sesuai selera.|s|70|Kuitansinya disobek di depan saksi. Perjalanannya tetap, harganya turun.
`.trim().split('\n').map(b => { const [u, d, n, q, j, v, h] = b.split('|'); return {u: u.split(','), d, n, q, j, v: +v, h}; });

/* Gerbong ASN: [nama, sifat, ciri, bidang kesukaan] */
const GERBONG = [
 ['Gerbong Beringin Teduh', 'Senior, tenang, dan hafal semua peraturan lama', 'Rapatnya selalu ada kacang rebus'], ['Gerbong Sego Kucing', 'Akrab, suka wedangan, dan punya kabar tercepat', 'Keputusan pentingnya lahir setelah pukul sembilan malam'],
 ['Gerbong Pring Kuning', 'Muda, lentur, dan rajin membuat presentasi', 'Setiap masalah dijawab dengan bagan'], ['Gerbong Watu Kali', 'Pekerja lapangan, sedikit bicara', 'Grup WhatsApp-nya hanya berisi titik koordinat']];
// Peristiwa gerbong: judul | cerita | tanda (r = melibatkan gerbong saingan), lalu tiga jawaban: teks | akibat | hasil. Akibat: e kekuatan, l loyalitas, r kekuatan saingan, lainnya sama dengan kejadian biasa
const KONFLIK = `
Rebutan ruang rapat|Dua gerbong memesan aula di jam yang sama. Keduanya sudah menata kursi, berhadapan.
Gabungkan rapatnya dan bahas satu masalah kota|e+4 r-2 k+2|Lima belas menit canggung, lalu selesai lebih cepat. Kacang rebusnya jadi milik bersama.
Datang lebih pagi dan kunci pintunya|e+2 l+3 h-4|Aulanya milik Anda. Lorongnya milik mereka, dan mereka berisik.
Mengalah dan rapat di kantin|l-3 s-3|Rapat di kantin ternyata enak. Anggota Anda tetap menggerutu.

Pesan salah grup|Seorang anggota mengirim “gerbong sebelah cuma menang gaya” ke grup semua pegawai.
Minta ia meminta maaf terbuka dan traktir dua gerbong|e+3 c+2 u-2|Gerbong sebelah membalas dengan stiker tertawa. Satu kantor lega.
Sebut akunnya diretas|e-2 i-4|Peretas macam apa yang tahu nama panggilan semua orang?
Balas sekalian, sudah telanjur|r+5 s+8 l+4|Grupnya mencapai 700 pesan. Admin mematikan komentar.

Lomba tumpeng HUT kota|Tumpeng kedua gerbong sama tinggi. Penggarisnya dipinjam dari Bappeda.
Potong keduanya dan bagikan ke petugas kebersihan|e+3 c+4|Juri tidak sempat menilai. Semua orang kenyang.
Tambahkan satu telur di puncak|e+4 r-2 s+3|Menang satu telur. Foto finisnya diperdebatkan dua minggu.
Protes penggarisnya|e-3 h-3|Penggarisnya benar. Yang bengkok tumpeng Anda.

Anggota ingin pindah gerbong|Alasannya sederhana: “Di sana ada mesin kopinya.”
Ajak bicara soal karirnya, bukan soal kopinya|l+6 e+2|Ia tinggal. Yang ia butuhkan ternyata surat rekomendasi pelatihan.
Belikan mesin kopi|l+4 u-15|Mesinnya datang. Tiga orang dari gerbong sebelah ikut mendaftar.
Lepas dengan pantun|e-3 c+1|Pantunnya bagus. Ia hampir berubah pikiran di baris ketiga.

Daftar kursi kosong bocor|Ada tiga jabatan akan kosong. Semua gerbong mendadak ramah.
Dorong anggota ikut seleksi dengan persiapan yang benar|e+4 l+4 i+3|Dua anggota Anda lulus tanpa perlu telepon siapa pun.
Titipkan nama lewat kenalan|e+5 i-8 r+3|Namanya masuk. Inspektorat juga mencatat siapa yang menitipkan.
Tidak ikut campur|l-4|Anggota Anda membaca pengumumannya dari status orang lain.

Seragam khusus gerbong|Anggota mengusulkan rompi gerbong dengan bordir nama Anda.
Tolak, seragamnya sudah Korpri|i+3 c+2 l-1|Uangnya dipakai menjenguk rekan yang sakit.
Setujui, tapi hanya untuk olahraga|e+3 l+3 u-3|Rompinya dipakai senam. Punggungnya bertuliskan nama Anda, sedikit miring.
Pakai setiap hari|e+2 r+4 c-4|Warga mengira Anda petugas parkir.

Rekan dari gerbong saingan minta tolong|Laporannya macet dan pimpinannya marah. Ia datang diam-diam, sambil menoleh kiri kanan.
Bantu tanpa syarat|r-4 h+5 e+2|Pekan berikutnya ia menyapa Anda di depan umum. Suasana lorong berubah.
Bantu, asal pindah gerbong|e+3 h-2 i-2|Ia pindah, dengan wajah orang yang menandatangani cicilan.
Suruh minta tolong gerbongnya|r+2 h-4|Laporannya selesai tanpa Anda. Ia mengingatnya.

Pimpinan bertanya soal gerbong|“Saya dengar ada kelompok-kelompok di kantor ini. Betul?”
Jawab jujur: untuk belajar bersama, dan semua boleh ikut|i+4 k+2 e+1|Pimpinan mengangguk dan meminta diundang ke wedangan berikutnya.
Jawab tidak tahu|i-3 s+4|Pimpinan menatap rompi Anda agak lama.
Tunjuk gerbong sebelah|r-3 h-5 e-1|Gerbong sebelah menunjuk Anda di jam yang sama.

Diminta mendukung calon|Seorang politisi meminta gerbong Anda “mengondisikan” suara pegawai.
Tolak karena ASN wajib netral|i+6 c+3|Ia pamit. Bawaslu tidak perlu repot.
Diam dan tidak menjawab|i-1 s+5|Diam Anda diartikan setuju oleh tiga orang.
Setujui diam-diam|e+3 i-15 z+1|Tangkapan layarnya sampai ke Bawaslu sebelum makan malam.

Mancing bersama antargerbong|Ada usul memancing bareng supaya akur. Ikannya nanti dibagi menurut golongan.
Setujui dan campur tempat duduknya|r-3 h+5 s-8|Tidak ada ikan yang didapat. Tiga perselisihan selesai.
Adakan lomba antargerbong|e+3 r+1 s-4|Menang dua ekor lele. Piala bergilirnya ember.
Pergi sendiri|s-5 l-3|Tenang sekali. Foto kesendirian Anda beredar di grup.
`.trim().split('\n\n').map(b => { const [j, ...p] = b.split('\n'), [n, q] = j.split('|'); return {n, q, p: p.map(x => x.split('|'))}; });
// Cara membina hubungan: [kunci, nama, loyalitas, biaya ratus ribu, stres, kabar]
const BINAG = [['bantu', 'Bantu pekerjaannya', 9, 0, 4, ['{n} pulang tepat waktu untuk pertama kali bulan ini.', 'Laporannya selesai berdua. {n} mencetak nama Anda di ucapan terima kasih.']], ['wedang', 'Traktir wedangan', 7, 1, -3, ['Dua susu jahe dan satu rahasia kantor.', '{n} bercerita sampai angkringannya tutup.']], ['nasihat', 'Beri nasihat karir', 6, 0, 0, ['{n} mencatat semuanya, termasuk batuk Anda.', '“Selama ini tidak ada yang bilang begitu,” kata {n}.']], ['jenguk', 'Hadiri hajatan keluarganya', 8, 2, 1, ['Anda duduk di deretan depan. Amplopnya wajar, kehadirannya yang dihitung.', 'Orang tua {n} mengira Anda wali kota.']]];

/* Penilaian SKP */
const EKSP = ['Di bawah ekspektasi', 'Sesuai ekspektasi', 'Di atas ekspektasi'];
// Baris perilaku kerja, kolom hasil kerja. Kuadran predikat menurut PermenPANRB 6/2022.
const PRSKP = [['Sangat Kurang', 'Kurang', 'Kurang'], ['Butuh Perbaikan', 'Baik', 'Baik'], ['Butuh Perbaikan', 'Baik', 'Sangat Baik']];
// Menghadapi bawahan yang tidak loyal: [kunci, nama, keterangan, loyalitas, semangat, peluang diadukan, akibat lain, kabar, kabar bila diadukan]
const TEKAN = [
 ['ajak', 'Ajak bicara empat mata', 'Tanya dulu apa masalahnya', 9, 6, 0, '', ['{n} ternyata mengurus orang tua sakit. Jam kerjanya diatur ulang, dan kerjanya kembali rapi.', '{n} mengaku kecewa karena idenya tidak pernah dijawab. Hari ini dijawab.'], ''],
 ['target', 'Perjelas target SKP-nya', 'Tulis hasil, tenggat, dan bantuannya', 6, 3, 0, 'k+1', ['Target “lebih baik” diganti menjadi “12 laporan”. {n} tampak lega.', '{n} menandatangani target baru. Untuk pertama kali ia membacanya.'], ''],
 ['ancam', 'Ancam beri nilai SKP jelek', 'Cepat menurut, tetapi bisa diadukan', 13, -16, .32, 's-4', ['{n} mendadak rajin. Matanya tidak ikut tersenyum.', '{n} mengerjakan semuanya malam itu juga, sambil memperbarui surat lamaran.'], '{n} merekam ancaman Anda dan mengadu ke BKPSDM. Rekamannya jernih sekali.'],
 ['mutasi', 'Ancam pindahkan ke tempat jauh', 'Lebih keras, risikonya lebih besar', 16, -24, .45, 's-6 h-2', ['{n} menghafal peta kota malam itu.', '{n} patuh. Seluruh ruangan ikut diam sampai Jumat.'], '{n} mengadu ke Inspektorat dan membawa peta sebagai barang bukti.'],
 ['janji', 'Janjikan nilai Sangat Baik', 'Menyenangkan sekarang, ditagih nanti', 10, 8, .12, 'i-4', ['{n} tersenyum lebar dan memberi tahu semua orang.', '{n} langsung bertanya apakah janjinya bisa ditulis.'], 'Rekan lain mengadu karena nilainya sudah dijanjikan sebelum dikerjakan.']];
const BANDEL = ['Pesan Anda dibaca, tidak dibalas, lalu ia mengirim stiker ke grup lain.', 'Ia menyebut Anda “beliau” dengan nada yang tidak biasa.', 'Setiap diberi tugas, ia mendadak dinas luar.', 'Ia menjawab “siap” sebelas kali dan mengerjakan nol.', 'Ia lebih sering terlihat di wedangan gerbong sebelah.', 'Rapat Anda ia hadiri dengan kamera mati, padahal rapatnya tatap muka.'];

/* Staf pribadi pimpinan. kerja otomatis: [nama, keterangan]. perintah: [kunci, nama, keterangan, akibat, kabar] */
const OTO = {tu: ['Teruskan masalah ke dinas', 'Membaca laporan warga, lalu mendisposisikannya ke dinas pengampu'], aspri: ['Periksa berkas persetujuan', 'Memutuskan berkas yang jelas dan menyisakan yang meragukan'], sespri: ['Jawab undangan dan surat', 'Mengatur siapa yang hadir dan membalas surat ringan'], ajudan: ['Atur waktu dan pengawalan', 'Kadang menghemat satu hari kerja dan selalu mengurangi stres']};
const PERINTAH = {
 sespri: [['sambutan', 'Tulis naskah sambutan', 'Pidato tiga menit', 'c+2 s-2', ['Naskahnya selesai. Bagian lucunya ditandai supaya Anda tidak lupa berhenti sejenak.', 'Sambutannya pendek. Hadirin bertepuk tangan dengan tulus.']], ['saring', 'Saring telepon sepekan', 'Hanya yang penting yang masuk', 's-9', ['Dari 63 telepon, yang penting empat. Yang mengaku penting 59.', 'Sespri menemukan bahwa “sangat mendesak” berarti bulan depan.']], ['hadiah', 'Kirim ucapan kepada mitra', 'Ulang tahun, duka, dan syukuran', 'h+5', ['Kartu ucapan terkirim tepat waktu. Tidak ada nama yang tertukar kali ini.', 'Seorang kepala dinas terharu. Ia sendiri lupa hari ulang tahunnya.']]],
 aspri: [['data', 'Cari data sebelum rapat', 'Angka yang benar dan sumbernya', 'k+2 m+2', ['Datanya lengkap, termasuk satu angka yang membuat ruang rapat hening.', 'Aspri menemukan dua laporan yang saling membantah, dari orang yang sama.']], ['medsos', 'Pantau percakapan warga', 'Apa yang ramai malam ini', 'c+3 s+2', ['Yang paling ramai soal lampu gang di Mojosongo. Anda menjawabnya sebelum viral.', 'Ada tagar baru tentang Anda. Kali ini isinya pujian, dan satu soal ejaan.']], ['turun', 'Kirim diam-diam ke lapangan', 'Datang sebagai warga biasa', 'layanan+2 k+1', ['Aspri mengantre dua jam di loket. Laporannya pendek dan sangat jujur.', 'Ia ikut ditegur petugas. Catatannya jadi lebih hidup.']]],
 tu: [['kejar', 'Kejar jawaban dinas', 'Telepon yang belum membalas', 'layanan+2 h+1', ['Sebelas surat dibalas hari ini. Delapan di antaranya dengan kata “siap, mohon maaf”.', 'TU menelepon dengan suara lembut. Efeknya lebih kuat daripada surat teguran.']], ['arsip', 'Rapikan arsip disposisi', 'Tahu siapa memegang apa', 'k+3', ['Ditemukan disposisi tahun lalu yang masih menunggu. Kini sudah tidak.', 'Semua disposisi bernomor. Tidak ada lagi yang bisa berkata “belum sampai”.']], ['tenggat', 'Pasang papan tenggat', 'Yang hampir jatuh tempo diberi tanda merah', 'tg+1', ['Dua masalah mendapat tambahan waktu sepekan karena suratnya lebih dulu sampai.', 'Papannya merah di pagi hari dan hijau di sore hari.']]],
 ajudan: [['jalur', 'Survei lokasi acara', 'Parkir, panggung, dan pintu keluar', 'c+1 s-5', ['Anda tiba tepat waktu. Yang terlambat panitianya.', 'Ajudan menemukan pintu belakang. Itu menyelamatkan sore Anda.']], ['warga', 'Dengar warga di pos jaga', 'Orang bicara jujur kepada ajudan', 'c+3', ['Seorang bapak menitipkan keluhan dan dua bungkus kerupuk. Kerupuknya dikembalikan.', 'Ajudan mencatat 14 pesan. Yang terbanyak: “Salam, jangan lupa makan.”']], ['badan', 'Paksa Anda olahraga pagi', 'Dibangunkan pukul lima', 's-12', ['Anda berlari dua putaran. Ajudan berlari enam, sambil membawa handuk.', 'Anda protes selama sepuluh menit, lalu merasa lebih baik.']]]};

/* Dukungan warga per kelurahan: [kunci, nama, bidang, keterangan, hari, akibat lain, kabar] */
const SAPA = [
 ['blusuk', 'Blusukan tanpa rombongan', '*', 'Jalan kaki, dengarkan, dan catat', ['Seorang ibu menunjukkan dapurnya. Anda pulang membawa masalah yang nyata.', 'Anak-anak mengikuti Anda tiga gang. Satu bertanya apakah Anda pemain sinetron.']],
 ['kerjab', 'Kerja bakti bersama', 'sampah banjir', 'Sapu, cangkul, dan nasi bungkus', ['Anda kebagian selokan. Warga kebagian foto.', 'Satu gerobak sampah penuh, dan satu cangkul patah dengan terhormat.']],
 ['posyandu', 'Hadir di posyandu', 'sehat sosial', 'Menimbang balita dan menyapa lansia', ['Balitanya menangis melihat seragam. Neneknya tidak.', 'Anda menghafal nama empat kader. Itu lebih diingat daripada sambutan.']],
 ['sekolah', 'Mengajar satu jam di sekolah', 'didik', 'Pertanyaan anak SD tidak bisa dihindari', ['Pertanyaan pertama: “Gajinya berapa?” Pertanyaan kedua: “Kenapa bannya bocor?”', 'Seorang murid ingin menjadi wali kota. Yang lain ingin menjadi lampu merah.']],
 ['usaha', 'Belanja di warung warga', 'ekonomi', 'Bayar penuh, tanpa minta potongan', ['Warung itu ramai seminggu. Kursinya kini bertuliskan nama Anda.', 'Anda membeli kerupuk di sebelas warung. Kantor punya stok sampai lebaran.']],
 ['ronda', 'Ikut ronda malam', 'tertib', 'Kopi, gaple, dan cerita', ['Pukul dua pagi Anda tahu lebih banyak daripada sepuluh rapat.', 'Anda kalah gaple empat kali. Warga bangga.']],
 ['budaya', 'Datang ke latihan karawitan', 'budaya', 'Duduk bersila sampai selesai', ['Anda memukul gong di saat yang tepat. Kebetulan, tetapi tidak ada yang tahu.', 'Kaki Anda kesemutan. Hati warga tersentuh.']],
 ['jalan', 'Tinjau gang dan lampu jalan', 'lalin hunian', 'Bawa dinasnya sekalian', ['Lampunya menyala malam itu juga. Warga keluar rumah hanya untuk melihatnya.', 'Lubangnya diukur. Seorang bapak menyebutkan tanggal lahir lubang itu.']],
 ['loket', 'Periksa loket kelurahan', 'layanan', 'Duduk di kursi warga yang mengantre', ['Kursinya memang keras. Pekan depan diganti.', 'Nomor antrean Anda 47. Nomor 46 memberi Anda banyak masukan.']]];

/* Kampanye: [kunci, nama, keterangan, dukungan, biaya, sebaran kelurahan, kabar] */
const KAMP = [
 ['pintu', 'Ketuk pintu', 'Pelan, tetapi diingat', 7, 2, 1, ['Dari 40 pintu, 31 terbuka. Satu di antaranya rumah lawan Anda.', 'Anda disuguhi teh di sembilan rumah. Jadwal berikutnya mundur karena toilet.']],
 ['dialog', 'Dialog di balai RW', 'Tanya jawab tanpa naskah', 5, 4, 2, ['Pertanyaan tersulit datang dari ketua karang taruna. Anda menjawab “belum tahu, akan saya cari”, dan mereka bertepuk tangan.', 'Pengeras suaranya mati. Suasananya justru lebih akrab.']],
 ['panggung', 'Panggung rakyat', 'Musik, program, dan sampah yang harus dibersihkan', 3, 14, 4, ['Penyanyinya lebih terkenal daripada Anda. Panitia Anda membersihkan lapangan sampai kinclong.', 'Hujan turun di lagu kedua. Yang bertahan sampai akhir pasti memilih Anda.']],
 ['relawan', 'Latih relawan', 'Kerja mereka terasa pekan depan', 2, 5, 6, ['Relawan Anda hafal program. Dua orang hafal nomor telepon Anda.', 'Mereka datang 60 orang. Nasi kotaknya 50. Itu pelajaran pertama.']],
 ['media', 'Video pendek', 'Menjangkau banyak orang, hasilnya tidak pasti', 2, 6, 8, ['Videonya ditonton 90.000 kali, terutama bagian Anda tersandung.', 'Komentar teratas: “Programnya masuk akal.” Komentar kedua: “Bajunya beli di mana?”']]];
const GODA = [
 ['Amplop untuk warga', 'Tim menyiapkan 500 amplop “uang transpor”. Hitungannya memang menggoda.', ['Tolak dan bubarkan panitianya', 0, 4, 'Pasal politik uang dibacakan di posko. Amplopnya jadi undangan kerja bakti.'], ['Ganti dengan sembako', 1, -3, 'Pengawas pemilu menghitung berasnya satu per satu.'], ['Bagikan malam ini', 2, 6, 'Fotonya lebih cepat tersebar daripada amplopnya.']],
 ['Mobil dinas menganggur', 'Sopir lama menawarkan mobil dinas untuk mengantar baliho.', ['Pakai mobil sewaan', 0, 2, 'Mobil sewaannya mogok, tetapi hati Anda tenang.'], ['Pinjam sebentar, pelatnya ditutup', 2, 2, 'Tutup pelatnya jatuh tepat di depan wartawan.'], ['Tanya dulu ke pengawas pemilu', 0, 3, 'Jawabannya tidak boleh. Pertanyaan Anda dipuji.']],
 ['Kabar buruk tentang lawan', 'Seseorang mengirim foto lawan. Sumbernya “dari grup sebelah”.', ['Jangan sebarkan dan tegur pengirimnya', 0, 5, 'Fotonya palsu. Lawan Anda menelepon untuk berterima kasih.'], ['Simpan untuk debat', 1, 0, 'Anda hampir memakainya. Untung moderatornya memotong.'], ['Sebarkan', 2, -6, 'Fotonya terbukti suntingan. Jarinya ada enam.']],
 ['ASN menawarkan bantuan', 'Rekan lama di kantor siap “menggerakkan” bawahannya.', ['Minta mereka tetap netral', 0, 4, 'Mereka lega. Mendukung ternyata bukan pekerjaan yang mereka inginkan.'], ['Terima asal diam-diam', 2, 5, 'Diam-diam di kantor bertahan kira-kira dua jam.'], ['Terima setelah jam kantor', 1, -2, 'Jam kantor boleh selesai. Kewajiban netralnya tidak.']]];
const DEBAT = [
 ['Bagaimana menambah pendapatan daerah tanpa memberatkan warga kecil?', ['Perbaiki data dan tagih yang mampu tetapi belum patuh', 'Naikkan semua tarif sama rata', 'Pendapatan urusan pemerintah pusat'], 0], ['Sampah kota terus bertambah. Apa langkah pertama Anda?', ['Buang ke kota tetangga', 'Pilah dari rumah, perbanyak bank sampah, dan benahi TPA', 'Bakar di setiap kelurahan'], 1],
 ['Lawan menuduh Anda terlalu banyak berjanji.', ['Balas dengan membuka masa lalunya', 'Tambah satu janji lagi', 'Sebutkan tiga program, biayanya, dan cara mengukurnya'], 2], ['PKL memenuhi trotoar jalan utama.', ['Tata lokasi dan jam buka bersama pedagang, lalu tegakkan', 'Angkut semuanya malam ini', 'Biarkan, toh laris'], 0],
 ['Banjir masih datang di bantaran sungai.', ['Minta warga lebih sabar', 'Normalisasi, sumur resapan, dan pemindahan yang manusiawi', 'Tutup keran hujan'], 1], ['Apa yang Anda lakukan bila kalah?', ['Menolak hasilnya', 'Tidak pernah memikirkannya', 'Mengucapkan selamat dan tetap mengurus kota ini sebagai warga'], 2],
 ['Bagaimana Anda memilih kepala dinas?', ['Seleksi terbuka menurut kompetensi dan rekam jejak', 'Yang paling banyak membantu kampanye', 'Diundi'], 0], ['Angka anak putus sekolah di satu kelurahan naik.', ['Itu tanggung jawab orang tua', 'Datangi satu per satu, bantu biaya, dan buka jalur nonformal', 'Tunggu data tahun depan'], 1]];

/* Peran anggota DPRD */
// Aspirasi: bidang | judul | cerita, lalu tiga tindakan
const ASPIR = bacaTiga(`
lalin|Gang tanpa lampu|Warga pulang kerja memakai senter ponsel, lalu menagih kuotanya kepada Anda.
Bawa ke rapat komisi dan masukkan pokok pikiran|2|Lampunya masuk anggaran. Kuotanya tidak.
Telepon Dinas Perhubungan|1|Satu lampu dipasang. Gangnya punya sebelas belokan.
Pasang lampu sendiri lengkap dengan foto Anda|0|Yang paling terang justru fotonya.

hunian|Pembebasan lahan macet|Warga menolak karena nilai gantinya dihitung memakai harga sepuluh tahun lalu.
Pertemukan warga, penilai, dan dinas di satu meja|2|Harganya dihitung ulang. Kopi habis, masalahnya juga.
Janjikan harga tinggi|1|Warga senang sampai menanyakan angkanya.
Minta warga mengalah|0|Warga mengalah satu hal: tidak akan memilih Anda lagi.

ekonomi|Perajin minta modal|Bengkel gitar kecil sepi pesanan. Suaranya tetap merdu.
Awasi agar kredit mikro sampai ke mereka|2|Pesanan pertama datang dari grup keroncong bapak-bapak.
Pesan satu gitar|1|Gitarnya bagus. Anda belum bisa memainkannya.
Beri uang dari saku|0|Bengkel sebelah segera datang membawa proposal.

didik|Atap kelas bocor|Murid kelas tiga hafal letak semua ember.
Tanyakan ke Dinas Pendidikan dan kawal perbaikannya|2|Atapnya selesai sebelum musim hujan. Embernya jadi pot.
Unggah videonya|1|Videonya ramai. Atapnya masih menunggu.
Sumbang ember tambahan|0|Embernya berlogo partai Anda.

sehat|Antrean obat sampai siang|Lansia datang pukul enam, pulang pukul satu.
Minta evaluasi jam layanan dalam rapat komisi|2|Loketnya ditambah satu. Pasien masih sempat memasak.
Datang memeriksa sendiri|1|Selama Anda di sana, antreannya sangat cepat.
Beri nomor antrean khusus untuk pendukung|0|Nomor khusus itu difoto dan diberi judul.

sampah|TPS dekat sekolah|Jam olahraga selalu memakai masker.
Dorong pemindahan dan anggarannya|2|TPS bergeser. Anak-anak mengenal udara pagi.
Minta truk datang lebih pagi|1|Lebih baik, kecuali hari Senin.
Beri pengharum ruangan|0|Lahir aroma jeruk di atas tumpukan sampah.

sosial|Bansos tidak merata|“Yang dapat itu-itu saja,” kata seorang warga, dan semua mengangguk.
Minta data dibuka dan diperbaiki bersama kelurahan|2|Empat puluh nama diperbarui. Dua di antaranya sudah pindah planet, kata tetangganya.
Catat dan sampaikan ke Dinas Sosial|1|Dicatat. Buku catatannya mulai penuh.
Bagikan bansos lewat posko Anda|0|Pengawas datang lebih dulu daripada warganya.

tertib|Suara konser sampai subuh|Bayi satu RT ikut hafal lagunya.
Usulkan aturan jam dan batas suara|2|Aturannya disepakati. Bayinya tidur, panitianya juga.
Tegur panitianya|1|Volumenya turun sampai Anda pulang.
Minta nomor telepon penyanyinya|0|Bukan itu yang diminta warga.
`, 1);
// Rancangan perda: judul | isi | layak (2 setuju, 1 perlu perbaikan, 0 tolak) | alasan
const RAPER = `
Penyelenggaraan parkir|Parkir digital, juru parkir berseragam, dan tarif tercantum di karcis.|2|Pendapatan jelas dan warga terlindung dari tarif sesuka hati.
Pengelolaan sampah rumah tangga|Wajib memilah mulai besok, denda Rp5 juta, tanpa masa sosialisasi.|1|Tujuannya baik. Warga perlu waktu dan tempat memilah.
Gelar kehormatan bagi pejabat aktif|Setiap pejabat mendapat gelar, plakat, dan nama gang.|0|Tidak ada manfaatnya bagi warga, dan gangnya tidak cukup.
Perlindungan pedagang pasar rakyat|Jarak toko modern diatur dan pedagang lama diutamakan.|2|Pasar rakyat tetap hidup dan aturannya jelas.
Kawasan tanpa rokok|Berlaku di sekolah, rumah sakit, dan taman bermain.|2|Melindungi anak dan pasien.
Penyertaan modal perusahaan daerah|Tambahan modal besar, tetapi laporan keuangannya belum diperiksa.|1|Modal boleh, setelah laporannya diperiksa.
Larangan berjualan keliling|Semua pedagang keliling dilarang, termasuk tukang bubur.|0|Mematikan mata pencaharian. Seluruh kota juga butuh bubur.
Pelestarian bangunan cagar budaya|Keringanan pajak bagi pemilik yang merawat bangunannya.|2|Pemilik terbantu dan sejarah kota terjaga.
Pajak bagi pemilik kucing|Rp50.000 per ekor per bulan, dihitung dari kumisnya.|0|Tidak ada dalam jenis pajak yang diizinkan undang-undang.
Bantuan hukum warga miskin|Pendampingan gratis dengan syarat 14 dokumen asli.|1|Bagus, tetapi syaratnya harus disederhanakan.
Pesantren, sekolah minggu, dan kelas budaya|Bantuan kegiatan anak untuk semua kelompok secara adil.|2|Adil dan terbuka untuk semua.
Dana perjalanan dewan|Kunjungan kerja ke luar negeri dua kali setahun, laporannya satu lembar.|0|Manfaatnya tidak sebanding dengan biayanya.
`.trim().split('\n').map(b => { const [n, q, y, a] = b.split('|'); return {n, q, y: +y, a}; });
// Pertanyaan kepada dinas dalam rapat komisi: [bidang, pertanyaan tepat, pertanyaan kabur, pertanyaan melenceng]
const KOMISI = [['Komisi I', 'layanan', 'Berapa hari rata-rata satu izin selesai, dan siapa yang membuatnya lama?', 'Apakah pelayanan sudah baik?', 'Kenapa kursi rapatnya warna hijau?'], ['Komisi II', 'ekonomi', 'Berapa piutang retribusi yang belum tertagih, dan apa rencananya bulan ini?', 'Bagaimana ekonomi kita?', 'Restoran mana yang paling enak?'], ['Komisi III', 'banjir', 'Titik mana yang selesai dikeruk dan mana yang belum, dengan tanggalnya?', 'Apakah banjir masih ada?', 'Siapa yang membuat hujan kemarin?'], ['Komisi IV', 'didik', 'Berapa anak putus sekolah per kelurahan, dan siapa yang mendatanginya?', 'Pendidikan penting, bukan?', 'Dulu siapa yang satu sekolah dengan saya?']];

/* Jabatan provinsi dan kementerian di bawah pimpinan tinggi, menurut pangkat. Biro dan bagian Kemendagri: Permendagri 9/2025.
   Nama subbagian dan bidang di provinsi disederhanakan. {jf} diganti jenjang fungsional sesuai pangkat pemain. */
const NASJB = [
 {n: 'Pelaksana atau pejabat fungsional', sub: 'Jenjangnya mengikuti pangkat: Pelaksana, Ahli Pertama, Ahli Muda, atau Ahli Madya', min: 4, isu: 0, ok: 0, rata: 0, lulus: 3},
 {n: 'Pengawas', sub: 'Kepala subbagian atau kepala seksi, pangkat Penata ke atas', min: 6, isu: 6, ok: 2, rata: 0, lulus: 3},
 {n: 'Administrator', sub: 'Kepala bagian, kepala bidang, atau sekretaris dinas, pangkat Penata Tingkat I ke atas', min: 7, isu: 8, ok: 4, rata: 50, lulus: 4}];
NASP.push(
 [-3, 'prov', '{jf} pada Biro Organisasi Sekretariat Daerah Provinsi Jawa Tengah', '{jf} Biro Organisasi Jateng'], [-3, 'prov', '{jf} pada Badan Perencanaan Pembangunan Daerah Provinsi Jawa Tengah', '{jf} Bappeda Jateng'], [-3, 'prov', '{jf} pada Dinas Kesehatan Provinsi Jawa Tengah', '{jf} Dinkes Jateng'],
 [-3, 'pus', '{jf} pada Biro Perencanaan Sekretariat Jenderal', '{jf} Biro Perencanaan'], [-3, 'pus', '{jf} pada Biro Sumber Daya Manusia Sekretariat Jenderal', '{jf} Biro SDM'], [-3, 'pus', '{jf} pada Pusat Data dan Sistem Informasi', '{jf} Pusdatin'], [-3, 'pus', '{jf} pada Direktorat Polisi Pamong Praja dan Pelindungan Masyarakat', '{jf} Direktorat Pol PP'],
 [-2, 'prov', 'Kepala Subbagian Umum dan Kepegawaian Dinas Perhubungan Provinsi Jawa Tengah', 'Kasubag Umum Dishub Jateng'], [-2, 'prov', 'Kepala Subbagian Program Satuan Polisi Pamong Praja Provinsi Jawa Tengah', 'Kasubag Program Satpol PP Jateng'], [-2, 'prov', 'Kepala Subbagian Tata Usaha Biro Hukum Sekretariat Daerah Provinsi Jawa Tengah', 'Kasubag TU Biro Hukum Jateng'],
 [-2, 'pus', 'Kepala Subbagian Tata Usaha Biro Perencanaan Sekretariat Jenderal', 'Kasubag TU Biro Perencanaan'], [-2, 'pus', 'Kepala Subbagian Tata Usaha Biro Sumber Daya Manusia Sekretariat Jenderal', 'Kasubag TU Biro SDM'], [-2, 'pus', 'Kepala Subbagian Tata Usaha Direktorat Polisi Pamong Praja dan Pelindungan Masyarakat', 'Kasubag TU Direktorat Pol PP'],
 [-1, 'prov', 'Sekretaris Dinas Perhubungan Provinsi Jawa Tengah', 'Sekretaris Dishub Jateng'], [-1, 'prov', 'Sekretaris Satuan Polisi Pamong Praja Provinsi Jawa Tengah', 'Sekretaris Satpol PP Jateng'], [-1, 'prov', 'Sekretaris Badan Perencanaan Pembangunan Daerah Provinsi Jawa Tengah', 'Sekretaris Bappeda Jateng'],
 [-1, 'pus', 'Kepala Bagian Perencanaan Program Biro Perencanaan Sekretariat Jenderal', 'Kabag Perencanaan Program'], [-1, 'pus', 'Kepala Bagian Mutasi Biro Sumber Daya Manusia Sekretariat Jenderal', 'Kabag Mutasi Biro SDM'], [-1, 'pus', 'Kepala Bagian Pengembangan Karier Biro Sumber Daya Manusia Sekretariat Jenderal', 'Kabag Pengembangan Karier'], [-1, 'pus', 'Kepala Bagian Monitoring, Evaluasi dan Pelaporan Kinerja Biro Perencanaan', 'Kabag Monev Kinerja'],
 [0, 'pus', 'Kepala Biro Sumber Daya Manusia Sekretariat Jenderal', 'Kepala Biro SDM Kemendagri'], [0, 'pus', 'Kepala Biro Organisasi dan Tatalaksana Sekretariat Jenderal', 'Kepala Biro Ortala Kemendagri'], [0, 'pus', 'Kepala Biro Hukum Sekretariat Jenderal', 'Kepala Biro Hukum Kemendagri'], [0, 'pus', 'Kepala Pusat Penerangan', 'Kapuspen Kemendagri'], [0, 'pus', 'Kepala Pusat Data dan Sistem Informasi', 'Kapusdatin Kemendagri'],
 [1, 'pus', 'Staf Ahli Menteri Bidang Hukum dan Kesatuan Bangsa', 'Staf Ahli Bidang Hukum'], [1, 'pus', 'Staf Ahli Menteri Bidang Kemasyarakatan dan Hubungan Antar Lembaga', 'Staf Ahli Bidang Kemasyarakatan']);

/* Tambahan lencana dan tujuan besar */
LENCANA.push(['anggarans', 'Serapan tanpa sulap', 'Serapan anggaran kantor 88 persen dalam setahun', 'anggaran'], ['bersihs', 'Amplop kembali', 'Laporkan lima tawaran suap atau gratifikasi', 'layanan'], ['pajaks', 'Juru kunci kas kota', 'Capai target pendapatan setahun', 'ekonomi'], ['gerbongs', 'Kepala gerbong', 'Punya enam loyalis', 'pegawai'], ['ratas', 'Tidak pilih kasih', 'Dukungan semua kecamatan minimal 60', 'kota'], ['adils', 'Penilai yang adil', 'Beri 10 nilai SKP yang tepat', 'pegawai']);
TUJUAN.push(['t_pad', 'a', 'Target pendapatan tercapai', 'Setahun penuh memenuhi target retribusi atau pajak kantor Anda', 180], ['t_gerbong', 'a', 'Lokomotif', 'Memimpin gerbong dengan delapan loyalis', 150], ['t_dukung', 'w', 'Didukung seluruh kota', 'Dukungan minimal 60 di 45 kelurahan', 220], ['t_dukungk', 'k', 'Dikenal sampai gang', 'Dukungan minimal 60 di 40 kelurahan', 200], ['t_periode', '#', 'Dipercaya lagi', 'Memenangkan pemilihan', 300]);
Object.assign(IKON, {pad: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v10M15 9.5c-1-1.5-5.5-1.5-5.5.6 0 2.4 5.5 1.200 5.5 3.800 0 2.100-4.700 2.100-6 .4', wk: 'M4 20V10l8-6 8 6v10M4 20h16M9 20v-5h6v5M9 11h.01M15 11h.01', gerbong: 'M3 16V6h11v10M14 9h4l3 4v3h-7M3 16h18M7 19.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM17 19.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3zM6 9h5', dukung: 'M7 21V10l4-7c1.500 0 2.500 1 2.200 2.500L12.500 9H19c1.200 0 2 1 1.700 2.200l-1.700 7c-.3 1.100-1.200 1.800-2.300 1.800H7zM3 10h4v11H3z', kampanye: 'M4 10v4h3l8 5V5l-8 5zM18 9c1.300 1.500 1.300 4.500 0 6M7 14l1 6h2.500', sidang: 'M4 20h16M6 20v-7h12v7M12 13V8M9 8h6M12 4v4'});
IKON.anggaran = 'M4 7h16v12H4zM4 11h16M8 15h4M7 7l3-4h4l3 4';
// Undangan tambahan untuk jadwal pimpinan, terutama agenda Sekda
UNDANGAN.push(['Rapat tim anggaran pemerintah daerah', 'sekda', 'layanan', 3], ['Rapat koordinasi seluruh kepala dinas', 'sekda', 'layanan', 3], ['Rapat evaluasi kinerja ASN bersama BKPSDM', 'sekda', 'layanan', 2], ['Pembahasan rancangan perwali dengan Bagian Hukum', 'sekda', 'layanan', 2], ['Sidang pertimbangan disiplin pegawai', 'sekda', 'layanan', 2], ['Rapat pengendalian banjir lintas dinas', 'sekda', 'banjir', 2], ['Pembinaan camat dan lurah', 'sekda', 'layanan', 2], ['Rapat penataan PKL antardinas', 'sekda', 'ekonomi', 2], ['Serah terima barang milik daerah', 'sekda', 'layanan', 1], ['Rapat tindak lanjut temuan pemeriksaan', 'sekda', 'layanan', 3], ['Pelepasan kontingen budaya', 'wakil', 'budaya', 1], ['Penandatanganan kerja sama dengan kota tetangga', 'wk', 'ekonomi', 3], ['Pembukaan lomba kebersihan kampung', 'wakil', 'sampah', 1], ['Rapat penanganan stunting', 'wakil', 'sehat', 2]);
