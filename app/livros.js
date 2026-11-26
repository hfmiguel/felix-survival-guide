/* Livros: biblioteca offline. O catálogo está em livros/indice.json e cada livro num ficheiro livros/<id>.json.
   Os livros são criados, editados e apagados pelo endpoint PHP (livros-importar.php), só neste computador.
   Pesquisa, filtros, progresso e preferências de leitura ficam neste aparelho. */
var LV_INDICE = 'livros/indice.json';
var LV_PROGRESSO = 'livros-progresso';
var LV_TAMANHO = 'livros-tamanho';
var LV_TEMA = 'livros-tema';
var LV_TAMANHOS = [15, 17, 18, 20, 22, 24, 26];
var LV_TEMAS = [['claro', 'Claro'], ['sepia', 'Sépia'], ['escuro', 'Escuro']];
var LV_CACHE = null;
var LV_PHP_PROVA = null;
var LV_FILTRO = { q: '', idioma: '', tipo: '', ordem: 'titulo' };

(function lvEstilo() {
  var css = '' +
    '.livros-barra{margin:12px 0}' +
    '.livros-filtros{display:grid;gap:10px;margin:12px 0}' +
    '.livros-filtros .chips{display:flex;flex-wrap:wrap;gap:6px}' +
    '.livros-filtros button.chip{cursor:pointer;font:inherit;background:none;color:var(--ink);border:1.5px solid var(--ink);padding:4px 10px}' +
    '.livros-filtros button.chip[aria-pressed="true"]{background:var(--ink);color:var(--bg)}' +
    '.livros-filtros select{font:inherit;padding:8px;background:var(--bg);color:var(--ink);border:1.5px solid var(--ink)}' +
    '.livro-card{display:flex;flex-direction:column;gap:6px;align-items:flex-start}' +
    '.livro-card h3{margin:0}' +
    '.livro-meta{font-size:14px;opacity:.8;margin:0}' +
    '.livro-desc{font-size:15px;margin:0;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}' +
    '.livro-controlos{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:12px 0}' +
    '.livro-controlos button,.livro-controlos select,.livro-nav button{font:inherit;padding:8px 10px;background:var(--bg);color:var(--ink);border:1.5px solid var(--ink);cursor:pointer}' +
    '.livro-controlos button[aria-pressed="true"]{background:var(--ink);color:var(--bg)}' +
    '.livro-controlos button:disabled,.livro-nav button:disabled{opacity:.4;cursor:default}' +
    '.livro-perigo{color:#b3261e;border-color:#b3261e}' +
    '.livro-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:24px 0;flex-wrap:wrap}' +
    '.livro-texto{line-height:1.65}' +
    '.livro-texto p{margin:0 0 1em;text-indent:1.2em}' +
    '.livro-texto h2{margin:1.2em 0 .6em}' +
    '.livros-link{display:grid;gap:8px;margin:12px 0;padding:12px;border:1.5px solid var(--ink)}' +
    '.livros-link button,.livros-form button{font:inherit;cursor:pointer;background:var(--ink);color:var(--bg);border:1.5px solid var(--ink);padding:8px 12px;justify-self:start}' +
    '.livros-link button:disabled,.livros-form button:disabled{opacity:.5;cursor:default}' +
    '.livros-form{display:grid;gap:10px;margin:12px 0;padding:12px;border:1.5px solid var(--ink)}' +
    '.livros-form h2{margin:0;font-size:1.1rem}' +
    '.livros-form .livros-campo{display:grid;gap:4px}' +
    '.livros-form input,.livros-form textarea{font:inherit;padding:8px;background:var(--bg);color:var(--ink);border:1.5px solid var(--ink);width:100%;box-sizing:border-box}' +
    '.livros-form button[type="button"]{background:var(--bg);color:var(--ink)}' +
    '.livros-form .livro-controlos{margin:0}' +
    '.livros-progresso{display:grid;gap:6px;margin:4px 0}' +
    '.livros-progresso[hidden]{display:none}' +
    '.livros-progresso progress{width:100%;height:14px;accent-color:var(--ink)}' +
    /* Leitor: letra de livro, não de painel */
    '.livro-leitor{--lv-fundo:var(--bg);--lv-tinta:var(--ink);max-width:40rem;margin:0 auto;color:var(--lv-tinta)}' +
    '.livro-leitor[data-tema="sepia"]{--lv-fundo:#f4ecd8;--lv-tinta:#3b2f20;background:var(--lv-fundo);padding:14px 16px;border-radius:8px}' +
    '.livro-leitor[data-tema="escuro"]{--lv-fundo:#1d1d20;--lv-tinta:#d8d4cc;background:var(--lv-fundo);padding:14px 16px;border-radius:8px}' +
    '.livro-leitor h1{font-family:Georgia,"Times New Roman",serif;font-size:1.45rem;line-height:1.25;text-transform:none;letter-spacing:0;margin:.3em 0 .4em}' +
    '.livro-leitor .livro-meta{text-transform:none;font-size:14px}' +
    '.livro-leitor .livro-descricao{font-size:15px;margin:.4em 0;opacity:.9}' +
    '.livro-leitor .livro-controlos button,.livro-leitor .livro-controlos select,.livro-leitor .livro-nav button{background:transparent;color:inherit;border-color:currentColor}' +
    '.livro-leitor .livro-controlos button[aria-pressed="true"]{background:currentColor;color:var(--lv-fundo)}' +
    '.livro-leitor .livro-controlos select{background:var(--lv-fundo)}' +
    '.livro-leitor .livro-texto{font-family:Georgia,"Times New Roman",serif;line-height:1.75;max-width:none;hyphens:auto}' +
    '.livro-leitor .livro-texto p{margin:0;text-indent:1.4em}' +
    '.livro-leitor .livro-texto h2{font-family:Georgia,"Times New Roman",serif;font-size:1.2rem;text-transform:none;letter-spacing:0;text-align:center;margin:1.6em 0 1em}' +
    '.livro-leitor .livro-texto h2+p{text-indent:0}' +
    '.livro-imagem{margin:1.2em 0;text-align:center}' +
    '.livro-imagem img{max-width:100%;height:auto}' +
    '.livro-painel:empty{display:none}';
  var s = document.createElement('style');
  s.id = 'livros-estilo';
  s.textContent = css;
  document.head.appendChild(s);
})();

function lvLer(chave, def) {
  try { var v = localStorage.getItem(chave); return v ? JSON.parse(v) : def; } catch (e) { return def; }
}
function lvGravar(chave, valor) {
  try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) {}
}
function lvSemAcentos(s) {
  return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
function lvEl(tag, attrs, texto) {
  var e = document.createElement(tag);
  if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
  if (texto != null) e.textContent = texto;
  return e;
}
function lvCurto(s, n) {
  s = String(s || '');
  return s.length > n ? s.slice(0, n - 1).replace(/\s+$/, '') + '…' : s;
}
function lvCmp(a, b) { return String(a || '').localeCompare(String(b || ''), 'pt'); }
function lvUnicos(lista, campo) {
  var v = [];
  lista.forEach(function (l) { if (l[campo] && v.indexOf(l[campo]) === -1) v.push(l[campo]); });
  return v.sort(lvCmp);
}
function lvCarregarIndice() {
  if (LV_CACHE) return Promise.resolve(LV_CACHE);
  return fetch(LV_INDICE, { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : { livros: [] }; })
    .catch(function () { return { livros: [] }; })
    .then(function (j) {
      LV_CACHE = (j && Array.isArray(j.livros)) ? j.livros : [];
      return LV_CACHE;
    });
}

/* O endpoint PHP só existe neste computador (com o guia aberto pelo PHP). Sem ele, a biblioteca é só de leitura. */
var LV_LIMITE_ENVIO = 0;
/* Porque é que o PHP deste computador não ficou ativo (só quando respondeu; sem resposta fica em silêncio) */
var LV_PHP_MOTIVO = '';
/* 15 min: uma conversão grande pode demorar; enquanto isso a barra mostra o passo em que está */
var LV_LIMITE_PEDIDO = 900000;
var LV_MSG_DEMORA = 'O servidor demorou demasiado. Confirme que o PHP tem as extensões curl, zip e dom ativas, e tente de novo.';
function lvVerificarPhp() {
  if (!LV_PHP_PROVA) {
    LV_PHP_PROVA = fetch('livros-importar.php?estado=1', { cache: 'no-store' })
      .then(function (r) {
        return r.text().then(function (t) {
          var j = null;
          try { j = JSON.parse(t); } catch (e) {}
          if (j && j.ativo) {
            if (j.limite_envio) LV_LIMITE_ENVIO = j.limite_envio;
            return true;
          }
          /* Respondeu, mas não como o PHP do guia: guarda o motivo (ex.: um erro do PHP) para o mostrar */
          LV_PHP_MOTIVO = (j && j.erro) ? j.erro : lvMensagemErro({ ok: false, status: r.status, j: j, texto: t });
          return false;
        });
      })
      .catch(function () { return false; });
  }
  return LV_PHP_PROVA;
}

/* Pedido JSON ao PHP. Resolve com a resposta; rejeita com uma mensagem legível (string). */
function lvPedir(corpo, limiteMs) {
  var controlo = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var limite = setTimeout(function () { if (controlo) controlo.abort(); }, limiteMs);
  return fetch('livros-importar.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(corpo), cache: 'no-store',
    signal: controlo ? controlo.signal : undefined
  }).then(function (r) {
    return r.text().then(function (t) {
      var j = null;
      try { j = JSON.parse(t); } catch (e) {}
      return { ok: r.ok && !!(j && j.ok), status: r.status, j: j, texto: t };
    });
  }, function (erro) {
    throw (erro && erro.name === 'AbortError') ? LV_MSG_DEMORA : 'Sem resposta do servidor deste computador.';
  }).then(function (res) {
    clearTimeout(limite);
    return lvTratarResposta(res);
  }, function (msg) {
    clearTimeout(limite);
    throw msg;
  });
}

function lvTratarResposta(res) {
  if (!res.ok) throw lvMensagemErro(res);
  return res.j;
}

/* Envio do ficheiro com progresso (XHR, porque o fetch não diz quanto já foi enviado).
   aoProgresso(enviado, total) é chamado enquanto os bytes sobem. */
function lvEnviarFicheiro(dados, aoProgresso) {
  return new Promise(function (resolver, rejeitar) {
    var pedido = new XMLHttpRequest();
    pedido.open('POST', 'livros-importar.php');
    pedido.timeout = LV_LIMITE_PEDIDO;
    pedido.upload.onprogress = function (e) { if (e.lengthComputable) aoProgresso(e.loaded, e.total); };
    pedido.onload = function () {
      var j = null;
      try { j = JSON.parse(pedido.responseText); } catch (e) {}
      try {
        resolver(lvTratarResposta({
          ok: pedido.status >= 200 && pedido.status < 300 && !!(j && j.ok),
          status: pedido.status, j: j, texto: pedido.responseText
        }));
      } catch (msg) {
        rejeitar(msg);
      }
    };
    pedido.onerror = function () { rejeitar('Sem resposta do servidor deste computador.'); };
    pedido.ontimeout = function () { rejeitar(LV_MSG_DEMORA); };
    pedido.send(dados);
  });
}

/* Barra de progresso com texto. Sem percentagem fica indeterminada (a aguardar o servidor). */
function lvBarraProgresso() {
  var caixa = lvEl('div', { class: 'livros-progresso', hidden: '' });
  var texto = lvEl('p', { class: 'note' });
  var barra = lvEl('progress', { max: '100', 'aria-label': 'Progresso' });
  caixa.appendChild(texto);
  caixa.appendChild(barra);
  return {
    el: caixa,
    mostrar: function (etapa, pct) {
      /* Ao aparecer, sobe a barra para o centro do ecrã: sem isso fica por baixo da barra de navegação fixa */
      var aparecia = caixa.hidden;
      caixa.hidden = false;
      if (aparecia && caixa.scrollIntoView) caixa.scrollIntoView({ block: 'center' });
      texto.textContent = pct == null ? etapa : etapa + ' · ' + Math.round(pct) + '%';
      if (pct == null) barra.removeAttribute('value');
      else barra.value = Math.max(0, Math.min(100, pct));
    },
    esconder: function () {
      caixa.hidden = true;
      texto.textContent = '';
      barra.removeAttribute('value');
    }
  };
}

/* Pergunta ao PHP, a cada 700 ms, em que etapa vai a conversão deste envio. Devolve uma função que para. */
function lvAcompanharProgresso(token, barra) {
  var ativo = true;
  function ler() {
    if (!ativo) return;
    fetch('livros-importar.php?progresso=' + encodeURIComponent(token), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (ativo && j && j.etapa) barra.mostrar(j.etapa, j.percentagem); })
      .catch(function () {})
      .then(function () { if (ativo) setTimeout(ler, 700); });
  }
  ler();
  return function () { ativo = false; };
}

/* Mensagem de erro legível: a do PHP (JSON) ou, se o PHP falhou, o erro que ele mostrou */
function lvMensagemErro(res) {
  if (res.j && res.j.erro) return res.j.erro;
  var limpo = (res.texto || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
  var m = /(Fatal error|Parse error|Warning|Notice)\s*:\s*([^\n]+)/.exec(limpo);
  if (m) return 'Erro do PHP: ' + m[2].trim().slice(0, 240);
  return 'O servidor respondeu com erro ' + res.status + '. Não consegui concluir o pedido.';
}

/* Formulário partilhado: confirmar um livro importado e editar os dados de um livro guardado */
function lvFormularioDados(o) {
  var v = o.valores || {};
  var form = lvEl('form', { class: 'livros-form' });
  if (o.titulo) form.appendChild(lvEl('h2', null, o.titulo));
  if (o.info) form.appendChild(lvEl('p', { class: 'note' }, o.info));

  var campos = {};
  function caixa(nome, rotulo, extra) {
    extra = extra || {};
    var l = lvEl('label', { class: 'livros-campo' });
    l.appendChild(lvEl('span', { class: 'search-label' }, rotulo));
    var atributos = { name: nome, class: 'search', autocomplete: 'off' };
    if (extra.lista) atributos.list = extra.lista;
    if (extra.ajuda) atributos.placeholder = extra.ajuda;
    if (extra.obrigatorio) atributos.required = '';
    var el;
    if (extra.area) {
      el = lvEl('textarea', atributos);
      el.rows = 4;
    } else {
      atributos.type = 'text';
      el = lvEl('input', atributos);
    }
    el.value = v[nome] || '';
    campos[nome] = el;
    l.appendChild(el);
    form.appendChild(l);
  }
  caixa('titulo', 'Título', { obrigatorio: true });
  caixa('autor', 'Autor');
  caixa('tipo', 'Categoria', { lista: 'livros-categorias', ajuda: 'ex.: Romance, Plantas, Viagens' });
  caixa('idioma', 'Idioma', { ajuda: 'ex.: pt, en, fr' });
  caixa('descricao', 'Descrição', { area: true, ajuda: 'Uma ou duas frases sobre o livro' });

  var categorias = lvEl('datalist', { id: 'livros-categorias' });
  lvUnicos(LV_CACHE || [], 'tipo').forEach(function (t) { categorias.appendChild(lvEl('option', { value: t })); });
  form.appendChild(categorias);

  var botoes = lvEl('div', { class: 'livro-controlos' });
  var gravar = lvEl('button', { type: 'submit' }, o.gravarTexto || 'Guardar');
  var cancelar = lvEl('button', { type: 'button' }, o.cancelarTexto || 'Cancelar');
  botoes.appendChild(gravar);
  botoes.appendChild(cancelar);
  var estado = lvEl('p', { class: 'note', 'aria-live': 'polite' });
  form.appendChild(botoes);
  form.appendChild(estado);

  cancelar.addEventListener('click', function () { if (o.onCancelar) o.onCancelar(); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = {};
    Object.keys(campos).forEach(function (k) { d[k] = campos[k].value.trim(); });
    if (!d.titulo) {
      estado.textContent = 'Indique o título do livro.';
      campos.titulo.focus();
      return;
    }
    gravar.disabled = true;
    cancelar.disabled = true;
    estado.textContent = 'A gravar…';
    o.onGravar(d).then(null, function (msg) {
      estado.textContent = typeof msg === 'string' ? msg : 'Não consegui gravar.';
      gravar.disabled = false;
      cancelar.disabled = false;
    });
  });
  return form;
}

/* ---------- Lista: pesquisa, filtros e ordenação ---------- */

function renderLivros() {
  document.title = 'Livros · Manual';
  setCrumbs([{ text: 'Livros' }]);
  return '<p class="eyebrow">Apps</p>' +
    '<h1>Livros</h1>' +
    '<p class="lede">Biblioteca offline: pesquise, filtre e comece a ler no próprio aparelho.</p>' +
    '<div id="livros-link"></div>' +
    '<div class="livros-barra"><label class="search-label" for="livros-q">Pesquisar por título ou autor</label>' +
    '<input id="livros-q" class="search" type="search" placeholder="ex.: Verne, Camões, ilha" autocomplete="off" value="' + escAttr(LV_FILTRO.q) + '"></div>' +
    '<div class="livros-filtros" id="livros-filtros"></div>' +
    '<p class="note" id="livros-contagem" aria-live="polite"></p>' +
    '<div class="grid" id="livros-lista"><p>A carregar a biblioteca…</p></div>';
}

function lvIniciarLista() {
  var campo = document.getElementById('livros-q');
  var filtros = document.getElementById('livros-filtros');
  if (!campo || !filtros) return;
  campo.addEventListener('input', function () { LV_FILTRO.q = campo.value; lvDesenharLista(); });
  filtros.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button[data-f]') : null;
    if (!b) return;
    LV_FILTRO[b.getAttribute('data-f')] = b.getAttribute('data-v');
    lvDesenharFiltros();
    lvDesenharLista();
  });
  filtros.addEventListener('change', function (e) {
    if (e.target.id === 'livros-ordem') { LV_FILTRO.ordem = e.target.value; lvDesenharLista(); }
  });
  lvMostrarFormularioLink();
  lvCarregarIndice().then(function (lista) {
    var alvo = document.getElementById('livros-lista');
    if (!alvo) return;
    if (!lista.length) {
      alvo.innerHTML = '';
      alvo.appendChild(lvEl('p', null, 'A biblioteca ainda não tem livros. Para adicionar, abra o guia pelo PHP e cole o link de um livro (Gutenberg, Wikisource ou Standard Ebooks).'));
      return;
    }
    lvDesenharFiltros();
    lvDesenharLista();
  });
}

/* Formulário «adicionar por link»: só aparece se o endpoint do PHP deste computador responder */
function lvMostrarFormularioLink() {
  var alvo = document.getElementById('livros-link');
  if (!alvo) return;
  lvVerificarPhp().then(function (ativo) {
    if (!alvo.isConnected) return;
    if (ativo) {
      lvDesenharFormularioLink(alvo);
      lvDesenharEnvio(alvo);
      lvDesenharRecuperar(alvo);
    } else if (LV_PHP_MOTIVO) {
      alvo.appendChild(lvEl('p', { class: 'note', role: 'alert' }, 'Não consigo adicionar livros: ' + LV_PHP_MOTIVO));
    }
  });
}

function lvTamanho(bytes) {
  if (bytes >= 1048576) return (bytes / 1048576).toFixed(1).replace('.', ',') + ' MB';
  return Math.max(1, Math.round(bytes / 1024)) + ' KB';
}

/* Enviar um ficheiro (EPUB, PDF, TXT ou HTML): primeiro envia e guarda, depois converte para o formato da biblioteca */
function lvDesenharEnvio(alvo) {
  var bloco = lvEl('section', { class: 'livros-link', id: 'livros-envio' });
  bloco.appendChild(lvEl('label', { class: 'search-label', for: 'livros-ficheiro' }, 'Ou enviar um ficheiro (EPUB, PDF, TXT ou HTML)'));
  var campo = lvEl('input', { id: 'livros-ficheiro', type: 'file', accept: '.epub,.pdf,.txt,.htm,.html,application/epub+zip,application/pdf,text/plain,text/html' });
  var enviar = lvEl('button', { type: 'button' }, 'Enviar ficheiro');
  var converter = lvEl('button', { type: 'button', hidden: '' }, 'Converter e pré-visualizar');
  var estado = lvEl('p', { class: 'note', 'aria-live': 'polite' });
  var barra = lvBarraProgresso();
  var previsao = lvEl('div', { id: 'livros-envio-previsao' });
  var envio = null;
  if (LV_LIMITE_ENVIO) bloco.appendChild(lvEl('p', { class: 'note' }, 'Tamanho máximo: ' + lvTamanho(LV_LIMITE_ENVIO) + '. As imagens dos EPUB são guardadas com o livro.'));
  bloco.appendChild(campo);
  bloco.appendChild(enviar);
  bloco.appendChild(converter);
  bloco.appendChild(barra.el);
  bloco.appendChild(estado);
  bloco.appendChild(previsao);

  enviar.addEventListener('click', function () {
    var f = campo.files && campo.files[0];
    if (!f) { estado.textContent = 'Escolha primeiro um ficheiro.'; return; }
    var dados = new FormData();
    dados.append('acao', 'enviar');
    dados.append('ficheiro', f, f.name);
    enviar.disabled = true;
    converter.hidden = true;
    previsao.innerHTML = '';
    envio = null;
    estado.textContent = '';
    barra.mostrar('A enviar «' + f.name + '»', 0);
    lvEnviarFicheiro(dados, function (enviado, total) {
      if (enviado >= total) barra.mostrar('A confirmar o ficheiro no servidor', null);
      else barra.mostrar('A enviar «' + f.name + '» · ' + lvTamanho(enviado) + ' de ' + lvTamanho(total),
        Math.floor(enviado * 100 / Math.max(1, total)));
    }).then(function (j) {
      barra.esconder();
      envio = j;
      estado.textContent = 'Recebido: ' + j.nome + ' (' + lvTamanho(j.tamanho) + '). Agora converta-o para o formato da biblioteca.';
      converter.hidden = false;
    }).catch(function (msg) {
      barra.esconder();
      estado.textContent = msg;
    }).then(function () { enviar.disabled = false; });
  });

  converter.addEventListener('click', function () {
    if (!envio) return;
    converter.disabled = true;
    estado.textContent = '';
    barra.mostrar('A preparar a conversão', null);
    var acompanhar = lvAcompanharProgresso(envio.envio, barra);
    lvPedir({ acao: 'converter', envio: envio.envio, nome: envio.nome }, LV_LIMITE_PEDIDO).then(function (j) {
      acompanhar();
      barra.esconder();
      previsao.innerHTML = '';
      lvMostrarPrevisao(previsao, j.previsao, function (guardado) {
        campo.value = '';
        envio = null;
        converter.hidden = true;
        previsao.innerHTML = '';
        estado.textContent = 'Guardado: ' + guardado.titulo + ' (' + guardado.capitulos + ' capítulos' + (guardado.imagens ? ', ' + guardado.imagens + ' imagens' : '') + ').';
      });
    }).catch(function (msg) {
      acompanhar();
      barra.esconder();
      estado.textContent = msg;
    }).then(function () { converter.disabled = false; });
  });

  alvo.appendChild(bloco);
}

/* Manutenção: refaz o catálogo a partir dos ficheiros da pasta livros/ (ex.: depois de um ZIP antigo o ter apagado) */
function lvDesenharRecuperar(alvo) {
  var bloco = lvEl('details', { class: 'livros-link' });
  bloco.appendChild(lvEl('summary', null, 'Recuperar livros da pasta'));
  bloco.appendChild(lvEl('p', { class: 'note' }, 'Se a lista estiver vazia mas os livros continuarem na pasta livros/, refaça o catálogo a partir deles.'));
  var b = lvEl('button', { type: 'button' }, 'Refazer o catálogo');
  var estado = lvEl('p', { class: 'note', 'aria-live': 'polite' });
  bloco.appendChild(b);
  bloco.appendChild(estado);
  b.addEventListener('click', function () {
    b.disabled = true;
    estado.textContent = 'A ler a pasta livros/…';
    lvPedir({ acao: 'reconstruir' }, 30000).then(function (j) {
      estado.textContent = 'Catálogo refeito: ' + j.recuperados + ' livros.';
      LV_CACHE = null;
      lvCarregarIndice().then(function () { lvDesenharFiltros(); lvDesenharLista(); });
    }).catch(function (msg) {
      estado.textContent = msg;
    }).then(function () { b.disabled = false; });
  });
  alvo.appendChild(bloco);
}

function lvDesenharFormularioLink(alvo) {
  var form = lvEl('form', { class: 'livros-link', id: 'livros-link-form' });
  form.appendChild(lvEl('label', { class: 'search-label', for: 'livros-url' }, 'Adicionar livro por link (Gutenberg, Wikisource ou Standard Ebooks)'));
  var campo = lvEl('input', { id: 'livros-url', class: 'search', type: 'url', required: '', autocomplete: 'off',
    placeholder: 'https://www.gutenberg.org/ebooks/49513.epub3.images' });
  var botao = lvEl('button', { type: 'submit' }, 'Pré-visualizar o livro');
  var estado = lvEl('p', { class: 'note', id: 'livros-link-estado', 'aria-live': 'polite' });
  form.appendChild(campo);
  form.appendChild(botao);
  form.appendChild(estado);
  /* Os dados para rever aparecem fora deste formulário (formulários não podem estar dentro de outros) */
  var previsao = lvEl('div', { id: 'livros-previsao' });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var url = campo.value.trim();
    if (!url) return;
    botao.disabled = true;
    estado.textContent = 'A descarregar e a converter… pode demorar.';
    lvPedir({ url: url }, LV_LIMITE_PEDIDO).then(function (j) {
      estado.textContent = '';
      lvMostrarPrevisao(previsao, j.previsao, function (guardado) {
        campo.value = '';
        estado.textContent = 'Guardado: ' + guardado.titulo + ' (' + guardado.capitulos + ' capítulos).';
      });
    }).catch(function (msg) {
      estado.textContent = msg;
    }).then(function () { botao.disabled = false; });
  });
  alvo.appendChild(form);
  alvo.appendChild(previsao);
}

/* Passo 2 da importação: rever título, autor, categoria, idioma e descrição antes de guardar */
function lvMostrarPrevisao(slot, p, depoisDeGuardar) {
  slot.innerHTML = '';
  var resumo = 'Fonte: ' + (p.fonte || 'desconhecida') + ' · ' + p.capitulos + ' capítulos · ' +
    Number(p.palavras || 0).toLocaleString('pt-PT') + ' palavras' + (p.imagens ? ' · ' + p.imagens + ' imagens' : '') + '.';
  slot.appendChild(lvFormularioDados({
    titulo: 'Confirmar antes de guardar',
    info: resumo + ' Reveja os dados; podem ser editados depois.',
    valores: p,
    gravarTexto: 'Guardar na biblioteca',
    onGravar: function (d) {
      return lvPedir({ confirmar: p.token, titulo: d.titulo, autor: d.autor, descricao: d.descricao,
        tipo: d.tipo, idioma: d.idioma }, 30000).then(function (j) {
        slot.innerHTML = '';
        LV_CACHE = null;
        lvCarregarIndice().then(function () { lvDesenharFiltros(); lvDesenharLista(); });
        depoisDeGuardar(j.livro);
      });
    },
    onCancelar: function () {
      slot.innerHTML = '';
      var estado = document.getElementById('livros-link-estado');
      if (estado) estado.textContent = 'Importação cancelada. Nada foi guardado.';
    }
  }));
}

function lvGrupo(rotulo, chave, valores) {
  var wrap = lvEl('div');
  wrap.appendChild(lvEl('span', { class: 'livro-meta' }, rotulo + ':'));
  var g = lvEl('div', { class: 'chips', role: 'group', 'aria-label': 'Filtrar por ' + rotulo.toLowerCase() });
  [''].concat(valores).forEach(function (v) {
    g.appendChild(lvEl('button', {
      type: 'button', class: 'chip', 'data-f': chave, 'data-v': v,
      'aria-pressed': LV_FILTRO[chave] === v ? 'true' : 'false'
    }, v || 'Todos'));
  });
  wrap.appendChild(g);
  return wrap;
}

function lvDesenharFiltros() {
  var box = document.getElementById('livros-filtros');
  if (!box) return;
  var lista = LV_CACHE || [];
  box.innerHTML = '';
  box.appendChild(lvGrupo('Idioma', 'idioma', lvUnicos(lista, 'idioma')));
  box.appendChild(lvGrupo('Tipo', 'tipo', lvUnicos(lista, 'tipo')));
  var sel = lvEl('select', { id: 'livros-ordem', 'aria-label': 'Ordenar livros' });
  [['titulo', 'Ordenar por título'], ['autor', 'Ordenar por autor'], ['curtos', 'Mais curtos primeiro']].forEach(function (o) {
    var op = lvEl('option', { value: o[0] }, o[1]);
    if (LV_FILTRO.ordem === o[0]) op.selected = true;
    sel.appendChild(op);
  });
  box.appendChild(sel);
}

function lvComparador(ordem) {
  return function (a, b) {
    if (ordem === 'autor') return lvCmp(a.autor, b.autor) || lvCmp(a.titulo, b.titulo);
    if (ordem === 'curtos') return (a.palavras || 0) - (b.palavras || 0);
    return lvCmp(a.titulo, b.titulo);
  };
}

function lvCartao(l, p) {
  var c = lvEl('article', { class: 'card livro-card' });
  c.appendChild(lvEl('h3', null, l.titulo));
  c.appendChild(lvEl('p', { class: 'livro-meta' }, l.autor || 'Autor desconhecido'));
  var meta = [l.idioma, l.tipo, l.capitulos ? l.capitulos + ' capítulos' : ''].filter(Boolean).join(' · ');
  if (meta) c.appendChild(lvEl('p', { class: 'livro-meta' }, meta));
  if (l.descricao) c.appendChild(lvEl('p', { class: 'livro-desc' }, l.descricao));
  if (p && p.total) c.appendChild(lvEl('p', { class: 'livro-meta' }, 'Lido: ' + Math.round((p.lido || 0) * 100) + '%'));
  c.appendChild(lvEl('a', { class: 'chip', href: '#livro-' + l.id }, p ? 'Continuar' : 'Iniciar leitura'));
  return c;
}

function lvDesenharLista() {
  var lista = LV_CACHE || [];
  var alvo = document.getElementById('livros-lista');
  var cont = document.getElementById('livros-contagem');
  if (!alvo) return;
  var prog = lvLer(LV_PROGRESSO, {});
  var q = lvSemAcentos(LV_FILTRO.q).trim();
  var r = lista.filter(function (l) {
    if (LV_FILTRO.idioma && l.idioma !== LV_FILTRO.idioma) return false;
    if (LV_FILTRO.tipo && l.tipo !== LV_FILTRO.tipo) return false;
    return !q || lvSemAcentos((l.titulo || '') + ' ' + (l.autor || '')).indexOf(q) !== -1;
  });
  r.sort(lvComparador(LV_FILTRO.ordem));
  alvo.innerHTML = '';
  if (cont) cont.textContent = lista.length ? (r.length + ' de ' + lista.length + ' livros') : '';
  if (!r.length) {
    if (lista.length) alvo.appendChild(lvEl('p', null, 'Nenhum livro corresponde à pesquisa e aos filtros.'));
    return;
  }
  r.forEach(function (l) { alvo.appendChild(lvCartao(l, prog[l.id])); });
}

/* ---------- Leitor ---------- */

function renderLivro() {
  document.title = 'Livros · Manual';
  setCrumbs([{ text: 'Livros', href: '#livros' }]);
  return '<div id="livro-corpo"><p>A abrir o livro…</p></div>';
}

function livrosAposRender(id) {
  if (id === 'livros') return lvIniciarLista();
  if (id.indexOf('livro-') === 0) return lvIniciarLeitor(id.slice(6));
}

function lvIniciarLeitor(id) {
  var corpo = document.getElementById('livro-corpo');
  if (!corpo) return;
  lvCarregarIndice().then(function (lista) {
    if (!corpo.isConnected) return;
    var meta = lista.filter(function (l) { return l.id === id; })[0];
    if (!meta) {
      corpo.innerHTML = '';
      corpo.appendChild(lvEl('p', null, 'Este livro não está na biblioteca.'));
      return;
    }
    setCrumbs([{ text: 'Livros', href: '#livros' }, { text: lvCurto(meta.titulo, 40) }]);
    document.title = meta.titulo + ' · Livros';
    fetch('livros/' + meta.ficheiro, { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (livro) { if (corpo.isConnected) lvMontarLeitor(meta, livro); })
      .catch(function () {
        corpo.innerHTML = '';
        corpo.appendChild(lvEl('p', null, 'Não consegui abrir este livro. Abra-o uma vez com ligação para ficar guardado no aparelho.'));
      });
  });
}

/* Editar e apagar: só aparecem com o PHP deste computador. O painel abaixo mostra o formulário ou a confirmação. */
function lvAcoesLivro(meta, painel) {
  var acoes = lvEl('div', { class: 'livro-controlos livro-acoes' });
  var bEditar = lvEl('button', { type: 'button' }, 'Editar dados');
  var bApagar = lvEl('button', { type: 'button', class: 'livro-perigo' }, 'Apagar livro');
  acoes.appendChild(bEditar);
  acoes.appendChild(bApagar);

  bEditar.addEventListener('click', function () {
    painel.innerHTML = '';
    painel.appendChild(lvFormularioDados({
      titulo: 'Editar dados do livro',
      info: 'O texto do livro não muda; só os dados que aparecem na biblioteca.',
      valores: meta,
      gravarTexto: 'Guardar alterações',
      onGravar: function (d) {
        return lvPedir({ acao: 'editar', id: meta.id, titulo: d.titulo, autor: d.autor, descricao: d.descricao,
          tipo: d.tipo, idioma: d.idioma }, 30000).then(function () {
          LV_CACHE = null;
          lvIniciarLeitor(meta.id);
        });
      },
      onCancelar: function () { painel.innerHTML = ''; }
    }));
  });

  bApagar.addEventListener('click', function () {
    painel.innerHTML = '';
    var caixa = lvEl('div', { class: 'livros-form', role: 'alertdialog', 'aria-label': 'Confirmar apagar' });
    caixa.appendChild(lvEl('p', null, 'Apagar «' + meta.titulo + '» da biblioteca? O livro sai do catálogo e o ficheiro é apagado deste computador. Não se desfaz.'));
    var sim = lvEl('button', { type: 'button', class: 'livro-perigo' }, 'Sim, apagar');
    var nao = lvEl('button', { type: 'button' }, 'Cancelar');
    var estado = lvEl('p', { class: 'note', 'aria-live': 'polite' });
    var linha = lvEl('div', { class: 'livro-controlos' });
    linha.appendChild(sim);
    linha.appendChild(nao);
    caixa.appendChild(linha);
    caixa.appendChild(estado);
    nao.addEventListener('click', function () { painel.innerHTML = ''; });
    sim.addEventListener('click', function () {
      sim.disabled = true;
      nao.disabled = true;
      estado.textContent = 'A apagar…';
      lvPedir({ acao: 'apagar', id: meta.id }, 30000).then(function () {
        var p = lvLer(LV_PROGRESSO, {});
        delete p[meta.id];
        lvGravar(LV_PROGRESSO, p);
        LV_CACHE = null;
        window.location.hash = '#livros';
      }, function (msg) {
        estado.textContent = typeof msg === 'string' ? msg : 'Não consegui apagar o livro.';
        sim.disabled = false;
        nao.disabled = false;
      });
    });
    painel.appendChild(caixa);
  });
  return acoes;
}

/* Um parágrafo é texto (string) ou uma imagem ({imagem, alt}), que vem de livros/<id>/imagens/ */
function lvParagrafo(id, par) {
  if (typeof par === 'string') return lvEl('p', null, par);
  if (!par || typeof par.imagem !== 'string' || !/^imagens\/img-\d+\.(jpg|png|gif|webp)$/.test(par.imagem)) return null;
  var fig = lvEl('figure', { class: 'livro-imagem' });
  fig.appendChild(lvEl('img', { src: 'livros/' + encodeURIComponent(id) + '/' + par.imagem, alt: par.alt || '', loading: 'lazy' }));
  return fig;
}

function lvMontarLeitor(meta, livro) {
  var corpo = document.getElementById('livro-corpo');
  var caps = livro.capitulos || [];
  corpo.innerHTML = '';
  /* Cada montagem tem a sua chave: se o leitor for redesenhado no mesmo sítio, a antiga deixa de gravar */
  var montagem = {};
  corpo.lvMontagem = montagem;
  corpo.className = 'livro-leitor';
  if (!caps.length) { corpo.appendChild(lvEl('p', null, 'Este livro não tem texto.')); return; }

  var prog = lvLer(LV_PROGRESSO, {});
  var guardado = prog[meta.id] || {};
  var tamanho = lvLer(LV_TAMANHO, 18);
  if (LV_TAMANHOS.indexOf(tamanho) === -1) tamanho = 18;
  var tema = lvLer(LV_TEMA, 'claro');
  if (!LV_TEMAS.some(function (t) { return t[0] === tema; })) tema = 'claro';
  corpo.setAttribute('data-tema', tema);
  var atual = Math.min(Math.max(0, Number(guardado.cap) || 0), caps.length - 1);

  var topo = lvEl('div');
  topo.appendChild(lvEl('h1', null, meta.titulo));
  var linha = [meta.autor, meta.fonte ? 'Fonte: ' + meta.fonte : ''].filter(Boolean).join(' · ');
  if (linha) topo.appendChild(lvEl('p', { class: 'livro-meta' }, linha));
  var categoria = [meta.tipo, meta.idioma, caps.length + ' capítulos'].filter(Boolean).join(' · ');
  topo.appendChild(lvEl('p', { class: 'livro-meta' }, categoria));
  if (meta.descricao) topo.appendChild(lvEl('p', { class: 'livro-descricao' }, meta.descricao));

  var painel = lvEl('div', { class: 'livro-painel' });
  lvVerificarPhp().then(function (ativo) {
    if (!ativo || corpo.lvMontagem !== montagem) return;
    topo.appendChild(lvAcoesLivro(meta, painel));
    topo.appendChild(painel);
  });

  var ctl = lvEl('div', { class: 'livro-controlos' });
  var sel = lvEl('select', { 'aria-label': 'Capítulo' });
  caps.forEach(function (c, i) {
    sel.appendChild(lvEl('option', { value: String(i) }, lvCurto((i + 1) + '. ' + (c.titulo || 'Capítulo ' + (i + 1)), 50)));
  });
  var bAnt = lvEl('button', { type: 'button' }, '← Anterior');
  var bSeg = lvEl('button', { type: 'button' }, 'Seguinte →');
  var bMenos = lvEl('button', { type: 'button', 'aria-label': 'Letra mais pequena' }, 'A−');
  var bMais = lvEl('button', { type: 'button', 'aria-label': 'Letra maior' }, 'A+');
  [bAnt, sel, bSeg, bMenos, bMais].forEach(function (x) { ctl.appendChild(x); });

  var temaBotoes = LV_TEMAS.map(function (t) {
    var b = lvEl('button', { type: 'button', 'data-t': t[0], 'aria-pressed': String(t[0] === tema) }, t[1]);
    ctl.appendChild(b);
    return b;
  });

  var texto = lvEl('div', { class: 'livro-texto' });

  var fim = lvEl('div', { class: 'livro-nav' });
  var fAnt = lvEl('button', { type: 'button' }, '← Anterior');
  var fSeg = lvEl('button', { type: 'button' }, 'Seguinte →');
  fim.appendChild(fAnt);
  fim.appendChild(lvEl('a', { class: 'chip', href: '#livros' }, 'Voltar à biblioteca'));
  fim.appendChild(fSeg);

  corpo.appendChild(topo);
  corpo.appendChild(ctl);
  corpo.appendChild(texto);
  corpo.appendChild(fim);

  function guardar(pos) {
    var p = lvLer(LV_PROGRESSO, {});
    p[meta.id] = {
      cap: atual,
      pos: Math.round(pos * 1000) / 1000,
      lido: Math.round(((atual + pos) / caps.length) * 1000) / 1000,
      total: caps.length,
      data: Date.now()
    };
    lvGravar(LV_PROGRESSO, p);
  }

  function mostrar(i, pos) {
    atual = i;
    texto.innerHTML = '';
    var c = caps[i];
    texto.appendChild(lvEl('h2', null, c.titulo || ('Capítulo ' + (i + 1))));
    (c.paragrafos || []).forEach(function (par) {
      var no = lvParagrafo(meta.id, par);
      if (no) texto.appendChild(no);
    });
    sel.value = String(i);
    bAnt.disabled = fAnt.disabled = i === 0;
    bSeg.disabled = fSeg.disabled = i === caps.length - 1;
    guardar(pos || 0);
    if (pos) {
      requestAnimationFrame(function () {
        window.scrollTo(0, pos * Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
      });
    } else {
      window.scrollTo(0, 0);
    }
  }

  function aplicarTamanho(t) {
    tamanho = t;
    texto.style.fontSize = t + 'px';
    lvGravar(LV_TAMANHO, t);
  }

  function aplicarTema(t) {
    tema = t;
    corpo.setAttribute('data-tema', t);
    lvGravar(LV_TEMA, t);
    temaBotoes.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === t)); });
  }

  sel.addEventListener('change', function () { mostrar(Number(sel.value), 0); });
  bAnt.addEventListener('click', function () { mostrar(atual - 1, 0); });
  fAnt.addEventListener('click', function () { mostrar(atual - 1, 0); });
  bSeg.addEventListener('click', function () { mostrar(atual + 1, 0); });
  fSeg.addEventListener('click', function () { mostrar(atual + 1, 0); });
  bMenos.addEventListener('click', function () {
    var k = LV_TAMANHOS.indexOf(tamanho);
    if (k > 0) aplicarTamanho(LV_TAMANHOS[k - 1]);
  });
  bMais.addEventListener('click', function () {
    var k = LV_TAMANHOS.indexOf(tamanho);
    if (k < LV_TAMANHOS.length - 1) aplicarTamanho(LV_TAMANHOS[k + 1]);
  });
  temaBotoes.forEach(function (b) {
    b.addEventListener('click', function () { aplicarTema(b.getAttribute('data-t')); });
  });

  aplicarTamanho(tamanho);
  mostrar(atual, guardado.cap === atual ? (guardado.pos || 0) : 0);

  /* Guarda a posição ao rolar (com pausa, para não gravar a cada movimento) */
  var pendente = null;
  window.addEventListener('scroll', function aoRolar() {
    if (!corpo.isConnected || corpo.lvMontagem !== montagem) { window.removeEventListener('scroll', aoRolar); return; }
    clearTimeout(pendente);
    pendente = setTimeout(function () {
      var max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      guardar(Math.min(1, window.scrollY / max));
    }, 400);
  }, { passive: true });
}
