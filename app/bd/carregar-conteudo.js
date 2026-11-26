/* Carrega o conteúdo do guia da base SQLite quando o guia corre no PHP e a base tem a versão deste artefato.
   Caso contrário, ficam os espelhos bd/*.js (ficheiros), como antes. Corre antes dos espelhos. */
var GUIA_VERSAO = 157;
var GUIA_CONTEUDO = { origem: 'ficheiros', motivo: 'sem-php', versaoBase: null };
(function () {
  function pedir(nome) {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', 'definicoes.php?conteudo=' + encodeURIComponent(nome), false);
      x.send(null);
      if (x.status !== 200) return null;
      var d = JSON.parse(x.responseText);
      return d && d.ok ? d : null;
    } catch (e) { return null; }
  }
  function semId(obj) {
    var o = {};
    Object.keys(obj).forEach(function (k) { if (k !== 'id') o[k] = obj[k]; });
    return o;
  }
  var r = {}, falhou = false;
  ['alimentos', 'operacao', 'fontes'].forEach(function (n) {
    r[n] = pedir(n);
    if (!r[n]) falhou = true;
  });
  if (falhou) return;
  var versaoBase = r.alimentos.versao_artefato;
  GUIA_CONTEUDO = { origem: 'ficheiros', motivo: 'versao', versaoBase: versaoBase };
  if (versaoBase !== GUIA_VERSAO || r.operacao.versao_artefato !== GUIA_VERSAO || r.fontes.versao_artefato !== GUIA_VERSAO) return;
  var fontes = {};
  r.fontes.documento.fontes.forEach(function (it) { fontes[it.id] = semId(it); });
  window.BD_ALIMENTOS = r.alimentos.documento;
  window.BD_OPERACAO = r.operacao.documento;
  window.BD_FONTES = fontes;
  GUIA_CONTEUDO = { origem: 'base', motivo: '', versaoBase: versaoBase };
})();
