/* TURNO — service worker: rede primeiro (recebe atualizações), cache quando está sem internet. */
const C = 'turno-v28';
const F = ["./", "./index.html", "./turno.js", "./ajuda.js", "./push.js", "./manifest.json", "./logo.png", "./favicon.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./ocorrencias/", "./ocorrencias/intervenientes.js", "./ocorrencias/historico.js", "./fichas/", "./droga/", "./drogas/", "./suspeitas/", "./admin/", "./infocest/", "./escalas/", "./escalas/comum.js", "./escalas/escala_ocr.js", "./guias/", "./loc/", "./comando/", "./registo/", "./registo/tesseract.min.js", "./registo/pdf-lib.min.js"];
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
  // pede sempre a versão atual ao servidor (o GitHub manda guardar as páginas 10 minutos no navegador);
  // se o ficheiro não mudou, o servidor responde só "não mudou" e é rápido.
  const atual = r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache', credentials: 'same-origin' }) : new Request(r, { cache: 'no-cache' });
  e.respondWith(fetch(atual).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => caches.match(r, { ignoreSearch: true })));
});

/* ---------- notificações push (V1.3.0) ----------
   O aviso chega sem conteúdo; o texto (só o tipo de aviso) é pedido ao servidor com o id secreto deste aparelho. */
const API_TURNO = 'https://script.google.com/macros/s/AKfycbzloMouixPzZfSdbpwUYQ6zrFDjSFFSdsny3XF7sXaqnVMNpeq2GIp72QyUYwj_58Q-/exec';
function bdPush() {
  return new Promise((ok, erro) => { const r = indexedDB.open('turno_push', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error); });
}
async function estadoPush(novo) {
  const d = await bdPush();
  return new Promise(ok => {
    const t = d.transaction('kv', 'readwrite'), st = t.objectStore('kv');
    const q = st.get('sub');
    q.onsuccess = () => { const v = q.result || null; if (v && novo) st.put(Object.assign(v, novo), 'sub'); ok(v); };
    q.onerror = () => ok(null);
  });
}
async function mostrarAvisos() {
  let msgs = [], st = null;
  try {
    st = await estadoPush();
    if (st && st.id) {
      const r = await fetch(API_TURNO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, redirect: 'follow', credentials: 'omit',
        body: JSON.stringify({ acao: 'pushMensagens', dados: { id: st.id } }) });
      const j = await r.json();
      msgs = (j && j.ok && j.dados && j.dados.mensagens) || [];
    }
  } catch (e) { /* sem rede: aviso genérico */ }
  const vistos = (st && st.visto) || 0;
  let novas = msgs.filter(m => (m.em || 0) > vistos);
  if (!novas.length) novas = msgs.length ? [msgs[msgs.length - 1]] : [{ titulo: 'TURNO', corpo: 'Tem um aviso novo. Abra a TURNO.', link: '', em: 0 }];
  if (msgs.length) await estadoPush({ visto: Math.max(vistos, ...msgs.map(m => m.em || 0)) }).catch(() => {});
  for (const m of novas.slice(-3)) {
    const urgente = /^🔴/.test(m.titulo || '');   // Alerta do Comando: fica no ecrã até ser tocado e vibra mais
    await self.registration.showNotification(m.titulo || 'TURNO', { body: m.corpo || '', icon: 'icon-192.png', badge: 'favicon.png',
      tag: 'turno-' + (m.em || 'geral'), data: { link: m.link || '' },
      requireInteraction: urgente, renotify: urgente, vibrate: urgente ? [600, 200, 600, 200, 600, 200, 1000] : undefined });
  }
}
self.addEventListener('push', e => e.waitUntil(mostrarAvisos()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.link) || './', self.registration.scope).href;
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => {
    const w = l.find(c => c.url.startsWith(self.registration.scope));
    if (w && 'navigate' in w) return w.navigate(url).then(c => (c || w).focus()).catch(() => w.focus());
    return clients.openWindow(url);
  }));
});
