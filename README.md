# TOKEN! — Detektif Listrik Rumah

Web app audit listrik rumah tangga Indonesia. Bukan cuma "token 100 ribu dapat berapa kWh" — TOKEN! menjawab pertanyaan yang sebenarnya bikin penasaran tiap token bunyi tit-tit tengah malam: **peralatan mana yang diam-diam menghabiskan tokenmu, kapan token berikutnya habis, dan kebiasaan apa yang paling menghemat.**

Rilis: 17 Desember 2026 · Jenis: web app (frontend-only, tanpa backend) · Hasil: artifact `token-detektif-listrik-rumah` di Muse · Repo: https://github.com/junanda24/daily-token

## Kenapa ide ini

Kalkulator token yang beredar cuma mengonversi rupiah ke kWh. Padahal kejutan sebenarnya ada di inventaris rumah: kulkas 100W yang kompresornya jalan 24 jam bisa mengalahkan AC dalam biaya bulanan, dan dispenser yang "cuma standby" ternyata ikut makan token tiap hari. TOKEN! membalik urutannya — mulai dari peralatanmu, baru ke token.

## Fitur

- **6 golongan tarif PLN Triwulan IV 2026** (Okt–Des 2026, tetap per keputusan ESDM): 450 VA subsidi Rp415/kWh, 900 VA subsidi Rp605, 900 VA RTM Rp1.352, 1.300/2.200 VA Rp1.444,70, 3.500 VA Rp1.699,53.
- **PPJ/PBJT 0–10%** (pajak daerah, maks 10%, beda tiap daerah) + biaya admin token yang bisa diatur.
- **3 preset profil**: Anak Kos, Kontrakan, Keluarga (default Keluarga: 18,28 kWh/hari ≈ Rp871.501/bulan di 1.300 VA PPJ 10%).
- **Inventaris peralatan**: katalog 16 alat + alat khusus; watt, jam/hari, jumlah, dan duty cycle (untuk kulkas/freezer/dispenser) semua bisa diedit, hasil berubah seketika.
- **Ranking Biang Boros**: urutan biaya/bulan terbesar dengan bar proporsional, persentase kontribusi, dan insight dari angka aslimu.
- **Panel token**: denominasi Rp20rb–Rp1jt + nominal bebas → kWh bersih setelah PPJ & admin, berapa hari bertahan, perkiraan tanggal habis, tabel perbandingan semua denominasi, peringatan tit-tit bila token < 3 hari. Contoh: Rp100.000 di 1.300 VA PPJ 10% = 62,93 kWh ≈ 3,4 hari untuk preset Keluarga.
- **Cek MCB**: beban puncak simultan (asumsi semua nyala bersamaan) vs daya tersambung — Aman / Waspada / Rawan Jepret dengan gauge.
- **Simulasi Hemat**: 5 toggle what-if (AC naik 2°C, dispenser mati malam, lampu LED, timer water heater, kulkas tidak terlalu dingin) yang menampilkan penghematan Rp/bulan tanpa mengubah data asli; toggle nonaktif bila alatnya tidak ada.
- **Salin ringkasan WhatsApp** satu ketuk.
- Display LCD ala meteran prabayar, mobile-first, tanpa aset eksternal.

## Cara pakai

1. Pilih golongan daya rumahmu dan atur PPJ daerahmu.
2. Pilih preset terdekat, lalu sesuaikan daftar peralatan (tambah/hapus/edit watt & jam).
3. Lihat ranking Biang Boros — itu tersangka utamamu.
4. Cek panel token untuk tahu nominal berapa yang cukup sampai tanggal gajian.
5. Nyalakan toggle hemat untuk melihat penghematan sebelum benar-benar mengubah kebiasaan.

## Menjalankan dari source

Satu file HTML mandiri, tanpa build:

```bash
open src/index.html        # atau klik dua kali file-nya
```

Verifikasi mandiri (jsdom, 24 cek):

```bash
NODE_PATH=~/workspace/tagihkandulu/node_modules node tests/verify.js
# 24/24 hijau (2 run stabil, 0 error)
```

## Rumus

- kWh/hari per alat = watt × jam × jumlah × duty cycle / 1000
- Biaya/bulan = kWh/hari × 30 × tarif × (1 + PPJ)
- kWh token = (nominal − admin) / (1 + PPJ) / tarif
- Hari bertahan = kWh token / kWh per hari
- Beban puncak = Σ watt × jumlah (asumsi simultan, diberi label di app)

## Tech stack

HTML + CSS + JavaScript vanilla satu file (`src/index.html`, hasil export artifact Muse), tanpa framework, tanpa CDN, tanpa backend. State di memori halaman.

## Struktur

```
src/index.html        # app utuh (satu file)
tests/verify.js       # verifikasi jsdom 24 cek
openspec/changes/archive/2026-12-17-token/   # proposal, spec, design, tasks
README.md
```

## Catatan build

- Tarif diverifikasi dari pemberitaan penetapan Triwulan IV 2026 (ESDM, 30 Sep 2026; berlaku s.d. 31 Des 2026). Tarif bisa berubah per triwulan — angka di app adalah snapshot periode itu dan diberi label.
- PPJ diatur perda masing-masing daerah (maks 10% menurut UU HKPD), jadi dibuat slider, bukan angka mati.
- **Keterbatasan jujur**: artifact statis Muse tidak menyimpan isian antar kunjungan (localStorage dilarang di halaman statis), jadi konfigurasi kembali ke preset Keluarga saat dibuka ulang. Requirement persistensi di spec dicatat sebagai tidak terpenuhi di ledger; versi server-backed bisa menyusul bila diinginkan.
- Bukan aplikasi resmi PLN; hasil adalah perkiraan dari watt nameplate dan jam pakai yang kamu masukkan.
- Tidak di-deploy ke Vercel dan tidak ada registry publish — keputusan itu milik Junan.
