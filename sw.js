// Lưu sẵn mọi file vào máy để mất mạng vẫn chạy. Đổi nội dung thì tên bản đổi, máy tự tải lại.
const BAN = 'temsieu-bbff900f461d';
const MA = '19e62d95c87ee4ce5e042dae4e99c5c107f55243831af0e7a97e596a79fc1ac6';
const DOC = 'temsieu-doc-' + MA.slice(0, 12);
const TENDOC = 'TEM_SIEU_DOC_ANH.js';
const TEP = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
async function napDoc(){
  const kho = await caches.open(DOC);
  if (await kho.match(TENDOC)) return;
  const cu = await caches.match(TENDOC, {ignoreSearch: true});
  if (cu) {
    const bam = await crypto.subtle.digest('SHA-256', await cu.clone().arrayBuffer());
    if ([...new Uint8Array(bam)].map(x => x.toString(16).padStart(2, '0')).join('') === MA) return kho.put(TENDOC, cu);
  }
  await kho.add(new Request(TENDOC, {cache: 'reload'}));
}
self.addEventListener('install', e => e.waitUntil(Promise.all([
  caches.open(BAN).then(c => c.addAll(TEP.map(t => new Request(t, {cache: 'reload'})))), napDoc()
]).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ds => Promise.all(ds.filter(k => k.startsWith('temsieu-') && k !== BAN && k !== DOC).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const tim = ten => caches.open(ten).then(c => c.match(e.request, {ignoreSearch: true}));
  e.respondWith(tim(BAN).then(r => r || tim(DOC)).then(r => r || fetch(e.request)));
});
