# Design — TOKEN!

## Stack
Web artifact static, satu file HTML (CSS+JS inline) agar export ke repo utuh. Mobile-first, tanpa framework runtime — hitungan murni fungsi deterministik, mudah diverifikasi jsdom.

## Arsitektur (ARCHITECTURE.md — single-file section discipline)
Section berurutan: DATA (tarif, katalog, preset) → STATE (satu objek + localStorage) → CALC (fungsi murni: kwhItem, totals, tokenKwh, peak) → RENDER (per panel) → EVENTS. Tidak ada state global tersebar; lima keranjang: server state = tidak ada, client state = konfigurasi rumah, URL state = tidak ada, form state = input peralatan, UI state = panel aktif/toggle hemat.

## Visual
Mode Operate (local-impeccable): scanability utama. Dunia visual "meteran prabayar malam hari": latar arang pekat, aksen kuning voltase, angka tabular besar seperti display LCD meteran, bar ranking seperti indikator beban. Delight: display LCD berkedip halus saat token < 3 hari (seperti bunyi tit-tit), animasi bar ranking, angka count-up saat preset diganti. Kontras teks ≥4.5:1, target sentuh ≥44px, hormati prefers-reduced-motion.

## Rumus
- kWh/hari item = watt × jam × jumlah × duty / 1000
- biaya/bulan = kWh/hari × 30 × tarif × (1+PPJ)
- kWh token = (nominal − admin) / (1+PPJ) / tarif
- hari bertahan = kWh token / kWh per hari
- beban puncak = Σ watt × jumlah (asumsi semua nyala bersamaan, diberi label asumsi)
