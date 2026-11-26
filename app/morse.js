/* Código Morse: informação, aprender, texto para Morse e Morse para texto. */
var MORSE_CODIGO = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
  K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
  U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '/': '-..-.', '!': '-.-.--', '=': '-...-'
};
var MORSE_INVERSO = {};
Object.keys(MORSE_CODIGO).forEach(function (k) { MORSE_INVERSO[MORSE_CODIGO[k]] = k; });

var MORSE_GRUPOS = [
  { nome: 'Letras', chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' },
  { nome: 'Números', chars: '0123456789' },
  { nome: 'Pontuação e sinais', chars: '.,?/!=' }
];
var MORSE_SECOES = {
  'morse': 'Visão geral',
  'morse-info': 'Sobre o código',
  'morse-aprender': 'Aprender',
  'morse-traduzir': 'Texto para Morse',
  'morse-ler': 'Morse para texto'
};
var morseTimers = [], morseCtx = null, morseOsc = null, morseGain = null;

function morseSimbolos(code) {
  return code.split('').map(function (c) { return c === '.' ? '<i class="dit"></i>' : '<i class="dah"></i>'; }).join('');
}

/* Texto → Morse. Letras sem código são ignoradas e contadas. */
function morseTexto(txt) {
  var ignorados = 0;
  var s = String(txt).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  var palavras = s.trim().split(/\s+/).filter(Boolean).map(function (w) {
    return w.split('').map(function (c) {
      var k = MORSE_CODIGO[c];
      if (!k) ignorados++;
      return k || null;
    }).filter(Boolean).join(' ');
  }).filter(Boolean);
  return { morse: palavras.join(' / '), ignorados: ignorados };
}

/* Morse → texto. Espaço separa letras, barra separa palavras. */
function morseDecodificar(p) {
  var s = String(p).replace(/[·•]/g, '.').replace(/[−–—]/g, '-').replace(/[^.\-\/\s]/g, '');
  return s.split('/').map(function (w) {
    return w.trim().split(/\s+/).filter(Boolean).map(function (t) { return MORSE_INVERSO[t] || '?'; }).join('');
  }).filter(Boolean).join(' ');
}

/* Tempos: ponto 1, traço 3, pausa entre sinais 1, entre letras 3, entre palavras 7 */
function morseSegmentos(morse) {
  var seg = [];
  var palavras = morse.split(' / ');
  palavras.forEach(function (palavra, pi) {
    var letras = palavra.split(' ');
    letras.forEach(function (letra, li) {
      letra.split('').forEach(function (s) {
        seg.push({ on: true, u: s === '.' ? 1 : 3 });
        seg.push({ on: false, u: 1 });
      });
      if (li < letras.length - 1) seg.push({ on: false, u: 2 });
    });
    if (pi < palavras.length - 1) seg.push({ on: false, u: 6 });
  });
  return seg;
}

function morseParar() {
  morseTimers.forEach(function (t) { clearTimeout(t); });
  morseTimers = [];
  if (morseOsc) { try { morseOsc.stop(); } catch (e) {} }
  morseOsc = null;
  morseGain = null;
  var luz = document.getElementById('m-luz');
  if (luz) luz.classList.remove('on');
}

function morseReproduzir(morse, wpm, som) {
  morseParar();
  if (!morse) return;
  var unidade = 1200 / wpm; /* padrão PARIS: 1 minuto = 1200 ms por palavra de 10 unidades */
  var seg = morseSegmentos(morse);
  var luz = document.getElementById('m-luz');
  var ctx = null, inicio = 0, t = 0;
  if (som) {
    try {
      if (!morseCtx) morseCtx = new (window.AudioContext || window.webkitAudioContext)();
      ctx = morseCtx;
      morseOsc = ctx.createOscillator();
      morseGain = ctx.createGain();
      morseOsc.frequency.value = 660;
      morseGain.gain.value = 0;
      morseOsc.connect(morseGain);
      morseGain.connect(ctx.destination);
      morseOsc.start();
      inicio = ctx.currentTime + 0.05;
    } catch (e) { morseOsc = null; morseGain = null; ctx = null; }
  }
  seg.forEach(function (s) {
    var dur = s.u * unidade;
    if (morseGain && s.on) {
      morseGain.gain.setValueAtTime(0.2, inicio + t / 1000);
      morseGain.gain.setValueAtTime(0, inicio + (t + dur) / 1000);
    }
    morseTimers.push(setTimeout(function () { if (luz) luz.classList.toggle('on', s.on); }, t));
    t += dur;
  });
  morseTimers.push(setTimeout(morseParar, t + 300));
}

function morseAtualizaTraduzir() {
  var ta = document.getElementById('m-texto');
  if (!ta) return;
  var r = morseTexto(ta.value);
  document.getElementById('m-saida').innerHTML = r.morse
    ? '<p class="morse-out">' + r.morse + '</p>'
    : '<p class="note">Escreva uma palavra ou frase acima.</p>';
  document.getElementById('m-aviso').innerHTML = r.ignorados
    ? '<p class="note">' + r.ignorados + ' caracteres sem código Morse foram ignorados.</p>'
    : '';
  var s = ta.value.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase();
  document.getElementById('m-letras').innerHTML = s.split('').map(function (c) {
    var k = MORSE_CODIGO[c];
    return k ? '<span class="mletra"><b>' + escAttr(c) + '</b><span class="msym">' + morseSimbolos(k) + '</span></span>' : '';
  }).join('');
}

function morseAtualizaLer() {
  var ta = document.getElementById('m-padrao');
  if (!ta) return;
  document.getElementById('m-decod').textContent = morseDecodificar(ta.value) || 'Ainda sem sinais.';
}

function morseAposRender(id) {
  if (id === 'morse-traduzir') morseAtualizaTraduzir();
  if (id === 'morse-ler') morseAtualizaLer();
}

function morseNav(id) {
  var html = '<nav class="chips morse-nav" aria-label="Secções do Código Morse">';
  ['morse-info', 'morse-aprender', 'morse-traduzir', 'morse-ler'].forEach(function (k) {
    html += '<a class="chip" href="#' + k + '"' + (k === id ? ' aria-current="page"' : '') + '>' + MORSE_SECOES[k] + '</a>';
  });
  return html + '</nav>';
}

function morseVisaoGeral() {
  return '<p class="eyebrow">Comunicação</p><h1>Código Morse</h1>' +
    '<p class="lede">Um código de pontos e traços, usado para transmitir letras e números com luz, som ou batidas. Escolha por onde começar.</p>' +
    '<div class="grid">' +
    cardHtml('#morse-info', 'Sobre o código', 'História, uso e como o tempo funciona.', 'Ler') +
    cardHtml('#morse-aprender', 'Aprender', 'Tabela de letras, números e sinais, por grupos.', '26 letras · 10 números') +
    cardHtml('#morse-traduzir', 'Texto para Morse', 'Escreva uma frase e veja como seria transmitida.', 'Tradutor') +
    cardHtml('#morse-ler', 'Morse para texto', 'Escreva ou toque nos sinais e veja o que significam.', 'Leitor') +
    '</div>';
}

function morseInfo() {
  return '<h2>Sobre o código</h2>' +
    '<h3>O que é</h3><p>O código Morse representa letras, números e sinais com pontos (curtos) e traços (longos). Pode ser transmitido com luz, som, batidas ou um espelho.</p>' +
    '<h3>Como funciona o tempo</h3><ul><li>Ponto: 1 unidade de tempo.</li><li>Traço: 3 unidades.</li><li>Pausa entre pontos e traços da mesma letra: 1 unidade.</li><li>Pausa entre letras: 3 unidades.</li><li>Pausa entre palavras: 7 unidades.</li></ul>' +
    '<h3>História</h3><p>Foi criado por volta de 1837 por Samuel Morse e Alfred Vail, para a telegrafia elétrica. A versão internacional, a que se usa hoje, foi adotada em 1865.</p>' +
    '<h3>Onde se usa</h3><ul><li>Sinais de emergência, como o SOS.</li><li>Rádio amador e sinais de luz no mar.</li><li>Formação de escuteiros e de socorro.</li></ul>' +
    '<h3>O sinal SOS</h3><p>O pedido de socorro é ··· −−− ···: três pontos, três traços, três pontos. Envie as letras seguidas, sem pausa entre elas.</p>' +
    '<div class="warn"><p class="warn-label">Dica</p><p>Quem está em perigo pode usar uma lanterna, um apito ou batidas. Repita o SOS várias vezes.</p></div>';
}

function morseAprender() {
  var html = '<h2>Aprender</h2><p class="lede">Cada símbolo tem o seu padrão. Ponto é curto, traço é longo.</p>' +
    '<ul><li>As letras mais usadas são curtas: E é um ponto, T é um traço.</li><li>Aprenda por grupos: primeiro E, T, I, A; depois N, M, S, O.</li><li>Diga em voz alta: A é «ponto-traço», B é «traço-ponto-ponto-ponto».</li></ul>';
  MORSE_GRUPOS.forEach(function (g) {
    html += '<h3>' + g.nome + '</h3><div class="mgrid">';
    g.chars.split('').forEach(function (c) {
      var k = MORSE_CODIGO[c];
      html += '<div class="mcard"><div class="mchar">' + escAttr(c) + '</div><div class="msym">' + morseSimbolos(k) + '</div><code>' + k + '</code></div>';
    });
    html += '</div>';
  });
  return html;
}

function morseTraduzir() {
  return '<h2>Texto para Morse</h2><p class="lede">Escreva uma frase e veja como seria transmitida. Pode também ouvir e ver o ritmo.</p>' +
    '<div class="filtros"><label class="search-label" for="m-texto">Texto</label>' +
    '<textarea id="m-texto" class="search" rows="3" placeholder="ex.: SOS ou olá mundo">SOS</textarea></div>' +
    '<div id="m-saida"></div><div id="m-aviso"></div>' +
    '<h3>Letra a letra</h3><div id="m-letras" class="mletras"></div>' +
    '<h3>Reproduzir</h3>' +
    '<div class="controles"><button type="button" class="chip" id="m-play">Reproduzir</button><button type="button" class="chip" id="m-stop">Parar</button><label class="som"><input type="checkbox" id="m-som" checked> Som</label></div>' +
    '<label class="search-label" for="m-vel">Velocidade: <span id="m-vel-val">12 PPM</span></label>' +
    '<input id="m-vel" type="range" min="5" max="30" value="12">' +
    '<div class="luz-box"><div id="m-luz" class="luz" aria-hidden="true"></div><p class="note">O círculo acende ao ritmo do sinal. PPM são palavras por minuto.</p></div>';
}

function morseLer() {
  return '<h2>Morse para texto</h2><p class="lede">Escreva com ponto e traço, ou toque nas teclas. Use espaço entre letras e barra entre palavras.</p>' +
    '<div class="filtros"><label class="search-label" for="m-padrao">Sinais</label>' +
    '<textarea id="m-padrao" class="search" rows="2" placeholder="ex.: .... . .-.. .-.. ---"></textarea></div>' +
    '<div class="teclas">' +
    '<button type="button" class="chip" data-m-sym=".">· ponto</button>' +
    '<button type="button" class="chip" data-m-sym="-">− traço</button>' +
    '<button type="button" class="chip" data-m-sym=" ">espaço</button>' +
    '<button type="button" class="chip" data-m-sym="/">/ palavra</button>' +
    '<button type="button" class="chip" data-m-act="apagar">apagar</button>' +
    '<button type="button" class="chip" data-m-act="limpar">limpar</button>' +
    '</div>' +
    '<h3>Significado</h3><p class="resultado" id="m-decod">Ainda sem sinais.</p>' +
    '<h3>Como ler</h3><ul><li>Espaço separa letras. Barra separa palavras.</li><li>Um ? mostra um grupo de sinais que não existe no código.</li></ul>';
}

function renderMorse(id) {
  if (!MORSE_SECOES[id]) id = 'morse';
  document.title = MORSE_SECOES[id] + ' · Código Morse';
  document.getElementById('crumbs').innerHTML = '<a href="#comunicacao">Comunicação</a><span class="sep">/</span>' +
    (id !== 'morse' ? '<a href="#morse">Código Morse</a><span class="sep">/</span>' + MORSE_SECOES[id] : 'Código Morse');
  if (id === 'morse') return morseVisaoGeral();
  var corpo = { 'morse-info': morseInfo, 'morse-aprender': morseAprender, 'morse-traduzir': morseTraduzir, 'morse-ler': morseLer };
  return morseNav(id) + corpo[id]();
}

/* Eventos: teclado do leitor, reprodução e atualização em tempo real */
document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  var tecla = t.closest('[data-m-sym]');
  if (tecla) {
    var ta = document.getElementById('m-padrao');
    if (ta) { ta.value += tecla.getAttribute('data-m-sym'); morseAtualizaLer(); }
    return;
  }
  var act = t.closest('[data-m-act]');
  if (act) {
    var tb = document.getElementById('m-padrao');
    if (tb) { tb.value = act.getAttribute('data-m-act') === 'limpar' ? '' : tb.value.slice(0, -1); morseAtualizaLer(); }
    return;
  }
  if (t.closest('#m-play')) {
    var tx = document.getElementById('m-texto');
    if (tx) morseReproduzir(morseTexto(tx.value).morse, Number(document.getElementById('m-vel').value), document.getElementById('m-som').checked);
    return;
  }
  if (t.closest('#m-stop')) morseParar();
});

document.addEventListener('input', function (e) {
  var id = e.target && e.target.id;
  if (id === 'm-texto') morseAtualizaTraduzir();
  else if (id === 'm-padrao') morseAtualizaLer();
  else if (id === 'm-vel') document.getElementById('m-vel-val').textContent = e.target.value + ' PPM';
});
