/* Fontes das fichas acrescentadas na versão 157 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-gelo-espessura", "op-gelo-cair", "op-picles-vinagre", "op-eletrico-extensoes", "op-feijao-seco-guardar", "op-crupe", "op-bronquiolite", "op-pneumonia", "op-zona-herpes-zoster", "op-mao-pe-boca"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
