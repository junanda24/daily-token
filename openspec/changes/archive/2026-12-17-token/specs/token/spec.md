# Spec — TOKEN!

## Requirement: Golongan & tarif
App SHALL menyediakan pilihan golongan 450 subsidi, 900 subsidi, 900 RTM, 1300, 2200, 3500 VA dengan tarif Triwulan IV 2026, plus slider PPJ 0–10% dan biaya admin token.
- WHEN pengguna memilih 1300 VA THEN tarif tampil Rp1.444,70/kWh.

## Requirement: Inventaris peralatan
App SHALL menyediakan preset profil (Anak Kos, Kontrakan, Keluarga) dan katalog peralatan yang bisa ditambah/dihapus, tiap item watt, jam/hari, jumlah, dan duty cycle dapat diubah.
- WHEN preset Anak Kos dipilih THEN daftar peralatan kos terisi dan total kWh/hari terhitung.
- WHEN watt/jam diubah THEN semua hasil (kWh, biaya, ranking, token) berubah seketika.

## Requirement: Ranking biang boros
App SHALL mengurutkan peralatan dari biaya/bulan terbesar dengan bar proporsional dan persentase kontribusi.
- WHEN ada peralatan THEN item termahal berada di posisi pertama dengan label biang boros.

## Requirement: Token ke hari
App SHALL mengonversi nominal token (20rb–1jt + custom) menjadi kWh bersih setelah PPJ & admin, lalu hari bertahan dan perkiraan tanggal habis berdasarkan pemakaian harian.
- WHEN token Rp100.000 dipilih di 1300 VA PPJ 10% THEN kWh = 100000/1,10/1444,70 ≈ 62,93 kWh.

## Requirement: Cek MCB
App SHALL membandingkan beban puncak simultan (total watt semua peralatan aktif) terhadap daya tersambung dan memberi status aman/waspada/jepret.
- WHEN beban puncak melebihi VA THEN status jepret tampil.

## Requirement: Simulasi hemat
App SHALL menyediakan toggle what-if (mis. AC naik 2°C ≈ hemat 10% energi AC, timer water heater, lampu LED) yang menampilkan penghematan Rp/bulan tanpa mengubah data asli.
- WHEN toggle hemat aktif THEN angka penghematan tampil dan total sesudah hemat lebih kecil.

## Requirement: Persistensi & berbagi
App SHALL menyimpan state di localStorage dan menyediakan tombol salin ringkasan untuk WhatsApp.
- WHEN halaman dimuat ulang THEN konfigurasi terakhir kembali.
