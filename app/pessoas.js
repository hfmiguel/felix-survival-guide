/* Gestão de pessoas: cadastro, filtros, lista ou cartões, detalhe por pessoa e resumo geral.
   Valores de referência gerais; ajuste sempre à situação real de cada pessoa. */
var PESSOAS = [];
var pessoasCol = null;
var pessoasSemDb = false;
var PESSOAS_SEL = null;
var PESSOAS_VISTA = 'lista';
var PESSOAS_FILTRO = { q: '', sexo: 'todos', faixa: 'todas', med: 'todos' };
var PESSOAS_STOCK = { agua: '', kcal: '' };
var PESSOAS_FAIXAS = { adulto: 'Adulto', 'criança': 'Criança', idoso: 'Idoso' };
var PESSOAS_REF = {
  agua: { adulto: 2.5, 'criança': 1.5, idoso: 2 },
  kcal: { adulto: 2200, 'criança': 1600, idoso: 1800 }
};

/* Guarda as pessoas neste aparelho */
function pessoasGuardarLocal() {
  LOCAL.gravar('manual-pessoas', PESSOAS);
}

/* Uma pessoa é um registo com id «p…» e nome. A mesma pasta da conta guarda também o estoque
   («estoque») e as listas («listas»): esses não são pessoas e nunca se apagam daqui. */
function pessoaValida(p) {
  return !!p && typeof p.id === 'string' && p.id.charAt(0) === 'p' && typeof p.nome === 'string' && p.nome.trim() !== '';
}

async function pessoasIniciar() {
  /* Primeiro, o que está guardado neste aparelho: funciona sem internet */
  PESSOAS = (LOCAL.ler('manual-pessoas') || []).filter(pessoaValida);
  pessoasAtualiza();
  try {
    var db = await window.claude.use('db');
    var user = await window.claude.use('user');
    var uid = user ? await user.id() : null;
    if (db && uid) {
      pessoasCol = db.collection('data/users/' + uid);
      pessoasCol.onSnapshot(function (snap) {
        var docs = snap.docs.filter(function (d) { return d.exists && pessoaValida(Object.assign({ id: d.id }, d.data())); });
        if (!docs.length && PESSOAS.length) {
          /* A conta não tem pessoas e este aparelho tem: envia-as para a conta */
          PESSOAS.forEach(function (p) { pessoasCol.doc(p.id).set(p).catch(function () {}); });
          return;
        }
        PESSOAS = docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
        pessoasGuardarLocal();
        pessoasAtualiza();
      }, function () { pessoasCol = null; pessoasSemDb = !LOCAL_OK; pessoasAtualiza(); });
      return;
    }
  } catch (e) {}
  pessoasSemDb = !LOCAL_OK;
  pessoasAtualiza();
}

/* Necessidades básicas de uma pessoa */
function pessoasNecessidades(p) {
  var f = p.faixa, s = p.sexo, out = [];
  var agua = { adulto: 'Cerca de 2 a 3 litros por dia, mais com calor ou esforço.', 'criança': 'Cerca de 1,5 litros por dia, mais com calor. Crianças desidratam depressa.', idoso: 'Cerca de 2 litros por dia. Beber mesmo sem sede.' };
  var comida = { adulto: 'Cerca de 2000 a 2500 kcal por dia, com proteína e gordura.', 'criança': 'Cerca de 1500 a 1800 kcal, em refeições pequenas e frequentes.', idoso: 'Cerca de 1600 a 2000 kcal, com alimentos fáceis de mastigar.' };
  var abrigo = { adulto: 'Roupa em camadas e um abrigo seco.', 'criança': 'Roupa extra e um abrigo aquecido, longe de fogo.', idoso: 'Cobertor extra e abrigo aquecido. O frio afeta mais.' };
  var sono = { adulto: '7 a 9 horas.', 'criança': 'Precisa de mais descanso. É normal.', idoso: 'Sono mais leve. Manter o calor à noite.' };
  out.push({ cat: 'Água', texto: agua[f], tipo: 'basico' });
  out.push({ cat: 'Alimentação', texto: comida[f], tipo: 'basico' });
  out.push({ cat: 'Abrigo e roupa', texto: abrigo[f], tipo: 'basico' });
  out.push({ cat: 'Sono', texto: sono[f], tipo: 'basico' });
  out.push({ cat: 'Higiene', texto: 'Mãos limpas antes de comer e pés secos.' + (s === 'feminino' ? ' Produtos de higiene feminina e um espaço privado para os usar.' : ''), tipo: 'basico' });
  if (f === 'criança') out.push({ cat: 'Atenção', texto: 'Não ficar sozinha perto de água, fogo ou animais. Vigiar quedas e levar objetos à boca.', tipo: 'atencao' });
  if (f === 'idoso') out.push({ cat: 'Atenção', texto: 'Risco de quedas e de hipotermia. Vigiar confusão e cansaço.', tipo: 'atencao' });
  if (p.medicacao) out.push({ cat: 'Atenção', texto: 'Tem medicação habitual. Levar stock suficiente e guardar num local seco.', tipo: 'atencao' });
  if (p.notas) out.push({ cat: 'Notas', texto: p.notas, tipo: 'atencao' });
  out.push({ cat: 'Não se preocupe', texto: 'Sabão neutro, água fervida e pano limpo chegam para a maioria dos casos.', tipo: 'tranquilo' });
  return out;
}

function pessoasFiltradas() {
  var q = PESSOAS_FILTRO.q.toLowerCase().trim();
  return PESSOAS.filter(function (p) {
    if (q && String(p.nome).toLowerCase().indexOf(q) < 0) return false;
    if (PESSOAS_FILTRO.sexo !== 'todos' && p.sexo !== PESSOAS_FILTRO.sexo) return false;
    if (PESSOAS_FILTRO.faixa !== 'todas' && p.faixa !== PESSOAS_FILTRO.faixa) return false;
    if (PESSOAS_FILTRO.med === 'sim' && !p.medicacao) return false;
    if (PESSOAS_FILTRO.med === 'nao' && p.medicacao) return false;
    return true;
  }).sort(function (a, b) { return (a.criado || 0) - (b.criado || 0); });
}

function pessoasResumo() {
  var n = PESSOAS.length;
  var porFaixa = { adulto: 0, 'criança': 0, idoso: 0 }, porSexo = { feminino: 0, masculino: 0 }, agua = 0, kcal = 0, atencao = [];
  PESSOAS.forEach(function (p) {
    porFaixa[p.faixa] = (porFaixa[p.faixa] || 0) + 1;
    porSexo[p.sexo] = (porSexo[p.sexo] || 0) + 1;
    agua += PESSOAS_REF.agua[p.faixa] || 0;
    kcal += PESSOAS_REF.kcal[p.faixa] || 0;
    pessoasNecessidades(p).forEach(function (x) {
      if (x.tipo === 'atencao' && atencao.indexOf(x.texto) < 0) atencao.push(x.texto);
    });
  });
  return { n: n, porFaixa: porFaixa, porSexo: porSexo, agua: agua, kcal: kcal, atencao: atencao };
}

function pessoasMeta(p) {
  return PESSOAS_FAIXAS[p.faixa] + ' · ' + p.sexo + (p.medicacao ? ' · medicação' : '');
}

function pessoasResumoLinha(p) {
  return 'Água ' + String(PESSOAS_REF.agua[p.faixa]).replace('.', ',') + ' L · ' + PESSOAS_REF.kcal[p.faixa] + ' kcal por dia';
}

function pessoasControlesHtml() {
  var botao = function (grupo, valor, rotulo, attr) {
    var on = (attr === 'data-p-vista') ? PESSOAS_VISTA === valor : PESSOAS_FILTRO[grupo] === valor;
    return '<button type="button" class="chip" aria-pressed="' + on + '" ' + attr + '="' + valor + '">' + rotulo + '</button>';
  };
  return '<div class="p-controles">' +
    '<label class="search-label" for="p-busca">Procurar</label>' +
    '<input id="p-busca" class="search" type="search" placeholder="Nome" autocomplete="off" value="' + escAttr(PESSOAS_FILTRO.q) + '">' +
    '<div class="p-filtros" role="group" aria-label="Filtrar por sexo">' +
      botao('sexo', 'todos', 'Todos', 'data-p-sexo') + botao('sexo', 'feminino', 'Feminino', 'data-p-sexo') + botao('sexo', 'masculino', 'Masculino', 'data-p-sexo') +
    '</div>' +
    '<div class="p-filtros" role="group" aria-label="Filtrar por faixa etária">' +
      botao('faixa', 'todas', 'Todas', 'data-p-faixa') + botao('faixa', 'criança', 'Criança', 'data-p-faixa') + botao('faixa', 'adulto', 'Adulto', 'data-p-faixa') + botao('faixa', 'idoso', 'Idoso', 'data-p-faixa') +
    '</div>' +
    '<div class="p-filtros" role="group" aria-label="Filtrar por medicação">' +
      botao('med', 'todos', 'Medicação: todos', 'data-p-med') + botao('med', 'sim', 'Com medicação', 'data-p-med') + botao('med', 'nao', 'Sem medicação', 'data-p-med') +
    '</div>' +
    '<div class="p-filtros" role="group" aria-label="Escolher vista">' +
      botao(null, 'lista', 'Lista', 'data-p-vista') + botao(null, 'cards', 'Cartões', 'data-p-vista') +
    '</div>' +
  '</div>';
}

function pessoasListaHtml() {
  if (!PESSOAS.length) return '<p class="empty">Ainda não há ninguém cadastrado. Adicione uma pessoa acima.</p>';
  var lista = pessoasFiltradas();
  if (!lista.length) return '<p class="empty">Nenhuma pessoa corresponde a estes filtros.</p>';
  var itens = lista.map(function (p) {
    if (PESSOAS_VISTA === 'cards') {
      return '<button type="button" class="p-card" data-p-abrir="' + escAttr(p.id) + '" aria-pressed="' + (PESSOAS_SEL === p.id) + '">' +
        '<span class="p-card-nome">' + escAttr(p.nome) + '</span>' +
        '<span class="p-card-meta">' + pessoasMeta(p) + '</span>' +
        '<span class="p-card-linha">' + pessoasResumoLinha(p) + '</span></button>';
    }
    return '<button type="button" class="p-row" data-p-abrir="' + escAttr(p.id) + '" aria-pressed="' + (PESSOAS_SEL === p.id) + '">' +
      '<span class="p-row-nome">' + escAttr(p.nome) + '</span>' +
      '<span class="p-row-meta">' + pessoasMeta(p) + '</span></button>';
  }).join('');
  var titulo = '<p class="note">A mostrar ' + lista.length + ' de ' + PESSOAS.length + ' pessoa' + (PESSOAS.length === 1 ? '' : 's') + '.</p>';
  return titulo + '<div class="' + (PESSOAS_VISTA === 'cards' ? 'p-cards' : 'p-lista-rows') + '">' + itens + '</div>';
}

function pessoasDetalheHtml() {
  var p = PESSOAS.filter(function (x) { return x.id === PESSOAS_SEL; })[0];
  if (!p) return '';
  var nec = pessoasNecessidades(p);
  return '<section class="p-detalhe" aria-labelledby="p-det-nome">' +
    '<div class="pessoa-topo"><div><h3 id="p-det-nome">' + escAttr(p.nome) + '</h3><p class="note">' + pessoasMeta(p) + '</p></div>' +
    '<button type="button" class="chip" data-p-fechar>Fechar</button></div>' +
    '<ul class="p-lista">' + nec.map(function (x) {
      return '<li class="p-' + x.tipo + '"><b>' + x.cat + ':</b> ' + x.texto + '</li>';
    }).join('') + '</ul>' +
    '<div class="controles"><button type="button" class="chip" data-p-remover="' + escAttr(p.id) + '">Remover pessoa</button></div>' +
  '</section>';
}

function pessoasResumoHtml() {
  if (!PESSOAS.length) return '';
  var r = pessoasResumo();
  var linhas = Object.keys(PESSOAS_FAIXAS).map(function (k) { return PESSOAS_FAIXAS[k] + ': ' + (r.porFaixa[k] || 0); }).join(' · ');
  return '<h3>Resumo geral</h3>' +
    '<p class="note">Resumo de todo o grupo, independente dos filtros.</p>' +
    '<div class="stats"><div class="stat"><span class="stat-num">' + r.n + '</span><span class="stat-lbl">pessoas</span></div>' +
    '<div class="stat"><span class="stat-num">' + r.agua.toFixed(1).replace('.', ',') + ' L</span><span class="stat-lbl">água por dia (referência)</span></div></div>' +
    '<p class="note">' + linhas + ' · Alimentação de referência: cerca de ' + r.kcal + ' kcal por dia no total.</p>' +
    '<h4>O que é preciso</h4><ul class="p-lista"><li>Água: cerca de ' + r.agua.toFixed(1).replace('.', ',') + ' litros por dia, mais com calor ou esforço.</li><li>Comida: cerca de ' + r.kcal + ' kcal por dia no total.</li><li>Abrigo seco, roupa em camadas e um sítio aquecido para a noite.</li></ul>' +
    '<h4>Atenção</h4>' + (r.atencao.length ? '<ul class="p-lista">' + r.atencao.map(function (t) { return '<li class="p-atencao">' + t + '</li>'; }).join('') + '</ul>' : '<p class="note">Sem pontos de atenção específicos.</p>') +
    '<h4>Preocupar-se com</h4><ul class="p-lista"><li class="p-atencao">Água e abrigo vêm primeiro. Sem eles, o resto perde importância.</li>' + (r.porFaixa.idoso || r.porFaixa['criança'] ? '<li class="p-atencao">Com crianças ou idosos, o calor e a água são prioridade.</li>' : '') + '</ul>' +
    '<h4>Não se preocupar com</h4><ul class="p-lista"><li class="p-tranquilo">Produtos sofisticados: sabão neutro, água fervida e pano limpo chegam.</li><li class="p-tranquilo">Stock grande de comida desde o primeiro dia: o foco é água, abrigo e calor.</li></ul>';
}

function pessoasAtualizaControles() {
  var c = document.getElementById('p-controles');
  if (c) c.innerHTML = pessoasControlesHtml();
}

function pessoasAtualizaLista() {
  var lista = document.getElementById('p-lista');
  if (!lista) return;
  lista.innerHTML = pessoasListaHtml();
}

function pessoasStockResultado() {
  if (!PESSOAS.length) return '<p class="note">Cadastre pessoas para ver o cálculo.</p>';
  var r = pessoasResumo();
  var a = parseFloat(PESSOAS_STOCK.agua), k = parseFloat(PESSOAS_STOCK.kcal);
  // Comida: o total do Estoque, se houver alimentos registados
  var doEstoque = estoqueLinhas().length > 0;
  if (doEstoque) k = estoqueKcalTotal();
  if (isNaN(a) && isNaN(k)) return '<p class="note">Escreva a água ou a comida que tem.</p>';
  var dias = [];
  if (!isNaN(a) && r.agua > 0) dias.push({ n: 'água', v: a / r.agua });
  if (!isNaN(k) && r.kcal > 0) dias.push({ n: 'comida', v: k / r.kcal });
  var lim = dias.reduce(function (m, x) { return x.v < m.v ? x : m; }, dias[0]);
  var d = Math.max(0, Math.floor(lim.v));
  return '<p><strong>Dura cerca de ' + d + ' dia' + (d === 1 ? '' : 's') + '.</strong> O limite é a ' + lim.n + '.</p>' +
    dias.map(function (x) { return '<p class="note">Só ' + x.n + ': ' + Math.max(0, Math.floor(x.v)) + ' dias.</p>'; }).join('') +
    (doEstoque ? '<p class="note">A comida vem do separador Estoque (' + estoqueNum(k) + ' kcal).</p>' : '') +
    '<p class="note">Os cálculos usam o consumo de referência do grupo. Com calor forte, a água dura menos.</p>';
}

function pessoasStockHtml() {
  return '<h4>Quanto dura o stock?</h4><div class="p-linha"><div><label class="search-label" for="s-agua">Água disponível (litros)</label>' +
    '<input id="s-agua" class="search" type="number" min="0" step="0.5" inputmode="decimal" value="' + escAttr(PESSOAS_STOCK.agua) + '"></div>' +
    '<div><label class="search-label" for="s-kcal">Comida disponível (kcal)</label>' +
    '<input id="s-kcal" class="search" type="number" min="0" step="100" inputmode="numeric" value="' + escAttr(PESSOAS_STOCK.kcal) + '"></div></div>' +
    '<p class="note">Referência: 1 kg de arroz cru tem cerca de 3600 kcal; 1 kg de feijão seco, cerca de 3400 kcal. Se tiver alimentos no separador Estoque, a comida conta a partir desse total e este campo não é usado.</p>' +
    '<div id="s-resultado" aria-live="polite">' + pessoasStockResultado() + '</div>';
}

function pessoasAtualiza() {
  if (!document.getElementById('p-lista')) return;
  if (PESSOAS_SEL && !PESSOAS.some(function (p) { return p.id === PESSOAS_SEL; })) PESSOAS_SEL = null;
  pessoasAtualizaControles();
  pessoasAtualizaLista();
  document.getElementById('p-detalhe').innerHTML = pessoasDetalheHtml();
  document.getElementById('p-resumo').innerHTML = pessoasResumoHtml() + (PESSOAS.length ? pessoasStockHtml() : '');
  document.getElementById('p-aviso').innerHTML = pessoasSemDb
    ? '<p class="note">Sem armazenamento disponível nesta visita: os dados desaparecem ao sair da página.</p>' : '';
}

function renderPessoas() {
  document.title = 'Pessoas · Félix Survival Guide';
  document.getElementById('crumbs').innerHTML = 'Pessoas';
  return '<p class="eyebrow">Gestão de pessoas</p><h2>Pessoas</h2>' +
    '<p class="lede">Cadastre quem está consigo. Toque numa pessoa para ver o que precisa.</p>' +
    '<div id="p-aviso"></div>' +
    '<div class="p-form"><label class="search-label" for="p-nome">Nome ou apelido</label>' +
    '<input id="p-nome" class="search" type="text" autocomplete="off">' +
    '<div class="p-linha"><div><label class="search-label" for="p-sexo">Sexo</label><select id="p-sexo" class="search"><option value="feminino">Feminino</option><option value="masculino">Masculino</option></select></div>' +
    '<div><label class="search-label" for="p-faixa">Faixa etária</label><select id="p-faixa" class="search"><option value="adulto">Adulto</option><option value="criança">Criança</option><option value="idoso">Idoso</option></select></div></div>' +
    '<label class="som"><input type="checkbox" id="p-med"> Toma medicação habitual</label>' +
    '<label class="search-label" for="p-notas">Notas (alergias, condições, cuidados)</label><input id="p-notas" class="search" type="text" autocomplete="off">' +
    '<div class="controles"><button type="button" class="chip" id="p-add">Adicionar pessoa</button></div></div>' +
    '<h3>Cadastradas</h3>' +
    '<div id="p-controles">' + pessoasControlesHtml() + '</div>' +
    '<div id="p-lista"></div>' +
    '<div id="p-detalhe"></div>' +
    '<div id="p-resumo"></div>';
}

function pessoasAdicionar() {
  var nome = document.getElementById('p-nome').value.trim();
  if (!nome) { document.getElementById('p-nome').focus(); return; }
  var p = {
    nome: nome,
    sexo: document.getElementById('p-sexo').value,
    faixa: document.getElementById('p-faixa').value,
    medicacao: document.getElementById('p-med').checked,
    notas: document.getElementById('p-notas').value.trim(),
    criado: Date.now()
  };
  p.id = 'p' + Date.now() + Math.floor(Math.random() * 1000);
  PESSOAS.push(p);
  pessoasGuardarLocal();
  if (pessoasCol) pessoasCol.doc(p.id).set(p).catch(function () {});
  ['p-nome', 'p-notas'].forEach(function (id) { document.getElementById(id).value = ''; });
  document.getElementById('p-med').checked = false;
  pessoasAtualiza();
}

function pessoasRemover(id) {
  if (PESSOAS_SEL === id) PESSOAS_SEL = null;
  PESSOAS = PESSOAS.filter(function (p) { return p.id !== id; });
  pessoasGuardarLocal();
  if (pessoasCol) pessoasCol.doc(id).delete().catch(function () {});
  pessoasAtualiza();
}

document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('#p-add')) { pessoasAdicionar(); return; }
  var f = t.closest('[data-p-sexo],[data-p-faixa],[data-p-med]');
  if (f) {
    if (f.hasAttribute('data-p-sexo')) PESSOAS_FILTRO.sexo = f.getAttribute('data-p-sexo');
    if (f.hasAttribute('data-p-faixa')) PESSOAS_FILTRO.faixa = f.getAttribute('data-p-faixa');
    if (f.hasAttribute('data-p-med')) PESSOAS_FILTRO.med = f.getAttribute('data-p-med');
    pessoasAtualiza(); return;
  }
  var v = t.closest('[data-p-vista]');
  if (v) { PESSOAS_VISTA = v.getAttribute('data-p-vista'); pessoasAtualiza(); return; }
  var a = t.closest('[data-p-abrir]');
  if (a) {
    PESSOAS_SEL = a.getAttribute('data-p-abrir');
    pessoasAtualiza();
    var det = document.getElementById('p-detalhe');
    if (det && det.scrollIntoView) det.scrollIntoView({ block: 'start' });
    return;
  }
  if (t.closest('[data-p-fechar]')) { PESSOAS_SEL = null; pessoasAtualiza(); return; }
  var r = t.closest('[data-p-remover]');
  if (r) pessoasRemover(r.getAttribute('data-p-remover'));
});

document.addEventListener('input', function (e) {
  if (e.target && (e.target.id === 's-agua' || e.target.id === 's-kcal')) {
    PESSOAS_STOCK[e.target.id === 's-agua' ? 'agua' : 'kcal'] = e.target.value;
    var res = document.getElementById('s-resultado');
    if (res) res.innerHTML = pessoasStockResultado();
    return;
  }
  if (e.target && e.target.id === 'p-busca') {
    PESSOAS_FILTRO.q = e.target.value;
    pessoasAtualizaLista();
  }
});

pessoasIniciar();
