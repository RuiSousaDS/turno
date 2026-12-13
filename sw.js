/* TURNO — service worker: rede primeiro (recebe atualizações), cache quando está sem internet. */
const C = 'turno-v7';
const F = ["./", "./index.html", "./turno.js", "./ajuda.js", "./manifest.json", "./logo.png", "./favicon.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./ocorrencias/", "./ocorrencias/intervenientes.js", "./fichas/", "./droga/", "./infocest/"];
const OCR = ["./fichas/ocr/eng.traineddata.gz", "./fichas/ocr/por.traineddata.gz", "./fichas/ocr/worker.min.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(async c => {
    await c.addAll(F);
    await Promise.all(OCR.map(u => c.add(u).catch(() => {})));
  }));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('turno-')).map(x => caches.delete(x)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (u.origin !== location.origin) return;               // API do Google, mapas, CDN: direto à rede
  if (r.method === 'HEAD') {                               // a Fichas testa a pasta ocr/ com HEAD
    e.respondWith(fetch(r).catch(() => caches.match(r, { ignoreMethod: true, ignoreSearch: true })
      .then(m => m ? new Response(null, { status: 200 }) : Response.error())));
    return;
  }
  if (r.method !== 'GET') return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true })));
});
