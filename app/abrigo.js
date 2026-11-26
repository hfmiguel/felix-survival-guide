/* Gestão do abrigo: secção com Início (resumo, estimativas e dicas), Pessoas e Listas.
   O Início não guarda nada: calcula tudo a partir de PESSOAS, LISTAS_ESTADO e PESSOAS_STOCK. */

function abrigoMarcado(listaId, texto) {
  var lista = null;
  LISTAS.forEach(function (l) { if (l.id === listaId) lista = l; });
  if (!lista) return null;
  for (var i = 0; i < lista.itens.length; i++) {
    if (lista.itens[i].toLowerCase().indexOf(texto.toLowerCase()) >= 0) return !!LISTAS_ESTADO[listaId + ':' + i];
  }
  return null;
}

function abrigoProgresso(listaId) {
  var lista = null, feitos = 0;
  LISTAS.forEach(function (l) { if (l.id === listaId) lista = l; });
  if (!lista) return { feitos: 0, total: 0, primeiro: null };
  var primeiro = null;
  lista.itens.forEach(function (texto, i) {
    if (LISTAS_ESTADO[listaId + ':' + i]) feitos++;
    else if (!primeiro) primeiro = texto;
  });
  return { feitos: feitos, total: lista.itens.length, primeiro: primeiro };
}

/* Estimativas e dicas, só com o que está registado */
function abrigoDicas(r) {
  var dicas = [], n = r.n;
  if (!n) {
    dicas.push('Cadastre as pessoas no separador Pessoas para ver as estimativas de água e comida.');
  } else {
    var stock = parseFloat(String(PESSOAS_STOCK.agua).replace(',', '.'));
    if (!isNaN(stock) && stock > 0 && r.agua > 0) {
      var dias = stock / r.agua;
      if (dias < 3) dicas.push('A água que registou no stock dá para cerca de ' + dias.toFixed(1).replace('.', ',') + ' dias. A referência mínima é de 3 dias.');
    }
    if (abrigoMarcado('casa', 'Água') === false) dicas.push('A água da reserva ainda não está marcada na lista Casa.');
    var medicados = PESSOAS.filter(function (p) { return p.medicacao; }).length;
    if (medicados) {
      dicas.push(medicados + (medicados === 1 ? ' pessoa toma' : ' pessoas tomam') + ' medicação habitual. Confirme o stock e as receitas.');
      if (abrigoMarcado('mochila', 'Medicação') === false) dicas.push('A medicação habitual ainda não está marcada na Mochila.');
    }
    var sensiveis = PESSOAS.filter(function (p) { return p.faixa === 'criança' || p.faixa === 'idoso'; }).length;
    if (sensiveis) dicas.push('Há ' + sensiveis + (sensiveis === 1 ? ' criança ou idoso' : ' crianças ou idosos') + ' no grupo. Veja o capítulo Medicina sem médico e as notas de cada pessoa.');
    if (abrigoMarcado('mochila', 'Lanterna') === false || abrigoMarcado('casa', 'Lanterna') === false) dicas.push('Ainda falta marcar uma lanterna com pilhas de reserva.');
    if (abrigoMarcado('mochila', 'Fósforos') === false) dicas.push('Os fósforos num recipiente estanque ainda não estão marcados na Mochila.');
  }
  var m = abrigoProgresso('mochila');
  if (m.total && m.feitos < m.total) dicas.push('A Mochila tem ' + (m.total - m.feitos) + ' itens por marcar. O próximo é: ' + m.primeiro.split(':')[0] + '.');
  if (!dicas.length) dicas.push('Tudo o que está nas listas e no cadastro está em ordem. Reveja as notas das pessoas uma vez por mês.');
  return dicas;
}

function abrigoInicioHtml() {
  var r = pessoasResumo(), n = r.n;
  var stats = '<div class="stats">' +
    '<div class="stat"><span class="stat-num">' + n + '</span><span class="stat-lbl">pessoas</span></div>' +
    '<div class="stat"><span class="stat-num">' + (n ? r.agua.toFixed(1).replace('.', ',') : '–') + '</span><span class="stat-lbl">litros de água por dia</span></div>' +
    '<div class="stat"><span class="stat-num">' + (n ? Math.round(r.kcal).toLocaleString('pt-PT') : '–') + '</span><span class="stat-lbl">kcal por dia</span></div>' +
    '</div>';
  var listas = LISTAS.map(function (l) {
    var p = abrigoProgresso(l.id);
    return '<li><strong>' + l.nome + '</strong>: ' + p.feitos + ' de ' + p.total + ' prontos</li>';
  }).join('');
  var dicas = abrigoDicas(r).map(function (d) { return '<li>' + d + '</li>'; }).join('');
  return stats + estoqueResumoInicio() +
    '<p class="note">Estimativas de planeamento, com base nas referências por faixa etária. Não substituem o cálculo com o seu stock real.</p>' +
    '<h3>Listas</h3><ul class="dicas">' + listas + '</ul>' +
    '<h3>Dicas</h3><ul class="dicas">' + dicas + '</ul>';
}

function renderAbrigo(sub) {
  var nomes = { inicio: 'Início', pessoas: 'Pessoas', listas: 'Listas', estoque: 'Estoque', racionar: 'Racionamento' };
  var nav = '<nav class="sub-tabs" aria-label="Secções do abrigo">' +
    [['abrigo', 'inicio'], ['abrigo-pessoas', 'pessoas'], ['abrigo-listas', 'listas'], ['abrigo-estoque', 'estoque'], ['abrigo-racionar', 'racionar']].map(function (t) {
      return '<a href="#' + t[0] + '"' + (t[1] === sub ? ' aria-current="page"' : '') + '>' + nomes[t[1]] + '</a>';
    }).join('') + '</nav>';
  var corpo;
  if (sub === 'pessoas') corpo = renderPessoas();
  else if (sub === 'listas') corpo = renderListas();
  else if (sub === 'estoque') corpo = renderEstoque();
  else if (sub === 'racionar') corpo = renderRacionamento();
  else corpo = '<h2>Resumo</h2>' + abrigoInicioHtml();
  document.title = nomes[sub] + ' · Abrigo · Manual';
  setCrumbs([{ text: 'Abrigo', href: '#abrigo' }, { text: nomes[sub] }]);
  return '<p class="eyebrow">Gestão do abrigo</p><h1>Abrigo</h1>' + nav + corpo;
}

/* Racionamento: simulação de quanto dura o stock em cenários de consumo reduzido.
   Água: valores da Sphere e do CDC. Calorias: valor de planeamento da Sphere, com a percentagem escolhida por quem usa. */
var RACIO = { dias: 7, pct: 100 };
var RACIO_CENARIOS = [
  { id: 'normal', nome: 'Normal (beber, cozinhar, higiene)', agua: 15, fonte: 'Sphere: 15 L por pessoa e dia' },
  { id: 'basico', nome: 'Básico', agua: 7.5, fonte: 'Sphere: limite inferior das necessidades básicas' },
  { id: 'beber', nome: 'Só beber e comer', agua: 2.5, fonte: 'Sphere: limite inferior para beber e comer (2,5 a 3 L)' }
];

function racioNumero(v, def) {
  var x = parseFloat(String(v).replace(',', '.'));
  return (isNaN(x) || x < 0) ? def : x;
}

function racioFormatar(x, casas) {
  return isFinite(x) ? x.toFixed(casas).replace('.', ',') : '–';
}

function racioResultado() {
  var r = pessoasResumo(), n = r.n;
  if (!n) return '<p>Cadastre as pessoas no separador Pessoas para calcular.</p>';
  var dias = racioNumero(RACIO.dias, 7), pct = racioNumero(RACIO.pct, 100);
  var aguaStock = racioNumero(PESSOAS_STOCK.agua, NaN);
  // Comida: o total do Estoque, se houver alimentos registados; senão, o valor escrito no separador Pessoas
  var temEstoque = estoqueLinhas().length > 0;
  var kcalStock = temEstoque ? estoqueKcalTotal() : racioNumero(PESSOAS_STOCK.kcal, NaN);
  var h = '<h3>Água</h3>';
  if (isNaN(aguaStock)) {
    h += '<p>Registe a água disponível no separador Pessoas (campo «Quanto dura o stock?») para ver os dias em cada cenário.</p>';
  } else {
    h += '<table class="tabela"><thead><tr><th>Cenário</th><th>Por pessoa e dia</th><th>Dias com o stock</th><th>Precisa para ' + dias + ' dias</th></tr></thead><tbody>' +
      RACIO_CENARIOS.map(function (c) {
        var porDia = n * c.agua;
        return '<tr><td>' + c.nome + '<br><span class="note">' + c.fonte + '</span></td><td>' + racioFormatar(c.agua, 1) + ' L</td>' +
          '<td>' + racioFormatar(aguaStock / porDia, 1) + '</td><td>' + racioFormatar(porDia * dias, 0) + ' L</td></tr>';
      }).join('') + '</tbody></table>';
    h += '<p class="note">Abaixo de 2,5 L por pessoa e dia não há valor de referência nas fontes. Em clima quente, o CDC pede mais água.</p>';
  }
  h += '<h3>Comida</h3>';
  if (temEstoque) h += '<p class="note">Stock de comida do separador Estoque: ' + estoqueNum(kcalStock) + ' kcal. <a href="#abrigo-estoque">Ver ou alterar</a></p>';
  var kcalDia = r.kcal * pct / 100;
  if (isNaN(kcalStock)) {
    h += '<p>Registe os alimentos no separador Estoque, ou as kcal disponíveis no separador Pessoas, para ver os dias.</p>';
  } else {
    h += '<p>Com ' + racioFormatar(pct, 0) + '% das calorias de referência do grupo (' + Math.round(kcalDia).toLocaleString('pt-PT') + ' kcal por dia), o stock dura <strong>' + racioFormatar(kcalStock / kcalDia, 1) + ' dias</strong>.</p>';
  }
  h += '<p class="note">A Sphere dá 2.100 kcal por pessoa e dia como valor de planeamento, não como mínimo de sobrevivência. O mínimo de energia está por confirmar.</p>';
  return h;
}

function racioAtualizar() {
  var d = document.getElementById('racio-dias'), p = document.getElementById('racio-pct');
  if (d) RACIO.dias = d.value;
  if (p) RACIO.pct = p.value;
  var res = document.getElementById('racio-res');
  if (res) res.innerHTML = racioResultado();
}

function renderRacionamento() {
  return '<h2>Racionamento</h2>' +
    '<p class="note">Simulação para planeamento, com fontes para a água e o valor de planeamento de calorias. Não é uma recomendação de consumo.</p>' +
    '<p><label>Dias a calcular: <input id="racio-dias" type="number" min="1" max="365" value="' + RACIO.dias + '" style="width:5em" onchange="racioAtualizar()"></label></p>' +
    '<p><label>Calorias em relação ao normal: <select id="racio-pct" onchange="racioAtualizar()">' +
    [100, 75, 50].map(function (v) { return '<option value="' + v + '"' + (Number(RACIO.pct) === v ? ' selected' : '') + '>' + v + '%</option>'; }).join('') +
    '</select></label></p>' +
    '<div id="racio-res">' + racioResultado() + '</div>';
}
