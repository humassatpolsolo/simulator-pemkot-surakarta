// Tambahan susunan: masalah khas bagian Setda dan UPTD, berkas dan undangan pimpinan, telaahan, pengawasan, dan staf pribadi.
/* Baris pertama: id | bidang | pengampu | mitra | unit khas | bobot | tenggat | bulan rawan | kelurahan | judul | keluhan | dasar. Berikutnya: mutu | tindakan | akibat. */
const KHUSUS = {protokol: 'setda.b8', hukum: 'setda.b2', tpa: 'dlh.t0', pemulung: 'dlh.t0', bst: 'dishub.t0', juruparkir: 'dishub.t1', parkirliar: 'dishub.t1', pklkota: 'disdag.b1', sengketa: 'bpkad.t0', kdrt: 'dp3a.t0', rabies: 'dkpp.t1', wisata: 'disbudpar.t0'};
for (const b of `
bataskel|layanan|setda|kec+bpkad|setda.b0|2|3|||Batas dua kelurahan tidak jelas|Satu gang punya dua nama kelurahan. Tukang paket menyerah di tengah.|UU 23/2014; Perwali 14/2023 (Bagian Tata Pemerintahan)
2|Ukur ulang bersama dua kelurahan, sepakati titik batas, lalu tetapkan|Kedua lurah menandatangani peta yang sama. Tukang paket ikut bertepuk tangan.
2|Kumpulkan peta lama, saksi warga, dan data tanah, lalu musyawarahkan|Peta tahun 1978 menjawab separuh pertanyaan, warga menjawab sisanya.
1|Pasang papan nama sementara di dua ujung gang|Sekarang ada dua papan yang saling berhadapan.
1|Minta kelurahan membicarakannya sendiri|Mereka rukun, tetapi batasnya masih di tengah dapur Pak RT.
0|Pindahkan semua warga gang ke satu kelurahan tanpa bicara dulu|Tiga puluh KTP harus diganti dan tidak ada yang diberi tahu.
0|Tunggu sampai ada yang mengalah|Yang mengalah hanya tukang paket.

hibahibadah|sosial|setda|bpkad+inspektorat|setda.b1|2|2|2,3||Hibah rumah ibadah tertahan|Panitia sudah membeli semen. Berkas pencairannya belum lengkap.|Permendagri 77/2020 tentang Pengelolaan Keuangan Daerah
2|Dampingi panitia melengkapi berkas, cek lokasi, lalu proses pencairan|Berkas lengkap dalam empat hari. Semennya belum sempat mengeras.
2|Beri daftar kekurangan tertulis dan jadwal pendampingan|Panitia tahu persis apa yang harus dibawa.
1|Minta panitia bersabar sampai triwulan depan|Panitia bersabar. Semennya tidak.
1|Teruskan berkasnya ke BPKAD tanpa catatan|Berkasnya kembali dengan catatan yang sama.
0|Cairkan dulu, laporan menyusul|Pemeriksa datang lebih cepat daripada laporannya.
0|Dahulukan panitia yang dikenal pejabat|Lembaga lain mengirim surat keberatan bersama.

pangkalangas|ekonomi|setda|disdag+satpol|setda.b3|3|1|||Tabung gas tiga kilo menghilang|Pedagang soto keliling tiga kelurahan sambil memanggul tabung kosong.|Perwali 14/2023 (Bagian Perekonomian dan Sumber Daya Alam)
2|Cocokkan data pangkalan, minta tambahan pasokan, dan awasi harganya|Tabung kembali ada di pangkalan dengan harga wajar.
2|Rapat dengan agen dan Disdag, lalu buka titik penjualan di kelurahan yang kosong|Antrean terurai dalam dua hari.
1|Umumkan nomor aduan pangkalan nakal|Aduan masuk 140, petugasnya dua orang.
1|Imbau warga tidak menimbun|Yang menimbun tidak membaca imbauan.
0|Batasi satu tabung per kelurahan|Lurahnya bingung harus menyerahkan ke siapa.
0|Biarkan harga menyesuaikan sendiri|Harganya menyesuaikan ke atas.

serapan|layanan|setda|bappeda+bpkad|setda.b4|2|3|9,10,11||Serapan program menumpuk di akhir tahun|Bulan September realisasi baru 38 persen. Semua dinas bilang “sedang berproses”.|PP 12/2019 tentang Pengelolaan Keuangan Daerah
2|Petakan paket yang macet, tetapkan tenggat, dan pantau setiap pekan|Grafiknya akhirnya naik sebelum Desember.
2|Undang dinas dengan serapan terendah satu per satu dan urai penyebabnya|Ternyata sebagian besar menunggu tanda tangan yang sama.
1|Kirim surat pengingat ke semua dinas|Suratnya dijawab dengan “sedang berproses”.
1|Buat papan peringkat serapan|Semua melihat papannya, sedikit yang bergerak.
0|Minta dinas membelanjakan apa saja asal habis|Gudang penuh kursi lipat yang tidak dipesan siapa pun.
0|Ubah angka laporan supaya terlihat bagus|Inspektorat meminta lampirannya.

tendergagal|layanan|setda|dpupr+inspektorat|setda.b5|2|2|||Tender puskesmas gagal dua kali|Hanya satu peserta yang memasukkan penawaran, dan syaratnya kurang.|Perpres 16/2018 jo. Perpres 12/2021 tentang Pengadaan Barang/Jasa Pemerintah
2|Kaji ulang harga dan syaratnya bersama dinas teknis, lalu umumkan lagi|Empat peserta masuk. Syaratnya kini masuk akal.
2|Gelar penjelasan terbuka untuk semua calon penyedia|Pertanyaan paling banyak soal satu syarat yang salah ketik.
1|Perpanjang waktu pendaftaran sepekan|Peserta yang sama datang lagi dengan berkas yang sama.
1|Minta dinas menunggu tahun depan|Puskesmasnya tetap bocor tahun ini.
0|Tunjuk langsung kenalan yang sanggup|Inspektorat juga sanggup, sanggup memeriksa.
0|Pecah paketnya agar tidak perlu tender|Memecah paket untuk menghindari tender melanggar aturan.

pendapabocor|layanan|setda|dpupr+disbudpar|setda.b6|1|2|11,12,1,2||Atap ruang rapat Setda bocor|Notulen rapat kemarin luntur di bagian kesimpulan.|Perwali 14/2023 (Bagian Umum)
2|Perbaiki titik bocor dengan dana pemeliharaan dan jadwalkan pemeriksaan atap|Rapat berikutnya kering dari awal sampai kesimpulan.
2|Cek seluruh atap bersama DPUPR, dahulukan ruang arsip|Dua titik lain ketahuan sebelum hujan besar.
1|Pindahkan rapat ke ruangan lain|Ruangannya sempit dan rapatnya jadi singkat.
1|Taruh ember di bawah titik bocor|Bunyinya mengikuti irama pembicara.
0|Tambahkan ke usulan gedung baru tahun depan|Embernya diganti yang lebih besar.
0|Pakai anggaran jamuan untuk membeli genteng|Bendahara meminta penjelasan tertulis.

standarlayanan|layanan|setda|bkpsdm+diskominfo|setda.b7|2|3|||Syarat layanan berbeda di tiap loket|Warga diminta fotokopi KTP di tiga loket. Yang keempat meminta foto fotokopinya.|UU 25/2009 tentang Pelayanan Publik
2|Samakan standar pelayanan, pangkas syarat ganda, lalu umumkan|Satu lembar syarat berlaku untuk semua loket.
2|Uji layanan sebagai warga biasa, lalu perbaiki bersama unitnya|Tim Anda ditolak loket karena tidak membawa fotokopi.
1|Minta tiap unit memasang daftar syaratnya|Daftarnya terpasang, isinya tetap berbeda.
1|Adakan lomba loket paling ramah|Senyumnya seragam, syaratnya belum.
0|Tambah satu loket khusus untuk menjelaskan loket lain|Antreannya bertambah satu.
0|Minta warga membawa semua dokumen untuk berjaga-jaga|Seorang bapak datang membawa koper.

tamunegara|layanan|setda|satpol+dishub+disbudpar|setda.b8|3|1|||Tamu negara datang dua jam lebih awal|Rombongan sudah di tol. Karpetnya masih digulung.|UU 9/2010 tentang Keprotokolan
2|Bagi tugas penyambutan, amankan rute, dan siapkan acara pengganti singkat|Tamu disambut gamelan. Tidak ada yang tahu susunan acaranya baru ditulis.
2|Hubungi protokol tamu, sepakati titik singgah, lalu selesaikan persiapan|Rombongan singgah melihat batik empat puluh menit. Karpet pun terbentang.
1|Minta semua pegawai turun menyiapkan ruangan|Ramai, tetapi mikrofonnya terlupa.
1|Tunda acara setengah jam|Tamu menunggu di mobil sambil melihat spanduk selamat datang.
0|Minta rombongan berputar-putar dulu|Rombongan melewati Balaikota tiga kali.
0|Batalkan penyambutan|Kabar itu lebih cepat sampai daripada tamunya.

pencalempo|sampah|dlh|damkar+dinkes+bpbd|dlh.t0|3|1|7,8,9|Mojosongo|Asap dari gunungan sampah Putri Cempo|Sejak subuh asapnya masuk ke rumah warga. Anak-anak batuk.|UU 18/2008 tentang Pengelolaan Sampah
2|Padamkan bersama Damkar, bagikan masker, lalu tutup titik panas dengan tanah|Asap habis sore hari. Titik panasnya dipantau tiap jam.
2|Buat sekat, atur ulang zona buang, dan periksa kesehatan warga sekitar|Apinya tidak merembet dan warga mendapat obat.
1|Siram dari pinggir memakai satu truk air|Asapnya mengecil, lalu kembali saat angin berubah.
1|Imbau warga menutup jendela|Jendelanya sudah tertutup sejak subuh.
0|Tunggu hujan|Ini bulan Agustus.
0|Minta warga tidak mengunggah foto asap|Fotonya diunggah bersama larangan Anda.

balekambang|budaya|disbudpar|dlh+satpol+dishub|disbudpar.t0|2|2|5,6,12|Gilingan|Taman Balekambang penuh sesak saat libur|Rusa kebingungan. Kolamnya berisi enam sandal dan satu tongsis.|Perwali 15/2022 tentang UPTD; pengelolaan kawasan wisata
2|Batasi jumlah pengunjung, tambah petugas kebersihan, dan atur parkir|Pengunjung nyaman dan rusanya kembali tenang.
2|Buat jalur satu arah dan jadwal pentas bergiliran|Kerumunan mencair ke tiga titik taman.
1|Pasang pengeras suara berisi imbauan|Suaranya kalah oleh rombongan karaoke.
1|Tutup satu gerbang|Antreannya pindah ke gerbang lain.
0|Naikkan tiket mendadak di loket|Videonya viral sebelum magrib.
0|Biarkan, namanya juga libur|Seekor rusa memakan spanduk acara.

koleksilembap|budaya|disbudpar|dispersip+dpupr|disbudpar.t1|1|3|1,2,11,12|Sriwedari|Koleksi museum mulai berjamur|Keris kuno berbintik putih. Pengunjung mengira itu pamornya.|PP 66/2015 tentang Museum
2|Pindahkan koleksi rawan, atur kelembapan, lalu konservasi bersama ahli|Bintiknya bersih. Pamor aslinya kelihatan lagi.
2|Data semua koleksi, urutkan menurut risiko, dan perbaiki ventilasi|Dua puluh benda selamat sebelum rusak.
1|Taruh pengering udara di satu ruangan|Ruangan itu kering, sebelahnya makin lembap.
1|Tutup pameran sementara|Koleksinya tetap di ruangan yang sama.
0|Jemur koleksi di halaman|Kain kunonya berubah warna.
0|Lap memakai pembersih lantai|Kerisnya wangi dan pamornya hilang.

timbangan|ekonomi|disdag|satpol|disdag.t0|2|2|3,4,12|Sudiroprajan,Nusukan,Danukusuman|Timbangan pasar kurang satu ons|Beli sekilo, sampai rumah tinggal sembilan ons. Beda dapurnya jauh, kata ibu-ibu.|UU 2/1981 tentang Metrologi Legal
2|Tera ulang semua timbangan di pasar dan sediakan timbangan pembanding|Pedagang jujur lega, pembeli bisa mengecek sendiri.
2|Segel timbangan yang rusak dan bantu pedagang memperbaikinya|Dalam sepekan timbangannya kembali tepat.
1|Pasang poster cara membaca timbangan|Pembeli paham bahwa ia kurang satu ons.
1|Tegur pedagang yang dilaporkan saja|Timbangan di lapak lain belum diperiksa.
0|Minta pembeli membawa timbangan sendiri|Pasar menjadi sangat pelan.
0|Terima “uang tera” tanpa memeriksa alatnya|Itu pungutan liar.

haltebst|lalin|dishub|dpupr+dinsos|dishub.t0|2|2||Purwosari,Jajar,Kerten|Halte bus tidak ramah kursi roda|Penumpang harus diangkat tiga orang untuk naik satu anak tangga.|UU 8/2016 tentang Penyandang Disabilitas
2|Audit halte bersama komunitas difabel, lalu bangun landaian bertahap|Haltenya diuji langsung oleh pemakainya.
2|Dahulukan halte dekat rumah sakit dan latih pramugara bus|Bus berhenti lebih rapat dan lebih sabar.
1|Sediakan papan landai yang bisa dilipat|Papannya berguna saat ada yang ingat membawanya.
1|Tempel nomor bantuan di halte|Nomornya diangkat pada dering kesembilan.
0|Sarankan memakai angkutan lain|Komunitas difabel mengundang Anda mencoba naik sendiri.
0|Cat haltenya dengan warna baru|Tangganya kini berwarna cerah.

karcisparkir|lalin|dishub|bapenda+satpol|dishub.t1|2|2||Kampung Baru,Sriwedari,Manahan|Karcis parkir tidak pernah diberikan|Juru parkirnya bilang karcis habis sejak tahun lalu.|UU 1/2022 tentang Hubungan Keuangan Pusat dan Daerah; retribusi parkir
2|Coba pembayaran nontunai, pasang tarif resmi, dan cek setoran harian|Setorannya naik. Karcis tahun lalu ditemukan di laci.
2|Data ulang juru parkir, beri seragam dan karcis bernomor|Warga tahu siapa yang resmi.
1|Bagikan bonggol karcis baru|Karcisnya ada, diberikan bila diminta.
1|Pasang spanduk “Minta karcis Anda”|Warga meminta, juru parkirnya menunjuk spanduk.
0|Naikkan target setoran tanpa pengawasan|Tarifnya ikut naik di lapangan.
0|Diamkan karena setorannya tetap ada|Setorannya ada, sebagian.

rphkota|sehat|dkpp|dlh+dinkes|dkpp.t1|2|2|5,6|Jagalan|Limbah rumah potong mengalir ke selokan|Selokan berubah warna setiap pukul tiga pagi.|UU 18/2009 tentang Peternakan dan Kesehatan Hewan
2|Perbaiki kolam pengolah limbah dan uji airnya setiap pekan|Airnya kembali jernih. Kucing setempat kecewa.
2|Atur jadwal potong dan pisahkan limbah padat sejak awal|Limbahnya jadi kompos dan selokan aman.
1|Siram selokan setiap pagi|Warnanya pindah ke kampung sebelah.
1|Tambah penutup selokan|Tidak terlihat, tetap tercium.
0|Pindahkan jam buang ke pukul satu malam|Warganya juga pindah jam bangun.
0|Minta warga maklum|Warga mengirim botol sampel ke Balaikota.

rumahaman|sosial|dp3a|dinsos+dinkes|dp3a.t0|3|1|||Korban kekerasan butuh rumah aman malam ini|Seorang ibu dan dua anak menunggu di pos ronda.|UU 23/2004 tentang Penghapusan KDRT
2|Jemput, tempatkan di rumah aman, dan dampingi pemeriksaan serta laporannya|Malam itu anaknya tidur nyenyak untuk pertama kali.
2|Libatkan psikolog, tenaga kesehatan, dan pekerja sosial sejak awal|Pendampingannya utuh dan korban tidak bercerita berulang kali.
1|Titipkan di rumah kerabat dulu|Aman sementara, alamatnya mudah ditebak.
1|Beri nomor layanan untuk dihubungi besok|Besok terasa sangat lama di pos ronda.
0|Minta mereka pulang dan berdamai|Keluarga itu kembali ke tempat yang berbahaya.
0|Sebarkan fotonya agar dibantu warga|Identitas korban wajib dilindungi.

antreterapi|didik|disdik|dinkes+dinsos|disdik.t0|2|3|||Antrean terapi anak disabilitas enam bulan|“Anak saya keburu masuk SD,” tulis seorang ibu.|UU 8/2016 tentang Penyandang Disabilitas
2|Dahulukan menurut hasil asesmen dan latih guru sekolah menjadi pendamping|Antreannya turun menjadi enam pekan.
2|Buka hari terapi tambahan bersama puskesmas dan kampus|Mahasiswa terapi membantu, anak-anak betah.
1|Bagikan lembar latihan di rumah|Orang tua terbantu, tetapi masih bingung sendiri.
1|Catat ulang daftar antrean|Daftarnya rapi. Panjangnya sama.
0|Dahulukan yang kenal pegawai|Orang tua lain mengetahuinya sore itu juga.
0|Sarankan pindah kota|Ibu itu membacakan jawaban Anda di grup orang tua.

obatkosong|sehat|dinkes|bpkad|dinkes.t0|3|1|||Obat darah tinggi kosong di puskesmas|Rak nomor empat hanya berisi label.|UU 17/2023 tentang Kesehatan
2|Geser stok antarpuskesmas dan percepat pesanan dari instalasi farmasi|Pasien pulang membawa obat hari itu juga.
2|Perbaiki perhitungan kebutuhan dan pasang batas stok aman|Kekosongan berikutnya ketahuan tiga pekan lebih awal.
1|Beri resep untuk dibeli di luar|Sebagian pasien membeli, sebagian menunda.
1|Minta pasien datang lagi pekan depan|Tekanan darahnya tidak ikut menunggu.
0|Ganti dengan obat lain tanpa pemeriksaan dokter|Itu membahayakan pasien.
0|Tulis stok aman di laporan|Labelnya memang masih aman.

rusunrusak|hunian|perkim|dpupr+dinsos|perkim.t0|2|2||Jebres,Semanggi,Kerten|Pompa air rusunawa mati|Lantai lima mandi memakai galon. Lantai satu menonton.|Perwali 15/2022 tentang UPTD; pengelolaan rumah sewa
2|Datangkan tangki air hari ini dan ganti pompa dengan cadangan|Air mengalir lagi sebelum magrib.
2|Perbaiki pompa dan buat jadwal pemeliharaan bersama penghuni|Penghuni kini punya petugas piket pompa.
1|Kirim tangki air tiap dua hari|Embernya antre lebih rapi daripada orangnya.
1|Imbau penghuni berhemat air|Tidak ada air untuk dihemat.
0|Tagih sewa dulu baru diperbaiki|Penghuni menagih airnya di depan kantor Anda.
0|Suruh penghuni patungan membeli pompa|Pompa itu milik kota.

magangtechno|didik|brida|disnaker+disdik|brida.t0|1|3||Jebres|Lulusan pelatihan Technopark belum terserap|Sertifikatnya dibingkai ibunya. Pekerjaannya belum ada.|Perwali 15/2022 tentang UPTD; kawasan sains dan teknologi
2|Temui industri, sesuaikan materi pelatihan, dan buat jalur magang|Dua belas lulusan mulai bekerja bulan depan.
2|Buka bursa kerja kecil dan data keterampilan lulusan|Perusahaan datang melihat, bukan hanya mengirim brosur.
1|Unggah daftar lulusan ke media sosial|Yang menyukai 300, yang menghubungi dua.
1|Tambah angkatan pelatihan baru|Sertifikatnya bertambah, lowongannya belum.
0|Hentikan pendataan lulusan|Tidak ada data berarti tidak ada masalah, kata laporan itu.
0|Wajibkan perusahaan menerima semua lulusan|Perusahaan mengirim surat keberatan.

kioskosong|ekonomi|dinkop|disdag+dpmptsp|dinkop.t0|1|3||Serengan,Laweyan|Mesin produksi sentra IKM menganggur|Mesin jahitnya masih terbungkus plastik sejak diresmikan.|Perwali 15/2022 tentang UPTD; sentra industri kecil dan menengah
2|Buat jadwal pakai bersama dan latih perajin memakai mesinnya|Mesinnya berputar dari pagi sampai sore.
2|Carikan pesanan seragam sekolah untuk dikerjakan bersama|Pesanan pertama 400 potong selesai tepat waktu.
1|Undang perajin melihat mesinnya|Mereka berfoto dan pulang.
1|Turunkan biaya sewa alat|Murah, tetapi belum ada yang bisa memakainya.
0|Pinjamkan ke satu pengusaha kenalan|Perajin lain mengantre untuk mengadu.
0|Biarkan terbungkus agar awet|Awet sekali.
`.trim().split('\n\n')) {
  const [h, ...a] = b.split('\n'), [id, k, o, p, un, s, tg, m, w, t, q, d] = h.split('|');
  KASUS.push({id, k, t, o, p: p.split('+').filter(Boolean), d, w: w ? w.split(',') : [], s: +s, h: +tg, ...(m ? {m: m.split(',').map(Number)} : {}), q, a: a.map(x => { const [y, i, e] = x.split('|'); return [i, +y, e]; })}); KHUSUS[id] = un;
}

/* Berkas khusus. wali = Wali Kota; wkl = Wakil Wali Kota; setda.a, setda.h, setda.b8 = unit di Setda; o.t0 = UPTD. */
for (const b of `
wali|Keputusan pengangkatan pejabat hasil seleksi|Nilai tertinggi, rekam jejaknya bersih, dan rekomendasinya lengkap.|1|Dasar penilaiannya terbuka dan lengkap.|“Panitia seleksi menandatangani semua lembar nilainya.”
wali|Rancangan pergeseran anggaran mendadak|Dana puskesmas dipindah ke panggung hiburan.|0|Layanan dasar tidak dikorbankan untuk hiburan.|“Artisnya sudah pesan tiket kereta, Pak, Bu.”
wali|Pendelegasian tugas kepada Wakil Wali Kota|Memimpin tim penanggulangan kemiskinan, lengkap dengan batas tugasnya.|1|Tugasnya jelas dan tidak tumpang tindih.|“Pak, Bu Wakil sudah membaca dan siap.”
wali|Nota kesepahaman dengan investor|Isinya kota wajib membeli hasilnya selama 40 tahun, kajiannya satu halaman.|0|Kewajiban panjang perlu kajian lengkap.|“Satu halaman itu sudah bolak-balik.”
wali|Tanggapan atas pandangan fraksi DPRD|Setiap pertanyaan dijawab dengan data dan tenggat.|1|Jawabannya bisa ditagih.|“Ada satu fraksi bertanya soal kucing pasar. Sudah kami jawab juga.”
wali|Penghapusan denda bagi satu perusahaan|Alasannya “hubungan baik”. Perusahaan lain tidak mendapat hal serupa.|0|Perlakuan khusus tanpa dasar merugikan kota.|“Direkturnya memang sangat ramah.”
wali|Pembentukan tim percepatan penanganan sampah|Anggota lintas dinas, target tiap bulan, dan anggarannya ada.|1|Timnya punya target yang terukur.|“Ketuanya kepala dinas, bukan kerabat siapa pun.”
wkl|Laporan pemantauan kecamatan|Memuat foto, nama petugas, dan tindak lanjut tiap temuan.|1|Temuannya bisa ditelusuri.|“Camatnya kaget kami datang hari Rabu.”
wkl|Rekomendasi tindak lanjut temuan Inspektorat|Empat temuan ditandai selesai, buktinya hanya satu.|0|Selesai harus disertai bukti.|“Yang tiga lagi sudah dijanjikan selesai.”
wkl|Rencana kerja tim penanggulangan kemiskinan|Sasarannya memakai data terbaru dan pembagian dinasnya jelas.|1|Sasaran dan penanggung jawabnya jelas.|“Datanya sudah dicek ke 54 kelurahan.”
wkl|Surat perintah kepala dinas dipindahkan|Konsepnya dibuat untuk ditandatangani Wakil Wali Kota.|0|Pemindahan pejabat adalah wewenang Wali Kota.|“Kami kira siapa saja yang sempat.”
wkl|Bahan saran untuk Wali Kota|Memuat tiga pilihan, biaya, dan risikonya masing-masing.|1|Wali Kota bisa memutuskan dengan data.|“Pilihan ketiga ditulis dengan jujur, termasuk kelemahannya.”
wkl|Evaluasi program ibu dan anak|Kesimpulannya “berhasil”, padahal datanya baru dari satu puskesmas.|0|Satu puskesmas belum mewakili kota.|“Puskesmasnya memang yang paling bagus.”
wkl|Jadwal pembinaan pemuda dan olahraga|Tersebar di lima kecamatan dan tidak bentrok dengan ujian sekolah.|1|Merata dan waktunya tepat.|“Satu acara kami geser karena ada hajatan lapangan.”
setda.a|Nota koordinasi tiga dinas|Pembagian tugas, tenggat, dan titik temunya jelas.|1|Dinas tidak lagi saling menunggu.|“Ketiganya sudah paraf, meski tintanya beda warna.”
setda.a|Laporan rapat koordinasi|Kesimpulannya “akan dikoordinasikan lebih lanjut” sebanyak lima kali.|0|Rapat harus berakhir dengan keputusan.|“Yang keenam saya hapus supaya tidak berlebihan.”
setda.a|Usulan perjalanan dinas asisten|Tujuannya melihat pelabuhan. Surakarta tidak punya laut.|0|Tidak sesuai kebutuhan kota.|“Siapa tahu suatu saat perlu.”
setda.h|Telaahan soal tarif layanan|Membandingkan tiga kota dan menghitung dampak ke warga miskin.|1|Bahannya cukup untuk mengambil keputusan.|“Kota ketiga kami telepon langsung.”
setda.h|Telaahan soal taman kota|Isinya disalin dari kota lain, nama kotanya belum diganti.|0|Telaahan harus sesuai keadaan Surakarta.|“Pohonnya mirip, kok.”
setda.b8|Siaran pers kunjungan kerja|Judulnya “Wali Kota Sukses Datang”. Isinya kosong soal hasil.|0|Warga perlu tahu hasilnya, bukan kedatangannya.|“Fotonya bagus-bagus, lho.”
setda.b8|Rundown jamuan tamu daerah|Menu khas Solo, pilihan tanpa daging, dan biaya sesuai standar.|1|Ramah tamu dan wajar biayanya.|“Selatnya sudah kami coba. Dua kali.”
setda.b0|Naskah kerja sama daerah|Ruang lingkup, jangka waktu, dan pembiayaannya tertulis.|1|Siap dibahas dengan daerah mitra.|“Mitranya sudah setuju, tinggal soal logo siapa di kiri.”
setda.b1|Daftar penerima bantuan keagamaan|Satu lembaga tercatat tiga kali dengan nama berbeda.|0|Penerima ganda harus dibersihkan dulu.|“Rekeningnya memang sama. Kebetulan, katanya.”
setda.b2|Pendapat hukum sengketa kontrak|Mengutip pasal, putusan sebelumnya, dan pilihan penyelesaian.|1|Dasar hukumnya kuat.|“Pilihan damainya kami taruh paling atas.”
setda.b3|Usulan tambahan modal BUMD|Laporan keuangan dua tahun terakhir belum diaudit.|0|Modal baru perlu laporan yang sudah diaudit.|“Auditnya tinggal menunggu auditornya.”
setda.b4|Laporan realisasi pembangunan|Angka dan foto lapangan sesuai, termasuk yang terlambat.|1|Laporan jujur memudahkan perbaikan.|“Yang merah tidak kami ganti jadi kuning.”
setda.b5|Jadwal pemilihan penyedia|Masa pengumuman dipotong menjadi satu hari.|0|Waktu yang terlalu pendek menutup persaingan.|“Yang penting sudah diumumkan.”
setda.b6|Pengadaan kursi ruang tunggu|Jumlahnya sesuai kebutuhan dan ada pilihan ramah lansia.|1|Kebutuhannya nyata.|“Kursi lama sudah menggigit tiga orang.”
setda.b7|Peta jabatan sebuah dinas|Beban kerja dihitung dari data layanan satu tahun.|1|Kebutuhan pegawainya berdasar data.|“Ternyata yang paling sibuk justru loket paling ujung.”
dlh.t0|Jadwal alat berat TPA|Dua alat rusak, tetapi laporannya tertulis siap pakai.|0|Laporan harus sesuai keadaan alat.|“Siap dipakai setelah diperbaiki.”
dlh.t0|Pendataan pemulung Putri Cempo|Nama, kesehatan, dan pilihan pekerjaannya dicatat.|1|Datanya membantu perlindungan mereka.|“Mereka minta sepatu bot, bukan kaus.”
disbudpar.t0|Sewa panggung Balekambang|Penyewa membayar sesuai tarif dan menjaga jam tenang satwa.|1|Pentas berjalan dan rusanya aman.|“Rusanya kebetulan suka keroncong.”
disbudpar.t0|Izin kembang api di taman|Titik peluncurannya di sebelah kandang rusa.|0|Membahayakan satwa.|“Kata panitia, rusanya nanti ditutup kain.”
disdag.t0|Jadwal tera ulang pompa bensin|Semua pompa mendapat giliran dan hasilnya diumumkan.|1|Melindungi pembeli.|“Satu pompa minta diperiksa duluan. Itu yang kami curigai.”
dishub.t0|Tambahan pengemudi bus|Dua calon belum punya SIM yang sesuai.|0|Keselamatan penumpang di atas segalanya.|“SIM-nya masih SIM A, tetapi pengalamannya luas.”
dishub.t1|Pembagian titik parkir|Undian terbuka, nama petugas dan tarifnya ditempel.|1|Pembagiannya terbuka.|“Yang tidak dapat malah membantu menempel.”
`.trim().split('\n')) { const [w, j, i, y, a, t] = b.split('|'); PARAF.push([j, i, +y, a, w, t]); }

/* Undangan pimpinan. Jenis: N menentukan arah kota, W warga berharap didatangi, S seremonial, T teknis, D duka atau hajatan, X berisiko. */
const PILUND = {sendiri: 'Hadir sendiri', doorprize: 'Hadir dan membawa doorprize', wakilkan: 'Diwakilkan', disposisi: 'Disposisi ke dinas', sumbang: 'Tidak hadir, kirim sumbangan', tidak: 'Tidak hadir'};
const UNDPIM = `
N|layanan|DPRD Kota|Rapat paripurna pembahasan anggaran|setwan
N|sampah|Kementerian terkait|Pertemuan soal pengolahan sampah Putri Cempo|dlh
N|ekonomi|Kelompok investor|Pemaparan rencana pabrik ramah lingkungan|dpmptsp
N|layanan|Provinsi Jawa Tengah|Rapat koordinasi kepala daerah|setda
N|banjir|Balai pengelola sungai|Rapat penanganan tanggul Bengawan Solo|dpupr
W|hunian|Warga bantaran sungai|Dialog rencana pindah hunian|perkim
W|budaya|Panitia kirab kampung|Kirab budaya dan syukuran warga|disbudpar
W|sosial|Forum lansia kota|Senam dan sarasehan lansia|dinsos
W|didik|SD di pinggir kota|Pentas akhir tahun, murid menulis undangannya sendiri|disdik
W|ekonomi|Paguyuban pedagang pasar|Ulang tahun pasar dan makan bersama|disdag
W|tertib|Pengurus RW dan Linmas|Malam tirakatan warga|satpol
W|layanan|Komunitas difabel|Jalan sehat ramah kursi roda|dinsos
W|sehat|Kader posyandu|Lomba balita sehat tingkat kota|dinkes
S|budaya|Himpunan alumni sekolah|Reuni akbar dan gunting pita|disbudpar
S|ekonomi|Pusat perbelanjaan|Pembukaan diskon akhir pekan|disdag
S|didik|Asosiasi pelajar|Pembukaan lomba debat antarsekolah|disdik
S|layanan|Organisasi pegawai|Pelantikan pengurus baru|bkpsdm
S|lalin|Klub mobil tua|Pelepasan konvoi wisata|dishub
S|sehat|Rumah sakit swasta|Peresmian ruang tunggu baru|dinkes
T|layanan|Panitia bimbingan teknis|Pelatihan aplikasi kearsipan|dispersip
T|hunian|Perencana kota|Paparan teknis tata bangunan|dpupr
T|sehat|Tim kebersihan kota|Sosialisasi pemilahan sampah rumah tangga|dlh
T|tertib|Tim siaga bencana|Gladi evakuasi gedung|bpbd
T|ekonomi|Pelaku usaha kecil|Klinik perizinan usaha|dpmptsp
D|sosial|Keluarga tokoh masyarakat|Takziah seorang guru senior|dinsos
D|budaya|Mantan pegawai kota|Resepsi pernikahan putrinya|setda
D|sosial|Keluarga petugas kebersihan|Khitanan anak petugas kebersihan|dlh
X|ekonomi|Perusahaan peserta tender|Makan malam di hotel, “tanpa agenda khusus”|inspektorat
X|layanan|Panitia tanpa alamat|Pemberian penghargaan, biaya pendaftaran ditanggung penerima|inspektorat
X|tertib|Pengusaha reklame|Peluncuran papan iklan yang izinnya belum terbit|satpol`.trim().split('\n').map(x => x.split('|'));
// [mutu 0-2, akibat] tiap pilihan menurut jenis undangan
const HASILUND = {
 N: {sendiri: [2, 'Keputusan penting diambil di ruangan itu, dan Anda ada di sana.'], doorprize: [1, 'Rapatnya serius. Setrika hadiahnya membuat semua orang bingung.'], wakilkan: [1, 'Wakil Anda mencatat dengan rapi, tetapi keputusannya ditunda menunggu Anda.'], disposisi: [1, 'Kepala dinas menjelaskan teknisnya. Kursi pimpinan tetap kosong.'], sumbang: [0, 'Karangan bunga Anda tiba di tengah rapat anggaran.'], tidak: [0, 'Nama Surakarta dipanggil dua kali, lalu dilewati.']},
 W: {sendiri: [2, 'Warga senang. Anda pulang membawa tiga keluhan dan satu nasi berkat.'], doorprize: [2, 'Sepeda jatuh ke tangan Bu RT. Tepuk tangannya terdengar sampai gang sebelah.'], wakilkan: [1, 'Wakil Anda disambut hangat. Warga menitip salam, dan titip jalan berlubang.'], disposisi: [1, 'Dinas datang membawa solusi, warga sebenarnya ingin bertemu Anda.'], sumbang: [1, 'Sumbangannya dipakai membeli kursi. Kursi Anda dibiarkan kosong.'], tidak: [0, 'Kue tumpengnya dipotong Pak RT sambil menghela napas.']},
 S: {sendiri: [1, 'Pitanya tergunting. Tiga pekerjaan di meja ikut tertunda.'], doorprize: [1, 'Acaranya meriah, dan panitia lain mulai mengirim undangan serupa.'], wakilkan: [2, 'Acara tetap berwibawa dan waktu Anda selamat.'], disposisi: [2, 'Dinas terkait hadir dan sekalian membuka layanan di lokasi.'], sumbang: [1, 'Karangan bunga Anda paling besar di pintu masuk.'], tidak: [0, 'Panitia menunggu kabar yang tidak pernah datang.']},
 T: {sendiri: [0, 'Anda duduk tiga jam mempelajari cara mengisi kolom F.'], doorprize: [0, 'Peserta lebih hafal hadiahnya daripada materinya.'], wakilkan: [1, 'Wakil Anda membuka acara, lalu pamit pada halaman kedua.'], disposisi: [2, 'Orang yang tepat duduk di kursi yang tepat.'], sumbang: [0, 'Panitia bimbingan teknis menerima karangan bunga. Semua orang bingung.'], tidak: [1, 'Acaranya tetap jalan. Panitia mencatat Anda sibuk.']},
 D: {sendiri: [2, 'Anda duduk sebentar di antara keluarga. Itu yang akan mereka ingat.'], doorprize: [0, 'Tidak ada yang meminta doorprize di acara seperti ini.'], wakilkan: [1, 'Wakil Anda menyampaikan salam dan doa dengan baik.'], disposisi: [0, 'Surat disposisi untuk datang ke acara keluarga terasa dingin.'], sumbang: [2, 'Karangan bunga dan sumbangan pribadi Anda tiba tepat waktu. Keluarga berterima kasih.'], tidak: [0, 'Keluarga mengira undangannya tidak sampai.']},
 X: {sendiri: [0, 'Foto Anda di acara itu beredar sebelum makanan penutup keluar.'], doorprize: [0, 'Sekarang Anda tampak seperti penyelenggaranya.'], wakilkan: [0, 'Wakil Anda pulang membawa bingkisan yang harus dilaporkan.'], disposisi: [1, 'Inspektorat menjawab undangannya. Panitia mendadak membatalkan acara.'], sumbang: [0, 'Sumbangan Anda tercatat sebagai dukungan resmi.'], tidak: [2, 'Keputusan tepat. Undangan itu memang bermasalah.']}};
// Doorprize dari dana operasional: [kunci, nama, harga dalam ratus ribu, tambahan kepercayaan]
const DOORPRIZE = [['payung', 'Payung dan mug', 5, 1], ['sembako', 'Sepuluh paket sembako', 12, 2], ['kipas', 'Kipas angin dan setrika', 18, 3], ['sepeda', 'Sepeda', 30, 5]];

/* Telaahan staf ahli dan tindak lanjut pengawasan Wakil Wali Kota: isi | pilihan | pilihan | pilihan | benar | alasan */
const bacaSoal = t => t.trim().split('\n').map(x => { const [q, a, b, c, i, s] = x.split('|'); return [q, [a, b, c], +i, s]; });
const TELAAH = bacaSoal(`
Wali Kota bertanya: tarif bus sekolah sebaiknya gratis atau tidak?|Hitung jumlah murid, biaya setahun, lalu beri dua pilihan beserta risikonya|Jawab gratis saja supaya populer|Tunggu kota lain mencoba|0|Telaahan yang baik memberi pilihan, biaya, dan risiko.
Dua dinas meminta lahan yang sama.|Dukung dinas yang lebih dulu bertanya|Bandingkan manfaat bagi warga dan kesesuaian tata ruang|Sarankan diundi|1|Dasarnya manfaat warga dan rencana tata ruang.
Usulan patung besar di simpang padat.|Sarankan memindahkan ke taman dan lengkapi kajian lalu lintas|Dukung karena menarik difoto|Tolak tanpa alasan tertulis|0|Beri jalan keluar disertai alasan.
Pendapatan parkir turun, dinas meminta kenaikan tarif.|Setujui kenaikan|Minta pemeriksaan setoran dan kebocoran lebih dulu|Usulkan hapus parkir|1|Penyebab turunnya harus diketahui sebelum tarif diubah.
Aturan jam malam pelajar diminta tetangga kota.|Salin aturannya|Uji dampaknya, dengarkan pelajar dan orang tua, lalu sesuaikan|Serahkan pada sekolah|1|Aturan kota lain belum tentu cocok.
Pabrik menawarkan taman gratis bertuliskan mereknya.|Terima, namanya juga gratis|Tolak semua bantuan swasta|Terima lewat perjanjian resmi dengan batas ukuran merek|2|Bantuan swasta boleh, asal aturannya jelas.
Survei menyebut warga puas 98 persen, respondennya pegawai kota.|Umumkan hasilnya|Sarankan survei ulang dengan responden warga|Simpan hasilnya|1|Responden harus mewakili warga.
Wali Kota ingin tahu mengapa angka pengangguran turun.|Pisahkan pengaruh program kota dari musim panen dan proyek|Tulis semua berkat program kota|Kirim tabel tanpa penjelasan|0|Telaahan menjelaskan sebab secara jujur.
Usulan memindahkan pasar demi jalan lebar.|Dukung agar cepat|Hitung nasib pedagang, jalur bus, dan biaya pindah|Tunda tanpa batas waktu|1|Dampak ekonomi pedagang harus dihitung.
Dinas mengusulkan lomba inovasi ke-7 tahun ini.|Dukung karena semangat|Sarankan menerapkan pemenang lomba sebelumnya dulu|Tambah hadiahnya|1|Inovasi berguna bila dipakai.`);
const AWASI = bacaSoal(`
Temuan: 14 laptop dinas tidak ditemukan.|Tutup temuan karena tahunnya sudah lewat|Minta dinas melacak, mengganti, atau memproses kerugian dengan tenggat|Beli laptop baru|1|Tindak lanjut harus memulihkan kerugian dan ada tenggatnya.
Temuan: honor dibayar dua kali kepada orang yang sama.|Tagih pengembalian ke kas daerah dan perbaiki daftar penerima|Maafkan karena jumlahnya kecil|Pindahkan bendaharanya diam-diam|0|Uang dikembalikan dan penyebabnya diperbaiki.
Camat menulis semua temuan “selesai” tanpa lampiran.|Terima laporannya|Minta bukti setiap temuan dan cek dua lokasi|Beri penghargaan|1|Status selesai harus terbukti.
Program gizi terpantau hanya di atas kertas.|Datangi posyandu acak bersama Inspektorat|Minta foto tambahan|Naikkan targetnya|0|Pemantauan langsung memperlihatkan keadaan sebenarnya.
Dinas meminta Anda menandatangani surat penghentian pejabat.|Tanda tangani|Teruskan ke Wali Kota karena itu wewenangnya|Minta Sekda menandatangani|1|Pemberhentian pejabat adalah wewenang Wali Kota.
Tiga dinas saling melempar tugas soal anak jalanan.|Kumpulkan ketiganya, bagi tugas, lalu laporkan ke Wali Kota|Pilih satu dinas untuk disalahkan|Biarkan sampai reda|0|Mengoordinasikan perangkat daerah adalah tugas wakil.
Kelurahan yang dipantau mendadak dicat sehari sebelum kunjungan.|Puji catnya|Lihat layanan dan bicara dengan warga tanpa pendamping|Batalkan kunjungan|1|Yang dipantau adalah layanannya.
Aplikasi pengaduan menunjukkan 0 aduan selama sebulan.|Laporkan sebagai keberhasilan|Coba kirim aduan sendiri|Hapus aplikasinya|1|Nol aduan bisa berarti aplikasinya rusak.
Temuan lama sudah tiga tahun tidak bergerak.|Buat rencana aksi, nama penanggung jawab, dan pantau tiap bulan|Tunggu pejabatnya pensiun|Tulis “dalam proses”|0|Temuan lama perlu penanggung jawab yang jelas.`);

/* Staf pribadi pimpinan: jabatan → [nama tugas, keterangan, kabar] */
const PRIBADI = {
 sespri: ['Sekretaris pribadi', 'Rapikan agenda', 'Dapat satu slot acara tambahan, atau stres turun 6', ['Agenda Anda dirapikan. Dua rapat ternyata membahas hal yang sama.', 'Sespri menemukan celah 40 menit yang selama ini bersembunyi.']],
 aspri: ['Asisten pribadi', 'Siapkan bahan', 'Masalah berikutnya langsung disertai hasil tinjauan', ['Bahan setebal dua halaman. Sebelumnya empat puluh.', 'Semua angka sudah diberi warna, dan warnanya masuk akal.']],
 tu: ['Staf tata usaha pimpinan', 'Tata surat masuk', 'Semua tenggat surat mundur sepekan', ['Surat-surat dijawab tanda terima dengan sopan. Semua bersedia menunggu.', 'Satu surat ternyata sudah tiga kali datang. Kini ia punya nomor.']],
 ajudan: ['Ajudan', 'Jaga jam istirahat', 'Stres turun 12', ['Ajudan berdiri di depan pintu. Tidak ada yang berani mengetuk.', 'Ajudan menyembunyikan ponsel Anda selama satu jam. Dunia tetap berputar.']]};
const SUSPRI = {pol: {sespri: 3, aspri: 3, tu: 2, ajudan: 2}, sekda: {sespri: 2, tu: 1, ajudan: 1}, ast: {sespri: 1, tu: 1}};
