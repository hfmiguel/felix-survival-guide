/* Extras: ações da página (imprimir e guardar offline), busca global, listas com memória,
   referência rápida com o estado da verificação, e ligações "Ver também" a partir dos tópicos antigos. */

var EXTRA_DOWNLOADS = null;
var EXTRA_DB_OK = false;
var LISTAS_DOC = null;
var LISTAS_ESTADO = {};

/* ---------- Ações da página ---------- */
function acoesHtml() {
  return '<div class="acoes" id="acoes" role="toolbar" aria-label="Ações da página">' +
    '<button type="button" class="chip" data-imprimir>Imprimir</button>' +
    ((EXTRA_DOWNLOADS || typeof window.showSaveFilePicker === 'function') ? ' <button type="button" class="chip" data-guardar>Guardar para offline</button>' : '') +
    '<span class="note" id="guardar-estado"></span></div>';
}

/* ZIP sem compressão, feito à mão: basta para empacotar o guia e os seus ficheiros */
var CRC_TABELA = (function () {
  var t = [];
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();
function zipCrc32(bytes) {
  var c = 0xFFFFFFFF;
  for (var i = 0; i < bytes.length; i++) c = CRC_TABELA[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function zipCriar(arquivos) {
  var enc = new TextEncoder(), partes = [], centrais = [], offset = 0;
  arquivos.forEach(function (f) {
    var nome = enc.encode(f.nome), dados = f.bytes, crc = zipCrc32(dados);
    var cab = new DataView(new ArrayBuffer(30));
    cab.setUint32(0, 0x04034b50, true); cab.setUint16(4, 20, true); cab.setUint16(6, 0x0800, true);
    cab.setUint16(8, 0, true); cab.setUint16(10, 0, true); cab.setUint16(12, 0x21, true);
    cab.setUint32(14, crc, true); cab.setUint32(18, dados.length, true); cab.setUint32(22, dados.length, true);
    cab.setUint16(26, nome.length, true); cab.setUint16(28, 0, true);
    partes.push(new Uint8Array(cab.buffer), nome, dados);
    var cen = new DataView(new ArrayBuffer(46));
    cen.setUint32(0, 0x02014b50, true); cen.setUint16(4, 20, true); cen.setUint16(6, 20, true); cen.setUint16(8, 0x0800, true);
    cen.setUint16(10, 0, true); cen.setUint16(12, 0, true); cen.setUint16(14, 0x21, true);
    cen.setUint32(16, crc, true); cen.setUint32(20, dados.length, true); cen.setUint32(24, dados.length, true);
    cen.setUint16(28, nome.length, true); cen.setUint32(42, offset, true);
    centrais.push(new Uint8Array(cen.buffer), nome);
    offset += 30 + nome.length + dados.length;
  });
  var tamCentral = centrais.reduce(function (t, x) { return t + x.length; }, 0);
  var fim = new DataView(new ArrayBuffer(22));
  fim.setUint32(0, 0x06054b50, true); fim.setUint16(8, arquivos.length, true); fim.setUint16(10, arquivos.length, true);
  fim.setUint32(12, tamCentral, true); fim.setUint32(16, offset, true);
  return new Blob(partes.concat(centrais, [new Uint8Array(fim.buffer)]), { type: 'application/zip' });
}

/* Ficheiro da raiz do projeto: encaminha para app/index.html, para abrir o projeto sem indicar a pasta app */
var RAIZ_INDEX_TEXTO = "<!doctype html><html lang=\"pt-PT\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Félix Survival Guide</title><meta http-equiv=\"refresh\" content=\"0; url=app/index.html\"><script>location.replace(\"app/index.html\");</script></head><body><p>A abrir o guia… <a href=\"app/index.html\">Abrir o guia</a></p></body></html>";






/* PHP e migrações do app: o ZIP leva os ficheiros publicados neste artefato (sem cópias embutidas, que ficavam desatualizadas) */
var FICHEIROS_PHP_ZIP = [
  'api.php', 'definicoes.php', 'utilizador.php', 'livros-importar.php',
  'migrations/001_inicial.sql', 'migrations/002_conteudo.sql', 'migrations/003_sincronizacoes.sql',
  'migrations/004_metadados_versao.sql', 'migrations/005_temas_utilizador.sql', 'migrations/006_mapa_pontos.sql'
];

/* Empacota o guia num ZIP com a estrutura do projeto: app/ (guia e api.php) e database/ (vazia).
   Descompactado na pasta do projeto, a base SQLite fica em database/guia.sqlite e não se perde ao atualizar a app/. */
async function guardarOffline() {
  var estado = document.getElementById('guardar-estado');
  /* A janela de escolha de pasta abre já no clique (o navegador só a permite com o clique recente) */
  var ficheiro = null;
  if (typeof window.showSaveFilePicker === 'function') {
    try {
      ficheiro = await window.showSaveFilePicker({
        suggestedName: 'felix-survival-guide-offline.zip',
        types: [{ description: 'ZIP', accept: { 'application/zip': ['.zip'] } }]
      });
    } catch (e) {
      if (e && e.name === 'AbortError') { if (estado) estado.textContent = 'Guardar cancelado.'; return; }
      ficheiro = null;   /* a escolha não é permitida aqui: segue pelo método normal */
    }
  }
  if (estado) estado.textContent = 'A preparar o ZIP…';
  try {
    var html = document.documentElement.outerHTML;
    html = html.replace(/<main class="wrap" id="app">[\s\S]*?<\/main>/, '<main class="wrap" id="app"></main>');
    html = html.replace(/<div class="acoes"[\s\S]*?<\/div>/g, '');
    var nomes = Array.prototype.slice.call(document.querySelectorAll('script[src]')).map(function (s) { return s.getAttribute('src'); });
    var dados = ['bd/README.md', 'bd/fontes.json', 'bd/plantas.json', 'bd/evidencias.json', 'bd/alimentos.json', 'bd/operacao.json', 'bd/indice.json', 'bd/indice.md'];
    var arquivos = [
      { nome: 'Felix Survival Guide/app/index.html', bytes: new TextEncoder().encode('<!doctype html>' + html) },
      { nome: 'Felix Survival Guide/index.html', bytes: new TextEncoder().encode(RAIZ_INDEX_TEXTO) },
      { nome: 'Felix Survival Guide/database/.gitkeep', bytes: new Uint8Array(0) }
    ];
    var mapaFicheiros = await (await fetch('vendor/mapa/manifesto.json')).json();
    var extras3d = ['vendor/three/three.module.min.js', 'vendor/three/LICENSE.txt'];
    /* Livros: o catálogo e um ficheiro por livro (se a biblioteca tiver livros) */
    var livrosFicheiros = [];
    try {
      var catLivros = await (await fetch('livros/indice.json')).json();
      livrosFicheiros.push('livros/indice.json', 'livros/README.md');
      (catLivros.livros || []).forEach(function (l) { livrosFicheiros.push('livros/' + l.ficheiro); });
    } catch (e) { /* sem biblioteca: segue sem livros */ }
    var todos = nomes.concat(dados, mapaFicheiros, extras3d, livrosFicheiros, FICHEIROS_PHP_ZIP, window.ILUSTRACOES_FICHEIROS || []);
    for (var i = 0; i < todos.length; i++) {
      var r = await fetch(todos[i]);
      if (!r.ok) throw new Error('ficheiro em falta: ' + todos[i]);
      arquivos.push({ nome: 'Felix Survival Guide/app/' + todos[i], bytes: new Uint8Array(await r.arrayBuffer()) });
    }
    var zip = zipCriar(arquivos);
    var instrucao = 'Descompacte na pasta do projeto: o guia fica em Felix Survival Guide/app/index.html e a base em Felix Survival Guide/database/.';
    if (ficheiro) {
      var escrita = await ficheiro.createWritable();
      await escrita.write(zip);
      await escrita.close();
      if (estado) estado.textContent = 'ZIP guardado na pasta escolhida (' + ficheiro.name + '). ' + instrucao;
      return;
    }
    if (EXTRA_DOWNLOADS) {
      var res = await EXTRA_DOWNLOADS.save({ filename: 'felix-survival-guide-offline.zip', data: zip });
      if (estado) estado.textContent = res && res.status === 'saved' ? 'ZIP guardado. ' + instrucao : 'ZIP pronto para entregar. ' + instrucao;
      return;
    }
    /* Sem a API de ficheiros nem a de descarregar: descarregamento direto do navegador */
    var link = document.createElement('a');
    link.href = URL.createObjectURL(zip);
    link.download = 'felix-survival-guide-offline.zip';
    document.body.appendChild(link); link.click(); link.remove();
    if (estado) estado.textContent = 'ZIP pronto, na pasta de Transferências do navegador. ' + instrucao;
  } catch (e) {
    if (estado) estado.textContent = 'Não foi possível criar o ZIP: ' + (e && e.message ? e.message : 'erro desconhecido') + '.';
  }
}

/* ---------- Busca global ---------- */
function extrasTexto(s) {
  return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
function extrasNorm(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function renderBuscar() {
  document.title = 'Buscar · Félix Survival Guide';
  document.getElementById('crumbs').innerHTML = 'Buscar';
  return '<p class="eyebrow">Busca</p><h2>Buscar no guia</h2>' +
    '<p class="lede">Procure por palavra: fogo, cobra, mexilhão, água. Procura em todos os temas e nós, mesmo sem acento.</p>' +
    '<label class="search-label" for="b-q">Palavra</label>' +
    '<input id="b-q" class="search" type="search" placeholder="ex.: fogo, cobra, mel" autocomplete="off">' +
    '<div id="b-res" aria-live="polite"></div>';
}

function buscarAtualiza(q) {
  var box = document.getElementById('b-res');
  if (!box) return;
  q = String(q || '').trim();
  if (q.length < 2) { box.innerHTML = '<p class="note">Escreva pelo menos duas letras.</p>'; return; }
  var qn = extrasNorm(q), resultados = [];
  CATS.forEach(function (c) {
    if (extrasNorm(c.nome + ' ' + c.desc).indexOf(qn) >= 0) resultados.push({ href: '#' + c.id, titulo: c.nome, trecho: c.desc });
    (c.subs || []).forEach(function (s) {
      var corpo = extrasTexto(s.html) + ' ' + (s.itens || []).map(function (i) { return NOS[i] ? NOS[i].nome : ''; }).join(' ');
      var todo = s.nome + ' ' + (s.desc || '') + ' ' + corpo;
      if (extrasNorm(todo).indexOf(qn) >= 0) resultados.push({ href: '#' + s.id, titulo: c.nome + ' › ' + s.nome, trecho: extrasTrecho(s.desc || corpo, qn) });
    });
  });
  Object.keys(NOS).forEach(function (id) {
    var n = NOS[id];
    var corpo = (n.secoes || []).map(function (sec) { return sec[0] + ' ' + extrasTexto(sec[1]); }).join(' ');
    var todo = n.nome + ' ' + n.resumo + ' ' + corpo;
    if (extrasNorm(todo).indexOf(qn) >= 0) resultados.push({ href: '#no-' + id, titulo: n.nome, trecho: extrasTrecho(n.resumo + ' ' + corpo, qn) });
  });
  if (!resultados.length) { box.innerHTML = '<p class="empty">Nenhum resultado para «' + escAttr(q) + '».</p>'; return; }
  var mostrar = resultados.slice(0, 40);
  box.innerHTML = '<p class="summary">' + resultados.length + ' resultado' + (resultados.length === 1 ? '' : 's') + (resultados.length > 40 ? ' (a mostrar 40)' : '') + '.</p>' +
    '<ul class="nos-lista">' + mostrar.map(function (r) {
      return '<li><a href="' + r.href + '">' + r.titulo + '</a><span class="no-res">' + escAttr(r.trecho) + '</span></li>';
    }).join('') + '</ul>';
}

/* Pequeno trecho à volta da palavra encontrada */
function extrasTrecho(texto, qn) {
  var t = extrasTexto(texto), n = extrasNorm(t), i = n.indexOf(qn);
  if (i < 0) return t.slice(0, 120) + (t.length > 120 ? '…' : '');
  var a = Math.max(0, i - 50), b = Math.min(t.length, i + 90);
  return (a > 0 ? '…' : '') + t.slice(a, b) + (b < t.length ? '…' : '');
}

/* ---------- Listas com memória ---------- */
var LISTAS = [
  { id: 'mochila', nome: 'Mochila de 72 horas', itens: [
    'Água: pelo menos 2 litros por pessoa e dia', 'Comida que não estraga: frutos secos, barras, enlatados', 'Abridor manual de latas',
    'Faca ou canivete', 'Fósforos num recipiente estanque e isqueiro', 'Lanterna com pilhas de reserva', 'Manta térmica',
    'Roupa de chuva e camadas extra', 'Kit de primeiros socorros', 'Medicação habitual e receitas', 'Cópias de documentos num saco',
    'Dinheiro trocado', 'Rádio portátil FM com pilhas', 'Apito', 'Mapa da zona e bússola'] },
  { id: 'casa', nome: 'Casa: reserva de emergência', itens: [
    'Água: 3 litros por pessoa e dia, para 3 dias', 'Comida não perecível para 3 dias', 'Lanterna e pilhas',
    'Rádio a pilhas', 'Kit de primeiros socorros', 'Medicação habitual', 'Extintor ou manta de incêndio',
    'Cópias de documentos', 'Saber onde estão os cortes de água, gás e eletricidade'] },
  { id: 'carro', nome: 'Carro', itens: [
    'Triângulo de sinalização', 'Colete refletor', 'Manta', 'Água', 'Lanterna', 'Carregador de telemóvel',
    'Kit de primeiros socorros', 'Corda para reboque', 'Pá pequena'] }
];

var LISTAS_ABERTAS = {};   // id da lista -> aberta (true) ou fechada (false); por omissão, aberta
var LISTAS_PENDENTES = 0;  // escritas na conta ainda não confirmadas
var LISTAS_ERRO = false;   // a última escrita na conta falhou: as marcações ficam neste aparelho

function listasHtml() {
  return LISTAS.map(function (l) {
    var feitos = 0;
    var itens = l.itens.map(function (texto, i) {
      var key = l.id + ':' + i, on = !!LISTAS_ESTADO[key];
      if (on) feitos++;
      return '<label class="som lista-item"><input type="checkbox" data-l-key="' + key + '"' + (on ? ' checked' : '') + '> ' + texto + '</label>';
    }).join('');
    var aberta = LISTAS_ABERTAS[l.id] !== false;
    return '<details class="lista-bloco" data-l-bloco="' + l.id + '"' + (aberta ? ' open' : '') + '>' +
      '<summary><strong>' + l.nome + '</strong> <span class="note">' + feitos + ' de ' + l.itens.length + ' prontos</span></summary>' + itens + '</details>';
  }).join('');
}

function renderListas() {
  document.title = 'Listas · Félix Survival Guide';
  document.getElementById('crumbs').innerHTML = 'Listas';
  return '<p class="eyebrow">Listas de verificação</p><h2>Listas</h2>' +
    '<p class="lede">Marque o que já tem. A marcação fica guardada para a próxima visita, quando há armazenamento disponível.</p>' +
    '<div id="l-aviso"></div><div id="l-corpo">' + listasHtml() + '</div>';
}

function listasAtualiza() {
  var corpo = document.getElementById('l-corpo');
  if (!corpo) return;
  corpo.innerHTML = listasHtml();
  var aviso = document.getElementById('l-aviso');
  if (aviso) {
    var msg = '';
    if (!LOCAL_OK) msg += '<p class="note">Este navegador não permite guardar dados: as marcações desaparecem ao sair da página.</p>';
    if (LISTAS_ERRO) msg += '<p class="note">Não foi possível guardar na conta. As marcações ficam neste aparelho e tentam-se guardar outra vez na próxima alteração.</p>';
    aviso.innerHTML = msg;
  }
}

function listasMarcar(key, valor) {
  LISTAS_ESTADO[key] = valor;
  LOCAL.gravar('manual-listas', LISTAS_ESTADO);
  listasAtualiza();
  if (!LISTAS_DOC) return;
  var copia = JSON.parse(JSON.stringify(LISTAS_ESTADO));
  LISTAS_PENDENTES++;
  Promise.resolve().then(function () { return LISTAS_DOC.set({ estado: copia }); }).then(function () {
    LISTAS_PENDENTES--; LISTAS_ERRO = false; listasAtualiza();
  }, function () {
    LISTAS_PENDENTES--; LISTAS_ERRO = true; listasAtualiza();
  });
}

// Fechar e abrir as secções não se perde ao marcar um item
document.addEventListener('toggle', function (e) {
  var t = e.target;
  if (t && t.getAttribute && t.hasAttribute('data-l-bloco')) LISTAS_ABERTAS[t.getAttribute('data-l-bloco')] = t.open;
}, true);

/* ---------- Referência rápida e verificação ---------- */
function renderReferencia() {
  document.title = 'Referência · Félix Survival Guide';
  document.getElementById('crumbs').innerHTML = 'Referência';
  return '<p class="eyebrow">Consulta rápida</p><h2>Referência</h2>' +
    '<p class="lede">Os dados que se consultam com pressa, num só sítio.</p>' +
    '<h3>Sinais de emergência</h3>' +
    '<ul class="p-lista"><li class="p-atencao">Não respira, ou respira de forma muito estranha: começar RCP e pedir ajuda.</li>' +
    '<li class="p-atencao">Hemorragia que não para com pressão direta: torniquete (ver a ficha de torniquete).</li>' +
    '<li class="p-atencao">Confusão, falar com dificuldade ou perda de força de um lado do corpo: pedir ajuda já.</li>' +
    '<li class="p-atencao">Frio com tremores que param, ou sonolência extrema: hipotermia grave.</li></ul>' +
    '<h3>Rádio e sinais</h3>' +
    '<ul class="p-lista"><li>PMR446: 8 canais, sem licença em Portugal, com alcance curto (alguns quilómetros em terreno aberto).</li>' +
    '<li>121,5 MHz: frequência internacional de socorro na aviação.</li>' +
    '<li>156,8 MHz (canal 16 VHF): frequência internacional de socorro no mar.</li>' +
    '<li>SOS em luz ou som: três curtos, três longos, três curtos. Ver o Código Morse.</li></ul>' +
    '<h3>Números úteis</h3>' +
    '<ul class="p-lista"><li>112: só com rede. Se houver rede, ligue sempre.</li></ul>' +
    '<h3>Verificação do guia</h3>' +
    '<p class="note">O que foi confirmado com fontes oficiais, e o que ainda não foi. Não use como certo o que está como "por confirmar".</p>' +
    '<ul class="p-lista">' +
    '<li class="p-tranquilo"><b>RCP (adulto):</b> 100 a 120 compressões por minuto, 5 a 6 cm. Confirmado com o INEM (ERC).</li>' +
    '<li class="p-tranquilo"><b>Caça:</b> exige carta de caçador, licença de caça e seguro, com épocas definidas pelo ICNF. Confirmado com o ICNF.</li>' +
    '<li class="p-tranquilo"><b>PMR446:</b> equipamento isento de licença em Portugal. Confirmado com a ANACOM.</li>' +
    '<li class="p-atencao"><b>Calorias dos alimentos:</b> valores aproximados de tabelas gerais. Não foi possível aceder à tabela oficial do INSA nesta verificação, por isso continuam por confirmar.</li>' +
    '<li class="p-atencao"><b>Épocas de plantio e colheita:</b> valores de um calendário hortícola comercial, não oficial. Por confirmar com o IPMA e a DRAP. Algumas culturas (batata-doce, feijão seco, lentilha, frutas) ainda não têm época confirmada.</li>' +
    '<li class="p-atencao"><b>Pesca e apanha:</b> tamanhos mínimos e zonas classificadas. Por confirmar com a DGRM e o ICNF.</li>' +
    '<li class="p-tranquilo"><b>Engasgamento em adulto:</b> 5 pancadas nas costas e 5 compressões abdominais, alternadas. Confirmado com a ERC.</li>' +
    '<li class="p-atencao"><b>Queimaduras e fraturas:</b> por confirmar. Não foram encontradas nas fontes consultadas.</li>' +
    '<li class="p-atencao"><b>Hipotermia, insolação e picadas:</b> confirmadas só em parte, com base na ERC. Por confirmar com a Cruz Vermelha Portuguesa.</li>' +
    '<li class="p-atencao"><b>INEM:</b> foi publicada nova orientação de SBV com DAE em maio de 2026. As páginas do INEM não puderam ser lidas: confronte as fichas com essa versão.</li>' +
    '</ul>';
}

/* ---------- Ver também (tópicos antigos → fichas) ---------- */
var VER_TAMBEM = {
  'essenciais-abrigo': ['abrigo', 'cabana', 'tenda', 'guia-abrigo-rapido'],
  'essenciais-fogo': ['guia-fogueira-piramide', 'guia-fogueira-tipi'],
  'essenciais-orientacao': ['guia-orientacao-sol'],
  'essenciais-sinalizacao': ['guia-sinal-sos', 'radio'],
  'agua-tratar': ['guia-agua-fervura', 'guia-captar-agua'],
  'agua-sal': ['guia-captar-agua'],
  'comida-proteina': ['alim-ovo', 'alim-feijao', 'cac-coelho', 'pei-robalo', 'mar-mexilhao'],
  'comida-conservar': ['alim-sardinha', 'enl-atum', 'cac-javali'],
  'comida-segura': ['alim-castanha', 'alim-batata', 'fru-amora', 'fru-ameixa'],
  'animais-pegadas': ['fau-raposa', 'fau-texugo'],
  'animais-aves': ['fau-cegonha'],
  'animais-cobras': ['fau-vibora'],
  'animais-aranhas': ['fau-escorpiao'],
  'animais-picada': ['fau-escorpiao', 'fau-vibora'],
  'socorros-hemorragia': ['guia-torniquete', 'guia-corte'],
  'socorros-hipotermia': ['guia-abrigo-rapido'],
  'socorros-queimadura': ['guia-queimadura'],
  'socorros-fratura': ['guia-fratura']
};

function verTambemHtml(subId) {
  var ids = (VER_TAMBEM[subId] || []).filter(function (x) { return NOS[x]; });
  if (!ids.length) return '';
  return '<section class="ver-tambem"><h3>Ver também</h3><div class="chips">' +
    ids.map(function (x) { return '<a class="chip" href="#no-' + x + '">' + NOS[x].nome + '</a>'; }).join('') +
    '</div></section>';
}

/* ---------- Ligações e arranque ---------- */
document.addEventListener('input', function (e) {
  if (e.target && e.target.id === 'b-q') buscarAtualiza(e.target.value);
});
document.addEventListener('change', function (e) {
  var t = e.target;
  if (t && t.hasAttribute && t.hasAttribute('data-l-key')) listasMarcar(t.getAttribute('data-l-key'), t.checked);
});
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('[data-imprimir]')) { window.print(); return; }
  if (t.closest('[data-guardar]')) { guardarOffline(); }
});

async function extrasIniciar() {
  /* Marcações das listas: primeiro as deste aparelho */
  LISTAS_ESTADO = LOCAL.ler('manual-listas') || {};
  try {
    var ns = await window.claude.use('downloads');
    if (ns) { EXTRA_DOWNLOADS = ns; var a = document.getElementById('acoes'); if (a) a.outerHTML = acoesHtml(); }
  } catch (e) {}
  try {
    var db = await window.claude.use('db');
    var user = await window.claude.use('user');
    var uid = user ? await user.id() : null;
    if (db && uid) {
      EXTRA_DB_OK = true;
      LISTAS_DOC = db.doc('data/users/' + uid + '/listas');
      LISTAS_DOC.onSnapshot(function (snap) {
        /* Enquanto há escritas nossas por confirmar, ou depois de uma falha, a leitura da conta não
           substitui as marcações feitas aqui (uma leitura antiga desfazia-as). */
        if (LISTAS_PENDENTES > 0 || LISTAS_ERRO) return;
        var d = snap.exists ? snap.data() : null;
        if (!(d && d.estado) && Object.keys(LISTAS_ESTADO).length) {
          /* A conta não tem marcações e este aparelho tem: envia-as para a conta */
          LISTAS_DOC.set({ estado: LISTAS_ESTADO }).catch(function () {});
          return;
        }
        LISTAS_ESTADO = (d && d.estado) || {};
        LOCAL.gravar('manual-listas', LISTAS_ESTADO);
        listasAtualiza();
      }, function () { EXTRA_DB_OK = false; LISTAS_DOC = null; listasAtualiza(); });
    }
  } catch (e) {}
}
extrasIniciar();
