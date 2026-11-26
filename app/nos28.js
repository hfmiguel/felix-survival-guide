/* Fontes das fichas acrescentadas na versão 143 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-escada-segura", "op-motosserra", "op-deposito-agua-limpar", "op-restos-comida", "op-unha-encravada", "op-urticaria", "op-tuberculose", "op-escarlatina", "op-quimico-olho", "op-aquecimento-seguro"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
