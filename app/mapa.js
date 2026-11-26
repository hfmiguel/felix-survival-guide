/* App Mapa: mapa (MapLibre + PMTiles offline), coordenadas, bússola com sensor e calibração, e céu noturno.
   Sem internet: bússola, coordenadas e céu funcionam. O mapa precisa de tiles (OpenStreetMap). */

(function () {
  var css = '' +
    '.mapa-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}' +
    '.mapa-tabs button{font-family:var(--f-head);font-weight:700;text-transform:uppercase;border:1.5px solid var(--ink);background:none;color:var(--ink);padding:6px 10px;cursor:pointer}' +
    '.mapa-tabs button[aria-selected="true"]{background:var(--ink);color:var(--bg)}' +
    '#mapa-leaflet{height:min(60vh,420px);min-height:280px;border:1.5px solid var(--ink);margin:8px 0}' +
    '.mapa-linha{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:6px 0}' +
    '.mapa-linha .search{flex:1 1 140px}' +
    '#mapa-bussola svg{width:min(78vw,300px);height:auto;display:block;margin:8px auto;color:var(--ink)}' +
    '#ceu-svg svg{width:min(88vw,340px);height:auto;display:block;margin:8px auto}' +
    '.mapa-ponto{display:flex;justify-content:space-between;gap:8px;align-items:center;border-bottom:1px solid var(--line);padding:6px 0}' +
    '.mapa-aviso{border-left:4px solid #c0392b;padding-left:8px}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
})();

var MAPA_RAD = Math.PI / 180;
var MAPA_CHAVE_POS = 'manual-mapa-posicao';
var MAPA_CHAVE_CAL = 'manual-mapa-calibracao';
var MAPA_CHAVE_DECL = 'manual-mapa-declinacao';
var MAPA_CHAVE_MEUS = 'manual-mapa-pontos';
var MAPA_CHAVE_PENDENTES = 'manual-mapa-pontos-apagar';
var MAPA_LISBOA = { lat: 38.7223, lon: -9.1393, origem: 'predefinido' };

var MAPA = {
  aba: 'mapa', pos: null, alvo: null, pontos: [], meus: [],
  ml: null, mapa: null, marcadores: [], motorP: null, protocolo: null, fonte: '',
  raw: null, recebeu: false, sensor: 'nao', ouvir: false, inclin: 0,
  manualAtivo: false, manual: 0, arrasto: false,
  decl: 0, cal: 0, calInfo: null, orientar: false,
  nav: { modo: 'a_pe', origem: 'pos', destino: null, origemNome: '', destinoNome: '', destinoPonto: null, resultado: null, erro: '', pedido: 0 }
};

/* ---------- Guardar ----------
   Posição, calibração e declinação: neste aparelho e, com PHP, na base SQLite (LOCAL, em armazenamento.js).
   Pontos: a tabela mapa_pontos da base é a fonte; o aparelho guarda uma cópia para funcionar sem ligação. */
function mapaLer(chave) { return LOCAL.ler(chave); }
function mapaGravar(chave, v) { LOCAL.gravar(chave, v); }
function mapaLerCache(chave) { try { var v = localStorage.getItem(chave); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function mapaGravarCache(chave, v) { try { localStorage.setItem(chave, JSON.stringify(v)); } catch (e) {} }

/* ---------- Matemática ---------- */
function mapaNorm(a) { return ((a % 360) + 360) % 360; }
function mapaRumo(lat1, lon1, lat2, lon2) {
  var f1 = lat1 * MAPA_RAD, f2 = lat2 * MAPA_RAD, dl = (lon2 - lon1) * MAPA_RAD;
  var y = Math.sin(dl) * Math.cos(f2);
  var x = Math.cos(f1) * Math.sin(f2) - Math.sin(f1) * Math.cos(f2) * Math.cos(dl);
  return mapaNorm(Math.atan2(y, x) / MAPA_RAD);
}
function mapaKm(lat1, lon1, lat2, lon2) {
  var f1 = lat1 * MAPA_RAD, f2 = lat2 * MAPA_RAD, df = f2 - f1, dl = (lon2 - lon1) * MAPA_RAD;
  var a = Math.sin(df / 2) * Math.sin(df / 2) + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) * Math.sin(dl / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
function mapaDist(km) { return km < 1 ? Math.round(km * 1000) + ' m' : km.toFixed(km < 100 ? 1 : 0).replace('.', ',') + ' km'; }
function mapaCardeal(h) { return ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'][Math.round(mapaNorm(h) / 45) % 8]; }
function mapaCoordValida(lat, lon) { return isFinite(lat) && isFinite(lon) && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180; }
function mapaNumero(txt) { return parseFloat(String(txt || '').replace(',', '.')); }

/* ---------- Céu: estrelas (aproximadas, para orientação) ---------- */
var MAPA_ESTRELAS = {
  polar: { n: 'Polar', ra: 2.5303, de: 89.2641, m: 2.0 },
  dubhe: { n: 'Dubhe', ra: 11.0621, de: 61.7510, m: 1.8 },
  merak: { n: 'Merak', ra: 11.0307, de: 56.3824, m: 2.4 },
  phecda: { n: 'Phecda', ra: 11.8972, de: 53.6948, m: 2.4 },
  megrez: { n: 'Megrez', ra: 12.2571, de: 57.0326, m: 3.3 },
  alioth: { n: 'Alioth', ra: 12.9005, de: 55.9598, m: 1.8 },
  mizar: { n: 'Mizar', ra: 13.3988, de: 54.9254, m: 2.2 },
  alkaid: { n: 'Alkaid', ra: 13.7923, de: 49.3133, m: 1.9 },
  caph: { n: 'Caph', ra: 0.1529, de: 59.1498, m: 2.3 },
  schedar: { n: 'Schedar', ra: 0.6751, de: 56.5373, m: 2.2 },
  navi: { n: 'Navi', ra: 0.9451, de: 60.7167, m: 2.5 },
  ruchbah: { n: 'Ruchbah', ra: 1.4303, de: 60.2353, m: 2.7 },
  segin: { n: 'Segin', ra: 1.9066, de: 63.6700, m: 3.4 },
  betelgeuse: { n: 'Betelgeuse', ra: 5.9195, de: 7.4071, m: 0.5 },
  bellatrix: { n: 'Bellatrix', ra: 5.4188, de: 6.3497, m: 1.6 },
  mintaka: { n: 'Mintaka', ra: 5.5334, de: -0.2991, m: 2.2 },
  alnilam: { n: 'Alnilam', ra: 5.6036, de: -1.2019, m: 1.7 },
  alnitak: { n: 'Alnitak', ra: 5.6793, de: -1.9426, m: 1.8 },
  saiph: { n: 'Saiph', ra: 5.7959, de: -9.6696, m: 2.1 },
  rigel: { n: 'Rigel', ra: 5.2423, de: -8.2017, m: 0.2 },
  deneb: { n: 'Deneb', ra: 20.6905, de: 45.2803, m: 1.3 },
  sadr: { n: 'Sadr', ra: 20.3705, de: 40.2567, m: 2.2 },
  albireo: { n: 'Albireo', ra: 19.5121, de: 27.9597, m: 3.1 },
  vega: { n: 'Vega', ra: 18.6156, de: 38.7837, m: 0.0 },
  altair: { n: 'Altair', ra: 19.8464, de: 8.8683, m: 0.8 },
  castor: { n: 'Castor', ra: 7.5766, de: 31.8883, m: 1.6 },
  pollux: { n: 'Pollux', ra: 7.7553, de: 28.0262, m: 1.1 },
  regulus: { n: 'Regulus', ra: 10.1395, de: 11.9672, m: 1.4 },
  algieba: { n: 'Algieba', ra: 10.3328, de: 19.8415, m: 2.1 },
  denebola: { n: 'Denebola', ra: 11.8177, de: 14.5720, m: 2.1 },
  antares: { n: 'Antares', ra: 16.4901, de: -26.4320, m: 1.0 },
  shaula: { n: 'Shaula', ra: 17.5601, de: -37.1038, m: 1.6 },
  capella: { n: 'Capella', ra: 5.2781, de: 45.9980, m: 0.1 },
  arcturus: { n: 'Arcturus', ra: 14.2610, de: 19.1824, m: -0.05 },
  sirius: { n: 'Sírius', ra: 6.7525, de: -16.7161, m: -1.5 }
};
var MAPA_CONSTELACOES = [
  { nome: 'Ursa Maior', pares: [['dubhe', 'merak'], ['merak', 'phecda'], ['phecda', 'megrez'], ['megrez', 'dubhe'], ['megrez', 'alioth'], ['alioth', 'mizar'], ['mizar', 'alkaid']],
    dica: 'O Carro. Prolongue a linha das duas estrelas da frente (Dubhe e Merak) cerca de cinco vezes para chegar à Estrela Polar.' },
  { nome: 'Cassiopeia', pares: [['caph', 'schedar'], ['schedar', 'navi'], ['navi', 'ruchbah'], ['ruchbah', 'segin']],
    dica: 'Um W ou M, do lado oposto da Polar em relação à Ursa Maior.' },
  { nome: 'Orion', pares: [['betelgeuse', 'alnitak'], ['bellatrix', 'mintaka'], ['mintaka', 'alnilam'], ['alnilam', 'alnitak'], ['alnitak', 'saiph'], ['mintaka', 'rigel']],
    dica: 'Três estrelas alinhadas (o cinturão). Betelgeuse é avermelhada e Rigel é branca-azulada.' },
  { nome: 'Cisne', pares: [['deneb', 'sadr'], ['sadr', 'albireo']],
    dica: 'A Cruz do Norte, com Deneb na cauda. Está na Via Láctea.' },
  { nome: 'Lira', pares: [['vega']], dica: 'Vega, muito brilhante, quase no zénite no verão.' },
  { nome: 'Águia', pares: [['altair']], dica: 'Altair, a estrela central do Triângulo de Verão (com Vega e Deneb).' },
  { nome: 'Gémeos', pares: [['castor', 'pollux']], dica: 'Castor e Pollux, duas estrelas quase iguais lado a lado.' },
  { nome: 'Leão', pares: [['regulus', 'algieba'], ['algieba', 'denebola']], dica: 'Regulus na base de uma foice em forma de interrogação.' },
  { nome: 'Escorpião', pares: [['antares', 'shaula']], dica: 'Antares, avermelhada, com a cauda curva. Visível sobretudo no verão, a sul.' },
  { nome: 'Cocheiro', pares: [['capella']], dica: 'Capela, muito brilhante, a norte, perto da Ursa Maior.' },
  { nome: 'Boieiro', pares: [['arcturus']], dica: 'Arcturus, laranja. Siga a curva da cauda da Ursa Maior para a encontrar.' },
  { nome: 'Cão Maior', pares: [['sirius']], dica: 'Sírius, a estrela mais brilhante do céu noturno.' }
];

/* Precessão: passa uma posição J2000 (ascensão reta em graus, declinação em graus) para a época t (séculos desde J2000).
   Fórmulas de Meeus, «Astronomical Algorithms», cap. 21. Erro residual abaixo de 0,05°. */
function mapaPrecessao(raD, decD, t) {
  var AS = Math.PI / (180 * 3600);
  var zeta = (2306.2181 * t + 0.30188 * t * t + 0.017998 * t * t * t) * AS;
  var z = (2306.2181 * t + 1.09468 * t * t + 0.018203 * t * t * t) * AS;
  var theta = (2004.3109 * t - 0.42665 * t * t - 0.041833 * t * t * t) * AS;
  var a0 = raD * MAPA_RAD, d0 = decD * MAPA_RAD;
  var A = Math.cos(d0) * Math.sin(a0 + zeta);
  var B = Math.cos(theta) * Math.cos(d0) * Math.cos(a0 + zeta) - Math.sin(theta) * Math.sin(d0);
  var C = Math.sin(theta) * Math.cos(d0) * Math.cos(a0 + zeta) + Math.cos(theta) * Math.sin(d0);
  var ra = Math.atan2(A, B) + z;
  return [mapaNorm(ra / MAPA_RAD), Math.asin(Math.max(-1, Math.min(1, C))) / MAPA_RAD];
}

/* Altura e azimute (a partir do norte, para leste) de uma estrela, para uma posição e hora.
   As coordenadas são J2000 e são corrigidas pela precessão até à data. */
function mapaHorizontal(raH, decD, latD, lonD, data) {
  var jd = data.getTime() / 86400000 + 2440587.5;
  var T = (jd - 2451545.0) / 36525;
  var pr = mapaPrecessao(raH * 15, decD, T);
  raH = pr[0] / 15; decD = pr[1];
  var gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - T * T * T / 38710000;
  var lst = mapaNorm(gmst + lonD);
  var H = mapaNorm(lst - raH * 15) * MAPA_RAD;
  var dec = decD * MAPA_RAD, lat = latD * MAPA_RAD;
  var sinAlt = Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos(H);
  var alt = Math.asin(Math.max(-1, Math.min(1, sinAlt)));
  var az = Math.atan2(-Math.sin(H) * Math.cos(dec), Math.cos(lat) * Math.sin(dec) - Math.sin(lat) * Math.cos(dec) * Math.cos(H));
  return { alt: alt / MAPA_RAD, az: mapaNorm(az / MAPA_RAD) };
}
function mapaPosicoesCeu(lugar, data) {
  var P = {};
  Object.keys(MAPA_ESTRELAS).forEach(function (k) {
    var e = MAPA_ESTRELAS[k];
    P[k] = mapaHorizontal(e.ra, e.de, lugar.lat, lugar.lon, data);
  });
  return P;
}
function mapaLugarCeu() { return MAPA.pos || MAPA_LISBOA; }
function mapaDataCeu() {
  var v = (document.getElementById('ceu-hora') || {}).value;
  var d = v ? new Date(v) : new Date();
  return isNaN(d.getTime()) ? new Date() : d;
}

/* ---------- Bússola ---------- */
/* Rumo verdadeiro atual, ou null. Usa o sensor (magnético + declinação + calibração) ou o arrastar. */
function mapaRumoAtual() {
  if (MAPA.manualAtivo) return MAPA.manual;
  if (MAPA.raw == null) return null;
  return mapaNorm(MAPA.raw + MAPA.decl + MAPA.cal);
}

function mapaSensor(e) {
  if (MAPA.manualAtivo) return;
  var h = null;
  if (typeof e.webkitCompassHeading === 'number' && e.webkitCompassHeading >= 0) h = e.webkitCompassHeading;
  else if (e.alpha != null && (e.absolute === true || e.type === 'deviceorientationabsolute')) h = (360 - e.alpha) % 360;
  if (h == null) return;
  MAPA.raw = mapaNorm(h);
  MAPA.recebeu = true;
  MAPA.sensor = 'ativo';
  MAPA.inclin = Math.max(Math.abs(e.beta || 0), Math.abs(e.gamma || 0));
  mapaDesenharBussola();
}

function mapaAtivarSensor() {
  var D = window.DeviceOrientationEvent;
  if (!D) { MAPA.sensor = 'sem'; mapaDesenharBussola(); return; }
  var pedir = (typeof D.requestPermission === 'function') ? D.requestPermission() : Promise.resolve('granted');
  pedir.then(function (estado) {
    if (estado === 'denied') { MAPA.sensor = 'negado'; mapaDesenharBussola(); return; }
    if (!MAPA.ouvir) {
      MAPA.ouvir = true;
      window.addEventListener('deviceorientationabsolute', mapaSensor, true);
      window.addEventListener('deviceorientation', mapaSensor, true);
    }
    MAPA.sensor = 'a-espera';
    MAPA.recebeu = false;
    mapaDesenharBussola();
    setTimeout(function () { if (!MAPA.recebeu) { MAPA.sensor = 'sem-dados'; mapaDesenharBussola(); } }, 2500);
  }).catch(function (err) { console.error('Mapa/sensor:', err); MAPA.sensor = 'sem'; mapaDesenharBussola(); });
}

function mapaEstadoSensor() {
  var txt = {
    'nao': 'Bússola parada. Carregue em «Ativar bússola».',
    'ativo': 'Sensor ativo.',
    'a-espera': 'A aguardar dados do sensor…',
    'sem-dados': 'O telemóvel não enviou dados do sensor. Use o arrastar na rosa. Por segurança, o sensor só funciona em HTTPS ou em 127.0.0.1.',
    'negado': 'Permissão negada para o sensor de orientação.',
    'sem': 'Este navegador não tem sensor de orientação. Use o arrastar na rosa.'
  }[MAPA.sensor] || '';
  if (MAPA.manualAtivo) txt = 'Modo manual: a rosa segue o arrastar. ' + txt;
  if (MAPA.sensor === 'ativo' && MAPA.inclin > 35) txt += ' Incline menos: segure o telemóvel plano.';
  return txt;
}

function mapaDesenharBussola() {
  navAtualizarVivo();
  var num = document.getElementById('bussola-num');
  if (!num) return;
  var H = mapaRumoAtual();
  var rosa = document.getElementById('bussola-rosa');
  var seta = document.getElementById('bussola-seta');
  if (H == null) {
    num.textContent = 'Sem leitura. Ative a bússola ou arraste a rosa.';
    if (rosa) rosa.setAttribute('transform', 'rotate(0)');
    if (seta) seta.setAttribute('visibility', 'hidden');
  } else {
    num.textContent = Math.round(H) + '° · ' + mapaCardeal(H);
    if (rosa) rosa.setAttribute('transform', 'rotate(' + (-H) + ')');
  }
  var alvoTxt;
  if (MAPA.alvo && MAPA.pos) {
    var b = mapaRumo(MAPA.pos.lat, MAPA.pos.lon, MAPA.alvo.lat, MAPA.alvo.lon);
    var d = mapaKm(MAPA.pos.lat, MAPA.pos.lon, MAPA.alvo.lat, MAPA.alvo.lon);
    if (seta && H != null) seta.setAttribute('transform', 'rotate(' + mapaNorm(b - H) + ')');
    if (seta) seta.setAttribute('visibility', H == null ? 'hidden' : 'visible');
    alvoTxt = 'Alvo «' + MAPA.alvo.nome + '»: rumo ' + Math.round(b) + '° · a ' + mapaDist(d) + '.';
  } else {
    alvoTxt = MAPA.alvo ? 'Defina a sua posição no Mapa para ver o rumo ao alvo.' : 'Escolha um alvo no Mapa para ver o rumo.';
  }
  document.getElementById('bussola-alvo').textContent = alvoTxt;
  document.getElementById('bussola-sensor').textContent = mapaEstadoSensor();
  var cal = document.getElementById('mapa-cal-info');
  if (cal) {
    cal.textContent = MAPA.calInfo
      ? 'Calibração: ' + (MAPA.cal >= 0 ? '+' : '') + Math.round(MAPA.cal) + '° (' + MAPA.calInfo.metodo + ', ' + new Date(MAPA.calInfo.data).toLocaleDateString('pt-PT') + '). Declinação: ' + MAPA.decl + '°.'
      : 'Sem calibração guardada. Declinação: ' + MAPA.decl + '°.';
  }
}

/* Calibra: no momento em que o telemóvel aponta para um rumo verdadeiro conhecido */
function mapaCalibrar(metodo) {
  var msg = document.getElementById('mapa-msg');
  var aviso = function (t) { if (msg) msg.innerHTML = '<p class="warn"><strong>' + escAttr(t) + '</strong></p>'; };
  if (MAPA.raw == null || MAPA.manualAtivo) { aviso('Ative a bússola (sem arrastar) antes de calibrar.'); return; }
  var alvoVerdadeiro, nome;
  if (metodo === 'polaris') {
    if (!MAPA.pos) { aviso('Precisa da posição (GPS ou coordenadas) para calcular a Estrela Polar.'); return; }
    var p = mapaPosicoesCeu(MAPA.pos, new Date()).polar;
    if (p.alt < 5) { aviso('A Estrela Polar não está visível agora. Calibre com um alvo conhecido.'); return; }
    alvoVerdadeiro = p.az; nome = 'Estrela Polar';
  } else {
    if (!MAPA.pos || !MAPA.alvo) { aviso('Defina a posição e um alvo no Mapa para calibrar.'); return; }
    alvoVerdadeiro = mapaRumo(MAPA.pos.lat, MAPA.pos.lon, MAPA.alvo.lat, MAPA.alvo.lon);
    nome = 'alvo ' + MAPA.alvo.nome;
  }
  var atual = mapaNorm(MAPA.raw + MAPA.decl);
  MAPA.cal = ((alvoVerdadeiro - atual) % 360 + 540) % 360 - 180;
  MAPA.calInfo = { metodo: nome, data: new Date().toISOString() };
  mapaGravar(MAPA_CHAVE_CAL, { cal: MAPA.cal, info: MAPA.calInfo });
  aviso('');
  if (msg) msg.innerHTML = '<p class="note"><strong>Calibração guardada neste aparelho (' + nome + ').</strong></p>';
  mapaDesenharBussola();
}

function mapaRepor() {
  MAPA.cal = 0; MAPA.calInfo = null;
  mapaGravar(MAPA_CHAVE_CAL, null);
  mapaDesenharBussola();
}

function mapaAngulo(svg, e) {
  var r = svg.getBoundingClientRect();
  var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  MAPA.manual = mapaNorm(Math.atan2(e.clientX - cx, -(e.clientY - cy)) / MAPA_RAD);
  MAPA.manualAtivo = true;
  mapaDesenharBussola();
}

function mapaSvgBussola() {
  var marcas = '';
  for (var g = 0; g < 360; g += 10) {
    var comp = g % 30 === 0 ? 10 : 5;
    marcas += '<line x1="0" y1="-98" x2="0" y2="' + (-98 + comp) + '" transform="rotate(' + g + ')" stroke="currentColor" stroke-width="' + (g % 90 === 0 ? 2.5 : 1) + '"/>';
  }
  var letras = [['N', 0, '#c0392b'], ['E', 90, 'currentColor'], ['S', 180, 'currentColor'], ['O', 270, 'currentColor']].map(function (l) {
    var a = l[1] * MAPA_RAD;
    return '<text x="' + (74 * Math.sin(a)) + '" y="' + (-74 * Math.cos(a) + 5) + '" text-anchor="middle" font-size="16" font-weight="700" fill="' + l[2] + '">' + l[0] + '</text>';
  }).join('');
  return '<svg id="bussola-svg" viewBox="-110 -110 220 220" role="img" aria-label="Bússola">' +
    '<g id="bussola-rosa" transform="rotate(0)">' +
      '<circle r="100" fill="none" stroke="currentColor" stroke-width="2"/>' + marcas + letras +
      '<polygon points="0,-62 9,-36 -9,-36" fill="#c0392b" opacity="0.9"/>' +
      '<polygon points="0,62 9,36 -9,36" fill="currentColor" opacity="0.5"/>' +
    '</g>' +
    '<g id="bussola-seta" visibility="hidden" transform="rotate(0)"><polygon points="0,-104 10,-88 -10,-88" fill="#1a5fb4"/></g>' +
    '<polygon points="0,-108 7,-120 -7,-120" fill="currentColor" transform="translate(0,4)"/>' +
  '</svg>';
}

/* ---------- Céu noturno ---------- */
/* Usa o céu 3D (ceu3d.js, Three.js). Se não for possível, desenha o mapa 2D. */
function mapaDesenharCeu() {
  var caixa = document.getElementById('ceu-svg');
  if (!caixa) return;
  var lugar = mapaLugarCeu(), data = mapaDataCeu();
  var P = mapaPosicoesCeu(lugar, data);
  var H = MAPA.orientar ? mapaRumoAtual() : null;
  mapaInfoCeu(P, lugar, data);
  if (typeof CEU3D !== 'undefined') {
    CEU3D.montar(caixa).then(function (ok) {
      if (ok) CEU3D.atualizar(lugar, data, H);
      else mapaDesenharCeuSvg(caixa, lugar, data, P, H);
    });
    return;
  }
  mapaDesenharCeuSvg(caixa, lugar, data, P, H);
}

function mapaDesenharCeuSvg(caixa, lugar, data, P, H) {
  var rot = H == null ? 0 : H, R = 100;
  function pt(alt, az, raio) {
    var r = raio != null ? raio : (90 - alt) / 90 * R;
    var a = mapaNorm(az - rot) * MAPA_RAD;
    return [r * Math.sin(a), -r * Math.cos(a)];
  }
  var s = '<svg viewBox="-118 -118 236 236" role="img" aria-label="Céu noturno">' +
    '<circle r="100" fill="#0b1a2e" stroke="currentColor" stroke-width="2"/>' +
    '<circle r="' + (60 / 90 * R) + '" fill="none" stroke="#9fc3ff" stroke-opacity="0.25"/>' +
    '<circle r="' + (30 / 90 * R) + '" fill="none" stroke="#9fc3ff" stroke-opacity="0.25"/>';
  [['N', 0], ['E', 90], ['S', 180], ['O', 270]].forEach(function (l) {
    var p = pt(0, l[1], R + 9);
    s += '<text x="' + p[0] + '" y="' + (p[1] + 3) + '" text-anchor="middle" font-size="9" fill="currentColor">' + l[0] + '</text>';
  });
  MAPA_CONSTELACOES.forEach(function (c) {
    c.pares.forEach(function (par) {
      if (par.length < 2) return;
      var A = P[par[0]], B = P[par[1]];
      if (A.alt > 0 && B.alt > 0) {
        var p1 = pt(A.alt, A.az), p2 = pt(B.alt, B.az);
        s += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#9fc3ff" stroke-opacity="0.7"/>';
      }
    });
  });
  Object.keys(MAPA_ESTRELAS).forEach(function (k) {
    var e = MAPA_ESTRELAS[k], q = P[k];
    if (q.alt <= 0) return;
    var p = pt(q.alt, q.az);
    var r = Math.max(1.2, 3.4 - 0.6 * e.m);
    s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '" fill="' + (k === 'polar' ? '#ffd166' : '#ffffff') + '"/>';
    if (e.m <= 2.2) s += '<text x="' + (p[0] + r + 1) + '" y="' + (p[1] + 1.5) + '" font-size="5" fill="#cfe2ff">' + e.n + '</text>';
  });
  MAPA_CONSTELACOES.forEach(function (c) {
    var xs = [], ys = [];
    c.pares.forEach(function (par) {
      par.forEach(function (k) { if (P[k].alt > 0) { var p = pt(P[k].alt, P[k].az); xs.push(p[0]); ys.push(p[1]); } });
    });
    if (xs.length) {
      var mx = xs.reduce(function (a, b) { return a + b; }) / xs.length, my = ys.reduce(function (a, b) { return a + b; }) / ys.length;
      s += '<text x="' + mx + '" y="' + (my - 6) + '" text-anchor="middle" font-size="6" font-weight="700" fill="#ffd166">' + c.nome + '</text>';
    }
  });
  s += '</svg>';
  caixa.innerHTML = s;
}

function mapaInfoCeu(P, lugar, data) {
  var pol = P.polar;
  var nota = document.getElementById('ceu-lugar');
  if (nota) nota.textContent = (lugar.origem === 'predefinido' ? 'Sem posição: a usar Lisboa. ' : '') + 'Lat ' + lugar.lat.toFixed(4) + ', lon ' + lugar.lon.toFixed(4) + ' · ' + data.toLocaleString('pt-PT');
  var orient = document.getElementById('ceu-orientacao');
  if (orient) {
    var linhas = [];
    if (pol.alt > 0) {
      linhas.push('<p><strong>Norte:</strong> a Estrela Polar está a azimute ~' + Math.round(pol.az) + '° (norte) e altitude ~' + Math.round(pol.alt) + '°. A altitude da Polar é quase igual à sua latitude (' + lugar.lat.toFixed(1) + '°).</p>');
    } else {
      linhas.push('<p><strong>Norte:</strong> a Estrela Polar está abaixo do horizonte agora. Use a Ursa Maior: prolongue Dubhe–Merak cerca de cinco vezes.</p>');
    }
    linhas.push('<p class="note">Oeste e leste: o Sol nasce a leste e põe-se a oeste. À noite, a Ursa Maior roda à volta da Polar: a Ursa Maior e Cassiopeia dão a direção do norte.</p>');
    orient.innerHTML = linhas.join('');
  }
  var lista = document.getElementById('ceu-constelacoes');
  if (lista) {
    var vis = MAPA_CONSTELACOES.filter(function (c) {
      return c.pares.some(function (par) { return par.some(function (k) { return P[k].alt > 0; }); });
    });
    lista.innerHTML = vis.length
      ? vis.map(function (c) { return '<div class="mapa-ponto"><span><strong>' + escAttr(c.nome) + '</strong><br><span class="note">' + escAttr(c.dica) + '</span></span></div>'; }).join('')
      : '<p class="note">Nenhuma das constelações da lista está acima do horizonte neste momento.</p>';
  }
}

/* ---------- Mapa (MapLibre + PMTiles offline; raster OpenStreetMap se não houver ficheiro) ---------- */
var MAPA_PMTILES = '../arquivos/europa.pmtiles';

function mapaCarregarScript(src) {
  return new Promise(function (ok, erro) {
    var s = document.createElement('script');
    s.src = src;
    s.onload = ok;
    s.onerror = function () { erro(new Error('falta ' + src)); };
    document.head.appendChild(s);
  });
}

/* Carrega o MapLibre (módulo) e o PMTiles (global), uma vez */
function mapaCarregarMotor() {
  if (MAPA.motorP) return MAPA.motorP;
  var css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'vendor/maplibre/maplibre-gl.css';
  document.head.appendChild(css);
  MAPA.motorP = Promise.all([
    import(new URL('vendor/maplibre/maplibre-gl.js', document.baseURI).href),
    mapaCarregarScript('vendor/pmtiles/pmtiles.js')
  ]).then(function (r) {
    var ml = r[0].default || r[0];
    if (!MAPA.protocolo) {
      MAPA.protocolo = new pmtiles.Protocol();
      ml.addProtocol('pmtiles', MAPA.protocolo.tile);
      ml.addProtocol('glifo', mapaTrataGlifo);
    }
    return ml;
  });
  return MAPA.motorP;
}

/* Existe o ficheiro offline? Pede só o início (Range), e corta a transferência logo */
function mapaTemPmtiles() {
  var url = new URL(MAPA_PMTILES, document.baseURI).href;
  return fetch(url, { headers: { Range: 'bytes=0-127' }, cache: 'no-store' }).then(function (r) {
    var ok = r.status === 206;
    if (r.body && r.body.cancel) r.body.cancel();
    return ok ? url : null;
  }).catch(function () { return null; });
}

/* Glifos offline: vendor/mapa/glifos.json tem cada intervalo em gzip, em base64 (um só ficheiro para o ZIP).
   O protocolo glifo:// devolve o intervalo descomprimido ao MapLibre. */
var MAPA_GLIFOS = null;
function mapaGlifos() {
  if (!MAPA_GLIFOS) MAPA_GLIFOS = fetch('vendor/mapa/glifos.json').then(function (r) { return r.json(); });
  return MAPA_GLIFOS;
}
function mapaTrataGlifo(params) {
  var intervalo = String(params.url).split('/').pop().replace(/\.pbf$/, '');
  return mapaGlifos().then(function (g) {
    var b64 = g[intervalo];
    if (!b64) throw new Error('glifo em falta ' + intervalo);
    var bin = Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); });
    var descomprimido = new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(descomprimido).arrayBuffer();
  }).then(function (buf) { return { data: buf }; });
}

/* Os nomes de fonte do estilo Noto Sans passam a NotoSans */
function mapaFontes(v) {
  if (typeof v === 'string') return v.indexOf('Noto Sans') === 0 ? 'NotoSans' : v;
  if (Array.isArray(v)) return v.map(mapaFontes);
  return v;
}
function mapaLimpaEstilo(o) {
  if (Array.isArray(o)) { o.forEach(mapaLimpaEstilo); return; }
  if (!o || typeof o !== 'object') return;
  delete o['icon-image']; /* sem sprites offline: as etiquetas ficam, os ícones não */
  Object.keys(o).forEach(function (k) {
    if (k === 'text-font') o[k] = mapaFontes(o[k]);
    else mapaLimpaEstilo(o[k]);
  });
}

function mapaEstiloVetorial(urlPm) {
  return fetch('vendor/mapa/estilo-claro-pt.json').then(function (r) { return r.json(); }).then(function (s) {
    delete s.sprite;
    s.glyphs = 'glifo://{fontstack}/{range}.pbf';
    s.sources.protomaps.url = 'pmtiles://' + urlPm;
    mapaLimpaEstilo(s.layers);
    return s;
  });
}

function mapaEstiloRaster() {
  return {
    version: 8,
    sources: { osm: { type: 'raster', tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], tileSize: 256, maxzoom: 19, attribution: '© OpenStreetMap' } },
    layers: [{ id: 'osm', type: 'raster', source: 'osm' }]
  };
}

function mapaNotaMapa(t) { var n = document.getElementById('mapa-nota-tiles'); if (n) n.textContent = t || ''; }

function mapaCriarMapa(ml, estilo, fonte) {
  var el = document.getElementById('mapa-leaflet');
  if (!el) return;
  if (MAPA.mapa) { try { MAPA.mapa.remove(); } catch (e) {} MAPA.mapa = null; }
  var centro = MAPA.pos ? [MAPA.pos.lon, MAPA.pos.lat] : [-8.0, 39.5];
  var m = new ml.Map({ container: 'mapa-leaflet', style: estilo, center: centro, zoom: MAPA.pos ? 13 : 5, attributionControl: { compact: true } });
  m.addControl(new ml.NavigationControl({ showCompass: false }), 'top-right');
  m.on('click', function (e) {
    var la = document.getElementById('mapa-lat'), lo = document.getElementById('mapa-lon');
    if (la) la.value = e.lngLat.lat.toFixed(5);
    if (lo) lo.value = e.lngLat.lng.toFixed(5);
    mapaMensagem('Coordenadas preenchidas a partir do toque no mapa. Carregue em «Mostrar no mapa» ou «Usar como alvo».', 'nota');
  });
  m.on('error', function (e) {
    if (fonte === 'raster' && e && e.sourceId === 'osm') mapaNotaMapa('Sem ficheiro offline e sem internet, o mapa não carrega. A bússola, as coordenadas e o céu continuam a funcionar.');
  });
  MAPA.ml = ml;
  MAPA.mapa = m;
  MAPA.fonte = fonte;
  mapaNotaMapa(fonte === 'vetorial' ? 'Mapa offline (PMTiles).' : 'Sem ficheiro offline (arquivos/europa.pmtiles): a usar o OpenStreetMap, que precisa de internet.');
  mapaDesenharMarcadores();
}

function mapaDesenharMarcadores() {
  if (!MAPA.mapa || !MAPA.ml) return;
  var ml = MAPA.ml;
  (MAPA.marcadores || []).forEach(function (m) { m.remove(); });
  MAPA.marcadores = [];
  function marca(lat, lon, cor, nome) {
    var m = new ml.Marker({ color: cor })
      .setLngLat([lon, lat])
      .setPopup(new ml.Popup({ offset: 14 }).setText(nome))
      .addTo(MAPA.mapa);
    MAPA.marcadores.push(m);
  }
  mapaTodosPontos().forEach(function (p) { marca(p.lat, p.lon, p.origem === 'meu' ? '#f39c12' : '#2ecc71', p.nome); });
  if (MAPA.pos) marca(MAPA.pos.lat, MAPA.pos.lon, '#1a5fb4', 'Você está aqui');
  if (MAPA.alvo) marca(MAPA.alvo.lat, MAPA.alvo.lon, '#c0392b', 'Alvo: ' + MAPA.alvo.nome);
}

function mapaEstadoPos() {
  navAtualizarVivo();
  var e = document.getElementById('mapa-estado');
  if (!e) return;
  if (!MAPA.pos) { e.textContent = 'Sem posição. Use o GPS ou escreva as coordenadas.'; return; }
  var origem = { gps: 'GPS', manual: 'coordenadas escritas', guardada: 'última posição guardada' }[MAPA.pos.origem] || MAPA.pos.origem;
  e.textContent = 'Posição: ' + MAPA.pos.lat.toFixed(5) + ', ' + MAPA.pos.lon.toFixed(5) + (MAPA.pos.acc ? ' (± ' + Math.round(MAPA.pos.acc) + ' m)' : '') + ' · ' + origem + '.' +
    (MAPA.alvo ? ' Alvo: ' + MAPA.alvo.nome + '.' : '');
}

function mapaMensagem(t, tipo) {
  var m = document.getElementById('mapa-msg');
  if (m) m.innerHTML = t ? '<p class="' + (tipo === 'erro' ? 'warn' : 'note') + '" role="status"><strong>' + escAttr(t) + '</strong></p>' : '';
}

function mapaDefinirPos(lat, lon, origem, acc) {
  MAPA.pos = { lat: lat, lon: lon, origem: origem, acc: acc || 0, data: new Date().toISOString() };
  mapaGravar(MAPA_CHAVE_POS, MAPA.pos);
  mapaEstadoPos();
  if (MAPA.mapa) { MAPA.mapa.easeTo({ center: [lon, lat], zoom: Math.max(MAPA.mapa.getZoom(), 13) }); }
  mapaDesenharMarcadores();
  mapaDesenharBussola();
  if (MAPA.aba === 'ceu') mapaDesenharCeu();
}

function mapaGps() {
  if (!navigator.geolocation) { mapaMensagem('Este aparelho não tem localização.', 'erro'); return; }
  mapaMensagem('A obter a posição…', 'nota');
  navigator.geolocation.getCurrentPosition(function (p) {
    mapaMensagem('Posição obtida pelo GPS.', 'nota');
    mapaDefinirPos(p.coords.latitude, p.coords.longitude, 'gps', p.coords.accuracy);
  }, function (err) {
    mapaMensagem('Não consegui a posição (' + (err.code === 1 ? 'permissão negada' : 'sem sinal ou tempo esgotado') + ').', 'erro');
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
}

function mapaLerCoords() {
  var lat = mapaNumero((document.getElementById('mapa-lat') || {}).value);
  var lon = mapaNumero((document.getElementById('mapa-lon') || {}).value);
  if (!mapaCoordValida(lat, lon)) { mapaMensagem('Coordenadas inválidas. Latitude entre -90 e 90, longitude entre -180 e 180. Ex.: 38.7223 e -9.1393.', 'erro'); return null; }
  return { lat: lat, lon: lon };
}

function mapaCoordsPosicao() {
  var c = mapaLerCoords(); if (!c) return;
  mapaDefinirPos(c.lat, c.lon, 'manual', 0);
  mapaMensagem('Posição definida pelas coordenadas.', 'nota');
}

function mapaCoordsAlvo() {
  var c = mapaLerCoords(); if (!c) return;
  MAPA.alvo = { nome: 'alvo ' + c.lat.toFixed(4) + ', ' + c.lon.toFixed(4), lat: c.lat, lon: c.lon };
  mapaDesenharMarcadores();
  mapaEstadoPos();
  mapaDesenharBussola();
  mapaMensagem('Alvo definido. Veja o rumo na Bússola.', 'nota');
}

function mapaDefinirAlvo(chave) {
  var p = mapaPontoPorChave(chave); if (!p) return;
  MAPA.alvo = { id: p.origem === 'meu' ? p.id : null, nome: p.nome, lat: p.lat, lon: p.lon };
  mapaDesenharMarcadores();
  mapaEstadoPos();
  mapaDesenharBussola();
  mapaMensagem('Alvo: ' + p.nome + '.', 'nota');
}

function mapaVerPonto(chave) {
  var p = mapaPontoPorChave(chave); if (!p) return;
  if (MAPA.mapa) { MAPA.mapa.jumpTo({ center: [p.lon, p.lat], zoom: 15 }); }
  mapaMostrarAba('mapa');
}

/* Todos os pontos: os guardados aqui (editáveis) e os do ficheiro arquivos/pontos.json (só leitura). */
function mapaTodosPontos() {
  return MAPA.meus.map(function (p) { return Object.assign({}, p, { origem: 'meu' }); })
    .concat(MAPA.pontos.map(function (p, i) { return Object.assign({}, p, { origem: 'arquivo', key: 'arq-' + i }); }));
}
function mapaChavePonto(p) { return p.origem === 'meu' ? p.id : p.key; }

/* Os 3 pontos mais próximos de um ponto, com distância e rumo */
function mapaMaisProximos(p, todos, n) {
  return todos.filter(function (q) { return mapaChavePonto(q) !== mapaChavePonto(p); })
    .map(function (q) { return { ponto: q, km: mapaKm(p.lat, p.lon, q.lat, q.lon), rumo: mapaRumo(p.lat, p.lon, q.lat, q.lon) }; })
    .sort(function (a, b) { return a.km - b.km; })
    .slice(0, n || 3);
}

function mapaLerMeus() {
  var v = mapaLerCache(MAPA_CHAVE_MEUS);
  if (!Array.isArray(v)) return [];
  return v.filter(function (p) { return p && p.id && p.nome && mapaCoordValida(Number(p.lat), Number(p.lon)); })
    .map(function (p) { return { id: String(p.id), nome: String(p.nome), lat: Number(p.lat), lon: Number(p.lon), data: p.data || '' }; });
}

function mapaGuardarMeus() { mapaGravarCache(MAPA_CHAVE_MEUS, MAPA.meus); }

function mapaGuardarPonto(origem) {
  var nomeCampo = document.getElementById('poi-nome');
  var nome = nomeCampo ? nomeCampo.value.trim() : '';
  if (!nome) { mapaMensagem('Escreva um nome para o ponto (ex.: Nascente, Abrigo do rio).', 'erro'); return; }
  if (nome.length > 60) { mapaMensagem('Nome demasiado longo (máximo 60 caracteres).', 'erro'); return; }
  var c;
  if (origem === 'pos') {
    if (!MAPA.pos) { mapaMensagem('Não tem posição. Use o GPS ou escreva as coordenadas antes.', 'erro'); return; }
    c = { lat: MAPA.pos.lat, lon: MAPA.pos.lon };
  } else {
    c = mapaLerCoords(); if (!c) return;
  }
  MAPA.meus.push({ id: 'p-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), nome: nome, lat: c.lat, lon: c.lon, tipo: '', nota: '', data: new Date().toISOString() });
  mapaGuardarMeus();
  if (nomeCampo) nomeCampo.value = '';
  mapaMensagem('Ponto «' + nome + '» guardado.', 'nota');
  mapaCarregarPontos();
}

function mapaApagarPonto(id) {
  MAPA.meus = MAPA.meus.filter(function (p) { return p.id !== id; });
  mapaGuardarMeus();
  var pend = mapaPendentes();
  if (pend.apagar.indexOf(id) < 0) pend.apagar.push(id);
  mapaGravarCache(MAPA_CHAVE_PENDENTES, pend);
  if (MAPA.alvo && MAPA.alvo.id === id) MAPA.alvo = null;
  mapaMensagem('Ponto apagado.', 'nota');
  mapaCarregarPontos().then(mapaDesenharBussola);
}

function mapaDesenharPontos() {
  var caixa = document.getElementById('mapa-pontos');
  if (!caixa) return;
  var todos = mapaTodosPontos();
  var ideias = todos.length
    ? todos.map(function (p, i) {
        var chave = mapaChavePonto(p);
        var botaoApagar = p.origem === 'meu' ? ' <button type="button" class="chip" data-mapa-apagar="' + escAttr(chave) + '">Apagar</button>' : '';
        var prox = mapaMaisProximos(p, todos, 3);
        var distTxt = prox.length
          ? '<div class="note">Mais próximos: ' + prox.map(function (x) {
              return escAttr(x.ponto.nome) + ' ' + mapaDist(x.km) + ' (rumo ' + Math.round(x.rumo) + '°)';
            }).join(' · ') + '</div>'
          : '<div class="note">Só há um ponto: ainda não há distâncias.</div>';
        var origemTxt = p.origem === 'meu' ? 'guardado aqui' : 'do ficheiro';
        return '<div class="mapa-ponto"><span><strong>' + escAttr(p.nome) + '</strong> <span class="note">· ' + origemTxt + '</span>' +
          (p.tipo ? ' · ' + escAttr(p.tipo) : '') +
          '<br><span class="note">' + p.lat.toFixed(5) + ', ' + p.lon.toFixed(5) + (p.nota ? ' — ' + escAttr(p.nota) : '') + '</span>' +
          distTxt + '</span>' +
          '<span><button type="button" class="chip" data-mapa-ver="' + escAttr(chave) + '">Ver</button> ' +
          '<button type="button" class="chip" data-mapa-alvo="' + escAttr(chave) + '">Alvo</button>' + botaoApagar + '</span></div>';
      }).join('')
    : '<p class="note">Ainda sem pontos. Guarde um acima, ou crie o ficheiro «arquivos/pontos.json» na pasta do guia.</p>';
  caixa.innerHTML = ideias;
  mapaDesenharMarcadores();
  if (document.getElementById('nav-lista')) { navDesenharSelecao(); navDesenharLista(); }
}

function mapaPontoPorChave(chave) {
  var lista = mapaTodosPontos();
  for (var i = 0; i < lista.length; i++) if (mapaChavePonto(lista[i]) === chave) return lista[i];
  return null;
}

/* Fila dos pontos apagados aqui e ainda não confirmados pela base */
function mapaPendentes() {
  var p = mapaLerCache(MAPA_CHAVE_PENDENTES);
  return { apagar: Array.isArray(p && p.apagar) ? p.apagar.slice() : [] };
}

function mapaNormalizaPonto(p) {
  return { id: String(p.id), nome: String(p.nome), lat: Number(p.lat), lon: Number(p.lon),
    tipo: p.tipo ? String(p.tipo) : '', nota: p.nota ? String(p.nota) : '', data: p.data || p.criado_em || '' };
}

/* Pedido à API de pontos. Sem corpo, lê a lista; com corpo, envia um lote. Falha se não houver base (ex.: sem PHP). */
function mapaApiPontos(corpo) {
  var pedido = corpo
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo), cache: 'no-store' }
    : { cache: 'no-store' };
  return fetch(corpo ? 'api.php' : 'api.php?pontos=1', pedido).then(function (r) {
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
}

/* Sincroniza com a base. Devolve { manual, ficheiro }, ou lança erro se não houver base.
   Pontos que existem só neste aparelho (criados sem ligação, ou vindos da versão anterior) são enviados.
   Pontos apagados aqui são retirados da base. Os do ficheiro arquivos/pontos.json não são editáveis. */
function mapaSincronizarPontos() {
  return mapaApiPontos(null).then(function (j) {
    var lista = Array.isArray(j.pontos) ? j.pontos : [];
    var pend = mapaPendentes();
    var naBase = {};
    lista.forEach(function (p) { naBase[p.id] = true; });
    var envio = (mapaLerCache(MAPA_CHAVE_MEUS) || []).filter(function (p) {
      return p && p.id && p.nome && mapaCoordValida(Number(p.lat), Number(p.lon)) && !naBase[p.id] && pend.apagar.indexOf(p.id) < 0;
    });
    var apagar = pend.apagar;
    var montar = function () {
      return {
        manual: lista.filter(function (p) { return p.origem === 'manual' && apagar.indexOf(p.id) < 0; })
          .map(mapaNormalizaPonto).concat(envio.map(mapaNormalizaPonto)),
        ficheiro: lista.filter(function (p) { return p.origem === 'ficheiro'; })
          .map(function (p) { return { nome: String(p.nome), lat: Number(p.lat), lon: Number(p.lon), tipo: p.tipo ? String(p.tipo) : '', nota: p.nota ? String(p.nota) : '' }; })
      };
    };
    if (!envio.length && !apagar.length) return montar();
    return mapaApiPontos({ pontos: { guardar: envio, apagar: apagar } }).then(function () {
      var atual = mapaPendentes();
      mapaGravarCache(MAPA_CHAVE_PENDENTES, { apagar: atual.apagar.filter(function (id) { return apagar.indexOf(id) < 0; }) });
      return montar();
    });
  });
}

function mapaCarregarPontos() {
  return mapaSincronizarPontos().catch(function () { return null; }).then(function (base) {
    if (base) {
      MAPA.meus = base.manual;
      MAPA.pontos = base.ficheiro;
      mapaGravarCache(MAPA_CHAVE_MEUS, MAPA.meus);
      return;
    }
    // Sem base (guia sem PHP, por exemplo no artefacto): cópia deste aparelho e o ficheiro, como antes
    MAPA.meus = mapaLerMeus();
    return fetch('../arquivos/pontos.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('sem ficheiro'); return r.json(); })
      .then(function (d) {
        var lista = Array.isArray(d) ? d : (d && d.pontos) || [];
        MAPA.pontos = lista.filter(function (p) { return p && mapaCoordValida(Number(p.lat), Number(p.lon)) && p.nome; })
          .map(function (p) { return { nome: String(p.nome), lat: Number(p.lat), lon: Number(p.lon), tipo: p.tipo ? String(p.tipo) : '', nota: p.nota ? String(p.nota) : '' }; });
      })
      .catch(function () { MAPA.pontos = []; });
  }).then(mapaDesenharPontos);
}

/* ---------- Navegação: trajeto entre pontos guardados ---------- */
function navPontoDe(valor) {
  if (valor === 'pos') return MAPA.pos ? { nome: 'a minha posição', lat: MAPA.pos.lat, lon: MAPA.pos.lon } : null;
  return valor ? mapaPontoPorChave(valor) : null;
}

function navAbrir() {
  navDesenharSelecao(); navDesenharModos(); navDesenharLista(); navDesenharResultado(); navAtualizarVivo();
}

function navDesenharSelecao() {
  var o = document.getElementById('nav-origem'), d = document.getElementById('nav-destino');
  if (!o || !d) return;
  var pontos = mapaTodosPontos().map(function (p) { return { k: mapaChavePonto(p), nome: p.nome }; });
  var opcoes = function (sel, comPos) {
    return (comPos ? '<option value="pos"' + (sel === 'pos' ? ' selected' : '') + '>Minha posição (GPS)</option>' : '') +
      pontos.map(function (x) { return '<option value="' + escAttr(x.k) + '"' + (sel === x.k ? ' selected' : '') + '>' + escAttr(x.nome) + '</option>'; }).join('');
  };
  o.innerHTML = opcoes(MAPA.nav.origem, true);
  d.innerHTML = '<option value="">Escolha um ponto</option>' + opcoes(MAPA.nav.destino, false);
}

function navDesenharModos() {
  document.querySelectorAll('[data-nav-modo]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-nav-modo') === MAPA.nav.modo ? 'true' : 'false');
  });
}

function navDesenharLista() {
  var caixa = document.getElementById('nav-lista'); if (!caixa) return;
  var pos = MAPA.pos;
  var linhas = mapaTodosPontos().map(function (p) {
    return { p: p, km: pos ? mapaKm(pos.lat, pos.lon, p.lat, p.lon) : null, rumo: pos ? mapaRumo(pos.lat, pos.lon, p.lat, p.lon) : null };
  });
  if (pos) linhas.sort(function (a, b) { return a.km - b.km; });
  var ordem = document.getElementById('nav-ordem');
  if (ordem) ordem.textContent = pos ? 'Ordenados pela distância em linha reta a partir da sua posição.' : 'Sem posição: lista por ordem de gravação. Use o GPS para ordenar por distância.';
  caixa.innerHTML = linhas.length ? linhas.map(function (x) {
    var k = mapaChavePonto(x.p);
    var info = x.km == null ? '' : mapaDist(x.km) + ' · rumo ' + Math.round(x.rumo) + '° · ';
    return '<div class="mapa-ponto"><span><strong>' + escAttr(x.p.nome) + '</strong><br><span class="note">' + info +
      (x.p.origem === 'meu' ? 'guardado' : 'do ficheiro') + '</span></span>' +
      '<span><button type="button" class="chip" data-nav-usar="origem" data-nav-chave="' + escAttr(k) + '">Partir daqui</button> ' +
      '<button type="button" class="chip" data-nav-usar="destino" data-nav-chave="' + escAttr(k) + '">Ir para aqui</button></span></div>';
  }).join('') : '<p class="note">Ainda sem pontos. Guarde um na aba Mapa.</p>';
}

function navDesenharResultado() {
  var caixa = document.getElementById('nav-resultado'); if (!caixa) return;
  var r = MAPA.nav.resultado;
  if (!r) {
    caixa.innerHTML = MAPA.nav.erro ? '<p class="warn"><strong>' + escAttr(MAPA.nav.erro) + '</strong></p>' : '';
    return;
  }
  var modo = ROTAS.modos[MAPA.nav.modo].nome;
  var estimativa = r.fonte !== 'valhalla';
  var metricas = [
    ['Distância', mapaDist(r.km)],
    ['Tempo estimado', rotaTempo(r.segundos)],
    ['Velocidade média', rotaVelocidade(r.km, r.segundos) + ' km/h'],
    ['Passos', r.passos.length ? String(r.passos.length) : '—']
  ];
  caixa.innerHTML =
    '<h3>' + escAttr(MAPA.nav.origemNome) + ' → ' + escAttr(MAPA.nav.destinoNome) + '</h3>' +
    '<p class="note">' + escAttr(modo) + ' · ' + (estimativa
      ? 'ESTIMATIVA em linha reta: não segue estradas nem caminhos.'
      : 'trajeto pela rede de estradas e caminhos (OpenStreetMap).') + '</p>' +
    (r.erro ? '<p class="note">' + escAttr(r.erro) + '</p>' : '') +
    '<div class="cells">' + metricas.map(function (m) {
      return '<div class="cell"><div class="cell-num" style="font-size:30px">' + escAttr(m[1]) + '</div><div class="cell-unit">' + escAttr(m[0]) + '</div></div>';
    }).join('') + '</div>' +
    '<p class="note" id="nav-vivo"></p>' +
    (r.passos.length ? '<h4>Passos</h4>' + r.passos.map(function (s, i) {
      return '<div class="mapa-ponto"><span>' + (i + 1) + '. ' + escAttr(s.texto) + '</span><span class="note">' + mapaDist(s.km) + ' · ' + rotaTempo(s.segundos) + '</span></div>';
    }).join('') : '') +
    '<div class="mapa-linha"><button type="button" class="chip" data-nav-limpar>Limpar trajeto</button></div>';
  navAtualizarVivo();
}

/* Linha de estado: quanto falta em linha reta e para que rumo, com a posição atual */
function navAtualizarVivo() {
  var el = document.getElementById('nav-vivo');
  var d = MAPA.nav.destinoPonto;
  if (!el || !d) return;
  if (!MAPA.pos) { el.textContent = 'Sem posição: ative o GPS para ver quanto falta.'; return; }
  var km = mapaKm(MAPA.pos.lat, MAPA.pos.lon, d.lat, d.lon), b = mapaRumo(MAPA.pos.lat, MAPA.pos.lon, d.lat, d.lon);
  el.textContent = 'Agora: faltam ' + mapaDist(km) + ' em linha reta, rumo ' + Math.round(b) + '° (' + mapaCardeal(b) + ').';
}

function navCalcular() {
  var o = navPontoDe(MAPA.nav.origem), d = navPontoDe(MAPA.nav.destino);
  if (!o) { navErro(MAPA.nav.origem === 'pos' ? 'Não tem posição. Use o GPS ou escolha outra origem.' : 'Escolha a origem.'); return; }
  if (!d) { navErro('Escolha um destino.'); return; }
  if (o.lat === d.lat && o.lon === d.lon) { navErro('Origem e destino são o mesmo sítio.'); return; }
  var id = ++MAPA.nav.pedido;
  MAPA.nav.erro = ''; MAPA.nav.resultado = null;
  MAPA.nav.origemNome = o.nome; MAPA.nav.destinoNome = d.nome; MAPA.nav.destinoPonto = d;
  mapaDesenharRota([]);
  navDesenharResultado();
  var caixa = document.getElementById('nav-resultado');
  if (caixa) caixa.insertAdjacentHTML('afterbegin', '<p class="note">A calcular o trajeto…</p>');
  rotaCalcular(o, d, MAPA.nav.modo).then(function (r) {
    if (id !== MAPA.nav.pedido) return;   // um pedido mais recente já ganhou
    MAPA.nav.resultado = r;
    mapaDesenharRota(r.trajeto);
    navDesenharResultado();
  });
}

function navErro(texto) { MAPA.nav.erro = texto; MAPA.nav.resultado = null; mapaDesenharRota([]); navDesenharResultado(); }

function navLimpar() {
  MAPA.nav.resultado = null; MAPA.nav.erro = ''; MAPA.nav.destinoPonto = null;
  mapaDesenharRota([]); navDesenharResultado();
}

/* Desenha o trajeto no mapa (camada «rota»). Coordenadas [lon, lat]. Lista vazia limpa a linha. */
function mapaDesenharRota(coords) {
  var m = MAPA.mapa;
  if (!m || !m.getSource) return;
  if (!m.isStyleLoaded()) { m.once('load', function () { mapaDesenharRota(coords); }); return; }
  var dados = { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords || [] } };
  if (m.getSource('rota')) { m.getSource('rota').setData(dados); return; }
  m.addSource('rota', { type: 'geojson', data: dados });
  m.addLayer({ id: 'rota-linha', type: 'line', source: 'rota',
    layout: { 'line-cap': 'round', 'line-join': 'round' },
    paint: { 'line-color': '#1a5fb4', 'line-width': 5, 'line-opacity': 0.85 } });
}

/* ---------- Página ---------- */
function renderMapa() {
  document.title = 'Mapa · Manual';
  setCrumbs([{ text: 'Apps' }, { text: 'Mapa' }]);
  var agora = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  return '<p class="eyebrow">Apps</p><h1>Mapa</h1>' +
    '<p class="lede">Mapa, coordenadas, bússola e céu noturno. Bússola, coordenadas e céu funcionam sem internet. O mapa precisa de tiles do OpenStreetMap.</p>' +
    '<div class="mapa-tabs" role="tablist" aria-label="Secções do Mapa">' +
      '<button type="button" role="tab" data-mapa-tab="mapa" aria-selected="true">Mapa</button>' +
      '      <button type="button" role="tab" data-mapa-tab="navegar" aria-selected="false">Navegação</button>' +
      '<button type="button" role="tab" data-mapa-tab="bussola" aria-selected="false">Bússola</button>' +
      '<button type="button" role="tab" data-mapa-tab="ceu" aria-selected="false">Céu noturno</button>' +
    '</div>' +
    '<section id="mapa-p-mapa" role="tabpanel">' +
      '<div id="mapa-leaflet" aria-label="Mapa"></div>' +
      '<p class="note" id="mapa-nota-tiles"></p>' +
      '<div class="mapa-linha"><button type="button" class="chip" data-mapa-gps>Usar a minha posição (GPS)</button></div>' +
      '<div class="mapa-linha">' +
        '<input id="mapa-lat" class="search" inputmode="decimal" placeholder="Latitude, ex.: 38.7223" autocomplete="off">' +
        '<input id="mapa-lon" class="search" inputmode="decimal" placeholder="Longitude, ex.: -9.1393" autocomplete="off">' +
      '</div>' +
      '<div class="mapa-linha"><button type="button" class="chip" data-mapa-coords="posicao">Mostrar no mapa</button> <button type="button" class="chip" data-mapa-coords="alvo">Usar como alvo</button></div>' +
      '<p class="note" id="mapa-estado"></p>' +
      '<div id="mapa-msg" aria-live="polite"></div>' +
      '<h3>Pontos de interesse</h3>' +
      '<p class="note">Guarde um ponto a partir das coordenadas acima ou da sua posição atual. Os pontos ficam neste aparelho.</p>' +
      '<div class="mapa-linha"><input id="poi-nome" class="search" placeholder="Nome do ponto, ex.: Nascente" maxlength="60" autocomplete="off"></div>' +
      '<div class="mapa-linha"><button type="button" class="chip" data-mapa-poi="coords">Guardar a partir das coordenadas</button> <button type="button" class="chip" data-mapa-poi="pos">Guardar a minha posição</button></div>' +
      '<h3>Pontos e distâncias</h3><p class="note">Para cada ponto, os 3 mais próximos e a distância em linha reta.</p>' +
      '<div id="mapa-pontos"></div>' +
    '</section>' +
    '<section id="mapa-p-navegar" role="tabpanel" style="display:none">' +
      '<p class="note">Escolha a origem, o destino e o modo. Com ligação, o trajeto vem do OpenStreetMap. Sem ligação, aparece uma estimativa em linha reta.</p>' +
      '<div class="mapa-linha"><button type="button" class="chip" data-nav-modo="a_pe" aria-pressed="true">A pé</button> <button type="button" class="chip" data-nav-modo="carro" aria-pressed="false">De carro</button></div>' +
      '<div class="mapa-linha"><label class="note" style="flex:1 1 140px">Origem<select id="nav-origem" class="search"></select></label>' +
      '<label class="note" style="flex:1 1 140px">Destino<select id="nav-destino" class="search"></select></label></div>' +
      '<div class="mapa-linha"><button type="button" class="chip" data-nav-calcular>Calcular trajeto</button></div>' +
      '<div id="nav-resultado" aria-live="polite"></div>' +
      '<h3>Pontos guardados</h3><p class="note" id="nav-ordem"></p><div id="nav-lista"></div>' +
    '</section>' +
    '<section id="mapa-p-bussola" role="tabpanel" style="display:none">' +
      '<div id="mapa-bussola">' + mapaSvgBussola() + '</div>' +
      '<p class="lede" id="bussola-num" aria-live="polite"></p>' +
      '<p class="note" id="bussola-alvo"></p>' +
      '<p class="note" id="bussola-sensor"></p>' +
      '<div class="controles"><button type="button" class="chip" data-mapa-sensor>Ativar bússola</button> <button type="button" class="chip" data-mapa-sensor-off>Voltar ao sensor</button></div>' +
      '<h3>Calibração</h3>' +
      '<p class="note">Aponte o topo do telemóvel para um rumo verdadeiro conhecido e carregue no botão. A calibração fica guardada neste aparelho.</p>' +
      '<div class="controles"><button type="button" class="chip" data-mapa-calibrar="polaris">Calibrar pela Estrela Polar</button> <button type="button" class="chip" data-mapa-calibrar="alvo">Calibrar com o alvo</button> <button type="button" class="chip" data-mapa-repor>Repor</button></div>' +
      '<p class="note" id="mapa-cal-info"></p>' +
      '<div class="mapa-linha"><input id="mapa-decl" class="search" inputmode="decimal" placeholder="Declinação magnética (graus, + para Este)" autocomplete="off"> <button type="button" class="chip" data-mapa-decl>Guardar declinação</button></div>' +
      '<label class="note" for="mapa-ajuste">Ajuste manual (graus)</label><input id="mapa-ajuste" type="range" min="-180" max="180" step="1" value="0" data-mapa-ajuste style="width:100%">' +
      '<p class="note">Segure o telemóvel plano, como uma bússola. Sem sensor, arraste a rosa para girar.</p>' +
      '<div id="mapa-msg-bussola" aria-live="polite"></div>' +
    '</section>' +
    '<section id="mapa-p-ceu" role="tabpanel" style="display:none">' +
      '<p class="note" id="ceu-lugar"></p>' +
      '<div class="mapa-linha"><input type="datetime-local" id="ceu-hora" class="search" value="' + agora + '"> <button type="button" class="chip" data-mapa-ceu-agora>Agora</button></div>' +
      '<label class="note"><input type="checkbox" id="ceu-orientar" data-mapa-orientar> Orientar o céu pela bússola (o que tem à frente fica no topo)</label>' +
      '<div id="ceu-svg"></div>' +
      '<h3>Orientação pelas estrelas</h3><div id="ceu-orientacao"></div>' +
      '<h3>Constelações visíveis agora</h3><div id="ceu-constelacoes"></div>' +
    '</section>';
}

function mapaMostrarAba(t) {
  MAPA.aba = t;
  ['mapa', 'navegar', 'bussola', 'ceu'].forEach(function (k) {
    var p = document.getElementById('mapa-p-' + k);
    if (p) p.style.display = k === t ? '' : 'none';
    var b = document.querySelector('[data-mapa-tab="' + k + '"]');
    if (b) b.setAttribute('aria-selected', k === t ? 'true' : 'false');
  });
  if (t === 'mapa' && MAPA.mapa) setTimeout(function () { if (MAPA.mapa) MAPA.mapa.resize(); }, 60);
  if (t === 'bussola') mapaDesenharBussola();
  if (t === 'ceu') mapaDesenharCeu();
  if (t === 'navegar') navAbrir();
}

function mapaIniciar() {
  var guardada = mapaLer(MAPA_CHAVE_POS);
  if (guardada && mapaCoordValida(guardada.lat, guardada.lon) && !MAPA.pos) {
    MAPA.pos = { lat: guardada.lat, lon: guardada.lon, origem: 'guardada', acc: guardada.acc || 0 };
  }
  MAPA.meus = mapaLerMeus();
  var cal = mapaLer(MAPA_CHAVE_CAL);
  if (cal && typeof cal.cal === 'number') { MAPA.cal = cal.cal; MAPA.calInfo = cal.info || null; }
  var decl = mapaLer(MAPA_CHAVE_DECL);
  if (typeof decl === 'number') MAPA.decl = decl;
  var declCampo = document.getElementById('mapa-decl');
  if (declCampo) declCampo.value = MAPA.decl;
  mapaEstadoPos();
  mapaCarregarMotor().then(function (ml) {
    return mapaTemPmtiles().then(function (url) {
      if (url) return mapaEstiloVetorial(url).then(function (e) { mapaCriarMapa(ml, e, 'vetorial'); });
      mapaCriarMapa(ml, mapaEstiloRaster(), 'raster');
    });
  }).catch(function (err) {
    console.error('Mapa:', err);
    mapaNotaMapa('Não consegui carregar o mapa (motor ou WebGL). A bússola, as coordenadas e o céu continuam a funcionar.');
  });
  mapaCarregarPontos();
  mapaDesenharBussola();
  mapaDesenharCeu();
}

/* ---------- Eventos ---------- */
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var b;
  if ((b = t.closest('[data-mapa-tab]'))) { mapaMostrarAba(b.getAttribute('data-mapa-tab')); return; }
  if (t.closest('[data-mapa-gps]')) { mapaGps(); return; }
  if ((b = t.closest('[data-mapa-coords]'))) { if (b.getAttribute('data-mapa-coords') === 'alvo') mapaCoordsAlvo(); else mapaCoordsPosicao(); return; }
  if (t.closest('[data-mapa-sensor]')) { MAPA.manualAtivo = false; mapaAtivarSensor(); return; }
  if (t.closest('[data-mapa-sensor-off]')) { MAPA.manualAtivo = false; mapaDesenharBussola(); return; }
  if ((b = t.closest('[data-mapa-calibrar]'))) { mapaCalibrar(b.getAttribute('data-mapa-calibrar')); return; }
  if (t.closest('[data-mapa-repor]')) { mapaRepor(); return; }
  if (t.closest('[data-mapa-decl]')) {
    var v = mapaNumero((document.getElementById('mapa-decl') || {}).value);
    if (!isFinite(v) || v < -180 || v > 180) { mapaMensagem('Declinação entre -180 e 180 graus (+ para Este).', 'erro'); return; }
    MAPA.decl = v; mapaGravar(MAPA_CHAVE_DECL, v); mapaDesenharBussola();
    mapaMensagem('Declinação guardada: ' + v + '°.', 'nota');
    return;
  }
  if ((b = t.closest('[data-mapa-poi]'))) { mapaGuardarPonto(b.getAttribute('data-mapa-poi')); return; }
  if ((b = t.closest('[data-mapa-apagar]'))) { mapaApagarPonto(b.getAttribute('data-mapa-apagar')); return; }
  if ((b = t.closest('[data-mapa-ver]'))) { mapaVerPonto(b.getAttribute('data-mapa-ver')); return; }
  if ((b = t.closest('[data-mapa-alvo]'))) { mapaDefinirAlvo(b.getAttribute('data-mapa-alvo')); return; }
  if ((b = t.closest('[data-nav-modo]'))) { MAPA.nav.modo = b.getAttribute('data-nav-modo'); navDesenharModos(); return; }
  if (t.closest('[data-nav-calcular]')) { navCalcular(); return; }
  if (t.closest('[data-nav-limpar]')) { navLimpar(); return; }
  if ((b = t.closest('[data-nav-usar]'))) { MAPA.nav[b.getAttribute('data-nav-usar')] = b.getAttribute('data-nav-chave'); navDesenharSelecao(); return; }
  if (t.closest('[data-mapa-ceu-agora]')) {
    var agora = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    var h = document.getElementById('ceu-hora'); if (h) h.value = agora;
    mapaDesenharCeu(); return;
  }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (!t || !t.hasAttribute) return;
  if (t.hasAttribute('data-mapa-orientar')) { MAPA.orientar = t.checked; mapaDesenharCeu(); }
  if (t.id === 'ceu-hora') mapaDesenharCeu();
  if (t.id === 'nav-origem') MAPA.nav.origem = t.value;
  if (t.id === 'nav-destino') MAPA.nav.destino = t.value || null;
});
document.addEventListener('input', function (e) {
  var t = e.target;
  if (t && t.hasAttribute && t.hasAttribute('data-mapa-ajuste')) {
    MAPA.cal = Number(t.value); MAPA.calInfo = { metodo: 'ajuste manual', data: new Date().toISOString() };
    mapaGravar(MAPA_CHAVE_CAL, { cal: MAPA.cal, info: MAPA.calInfo });
    mapaDesenharBussola();
  }
});
document.addEventListener('pointerdown', function (e) {
  var svg = e.target && e.target.closest && e.target.closest('#bussola-svg');
  if (!svg) return;
  MAPA.arrasto = true;
  mapaAngulo(svg, e);
  if (svg.setPointerCapture) svg.setPointerCapture(e.pointerId);
});
document.addEventListener('pointermove', function (e) {
  if (!MAPA.arrasto) return;
  var svg = document.getElementById('bussola-svg');
  if (svg) mapaAngulo(svg, e);
});
document.addEventListener('pointerup', function () { MAPA.arrasto = false; });
