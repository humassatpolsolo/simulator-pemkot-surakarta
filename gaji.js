// Penghasilan bulanan dalam ratus ribu rupiah (1 = Rp100 ribu), sebelum pajak dan potongan.
// Gaji pokok PNS: PP 5/2024, terendah dan tertinggi per golongan II/a sampai IV/e. Tidak ada kenaikan untuk 2026.
const GPOK = [[21.84, 36.434], [23.85, 37.975], [24.859, 39.582], [25.911, 41.256], [27.857, 45.752], [29.036, 47.688], [30.264, 49.705], [31.544, 51.807], [32.878, 53.999], [34.269, 56.283], [35.719, 58.664], [37.23, 61.145], [38.804, 63.732]];
// Tunjangan jabatan struktural: Perpres 26/2007.
const TJAB = {Ia: 55, Ib: 43.75, IIa: 32.5, IIb: 20.25, IIIa: 12.6, IIIb: 9.8, IVa: 5.4, IVb: 4.9, u: 1.85};
// TPP Pemkot Surakarta: Keputusan Wali Kota 800.1.11.13/120 Tahun 2025, dari pemberitaan Solopos 10 Maret 2025.
// Baris bertanda 1 adalah perkiraan permainan karena angkanya tidak ditemukan.
const TPPS = {sekda: [310, 0], inspektur: [210, 0], asisten: [160, 0], kadis: [140, 0], bpkad: [185, 0], sahli: [130, 0], sekdin: [91.5, 0], kabag: [91, 0], bpbd: [92.5, 0], camat: [87.5, 0], irban: [105, 1], kabid: [80, 1], madya: [80, 1], lurah: [65.5, 0], kasubag: [52, 1], muda: [48, 1], fung: [40, 0], staf3: [34, 1], staf2: [30, 1]};
// TPP Pemprov Jawa Tengah: Pergub 43/2022, komponen beban kerja. Tukin Kemendagri: Perpres 123/2018, kelas jabatan diperkirakan.
const TPPJ = {'-3': [53, 1], '-2': [90, 0], '-1': [120, 0], 0: [172.5, 0], biro: [170, 0], 1: [300, 0]}, TUKIN = {'-3': [39.16, 1], '-2': [50.792, 1], '-1': [98.96, 1], 0: [192.8, 1], 1: [275.775, 1], 2: [332.4, 1], 3: [332.4, 1]};
// Pimpinan daerah: PP 59/2000 dan Keppres 68/2001. DPRD: PP 18/2017 dan Perwali Surakarta 28/2022.
const GPIM = {wali: [['Gaji pokok', 21], ['Tunjangan jabatan', 37.8]], wakil: [['Gaji pokok', 18], ['Tunjangan jabatan', 32.4]], leg: [['Uang representasi dan tunjangan jabatan', 38.6], ['Tunjangan komunikasi intensif', 147], ['Tunjangan perumahan', 122], ['Tunjangan transportasi', 102.95]], calon: [['Usaha dan honor pribadi', 60]]};
