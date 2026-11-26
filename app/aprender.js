/* Aprender idiomas: app de lições ao estilo Duolingo, feita a partir das listas do menu Comunicação › Idiomas.
   Cada tema (vocabulário ou frases) é uma lição de 10 exercícios. Sem rede, sem contas. O progresso fica neste aparelho. */

var AP_CHAVE = 'guia-aprender-v1';
var AP_ORDEM = ['verbos', 'verbos2', 'cumprimentos', 'pessoas', 'numeros', 'conversa', 'sentimentos', 'adjetivos', 'comida', 'compras', 'compras_f', 'casa', 'roupa', 'animais', 'agua', 'tempo', 'calendario', 'numeros2', 'natureza', 'direcoes', 'saude', 'saude_f', 'viagem', 'social_f', 'comer', 'abrigo_f', 'verbos3', 'emergencia'];
var AP_LOTE = 8; /* itens por lição: temas maiores dividem-se em várias lições */
var AP_ICONE = { cumprimentos: '👋', numeros: '🔢', pessoas: '👪', conversa: '💬', comida: '🍞', agua: '💧', tempo: '📅', saude: '🩺', emergencia: '🆘', direcoes: '🧭', viagem: '🚉', casa: '🏠', natureza: '🌲', adjetivos: '🎨', comer: '🍽️', verbos: '🏃', verbos2: '✍️', verbos3: '🛠️', sentimentos: '🙂', animais: '🐾', roupa: '🧥', compras: '💶', compras_f: '🛒', calendario: '🗓️', numeros2: '🔟', saude_f: '🏥', abrigo_f: '⛺', social_f: '🤝' };
var AP = { dados: null, licao: null, memoria: false };

function apHoje(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function apCarregar() {
  if (AP.dados) return AP.dados;
  var d = null;
  if (typeof LOCAL !== 'undefined' && LOCAL_OK) d = LOCAL.ler(AP_CHAVE); else AP.memoria = true;
  if (!d || typeof d !== 'object') d = {};
  d.xp = d.xp || 0; d.streak = d.streak || 0; d.ultimo = d.ultimo || ''; d.idiomas = d.idiomas || {}; d.erros = d.erros || {}; d.abrirTudo = !!d.abrirTudo;
  AP.dados = d; return d;
}
function apGuardar() { if (typeof LOCAL !== 'undefined' && LOCAL.gravar(AP_CHAVE, AP.dados)) return; AP.memoria = true; }

function apEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function apBaralhar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function apTemTTS() { return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'; }
function apFalar(texto, lang) {
  if (!apTemTTS()) return;
  try { window.speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(texto); u.lang = lang; u.rate = 0.85; window.speechSynthesis.speak(u); } catch (e) { /* sem voz */ }
}
/* Comparação tolerante: sem acentos, tons, maiúsculas, pontuação nem espaços */
function apNorm(s) {
  return String(s).replace(/\([^)]*\)/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9぀-ヿ一-鿿]+/g, '');
}

/* ---------- Unidades ---------- */
var AP_PROVA_CADA = { en: 8, es: 8, ja: 5, zh: 5 }; /* uma prova a cada N lições; ja e zh são mais difíceis, por isso mais frequentes */
var AP_PROVA_QS = 20;
function apUnidades(L) {
  var todos = idTodosPares(L), por = {};
  todos.forEach(function (p) { (por[p.tema] = por[p.tema] || []).push(p); });
  var ordem = AP_ORDEM.filter(function (t) { return por[t]; }).concat(Object.keys(por).filter(function (t) { return AP_ORDEM.indexOf(t) < 0; }));
  var grupos = [];
  ordem.forEach(function (t) {
    var ehFrase = !!IDI_FRASES_PT[t], tit = ehFrase ? IDI_FRASES_PT[t][0] : IDI_VOCAB_PT[t][0];
    var n = Math.max(1, Math.ceil(por[t].length / AP_LOTE)), tam = Math.ceil(por[t].length / n);
    for (var k = 0; k < n; k++) grupos.push({ id: t + '-' + (k + 1), tema: t, titulo: tit + (n > 1 ? ' ' + (k + 1) : ''), frase: ehFrase, pares: por[t].slice(k * tam, (k + 1) * tam), icone: AP_ICONE[t] || '📘' });
  });
  var cada = AP_PROVA_CADA[L.id] || 6, out = [], desde = [], nProva = 0;
  function prova(final) {
    var pares = [], vistos = [];
    desde.forEach(function (u) { u.pares.forEach(function (p) { if (vistos.indexOf(p) < 0) { vistos.push(p); pares.push(p); } }); });
    nProva++;
    var ult = desde[desde.length - 1];
    out.push({ id: 'prova-' + nProva, grupo: ult.grupo, grupoTitulo: ult.grupoTitulo, titulo: final ? 'Prova final' : 'Prova ' + nProva, prova: true, frase: false, pares: pares, icone: '🏆', cobre: desde.length });
    desde = [];
  }
  grupos.forEach(function (g) {
    [['r', 'Reconhecer', 1], ['p', 'Praticar', 2]].forEach(function (n) {
      var u = { id: g.id + '-' + n[0], grupo: g.id, grupoTitulo: g.titulo, titulo: g.titulo + ' · ' + n[1], nivel: n[2], frase: g.frase, pares: g.pares, icone: g.icone, tema: g.tema };
      out.push(u); desde.push(u);
      if (desde.length >= cada) prova(false);
    });
  });
  if (desde.length) prova(true);
  return out;
}
function apProgresso(lid) {
  var d = apCarregar(), pr = d.idiomas[lid] = d.idiomas[lid] || { unidades: {} };
  if (!pr.mig2) { /* lições antigas (uma por tema) contam como Reconhecer e Praticar */
    Object.keys(pr.unidades).forEach(function (k) { if (/^[a-z0-9_]+-\d+$/.test(k)) { if (!pr.unidades[k + '-r']) pr.unidades[k + '-r'] = pr.unidades[k]; if (!pr.unidades[k + '-p']) pr.unidades[k + '-p'] = pr.unidades[k]; } });
    pr.mig2 = true;
  }
  return pr;
}
function apEstado(L, unidades, i) {
  var pr = apProgresso(L.id), u = unidades[i], feita = pr.unidades[u.id];
  if (feita && feita.estrelas > 0) return 'feita';
  if (apCarregar().abrirTudo || i === 0) return 'aberta';
  var ant = pr.unidades[unidades[i - 1].id];
  return ant && ant.estrelas > 0 ? 'aberta' : 'bloqueada';
}

/* ---------- Páginas: início e caminho ---------- */
function apCabecalho() {
  var d = apCarregar();
  return '<div class="ap-topo" aria-label="Progresso"><span class="ap-chip" title="Pontos de experiência">⚡ <strong>' + d.xp + '</strong> XP</span>' +
    '<span class="ap-chip" title="Dias seguidos">🔥 <strong>' + apStreakAtual() + '</strong> ' + (apStreakAtual() === 1 ? 'dia' : 'dias') + '</span></div>';
}
function apStreakAtual() {
  var d = apCarregar(); if (!d.ultimo) return 0;
  var ont = new Date(); ont.setDate(ont.getDate() - 1);
  return (d.ultimo === apHoje() || d.ultimo === apHoje(ont)) ? d.streak : 0;
}
function renderAprender(id) {
  document.body.classList.toggle('ap-em-licao', !!AP.licao);
  var d = apCarregar();
  document.title = 'Aprender idiomas · Manual';
  if (AP.licao) { return apLicaoHtml(); }
  var lid = id === 'aprender' ? null : id.slice(9);
  if (lid && IDIOMAS[lid]) return apCaminhoHtml(IDIOMAS[lid]);
  setCrumbs([{ text: 'Aprender idiomas' }]);
  var cards = Object.keys(IDIOMAS).map(function (k) {
    var L = IDIOMAS[k], un = apUnidades(L), pr = apProgresso(k), feitas = un.filter(function (u) { return pr.unidades[u.id] && pr.unidades[u.id].estrelas > 0; }).length;
    return cardHtml('#aprender-' + k, L.nome, 'Lições e provas com ' + un.reduce(function (a, u) { return a + u.pares.length; }, 0) + ' palavras e frases.', feitas + ' de ' + un.length + ' lições');
  }).join('');
  return '<p class="eyebrow">App</p><h1>Aprender idiomas</h1>' + apCabecalho() +
    '<p class="lede">Lições curtas, ao estilo Duolingo, começando pelos verbos, com os idiomas do menu Comunicação. Escolha um idioma e siga o caminho. Funciona sem rede.</p>' +
    '<div class="grid">' + cards + '</div>' +
    (AP.memoria ? '<p class="note">Este navegador não guarda dados neste aparelho. O progresso perde-se quando sair da página.</p>' : '') +
    '<p class="note">As lições usam as mesmas listas do menu «Comunicação › Idiomas». Quando a lista cresce, a app cresce.</p>';
}
function apCaminhoHtml(L) {
  var d = apCarregar(), un = apUnidades(L), pr = apProgresso(L.id);
  setCrumbs([{ text: 'Aprender idiomas', href: '#aprender' }, { text: L.nome }]);
  function feita(u) { return pr.unidades[u.id] && pr.unidades[u.id].estrelas > 0; }
  var licoes = un.filter(function (u) { return !u.prova; }), provas = un.filter(function (u) { return u.prova; });
  var nL = licoes.filter(feita).length, nP = provas.filter(feita).length;
  var pct = Math.round(100 * (nL + nP) / un.length);
  var atual = -1; un.forEach(function (u, i) { if (atual < 0 && !feita(u)) atual = i; });
  var grupoAbrir = un[atual < 0 ? un.length - 1 : atual].grupo;
  var cada = AP_PROVA_CADA[L.id] || 6;
  var h = '<p class="eyebrow">Aprender idiomas</p><h1>' + L.nome + '</h1>' + apCabecalho() +
    '<div class="ap-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
    '<p class="ap-sub">' + nL + ' de ' + licoes.length + ' lições e ' + nP + ' de ' + provas.length + ' provas concluídas. Há uma prova a cada ' + cada + ' lições.</p>';
  var grupoAnt = null, contGrupo = {};
  un.forEach(function (u) { var c = contGrupo[u.grupo] = contGrupo[u.grupo] || { f: 0, t: 0 }; c.t++; if (feita(u)) c.f++; });
  un.forEach(function (u, i) {
    if (u.grupo !== grupoAnt) {
      if (grupoAnt !== null) h += '</div></details>';
      var c = contGrupo[u.grupo];
      h += '<details class="ap-grupo"' + (u.grupo === grupoAbrir ? ' open' : '') + '><summary>' + apEsc(u.grupoTitulo) + ' <span class="ap-gr-est">' + c.f + '/' + c.t + '</span></summary><div class="ap-caminho">';
      grupoAnt = u.grupo;
    }
    var est = apEstado(L, un, i), r = pr.unidades[u.id], estrelas = r ? r.estrelas : 0;
    var off = [0, 36, 56, 36, 0, -36, -56, -36][i % 8];
    var sub = estrelas ? '★'.repeat(estrelas) + '☆'.repeat(3 - estrelas) : (est === 'bloqueada' ? 'Termine a anterior' : (u.prova ? 'Cobre as últimas ' + u.cobre + ' lições' : 'Nova'));
    h += '<div class="ap-no ' + est + (u.prova ? ' prova' : '') + '" style="margin-left:' + off + 'px">' +
      '<button type="button" class="ap-bola" data-ap-licao="' + L.id + '|' + u.id + '"' + (est === 'bloqueada' ? ' disabled aria-label="' + apEsc(u.titulo) + ', bloqueada"' : ' aria-label="Iniciar: ' + apEsc(u.titulo) + '"') + '>' + (est === 'bloqueada' ? '🔒' : u.icone) + '</button>' +
      '<div class="ap-no-t"><strong>' + apEsc(u.prova ? u.titulo : u.titulo) + '</strong><br><span class="ap-est">' + sub + '</span></div></div>';
  });
  h += '</div></details>';
  var errosN = apItensFracos(L).length;
  h += '<div class="ap-rev"><button type="button" class="btn" data-ap-quiz="' + L.id + '">Quiz rápido (tudo o que já abriu)</button> <button type="button" class="btn" data-ap-rev="' + L.id + '"' + (errosN ? '' : ' disabled') + '>Rever os meus erros' + (errosN ? ' (' + errosN + ')' : '') + '</button></div>' +
    '<h3>Opções</h3><label class="ap-opcao"><input type="checkbox" id="ap-abrir"' + (d.abrirTudo ? ' checked' : '') + '> Abrir todas as lições</label> ' +
    '<p><button type="button" class="btn" data-ap-apagar="' + L.id + '">Apagar o progresso deste idioma</button></p>';
  return h;
}
function apItensFracos(L) {
  var d = apCarregar(), res = [];
  idTodosPares(L).forEach(function (p) { if ((d.erros[L.id + '|' + p.alvo] || 0) > 0) res.push(p); });
  return res;
}

/* ---------- Gerar a lição ---------- */
function apAmostra(pares, n, preferir) {
  var vistos = {}, vistosPt = {}, pool = [];
  apBaralhar(pares).forEach(function (p) {
    var k = apNorm(p.alvo), kp = apNorm(p.pt);
    if (vistos[k] || vistosPt[kp]) return; vistos[k] = vistosPt[kp] = true; pool.push(p);
  });
  if (preferir) pool.sort(function (a, b) { return (preferir[b.alvo] || 0) - (preferir[a.alvo] || 0); });
  return pool.slice(0, n);
}
function apTokens(L, p) {
  var base = (L.id === 'ja' || L.id === 'zh') ? p.pron : p.alvo;
  return String(base).replace(/\([^)]*\)/g, '').replace(/[¿?¡!.,…。，？！]/g, ' ').split(/\s+/).filter(Boolean);
}
function apDistratores(L, correto, tema, tipo) {
  /* tipo: 'alvo' devolve textos no idioma; 'pt' devolve textos em português */
  var todos = idTodosPares(L), mesmo = todos.filter(function (p) { return p.tema === tema; }), resto = todos.filter(function (p) { return p.tema !== tema; });
  var vistos = {}; vistos[apNorm(tipo === 'alvo' ? correto.alvo : correto.pt)] = true; vistos[apNorm(correto.alvo)] = vistos[apNorm(correto.alvo)] || false;
  var res = [];
  apBaralhar(mesmo).concat(apBaralhar(resto)).forEach(function (p) {
    if (res.length >= 3) return;
    if (apNorm(p.alvo) === apNorm(correto.alvo)) return;
    var txt = tipo === 'alvo' ? p.alvo : p.pt, k = apNorm(txt);
    if (vistos[k]) return; vistos[k] = true; res.push(p);
  });
  return res;
}
function apPerguntaEscolha(L, p, tipo, tema) {
  var ds = apDistratores(L, p, tema, tipo === 'pt2alvo' ? 'alvo' : 'pt');
  var ops = apBaralhar([p].concat(ds)).map(function (x) { return { texto: tipo === 'pt2alvo' ? x.alvo : x.pt, extra: tipo === 'pt2alvo' ? x.pron : '', certo: x === p }; });
  return { tipo: tipo, p: p, ops: ops };
}
function apQuestao(L, p, t) {
  var tema = p.tema, tok = apTokens(L, p), frase = tok.length >= 3 && tok.length <= 9;
  if (t === 'ouvir' && !apTemTTS()) t = 'pt2alvo';
  if (t === 'ordenar' && !frase) t = 'escrever';
  if (t === 'completar' && tok.length < 3) t = 'escrever';
  if (t === 'alvo2pt' || t === 'pt2alvo') return apPerguntaEscolha(L, p, t, tema);
  if (t === 'ouvir') { var q = apPerguntaEscolha(L, p, 'alvo2pt', tema); q.tipo = 'ouvir'; return q; }
  if (t === 'escrever') return { tipo: 'escrever', p: p };
  var todosTok = apBaralhar(idTodosPares(L).reduce(function (a, x) { return a.concat(apTokens(L, x)); }, []));
  if (t === 'completar') {
    var pos = 0; tok.forEach(function (w, k) { if (w.length > tok[pos].length) pos = k; });
    var certoW = tok[pos], outros = [];
    todosTok.forEach(function (w) { if (outros.length < 3 && apNorm(w) !== apNorm(certoW) && outros.map(apNorm).indexOf(apNorm(w)) < 0) outros.push(w); });
    return { tipo: 'completar', p: p, tk: tok, pos: pos, ops: apBaralhar([certoW].concat(outros)).map(function (w) { return { texto: w, extra: '', certo: w === certoW }; }) };
  }
  var uniq = [];
  todosTok.filter(function (w) { return tok.map(apNorm).indexOf(apNorm(w)) < 0; }).forEach(function (w) { if (uniq.map(apNorm).indexOf(apNorm(w)) < 0 && uniq.length < 2) uniq.push(w); });
  return { tipo: 'ordenar', p: p, tokens: tok, banco: apBaralhar(tok.concat(uniq)) };
}
/* Planos de exercícios: 1 = reconhecer, 2 = praticar (escrever, ordenar, completar), 0 = misto (revisão e quiz) */
var AP_PLANOS = {
  1: { v: ['alvo2pt', 'alvo2pt', 'pt2alvo', 'alvo2pt', 'pt2alvo', 'ouvir', 'pt2alvo', 'alvo2pt'], f: ['alvo2pt', 'alvo2pt', 'pt2alvo', 'alvo2pt', 'pt2alvo', 'ouvir', 'pt2alvo', 'alvo2pt'] },
  2: { v: ['pt2alvo', 'escrever', 'escrever', 'ouvir', 'escrever', 'pt2alvo', 'escrever', 'escrever'], f: ['pt2alvo', 'ordenar', 'completar', 'ordenar', 'completar', 'ouvir', 'ordenar', 'completar'] },
  0: { v: ['alvo2pt', 'alvo2pt', 'pt2alvo', 'alvo2pt', 'pt2alvo', 'ouvir', 'escrever', 'pt2alvo'], f: ['alvo2pt', 'pt2alvo', 'alvo2pt', 'pt2alvo', 'ordenar', 'completar', 'ouvir', 'ordenar'] }
};
function apGerarProva(L, unidade) {
  var pool = apAmostra(unidade.pares, 9999), qs = [];
  var cv = ['alvo2pt', 'pt2alvo', 'escrever', 'ouvir', 'pt2alvo', 'escrever'], cf = ['pt2alvo', 'ordenar', 'completar', 'alvo2pt', 'ordenar', 'ouvir'];
  for (var k = 0; k < AP_PROVA_QS; k++) {
    var p = pool[k % pool.length], ehF = !!IDI_FRASES_PT[p.tema];
    qs.push(apQuestao(L, p, (ehF ? cf : cv)[k % 6]));
    if ((k === 5 || k === 12) && pool.length >= 5) qs.push({ tipo: 'pares', itens: apBaralhar(pool).slice(0, 5) });
  }
  return qs;
}
function apGerarLicao(L, unidade, modo, pares) {
  if (unidade && unidade.prova) return apGerarProva(L, unidade);
  var d = apCarregar(), alvo = pares || unidade.pares, nivel = (modo === 'rev' || modo === 'quiz') ? 0 : (unidade.nivel || 0);
  var pesos = null;
  if (modo !== 'rev') { pesos = {}; Object.keys(d.erros).forEach(function (k) { if (k.indexOf(L.id + '|') === 0) pesos[k.slice(L.id.length + 1)] = d.erros[k]; }); }
  var itens = apAmostra(alvo, 8, pesos), qs = [];
  itens.forEach(function (p, i) {
    var plano = AP_PLANOS[nivel][IDI_FRASES_PT[p.tema] ? 'f' : 'v'];
    qs.push(apQuestao(L, p, plano[i % plano.length]));
    if (i === 3 && itens.length >= 5) qs.push({ tipo: 'pares', itens: itens.slice(0, 5) });
  });
  return qs;
}

/* ---------- Estado da lição ---------- */
function apIniciar(lid, uid, modo) {
  var L = IDIOMAS[lid]; if (!L) return;
  var un = apUnidades(L), unidade = null;
  var pares = null;
  if (modo === 'rev') { pares = apItensFracos(L); if (!pares.length) return; unidade = { id: 'rev', titulo: 'Revisão', frase: false, pares: pares, icone: '🔁' }; }
  else if (modo === 'quiz') {
    var abertas = un.filter(function (u, k) { return !u.prova && apEstado(L, un, k) !== 'bloqueada'; }), todos = [];
    abertas.forEach(function (u) { todos = todos.concat(u.pares); });
    unidade = { id: 'quiz', titulo: 'Quiz rápido', frase: false, pares: todos, icone: '🎯' }; pares = todos;
  }
  else { for (var i = 0; i < un.length; i++) if (un[i].id === uid) unidade = un[i]; }
  if (!unidade) return;
  var qs = apGerarLicao(L, unidade, modo, pares);
  AP.licao = { L: L, unidade: unidade, modo: modo || 'normal', qs: qs, i: 0, vidas: 5, certas: 0, erros: 0, repetidas: {}, estado: 'pergunta', sel: null, xp: 0 };
  apDesenhar();
}
function apDesenhar() {
  document.body.classList.toggle('ap-em-licao', !!AP.licao);
  document.getElementById('app').innerHTML = apLicaoHtml();
  window.scrollTo(0, 0);
  var inp = document.getElementById('ap-escrita'); if (inp) inp.focus();
  var q = AP.licao && AP.licao.qs[AP.licao.i];
  if (q && q.tipo === 'ouvir' && AP.licao.estado === 'pergunta') apFalar(q.p.alvo, AP.licao.L.lang);
}
function apBarra() {
  var A = AP.licao, pct = Math.round(100 * A.i / A.qs.length);
  return '<div class="ap-licao-topo"><button type="button" class="ap-sair" data-ap-sair aria-label="Sair da lição">✕</button>' +
    '<div class="ap-barra" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
    '<span class="ap-vidas" aria-label="' + A.vidas + ' vidas">❤ ' + A.vidas + '</span></div>';
}
function apLicaoHtml() {
  var A = AP.licao; if (!A) return renderAprender('aprender');
  document.getElementById('crumbs').innerHTML = '<a href="#aprender">Aprender idiomas</a><span class="sep">/</span>' + A.L.nome + '<span class="sep">/</span>' + apEsc(A.unidade.titulo);
  if (A.estado === 'fim') return apFimHtml();
  if (A.estado === 'falhou') return apFalhouHtml();
  var q = A.qs[A.i], h = '<div class="ap-licao">' + apBarra();
  if (q.tipo === 'alvo2pt' || q.tipo === 'pt2alvo' || q.tipo === 'ouvir' || q.tipo === 'completar') {
    if (q.tipo === 'completar') h += '<p class="ap-instr">Complete a frase</p><p class="ap-enun" lang="' + A.L.html + '">' + q.tk.map(function (w, k) { return k === q.pos ? '_____' : apEsc(w); }).join(' ') + '</p><p class="ap-pron">' + apEsc(q.p.pt) + '</p>';
    else if (q.tipo === 'ouvir') h += '<p class="ap-instr">Ouça e escolha o significado</p><button type="button" class="ap-ouvir-grande" data-ap-som="' + apEsc(q.p.alvo) + '" aria-label="Ouvir">🔊</button>';
    else if (q.tipo === 'alvo2pt') h += '<p class="ap-instr">Qual é o significado?</p><p class="ap-enun" lang="' + A.L.html + '">' + apEsc(q.p.alvo) + apBotaoSom(q.p.alvo) + '</p>' + (q.p.pron ? '<p class="ap-pron">' + apEsc(q.p.pron) + '</p>' : '');
    else h += '<p class="ap-instr">Como se diz em ' + A.L.nome + '?</p><p class="ap-enun">' + apEsc(q.p.pt) + '</p>';
    h += '<div class="ap-ops">' + q.ops.map(function (o, k) {
      var cls = 'ap-op' + (A.estado === 'resposta' ? (o.certo ? ' certo' : (A.sel === k ? ' errado' : '')) : (A.sel === k ? ' sel' : ''));
      return '<button type="button" class="' + cls + '" data-ap-op="' + k + '"' + (A.estado === 'resposta' ? ' disabled' : '') + '><span lang="' + (q.tipo === 'pt2alvo' || q.tipo === 'completar' ? A.L.html : 'pt-PT') + '">' + apEsc(o.texto) + '</span>' + (o.extra ? '<small>' + apEsc(o.extra) + '</small>' : '') + '</button>';
    }).join('') + '</div>';
  } else if (q.tipo === 'escrever') {
    var dica = (A.L.id === 'ja') ? 'Escreva em romaji (letras latinas)' : (A.L.id === 'zh' ? 'Escreva em pinyin, pode ser sem tons' : 'Escreva em ' + A.L.nome);
    h += '<p class="ap-instr">' + dica + '</p><p class="ap-enun">' + apEsc(q.p.pt) + '</p>' +
      '<input type="text" id="ap-escrita" class="ap-escrita" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + apEsc(q.escrito || '') + '"' + (A.estado === 'resposta' ? ' disabled' : '') + '>';
  } else if (q.tipo === 'ordenar') {
    q.resp = q.resp || [];
    h += '<p class="ap-instr">Ordene a frase em ' + A.L.nome + (A.L.id === 'ja' || A.L.id === 'zh' ? ' (em romaji / pinyin)' : '') + '</p><p class="ap-enun">' + apEsc(q.p.pt) + '</p>' +
      '<div class="ap-resp" aria-label="A sua frase">' + q.resp.map(function (b) { return '<button type="button" class="ap-tile" data-ap-tira="' + b + '"' + (A.estado === 'resposta' ? ' disabled' : '') + '>' + apEsc(q.banco[b]) + '</button>'; }).join('') + '</div>' +
      '<div class="ap-banco">' + q.banco.map(function (w, b) { return q.resp.indexOf(b) >= 0 ? '<span class="ap-tile vazio">' + apEsc(w) + '</span>' : '<button type="button" class="ap-tile" data-ap-poe="' + b + '"' + (A.estado === 'resposta' ? ' disabled' : '') + '>' + apEsc(w) + '</button>'; }).join('') + '</div>';
  } else if (q.tipo === 'pares') {
    q.esq = q.esq || apBaralhar(q.itens.map(function (_, k) { return k; })); q.dir = q.dir || apBaralhar(q.itens.map(function (_, k) { return k; })); q.feitos = q.feitos || {};
    h += '<p class="ap-instr">Una os pares</p><div class="ap-pares"><div>' + q.esq.map(function (k) {
      return '<button type="button" class="ap-par' + (q.feitos[k] ? ' feito' : '') + (q.selE === k ? ' sel' : '') + '" data-ap-pe="' + k + '"' + (q.feitos[k] ? ' disabled' : '') + '>' + apEsc(q.itens[k].pt) + '</button>';
    }).join('') + '</div><div>' + q.dir.map(function (k) {
      return '<button type="button" class="ap-par' + (q.feitos[k] ? ' feito' : '') + (q.selD === k ? ' sel' : '') + '" data-ap-pd="' + k + '"' + (q.feitos[k] ? ' disabled' : '') + ' lang="' + A.L.html + '">' + apEsc(q.itens[k].alvo) + '</button>';
    }).join('') + '</div></div>';
  }
  h += apRodape(q) + '</div>';
  return h;
}
function apBotaoSom(txt) { return apTemTTS() ? ' <button type="button" class="id-ouvir" data-ap-som="' + apEsc(txt) + '" aria-label="Ouvir">▶</button>' : ''; }
function apRodape(q) {
  var A = AP.licao;
  if (A.estado === 'resposta') {
    var ok = A.ultimoCerto, p = q.p || {};
    var txt = ok ? 'Certo!' : (q.tipo === 'pares' ? 'Quase!' : 'Resposta certa:');
    var det = (!ok && q.p) ? '<span lang="' + A.L.html + '">' + apEsc(q.tipo === 'alvo2pt' || q.tipo === 'ouvir' ? p.pt : p.alvo) + '</span>' + (p.pron && q.tipo !== 'alvo2pt' && q.tipo !== 'ouvir' ? ' <small>' + apEsc(p.pron) + '</small>' : '') : (ok && q.p && q.tipo !== 'pt2alvo' && q.tipo !== 'alvo2pt' ? '<small>' + apEsc(p.alvo) + (p.pron ? ' · ' + apEsc(p.pron) : '') + '</small>' : '');
    if (ok && q.p && (q.tipo === 'pt2alvo' || q.tipo === 'alvo2pt')) det = '<small>' + apEsc(p.alvo) + (p.pron ? ' · ' + apEsc(p.pron) : '') + ' = ' + apEsc(p.pt) + '</small>';
    return '<div class="ap-rodape ' + (ok ? 'ok' : 'mal') + '" role="status"><div><strong>' + (ok ? '✔ ' : '✖ ') + txt + '</strong> ' + det + '</div><button type="button" class="btn ap-continuar" data-ap-seguinte>Continuar</button></div>';
  }
  if (q.tipo === 'pares') return '';
  var pronto = (q.tipo === 'escrever') ? true : (q.tipo === 'ordenar' ? (q.resp || []).length > 0 : A.sel !== null);
  return '<div class="ap-rodape"><button type="button" class="btn ap-continuar" data-ap-verificar' + (pronto ? '' : ' disabled') + '>Verificar</button></div>';
}

/* ---------- Corrigir e avançar ---------- */
function apResultado(certo, q) {
  var A = AP.licao, d = apCarregar();
  A.estado = 'resposta'; A.ultimoCerto = certo;
  if (certo) { A.certas++; if (q.p) { var k = A.L.id + '|' + q.p.alvo; if (d.erros[k]) { d.erros[k]--; if (d.erros[k] <= 0) delete d.erros[k]; } } }
  else {
    A.erros++; A.vidas--;
    if (q.p) { var k2 = A.L.id + '|' + q.p.alvo; d.erros[k2] = (d.erros[k2] || 0) + 1;
      if (!A.unidade.prova && !A.repetidas[k2] && A.qs.length < 14) { A.repetidas[k2] = true; A.qs.push(apPerguntaEscolha(A.L, q.p, 'pt2alvo', q.p.tema || A.unidade.id)); }
    }
  }
  apGuardar();
}
function apVerificar() {
  var A = AP.licao; if (!A || A.estado !== 'pergunta') return;
  var q = A.qs[A.i], certo = false;
  if (q.tipo === 'alvo2pt' || q.tipo === 'pt2alvo' || q.tipo === 'ouvir' || q.tipo === 'completar') { if (A.sel === null) return; certo = q.ops[A.sel].certo; }
  else if (q.tipo === 'escrever') {
    var inp = document.getElementById('ap-escrita'), v = inp ? inp.value : ''; q.escrito = v;
    var n = apNorm(v), alvo = [apNorm(q.p.alvo), apNorm(q.p.pron)].filter(Boolean);
    certo = n.length > 0 && alvo.indexOf(n) >= 0;
    if (A.L.id !== 'ja' && A.L.id !== 'zh') certo = n.length > 0 && apNorm(q.p.alvo) === n;
  } else if (q.tipo === 'ordenar') {
    var frase = q.resp.map(function (b) { return q.banco[b]; }).join(' ');
    certo = apNorm(frase) === apNorm(q.tokens.join(' '));
  }
  apResultado(certo, q); apDesenhar();
}
function apSeguinte() {
  var A = AP.licao; if (!A) return;
  if (A.vidas <= 0) { A.estado = 'falhou'; apDesenhar(); return; }
  A.i++; A.sel = null; A.estado = 'pergunta';
  if (A.i >= A.qs.length) { apConcluir(); return; }
  apDesenhar();
}
function apConcluir() {
  var A = AP.licao, d = apCarregar(), tot = A.certas + A.erros;
  A.xp = A.certas * 10 + (A.erros === 0 ? 10 : 0) + (A.unidade.prova ? 30 : 0);
  A.estrelas = A.erros <= 1 ? 3 : (A.erros <= 3 ? 2 : 1);
  d.xp += A.xp;
  var hoje = apHoje();
  if (d.ultimo !== hoje) { var ont = new Date(); ont.setDate(ont.getDate() - 1); d.streak = (d.ultimo === apHoje(ont)) ? d.streak + 1 : 1; d.ultimo = hoje; }
  if (A.modo !== 'rev' && A.modo !== 'quiz') {
    var pr = apProgresso(A.L.id), ant = pr.unidades[A.unidade.id];
    pr.unidades[A.unidade.id] = { estrelas: Math.max(ant ? ant.estrelas : 0, A.estrelas), feitas: (ant ? ant.feitas : 0) + 1 };
  }
  apGuardar(); A.estado = 'fim'; apDesenhar();
}
function apFimHtml() {
  var A = AP.licao, tot = A.certas + A.erros;
  return '<div class="ap-licao ap-fim"><p class="ap-instr">' + (A.unidade.prova ? 'Prova superada' : 'Lição concluída') + '</p><h2 class="ap-grande">' + (A.estrelas === 3 ? 'Excelente!' : (A.estrelas === 2 ? 'Muito bem!' : 'Concluída!')) + '</h2>' +
    '<p class="ap-estrelas" aria-label="' + A.estrelas + ' estrelas">' + '★'.repeat(A.estrelas) + '☆'.repeat(3 - A.estrelas) + '</p>' +
    '<div class="ap-resumo"><span class="ap-chip">⚡ +' + A.xp + ' XP</span><span class="ap-chip">✔ ' + A.certas + ' certas</span><span class="ap-chip">✖ ' + A.erros + ' erros</span></div>' +
    '<p>' + (A.erros ? 'Os erros ficam guardados para a revisão.' : 'Sem erros. Bom trabalho.') + '</p>' +
    '<div class="ap-rodape"><button type="button" class="btn ap-continuar" data-ap-fim>Continuar</button></div></div>';
}
function apFalhouHtml() {
  var A = AP.licao;
  return '<div class="ap-licao ap-fim"><p class="ap-instr">' + (A.unidade.prova ? 'Prova não superada' : 'Sem vidas') + '</p><h2 class="ap-grande">Tente outra vez</h2><p>' + (A.unidade.prova ? 'Para passar, pode errar no máximo 4 perguntas. Reveja as lições e tente de novo: as perguntas mudam.' : 'Os erros ficam guardados para a revisão. Respire e repita a lição.') + '</p>' +
    '<div class="ap-rodape"><button type="button" class="btn ap-continuar" data-ap-repetir>' + (A.unidade.prova ? 'Repetir prova' : 'Repetir lição') + '</button> <button type="button" class="btn" data-ap-fim>Sair</button></div></div>';
}

/* ---------- Eventos ---------- */
document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target : null; if (!t) return;
  var el;
  if ((el = t.closest('[data-ap-licao]'))) { var p = el.getAttribute('data-ap-licao').split('|'); apIniciar(p[0], p[1]); return; }
  if ((el = t.closest('[data-ap-quiz]'))) { apIniciar(el.getAttribute('data-ap-quiz'), null, 'quiz'); return; }
  if ((el = t.closest('[data-ap-rev]'))) { apIniciar(el.getAttribute('data-ap-rev'), null, 'rev'); return; }
  if ((el = t.closest('[data-ap-apagar]'))) {
    var lid = el.getAttribute('data-ap-apagar');
    if (confirm('Apagar o progresso de ' + IDIOMAS[lid].nome + '?')) { var d = apCarregar(); delete d.idiomas[lid]; Object.keys(d.erros).forEach(function (k) { if (k.indexOf(lid + '|') === 0) delete d.erros[k]; }); apGuardar(); route(); }
    return;
  }
  var A = AP.licao; if (!A) return;
  if ((el = t.closest('[data-ap-som]'))) { apFalar(el.getAttribute('data-ap-som'), A.L.lang); return; }
  if (t.closest('[data-ap-sair]')) { if (confirm('Sair da lição? O progresso desta lição perde-se.')) { AP.licao = null; route(); } return; }
  if (t.closest('[data-ap-fim]')) { AP.licao = null; route(); return; }
  if (t.closest('[data-ap-repetir]')) { var u = A.unidade, m = A.modo, l = A.L; AP.licao = null; apIniciar(l.id, u.id, m); return; }
  if (t.closest('[data-ap-verificar]')) { apVerificar(); return; }
  if (t.closest('[data-ap-seguinte]')) { apSeguinte(); return; }
  var q = A.qs[A.i]; if (!q || A.estado !== 'pergunta') return;
  if ((el = t.closest('[data-ap-op]'))) { A.sel = Number(el.getAttribute('data-ap-op')); apDesenhar(); return; }
  if ((el = t.closest('[data-ap-poe]'))) { q.resp.push(Number(el.getAttribute('data-ap-poe'))); apDesenhar(); return; }
  if ((el = t.closest('[data-ap-tira]'))) { var b = Number(el.getAttribute('data-ap-tira')); q.resp = q.resp.filter(function (x) { return x !== b; }); apDesenhar(); return; }
  if (q.tipo === 'pares' && ((el = t.closest('[data-ap-pe]')) || (el = t.closest('[data-ap-pd]')))) {
    if (el.hasAttribute('data-ap-pe')) q.selE = Number(el.getAttribute('data-ap-pe')); else q.selD = Number(el.getAttribute('data-ap-pd'));
    if (q.selE !== undefined && q.selD !== undefined) {
      if (q.selE === q.selD) { q.feitos[q.selE] = true; if (!q.erro) A.certas += 0; }
      else { if (!q.errou) { q.errou = true; A.erros++; A.vidas--; var d2 = apCarregar(); var k = A.L.id + '|' + q.itens[q.selE].alvo; d2.erros[k] = (d2.erros[k] || 0) + 1; apGuardar(); } }
      q.selE = q.selD = undefined;
      if (Object.keys(q.feitos).length === q.itens.length) { if (!q.errou) A.certas++; A.estado = 'resposta'; A.ultimoCerto = !q.errou; }
      else if (A.vidas <= 0) { A.estado = 'resposta'; A.ultimoCerto = false; }
    }
    apDesenhar(); return;
  }
});
document.addEventListener('keydown', function (e) {
  var A = AP.licao; if (!A) return;
  if (e.key === 'Enter') {
    if (A.estado === 'resposta') { e.preventDefault(); apSeguinte(); }
    else if (A.estado === 'pergunta' && e.target && e.target.id === 'ap-escrita') { e.preventDefault(); apVerificar(); }
  }
});
document.addEventListener('change', function (e) {
  if (e.target && e.target.id === 'ap-abrir') { apCarregar().abrirTudo = e.target.checked; apGuardar(); route(); }
});
document.addEventListener('input', function (e) { if (e.target && e.target.id === 'ap-escrita' && AP.licao) { var q = AP.licao.qs[AP.licao.i]; if (q) q.escrito = e.target.value; } });
window.addEventListener('hashchange', function () { document.body.classList.remove('ap-em-licao'); if (AP.licao && location.hash.indexOf('#aprender') !== 0) AP.licao = null; });
