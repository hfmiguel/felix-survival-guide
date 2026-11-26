/* Temas do utilizador: pede um tema, gera um prompt para uma LLM (com o conteúdo atual, para não duplicar),
   importa a resposta em JSON e guarda-a na base (tabela temas_utilizador). Os temas têm ids «u-…» e
   nunca são escritos nos JSON do artefato, por isso as atualizações do guia não os apagam. */

var TEMAS_LINHAS = [];          // temas guardados na base, lidos ao carregar a página
var TEMAS_FORMATO = 1;

/* Lê os temas da base. Sem PHP (artefato, file://) devolve lista vazia e a página continua a funcionar. */
function temasLerBase() {
  try {
    var x = new XMLHttpRequest();
    x.open('GET', 'utilizador.php', false);
    x.send(null);
    if (x.status !== 200 || (x.getResponseHeader('content-type') || '').indexOf('json') < 0) return [];
    var d = JSON.parse(x.responseText);
    return Array.isArray(d.temas) ? d.temas : [];
  } catch (e) { return []; }
}

/* Junta os temas do utilizador às categorias e às fichas. Chamado depois da revisão do artefato.
   Se a subsecção onde o tema estava desapareceu do artefato, o tema vai para «Temas meus» dessa categoria. */
function temasAplicar(cats, nos) {
  TEMAS_LINHAS = temasLerBase();
  TEMAS_LINHAS.forEach(function (linha) {
    var d = linha.documento;
    if (!d || !d.tema || !d.tema.id) return;
    var cat = null;
    cats.forEach(function (c) { if (c.id === linha.categoria_id) cat = c; });
    if (!cat) return;                                   // a categoria saiu do guia
    var sub = null;
    cat.subs.forEach(function (s) { if (s.id === linha.subseccao_id) sub = s; });
    if (!sub && d.subseccao_nova) {
      sub = temasSubNova(cat, d.subseccao_nova.id, d.subseccao_nova.nome, d.subseccao_nova.desc || '');
    }
    if (!sub) sub = temasSubMeus(cat);
    nos[d.tema.id] = { nome: d.tema.nome, cat: cat.nome, resumo: d.tema.resumo, secoes: d.tema.secoes, fontes: [], utilizador: true };
    sub.itens = (sub.itens || []).filter(function (i) { return i !== d.tema.id; }).concat([d.tema.id]);
  });
}
function temasSubNova(cat, id, nome, desc) {
  var existente = null;
  cat.subs.forEach(function (s) { if (s.id === id) existente = s; });
  if (existente) return existente;
  var sub = { id: id, nome: nome, desc: desc, html: '<p>' + escAttr(desc) + '</p>', itens: [] };
  cat.subs.push(sub);
  return sub;
}
function temasSubMeus(cat) {
  return temasSubNova(cat, 'u-meus-' + cat.id, 'Temas meus', 'Temas que pediu e importou, cuja subsecção já não existe.');
}

/* Id a partir de um nome: minúsculas, sem acentos, hífenes, prefixo u- */
function temasSlug(texto) {
  var s = String(texto).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');
  return 'u-' + (s || 'tema');
}

function temasCategoria(id) { var r = null; CATS.forEach(function (c) { if (c.id === id) r = c; }); return r; }
function temasSubCategoria(cat, id) { var r = null; cat.subs.forEach(function (s) { if (s.id === id) r = s; }); return r; }

/* Linha por tema que já existe na sub: id | nome | resumo */
function temasLinhasSub(sub) {
  var linhas = (sub.itens || []).filter(function (i) { return NOS[i]; }).map(function (i) {
    return '- ' + i + ' | ' + NOS[i].nome + ' | ' + String(NOS[i].resumo || '').slice(0, 160);
  });
  if (!linhas.length && sub.desc) linhas.push('- (artigo, sem ficha) ' + sub.nome + ': ' + sub.desc);
  return linhas;
}

/* Temas da categoria que não estão na subsecção escolhida, para evitar duplicados e para ligar */
function temasLinhasCat(cat, subId) {
  var linhas = [];
  cat.subs.forEach(function (s) {
    if (s.id === subId) return;
    (s.itens || []).forEach(function (i) { if (NOS[i]) linhas.push('- ' + i + ' | ' + NOS[i].nome + ' (em ' + s.nome + ')'); });
    if (!(s.itens || []).length) linhas.push('- (artigo, sem ficha) ' + s.nome + (s.desc ? ': ' + s.desc : ''));
  });
  return linhas.slice(0, 250);
}

/* Prompt completo: contexto atual, regras e formato JSON esperado */
function temasPrompt(cat, sub, novaSub, tema) {
  var idSub = novaSub ? novaSub.id : sub.id;
  var nomeSub = novaSub ? novaSub.nome : sub.nome;
  var existentes = novaSub ? [] : temasLinhasSub(sub);
  var outros = temasLinhasCat(cat, idSub);
  var L = [];
  L.push('És autor de um guia de sobrevivência em português europeu (PT-PT). Escreve UMA ficha sobre o tema pedido, no formato JSON indicado no fim.');
  L.push('');
  L.push('TEMA PEDIDO: ' + tema);
  L.push('CATEGORIA: ' + cat.nome + ' (id: ' + cat.id + ')');
  L.push(novaSub
    ? 'SUBSECÇÃO NOVA: ' + nomeSub + ' (id obrigatório: ' + idSub + ')' + (novaSub.desc ? ' — ' + novaSub.desc : '')
    : 'SUBSECÇÃO: ' + nomeSub + ' (id: ' + idSub + ')');
  L.push('');
  L.push('CONTEÚDO JÁ EXISTENTE NESTA SUBSECÇÃO (id | nome | resumo). Não repitas estes temas nem o seu conteúdo:');
  L.push(existentes.length ? existentes.join('\n') : '(nenhum)');
  L.push('');
  L.push('OUTROS TEMAS DA CATEGORIA (id | nome). Serve para não duplicar e para ligar com {{id|texto}}:');
  L.push(outros.length ? outros.join('\n') : '(nenhum)');
  L.push('');
  L.push('REGRAS:');
  L.push('- Responde apenas com JSON válido. Sem texto antes ou depois e sem blocos de código (sem ```).');
  L.push('- Usa exatamente o id da subsecção indicado acima.');
  L.push('- O tema tem um id novo que começa por «u-», só com minúsculas, números e hífenes (ex.: u-' + temasSlug(tema).slice(2) + ').');
  L.push('- Se o tema já estiver coberto por um tema existente, não cries um duplicado: escreve uma ficha que o complemente e explica em «nota».');
  L.push('- O HTML das secções só pode usar <p>, <ul>, <ol>, <li>, <strong> e <em>. Proibido: script, iframe, img, style, atributos on… e links externos.');
  L.push('- Para ligar a outro tema, usa {{id|texto}} com um id das listas acima. Não inventes ids.');
  L.push('- Português europeu, prático, com passos claros. Não inventes fontes: deixa «fontes» vazio se não tiveres certeza.');
  L.push('- Se o tema envolver plantas, cogumelos, dosagens, fogo, eletricidade ou primeiros socorros, inclui uma secção com cuidados e limites.');
  L.push('');
  L.push('FORMATO (JSON):');
  L.push(JSON.stringify({
    formato: TEMAS_FORMATO,
    categoria_id: cat.id,
    subseccao_id: idSub,
    subseccao_nova: novaSub ? { id: novaSub.id, nome: novaSub.nome, desc: novaSub.desc || '' } : null,
    tema: {
      id: 'u-exemplo-tema',
      nome: 'Nome do tema',
      resumo: 'Uma frase que resume o tema.',
      secoes: [['O que é', '<p>…</p>'], ['Como fazer', '<ol><li>…</li></ol>'], ['Cuidados', '<ul><li>…</li></ul>']]
    },
    nota: ''
  }, null, 2));
  return L.join('\n');
}

/* Lê o formulário. Devolve { cat, sub, novaSub, tema } ou um erro. */
function temasLerForm() {
  var catId = (document.getElementById('t-cat') || {}).value;
  var subVal = (document.getElementById('t-sub') || {}).value;
  var tema = ((document.getElementById('t-tema') || {}).value || '').trim();
  var cat = temasCategoria(catId);
  if (!cat) return { erro: 'Escolha uma categoria.' };
  if (!subVal) return { erro: 'Escolha uma subsecção.' };
  var sub = null, novaSub = null;
  if (subVal === '__nova__') {
    var nome = ((document.getElementById('t-sub-nome') || {}).value || '').trim();
    var desc = ((document.getElementById('t-sub-desc') || {}).value || '').trim();
    if (!nome) return { erro: 'Escreva o nome da nova subsecção.' };
    novaSub = { id: temasSlug(nome), nome: nome, desc: desc };
    if (temasSubCategoria(cat, novaSub.id) || temasCategoria(novaSub.id)) return { erro: 'Já existe uma subsecção com esse nome. Escolha-a na lista.' };
  } else {
    sub = temasSubCategoria(cat, subVal);
    if (!sub) return { erro: 'Essa subsecção já não existe. Escolha outra.' };
  }
  return { cat: cat, sub: sub, novaSub: novaSub, tema: tema };
}

function temasMensagem(texto, tipo) {
  var box = document.getElementById('t-msg');
  if (!box) return;
  box.innerHTML = texto ? '<p class="' + (tipo === 'erro' ? 'warn' : 'note') + '" role="status"><strong>' + escAttr(texto) + '</strong></p>' : '';
}

/* Copia para a área de transferência; se o navegador não deixar, seleciona o texto para copiar à mão */
function temasCopiar(texto) {
  var area = document.getElementById('t-prompt');
  var manual = function () {
    if (area) { area.focus(); area.select(); }
    try { return document.execCommand('copy'); } catch (e) { return false; }
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    return navigator.clipboard.writeText(texto).then(function () { return true; }, function () { return manual(); });
  }
  return Promise.resolve(manual());
}

function temasGerar() {
  var f = temasLerForm();
  if (f.erro) { temasMensagem(f.erro, 'erro'); return; }
  if (!f.tema) { temasMensagem('Escreva o tema que quer.', 'erro'); return; }
  var texto = temasPrompt(f.cat, f.sub, f.novaSub, f.tema);
  var area = document.getElementById('t-prompt');
  if (area) area.value = texto;
  temasCopiar(texto).then(function (ok) {
    temasMensagem(ok ? 'Prompt copiado. Cole-o numa LLM, copie a resposta e volte aqui para a importar.'
      : 'Não consegui copiar sozinho. Copie o texto da caixa abaixo.', ok ? 'nota' : 'erro');
  });
}

/* Extrai o objeto JSON do texto colado (aceita blocos ```json e texto à volta) */
function temasExtrairJson(texto) {
  var s = String(texto || '').trim().replace(/^```(json)?/i, '').replace(/```$/, '');
  var i = s.indexOf('{'), j = s.lastIndexOf('}');
  if (i < 0 || j <= i) throw new Error('Não encontrei um objeto JSON na resposta.');
  try { return JSON.parse(s.slice(i, j + 1)); } catch (e) { throw new Error('O JSON não está bem formado: ' + e.message); }
}

/* Verifica a resposta contra o que foi pedido. Devolve null se estiver bem, ou a primeira falha. */
function temasVerificar(doc, f) {
  if (!doc || typeof doc !== 'object') return 'A resposta não é um objeto.';
  if (doc.formato !== TEMAS_FORMATO) return 'O campo «formato» tem de ser ' + TEMAS_FORMATO + '.';
  if (doc.categoria_id !== f.cat.id) return 'A categoria da resposta (' + doc.categoria_id + ') não é a escolhida (' + f.cat.id + ').';
  var idSub = f.novaSub ? f.novaSub.id : f.sub.id;
  if (doc.subseccao_id !== idSub) return 'A subsecção da resposta (' + doc.subseccao_id + ') não é a escolhida (' + idSub + ').';
  if (f.novaSub) {
    if (!doc.subseccao_nova || doc.subseccao_nova.id !== f.novaSub.id) return 'Falta a subsecção nova com o id «' + f.novaSub.id + '».';
  } else if (doc.subseccao_nova) return 'A resposta cria uma subsecção nova, mas escolheu uma existente.';
  var t = doc.tema;
  if (!t || typeof t !== 'object') return 'Falta o objeto «tema».';
  if (typeof t.id !== 'string' || !/^u-[a-z0-9-]{3,60}$/.test(t.id)) return 'tema.id tem de começar por «u-» (minúsculas, números e hífenes).';
  if (NOS[t.id] && !NOS[t.id].utilizador) return 'Já existe um tema do guia com o id «' + t.id + '». Mude o id.';
  if (typeof t.nome !== 'string' || !t.nome.trim() || t.nome.length > 80) return 'tema.nome em falta ou com mais de 80 caracteres.';
  if (typeof t.resumo !== 'string' || t.resumo.length > 240) return 'tema.resumo em falta ou com mais de 240 caracteres.';
  if (!Array.isArray(t.secoes) || t.secoes.length < 1 || t.secoes.length > 12) return 'tema.secoes tem de ter entre 1 e 12 secções.';
  for (var k = 0; k < t.secoes.length; k++) {
    var s = t.secoes[k];
    if (!Array.isArray(s) || s.length !== 2 || typeof s[0] !== 'string' || typeof s[1] !== 'string') return 'Cada secção tem de ser [título, html].';
  }
  var texto = JSON.stringify(doc);
  if (/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|form|input|img|base|svg)\b|\son[a-z]+\s*=|javascript:/i.test(texto)) {
    return 'O texto tem HTML não permitido (script, iframe, imagens, estilos ou atributos on…).';
  }
  var ligacoes = [];
  t.secoes.forEach(function (s) {
    var re = /\{\{([a-z0-9-]+)\|/g, m;
    while ((m = re.exec(s[1])) !== null) ligacoes.push(m[1]);
  });
  var falta = ligacoes.filter(function (id, i) { return ligacoes.indexOf(id) === i && id !== t.id && !NOS[id]; });
  if (falta.length) return 'Ligações para temas que não existem: ' + falta.join(', ') + '.';
  return null;
}

async function temasImportar() {
  var f = temasLerForm();
  if (f.erro) { temasMensagem(f.erro, 'erro'); return; }
  var caixa = document.getElementById('t-json');
  var doc;
  try { doc = temasExtrairJson(caixa ? caixa.value : ''); } catch (e) { temasMensagem(e.message, 'erro'); return; }
  temasGravar(doc, f);
}

/* Verifica e grava um documento de tema (importado ou com a localização alterada) */
async function temasGravar(doc, f) {
  var erro = temasVerificar(doc, f);
  if (erro) { temasMensagem(erro, 'erro'); return; }
  var form = new FormData();
  form.append('acao', 'guardar');
  form.append('json', JSON.stringify(doc));
  temasMensagem('A guardar…', 'nota');
  try {
    var r = await fetch('utilizador.php', { method: 'POST', body: form, cache: 'no-store' });
    if ((r.headers.get('content-type') || '').indexOf('json') < 0) throw new Error('sem PHP');
    var d = await r.json();
    if (!r.ok) throw new Error(d.erro || ('erro ' + r.status));
    temasMensagem('Guardado: «' + doc.tema.nome + '». A abrir o tema…', 'nota');
    location.hash = '#no-' + doc.tema.id;
    location.reload();
  } catch (e) {
    var semPhp = e.message === 'sem PHP' || e instanceof TypeError;
    var msg = semPhp
      ? 'Não consigo guardar sem o PHP. Abra o guia pelo PHP deste computador (127.0.0.1) para guardar na base.'
      : 'Não foi possível guardar: ' + e.message;
    temasMensagem(msg, 'erro');
  }
}

/* Abre o formulário com a localização atual do tema */
function temasEditar(id) {
  var linha = null;
  TEMAS_LINHAS.forEach(function (l) { if (l.documento.tema.id === id) linha = l; });
  if (!linha) return;
  var d = linha.documento;
  var cat = temasCategoria(d.categoria_id);
  if (!cat) { temasMensagem('A categoria deste tema já não existe. Escolha outra.', 'erro'); cat = CATS[0]; }
  var selCat = document.getElementById('t-cat'), selSub = document.getElementById('t-sub');
  if (selCat) selCat.value = cat.id;
  if (selSub) {
    selSub.innerHTML = temasOpcoesSub(cat);
    var existe = temasSubCategoria(cat, d.subseccao_id);
    if (existe) {
      selSub.value = existe.id;
    } else {
      selSub.value = '__nova__';
      if (d.subseccao_nova) {
        var n1 = document.getElementById('t-sub-nome'), n2 = document.getElementById('t-sub-desc');
        if (n1) n1.value = d.subseccao_nova.nome || '';
        if (n2) n2.value = d.subseccao_nova.desc || '';
      }
    }
  }
  temasSubMostra();
  var tema = document.getElementById('t-tema');
  if (tema) tema.value = d.tema.nome;
  window.TEMAS_EDITANDO = id;
  var caixa = document.getElementById('t-edicao');
  if (caixa) {
    caixa.style.display = '';
    caixa.querySelector('[data-edicao-nome]').textContent = d.tema.nome;
  }
  temasMensagem('Escolha a nova categoria e subsecção e carregue em «Guardar localização».', 'nota');
  if (caixa) caixa.scrollIntoView({ block: 'start' });
}

/* Guarda a nova localização do tema em edição, sem nova resposta da LLM */
function temasMover() {
  var id = window.TEMAS_EDITANDO;
  if (!id) return;
  var linha = null;
  TEMAS_LINHAS.forEach(function (l) { if (l.documento.tema.id === id) linha = l; });
  if (!linha) { temasMensagem('Este tema já não existe.', 'erro'); return; }
  var f = temasLerForm();
  if (f.erro) { temasMensagem(f.erro, 'erro'); return; }
  var doc = JSON.parse(JSON.stringify(linha.documento));
  doc.categoria_id = f.cat.id;
  doc.subseccao_id = f.novaSub ? f.novaSub.id : f.sub.id;
  doc.subseccao_nova = f.novaSub ? { id: f.novaSub.id, nome: f.novaSub.nome, desc: f.novaSub.desc || '' } : null;
  temasGravar(doc, f);
}

function temasCancelarEdicao() {
  window.TEMAS_EDITANDO = null;
  route();
}

async function temasApagar(id) {
  var form = new FormData();
  form.append('acao', 'apagar');
  form.append('id', id);
  var r = await fetch('utilizador.php', { method: 'POST', body: form, cache: 'no-store' });
  var d = await r.json();
  if (!r.ok) throw new Error(d.erro || ('erro ' + r.status));
}

/* Apaga todos os temas importados (botão em Definições). Não toca no resto dos dados. */
async function temasApagarTodos() {
  var n = TEMAS_LINHAS.length;
  if (!n) { definicoesMensagem('Não há temas importados para apagar.', 'nota'); return; }
  if (!window.confirm('Apagar os ' + n + ' temas que importou? Não se recuperam. O guia e os seus dados ficam como estão.')) return;
  var form = new FormData();
  form.append('acao', 'apagar_todos');
  try {
    var r = await fetch('utilizador.php', { method: 'POST', body: form, cache: 'no-store' });
    if ((r.headers.get('content-type') || '').indexOf('json') < 0) throw new Error('sem PHP');
    var d = await r.json();
    if (!r.ok) throw new Error(d.erro || ('erro ' + r.status));
    definicoesMensagem('Apagados ' + d.apagados + ' temas importados. A página vai recarregar.', 'ok');
    location.reload();
  } catch (e) {
    definicoesMensagem((e.message === 'sem PHP' || e instanceof TypeError) ? 'Sem PHP não é possível apagar os temas importados.' : 'Não foi possível apagar: ' + e.message, 'erro');
  }
}

/* Página #novo-tema */
function temasOpcoesCat(selecionada) {
  return CATS.map(function (c) {
    return '<option value="' + escAttr(c.id) + '"' + (c.id === selecionada ? ' selected' : '') + '>' + escAttr(c.nome) + '</option>';
  }).join('');
}
function temasOpcoesSub(cat) {
  var opts = cat.subs.map(function (s) { return '<option value="' + escAttr(s.id) + '">' + escAttr(s.nome) + '</option>'; });
  opts.push('<option value="__nova__">Nova subsecção…</option>');
  return opts.join('');
}
function renderNovoTema() {
  document.title = 'Pedir um tema · Manual';
  setCrumbs([{ text: 'Kit de sobrevivência', href: '#kit' }, { text: 'Pedir um tema' }]);
  var primeira = CATS[0] ? CATS[0].id : '';
  var lista = TEMAS_LINHAS.length
    ? '<ul class="p-lista">' + TEMAS_LINHAS.map(function (l) {
        var d = l.documento || {}, cat = temasCategoria(l.categoria_id);
        return '<li><a href="#no-' + escAttr(d.tema.id) + '"><b>' + escAttr(d.tema.nome) + '</b></a> · ' +
          escAttr(cat ? cat.nome : l.categoria_id) + ' · <button type="button" class="chip" data-tema-editar="' + escAttr(d.tema.id) + '">Editar</button> ' +
          '<button type="button" class="chip" data-tema-apagar="' + escAttr(d.tema.id) + '">Apagar</button></li>';
      }).join('') + '</ul>'
    : '<p class="note">Ainda não importou nenhum tema.</p>';
  return '<p class="eyebrow">Kit de sobrevivência</p><h1>Pedir um tema</h1>' +
    '<p class="lede">Escolha onde fica, gere o pedido para uma LLM e cole a resposta. O tema fica guardado na base deste computador e não se mistura com o conteúdo do guia.</p>' +
    '<div id="t-edicao" class="warn" style="display:none"><p>A editar: <strong data-edicao-nome></strong></p>' +
      '<div class="controles"><button type="button" class="chip" data-tema-mover>Guardar localização</button> ' +
      '<button type="button" class="chip" data-tema-cancelar>Cancelar</button></div></div>' +
    '<h3>1. Onde fica</h3>' +
    '<label class="search-label" for="t-cat">Categoria</label>' +
    '<select id="t-cat" class="search" data-tema-cat>' + temasOpcoesCat(primeira) + '</select>' +
    '<label class="search-label" for="t-sub">Subsecção</label>' +
    '<select id="t-sub" class="search" data-tema-sub>' + (CATS[0] ? temasOpcoesSub(CATS[0]) : '') + '</select>' +
    '<div id="t-nova" style="display:none">' +
      '<label class="search-label" for="t-sub-nome">Nome da nova subsecção</label><input id="t-sub-nome" class="search" type="text" maxlength="60" autocomplete="off">' +
      '<label class="search-label" for="t-sub-desc">Descrição curta</label><input id="t-sub-desc" class="search" type="text" maxlength="160" autocomplete="off">' +
    '</div>' +
    '<h3>2. Tema</h3>' +
    '<label class="search-label" for="t-tema">Que tema quer?</label>' +
    '<input id="t-tema" class="search" type="text" maxlength="120" placeholder="ex.: filtrar água com areia e carvão" autocomplete="off">' +
    '<div class="controles"><button type="button" class="chip" data-tema-gerar>Gerar e copiar prompt</button></div>' +
    '<div id="t-msg" aria-live="polite"></div>' +
    '<label class="search-label" for="t-prompt">Prompt gerado</label>' +
    '<textarea id="t-prompt" class="search" rows="6" readonly></textarea>' +
    '<h3>3. Importar a resposta</h3>' +
    '<p class="note">Cole aqui o JSON que a LLM devolveu. Se já existir um tema com o mesmo id, é substituído.</p>' +
    '<textarea id="t-json" class="search" rows="10" placeholder="{ … }" autocomplete="off"></textarea>' +
    '<div class="controles"><button type="button" class="chip" data-tema-importar>Importar e guardar</button></div>' +
    '<h3>Temas que importou</h3>' + lista;
}

/* Eventos: mudar de categoria atualiza as subsecções; «Nova subsecção» mostra os campos */
document.addEventListener('change', function (e) {
  var t = e.target;
  if (!t || !t.getAttribute) return;
  if (t.hasAttribute('data-tema-cat')) {
    var cat = temasCategoria(t.value);
    var sel = document.getElementById('t-sub');
    if (cat && sel) sel.innerHTML = temasOpcoesSub(cat);
    temasSubMostra();
  }
  if (t.hasAttribute('data-tema-sub')) temasSubMostra();
});
function temasSubMostra() {
  var sel = document.getElementById('t-sub'), nova = document.getElementById('t-nova');
  if (nova && sel) nova.style.display = sel.value === '__nova__' ? '' : 'none';
}
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('[data-tema-gerar]')) { temasGerar(); return; }
  if (t.closest('[data-tema-importar]')) { temasImportar(); return; }
  if (t.closest('[data-tema-mover]')) { temasMover(); return; }
  if (t.closest('[data-tema-cancelar]')) { temasCancelarEdicao(); return; }
  var e = t.closest('[data-tema-editar]');
  if (e) { temasEditar(e.getAttribute('data-tema-editar')); return; }
  var a = t.closest('[data-tema-apagar]');
  if (a) {
    var id = a.getAttribute('data-tema-apagar');
    if (!window.confirm('Apagar este tema?')) return;
    temasApagar(id).then(function () { location.reload(); }, function (err) { temasMensagem('Não foi possível apagar: ' + err.message, 'erro'); });
  }
});
