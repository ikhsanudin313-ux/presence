/* Service worker — memuat aplikasi seketika dari cache, lalu memperbarui di latar belakang.
   Permintaan data ke Apps Script TIDAK pernah disimpan (selalu langsung ke server). */
const SHELL_C = 'absensi-shell-v4', LIB_C = 'absensi-lib-v1';
const SHELL = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/logo-256.png'];
const LIB_HOSTS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];
self.addEventListener('install', e => { e.waitUntil(caches.open(SHELL_C).then(c => c.addAll(SHELL).catch(() => null)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== SHELL_C && k !== LIB_C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const notify = () => self.clients.matchAll({ type: 'window' }).then(cs => cs.forEach(c => c.postMessage({ type: 'update' })));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Pustaka & font (versi tetap): ambil dari cache, unduh sekali saja
  if (LIB_HOSTS.indexOf(u.hostname) >= 0) {
    e.respondWith(caches.open(LIB_C).then(c => c.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res; }))));
    return;
  }
  if (u.origin !== location.origin) return;
  // Berkas aplikasi: tampilkan versi tersimpan seketika, perbarui diam-diam; beri tahu bila app.js/style berubah
  const key = r.mode === 'navigate' ? 'index.html' : r;
  e.respondWith(caches.open(SHELL_C).then(c => c.match(key).then(old => {
    const net = fetch(r, { cache: 'no-cache' }).then(async res => {
      if (res.ok) {
        if (old && /\.(js|css)$/.test(u.pathname)) { const [a, b] = await Promise.all([old.clone().text(), res.clone().text()]); if (a !== b) notify(); }
        await c.put(key, res.clone());
      }
      return res;
    }).catch(() => old || (r.mode === 'navigate' ? c.match('index.html') : Response.error()));
    if (old) { e.waitUntil(net.then(() => null, () => null)); return old; }
    return net;
  })));
});
