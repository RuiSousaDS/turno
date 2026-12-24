/* LeitorDoc — leitura de documentos de identificação (TURNO).
   Partilhado pelas Ocorrências, Fichas e Alertas e INFOCEST.
   - Código MRZ (linhas <<<): realinha linhas cortadas ou desfasadas antes de as ler.
   - Frente do Cartão de Cidadão: nome (com acentos), datas, sexo e n.º do documento (validado pelo dígito de controlo).
   - Cada campo só é aceite com segurança: código com dígito de controlo certo, ou frente confirmada.
     O que não se consegue ler com segurança fica vazio, com aviso. */
(function (G) {
'use strict';
const PAISES={AFG:"Afeganistão",ALB:"Albânia",DZA:"Argélia",AND:"Andorra",AGO:"Angola",ATG:"Antígua e Barbuda",ARG:"Argentina",ARM:"Arménia",AUS:"Austrália",AUT:"Áustria",AZE:"Azerbaijão",BHS:"Bahamas",BHR:"Barém",BGD:"Bangladesh",BRB:"Barbados",BLR:"Bielorrússia",BEL:"Bélgica",BLZ:"Belize",BEN:"Benim",BTN:"Butão",BOL:"Bolívia",BIH:"Bósnia e Herzegovina",BWA:"Botsuana",BRA:"Brasil",BRN:"Brunei",BGR:"Bulgária",BFA:"Burkina Faso",BDI:"Burundi",CPV:"Cabo Verde",KHM:"Camboja",CMR:"Camarões",CAN:"Canadá",CAF:"República Centro-Africana",TCD:"Chade",CHL:"Chile",CHN:"China",COL:"Colômbia",COM:"Comores",COG:"Congo",COD:"República Democrática do Congo",CRI:"Costa Rica",CIV:"Costa do Marfim",HRV:"Croácia",CUB:"Cuba",CYP:"Chipre",CZE:"Chéquia",DNK:"Dinamarca",DJI:"Djibuti",DMA:"Dominica",DOM:"República Dominicana",ECU:"Equador",EGY:"Egito",SLV:"El Salvador",GNQ:"Guiné Equatorial",ERI:"Eritreia",EST:"Estónia",SWZ:"Essuatíni",ETH:"Etiópia",FJI:"Fiji",FIN:"Finlândia",FRA:"França",GAB:"Gabão",GMB:"Gâmbia",GEO:"Geórgia",D:"Alemanha",DEU:"Alemanha",GHA:"Gana",GRC:"Grécia",GRD:"Granada",GTM:"Guatemala",GIN:"Guiné",GNB:"Guiné-Bissau",GUY:"Guiana",HTI:"Haiti",HND:"Honduras",HUN:"Hungria",ISL:"Islândia",IND:"Índia",IDN:"Indonésia",IRN:"Irão",IRQ:"Iraque",IRL:"Irlanda",ISR:"Israel",ITA:"Itália",JAM:"Jamaica",JPN:"Japão",JOR:"Jordânia",KAZ:"Cazaquistão",KEN:"Quénia",KIR:"Quiribáti",PRK:"Coreia do Norte",KOR:"Coreia do Sul",RKS:"Kosovo",XKX:"Kosovo",KWT:"Koweit",KGZ:"Quirguistão",LAO:"Laos",LVA:"Letónia",LBN:"Líbano",LSO:"Lesoto",LBR:"Libéria",LBY:"Líbia",LIE:"Listenstaine",LTU:"Lituânia",LUX:"Luxemburgo",MDG:"Madagáscar",MWI:"Maláui",MYS:"Malásia",MDV:"Maldivas",MLI:"Mali",MLT:"Malta",MHL:"Ilhas Marshall",MRT:"Mauritânia",MUS:"Maurícia",MEX:"México",FSM:"Micronésia",MDA:"Moldávia",MCO:"Mónaco",MNG:"Mongólia",MNE:"Montenegro",MAR:"Marrocos",MOZ:"Moçambique",MMR:"Myanmar",NAM:"Namíbia",NRU:"Nauru",NPL:"Nepal",NLD:"Países Baixos",NZL:"Nova Zelândia",NIC:"Nicarágua",NER:"Níger",NGA:"Nigéria",MKD:"Macedónia do Norte",NOR:"Noruega",OMN:"Omã",PAK:"Paquistão",PLW:"Palau",PSE:"Palestina",PAN:"Panamá",PNG:"Papua-Nova Guiné",PRY:"Paraguai",PER:"Peru",PHL:"Filipinas",POL:"Polónia",PRT:"Portugal",QAT:"Catar",ROU:"Roménia",RUS:"Rússia",RWA:"Ruanda",KNA:"São Cristóvão e Neves",LCA:"Santa Lúcia",VCT:"São Vicente e Granadinas",WSM:"Samoa",SMR:"São Marinho",STP:"São Tomé e Príncipe",SAU:"Arábia Saudita",SEN:"Senegal",SRB:"Sérvia",SYC:"Seicheles",SLE:"Serra Leoa",SGP:"Singapura",SVK:"Eslováquia",SVN:"Eslovénia",SLB:"Ilhas Salomão",SOM:"Somália",ZAF:"África do Sul",SSD:"Sudão do Sul",ESP:"Espanha",LKA:"Sri Lanka",SDN:"Sudão",SUR:"Suriname",SWE:"Suécia",CHE:"Suíça",SYR:"Síria",TWN:"Taiwan",TJK:"Tajiquistão",TZA:"Tanzânia",THA:"Tailândia",TLS:"Timor-Leste",TGO:"Togo",TON:"Tonga",TTO:"Trindade e Tobago",TUN:"Tunísia",TUR:"Turquia",TKM:"Turquemenistão",TUV:"Tuvalu",UGA:"Uganda",UKR:"Ucrânia",ARE:"Emirados Árabes Unidos",GBR:"Reino Unido",GBD:"Reino Unido",GBN:"Reino Unido",GBO:"Reino Unido",GBS:"Reino Unido",GBP:"Reino Unido",USA:"Estados Unidos",URY:"Uruguai",UZB:"Usbequistão",VUT:"Vanuatu",VAT:"Santa Sé",VEN:"Venezuela",VNM:"Vietname",YEM:"Iémen",ZMB:"Zâmbia",ZWE:"Zimbabué",HKG:"Hong Kong",MAC:"Macau",XXA:"Apátrida",XXB:"Refugiado",XXC:"Refugiado",XXX:"Nacionalidade não especificada",EUE:"União Europeia",UNO:"Nações Unidas"};
const UE_SCHENGEN=new Set(["AUT","BEL","BGR","HRV","CYP","CZE","DNK","EST","FIN","FRA","D","DEU","GRC","HUN","IRL","ITA","LVA","LTU","LUX","MLT","NLD","POL","PRT","ROU","SVK","SVN","ESP","SWE","ISL","LIE","NOR","CHE"]);
const norm = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const PESOS = [7, 3, 1];
function valCar(c) { if (c === '<') return 0; if (c >= '0' && c <= '9') return c.charCodeAt(0) - 48; return c.charCodeAt(0) - 55; }
function digito(s) { let t = 0; for (let i = 0; i < s.length; i++) t += valCar(s[i]) * PESOS[i % 3]; return String(t % 10); }
const P_NUM = { O: '0', Q: '0', D: '0', U: '0', I: '1', L: '1', Z: '2', S: '5', B: '8', G: '6', T: '7' };
const P_ALF = { '0': 'O', '1': 'I', '2': 'Z', '5': 'S', '8': 'B', '6': 'G', '7': 'T', '4': 'A' };
const soNum = s => s.split('').map(c => P_NUM[c] || c).join('');
const soAlf = s => s.split('').map(c => P_ALF[c] || c).join('');
const limpaLinha = l => l.toUpperCase().replace(/[«‹＜〈≤]/g, '<').replace(/\s+/g, '').replace(/[^A-Z0-9<]/g, '');
function ajusta(l, n) { if (l.length === n) return l; const runs = [...l.matchAll(/<+/g)];
  if (l.length < n) { const r = runs.length ? runs[runs.length - 1] : null;
    if (r && !l.endsWith('<')) { const pos = r.index + r[0].length; return l.slice(0, pos) + '<'.repeat(n - l.length) + l.slice(pos); }
    return l + '<'.repeat(n - l.length); }
  let x = l; while (x.length > n) { const rs = [...x.matchAll(/<{2,}/g)]; if (!rs.length) break; const m = rs.reduce((a, b) => b[0].length > a[0].length ? b : a); x = x.slice(0, m.index) + x.slice(m.index + 1); }
  return x.slice(0, n); }
function dataMRZ(s, futuro) { if (!/^\d{6}$/.test(s)) return null; const yy = +s.slice(0, 2), mm = +s.slice(2, 4), dd = +s.slice(4, 6), ag = new Date().getFullYear() % 100;
  const ano = futuro ? 2000 + yy : (yy > ag ? 1900 + yy : 2000 + yy); if (mm < 1 || mm > 12 || dd < 1 || dd > 31) return null;
  return `${ano}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`; }
const PARTICULAS = new Set(['de', 'da', 'do', 'das', 'dos', 'e', 'del', 'la', 'van', 'von', 'der', 'du', 'di']);
function titulo(t) { return t.toLowerCase().split(/\s+/).filter(Boolean).map((w, i) => i > 0 && PARTICULAS.has(w) ? w : w.replace(/(^|['-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase())).join(' '); }
const ACENTOS = {"joao": "João", "simao": "Simão", "sebastiao": "Sebastião", "estevao": "Estevão", "adao": "Adão", "damiao": "Damião", "romao": "Romão", "goncalo": "Gonçalo", "lourenco": "Lourenço", "ines": "Inês", "lucia": "Lúcia", "sonia": "Sónia", "monica": "Mónica", "andre": "André", "jose": "José", "antonio": "António", "fabio": "Fábio", "claudia": "Cláudia", "marcia": "Márcia", "vania": "Vânia", "tania": "Tânia", "barbara": "Bárbara", "angela": "Ângela", "angelo": "Ângelo", "sergio": "Sérgio", "vitor": "Vítor", "helder": "Hélder", "ruben": "Rúben", "inacio": "Inácio", "patricio": "Patrício", "fatima": "Fátima", "assuncao": "Assunção", "conceicao": "Conceição", "graca": "Graça", "gloria": "Glória", "julio": "Júlio", "julia": "Júlia", "mario": "Mário", "silvia": "Sílvia", "flavio": "Flávio", "debora": "Débora", "tomas": "Tomás", "luis": "Luís", "lucio": "Lúcio", "rogerio": "Rogério", "valerio": "Valério", "aurelio": "Aurélio", "cecilia": "Cecília", "emilia": "Emília", "amelia": "Amélia", "natalia": "Natália", "vitoria": "Vitória", "veronica": "Verónica", "jessica": "Jéssica", "leticia": "Letícia", "catia": "Cátia", "flavia": "Flávia", "fabiola": "Fabíola", "nadia": "Nádia", "darcio": "Dárcio", "goncalves": "Gonçalves", "simoes": "Simões", "magalhaes": "Magalhães", "guimaraes": "Guimarães", "falcao": "Falcão", "leitao": "Leitão", "brandao": "Brandão", "galvao": "Galvão", "araujo": "Araújo", "bras": "Brás", "sa": "Sá", "felix": "Félix", "nobrega": "Nóbrega", "melania": "Melânia", "anuncia": "Anúncia", "ascensao": "Ascensão", "purificacao": "Purificação", "encarnacao": "Encarnação", "dionisio": "Dionísio", "eugenio": "Eugénio", "eugenia": "Eugénia", "oscar": "Óscar", "ivania": "Ivânia", "anibal": "Aníbal", "braulio": "Bráulio", "cristovao": "Cristóvão", "fernao": "Fernão", "ze": "Zé"};
function acentuar(nome) { return nome.split(' ').map(w => { const k = w.toLowerCase(); return (ACENTOS[k] && k === norm(w)) ? ACENTOS[k] : w; }).join(' '); }
const codigo = c => /^[A-Z]{1,3}$/.test(c) && PAISES[c] ? c : '';

/* ---------- código MRZ ---------- */
function limpaEnchimento(s) { s = s.replace(/<[<KLC]*$/, m => '<'.repeat(m.length)); let a; do { a = s; s = s.replace(/<[KLC]{1,2}(?=<)/g, m => '<'.repeat(m.length)); } while (s !== a); return s; }
/* Com a frente lida, troca K/L/C por '<' quando isso faz aparecer palavras escritas na frente (RIOKGONCALVES -> RIO<GONCALVES). */
const quaseMaius = w => { const L = (w.match(/\p{L}/gu) || []).length, U = (w.match(/\p{Lu}/gu) || []).length; return L >= 2 && U * 2 >= L; };
function tokensFrente(texto) { const m = new Map(); String(texto || '').split(/[^A-Za-zÀ-ÖØ-öø-ÿ]+/).forEach(w => { if (w.length >= 2) { const k = norm(w).toUpperCase(); if (!m.has(k)) m.set(k, w.toUpperCase()); } }); return m; }
const temQuase = (F, t) => F.has(t) || (t.length >= 6 && [...F.keys()].some(f => f.length === t.length && [...f].filter((c, i) => c !== t[i]).length <= 1));
function pontuaNome(s, F) { let p = 0; const T = s.split(/<+/).filter(Boolean);
  T.forEach((t, i) => {
    if (F.has(t)) p += t.length * 2;
    else if (i + 1 < T.length && T[i + 1].length >= 3 && temQuase(F, t + T[i + 1])) p += (t.length + T[i + 1].length) * 2 - (F.has(t + T[i + 1]) ? 0 : 1);
    else if (temQuase(F, t)) p += t.length * 2 - 1;
    else { const f = [...F.keys()].find(f => f.length >= 5 && t.length > f.length && t.length - f.length <= 2 && t.startsWith(f)); if (f) p += f.length * 2 - (t.length - f.length); else if (/^[KLC]{1,3}$/.test(t)) p -= 2; else if (t.length === 1) p -= 4; } });
  T.forEach(x => { if (x.length <= 3 && !PARTICULAS.has(x.toLowerCase())) p -= 0.1; });   // em empate, prefere palavras inteiras (JOSE<LUIS e não JOS<ELUIS)
  return p; }
function corrigeNome(s, F) { if (!F || !F.size) return s; let melhor = s, pm = pontuaNome(s, F);
  for (let volta = 0; volta < 15; volta++) { let ganho = null;
    for (let i = 0; i < melhor.length; i++) { if (!'KLCXSEZ'.includes(melhor[i])) continue; const v = melhor.slice(0, i) + '<' + melhor.slice(i + 1), p = pontuaNome(v, F); if (p > pm && (!ganho || p > ganho.p)) ganho = { v, p }; }
    if (!ganho) break; melhor = ganho.v; pm = ganho.p; }
  return melhor; }
function nomesMRZ(s, F) { s = corrigeNome(limpaEnchimento(s), F); const truncado = !s.endsWith('<'); s = s.replace(/<+$/, '');
  const sep = s.search(/<{2,}/); const prim = sep < 0 ? s : s.slice(0, sep), resto = sep < 0 ? '' : s.slice(sep);
  const ap = prim.split(/<+/).filter(Boolean), pr = resto.split(/<+/).filter(Boolean);
  return { apelidos: ap, proprios: pr, truncado, bruto: s }; }
function parseTD3(l1, l2) { l1 = ajusta(l1, 44); l2 = ajusta(l2, 44);
  const doc = l2.slice(0, 9).replace(/O/g, '0'), cdoc = soNum(l2[9]), nac = soAlf(l2.slice(10, 13)), dn = soNum(l2.slice(13, 19)), cdn = soNum(l2[19]), sexo = l2[20];
  const val = soNum(l2.slice(21, 27)), cval = soNum(l2[27]), pess = l2.slice(28, 42), cpess = soNum(l2[42]), cfin = soNum(l2[43]);
  return { formato: 'TD3', tipo: soAlf(l1.slice(0, 2)).replace(/</g, ''), emissor: soAlf(l1.slice(2, 5)).replace(/</g, ''), nomeRaw: l1.slice(5), numero: doc.replace(/</g, ''), nac: nac.replace(/</g, ''), dn, sexo, validade: val,
    checks: { numero: digito(doc) === cdoc, nascimento: digito(dn) === cdn, validade: digito(val) === cval, final: digito(doc + cdoc + dn + cdn + val + cval + pess + cpess) === cfin } }; }
function parseTD2(l1, l2) { l1 = ajusta(l1, 36); l2 = ajusta(l2, 36);
  const doc = l2.slice(0, 9), cdoc = soNum(l2[9]), nac = soAlf(l2.slice(10, 13)), dn = soNum(l2.slice(13, 19)), cdn = soNum(l2[19]), sexo = l2[20], val = soNum(l2.slice(21, 27)), cval = soNum(l2[27]), opc = l2.slice(28, 35), cfin = soNum(l2[35]);
  return { formato: 'TD2', tipo: soAlf(l1.slice(0, 2)).replace(/</g, ''), emissor: soAlf(l1.slice(2, 5)).replace(/</g, ''), nomeRaw: l1.slice(5), numero: doc.replace(/</g, ''), nac: nac.replace(/</g, ''), dn, sexo, validade: val,
    checks: { numero: digito(doc) === cdoc, nascimento: digito(dn) === cdn, validade: digito(val) === cval, final: digito(doc + cdoc + dn + cdn + val + cval + opc) === cfin } }; }
function parseTD1(l1, l2, l3) { l1 = l1.replace(/<[<KLC]*$/, m => '<'.repeat(m.length)); l2 = l2.replace(/(<[<KLC]*)(.)$/, (m, a, b) => '<'.repeat(a.length) + b);
  l1 = ajusta(l1, 30); l2 = ajusta(l2, 30); l3 = ajusta(l3, 30);
  const emissor = soAlf(l1.slice(2, 5)).replace(/</g, '');
  const doc = l1.slice(5, 14), cdoc = l1[14], opc1 = l1.slice(15, 30); let numero = doc.replace(/</g, ''), okDoc;
  if (cdoc === '<') { const m = (emissor === 'PRT' && opc1.match(/^([A-Z0-9]{3})(\d)?/)) || opc1.match(/^([A-Z0-9]*?)(\d)</) || opc1.match(/^([A-Z0-9]*)(\d)$/);
    if (m) { let x = m[1]; if (emissor === 'PRT' && x.length === 3) x = soAlf(x.slice(0, 2)) + soNum(x[2]);
      l1 = l1.slice(0, 15) + x + l1.slice(15 + x.length);
      numero = doc.replace(/</g, '') + x; okDoc = (m[2] && (digito(doc + '<' + x) === soNum(m[2]) || digito(doc + x) === soNum(m[2]))) || (emissor === 'PRT' && ccValido(soNum(doc) + x));
      if (okDoc && emissor === 'PRT') numero = soNum(doc) + x; } else okDoc = false; }
  else okDoc = digito(doc) === soNum(cdoc);
  const dn = soNum(l2.slice(0, 6)), cdn = soNum(l2[6]), sexo = l2[7], val = soNum(l2.slice(8, 14)), cval = soNum(l2[14]), nac = soAlf(l2.slice(15, 18)).replace(/</g, ''), opc2 = l2.slice(18, 29), cfin = soNum(l2[29]);
  return { formato: 'TD1', tipo: soAlf(l1.slice(0, 2)).replace(/</g, ''), emissor, nomeRaw: l3, numero, nac, dn, sexo, validade: val,
    checks: { numero: okDoc, nascimento: digito(dn) === cdn, validade: digito(val) === cval, final: digito(l1.slice(5, 30) + dn + cdn + val + cval + opc2) === cfin }, linhas: [l1, l2, l3] }; }
/* Linhas cortadas à esquerda ou desfasadas: acerta pelo código do país (emissor na 1.ª linha, nacionalidade na 2.ª). */
function variantesTD1(a, b) {
  const v1 = [a], v2 = [b];
  if (!codigo(a.slice(2, 5))) for (let i = 0; i <= 6; i++) { if (i === 2) continue; const c = a.slice(i, i + 3); if (codigo(c) && c.length === 3) { v1.push(i < 2 ? 'I<'.slice(0, 2 - i) + a : a.slice(i - 2)); break; } }
  if (v1.length === 1 && !codigo(a.slice(2, 5))) {   // sem o código do país (cortado): acerta pelo n.º do Cartão de Cidadão (9 algarismos + '<' + 2 letras e 1 algarismo)
    const m = a.match(/(\d{9})<[A-Z0-9]{2}\d\d?</); if (m && m.index !== 5 && m.index < 5) v1.push('I<PRT'.slice(0, 5 - m.index) + a); }
  for (let i = 2; i <= 6; i++) v1.push(a.slice(0, i) + a.slice(i + 1));   // um carácter a mais lido no início (ex.: UT0OD23… -> UTOD23…)
  if (!codigo(b.slice(15, 18))) for (let k = 6; k <= 24; k++) { if (k === 15) continue; const c = b.slice(k, k + 3); if (c.length === 3 && codigo(c) && /\d/.test(b[k - 1] || '')) { v2.push(k < 15 ? '<'.repeat(15 - k) + b : b.slice(k - 15)); break; } }
  return { v1, v2 }; }
const pontos = r => Object.values(r.checks).filter(Boolean).length;
function nomeValido(raw) { const s = String(raw || ''); const d = (s.match(/\d/g) || []).length; const t = s.replace(/<+$/, '').split(/<+/).filter(Boolean);
  return d <= 1 && t.length >= 2 && t.filter(x => x.length >= 2).length >= 2; }
function pontua(r, desvio) { return pontos(r) * 10 + (nomeValido(r.nomeRaw) ? 3 : 0) + (codigo(r.emissor) ? 2 : 0) + (codigo(r.nac) ? 2 : 0) - Math.min(5, desvio / 10); }
function procuraMRZ(texto) {
  const L = String(texto || '').split(/\n/).map(limpaLinha).filter(l => l.length >= 18 && (l.includes('<') || l.replace(/\D/g, '').length >= l.length * 0.5));
  let melhor = null;
  const tenta = (r, n, orig) => { if (!r) return; const desvio = orig.reduce((a, l) => a + Math.abs(l.length - n), 0); r._p = pontua(r, desvio); if (!melhor || r._p > melhor._p) melhor = r; };
  for (let i = 0; i < L.length; i++) { const a = L[i], b = L[i + 1], c = L[i + 2];
    if (b) { const r3 = parseTD3(a, b); r3.linhas = [ajusta(a, 44), ajusta(b, 44)]; tenta(r3, 44, [a, b]); const r2 = parseTD2(a, b); r2.linhas = [ajusta(a, 36), ajusta(b, 36)]; tenta(r2, 36, [a, b]); }
    if (b && c) { const { v1, v2 } = variantesTD1(a, b); for (const x of v1) for (const y of v2) tenta(parseTD1(x, y, c), 30, [a, b, c]); }
    // só as duas últimas linhas do cartão (a 1.ª ficou fora da fotografia)
    if (b && !c && /<<\p{L}|[A-Z]<<[A-Z]/u.test(b) && /\d{6}/.test(soNum(a))) { const { v2 } = variantesTD1('', a); for (const y of v2) { const r = parseTD1('<'.repeat(30), y, b); r.checks.numero = false; r.checks.final = false; tenta(r, 30, [a, b]); } }
  }
  return melhor && melhor._p >= 10 ? melhor : null; }

/* ---------- frente do Cartão de Cidadão ---------- */
function ccValido(n) { if (!/^\d{9}[A-Z]{2}\d$/.test(n)) return false; let s = 0, d = false;
  for (let i = n.length - 1; i >= 0; i--) { let x = /\d/.test(n[i]) ? +n[i] : n.charCodeAt(i) - 55; if (d) { x *= 2; if (x > 9) x -= 9; } s += x; d = !d; }
  return s % 10 === 0; }
const fmtCC = n => `${n.slice(0, 8)} ${n[8]} ${n.slice(9)}`;
const PALAVRAS_FIXAS = new Set(('CARTAO CIDADAO CITIZEN CARD IDENTITY PORTUGAL REPUBLICA PORTUGUESA PORTUGUESE REPUBLIC APELIDO APELIDOS SURNAME NOME NOMES GIVEN NAME NAMES ' +
  'SEXO SEX ALTURA HEIGHT NACIONALIDADE NATIONALITY DATA DATE NASCIMENTO BIRTH DOCUMENTO DOCUMENT VALIDADE EXPIRY ASSINATURA TITULAR HOLDER HOLDERS SIGNATURE CIVIL ID NO PRT PT ' +
  'FILIACAO PARENTS PAI MAE NUMERO UTENTE SAUDE SEGURANCA SOCIAL FISCAL CONTRIBUINTE EMISSAO').split(' '));
function linhasNome(texto) {   // linhas da frente que podem ser nomes (palavras em maiúsculas, sem algarismos)
  const out = [];
  String(texto || '').split('\n').forEach((l, i) => {
    const pal = l.split(/[^A-Za-zÀ-ÖØ-öø-ÿ']+/).filter(Boolean).map(w => { const mi = (w.match(/\p{Ll}/gu) || []).length; return w.length >= 5 && mi === 1 ? w.toUpperCase() : w; });
    const maius = pal.filter(w => w.length >= 2 && w === w.toUpperCase() && !PALAVRAS_FIXAS.has(norm(w).toUpperCase()));
    if (!maius.length || !maius.some(w => w.length >= 3)) return;
    if (maius.some(w => /CIDAD|CITIZ|REPUBL|PORTUG|SURNAM|GIVEN|NASCIM|NACION|VALIDA|ASSINAT|SIGNAT/.test(norm(w).toUpperCase()))) return;
    out.push({ i, orig: maius, k: maius.map(w => norm(w).toUpperCase()) });
  });
  return out; }
function nomeComRotulos(texto) {   // "Apelido(s)/Surname" e "Nome(s)/Given name(s)"
  const L = String(texto || '').split('\n').map(s => s.trim()).filter(Boolean); let ap = '', np = '';
  const valorApos = i => { for (let j = i + 1; j < Math.min(L.length, i + 3); j++) { const v = L[j].replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g, ' ').replace(/\s+/g, ' ').trim();
    if (v.length >= 2 && !/surname|given|nome|apelido|sexo|altura|sex|height|nacional/i.test(v) && v === v.toUpperCase()) return v; } return ''; };
  for (let i = 0; i < L.length; i++) { const l = norm(L[i]); if (!ap && /apelido|surname/.test(l)) ap = valorApos(i); if (!np && /(nome\s*\(?s?\)?\s*\/)|given/.test(l)) np = valorApos(i); }
  return (ap && np) ? { apelidos: ap, proprios: np } : null; }
function datasFrente(texto) {   // datas dd mm aaaa na frente
  const ds = [], hoje = new Date();
  String(texto || '').split('\n').forEach(l => {
    const tok = l.split(/\s+/).filter(t => (t.match(/\d/g) || []).length >= 2).map(t => soNum(t.toUpperCase()).replace(/[^\d]/g, ''));
    const s = tok.join('');
    for (let i = 0; i + 8 <= s.length; i++) { const dd = +s.slice(i, i + 2), mm = +s.slice(i + 2, i + 4), aa = +s.slice(i + 4, i + 8);
      if (dd < 1 || dd > 31 || mm < 1 || mm > 12 || aa < 1900 || aa > hoje.getFullYear() + 15) continue;
      const iso = `${aa}-${String(mm).padStart(2, '0')}-${String(dd).padStart(2, '0')}`; if (!ds.includes(iso)) ds.push(iso); }
  });
  return ds; }
function numeroFrente(texto, pista) {   // n.º do Cartão de Cidadão (8 algarismos + controlo + 2 letras + algarismo), confirmado pelo dígito de controlo
  const linhas = String(texto || '').toUpperCase().split('\n').map(l => l.replace(/[^A-Z0-9]/g, ''));
  const cand = s => { if (s.length !== 12 || !/^[A-Z]{2}$/.test(s.slice(9, 11)) || (s.slice(0, 9).match(/\d/g) || []).length < 8) return ''; const n = soNum(s.slice(0, 9)) + soAlf(s.slice(9, 11)) + soNum(s[11]); return ccValido(n) ? n : ''; };
  for (const l of linhas) for (let i = 0; i + 12 <= l.length; i++) { const n = cand(l.slice(i, i + 12)); if (n) return n; }
  if (pista && pista.length >= 8) {   // com um carácter a mais lido pelo leitor, só se coincidir com o que se leu no código
    for (const l of linhas) for (let i = 0; i + 13 <= l.length; i++) { const w = l.slice(i, i + 13);
      for (let j = 0; j < 13; j++) { const n = cand(w.slice(0, j) + w.slice(j + 1)); if (n && [...pista.slice(0, 8)].filter((c, k) => c === n[k]).length >= 6) return n; } }
  }
  return ''; }
function sexoFrente(texto) { for (const l of String(texto || '').split('\n')) { const m = l.match(/(?:^|\s)([MF])\s+[1I]?[.,]?\s?\d{2}\b/); if (m) return m[1]; } return ''; }
function frenteDoc(texto) {
  if (!texto) return null; const n = norm(texto).toUpperCase();
  const cc = /CIDADAO|CITIZEN CARD|IDENTITY CARD/.test(n) && /PORTUG/.test(n);
  return { texto, cc, linhas: linhasNome(texto), rotulos: nomeComRotulos(texto), datas: datasFrente(texto), sexo: sexoFrente(texto) }; }

/* ---------- nome: frente + código ---------- */
const quase = (a, b) => a.length === b.length && a.length >= 5 && [...a].filter((c, i) => c !== b[i]).length <= 1;
function cobre(f, T) {   // a palavra da frente f está no código (tokens T)?
  return T.some(t => t === f || quase(t, f) || (t.length === 1 && f[0] === t) || (t.length >= 3 && f.length > t.length && f.startsWith(t)) || (f.length >= 4 && t.length > f.length && t.length - f.length <= 2 && t.startsWith(f))
    || (f.length >= 2 && t.length >= f.length + 2 && t.includes(f))); }
function forte(f, T) { return f.length >= 3 && T.some(t => t === f || quase(t, f) || (t.length >= 3 && f.startsWith(t)) || (f.length >= 4 && t.length > f.length && t.length - f.length <= 2 && t.startsWith(f))); }
function partePorCodigo(w, T) {   // FERNANDAPAULA -> FERNANDA PAULA
  for (let i = 0; i < T.length - 1; i++) { let s = ''; for (let j = i; j < T.length; j++) { s += T[j]; if ((s === w || quase(s, w)) && j > i) return T.slice(i, j + 1); if (s.length >= w.length) break; } }
  return null; }
function separaColada(k, T) {   // palavra da frente = token do código (com até 1 letra a mais) + resto (ex.: TOOMASMIGUEL -> TOMAS + MIGUEL)
  for (const t of T) { if (t.length < 4 || k.length < t.length + 2) continue;
    for (let n = t.length; n <= t.length + 1; n++) { const pre = k.slice(0, n), resto = k.slice(n);
      const ok = pre === t || (n === t.length + 1 && [...Array(n).keys()].some(j => pre.slice(0, j) + pre.slice(j + 1) === t));
      if (ok && resto.length >= 2 && (cobre(resto, T) || resto.length >= 4)) return [t, resto]; } }
  return null; }
function linhaParaNome(L, T, fiavel) {   // usa a linha da frente: palavras confirmadas pelo código + as que faltam no código (cortado)
  const out = []; let fortes = 0, cobertas = 0;
  L.k.forEach((k, i) => {
    const partes = partePorCodigo(k, T);
    if (partes) { partes.forEach(p => out.push(p)); cobertas += 2; fortes++; return; }
    const sep = separaColada(k, T);
    if (sep) { out.push(sep[0], sep[1]); cobertas += 2; fortes++; return; }
    if (cobre(k, T)) { const maior = fiavel && T.find(t => k.length >= 4 && t.length > k.length && t.length - k.length <= 2 && t.startsWith(k));   // frente cortada (FRANCISC): fica o do código
      out.push(maior || L.orig[i]); cobertas++; if (forte(k, T)) fortes++; return; }
    if (k.length >= 3 || PARTICULAS.has(k.toLowerCase())) out.push(L.orig[i]);
  });
  return { palavras: out, fortes, cobertas, total: L.k.length }; }
function escolheLinha(linhas, T, excluir, fiavel) {
  let m = null;
  linhas.forEach(L => { if (L === excluir) return; const r = linhaParaNome(L, T, fiavel);
    if (r.fortes >= 1 && r.cobertas >= Math.ceil(r.total / 2) && (!m || r.cobertas * 10 + r.fortes > m.p)) m = { L, r, p: r.cobertas * 10 + r.fortes }; });
  return m; }
/* ---------- nome: o código do verso manda na ordem e nas palavras; a frente confirma, põe os acentos e completa o que o código cortou ---------- */
function lev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; let v = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) { const w = [i]; for (let j = 1; j <= b.length; j++) w[j] = Math.min(v[j] + 1, w[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = w; }
  return v[b.length]; }
function parecido(m, f) {   // m: palavra do código; f: palavra da frente (maiúsculas sem acentos)
  if (m === f) return 3;
  const mn = Math.min(m.length, f.length), d = mn >= 4 ? lev(m, f) : 9;
  if (d <= 1 || (d <= 2 && mn >= 7)) return 2;
  if (m.length === 1 && f[0] === m && f.length >= 2) return 1;                              // inicial no código
  if (m.length >= 3 && f.length > m.length && f.startsWith(m)) return 1;                    // código cortado
  if (f.length >= 4 && m.length > f.length && m.length - f.length <= 2 && m.startsWith(f)) return -1;   // frente cortada: fica o do código
  return 0; }
const ROTULO = /CIDAD|CITIZ|REPUBL|PORTUG|SURNAM|APELID|GIVEN|NASCIM|NACION|NATION|VALIDA|EXPIRY|ASSINAT|SIGNAT|DOCUMENT|ALTURA|HEIGHT|BIRTH|FILIA|PARENTS/;
function palavrasFrente(texto, S) {   // palavras das linhas da frente que podem ter nomes, com as coladas separadas pelo código (JOSELUIS -> JOSE LUIS)
  const out = [];
  String(texto || '').split('\n').forEach((l, i) => {
    if (ROTULO.test(norm(l).toUpperCase())) return;
    l.split(/[^A-Za-zÀ-ÖØ-öø-ÿ]+/).filter(w => w.length >= 2).forEach(w => {
      const k = norm(w).toUpperCase(), o = w.toUpperCase();
      if (PALAVRAS_FIXAS.has(k)) return;
      if (k.length >= 6 && !S.some(s => Math.abs(parecido(s, k)) >= 2)) {
        let m = null;
        for (let p = 2; p <= k.length - 2; p++) { const a = k.slice(0, p), b = k.slice(p);
          const sa = Math.max(0, ...S.map(s => parecido(s, a))), sb = Math.max(0, ...S.map(s => Math.abs(parecido(s, b))));
          if (sa >= 2 && sb >= 1 && (sb >= 2 || b.length >= 4) && (!m || sa + sb > m.v)) m = { p, v: sa + sb }; }
        if (m) { out.push({ i, k: k.slice(0, m.p), o: o.slice(0, m.p) }, { i, k: k.slice(m.p), o: o.slice(m.p) }); return; }
      }
      out.push({ i, k, o });
    });
  });
  return out; }
function escolhePalavra(s, w, ultima) {   // código e frente parecidos: o código (letra OCR-B) é mais fiável, salvo letras a mais que eram '<' (K, L, C)
  if (s === w.k) return w.o;
  if (ultima && s.length > w.k.length && s.length - w.k.length <= 2 && s.startsWith(w.k) && /^[KLCSEZX]+$/.test(s.slice(w.k.length))) return w.o;   // enchimento do fim lido como letra (LUISE)
  if (s.length === w.k.length + 1 && [...s].some((c, x) => 'KLCSEZX'.includes(c) && s.slice(0, x) + s.slice(x + 1) === w.k)) return w.o;
  if (lev(s, w.k) >= 2) for (let x = 1; x < s.length - 1; x++) if ('KLC'.includes(s[x])) { const s2 = s.slice(0, x) + s.slice(x + 1); if (s2.length >= 4 && lev(s2, w.k) <= 1) return s2; }   // PEREILRA (código) / PEREIRAS (frente) -> PEREIRA
  return s; }
function nomePorCodigo(N, F) {
  const S = N.apelidos.concat(N.proprios);
  if (!F || !S.length) return null;
  const W = palavrasFrente(F.texto, S);
  let j = 0, achou = false; const M = S.map(s => {
    // iniciais (R, D, M) só logo a seguir a uma palavra já confirmada; depois da 1.ª confirmação procura perto
    const linAnt = achou ? W[j - 1].i : -1;
    const perto = q => !achou || (s.length === 1 ? q - j <= 1 : W[q].i - linAnt <= 4);
    const fim = s.length === 1 && !achou ? j : Math.min(W.length, j + 40);
    const ultima = s === S[S.length - 1] && S.lastIndexOf(s) === S.length - 1;
    let best = null; for (let q = j; q < fim && perto(q); q++) { const p = parecido(s, W[q].k);
      if (ultima && s.length === 1 && W[q].k.length < 3) continue;   // letra solta no fim (enchimento '<' mal lido): só conta como inicial de um nome a sério
      if (p !== 0 && (!best || Math.abs(p) > Math.abs(best.p))) { best = { q, p }; if (Math.abs(p) === 3) break; } }
    if (best) { j = best.q + 1; achou = true; } return best; });
  const ok = M.filter(Boolean);
  if (!ok.length) return null;
  const palavra = (s, m) => !m ? (s.length >= 3 || PARTICULAS.has(s.toLowerCase()) ? s : '') : (m.p === -1 ? s : (Math.abs(m.p) === 1 ? W[m.q].o : escolhePalavra(s, W[m.q], s === S[S.length - 1])));
  // apelidos / nomes próprios: na frente estão em linhas diferentes (apelidos em cima); isso manda mais do que o '<<' do código,
  // que o leitor pode perder ou inventar (um '<' lido como letra, ou uma letra trocada por '<')
  let corte = S.length; const l0 = W[ok[0].q].i;
  for (let x = 0; x < S.length; x++) if (M[x] && W[M[x].q].i > l0) { corte = x; while (corte > 0 && !M[corte - 1] && N.apelidos.length >= corte) corte--; break; }
  if (corte === S.length || corte === 0) { if (N.proprios.length) corte = N.apelidos.length; else return null; }
  // palavras do código; entre duas confirmadas na mesma linha, as palavras da frente que o código não tem ou leu mal entram (DE em RODA DE JESUS)
  const monta = (a, b) => { const out = []; let ultQ = null;
    for (let x = a; x < b; x++) { const m = M[x];
      if (m && ultQ !== null && W[m.q].i === W[ultQ].i && m.q - ultQ > 1) {
        const falt = S.slice(a, x).filter((s, y) => !M[a + y]).length;
        for (let q = ultQ + 1; q < m.q; q++) if (W[q].k.length >= 3 || PARTICULAS.has(W[q].k.toLowerCase())) out.push(W[q].o);
        if (falt) for (let y = out.length - 1; y >= 0; y--) if (out[y] === '\u0000') out.splice(y, 1);
      }
      if (m) { out.push(palavra(S[x], m)); ultQ = m.q; }
      else { const nxt = M.slice(x + 1, b).find(Boolean); if (!(nxt && ultQ !== null && W[nxt.q].i === W[ultQ].i && nxt.q - ultQ > 1)) out.push(palavra(S[x], null)); }
    }
    return out.filter(Boolean); };
  const A = monta(0, corte), P = monta(corte, S.length);
  // o início do código ficou cortado na fotografia (A<DE<JESUS): junta as palavras anteriores da mesma linha da frente
  const iA = M.findIndex(Boolean);
  if (iA >= 0 && iA < corte && (iA > 0 || S[0].length <= 2)) { const q0 = M[iA].q, lin = W[q0].i, ant = [];
    for (let q = q0 - 1; q >= 0 && W[q].i === lin; q--) if (W[q].k.length >= 3 || PARTICULAS.has(W[q].k.toLowerCase())) ant.unshift(W[q].o);
    if (ant.length) { const resto = monta(iA, corte); A.length = 0; A.push(...ant, ...resto); } }
  // o código cortou o fim do nome (TOMAS<M): junta as palavras seguintes da mesma linha da frente
  const ult = M[M.length - 1];
  // só quando a última palavra do código está mesmo cortada (TOMAS<M, LU...) e a frente a completou; nunca letras soltas ou ruído
  let juntou = false;
  if (N.truncado && ult && ult.p === 1 && S[S.length - 1].length <= 3) { const lin = W[ult.q].i;
    for (let q = ult.q + 1; q < W.length && W[q].i === lin; q++) if (W[q].k.length >= 3 && /^[A-Z]+$/.test(W[q].k) && W[q].k.length <= 20) { P.push(W[q].o); juntou = true; } }
  if (!P.length || !A.length) return null;
  const faltam = S.filter((s, x) => !M[x] && s.length >= 2).length;
  return { apelidos: A.join(' '), proprios: P.join(' '), avisos: faltam || juntou ? ['Confirme o nome: a frente e o verso não coincidem em tudo.'] : [] }; }

function escolheNome(mrz, F, ccDoc) {
  const portugues = (mrz && mrz.emissor === 'PRT') || (F && F.cc) || ccDoc;
  const fim = (txt, avisos) => { txt = titulo(txt.replace(/\s+/g, ' ').trim()); return { nome: portugues ? acentuar(txt) : txt, avisos }; };
  const valido = mrz && nomeValido(mrz.nomeRaw);
  const N = mrz ? nomesMRZ(soAlf(mrz.nomeRaw.replace(/\d/g, d => P_ALF[d] || '')), F ? tokensFrente(F.texto) : null) : null;
  if (N && valido && F) { const C = nomePorCodigo(N, F); if (C && C.proprios) return fim(C.proprios + ' ' + C.apelidos, C.avisos); }
  if (N && F && F.linhas.length) {
    const todos = N.apelidos.concat(N.proprios).filter(x => x.length >= 2);
    let sA, sP;
    if (N.proprios.length) { sA = escolheLinha(F.linhas, N.apelidos, null, valido); sP = escolheLinha(F.linhas, N.proprios, sA && sA.L, valido); }
    else {   // o '<<' entre apelidos e nomes não foi lido: no cartão os apelidos vêm por cima dos nomes
      const a = escolheLinha(F.linhas, todos, null, valido), b = a && escolheLinha(F.linhas, todos, a.L, valido);
      if (a && b) { [sA, sP] = a.L.i < b.L.i ? [a, b] : [b, a]; } else sA = a;
    }
    if ((portugues) && (sA || sP) && !(sA && sP)) {   // Cartão de Cidadão: a outra linha é a vizinha (apelidos em cima, nomes em baixo)
      const ref = (sA || sP).L, letras = L => L.orig.join('').length;
      const viz = F.linhas.filter(L => L !== ref && (sA ? L.i > ref.i && L.i - ref.i <= 6 : L.i < ref.i && ref.i - L.i <= 6) && letras(L) >= 5)
        .sort((a, b) => letras(b) - letras(a))[0];
      if (viz) { const v = { L: viz, r: { palavras: viz.orig.filter(w => w.length >= 3 || PARTICULAS.has(w.toLowerCase())) } };
        if (v.r.palavras.length) { if (sA) sP = v; else sA = v; } }
    }
    if (sA && sP) return fim(sP.r.palavras.join(' ') + ' ' + sA.r.palavras.join(' '), valido ? [] : ['Confirme o nome (lido sobretudo na frente).']);
    if ((sA || sP) && valido) {
      const ap = sA ? sA.r.palavras.join(' ') : N.apelidos.join(' '), pr = sP ? sP.r.palavras.join(' ') : N.proprios.join(' ');
      return fim(pr + ' ' + ap, N.truncado ? ['O nome pode estar cortado no código do documento: confirme.'] : []);
    }
  }
  if (F && F.rotulos) return fim(F.rotulos.proprios + ' ' + F.rotulos.apelidos, valido ? [] : ['Nome lido só na frente: confirme.']);
  if (N && valido && N.proprios.length) return fim(N.proprios.join(' ') + ' ' + N.apelidos.join(' '), N.truncado ? ['O nome pode estar cortado no código do documento: confirme.'] : []);
  return { nome: '', avisos: [] }; }

/* ---------- tipo de documento ---------- */
function tipoDoc(mrz, cc) {
  if (cc) return { docTipo: 'CC', txt: 'Cartão de Cidadão (Portugal)' };
  if (!mrz) return { docTipo: '', txt: '' };
  const t = mrz.tipo || '', em = codigo(mrz.emissor), nac = codigo(mrz.nac);
  if (t[0] === 'P') return { docTipo: 'PASS', txt: 'Passaporte' + (em && PAISES[em] ? ' (' + PAISES[em] + ')' : '') };
  if (t[0] === 'R' || t === 'IR' || t === 'AR' || (em && nac && em !== nac && UE_SCHENGEN.has(em))) return { docTipo: 'TR', txt: 'Título de Residência' + (em && PAISES[em] ? ' (' + PAISES[em] + ')' : '') };
  return { docTipo: 'OUTRO', docTipoOutro: 'Cartão de identidade' + (em && PAISES[em] ? ' (' + PAISES[em] + ')' : ''), txt: 'Cartão de identidade' + (em && PAISES[em] ? ' (' + PAISES[em] + ')' : '') }; }

/**
 * Junta o código MRZ (ou null) e o texto da frente (ou '') e devolve os campos seguros:
 * { nome, dataNasc (aaaa-mm-dd), sexo ('M'/'F'), nac (código), nacionalidade (texto), emissor (código), emissorTxt,
 *   numero, validade (aaaa-mm-dd), docTipo, docTipoOutro, tipoTxt, cc, avisos[], confirmar[] }
 */
function combinar(mrz, textoFrente) {
  const F = frenteDoc(textoFrente);
  const ccMRZ = !!(mrz && mrz.formato === 'TD1' && ((mrz.emissor === 'PRT' && !/^R/.test(mrz.tipo || '') && (!codigo(mrz.nac) || mrz.nac === 'PRT')) || (ccValido(mrz.numero || '') && mrz.checks.numero)));
  let numF = F ? numeroFrente(F.texto, mrz && mrz.numero) : '';
  const cc = ccMRZ || !!(F && F.cc && (!mrz || !codigo(mrz.emissor) || mrz.emissor === 'PRT')) || !!(numF && (!mrz || mrz.emissor === 'PRT' || !codigo(mrz.emissor)));
  const R = { nome: '', dataNasc: '', sexo: '', nac: '', nacionalidade: '', emissor: '', emissorTxt: '', numero: '', validade: '', cc, avisos: [], confirmar: [] };
  const ck = mrz ? mrz.checks : {};
  const alinhada2 = !!(mrz && (ck.nascimento || ck.validade));
  // n.º do documento
  if (mrz && ck.numero && mrz.numero) R.numero = cc && /^\d{9}[A-Z]{2}\d$/.test(mrz.numero) ? fmtCC(mrz.numero) : mrz.numero;
  else if (numF) R.numero = fmtCC(numF);
  else R.confirmar.push('n.º do documento');
  // datas: código com dígito certo; se não, a frente
  const hoje = new Date().toISOString().slice(0, 10);
  const dF = F ? F.datas : [];
  const nascF = dF.filter(d => d <= hoje && +d.slice(0, 4) >= new Date().getFullYear() - 120).sort()[0] || '';
  const valF = dF.filter(d => d !== nascF && +d.slice(0, 4) >= 2005).sort().pop() || '';
  const dnM = mrz ? dataMRZ(mrz.dn, false) : null, valM = mrz ? dataMRZ(mrz.validade, true) : null;
  if (dnM && ck.nascimento) R.dataNasc = dnM; else if (dnM && dF.includes(dnM)) R.dataNasc = dnM; else if (nascF) R.dataNasc = nascF; else R.confirmar.push('data de nascimento');
  if (valM && ck.validade) R.validade = valM; else if (valM && dF.includes(valM)) R.validade = valM; else if (valF) R.validade = valF; else R.confirmar.push('validade');
  // sexo
  if (mrz && alinhada2 && (mrz.sexo === 'M' || mrz.sexo === 'F')) R.sexo = mrz.sexo; else if (F && F.sexo) R.sexo = F.sexo; else R.confirmar.push('sexo');
  // nacionalidade e país emissor (o Cartão de Cidadão é sempre português)
  if (cc) { R.nac = 'PRT'; R.emissor = 'PRT'; }
  else {
    if (mrz && alinhada2 && codigo(mrz.nac)) R.nac = mrz.nac; else R.confirmar.push('nacionalidade');
    if (mrz && codigo(mrz.emissor) && (ck.numero || ck.final || alinhada2)) R.emissor = mrz.emissor; else R.confirmar.push('país emissor');
  }
  R.nacionalidade = R.nac ? PAISES[R.nac] : ''; R.emissorTxt = R.emissor ? PAISES[R.emissor] : '';
  // tipo
  const t = tipoDoc(mrz, cc); R.docTipo = t.docTipo; R.docTipoOutro = t.docTipoOutro || ''; R.tipoTxt = t.txt;
  // nome
  const n = escolheNome(mrz, F, cc); R.nome = n.nome; R.avisos.push(...n.avisos); if (!R.nome) R.confirmar.unshift('nome');
  if (R.validade && R.validade < hoje) R.avisos.push('Documento caducado (validade ' + R.validade.split('-').reverse().join('/') + ').');
  if (R.confirmar.length && (mrz || F)) R.avisos.push('Não foi possível ler com segurança: ' + R.confirmar.join(', ') + '. Confirme e preencha a partir das fotografias.');
  return R; }

const API = { _corrige: (s, txt) => corrigeNome(limpaEnchimento(s), tokensFrente(txt)), procuraMRZ, combinar, pontos, ccValido, frenteDoc, titulo, acentuar, PAISES };
G.LeitorDoc = API;
})(typeof window !== 'undefined' ? window : globalThis);
/* Ocorrências — "Descarregar dados de intervenientes"
   Lê os documentos de identificação (código MRZ e, no Cartão de Cidadão, o nome na frente),
   mostra os dados para revisão e cria um PDF com texto que se pode copiar.
   Tudo corre no aparelho: as fotografias não saem do navegador.
   Uso: IntPDF.abrir(ocorrencia, { chamar, toast, eu }) */
(function () {
'use strict';
const TESS_URL = 'https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';
const PDFLIB_URL = 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js';
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/* ======== leitura do documento (MRZ), igual à da Fichas ======== */
const PAISES={AFG:"Afeganistão",ALB:"Albânia",DZA:"Argélia",AND:"Andorra",AGO:"Angola",ATG:"Antígua e Barbuda",ARG:"Argentina",ARM:"Arménia",AUS:"Austrália",AUT:"Áustria",AZE:"Azerbaijão",BHS:"Bahamas",BHR:"Barém",BGD:"Bangladesh",BRB:"Barbados",BLR:"Bielorrússia",BEL:"Bélgica",BLZ:"Belize",BEN:"Benim",BTN:"Butão",BOL:"Bolívia",BIH:"Bósnia e Herzegovina",BWA:"Botsuana",BRA:"Brasil",BRN:"Brunei",BGR:"Bulgária",BFA:"Burkina Faso",BDI:"Burundi",CPV:"Cabo Verde",KHM:"Camboja",CMR:"Camarões",CAN:"Canadá",CAF:"República Centro-Africana",TCD:"Chade",CHL:"Chile",CHN:"China",COL:"Colômbia",COM:"Comores",COG:"Congo",COD:"República Democrática do Congo",CRI:"Costa Rica",CIV:"Costa do Marfim",HRV:"Croácia",CUB:"Cuba",CYP:"Chipre",CZE:"Chéquia",DNK:"Dinamarca",DJI:"Djibuti",DMA:"Dominica",DOM:"República Dominicana",ECU:"Equador",EGY:"Egito",SLV:"El Salvador",GNQ:"Guiné Equatorial",ERI:"Eritreia",EST:"Estónia",SWZ:"Essuatíni",ETH:"Etiópia",FJI:"Fiji",FIN:"Finlândia",FRA:"França",GAB:"Gabão",GMB:"Gâmbia",GEO:"Geórgia",D:"Alemanha",DEU:"Alemanha",GHA:"Gana",GRC:"Grécia",GRD:"Granada",GTM:"Guatemala",GIN:"Guiné",GNB:"Guiné-Bissau",GUY:"Guiana",HTI:"Haiti",HND:"Honduras",HUN:"Hungria",ISL:"Islândia",IND:"Índia",IDN:"Indonésia",IRN:"Irão",IRQ:"Iraque",IRL:"Irlanda",ISR:"Israel",ITA:"Itália",JAM:"Jamaica",JPN:"Japão",JOR:"Jordânia",KAZ:"Cazaquistão",KEN:"Quénia",KIR:"Quiribáti",PRK:"Coreia do Norte",KOR:"Coreia do Sul",RKS:"Kosovo",XKX:"Kosovo",KWT:"Koweit",KGZ:"Quirguistão",LAO:"Laos",LVA:"Letónia",LBN:"Líbano",LSO:"Lesoto",LBR:"Libéria",LBY:"Líbia",LIE:"Listenstaine",LTU:"Lituânia",LUX:"Luxemburgo",MDG:"Madagáscar",MWI:"Maláui",MYS:"Malásia",MDV:"Maldivas",MLI:"Mali",MLT:"Malta",MHL:"Ilhas Marshall",MRT:"Mauritânia",MUS:"Maurícia",MEX:"México",FSM:"Micronésia",MDA:"Moldávia",MCO:"Mónaco",MNG:"Mongólia",MNE:"Montenegro",MAR:"Marrocos",MOZ:"Moçambique",MMR:"Myanmar",NAM:"Namíbia",NRU:"Nauru",NPL:"Nepal",NLD:"Países Baixos",NZL:"Nova Zelândia",NIC:"Nicarágua",NER:"Níger",NGA:"Nigéria",MKD:"Macedónia do Norte",NOR:"Noruega",OMN:"Omã",PAK:"Paquistão",PLW:"Palau",PSE:"Palestina",PAN:"Panamá",PNG:"Papua-Nova Guiné",PRY:"Paraguai",PER:"Peru",PHL:"Filipinas",POL:"Polónia",PRT:"Portugal",QAT:"Catar",ROU:"Roménia",RUS:"Rússia",RWA:"Ruanda",KNA:"São Cristóvão e Neves",LCA:"Santa Lúcia",VCT:"São Vicente e Granadinas",WSM:"Samoa",SMR:"São Marinho",STP:"São Tomé e Príncipe",SAU:"Arábia Saudita",SEN:"Senegal",SRB:"Sérvia",SYC:"Seicheles",SLE:"Serra Leoa",SGP:"Singapura",SVK:"Eslováquia",SVN:"Eslovénia",SLB:"Ilhas Salomão",SOM:"Somália",ZAF:"África do Sul",SSD:"Sudão do Sul",ESP:"Espanha",LKA:"Sri Lanka",SDN:"Sudão",SUR:"Suriname",SWE:"Suécia",CHE:"Suíça",SYR:"Síria",TWN:"Taiwan",TJK:"Tajiquistão",TZA:"Tanzânia",THA:"Tailândia",TLS:"Timor-Leste",TGO:"Togo",TON:"Tonga",TTO:"Trindade e Tobago",TUN:"Tunísia",TUR:"Turquia",TKM:"Turquemenistão",TUV:"Tuvalu",UGA:"Uganda",UKR:"Ucrânia",ARE:"Emirados Árabes Unidos",GBR:"Reino Unido",GBD:"Reino Unido",GBN:"Reino Unido",GBO:"Reino Unido",GBS:"Reino Unido",GBP:"Reino Unido",USA:"Estados Unidos",URY:"Uruguai",UZB:"Usbequistão",VUT:"Vanuatu",VAT:"Santa Sé",VEN:"Venezuela",VNM:"Vietname",YEM:"Iémen",ZMB:"Zâmbia",ZWE:"Zimbabué",HKG:"Hong Kong",MAC:"Macau",XXA:"Apátrida",XXB:"Refugiado",XXC:"Refugiado",XXX:"Nacionalidade não especificada",EUE:"União Europeia",UNO:"Nações Unidas"};
const UE_SCHENGEN=new Set(["AUT","BEL","BGR","HRV","CYP","CZE","DNK","EST","FIN","FRA","D","DEU","GRC","HUN","IRL","ITA","LVA","LTU","LUX","MLT","NLD","POL","PRT","ROU","SVK","SVN","ESP","SWE","ISL","LIE","NOR","CHE"]);
const PESOS=[7,3,1];
function valCar(c){ if(c==='<') return 0; if(c>='0'&&c<='9') return c.charCodeAt(0)-48; return c.charCodeAt(0)-55; }
function digito(s){ let t=0; for(let i=0;i<s.length;i++) t+=valCar(s[i])*PESOS[i%3]; return String(t%10); }
const P_NUM={O:'0',Q:'0',D:'0',U:'0',I:'1',L:'1',Z:'2',S:'5',B:'8',G:'6',T:'7'};
const P_ALF={'0':'O','1':'I','2':'Z','5':'S','8':'B','6':'G'};
const soNum=s=>s.split('').map(c=>P_NUM[c]||c).join('');
const soAlf=s=>s.split('').map(c=>P_ALF[c]||c).join('');
const limpaLinha=l=>l.toUpperCase().replace(/[«‹＜〈≤]/g,'<').replace(/\s+/g,'').replace(/[^A-Z0-9<]/g,'');
function ajusta(l,n){ if(l.length===n) return l; const runs=[...l.matchAll(/<+/g)];
  if(l.length<n){ const r=runs.length?runs[runs.length-1]:null;
    if(r&&!l.endsWith('<')){ const pos=r.index+r[0].length; return l.slice(0,pos)+'<'.repeat(n-l.length)+l.slice(pos); }
    return l+'<'.repeat(n-l.length); }
  let x=l; while(x.length>n){ const rs=[...x.matchAll(/<{2,}/g)]; if(!rs.length) break; const m=rs.reduce((a,b)=>b[0].length>a[0].length?b:a); x=x.slice(0,m.index)+x.slice(m.index+1); }
  return x.slice(0,n); }
function dataMRZ(s,futuro){ if(!/^\d{6}$/.test(s)) return null; const yy=+s.slice(0,2),mm=+s.slice(2,4),dd=+s.slice(4,6), ag=new Date().getFullYear()%100;
  const ano=futuro?2000+yy:(yy>ag?1900+yy:2000+yy); if(mm<1||mm>12||dd<1||dd>31) return null;
  return `${ano}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`; }
const PARTICULAS=new Set(['de','da','do','das','dos','e','del','la','van','von','der','du','di']);
function titulo(t){ return t.toLowerCase().split(/\s+/).filter(Boolean).map((w,i)=>i>0&&PARTICULAS.has(w)?w:w.replace(/(^|['-])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase())).join(' '); }
/* O leitor confunde muitas vezes o '<' com K, L ou C. Limpeza do campo do nome:
   - a cauda de enchimento (a partir do 1.º '<' só com '<', K, L, C) passa toda a '<';
   - K/L/C sozinhos entre '<' são enchimento;
   - com a frente do Cartão de Cidadão lida, troca K/L/C por '<' quando isso faz aparecer palavras que estão na frente
     (ex.: RIOKGONCALVES -> RIO<GONCALVES, CARLOSK -> CARLOS). */
function limpaEnchimento(s){ s=s.replace(/<[<KLC]*$/,m=>'<'.repeat(m.length)); let a; do{ a=s; s=s.replace(/<[KLC]{1,2}(?=<)/g,m=>'<'.repeat(m.length)); }while(s!==a); return s; }
function tokensFrente(texto){ const m=new Map(); String(texto||'').split(/[^A-Za-zÀ-ÖØ-öø-ÿ]+/).forEach(w=>{ if(w.length>=2&&w===w.toUpperCase()){ const k=norm(w).toUpperCase(); if(!m.has(k)) m.set(k,w); } }); return m; }
const temQuase=(F,t)=>F.has(t)||(t.length>=6&&[...F.keys()].some(f=>f.length===t.length&&[...f].filter((c,i)=>c!==t[i]).length<=1));
function pontuaNome(s,F){ let p=0; const T=s.split(/<+/).filter(Boolean);
  T.forEach((t,i)=>{
    if(F.has(t)) p+=t.length*2;
    else if(i+1<T.length&&T[i+1].length>=3&&temQuase(F,t+T[i+1])) p+=(t.length+T[i+1].length)*2-1;   // frente lida sem espaços (RIOGONCALVES)
    else if(temQuase(F,t)) p+=t.length*2-1;   // uma letra mal lida na frente (GONGALVES)   // frente lida sem espaços (RIOGONCALVES)
    else if([...F.keys()].some(f=>f.length>=5&&t.length>f.length&&t.length-f.length<=2&&t.startsWith(f))) p+=t.length;   // frente cortada (FRANCISC)
    else if(/^[KLC]{1,3}$/.test(t)) p-=2;
    else if(t.length===1) p-=4; });   // não partir um nome numa letra solta (FRANCIS O)
  return p; }
function corrigeNome(s,F){ if(!F||!F.size) return s; let melhor=s, pm=pontuaNome(s,F);
  for(let volta=0;volta<15;volta++){ let ganho=null;
    for(let i=0;i<melhor.length;i++){ if(!'KLC'.includes(melhor[i])) continue; const v=melhor.slice(0,i)+'<'+melhor.slice(i+1), p=pontuaNome(v,F); if(p>pm&&(!ganho||p>ganho.p)) ganho={v,p}; }
    if(!ganho) break; melhor=ganho.v; pm=ganho.p; }
  return melhor; }
function nomesMRZ(s,F){ s=corrigeNome(limpaEnchimento(s),F); const truncado=!s.endsWith('<'); s=s.replace(/<+$/,'');
  const sep=s.search(/<{2,}/); const prim=sep<0?s:s.slice(0,sep), resto=sep<0?'':s.slice(sep);
  const comAcento=w=>(F&&F.get(w))||w;
  const ap=prim.split(/<+/).filter(Boolean).map(comAcento).join(' '), pr=resto.split(/<+/).filter(Boolean).map(comAcento).join(' ');
  return {apelidos:ap,proprios:pr,completo:titulo([pr,ap].filter(Boolean).join(' ')),truncado,bruto:s}; }
function parseTD3(l1,l2){ l1=ajusta(l1,44); l2=ajusta(l2,44);
  const doc=l2.slice(0,9).replace(/O/g,'0'),cdoc=soNum(l2[9]),nac=soAlf(l2.slice(10,13)),dn=soNum(l2.slice(13,19)),cdn=soNum(l2[19]),sexo=l2[20];
  const val=soNum(l2.slice(21,27)),cval=soNum(l2[27]),pess=l2.slice(28,42),cpess=soNum(l2[42]),cfin=soNum(l2[43]);
  return {formato:'Passaporte (TD3)',tipo:soAlf(l1.slice(0,2)).replace(/</g,''),emissor:soAlf(l1.slice(2,5)),nomes:nomesMRZ(soAlf(l1.slice(5))),nomeBruto:soAlf(l1.slice(5)),numero:doc.replace(/</g,''),nac,dn,sexo,validade:val,
    checks:{numero:digito(doc)===cdoc,nascimento:digito(dn)===cdn,validade:digito(val)===cval,final:digito(doc+cdoc+dn+cdn+val+cval+pess+cpess)===cfin}}; }
function parseTD2(l1,l2){ l1=ajusta(l1,36); l2=ajusta(l2,36);
  const doc=l2.slice(0,9),cdoc=soNum(l2[9]),nac=soAlf(l2.slice(10,13)),dn=soNum(l2.slice(13,19)),cdn=soNum(l2[19]),sexo=l2[20],val=soNum(l2.slice(21,27)),cval=soNum(l2[27]),opc=l2.slice(28,35),cfin=soNum(l2[35]);
  return {formato:'Documento (TD2)',tipo:soAlf(l1.slice(0,2)).replace(/</g,''),emissor:soAlf(l1.slice(2,5)),nomes:nomesMRZ(soAlf(l1.slice(5))),nomeBruto:soAlf(l1.slice(5)),numero:doc.replace(/</g,''),nac,dn,sexo,validade:val,
    checks:{numero:digito(doc)===cdoc,nascimento:digito(dn)===cdn,validade:digito(val)===cval,final:digito(doc+cdoc+dn+cdn+val+cval+opc)===cfin}}; }
function parseTD1(l1,l2,l3){ l1=l1.replace(/<[<KLC]*$/,m=>'<'.repeat(m.length)); l2=l2.replace(/(<[<KLC]*)(.)$/,(m,a,b)=>'<'.repeat(a.length)+b);
  l1=ajusta(l1,30); l2=ajusta(l2,30); l3=ajusta(l3,30);
  const doc=l1.slice(5,14),cdoc=l1[14],opc1=l1.slice(15,30); let numero=doc.replace(/</g,''),okDoc;
  if(cdoc==='<'){ const m=opc1.match(/^([A-Z0-9]*?)(\d)</)||opc1.match(/^([A-Z0-9]*)(\d)$/);
    if(m){ let x=m[1]; if(soAlf(l1.slice(2,5))==='PRT'&&x.length===3) x=soAlf(x.slice(0,2))+soNum(x[2]);   // CC: 2 letras + 1 algarismo (ZY9, e não 2Y9)
      l1=l1.slice(0,15)+x+l1.slice(15+x.length);
      numero=doc.replace(/</g,'')+x; okDoc=digito(doc+'<'+x)===soNum(m[2])||digito(doc+x)===soNum(m[2]); } else okDoc=false; }
  else okDoc=digito(doc)===soNum(cdoc);
  const dn=soNum(l2.slice(0,6)),cdn=soNum(l2[6]),sexo=l2[7],val=soNum(l2.slice(8,14)),cval=soNum(l2[14]),nac=soAlf(l2.slice(15,18)),opc2=l2.slice(18,29),cfin=soNum(l2[29]);
  return {formato:'Cartão (TD1)',tipo:soAlf(l1.slice(0,2)).replace(/</g,''),emissor:soAlf(l1.slice(2,5)),nomes:nomesMRZ(soAlf(l3)),nomeBruto:soAlf(l3),numero,nac,dn,sexo,validade:val,
    checks:{numero:okDoc,nascimento:digito(dn)===cdn,validade:digito(val)===cval,final:digito(l1.slice(5,30)+dn+cdn+val+cval+opc2)===cfin}}; }
const pontos=r=>Object.values(r.checks).filter(Boolean).length;
function procuraMRZ(texto){
  const L=texto.split(/\n/).map(limpaLinha).filter(l=>l.length>=20&&(l.includes('<')||l.replace(/\D/g,'').length>=l.length*0.5));
  let melhor=null;
  const tenta=(r,ls,n,orig)=>{ if(!r) return; r.linhas=ls; const desvio=orig.reduce((a,l)=>a+Math.abs(l.length-n),0);
    const p=pontos(r)*10+(r.nomes.completo?3:0)-Math.min(5,desvio/10); if(!melhor||p>melhor._p){ r._p=p; melhor=r; } };
  for(let i=0;i<L.length;i++){ const a=L[i],b=L[i+1],c=L[i+2];
    if(b){ tenta(parseTD3(a,b),[ajusta(a,44),ajusta(b,44)],44,[a,b]); tenta(parseTD2(a,b),[ajusta(a,36),ajusta(b,36)],36,[a,b]); }
    if(b&&c) tenta(parseTD1(a,b,c),[ajusta(a,30),ajusta(b,30),ajusta(c,30)],30,[a,b,c]); }
  return melhor&&melhor._p>=10?melhor:null; }

function carregaImg(src){ return new Promise((res,rej)=>{ const i=new Image(); i.onload=()=>res(i); i.onerror=rej; i.src=src; }); }
function preparaCanvas(img,recorte,rodar){
  const w=img.naturalWidth,h=img.naturalHeight,y0=Math.round(h*recorte),hh=h-y0;
  const alvo=Math.min(2200,Math.max(1400,w)),esc=alvo/w,cw=Math.round(w*esc),ch=Math.round(hh*esc);
  const c=document.createElement('canvas'),rot=rodar%180!==0; c.width=rot?ch:cw; c.height=rot?cw:ch;
  const g=c.getContext('2d'); g.translate(c.width/2,c.height/2); g.rotate(rodar*Math.PI/180); g.drawImage(img,0,y0,w,hh,-cw/2,-ch/2,cw,ch);
  const d=g.getImageData(0,0,c.width,c.height),p=d.data,lum=new Uint8ClampedArray(p.length/4);
  for(let i=0,j=0;i<p.length;i+=4,j++) lum[j]=0.299*p[i]+0.587*p[i+1]+0.114*p[i+2];
  const hist=new Array(256).fill(0); lum.forEach(v=>hist[v]++); let mn=0,mx=255,acc=0; const tot=lum.length;
  for(let v=0;v<256;v++){ acc+=hist[v]; if(acc>tot*0.02){ mn=v; break; } } acc=0;
  for(let v=255;v>=0;v--){ acc+=hist[v]; if(acc>tot*0.02){ mx=v; break; } }
  const k=255/Math.max(1,mx-mn); for(let i=0,j=0;i<p.length;i+=4,j++){ const v=Math.max(0,Math.min(255,(lum[j]-mn)*k)); p[i]=p[i+1]=p[i+2]=v; }
  g.setTransform(1,0,0,1,0,0); g.putImageData(d,0,0); return c; }
/* frente do Cartão de Cidadão: nome com acentos ("Apelido(s) / Surname", "Nome(s) / Given Name(s)") */
function valorApos(L,i){ for(let j=i+1;j<Math.min(L.length,i+3);j++){ const v=L[j].replace(/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/g,' ').replace(/\s+/g,' ').trim();
  if(v.length>=2&&!/surname|given|nome|apelido|sexo|altura|sex|height|nacional/i.test(v)&&v===v.toUpperCase()) return v; } return ''; }
function nomeDaFrente(texto){ const L=texto.split('\n').map(s=>s.trim()).filter(Boolean); let ap='',np='';
  for(let i=0;i<L.length;i++){ const l=norm(L[i]); if(!ap&&/apelido|surname/.test(l)) ap=valorApos(L,i); if(!np&&/(nome\s*\(?s?\)?\s*\/)|given/.test(l)) np=valorApos(L,i); }
  return (ap||np)?{apelidos:ap,proprios:np}:null; }
const ACENTOS={"joao": "João", "simao": "Simão", "sebastiao": "Sebastião", "estevao": "Estevão", "adao": "Adão", "damiao": "Damião", "romao": "Romão", "goncalo": "Gonçalo", "lourenco": "Lourenço", "ines": "Inês", "lucia": "Lúcia", "sonia": "Sónia", "monica": "Mónica", "andre": "André", "jose": "José", "antonio": "António", "fabio": "Fábio", "claudia": "Cláudia", "marcia": "Márcia", "vania": "Vânia", "tania": "Tânia", "barbara": "Bárbara", "angela": "Ângela", "angelo": "Ângelo", "sergio": "Sérgio", "vitor": "Vítor", "helder": "Hélder", "ruben": "Rúben", "inacio": "Inácio", "patricio": "Patrício", "fatima": "Fátima", "assuncao": "Assunção", "conceicao": "Conceição", "graca": "Graça", "gloria": "Glória", "julio": "Júlio", "julia": "Júlia", "mario": "Mário", "silvia": "Sílvia", "flavio": "Flávio", "debora": "Débora", "tomas": "Tomás", "luis": "Luís", "lucio": "Lúcio", "rogerio": "Rogério", "valerio": "Valério", "aurelio": "Aurélio", "cecilia": "Cecília", "emilia": "Emília", "amelia": "Amélia", "natalia": "Natália", "vitoria": "Vitória", "veronica": "Verónica", "jessica": "Jéssica", "leticia": "Letícia", "catia": "Cátia", "flavia": "Flávia", "fabiola": "Fabíola", "nadia": "Nádia", "darcio": "Dárcio", "goncalves": "Gonçalves", "simoes": "Simões", "magalhaes": "Magalhães", "guimaraes": "Guimarães", "falcao": "Falcão", "leitao": "Leitão", "brandao": "Brandão", "galvao": "Galvão", "araujo": "Araújo", "bras": "Brás", "sa": "Sá", "felix": "Félix", "nobrega": "Nóbrega", "melania": "Melânia", "anuncia": "Anúncia", "ascensao": "Ascensão", "purificacao": "Purificação", "encarnacao": "Encarnação", "dionisio": "Dionísio", "eugenio": "Eugénio", "eugenia": "Eugénia", "oscar": "Óscar", "ivania": "Ivânia", "anibal": "Aníbal", "braulio": "Bráulio", "cristovao": "Cristóvão", "fernao": "Fernão", "ze": "Zé"};
function acentuar(nome){ return nome.split(' ').map(w=>{ const k=w.toLowerCase(); return (ACENTOS[k]&&k===norm(w))?ACENTOS[k]:w; }).join(' '); }
const soLetras=s=>norm(s).replace(/[^a-z]/g,'');
function fmtNumDoc(r){ const n=r.numero||''; if(r.emissor==='PRT'&&/^\d{9}[A-Z]{2}\d$/.test(n)) return `${n.slice(0,8)} ${n[8]} ${n.slice(9)}`; return n; }
function tipoDocDe(r){ const t=r.tipo||'';
  if(t[0]==='P') return {docTipo:'PASS',txt:'Passaporte'};
  if(t[0]==='R'||t==='IR'||t==='AR'||(r.emissor&&r.nac&&r.emissor!==r.nac&&UE_SCHENGEN.has(r.emissor))) return {docTipo:'TR',txt:'Título de Residência'};
  if((t[0]==='I'||t[0]==='C'||t[0]==='A')&&r.emissor==='PRT') return {docTipo:'CC',txt:'Cartão de Cidadão'};
  return {docTipo:'OUTRO',docTipoOutro:'Cartão de identidade'+(PAISES[r.emissor]?' ('+PAISES[r.emissor]+')':''),txt:'Outro: cartão de identidade estrangeiro'}; }


/* ======== motor de leitura ======== */
const carregados = {};
function carregarScript(url) {
  if (!carregados[url]) carregados[url] = new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = url; s.async = true;
    s.onload = res; s.onerror = () => { delete carregados[url]; rej(new Error('Sem ligação à internet para descarregar o leitor.')); };
    document.head.appendChild(s);
  });
  return carregados[url];
}
let wMRZ = null, wTXT = null;
async function workerMRZ(prog) {
  if (wMRZ) return wMRZ;
  await carregarScript(TESS_URL);
  prog('A preparar o leitor de documentos (na 1.ª vez pode demorar)…');
  wMRZ = await Tesseract.createWorker('eng', 1, { logger: m => { if (m.status === 'recognizing text') prog('A ler o código do documento… ' + Math.round(m.progress * 100) + '%'); } });
  await wMRZ.setParameters({ tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<', preserve_interword_spaces: '0' });
  return wMRZ;
}
async function workerTXT(prog) {
  if (wTXT) return wTXT;
  await carregarScript(TESS_URL);
  prog('A preparar a leitura do nome (português)…');
  wTXT = await Tesseract.createWorker('por', 1, { logger: m => { if (m.status === 'recognizing text') prog('A ler o nome na frente… ' + Math.round(m.progress * 100) + '%'); } });
  return wTXT;
}
async function terminarWorkers() {
  try { if (wMRZ) await wMRZ.terminate(); } catch (e) {}
  try { if (wTXT) await wTXT.terminate(); } catch (e) {}
  wMRZ = wTXT = null;
}
async function lerMRZ(src, prog) {
  const img = await carregaImg(src), w = await workerMRZ(prog); let melhor = null;
  for (const [rec, rot] of [[0, 0], [0.45, 0], [0, 90], [0, 270], [0, 180]]) {
    const { data } = await w.recognize(preparaCanvas(img, rec, rot)); const r = LeitorDoc.procuraMRZ(data.text);
    if (r && (!melhor || r._p > melhor._p)) melhor = r;
    if (melhor && LeitorDoc.pontos(melhor) === 4) break;
  }
  return melhor;
}
const dmY = iso => iso ? iso.split('-').reverse().join('/') : '';
const TIPO_TXT = { CC: 'Cartão de Cidadão', TR: 'Título de Residência', PASS: 'Passaporte' };

/** Lê um interveniente e devolve os campos propostos + avisos. */
async function extrair(x, prog) {
  const d = { qualidade: x.qualidade || '', morada: x.morada || '', telefone: x.telefone || '',
    nome: '', dataNasc: '', sexo: '', nacionalidade: '', tipoDoc: '', numDoc: '', validade: '', emissor: '', avisos: [] };
  let mrz = null;
  for (const [src, lado] of [[x.verso, 'verso'], [x.frente, 'frente']]) {
    if (!src) continue;
    prog('A procurar o código MRZ (linhas <<<) no ' + lado + '…');
    const r = await lerMRZ(src, prog);
    if (r && (!mrz || r._p > mrz._p)) mrz = r;
    if (mrz && LeitorDoc.pontos(mrz) === 4) break;
  }
  // frente: nome com acentos e, no Cartão de Cidadão, datas e n.º (confirmados pelo dígito de controlo)
  let textoFrente = '';
  if (x.frente && (!mrz || mrz.emissor === 'PRT' || !String(mrz.tipo).startsWith('P'))) {
    try { const w = await workerTXT(prog); const { data } = await w.recognize(preparaCanvas(await carregaImg(x.frente), 0, 0)); textoFrente = data.text || ''; } catch (e) {}
  }
  if (!mrz && !textoFrente) { d.avisos.push('Não foi possível ler este documento. Preencha os dados a partir das fotografias.'); return d; }
  const R = LeitorDoc.combinar(mrz, textoFrente);
  d.nome = R.nome; d.dataNasc = dmY(R.dataNasc); d.nacionalidade = R.nacionalidade;
  d.sexo = R.sexo === 'M' ? 'Masculino' : (R.sexo === 'F' ? 'Feminino' : '');
  d.numDoc = R.numero; d.tipoDoc = R.tipoTxt; d._docTipo = R.docTipo; d._docTipoOutro = R.docTipoOutro; d._sexo = R.sexo;
  d.validade = dmY(R.validade); d.emissor = R.emissorTxt;
  d.avisos.push(...R.avisos);
  return d;
}

/* ======== janela ======== */
const CSS = `
.ipdf-fundo{position:fixed;inset:0;z-index:4000;background:rgba(10,20,40,.6);display:flex;align-items:center;justify-content:center;padding:12px}
.ipdf-caixa{background:#fff;color:#1d2330;border-radius:14px;width:100%;max-width:680px;max-height:100%;display:flex;flex-direction:column;box-shadow:0 10px 40px rgba(0,0,0,.4);font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.ipdf-topo{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid #dde1e8}
.ipdf-topo h2{margin:0;font-size:1.05rem}
.ipdf-x{background:#eef0f4;border:0;border-radius:50%;width:36px;height:36px;font-size:1.3rem;cursor:pointer}
.ipdf-corpo{padding:14px 16px;overflow-y:auto}
.ipdf-rodape{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;padding:12px 16px;border-top:1px solid #dde1e8}
.ipdf-btn{border:0;border-radius:8px;padding:11px 16px;font-weight:600;font-size:.95rem;cursor:pointer;background:#1a3c6e;color:#fff}
.ipdf-btn.sec{background:#e6e9ef;color:#1d2330}
.ipdf-btn:disabled{opacity:.6;cursor:wait}
.ipdf-prog{text-align:center;padding:26px 6px}
.ipdf-roda{width:42px;height:42px;margin:0 auto 14px;border:4px solid #c9d3e3;border-top-color:#1a3c6e;border-radius:50%;animation:ipdfroda .8s linear infinite}
@keyframes ipdfroda{to{transform:rotate(360deg)}}
.ipdf-int{border:1px solid #dde1e8;border-radius:10px;padding:12px;margin-bottom:14px}
.ipdf-int h3{margin:0 0 8px;font-size:1rem;color:#1a3c6e}
.ipdf-fotos{display:flex;gap:8px;margin-bottom:10px}
.ipdf-fotos img{width:calc(50% - 4px);max-height:130px;object-fit:contain;background:#f2f4f7;border-radius:6px;cursor:zoom-in}
.ipdf-grelha{display:grid;grid-template-columns:1fr 1fr;gap:8px 10px}
.ipdf-grelha label{display:flex;flex-direction:column;font-size:.78rem;font-weight:600;color:#5f6675}
.ipdf-grelha label.l2{grid-column:1/-1}
.ipdf-grelha input,.ipdf-grelha select{margin-top:3px;padding:9px 10px;border:1px solid #c5cbd5;border-radius:7px;font-size:.95rem;color:#1d2330;font-weight:400}
.ipdf-aviso{font-size:.84rem;color:#8a5a00;margin:6px 0 0}
.ipdf-nota{font-size:.82rem;color:#5f6675;margin:0 0 12px}
.ipdf-ok{font-size:1rem;margin:4px 0 12px}
.ipdf-zoom{position:fixed;inset:0;z-index:4100;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center}
.ipdf-zoom img{max-width:100%;max-height:100%}
@media (max-width:560px){.ipdf-fundo{padding:0}.ipdf-caixa{border-radius:0;height:100%;max-width:none}.ipdf-grelha{grid-template-columns:1fr}}
`;
function h(tag, props, ...filhos) {
  const e = document.createElement(tag);
  for (const k in (props || {})) {
    const v = props[k]; if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  filhos.flat().forEach(f => { if (f != null && f !== false) e.append(f instanceof Node ? f : document.createTextNode(String(f))); });
  return e;
}
function janela(titulo) {
  if (!document.getElementById('ipdf-css')) document.head.append(h('style', { id: 'ipdf-css' }, CSS));
  const corpo = h('div', { class: 'ipdf-corpo' }), rodape = h('div', { class: 'ipdf-rodape' });
  const fundo = h('div', { class: 'ipdf-fundo', role: 'dialog', 'aria-modal': 'true' },
    h('div', { class: 'ipdf-caixa' },
      h('div', { class: 'ipdf-topo' }, h('h2', null, titulo), h('button', { class: 'ipdf-x', type: 'button', 'aria-label': 'Fechar', onclick: () => fechar() }, '×')),
      corpo, rodape));
  let aoFechar = null;
  const fechar = () => { fundo.remove(); if (aoFechar) aoFechar(); };
  document.body.append(fundo);
  return { corpo, rodape, fechar, set aoFechar(f) { aoFechar = f; } };
}
const ampliar = src => { const z = h('div', { class: 'ipdf-zoom', onclick: () => z.remove() }, h('img', { src, alt: 'Documento' })); document.body.append(z); };

const AV_ROT = { frente: 'Doc. Identificação — frente', verso: 'Doc. Identificação — verso', cartaF: 'Carta de Condução — frente', cartaV: 'Carta de Condução — verso',
  certF: 'Certificado de Matrícula — frente', certV: 'Certificado de Matrícula — verso', seguro: 'Seguro', inspecao: 'Inspeção',
  danos1: 'Danos no veículo — 1', danos2: 'Danos no veículo — 2', declaracoes: 'Declarações do interveniente' };
const fotosAV = x => [['frente', x.frente], ['verso', x.verso]].concat(Object.keys(AV_ROT).filter(k => k !== 'frente' && k !== 'verso').map(k => [k, (x.fotos || {})[k]])).filter(p => p[1]);
const CAMPOS = [
  ['qualidade', 'Qualidade'], ['nome', 'Nome completo', 'l2'], ['dataNasc', 'Data de nascimento'], ['sexo', 'Sexo'],
  ['nacionalidade', 'Nacionalidade'], ['tipoDoc', 'Tipo de documento'], ['numDoc', 'N.º do documento'], ['validade', 'Validade do documento'],
  ['emissor', 'País emissor'], ['telefone', 'Telefone'], ['morada', 'Morada', 'l2']
];

/* ======== PDF ======== */
async function criarPDF(o, lista, eu) {
  await carregarScript(PDFLIB_URL);
  const { PDFDocument, StandardFonts, rgb } = PDFLib;
  const pdf = await PDFDocument.create();
  pdf.setTitle('Intervenientes — ocorrência ' + o.id); pdf.setCreator('Ocorrências');
  const f = await pdf.embedFont(StandardFonts.Helvetica), fb = await pdf.embedFont(StandardFonts.HelveticaBold);
  const permitidos = new Set(f.getCharacterSet());
  const limpa = t => Array.from(String(t == null ? '' : t).replace(/[\r\t]/g, ' ')).map(c => c === '\n' || permitidos.has(c.codePointAt(0)) ? c
    : (permitidos.has(c.normalize('NFD')[0].codePointAt(0)) ? c.normalize('NFD')[0] : '?')).join('');
  const W = 595.28, H = 841.89, M = 50, LARG = W - 2 * M;
  let pag, y;
  const novaPagina = () => { pag = pdf.addPage([W, H]); y = H - M; };
  const quebra = (txt, fonte, tam, larg) => {
    const out = [];
    limpa(txt).split('\n').forEach(par => {
      let linha = '';
      par.split(' ').forEach(p => {
        const t = linha ? linha + ' ' + p : p;
        if (fonte.widthOfTextAtSize(t, tam) <= larg || !linha) linha = t; else { out.push(linha); linha = p; }
      });
      out.push(linha);
    });
    return out;
  };
  const escreve = (txt, { fonte = f, tam = 10.5, cor = rgb(0.11, 0.14, 0.19), x = M, larg = LARG, depois = 3 } = {}) => {
    quebra(txt, fonte, tam, larg).forEach(l => {
      if (y < M + 40) novaPagina();
      pag.drawText(l, { x, y: y - tam, size: tam, font: fonte, color: cor });
      y -= tam + depois;
    });
  };
  const campo = (rot, val) => {
    const r = limpa(rot + ': ');
    const linhas = quebra(val || '—', f, 10.5, LARG - fb.widthOfTextAtSize(r, 10.5));
    linhas.forEach((l, i) => {
      if (y < M + 40) novaPagina();
      if (i === 0) pag.drawText(r, { x: M, y: y - 10.5, size: 10.5, font: fb, color: rgb(0.3, 0.33, 0.4) });
      pag.drawText(l, { x: M + fb.widthOfTextAtSize(r, 10.5), y: y - 10.5, size: 10.5, font: f, color: rgb(0.07, 0.09, 0.13) });
      y -= 14.5;
    });
  };
  const agora = new Date(), p2 = n => String(n).padStart(2, '0');
  const quando = p2(agora.getDate()) + '/' + p2(agora.getMonth() + 1) + '/' + agora.getFullYear() + ' ' + p2(agora.getHours()) + ':' + p2(agora.getMinutes());
  const fmt = s => { const m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/); return m ? m[3] + '/' + m[2] + '/' + m[1] + ' ' + m[4] + ':' + m[5] : (s || ''); };

  novaPagina();
  escreve('Dados de intervenientes', { fonte: fb, tam: 17, cor: rgb(0.1, 0.235, 0.43), depois: 6 });
  escreve('Ocorrência ' + o.id + ' — ' + o.tipo, { fonte: fb, tam: 12, depois: 4 });
  escreve('Data e hora: ' + fmt(o.dataHora) + (o.morada ? '   ·   Local: ' + o.morada : ''), { tam: 10, cor: rgb(0.37, 0.4, 0.46) });
  if (o.resolvidoPor) escreve('Resolvida por nº ' + o.resolvidoPor + ' em ' + fmt(o.resolvidoEm), { tam: 10, cor: rgb(0.37, 0.4, 0.46) });
  y -= 6; pag.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.8, color: rgb(0.8, 0.83, 0.88) }); y -= 14;

  if (o.situacao === 'Acidente de Viação') { campo('Situação', 'Acidente de Viação'); if (o.nuipc) campo('NPAV', o.nuipc); y -= 6; }
  for (let i = 0; i < lista.length; i++) {
    const d = lista[i], x = d._x;
    if (y < M + 150) novaPagina();
    escreve('Interveniente ' + (i + 1) + (d.qualidade ? ' — ' + d.qualidade : '') + (x && x.veiculo ? ' — Veículo ' + x.veiculo : ''), { fonte: fb, tam: 12.5, cor: rgb(0.1, 0.235, 0.43), depois: 6 });
    CAMPOS.filter(c => c[0] !== 'qualidade').forEach(([k, rot]) => campo(rot, d[k]));
    if (x && x.alcool) campo('Álcool (aparelho qualitativo)', x.alcool + (x.tas ? ' — TAS ' + x.tas + ' g/l' : ''));
    if (x && x.av) {   // acidente de viação: todas as fotografias
      const fotos = fotosAV(x);
      if (!fotos.length) campo('Fotografias', 'nenhuma');
      const LF = (LARG - 14) / 2, AF = 190;
      for (let k = 0; k < fotos.length; k += 2) {
        if (y < M + 40 + AF + 16) novaPagina();
        for (let c = 0; c < 2 && k + c < fotos.length; c++) {
          const [chave, src] = fotos[k + c], x0 = M + c * (LF + 14);
          pag.drawText(limpa(AV_ROT[chave]), { x: x0, y: y - 9, size: 8.5, font: fb, color: rgb(0.3, 0.33, 0.4) });
          try {
            const bytes = Uint8Array.from(atob(String(src).split(',')[1] || ''), ch => ch.charCodeAt(0));
            const img = /^data:image\/png/.test(src) ? await pdf.embedPng(bytes) : await pdf.embedJpg(bytes);
            const s = Math.min(LF / img.width, (AF - 14) / img.height);
            pag.drawImage(img, { x: x0, y: y - 14 - img.height * s, width: img.width * s, height: img.height * s });
          } catch (e) { pag.drawText('(fotografia indisponível)', { x: x0, y: y - 26, size: 8.5, font: f, color: rgb(0.5, 0.5, 0.5) }); }
        }
        y -= AF + 10;
      }
    }
    y -= 12;
  }

  const paginas = pdf.getPages();
  paginas.forEach((pg, i) => {
    const nota = limpa('Dados lidos automaticamente dos documentos e revistos por nº ' + (eu && eu.numero ? eu.numero : '?') + ' em ' + quando +
      '. Confirmar sempre com o documento original. Documento com dados pessoais: não partilhar fora do serviço.');
    quebra(nota, f, 7.5, LARG - 60).forEach((l, j) => pg.drawText(l, { x: M, y: 30 - j * 9, size: 7.5, font: f, color: rgb(0.45, 0.48, 0.54) }));
    const n = 'Página ' + (i + 1) + ' de ' + paginas.length;
    pg.drawText(n, { x: W - M - f.widthOfTextAtSize(n, 7.5), y: 30, size: 7.5, font: f, color: rgb(0.45, 0.48, 0.54) });
  });
  return pdf.save();
}

/* ======== fluxo ======== */
async function abrir(o, ctx) {
  ctx = ctx || {};
  const toast = ctx.toast || (m => alert(m));
  const j = janela('Dados dos intervenientes');
  let cancelado = false;
  j.aoFechar = () => { cancelado = true; terminarWorkers(); };
  const estado = h('p', null, 'A obter as fotografias dos documentos…');
  j.corpo.replaceChildren(h('div', { class: 'ipdf-prog' }, h('div', { class: 'ipdf-roda' }), h('b', { class: 'ipdf-passo' }, ''), estado));
  const passo = j.corpo.querySelector('.ipdf-passo');
  const prog = t => { estado.textContent = t; };
  let ints;
  try { ints = (await ctx.chamar('intervenientes', { id: o.id })).intervenientes || []; }
  catch (e) { j.fechar(); return toast(e.message, true); }
  if (!ints.length) { j.fechar(); return toast('Esta ocorrência não tem intervenientes registados.', true); }

  const lidos = [];
  for (let i = 0; i < ints.length; i++) {
    if (cancelado) return;
    passo.textContent = 'Interveniente ' + (i + 1) + ' de ' + ints.length;
    if (!ints[i].frente && !ints[i].verso) {
      lidos.push({ qualidade: ints[i].qualidade || '', morada: ints[i].morada || '', telefone: ints[i].telefone || '', avisos: ['Sem fotografia do documento de identificação.'] });
      continue;
    }
    try { lidos.push(await extrair(ints[i], prog)); }
    catch (e) {
      lidos.push({ qualidade: ints[i].qualidade || '', morada: ints[i].morada || '', telefone: ints[i].telefone || '',
        avisos: ['Não foi possível ler o documento (' + (e.message || e) + '). Preencha os dados a partir das fotografias.'] });
    }
  }
  terminarWorkers();
  if (cancelado) return;

  /* revisão */
  const entradas = lidos.map((d, i) => {
    const x = ints[i], inputs = {};
    const grelha = h('div', { class: 'ipdf-grelha' }, CAMPOS.map(([k, rot, cl]) => {
      const inp = h('input', { type: 'text', value: d[k] || '', autocomplete: 'off', 'aria-label': rot + ' do interveniente ' + (i + 1) });
      inputs[k] = inp; return h('label', { class: cl || null }, rot, inp);
    }));
    return { inputs, el: h('div', { class: 'ipdf-int' },
      h('h3', null, 'Interveniente ' + (i + 1) + (x.qualidade ? ' — ' + x.qualidade : '') + (x.veiculo ? ' — Veículo ' + x.veiculo : '')),
      x.alcool ? h('p', { class: 'ipdf-nota' }, 'Álcool (aparelho qualitativo): ' + x.alcool + (x.tas ? ' — TAS ' + x.tas + ' g/l' : '')) : null,
      h('div', { class: 'ipdf-fotos' },
        x.frente ? h('img', { src: x.frente, alt: 'Frente do documento', onclick: () => ampliar(x.frente) }) : null,
        x.verso ? h('img', { src: x.verso, alt: 'Verso do documento', onclick: () => ampliar(x.verso) }) : null),
      grelha, (d.avisos || []).map(a => h('p', { class: 'ipdf-aviso' }, '⚠ ' + a))) };
  });
  j.corpo.replaceChildren(h('p', { class: 'ipdf-nota' }, 'Confirme os dados com as fotografias (toque numa fotografia para a ampliar) e corrija o que for preciso. O PDF é criado neste aparelho.'),
    ...entradas.map(e => e.el));
  const bCriar = h('button', { class: 'ipdf-btn', type: 'button' }, 'Criar PDF');
  j.rodape.replaceChildren(h('button', { class: 'ipdf-btn sec', type: 'button', onclick: () => j.fechar() }, 'Cancelar'), bCriar);
  bCriar.onclick = async () => {
    bCriar.disabled = true; bCriar.textContent = 'A criar…';
    try {
      const eAV = o.situacao === 'Acidente de Viação';
      const dados = entradas.map((e, i) => { const d = {}; CAMPOS.forEach(([k]) => d[k] = e.inputs[k].value.trim());
        d._x = Object.assign({ av: eAV }, ints[i]); return d; });
      const bytes = await criarPDF(o, dados, ctx.eu);
      const hoje = new Date().toISOString().slice(0, 10).replace(/-/g, '');
      const nome = 'Intervenientes_' + String(o.id).replace(/[^\w-]/g, '') + '_' + hoje + '.pdf';
      const blob = new Blob([bytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const descarregar = () => { const a = h('a', { href: url, download: nome }); document.body.append(a); a.click(); a.remove(); };
      descarregar();
      const fich = typeof File === 'function' ? new File([blob], nome, { type: 'application/pdf' }) : null;
      const podePartilhar = fich && navigator.canShare && navigator.canShare({ files: [fich] });
      j.corpo.replaceChildren(h('p', { class: 'ipdf-ok' }, '✔ PDF criado: ', h('b', null, nome)),
        h('p', { class: 'ipdf-nota' }, 'Se o download não começou, carregue em "Descarregar outra vez". No PDF pode selecionar e copiar o texto de cada campo.'));
      j.rodape.replaceChildren(...[
        h('button', { class: 'ipdf-btn sec', type: 'button', onclick: () => j.fechar() }, 'Fechar'),
        podePartilhar ? h('button', { class: 'ipdf-btn sec', type: 'button', onclick: () => navigator.share({ files: [fich], title: nome }).catch(() => {}) }, 'Partilhar') : null,
        h('button', { class: 'ipdf-btn', type: 'button', onclick: descarregar }, 'Descarregar outra vez')].filter(Boolean));
      j.aoFechar = () => setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (e) {
      toast('Não foi possível criar o PDF: ' + (e.message || e), true);
      bCriar.disabled = false; bCriar.textContent = 'Criar PDF';
    }
  };
}

/* ======== fichas dos suspeitos (base comum de fichas) ======== */
const isoDeDmy = s => { const m = String(s || '').trim().match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); return m ? m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0') : ''; };
const TIPOS_DOC = [['CC', 'Cartão de Cidadão'], ['TR', 'Título de Residência'], ['PASS', 'Passaporte'], ['OUTRO', 'Outro']];

/** Depois de fechar a ocorrência: lê os documentos dos suspeitos, mostra para rever e cria/atualiza as fichas. */
async function fichasSuspeitos(o, suspeitos, ctx) {
  ctx = ctx || {};
  const toast = ctx.toast || (m => alert(m));
  if (!suspeitos || !suspeitos.length) return;
  const j = janela('Fichas dos suspeitos');
  let cancelado = false;
  j.aoFechar = () => { cancelado = true; terminarWorkers(); };
  const estado = h('p', null, 'A ler os documentos…');
  j.corpo.replaceChildren(h('div', { class: 'ipdf-prog' }, h('div', { class: 'ipdf-roda' }), h('b', { class: 'ipdf-passo' }, ''), estado));
  const passo = j.corpo.querySelector('.ipdf-passo');
  const lidos = [];
  for (let i = 0; i < suspeitos.length; i++) {
    if (cancelado) return;
    passo.textContent = 'Suspeito ' + (i + 1) + ' de ' + suspeitos.length;
    try { lidos.push(await extrair(suspeitos[i], t => { estado.textContent = t; })); }
    catch (e) { lidos.push({ avisos: ['Não foi possível ler o documento. Preencha os dados a partir das fotografias.'] }); }
  }
  terminarWorkers();
  if (cancelado) return;

  const entradas = lidos.map((d, i) => {
    const x = suspeitos[i];
    const inp = (v, extra) => h('input', Object.assign({ type: 'text', value: v || '', autocomplete: 'off' }, extra || {}));
    const f = {
      nome: inp(d.nome), dataNasc: inp(d.dataNasc, { placeholder: 'dd/mm/aaaa', inputmode: 'numeric' }),
      sexo: h('select', null, ['', 'M', 'F'].map(v => h('option', { value: v, selected: (d._sexo || '') === v ? '' : null }, v === 'M' ? 'Masculino' : v === 'F' ? 'Feminino' : '—'))),
      nacionalidade: inp(d.nacionalidade),
      docTipo: h('select', null, [['', '—']].concat(TIPOS_DOC).map(([v, t]) => h('option', { value: v, selected: (d._docTipo || '') === v ? '' : null }, t))),
      docTipoOutro: inp(d._docTipoOutro), docNum: inp(d.numDoc)
    };
    const res = h('div', { class: 'ipdf-res' });
    const el = h('div', { class: 'ipdf-int' },
      h('h3', null, 'Suspeito ' + (i + 1)),
      h('div', { class: 'ipdf-fotos' },
        x.frente ? h('img', { src: x.frente, alt: 'Frente do documento', onclick: () => ampliar(x.frente) }) : null,
        x.verso ? h('img', { src: x.verso, alt: 'Verso do documento', onclick: () => ampliar(x.verso) }) : null),
      h('div', { class: 'ipdf-grelha' },
        h('label', { class: 'l2' }, 'Nome completo', f.nome), h('label', null, 'Data de nascimento', f.dataNasc),
        h('label', null, 'Sexo', f.sexo), h('label', null, 'Nacionalidade', f.nacionalidade),
        h('label', null, 'Tipo de documento', f.docTipo), h('label', null, 'Outro tipo (se "Outro")', f.docTipoOutro),
        h('label', { class: 'l2' }, 'N.º do documento', f.docNum)),
      (d.avisos || []).map(a => h('p', { class: 'ipdf-aviso' }, '⚠ ' + a)), res);
    return { f, el, res, x, feito: false };
  });
  j.corpo.replaceChildren(h('p', { class: 'ipdf-nota' }, 'Confirme os dados lidos com as fotografias e corrija o que for preciso. Cada suspeito fica com ficha na base comum de fichas (vista por todos os utilizadores), com o documento e esta ocorrência no histórico de interações. Se já tiver ficha, os dados novos são juntos à ficha existente.'),
    ...entradas.map(e => e.el));
  const bOk = h('button', { class: 'ipdf-btn', type: 'button' }, 'Guardar fichas');
  j.rodape.replaceChildren(h('button', { class: 'ipdf-btn sec', type: 'button', onclick: () => { if (confirm('Fechar sem guardar as fichas? Pode criá-las mais tarde no botão "Fichas dos suspeitos" da ocorrência.')) j.fechar(); } }, 'Agora não'), bOk);

  const enviar = async (e, extra) => {
    const v = k => (e.f[k].value || '').trim();
    const dn = isoDeDmy(v('dataNasc'));
    if (v('dataNasc') && !dn) throw new Error('data de nascimento inválida (use dd/mm/aaaa).');
    if (!v('nome') && !v('docNum')) throw new Error('indique pelo menos o nome ou o n.º do documento.');
    const ficha = { tipo: 'ocorrencia', nome: v('nome'), dataNasc: dn, sexo: v('sexo'), nacionalidade: v('nacionalidade'),
      docTipo: v('docTipo'), docTipoOutro: v('docTipo') === 'OUTRO' ? v('docTipoOutro') : '', docNum: v('docNum'),
      nuipc: ctx.nuipc != null ? String(ctx.nuipc) : (o.nuipc || ''), motivos: [], fotos: { individuos: ['', '', ''], ccFrente: e.x.frente || '', ccVerso: e.x.verso || '', comp: [''] } };
    return ctx.chamar('fichaGuardar', Object.assign({ modo: 'novo', ficha, ocorrencia: o.id }, extra || {}));
  };
  const mostrar = (e, r) => {
    e.feito = true;
    const txt = r.acao === 'criou' ? 'Ficha criada: ' : 'Já tinha ficha — atualizada: ';
    e.res.replaceChildren(h('p', { class: 'ipdf-ok' }, '✔ ' + txt, h('b', null, r.ficha.uuid + ' — ' + (r.ficha.nome || ''))));
    e.el.querySelectorAll('input,select').forEach(x => x.disabled = true);
  };
  const escolher = (e, poss) => {
    const nome = 'poss-' + Math.random().toString(36).slice(2);
    e.res.replaceChildren(h('div', { class: 'ipdf-aviso' },
      h('p', null, 'Já existe na base uma ficha com o mesmo nome, sem data de nascimento que permita confirmar. É a mesma pessoa?'),
      ...poss.map(p => h('label', { style: 'display:block;margin:4px 0' }, h('input', { type: 'radio', name: nome, value: p.id }), ' ',
        h('b', null, p.nome || '(sem nome)'), ' — ' + [p.dataNasc ? 'nasc. ' + dmY(p.dataNasc) : '', p.doc ? 'doc. ' + p.doc : '', p.id].filter(Boolean).join(' · '))),
      h('label', { style: 'display:block;margin:4px 0' }, h('input', { type: 'radio', name: nome, value: '__nova' }), ' Não é: criar ficha nova')));
    e.escolha = () => { const r = e.res.querySelector('input[name="' + nome + '"]:checked'); return r ? r.value : ''; };
  };
  bOk.onclick = async () => {
    bOk.disabled = true; bOk.textContent = 'A guardar…';
    let falta = 0;
    for (const e of entradas) {
      if (e.feito) continue;
      try {
        let extra = null;
        if (e.escolha) { const c = e.escolha(); if (!c) { falta++; continue; } extra = c === '__nova' ? { criarNova: true } : { juntarCom: c }; }
        const r = await enviar(e, extra);
        if (r.possiveis) { escolher(e, r.possiveis); falta++; continue; }
        mostrar(e, r);
      } catch (err) { e.res.replaceChildren(h('p', { class: 'ipdf-aviso' }, '⚠ Suspeito não guardado: ' + (err.message || err))); falta++; }
    }
    if (!falta) {
      toast('Fichas dos suspeitos guardadas na base de fichas.');
      j.rodape.replaceChildren(h('button', { class: 'ipdf-btn', type: 'button', onclick: () => j.fechar() }, 'Fechar'));
    } else { bOk.disabled = false; bOk.textContent = 'Guardar fichas'; }
  };
}

/** Botão "Fichas dos suspeitos" numa ocorrência resolvida. */
async function fichasDeOcorrencia(o, ctx) {
  const toast = ctx.toast || (m => alert(m));
  let ints;
  try { ints = (await ctx.chamar('intervenientes', { id: o.id })).intervenientes || []; }
  catch (e) { return toast(e.message, true); }
  const s = ints.filter(x => x.qualidade === 'Suspeito');
  if (!s.length) return toast('Esta ocorrência não tem suspeitos registados.', true);
  return fichasSuspeitos(o, s, ctx);
}

window.IntPDF = { abrir, fichasSuspeitos, fichasDeOcorrencia, _extrair: extrair, _criarPDF: criarPDF };
})();
