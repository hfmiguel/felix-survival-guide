/* Estoque: alimentos do guia com quantidade e valor energético.
   O catálogo sai dos alimentos que têm «kcal por 100 g» nas suas fichas (bd/alimentos.js, nos9.js e outros).
   Só entram alimentos com valor registado. Fica guardado neste aparelho (localStorage). */

var ESTOQUE_ITENS = [];        // [{ id, g }]  g = gramas
var ESTOQUE_ARMADO = false;
var ESTOQUE_BUSCA = '';        // última pesquisa, para a página não perder o texto
var ESTOQUE_KJ_POR_KCAL = 4.184;
var ESTOQUE_DOC = null;        // documento na conta, quando há ligação
var ESTOQUE_PENDENTES = 0;     // escritas na conta ainda não confirmadas
var ESTOQUE_ERRO = false;      // a última escrita na conta falhou
var ESTOQUE_MSG = '';          // confirmação da última adição

function estoqueCarregar() {
  var v = LOCAL.ler('manual-estoque');
  ESTOQUE_ITENS = Array.isArray(v) ? v.filter(function (x) { return x && x.id && x.g > 0; }) : [];
}
// Guarda neste aparelho e, quando há ligação, na conta (com as mesmas proteções das Listas)
function estoqueGravar() {
  LOCAL.gravar('manual-estoque', ESTOQUE_ITENS);
  if (!ESTOQUE_DOC) return;
  var copia = JSON.parse(JSON.stringify({ itens: ESTOQUE_ITENS }));
  ESTOQUE_PENDENTES++;
  Promise.resolve().then(function () { return ESTOQUE_DOC.set(copia); }).then(function () {
    ESTOQUE_PENDENTES--; ESTOQUE_ERRO = false; estoqueAtualizaAviso();
  }, function () {
    ESTOQUE_PENDENTES--; ESTOQUE_ERRO = true; estoqueAtualizaAviso();
  });
}
// Ligação à conta: a conta é lida; se estiver vazia e este aparelho tiver alimentos, envia-os
async function estoqueIniciar() {
  try {
    var db = await window.claude.use('db');
    var user = await window.claude.use('user');
    var uid = user ? await user.id() : null;
    if (!(db && uid)) { estoqueAtualizaAviso(); return; }
    ESTOQUE_DOC = db.doc('data/users/' + uid + '/estoque');
    ESTOQUE_DOC.onSnapshot(function (snap) {
      if (ESTOQUE_PENDENTES > 0 || ESTOQUE_ERRO) return;
      var d = snap.exists ? snap.data() : null;
      if (!(d && Array.isArray(d.itens)) && ESTOQUE_ITENS.length) {
        ESTOQUE_DOC.set({ itens: ESTOQUE_ITENS }).catch(function () {});
        return;
      }
      ESTOQUE_ITENS = (d && d.itens) || [];
      LOCAL.gravar('manual-estoque', ESTOQUE_ITENS);
      estoqueAtualizaTudo();
    }, function () { ESTOQUE_DOC = null; estoqueAtualizaAviso(); });
    estoqueAtualizaAviso();
  } catch (e) { estoqueAtualizaAviso(); }
}
function estoqueAtualizaAviso() {
  var el = document.getElementById('e-aviso');
  if (!el) return;
  el.innerHTML = ESTOQUE_ERRO
    ? '<p class="note">Não foi possível guardar na conta. O estoque fica neste aparelho e tenta-se guardar outra vez na próxima alteração.</p>'
    : (ESTOQUE_DOC ? '' : '<p class="note">Sem ligação à conta nesta visita: o estoque fica só neste aparelho.</p>');
}

function estoqueNorm(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
function estoqueEsc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function estoqueNum(v, casas) {
  return (Math.round(v * Math.pow(10, casas || 0)) / Math.pow(10, casas || 0)).toLocaleString('pt-PT', { maximumFractionDigits: casas || 0 });
}

// Categoria e subcategoria de um alimento, segundo o índice (CATS)
function estoqueCaminho(id) {
  var achado = null;
  if (typeof CATS !== 'undefined') {
    CATS.forEach(function (c) {
      (c.subs || []).forEach(function (s) {
        if (!achado && s.itens && s.itens.indexOf(id) >= 0) achado = { cat: c.nome, sub: s.nome };
      });
    });
  }
  return achado || { cat: (NOS[id] && NOS[id].cat) || 'Outros', sub: '' };
}

// Catálogo: todos os registos com valor calórico por 100 g
function estoqueCatalogo() {
  var lista = [];
  Object.keys(NOS).forEach(function (id) {
    var rec = NOS[id];
    if (!rec || !rec.secoes) return;
    var html = rec.secoes.map(function (s) { return typeof s[1] === 'string' ? s[1] : ''; }).join(' ');
    var m = /<strong>\s*(\d+(?:[.,]\d+)?)\s*kcal por 100 g/.exec(html);
    if (!m) return;
    var c = estoqueCaminho(id);
    lista.push({ id: id, nome: rec.nome, kcalPor100: parseFloat(m[1].replace(',', '.')), cat: c.cat, sub: c.sub });
  });
  lista.sort(function (a, b) {
    return (a.cat + a.sub + a.nome).localeCompare(b.cat + b.sub + b.nome, 'pt-PT');
  });
  return lista;
}
function estoqueInfo(id) {
  return estoqueCatalogo().filter(function (x) { return x.id === id; })[0] || null;
}

// Linhas do estoque, só com alimentos que têm valor calórico
function estoqueLinhas() {
  var cat = estoqueCatalogo(), linhas = [], semValor = 0;
  ESTOQUE_ITENS.forEach(function (x) {
    var info = cat.filter(function (c) { return c.id === x.id; })[0];
    if (!info) { semValor++; return; }
    linhas.push({ id: x.id, nome: info.nome, cat: info.cat, sub: info.sub, kcalPor100: info.kcalPor100,
      g: x.g, kcal: info.kcalPor100 * x.g / 100 });
  });
  linhas.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt-PT'); });
  linhas.semValor = semValor;
  return linhas;
}
function estoqueKcalTotal() {
  return estoqueLinhas().reduce(function (s, l) { return s + l.kcal; }, 0);
}
// Dias ao consumo de referência do grupo, ou null se não há pessoas
function estoqueDias(kcal) {
  var r = pessoasResumo();
  if (!r.n || !(r.kcal > 0)) return null;
  return kcal / r.kcal;
}

function estoqueAdicionar(id) {
  var inp = document.getElementById('e-g-' + id);
  var g = parseFloat(String(inp ? inp.value : '').replace(',', '.'));
  if (!(g > 0)) return;
  var item = ESTOQUE_ITENS.filter(function (x) { return x.id === id; })[0];
  if (item) item.g += g; else ESTOQUE_ITENS.push({ id: id, g: g });
  var info = estoqueInfo(id);
  ESTOQUE_MSG = 'Adicionado: ' + (info ? info.nome : id) + ', ' + estoqueNum(g) + ' g. Pode pesquisar outro alimento.';
  estoqueGravar();
  estoqueAtualizaTudo();
}
function estoqueAlterar(id, valor) {
  var g = parseFloat(String(valor).replace(',', '.'));
  var item = ESTOQUE_ITENS.filter(function (x) { return x.id === id; })[0];
  if (!item) return;
  if (!(g > 0)) { estoqueRemover(id); return; }
  item.g = g;
  estoqueGravar();
  estoqueAtualizaTudo();
}
function estoqueRemover(id) {
  ESTOQUE_ITENS = ESTOQUE_ITENS.filter(function (x) { return x.id !== id; });
  estoqueGravar();
  estoqueAtualizaTudo();
}
// Apagar tudo em dois cliques
function estoqueLimpar() {
  if (!ESTOQUE_ARMADO) { ESTOQUE_ARMADO = true; estoqueAtualizaTudo(); setTimeout(function () { ESTOQUE_ARMADO = false; estoqueAtualizaTudo(); }, 4000); return; }
  ESTOQUE_ARMADO = false;
  ESTOQUE_ITENS = [];
  estoqueGravar();
  estoqueAtualizaTudo();
}

// Resultados da pesquisa: nome, categoria ou subcategoria (todas as palavras têm de bater)
function estoqueResultadosHtml(q) {
  var cat = estoqueCatalogo();
  var palavras = estoqueNorm(q).trim().split(/\s+/).filter(Boolean);
  if (!palavras.length) {
    var cats = {};
    cat.forEach(function (c) { cats[c.cat] = (cats[c.cat] || 0) + 1; });
    return '<p class="note">Escreva um nome ou uma categoria. Ou escolha uma categoria:</p><div class="chips">' +
      Object.keys(cats).map(function (k) {
        return '<button class="chip" data-e-q="' + estoqueEsc(k) + '">' + estoqueEsc(k) + ' (' + cats[k] + ')</button>';
      }).join('') + '</div>';
  }
  var achados = cat.filter(function (c) {
    var texto = estoqueNorm(c.nome + ' ' + c.cat + ' ' + c.sub);
    return palavras.every(function (w) { return texto.indexOf(w) >= 0; });
  });
  if (!achados.length) return '<p class="note">Nenhum alimento com valor calórico registado para «' + estoqueEsc(q) + '».</p>';
  var mostrar = achados.slice(0, 80);
  return '<p class="note">' + achados.length + ' resultado' + (achados.length === 1 ? '' : 's') + (achados.length > 80 ? ' (a mostrar 80: refine a pesquisa)' : '') + '.</p>' +
    '<ul style="list-style:none;padding:0;margin:0">' + mostrar.map(function (c) {
      return '<li style="border-bottom:1px dashed currentColor;padding:8px 0">' +
        '<div><strong>' + estoqueEsc(c.nome) + '</strong> <span class="note">' + estoqueEsc(c.cat) + (c.sub ? ' › ' + estoqueEsc(c.sub) : '') + '</span></div>' +
        '<div class="note">' + estoqueNum(c.kcalPor100) + ' kcal por 100 g</div>' +
        '<div style="margin-top:4px"><label>Gramas <input type="number" min="1" step="10" value="100" id="e-g-' + estoqueEsc(c.id) + '" style="width:6em"></label> ' +
        '<button class="chip" data-e-add="' + estoqueEsc(c.id) + '">Adicionar</button></div></li>';
    }).join('') + '</ul>';
}

function estoqueStockHtml() {
  var linhas = estoqueLinhas();
  if (!ESTOQUE_ITENS.length) return '<p class="note">O estoque está vazio. Pesquise um alimento acima e adicione-o com a quantidade em gramas.</p>';
  var kc = linhas.reduce(function (s, l) { return s + l.kcal; }, 0);
  var dias = estoqueDias(kc);
  var h = '<div class="stats" style="flex-wrap:wrap;gap:12px">' +
    '<div class="stat"><span class="stat-num">' + linhas.length + '</span><span class="stat-lbl">alimentos</span></div>' +
    '<div class="stat"><span class="stat-num">' + estoqueNum(kc) + '</span><span class="stat-lbl">kcal no total</span></div>' +
    '<div class="stat"><span class="stat-num">' + estoqueNum(kc * ESTOQUE_KJ_POR_KCAL) + '</span><span class="stat-lbl">kJ no total</span></div>' +
    '</div>';
  h += dias === null
    ? '<p class="note">Cadastre as pessoas no separador Pessoas para ver quantos dias dura ao consumo de referência.</p>'
    : '<p>Ao consumo de referência do grupo, dura cerca de <strong>' + estoqueNum(dias, 1) + ' dias</strong>.</p>';
  h += '<ul style="list-style:none;padding:0;margin:8px 0">' + linhas.map(function (l) {
    return '<li style="border-bottom:1px dashed currentColor;padding:10px 0">' +
      '<div><strong>' + estoqueEsc(l.nome) + '</strong></div>' +
      '<div class="note">' + estoqueEsc(l.cat) + (l.sub ? ' › ' + estoqueEsc(l.sub) : '') + '</div>' +
      '<div class="note">' + estoqueNum(l.kcal) + ' kcal · ' + estoqueNum(l.kcal * ESTOQUE_KJ_POR_KCAL) + ' kJ</div>' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px">' +
      '<label>Gramas <input type="number" min="1" step="10" value="' + l.g + '" data-e-g="' + estoqueEsc(l.id) + '" aria-label="Gramas de ' + estoqueEsc(l.nome) + '" style="width:6em"></label>' +
      '<button class="chip" data-e-rem="' + estoqueEsc(l.id) + '">Remover</button></div></li>';
  }).join('') + '</ul>';
  if (linhas.semValor) h += '<p class="note">' + linhas.semValor + ' item(ns) guardado(s) já não têm valor calórico no guia e não entram no total.</p>';
  h += '<p><button class="chip" data-e-limpar="1">' + (ESTOQUE_ARMADO ? 'Confirmar: apagar tudo' : 'Limpar estoque') + '</button></p>';
  return h;
}

function estoqueAtualizaTudo() {
  var r = document.getElementById('e-stock');
  if (r) r.innerHTML = estoqueStockHtml();
  var res = document.getElementById('e-busca');
  var lista = document.getElementById('e-resultados');
  var msg = document.getElementById('e-msg');
  if (msg) msg.innerHTML = ESTOQUE_MSG ? '<p class="note" role="status"><strong>' + estoqueEsc(ESTOQUE_MSG) + '</strong></p>' : '';
  if (lista && res) lista.innerHTML = estoqueResultadosHtml(res.value);
}

// Página do estoque
function renderEstoque() {
  return '<h2>Estoque</h2>' +
    '<p class="note">Alimentos do guia, com as calorias e a energia de cada um. Os valores são por 100 g, e o total é calculado pela quantidade que registar. ' +
    'Proteína, gordura e hidratos de carbono não constam das fontes do guia: por confirmar.</p>' +
    '<p><label class="search-label" for="e-busca">Procurar alimento, por nome ou categoria</label>' +
    '<input id="e-busca" class="search" type="search" placeholder="Ex.: feijão, fruta, enlatados" value="' + estoqueEsc(ESTOQUE_BUSCA) + '"></p>' +
    '<div id="e-aviso"></div>' +
    '<div id="e-msg" aria-live="polite">' + (ESTOQUE_MSG ? '<p class="note"><strong>' + estoqueEsc(ESTOQUE_MSG) + '</strong></p>' : '') + '</div>' +
    '<div id="e-resultados">' + estoqueResultadosHtml(ESTOQUE_BUSCA) + '</div>' +
    '<h3>No estoque</h3>' +
    '<div id="e-stock">' + estoqueStockHtml() + '</div>' +
    '<p class="note">Energia: 1 kcal = 4,184 kJ. Os valores vêm das fichas do guia; veja a fonte em cada uma.</p>';
}

// Resumo para o Início do abrigo (só se houver estoque)
function estoqueResumoInicio() {
  var linhas = estoqueLinhas();
  if (!linhas.length) return '';
  var kc = linhas.reduce(function (s, l) { return s + l.kcal; }, 0);
  var dias = estoqueDias(kc);
  return '<h3>Estoque de alimentos</h3>' +
    '<p>' + linhas.length + ' alimentos · ' + estoqueNum(kc) + ' kcal' +
    (dias === null ? '' : ' · cerca de ' + estoqueNum(dias, 1) + ' dias ao consumo de referência') + '.</p>' +
    '<p class="note"><a href="#abrigo-estoque">Ver ou alterar o estoque</a></p>';
}

// Eventos
document.addEventListener('input', function (e) {
  if (e.target && e.target.id === 'e-busca') {
    ESTOQUE_BUSCA = e.target.value;
    var lista = document.getElementById('e-resultados');
    if (lista) lista.innerHTML = estoqueResultadosHtml(ESTOQUE_BUSCA);
  }
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t && t.hasAttribute && t.hasAttribute('data-e-g')) estoqueAlterar(t.getAttribute('data-e-g'), t.value);
});
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var b;
  if ((b = t.closest('[data-e-add]'))) { estoqueAdicionar(b.getAttribute('data-e-add')); return; }
  if ((b = t.closest('[data-e-rem]'))) { estoqueRemover(b.getAttribute('data-e-rem')); return; }
  if (t.closest('[data-e-limpar]')) { estoqueLimpar(); return; }
  if ((b = t.closest('[data-e-q]'))) {
    ESTOQUE_BUSCA = b.getAttribute('data-e-q');
    var busca = document.getElementById('e-busca');
    if (busca) busca.value = ESTOQUE_BUSCA;
    var lista = document.getElementById('e-resultados');
    if (lista) lista.innerHTML = estoqueResultadosHtml(ESTOQUE_BUSCA);
  }
});

estoqueCarregar();
estoqueIniciar();
