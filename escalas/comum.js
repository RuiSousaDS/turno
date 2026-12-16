/* TURNO — Escalas: funções comuns ao menu principal e ao módulo Escalas. */
(function () {
  'use strict';
  const SEM_HORA = ['Licença', 'Baixa', 'Descanso Semanal', 'Descanso Complementar', 'Instrução', 'Diligência', 'Tribunal', 'Pronto',
    'Secretaria', 'Comandante do Posto', 'Inquéritos', 'Adjunto Cmdt Posto', 'Graduado Barlavento'];

  /** data de hoje em Lisboa, "aaaa-mm-dd" */
  function hoje() {
    const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const g = t => p.find(x => x.type === t).value;
    return g('year') + '-' + g('month') + '-' + g('day');
  }
  function somarDias(d, n) {
    const t = new Date(d + 'T12:00:00Z'); t.setUTCDate(t.getUTCDate() + n);
    return t.toISOString().slice(0, 10);
  }
  /** "Domingo, 20 de dezembro de 2026" */
  function dataLonga(d) {
    const t = new Date(d + 'T12:00:00Z');
    const s = new Intl.DateTimeFormat('pt-PT', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(t);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  /** "08:00" → "08h", "08:30" → "08h30" */
  function h(x) { if (!x) return ''; const [a, b] = x.split(':'); return a + 'h' + (b && b !== '00' ? b : ''); }
  function horario(l) {
    if (SEM_HORA.indexOf(l.servico) >= 0 || !l.inicio) return '';
    return h(l.inicio) + (l.fim ? '–' + h(l.fim) : '');
  }
  function textoLinha(l) { const t = horario(l); return l.servico + (t ? ' ' + t : ''); }

  /** Serviço de um militar numa escala: { principal: [linhas], remunerado: [linhas] } (ordenados pelo horário). */
  function servicoDe(escala, ordem) {
    const r = { principal: [], remunerado: [] };
    if (!escala || !Array.isArray(escala.linhas) || !ordem) return r;
    const o = String(ordem).replace(/^0+(?=\d)/, '');
    const minhas = escala.linhas.filter(l => (l.nums || []).some(n => String(n).replace(/^0+(?=\d)/, '') === o));
    const ord = (a, b) => (a.inicio || '99').localeCompare(b.inicio || '99');
    r.remunerado = minhas.filter(l => l.servico === 'Gratificado').sort(ord);
    let p = minhas.filter(l => l.servico !== 'Gratificado');
    // Comandante do Posto só conta se não estiver noutra linha nesse dia
    if (p.some(l => l.servico !== 'Comandante do Posto')) p = p.filter(l => l.servico !== 'Comandante do Posto');
    // Licença Férias + Outras Licenças → uma só "Licença"
    p = p.filter((l, i) => !(l.servico === 'Licença' && p.findIndex(x => x.servico === 'Licença') !== i));
    r.principal = p.sort(ord);
    return r;
  }

  /** Linha pequena do cabeçalho (menu e Consulta). Devolve HTML ou '' (linha oculta). */
  function linhaCabecalho(escala, ordem) {
    const s = servicoDe(escala, ordem);
    if (!s.principal.length && !s.remunerado.length) return '';
    const e = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return s.principal.map(l => '<span>' + e(textoLinha(l)) + '</span>').join(' · ') +
      (s.remunerado.length ? (s.principal.length ? ' · ' : '') + s.remunerado.map(l => '<span class="esc-rem">' + e(textoLinha(l)) + '</span>').join(' · ') : '');
  }

  window.TURNO_escalas = { hoje, somarDias, dataLonga, horario, textoLinha, servicoDe, linhaCabecalho };
})();
