# Proposal — TOKEN! Detektif Listrik Rumah

## Apa
Web app audit listrik rumah tangga Indonesia: inventaris peralatan (watt, jam/hari, jumlah, duty cycle), ranking biang boros, konversi token prabayar ke kWh & hari, tanggal token habis, cek beban puncak vs daya MCB, dan simulasi hemat what-if.

## Kenapa mengejutkan
Semua orang pernah token bunyi tit-tit tengah malam dan bertanya "kok cepat habis?" — tapi kalkulator token yang ada cuma menjawab "100 ribu dapat berapa kWh". TOKEN! membalik pertanyaannya: peralatan mana yang diam-diam menghabiskan token, kapan persisnya token berikutnya habis, dan kebiasaan apa yang paling menghemat. Kulkas 100W yang nyala 24 jam ternyata bisa lebih boros dari AC — itu momen "wah"-nya.

## Bentuk & backend
Web app static client-side (artifact), tanpa backend: semua hitungan deterministik di browser, state tersimpan di localStorage. Backend tidak dibutuhkan dan hanya menambah gesekan.

## Data nyata
Tarif PLN Triwulan IV 2026 (Okt–Des 2026, tetap per keputusan ESDM 30 Sep 2026): 450 VA subsidi Rp415/kWh, 900 VA subsidi Rp605, 900 VA RTM Rp1.352, 1.300/2.200 VA Rp1.444,70, R-2 3.500–5.500 VA Rp1.699,53. PPJ/PBJT maks 10% (perda daerah, dapat diatur pengguna 0–10%). Biaya admin token dapat diatur (default Rp0, kanal resmi PLN Mobile tanpa admin; kanal lain bervariasi).

## Anti-slop & IP
Copy Bahasa Indonesia natural, tanpa klaim palsu. Semua visual original (CSS/SVG), tanpa gambar pihak ketiga, tanpa logo PLN. Bukan aplikasi resmi PLN — disclaimer tampil di app.
