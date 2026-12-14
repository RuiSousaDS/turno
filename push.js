/* TURNO — notificações push neste aparelho (V1.3.0). Botão no ecrã principal para ativar/desativar. */
(function () {
  'use strict';
  const $ = s => document.querySelector(s);
  const suportado = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const instalada = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

  /* guarda {id, numero, endpoint} em IndexedDB para o service worker poder ler o id */
  function bd() {
    return new Promise((ok, erro) => {
      const r = indexedDB.open('turno_push', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => ok(r.result); r.onerror = () => erro(r.error);
    });
  }
  async function lerEstado() { try { const d = await bd(); return await new Promise(ok => { const q = d.transaction('kv').objectStore('kv').get('sub'); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); }); } catch (e) { return null; } }
  async function gravarEstado(v) { const d = await bd(); await new Promise(ok => { const t = d.transaction('kv', 'readwrite'); v ? t.objectStore('kv').put(v, 'sub') : t.objectStore('kv').delete('sub'); t.oncomplete = ok; t.onerror = ok; }); }
  const u8 = b => { const s = atob(b.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b.length + 3) % 4)); return Uint8Array.from(s, c => c.charCodeAt(0)); };
  const igual = (a, b) => a && b && a.byteLength === b.byteLength && new Uint8Array(a).every((x, i) => x === b[i]);
  const eu = () => { try { return JSON.parse(localStorage.getItem('turno_sess') || 'null'); } catch (e) { return null; } };
  const aparelho = () => { const ua = navigator.userAgent; return (/iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'Outro') + (instalada() ? ' (app instalada)' : ' (navegador)'); };

  function caixa() {
    let c = $('#push-caixa');
    if (c) return c;
    c = document.createElement('div');
    c.id = 'push-caixa'; c.className = 'push-caixa';
    const nav = $('#ecra-menu .grelha'); if (!nav) return null;
    nav.after(c);
    return c;
  }
  function desenhar(txt, botoes, cls) {
    const c = caixa(); if (!c) return;
    c.className = 'push-caixa ' + (cls || '');
    c.innerHTML = '<div class="push-txt"><b>🔔 Notificações neste aparelho</b><span></span></div><div class="push-bts"></div>';
    c.querySelector('span').textContent = txt;
    (botoes || []).forEach(([t, f, sec]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn-push' + (sec ? ' sec' : ''); b.textContent = t; b.onclick = () => f(b); c.querySelector('.push-bts').append(b); });
  }

  async function atualizar() {
    if (!$('#ecra-menu') || $('#ecra-menu').hidden) return;
    const s = eu();
    if (!suportado()) {
      if (ios && !instalada()) return desenhar('No iPhone, as notificações só funcionam com a TURNO no ecrã principal: no Safari toque em Partilhar → "Adicionar ao ecrã principal", abra a TURNO pelo ícone e ative aqui.', [], 'av');
      return desenhar('Este navegador não suporta notificações. Use o Chrome (Android) ou a TURNO instalada no ecrã principal (iPhone com iOS 16.4 ou mais recente).', [], 'av');
    }
    if (ios && !instalada()) return desenhar('No iPhone, as notificações só funcionam com a TURNO no ecrã principal: toque em Partilhar → "Adicionar ao ecrã principal", abra a TURNO pelo ícone e ative aqui.', [], 'av');
    const st = await lerEstado();
    const perm = Notification.permission;
    if (perm === 'denied') return desenhar('Bloqueadas nas definições do navegador/telemóvel. Para as receber, permita as notificações da TURNO nas definições e volte aqui.', [], 'av');
    if (st && s && String(st.numero) === String(s.numero) && perm === 'granted') {
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub && sub.endpoint === st.endpoint) {
        return desenhar('Ativas para o nº ' + st.numero + '. Recebe os alertas novos e as ocorrências em que for indicado.', [['Testar', testar, true], ['Desativar', desativar, true]], 'ok');
      }
    }
    const outro = st && s && String(st.numero) !== String(s.numero) ? ' (estavam ativas para o nº ' + st.numero + ')' : '';
    desenhar('Desativadas' + outro + '. Ative para receber os avisos de alertas novos e das ocorrências em que for indicado.', [['Ativar notificações', ativar]]);
  }

  async function ativar(b) {
    b.disabled = true; b.textContent = 'A ativar…';
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') throw new Error('Não deu autorização para as notificações.');
      const reg = await navigator.serviceWorker.ready;
      const chave = u8((await window.TURNO_chamar('pushChave', {})).chave);
      let sub = await reg.pushManager.getSubscription();
      if (sub && !igual(sub.options && sub.options.applicationServerKey, chave)) { await sub.unsubscribe(); sub = null; }
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: chave });
      const r = await window.TURNO_chamar('pushAtivar', { endpoint: sub.endpoint, aparelho: aparelho() });
      await gravarEstado({ id: r.id, numero: eu().numero, endpoint: sub.endpoint, visto: Date.now() });
      await atualizar();
    } catch (e) {
      alert('Não foi possível ativar as notificações: ' + (e.message || e));
      await atualizar();
    }
  }
  async function desativar(b) {
    b.disabled = true;
    try {
      const st = await lerEstado();
      if (st) await window.TURNO_chamar('pushDesativar', { id: st.id }).catch(() => {});
      const reg = await navigator.serviceWorker.ready;
      const sub = await reg.pushManager.getSubscription();
      if (sub) await sub.unsubscribe();
      await gravarEstado(null);
    } catch (e) { alert(e.message || e); }
    await atualizar();
  }
  async function testar(b) {
    b.disabled = true; b.textContent = 'A enviar…';
    try {
      const r = await window.TURNO_chamar('pushTeste', {});
      b.textContent = r.enviados ? 'Enviado ✔' : 'Falhou';
      if (!r.enviados) alert('O aviso de teste não foi entregue. Desative e volte a ativar as notificações.');
    } catch (e) { alert(e.message || e); b.textContent = 'Testar'; }
    setTimeout(() => { b.disabled = false; b.textContent = 'Testar'; }, 4000);
  }

  window.TURNO_push = { atualizar };
  const obs = new MutationObserver(() => atualizar());
  addEventListener('DOMContentLoaded', () => { const m = $('#ecra-menu'); if (m) obs.observe(m, { attributes: true, attributeFilter: ['hidden'] }); atualizar(); });
  if (document.readyState !== 'loading') { const m = $('#ecra-menu'); if (m) obs.observe(m, { attributes: true, attributeFilter: ['hidden'] }); atualizar(); }
})();
