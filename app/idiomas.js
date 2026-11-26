/* Idiomas: motor comum (Comunicação › Idiomas).
   Cada idioma (idioma-en.js, idioma-es.js, …) chama idiomaRegistar({...}) e fornece:
   - vocab: { tema: ['alvo|pronúncia', …] } alinhado, por ordem, com IDI_VOCAB_PT[tema];
   - frases: idem, alinhado com IDI_FRASES_PT;
   - pron, gram: HTML; verbos: tabelas; extras: páginas opcionais.
   As listas em português são partilhadas, para o vocabulário ser igual em todos os idiomas. */

var IDI_VOCAB_PT = {
  cumprimentos: ['Cumprimentos e cortesia', ['olá', 'bom dia', 'boa tarde', 'boa noite', 'adeus', 'até logo', 'por favor', 'obrigado/a', 'de nada', 'desculpe', 'com licença', 'sim', 'não', 'muito prazer', 'como está?', 'estou bem']],
  numeros: ['Números', ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'vinte', 'cinquenta', 'cem', 'mil']],
  tempo: ['Tempo e dias', ['hoje', 'amanhã', 'ontem', 'agora', 'mais tarde', 'de manhã', 'à noite', 'dia', 'semana', 'mês', 'ano', 'hora', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo']],
  pessoas: ['Pessoas e família', ['eu', 'tu / você', 'ele', 'ela', 'nós', 'eles', 'homem', 'mulher', 'criança', 'amigo', 'pai', 'mãe', 'irmão', 'irmã', 'filho', 'filha']],
  comida: ['Comida', ['comida', 'pão', 'arroz', 'carne', 'peixe', 'ovo', 'fruta', 'legumes', 'sal', 'açúcar', 'leite', 'queijo', 'batata', 'feijão', 'sopa', 'cru', 'cozido', 'estragado', 'cozinhar', 'fome']],
  agua: ['Água e bebidas', ['água', 'água potável', 'água fervida', 'água suja', 'sede', 'café', 'chá', 'cerveja', 'vinho', 'copo', 'garrafa', 'poço', 'rio']],
  saude: ['Corpo e saúde', ['cabeça', 'olho', 'boca', 'mão', 'braço', 'perna', 'pé', 'barriga', 'costas', 'coração', 'sangue', 'dor', 'febre', 'ferida', 'médico', 'hospital', 'farmácia', 'medicamento', 'doente', 'ferido', 'alergia']],
  direcoes: ['Direções e lugares', ['esquerda', 'direita', 'em frente', 'perto', 'longe', 'aqui', 'ali', 'norte', 'sul', 'este (leste)', 'oeste', 'rua', 'estrada', 'casa', 'cidade', 'aldeia', 'ponte', 'estação', 'mapa']],
  casa: ['Casa e objetos', ['porta', 'janela', 'cama', 'mesa', 'cadeira', 'faca', 'corda', 'fogo', 'luz', 'cobertor', 'mochila', 'lanterna', 'telefone', 'rádio', 'pilhas', 'ferramenta']],
  natureza: ['Natureza e clima', ['sol', 'lua', 'estrela', 'chuva', 'vento', 'neve', 'frio', 'calor', 'nuvem', 'tempestade', 'montanha', 'floresta', 'mar', 'lago', 'árvore', 'animal', 'cão', 'pedra']],
  adjetivos: ['Adjetivos e cores', ['grande', 'pequeno', 'bom', 'mau', 'novo', 'velho', 'quente', 'rápido', 'devagar', 'perigoso', 'seguro', 'cheio', 'vazio', 'vermelho', 'azul', 'verde', 'amarelo', 'branco', 'preto']],
  verbos: ['Verbos úteis', ['ir', 'vir', 'ver', 'ouvir', 'falar', 'comer', 'beber', 'dormir', 'andar', 'correr', 'esperar', 'comprar', 'pagar', 'ajudar', 'precisar', 'querer', 'saber', 'entender', 'procurar', 'encontrar', 'abrir', 'fechar', 'dar', 'levar']]
};

var IDI_FRASES_PT = {
  conversa: ['Conversa básica', ['Fala português?', 'Fala inglês?', 'Não percebo.', 'Pode repetir?', 'Mais devagar, por favor.', 'Como se diz isto?', 'O meu nome é…', 'Sou de Portugal.', 'Onde é a casa de banho?', 'Quanto custa?', 'Eu percebo.', 'Não sei.', 'Preciso de ajuda.', 'Obrigado pela ajuda.', 'Está tudo bem.']],
  emergencia: ['Emergência', ['Socorro!', 'Chame uma ambulância!', 'Preciso de um médico.', 'Estou ferido.', 'Estou perdido.', 'Há um incêndio!', 'Há perigo!', 'Não consigo respirar.', 'Dói aqui.', 'Sou alérgico a…', 'Preciso de água.', 'Onde fica o hospital?', 'Chame a polícia!', 'Roubaram-me.', 'Tenho frio.', 'Estou doente.']],
  viagem: ['Viagem e direções', ['Onde fica a estação?', 'Um bilhete para…, por favor.', 'A que horas parte?', 'Onde posso dormir?', 'Tem um quarto livre?', 'Quanto custa por noite?', 'Pode levar-me a…?', 'Estou à procura de…', 'É longe?', 'Vire à esquerda.', 'Siga em frente.', 'Pare aqui.', 'Tem um mapa?', 'O meu telefone não tem rede.']],
  comer: ['Comer e comprar', ['Tenho fome.', 'Tenho sede.', 'Uma mesa para dois.', 'A conta, por favor.', 'Não como carne.', 'Sem sal.', 'A água é potável?', 'Está muito bom.', 'Quanto é?', 'É caro.', 'Tem mais barato?', 'Aceitam dinheiro?', 'Quero comprar…', 'Tem pão?']]
};

var IDIOMAS = {};
var IDI_ESTADO = { cartao: null, sentido: 'pt-alvo', tema: 'todos' };

function idEsc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function idDividir(s) { var p = String(s).split('|'); return { alvo: p[0], pron: p[1] || '' }; }

function idBotaoOuvir(texto, lang) {
  if (!('speechSynthesis' in window)) return '';
  return ' <button type="button" class="id-ouvir" data-fala="' + idEsc(texto) + '" data-lang="' + lang + '" aria-label="Ouvir" title="Ouvir">▶</button>';
}

/* Tabela de vocabulário ou frases: português | idioma | pronúncia */
function idTabela(L, titulosPt, alvos) {
  var tem = alvos.some(function (a) { return idDividir(a).pron; });
  var h = '<div class="id-tab"><table><thead><tr><th>Português</th><th>' + L.nome + '</th>' + (tem ? '<th>' + L.rotuloPron + '</th>' : '') + '</tr></thead><tbody>';
  titulosPt.forEach(function (pt, i) {
    var d = idDividir(alvos[i] || '');
    h += '<tr><td>' + idEsc(pt) + '</td><td lang="' + L.html + '">' + idEsc(d.alvo) + idBotaoOuvir(d.alvo, L.lang) + '</td>' + (tem ? '<td>' + idEsc(d.pron) + '</td>' : '') + '</tr>';
  });
  return h + '</tbody></table></div>';
}

/* Tabela genérica: cabeçalho e linhas (HTML já escapado pelo autor) */
function idTabelaLivre(cab, linhas, classe) {
  return '<div class="id-tab ' + (classe || '') + '"><table><thead><tr>' + cab.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' +
    linhas.map(function (l) { return '<tr>' + l.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}

function idVerbosHtml(L) {
  var h = L.verbosIntro || '';
  L.verbos.forEach(function (v) {
    h += '<h3 lang="' + L.html + '">' + v.inf + ' <span class="id-pt">· ' + v.pt + '</span></h3>';
    if (v.nota) h += '<p>' + v.nota + '</p>';
    h += idTabelaLivre(v.cab, v.linhas);
  });
  if (L.irregulares) h += '<h3>' + L.irregulares.titulo + '</h3>' + (L.irregulares.intro ? '<p>' + L.irregulares.intro + '</p>' : '') + idTabelaLivre(L.irregulares.cab, L.irregulares.linhas);
  return h;
}

/* Todos os pares de um idioma, para o treino */
function idTodosPares(L) {
  var pares = [];
  [[IDI_VOCAB_PT, L.vocab], [IDI_FRASES_PT, L.frases]].forEach(function (par) {
    Object.keys(par[0]).forEach(function (t) {
      var lst = (par[1] || {})[t] || [];
      par[0][t][1].forEach(function (pt, i) {
        if (!lst[i]) return;
        var d = idDividir(lst[i]);
        pares.push({ tema: t, pt: pt, alvo: d.alvo, pron: d.pron });
      });
    });
  });
  return pares;
}

function idTreinoHtml(L) {
  var temas = Object.keys(IDI_VOCAB_PT).map(function (t) { return [t, IDI_VOCAB_PT[t][0]]; }).concat(Object.keys(IDI_FRASES_PT).map(function (t) { return [t, 'Frases: ' + IDI_FRASES_PT[t][0]]; }));
  return '<p class="lede">Cartões para treinar. Escolha um tema, leia, tente lembrar-se e só depois mostre a resposta.</p>' +
    '<div class="id-treino" data-idioma="' + L.id + '">' +
    '<label for="id-tema">Tema</label> <select id="id-tema"><option value="todos">Todos</option>' + temas.map(function (t) { return '<option value="' + t[0] + '">' + idEsc(t[1]) + '</option>'; }).join('') + '</select> ' +
    '<label for="id-sentido">Sentido</label> <select id="id-sentido"><option value="pt-alvo">Português → ' + L.nome + '</option><option value="alvo-pt">' + L.nome + ' → Português</option></select>' +
    '<div class="id-cartao" id="id-cartao" aria-live="polite"></div>' +
    '<div class="acoes"><button type="button" class="btn" id="id-mostrar">Mostrar</button> <button type="button" class="btn" id="id-seguinte">Seguinte</button></div></div>';
}
function idTreinoNovo() {
  var box = document.querySelector('.id-treino'); if (!box) return;
  var L = IDIOMAS[box.getAttribute('data-idioma')];
  var tema = document.getElementById('id-tema').value, sentido = document.getElementById('id-sentido').value;
  var pares = idTodosPares(L).filter(function (p) { return tema === 'todos' || p.tema === tema; });
  var el = document.getElementById('id-cartao');
  if (!pares.length) { el.innerHTML = '<p>Sem cartões neste tema.</p>'; IDI_ESTADO.cartao = null; return; }
  var p = pares[Math.floor(Math.random() * pares.length)];
  IDI_ESTADO.cartao = { p: p, sentido: sentido, L: L, visto: false };
  var frente = sentido === 'pt-alvo' ? idEsc(p.pt) : '<span lang="' + L.html + '">' + idEsc(p.alvo) + '</span>';
  el.innerHTML = '<p class="id-frente">' + frente + '</p><p class="id-verso" id="id-verso" hidden></p>';
}
function idTreinoMostrar() {
  var c = IDI_ESTADO.cartao, v = document.getElementById('id-verso'); if (!c || !v) return;
  var p = c.p, L = c.L;
  v.innerHTML = c.sentido === 'pt-alvo'
    ? '<span lang="' + L.html + '">' + idEsc(p.alvo) + '</span>' + idBotaoOuvir(p.alvo, L.lang) + (p.pron ? '<br><small>' + idEsc(p.pron) + '</small>' : '')
    : idEsc(p.pt) + (p.pron ? '<br><small>' + idEsc(p.pron) + '</small>' : '');
  v.hidden = false;
}
document.addEventListener('click', function (e) {
  var t = e.target && e.target.closest ? e.target : null; if (!t) return;
  var f = t.closest('.id-ouvir');
  if (f) {
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(f.getAttribute('data-fala')); u.lang = f.getAttribute('data-lang'); u.rate = 0.85;
      window.speechSynthesis.speak(u);
    } catch (err) { /* sem voz instalada: nada a fazer */ }
    return;
  }
  if (t.closest('#id-mostrar')) { idTreinoMostrar(); return; }
  if (t.closest('#id-seguinte')) { idTreinoNovo(); return; }
});
document.addEventListener('change', function (e) { if (e.target && (e.target.id === 'id-tema' || e.target.id === 'id-sentido')) idTreinoNovo(); });
function idAposRender(id) { if (/-treino$/.test(id) && id.indexOf('idioma-') === 0) idTreinoNovo(); }

/* Regista um idioma: cria as páginas em COM_PAGINAS */
function idiomaRegistar(L) {
  /* junta os temas extra de idiomas-mais.js */
  if (typeof IDI_MAIS !== 'undefined' && IDI_MAIS[L.id]) {
    L.vocab = L.vocab || {}; L.frases = L.frases || {};
    Object.keys(IDI_MAIS[L.id].vocab).forEach(function (t) { if (!L.vocab[t]) L.vocab[t] = IDI_MAIS[L.id].vocab[t]; });
    Object.keys(IDI_MAIS[L.id].frases).forEach(function (t) { if (!L.frases[t]) L.frases[t] = IDI_MAIS[L.id].frases[t]; });
  }
  IDIOMAS[L.id] = L;
  var base = 'idioma-' + L.id, filhos = [];
  function pagina(sufixo, titulo, desc, meta, render, extra) {
    var id = base + (sufixo ? '-' + sufixo : '');
    var p = { titulo: titulo, pai: sufixo.indexOf('/') >= 0 ? null : base, desc: desc, meta: meta, render: render };
    if (extra) for (var k in extra) p[k] = extra[k];
    COM_PAGINAS[id] = p;
    return id;
  }
  if (L.pron) filhos.push(pagina('pron', 'Pronúncia e escrita', L.pronDesc || 'Sons, alfabeto e como ler.', 'Ler', function () { return L.pron; }));
  if (L.gram) filhos.push(pagina('gram', 'Gramática essencial', L.gramDesc || 'A estrutura da língua, passo a passo.', 'Ler', function () { return L.gram; }));
  if (L.verbos) filhos.push(pagina('verbos', 'Verbos e conjugações', 'Verbos principais, tempos e formas.', L.verbos.length + ' verbos', function () { return idVerbosHtml(L); }));
  (L.extras || []).forEach(function (x) { filhos.push(pagina(x.id, x.titulo, x.desc, x.meta || 'Ler', function () { return x.html; })); });
  /* vocabulário: página com cards por tema */
  var vTemas = Object.keys(IDI_VOCAB_PT).filter(function (t) { return (L.vocab || {})[t]; }), vFilhos = [];
  vTemas.forEach(function (t) {
    vFilhos.push(pagina('vocab-' + t, IDI_VOCAB_PT[t][0], IDI_VOCAB_PT[t][1].length + ' palavras', IDI_VOCAB_PT[t][1].length + ' palavras', function () {
      return idTabela(L, IDI_VOCAB_PT[t][1], L.vocab[t]) + (L.notaVocab && L.notaVocab[t] ? '<p class="note">' + L.notaVocab[t] + '</p>' : '');
    }, { pai: base + '-vocab' }));
  });
  COM_PAGINAS[base + '-vocab'] = { titulo: 'Vocabulário por temas', pai: base, desc: 'Palavras por tema, com pronúncia e botão para ouvir.', filhos: vFilhos };
  filhos.push(base + '-vocab');
  var fTemas = Object.keys(IDI_FRASES_PT).filter(function (t) { return (L.frases || {})[t]; }), fFilhos = [];
  fTemas.forEach(function (t) {
    fFilhos.push(pagina('frases-' + t, IDI_FRASES_PT[t][0], IDI_FRASES_PT[t][1].length + ' frases', IDI_FRASES_PT[t][1].length + ' frases', function () {
      return idTabela(L, IDI_FRASES_PT[t][1], L.frases[t]);
    }, { pai: base + '-frases' }));
  });
  COM_PAGINAS[base + '-frases'] = { titulo: 'Frases e expressões', pai: base, desc: 'Conversa, emergência, viagem e compras.', filhos: fFilhos };
  filhos.push(base + '-frases');
  filhos.push(pagina('treino', 'Treino com cartões', 'Pergunta e resposta, ao acaso.', 'Treinar', function () { return idTreinoHtml(L); }));
  COM_PAGINAS[base] = { titulo: L.nome, pai: 'idiomas', desc: L.desc, filhos: filhos };
  if (COM_PAGINAS.idiomas.filhos.indexOf(base) < 0) COM_PAGINAS.idiomas.filhos.push(base);
}

COM_PAGINAS['idiomas'] = {
  titulo: 'Idiomas', pai: 'comunicacao',
  desc: 'Aprender a falar: pronúncia, gramática, verbos, vocabulário e frases de sobrevivência.',
  filhos: []
};
if (COM_PAGINAS['comunicacao'].filhos.indexOf('idiomas') < 0) COM_PAGINAS['comunicacao'].filhos.push('idiomas');
