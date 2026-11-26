/* Fontes das fichas acrescentadas na versão 139 (registos em bd/operacao.json).
   Corre depois de bd/operacao-carregar.js. As ilustrações destas fichas estão em ilustracoes.js. */
(function () {
  if (typeof NOS === 'undefined' || !window.BD_OPERACAO || !window.BD_OPERACAO.registos) return;
  var novos = ["op-stress-catastrofe", "op-criancas-catastrofe", "op-mercurio-termometro", "op-faixa-combustivel", "op-sismo-preparar-casa", "op-carro-neve", "op-agua-escondida-casa", "op-secar-fruta", "op-velas-seguranca", "op-processionaria"];
  window.BD_OPERACAO.registos.forEach(function (r) {
    if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
  });
})();
