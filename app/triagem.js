/* Triagem: guia passo a passo até às fichas do guia. Não contém texto médico próprio.
   Lê as fichas com tags.tipo = 'sintoma' | 'causa' | 'alarme' e os campos triagem.* (ver nos21.js).
   Fluxo: 1) sinais de alarme  2) problema  3) perguntas, uma de cada vez  4) resultado com o que fazer agora. */

var TRI_VAZIA = { sintoma: null, resp: {}, alarmes: [], alarmesOk: false, q: 0 };
var TRI = TRI_VAZIA;

function triagemLimpar() { TRI = { sintoma: null, resp: {}, alarmes: [], alarmesOk: false, q: 0 }; route(); }
function triagemAlarme(i) {
  var pos = TRI.alarmes.indexOf(i);
  if (pos >= 0) TRI.alarmes.splice(pos, 1); else TRI.alarmes.push(i);
  route();
}
function triagemContinuarSemAlarme() { TRI.alarmesOk = true; route(); }
function triagemEscolher(id) { TRI.sintoma = id; TRI.resp = {}; TRI.q = 0; route(); }
function triagemResponder(qid, valor) {
  TRI.resp[qid] = valor;
  var perguntas = (NOS[TRI.sintoma].triagem || {}).perguntas || [];
  var q = perguntas[TRI.q];
  // Com alerta e resposta «sim», o alerta fica à vista e o utilizador avança por botão
  if (q && q.alerta && valor === 'sim') { route(); return; }
  TRI.q = Math.min(TRI.q + 1, perguntas.length);
  route();
}
function triagemProxima() { TRI.q += 1; route(); }
function triagemVoltar() {
  if (TRI.sintoma && TRI.q > 0 && (NOS[TRI.sintoma].triagem || {}).perguntas) {
    TRI.q -= 1;
    delete TRI.resp[NOS[TRI.sintoma].triagem.perguntas[TRI.q].id];
  } else if (TRI.sintoma) {
    TRI.sintoma = null; TRI.resp = {}; TRI.q = 0;
  } else {
    TRI.alarmesOk = false;
  }
  route();
}

function triagemFichas(tipo) {
  return Object.keys(NOS).filter(function (k) {
    return NOS[k].tags && NOS[k].tags.tipo === tipo;
  });
}

function triagemCausas(sintomaId) {
  return triagemFichas('causa').filter(function (k) {
    var t = NOS[k].triagem || {};
    if (t.sintoma !== sintomaId) return false;
    var ex = t.excluir || {};
    return Object.keys(ex).every(function (q) {
      return TRI.resp[q] === undefined || TRI.resp[q] !== ex[q];
    });
  });
}

function triagemVerFicha(id) {
  var no = NOS[id];
  if (!no) return '';
  return no.secoes.map(function (s) {
    return '<h4>' + s[0] + '</h4><div class="article">' + nosResolver(s[1]) + '</div>';
  }).join('') + '<p><a class="no-link" href="#no-' + id + '">Abrir a ficha completa</a></p>';
}

function triagemBarra(passo, total) {
  var pct = Math.round((passo / total) * 100);
  return '<p class="note" style="margin:6px 0">Passo ' + passo + ' de ' + total + '</p>' +
    '<div aria-hidden="true" style="height:4px;background:var(--linha,#ccc);border-radius:2px;margin-bottom:14px">' +
    '<div style="height:4px;width:' + pct + '%;background:currentColor;border-radius:2px"></div></div>';
}

function triagemRodape() {
  return '<p style="margin-top:18px"><button class="chip" onclick="triagemVoltar()">Voltar</button> ' +
    '<button class="chip" onclick="triagemLimpar()">Recomeçar</button></p>';
}

function renderTriagem() {
  document.title = 'Triagem · Manual';
  setCrumbs([{ text: 'Triagem', href: '#triagem' }]);
  var alarme = NOS['sinais-112'];
  var sintomas = triagemFichas('sintoma');
  var total = 3;
  var h = '<p class="eyebrow">Triagem</p><h1>Triagem</h1>' +
    '<p class="note">Não é um diagnóstico. Serve para chegar mais depressa à ficha certa do guia. Se piorar, trate como urgente.</p>';

  // Passo 1: sinais de alarme. Só avança com «Nenhum destes» ou sem marcações.
  if (TRI.alarmes.length) {
    h += '<div class="warn"><p class="warn-label">Urgente</p><p>Foi marcado pelo menos um sinal de alarme. Não use esta triagem: peça socorro já e aplique os primeiros socorros do guia.</p></div>' +
      '<p><a class="no-link" href="#no-sinais-112">Ver a ficha de sinais de alarme</a></p>' +
      '<p><button class="chip" onclick="triagemLimpar()">Recomeçar</button></p>';
    return h;
  }
  if (!TRI.alarmesOk) {
    h += triagemBarra(1, total) +
      '<h2>Primeiro: algum destes sinais?</h2>' +
      '<p>Marque o que se aplica. Se marcar algum, não use esta triagem e peça socorro já.</p>' +
      '<ul style="list-style:none;padding:0">' +
      alarme.itens.map(function (t, i) {
        return '<li><label><input type="checkbox" onchange="triagemAlarme(' + i + ')"> ' + t + '</label></li>';
      }).join('') + '</ul>' +
      '<p><button class="chip" onclick="triagemContinuarSemAlarme()">Nenhum destes: continuar</button></p>' +
      '<p><a class="no-link" href="#no-sinais-112">Ver a ficha de sinais de alarme</a></p>';
    return h;
  }

  // Passo 2: escolher o problema
  if (!TRI.sintoma || !NOS[TRI.sintoma]) {
    h += triagemBarra(2, total) +
      '<h2>Qual é o problema?</h2><div class="chips">' +
      sintomas.map(function (k) {
        return '<button class="chip" onclick="triagemEscolher(\'' + k + '\')">' + NOS[k].nome + '</button>';
      }).join('') + '</div>' +
      '<p><button class="chip" onclick="triagemVoltar()">Voltar</button></p>';
    return h;
  }

  var s = NOS[TRI.sintoma];
  var t = s.triagem || {};

  // Sintoma sem perguntas: alerta e ficha direta
  if (t.direto) {
    h += triagemBarra(3, total) +
      '<h2>' + s.nome + '</h2>' +
      '<div class="warn"><p class="warn-label">Atenção</p><p>' + t.alerta + '</p></div>' +
      triagemVerFicha(TRI.sintoma) + triagemRodape();
    return h;
  }

  // Passo 3: perguntas, uma de cada vez
  var perguntas = t.perguntas || [];
  if (TRI.q < perguntas.length) {
    var q = perguntas[TRI.q];
    var v = TRI.resp[q.id];
    h += triagemBarra(2, total) +
      '<h2>' + s.nome + '</h2>' +
      '<p class="note">Pergunta ' + (TRI.q + 1) + ' de ' + perguntas.length + '</p>' +
      '<fieldset style="border:0;padding:0;margin:10px 0"><legend><strong>' + q.texto + '</strong></legend><div class="chips">' +
      ['sim', 'nao', 'nao-sei'].map(function (o) {
        var rot = o === 'sim' ? 'Sim' : o === 'nao' ? 'Não' : 'Não sei';
        return '<button class="chip" aria-pressed="' + (v === o) + '" onclick="triagemResponder(\'' + q.id + '\',\'' + o + '\')">' + rot + '</button>';
      }).join('') + '</div></fieldset>';
    // Alerta da resposta «sim» já dada nesta pergunta, com botão para avançar
    if (q.alerta && v === 'sim') {
      h += '<div class="warn"><p class="warn-label">Atenção</p><p>' + q.alerta + '</p></div>' +
        '<p><button class="chip" onclick="triagemProxima()">Continuar</button></p>';
    }
    return h + triagemRodape();
  }

  // Passo 3 concluído: resultado
  var alertas = perguntas.filter(function (p) { return p.alerta && TRI.resp[p.id] === 'sim'; });
  var causas = triagemCausas(TRI.sintoma);
  h += triagemBarra(3, total) + '<h2>Resultado: ' + s.nome + '</h2>';
  if (alertas.length) {
    h += alertas.map(function (p) {
      return '<div class="warn"><p class="warn-label">Atenção</p><p>' + p.alerta + '</p></div>';
    }).join('');
  }
  h += '<h3>O que fazer agora</h3>' + triagemVerFicha(TRI.sintoma);

  h += '<h3>O que pode ser</h3><p class="note">Causas do guia que condizem com as respostas. A ordem não indica probabilidade.</p>';
  if (!causas.length) {
    h += '<p>Nenhuma causa do guia condiz com as respostas. Siga a ficha do problema acima.</p>';
  } else {
    h += causas.map(function (k) {
      return '<details class="secao"><summary><strong>' + NOS[k].nome + '</strong></summary>' +
        '<p>' + NOS[k].resumo + '</p>' + triagemVerFicha(k) + '</details>';
    }).join('');
  }
  return h + triagemRodape();
}
