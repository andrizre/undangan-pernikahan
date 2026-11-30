# UndanganKu — Website Undangan Pernikahan (Demo SaaS)

Website generator undangan pernikahan bergaya SaaS: pengguna login (demo),
memilih paket, membayar (demo/simulasi), lalu membuat undangan sendiri.
Undangan tayang sebagai halaman publik dengan hitung mundur & RSVP.

## Arsitektur (demo)

- **Frontend:** situs statis (HTML + CSS + JS), di-host di **Vercel**,
  repo di **GitHub**. Auto-deploy setiap push ke master.
- **Backend:** **Google Apps Script** (Web App, Execute as Me, akses Anyone)
  + **Google Sheets** sebagai database.
- **Komunikasi:** JSONP GET — Apps Script tidak mengirim header CORS, jadi
  semua operasi (baca + tulis) lewat `doGet ?action=...&callback=...`
  dengan retry otomatis (3x) + timeout.

## Alur pengguna

1. **Login (demo):** nama + email, tanpa password → sesi di localStorage.
2. **Pilih paket:** Basic Rp49.000 (1 undangan, tema Classic),
   Premium Rp99.000 (3 undangan, semua tema), Eksklusif Rp199.000
   (tanpa batas, semua tema). Harga demo.
3. **Bayar (demo):** checkout simulasi — tidak ada uang sungguhan.
4. **Buat undangan:** nama mempelai, tanggal, jam, tempat, alamat,
   cerita, tema (Classic Gold / Rustic Green / Modern Minimal).
   Pratinjau langsung; hasil: tautan publik `undangan.html?id=<slug>`.
5. **Halaman undangan publik:** nama mempelai, cerita, tanggal & jam,
   tempat, hitung mundur real-time, form RSVP (tersimpan ke Sheets),
   galeri foto + musik latar (Batch B), dinding ucapan, amplop digital.
6. **Kelola tamu + check-in QR (Batch C):** tiap tamu punya token unik dan
   QR sendiri (`tamu.html`); pindai QR di pintu masuk → `checkin.html`
   menyapa tamu dan menandai hadir (waktu WIB tercatat, tanpa login).
   Dashboard menampilkan hitungan "✅ Check-in X/Y" per undangan.

## Tautan

- Website: https://undangan-pernikahan-sandy-ten.vercel.app
- Spreadsheet data: https://docs.google.com/spreadsheets/d/17oDhk6hmSiUfAy6nnn1WiSrVWKd3h3_wUkDOFbJd9Xk/edit
- Backend: Apps Script "Undangan Pernikahan API"
  (`~/workspace/undangan-api/`, Web App v8 — v8: check-in QR)
- Web App: https://script.google.com/macros/s/AKfycbzLN1XsbkTfdEFnLXf3yK9CuT1mPo2ET7QzWQ0SFWZIVd5hA9NgWmpa4DrGZFg6rPsXHA/exec

## Catatan demo

- Login tanpa password dan pembayaran simulasi — **bukan untuk produksi**
  tanpa auth + payment gateway sungguhan.
- Web App "Anyone" berarti siapa pun yang punya URL backend bisa memanggil
  API demo ini. Data demo tersimpan di spreadsheet di atas.
- Perubahan kode Apps Script TIDAK otomatis tayang: buat versi baru
  (`clasp version`) lalu perbarui deployment Web App ke versi itu
  (URL /exec tetap sama).

## Deploy

```bash
vercel --prod        # deploy manual dari CLI (repo sudah terhubung, push auto-deploy)
```
