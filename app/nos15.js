/* Nova ronda: forja de fortuna, comunicação sem rede (espelho e plano de contacto), lixo, cozinhar,
   água armazenada, cestaria, cordel de fibras e secagem de ervas. Conhecimento geral: confirme antes de confiar. */

var NOS_NOVOS15 = {
  'ferr-forja': {
    nome: 'Forja de fortuna', cat: 'Ferramentas',
    resumo: 'Com carvão, um fole e sucata de aço, dá para endireitar e afiar ferramentas. Só se faz ao ar livre, porque o carvão liberta monóxido de carbono.',
    secoes: [
      ['Material', '<ul><li>Carvão de madeira ou carvão vegetal, de preferência em pedaços médios.</li><li>Um fole, ou um tubo com uma pá que sopre ar para dentro do fogo.</li><li>Sucata de aço carbono: uma lima ou um pedaço de chapa.</li><li>Pinças de madeira ou ferro, luvas e um recipiente com água.</li></ul>'],
      ['Passo a passo', '<ol class="steps"><li>Monte o fogo sobre pedra ou terra, ao ar livre e longe de materiais inflamáveis.</li><li>Sopre devagar até o carvão ficar em brasa.</li><li>Aqueça o metal até ficar laranja-brilhante, a cor certa para bater. Se não tiver cor, ainda não está pronto.</li><li>Bata com um martelo de pedra ou de ferro sobre uma superfície firme, até dar a forma. Arrefeça devagar, enterrado em cinza.</li></ol>'],
      ['Atenção', '<ul><li><strong>Nunca faça forja dentro de casa, de uma tenda ou de um abrigo fechado.</strong> O monóxido de carbono mata sem avisar.</li><li>Não toque no metal quente. Ele mantém a temperatura por muito tempo.</li></ul>']
    ]
  },
  'comu-espelho': {
    nome: 'Espelho de sinalização', cat: 'Comunicação',
    resumo: 'Um espelho reflete o sol e alcança quilómetros. É uma forma barata e eficaz de chamar atenção a aviões e equipas de busca.',
    secoes: [
      ['Como usar', '<ol class="steps"><li>Segure o espelho à altura do olho, com a mão livre.</li><li>Aponte o reflexo do sol para o alvo, usando uma mão com dois dedos ou um dedo alinhado como mira.</li><li>Quando o reflexo estiver sobre o alvo, mantenha a posição. Movimente o espelho em padrão, por exemplo três flashes curtos e três longos, como no SOS.</li></ol>'],
      ['Limites', '<ul><li>Só funciona com sol. À noite, use lanterna.</li><li>Não aponte o espelho para pessoas ou para condutores na estrada.</li></ul>']
    ]
  },
  'comu-plano-contacto': {
    nome: 'Plano de contacto familiar', cat: 'Comunicação',
    resumo: 'Se a rede cair, cada pessoa precisa de saber onde encontrar a família e a quem ligar. Um plano escrito resolve o que a rede não consegue.',
    secoes: [
      ['O que combinar', '<ol class="steps"><li><strong>Ponto de encontro</strong> fora de casa, para o caso de não poder voltar.</li><li><strong>Contacto fora da zona</strong>, uma pessoa de outra cidade que todos possam ligar, porque é mais fácil ligar de longe do que dentro da zona afetada.</li><li><strong>Horários de escuta do rádio</strong>, se tiverem rádio, por exemplo às oito e às vinte horas.</li><li><strong>Lista de números</strong> escrita em papel: contactos fora da zona, escolas, serviços de saúde.</li></ol>'],
      ['Guardar', '<p>Imprima o plano e guarde uma cópia na mochila e outra em casa. Revise-o uma vez por ano.</p>']
    ]
  },
  'higiene-lixo': {
    nome: 'Gestão do lixo', cat: 'Essenciais',
    resumo: 'Lixo mal guardado atrai ratos, insetos e doenças. Separe, tape e afaste-o das fontes de água e do abrigo.',
    secoes: [
      ['Regras', '<ul><li>Separe o lixo orgânico do resto. O orgânico atrai animais e deve ser enterrado ou compostado.</li><li>Guarde o lixo tapado, num recipiente próprio, longe do abrigo e da cozinha.</li><li>Enterre o lixo a pelo menos 30 cm de profundidade e longe de fontes de água, como na latrina.</li></ul>'],
      ['Não queime', '<p>Não queime plásticos, pilhas, latas com tinta ou embalagens de químicos. Os fumos são tóxicos.</p>']
    ]
  },
  'essenciais-cozinhar-node': {
    nome: 'Cozinhar sem fogão', cat: 'Essenciais',
    resumo: 'Um fogareiro simples cozinha a maioria das refeições. A regra é a mesma de sempre: cozinhar só ao ar livre ou em sítio muito ventilado.',
    secoes: [
      ['Fogareiro de tijolos ou pedras', '<ol class="steps"><li>Empilhe três ou quatro pedras ou tijolos, com espaço para a lenha e para a panela assentar.</li><li>Acenda o fogo com gravetos secos e alimente-o com lenha fina e seca.</li><li>Ponha a panela em cima, com as pegas para fora do fogo.</li></ol>'],
      ['Regras', '<ul><li><strong>Nunca cozinhe dentro de tenda, abrigo ou garagem.</strong> O monóxido de carbono mata sem aviso.</li><li>Mantenha água por perto para apagar o fogo e nunca o deixe sem vigia.</li></ul>']
    ]
  },
  'agua-armazenar': {
    nome: 'Guardar água em casa', cat: 'Água',
    resumo: 'Guardar água é mais seguro do que procurar água em emergência. Use recipientes limpos e troque a água ao longo do tempo.',
    secoes: [
      ['Recipientes', '<ul><li>Garrafas de plástico alimentar, limpas com água quente e sem perfume, ou depósitos próprios para água potável.</li><li>Tampas bem fechadas. Não use garrafas de bebidas com açúcar: a água estraga mais depressa.</li></ul>'],
      ['Rotação', '<ul><li>Troque a água armazenada cerca de a cada seis meses, ou quando notar cheiro ou turvação.</li><li>Guarde no escuro, num sítio fresco e fora do alcance de químicos.</li><li>Antes de beber, trate a água armazenada se não tiver certeza da origem.</li></ul>']
    ]
  },
  'manuais-cesto': {
    nome: 'Cesto simples de ramos', cat: 'Trabalhos manuais',
    resumo: 'Ramos flexíveis, como vime ou salgueiro, entrelaçados à volta de uma base, fazem um cesto útil para transportar lenha ou comida.',
    secoes: [
      ['Material', '<ul><li>Ramos flexíveis, de vime, salgueiro ou amieiro, colhidos no inverno ou no fim do outono, quando estão sem folhas.</li><li>Ramos mais grossos para a base e para o aro.</li></ul>'],
      ['Passo a passo', '<ol class="steps"><li>Faça uma base de ramos cruzados, em forma de cruz ou de grelha.</li><li>Entrelace os ramos finos em volta da base, passando um por cima e um por baixo, em círculos.</li><li>Quando o cesto tiver a altura certa, remate a borda com um aro de ramo grosso e prenda com fio.</li></ol>']
    ]
  },
  'manuais-corda': {
    nome: 'Cordel de fibras vegetais', cat: 'Trabalhos manuais',
    resumo: 'Torcendo fibras de casca ou de caule, faz-se cordel forte. Quanto mais fibra e mais torção, mais resistente fica.',
    secoes: [
      ['Fibras', '<ul><li>Cascas de tília, de amieiro ou de salgueiro, desfiadas em tiras.</li><li>Caules de urtiga ou de cânhamo selvagem, depois de secos e macerados em água, para soltar as fibras.</li></ul>'],
      ['Torcer', '<ol class="steps"><li>Junte duas ou três tiras de fibra.</li><li>Torça cada grupo no sentido dos ponteiros do relógio, com firmeza.</li><li>Junte dois desses grupos e torça no sentido contrário, para o cordel não desfazer.</li><li>Prenda as pontas com um nó e continue o trabalho aos poucos.</li></ol>']
    ]
  },
  'ervas-secar': {
    nome: 'Secar ervas', cat: 'Plantas',
    resumo: 'Ervas secas duram meses e continuam úteis para chá e para temperar. A secagem à sombra e ao ar guarda o aroma.',
    secoes: [
      ['Como secar', '<ol class="steps"><li>Colha as ervas de manhã, depois de o orvalho secar, e sem chuva.</li><li>Sacuda a terra e tire as folhas danificadas.</li><li>Prenda os ramos em molhos e pendure-os de cabeça para baixo, à sombra, num sítio arejado.</li><li>Quando as folhas estalarem entre os dedos, estão secas. Retire-as dos caules.</li></ol>'],
      ['Guardar', '<ul><li>Guarde em frascos de vidro escuro, bem fechados, num sítio seco e fresco.</li><li>Etiquete com o nome e a data. A maioria perde aroma ao fim de um ano.</li></ul>']
    ]
  }
};

Object.keys(NOS_NOVOS15).forEach(function (k) { NOS[k] = NOS_NOVOS15[k]; });

/* Temas novos, por categoria existente */
var EXTRA_SUBS15 = {
  ferramentas: [
    { id: 'ferramentas-metal', nome: 'Trabalhar metal', desc: 'Forja de fortuna para endireitar e afiar ferramentas.',
      itens: ['ferr-forja'],
      html: '<p>A forja é a técnica mais exigente desta lista. Só a faça ao ar livre e com as mãos protegidas.</p>' }
  ],
  essenciais: [
    { id: 'essenciais-comunicar', nome: 'Comunicar sem rede', desc: 'Espelho de sinalização e plano de contacto.',
      itens: ['comu-espelho', 'comu-plano-contacto'],
      html: '<p>Sem rede, a comunicação depende de planeamento e de sinais. Combine as regras antes de precisar.</p>' },
    { id: 'essenciais-lixo', nome: 'Lixo e resíduos', desc: 'Separar, tapar e afastar o lixo do abrigo e da água.',
      itens: ['higiene-lixo'],
      html: '<p>O lixo mal tratado é uma das fontes mais comuns de doença num acampamento.</p>' },
    { id: 'essenciais-cozinhar', nome: 'Cozinhar', desc: 'Fogareiro simples e regras de segurança.',
      itens: ['essenciais-cozinhar-node'],
      html: '<p>Cozinhar bem aumenta a energia e reduz doenças. Faça-o só em sítios ventilados.</p>' }
  ],
  agua: [
    { id: 'agua-armazenamento', nome: 'Armazenar água', desc: 'Recipientes, rotação e cuidados com a água guardada.',
      itens: ['agua-armazenar'],
      html: '<p>Antes de qualquer emergência, guarde água. É o investimento mais simples.</p>' }
  ],
  manuais: [
    { id: 'manuais-fibras', nome: 'Cestaria e cordel', desc: 'Cesto de ramos e cordel de fibras vegetais.',
      itens: ['manuais-cesto', 'manuais-corda'],
      html: '<p>Com ramos e fibras do campo, faz-se transporte e atadura sem comprar nada.</p>' }
  ],
  plantas: [
    { id: 'plantas-conservar', nome: 'Conservar ervas', desc: 'Secagem de ervas para chá e tempero.',
      itens: ['ervas-secar'],
      html: '<p>A secagem prolonga a colheita. Guarde pouco de cada vez, para não estragar.</p>' }
  ]
};
