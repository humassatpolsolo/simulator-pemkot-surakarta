// Bank soal uji kompetensi. Setiap baris: tag|pertanyaan|jawaban tepat|salah|salah. Urutan pilihan diacak di permainan.
// Tag: u umum, m manajerial, k sosial kultural, h hitungan, 1-5 jenjang tujuan, atau kode perangkat daerah (kec untuk kecamatan).
// Tambah soal baru di belakang supaya simpanan pemain tetap cocok.
const UKOM = `
u|Nilai dasar ASN disingkat BerAKHLAK. Huruf A yang pertama berarti…|Akuntabel|Aktif|Ambisius
u|Slogan yang menyatukan ASN seluruh Indonesia adalah…|Bangga Melayani Bangsa|Kerja, Kerja, Pulang|Siap Komandan
u|ASN terdiri atas pegawai negeri sipil dan…|Pegawai pemerintah dengan perjanjian kerja|Pegawai rekanan pemerintah|Relawan kelurahan
u|Undang-undang yang kini mengatur ASN adalah…|UU 20 Tahun 2023|UU 5 Tahun 1960|UU 6 Tahun 2014
u|Disiplin PNS diatur dalam…|PP 94 Tahun 2021|Perda 5 Tahun 2025|Keputusan ketua RT
u|Seorang rekan mengajak ASN memakai rompi partai saat kampanye. Jawaban yang tepat…|Menolak karena ASN wajib netral|Boleh asal di luar jam kerja|Boleh asal rompinya dibalik
u|Menekan tombol suka di akun calon kepala daerah bagi ASN termasuk…|Perbuatan yang bisa dinilai tidak netral|Hak istimewa pejabat|Bagian dari pelayanan publik
u|Gratifikasi yang dianggap suap dilaporkan ke KPK paling lambat…|30 hari kerja sejak diterima|Satu tahun sejak diterima|Setelah barangnya habis
u|Hasil penilaian kinerja ASN terbaik berpredikat…|Sangat Baik|Luar Biasa Hebat|Baik Sekali Sekali
u|Naskah dinas berisi perintah tindak lanjut dari pimpinan pada lembar surat disebut…|Disposisi|Resensi|Kuitansi
u|Rencana pembangunan lima tahunan daerah disebut…|RPJMD|RKPD|Renja
u|Rencana kerja tahunan pemerintah daerah disebut…|RKPD|RPJPD|RTRW
u|Musyawarah warga yang menjaring usulan pembangunan setiap tahun disebut…|Musrenbang|Halalbihalal|Rapat paripurna
u|Peraturan daerah dibentuk oleh…|DPRD bersama kepala daerah|Kepala dinas sendiri|Forum camat
u|Peraturan yang ditetapkan sendiri oleh Wali Kota disebut…|Peraturan wali kota|Peraturan pemerintah|Peraturan menteri
u|Warga mengadu lewat kanal nasional SP4N-LAPOR!. Tugas dinas adalah…|Menindaklanjuti dan menjawabnya|Mencari alamat rumah pelapor|Menunggu laporan kedua
u|Data pribadi warga pada berkas layanan harus…|Dijaga dan dipakai sesuai keperluannya|Dibagikan di grup kantor|Dijadikan kertas bungkus
u|Standar layanan memuat syarat, waktu, dan biaya. Dokumen itu disebut…|Standar pelayanan|Surat jalan|Berita acara
u|Lembaga negara yang mengawasi pelayanan publik adalah…|Ombudsman|Mahkamah Agung|Lembaga sensor
u|Laporan keuangan pemerintah daerah diperiksa dari luar oleh…|BPK|Bappeda|Kelurahan
m|Tiga tugas mendesak datang bersamaan. Langkah pertama Anda…|Mengurutkan menurut dampak dan tenggat|Mengerjakan yang paling disukai|Menunggu salah satunya batal
m|Bawahan terbaik Anda mulai sering diam. Sebaiknya Anda…|Mengajaknya bicara empat mata|Menambah tugasnya|Mengumumkan namanya saat apel
m|Rapat dua jam belum menghasilkan apa pun. Anda…|Merangkum pilihan dan meminta keputusan|Menambah konsumsi|Menjadwalkan rapat tentang rapat
m|Data dua bidang berbeda untuk angka yang sama. Anda…|Mencocokkan sumbernya sebelum dipakai|Memakai yang paling bagus|Mengambil rata-ratanya
m|Program gagal mencapai target. Laporan Anda berisi…|Penyebab, pelajaran, dan rencana perbaikan|Foto kegiatan sebanyak mungkin|Nama orang yang disalahkan
m|Pimpinan meminta hal yang melanggar aturan. Anda…|Menjelaskan risikonya dan menawarkan cara yang sah|Mengerjakan diam-diam|Menghilang sampai Senin
m|Dua staf berebut meja dekat jendela sampai mogok bicara. Anda…|Mempertemukan mereka dan membuat kesepakatan|Memindahkan jendelanya|Membiarkan alam memilih
m|Tenggat maju tiga hari. Yang Anda lakukan…|Membagi ulang tugas dan memangkas yang tidak perlu|Mengirim halaman kosong|Menyalahkan kalender
m|Tugas didelegasikan dengan benar bila disertai…|Hasil, tenggat, dan wewenang yang jelas|Ucapan “pokoknya beres”|Ancaman pindah pulau
m|Anda baru dilantik di kantor yang belum dikenal. Pekan pertama sebaiknya…|Mendengar pegawai dan membaca datanya|Mengganti semua orang|Mengecat ruangan
m|Usulan staf muda lebih baik daripada usulan Anda. Anda…|Memakainya dan menyebut namanya|Memakainya atas nama Anda|Menyimpannya untuk tahun depan
m|Perubahan aplikasi ditolak pegawai senior. Langkah terbaik…|Mendampingi sambil menunjukkan manfaatnya|Mematikan listrik cara lama|Mengirim tautan panduan 90 halaman
k|Warga tuli datang ke loket. Petugas sebaiknya…|Menulis atau memakai bahasa isyarat dan menatap wajahnya|Berbicara lebih keras|Meminta ia datang bersama keluarga
k|Dua kampung berselisih soal pengeras suara hajatan. Anda…|Mempertemukan keduanya dan menyepakati jam|Memihak yang lebih ramai|Meminjam pengeras suaranya
k|Jadwal kerja bakti berbenturan dengan ibadah sebagian warga. Anda…|Memindahkan waktunya agar semua bisa ikut|Mencatat yang tidak hadir|Tetap jalan karena undangan sudah dicetak
k|Lansia hanya bisa berbahasa Jawa krama. Petugas sebaiknya…|Melayani dengan bahasa yang ia pahami|Meminta ia belajar dulu|Menyodorkan formulir bahasa Inggris
k|Pegawai baru dari luar Jawa salah menyebut tradisi setempat. Anda…|Menjelaskan dengan ramah|Menertawakannya di grup|Mencatatnya sebagai pelanggaran
k|Undangan rapat warga selalu dihadiri bapak-bapak. Supaya seimbang…|Mengundang perempuan dan memilih waktu yang cocok|Menganggap semua sudah terwakili|Mengganti konsumsi
h|Target retribusi Rp200 juta, terkumpul Rp150 juta. Capaiannya…|75 persen|50 persen|133 persen
h|Loket melayani 12 orang per jam. Dalam 5 jam, 60 orang terlayani. Bila antrean 84 orang, dibutuhkan…|7 jam|6 jam|8 jam
h|Anggaran Rp80 juta dipakai 40 persen. Sisanya…|Rp48 juta|Rp32 juta|Rp40 juta
h|Aduan turun dari 50 menjadi 40. Penurunannya…|20 persen|10 persen|25 persen
h|Tiga regu membersihkan saluran dalam 6 hari. Dengan enam regu yang sama kuat, selesai dalam…|3 hari|12 hari|2 hari
h|Angka kredit tahunan 25 dengan predikat Sangat Baik dihitung 150 persen. Hasilnya…|37,5|25|50
h|Rapat 20 orang dengan konsumsi Rp15 ribu per orang membutuhkan…|Rp300 ribu|Rp30 ribu|Rp3 juta
h|Sebanyak 18 dari 24 pegawai hadir apel. Kehadirannya…|75 persen|80 persen|66 persen
1|Ketua tim kerja paling tepat memulai proyek dengan…|Membagi peran dan menyepakati hasil|Membuat grup percakapan baru|Memilih seragam
1|Anggota tim terlambat menyerahkan data dua kali. Ketua tim…|Menanyakan hambatan dan mengatur ulang tenggat|Mengerjakan semuanya sendiri|Mengeluarkannya dari grup
1|Naskah telaah staf yang baik ditutup dengan…|Saran yang bisa diputuskan pimpinan|Pantun|Daftar hadir
1|Kepala seksi di kelurahan menerima pengaduan di luar kewenangannya. Ia…|Meneruskan ke dinas yang tepat dan mengabari warga|Menutup buku aduan|Meminta warga mencari sendiri
2|Kasubag keuangan menemukan nota tanpa tanggal. Langkahnya…|Mengembalikan untuk dilengkapi|Mengisi tanggal sendiri|Membayar lalu lupa
2|Pejabat pengawas terutama bertugas…|Mengawasi pelaksanaan kegiatan pelaksana|Menyusun undang-undang|Memimpin sidang dewan
2|Kasubag kepegawaian menerima izin sakit tanpa surat. Ia…|Meminta kelengkapan sambil menanyakan kabarnya|Memotong gaji hari itu juga|Mengumumkannya
2|Lurah menghadapi warga yang menolak pembangunan pos kesehatan. Ia…|Bermusyawarah dan mendengar keberatannya|Membangun pada malam hari|Memindahkan warganya
3|Pejabat administrator terutama bertugas…|Memimpin pelaksanaan kebijakan di bidangnya|Mengetik semua surat|Mengesahkan peraturan pemerintah
3|Camat menerima dua usulan musrenbang dengan dana untuk satu. Ia…|Memilih memakai kriteria yang diumumkan|Memilih kampungnya sendiri|Mengundi dengan koin
3|Kabid menemukan kinerja mitra di bawah kontrak. Ia…|Menegur tertulis dan memeriksa kemajuannya|Membayar supaya semangat|Mengganti papan namanya
3|Rencana kerja bidang harus sejalan dengan…|Rencana strategis perangkat daerah|Keinginan rekanan|Tren media sosial
4|Kepala dinas selaku pimpinan perangkat daerah biasanya juga menjabat sebagai…|Pengguna Anggaran|Bendahara pengeluaran|Pemeriksa eksternal
4|Kepala dinas terbukti lebih cepat mencapai target bila…|Bekerja sama lintas dinas dengan target bersama|Menyembunyikan data dari dinas lain|Memindahkan target ke tahun depan
4|Seleksi terbuka jabatan pimpinan tinggi menilai…|Kompetensi, rekam jejak, dan gagasan|Jumlah karangan bunga|Lama mengantre
4|Kepala dinas diwawancarai soal layanan yang gagal. Jawaban terbaik…|Mengakui, menjelaskan perbaikan, dan memberi tenggat|“No comment”|Menyalahkan cuaca bulan lalu
5|Sekretaris Daerah memimpin tim yang membahas anggaran pemerintah daerah. Tim itu disebut…|TAPD|Banggar|Baperjakat RT
5|Dua kepala dinas saling lempar tanggung jawab. Sekda sebaiknya…|Memutuskan penanggung jawab utama dan tenggatnya|Menunggu keduanya lelah|Membentuk dinas ketiga
5|Sekretaris Daerah bertanggung jawab kepada…|Wali Kota|Ketua DPRD|Gubernur
5|Pejabat mengusulkan promosi keluarganya sendiri. Sekda…|Menolak karena benturan kepentingan dan memakai sistem merit|Menyetujui bila masih sepupu jauh|Memindahkan usulan ke hari libur
setda|Bagian Setda yang menelaah rancangan peraturan wali kota adalah…|Bagian Hukum|Bagian Umum|Bagian Kesejahteraan Rakyat
setda|Protokol mengatur kehadiran pimpinan, tata tempat, dan…|Tata upacara|Tata rias|Tata surya
setwan|Sekretariat DPRD bertugas…|Mendukung administrasi dan persidangan dewan|Memilih anggota dewan|Mengadili anggota dewan
setwan|Rapat tertinggi anggota DPRD disebut…|Rapat paripurna|Rapat koordinasi RT|Apel pagi
inspektorat|Pemeriksa menerima oleh-oleh dari kantor yang sedang diperiksa. Ia…|Menolaknya|Membaginya rata|Menunggu pemeriksaan selesai
inspektorat|Pengawasan yang baik terutama bertujuan…|Mencegah dan memperbaiki kesalahan|Mencari kambing hitam|Menakuti pegawai baru
disdik|Siswa menjadi korban perundungan. Sekolah lebih dulu…|Melindungi korban dan menghubungi orang tua|Mengunggah videonya|Meminta korban pindah
disdik|Biaya operasional sekolah dari pemerintah pusat dikenal sebagai…|BOS|BPJS|PBB
dinkes|Kasus demam berdarah naik. Langkah warga yang paling membantu…|Memberantas sarang nyamuk|Menutup puskesmas|Menunggu musim berganti
dinkes|Timbangan balita dan pemantauan ibu hamil di kampung dilakukan di…|Posyandu|Pos ronda|Pasar malam
dpupr|Genangan muncul setiap hujan di titik yang sama. Pemeriksaan pertama…|Aliran dan sumbatan salurannya|Warna aspalnya|Nama jalannya
dpupr|Galian kabel dibiarkan terbuka. Yang wajib segera ada…|Pagar pengaman dan rambu|Spanduk ucapan|Pohon hias
perkim|Rumah tidak layak huni dinilai dari keselamatan bangunan, luas, dan…|Kesehatan penghuninya, termasuk air dan sanitasi|Warna pagar|Merek televisi
perkim|Penataan kampung kumuh sebaiknya dimulai dengan…|Pendataan bersama warganya|Pembongkaran mendadak|Lomba foto
dinsos|Bantuan sosial diterima keluarga yang sudah mampu. Dinas…|Memperbarui data dan mengalihkan kepada yang berhak|Membiarkan karena sudah terdaftar|Membagi dua
dinsos|Orang telantar ditemukan malam hari. Penanganan pertama…|Memastikan keselamatan dan tempat aman|Meminta KTP dulu|Menunggu jam kantor
satpol|Penertiban PKL sebaiknya didahului…|Pemberitahuan dan pendekatan persuasif|Pengangkutan mendadak|Siaran langsung
satpol|Penyidik perda dari unsur pegawai negeri disebut…|PPNS|PPPK|PPAT
damkar|Minyak di wajan terbakar. Yang tidak boleh dilakukan…|Menyiramnya dengan air|Menutupnya dengan tutup panci|Mematikan kompor
damkar|Selain kebakaran, petugas damkar juga melayani…|Penyelamatan, seperti hewan dan korban terjebak|Penagihan pajak|Penerbitan ijazah
dp3a|Korban kekerasan dalam rumah tangga melapor. Identitasnya…|Dirahasiakan|Ditempel di papan|Dikirim ke ketua RT
dp3a|Usia minimal menikah menurut undang-undang adalah…|19 tahun|16 tahun|25 tahun
dkpp|Harga cabai melonjak. Dinas pangan bisa…|Memantau stok dan menggelar pangan murah|Melarang sambal|Menimbun cabai
dkpp|Hewan kurban diperiksa petugas untuk memastikan…|Sehat dan layak|Paling gemuk|Paling fotogenik
dlh|Urutan mengelola sampah yang tepat dimulai dari…|Mengurangi, memakai kembali, lalu mendaur ulang|Membakar, menimbun, lalu melupakan|Memindahkan ke kampung sebelah
dlh|Tempat pemrosesan akhir sampah Kota Surakarta berada di…|Putri Cempo|Balekambang|Manahan
dukcapil|Bayi baru lahir perlu segera dibuatkan…|Akta kelahiran|SIM|Kartu anggota partai
dukcapil|KTP elektronik diterbitkan dengan biaya…|Gratis|Sesuai kecepatan|Sukarela kepada petugas
dishub|Sopir truk memakai jalan yang dilarang. Tindakan dishub di lapangan sebaiknya…|Bersama kepolisian sesuai kewenangan|Menyita truknya sendiri|Mengempiskan bannya diam-diam
dishub|Angkutan perkotaan di Surakarta yang dikenal warga adalah…|Batik Solo Trans|Trans Bengawan Ekspres Laut|Kereta gantung Manahan
diskominfo|Kabar bohong tentang bantuan beredar. Langkah tepat…|Memeriksa fakta lalu mengumumkan klarifikasi|Membalas dengan kabar lain|Mematikan internet
diskominfo|Situs dinas diretas. Yang pertama dilakukan…|Mengamankan sistem dan melapor ke tim tanggap insiden|Mengganti gambarnya|Pura-pura pemeliharaan
dinkop|Rapat anggota tahunan adalah forum tertinggi dalam…|Koperasi|Kelurahan|Perusahaan daerah
dinkop|Pelaku usaha mikro mengurus Nomor Induk Berusaha lewat…|Sistem OSS|Kantor pos|Loket tiket
disnaker|Pekerja dan perusahaan berselisih upah. Dinas lebih dulu…|Memfasilitasi perundingan atau mediasi|Memihak yang datang duluan|Menutup pabriknya
disnaker|Lowongan yang meminta uang jaminan besar sebaiknya…|Dicurigai dan dilaporkan|Dilamar secepatnya|Dibagikan ke saudara
dpmptsp|Pemohon izin bertanya kapan selesai. Jawaban yang tepat berdasar…|Standar waktu layanan|Suasana hati petugas|Jumlah kerabatnya
dpmptsp|Mal pelayanan publik dibuat supaya…|Banyak layanan bisa diurus di satu tempat|Pegawai dekat dengan toko|Warga berbelanja lebih lama
dispora|Lapangan kelurahan dipakai dua komunitas pada jam yang sama. Anda…|Menyusun jadwal bersama|Mengunci lapangannya|Menambah gawang di tengah
dispora|Pembinaan atlet muda sebaiknya juga memperhatikan…|Sekolah dan kesehatannya|Jumlah pengikutnya|Warna sepatunya
dispersip|Arsip yang masih sering dipakai disebut…|Arsip dinamis aktif|Arsip abadi|Arsip gaib
dispersip|Minat baca anak paling mudah tumbuh bila perpustakaan…|Ramah, dekat, dan bukunya beragam|Sunyi dan terkunci|Memungut denda besar
disdag|Alat ukur pedagang diperiksa berkala lewat…|Tera ulang|Uji nyali|Undian
disdag|Karcis retribusi pasar yang benar…|Resmi dan sesuai tarif perda|Ditulis tangan sesuai wajah|Dibayar tanpa bukti
disbudpar|Bangunan tua akan diubah pemiliknya. Dinas memeriksa dulu…|Status cagar budayanya|Harga cat|Jumlah jendelanya
disbudpar|Acara besar di pusat kota butuh koordinasi dengan…|Dishub, Satpol PP, dan kepolisian|Penjual tiket saja|Tamu undangan
bappeda|Indikator kinerja yang baik bersifat…|Jelas, terukur, dan ada tenggatnya|Panjang dan puitis|Rahasia
bappeda|Usulan warga dimasukkan ke perencanaan setelah…|Diverifikasi kewenangan dan manfaatnya|Dibaca nama pengusulnya|Dicetak berwarna
brida|Kebijakan berbasis bukti berarti…|Diputuskan memakai data dan hasil kajian|Diputuskan karena sudah biasa|Diputuskan lewat undian
brida|Inovasi layanan sebaiknya diuji dulu dengan…|Percobaan terbatas dan dievaluasi|Peresmian besar|Lomba yel-yel
bapenda|PBB perkotaan dan pajak restoran termasuk…|Pajak daerah|Pajak pusat|Retribusi parkir
bapenda|Beda pajak dan retribusi, retribusi dibayar karena…|Ada layanan atau izin yang diterima langsung|Semua orang membayar|Petugasnya ramah
bpkad|Barang milik daerah yang rusak berat dihapus lewat…|Prosedur penghapusan resmi|Tukang loak terdekat|Dibawa pulang penemunya
bpkad|Opini terbaik BPK atas laporan keuangan disebut…|Wajar Tanpa Pengecualian|Sangat Memuaskan|Bebas Remidi
bkpsdm|Pengisian jabatan yang memakai kualifikasi, kompetensi, dan kinerja disebut…|Sistem merit|Sistem arisan|Sistem antre
bkpsdm|Pemetaan pegawai menurut kinerja dan potensi biasa memakai…|Kotak talenta sembilan sel|Papan catur|Daftar tamu
kesbangpol|Organisasi warga berselisih menjelang pemilu. Kesbangpol…|Memfasilitasi dialog dan memantau kerawanan|Memilih pemenangnya|Menutup jalannya
kesbangpol|Forum yang menjaga kerukunan antarumat beragama adalah…|FKUB|KONI|TAPD
bpbd|Tanda sirene peringatan dini berbunyi. Warga harus…|Menuju titik kumpul lewat jalur evakuasi|Merekam sungainya|Menunggu sirene kedua
bpbd|Tahap sebelum bencana yang menekan risiko disebut…|Mitigasi|Rekonstruksi|Selamatan
nas|Kota Surakarta berada di provinsi…|Jawa Tengah|DI Yogyakarta|Jawa Timur
nas|Ibu kota Jawa Tengah adalah…|Semarang|Surakarta|Magelang
nas|Rancangan perda provinsi tentang APBD disetujui gubernur bersama…|DPRD provinsi|DPR RI|Bupati dan wali kota
nas|Kabupaten dan kota berselisih soal pembuangan sampah regional. Provinsi sebaiknya…|Memfasilitasi kesepakatan bersama|Memilih yang wilayahnya paling luas|Menunggu musim hujan
nas|Kemendagri dipimpin oleh…|Menteri Dalam Negeri|Gubernur ibu kota|Ketua Mahkamah Agung
nas|Kepala daerah dilarang menetapkan perda yang bertentangan dengan…|Peraturan yang lebih tinggi dan kepentingan umum|Pendapat tetangga|Perda kota lain
nas|Daerah belum memenuhi standar pelayanan minimal. Pembinaan yang tepat…|Mendampingi, memeriksa anggarannya, dan memberi tenggat|Mengumumkan peringkat saja|Mengganti nama daerahnya
nas|Laporan 35 kabupaten dan kota memakai format berbeda. Langkah Anda…|Menetapkan format bersama dan melatih petugasnya|Menyalin ulang semuanya sendiri|Memakai yang paling tipis
nas|Transfer dari pusat yang penggunaannya sudah ditentukan disebut…|Dana alokasi khusus|Dana alokasi umum|Pajak hotel
nas|Bencana melanda tiga kabupaten sekaligus. Peran provinsi…|Mengoordinasikan bantuan lintas daerah|Menunggu salah satunya pulih|Membagi bantuan menurut abjad
nas|Pemilihan kepala daerah diselenggarakan oleh…|KPU di daerah|Kemendagri|Satpol PP
nas|Daerah tidak setuju dengan arahan kementerian. Sikap yang tepat…|Berdialog dengan dasar hukum dan data|Mematikan telepon|Membalas dengan surat kosong
kec|Camat menerima pelimpahan sebagian wewenang dari…|Wali Kota|Ketua LPMK|Kapolsek
kec|Perselisihan batas pagar antarwarga di kelurahan sebaiknya…|Dimediasi bersama RT, RW, dan bukti yang ada|Diputuskan yang bersuara keras|Diukur dengan langkah kaki
`.trim().split('\n').map(b => { const [t, q, ...j] = b.split('|'); return [q, j, 0, t]; });
KUIS.push(...UKOM);
