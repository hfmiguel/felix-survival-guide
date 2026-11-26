/* Fichas sem subsecção: ligadas a subsecções existentes ou a uma nova "Flora e fauna".
   Não altera o texto das fichas. Chamado em index.html depois de CATS estar montado. */
var LIGAR_ORFAS = [
  ['essenciais-abrigo', ['abrigo', 'cabana', 'tenda', 'guia-abrigo-rapido']],
  ['essenciais-fogo', ['guia-fogueira-piramide', 'guia-fogueira-tipi']],
  ['essenciais-orientacao', ['guia-orientacao-sol']],
  ['essenciais-comunicar', ['radio', 'radio-funcionamento', 'radio-consertar', 'radio-construir', 'radio-configurar', 'radio-emitir', 'antena', 'guia-sinal-sos']],
  ['essenciais-energia', ['pilha', 'fio-cobre']],
  ['agua-tratar', ['guia-agua-fervura']],
  ['agua-sal', ['guia-captar-agua']],
  ['manuais-cordas', ['corda']],
  ['manuais-madeira', ['madeira']],
  ['socorros-hemorragia', ['guia-torniquete', 'guia-corte']],
  ['socorros-fratura', ['guia-fratura']],
  ['socorros-queimadura', ['guia-queimadura']],
  ['socorros-rcp', ['guia-rcp']],
  ['essenciais-saude-basica', ['sinais-112', 'sint-febre', 'febre-infecao', 'febre-calor', 'febre-medicamento', 'sint-diarreia', 'diarreia-gastro', 'diarreia-intoxicacao', 'diarreia-antibiotico', 'sint-peito', 'sint-hemorragia', 'sint-entorse', 'sint-fratura', 'sint-queimadura']]
];
var FLORA_FAUNA = {
  id: 'animais-flora-fauna', nome: 'Flora e fauna',
  desc: 'Plantas e animais da região: o que é perigoso, o que é útil e como reconhecer.',
  html: '<p>Esta secção reúne plantas e animais. Cada ficha diz se o perigo é real e de onde vem a informação.</p>',
  itens: ['sobreiro', 'azinheira', 'pinheiro-bravo', 'eucalipto', 'castanheiro', 'oliveira', 'urze', 'papoila', 'lobo-iberico', 'cabra-montes', 'leao', 'elefante-africano', 'girafa', 'tigre', 'panda-gigante', 'ornitorrinco']
};
function ligarOrfas() {
  function achar(sid) {
    for (var i = 0; i < CATS.length; i++) for (var j = 0; j < CATS[i].subs.length; j++)
      if (CATS[i].subs[j].id === sid) return CATS[i].subs[j];
    return null;
  }
  LIGAR_ORFAS.forEach(function (m) {
    var s = achar(m[0]);
    if (!s) { console.warn('Subsecção não encontrada: ' + m[0]); return; }
    s.itens = (s.itens || []).concat(m[1].filter(function (id) { return NOS[id] && (!s.itens || s.itens.indexOf(id) < 0); }));
  });
  var animais = CATS.filter(function (c) { return c.id === 'animais'; })[0];
  if (animais && !achar(FLORA_FAUNA.id)) animais.subs.push(FLORA_FAUNA);
}

/* Fichas com subsecção mas sem nenhuma ligação interna: ligar às fichas irmãs da mesma subsecção.
   Só acrescenta se a ficha ainda não tiver ligações a outras fichas. */
function ligarRelacionados() {
  CATS.forEach(function (c) {
    c.subs.forEach(function (s) {
      var ids = (s.itens || []).filter(function (id) { return NOS[id]; });
      ids.forEach(function (id) {
        var no = NOS[id];
        if (!no || !no.secoes || /#no-|\{\{[a-z0-9-]+\|/.test(JSON.stringify(no.secoes))) return;
        var outros = ids.filter(function (x) { return x !== id && NOS[x]; }).slice(0, 4);
        /* Só irmãos da mesma subsecção: nunca da categoria inteira. */
        if (!outros.length) return;
        no.secoes.push(['Ver também', '<p>' + outros.map(function (x) {
          return '<a class="no-link" href="#no-' + x + '">' + NOS[x].nome + '</a>';
        }).join(' · ') + '</p>']);
      });
    });
  });
}
