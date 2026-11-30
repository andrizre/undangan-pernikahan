# Batch C — Check-in QR — Prosedur Tes

API v8 + frontend. Midtrans/QRIS TETAP DITUNDA (demo) — Batch C hanya check-in QR.

## Yang dibangun
- API v8 (`Code.gs`): `ensureV8_()` — kolom Token|Hadir|WaktuHadir di sheet Guests;
  `tamu` mengembalikan token + status hadir (tamu lama di-backfill token sekali);
  `tambahTamu` memberi token baru (acak 10 karakter, alfabet aman);
  aksi baru `checkin` (publik, tanpa login — token adalah kuncinya):
  `?action=checkin&id=<slug>&t=<TOKEN>` → info tamu + undangan;
  tambah `&tandai=1` → tandai hadir + catat waktu WIB (bila sudah hadir,
  kembalikan `sudah:true` tanpa mengubah waktu pertama).
  `mine` kini menyertakan `totalTamu` + `hadirCount` per undangan.
  Semua paket mendapat fitur 'Check-in QR tamu'.
- Frontend: `checkin.html` (halaman publik: sapaan tamu + tombol "✓ Tandai Hadir"
  + status sudah check-in); `tamu.html` (QR per tamu — digambar lokal oleh
  `qrcode.min.js` vendored (qrcode-generator 1.4.4, MIT) — tanpa layanan QR
  pihak ketiga; klik QR → perbesar; badge status; ringkasan "X dari Y sudah
  hadir"; tombol Salin Check-in); `dashboard.html` (hitungan "✅ Check-in X/Y"
  per undangan); `index.html` (kartu fitur Check-in QR).
- QR berisi URL: `<origin>/checkin.html?id=<slug>&t=<TOKEN>`.

## Tes API via curl (pola POST Apps Script: POST tanpa follow → GET URL echo)
Akun tes: logintes@undanganku.demo — undangan "Budi Tes & Sari Tes",
slug `budi-tes-dan-sari-tes-7qdk`, INV `INV-MX2T2JS8UX8K`.
1. `tambahTamu` (nama "Tamu Cekin") → ok.
2. `tamu` → tamu baru punya `token` 10 karakter + `hadir:false`.
3. `checkin` (info, tanpa tandai) → nama + undangan + `hadir:false`.
4. `checkin&tandai=1` → `sudah:false`, `hadir:true`, `waktuHadir` terisi WIB.
5. `checkin&tandai=1` lagi → `sudah:true`, waktu TIDAK berubah.
6. `checkin` token salah → `{ok:false, error:'Kode check-in tidak ditemukan.'}`.
7. `mine` → undangan tsb `totalTamu` naik 1, `hadirCount` 1.
8. `hapusTamu` (nama "Tamu Cekin") → bersih-bersih setelah tes.

## Tes browser
1. Login logintes → Dashboard → baris undangan menampilkan "✅ Check-in 1/…".
2. Buka Tamu → QR tampil per tamu + badge "✓ Hadir · …" untuk yang sudah
   check-in; klik QR → lightbox besar; "Salin Check-in" menyalin URL.
3. Buka URL check-in tamu yang BELUM hadir (salin dari tamu.html) →
   tampil sapaan + tombol "✓ Tandai Hadir" → klik → "Selamat datang, …!
   Sudah check-in pukul …"; muat ulang → tampil status sudah check-in.
4. Buka URL check-in dengan token salah → "Kode tidak ditemukan".
