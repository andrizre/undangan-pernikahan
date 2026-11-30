# Batch B — Skrip Tes API v5 (foto + galeri + musik)

> JANGAN jalankan sebelum API v5 di-deploy: `clasp version` lalu perbarui deployment
> Web App ke versi itu di editor (URL /exec tetap sama). Tes ini memakai akun demo
> `logintes@undanganku.demo` (paket Basic aktif, undangan "Budi Tes & Sari Tes").

```bash
API="https://script.google.com/macros/s/AKfycbzLN1XsbkTfdEFnLXf3yK9CuT1mPo2ET7QzWQ0SFWZIVd5hA9NgWmpa4DrGZFg6rPsXHA/exec"
EMAIL="logintes@undanganku.demo"
```

## 0. Ambil INV id undangan tes

```bash
curl -s -L -G --data-urlencode "action=mine" --data-urlencode "email=$EMAIL" "$API" \
  | node -e "let s='';process.stdin.on('data',d=>s+=d).on('end',()=>console.log(JSON.parse(s).invitations.map(i=>i.id+' '+i.slug).join('\n')))"
# contoh hasil: INV-MX2S... budi-tes-dan-sari-tes-at73
INV="<isi INV id dari hasil di atas>"
```

## 1. Upload foto (PNG 1x1, base64) — harus {ok:true, url: drive thumbnail}

```bash
node -e "const fs=require('fs');fs.writeFileSync('/tmp/up-foto.json', JSON.stringify({action:'upload',email:process.env.EMAIL,id:process.env.INV,jenis:'foto',nama:'tes.png',mime:'image/png',data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='}))"
curl -s -L --post302 -H 'Content-Type: text/plain' --data @/tmp/up-foto.json "$API"
# Harus: {"ok":true,"url":"https://drive.google.com/thumbnail?id=...&sz=w1200","fileId":"..."}
```

## 2. Daftar foto — harus berisi 1 foto

```bash
curl -s -L -G --data-urlencode "action=photos" --data-urlencode "id=$INV" "$API"
# Harus: {"ok":true,"photos":[{"fileId":"...","url":"https://drive.google.com/thumbnail?id=...","nama":"tes.png"}]}
```

## 3. Upload musik (WAV sunyi 1 detik) — harus {ok:true, url: drive uc}

```bash
python3 -c "
import wave, struct
w = wave.open('/tmp/tes.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000)
w.writeframes(b''.join(struct.pack('<h', 0) for _ in range(8000))); w.close()
print('wav ok')"
node -e "const fs=require('fs');fs.writeFileSync('/tmp/up-musik.json', JSON.stringify({action:'upload',email:process.env.EMAIL,id:process.env.INV,jenis:'musik',nama:'tes.wav',mime:'audio/wav',data:fs.readFileSync('/tmp/tes.wav').toString('base64')}))"
curl -s -L --post302 -H 'Content-Type: text/plain' --data @/tmp/up-musik.json "$API"
# Harus: {"ok":true,"url":"https://drive.google.com/uc?export=download&id=...","fileId":"..."}
```

## 4. Undangan publik — harus ada musikUrl

```bash
curl -s -L -G --data-urlencode "action=invitation" --data-urlencode "id=budi-tes-dan-sari-tes-at73" "$API"
# Harus: invitation.musikUrl = "https://drive.google.com/uc?export=download&id=..."
```

## 5. Hapus foto — lalu photos harus kosong

```bash
FILEID="<fileId dari langkah 1>"
curl -s -L -G --data-urlencode "action=hapusFoto" --data-urlencode "email=$EMAIL" --data-urlencode "id=$INV" --data-urlencode "fileId=$FILEID" "$API"
# Harus: {"ok":true}
curl -s -L -G --data-urlencode "action=photos" --data-urlencode "id=$INV" "$API"
# Harus: {"ok":true,"photos":[]}
```

## 6. Hapus musik — lalu musikUrl harus kosong

```bash
curl -s -L -G --data-urlencode "action=hapusMusik" --data-urlencode "email=$EMAIL" --data-urlencode "id=$INV" "$API"
# Harus: {"ok":true}
curl -s -L -G --data-urlencode "action=invitation" --data-urlencode "id=budi-tes-dan-sari-tes-at73" "$API" | grep -o '"musikUrl":"[^"]*"'
# Harus: "musikUrl":""
```

## 7. Tes negatif (opsional)

- Upload dengan email lain (bukan pemilik) → `{"ok":false,"error":"Undangan ini bukan milikmu."}`
- Upload jenis foto dengan mime `text/plain` → error "File foto harus berupa gambar."
- Upload 7 foto → foto ke-7 error "Maksimal 6 foto per undangan."
- GET `action=upload` → tidak dijalankan (hanya lewat POST).

## 8. Cek browser (setelah frontend di-deploy)

1. Login sebagai logintes@undanganku.demo → buat undangan baru → langkah 4
   "Foto & Musik" tampil di stepper (5 langkah). Pilih 2 foto → thumbnail muncul
   di grid. Pilih 1 MP3 → nama musik tampil. Lanjut ke Tinjau → baris
   "Foto: 2 foto" dan "Musik: <nama file>" tampil. Terbitkan → layar sukses.
2. Buka tautan publik → seksi "📷 Galeri Foto" tampil dengan 2 foto; ketuk satu
   foto → lightbox terbuka, ketuk luar/✕ → tertutup. Tombol musik bulat
   bottom-right tampil; ketuk "Buka Undangan" di cover → musik mulai (ikon
   tombol berubah jadi ❚❚); ketuk tombol → musik jeda (ikon kembali ♪).
3. Edit undangan (`buat.html?edit=<slug>`) → langkah 4 menampilkan 2 foto yang
   sudah ada; hapus 1 foto → tersisa 1; hapus musik → kotak musik jadi
   "Belum ada musik latar." Simpan → buka tautan publik → galeri tinggal 1 foto,
   tombol musik hilang.
4. Mobile 390px: grid galeri 2 kolom, tombol musik tidak menabrak konten,
   lightbox muat penuh.
