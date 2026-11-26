/* Instalação como app (PWA): regista o service worker e pergunta, quando o guia não está a correr como app. */
(function () {
  var CHAVE_ADIAR = 'guia-instalar-adiado';
  var DIAS_ADIAR = 7;
  var evento = null;
  var instalado = false;

  function emModoApp() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function adiadoRecentemente() {
    try {
      var t = Number(localStorage.getItem(CHAVE_ADIAR));
      return !!t && (Date.now() - t) < DIAS_ADIAR * 864e5;
    } catch (e) { return false; }
  }
  function adiar() { try { localStorage.setItem(CHAVE_ADIAR, String(Date.now())); } catch (e) {} }

  var css = '' +
    '#instalar-modal{position:fixed;inset:0;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center;padding:20px;z-index:9999}' +
    '#instalar-modal .caixa{background:var(--bg,#090e0a);color:var(--ink,#3dff7a);border:2px solid #3dff7a;max-width:360px;width:100%;padding:20px;font-family:inherit;box-shadow:0 0 24px rgba(61,255,122,.35)}' +
    '#instalar-modal h2{margin:0 0 10px;font-size:20px;text-transform:uppercase;letter-spacing:.04em;color:#ffd21a}' +
    '#instalar-modal p{margin:0 0 14px;line-height:1.45}' +
    '#instalar-modal .botoes{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
    '#instalar-modal button{font:inherit;text-transform:uppercase;font-weight:700;padding:10px 14px;border:2px solid #3dff7a;background:transparent;color:#3dff7a;cursor:pointer}' +
    '#instalar-modal button.principal{background:#3dff7a;color:#090e0a}';
  var estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  function fecha() {
    var m = document.getElementById('instalar-modal');
    if (m) m.parentNode.removeChild(m);
  }

  function mostra() {
    if (emModoApp() || instalado || adiadoRecentemente() || document.getElementById('instalar-modal')) return;
    var m = document.createElement('div');
    m.id = 'instalar-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.setAttribute('aria-labelledby', 'instalar-titulo');
    m.innerHTML =
      '<div class="caixa">' +
        '<h2 id="instalar-titulo">Instalar o guia?</h2>' +
        '<p id="instalar-texto"></p>' +
        '<div class="botoes">' +
          '<button type="button" id="instalar-agora">Agora não</button>' +
          '<button type="button" id="instalar-sim" class="principal">Sim, instalar</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    atualizaTexto();
    document.getElementById('instalar-agora').addEventListener('click', function () { adiar(); fecha(); });
    document.getElementById('instalar-sim').addEventListener('click', function () {
      if (!evento) { adiar(); fecha(); return; }
      var e = evento;
      evento = null;
      e.prompt();
      e.userChoice.then(function (r) {
        if (r && r.outcome === 'accepted') { fecha(); } else { adiar(); fecha(); }
      }).catch(function () { fecha(); });
    });
  }

  function atualizaTexto() {
    var t = document.getElementById('instalar-texto');
    var sim = document.getElementById('instalar-sim');
    if (!t) return;
    if (evento) {
      t.textContent = 'Fica no ecrã principal e abre sem o navegador, offline. Toque em «Sim» e confirme.';
      if (sim) sim.style.display = '';
    } else {
      t.textContent = 'O navegador ainda não oferece a instalação direta. No Chrome (Android): menu ⋮ → «Instalar app» ou «Adicionar ao ecrã principal». Para isto funcionar, o guia tem de ser aberto por HTTPS ou localhost.';
      if (sim) sim.style.display = 'none';
    }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    evento = e;
    atualizaTexto();
    if (!document.getElementById('instalar-modal') && !emModoApp() && !adiadoRecentemente()) mostra();
  });
  window.addEventListener('appinstalled', function () { instalado = true; evento = null; fecha(); });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(function (err) { console.warn('Service worker:', err); });
    /* Na primeira visita o service worker ainda não controla a página, e o Chrome/Edge não instalam assim.
       Recarrega uma vez (com uma marca para não entrar em ciclo). */
    navigator.serviceWorker.ready.then(function () {
      var ja = true;   /* sem sessionStorage, não recarrega: evita ciclos */
      try { ja = sessionStorage.getItem('guia-recarregou') === '1'; } catch (e) {}
      if (!navigator.serviceWorker.controller && !ja) {
        try { sessionStorage.setItem('guia-recarregou', '1'); } catch (e) {}
        location.reload();
      }
    });
  }

  function arranca() { setTimeout(mostra, 1200); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca);
  else arranca();
})();

/* Diagnóstico de instalação: aparece no fim da página Definições */
(function () {
  var sinal = { evento: null, instalado: null };
  window.addEventListener('beforeinstallprompt', function () { sinal.evento = new Date().toLocaleTimeString('pt-PT'); });
  window.addEventListener('appinstalled', function () { sinal.instalado = new Date().toLocaleTimeString('pt-PT'); });

  function emModoAppDiag() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function estadoHttp(url) {
    return fetch(url, { cache: 'no-store' }).then(function (r) {
      return { status: r.status, tipo: r.headers.get('content-type') || '(sem tipo)' };
    }).catch(function (e) { return { erro: String(e) }; });
  }
  function linha(nome, valor) {
    var tr = document.createElement('tr');
    var a = document.createElement('td'); a.textContent = nome;
    var b = document.createElement('td'); b.textContent = valor;
    tr.appendChild(a); tr.appendChild(b);
    return tr;
  }
  function sim(v) { return v ? 'sim' : 'não'; }

  function diagnostica(painel) {
    var corpo = painel.querySelector('tbody');
    corpo.innerHTML = '';
    corpo.appendChild(linha('Contexto seguro (HTTPS ou localhost)', sim(window.isSecureContext) + ' · ' + location.origin));
    corpo.appendChild(linha('Aberto como app (standalone)', sim(emModoAppDiag())));
    corpo.appendChild(linha('Navegador', navigator.userAgent.match(/(Edg|Chrome|SamsungBrowser)\/[\d.]+/) ? navigator.userAgent.match(/(Edg|Chrome|SamsungBrowser)\/[\d.]+/)[0] : navigator.userAgent.slice(0, 60)));
    corpo.appendChild(linha('Evento de instalação recebido', sinal.evento ? 'sim, às ' + sinal.evento : 'não'));
    corpo.appendChild(linha('App instalada', sinal.instalado ? 'sim, às ' + sinal.instalado : 'não'));
    corpo.appendChild(linha('Service worker suportado', sim('serviceWorker' in navigator)));
    corpo.appendChild(linha('A controlar esta página', sim(navigator.serviceWorker && navigator.serviceWorker.controller)));

    var pedidos = [estadoHttp('manifest.json'), estadoHttp('sw.js')];
    if ('serviceWorker' in navigator) pedidos.push(navigator.serviceWorker.getRegistration());
    Promise.all(pedidos).then(function (r) {
      var man = r[0], sw = r[1], reg = r[2];
      corpo.appendChild(linha('Manifesto (HTTP / tipo)', man.erro || (man.status + ' · ' + man.tipo)));
      corpo.appendChild(linha('sw.js (HTTP / tipo)', sw.erro || (sw.status + ' · ' + sw.tipo)));
      var estado = reg ? (reg.active ? 'ativo (' + reg.active.state + ')' : (reg.installing ? 'a instalar' : 'sem versão ativa')) : 'não registado';
      corpo.appendChild(linha('Service worker', estado));
      return fetch('manifest.json', { cache: 'no-store' }).then(function (x) { return x.json(); }).then(function (m) {
        return Promise.all((m.icons || []).map(function (i) {
          return estadoHttp(i.src).then(function (e) { return i.sizes + ' ' + (i.purpose || 'any') + ': ' + (e.status || e.erro); });
        }));
      }).then(function (ics) {
        corpo.appendChild(linha('Ícones (HTTP)', ics.join(' · ')));
      }).catch(function (e) { corpo.appendChild(linha('Manifesto (leitura)', 'erro: ' + e)); });
    });
  }

  function montaPainel() {
    var app = document.getElementById('app');
    var alvo = document.getElementById('pwa-instalacao');
    if (!alvo || document.getElementById('pwa-diag')) return;
    var sec = document.createElement('section');
    sec.id = 'pwa-diag';
    sec.innerHTML = '<h3>Instalação como app</h3>' +
      '<p class="note">Se «Contexto seguro» for «não», o Edge não instala. Abra o guia por localhost ou HTTPS.</p>' +
      '<table class="tabela"><tbody></tbody></table>' +
      '<p><button type="button" class="chip" id="pwa-diag-atualizar">Atualizar diagnóstico</button></p>';
    alvo.appendChild(sec);
    diagnostica(sec);
    document.getElementById('pwa-diag-atualizar').addEventListener('click', function () { diagnostica(sec); });
  }

  var obs = new MutationObserver(function () {
    if (location.hash.indexOf('#definicoes') === 0) montaPainel();
  });
  var app = document.getElementById('app');
  if (app) obs.observe(app, { childList: true });
  if (location.hash.indexOf('#definicoes') === 0) setTimeout(montaPainel, 300);
})();
