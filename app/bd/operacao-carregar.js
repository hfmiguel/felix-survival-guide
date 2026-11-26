/* Liga os registos de bd/operacao.json (espelho em bd/operacao.js) ao site.
   Os registos são texto puro; bdBlocos() renderiza. Subsecções novas na categoria Essenciais. */
var EXTRA_SUBS18 = { essenciais: [] };
(function () {
  if (typeof window.BD_OPERACAO === 'undefined') {
    console.warn('bd/operacao.js em falta: registos de operação não carregados');
    return;
  }
  var dados = window.BD_OPERACAO;
  Object.keys(dados.subsecoes).forEach(function (sid) {
    var meta = dados.subsecoes[sid];
    var itens = dados.registos.filter(function (r) { return r.sub === sid; }).map(function (r) { return r.id; });
    EXTRA_SUBS18.essenciais.push({ id: sid, nome: meta.nome, desc: meta.desc, html: '<p>' + meta.desc + '</p>', itens: itens });
  });
  dados.registos.forEach(function (r) {
    NOS[r.id] = { nome: r.nome, cat: 'Essenciais', resumo: r.resumo,
      secoes: r.secoes.map(function (s) { return [s.titulo, bdBlocos(s.blocos)]; }) };
  });
})();
