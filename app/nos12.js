/* Nova ronda: fogo sem fósforos, costura, plantas comestíveis, purificação química, abrigo na neve,
   cenários (sismo e cheia), ilustrações esquemáticas, página SOS e modo luz vermelha.
   Conhecimento geral: confirme sempre com fonte oficial antes de confiar numa dose ou numa planta. */

/* ---------- Ilustrações (esquemas, fora de escala) ---------- */
var ILUS_SOMBRA = '<figure class="ilustracao"><svg viewBox="0 0 300 190" role="img" aria-label="Esquema do método da sombra: vara vertical, duas marcas na sombra e a linha leste-oeste">' +
  '<line x1="0" y1="150" x2="300" y2="150" stroke="currentColor" stroke-width="1.5"/>' +
  '<line x1="150" y1="60" x2="150" y2="150" stroke="currentColor" stroke-width="6"/>' +
  '<line x1="150" y1="150" x2="70" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<line x1="150" y1="150" x2="230" y2="150" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>' +
  '<line x1="70" y1="150" x2="230" y2="150" stroke="currentColor" stroke-width="1" opacity="0.5"/>' +
  '<circle cx="70" cy="150" r="5" fill="currentColor"/><circle cx="230" cy="150" r="5" fill="currentColor"/>' +
  '<text x="70" y="172" text-anchor="middle" font-size="13" fill="currentColor">1 oeste</text>' +
  '<text x="230" y="172" text-anchor="middle" font-size="13" fill="currentColor">2 leste</text>' +
  '<line x1="150" y1="50" x2="150" y2="12" stroke="currentColor" stroke-width="2"/><polygon points="150,6 144,18 156,18" fill="currentColor"/>' +
  '<text x="162" y="24" font-size="13" fill="currentColor">N</text>' +
  '</svg><figcaption>A primeira marca fica a oeste e a segunda a leste. Com a primeira à esquerda, está de frente para o norte.</figcaption></figure>';

var ILUS_URSA = '<figure class="ilustracao"><svg viewBox="0 0 300 190" role="img" aria-label="Esquema da Ursa Maior com as duas estrelas da caçarola a apontar para a estrela polar">' +
  '<polygon points="60,110 110,100 115,150 65,160" fill="none" stroke="currentColor" stroke-width="2"/>' +
  '<polyline points="60,110 30,90 5,75" fill="none" stroke="currentColor" stroke-width="2"/>' +
  '<circle cx="60" cy="110" r="3" fill="currentColor"/><circle cx="110" cy="100" r="4" fill="currentColor"/>' +
  '<circle cx="115" cy="150" r="4" fill="currentColor"/><circle cx="65" cy="160" r="3" fill="currentColor"/>' +
  '<circle cx="30" cy="90" r="3" fill="currentColor"/><circle cx="5" cy="75" r="3" fill="currentColor"/>' +
  '<line x1="115" y1="150" x2="110" y2="100" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>' +
  '<line x1="110" y1="100" x2="150" y2="30" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>' +
  '<polygon points="200,18 205,28 216,28 207,35 210,46 200,39 190,46 193,35 184,28 195,28" fill="currentColor"/>' +
  '<text x="222" y="22" font-size="13" fill="currentColor">Estrela polar</text>' +
  '<text x="122" y="158" font-size="12" fill="currentColor">Merak</text>' +
  '<text x="118" y="96" font-size="12" fill="currentColor">Dubhe</text>' +
  '</svg><figcaption>Esquema sem escala. Prolongue a linha de Merak por Dubhe, cerca de cinco vezes a distância entre as duas, até à estrela polar.</figcaption></figure>';

var ILUS_LATRINA = '<figure class="ilustracao"><svg viewBox="0 0 300 150" role="img" aria-label="Corte de uma latrina de emergência longe de uma fonte de água">' +
  '<line x1="0" y1="60" x2="300" y2="60" stroke="currentColor" stroke-width="1.5"/>' +
  '<rect x="110" y="60" width="60" height="70" fill="none" stroke="currentColor" stroke-width="2"/>' +
  '<line x1="110" y1="60" x2="110" y2="130" stroke="currentColor" stroke-width="1" opacity="0.4"/>' +
  '<text x="140" y="100" text-anchor="middle" font-size="12" fill="currentColor">cerca de 1 m</text>' +
  '<rect x="20" y="70" width="30" height="20" fill="currentColor" opacity="0.25"/>' +
  '<text x="35" y="108" text-anchor="middle" font-size="12" fill="currentColor">fonte</text>' +
  '<line x1="60" y1="100" x2="110" y2="100" stroke="currentColor" stroke-width="1.5"/>' +
  '<text x="85" y="94" text-anchor="middle" font-size="12" fill="currentColor">30 m</text>' +
  '<text x="150" y="20" text-anchor="middle" font-size="12" fill="currentColor">Água a correr para baixo: a latrina fica abaixo da fonte</text>' +
  '</svg><figcaption>Esquema sem escala. Fique a pelo menos 30 metros de fontes e cursos de água, e sempre a jusante deles.</figcaption></figure>';

/* ---------- Tópicos novos ---------- */
var NOS_NOVOS12 = {
  'fogo-pederneira': {
    nome: 'Fogo com pederneira e aço', cat: 'Essenciais',
    resumo: 'Uma faísca de aço contra pedra acende uma isca seca. Precisa de prática e de material muito seco.',
    secoes: [
      ['Material', '<ul><li>Pedra dura e lascada (sílex, quartzito) ou pirite.</li><li>Aço carbono: uma lima, o dorso de uma faca ou um pedaço de aço de ferramenta.</li><li>Isca muito seca: algodão, cortiça desfiada, lanugem de casca de salgueiro ou erva seca.</li></ul>'],
      ['Passo a passo', '<ol class="steps"><li>Faça um ninho de isca, fofo e sem o apertar.</li><li>Segure a pedra sobre a isca, com a aresta voltada para a fibra.</li><li>Bata com o aço numa aresta da pedra, com um movimento curto e firme, para tirar faíscas.</li><li>Quando a isca começar a fumegar, sopre devagar e passe a brasa para um ninho de fogo maior.</li></ol>'],
      ['Se não pegar', '<p>Verifique se a isca está seca: a humidade é o maior inimigo. Ensaie em casa antes de precisar.</p>']
    ]
  },
  'fogo-lente': {
    nome: 'Fogo com lente ou vidro', cat: 'Essenciais',
    resumo: 'Uma lente convexa concentra a luz do sol num ponto e aquece a isca até à brasa. Só funciona com sol forte.',
    secoes: [
      ['Como', '<ol class="steps"><li>Segure a lente sobre a isca, com a luz a passar.</li><li>Ajuste a distância até o ponto de luz ficar pequeno e brilhante.</li><li>Mantenha o ponto parado sobre a isca. Ao fim de alguns segundos começa a fumegar.</li><li>Sopre devagar e passe a brasa para o ninho.</li></ol>'],
      ['Cuidados', '<ul><li><strong>Nunca olhe para o ponto de luz concentrado.</strong> Pode lesionar os olhos e queimar a pele.</li><li>Só funciona com sol direto. Não resulta com céu nublado nem à sombra.</li></ul>']
    ]
  },
  'fogo-chuva': {
    nome: 'Fogo com chuva ou madeira húmida', cat: 'Essenciais',
    resumo: 'A chuva e a madeira húmida atrasam tudo. A chave é procurar material seco no interior da lenha e proteger o fogo.',
    secoes: [
      ['Onde procurar seco', '<ul><li>Dentro de troncos mortos, por baixo da casca ou no interior de galhos partidos.</li><li>Madeira de pinheiro com resina, que acende mesmo com alguma humidade.</li><li>Casca de bétula, quando existir: arde bem mesmo quando húmida.</li></ul>'],
      ['Proteger o fogo', '<ul><li>Faça uma cobertura com lona ou casca por cima do fogo, sem o fechar por completo.</li><li>Comece com gravetos secos pequenos e aumente aos poucos.</li></ul>']
    ]
  },
  'costura-remendo': {
    nome: 'Remendar roupa à mão', cat: 'Trabalhos manuais',
    resumo: 'Um remendo bem feito evita que um rasgão vire problema. Com agulha, linha e uma tesoura, faz-se em poucos minutos.',
    secoes: [
      ['Material', '<ul><li>Agulha de costura. Sem agulha, serve um espinho ou um arame fino com o olho aberto.</li><li>Linha forte: náilon, linha de pesca fina ou tiras de casca.</li><li>Um pano de reserva da mesma roupa.</li></ul>'],
      ['Remendo simples', '<ol class="steps"><li>Corte as bordas do rasgão a direito, para o pano não desfiar.</li><li>Ponha um remendo maior que o buraco, por baixo, e prenda com pontos pequenos e juntos.</li><li>Remate com um nó duplo e corte a linha.</li></ol>']
    ]
  },
  'costura-calcado': {
    nome: 'Reparar calçado', cat: 'Trabalhos manuais',
    resumo: 'Um calçado a desfazer-se é um problema de saúde: os pés sofrem no terreno. Uma reparação com cordel e fita resiste bem.',
    secoes: [
      ['Passos', '<ol class="steps"><li>Limpe e seque a sola e a zona da rotura.</li><li>Una as partes com cordel forte, em pontos cruzados, passando por furos feitos com um prego ou uma faca.</li><li>Para solas soltas, cole com cola de contacto em sítio ventilado e prenda com fita de reforço.</li></ol>'],
      ['Atenção', '<p>Não use um calçado que rode ou escorregue. Um pé ferido em terreno difícil é um risco maior do que parece.</p>']
    ]
  },
  'planta-urtiga': {
    nome: 'Urtiga', cat: 'Plantas',
    resumo: 'Comestível depois de cozinhada. As folhas picam, por isso colha-as com luvas e cozinhe-as sempre.',
    secoes: [
      ['Reconhecer', '<ul><li>Folhas opostas, dentadas, com pelos urticantes na face inferior e no caule.</li><li>Cresce em terreno rico, perto de água, em estrumes e ao lado de casas abandonadas.</li></ul>'],
      ['Preparar', '<ol class="steps"><li>Colha as pontas tenras, com luvas.</li><li>Cozinhe por fervura alguns minutos. O calor neutraliza os pelos.</li><li>Use como verdura, em sopa ou refogada.</li></ol>']
    ]
  },
  'planta-dente-leao': {
    nome: 'Dente-de-leão', cat: 'Plantas',
    resumo: 'Folhas, raiz e flor são comestíveis. As folhas jovens são as melhores: as velhas ficam amargas.',
    secoes: [
      ['Reconhecer', '<ul><li>Roseta de folhas recortadas, em forma de dente, com as nervuras a apontar para o centro.</li><li>Flor amarela redonda, que se transforma numa bola de sementes brancas.</li><li>Caule com leite branco, que pode irritar a pele de quem tem alergias.</li></ul>'],
      ['Usar', '<p>Folhas jovens em salada. A raiz torrada serve de substituto do café. Lave bem, porque cresce perto de caminhos e de animais.</p>']
    ]
  },
  'planta-cuidados': {
    nome: 'Plantas com sósias perigosas', cat: 'Plantas',
    resumo: 'Muitas plantas comestíveis têm sósias perigosas. A regra mais segura é não comer nada que não reconheça com certeza.',
    secoes: [
      ['Regras', '<ul><li>Não use a planta se não tiver certeza da espécie. Um sósia perigoso pode ser mortal.</li><li>Confirme com vários atributos (folha, caule, flor, cheiro, habitat), nunca com um só.</li><li>Não colha plantas junto a estradas, em zonas poluídas ou tratadas com herbicidas.</li></ul>'],
      ['Se comeu algo e tem sintomas', '<p>Procure ajuda sem demora. Ver Intoxicação alimentar em Primeiros socorros.</p>']
    ]
  },
  'purificacao-quimica': {
    nome: 'Desinfeção com lixívia', cat: 'Água',
    resumo: 'Lixívia sem perfume (hipoclorito de sódio) desinfeta a água com a dose certa. A dose depende da concentração, por isso confira o rótulo.',
    secoes: [
      ['Antes de começar', '<ul><li>Use apenas lixívia simples, sem perfume nem aditivos, com a concentração escrita no rótulo.</li><li>Só funciona numa água já filtrada e sem turvação.</li><li>Não substitui a fervura quando a água está muito suja.</li></ul>'],
      ['Dose', '<p>Como referência, em lixívia com cerca de 5% de cloro: 2 gotas por litro de água limpa, e 4 gotas por litro se a água estiver turva. Misture bem e espere pelo menos 30 minutos. Se a concentração for outra, a dose muda: confirme no rótulo antes de usar.</p>'],
      ['Cuidados', '<ul><li>A água deve ter um ligeiro cheiro a cloro. Se não tiver, repita a dose e espere mais.</li><li><strong>Nunca misture lixívia com outros produtos de limpeza:</strong> liberta gases perigosos.</li></ul>']
    ]
  },
  'abrigo-neve': {
    nome: 'Abrigo de neve de emergência', cat: 'Essenciais',
    resumo: 'Na neve compacta, o ar fica preso e isola do frio. Um abrigo bem feito mantém o calor do corpo. Só o faça com neve firme e fora de zonas de avalanche.',
    secoes: [
      ['Antes de começar', '<ul><li>Verifique o risco de avalanche. Não construa em encostas inclinadas nem por baixo de cornijas.</li><li>Procure neve compacta, com pelo menos um metro de espessura.</li></ul>'],
      ['Passo a passo', '<ol class="steps"><li>Compacte uma plataforma com cerca de 2 metros de comprimento e cubra-a com ramos ou com a mochila, para isolar do chão.</li><li>Construa paredes de neve compactada com cerca de 60 cm de altura.</li><li>Ponha uma cobertura de ramos e neve por cima.</li><li>Faça uma abertura pequena para ventilar.</li></ol>'],
      ['Atenção', '<ul><li><strong>Nunca faça fogo nem use velas dentro de um abrigo de neve.</strong> O monóxido de carbono mata sem avisar.</li><li>Mantenha a roupa seca e em camadas. Suor molhado perde calor depressa. Ver Hipotermia em Primeiros socorros.</li></ul>']
    ]
  },
  'cenario-sismo': {
    nome: 'Sismo: o que fazer', cat: 'Clima e tempo',
    resumo: 'Nos primeiros minutos, a regra é proteger-se, esperar que pare e só depois sair. Detalhes na ficha de Sismo.',
    secoes: [
      ['Durante o sismo', '<ol class="steps"><li><strong>Baixe-se, proteja-se e segure-se.</strong> Fique debaixo de uma mesa resistente ou encoste-se a uma parede interior.</li><li>Afaste-se de janelas, espelhos, móveis altos e candeeiros.</li><li>Se estiver na rua, afaste-se de edifícios, postes e cabos.</li><li>Não corra durante o sismo. Espere que pare.</li></ol>'],
      ['Depois', '<ol class="steps"><li>Veja se há feridos. Dê primeiros socorros só se for seguro.</li><li>Se sentir cheiro a gás ou vir fios partidos, saia e corte a alimentação, se souber onde está.</li><li>Não entre em edifícios danificados.</li><li>Conte com réplicas, que podem ser fortes.</li></ol>'],
      ['Mais informação', '<p>Ver Clima e tempo, na ficha de Sismo.</p>']
    ]
  },
  'cenario-cheia': {
    nome: 'Cheia ou enxurrada: o que fazer', cat: 'Clima e tempo',
    resumo: 'Água em movimento é mais forte do que parece: cerca de 15 cm a correr já podem derrubar uma pessoa. Suba e não atravesse.',
    secoes: [
      ['Antes', '<ul><li>Oiça os avisos da proteção civil. Se estiver numa zona de risco, saia cedo.</li><li>Guarde água, documentos e medicação num saco alto e seco.</li><li>Corte a eletricidade e o gás se a água estiver a entrar em casa.</li></ul>'],
      ['Durante', '<ol class="steps"><li>Suba para o andar mais alto ou para um sítio alto, sem ficar encurralado.</li><li><strong>Não atravesse água a correr.</strong> Pouca água já arrasta.</li><li><strong>Não conduza em estrada inundada.</strong> Um carro pode ser levado com pouca água.</li><li>Se a água continuar a subir, vá para um sítio mais alto e sinalize-se.</li></ol>'],
      ['Depois', '<ul><li>Não toque em equipamentos molhados sem a eletricidade estar cortada.</li><li>Não beba água da cheia sem a tratar. Ver Água e bebidas.</li></ul>']
    ]
  }
};

Object.keys(NOS_NOVOS12).forEach(function (k) { NOS[k] = NOS_NOVOS12[k]; });

/* Ilustrações nas fichas que mais precisam de uma imagem */
function nosIlustrar(id, titulo, html) {
  if (!NOS[id]) return;
  NOS[id].secoes.splice(1, 0, [titulo, html]);
}
nosIlustrar('ceu-sombra-norte', 'Desenho', ILUS_SOMBRA);
nosIlustrar('ceu-estrela-polar', 'Desenho', ILUS_URSA);
nosIlustrar('higiene-latrina', 'Desenho', ILUS_LATRINA);

/* Temas novos, por categoria existente */
var EXTRA_SUBS12 = {
  essenciais: [
    { id: 'essenciais-fogo-sem-fosforos', nome: 'Fogo sem fósforos', desc: 'Pederneira e aço, lente e fogo em chuva.',
      itens: ['fogo-pederneira', 'fogo-lente', 'fogo-chuva'],
      html: '<p>Quando os fósforos acabam, o fogo continua a ser uma técnica. Ensaie cada método antes de precisar.</p>' },
    { id: 'essenciais-abrigo-neve', nome: 'Abrigo na neve', desc: 'Abrigo de neve de emergência, com os cuidados de avalanche e de monóxido.',
      itens: ['abrigo-neve'],
      html: '<p>Só para emergência e com neve firme. Nas dúvidas, é melhor descer e procurar abrigo baixo.</p>' }
  ],
  manuais: [
    { id: 'manuais-costura', nome: 'Costura e reparação', desc: 'Remendar roupa e reparar calçado com material simples.',
      itens: ['costura-remendo', 'costura-calcado'],
      html: '<p>Uma roupa ou um calçado reparado a tempo evita feridas e frio.</p>' }
  ],
  plantas: [
    { id: 'plantas-comestiveis', nome: 'Plantas comestíveis', desc: 'Urtiga, dente-de-leão e as regras para não confundir sósias.',
      itens: ['planta-urtiga', 'planta-dente-leao', 'planta-cuidados'],
      html: '<p>Algumas plantas comuns são comestíveis. Nenhuma se come sem a reconhecer com certeza.</p>' }
  ],
  clima: [
    { id: 'clima-cenarios', nome: 'Cenários de emergência', desc: 'O que fazer nos primeiros minutos de um sismo ou de uma cheia.',
      itens: ['cenario-sismo', 'cenario-cheia'],
      html: '<p>Os primeiros minutos decidem muito. Estas fichas são para ler antes, e não durante.</p>' }
  ],
  agua: [
    { id: 'agua-quimica', nome: 'Desinfeção química', desc: 'Lixívia sem perfume, com a dose certa.',
      itens: ['purificacao-quimica'],
      html: '<p>Um recurso de reserva. A fervura continua a ser a primeira escolha.</p>' }
  ]
};
/* O merge com CATS faz-se no script principal (index.html), onde CATS já existe */

/* ---------- Página SOS ---------- */
function renderSos() {
  document.title = 'SOS · Félix Survival Guide';
  setCrumbs([{ text: 'SOS' }]);
  var passos = [
    ['Pare e olhe em volta', 'Veja se o local é seguro. Não se torne a segunda vítima.', null],
    ['Chame o 112, se houver rede', 'Sem rede, use apito, luz ou sinais visíveis.', 'guia-sinal-sos'],
    ['Pare a hemorragia', 'Pressão direta com pano limpo. Torniquete só se a pressão não chegar.', 'guia-torniquete'],
    ['Veja se respira', 'Sem respiração normal: RCP já, e peça ajuda.', '#socorros-rcp'],
    ['Proteja do frio', 'Roupa seca, isolamento do chão e um abrigo.', 'guia-abrigo-rapido'],
    ['Água segura', 'Ferva ou trate a água antes de beber.', 'guia-agua-fervura'],
    ['Sinalize-se', 'Luz, som ou sinais no chão, visíveis de longe.', 'radio'],
    ['Conte as pessoas', 'Quem está, quem falta e quem precisa de medicação.', '#abrigo-pessoas'],
    ['Cuide de quem depende de si', 'Crianças, idosos e quem toma medicação, primeiro.', '#abrigo-pessoas'],
    ['Planeie as próximas 24 horas', 'Água, comida, abrigo e quem vigia a noite.', '#abrigo-listas']
  ];
  var itens = passos.map(function (p, i) {
    var destino = p[2] && (p[2].charAt(0) === '#' || NOS[p[2]]) ? (p[2].charAt(0) === '#' ? p[2] : '#no-' + p[2]) : null;
    return '<li class="sos-passo"><span class="sos-n">' + (i + 1) + '</span><div><strong>' + p[0] + '</strong><p>' + p[1] + '</p>' +
      (destino ? '<a class="chip" href="' + destino + '">Ver como se faz</a>' : '') + '</div></li>';
  }).join('');
  return '<p class="eyebrow">Emergência</p><h1>SOS</h1>' +
    '<p class="lede">Dez passos, por ordem. Não precisa de ler o resto do guia para começar.</p>' +
    '<ol class="sos-lista">' + itens + '</ol>';
}

/* ---------- Modo luz vermelha ---------- */
var LUZ_CSS = document.createElement('style');
LUZ_CSS.textContent = 'html.luz-vermelha, html.luz-vermelha * { color: #ff2a1a !important; background: #000 !important; border-color: #ff2a1a !important; box-shadow: none !important; text-shadow: none !important; } ' +
  'html.luz-vermelha .sos-n, html.luz-vermelha .chip { background: #000 !important; }';
document.head.appendChild(LUZ_CSS);

function luzAplicar(on) {
  document.documentElement.classList.toggle('luz-vermelha', on);
  var b = document.querySelector('[data-luz]');
  if (b) b.setAttribute('aria-pressed', on ? 'true' : 'false');
}

/* Corre depois de carregar todos os scripts, porque usa LOCAL (armazenamento.js) */
function luzIniciar() {
  var lista = document.querySelector('.menu-lista');
  if (!lista) return;
  /* Só cria o botão uma vez, mesmo que a função seja chamada de novo */
  if (!document.querySelector('[data-luz]')) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'luz-btn';
    b.setAttribute('data-luz', '');
    b.setAttribute('aria-pressed', 'false');
    b.textContent = 'Luz vermelha';
    lista.appendChild(b);
  }
  luzAplicar(!!LOCAL.ler('manual-luz'));
}
document.addEventListener('DOMContentLoaded', luzIniciar);

/* Menu suspenso: mostra a secção atual no botão e fecha ao escolher, ao tocar fora ou com Escape */
function atualizaMenuAtual() {
  var atual = document.querySelector('#menu a[aria-current="page"]');
  var rotulo = document.getElementById('menu-atual');
  if (rotulo) rotulo.textContent = atual ? atual.textContent : '';
}
document.addEventListener('click', function (e) {
  var dd = document.getElementById('menu-dd');
  if (!dd || !dd.open) return;
  // Alguns navegadores dão como alvo um nó de texto: sobe-se ao elemento antes de comparar
  var t = e.target;
  if (t && t.nodeType !== 1) t = t.parentNode;
  if (t && dd.contains(t)) {
    if (t.closest && t.closest('.menu-lista a')) dd.open = false;
    return;
  }
  dd.open = false;
});
document.addEventListener('keydown', function (e) {
  var dd = document.getElementById('menu-dd');
  if (e.key === 'Escape' && dd) dd.open = false;
});

document.addEventListener('click', function (e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest('[data-luz]')) {
    var on = !document.documentElement.classList.contains('luz-vermelha');
    luzAplicar(on);
    if (typeof LOCAL !== 'undefined') LOCAL.gravar('manual-luz', on);
  }
});
