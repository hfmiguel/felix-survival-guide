/* Curadoria temática das ligações «Ver também»: Água, Comida, Ferramentas, Manuais, Animais, Clima e Plantas.
   Mesmo método de nos19.js. Os destinos são validados por curaLigacoes2(), que devolve os que faltam. */

var LIGACOES_TEMATICAS_2 = {
  // Fichas únicas de calor e frio
  'soc-insolacao': ['mig-ess-calor', 'mig-ess-roupa', 'agua-armazenar'],
  'soc-hipotermia': ['mig-socorros-congelamento', 'mig-essenciais-abrigo', 'mig-socorros-afogamento'],
  // Água
  'mig-agua-quanto': ['mig-agua-desidratacao', 'mig-agua-racionar', 'mig-agua-potavel'],
  'mig-agua-potavel': ['mig-agua-tratar', 'mig-agua-origem', 'mig-agua-cheiro'],
  'mig-agua-tratar': ['guia-agua-fervura', 'purificacao-quimica', 'mig-agua-carvao'],
  'mig-agua-sal': ['sal-evaporacao', 'guia-captar-agua', 'mig-agua-origem'],
  'mig-agua-outras': ['mig-agua-quanto', 'mig-agua-potavel', 'mig-agua-desidratacao'],
  'mig-agua-desidratacao': ['mig-agua-racionar', 'soc-insolacao', 'mig-agua-quanto'],
  'mig-agua-racionar': ['racionar', 'mig-agua-quanto', 'agua-armazenar'],
  'mig-agua-chuva': ['agua-chuva', 'mig-agua-orvalho', 'mig-agua-plantas'],
  'mig-agua-orvalho': ['mig-agua-chuva', 'mig-agua-plantas', 'guia-captar-agua'],
  'mig-agua-plantas': ['mig-agua-orvalho', 'mig-agua-chuva', 'guia-captar-agua'],
  'mig-agua-carvao': ['purificacao-quimica', 'mig-agua-tratar', 'mig-agua-cheiro'],
  'mig-agua-origem': ['mig-agua-potavel', 'mig-agua-sal', 'mig-agua-cheiro'],
  'mig-agua-cheiro': ['mig-agua-potavel', 'mig-agua-carvao', 'guia-agua-fervura'],
  // Comida
  'mig-comida-regra': ['mig-comida-venenosas', 'mig-comida-segura', 'mig-comida-enganos'],
  'mig-comida-venenosas': ['mig-comida-regra', 'mig-comida-enganos', 'mig-plantas-mamona'],
  'mig-comida-segura': ['mig-comida-regra', 'mig-comida-frutos', 'mig-comida-ervas'],
  'mig-comida-proteina': ['mig-comida-insetos', 'mig-comida-peixe-doce', 'mig-comida-ovos'],
  'mig-comida-conservar': ['sal-evaporacao', 'ervas-secar', 'mig-comida-proteina'],
  'mig-comida-cogumelos': ['mig-comida-venenosas', 'mig-comida-enganos', 'mig-comida-segura'],
  'mig-comida-enganos': ['mig-comida-venenosas', 'mig-comida-cogumelos', 'mig-comida-regra'],
  'mig-comida-insetos': ['mig-comida-proteina', 'mig-comida-cozer', 'mig-comida-brasas'],
  'mig-comida-peixe-doce': ['mig-comida-proteina', 'mig-comida-brasas', 'mig-comida-cozer'],
  'mig-comida-brasas': ['mig-comida-cozer', 'essenciais-cozinhar-node', 'mig-comida-peixe-doce'],
  'mig-comida-ervas': ['mig-comida-segura', 'ervas-secar', 'mig-plantas-cidreira'],
  'mig-comida-pinhoes': ['mig-comida-frutos', 'mig-comida-gordura', 'mig-comida-segura'],
  'mig-comida-frutos': ['mig-comida-segura', 'mig-comida-enganos', 'mig-comida-pinhoes'],
  'mig-comida-cozer': ['mig-comida-brasas', 'essenciais-cozinhar-node', 'mig-comida-ovos'],
  'mig-comida-gordura': ['mig-comida-pinhoes', 'mig-comida-proteina', 'mig-comida-conservar'],
  'mig-comida-ovos': ['mig-comida-cozer', 'mig-comida-proteina', 'mig-comida-conservar'],
  // Ferramentas
  'mig-ferr-faca': ['mig-ferr-afiar', 'mig-ferr-cabo', 'mig-ferr-silex'],
  'mig-ferr-machado': ['mig-ferr-cabo', 'mig-ferr-serra', 'mig-ferr-martelo'],
  'mig-ferr-serra': ['mig-ferr-arco', 'mig-ferr-machado', 'mig-manuais-madeira'],
  'mig-ferr-arco': ['fogo-pederneira', 'mig-ferr-serra'],
  'mig-ferr-afiar': ['mig-ferr-faca', 'mig-ferr-machado', 'ferr-forja'],
  'mig-ferr-silex': ['mig-ferr-faca', 'fogo-pederneira', 'mig-ferr-furador'],
  'mig-ferr-cabo': ['mig-ferr-faca', 'mig-ferr-machado', 'ferr-martelo-pedra'],
  'mig-ferr-martelo': ['ferr-martelo-pedra', 'mig-ferr-cinzel', 'mig-ferr-cabo'],
  'mig-ferr-lanca': ['mig-ferr-vara', 'mig-ferr-afiar', 'mig-ferr-furador'],
  'mig-ferr-vara': ['mig-ferr-pa', 'mig-ferr-lanca', 'mig-manuais-madeira'],
  'mig-ferr-pa': ['mig-ferr-vara', 'mig-ferr-gancho', 'higiene-latrina'],
  'mig-ferr-cinzel': ['ferr-martelo-pedra', 'mig-ferr-furador', 'mig-ferr-martelo'],
  'mig-ferr-bambu': ['mig-ferr-faca', 'mig-manuais-cesto', 'mig-ferr-lanca'],
  'mig-ferr-gancho': ['mig-ferr-pa', 'mig-ferr-tripe', 'ferr-pinca-madeira'],
  'mig-ferr-tenda': ['guia-abrigo-rapido', 'mig-essenciais-abrigo', 'mig-manuais-cordas'],
  'mig-ferr-recipiente': ['guia-agua-fervura', 'mig-ferr-tripe', 'mig-comida-cozer'],
  'mig-ferr-pinca': ['ferr-pinca-madeira', 'mig-ferr-tripe', 'mig-ferr-recipiente'],
  'mig-ferr-tripe': ['mig-ferr-gancho', 'mig-ferr-recipiente', 'mig-comida-brasas'],
  'mig-ferr-crivo': ['mig-agua-carvao', 'mig-manuais-cesto', 'mig-ferr-recipiente'],
  'mig-ferr-furador': ['mig-ferr-silex', 'mig-ferr-cinzel', 'mig-ferr-lanca'],
  // Manuais
  'mig-manuais-cordas': ['manuais-corda', 'mig-manuais-escota', 'mig-manuais-amarracao'],
  'mig-manuais-madeira': ['mig-manuais-entalhe', 'mig-manuais-secar', 'mig-ferr-serra'],
  'mig-manuais-escota': ['mig-manuais-amarracao', 'mig-manuais-cordas', 'mig-manuais-correr'],
  'mig-manuais-correr': ['mig-manuais-catau', 'mig-manuais-escota', 'mig-manuais-pescador'],
  'mig-manuais-pescador': ['mig-manuais-escota', 'mig-manuais-cordas', 'pesca-sem-cana'],
  'mig-manuais-catau': ['mig-manuais-correr', 'mig-manuais-amarracao', 'arm-laco'],
  'mig-manuais-amarracao': ['mig-manuais-escota', 'mig-manuais-catau', 'mig-manuais-madeira'],
  'mig-manuais-cesto': ['manuais-cesto', 'mig-manuais-esteira', 'mig-manuais-saco'],
  'mig-manuais-esteira': ['mig-manuais-cesto', 'mig-manuais-saco', 'manuais-corda'],
  'mig-manuais-saco': ['mig-manuais-esteira', 'mig-manuais-cesto', 'manuais-corda'],
  'mig-manuais-entalhe': ['mig-manuais-colher', 'mig-ferr-faca', 'mig-manuais-secar'],
  'mig-manuais-secar': ['mig-manuais-madeira', 'mig-manuais-entalhe', 'mig-manuais-cola'],
  'mig-manuais-colher': ['mig-manuais-entalhe', 'mig-manuais-secar', 'mig-ferr-faca'],
  'mig-manuais-cola': ['mig-manuais-secar', 'mig-plantas-pinheiro', 'mig-manuais-madeira'],
  // Animais
  'mig-animais-pegadas': ['mig-animais-javali', 'mig-animais-veado', 'mig-animais-raposa'],
  'mig-animais-aves': ['mig-animais-pegadas', 'mig-comida-ovos', 'mig-comida-proteina'],
  'mig-animais-cobras': ['mig-animais-cobra-inofensiva', 'mig-animais-picada', 'mig-animais-lagartos'],
  'mig-animais-aranhas': ['mig-animais-escorpiao', 'mig-animais-aranhas-venenosas', 'mig-animais-picada'],
  'mig-animais-aranhas-venenosas': ['mig-animais-aranhas', 'mig-animais-picada', 'mig-animais-vespas'],
  'mig-animais-vespas': ['mig-animais-picada', 'mig-animais-aranhas', 'mig-animais-mosquitos'],
  'mig-animais-picada': ['mig-animais-vespas', 'mig-animais-cobras', 'mig-animais-aranhas'],
  'mig-animais-javali': ['mig-animais-pegadas', 'mig-animais-veado', 'mig-animais-lobo'],
  'mig-animais-veado': ['mig-animais-javali', 'mig-animais-pegadas', 'mig-animais-raposa'],
  'mig-animais-lobo': ['mig-animais-caes', 'mig-animais-javali', 'mig-animais-raposa'],
  'mig-animais-raposa': ['mig-animais-pegadas', 'mig-animais-lobo', 'mig-animais-veado'],
  'mig-animais-lagartos': ['mig-animais-cobras', 'mig-animais-cobra-inofensiva', 'mig-animais-escorpiao'],
  'mig-animais-cobra-inofensiva': ['mig-animais-cobras', 'mig-animais-lagartos', 'mig-animais-picada'],
  'mig-animais-escorpiao': ['mig-animais-aranhas', 'mig-animais-aranhas-venenosas', 'mig-animais-picada'],
  'mig-animais-carracas': ['mig-animais-mosquitos', 'mig-animais-picada', 'mig-animais-ratos'],
  'mig-animais-medusas': ['mig-animais-picada', 'mig-clima-mare'],
  'mig-animais-ratos': ['mig-animais-morcegos', 'mig-animais-carracas', 'mig-animais-mosquitos'],
  'mig-animais-morcegos': ['mig-animais-ratos', 'mig-animais-carracas', 'mig-animais-caes'],
  'mig-animais-caes': ['mig-animais-lobo', 'mig-animais-morcegos', 'grupo-animais'],
  'mig-animais-mosquitos': ['mig-animais-carracas', 'mig-animais-ratos', 'mig-animais-vespas'],
  // Clima
  'mig-clima-trovoada': ['mig-clima-raio', 'mig-clima-avisos', 'mig-clima-vento'],
  'mig-clima-raio': ['mig-clima-trovoada', 'mig-clima-avisos', 'mig-clima-vento'],
  'mig-clima-vento': ['mig-clima-trovoada', 'mig-clima-raio', 'mig-clima-avisos'],
  'mig-clima-cheias': ['mig-clima-mare', 'mig-clima-avisos', 'cenario-cheia'],
  'mig-clima-neve': ['mig-clima-avalanche', 'mig-clima-nevoeiro', 'abrigo-neve'],
  'mig-clima-avalanche': ['mig-clima-neve', 'abrigo-neve', 'mig-clima-avisos'],
  'mig-clima-nevoeiro': ['mig-clima-neve', 'mig-ess-rota', 'mapa-bussola'],
  'mig-clima-sismo': ['cenario-sismo', 'cenario-apagao', 'mig-clima-avisos'],
  'mig-clima-incendio': ['cenario-incendio', 'mig-clima-vento', 'mig-clima-avisos'],
  'mig-clima-geada': ['mig-clima-neve', 'mig-clima-nevoeiro', 'soc-hipotermia'],
  'mig-clima-avisos': ['mig-clima-trovoada', 'mig-clima-incendio', 'mig-clima-cheias'],
  'mig-clima-mare': ['mig-clima-cheias', 'mig-socorros-afogamento', 'mig-clima-vento'],
  // Plantas
  'mig-plantas-aloe': ['mig-socorros-queimadura', 'mig-plantas-camomila', 'mig-plantas-eucalipto'],
  'mig-plantas-camomila': ['mig-plantas-cidreira', 'mig-plantas-aloe', 'mig-plantas-eucalipto'],
  'mig-plantas-eucalipto': ['mig-plantas-camomila', 'mig-plantas-pinheiro', 'mig-plantas-cidreira'],
  'mig-plantas-hera': ['mig-plantas-mamona', 'mig-plantas-leitosas', 'mig-socorros-intoxicacao'],
  'mig-plantas-mamona': ['mig-plantas-hera', 'mig-socorros-intoxicacao', 'mig-plantas-leitosas'],
  'mig-plantas-cidreira': ['mig-plantas-camomila', 'mig-plantas-eucalipto', 'mig-comida-ervas'],
  'mig-plantas-musgo': ['abrigo-neve', 'fogo-chuva', 'guia-abrigo-rapido'],
  'mig-plantas-salgueiro': ['manuais-corda', 'manuais-cesto'],
  'mig-plantas-silva': ['mig-comida-frutos', 'mig-plantas-leitosas'],
  'mig-plantas-leitosas': ['mig-plantas-mamona', 'mig-socorros-olho', 'mig-plantas-silva'],
  'mig-plantas-pinheiro': ['mig-manuais-cola', 'mig-plantas-eucalipto', 'fogo-chuva']
};

function curaLigacoes2() {
  var em_falta = [];
  Object.keys(LIGACOES_TEMATICAS_2).forEach(function (id) {
    var no = NOS[id];
    if (!no) { em_falta.push(id); return; }
    var alvos = LIGACOES_TEMATICAS_2[id].filter(function (t) {
      if (!NOS[t]) { em_falta.push(t); return false; }
      return true;
    });
    var html = '<p>' + alvos.map(function (t) {
      return '{{' + t + '|' + NOS[t].nome + '}}';
    }).join(' · ') + '</p>';
    var idx = -1;
    no.secoes.forEach(function (s, i) { if (s[0] === 'Ver também') idx = i; });
    if (idx >= 0) no.secoes[idx][1] = html; else no.secoes.push(['Ver também', html]);
  });
  return em_falta;
}
