/* Fontes das fichas acrescentadas na versão 142 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-giardia", "op-luto", "op-raiva", "op-biotoxinas-marisco", "op-carne-seca", "op-filtros-agua-portateis", "op-baterias-litio", "op-sacos-areia", "op-tornado", "op-agueiro"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
