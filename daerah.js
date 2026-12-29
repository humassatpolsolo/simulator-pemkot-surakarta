// Pendapatan daerah, retribusi, perusahaan daerah, kemampuan khas tiap perangkat daerah, kelurahan, pasar, dan ajakan kerja sama.
// Jenis pajak dan retribusi serta tarifnya mengikuti Perda Kota Surakarta 14/2023. Target rupiah tiap sumber hanya angka permainan.
// Pembaca data berbentuk teks. Dipakai daerah.js dan politik.js.
function bacaTiga(t, tag) { return t.trim().split('\n\n').map(b => { const [j, ...p] = b.trim().split('\n'), k = j.split('|'), o = tag ? k.shift() : ''; return {o, n: k[0], q: k[1], k: k[2] || '', a: p.map(x => { const [s, m, h] = x.split('|'); return [s, +m, h]; })}; }); }
function bacaKhas(t) { return t.trim().split('\n').map(b => { const [o, n, ket, jd, e, q] = b.split('|'); return {o, n: n.replace(/\*$/, ''), w: n.endsWith('*'), ket, jd: +jd, e, q}; }); }
// [kunci, nama, jenis (p pajak, r retribusi, b bagi hasil perusahaan daerah, l lainnya), target miliar setahun, pemungut, keterangan]
const SUMBER = [
 ['mamin', 'Pajak makan dan minum (PBJT)', 'p', 135, 'bapenda', 'Tarif 10 persen dari yang dibayar pembeli'],
 ['pbb', 'PBB Perkotaan', 'p', 112, 'bapenda', 'Tarif 0,1 sampai 0,2 persen menurut nilai jual objek pajak'],
 ['bphtb', 'BPHTB', 'p', 108, 'bapenda', 'Tarif 5 persen saat jual beli atau balik nama tanah dan bangunan'],
 ['listrik', 'Pajak tenaga listrik (PBJT)', 'p', 92, 'bapenda', 'Dipungut bersama tagihan listrik'],
 ['hotel', 'Pajak jasa perhotelan (PBJT)', 'p', 78, 'bapenda', 'Tarif 10 persen dari harga kamar'],
 ['hiburan', 'Pajak hiburan dan kesenian (PBJT)', 'p', 26, 'bapenda', 'Tarif 10 persen, dan 40 persen untuk karaoke, diskotek, dan spa'],
 ['parkirp', 'Pajak jasa parkir (PBJT)', 'p', 12, 'bapenda', 'Parkir yang dikelola swasta, misalnya di mal'],
 ['reklame', 'Pajak reklame', 'p', 19, 'bapenda', 'Tarif 25 persen dari nilai sewa reklame'],
 ['air', 'Pajak air tanah', 'p', 9, 'bapenda', 'Tarif 20 persen dari nilai air yang diambil'],
 ['opsen', 'Opsen pajak kendaraan', 'p', 139, 'bapenda', 'Bagian kota dari pajak kendaraan dan balik namanya, 66 persen'],
 ['rparkir', 'Retribusi parkir tepi jalan', 'r', 30, 'dishub', 'Karcis resmi berhologram, dibayar kepada juru parkir berseragam'],
 ['rpasar', 'Retribusi pelayanan pasar', 'r', 15, 'disdag', 'Kios, los, dan pelataran pasar rakyat'],
 ['rpkl', 'Retribusi pedagang kaki lima dan aset dagang', 'r', 7, 'disdag', 'Pemakaian tempat usaha milik Pemkot oleh PKL dan pedagang'],
 ['rsampah', 'Retribusi pelayanan kebersihan', 'r', 17, 'dlh', 'Pengangkutan sampah rumah tangga, toko, dan kantor'],
 ['rolahraga', 'Retribusi tempat olahraga', 'r', 10, 'dispora', 'Sewa stadion, gelanggang, dan lapangan'],
 ['rsehat', 'Retribusi pelayanan kesehatan', 'r', 3, 'dinkes', 'Pemeriksaan dan laboratorium yang tidak ditanggung jaminan'],
 ['rpbg', 'Retribusi persetujuan bangunan gedung', 'r', 4, 'dpupr', 'Dibayar sebelum bangunan didirikan atau diubah'],
 ['rrusun', 'Sewa rusunawa', 'r', 2, 'perkim', 'Sewa bulanan rumah susun milik Pemkot'],
 ['rpotong', 'Retribusi rumah potong hewan', 'r', 1, 'dkpp', 'Pemeriksaan dan pemotongan hewan'],
 ['rmuseum', 'Tiket museum dan kawasan wisata', 'r', 1, 'disbudpar', 'Karcis masuk museum dan taman wisata'],
 ['rtka', 'Retribusi tenaga kerja asing', 'r', 1, 'disnaker', 'Pengesahan penggunaan tenaga kerja asing'],
 ['raset', 'Sewa tanah dan gedung Pemkot', 'r', 2, 'bpkad', 'Pemanfaatan aset daerah oleh pihak lain'],
 ['bumd', 'Bagi hasil perusahaan daerah', 'b', 27, 'setda', 'Laba perusahaan daerah yang disetor ke kas kota'],
 ['lain', 'Pendapatan lain yang sah', 'l', 150, 'bpkad', 'Layanan rumah sakit, bunga kas daerah, dan denda']];
// Cara memungut pajak: [kunci, nama, keterangan, pajak yang cocok, kepatuhan bila cocok, kepatuhan bila tidak, kepercayaan, kabar cocok, kabar tidak cocok]
const CARAP = [
 ['keliling', 'Buka mobil pajak keliling', 'Warga membayar di balai kelurahan', ['pbb', 'opsen'], 7, 2, 2, 'Antreannya dimulai pukul enam. Ibu-ibu datang membawa SPPT dan bekal arem-arem.', 'Mobilnya keliling seharian. Yang datang bertanya arah ke Pasar Gede.'],
 ['rekam', 'Pasang alat perekam transaksi', 'Setiap nota langsung terbaca di Bapenda', ['mamin', 'hotel', 'hiburan', 'parkirp'], 8, 1, 0, 'Omzet yang kemarin “sepi terus” ternyata tiga ratus porsi sehari.', 'Alatnya terpasang rapi di tempat yang tidak punya transaksi.'],
 ['data', 'Data ulang objek pajak', 'Petugas mengukur dan mencocokkan di lapangan', ['pbb', 'reklame', 'air', 'bphtb'], 7, 2, -1, 'Satu bidang “tanah kosong” ternyata berdiri rumah tiga lantai dengan kolam ikan.', 'Datanya sudah benar sejak lama. Petugas pulang dengan sepatu berlumpur.'],
 ['periksa', 'Periksa pembukuan wajib pajak', 'Cocokkan laporan dengan catatan penjualan', ['mamin', 'hotel', 'hiburan', 'parkirp', 'air'], 7, 1, -1, 'Ada dua buku kas. Yang satu untuk Anda, yang satu untuk kenyataan.', 'Pembukuannya rapi. Kasirnya minta maaf karena ikut tegang.'],
 ['tagih', 'Tagih piutang dari pintu ke pintu', 'Surat teguran lebih dulu, kunjungan sesudahnya', ['pbb', 'reklame', 'mamin'], 6, 2, -2, 'Tunggakan lima tahun lunas di teras rumah, disaksikan dua ekor ayam.', 'Alamatnya benar, orangnya sudah pindah sejak zaman telepon koin.'],
 ['potongan', 'Beri keringanan denda', 'Denda dihapus selama sebulan, pokoknya tetap dibayar', ['pbb', 'opsen', 'bphtb'], 6, 1, 4, 'Banyak yang melunasi. Banyak juga yang menandai kalender untuk keringanan berikutnya.', 'Tidak ada yang punya denda. Pengumumannya tetap disukai warganet.'],
 ['undian', 'Undian pembayar pajak', 'Simpan struk makan, menangkan sepeda', ['mamin', 'hotel', 'pbb'], 5, 1, 4, 'Mendadak semua pembeli bakso meminta struk.', 'Pesertanya sedikit. Pemenangnya petugas yang tidak boleh ikut.'],
 ['tertib', 'Tertibkan objek tanpa izin', 'Bersama Satpol PP dan dinas perizinan', ['reklame', 'air', 'parkirp'], 8, 1, 1, 'Baliho tak berizin turun. Pemasangnya langsung bertanya di mana loketnya.', 'Semua objeknya berizin. Satpol PP pulang lebih awal.'],
 ['sosial', 'Jelaskan pajak di sekolah dan pasar', 'Dari uang pajak menjadi trotoar dan puskesmas', ['mamin', 'pbb', 'opsen', 'hotel', 'bphtb', 'listrik'], 3, 2, 3, '“Oh, jadi yang di struk itu untuk jalan,” kata seorang bapak, lalu memotret struknya.', 'Pertanyaan terbanyak tetap soal siapa yang membetulkan lampu gang.']];
// Berhadapan dengan wajib pajak: judul | cerita, lalu tiga jawaban: teks | mutu 0-2 | hasil
const WAJIB = bacaTiga(`
Rumah makan selalu “sepi”|Pemiliknya melaporkan 30 porsi sehari. Anda baru saja menghitung 40 orang mengantre.
Minta catatan penjualan dan tawarkan alat perekam transaksi|2|Laporannya diperbaiki. Pemiliknya mengaku lega tidak perlu mengarang lagi.
Hitung ulang sendiri dari jumlah kursi|1|Angkanya mendekati, tetapi ia menawar seperti di pasar.
Pura-pura tidak melihat antrean|0|Seorang pembeli merekam Anda sedang makan di sana. Judulnya sudah bisa ditebak.

Kakek keberatan PBB naik|Rumah tuanya kini di samping hotel. “Penghasilan saya pensiun, bukan hotel,” katanya.
Bantu ajukan pengurangan karena warga berpenghasilan rendah|2|Permohonannya lengkap dalam satu kunjungan. Ia memberi Anda dua pisang.
Tawarkan membayar dengan cicilan|1|Ia setuju, walau tetap menghela napas panjang.
Jelaskan bahwa itu sudah aturan, lalu pergi|0|Ia menjelaskan hal yang sama kepada seluruh gang, dengan nada berbeda.

Reklame lewat masa tayang|Baliho promo “hanya sampai Minggu” itu sudah berdiri sejak dua lebaran lalu.
Tagih pajaknya dan minta dibongkar bila tidak diperpanjang|2|Lunas hari itu. Balihonya diganti dengan promo “sungguhan sampai Minggu”.
Kirim surat teguran pertama|1|Suratnya diterima satpam, disimpan bersama surat-surat sebelumnya.
Biarkan karena desainnya bagus|0|Tiga pemilik baliho lain segera merasa desainnya juga bagus.

Harga jual tanah di akta terlalu murah|Tanah tepi jalan besar tertulis Rp90 juta. Kuitansi di mapnya tertulis Rp1,9 miliar.
Bandingkan dengan harga pasar dan minta akta diperbaiki|2|Pembelinya pucat, lalu membayar BPHTB yang benar.
Minta penjelasan tertulis|1|Penjelasannya tiga halaman dan tidak menyebut angka.
Terima apa adanya, yang penting cepat|0|Inspektorat tidak secepat itu, tetapi selalu datang.

Karaoke mengaku kafe|Papan namanya “kafe keluarga”. Dari dalam terdengar lagu patah hati dengan nada yang juga patah.
Periksa ruangan dan tetapkan tarif sesuai kegiatannya|2|Pajaknya dibetulkan. Keluarga yang dimaksud ternyata keluarga pemiliknya.
Minta mereka memilih, kafe atau karaoke|1|Mereka memilih “kafe yang bisa bernyanyi”.
Ikut bernyanyi satu lagu|0|Suara Anda bagus. Fotonya lebih bagus lagi untuk lampiran pemeriksaan.

Hotel telat menyetor|Pajak dari tamu sudah dipungut, tetapi belum disetor. Manajernya bilang “masih di jalan”.
Tegaskan bahwa itu uang titipan tamu dan buat jadwal setor|2|Setoran masuk sore itu. Jalannya ternyata pendek.
Beri waktu sepekan|1|Ia berterima kasih, lalu terlambat dua hari.
Terima voucher menginap sebagai jaminan|0|Voucher bukan alat pembayaran pajak, dan sekarang menjadi barang bukti.

Usaha rumahan takut didata|Penjual rica-rica daring menutup pintu begitu melihat seragam Anda.
Jelaskan batas omzet dan bahwa usaha kecil bisa tidak kena pajak|2|Pintunya terbuka. Anda pulang membawa data yang benar, tanpa rica-rica.
Titipkan brosur lewat celah pintu|1|Brosurnya dibaca. Dipakai juga untuk alas cobek.
Langsung tempel stiker “belum bayar pajak”|0|Ia belum wajib membayar. Permintaan maaf Anda tidak semudah melepas stiker.

Pelanggan menolak pajak 10 persen|Seorang pembeli berteriak di kasir, “Kenapa saya yang bayar pajaknya?”
Tunjukkan bahwa pajaknya untuk layanan kota dan tercetak di struk|2|Ia membaca struknya sampai habis. Ternyata yang membuat mahal adalah es telernya.
Minta kasir menjelaskan|1|Kasirnya menjelaskan sambil melirik Anda.
Bebaskan pajaknya supaya tenang|0|Anda tidak punya wewenang itu. Antrean di belakangnya langsung ikut berteriak.
`);
// Cara mengelola retribusi di kantor pemungut: [kunci, nama, keterangan, kepatuhan, kepercayaan, kabar]
const CARAR = [
 ['qris', 'Bayar tanpa uang tunai', 'Setoran langsung masuk kas daerah', 6, 2, 'Setoran naik dan tidak ada lagi uang yang “terselip di laci”.'],
 ['pungli', 'Bersihkan pungutan liar', 'Karcis tanpa nomor seri ditarik dari lapangan', 7, 4, 'Dua bundel karcis palsu disita. Warnanya bahkan lebih bagus dari yang asli.'],
 ['layan', 'Perbaiki dulu layanannya', 'Lampu, toilet, dan tempat sampah lebih dulu', 4, 5, 'Warga membayar tanpa mengeluh. Toiletnya wangi, dan itu berita.'],
 ['tunggak', 'Tagih tunggakan', 'Daftar penunggak dibacakan satu per satu di kantor', 6, -2, 'Yang namanya di urutan teratas ternyata sepupu panitia.'],
 ['hitung', 'Hitung ulang potensinya', 'Datang di jam ramai, bukan hanya jam kantor', 5, 0, 'Jam ramainya pukul tujuh malam. Laporan lama dibuat pukul sepuluh pagi.']];
// Peristiwa saat menarik retribusi: perangkat daerah | judul | cerita, lalu tiga jawaban
const RETRIB = bacaTiga(`
dishub|Juru parkir tanpa karcis|Tarif motor diminta Rp5.000. Karcisnya sobekan kardus mi instan.
Catat, bina, dan ganti dengan juru parkir resmi berkarcis|2|Kardusnya disita sebagai kenangan. Setoran titik itu naik dua kali lipat.
Tegur dan minta mengembalikan uang|1|Uangnya dikembalikan. Kardusnya masih disimpan.
Ambil bagiannya saja|0|Itu bukan retribusi, itu pungutan liar berjamaah.

dishub|Setoran parkir selalu sama|Hujan, lebaran, atau tanggal merah, setorannya persis Rp150.000.
Hitung kendaraan sendiri di tiga waktu berbeda|2|Potensinya empat kali lipat. Targetnya diperbaiki dengan data.
Naikkan target berdasarkan perkiraan|1|Targetnya naik, alasannya ditanya semua orang.
Puji karena konsisten|0|Konsisten memang, seperti jam rusak.

disdag|Pedagang pelataran keberatan|“Kios sebelah sepi juga ditarik, Pak, Bu. Saya cuma jual lima ikat bayam.”
Tunjukkan tarif resmi menurut jenis tempat dan beri karcis|2|Tarif pelatarannya memang lebih murah. Ia membayar dan menambah satu ikat bayam yang Anda tolak.
Beri tempo sampai sore|1|Sorenya bayamnya habis, orangnya juga.
Tarik sama rata supaya mudah|0|Mudah bagi Anda. Tidak bagi yang menjual lima ikat bayam.

disdag|PKL membayar kepada “koordinator”|Mereka sudah membayar tiap malam, tetapi bukan kepada petugas.
Data semua PKL, terbitkan tanda daftar, dan bayar lewat rekening resmi|2|Koordinatornya mendadak punya urusan di luar kota.
Bagikan karcis resmi malam itu|1|Malam itu tertib. Besoknya mereka membayar dua kali.
Ajak koordinator bekerja sama|0|Koordinator setuju terlalu cepat.

disdag|Kios disewakan lagi|Pemegang izin kios tinggal di luar kota dan menyewakannya tiga kali lipat.
Tarik izinnya sesuai aturan dan beri kepada pedagang yang berjualan|2|Pedagangnya menangis, lalu membuka kios pukul empat pagi.
Panggil pemegang izin untuk klarifikasi|1|Ia datang membawa oleh-oleh dan alasan.
Biarkan karena retribusinya lancar|0|Lancar ke kas daerah, tetapi jauh lebih lancar ke rekening lain.

dlh|Warga menolak iuran sampah|“Sampah saya cuma sedikit,” kata pemilik rumah di depan enam kantong hitam.
Jelaskan jadwal angkut dan tawarkan memilah supaya lebih ringan|2|Ia ikut bank sampah. Kantongnya tinggal dua.
Beri keringanan bulan ini|1|Bulan depan ia menunggu keringanan yang sama.
Hentikan pengangkutan satu gang|0|Bau satu gang sampai ke kantor kecamatan.

dlh|Restoran membuang malam hari|Setiap pukul sebelas malam ada sepeda motor yang “kehilangan” karung di TPS warga.
Data sebagai pelanggan usaha dan kenakan tarif sesuai volume|2|Restorannya mendaftar resmi. TPS warga kembali muat untuk warga.
Pasang spanduk larangan|1|Spanduknya kini tertutup karung.
Minta petugas TPS berjaga sampai subuh|0|Petugasnya tertidur di kursi. Karungnya tetap datang.

dispora|Lapangan dipesan, tidak dibayar|Klub alumni memesan tiap Jumat dengan nama “nanti saja”.
Terapkan pesan dan bayar lewat aplikasi sebelum main|2|Klubnya membayar. Ternyata uang kasnya cukup untuk setahun.
Buat daftar tunggu di papan|1|Papannya penuh coretan skor.
Izinkan karena kaptennya mantan pejabat|0|Klub lain segera menemukan mantan pejabatnya masing-masing.

dinkes|Pasien bingung soal biaya|Ia mengira semua layanan gratis dan sudah telanjur tes laboratorium lengkap.
Cek jaminannya dan jelaskan biaya sebelum pemeriksaan|2|Sebagian besar ditanggung. Papan tarif dipasang di loket hari itu juga.
Potong biayanya separuh|1|Baik hati, tetapi tidak ada dasarnya.
Tahan hasil tesnya|0|Hasil tes bukan jaminan utang.

dpupr|Bangunan berdiri sebelum izin|Fondasinya sudah jadi. Pemiliknya baru bertanya di mana mengurus PBG.
Hentikan sementara, bantu lengkapi dokumen, lalu bayar retribusinya|2|Tertunda dua pekan, tetapi bangunannya aman dan sah.
Minta berjanji mengurus setelah selesai|1|Janji itu ikut dicor ke dalam lantai.
Hitung retribusinya saja tanpa memeriksa gambar|0|Tangganya ternyata berakhir di tembok.

perkim|Penghuni rusunawa menunggak|Tunggakannya delapan bulan. Antenanya paling besar satu lantai.
Buat jadwal cicilan dan periksa kelayakannya sebagai penghuni|2|Ia mencicil. Antenanya dijual untuk bulan pertama.
Pasang pengumuman di lift|1|Pengumuman dibaca semua orang, kecuali yang bersangkutan.
Putus air tanpa surat|0|Yang ikut kering ternyata satu lantai.

dkpp|Sapi datang tanpa surat sehat|Pemiliknya bilang sapinya “cuma pilek”.
Periksa kesehatan hewan dulu, retribusi belakangan|2|Sapinya memang pilek, dan boleh pulang.
Minta surat menyusul besok|1|Suratnya datang bertanggal kemarin.
Potong saja, antreannya panjang|0|Kesehatan warga tidak bisa ikut antre belakangan.

disbudpar|Rombongan minta gratis|Lima puluh orang datang. Ketuanya bilang ia “kenal orang dalam”.
Jelaskan tarif rombongan dan syarat bebas tiket|2|Tarif rombongannya lebih murah. Orang dalam yang dimaksud ternyata satpam.
Beri potongan sekali ini|1|Foto potongannya langsung dibagikan ke grup lain.
Gratiskan semua|0|Besoknya ada tiga rombongan yang juga kenal orang dalam.

disnaker|Laporan tenaga asing tidak cocok|Tertulis satu orang ahli. Di pabrik ada empat, dan satu sedang menyapu.
Cocokkan dokumen bersama pengawas dan tagih sesuai jumlahnya|2|Tiga dokumen diperbaiki. Yang menyapu ternyata pemiliknya.
Minta perusahaan memperbarui laporan|1|Laporannya diperbarui menjadi satu setengah orang.
Terima laporan yang sekarang|0|Laporan yang sama kemudian dibaca kantor imigrasi.

bpkad|Tanah Pemkot dipakai bengkel|Sudah sebelas tahun. Sewanya “dibayar ke yang dulu jaga”.
Ukur, taksir nilai sewanya, lalu buat perjanjian resmi|2|Bengkelnya kini membayar ke kas daerah dan mendapat papan nama.
Kirim surat pemberitahuan|1|Suratnya dipakai mengelap dongkrak.
Suruh pindah hari ini juga|0|Mobil yang sedang dibongkar tidak bisa pindah hari ini juga.
`, 1);

/* Perusahaan daerah. Perumda Air Minum: Perda 11/2022. Perumda Pergudangan: Perda 12/2022. PT BPR Bank Solo (Perseroda): Perda 1/2025.
   [kunci, nama, singkatan, keterangan, bidang kota, keadaan awal, pembinaan, kerja sama] */
const BUMD = [
 ['air', 'Perumda Air Minum Toya Wening', 'Toya Wening', 'Air bersih untuk rumah dan usaha', 'hunian', 'Pipa tua membuat air bocor sebelum sampai ke rumah', [['Perbaiki pipa bocor dulu', 7, 3, 'Air yang hilang berkurang. Lubang di jalan bertambah sementara.'], ['Naikkan tarif untuk pelanggan besar', 5, -1, 'Hotel mengeluh, rumah kecil tenang.'], ['Tambah sambungan untuk warga kurang mampu', 2, 7, 'Seorang ibu membuka keran berkali-kali hanya untuk memastikan.']], [['Air tangki untuk kelurahan', 'Kirim tangki ke kampung yang airnya mati', 'hunian'], ['Titik air minum gratis di taman', 'Bawa botol sendiri dari rumah', 'sehat']]],
 ['gudang', 'Perumda Pergudangan Pedaringan', 'Pedaringan', 'Gudang dan logistik barang', 'ekonomi', 'Sebagian gudang kosong, sebagian disewa tanpa kontrak baru', [['Perbarui semua kontrak sewa', 7, 1, 'Seorang penyewa kaget kontraknya masih bertanda tangan pejabat tahun 1998.'], ['Ubah satu gudang jadi pusat kirim UMKM', 4, 6, 'Paket batik dan abon berangkat setiap sore.'], ['Sewakan untuk konser', 5, -2, 'Konsernya ramai. Beras di gudang sebelah ikut bergetar.']], [['Gudang untuk cadangan pangan', 'Beras disimpan dekat pasar', 'ekonomi'], ['Gudang logistik bencana', 'Tenda, selimut, dan perahu karet', 'banjir']]],
 ['bank', 'PT BPR Bank Solo (Perseroda)', 'Bank Solo', 'Tabungan dan kredit usaha kecil', 'ekonomi', 'Kredit macet naik karena beberapa peminjam pindah alamat', [['Tagih kredit macet dengan jadwal baru', 7, 0, 'Sebagian besar mau membayar asal tidak ditelepon pukul enam pagi.'], ['Perbanyak kredit mikro pedagang pasar', 3, 7, 'Petugasnya keliling los sambil membawa mesin kecil dan banyak recehan.'], ['Buka lima cabang sekaligus', -4, 2, 'Kantornya bagus semua. Nasabahnya masih mencari.']], [['Tabungan pelajar', 'Mulai dari Rp5.000 di sekolah', 'didik'], ['Pinjaman ringan bagi pedagang', 'Bunga ringan sebagai lawan rentenir', 'ekonomi']]],
 ['satwa', 'Taman Satwa Taru Jurug (Solo Safari)', 'Solo Safari', 'Konservasi satwa dan wisata keluarga', 'budaya', 'Pengunjung padat di akhir pekan dan sepi di hari kerja', [['Paket kunjungan sekolah di hari kerja', 6, 4, 'Selasa pagi kini lebih ribut daripada kandang burung.'], ['Perbaiki kandang dan klinik satwa', 3, 6, 'Gajahnya terlihat puas. Dokternya lebih puas lagi.'], ['Naikkan harga tiket akhir pekan', 5, -4, 'Antrean berkurang. Komentar bertambah.']], [['Kelas satwa untuk anak', 'Belajar sambil memberi makan rusa', 'didik'], ['Hari gratis bagi warga kurang mampu', 'Bersama Dinas Sosial', 'sosial']]]];
// Persoalan perusahaan daerah: kunci | judul | cerita, lalu tiga keputusan
const PBUMD = bacaTiga(`
air|Air keruh menjelang lebaran|Grup warga penuh foto ember berwarna teh. Direksi bilang “sedang perawatan”.
Kirim tangki, umumkan jadwal perbaikan, dan bebaskan tagihan yang terdampak|2|Air jernih dua hari kemudian. Embernya kembali dipakai mengepel.
Minta direksi membuat pengumuman|1|Pengumumannya jernih, airnya belum.
Sebut airnya aman karena warnanya hangat|0|Kalimat itu menjadi stiker WhatsApp seluruh kota.

air|Tarif diminta naik|Biaya listrik pompa naik. Direksi mengusulkan kenaikan untuk semua pelanggan.
Setujui bertahap dan lindungi rumah tangga kecil|2|Perusahaannya sehat, dapur warga juga.
Tunda sampai tahun depan|1|Pompanya ikut menunda.
Setujui semua sekaligus|0|Yang mengalir deras justru keluhan.

gudang|Atap gudang bocor|Yang di bawahnya 40 ton gula milik penyewa.
Pindahkan barang, perbaiki atap, dan periksa asuransinya|2|Gulanya selamat. Semutnya kecewa.
Tutup terpal dulu|1|Terpalnya bertahan sampai angin pertama.
Anggap itu urusan penyewa|0|Penyewanya menganggap itu urusan pengadilan.

bank|Orang penting minta kredit cepat|Ia menelepon dua kali dan menyebut nama Anda tiga kali.
Minta bank menilai seperti nasabah lain|2|Pengajuannya ditolak karena tidak layak. Direksinya tidur nyenyak.
Minta bank mempercepat pemeriksaan|1|Cepat diperiksa, cepat juga ketahuan jaminannya milik orang lain.
Minta bank meloloskan|0|Kreditnya macet di bulan pertama. Nama Anda ada di catatan.

satwa|Satwa sakit saat libur panjang|Orang utan demam, sementara tiketnya sudah terjual habis.
Tutup kandangnya dan jelaskan kepada pengunjung|2|Pengunjung menulis ucapan cepat sembuh. Ada yang menitipkan pisang.
Pindahkan ke kandang belakang|1|Pengunjung bertanya, petugas menjawab “sedang rapat”.
Tetap tampilkan karena sudah diumumkan|0|Fotonya beredar bersama tagar yang tidak menyenangkan.

bank|Laba tahun ini turun|Direksi mengusulkan bonus tetap dibagikan “demi semangat”.
Kaitkan bonus dengan perbaikan kredit macet|2|Semangatnya memang naik, kali ini untuk menagih.
Kurangi bonusnya separuh|1|Semangatnya ikut separuh.
Setujui penuh|0|Pemeriksa bertanya semangat apa yang dimaksud.
`, 1);

/* Kemampuan khas menurut tugas dan fungsi. perangkat daerah | judul (bintang: pilih kelurahan sasaran) | keterangan | jeda pekan | akibat | kabar */
const KHAS = bacaKhas(`
setda|Rapat staf dengan semua kepala dinas|Satukan prioritas pekan ini|2|layanan+2 h+3 k+1|Rapat selesai dalam 50 menit. Beberapa kepala dinas duduk sebentar karena tidak percaya.
setda|Evaluasi kinerja perangkat daerah|Bandingkan janji dengan hasilnya|4|k+3 layanan+2 h-1|Grafiknya jujur. Ruangannya hening.
setda|Percepat naskah kerja sama dan hukum|Bagian Hukum dan Tata Pemerintahan duduk satu meja|3|layanan+3 k+1|Naskah yang bolak-balik sejak April selesai sebelum makan siang.
setwan|Siapkan rapat paripurna|Kuorum, risalah, dan sound system|3|dprd+3 k+2|Mikrofonnya hidup semua. Itu prestasi yang jarang disebut.
setwan|Dampingi reses anggota dewan*|Aspirasi warga dicatat rapi|3|dprd+2 c+1 layanan+1|Ada 74 usulan. Tiga puluh di antaranya soal polisi tidur.
setwan|Buka risalah sidang untuk umum|Warga bisa membaca siapa bicara apa|4|c+3 layanan+2|Pembaca terbanyaknya ternyata anggota dewan sendiri.
inspektorat|Audit mendadak satu perangkat daerah|Datang tanpa pemberitahuan|3|i+3 layanan+2 h-3|Kuncinya “terbawa pulang”. Lima menit kemudian ada kunci cadangan.
inspektorat|Klinik konsultasi keuangan|Bertanya sebelum salah|2|layanan+2 h+4|Yang antre paling depan bendahara dengan mata panda.
inspektorat|Telusuri laporan pengaduan pegawai|Rahasia pelapor dijaga|4|i+3 c+2|Laporannya benar. Mobil dinas itu memang ikut mudik.
disdik|Kunjungi sekolah tanpa sambutan*|Lihat kelas, toilet, dan perpustakaan|2|didik+3 c+1|Toiletnya dibersihkan setelah Anda pergi, bukan sebelumnya. Itu temuan.
disdik|Buka jalur kembali sekolah*|Jemput anak yang berhenti belajar|4|didik+3 sosial+2|Empat anak kembali ke kelas. Satu langsung menanyakan jam istirahat.
disdik|Ratakan guru antarsekolah|Pindahkan dari yang berlebih ke yang kurang|6|didik+4 h-1|Dua guru matematika berpindah. Satu sekolah berpesta kecil.
dinkes|Pemantauan jentik serentak*|Bak mandi, vas bunga, dan ban bekas|2|sehat+3 c+1|Pemilik ban bekas berdalih itu pot masa depan.
dinkes|Posyandu dan cek tekanan darah gratis*|Untuk balita sampai lansia|3|sehat+3 sosial+1|Tensi tertinggi hari ini milik panitia.
dinkes|Inspeksi dapur dan kantin|Uji sampel makanan sekolah|3|sehat+3 didik+1|Sambalnya aman. Yang berbahaya hanya jumlahnya.
dpupr|Tambal jalan sebelum hujan*|Tim malam bekerja saat jalan sepi|2|lalin+3 c+2|Lubang yang sudah punya nama panggilan akhirnya ditutup.
dpupr|Keruk drainase*|Angkat sedimen dan sampah|3|banjir+4 sampah+1|Ditemukan dua sandal, satu galon, dan helm yang masih bagus.
dpupr|Periksa bangunan rawan|Kekuatan, izin, dan jarak dari sungai|4|hunian+3 tertib+1 p+2|Pemiliknya menunjukkan gambar rumah. Gambarnya buatan anaknya.
perkim|Bedah rumah tidak layak huni*|Atap, lantai, dan jamban|3|hunian+4 sosial+2|Pemilik rumah mengetuk lantai barunya berkali-kali, seolah menunggu dijawab.
perkim|Tata kampung kumuh*|Gang, saluran, dan ruang bermain|4|hunian+3 banjir+1|Gangnya kini cukup lebar untuk satu gerobak dan satu perdebatan.
perkim|Urus sertifikat tanah Pemkot|Bersama kantor pertanahan|5|hunian+2 layanan+2|Satu bidang ternyata sudah lama dipakai main voli. Garisnya dipertahankan.
dinsos|Perbarui data penerima bantuan*|Cek langsung ke rumah|3|sosial+4 c+2|Satu nama ternyata pemilik tiga kos. Ia ikut kaget, katanya.
dinsos|Jangkau warga telantar malam hari*|Selimut, makanan, dan rumah singgah|2|sosial+3 tertib+1|Seorang kakek bercerita sampai subuh. Relawannya lupa mengantuk.
dinsos|Gelar dapur umum siaga|Latihan memasak 500 porsi|4|sosial+2 banjir+2|Porsi ke-500 selesai tepat waktu. Garamnya selesai lebih dulu.
satpol|Patroli bersepeda*|Sapa warga dan pedagang|2|tertib+3 c+2|Teguran paling manjur ternyata didahului kalimat “sudah makan, Pak?”
satpol|Operasi reklame dan spanduk liar*|Tiang listrik bukan papan iklan|3|tertib+2 budaya+1 p+1|Terkumpul 86 spanduk. Enam belas di antaranya iklan sedot WC yang sama.
satpol|Sidang tipiring di tempat|Bersama pengadilan dan kejaksaan|4|tertib+4 c-1|Pelanggarnya mengaku khilaf, untuk ketiga kalinya tahun ini.
damkar|Latihan evakuasi di sekolah dan mal*|Sirene, asap buatan, dan hitungan waktu|3|banjir+2 didik+1 c+2|Anak TK keluar paling cepat. Pegawai kantor masih mencari jaket.
damkar|Cek hidran dan alat pemadam|Gedung ramai lebih dulu|3|banjir+2 tertib+2|Satu tabung ditemukan bekerja sebagai pengganjal pintu.
damkar|Layanan penyelamatan warga*|Cincin tersangkut, sarang tawon, dan kucing|2|c+4 layanan+1|Kucingnya turun sendiri begitu tangganya selesai dipasang.
dp3a|Buka pos aman perempuan dan anak*|Pendampingan sampai tuntas|3|sosial+4 c+2|Dua orang datang hanya untuk didengar. Itu juga layanan.
dp3a|Forum anak kota|Usulan ditulis dengan krayon|3|didik+2 sosial+2|Usulan nomor satu: taman tanpa orang dewasa yang merokok.
dp3a|Layanan KB keliling*|Konsultasi keluarga di balai RW|3|sehat+2 sosial+2|Bapak-bapaknya duduk paling belakang dan paling banyak bertanya.
dkpp|Pasar murah pangan*|Beras, telur, dan minyak|3|ekonomi+4 c+2|Telurnya habis dalam 40 menit. Antreannya tetap rukun.
dkpp|Vaksin rabies gratis*|Anjing, kucing, dan pemiliknya yang tegang|3|sehat+3 c+1|Kucingnya tenang. Pemiliknya perlu dipegangi.
dkpp|Kebun warga di lahan sempit*|Cabai di pot, lele di ember|3|ekonomi+2 hunian+2|Panen pertama: sebelas cabai dan satu lele yang sudah diberi nama.
dlh|Razia buang sampah sembarangan*|Bersama Satpol PP di titik langganan|2|sampah+3 tertib+1|Pelakunya berdalih menitipkan sebentar.
dlh|Dirikan bank sampah*|Pilah, timbang, tabung|3|sampah+4 ekonomi+1|Tabungan terbesar milik ibu yang mengumpulkan gelas plastik hajatan.
dlh|Uji limbah usaha*|Ambil sampel air di saluran|4|sampah+2 banjir+2|Airnya ungu di hari Senin dan hijau di hari Selasa. Pabriknya mudah ditebak.
dukcapil|Jemput bola KTP dan akta*|Petugas datang ke rumah lansia dan rumah sakit|2|layanan+4 c+2|Foto KTP-nya diulang empat kali. Yang kelima tetap terlihat kaget.
dukcapil|Sinkronkan data penduduk|Cocokkan dengan sekolah dan bantuan sosial|4|layanan+3 sosial+2|Tiga orang tercatat berumur 134 tahun. Mereka sehat, menurut data.
dukcapil|Layanan akhir pekan|Untuk warga yang bekerja di hari kerja|3|layanan+3 c+3|Sabtu pagi loketnya ramai. Warga heran kantornya buka.
dishub|Rekayasa lalu lintas satu arah*|Uji coba sepekan|3|lalin+4 c-1|Hari pertama kacau, hari ketiga lancar, hari kelima ada yang minta dipermanenkan.
dishub|Derek parkir liar*|Peringatan dulu, derek kemudian|2|lalin+3 tertib+1 p+2|Pemiliknya muncul tepat saat rodanya terangkat.
dishub|Tambah jam bus kota|Menyambung rel dan terminal|4|lalin+3 ekonomi+1 c+2|Penumpang terakhir pukul sembilan malam: tiga perawat dan satu badut.
diskominfo|Tangkal kabar bohong|Klarifikasi sebelum makan siang|2|layanan+2 c+3|Klarifikasinya dibagikan 4.000 kali. Hoaksnya masih menang tipis.
diskominfo|Satukan aplikasi layanan|Satu akun untuk semua dinas|5|layanan+5 h+1|Sebelas aplikasi menjadi satu. Kata sandinya tetap dilupakan.
diskominfo|Pasang internet publik*|Taman, balai RW, dan halte|3|layanan+2 didik+2|Taman mendadak ramai oleh orang yang menunduk.
dinkop|Klinik usaha kecil*|Izin, kemasan, dan pembukuan|2|ekonomi+3 c+1|Nama keripiknya diganti. Yang lama terdengar seperti nama penyakit.
dinkop|Sehatkan koperasi|Rapat anggota dan audit sederhana|4|ekonomi+3 i+1|Rapat anggotanya yang pertama sejak 2014. Konsumsinya mewah.
dinkop|Kurasi produk untuk hotel|Camilan lokal masuk kamar|4|ekonomi+3 budaya+2|Intip dan ampyang kini tidur di hotel berbintang.
disnaker|Bursa kerja|Lamaran dibaca di tempat|4|ekonomi+4 c+2|Seorang pelamar diterima sebelum sempat gugup.
disnaker|Damaikan sengketa buruh|Mediasi sampai ada tanda tangan|3|ekonomi+2 tertib+2|Kedua pihak akhirnya sepakat pada satu hal: rapatnya terlalu lama.
disnaker|Pelatihan kerja gratis*|Las, barista, dan menjahit|3|ekonomi+3 didik+1|Lulusan barista menyajikan kopi untuk lulusan las. Meja barnya buatan yang las.
dpmptsp|Layanan izin satu hari|Khusus usaha kecil|3|layanan+3 ekonomi+3|Izinnya terbit sebelum es teh pemohon habis.
dpmptsp|Temui calon investor|Peta lahan dan aturan yang jelas|4|ekonomi+4 p+1|Ia menanyakan pajak, tenaga kerja, dan tempat makan selat.
dpmptsp|Mal pelayanan keliling*|Semua loket dalam satu tenda|3|layanan+4 c+1|Tendanya sempit, urusannya selesai.
dispora|Senam dan jalan sehat*|Musik dangdut, peserta segala umur|2|sehat+2 c+3|Instrukturnya kalah stamina dengan rombongan nenek-nenek.
dispora|Pencarian bakat atlet muda|Lari, renang, dan silat|4|didik+3 sehat+1|Tercepat di lintasan: anak yang biasa mengejar layangan.
dispora|Perbaiki lapangan kampung*|Garis, gawang, dan lampu|3|sehat+2 hunian+2|Gawang sandalnya pensiun dengan hormat.
dispersip|Perpustakaan keliling*|Buku datang ke gang|2|didik+3 c+1|Buku resep keluar sebelas kali. Novelnya dibaca sopirnya.
dispersip|Selamatkan arsip tua|Pindai sebelum dimakan rayap|4|layanan+2 budaya+2|Ditemukan peta kota tahun 1930. Kemacetannya sudah digambar.
dispersip|Kelas menulis dan literasi digital|Untuk pelajar dan orang tua|3|didik+3 layanan+1|Seorang nenek menulis kisah hidupnya. Bab satu sudah 40 halaman.
disdag|Operasi pasar*|Tekan harga bahan pokok|2|ekonomi+4 c+2|Harga cabai turun. Yang masih pedas tinggal komentar warganet.
disdag|Tata pedagang kaki lima*|Lokasi, jam buka, dan tenda seragam|3|ekonomi+2 tertib+3 p+3|Tendanya seragam. Resep nasi liwetnya tetap rahasia masing-masing.
disdag|Tera ulang timbangan pasar|Satu kilogram harus satu kilogram|3|ekonomi+3 c+3|Satu timbangan kedapatan terlalu optimistis.
disbudpar|Gelar pentas di kampung*|Wayang, keroncong, dan tari|2|budaya+3 c+2|Dalangnya menyelipkan sindiran. Semua pejabat tertawa sedikit terlambat.
disbudpar|Rawat bangunan cagar budaya*|Cat, atap, dan cerita sejarahnya|4|budaya+4|Tukangnya menemukan tanda tangan tukang tahun 1911.
disbudpar|Promosikan wisata bersama|Hotel, keraton, dan pelaku usaha|3|budaya+3 ekonomi+2 p+1|Slogannya diperdebatkan tiga jam. Yang menang usulan tukang parkir.
bappeda|Musrenbang yang sungguh mendengar*|Usulan warga masuk rencana|4|layanan+3 c+3|Usulan yang sama sejak 2016 akhirnya punya nomor anggaran.
bappeda|Selaraskan program antardinas|Hapus kegiatan yang kembar|3|layanan+3 h+2 k+1|Ada tiga dinas menanam pohon di taman yang sama. Tamannya sudah jadi hutan.
bappeda|Pantau proyek besar|Cek lapangan, bukan hanya grafik|3|lalin+2 hunian+2 k+1|Grafiknya 80 persen. Bangunannya sependapat, kira-kira.
brida|Uji coba inovasi warga*|Alat pilah sampah sampai kompor hemat|3|sampah+2 ekonomi+2|Kompornya hemat. Penemunya boros bicara.
brida|Riset kebijakan kilat|Data dulu, keputusan kemudian|3|layanan+3 m+2|Kesimpulannya satu kalimat. Lampirannya 112 halaman.
brida|Lomba inovasi perangkat daerah|Yang dipakai warga yang menang|5|layanan+3 h+2 k+1|Pemenangnya mesin antrean yang bisa meminta maaf.
bapenda|Pekan panutan pajak|Pejabat membayar lebih dulu|4|p+6 c+3|Seluruh pejabat mengantre. Dua orang lupa membawa SPPT.
bapenda|Audiensi dengan pelaku usaha|Hotel, restoran, dan hiburan|3|p+4 ekonomi+1|Mereka mengeluh dengan rapi, lalu sepakat melapor daring.
bapenda|Cocokkan data dengan perizinan|Bersama DPMPTSP dan DPUPR|4|p+5 h+2|Sebanyak 212 usaha punya izin tetapi belum pernah melapor pajak.
bpkad|Percepat pencairan belanja|Berkas lengkap dibayar pekan ini|3|layanan+3 h+4|Telepon Anda berdering, kali ini untuk berterima kasih.
bpkad|Lacak aset yang hilang|Dari kendaraan sampai kursi rapat|4|layanan+2 i+2 p+2|Tujuh belas kursi rapat ditemukan di rumah makan. Pemiliknya mengaku beli bekas.
bpkad|Tutup buku tepat waktu|Laporan keuangan siap diperiksa|6|k+4 i+2|Selisihnya nol rupiah. Bendahara memotret layarnya.
bkpsdm|Uji kompetensi pejabat|Cocokkan orang dengan pekerjaannya|4|layanan+3 k+2|Satu pejabat ternyata sangat berbakat, di bidang yang lain.
bkpsdm|Tertibkan kehadiran pegawai|Absen wajah, bukan titip jari|3|k+2 layanan+2 h-1|Seseorang tertangkap mencoba absen memakai foto keluarganya.
bkpsdm|Sekolah pelayanan|Belajar menyapa dan menyelesaikan|3|layanan+4 c+2|Latihan pertama: tersenyum tanpa terlihat menahan sakit gigi.
kesbangpol|Forum kerukunan warga*|Tokoh agama dan pemuda satu meja|3|tertib+3 sosial+2|Sepakat soal pengeras suara. Belum sepakat soal kuah opor.
kesbangpol|Pendidikan politik pemula|Pelajar belajar memilih|4|didik+2 tertib+2|Simulasi pemilunya dimenangkan calon nomor tiga, seekor kucing sekolah.
kesbangpol|Deteksi dini kerawanan|Kumpulkan informasi sebelum ramai|2|tertib+4|Yang dikira rapat gelap ternyata arisan mati lampu.
bpbd|Simulasi banjir di bantaran*|Jalur evakuasi dan titik kumpul|3|banjir+4 c+2|Warga sampai di titik kumpul dalam sembilan menit, lengkap dengan burung peliharaan.
bpbd|Pasang alat pantau tinggi air*|Peringatan masuk ke ponsel warga|4|banjir+4 layanan+1|Alarm pertama berbunyi. Penyebabnya anak-anak berenang.
bpbd|Isi gudang logistik|Tenda, selimut, dan perahu|3|banjir+3|Perahunya enam. Dayungnya, setelah dicari, juga enam.
kec|Safari kelurahan*|Camat berkantor sehari di kelurahan|2|layanan+2 c+3|Warga mengira ada masalah besar. Setelah tahu tidak ada, mereka membawakan beberapa.
kec|Rapat lurah se-kecamatan|Saling pinjam alat dan pengalaman|2|layanan+2 h+2 k+1|Mesin pemotong rumput kini punya jadwal keliling yang lebih padat dari Camat.
kec|Kerja bakti serentak*|Semua RW di pagi yang sama|3|sampah+3 banjir+2 c+1|Sampahnya empat truk. Nasi bungkusnya kurang enam.
kec|Mediasi antarkelurahan*|Batas, saluran, dan suara hajatan|3|tertib+3 hunian+1|Kedua kelurahan berdamai dan langsung mengadakan voli bersama.
`);
/* Kegiatan menurut jenjang. s staf, m ahli muda dan pengawas, p administrator, k pimpinan perangkat daerah, d Sekda, w Wali Kota, v Wakil Wali Kota, h staf ahli dan asisten */
const KJENJANG = bacaKhas(`
s|Magang sehari di dinas lain|Belajar cara kerja kantor sebelah|2|m+3 h+3|Kantor sebelah punya printer yang tidak macet. Anda pulang dengan perasaan campur aduk.
s|Bantu loket yang antreannya panjang|Bukan tugas Anda, tetapi perlu|1|c+3 k+1 s+2|Antrean habis pukul dua. Seorang warga memberi Anda permen.
s|Rapikan arsip digital kantor|Beri nama berkas yang masuk akal|3|layanan+1 k+2|“Final_revisi_fix_beneran.docx” kini tinggal satu.
s|Ikut kelompok belajar ujian dinas|Tiga orang, satu termos kopi|2|m+4 s-2|Kopinya habis di bab dua. Bab tiganya tetap selesai.
s|Jadi pembawa acara dadakan|Pembawa acara aslinya terjebak macet|3|c+2 m+2 s+4|Anda salah menyebut satu gelar. Pemiliknya justru senang karena naik satu tingkat.
m|Periksa pekerjaan di lapangan|Cocokkan laporan dengan kenyataan|1|k+2 layanan+1|Fotonya benar, tempatnya benar, tahunnya yang salah.
m|Latih staf baru|Dari surat sampai cara menolak dengan sopan|2|t+6 k+1|Staf baru langsung mempraktikkannya kepada Anda.
m|Benahi satu prosedur|Hilangkan langkah yang tidak ada gunanya|3|layanan+3 k+2|Satu paraf dihapus. Pemilik parafnya butuh waktu untuk menerimanya.
m|Temu warga di jam istirahat|Dengar keluhan sambil makan soto|2|c+3 tertib+1|Keluhannya banyak. Sotonya jadi gratis, lalu Anda bayar juga.
p|Rapat bidang tanpa salindia|Tiga masalah, tiga penanggung jawab|1|k+2 t+3|Rapat selesai 25 menit. Seorang peserta masih menunggu salindia pertama.
p|Tinjau capaian program|Angka, foto, dan penerima manfaat|2|k+2 layanan+2|Satu program berhasil diam-diam. Pelaksananya malu ketika dipuji.
p|Susun kerangka anggaran bidang|Kebutuhan dulu, keinginan belakangan|4|layanan+2 m+2|Kursi pijat dicoret dari daftar kebutuhan.
p|Wakili pimpinan di forum provinsi|Bawa data, bukan hanya map|4|m+3 h+2 c+1|Pertanyaan tersulit dijawab dengan tabel buatan staf Anda.
k|Buka aduan langsung di lobi|Kepala dinas duduk di meja depan|2|c+4 layanan+2|Warga pertama mengira Anda petugas baru dan memberi semangat.
k|Rapikan target kinerja kantor|Sedikit, jelas, dan bisa dihitung|4|k+4 layanan+2|Dari 41 target menjadi 9. Semua hafal, termasuk satpam.
k|Presentasi di depan Wali Kota|Lima menit, tanpa kata “insyaallah aman”|3|k+3 h+1 s+4|Wali Kota bertanya satu hal, dan jawabannya ada di halaman pertama.
k|Bertemu komunitas dan akademisi|Cari kritik sebelum viral|3|c+3 m+2|Kritiknya tajam. Untungnya disampaikan sambil makan tahu kupat.
h|Koordinasi lintas perangkat daerah|Urai tugas yang saling menunggu|1|h+4 layanan+2|Dua dinas saling menunggu surat yang sama. Suratnya ada di meja ketiga.
h|Kunjungi titik masalah bersama tiga dinas|Semua melihat hal yang sama|2|lalin+1 sampah+1 banjir+1 h+3|Debat di ruang rapat sebulan selesai di pinggir selokan sepuluh menit.
h|Siapkan bahan keputusan pimpinan|Tiga pilihan dan satu rekomendasi|2|k+3 m+2|Pimpinan memilih rekomendasi Anda dan mengaku memikirkannya sejak lama.
d|Coffee morning kepala dinas|Masalah berat dibahas sebelum pukul delapan|1|h+4 k+1|Dua dinas yang bersaing ternyata sama-sama suka pisang goreng.
d|Pantau serapan anggaran|Yang lambat duduk paling depan|2|layanan+3 k+2 h-1|Kursi depan mendadak menjadi tempat yang dihindari.
d|Tinjau pelayanan malam|Puskesmas, damkar, dan posko|3|sehat+2 c+3|Petugas jaga menawarkan mi instan. Anda bertanya lebih lama daripada makannya.
w|Berkantor di kelurahan*|Sehari penuh menerima warga|1|c+3 layanan+1|Warga antre sejak subuh. Ada yang hanya ingin memastikan Anda sungguhan.
w|Gowes pagi memeriksa kota*|Lubang jalan terasa langsung|1|lalin+2 sampah+1 c+2|Ada 14 lubang. Anda hafal semuanya, terutama yang ke-9.
w|Makan malam dengan juru parkir dan penyapu jalan|Dengar kota dari yang paling pagi bangun|2|sampah+2 lalin+1 c+4|Penyapu jalan tahu pukul berapa setiap toko membuang sampah.
w|Pidato arah kota|Pendek, jelas, dan bisa ditagih|4|c+4 dprd+1 k+2|Pidatonya tujuh menit. Tepuk tangannya sebagian karena itu.
w|Bertemu tokoh kampung dan sesepuh*|Mendengar sebelum memutuskan|2|budaya+2 c+3 tertib+1|Sesepuhnya berbicara dalam perumpamaan. Ajudan Anda mencatat semuanya, termasuk soal kebo.
v|Pimpin rapat penanggulangan kemiskinan|Satu data, satu daftar keluarga|1|sosial+4 k+1|Daftarnya berkurang karena datanya benar, bukan karena dihapus.
v|Pantau penurunan stunting*|Posyandu, dapur, dan air bersih|2|sehat+4 c+2|Seorang balita menimbang Anda dengan tatapan sebelum ditimbang.
v|Pantau hasil temuan pemeriksaan|Dinas menjawab satu per satu|2|layanan+3 k+2 i+1|Temuan lama ditutup. Mapnya akhirnya bisa pensiun.
v|Sambangi pemuda dan karang taruna*|Olahraga, musik, dan pekerjaan|2|didik+2 ekonomi+1 c+3|Mereka meminta panggung dan wifi. Urutannya sempat diperdebatkan.
`);
