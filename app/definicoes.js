/* Definições: estado do PHP e da base SQLite, migrações, sincronização dos JSON e atualização com o ZIP.
   Só funciona com o guia a correr no PHP deste computador (ex.: 127.0.0.1:8080). Noutros sítios, mostra porquê. */

/* Tamanho da letra: a app inteira fica mais pequena (zoom na raiz). Guardado neste aparelho. */
var DEF_FONTES = {
  normal:   { nome: 'Normal',          classe: '' },
  reduzida: { nome: 'Reduzida (90%)',  classe: 'fonte-90' },
  pequena:  { nome: 'Pequena (80%)',   classe: 'fonte-80' }
};
function definicoesFonteAtual() {
  try { var v = localStorage.getItem('manual-fonte'); return DEF_FONTES[v] ? v : 'normal'; } catch (e) { return 'normal'; }
}
function definicoesAplicarFonte(nivel) {
  var h = document.documentElement;
  Object.keys(DEF_FONTES).forEach(function (k) { if (DEF_FONTES[k].classe) h.classList.remove(DEF_FONTES[k].classe); });
  if (DEF_FONTES[nivel] && DEF_FONTES[nivel].classe) h.classList.add(DEF_FONTES[nivel].classe);
}
function definicoesEscolherFonte(nivel) {
  if (!DEF_FONTES[nivel]) return;
  try { localStorage.setItem('manual-fonte', nivel); } catch (e) {}
  definicoesAplicarFonte(nivel);
  document.querySelectorAll('[data-def-fonte]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-def-fonte') === nivel ? 'true' : 'false');
  });
}
definicoesAplicarFonte(definicoesFonteAtual());

/* Texto sobre a origem do conteúdo, a partir do que o carregador decidiu */
function definicoesOrigemTexto() {
  var c = (typeof GUIA_CONTEUDO !== 'undefined') ? GUIA_CONTEUDO : { origem: 'ficheiros', motivo: 'sem-php' };
  if (c.origem === 'base') return 'base SQLite, versão ' + c.versaoBase + '.';
  if (c.motivo === 'versao') return 'ficheiros (a base tem a versão ' + c.versaoBase + ' e o guia é a ' + GUIA_VERSAO + '; sincronize para usar a base).';
  return 'ficheiros (o PHP ou a base não estão disponíveis aqui).';
}

function renderDefinicoes() {
  document.title = 'Definições · Manual';
  setCrumbs([{ text: 'Definições', href: '#definicoes' }]);
  var atual = definicoesFonteAtual();
  var botoes = Object.keys(DEF_FONTES).map(function (k) {
    return '<button type="button" class="chip" data-def-fonte="' + k + '" aria-pressed="' + (k === atual) + '">' + DEF_FONTES[k].nome + '</button>';
  }).join(' ');
  return '<p class="eyebrow">Definições</p><h1>Definições</h1>' +
    '<p class="lede">Estado do PHP e da base SQLite, migrações, sincronização dos dados do guia e atualização dos ficheiros.</p>' +
    definicoesBarraSeparadores() +
    '<div id="def-msg" aria-live="polite"></div>' +
    definicoesAbrirPainel('geral') +
      '<h3>Versão e conteúdo</h3>' +
      '<ul class="p-lista">' +
        '<li><b>Versão deste guia (artefato):</b> ' + GUIA_VERSAO + '</li>' +
        '<li><b>Conteúdo em uso:</b> ' + definicoesOrigemTexto() + '</li>' +
      '</ul>' +
      '<h3>Tamanho da letra</h3>' +
      '<p class="note">Reduz a app inteira. Fica guardado neste aparelho.</p>' +
      '<div class="controles">' + botoes + '</div>' +
    definicoesFecharPainel() +
    definicoesAbrirPainel('instalacao') +
      '<div id="pwa-instalacao"></div>' +
    definicoesFecharPainel() +
    '<div id="def-corpo">' + definicoesAbrirPainel('servidor') + '<p class="note">A verificar…</p>' + definicoesFecharPainel() + '</div>';
}

function definicoesMensagem(texto, tipo) {
  var box = document.getElementById('def-msg');
  if (!box) return;
  box.innerHTML = texto ? '<p class="' + (tipo === 'erro' ? 'warn' : 'note') + '" role="status"><strong>' + escAttr(texto) + '</strong></p>' : '';
}

async function definicoesPedir(form) {
  var r = await fetch('definicoes.php', { method: form ? 'POST' : 'GET', body: form || undefined, cache: 'no-store' });
  var tipo = r.headers.get('content-type') || '';
  if (tipo.indexOf('json') < 0) throw new Error('sem PHP');
  var dados = await r.json();
  if (!r.ok) throw new Error(dados.erro || ('erro ' + r.status));
  return dados;
}

function definicoesSemPhp() {
  var corpo = document.getElementById('def-corpo');
  var aviso = '<div class="warn"><p class="warn-label">Sem PHP</p>' +
    '<p>Esta página só funciona com o guia a correr no PHP deste computador (por exemplo, 127.0.0.1:8080, na pasta app/). ' +
    'Aqui, no artefato, não há servidor nem base SQLite. Os dados continuam a ficar neste aparelho.</p></div>';
  if (corpo) corpo.innerHTML = ['servidor', 'base', 'temas', 'zip'].map(function (id) {
    return definicoesAbrirPainel(id) + aviso + definicoesFecharPainel();
  }).join('');
}

function definicoesSim(v) { return v ? 'sim' : 'não'; }

/* PHP e servidor: o que está instalado e os limites, para se ver de relance o que falta (ex.: no telemóvel) */
function definicoesBlocoServidor(s, p) {
  /* Um definicoes.php mais antigo não manda o bloco «servidor»: SQLite e ZIP vêm então de «php» */
  var antigo = !s.extensoes;
  var ext = Object.assign({}, s.extensoes || {});
  if (ext.pdo_sqlite === undefined) ext.pdo_sqlite = p.pdo_sqlite;
  if (ext.zip === undefined) ext.zip = p.zip;
  var lim = s.limites || {};
  var nomes = [['pdo_sqlite', 'SQLite (pdo_sqlite)'], ['zip', 'ZIP (atualizar com o ZIP)'], ['curl', 'curl (links)'],
    ['dom', 'DOM (EPUB)'], ['mbstring', 'mbstring (texto)'], ['exec', 'exec (programas externos)'], ['pdftotext', 'pdftotext (PDF)']];
  var linhas = nomes.map(function (n) {
    return '<tr><td>' + n[1] + '</td><td>' + (n[0] in ext ? definicoesSim(ext[n[0]]) : '?') + '</td></tr>';
  }).join('');
  var limites = [['upload_max_filesize', 'Upload máximo'], ['post_max_size', 'Pedido máximo (post_max_size)'],
    ['max_execution_time', 'Tempo máximo de execução (s)'], ['max_input_time', 'Tempo máximo a receber (s)'], ['memory_limit', 'Memória']];
  var itens = limites.map(function (l) { return '<li><b>' + l[1] + ':</b> ' + escAttr(lim[l[0]] || '?') + '</li>'; }).join('');
  var aviso = antigo
    ? '<p class="note"><strong>Este PHP é mais antigo do que o guia.</strong> Copie definicoes.php e livros-importar.php da versão nova para a pasta app/ e recarregue, para ver o resto (servidor, curl, DOM, pdftotext e limites).</p>'
    : '';
  return '<h3>PHP e servidor</h3>' + aviso +
    '<ul class="p-lista">' +
      '<li><b>Servidor:</b> ' + escAttr(s.software || 'desconhecido') + '</li>' +
      '<li><b>Modo (SAPI):</b> ' + escAttr(s.sapi || '?') + ' · ' + escAttr(s.os || '?') + '</li>' +
      '<li><b>Tamanho máximo de envio de livros:</b> ' + (s.limite_envio_mb ? s.limite_envio_mb + ' MB' : '?') + '</li>' +
      itens +
    '</ul>' +
    '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr><th>Extensão ou programa</th><th>Disponível</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' +
    '<p class="note">Sem pdftotext não se leem PDF. Sem curl não há links. Sem DOM não se leem EPUB. Sem ZIP não se atualiza com o ZIP.</p>';
}

/* Separadores da página: o conteúdo fica dividido em painéis. Lembra-se o separador aberto, também depois de uma ação. */
var DEF_SEPARADORES = [
  ['geral', 'Geral'],
  ['servidor', 'Servidor e estado'],
  ['base', 'Base de dados'],
  ['temas', 'Exportar e temas'],
  ['zip', 'Atualizar com ZIP'],
  ['instalacao', 'Instalação como app']
];
var DEF_SEPARADOR = 'geral';

function definicoesBarraSeparadores() {
  return '<div class="controles def-separadores" role="tablist" aria-label="Secções das definições">' +
    DEF_SEPARADORES.map(function (s) {
      return '<button type="button" class="chip" role="tab" data-def-tab="' + s[0] + '" aria-pressed="' + (s[0] === DEF_SEPARADOR) + '">' + s[1] + '</button>';
    }).join(' ') + '</div>';
}

function definicoesAbrirPainel(id) {
  return '<section role="tabpanel" data-def-painel="' + id + '"' + (id === DEF_SEPARADOR ? '' : ' hidden') + '>';
}

function definicoesFecharPainel() {
  return '</section>';
}

function definicoesEscolherSeparador(id) {
  DEF_SEPARADOR = id;
  document.querySelectorAll('[data-def-tab]').forEach(function (b) {
    b.setAttribute('aria-pressed', b.getAttribute('data-def-tab') === id ? 'true' : 'false');
  });
  document.querySelectorAll('[data-def-painel]').forEach(function (p) {
    p.hidden = p.getAttribute('data-def-painel') !== id;
  });
}

function definicoesDesenhar(e) {
  var corpo = document.getElementById('def-corpo');
  if (!corpo) return;
  var p = e.php || {}, b = e.base || {}, m = e.migracoes || { aplicadas: [], pendentes: [] };
  var ok = p.pdo_sqlite && b.existe;
  var linhas = (e.datasets || []).map(function (d) {
    var s = d.sincronizado;
    var sinc = s ? (s.registos + ' registos · ' + (s.sincronizado_em || '').slice(0, 16).replace('T', ' ')) : 'nunca';
    return '<tr><td>' + escAttr(d.nome) + '</td><td>' + (d.ficheiro_existe ? 'sim' : '<strong>em falta</strong>') +
      '</td><td>' + (d.versao_json == null ? '–' : d.versao_json) + '</td><td>' + ((d.sincronizado && d.sincronizado.versao_artefato != null) ? d.sincronizado.versao_artefato : '–') + '</td><td>' + escAttr(sinc) + '</td></tr>';
  }).join('');
  corpo.innerHTML =
    definicoesAbrirPainel('servidor') +
    '<h3>Estado</h3>' +
    '<ul class="p-lista">' +
      '<li class="p-tranquilo"><b>PHP:</b> ' + escAttr(p.versao || '?') + ' em execução.</li>' +
      '<li><b>Base ' + escAttr(b.caminho || '') + ':</b> ' + (b.existe ? 'existe (' + Math.round((b.tamanho || 0) / 1024) + ' KB)' : '<strong>ainda não existe</strong>, cria-se ao migrar') + '</li>' +
    '</ul>' +
    definicoesBlocoServidor(e.servidor || {}, p) +
    definicoesFecharPainel() + definicoesAbrirPainel('base') +
    '<h3>Migrações</h3>' +
    '<p>Aplicadas: ' + (m.aplicadas.length ? escAttr(m.aplicadas.join(', ')) : 'nenhuma') + '.</p>' +
    '<p>Pendentes: ' + (m.pendentes.length ? '<strong>' + escAttr(m.pendentes.join(', ')) + '</strong>' : 'nenhuma') + '.</p>' +
    '<div class="controles"><button type="button" class="chip" data-def-acao="migrar"' + (ok ? '' : ' disabled') + '>Executar migrações</button></div>' +
    '<h3>Dados do guia (JSON → SQLite)</h3>' +
    '<p class="note">Substitui o conteúdo das tabelas pelo que está nos ficheiros bd/*.json. Não mexe nos dados das Pessoas, do Estoque nem das Listas.</p>' +
    '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:15px"><thead><tr><th>Dataset</th><th>Ficheiro</th><th>Versão</th><th>Versão do guia</th><th>Última sincronização</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' +
    '<div class="controles"><button type="button" class="chip" data-def-acao="sincronizar"' + (ok ? '' : ' disabled') + '>Sincronizar JSON para SQLite</button></div>' +
    definicoesFecharPainel() + definicoesAbrirPainel('temas') +
    '<h3>Exportar conhecimento</h3>' +
    '<p class="note">Descarrega um JSON com o conteúdo do guia (fontes, alimentos, plantas, evidências, operação e índice) e os temas que importou. Não inclui Pessoas, Estoque, Listas, luz nem Alquimia.</p>' +
    '<div class="controles">' + (ok ? '<a class="chip" href="definicoes.php?exportar=1" download>Exportar conhecimento (JSON)</a>' : '<span class="note">Precisa do PHP deste computador.</span>') + '</div>' +
    '<h3>Temas que importou</h3>' +
    '<p class="note">Apaga todos os temas criados e importados no Kit. Não mexe nos JSON do guia, nas Pessoas, no Estoque nem nas Listas.</p>' +
    '<div class="controles"><button type="button" class="chip" data-def-acao="apagar-temas"' + (ok ? '' : ' disabled') + '>Apagar temas importados</button></div>' +
    definicoesFecharPainel() + definicoesAbrirPainel('zip') +
    '<h3>Atualizar ficheiros com o ZIP</h3>' +
    '<p class="note">Escolha o ZIP exportado do guia (pasta «Felix Survival Guide»). Os ficheiros de app/ são substituídos. A base de dados não é alterada. Não há cópia de segurança.</p>' +
    '<div class="controles"><input type="file" id="def-zip" accept=".zip,application/zip"> ' +
    '<button type="button" class="chip" data-def-acao="upload">Atualizar com o ZIP</button></div>' +
    definicoesFecharPainel();
}

async function definicoesCarregar() {
  try {
    var e = await definicoesPedir(null);
    definicoesDesenhar(e);
  } catch (err) {
    definicoesSemPhp();
  }
}

var DEF_A_ENVIAR = false;
var DEF_ESTILO_OK = false;

function definicoesEstilo() {
  if (DEF_ESTILO_OK) return;
  DEF_ESTILO_OK = true;
  var s = document.createElement('style');
  s.textContent = '.def-progresso{margin:10px 0}' +
    '.def-progresso .barra{height:14px;border:2px solid var(--ink);position:relative;overflow:hidden}' +
    '.def-progresso .preench{height:100%;width:0;background:var(--ink);transition:width .15s linear}' +
    '.def-progresso.indeterminado .preench{width:35%;animation:def-vai 1.1s linear infinite}' +
    '@keyframes def-vai{from{margin-left:-35%}to{margin-left:100%}}' +
    '.def-modal-fundo{position:fixed;inset:0;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px;z-index:10000}' +
    '.def-modal{background:var(--bg);color:var(--ink);border:2px solid var(--ink);max-width:420px;width:100%;padding:18px}' +
    '.def-modal h2{margin:0 0 10px;font-size:20px;text-transform:uppercase}' +
    '.def-modal .botoes{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}' +
    '.def-modal button{font:inherit;padding:8px 12px;border:2px solid var(--ink);background:var(--ink);color:var(--bg);cursor:pointer}' +
    '.def-modal button.sec{background:var(--bg);color:var(--ink)}';
  document.head.appendChild(s);
}

/* Barra de progresso; indeterminada enquanto o servidor extrai o ZIP */
function definicoesProgresso(percentagem, rotulo, indeterminado) {
  var box = document.getElementById('def-msg');
  if (!box) return;
  definicoesEstilo();
  box.innerHTML = '';
  var wrap = document.createElement('div');
  wrap.className = 'def-progresso' + (indeterminado ? ' indeterminado' : '');
  var txt = document.createElement('p');
  txt.className = 'note';
  txt.textContent = rotulo;
  var barra = document.createElement('div');
  barra.className = 'barra';
  barra.setAttribute('role', 'progressbar');
  barra.setAttribute('aria-valuemin', '0');
  barra.setAttribute('aria-valuemax', '100');
  barra.setAttribute('aria-label', 'Progresso da atualização');
  if (!indeterminado) barra.setAttribute('aria-valuenow', String(Math.round(percentagem)));
  var preench = document.createElement('div');
  preench.className = 'preench';
  preench.style.width = (indeterminado ? 35 : Math.round(percentagem)) + '%';
  barra.appendChild(preench);
  wrap.appendChild(txt);
  wrap.appendChild(barra);
  box.appendChild(wrap);
}

/* Mensagem modal no fim (com sucesso ou erro) */
function definicoesModal(titulo, texto, recarregar) {
  definicoesEstilo();
  var antigo = document.getElementById('def-modal');
  if (antigo) antigo.parentNode.removeChild(antigo);
  var fundo = document.createElement('div');
  fundo.id = 'def-modal';
  fundo.className = 'def-modal-fundo';
  var caixa = document.createElement('div');
  caixa.className = 'def-modal';
  caixa.setAttribute('role', 'dialog');
  caixa.setAttribute('aria-modal', 'true');
  caixa.setAttribute('aria-labelledby', 'def-modal-titulo');
  var h = document.createElement('h2');
  h.id = 'def-modal-titulo';
  h.textContent = titulo;
  var p = document.createElement('p');
  p.textContent = texto;
  var botoes = document.createElement('div');
  botoes.className = 'botoes';
  var fechar = document.createElement('button');
  fechar.type = 'button';
  fechar.className = 'sec';
  fechar.textContent = 'Fechar';
  fechar.addEventListener('click', function () { fundo.parentNode.removeChild(fundo); });
  botoes.appendChild(fechar);
  if (recarregar) {
    var rec = document.createElement('button');
    rec.type = 'button';
    rec.textContent = 'Recarregar agora';
    rec.addEventListener('click', function () { location.reload(); });
    botoes.appendChild(rec);
  }
  caixa.appendChild(h);
  caixa.appendChild(p);
  caixa.appendChild(botoes);
  fundo.appendChild(caixa);
  document.body.appendChild(fundo);
  fechar.focus();
}

/* Envia o ZIP com XMLHttpRequest, para haver progresso do envio */
function definicoesEnviarZip(form) {
  return new Promise(function (resolver, rejeitar) {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'definicoes.php');
    xhr.upload.onprogress = function (e) {
      if (!e.lengthComputable) return;
      var pct = e.loaded / e.total * 100;
      definicoesProgresso(pct, 'A enviar o ZIP… ' + Math.round(pct) + '%', false);
    };
    xhr.upload.onload = function () {
      definicoesProgresso(100, 'A extrair e atualizar os ficheiros…', true);
    };
    xhr.onload = function () {
      var dados = null;
      try { dados = JSON.parse(xhr.responseText); } catch (e) {}
      if (xhr.status >= 200 && xhr.status < 300 && dados && dados.ok) resolver(dados);
      else rejeitar(new Error((dados && dados.erro) || ('o servidor respondeu com erro ' + xhr.status + '.')));
    };
    xhr.onerror = function () { rejeitar(new Error('sem ligação ao PHP deste computador.')); };
    xhr.send(form);
  });
}

async function definicoesAcao(acao) {
  if (acao === 'apagar-temas') { await temasApagarTodos(); return; }
  var form = new FormData();
  if (acao === 'upload') {
    var f = document.getElementById('def-zip');
    if (!f || !f.files || !f.files[0]) { definicoesMensagem('Escolha primeiro o ficheiro ZIP.', 'erro'); return; }
    if (DEF_A_ENVIAR) return;
    DEF_A_ENVIAR = true;
    form.append('zip', f.files[0]);
    form.append('acao', acao);
    definicoesProgresso(0, 'A enviar o ZIP… 0%', false);
    try {
      var rz = await definicoesEnviarZip(form);
      definicoesMensagem('', 'nota');
      definicoesModal('Atualização concluída',
        'Atualizados ' + rz.ficheiros_atualizados + ' ficheiros (ignorados ' + rz.ignorados + '). ' +
        'Recarregue a página para usar a versão nova. Se houve alterações nos dados, execute as migrações e sincronize.', true);
      definicoesDesenhar(rz.estado);
    } catch (errz) {
      definicoesMensagem('', 'nota');
      definicoesModal('Não foi possível atualizar', errz.message, false);
    } finally {
      DEF_A_ENVIAR = false;
    }
    return;
  }
  form.append('acao', acao);
  definicoesMensagem('A trabalhar…', 'nota');
  try {
    var r = await definicoesPedir(form);
    var msg = acao === 'migrar' ? (r.aplicadas.length ? 'Migrações aplicadas: ' + r.aplicadas.join(', ') + '.' : 'Não havia migrações por aplicar.')
      : acao === 'sincronizar' ? 'Sincronizado: ' + r.datasets.map(function (d) { return d.dataset + ' ' + d.registos; }).join(' · ') + '.'
      : 'Atualizados ' + r.ficheiros_atualizados + ' ficheiros (ignorados ' + r.ignorados + '). Execute as migrações e sincronize, se houve alterações nos dados.';
    if (acao === 'sincronizar' && typeof GUIA_CONTEUDO !== 'undefined' && GUIA_CONTEUDO.origem !== 'base') {
      msg += ' Recarregue a página para o guia ler da base (só lê quando a versão da base for ' + GUIA_VERSAO + ').';
    }
    definicoesMensagem(msg, 'ok');
    definicoesDesenhar(r.estado);
  } catch (err) {
    definicoesMensagem('Não foi possível: ' + (err && err.message ? err.message : 'erro desconhecido') + '.', 'erro');
  }
}

document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var sep = t.closest('[data-def-tab]');
  if (sep) { definicoesEscolherSeparador(sep.getAttribute('data-def-tab')); return; }
  var f = t.closest('[data-def-fonte]');
  if (f) { definicoesEscolherFonte(f.getAttribute('data-def-fonte')); return; }
  var b = t.closest('[data-def-acao]');
  if (b && !b.disabled) definicoesAcao(b.getAttribute('data-def-acao'));
});
