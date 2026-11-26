/* Fontes das fichas acrescentadas na versão 154 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-convulsao-febril", "op-objeto-espetado", "op-tipoia-braco", "op-vespa-asiatica", "op-cloro-gas", "op-chucrute", "op-formula-bebe", "op-cinza-incendio", "op-neve-gelo", "op-triquinose-caca"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
