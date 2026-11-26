/* Rotas: trajeto a pé ou de carro, com distância, tempo e passos.
   Usa o serviço Valhalla (OpenStreetMap) quando há ligação. Sem ligação, dá uma estimativa em linha reta, marcada como tal.
   Funções sem DOM, para se poderem testar. A chamada ao serviço fica em rotaCalcular. */
var ROTAS = {
  servico: 'https://valhalla1.openstreetmap.de/route',   // trocar pelo servidor próprio, se houver
  modos: {
    a_pe:  { nome: 'a pé',     custo: 'pedestrian', velocidadeLinhaReta: 4.5 },
    carro: { nome: 'de carro', custo: 'auto',       velocidadeLinhaReta: 50 }
  },
  fatorDesvio: { a_pe: 1.3, carro: 1.4 }   // a estrada faz mais curvas do que a linha reta
};

/* Distância em linha reta (km) entre dois pontos {lat, lon} */
function rotaKmLinhaReta(a, b) {
  var R = 6371, r = Math.PI / 180;
  var dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
  var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}

/* Polyline codificada (formato Google/Valhalla). Devolve [lon, lat], como o MapLibre espera. */
function rotaDecodificar(texto, precisao) {
  var f = Math.pow(10, precisao == null ? 6 : precisao), i = 0, lat = 0, lon = 0, out = [];
  function valor() {
    var r = 0, s = 0, b;
    do { b = texto.charCodeAt(i++) - 63; r |= (b & 0x1f) << s; s += 5; } while (b >= 0x20 && i <= texto.length);
    return (r & 1) ? ~(r >> 1) : (r >> 1);
  }
  while (i < texto.length) {
    lat += valor();
    lon += valor();
    out.push([lon / f, lat / f]);
  }
  return out;
}

/* Corpo do pedido ao Valhalla */
function rotaPedido(o, d, modo) {
  return {
    locations: [{ lat: o.lat, lon: o.lon }, { lat: d.lat, lon: d.lon }],
    costing: ROTAS.modos[modo].custo,
    directions_options: { units: 'kilometers', language: 'pt-PT' }
  };
}

/* Resposta do Valhalla -> { km, segundos, trajeto, passos, fonte: 'valhalla' } */
function rotaInterpretar(resposta) {
  var trip = resposta && resposta.trip;
  if (!trip || !trip.legs || !trip.legs.length) return null;
  var trajeto = [], passos = [];
  trip.legs.forEach(function (perna) {
    trajeto = trajeto.concat(rotaDecodificar(perna.shape, 6));
    (perna.maneuvers || []).forEach(function (m) {
      passos.push({ texto: m.instruction || '', km: Number(m.length) || 0, segundos: Number(m.time) || 0 });
    });
  });
  var resumo = trip.summary || {};
  return { km: Number(resumo.length) || 0, segundos: Number(resumo.time) || 0, trajeto: trajeto, passos: passos, fonte: 'valhalla' };
}

/* Estimativa em linha reta, para quando não há serviço. Não segue estradas. */
function rotaEstimativa(o, d, modo) {
  var km = rotaKmLinhaReta(o, d) * ROTAS.fatorDesvio[modo];
  return {
    km: km,
    segundos: km / ROTAS.modos[modo].velocidadeLinhaReta * 3600,
    trajeto: [[o.lon, o.lat], [d.lon, d.lat]],
    passos: [],
    fonte: 'estimativa'
  };
}

/* Tempo legível: «42 min», «1 h», «2 h 05 min» */
function rotaTempo(segundos) {
  var m = Math.round((segundos || 0) / 60);
  if (m < 1) return 'menos de 1 min';
  var h = Math.floor(m / 60), r = m % 60;
  if (!h) return m + ' min';
  return h + ' h' + (r ? ' ' + (r < 10 ? '0' : '') + r + ' min' : '');
}

/* Velocidade média em km/h */
function rotaVelocidade(km, segundos) {
  if (!segundos) return 0;
  return Math.round(km / (segundos / 3600));
}

/* Pede o trajeto ao serviço. Se falhar, devolve a estimativa com a razão em «erro». */
function rotaCalcular(o, d, modo) {
  return fetch(ROTAS.servico, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(rotaPedido(o, d, modo)),
    cache: 'no-store'
  }).then(function (r) {
    if (!r.ok) throw new Error('o serviço respondeu HTTP ' + r.status);
    return r.json();
  }).then(function (j) {
    var t = rotaInterpretar(j);
    if (!t) throw new Error('o serviço não devolveu trajeto');
    t.erro = '';
    return t;
  }).catch(function (err) {
    var e = rotaEstimativa(o, d, modo);
    e.erro = 'Não consegui o trajeto (' + (err && err.message ? err.message : 'sem ligação') + '). Mostro uma estimativa em linha reta.';
    return e;
  });
}
