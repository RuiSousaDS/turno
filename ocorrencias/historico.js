/* Ocorrências — Histórico de Ocorrências (V1.4.0): resolvidas por ano e mês, com PDF. Só Comando e Administrador. */
(function () {
  'use strict';
  const PDFLIB = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
  const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
  const h = (tag, at, ...filhos) => {
    const e = document.createElement(tag);
    Object.entries(at || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k.startsWith('on')) e[k] = v; else if (k === 'class') e.className = v; else e.setAttribute(k, v === true ? '' : v); });
    filhos.flat(Infinity).forEach(f => { if (f != null && f !== false) e.append(f.nodeType ? f : document.createTextNode(String(f))); });
    return e;
  };
  const fmt = s => { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/); return m ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}:${m[5]}` : String(s || ''); };
  const nomeMes = (a, m) => MESES[Number(m) - 1] + ' de ' + a;

  const css = `.hist-fundo{position:fixed;inset:0;z-index:3000;background:rgba(10,20,40,.55);display:flex;align-items:flex-end;justify-content:center}
  @media(min-width:700px){.hist-fundo{align-items:center}}
  .hist-cx{background:#fff;width:100%;max-width:760px;max-height:94vh;border-radius:16px 16px 0 0;display:flex;flex-direction:column;overflow:hidden;color:#1d2433}
  @media(min-width:700px){.hist-cx{border-radius:16px}}
  .hist-cab{display:flex;align-items:center;gap:10px;padding:14px 16px;background:#6b3fa0;color:#fff}
  .hist-cab h2{margin:0;font-size:1.1rem;flex:1}.hist-cab button{background:rgba(255,255,255,.18);color:#fff;border:0;border-radius:8px;padding:8px 12px;font-weight:700;cursor:pointer}
  .hist-corpo{overflow:auto;padding:14px 16px 18px}
  .hist-ano{margin:4px 0 14px}.hist-ano h3{margin:0 0 8px;font-size:1rem;color:#6b3fa0}
  .hist-meses{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}
  .hist-mes{border:1px solid #d9d3e6;background:#faf8fd;border-radius:10px;padding:12px;text-align:left;cursor:pointer;font-size:.95rem}
  .hist-mes b{display:block}.hist-mes span{font-size:.82rem;color:#5d5670}
  .hist-oc{border:1px solid #e2e5ec;border-left:5px solid #6b3fa0;border-radius:10px;padding:10px 12px;margin-bottom:10px;font-size:.9rem;line-height:1.45}
  .hist-oc .t{display:flex;justify-content:space-between;gap:8px;font-weight:700}.hist-oc .s{color:#5b6475;font-size:.82rem}
  .hist-oc dl{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:6px 0 0}.hist-oc dt{color:#5b6475}.hist-oc dd{margin:0;white-space:pre-wrap}
  .hist-acoes{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
  .hist-btn{border:0;border-radius:10px;padding:11px 14px;font-weight:700;background:#6b3fa0;color:#fff;cursor:pointer}.hist-btn.sec{background:#eee8f6;color:#4b2a78}
  .hist-vazio{color:#5b6475;padding:20px 4px}`;

  let fundo = null;
  function janela() {
    if (!document.getElementById('hist-css')) document.head.append(h('style', { id: 'hist-css' }, css));
    if (fundo) fundo.remove();
    const corpo = h('div', { class: 'hist-corpo' });
    const titulo = h('h2', null, 'Histórico de Ocorrências');
    const voltar = h('button', { type: 'button', hidden: true }, '‹ Meses');
    fundo = h('div', { class: 'hist-fundo', onclick: e => { if (e.target === fundo) fechar(); } },
      h('div', { class: 'hist-cx', role: 'dialog', 'aria-label': 'Histórico de Ocorrências' },
        h('div', { class: 'hist-cab' }, voltar, titulo, h('button', { type: 'button', onclick: () => fechar() }, 'Fechar')), corpo));
    document.body.append(fundo);
    return { corpo, titulo, voltar };
  }
  function fechar() { if (fundo) { fundo.remove(); fundo = null; } }

  async function abrir() {
    const j = janela();
    j.corpo.replaceChildren(h('p', { class: 'hist-vazio' }, 'A carregar…'));
    let r;
    try { r = await window.chamar('historicoMeses', {}); }
    catch (e) { j.corpo.replaceChildren(h('p', { class: 'hist-vazio' }, '⚠ ' + e.message)); return; }
    if (!r.meses.length) {
      j.corpo.replaceChildren(h('p', { class: 'hist-vazio' }, 'Ainda não há ocorrências no histórico. As ocorrências entram aqui quando são marcadas como resolvidas (a partir da versão 1.4.0).'));
      return;
    }
    const anos = {};
    r.meses.forEach(m => (anos[m.ano] = anos[m.ano] || []).push(m));
    j.corpo.replaceChildren(h('p', { class: 's', style: 'margin:0 0 12px;color:#5b6475;font-size:.88rem' }, 'Ocorrências resolvidas, pela data da ocorrência. Escolha o mês.'),
      ...Object.keys(anos).sort().reverse().map(a => h('section', { class: 'hist-ano' }, h('h3', null, a),
        h('div', { class: 'hist-meses' }, anos[a].map(m => h('button', { class: 'hist-mes', type: 'button', onclick: () => abrirMes(j, m.ano, m.mes) },
          h('b', null, MESES[Number(m.mes) - 1]), h('span', null, m.total + ' ocorrência' + (m.total === 1 ? '' : 's'))))))));
  }

  async function abrirMes(j, ano, mes) {
    j.titulo.textContent = nomeMes(ano, mes);
    j.voltar.hidden = false;
    j.voltar.onclick = () => { j.voltar.hidden = true; j.titulo.textContent = 'Histórico de Ocorrências'; abrir(); };
    j.corpo.replaceChildren(h('p', { class: 'hist-vazio' }, 'A carregar…'));
    let r;
    try { r = await window.chamar('historicoMes', { ano, mes }); }
    catch (e) { j.corpo.replaceChildren(h('p', { class: 'hist-vazio' }, '⚠ ' + e.message)); return; }
    const l = r.ocorrencias;
    const bPdf = h('button', { class: 'hist-btn', type: 'button', id: 'hist-pdf' }, '📄 Emitir PDF do mês');
    bPdf.onclick = async () => {
      bPdf.disabled = true; bPdf.textContent = 'A preparar o PDF…';
      try { await pdfMes(ano, mes, l); } catch (e) { alert('Não foi possível criar o PDF: ' + (e.message || e)); }
      bPdf.disabled = false; bPdf.textContent = '📄 Emitir PDF do mês';
    };
    j.corpo.replaceChildren(h('div', { class: 'hist-acoes' }, bPdf, h('span', { style: 'align-self:center;color:#5b6475;font-size:.88rem' }, l.length + ' ocorrência' + (l.length === 1 ? '' : 's') + ' resolvida' + (l.length === 1 ? '' : 's'))),
      ...l.map(o => h('article', { class: 'hist-oc' },
        h('div', { class: 't' }, h('span', null, o.tipo), h('span', null, o.situacao)),
        h('div', { class: 's' }, fmt(o.dataHora) + ' · ' + o.id),
        h('dl', null, campos(o).map(([k, v]) => [h('dt', null, k), h('dd', null, v)])))));
  }

  const campos = o => [
    ['Local', o.morada || (o.lat + ', ' + o.lng)],
    o.descricao ? ['Descrição', o.descricao] : null,
    ['Conclusão', o.conclusao || '—'],
    [o.situacao === 'Acidente de Viação' ? 'NPAV' : 'NUIPC', o.nuipc || '—'],
    o.suspeitos ? ['Suspeitos', o.suspeitos] : null,
    ['Intervenientes', String(o.nInt || '0')],
    ['Criada', 'nº ' + o.criadoPor + ' · ' + fmt(o.criadoEm)],
    ['Resolvida', 'nº ' + o.resolvidoPor + ' · ' + fmt(o.resolvidoEm)],
    o.notificados ? ['Militares notificados', 'nº ' + String(o.notificados).split(/,\s*/).join(', nº ')] : null
  ].filter(Boolean);

  function carregar(url) {
    return new Promise((ok, erro) => { if (window.PDFLib) return ok(); const s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = () => erro(new Error('sem ligação para carregar o gerador de PDF')); document.head.append(s); });
  }
  /* texto para as fontes padrão do PDF (WinAnsi): mantém acentos, troca o resto */
  const limpo = t => String(t == null ? '' : t).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/…/g, '...')
    .replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');

  async function pdfMes(ano, mes, lista) {
    await carregar(PDFLIB);
    const { PDFDocument, StandardFonts, rgb } = window.PDFLib;
    const doc = await PDFDocument.create();
    doc.setTitle('Histórico de Ocorrências — ' + nomeMes(ano, mes));
    const f = await doc.embedFont(StandardFonts.Helvetica), fb = await doc.embedFont(StandardFonts.HelveticaBold);
    const W = 595.28, H = 841.89, M = 42, LW = W - 2 * M;
    let pg, y, nPag = 0;
    const nova = () => {
      pg = doc.addPage([W, H]); nPag++; y = H - M;
      pg.drawText(limpo('Histórico de Ocorrências — ' + nomeMes(ano, mes)), { x: M, y, size: 14, font: fb, color: rgb(0.42, 0.25, 0.63) });
      y -= 16;
      pg.drawText(limpo('Ocorrências resolvidas: ' + lista.length + '   ·   Emitido em ' + new Date().toLocaleString('pt-PT')), { x: M, y, size: 8.5, font: f, color: rgb(0.35, 0.38, 0.45) });
      y -= 8; pg.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: rgb(0.42, 0.25, 0.63) }); y -= 16;
    };
    const quebrar = (txt, fonte, tam, larg) => {
      const out = [];
      limpo(txt).split('\n').forEach(par => {
        let linha = '';
        par.split(' ').forEach(p => {
          const t = linha ? linha + ' ' + p : p;
          if (fonte.widthOfTextAtSize(t, tam) <= larg) linha = t;
          else { if (linha) out.push(linha); linha = p; while (fonte.widthOfTextAtSize(linha, tam) > larg) { let k = linha.length - 1; while (k > 1 && fonte.widthOfTextAtSize(linha.slice(0, k), tam) > larg) k--; out.push(linha.slice(0, k)); linha = linha.slice(k); } }
        });
        out.push(linha);
      });
      return out;
    };
    nova();
    if (!lista.length) pg.drawText('Sem ocorrências resolvidas neste mês.', { x: M, y, size: 10, font: f });
    lista.forEach((o, i) => {
      const linhas = [];
      campos(o).forEach(([k, v]) => quebrar(v, f, 9, LW - 110).forEach((l, n) => linhas.push([n ? '' : k, l])));
      const alt = 30 + linhas.length * 12;
      if (y - alt < M + 20) nova();
      pg.drawRectangle({ x: M, y: y - 14, width: LW, height: 18, color: rgb(0.95, 0.93, 0.98) });
      pg.drawText(limpo((i + 1) + '. ' + o.tipo + '  —  ' + o.situacao), { x: M + 6, y: y - 9, size: 10, font: fb, color: rgb(0.18, 0.12, 0.3) });
      const dir = limpo(fmt(o.dataHora) + '  ·  ' + o.id);
      pg.drawText(dir, { x: W - M - 6 - f.widthOfTextAtSize(dir, 9), y: y - 9, size: 9, font: f, color: rgb(0.3, 0.3, 0.38) });
      y -= 30;
      linhas.forEach(([k, l]) => {
        if (k) pg.drawText(limpo(k), { x: M + 6, y, size: 9, font: fb, color: rgb(0.33, 0.36, 0.43) });
        pg.drawText(l, { x: M + 110, y, size: 9, font: f, color: rgb(0.1, 0.12, 0.18) });
        y -= 12;
      });
      y -= 10;
    });
    const total = doc.getPageCount();
    doc.getPages().forEach((p, i) => {
      const t = 'GNR — Posto Territorial · TURNO     Página ' + (i + 1) + ' de ' + total;
      p.drawText(limpo(t), { x: M, y: 22, size: 7.5, font: f, color: rgb(0.45, 0.47, 0.52) });
    });
    const bytes = await doc.save();
    const nome = 'Historico_Ocorrencias_' + ano + '-' + mes + '.pdf';
    const blob = new Blob([bytes], { type: 'application/pdf' });
    const ficheiro = new File([blob], nome, { type: 'application/pdf' });
    if (navigator.canShare && navigator.canShare({ files: [ficheiro] }) && /Android|iPhone|iPad/.test(navigator.userAgent)) {
      try { await navigator.share({ files: [ficheiro], title: nome }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = h('a', { href: URL.createObjectURL(blob), download: nome });
    document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }

  window.Historico = { abrir, _pdfMes: pdfMes };
})();
