// Proxy musik undangan dari Google Drive (Vercel Serverless Function).
//
// Kenapa perlu proxy: URL download Drive langsung (/uc dan usercontent)
// sering menyajikan halaman interstisial ke browser (bot-check/konfirmasi)
// sehingga elemen <audio> gagal total (MEDIA_ERR_SRC_NOT_SUPPORTED),
// padahal byte MP3-nya valid saat diambil server-side (terbukti via curl).
// Lewat server, Drive selalu mengembalikan byte audionya; fungsi ini
// meneruskannya dengan MIME audio + dukungan Range (seek) yang benar.
//
// Dipakai: undangan.html membangun src audio sebagai /api/musik?id=<fileId>
// untuk URL musik lama yang masih berformat Drive, dan Apps Script
// menyimpan URL proxy ini untuk unggahan musik baru.
module.exports = async function handler(req, res) {
  var id = String((req.query && req.query.id) || "");
  if (!/^[A-Za-z0-9_-]{10,100}$/.test(id)) {
    res.status(400).json({ ok: false, error: "id file tidak valid" });
    return;
  }
  var up = "https://drive.usercontent.google.com/download?id=" + encodeURIComponent(id) + "&export=download";
  var headers = {};
  if (req.headers.range) headers.Range = req.headers.range;
  var r;
  try {
    r = await fetch(up, { headers: headers, redirect: "follow" });
  } catch (e) {
    res.status(502).json({ ok: false, error: "Tidak bisa mengambil file dari Drive." });
    return;
  }
  if (!r.ok) {
    res.status(r.status).json({ ok: false, error: "File musik tidak ditemukan." });
    return;
  }
  var ct = r.headers.get("content-type") || "audio/mpeg";
  if (!/^audio\//.test(ct) && ct !== "application/octet-stream") {
    res.status(502).json({ ok: false, error: "Drive tidak mengembalikan file audio." });
    return;
  }
  var buf = Buffer.from(await r.arrayBuffer());
  res.setHeader("Content-Type", ct.indexOf("audio/") === 0 ? ct : "audio/mpeg");
  res.setHeader("Content-Disposition", "inline");
  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "public, max-age=86400");
  var range = req.headers.range;
  if (range) {
    var m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      var start = m[1] ? parseInt(m[1], 10) : 0;
      var end = m[2] ? parseInt(m[2], 10) : buf.length - 1;
      var s = Math.max(0, Math.min(start, buf.length - 1));
      var e = Math.max(s, Math.min(end, buf.length - 1));
      res.status(206);
      res.setHeader("Content-Range", "bytes " + s + "-" + e + "/" + buf.length);
      res.setHeader("Content-Length", String(e - s + 1));
      res.send(buf.subarray(s, e + 1));
      return;
    }
  }
  res.setHeader("Content-Length", String(buf.length));
  res.send(buf);
};
