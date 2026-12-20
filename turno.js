/* TURNO — sessão comum dos módulos (carregar no <head>, antes dos scripts do módulo).
   <script src="../turno.js" data-alvo="<seletor onde pôr o botão TURNO>" data-modulo="<nome>"></script> */
(function () {
  'use strict';
  var K = 'turno_sess', ATIV = 'turno_ativ', LIMITE = 60 * 60 * 1000;
  var CHAVES = ['oc_token', 'rsdb_sess'];
  var eu = document.currentScript || {};
  var ds = eu.dataset || {};
  var BASE = ds.base || '../';
  var LS = window.localStorage;
  var setI = Storage.prototype.setItem, remI = Storage.prototype.removeItem, getI = Storage.prototype.getItem;
  var aSair = false;

  function ler(k) { try { return getI.call(LS, k); } catch (e) { return null; } }
  function gravar(k, v) { try { setI.call(LS, k, v); } catch (e) {} }
  function apagar(k) { try { remI.call(LS, k); } catch (e) {} }

  function irLogin(msg) {
    if (aSair) return; aSair = true;
    apagar(K); CHAVES.forEach(apagar);
    try { if (msg) sessionStorage.setItem('turno_msg', msg); } catch (e) {}
    try { if (/^#(OC-\d{4}-\d+|SU-\d{4}-\d+|AC-\d+-\d+|verAlerta\/[\w-]+)$/.test(decodeURIComponent(location.hash))) sessionStorage.setItem('turno_destino', location.href); } catch (e) {}
    location.replace(BASE);
  }

  /* ---------- porteiro ---------- */
  var sess = null;
  try { sess = JSON.parse(ler(K) || 'null'); } catch (e) {}
  var ativ = +ler(ATIV) || 0;
  if (!sess || !sess.token) { irLogin(''); return; }
  if (Date.now() - ativ > LIMITE) { irLogin('Sessão terminada após 1 hora sem utilização. Entre novamente.'); return; }

  /* sessão comum → chaves de cada módulo */
  gravar('oc_token', sess.token);
  gravar('rsdb_sess', JSON.stringify(sess));
  if (sess.numero) gravar('rsdb_num', String(sess.numero));
  gravar(ATIV, String(Date.now()));

  /* ---------- atividade ---------- */
  var ultima = 0;
  function mexeu() {
    var t = Date.now();
    if (+ler(ATIV) && t - (+ler(ATIV)) > LIMITE && !aSair) { irLogin('Sessão terminada após 1 hora sem utilização. Entre novamente.'); return; }
    if (t - ultima > 15000) { ultima = t; gravar(ATIV, String(t)); }
  }
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (ev) {
    document.addEventListener(ev, mexeu, { passive: true, capture: true });
  });

  /* ---------- o módulo termina ou renova a sessão ---------- */
  var cliqueSair = 0;   /* "Sair" / "Terminar sessão" carregado pelo utilizador: sai sem mensagem */
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('button,a');
    if (b && /^\s*(sair|terminar sessão)\s*$/i.test(b.textContent || '')) cliqueSair = Date.now();
  }, true);
  Storage.prototype.removeItem = function (k) {
    remI.apply(this, arguments);
    if (this === LS && CHAVES.indexOf(k) >= 0 && !aSair) {
      /* deixar o módulo escrever a mensagem dele (ex.: inatividade) antes de sair */
      setTimeout(function () {
        var m = document.querySelector('#login-msg'), t = m && m.textContent.trim();
        var voluntario = Date.now() - cliqueSair < 5000;
        irLogin(t || (voluntario ? '' : 'A sessão terminou. Entre novamente.'));
      }, 30);
    }
  };
  Storage.prototype.setItem = function (k, v) {
    setI.apply(this, arguments);
    if (this !== LS || aSair) return;
    try {
      var s = JSON.parse(ler(K) || 'null') || {};
      if (k === 'oc_token' && v && v !== s.token) { s.token = v; setI.call(LS, K, JSON.stringify(s)); }
      if (k === 'rsdb_sess' && v) { var n = JSON.parse(v); if (n && n.token && n.token !== s.token) setI.call(LS, K, v); }
    } catch (e) {}
  };

  /* ---------- botão TURNO e avisos ---------- */
  var css = '.turno-voltar{display:inline-flex;align-items:center;gap:6px;flex-shrink:0;background:#1a3c6e;color:#fff;border:1px solid rgba(255,255,255,.35);' +
    'border-radius:8px;padding:5px 10px 5px 6px;font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-decoration:none;cursor:pointer;margin-right:10px}' +
    '.turno-voltar img{width:22px;height:22px}' +
    '.turno-voltar.flutua{position:fixed;left:10px;top:max(10px,env(safe-area-inset-top));z-index:99999;box-shadow:0 2px 8px rgba(0,0,0,.3)}' +
    'header .turno-voltar{margin:0 0 8px 0}' +
    '@media (max-width:600px){.topo .turno-voltar{font-size:0;gap:0;padding:4px;margin-right:6px}}' +
    '.turno-aviso{background:#eef3fb;border:1px solid #b9cbe6;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:14px;color:#1d2330;display:flex;gap:10px;align-items:flex-start}' +
    '.turno-aviso button{flex-shrink:0;background:#1a3c6e;color:#fff;border:0;border-radius:6px;padding:6px 10px;font-weight:600;cursor:pointer}' +
    /* fundo azul da TURNO (igual ao login) em todos os módulos */
    'html,body{background:linear-gradient(160deg,#1a3c6e,#0e2242) fixed!important;background-color:#0e2242!important}' +
    (ds.css || '') +
    (ds.esconder ? ds.esconder + '{display:none!important}' : '');
  var st = document.createElement('style'); st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function montar() {
    var b = document.createElement('a');
    b.className = 'turno-voltar'; b.href = BASE; b.title = 'Voltar ao menu da TURNO';
    b.innerHTML = '<img src="' + BASE + 'favicon.png" alt="">TURNO';
    var alvo = ds.alvo && document.querySelector(ds.alvo);
    if (alvo) alvo.insertBefore(b, alvo.firstChild); else { b.classList.add('flutua'); document.body.appendChild(b); }

    if (ds.modulo === 'fichas' && ler('turno_aviso_fichas2') !== '1') {
      var casa = document.querySelector('#v-home');
      if (casa) {
        var a = document.createElement('div'); a.className = 'turno-aviso';
        a.innerHTML = '<div><b>Base comum de fichas:</b> as fichas são vistas por todos os utilizadores. Se já existir ficha da mesma pessoa, ' +
          'os dados novos são juntos à existente. As fichas da app Fichas RSDB antiga continuam nessa app.</div><button type="button">Percebi</button>';
        a.querySelector('button').onclick = function () { gravar('turno_aviso_fichas2', '1'); a.remove(); };
        casa.insertBefore(a, casa.firstChild);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
