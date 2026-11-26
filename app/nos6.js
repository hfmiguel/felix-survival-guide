/* Alimentos: calorias aproximadas por 100 g, épocas de plantio e colheita (Portugal continental, litoral e interior baixo; em altitude e no norte atrasa uns 2 a 4 semanas), conservação e preparação. Valores de referência gerais: confirme com tabelas nutricionais ou com quem conhece a região. */
if (NOS_CATEGORIAS.indexOf('Alimentos') < 0) NOS_CATEGORIAS.push('Alimentos');

/* Barra de calorias. Escala fixa de 0 a 900 kcal por 100 g. */
function alimKcal(v, nota) {
  var pct = Math.min(100, Math.round(v / 900 * 100));
  return '<div class="alim-kcal"><p><strong>' + v + ' kcal por 100 g</strong></p>' +
    '<span style="display:block;height:10px;border:1.5px solid var(--ink);margin:4px 0 6px"><span style="display:block;height:100%;width:' + pct + '%;background:var(--ink)"></span></span>' +
    (nota ? '<p class="note">' + nota + '</p>' : '') + '</div>';
}

/* As fichas de alimentos vêm de bd/alimentos.json (espelho em bd/alimentos.js). Texto puro; bdBlocos() renderiza. */
var NOS_ALIMENTOS = {};
if (typeof window.BD_ALIMENTOS !== 'undefined') {
  Object.keys(window.BD_ALIMENTOS.fichas).forEach(function (id) {
    var f = window.BD_ALIMENTOS.fichas[id];
    NOS_ALIMENTOS[id] = { nome: f.nome, cat: f.cat, resumo: f.resumo,
      secoes: f.secoes.map(function (s) { return [s.titulo, bdBlocos(s.blocos)]; }) };
  });
} else {
  console.warn('bd/alimentos.js em falta: fichas de alimentos não carregadas');
}

Object.keys(NOS_ALIMENTOS).forEach(function (k) { NOS[k] = NOS_ALIMENTOS[k]; });

/* Subsecção nova da categoria Comida, em cartões, uma por alimento */
var COMIDA_ALIMENTOS = {
  id: 'comida-alimentos',
  nome: 'Alimentos: calorias, plantio e conservação',
  desc: 'Cartões por alimento. Valor calórico, quando plantar ou colher, como guardar e como preparar.',
  itens: [
    'alim-batata', 'alim-batata-doce', 'alim-feijao', 'alim-grao-de-bico', 'alim-lentilha',
    'alim-milho', 'alim-arroz', 'alim-aveia', 'alim-castanha', 'alim-noz', 'alim-amendoim',
    'alim-ovo', 'alim-sardinha', 'alim-tomate', 'alim-cenoura', 'alim-abobora', 'alim-couve',
    'alim-alface', 'alim-cebola', 'alim-alho', 'alim-azeite', 'alim-mel'
  ],
  html: '<p>Toque num alimento para ver as calorias por 100 g, a época de plantio e colheita, como conservar e como preparar. Os valores são aproximados.</p>' +
    '<p class="note">Valores calóricos aproximados, com base em tabelas nutricionais de referência. Épocas para Portugal continental, litoral e interior baixo; em altitude e no norte, atrase 2 a 4 semanas.</p>'
};
