/* Armazenamento local: Pessoas, Estoque, Listas e preferências ficam guardados neste aparelho (localStorage),
   para funcionarem sem internet. Quando há ligação à conta, também são sincronizados com ela.
   Quando o guia está a correr no PHP (pasta app/ com api.php), os mesmos dados também ficam na base SQLite
   (../database/guia.sqlite): a base é a fonte de verdade e o localStorage funciona como cópia.
   Todas as leituras e escritas estão protegidas: se o navegador bloquear o armazenamento, a página continua a funcionar. */

var LOCAL_OK = (function () {
  try { localStorage.setItem('__manual_teste', '1'); localStorage.removeItem('__manual_teste'); return true; } catch (e) { return false; }
})();

var DADOS_API = { ativa: false, url: 'api.php' };
var DADOS_CHAVES = ['manual-pessoas', 'manual-listas', 'manual-estoque', 'manual-luz', 'alquimia.preparos.v1', 'alquimia.vista',
  'manual-mapa-posicao', 'manual-mapa-calibracao', 'manual-mapa-declinacao', 'guia-aprender-v1'];
var DADOS_FILA = Promise.resolve();   // as escritas seguem por ordem, para a última ser a que fica
var DADOS_PENDENTE = 'manual-pendente:';  // marca a última escrita feita neste aparelho que ainda não chegou à base

function dadosPendenteLer(chave) { try { return localStorage.getItem(DADOS_PENDENTE + chave); } catch (e) { return null; } }
function dadosPendenteMarcar(chave, s) { try { localStorage.setItem(DADOS_PENDENTE + chave, s); } catch (e) {} }
function dadosPendenteLimpar(chave) { try { localStorage.removeItem(DADOS_PENDENTE + chave); } catch (e) {} }

// Envia para a base SQLite, em fila. Só limpa a marca quando a base confirma a versão que está neste aparelho.
// Falhas não interrompem a página, e a marca fica para o próximo arranque reenviar.
function dadosApiGravar(chave, valor) {
  if (!DADOS_API.ativa) return;
  var s = JSON.stringify(valor);
  DADOS_FILA = DADOS_FILA.then(function () {
    return fetch(DADOS_API.url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chave: chave, valor: valor }), cache: 'no-store'
    }).then(function (res) {
      if (res.ok && dadosPendenteLer(chave) === s) dadosPendenteLimpar(chave);
    });
  }).catch(function () {});
}

// Recarregamento automático: no máximo um seguido. Sem sessionStorage, nunca recarrega (evita ciclos).
var DADOS_RECARGA = 'manual-recarregou';
function dadosPodeRecarregar() {
  try {
    if (sessionStorage.getItem(DADOS_RECARGA) === '1') return false;
    sessionStorage.setItem(DADOS_RECARGA, '1');
    return true;
  } catch (e) { return false; }
}
function dadosLimparMarcaRecarga() { try { sessionStorage.removeItem(DADOS_RECARGA); } catch (e) {} }

// Ao abrir: se a base existir, copia-a para este aparelho. Se mudou alguma coisa, recarrega uma vez.
async function dadosApiIniciar() {
  try {
    var r = await fetch(DADOS_API.url + '?chave=manual-pessoas', { cache: 'no-store' });
    if (!r.ok || (r.headers.get('content-type') || '').indexOf('json') < 0) return;
    var teste = await r.json();
    if (!teste || !('valor' in teste)) return;
  } catch (e) { return; }
  DADOS_API.ativa = true;
  var mudou = false;
  for (var i = 0; i < DADOS_CHAVES.length; i++) {
    var c = DADOS_CHAVES[i];
    try {
      var res = await fetch(DADOS_API.url + '?chave=' + encodeURIComponent(c), { cache: 'no-store' });
      if (!res.ok) continue;                 // ex.: api.php antigo que não conhece esta chave: ignora, não conta como mudança
      var j = await res.json();
      if (!j || !('valor' in j)) continue;
      var local = LOCAL_OK ? localStorage.getItem(c) : null;
      var pendente = LOCAL_OK ? dadosPendenteLer(c) : null;
      if (pendente !== null && local !== null) {
        // Houve escritas neste aparelho (sem ligação, ou com falha): este aparelho tem a versão mais recente. Envia-a.
        dadosApiGravar(c, JSON.parse(local));
        continue;
      }
      if (j.valor !== null) {
        var s = JSON.stringify(j.valor);
        if (s !== local) { if (LOCAL_OK) localStorage.setItem(c, s); mudou = true; }
      } else if (local !== null) {
        dadosApiGravar(c, JSON.parse(local));
      }
    } catch (e) {}
  }
  if (!mudou) { dadosLimparMarcaRecarga(); return; }
  if (LOCAL_OK && dadosPodeRecarregar()) location.reload();
}

var LOCAL = {
  ler: function (chave) {
    if (!LOCAL_OK) return null;
    try { var v = localStorage.getItem(chave); return v ? JSON.parse(v) : null; } catch (e) { return null; }
  },
  gravar: function (chave, valor) {
    if (!LOCAL_OK) return false;
    try {
      var s = JSON.stringify(valor);
      localStorage.setItem(chave, s);
      dadosPendenteMarcar(chave, s);
      dadosApiGravar(chave, valor);
      return true;
    } catch (e) { return false; }
  }
};

dadosApiIniciar();
