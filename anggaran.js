// Anggaran kantor: Pengguna Anggaran (PA), Kuasa Pengguna Anggaran (KPA), dan peran pejabat pembuat komitmen (PPK).
// Acuan: PP 12/2019 dan Permendagri 77/2020 (PA, KPA, PPTK, PPK-SKPD, uang persediaan), Perpres 46/2025 (batas pengadaan langsung).
// Dana operasional pribadi jabatan hanya ada untuk kepala daerah dan wakilnya (PP 109/2000). Kepala dinas memakai uang persediaan kantor.
// Batas pengadaan langsung dalam juta rupiah: b barang, j jasa lainnya, k konstruksi, s konsultansi.
const BATASPL = {b: 200, j: 200, k: 400, s: 100}, JENISP = {b: 'Barang', j: 'Jasa lainnya', k: 'Pekerjaan konstruksi', s: 'Jasa konsultansi'};
const CARAP2 = {e: ['E-purchasing', 'Belanja lewat katalog elektronik'], l: ['Pengadaan langsung', 'Untuk nilai kecil di bawah batas'], t: ['Tender atau seleksi', 'Terbuka untuk semua penyedia'], p: ['Pecah menjadi beberapa paket kecil', 'Supaya semuanya bisa pengadaan langsung']};
// [perangkat daerah atau *, nama, jenis, nilai juta, 1 bila ada di katalog, bidang]
const PAKET = [
 ['*', 'Laptop dan printer pelayanan', 'b', 180, 1, 'layanan'], ['*', 'Kursi ruang tunggu warga', 'b', 95, 1, 'layanan'], ['*', 'Jasa kebersihan kantor setahun', 'j', 160, 0, 'layanan'], ['*', 'Perbaikan atap kantor yang bocor', 'k', 240, 0, 'layanan'], ['*', 'Kajian kepuasan warga', 's', 85, 0, 'layanan'], ['*', 'Rak arsip dan alat pindai', 'b', 70, 0, 'layanan'],
 ['disdik', 'Rehabilitasi ruang kelas', 'k', 780, 0, 'didik'], ['disdik', 'Buku bacaan sekolah dasar', 'b', 320, 1, 'didik'], ['dinkes', 'Alat pemeriksaan posyandu', 'b', 410, 1, 'sehat'], ['dinkes', 'Perbaikan ruang tunggu puskesmas', 'k', 350, 0, 'sehat'],
 ['dpupr', 'Perbaikan jalan lingkungan', 'k', 1900, 0, 'lalin'], ['dpupr', 'Normalisasi saluran', 'k', 380, 0, 'banjir'], ['dpupr', 'Perencanaan jembatan kecil', 's', 220, 0, 'lalin'], ['perkim', 'Peningkatan sanitasi kampung', 'k', 650, 0, 'banjir'], ['perkim', 'Perbaikan rumah tidak layak huni', 'k', 390, 0, 'sosial'],
 ['dishub', 'Pemeliharaan lampu lalu lintas', 'j', 175, 0, 'lalin'], ['dishub', 'Rambu dan marka jalan', 'b', 460, 1, 'lalin'], ['dlh', 'Gerobak sampah kelurahan', 'b', 190, 0, 'sampah'], ['dlh', 'Truk pengangkut sampah', 'b', 1250, 1, 'sampah'], ['dlh', 'Uji mutu air sungai', 's', 90, 0, 'sampah'],
 ['disdag', 'Perbaikan lantai dan talang pasar', 'k', 720, 0, 'ekonomi'], ['disdag', 'Tera ulang timbangan pasar', 'j', 80, 0, 'ekonomi'], ['satpol', 'Sepatu dan rompi lapangan', 'b', 140, 1, 'tertib'], ['satpol', 'Kendaraan patroli', 'b', 560, 1, 'tertib'], ['damkar', 'Selang dan alat pelindung', 'b', 480, 1, 'tertib'], ['bpbd', 'Perahu karet dan pelampung', 'b', 170, 0, 'banjir'],
 ['dinsos', 'Paket bantuan lansia', 'b', 260, 1, 'sosial'], ['dispora', 'Perbaikan lapangan kelurahan', 'k', 395, 0, 'sosial'], ['disbudpar', 'Panggung pentas akhir pekan', 'j', 190, 0, 'budaya'], ['kec', 'Perbaikan pendopo kecamatan', 'k', 280, 0, 'layanan'], ['kec', 'Paving gang kelurahan', 'k', 190, 0, 'lalin'], ['kec', 'Tenda dan pengeras suara warga', 'b', 60, 0, 'sosial']];
// Belanja uang persediaan: [kunci, nama, keterangan, juta, akibat, kabar, 1 bila melanggar]
const OPSU = [
 ['lapangan', 'BBM dan peralatan lapangan', 'Tim lapangan bergerak lebih cepat', 12, 'k+2 x+1', ['Mobil dinas akhirnya tidak didorong lagi.', 'Tangki penuh, semangat ikut penuh.']],
 ['rapat', 'Rapat kerja dan konsumsi', 'Semangat bawahan naik', 8, 'k+1', ['Notulen rapat selesai dalam satu jam. Lemper habis dalam enam menit.', 'Rapatnya pendek karena kopinya enak.']],
 ['warga', 'Layanan jemput bola', 'Kepercayaan warga naik', 15, 'c+3 layanan+1', ['Meja layanan dibuka di balai warga. Yang antre lebih banyak daripada yang nonton.', 'Seorang nenek mengurus tiga berkas sekaligus dan pulang membawa stiker.']],
 ['servis', 'Servis alat dan perbaikan kecil', 'Bidang utama kantor Anda membaik', 14, 'x+2', ['Pendingin ruangan berhenti meneteskan air ke berkas.', 'Alat yang rusak sejak tahun lalu ternyata hanya butuh satu baut.']],
 ['pribadi', 'Pinjam dulu untuk keperluan pribadi', 'Uang masuk tabungan Anda. Ini pelanggaran dan bisa ketahuan', 20, '', ['Bendahara menatap Anda lama sekali, lalu mencatatnya di buku yang berbeda.'], 1]];
// Tiga pilihan di meja pengguna anggaran
const KPAQ = bacaTiga(`
Nota kosong bertanda tangan|Bendahara menyodorkan tiga kuitansi kosong. “Tanda tangan dulu, isinya menyusul.”
Kembalikan dan minta bukti belanja yang lengkap|2|Bukti lengkap datang sore itu. Jumlahnya ternyata lebih kecil.
Tanda tangani satu, sisanya besok|1|Yang satu itu membuat Anda sulit tidur.
Tanda tangani semuanya karena sudah percaya|0|Pemeriksa bertanya kenapa warung makan menjual ban mobil.

Paket yang ingin dipecah|Kabid mengusulkan pekerjaan Rp900 juta dibagi tiga. “Biar cepat, tidak perlu tender.”
Tolak, siapkan tender sejak awal triwulan|2|Tendernya selesai tepat waktu. Penawarannya malah lebih murah.
Tanya dulu ke bagian pengadaan barang dan jasa|1|Jawabannya sama: tidak boleh dipecah. Sepekan terlewat.
Setujui, asal nama paketnya berbeda|0|Tiga paket, satu lokasi, satu tukang. Auditor menemukannya dalam sepuluh menit.

Perjalanan dinas yang tidak berjalan|Laporan perjalanan dua hari sudah rapi, tetapi orangnya terlihat di kantor.
Batalkan pembayaran dan minta penjelasan tertulis|2|Ternyata perjalanannya ditunda. Uangnya tidak jadi keluar.
Bayar separuh sebagai jalan tengah|1|Tidak ada aturan yang mengenal perjalanan separuh.
Bayar saja karena laporannya bagus|0|Foto laporannya memuat kalender tahun lalu.

Bendahara merangkap semuanya|PPTK pindah tugas. Bendahara menawarkan diri memegang kegiatan sekaligus memeriksa tagihannya.
Tunjuk orang lain agar tugasnya tetap terpisah|2|Dua orang memeriksa, satu orang membayar. Semua tidur nyenyak.
Izinkan sementara sampai akhir bulan|1|Akhir bulan menjadi akhir triwulan.
Setujui karena ia paling paham|0|Ia memang paling paham, termasuk cara menyembunyikan selisih.

Belanja di pengujung tahun|Anggaran masih tersisa banyak. Staf mengusulkan 40 kursi baru, padahal kursi lama masih bagus.
Biarkan sisanya kembali ke kas daerah|2|Bappeda mencatat efisiensi Anda. Kursi lama ikut lega.
Alihkan ke pemeliharaan yang memang direncanakan|1|Berguna, meski tukangnya bekerja sampai malam tahun baru.
Beli semuanya supaya serapan tinggi|0|Kursinya kini menghalangi pintu darurat.

Rekanan menagih sebelum selesai|“Tinggal dicat, Pak, Bu. Dibayar penuh dulu, ya?” Dindingnya belum ada.
Bayar sesuai kemajuan pekerjaan yang diperiksa|2|Dindingnya berdiri dalam dua pekan. Uang memang alat pertukangan.
Tahan semua sampai benar-benar selesai|1|Pekerjaan selesai, tetapi tukangnya sempat mogok.
Bayar penuh dengan surat janji|0|Surat janjinya rapi. Rekanannya pindah alamat.

Honor untuk nama yang sama|Satu pegawai tercantum di lima tim kegiatan dalam bulan yang sama.
Coret yang melampaui aturan dan susun ulang timnya|2|Empat pegawai lain senang akhirnya diajak.
Minta ia memilih sendiri dua tim|1|Ia memilih yang honornya paling besar. Tentu saja.
Loloskan karena ia memang rajin|0|Menurut daftar hadir, ia rapat di lima tempat pada jam yang sama.

Pemeriksa datang pagi-pagi|Tim pemeriksa meminta bukti belanja enam bulan. Lemarinya terkunci dan kuncinya dibawa cuti.
Buka salinan digital dan dampingi pemeriksaan|2|Pemeriksaan selesai sebelum makan siang. Temuannya hanya satu salah ketik.
Minta waktu dua hari untuk menata berkas|1|Dua hari cukup, dan seisi kantor belajar arti lembur.
Katakan berkasnya sedang direnovasi|0|Tidak ada yang tahu cara merenovasi berkas. Pemeriksa juga tidak.
`, '*');
