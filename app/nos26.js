/* Fontes das fichas acrescentadas na versão 141 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-dor-cabeca", "op-tinha", "op-insonia", "op-primeiros-socorros-psicologicos", "op-biberoes-emergencia", "op-comida-cheia", "op-temperaturas-cozinhar", "op-canos-congelados", "op-sinais-terra-ar", "op-deficiencia-emergencia"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
