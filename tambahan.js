// Pilihan jawaban tambahan, dibuat seperti kebiasaan kantor sehari-hari. Format: kalimat | mutu | akibat.
const TAMBAH = {
macetjoglo:`Minta relawan “pak ogah” membantu, asal mereka memakai rompi dan tidak memaksa|1|Lancar kalau mereka datang. Kalau hujan, simpang kembali macet.
Unggah imbauan “sabar ya Lur” lalu lanjut rapat|0|Komentarnya 400, antreannya tetap 400 meter.`,
parkirliar:`Tegur pengemudi satu per satu sambil jalan kaki dari ujung ke ujung|1|Ruas depan rapi, ruas belakang terisi lagi saat Anda berbalik.
Kempiskan ban semua kendaraan tanpa surat tugas|0|Salah satunya mobil bidan yang sedang menolong persalinan.`,
juruparkir:`Bayar selisihnya ke wisatawan itu lalu minta maaf atas nama kota|1|Wisatawannya luluh, wisatawan berikutnya tetap kena tarif yang sama.
Balas di kolom komentar bahwa parkir mahal itu wajar di tempat ramai|0|Balasan Anda jadi bahan parodi selama tiga hari.`,
bst:`Minta sopir berangkat lebih pagi tanpa mengubah jadwal resmi|1|Bus pertama tepat waktu, penumpang malah ketinggalan karena jadwalnya tidak diumumkan.
Sarankan pelajar naik ojek daring saja|0|“Uang jajan saya sepuluh ribu, Pak.”`,
pju:`Titip pesan di grup WA teknisi: “tolong dicek ya kalau sempat”|1|Dibaca 14 orang, dikerjakan dua hari kemudian.
Minta warga patungan beli lampu lalu fotonya diakui sebagai program dinas|0|Warga mengunggah bukti patungannya.`,
jalanlubang:`Tutup lubang dengan pasir dan taruh pot bunga supaya terlihat|1|Pengendara menghindar, pasirnya hanyut saat hujan berikutnya.
Jawab laporan dengan “itu jalan provinsi” tanpa mengecek statusnya|0|Ternyata jalan kota. Tangkapan layarnya beredar.`,
trotoar:`Kerjakan malam ini supaya selesai sebelum kunjungan tamu|1|Cepat selesai, tetapi garis pemandunya berakhir di depan tiang.
Letakkan pot besar di atas ubin yang pecah|0|Pengguna tongkat menabrak pot itu keesokan paginya.`,
cfd:`Bagikan nomor lapak lewat undian di grup WA pedagang|1|Pedagang tertib, tetapi jalur ambulans tetap belum ditentukan.
Datang siang saja setelah pedagang bubar, lalu lapor aman|0|Foto pagi harinya sudah lebih dulu ramai.`,
tpa:`Siram timbunan setiap sore agar tidak berasap|1|Asap berkurang, lindi bertambah.
Pasang pewangi dan pagar seng tinggi di sisi jalan|0|Baunya sekarang rasa jeruk busuk.`,
tps:`Ajak petugas lembur dan traktir sarapan|1|Bersih pagi ini, dua hari lagi meluber karena jadwalnya sama.
Tutup tumpukan dengan spanduk bekas acara|0|Spanduknya bertuliskan “Solo Bersih”. Fotonya viral.`,
sungaisampah:`Turun membersihkan sungai bersama komunitas setiap Minggu pagi|1|Sungai bersih tiap Minggu, kotor lagi tiap Rabu.
Buka pintu air supaya sampahnya terbawa ke hilir|0|Kabupaten sebelah menelepon sebelum Anda sampai kantor.`,
bakarsampah:`Siram apinya lalu tinggalkan nomor petugas kebersihan|1|Asap hilang. Besok ada yang membakar lagi karena truk belum datang.
Pura-pura tidak lihat karena yang membakar ketua RT|0|Bayi di sebelah rumahnya masuk IGD karena sesak.`,
limbahbatik:`Pinjam alat uji, lalu tempel hasilnya di balai kampung|1|Perajin jadi tahu, tetapi instalasi pengolahnya tetap rusak.
Beri tahu perajin jadwal pemeriksaan supaya bisa bersiap|0|Saat diperiksa airnya jernih, malamnya merah lagi.`,
pemulung:`Dengarkan keluhan mereka sambil makan siang bersama di lokasi|1|Mereka merasa dihargai, tetapi belum ada kepastian kerja.
Jawab “nanti ada programnya” tanpa tahu program apa|0|Mereka menagih setiap Senin.`,
kalijenes:`Buka rumah dinas untuk pengungsi sambil menunggu posko|1|Dua puluh orang tertampung, lansia di gang belakang belum terjangkau.
Datang, foto dengan sepatu bot, lalu kembali ke kantor|0|Sepatu bot Anda masih ada label harganya.`,
tanggul:`Minta warga menandai batas air dengan cat di tembok|1|Datanya berguna, tetapi temboknya tetap kebanjiran.
Katakan itu urusan pusat lalu tutup laporannya|0|Air datang tanpa bertanya itu kewenangan siapa.`,
drainase:`Tawarkan pemilik membongkar sendiri dan Anda bantu angkut puingnya|1|Pemilik setuju, tetapi menunda sampai habis Lebaran.
Minta dana “uang bongkar” langsung ke pemilik|0|Pungutan liar. Beliau merekam percakapannya.`,
pohon:`Panggil tukang tebang langganan kantor siang ini juga|1|Dahan rawan hilang, tetapi kabel telepon ikut putus.
Tempel tulisan “parkir di sini risiko ditanggung sendiri”|0|Pohonnya tumbang dan tulisannya ikut patah.`,
damkarhidran:`Isi tangki dari kolam renang terdekat dan catat lokasinya|1|Berguna malam itu, tetapi bukan sistem yang bisa diandalkan.
Cat ulang semua hidran supaya terlihat terawat|0|Merah mengilap, tetap kering.`,
edgj:`Beri makan dan tunggu bersama warga sampai petugas datang|1|Beliau tenang, tetapi petugas baru datang malam.
Rekam untuk konten “tolong viralkan”|0|Wajahnya tersebar dan keluarganya keberatan.`,
pgot:`Belikan makan dan ajak bercerita di pos terdekat|1|Anak itu mau bicara, tetapi besok ia kembali ke perempatan.
Beri uang lima puluh ribu supaya pindah perempatan|0|Besok datang empat anak lagi.`,
bansos:`Datangi sendiri dua rumah yang dilaporkan sepulang kantor|1|Anda tahu keadaannya, tetapi datanya belum berubah di sistem.
Minta penerima “berbagi” separuh ke tetangganya|0|Potongan bantuan itu dilaporkan sebagai pungli.`,
kdrt:`Beri nomor layanan pengaduan dan minta korban menelepon malam nanti|1|Nomornya benar, tetapi pelaku memegang ponsel korban.
Ceritakan kasusnya di grup RT supaya warga ikut mengawasi|0|Identitas korban terbongkar dan ia makin takut.`,
anakputus:`Titipkan ia bekerja di warung kenalan sampai tahun ajaran baru|1|Ada penghasilan, tetapi sekolahnya makin jauh.
Bilang “yang penting bisa baca tulis”|0|Ibunya menangis di depan ruang guru.`,
ppdb:`Buka meja aduan di halaman sekolah sampai sore|1|Orang tua lebih tenang, tetapi hasilnya belum dijelaskan.
Matikan ponsel sampai pengumuman selesai|0|Mereka datang ke rumah Anda.`,
bully:`Panggil kedua orang tua lalu minta anak-anak bersalaman|1|Difoto rapi. Di lorong sekolah ejekannya berlanjut.
Bilang itu cuma bercanda anak-anak|0|Korban berhenti masuk sekolah pekan berikutnya.`,
atapsd:`Pindahkan bangku ke sisi kelas yang tidak retak|1|Risikonya berkurang separuh. Atapnya tidak.
Minta guru tidak mengunggah foto atap itu|0|Fotonya tetap beredar, kali ini dengan suara guru.`,
dbd:`Bagikan bubuk pembasmi jentik lewat ketua RT|1|Sebagian dipakai, sebagian jadi pajangan di meja RT.
Salahkan warga yang suka menggantung baju|0|Warga menunjuk selokan di depan kantor Anda.`,
stunting:`Ajak kader memasak bersama ibu balita sebulan sekali|1|Resepnya bagus, tetapi balita yang berisiko belum diperiksa.
Bagikan mi instan satu dus per rumah|0|Kenyang sesaat, gizinya tidak bertambah.`,
antrean:`Bantu memanggil nomor antrean dan mengarahkan pasien|1|Hari ini rapi, besok kembali seperti semula.
Dahulukan kenalan yang menelepon lebih dulu|0|Seorang bapak bernomor 12 melihat semuanya.`,
rokok:`Ajak perokoknya mengobrol di luar area sambil menjelaskan aturan|1|Yang ini paham. Yang lain tidak ikut mengobrol.
Ikut merokok sebentar supaya akrab|0|Foto Anda di bawah tanda larangan sudah tersebar.`,
pklkota:`Makan di lapaknya sambil membicarakan jam jualan|1|Obrolannya hangat, sotonya enak, trotoarnya masih penuh.
Minta jatah makan gratis sebagai uang pengertian|0|Pedagang mencatat setiap piring yang Anda makan.`,
pasarsepi:`Ajak semua pegawai belanja di pasar setiap Jumat|1|Hari Jumat ramai, hari lain tetap sepi.
Pinjam pedagang dari pasar lain saat ada kunjungan pejabat|0|Pedagang aslinya membocorkan ke wartawan.`,
harga:`Belanja sendiri ke pasar untuk mencatat harga tiap pagi|1|Datanya akurat, harganya tetap tinggi.
Sarankan ibu-ibu menanam cabai sendiri dulu|0|“Masaknya sekarang, Pak. Panennya tiga bulan lagi.”`,
umkm:`Isikan formulirnya dari laptop kantor sampai selesai|1|Ibu itu terbantu. Di luar sudah ada delapan orang antre minta hal yang sama.
Suruh kembali Senin karena petugasnya sedang rapat|0|Ini Senin keempat beliau datang.`,
koperasi:`Temani anggota menemui pengurus untuk menanyakan catatan simpanan|1|Catatannya dibuka, uangnya belum kembali.
Sarankan anggota menagih ramai-ramai ke rumah ketua|0|Pintu rusak dan sekarang ada dua masalah.`,
modalumkm:`Pinjami perajin uang pribadi Anda untuk melunasi utang|1|Satu orang tertolong. Tetangganya juga menunggu giliran.
Jawab tagihan penagih utang dengan makian lewat ponsel perajin|0|Penagih menyebarkan foto perajin ke semua kontaknya.`,
phk:`Bagikan nomor kenalan HRD di pabrik lain|1|Tiga orang dipanggil wawancara, 117 lainnya masih menunggu.
Katakan rezeki sudah ada yang mengatur|0|Mereka setuju, lalu bertanya soal pesangon.`,
ijazah:`Telepon perusahaan dan minta baik-baik|1|Dijanjikan pekan depan. Sudah tiga pekan depan.
Sarankan pekerja mengambil sendiri dari laci bos|0|Pekerjanya kini dilaporkan mencuri.`,
pajak:`Makan di sana sambil mengingatkan pemiliknya pelan-pelan|1|Beliau berjanji membayar. Tagihannya tetap belum resmi.
Terima diskon tetap untuk pegawai kantor Anda|0|Diskon itu tercatat sebagai gratifikasi.`,
reklame:`Hubungi nomor yang tercetak di baliho|1|Pemasang iklan menyalahkan vendor, vendor tidak mengangkat telepon.
Turunkan dan simpan untuk alas acara kantor|0|Pemiliknya melihat balihonya jadi alas tikar.`,
miras:`Ajak tokoh kampung menasihati pemilik warung|1|Tutup seminggu, lalu pindah ke pintu belakang.
Pesan satu botol untuk memastikan isinya|0|Bukti itu habis sebelum sampai kantor.`,
bising:`Duduk di kafe itu sampai jam sepuluh untuk mengawasi|1|Selama Anda di sana volumenya sopan.
Balas dengan memutar pengeras suara yang lebih besar|0|Sekarang satu kampung tidak bisa tidur.`,
demo:`Kirim air minum dan sediakan toilet untuk peserta aksi|1|Suasana mencair, tuntutannya belum dijawab.
Ajukan cuti mendadak hari itu|0|Spanduk bertuliskan nama Anda dibentangkan di gerbang.`,
ormas:`Ajak pemuda kedua pihak main futsal bersama|1|Skornya imbang, sumber masalahnya belum dibicarakan.
Sampaikan ke satu pihak bahwa pihak lain yang mulai duluan|0|Kalimat Anda dikutip oleh kedua pihak.`,
bantaran:`Bantu warga mengepak barang setiap air mulai naik|1|Barang selamat musim ini. Rumahnya tetap di sana.
Jual kaveling bantaran lain sebagai gantinya|0|Sekarang ada dua permukiman rawan.`,
kumuh:`Sedot tangki septik semua rumah bulan ini|1|Lega tiga bulan, lalu penuh lagi.
Tutup saluran bau dengan tripleks|0|Triplek jebol saat anak-anak berlari di atasnya.`,
rtlh:`Pasang terpal dan jemput beliau untuk menginap di balai RW|1|Aman malam ini, rumahnya belum berubah.
Beri amplop lalu foto serah terimanya|0|Atapnya roboh dua hari kemudian. Amplopnya masih di dalam.`,
sengketa:`Minum teh dengan pihak lain untuk mencari jalan tengah|1|Hubungan membaik, status tanahnya tetap gantung.
Cabut patok mereka diam-diam malam hari|0|Kamera toko seberang merekam semuanya.`,
ktp:`Catat nomor warga dan kabari sendiri saat kartunya jadi|1|Warga ini senang. Buku catatan Anda sudah 200 nama.
Jawab “blangko habis” tanpa mengecek gudang|0|Blangkonya ada 500 lembar di lemari sebelah.`,
lansiaktp:`Gendong beliau naik ke lantai dua ruang rekam|1|Terekam juga, tetapi beliau malu dan kesakitan.
Pakai foto lama dan sidik jari anaknya|0|Data palsu itu ketahuan saat beliau mengambil bantuan.`,
hoaks:`Balas satu per satu di grup WA keluarga dan RT|1|Dua belas grup paham. Tautannya sudah di 300 grup.
Klik tautannya untuk melihat isinya|0|Nomor Anda ikut mengirim tautan itu ke semua kontak.`,
aplikasi:`Buka kanal aduan lewat WA pribadi sementara|1|Aduan masuk lagi, ponsel Anda berbunyi sampai subuh.
Balas ulasan bintang satu dengan “sinyal Anda mungkin jelek”|0|Bintangnya turun dari dua menjadi satu koma dua.`,
arsip:`Foto semua lembar dengan ponsel sebelum rusak total|1|Isinya selamat sebagian, urutannya kacau.
Setrika lembar yang basah supaya cepat kering|0|Tintanya menempel di setrika.`,
cagar:`Ajak pemiliknya melihat bangunan lama yang berhasil jadi kafe|1|Pemiliknya tertarik, tukangnya tetap datang besok pagi.
Minta satu daun pintu antik sebagai kenang-kenangan|0|Pintu itu kini jadi barang bukti.`,
festival:`Telepon kedua panitia dan minta salah satu mengalah|1|Dua-duanya menunggu yang lain mengalah.
Beri kedua panitia izin lalu lihat nanti di lapangan|0|Gamelan dan dangdut bertemu di satu perempatan.`,
wisata:`Ajak pembuat konten makan gratis keliling kuliner|1|Videonya bagus, yang datang tetap pulang sore.
Tutup jalan keluar kota supaya tamu menginap|0|Tamunya menginap di mobil sambil menulis ulasan.`,
gor:`Ikut main dan ajak pemain merapikan setelah selesai|1|Lapangan bersih kalau Anda ikut main.
Sewakan lapangan untuk parkir truk|0|Gawangnya sekarang di bawah ban truk.`,
literasi:`Bawa kopi dan camilan supaya pengunjung betah|1|Ramai, tetapi yang dibaca hanya kata sandi Wi-Fi.
Isi buku tamu sendiri dengan nama warga|0|Ada nama warga yang sudah pindah tiga tahun lalu.`,
rabies:`Beri tanda pita merah pada ternak yang lesu|1|Pembeli jadi waspada, penularannya jalan terus.
Beri minuman penambah tenaga supaya terlihat segar|0|Ternaknya ambruk di depan pembeli.`,
keamananpangan:`Beli semua kerupuk merah hari itu dan simpan sebagai contoh|1|Hari itu aman, besok datang kiriman baru.
Cicipi sedikit lalu nyatakan aman karena rasanya enak|0|Lidah Anda merah sampai sore dan bukan karena sirup.`,
rpjmd:`Telepon ketua RW yang usulannya hilang untuk minta maaf|1|Beliau memaafkan, usulannya tetap tidak terlihat.
Salahkan admin aplikasi di depan forum|0|Adminnya duduk di baris kedua.`,
riset:`Pajang piala inovasi di lobi supaya memotivasi|1|Lobinya berkilau, aplikasinya tetap tidak bisa dibuka.
Ganti nama inovasi lama lalu daftarkan lagi|0|Jurinya orang yang sama dengan tahun lalu.`,
mutasiasn:`Ajak mahasiswa magang membantu di loket|1|Loket terisi, tetapi berkas resminya tetap menumpuk.
Minta pegawai yang ada datang jam lima pagi tanpa lembur|0|Pekan kedua, tiga orang sakit.`,
gratifikasi:`Tegur petugasnya saat apel tanpa menyebut nama|1|Semua menunduk, termasuk yang tidak bersalah.
Cari tahu siapa yang merekam|0|Pelapor merasa diburu dan pergi ke media.`,
rapatdprd:`Antar dokumennya sendiri ke meja setiap anggota malam ini|1|Niatnya dihargai. Tebalnya tetap 300 halaman.
Sebut dewan tidak mau membaca|0|Rapat berikutnya khusus membahas ucapan Anda.`,
protokol:`Minta salah satu panitia memundurkan acara satu jam|1|Berhasil, tetapi 200 tamu menunggu sambil mengipas.
Hadir lewat panggilan video dari mobil|0|Sinyalnya hilang tepat saat gong dibunyikan.`,
hukum:`Tanya pendapat rekan bagian hukum sambil makan siang|1|Pendapatnya bagus, tetapi tidak ada catatan resmi.
Gabungkan kedua naskah dengan salin tempel|0|Pasal 7 membatalkan Pasal 4 di rancangan yang sama.`,
lurahwarga:`Gantikan sendiri petugas loket sampai pukul 15.30|1|Hari ini warga terlayani, jadwalnya tetap bolong.
Pasang tulisan “petugas sedang salat” sepanjang sore|0|Warga menghitung: salatnya dua jam.`,
tetangga:`Ajak keduanya makan bakso dan bicara santai|1|Baksonya habis, pagarnya masih di tempat.
Sarankan yang kalah membuat pagar tandingan|0|Gangnya sekarang tinggal 40 sentimeter.`,
lkjip:`Lembur sendirian semalaman menyatukan angkanya|1|Selesai pukul tiga pagi dengan dua tabel tertukar.
Salin laporan dinas lain dan ganti nama dinasnya|0|Di halaman 12 masih tertulis “populasi sapi perah”.`,
ppid:`Minta ia datang lagi setelah pimpinan pulang dinas luar|1|Dijawab juga, tetapi lewat tenggat skripsinya.
Kirim seluruh isi folder lewat tautan tanpa memeriksa|0|Di dalamnya ada data pribadi 600 warga.`,
pengadaan:`Taruh di meja resepsionis dengan tulisan “salah kirim”|1|Tidak Anda ambil, tetapi tidak ada laporan resminya.
Bawa pulang satu saja karena mubazir|0|Kamera lobi merekam Anda memilih yang paling besar.`,
disiplin:`Bagi pekerjaannya ke tiga rekan sampai ia kembali|1|Pekerjaan jalan, tetapi izinnya tetap tidak tercatat.
Bahas masalah keluarganya di grup kantor|0|Ia membaca semuanya dari ruang tunggu rumah sakit.`,
domisili:`Beri konsep surat tanpa tanda tangan dulu|1|Panitia beasiswa memberi waktu sampai besok, lumayan.
Minta uang rokok supaya suratnya didahulukan|0|Percakapannya direkam. Anda dipanggil Inspektorat.`,
kos:`Titip formulir kosong ke penjaga kos|1|Yang kembali 11 dari 20, tiga di antaranya bernama “Cahyo”.
Terima satu kamar gratis dari pemilik kos|0|Kamar itu jadi barang bukti nomor satu.`,
ronda:`Ikut ronda malam ini dan bawa kopi untuk warga|1|Sepuluh orang datang. Besok malam tinggal dua.
Sebarkan foto orang asing yang lewat sebagai pencuri|0|Itu tukang nasi goreng langganan kampung sebelah.`,
pilihrw:`Temui kedua calon di rumah masing-masing malam ini|1|Emosi turun, hitungannya tetap belum jelas.
Usulkan keduanya jadi ketua RW bergantian tiap bulan|0|Bulan pertama sudah ada dua stempel.`,
musren:`Undi usulan supaya terasa adil|1|Semua tertawa, tetapi jalan rusak kalah oleh pengadaan tenda.
Iyakan semua usulan supaya rapat cepat selesai|0|Tahun depan mereka datang membawa rekaman rapatnya.`,
gotgang:`Bersihkan bagian depan kantor RW dulu|1|Di situ lancar, di ujung gang masih menggenang.
Bilang itu air rob|0|Kota ini 100 kilometer dari laut.`,
lampugang:`Beli bohlam sendiri di toko sebelah dan pasang sore ini|1|Terang tiga hari, lalu putus karena kabelnya yang rusak.
Balas pesan warga dengan “siap, meluncur” tanpa ke mana-mana|0|Warga menghitung hari sejak Anda meluncur.`,
banksampah:`Simpan sampah terpilah di garasi kelurahan dulu|1|Tempatnya cukup dua pekan, setelah itu tikus ikut menabung.
Pakai saldo tabungan warga untuk konsumsi rapat|0|Buku tabungannya dicek ibu-ibu dan selisihnya terlihat.`,
kader:`Bantu menimbang sendiri sampai antrean habis|1|Bulan ini selesai, bulan depan kadernya masih tiga.
Wajibkan setiap RT mengirim satu orang atau didenda|0|Yang datang bapak-bapak yang tidak tahu apa-apa.`,
karangtaruna:`Traktir mereka di angkringan dan ajak bikin grup WA|1|Grupnya ramai stiker, kegiatannya belum ada.
Pilih keponakan Anda jadi ketua supaya cepat|0|Grupnya bubar dalam satu malam.`,
lansiajanda:`Masukkan namanya ke daftar sembako kelurahan bulan ini|1|Dapur terisi sebulan, bulan berikutnya belum pasti.
Minta beliau mengurus sendiri lewat aplikasi|0|Beliau tidak punya ponsel.`,
pelatihan:`Sebar undangan lewat grup arisan dan pengajian|1|Kursi terisi setengah, jamnya masih bentrok dengan jemput anak.
Foto dari sudut yang membuat ruangan tampak penuh|0|Panitia yang sama terlihat duduk di tiga foto.`,
kaskel:`Lembur bersama bendahara mencocokkan catatan sampai malam|1|Satu nota ketemu, satu lagi masih hilang.
Pindahkan selisihnya ke pos “lain-lain”|0|Pemeriksa selalu membuka pos “lain-lain” lebih dulu.`,
asetkel:`Tanya penjaga kelurahan yang paling lama bekerja|1|Beliau ingat tiga peminjam, sisanya lupa.
Pinjam lima kursi roda puskesmas saat pemeriksaan|0|Stiker puskesmasnya lupa dilepas.`,
arsipkel:`Bawa pulang sebagian surat untuk dikerjakan malam hari|1|Tumpukan turun, tetapi satu surat ketinggalan di rumah.
Beri nomor asal urut tanpa membaca isinya|0|Surat panggilan sidang bernomor sama dengan undangan senam.`};
const urai3 = t => t.split('\n').map(b => { const [a, m, k] = b.split('|'); return [a, +m, k]; });
for (const k of KASUS) if (TAMBAH[k.id]) k.a.push(...urai3(TAMBAH[k.id]));

// Tambahan untuk sidak dan tantangan warga
const TSIDAK = {loket:`Layani sendiri antrean sambil menelepon kepala unit|1|Warga terlayani, tetapi jadwal piketnya belum dibenahi.`, takaran:`Beli satu kilo cabai lalu timbang ulang di depan pedagang|1|Pedagang malu dan membetulkan timbangannya hari itu.`, jajanan:`Borong dagangannya supaya tidak dimakan murid|1|Hari itu aman. Besok kiriman baru datang.`, proyek:`Foto, unggah ke status, tunggu dinas terkait melihat|1|Dinasnya melihat, tetapi laporan resminya tidak ada.`, karcis:`Bayar sesuai tarif resmi dan minta karcisnya|1|Anda dapat karcis. Mobil di belakang Anda tidak.`, kafe:`Pesan minum dan tunggu sampai mereka tutup sendiri|0|Tagihan Anda diunggah: “tim sidak ikut nongkrong”.`, limbah:`Tanya karyawannya sambil pura-pura mau melamar kerja|1|Informasinya lengkap, tetapi tidak bisa dipakai sebagai bukti.`, singgah:`Beli obat yang habis dengan uang pribadi|1|Dua penghuni tertolong malam itu, kamarnya tetap sesak.`, pungutan:`Umumkan di grup orang tua agar tidak membayar|1|Pungutan berhenti sementara, uang yang masuk belum kembali.`, resto:`Hitung sendiri nota malam itu sampai tutup|1|Ada data satu malam, belum cukup untuk menagih setahun.`, apar:`Matikan listrik lantai itu supaya orang keluar|0|Pengunjung panik di tangga yang penuh kardus.`, rusun:`Tempel stiker “sedang diperiksa” di lima pintu|1|Penyewa gelap gelisah, tetapi unitnya belum kembali.`, cagarsidak:`Bawa jendelanya ke kantor supaya aman|0|Tanpa berita acara, Anda malah dituduh mengambilnya.`};
for (const s of SIDAK) if (TSIDAK[s.id]) s.a.push(...urai3(TSIDAK[s.id]));
const TT = {komplain:[[`Ambilkan air minum dan ajak pindah ke ruang yang lebih tenang|2|Beliau minum, menarik napas, lalu menunjukkan berkasnya.
Sambil mendengarkan, balas pesan di ponsel sebentar|0|“Saya bicara dengan orang atau dengan tembok?”`, `Sapa dengan bahasa Jawa halus dan tanyakan kabar keluarganya|1|Nadanya turun sedikit, tetapi beliau ingin jawaban.
Bilang “Bapak Ibu salah loket”|0|Itu loket kelima hari ini.`],[`Telepon petugas terkait di depan beliau dengan pengeras suara|1|Petugasnya menjawab, sayangnya sambil menguap.
Katakan “sistemnya memang begitu”|0|“Sistem itu yang membuat siapa?”`, `Gambar alur berkasnya di kertas dan tandai posisinya sekarang|2|Beliau memfoto gambar itu untuk tetangganya.
Minta beliau menulis keluhan di kotak saran|0|Kotak sarannya terkunci sejak tahun lalu.`],[`Antar sampai parkiran dan simpan nomor teleponnya|1|Hangat, tetapi beliau tetap bertanya kapan selesainya.
Foto bersama untuk laporan kinerja|0|Beliau menolak dan menutup lensa kamera.`]],
viral:[[`Hubungi pengunggah lewat pesan pribadi dan tanyakan lokasinya|2|Ia kaget dibalas orang sungguhan, lalu mengirim titik lokasi.
Balas cepat dengan emoji api|0|Dikira Anda ikut mengejek.`],[`Buat video penjelasan 40 detik dengan bahasa sehari-hari|2|Ditonton sampai habis dan dibagikan ibu-ibu.
Minta rekan kantor membanjiri komentar positif|0|Semua komentarnya diawali “Sangat menginspirasi, Pak”.`, `Ajak pemilik akun gosip lokal minum kopi|1|Ia melunak, tetapi unggahannya tetap ada.
Bagikan ulang prestasi tahun lalu|0|Tahun lalu jalannya juga sudah rusak.`],[`Sematkan daftar pekerjaan dengan tanda selesai dan belum|2|Warga ikut mencentang dan mengingatkan.
Matikan kolom komentar|0|Mereka pindah berkomentar di foto keluarga Anda.`]],
demo:[[`Siapkan air minum, toilet, dan petugas kesehatan|2|Orator menyempatkan berterima kasih lewat pengeras suara.
Nyalakan musik keras dari halaman kantor|0|Massa malah bernyanyi lebih keras.`],[`Duduk lesehan di aspal bersama perwakilan aksi|2|Fotonya jadi berita baik dan obrolannya jadi panjang.
Tawarkan nasi kotak supaya cepat bubar|0|Nasi kotaknya ditumpuk di depan gerbang sebagai simbol.`, `Dengarkan orasi sampai selesai sambil mencatat|1|Mereka menghargai catatan Anda, tetapi menunggu jawaban.
Selfie dari balkon|0|Kamera wartawan lebih panjang dari ponsel Anda.`],[`Bacakan tuntutan satu per satu dan jawab mana yang di luar kewenangan|2|Tidak semua senang, tetapi semua paham.
Janji bertemu pekan depan tanpa menyebut hari|1|Pekan depan mereka datang setiap hari.`]],
interpelasi:[[`Datang lebih awal dan menyapa pimpinan setiap fraksi|1|Suasana cair, materinya tetap harus kuat.
Bacakan pantun pembuka yang panjang|0|Waktu bicara Anda habis di bait keempat.`],[`Tampilkan data sebelum dan sesudah dalam satu halaman|2|Pertanyaannya jadi lebih tajam dan lebih adil.
Lempar pertanyaan ke kepala dinas|1|Kepala dinasnya melempar ke sekretarisnya.`],[`Undang komisi meninjau lapangan bulan depan|2|Peninjauan dijadwalkan dan catatannya terbuka untuk warga.
Sampaikan bahwa semua sudah sesuai prosedur|0|“Justru prosedurnya yang kami tanyakan.”`]]};
for (const j in TT) TT[j].forEach((b, i) => b.forEach((t, n) => TANTANG[j].l[i][n]?.push(...urai3(t))));
const TBALAS = [`Kirim lokasi dan jam petugas akan datang, lalu minta ia ikut melihat|2|Eh, beneran datang. Tak bikinin teh sekalian.
Lah, situ sendiri buang sampahnya di mana?|0|Admin kok ngajak ribut. Tangkap layar, Gaes.`, `Beri nomor aduan dan nama petugas yang memegangnya|2|Ada namanya. Kalau molor tinggal tak cari.
Stiker kucing minta maaf|1|Lucu sih. Jalannya masih rusak.`, `Ajak ngobrol di angkringan bareng tim lapangan Sabtu malam|2|Siap, tapi sate ususnya admin yang bayar.
Sudah sesuai SOP ya, Kak|0|SOP itu Suka-suka Orang Pemerintah?`];
BALASAN.forEach((b, i) => b.push(...urai3(TBALAS[i])));

// Koordinasi lanjutan: cara menuntaskan masalah yang baru selesai sebagian.
const KANAL = [['Rapat teknis di lokasi bersama petugas lapangan tiap dinas',2,'Masalahnya dilihat bersama. Pembagian kerja selesai dalam 40 menit.'],['Surat resmi berisi tugas, tenggat, dan nama penanggung jawab',2,'Suratnya dibalas dengan jadwal. Dua dinas mulai bekerja hari itu.'],['Telepon kepala bidangnya langsung',1,'Beliau sanggup, tetapi stafnya belum mendapat perintah.'],['Buat grup WA baru bernama “Koordinasi Final Fix 2”',1,'Anggotanya 34 orang. Yang menjawab “siap” 33 orang, yang bekerja satu.'],['Titip pesan lewat staf yang kebetulan bertemu di kantin',0,'Pesannya sampai sebagai “katanya disuruh cepat”.'],['Tembuskan surat keluhan ke pimpinan supaya mereka takut',0,'Mereka bekerja, tetapi sekarang enggan membantu Anda.'],['Tunggu saja, nanti juga beres',0,'Tidak beres.']];

// Adu mulut. S = sikap lawan; J = jurus Anda: [nama, {sikap: [emosi lawan turun, wibawa Anda turun]}, ucapan].
const SIKAP = {ngegas:['menggebrak meja','“Dinas saya tidak pernah salah! Anda yang lambat!”'], sindir:['menyindir','“Oh, ini to yang katanya rajin. Rajin hadir di foto.”'], data:['membawa data','“Ini lembar disposisinya. Tanggal tiga. Sekarang tanggal berapa?”'], diam:['diam sambil menatap','“…” Beliau mengaduk kopi pelan sekali.']};
const JURUS = {data:['Keluarkan data dan notulen',{ngegas:[32,8],sindir:[24,10],data:[14,14],diam:[16,5]},'Anda membuka map biru. Halaman tiga sudah ditandai stabilo.'], humor:['Lempar guyonan',{ngegas:[24,8],sindir:[24,6],data:[8,14],diam:[26,4]},'“Sabar, Pak, Bu. Yang naik cukup harga cabai.”'], sindir:['Sindir halus ala Solo',{ngegas:[12,22],sindir:[18,14],data:[6,26],diam:[22,8]},'“Nggih, matur nuwun. Kami belajar banyak dari keterlambatan panjenengan.”'], gebrak:['Gebrak meja balik',{ngegas:[16,24],sindir:[24,12],data:[4,32],diam:[8,22]},'Meja bergoyang. Staples jatuh. Semua orang di lorong berhenti berjalan.']};
const LAWAN = [['Rekan satu ruangan','Ia memakai mug kesayangan Anda dan mengembalikannya tanpa dicuci.'],['Pegawai dinas lain','Ia mengembalikan surat Anda tiga kali karena margin.'],['Warganet yang mengajak kopdar','Akunnya galak. Orangnya datang membawa ibunya.'],['Rekanan proyek','Ia menelepon Anda 17 kali saat jam tidur.'],['Panitia lomba tujuh belasan','Ia mencoret nama Anda dari tim tarik tambang.'],['Senior yang suka menyuruh','“Kamu kan masih muda,” katanya, sambil menyerahkan pekerjaannya.']];
const WEDANGAN = ['Obrolannya dari harga cabai sampai mutasi. Tahu-tahu masalah berkas ikut selesai.','Penjual wedangannya ternyata tahu semua gosip kantor.','Anda tertawa sampai lupa ada laporan. Besok saja.','Rekan dari dinas lain ikut duduk. Nomor teleponnya sekarang tersimpan.','Hujan turun, semua berteduh, dan rapat paling jujur pekan ini terjadi di bawah terpal.'];

// Pekerjaan harian staf. [isi, jawaban benar, alasan]
const BERKAS = [['Permohonan surat pengantar. Lampiran: KTP, KK, pengantar RT/RW bertanggal pekan ini.',1,'Semua syarat ada dan masih berlaku.'],['Permohonan keterangan usaha. Lampiran: KTP pemohon, foto warung. Alamat warung belum ditulis.',0,'Alamat usaha wajib ada agar bisa diperiksa.'],['Permohonan bantuan sosial. Nama di KTP “Sutarmi”, di KK “Sutarni”.',0,'Nama harus sama. Arahkan membetulkan data dulu.'],['Keterangan domisili. Pengantar RT bertanggal delapan bulan lalu.',0,'Pengantar sudah terlalu lama, minta yang baru.'],['Permohonan pinjam aula. Lampiran: surat kegiatan, KTP penanggung jawab, jadwal, nomor telepon.',1,'Data kegiatan dan penanggung jawab jelas.'],['Keterangan tidak mampu. Lampiran: KTP, KK, pengantar RT/RW, foto rumah.',1,'Lengkap dan siap diperiksa di lapangan.'],['Izin kegiatan kampung. Tanda tangan ketua RT masih kosong.',0,'Tanpa tanda tangan, pengantar belum sah.'],['Permohonan data untuk skripsi. Lampiran: surat kampus, KTM, daftar data yang diminta.',1,'Tujuan dan data yang diminta jelas.'],['Laporan kehilangan aset kantor. Barang ditulis “itu yang biasa”.',0,'Nama dan nomor barang harus jelas.'],['Usulan perbaikan talut. Lampiran: foto, ukuran, lokasi, daftar warga terdampak.',1,'Usulan siap diteruskan.']];
const SURATIN = [['Undangan rapat koordinasi banjir, besok pukul 08.00.',0,'Waktunya besok, langsung naikkan ke atasan.'],['Brosur penawaran seragam olahraga dari toko.',2,'Bukan urusan dinas. Cukup diarsipkan.'],['Permintaan data triwulan, tenggat dua pekan lagi.',1,'Masih ada waktu, masukkan antrean kerja.'],['Laporan warga: kabel terkelupas di dekat sekolah.',0,'Menyangkut keselamatan, harus segera.'],['Tembusan surat dinas lain untuk diketahui.',2,'Hanya untuk diketahui.'],['Permohonan kunjungan kerja bulan depan.',1,'Perlu dijadwalkan, tidak mendesak.'],['Surat panggilan pemeriksaan dengan tenggat besok.',0,'Terlambat menjawab berakibat serius.'],['Usulan kebutuhan alat tulis kantor semester depan.',1,'Kerjakan sesuai jadwal.'],['Kartu ucapan ulang tahun kota.',2,'Simpan sebagai arsip.']];
// Konsep dari bawahan yang menunggu keputusan pejabat. [judul, isi, layak, alasan]
const PARAF = [['Nota dinas perjalanan','Perjalanan dinas tiga orang selama dua hari untuk rapat yang juga tersedia secara daring.',0,'Pilih yang lebih hemat, karena rapatnya bisa daring.'],['Surat jawaban aduan','Jawaban memuat hasil pemeriksaan, tindakan, dan tanggal penyelesaian.',1,'Jawabannya jelas dan dapat ditagih.'],['Daftar penerima bantuan','Tiga nama memiliki alamat yang sama dengan rumah penyusun daftar.',0,'Ada benturan kepentingan, data harus diperiksa ulang.'],['Undangan rapat warga','Tanggal, tempat, agenda, dan narahubung lengkap.',1,'Siap dikirim.'],['Rencana belanja kursi','Harga kursi Rp4,8 juta per buah, harga pasar sekitar Rp900 ribu.',0,'Harganya tidak wajar.'],['Jadwal piket pelayanan','Semua loket terisi, termasuk saat istirahat siang.',1,'Pelayanan tidak terputus.'],['Laporan kegiatan','Tertulis 200 peserta, daftar hadir berisi 61 tanda tangan.',0,'Angka laporan tidak sesuai bukti.'],['Cuti staf','Diajukan dua pekan sebelumnya dan sudah ada pengganti.',1,'Haknya terpenuhi dan pekerjaan aman.'],['Surat edaran iuran','Meminta iuran sukarela “minimal Rp50 ribu”.',0,'Sukarela tidak memakai batas minimal.'],['Usulan penghargaan','Petugas yang menuntaskan 40 aduan, disertai data.',1,'Prestasinya terbukti.'],['Pembayaran pekerjaan','Pekerjaan baru selesai 60 persen, tagihannya 100 persen.',0,'Pembayaran harus sesuai kemajuan pekerjaan.'],['Unggahan media sosial','Foto kegiatan dengan wajah anak penerima bantuan terlihat jelas.',0,'Wajah anak harus dilindungi.'],['Rencana kerja bakti','Lokasi, alat, pembagian tugas, dan pengangkutan sampah sudah diatur.',1,'Rencananya lengkap.'],['Berita acara serah terima','Nomor barang cocok dan ditandatangani kedua pihak.',1,'Dokumen sah.']];
// Usulan warga dalam rembuk dana kelurahan. [usulan, biaya juta, manfaat, bidang]
const REMBUK = [['Perbaikan saluran di gang belakang',45,9,'banjir'],['Lampu jalan di jalur sekolah',25,7,'tertib'],['Alat posyandu dan timbangan',15,6,'sehat'],['Gapura baru dengan ukiran',50,3,'budaya'],['Gerobak dan tong sampah pilah',20,6,'sampah'],['Pelatihan jahit untuk ibu-ibu',18,4,'ekonomi'],['Pagar taman bermain',22,4,'hunian'],['Seragam panitia tujuh belasan',12,1,'budaya'],['Pegangan tangga lansia di balai RW',8,4,'sosial'],['Pojok baca anak',14,4,'didik']];
const LIBUR = ['Ponsel dimatikan. Grup kantor tetap berjalan tanpa Anda, ternyata bisa.','Anda tidur siang untuk pertama kali sejak pelantikan.','Anda ke Tawangmangu dan hanya sekali membuka surel.'];
