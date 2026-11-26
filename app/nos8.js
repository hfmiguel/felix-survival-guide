/* Peixes e marisco: calorias aproximadas por 100 g crus, pesca e apanha, limpeza, conservação e preparação. Em Portugal, a pesca em águas interiores exige licença; no mar e na apanha de bivalves há tamanhos mínimos, limites e zonas proibidas. Confirme as regras atuais no ICNF, no IPMA e na DGRM. */
if (NOS_CATEGORIAS.indexOf('Pesca e marisco') < 0) NOS_CATEGORIAS.push('Pesca e marisco');

var LEGAL_PESCA = '<ul><li>Pesca em rios e lagos exige licença de pesca emitida pelo ICNF, válida por ano. Confirmado.</li><li>Tamanhos mínimos (DGRM, 2026): dourada 19 cm, robalo 36 cm, carapau 15 cm, polvo 750 g, mexilhão 5 cm, amêijoa 4 cm. Confirme para pesca recreativa: a fonte oficial aplica-se sobretudo a embarcações nacionais.</li><li>Bivalves: a apanha só é permitida em zonas classificadas pelo IPMA, com a classe indicada no estado do dia. Se a zona estiver proibida, não apanhe. Licença para apanha recreativa: não confirmado.</li></ul>';

var NOS_PEIXE = {
  'pei-truta': {
    nome: 'Truta-de-rio', cat: 'Pesca e marisco',
    resumo: 'Peixe de água fria e limpa, de carne delicada. Pede cuidado com a limpeza e com a licença.',
    secoes: [
      ['Valor calórico', alimKcal(110, 'Crua, sem cabeça. Cozida ou assada, a gordura concentra-se. Rica em proteína e ómega-3.')],
      ['Pesca e legalidade', LEGAL_PESCA + '<p>Procure em ribeiros de água corrente e fria, em zonas sombrias, ao amanhecer ou ao entardecer.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Escame, raspando do rabo para a cabeça com a faca virada para trás.</div></li><li><div>Faça um corte pela barriga, do ânus até à guelra, e retire as entranhas.</div></li><li><div>Lave por dentro e por fora, e retire a membrana escura da espinha com o dedo.</div></li></ol>'],
      ['Conservação', '<ul><li>Fresca e limpa, no frigorífico 1 a 2 dias, bem embrulhada em gelo ou papel húmido.</li><li>Para durar mais, salgue e seque, ou congele embrulhada.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Tempere por dentro e por fora com sal e ervas, como alecrim ou salsa.</div></li><li><div>Asse numa grelha quente, 4 a 6 minutos de cada lado, até a carne se soltar da espinha.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Peixe de água doce pode ter parasitas. Cozinhe bem. Não coma peixe cru de rio.</p></div>'],
      ['Alternativas', '<p>Para um peixe de sabor parecido, ver {{pei-robalo|robalo}}, que vem do mar.</p>']
    ]
  },

  'pei-barbo': {
    nome: 'Barbo', cat: 'Pesca e marisco',
    resumo: 'Peixe de rio, comum nos cursos de água de Portugal. Tem muitas espinhas finas, por isso prefira cozinhar em molho.',
    secoes: [
      ['Valor calórico', alimKcal(105, 'Cru, sem cabeça. Valor aproximado, varia com a época.')],
      ['Pesca e legalidade', LEGAL_PESCA + '<p>Procure em rios com fundo de areia ou pedra, em zonas de pouca corrente.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Escame e retire as entranhas, como na truta.</div></li><li><div>Lave bem a cavidade.</div></li></ol>'],
      ['Conservação', '<ul><li>No frigorífico, 1 a 2 dias.</li><li>Salgado e seco, dura meses.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Corte às postas, com a espinha dentro.</div></li><li><div>Guise em molho de tomate e cebola, em lume brando, 20 a 25 minutos.</div></li><li><div>Deixe repousar 5 minutos antes de servir. Com o molho, as espinhas amolecem e fica mais fácil de comer.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Peixe de rio pode ter parasitas. Cozinhe bem e não coma cru.</p></div>'],
      ['Alternativas', '<p>Para outra opção de rio, ver {{pei-truta|truta}}.</p>']
    ]
  },

  'pei-carapau': {
    nome: 'Carapau', cat: 'Pesca e marisco',
    resumo: 'Peixe de mar, comum e barato. Fácil de apanhar com linha e de conservar salgado.',
    secoes: [
      ['Valor calórico', alimKcal(100, 'Cru. Frito ou assado, sobe. Fonte de proteína e de ómega-3.')],
      ['Pesca e legalidade', LEGAL_PESCA + '<p>Pesca-se à linha, de costa ou de barco, nas épocas do ano em que anda em cardume.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Corte a cabeça e puxe para tirar as entranhas.</div></li><li><div>Lave bem por dentro, sem deixar sangue.</div></li><li><div>Escame com a faca, da cauda para a cabeça, se for preciso.</div></li></ol>'],
      ['Conservação', '<ul><li>Fresco e limpo, no frigorífico 1 dia.</li><li>Salgado e seco, dura meses. É o método mais tradicional.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Tempere com sal e alho, e passe por farinha de milho se quiser crosta.</div></li><li><div>Frite ou grelhe 3 a 4 minutos de cada lado, até dourar.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Peixe de mar pode ter anisakis, um parasita da carne. <strong>Cozinhe bem</strong>, até o centro ficar opaco. Se for comer cru ou pouco cozido, congele a -20 °C durante 24 horas antes.</p></div>'],
      ['Alternativas', '<p>Para um peixe de mar parecido, ver {{pei-robalo|robalo}}. Para proteína em conserva, ver {{alim-sardinha|sardinha}}.</p>']
    ]
  },

  'pei-robalo': {
    nome: 'Robalo', cat: 'Pesca e marisco',
    resumo: 'Peixe de mar e de estuário, de carne branca e firme. Um dos mais saborosos e fáceis de cozinhar.',
    secoes: [
      ['Valor calórico', alimKcal(97, 'Cru. Grelhado, um pouco mais. Carne magra e de boa qualidade.')],
      ['Pesca e legalidade', LEGAL_PESCA + '<p>Procure em estuários, baías e perto de rochas, na maré cheia.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Escame da cauda para a cabeça, com a faca virada para trás.</div></li><li><div>Faça um corte pela barriga e retire as entranhas.</div></li><li><div>Lave bem e retire o sangue da espinha.</div></li></ol>'],
      ['Conservação', '<ul><li>Fresco, no frigorífico 1 a 2 dias, em gelo.</li><li>Congele inteiro, embrulhado.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Faça dois cortes diagonais na pele, para o calor entrar.</div></li><li><div>Tempere com sal, azeite e limão.</div></li><li><div>Grelhe em brasa ou em frigideira quente, 5 a 7 minutos de cada lado, com a pele para baixo primeiro.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Peixe de mar pode ter anisakis. Cozinhe até o centro ficar opaco. Se for comer cru, congele a -20 °C durante 24 horas.</p></div>'],
      ['Alternativas', '<p>Para uma alternativa de mar, ver {{pei-dourada|dourada}}.</p>']
    ]
  },

  'pei-dourada': {
    nome: 'Dourada', cat: 'Pesca e marisco',
    resumo: 'Peixe de mar, de carne branca e de sabor suave. Muito apreciado grelhado ou no forno.',
    secoes: [
      ['Valor calórico', alimKcal(100, 'Cruda. Assada, mais concentrada. Carne magra.')],
      ['Pesca e legalidade', LEGAL_PESCA + '<p>Procure perto de rochas e de fundos de areia. Tem tamanhos mínimos. Devolva os pequenos.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Escame da cauda para a cabeça.</div></li><li><div>Retire as entranhas pela barriga.</div></li><li><div>Lave bem por dentro e por fora.</div></li></ol>'],
      ['Conservação', '<ul><li>Fresca, no frigorífico 1 dia, em gelo.</li><li>Congele inteira, embrulhada.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Faça três cortes diagonais de cada lado.</div></li><li><div>Tempere com sal, alho e azeite, e encha a barriga com ervas.</div></li><li><div>Asse no forno a 200 °C, 20 a 25 minutos, até a pele dourar.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Como outros peixes de mar, pode ter anisakis. Cozinhe até o centro ficar opaco.</p></div>'],
      ['Alternativas', '<p>Para outro peixe de mar, ver {{pei-robalo|robalo}}.</p>']
    ]
  },

  'mar-polvo': {
    nome: 'Polvo', cat: 'Pesca e marisco',
    resumo: 'Animal de mar, rico em proteína e muito magro. Precisa de cozedura lenta para amaciar.',
    secoes: [
      ['Valor calórico', alimKcal(82, 'Cru. Cozido, a carne concentra-se. Muito magro.')],
      ['Apanha e legalidade', LEGAL_PESCA + '<p>Procure em rochas e poços de maré, à mão ou com gancho. Os limites de apanha de polvo estão em revisão: confirme antes de apanhar.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Vire do avesso e retire as tripas e a tinta.</div></li><li><div>Corte os olhos e o bico, na base dos tentáculos.</div></li><li><div>Lave bem com água corrente.</div></li></ol>'],
      ['Conservação', '<ul><li>Congele a -20 °C durante 24 horas. Ajuda a amaciar e mata parasitas.</li><li>Cozido, no frigorífico 2 a 3 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Mergulhe 3 vezes em água a ferver, e tire, para os tentáculos encolherem.</div></li><li><div>Cozinhe em lume brando, 40 a 60 minutos, até um garfo entrar sem resistência.</div></li><li><div>Arrefeça na própria água, e corte os tentáculos em rodelas.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>O polvo pode ter anisakis. Congele antes e cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para outro animal de mar, ver {{mar-lula|lula}}.</p>']
    ]
  },

  'mar-lula': {
    nome: 'Lula', cat: 'Pesca e marisco',
    resumo: 'Molusco de mar, rápido de cozinhar. Fica dura se for cozida em tempo médio: ou muito depressa, ou muito devagar.',
    secoes: [
      ['Valor calórico', alimKcal(92, 'Crua. Cozida, um pouco mais por peso.')],
      ['Apanha e legalidade', LEGAL_PESCA + '<p>Pesca-se à linha, com isco, ou em redes. Confirme as regras de pesca em vigor.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Puxe a cabeça com os tentáculos para fora do corpo, com as tripas.</div></li><li><div>Retire a pena transparente, de dentro do corpo.</div></li><li><div>Lave bem o corpo por dentro e por fora, e retire a pele.</div></li></ol>'],
      ['Conservação', '<ul><li>Fresca, no frigorífico 1 dia.</li><li>Congele limpa e embrulhada.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Corte o corpo em anéis e os tentáculos em pedaços.</div></li><li><div>Para fritar: 1 a 2 minutos em óleo muito quente.</div></li><li><div>Para guisar: 45 minutos ou mais, em lume brando.</div></li></ol><p class="note">Entre estes dois tempos, a lula fica borrachenta.</p>'],
      ['Riscos e doenças', '<div class="warn"><p>Pode ter anisakis. Congele ou cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para outro animal de mar, ver {{mar-polvo|polvo}}.</p>']
    ]
  },

  'mar-mexilhao': {
    nome: 'Mexilhão', cat: 'Pesca e marisco',
    resumo: 'Bivalve de fácil apanha em rochas. Só apanhe em zonas classificadas: pode acumular toxinas.',
    secoes: [
      ['Valor calórico', alimKcal(86, 'Cru, sem concha. Rico em ferro e vitamina B12.')],
      ['Apanha e legalidade', LEGAL_PESCA + '<p class="warn">Não apanhe em zonas com água descolorida ou com placas de proibição. Maré vermelha, com algas, pode dar toxinas paralisantes, que o cozinhar não destrói.</p>'],
      ['Limpar', '<ol class="steps"><li><div>Deite fora os que estiverem abertos e não fecham ao bater na mesa.</div></li><li><div>Retire a barba, o fio que sai da concha, puxando-o para trás.</div></li><li><div>Raspe as cracas e lave bem.</div></li></ol>'],
      ['Conservação', '<ul><li>Vivos e frescos, guarde no frigorífico 1 a 2 dias, tapados com pano húmido.</li><li>Cozidos, no frigorífico 1 dia.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Ponha numa panela tapada, sem água, com um pouco de vinho e alho.</div></li><li><div>Cozinhe 3 a 5 minutos, até abrirem.</div></li><li><div>Deite fora os que continuarem fechados.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Marisco pode transmitir toxinas (paralisantes, que não se destroem ao cozinhar) e vírus como o norovírus. Só apanhe em zonas classificadas, e cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para outro bivalve, ver {{mar-ameijoa|amêijoa}}.</p>']
    ]
  },

  'mar-ameijoa': {
    nome: 'Amêijoa', cat: 'Pesca e marisco',
    resumo: 'Bivalve de areia, de sabor suave. Tem areia dentro, por isso precisa de ser purgada antes de cozinhar.',
    secoes: [
      ['Valor calórico', alimKcal(74, 'Crua, sem concha.')],
      ['Apanha e legalidade', LEGAL_PESCA + '<p class="warn">Só apanhe em zonas classificadas e fora de proibições. Maré vermelha pode dar toxinas que o cozinhar não destrói.</p>'],
      ['Purgar', '<ol class="steps"><li><div>Deixe em água do mar, ou água salgada fria, durante 1 a 2 horas, para libertarem a areia.</div></li><li><div>Troque a água uma vez a meio.</div></li><li><div>Lave bem antes de cozinhar.</div></li></ol>'],
      ['Conservação', '<ul><li>Vivas, no frigorífico 1 a 2 dias, tapadas com pano húmido.</li><li>Não guarde em água doce: morrem.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Em panela tapada, com um pouco de água ou vinho e alho, 3 a 5 minutos.</div></li><li><div>Deite fora as que não abrirem.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Como outros bivalves, pode transmitir toxinas e vírus. Só apanhe em zonas classificadas, e cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para outro bivalve, ver {{mar-mexilhao|mexilhão}}.</p>']
    ]
  }
};

Object.keys(NOS_PEIXE).forEach(function (k) { NOS[k] = NOS_PEIXE[k]; });

/* Subsecção nova de Comida, com peixes e mariscos em cartões */
var COMIDA_PEIXE = {
  id: 'comida-peixe-marisco',
  nome: 'Peixe e marisco',
  desc: 'Cartões por espécie: pesca ou apanha, limpeza, conservação, preparo e riscos.',
  itens: ['pei-truta', 'pei-barbo', 'pei-carapau', 'pei-robalo', 'pei-dourada', 'mar-polvo', 'mar-lula', 'mar-mexilhao', 'mar-ameijoa'],
  html: '<p>Toque numa espécie para ver as calorias, as regras de pesca ou apanha, como limpar, conservar e preparar.</p>' +
    '<div class="warn"><p>Marisco e peixe de mar podem ter toxinas e parasitas. Só apanhe em zonas classificadas e cozinhe bem.</p></div>'
};
