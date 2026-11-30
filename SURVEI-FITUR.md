# Survei Fitur — UndanganKu vs Kompetitor (30 Nov 2026)

Sumber: halaman resmi masing-masing platform (harga bisa berubah; cek ulang sebelum dikutip ke pengguna).

## Platform yang disurvei

| Platform | Harga | Skala / ciri khas |
|---|---|---|
| Datengdong | Gratis 30 hari; Standard Rp59rb; Premium Rp99rb (1 thn) | 100K+ pasangan sejak 2020. Shareblast WA massal, manajemen tamu personal/grup, story & quotes, hadiah, musik library + upload MP3, galeri 5–50 foto + video, QR check-in, custom domain .my.id/.com, white label |
| Paperlove.id | — | 60 tema, 59 animasi amplop, 15 gaya galeri, wizard percakapan (1 pertanyaan per langkah), RSVP pisah akad/resepsi + ekspor CSV, amplop digital (rekening/e-wallet/QRIS), asisten AI Viona |
| MyWed.my.id | ~Rp100rb | Cover amplop interaktif, nama tamu unlimited + token unik, QRIS, musik & galeri, Maps/Waze, dashboard sinkron Google Sheets (VIP), demo live |
| Convite.id | Sekali bayar | 124+ desain, wizard 4 langkah, 14 fitur: link bernama tiap tamu, RSVP & ucapan (ekspor CSV), check-in QR, amplop digital & QRIS, musik (YouTube/MP3), galeri + kisah cinta, statistik dibuka, photobooth tamu, sapaan suara, undangan game, mode vendor/WO |
| Viding / viting.id | Basic Rp99rb; Pro Rp149rb; Ultimate Rp299rb | Revisi sepuasnya, galeri 8 foto–tanpa batas + video, RSVP/buku tamu/ucapan, musik preset + upload, amplop digital & QR check-in, live streaming, love story, dress code, rundown, undangan privat (PIN), AI penulis teks, domain gratis, builder drag-n-drop |
| Mengundang.co.id | Rp25rb/bln | Semua tema+fitur di semua paket, musik, galeri foto & video slideshow, amplop digital (transfer/QRIS), edit kapan saja via portal, theme builder |
| Pixel Memori | Silver Rp50rb; Gold; Platinum | Foto mempelai, galeri, cerita 5 tahap + foto, musik, daftar tamu, RSVP/ucapan/amplop, bilingual ID/EN, check-in QR & buku tamu digital (Platinum). Bayar via QRIS → akun aktif otomatis |
| Joy (WithJoy) | Gratis | 2 jt+ pasangan. Guest list (household, tag, impor/ekspor spreadsheet), RSVP multi-event + plus ones, album foto tamu, registry, travel tools, multiple editors, privasi per halaman |
| The Knot / Zola | Gratis–$19,99/bln | 300–800 template, dashboard all-in-one (website + RSVP + daftar tamu + registry), checklist |
| Invyte (open source) | Self-hosted | Template, galeri, countdown, link personal, RSVP, buku tamu (moderasi), amplop digital (QRIS/rekening/e-wallet), musik, manajemen tamu (impor CSV), analitik, WA blast + QR check-in (segera) |
| Antarkata (komparasi) | Rp149rb | Impor tamu Excel/CSV, tautan pribadi per tamu, pelacakan tautan dibuka, kode QR per tamu, kirim WA per tamu |

## Pola yang berulang di SEMUA kompetitor (standar pasar)

1. **Edit kapan saja / revisi sepuasnya** — tanpa batas, dari dashboard.
2. **Foto mempelai + galeri foto** — upload sendiri, tampil di undangan.
3. **Amplop digital** — rekening + QRIS + tombol salin; dana langsung ke mempelai (tanpa potongan platform).
4. **Dinding ucapan/doa tamu** — pesan RSVP tampil di undangan.
5. **Manajemen tamu** — daftar nama, tautan personal per tamu (?to=), impor CSV, kirim WA massal.
6. **Musik latar** — library lagu + upload MP3 sendiri.
7. **Check-in QR hari-H** — QR per tamu, scan di pintu masuk, layar sapa.
8. **Multi-acara** — akad + resepsi (2 tanggal/tempat) dalam satu undangan.
9. **Contoh undangan jadi** — galeri portofolio/demo yang bisa dibuka.
10. **Bayar via QRIS** — semua paket berbayar Indonesia menerima QRIS lewat payment gateway.

## Status UndanganKu saat survei (30 Nov 2026)

Punya: wizard 4 langkah, 3 tema, cover amplop + sapaan tamu (?to=), RSVP + counter, hitung mundur, Google Maps, dashboard + checklist, paket + bayar demo, draf autosave, share WhatsApp, 3 undangan contoh (belum ada halaman galerinya).
Belum punya: edit, hapus, upload foto/galeri, dinding ucapan, amplop digital, manajemen tamu, musik, QRIS sungguhan, check-in QR, multi-acara, statistik dibuka, ekspor CSV, custom slug.

## QRIS — catatan penting

QRIS sungguhan TIDAK bisa diaktifkan dari kode saja. Butuh akun merchant di payment gateway:
- **Midtrans** (rekomendasi): setup gratis, QRIS 0,7% per transaksi sukses, ada Snap (halaman bayar siap pakai) + sandbox gratis untuk testing.
- **Xendit**: QRIS 0,7% + Rp4.000 biaya proses per transaksi.
- **DOKU**: QRIS 0% s.d. Rp100rb (merchant baru), lalu 0,7%.
- **Duitku**: QRIS ~0,7%.
Pendaftaran butuh KTP + rekening + data usaha, verifikasi oleh gateway. Dana masuk ke rekening Rizky (bukan ke platform). Opsi demo: tampilkan QR QRIS statis + simulasi konfirmasi (tanpa uang sungguhan) — sama seperti pembayaran demo saat ini.

## Foto — catatan teknis

Stack saat ini (Apps Script + Sheets) tidak punya penyimpanan file. Jalur paling cocok tanpa layanan baru: **Google Drive via Apps Script** — foto dikompres di browser (canvas, maks ~1200px) lalu diunggah base64 lewat doPost ke folder Drive akun Rizky, tautan publik dipakai di undangan. Alternatif: Cloudinary free tier (butuh akun baru).

## Rencana batch yang diusulkan

- **Batch A — inti, tanpa layanan baru** (API Apps Script v4 + frontend): edit undangan, hapus undangan, halaman Contoh Undangan, dinding ucapan/doa, amplop digital (rekening + QRIS statis + salin), manajemen tamu (daftar + tautan personal + salin).
- **Batch B — media** (Drive via Apps Script): upload foto mempelai + galeri foto, musik latar (library bebas lisensi + upload MP3).
- **Batch C — pembayaran & hari-H** (butuh akun Rizky): QRIS via Midtrans (daftar merchant + sandbox dulu), check-in QR tamu.
- **Batch D — pelengkap**: multi-acara (akad + resepsi), love story/timeline, dress code & rundown, statistik dibuka, ekspor RSVP ke CSV, custom slug.
