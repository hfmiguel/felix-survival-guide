/* Fontes das fichas acrescentadas na versão 156 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-rcp-crianca-bebe", "op-engasgo-crianca-bebe", "op-agua-fria-flutuar", "op-furunculo", "op-peste", "op-dor-costas", "op-bolor-alimentos", "op-guardar-batatas-cebolas", "op-telemovel-emergencia", "op-cabos-eletricos-caidos"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
