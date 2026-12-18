/* TURNO — Escalas: preparação da imagem e leitura da escala do Posto (modelo de Armação de Pêra).
   Funciona no navegador e no Node (testes). Não depende de bibliotecas: só precisa das palavras do Tesseract. */
(function (raiz) {
  'use strict';

  /* ---------- 1. imagem: tons de cinza → preto/branco → retirar as linhas da grelha ---------- */
  /** g: Uint8Array em tons de cinza (w*h). Devolve { limpo: Uint8Array (255 = branco), caixa } */
  function limparGrelha(g, w, h) {
    const n = w * h;
    // limiar adaptativo (média 31×31 − 15), com imagem integral
    const I = new Float64Array((w + 1) * (h + 1));
    for (let y = 0; y < h; y++) {
      let s = 0;
      for (let x = 0; x < w; x++) { s += g[y * w + x]; I[(y + 1) * (w + 1) + x + 1] = I[y * (w + 1) + x + 1] + s; }
    }
    const R = 15, b = new Uint8Array(n);
    for (let y = 0; y < h; y++) {
      const y0 = Math.max(0, y - R), y1 = Math.min(h, y + R + 1);
      for (let x = 0; x < w; x++) {
        const x0 = Math.max(0, x - R), x1 = Math.min(w, x + R + 1);
        const soma = I[y1 * (w + 1) + x1] - I[y0 * (w + 1) + x1] - I[y1 * (w + 1) + x0] + I[y0 * (w + 1) + x0];
        const media = soma / ((y1 - y0) * (x1 - x0));
        b[y * w + x] = g[y * w + x] < media - 15 ? 1 : 0;
      }
    }
    // linhas horizontais (corridas ≥ w/30) e verticais (≥ h/40)
    const L = new Uint8Array(n), kh = Math.round(w / 30), kv = Math.round(h / 40);
    for (let y = 0; y < h; y++) {
      let x = 0;
      while (x < w) {
        if (!b[y * w + x]) { x++; continue; }
        let e = x; while (e < w && b[y * w + e]) e++;
        if (e - x >= kh) for (let k = x; k < e; k++) L[y * w + k] = 1;
        x = e;
      }
    }
    for (let x = 0; x < w; x++) {
      let y = 0;
      while (y < h) {
        if (!b[y * w + x]) { y++; continue; }
        let e = y; while (e < h && b[e * w + x]) e++;
        if (e - y >= kv) for (let k = y; k < e; k++) L[k * w + x] = 1;
        y = e;
      }
    }
    // caixa da tabela (extensão das linhas) e alargar as linhas 1 px
    let cx0 = w, cy0 = h, cx1 = 0, cy1 = 0;
    const limpo = new Uint8Array(n);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      let linha = L[i];
      if (L[i]) { if (x < cx0) cx0 = x; if (x > cx1) cx1 = x; if (y < cy0) cy0 = y; if (y > cy1) cy1 = y; }
      if (!linha && b[i]) {
        linha = (x > 0 && L[i - 1]) || (x < w - 1 && L[i + 1]) || (y > 0 && L[i - w]) || (y < h - 1 && L[i + w]) ||
          (x > 0 && y > 0 && L[i - w - 1]) || (x < w - 1 && y > 0 && L[i - w + 1]) || (x > 0 && y < h - 1 && L[i + w - 1]) || (x < w - 1 && y < h - 1 && L[i + w + 1]);
      }
      limpo[i] = b[i] && !linha ? 0 : 255;
    }
    if (cx1 <= cx0) { cx0 = 0; cy0 = 0; cx1 = w - 1; cy1 = h - 1; }
    return { limpo, caixa: { x0: cx0, y0: cy0, x1: cx1, y1: cy1 } };
  }

  /** Corrige a inclinação da fotografia (até ±6°). g em tons de cinza; devolve { g, angulo } */
  function endireitar(g, w, h) {
    // pontos escuros (amostra) da imagem
    let soma = 0; for (let i = 0; i < g.length; i += 7) soma += g[i];
    const lim = soma / Math.ceil(g.length / 7) * 0.6, xs = [], ys = [];
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (g[y * w + x] < lim) { xs.push(x); ys.push(y); }
    if (xs.length < 500) return { g, angulo: 0 };
    const nota = ang => {
      const r = ang * Math.PI / 180, sn = Math.sin(r), cs = Math.cos(r), H = new Float64Array(h * 2 + w);
      for (let i = 0; i < xs.length; i++) H[Math.round(ys[i] * cs - xs[i] * sn + w) >> 1]++;
      let t = 0; for (let i = 0; i < H.length; i++) t += H[i] * H[i]; return t;
    };
    let melhor = 0, mn = nota(0);
    for (let a = -6; a <= 6.001; a += 0.5) { const n = nota(a); if (n > mn) { mn = n; melhor = a; } }
    for (let a = melhor - 0.4; a <= melhor + 0.401; a += 0.1) { const n = nota(a); if (n > mn) { mn = n; melhor = a; } }
    if (Math.abs(melhor) < 0.15) return { g, angulo: 0 };
    const r = -melhor * Math.PI / 180, sn = Math.sin(r), cs = Math.cos(r), cx = w / 2, cy = h / 2, o = new Uint8Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const sx = cs * (x - cx) + sn * (y - cy) + cx, sy = -sn * (x - cx) + cs * (y - cy) + cy;
      const x0 = Math.floor(sx), y0 = Math.floor(sy);
      if (x0 < 0 || y0 < 0 || x0 >= w - 1 || y0 >= h - 1) { o[y * w + x] = 255; continue; }
      const fx = sx - x0, fy = sy - y0, i = y0 * w + x0;
      o[y * w + x] = (g[i] * (1 - fx) + g[i + 1] * fx) * (1 - fy) + (g[i + w] * (1 - fx) + g[i + w + 1] * fx) * fy;
    }
    return { g: o, angulo: melhor };
  }

  /* ---------- 2. interpretar as palavras lidas ---------- */
  const sem = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  const HORAS = [['00:00', '08:00'], ['08:00', '16:00'], ['16:00', '00:00']];

  /** palavras: [{t, b:{x0,y0,x1,y1}}]; caixa: extensão da tabela. Devolve a escala no formato da TURNO. */
  function interpretar(palavras, caixa) {
    const W = Math.max(1, caixa.x1 - caixa.x0);
    const P = palavras.map((p, idx) => ({ idx, t: String(p.t || '').trim(), u: sem(p.t), x0: p.b.x0, x1: p.b.x1, y0: p.b.y0, y1: p.b.y1,
      cx: (p.b.x0 + p.b.x1) / 2, cy: (p.b.y0 + p.b.y1) / 2 })).filter(p => p.t);
    const alt = mediana(P.map(p => p.y1 - p.y0)) || 20;
    const linhas = agruparLinhas(P, alt);
    const txt = l => sem(l.map(p => p.t).join(' '));
    const yDe = (re, depois) => { const l = linhas.find(l => l.y > (depois || -1) && re.test(txt(l.p))); return l ? l.y : null; };

    const yAt = yDe(/ATENDIMENTO\s+AO\s+PUBLICO/);
    const yPO = yDe(/PATRUL\w*\s+AS\s+OCORR/);
    const ySD = yDe(/SITUA\w*\s+DIVERSAS/);
    const yGR = yDe(/GRATIFICADOS/);
    const yPG = yDe(/PATRUL\w*\s+GERAIS/);
    const fim = Math.max(...P.map(p => p.y1)) + 1;
    const coluna = cx => Math.max(0, Math.min(2, Math.floor((cx - caixa.x0) / (W / 3))));
    const eNum = p => !/[:H]/i.test(p.t) && /^\d{2,4}$/.test(p.t.replace(/^[|.,;]+|[|.,;]+$/g, ''));
    const num = p => p.t.replace(/\D/g, '');
    const entre = (a, b) => P.filter(p => a != null && p.cy > a && p.cy < (b == null ? fim : b));
    const linhasEsc = [], aviso = [], zonas = [];
    // rectângulo de cada coluna à volta dos números encontrados (para a 2.ª leitura, só com algarismos)
    const zonaCols = (ps, ya, yb, maisLinhas) => [0, 1, 2].forEach(i => {
      const q = ps.filter(p => coluna(p.cx) === i); if (!q.length) return;
      const x0 = Math.min(...q.map(p => p.x0)), x1 = Math.max(...q.map(p => p.x1)), y0 = Math.min(...q.map(p => p.y0)), y1 = Math.max(...q.map(p => p.y1));
      const lim = yb == null ? fim : yb;
      zonas.push({ x0: Math.max(caixa.x0, x0 - alt * 1.5), x1: Math.min(caixa.x1, x1 + alt * 1.5),
        y0: Math.max(ya, y0 - alt * 0.6), y1: Math.min(lim - alt * 0.2, y1 + alt * maisLinhas) });
    });

    // Atendimento ao Público: números entre o título e as Patrulhas às Ocorrências, por coluna
    if (yAt != null) {
      const cols = [[], [], []];
      entre(yAt + alt, yPO).filter(eNum).forEach(p => cols[coluna(p.cx)].push(num(p)));
      cols.forEach((c, i) => linhasEsc.push({ servico: 'Atendimento', inicio: HORAS[i][0], fim: HORAS[i][1], nums: unicos(c) }));
      zonaCols(entre(yAt + alt, yPO).filter(eNum), yAt + alt, yPO, 0.6);
    } else aviso.push('Não encontrei o Atendimento ao Público.');

    // Patrulhas às Ocorrências: indicativos e números (os rádios têm 7 dígitos e ficam de fora)
    if (yPO != null) {
      const zona = entre(yPO, ySD);
      const ind = ['', '', ''];
      zona.forEach(p => { const m = p.u.match(/^[O0]8\w?\.1([ABC])$/); if (m) ind[coluna(p.cx)] = 'BRAZÃO 085.1' + m[1]; });
      const yViat = (linhas.find(l => l.y > yPO && l.y < (ySD || fim) && /VIATURA/.test(txt(l.p))) || {}).y;
      const cols = [[], [], []];
      const y0PO = yViat != null ? yViat + alt * 0.6 : yPO + alt;
      entre(y0PO, ySD).filter(eNum).forEach(p => cols[coluna(p.cx)].push(num(p)));
      zonaCols(entre(y0PO, ySD).filter(p => (p.t.match(/\d/g) || []).length >= 1 && (p.t.match(/\d/g) || []).length <= 4 && !/[:.]/.test(p.t)), y0PO, ySD, 3);
      cols.forEach((c, i) => linhasEsc.push({ servico: 'Patrulha às Ocorrências', inicio: HORAS[i][0], fim: HORAS[i][1],
        ind: ind[i] || 'BRAZÃO 085.1' + 'ABC'[i], nums: unicos(c) }));
    } else aviso.push('Não encontrei as Patrulhas às Ocorrências.');

    // Situações diversas: cada etiqueta e os números à direita dela, na mesma linha
    if (ySD != null) {
      const zona = linhas.filter(l => l.y > ySD && l.y < (yGR || yPG || fim));
      const ETQ = [
        [/LICEN\w*\s+F\w*RIAS/, 'Licença', 'Licença Férias'], [/OUTRAS\s+LICEN/, 'Licença', 'Outras Licenças'],
        [/BA[IR]\w*/, 'Baixa'], [/DESCANSO\s+SEMANAL/, 'Descanso Semanal'],
        [/DESC\w*\.?\s+COMPLEMENT/, 'Descanso Complementar'], [/INSTRU/, 'Instrução'], [/DILIG/, 'Diligência'],
        [/TRIBUNAL/, 'Tribunal'], [/PRONTO/, 'Pronto'], [/SECRETARIA/, 'Secretaria'], [/COMANDANTE\s+POSTO/, 'Comandante do Posto'],
        [/[A-Z1|]?NQU\w*RIT|S\.\s?[I1L]\.(?:\s|$)/, 'Inquéritos'], [/ADJUNTO/, 'Adjunto Cmdt Posto'], [/NOTIFICA/, 'Notificações'],
        [/GRADUADO/, 'Graduado Barlavento'], [/MOTOCICLO/, 'Motociclo']];
      const vistos = {};
      zona.forEach(l => {
        // a linha pode ter duas etiquetas (ex.: "Pronto 953 Secretaria"): cortar pelas etiquetas
        const marcas = [];
        l.p.forEach((p, i) => {
          if (!/^[A-Za-zÀ-ú]/.test(p.t)) return;
          const resto = sem(l.p.slice(i, i + 3).map(q => q.t).join(' '));
          const e = ETQ.find(e => new RegExp('^(?:' + e[0].source + ')').test(resto));
          if (e && !(marcas.length && marcas[marcas.length - 1].e === e)) marcas.push({ i, e });
        });
        marcas.sort((a, b) => a.i - b.i);
        // tirar marcas repetidas na mesma posição (fica a primeira)
        const m2 = marcas.filter((m, k) => !k || m.i !== marcas[k - 1].i);
        m2.forEach((m, k) => {
          const ate = k + 1 < m2.length ? m2[k + 1].i : l.p.length;
          const pedaco = l.p.slice(m.i, ate).map(p => p.t).join(' ');
          let nums = [];
          l.p.slice(m.i + 1, ate).forEach(q => { const t = q.t.replace(/^[|.,;:]+|[|.,;:]+$/g, '');
            // números separados por traços; pára no primeiro pedaço que não é um número (ex.: "1A)")
            for (const g of t.split(/[-–—]+/)) { if (/^\d{2,4}$/.test(g)) nums.push(g); else break; } });
          if (m.e[1] === 'Motociclo') { // "08H/14H" é o horário, não militares
            const h = pedaco.match(/(\d{1,2})\s*H\s*\/\s*(\d{1,2})\s*H/i);
            nums = []; if (h) vistos.motoHoras = [pad(h[1]) + ':00', pad(h[2]) + ':00'];
          }
          const chave = m.e[2] || m.e[1];
          if (vistos[chave]) return; vistos[chave] = 1;
          linhasEsc.push(Object.assign({ servico: m.e[1], nums: unicos(nums) }, m.e[2] ? { sub: m.e[2] } : {},
            m.e[1] === 'Motociclo' && vistos.motoHoras ? { inicio: vistos.motoHoras[0], fim: vistos.motoHoras[1] } : {}));
        });
      });
      ETQ.forEach(e => { const chave = e[2] || e[1]; if (!vistos[chave]) linhasEsc.push(Object.assign({ servico: e[1], nums: [] }, e[2] ? { sub: e[2] } : {})); });
      // Comandante do Posto: um só número. Os números a mais na mesma linha são dos Inquéritos S.I. (ao lado, na escala).
      const cmdt = linhasEsc.find(l => l.servico === 'Comandante do Posto'), inq = linhasEsc.find(l => l.servico === 'Inquéritos');
      if (cmdt && inq && cmdt.nums.length > 1) {
        const mais = cmdt.nums.slice(1);
        cmdt.nums = cmdt.nums.slice(0, 1);
        inq.nums = unicos(inq.nums.concat(mais));
        inq.rever = 'Números passados do Comandante do Posto: ' + mais.join(', ') + ' — confirme os Inquéritos S.I.';
        aviso.push('Confirme os Inquéritos S.I.: o Comandante do Posto ficou só com o nº ' + cmdt.nums[0] + ' e ' + mais.join(', ') + ' passaram para os Inquéritos S.I.');
      }
    } else aviso.push('Não encontrei as Situações Diversas.');

    // Gratificados e Patrulhas Gerais: uma linha por horário
    const tabela = (y0, y1, servico) => {
      if (y0 == null) return;
      const cab = linhas.find(l => l.y > y0 && l.y < (y1 == null ? fim : y1) && /MILITARES|MISSAO/.test(txt(l.p)));
      const zona = entre((cab ? cab.y : y0) + alt * 0.5, y1);
      const linMis = agruparLinhas(zona.filter(p => p.x0 > caixa.x0 + W * 0.52), alt);
      const grupos = zona.filter(p => p.cx > caixa.x0 + W * 0.25 && p.cx < caixa.x0 + W * 0.6 &&
        /^\d{2,4}(?:[-–—]+\d{2,4})*$/.test(p.t.replace(/^[|.,;]+|[|.,;]+$/g, '')) && !/^0?85$/.test(p.t)).sort((a, b) => a.cy - b.cy);
      grupos.forEach((g, k) => {
        const perto = y => grupos.reduce((m, q, j) => Math.abs(q.cy - y) < Math.abs(grupos[m].cy - y) ? j : m, 0) === k;
        const horas = zona.filter(p => p.cx < caixa.x0 + W * 0.2 && perto(p.cy)).sort((a, b) => a.x0 - b.x0).map(p => hora(p.t)).filter(Boolean);
        const missao = linMis.filter(l => perto(l.y)).map(l => l.p.filter(p => /[A-Za-zÀ-ú0-9]{2}|^[aeoàé]$/i.test(p.t)).map(p => p.t).join(' ')).join(' ');
        linhasEsc.push({ servico, inicio: horas[0] || '', fim: horas[1] || '', ind: 'BRAZÃO 085.1D',
          nums: unicos(g.t.match(/\d{2,4}/g)), missao: limparMissao(missao) });
      });
    };
    tabela(yGR, yPG, 'Gratificado');
    tabela(yPG, null, 'Patrulha');
    if (yGR == null && yPG == null) aviso.push('Não encontrei Gratificados nem Patrulhas Gerais.');

    // data: "SERVIÇO PARA O DIA 20 DEZEMBRO"
    let dia = null, mes = null;
    linhas.slice(0, 12).some(l => {
      const m = txt(l.p).match(/(\d{1,2})\W+(JAN|FEV|MAR|ABR|MAI|JUN|JUL|AGO|SET|OUT|NOV|DEZ)[A-Z]*/);
      if (m) { dia = +m[1]; mes = MESES.findIndex(x => x.indexOf(m[2]) === 0) + 1; return true; }
    });
    // palavras a reler só com algarismos (zonas do Atendimento e das Patrulhas às Ocorrências)
    const reler = P.filter(p => yAt != null && p.cy > yAt + alt && p.cy < (ySD == null ? fim : ySD) &&
      (p.t.match(/\d/g) || []).length >= 2 && p.t.replace(/^\W+|\W+$/g, '').length <= 5 && !/[:.]/.test(p.t))
      .map(p => p.idx);
    return { linhas: linhasEsc, dia, mes, avisos: aviso, reler, zonas };
  }
  const MESES = ['JANEIRO', 'FEVEREIRO', 'MARCO', 'ABRIL', 'MAIO', 'JUNHO', 'JULHO', 'AGOSTO', 'SETEMBRO', 'OUTUBRO', 'NOVEMBRO', 'DEZEMBRO'];
  /** "08H00", "081100" (H lido como 11), "O8HOO" → "08:00" */
  function hora(t) {
    const d = sem(t).replace(/O/g, '0').replace(/\D/g, '');
    if (d.length < 4 || d.length > 6) return '';
    const hh = +d.slice(0, 2), mm = d.slice(-2);
    return hh <= 24 && /^[0-5]\d$/.test(mm) ? pad(hh % 24) + ':' + mm : '';
  }
  function limparMissao(s) { return s.replace(/[“”"_~|]/g, '').replace(/^[^A-Za-zÀ-ú(]+/, '').replace(/\s{2,}/g, ' ').trim().slice(0, 200); }
  function pad(x) { return ('0' + x).slice(-2); }
  function unicos(l) { return l.filter((x, i) => x && l.indexOf(x) === i); }
  function mediana(a) { if (!a.length) return 0; a = a.slice().sort((x, y) => x - y); return a[a.length >> 1]; }
  function agruparLinhas(P, alt) {
    const ord = P.slice().sort((a, b) => a.cy - b.cy), L = [];
    ord.forEach(p => {
      const l = L.find(l => Math.abs(l.y - p.cy) < alt * 0.6);
      if (l) { l.p.push(p); l.y = (l.y * (l.p.length - 1) + p.cy) / l.p.length; } else L.push({ y: p.cy, p: [p] });
    });
    L.forEach(l => l.p.sort((a, b) => a.x0 - b.x0));
    return L.sort((a, b) => a.y - b.y);
  }

  const api = { endireitar, limparGrelha, interpretar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.EscalaOCR = api;
})(typeof window !== 'undefined' ? window : this);
