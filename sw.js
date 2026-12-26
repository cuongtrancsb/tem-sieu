// Lưu sẵn mọi file vào máy để mất mạng vẫn chạy. Đổi nội dung thì tên bản đổi, máy tự tải lại.
const BAN = 'temsieu-ee98a9b17b40';
const TEP = ["./", "index.html", "TEM_SIEU_DOC_ANH.js", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(BAN)
  .then(c => c.addAll(TEP.map(t => new Request(t, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ds => Promise.all(ds.filter(k => k.startsWith('temsieu-') && k !== BAN).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(BAN).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
