/* Lacunas preenchidas: céu (sol, estrelas, lua), mapa e bússola, higiene, racionamento, captação de água,
   medicina sem médico, armadilhas e pesca sem cana. Conhecimento geral; confirme a lei antes de caçar ou pescar. */

var NOS_NOVOS = {
  'ceu-sol-direcao': {
    nome: 'Direção pelo sol', cat: 'Essenciais',
    resumo: 'O sol nasce, em média, a leste e põe-se a oeste. Serve para uma orientação rápida, não para uma direção exata.',
    secoes: [
      ['O que é certo', '<ul><li>O sol nasce, em média, a leste e põe-se a oeste. Só nos equinócios os pontos são exatos.</li><li>Ao meio-dia solar, o sol está no ponto mais alto e, no hemisfério norte, a sul.</li><li><strong>Nunca olhe diretamente para o sol</strong>, nem com óculos de sol, nem durante um eclipse. Pode causar lesões permanentes na visão.</li></ul>'],
      ['Como usar', '<p>De manhã, com o sol a nascer à sua frente, o norte fica à sua esquerda e o sul à direita. Para confirmar, use {{ceu-sombra-norte|o método da sombra}}, que dá uma direção mais fiável.</p>']
    ]
  },
  'ceu-sombra-norte': {
    nome: 'Norte com uma vara e a sombra', cat: 'Essenciais',
    resumo: 'Com uma vara vertical e duas marcas na sombra, encontra a direção leste-oeste e o norte em poucos minutos. Precisa de sol claro.',
    secoes: [
      ['Passo a passo', '<ol class="steps"><li>Finque uma vara reta e vertical num chão plano.</li><li>Marque com uma pedra a ponta da sombra. Espere 15 a 20 minutos sem tocar na vara.</li><li>Marque de novo a ponta da sombra.</li><li>A primeira marca fica a oeste e a segunda a leste. Una as duas marcas com uma linha: essa linha é leste-oeste.</li><li>Com a primeira marca à sua esquerda e a segunda à direita, está de frente para o norte.</li></ol>'],
      ['Limites', '<p>A sombra dá uma direção com erro de alguns graus. Confirme com a {{ceu-estrela-polar|estrela polar}} quando o céu estiver limpo à noite.</p>']
    ]
  },
  'ceu-estrela-polar': {
    nome: 'Estrela polar e Ursa Maior', cat: 'Essenciais',
    resumo: 'No hemisfério norte, a estrela polar indica o norte com boa precisão. Encontra-se com a ajuda da Ursa Maior.',
    secoes: [
      ['Como encontrar', '<ol class="steps"><li>Procure a Ursa Maior, o desenho em forma de caçarola ou concha. Costuma ser visível no céu do norte na maior parte do ano.</li><li>As duas estrelas da frente da caçarola apontam para a estrela polar. Prolongue a distância entre elas cerca de cinco vezes para a encontrar.</li><li>A estrela polar fica quase no eixo de rotação do céu. As outras estrelas parecem girar à sua volta.</li></ol>'],
      ['Atenção', '<ul><li><strong>Em Portugal, o Cruzeiro do Sul não se vê:</strong> fica abaixo do horizonte. Não o use para orientação aqui.</li><li>A estrela polar dá o norte com erro de cerca de um grau. Serve bem para confirmar a sombra.</li></ul>']
    ]
  },
  'ceu-hora-sol': {
    nome: 'Hora aproximada pelo sol', cat: 'Essenciais',
    resumo: 'Sem relógio, o sol dá uma ideia da hora. Não é exato, mas serve para planear o dia.',
    secoes: [
      ['Pontos de referência', '<ul><li>Ao meio-dia solar, a sombra é a mais curta do dia.</li><li>O sol move-se cerca de 15 graus por hora. Um punho esticado à altura do braço cobre cerca de 10 graus: conte quantos punhos há entre o sol e o horizonte para ter uma ideia do tempo que falta até ao pôr-do-sol.</li></ul>'],
      ['Erro comum', '<p>A hora solar não é a hora oficial. Na hora legal, o meio-dia solar cai entre cerca das 12h e cerca das 14h, conforme a época do ano e o local. Use-o como referência, não como relógio.</p>']
    ]
  },
  'ceu-lua-fases': {
    nome: 'Fases da lua', cat: 'Essenciais',
    resumo: 'A lua completa um ciclo de fases em cerca de 29,5 dias. Saber em que fase está ajuda a planear a noite.',
    secoes: [
      ['O ciclo', '<ol><li><strong>Nova:</strong> quase não se vê. Nasce e põe-se com o sol.</li><li><strong>Crescente:</strong> aparece iluminada do lado direito, no hemisfério norte, e vê-se a oeste depois do pôr-do-sol.</li><li><strong>Quarto crescente:</strong> metade iluminada.</li><li><strong>Gibosa e cheia:</strong> quase toda a face iluminada. A cheia nasce ao pôr-do-sol e fica visível quase a noite toda.</li><li><strong>Minguante:</strong> iluminada do lado esquerdo, e nasce cada noite um pouco mais tarde.</li></ol>'],
      ['Como usar', '<ul><li>Com lua cheia, há luz suficiente para caminhar com cuidado. Com lua nova, precisa de lanterna.</li><li>A lua nasce cerca de 50 minutos mais tarde a cada dia.</li><li>Para contar dias sem calendário, a lua ajuda, mas é mais fiável riscar uma marca por dia numa tábua.</li></ul>']
    ]
  },
  'ceu-lua-orientacao': {
    nome: 'Lua e orientação', cat: 'Essenciais',
    resumo: 'A lua também dá direções. Como o sol, nasce a leste e põe-se a oeste, e a parte iluminada aponta para o sol.',
    secoes: [
      ['Direções', '<ul><li>A lua, como o sol, nasce a leste e põe-se a oeste, com um desvio que muda ao longo do mês.</li><li>Num crescente, depois do pôr-do-sol, a lua está a oeste. A parte iluminada aponta para onde o sol se pôs.</li><li>Com lua cheia, ela nasce a leste ao pôr-do-sol, sobe para sul a meio da noite e põe-se a oeste de manhã.</li></ul>'],
      ['Atenção', '<p>A lua é mais fraca que o sol como guia. Use-a como confirmação, nunca como única referência.</p>']
    ]
  },
  'mapa-leitura': {
    nome: 'Ler um mapa', cat: 'Essenciais',
    resumo: 'Um mapa só ajuda se souber a escala, onde fica o norte e o que as curvas de nível dizem.',
    secoes: [
      ['Elementos', '<ul><li><strong>Escala:</strong> numa escala 1:25 000, 1 cm no mapa são 250 m no terreno. Quanto menor o número, mais detalhe.</li><li><strong>Norte:</strong> a seta do mapa indica o norte. Use-a para orientar o mapa.</li><li><strong>Curvas de nível:</strong> linhas que unem pontos da mesma altitude. Curvas juntas indicam declive forte; afastadas, terreno plano.</li><li><strong>Legenda:</strong> símbolos de água, estradas, casas e ravinas. Leia-a antes de sair.</li></ul>'],
      ['Orientar o mapa', '<ol class="steps"><li>Coloque a bússola sobre o mapa, com a seta a apontar para o norte do mapa.</li><li>Rode o mapa e a bússola até a agulha ficar alinhada com a seta do norte.</li><li>Agora o que está à sua frente no mapa está à sua frente no terreno.</li></ol>']
    ]
  },
  'mapa-bussola': {
    nome: 'Bússola improvisada', cat: 'Essenciais',
    resumo: 'Uma agulha magnetizada num pedaço de cortiça, a flutuar em água, dá uma direção de norte magnético.',
    secoes: [
      ['Como fazer', '<ol class="steps"><li>Esfregue uma agulha de costura ou um clip de aço num ímã, sempre no mesmo sentido, dezenas de vezes.</li><li>Ponha-a a flutuar num pedaço de cortiça ou folha numa taça com água, ou suspensa por um fio fino sem vento.</li><li>Espere que pare. A ponta magnetizada aponta para o norte magnético.</li></ol>'],
      ['Limites', '<ul><li>O norte magnético não é o norte geográfico. A diferença costuma ser pequena em Portugal, mas o mapa indica a declinação: corrija-a se for significativa.</li><li>Ferro, aço, cabos elétricos e baterias desviam a agulha. Afaste-se deles.</li></ul>']
    ]
  },
  'higiene-maos': {
    nome: 'Lavar as mãos sem água', cat: 'Essenciais',
    resumo: 'Mãos sujas são a forma mais simples de espalhar doenças. Sem água corrente, há alternativas que funcionam.',
    secoes: [
      ['Com pouca água', '<ol class="steps"><li>Molhe as mãos com um pouco de água, de preferência fervida ou tratada.</li><li>Esfregue com cinza de madeira ou terra fina, sem sabão, durante cerca de 20 segundos, entre os dedos e debaixo das unhas.</li><li>Enxague com um fio de água e seque com pano limpo ou ao ar.</li></ol>'],
      ['Quando lavar', '<ul><li>Antes de preparar ou comer.</li><li>Depois de usar a latrina, de tocar em animais, lixo ou feridas.</li><li>Depois de cuidar de alguém doente.</li></ul>']
    ]
  },
  'higiene-latrina': {
    nome: 'Latrina de emergência', cat: 'Essenciais',
    resumo: 'Uma fossa bem feita, longe de água e de abrigo, evita contaminar a água e o acampamento.',
    secoes: [
      ['Onde e como', '<ul><li>Escave uma fossa de cerca de um metro de profundidade, num sítio com boa drenagem.</li><li>Fique a pelo menos 30 metros de fontes, poços e cursos de água, e sempre abaixo deles, porque a água corre para baixo.</li><li>Depois de cada uso, cubra com terra e um pouco de cinza.</li><li>Quando a fossa estiver cerca de três quartos cheia, feche-a e abra outra.</li></ul>'],
      ['Sinais de alarme', '<p>Diarreia com sangue, febre alta ou sinais de desidratação (boca seca, pouca urina, tonturas) pedem cuidado imediato. Ver {{med-diarreia|diarreia e soro caseiro}}.</p>']
    ]
  },
  'racionar': {
    nome: 'Racionar água e comida', cat: 'Essenciais',
    resumo: 'Racionar é decidir com antecedência quanto cada pessoa pode gastar por dia, e rever essa conta todas as semanas.',
    secoes: [
      ['A conta', '<ol class="steps"><li>Conte as pessoas e os dias previstos. A página <a href="#pessoas">Pessoas</a> faz esta conta e a do stock.</li><li>Água: como referência comum de planeamento, cerca de 3 litros por pessoa e por dia, para beber e cozinhar. Com calor ou esforço, pede mais, e a higiene também conta.</li><li>Comida: divida o stock pelos dias e pelas pessoas.</li><li>Reveja a conta cada semana e corrija se o stock descer mais depressa do que o previsto.</li></ol>'],
      ['Regra dos 3', '<p>Como lembrete, o corpo aguenta três minutos sem ar, três horas sem abrigo em clima extremo, três dias sem água e três semanas sem comida. A prioridade segue essa ordem.</p>']
    ]
  },
  'agua-chuva': {
    nome: 'Recolher água da chuva', cat: 'Água',
    resumo: 'Telhados e lonas recolhem mais água do que parece. Só a primeira água de cada chuva deve ser descartada.',
    secoes: [
      ['Como recolher', '<ol class="steps"><li>Escolha uma superfície limpa e lisa. Chapa metálica é melhor que telha, que solta sujidade.</li><li>Descarte a primeira água, que arrasta poeira e folhas.</li><li>Recolha em recipiente tapado e limpo. Depois, trate a água como no capítulo Água e bebidas: fervura ou desinfeção.</li></ol>'],
      ['Quanto dá', '<p>Um metro quadrado de telhado dá, com chuva, cerca de um litro por cada milímetro de chuva. Não conte com isto como garantia: é um reforço.</p>']
    ]
  },
  'agua-fontes': {
    nome: 'Encontrar fontes e nascentes', cat: 'Água',
    resumo: 'Água a correr vale mais do que água parada. A paisagem dá sinais de onde ela está.',
    secoes: [
      ['Sinais', '<ul><li>Vegetação mais verde e densa, sobretudo juncos, salgueiros e caniços, em linha ou no fundo de um vale.</li><li>Trilhos de animais que descem para o mesmo ponto.</li><li>Em terreno seco, o fundo de vales e ravinas e o sopé de encostas.</li></ul>'],
      ['Cuidados', '<ul><li>A água deve ser sempre tratada antes de beber: fervura ou desinfeção.</li><li>Evite água parada com cor, cheiro ou espuma, e água perto de dejetos ou de animais mortos.</li></ul>']
    ]
  },
  'med-febre': {
    nome: 'Febre', cat: 'Primeiros socorros',
    resumo: 'Febre é sinal de infeção ou de esforço. Controle-a, beba líquidos e vigie os sinais de alarme.',
    secoes: [
      ['O que fazer', '<ul><li>Beba líquidos com frequência, em pequenos goles.</li><li>Repouse e procure sombra ou um sítio fresco.</li><li>Se tiver um antipirético, como o paracetamol, siga sempre o folheto. Não dê doses de cabeça, nem combine medicamentos com o mesmo princípio ativo.</li><li><strong>Nunca dê aspirina a crianças nem a adolescentes com febre.</strong></li></ul>'],
      ['Sinais de alarme', '<ul><li>Febre que dura mais de três dias ou sobe muito.</li><li>Confusão, rigidez no pescoço, convulsões, respiração difícil ou manchas que não desaparecem quando se pressionam.</li></ul><p>Se houver algum destes sinais e não houver ajuda por perto, a prioridade é conseguir socorro externo.</p>']
    ]
  },
  'med-diarreia': {
    nome: 'Diarreia e soro caseiro', cat: 'Primeiros socorros',
    resumo: 'A diarreia tira água e sais minerais mais depressa do que o corpo recupera. Reidratar é o tratamento principal.',
    secoes: [
      ['Soro de reidratação caseiro', '<p>Receita da Organização Mundial de Saúde:</p><ul><li>1 litro de água fervida e arrefecida.</li><li>6 colheres de chá rasas de açúcar.</li><li>Meia colher de chá de sal.</li></ul><p>Beba em pequenos goles com frequência, sobretudo depois de cada episódio. Se houver vómitos, dê aos poucos.</p>'],
      ['Quando é grave', '<ul><li>Pouca urina ou urina muito escura há mais de 8 horas.</li><li>Boca seca, olhos fundos, sonolência ou tonturas ao levantar.</li><li>Sangue nas fezes, febre alta ou dor abdominal forte.</li><li>Em crianças pequenas e idosos, estes sinais aparecem mais cedo. Trate-os como urgentes.</li></ul>']
    ]
  },
  'med-entorse': {
    nome: 'Entorse', cat: 'Primeiros socorros',
    resumo: 'Uma entorse é uma ligação esticada ou rompida. Aplique o protocolo PRICE e confirme que não há fratura.',
    secoes: [
      ['Protocolo PRICE', '<ol class="steps"><li><strong>Proteger:</strong> pare a atividade e evite apoiar peso.</li><li><strong>Repousar</strong> a articulação.</li><li><strong>Gelo ou frio:</strong> envolvido em pano, 15 a 20 minutos de cada vez, sobretudo nas primeiras 48 horas. Nunca gelo direto na pele.</li><li><strong>Compressão:</strong> ligadura elástica, sem apertar ao ponto de tirar a cor ou formigar.</li><li><strong>Elevar</strong> acima do nível do coração.</li></ol>'],
      ['Quando suspeitar de fratura', '<p>Dor muito forte num osso, deformação, impossibilidade de apoiar peso ou dor ao toque sobre o osso. Nesses casos, trate como fratura: ver Fratura suspeita em Primeiros socorros.</p>']
    ]
  },
  'arm-laco': {
    nome: 'Laço de arame', cat: 'Animais',
    resumo: 'Um laço de arame com nó corrediço é uma armadilha simples para pequenos animais. Antes de a usar, confirme a lei.',
    secoes: [
      ['Antes de tudo: a lei', '<p>Em Portugal, a caça exige carta de caçador, licença e seguro, e as épocas são fixadas pelo ICNF. Os métodos de caça são regulados e alguns são proibidos. Numa emergência, a lei aplica-se da mesma forma. Confirme no ICNF antes de montar qualquer armadilha.</p>'],
      ['Princípios gerais', '<ul><li>Um laço de arame com nó corrediço, preso a um ponto fixo, colocado num trilho que o animal já usa.</li><li>Verifique o laço com frequência, para não causar sofrimento ao animal, e nunca deixe um laço montado sem vigia.</li></ul>']
    ]
  },
  'pesca-sem-cana': {
    nome: 'Pesca sem cana', cat: 'Animais',
    resumo: 'Linha de mão, anzol e um arpão simples chegam para apanhar peixe. A licença continua a ser exigida.',
    secoes: [
      ['Licença', '<p>A pesca em águas interiores precisa de licença do ICNF. Antes de pescar no mar, confirme as regras de tamanho mínimo, que o capítulo Peixe e marisco detalha.</p>'],
      ['Linha de mão', '<ol class="steps"><li>Enrole linha ou fio de nylon numa placa de madeira ou num cartão, com o anzol preso à ponta.</li><li>Use isca natural, como pequenos pedaços de peixe ou larvas.</li><li>Teste a linha antes de a deixar na água e ajuste a profundidade com uma pedra.</li></ol>'],
      ['Anzol improvisado', '<p>Um anzol pode ser feito de arame fino dobrado em forma de gancho, com a ponta afiada virada para trás. Uma espinha também serve, mas parte-se com facilidade.</p>']
    ]
  }
};

Object.keys(NOS_NOVOS).forEach(function (k) { NOS[k] = NOS_NOVOS[k]; });

/* Temas novos, por categoria existente */
var EXTRA_SUBS = {
  essenciais: [
    { id: 'essenciais-ceu', nome: 'Sol, estrelas e lua', desc: 'Direção, hora aproximada, estrela polar e fases da lua.',
      itens: ['ceu-sol-direcao', 'ceu-sombra-norte', 'ceu-estrela-polar', 'ceu-hora-sol', 'ceu-lua-fases', 'ceu-lua-orientacao'],
      html: '<p>Sem bússola, o céu dá quase tudo. Comece pelo sol, confirme com a sombra e depois com as estrelas. A lua ajuda a orientar a noite.</p>' },
    { id: 'essenciais-mapa', nome: 'Mapa e bússola', desc: 'Ler um mapa, orientá-lo e fazer uma bússola com um ímã.',
      itens: ['mapa-leitura', 'mapa-bussola'],
      html: '<p>Um mapa só serve se souber onde está. Oriente-o antes de andar.</p>' },
    { id: 'essenciais-higiene', nome: 'Higiene e saneamento', desc: 'Lavar as mãos sem água corrente e montar uma latrina de emergência.',
      itens: ['higiene-maos', 'higiene-latrina'],
      html: '<p>Grande parte das doenças num acampamento vem das mãos e das fezes. Estes dois passos evitam a maioria.</p>' },
    { id: 'essenciais-racionamento', nome: 'Racionamento e stock', desc: 'Quanto dura o que tenho e como dividir.',
      itens: ['racionar'],
      html: '<p>Racionar é fazer a conta antes de precisar. A página Pessoas faz parte dela.</p>' }
  ],
  agua: [
    { id: 'agua-captacao', nome: 'Captar água', desc: 'Recolher água da chuva e encontrar fontes.',
      itens: ['agua-chuva', 'agua-fontes'],
      html: '<p>Antes de procurar mais água, veja o que cai do céu e o que corre no terreno.</p>' }
  ],
  socorros: [
    { id: 'socorros-medicina', nome: 'Medicina sem médico', desc: 'Febre, diarreia, desidratação e entorses.',
      itens: ['med-febre', 'med-diarreia', 'med-entorse'],
      html: '<p>Estes casos aparecem mais do que as emergências. Tratá-los bem evita que se tornem emergências.</p>' }
  ],
  animais: [
    { id: 'animais-armadilhas', nome: 'Armadilhas e pesca sem cana', desc: 'Laços e pesca improvisada, sempre dentro da lei.',
      itens: ['arm-laco', 'pesca-sem-cana'],
      html: '<p>Estas técnicas são de último recurso e estão sujeitas a regras. Confirme a lei antes de as usar.</p>' }
  ]
};
if (typeof NOS_CATEGORIAS !== 'undefined') {
  ['Essenciais', 'Água', 'Primeiros socorros', 'Animais'].forEach(function (n) { if (NOS_CATEGORIAS.indexOf(n) < 0) NOS_CATEGORIAS.push(n); });
}
