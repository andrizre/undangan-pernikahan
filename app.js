// UndanganKu — shared client (demo SaaS).
// Backend: Google Apps Script Web App (JSONP GET — Apps Script tanpa CORS).
// Semua operasi (baca + tulis) lewat doGet ?action=...&callback=...
// DEMO: login tanpa password, pembayaran simulasi. Bukan untuk produksi.
const API_URL = "https://script.google.com/macros/s/AKfycbzLN1XsbkTfdEFnLXf3yK9CuT1mPo2ET7QzWQ0SFWZIVd5hA9NgWmpa4DrGZFg6rPsXHA/exec";
const LS_KEY = "undanganku_session_v1";

let _cbN = 0;
function api(params, opts) {
  opts = opts || {};
  const tries = opts.tries || 3;
  return new Promise(function (resolve, reject) {
    let attempt = 0;
    function once() {
      attempt++;
      const cb = "ukCb" + (++_cbN);
      let done = false;
      const script = document.createElement("script");
      const timer = setTimeout(function () { fail("timeout"); }, 12000);
      function fail(why) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
        delete window[cb];
        if (attempt < tries) setTimeout(once, 1200);
        else reject(new Error(why === "timeout" ? "Waktu habis — server tidak merespons." : "Tidak bisa terhubung ke server."));
      }
      window[cb] = function (data) {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (script.parentNode) script.parentNode.removeChild(script);
        delete window[cb];
        if (data && data.ok) resolve(data);
        else reject(new Error((data && data.error) || "Terjadi kesalahan."));
      };
      const q = Object.keys(params).map(function (k) {
        return encodeURIComponent(k) + "=" + encodeURIComponent(params[k]);
      }).join("&");
      script.src = API_URL + "?" + q + "&callback=" + cb + "&_=" + Date.now();
      script.onerror = function () { fail("load"); };
      document.body.appendChild(script);
    }
    once();
  });
}

// ---- POST (untuk upload base64) ----
// Apps Script tidak mengirim header CORS, jadi respons tidak bisa dibaca
// (mode 'no-cors' → opaque). Promise resolve berarti request terkirim &
// server selesai memproses; keberhasilan server diverifikasi dengan
// memanggil ulang aksi baca (photos / invitation) sesudahnya.
function apiPost(obj) {
  return fetch(API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify(obj),
  }).then(function () { return { ok: true }; });
}

// ---- sesi demo (localStorage) ----
function getSession() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch (e) { return null; }
}
function setSession(s) { localStorage.setItem(LS_KEY, JSON.stringify(s)); }
function clearSession() { localStorage.removeItem(LS_KEY); }
function requireLogin(next) {
  const s = getSession();
  if (!s) { location.href = "login.html?next=" + encodeURIComponent(next || "dashboard.html"); return null; }
  return s;
}
function rupiah(n) { return "Rp" + Number(n).toLocaleString("id-ID"); }
function esc(s) { return String(s == null ? "" : s); }
function fmtTanggal(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function publicUrl(slug) { return location.origin + location.pathname.replace(/[^/]*$/, "") + "undangan.html?id=" + encodeURIComponent(slug); }
