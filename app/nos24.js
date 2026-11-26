/* Ilustrações e fontes das fichas acrescentadas na versão 134 (registos em bd/operacao.json).
   Os esquemas resumem os passos das fichas; não acrescentam informação nova.
   Corre depois de bd/operacao-carregar.js e antes da curadoria das ligações. */
var ILUSTRACOES_V134 = {
  'op-agua-sodis': {
    depois: 'Passo a passo',
    titulo: 'Esquema',
    svg: '<svg viewBox="0 0 340 210" role="img" aria-label="Garrafa transparente deitada ao sol sobre um telhado, e teste do jornal visto pelo gargalo">' +
      '<circle class="a" cx="36" cy="34" r="16"/><path class="m" d="M58 44 L84 86 M70 36 L112 78"/>' +
      '<path class="s" d="M20 150 L170 110 L170 150 Z"/>' +
      '<rect class="s" x="48" y="112" width="90" height="26" rx="10" transform="rotate(-15 93 125)"/>' +
      '<rect class="s" x="136" y="99" width="16" height="12" rx="3" transform="rotate(-15 144 105)"/>' +
      '<text class="t" x="20" y="176">≥ 6 h ao sol</text>' +
      '<rect class="s" x="232" y="112" width="40" height="70" rx="6"/><rect class="s" x="244" y="100" width="16" height="12" rx="3"/>' +
      '<line class="s" x1="214" y1="190" x2="290" y2="190"/><text class="ta" x="252" y="204" text-anchor="middle">jornal</text>' +
      '<path class="m" d="M252 92 L252 186"/><text class="ta" x="252" y="86" text-anchor="middle">olhar daqui</text>' +
      '</svg>',
    legenda: 'À esquerda: garrafa deitada ao sol. À direita: se lê as letras do jornal através da água, a água serve; se não, filtre primeiro.'
  },
  'op-abrigo-quimico': {
    depois: 'Na hora',
    titulo: 'Esquema',
    svg: '<svg viewBox="0 0 340 210" role="img" aria-label="Divisão selada: plástico e fita na janela, fita à volta da porta, toalha por baixo, ventilação tapada">' +
      '<rect class="s" x="40" y="30" width="260" height="150"/>' +
      '<rect class="s" x="70" y="55" width="70" height="55"/><rect class="as" x="64" y="49" width="82" height="67"/>' +
      '<text class="t" x="105" y="134" text-anchor="middle">plástico + fita</text>' +
      '<rect class="s" x="210" y="70" width="55" height="110"/><path class="as" d="M204 180 L204 64 L271 64 L271 180"/>' +
      '<line class="as" x1="204" y1="176" x2="271" y2="176"/><text class="t" x="237" y="200" text-anchor="middle">fita + toalha</text>' +
      '<rect class="s" x="150" y="38" width="40" height="14"/><line class="as" x1="146" y1="45" x2="194" y2="45"/>' +
      '<text class="ta" x="170" y="24" text-anchor="middle">ventilação tapada</text>' +
      '</svg>',
    legenda: 'Uma divisão com poucas janelas e água, se possível no andar mais alto. Ventilação desligada e todas as frestas tapadas.'
  },
  'op-deslizamento-terras': {
    depois: 'Se a encosta começar a descer',
    titulo: 'Esquema',
    svg: '<svg viewBox="0 0 340 210" role="img" aria-label="Encosta com lama a descer e pessoa a afastar-se para o lado, para terreno mais alto">' +
      '<path class="s" d="M10 190 L120 60 L200 40 L330 30"/><line class="s" x1="10" y1="190" x2="330" y2="190"/>' +
      '<path class="as" d="M110 75 Q95 120 70 160 Q60 175 50 188"/><path class="as" d="M130 70 Q120 120 100 160 Q92 176 86 188"/>' +
      '<text class="t" x="20" y="120">lama</text>' +
      '<circle class="k" cx="150" cy="150" r="6"/><path class="s" d="M158 145 L202 104"/><path class="s" d="M190 104 L202 104 L200 116"/>' +
      '<text class="t" x="208" y="100">terreno alto,</text><text class="t" x="208" y="116">fora do caminho</text>' +
      '</svg>',
    legenda: 'Sair do caminho da lama e subir para terreno alto, numa direção que o afaste da trajetória.'
  },
  'op-calor-casa': {
    depois: 'Manter a casa fresca',
    titulo: 'Esquema',
    svg: '<svg viewBox="0 0 340 190" role="img" aria-label="De dia, janelas e estores fechados; à noite, janelas abertas">' +
      '<circle class="a" cx="40" cy="36" r="14"/><text class="t" x="85" y="40">dia</text>' +
      '<rect class="s" x="30" y="70" width="110" height="80"/><line class="s" x1="30" y1="86" x2="140" y2="86"/><line class="s" x1="30" y1="102" x2="140" y2="102"/>' +
      '<line class="s" x1="30" y1="118" x2="140" y2="118"/><line class="s" x1="30" y1="134" x2="140" y2="134"/>' +
      '<text class="t" x="85" y="172" text-anchor="middle">tudo fechado</text>' +
      '<path class="s" d="M232 24 a14 14 0 1 0 14 22 a11 11 0 1 1 -14 -22 Z"/><text class="t" x="280" y="40">noite</text>' +
      '<rect class="s" x="200" y="70" width="110" height="80"/><path class="s" d="M200 70 L230 82 L230 160 L200 150"/>' +
      '<path class="m" d="M250 110 L290 110"/><path class="s" d="M282 104 L290 110 L282 116"/>' +
      '<text class="t" x="255" y="172" text-anchor="middle">abrir, ar fresco</text>' +
      '</svg>',
    legenda: 'Fechar janelas, cortinas e estores de dia; abrir à noite, quando lá fora já arrefeceu.'
  }
};

(function () {
  if (typeof NOS === 'undefined') return;
  // Ilustrações: entram como secção a seguir à secção indicada
  Object.keys(ILUSTRACOES_V134).forEach(function (id) {
    var no = NOS[id], il = ILUSTRACOES_V134[id];
    if (!no) return;
    var html = '<figure>' + il.svg + '<figcaption>' + il.legenda + '</figcaption></figure>';
    var idx = -1;
    no.secoes.forEach(function (s, i) { if (s[0] === il.depois) idx = i; });
    no.secoes.splice(idx >= 0 ? idx + 1 : no.secoes.length, 0, [il.titulo, html]);
  });
  // Fontes das fichas novas, para aparecerem no fim de cada ficha
  if (window.BD_OPERACAO && window.BD_OPERACAO.registos) {
    var novos = ['op-sarampo', 'op-oxiuros', 'op-insulina-sem-frio', 'op-medicamentos-desastre', 'op-deslizamento-terras',
      'op-cinza-vulcanica', 'op-abrigo-quimico', 'op-objeto-nariz-ouvido', 'op-agua-sodis', 'op-calor-casa'];
    window.BD_OPERACAO.registos.forEach(function (r) {
      if (novos.indexOf(r.id) >= 0 && NOS[r.id] && r.fontes && !NOS[r.id].fontes) NOS[r.id].fontes = r.fontes.slice();
    });
  }
})();
