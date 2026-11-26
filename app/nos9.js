/* Enlatados, fauna e frutas. Calorias aproximadas por 100 g. Épocas para Portugal continental (litoral e interior baixo). Confirme as regras e os dados antes de os usar a sério. */
if (NOS_CATEGORIAS.indexOf('Enlatados') < 0) NOS_CATEGORIAS.push('Enlatados');
if (NOS_CATEGORIAS.indexOf('Fauna') < 0) NOS_CATEGORIAS.push('Fauna');

/* ---------- Enlatados ---------- */
var NOS_ENLATADOS = {
  'enl-atum': {
    nome: 'Atum em conserva', cat: 'Enlatados',
    resumo: 'Proteína pronta a comer, que dura anos fechada. Escolha em azeite ou em água, conforme a dieta.',
    secoes: [
      ['Valor calórico', alimKcal(200, 'Em azeite, escorrido. Em água, escorrido, cerca de 116 kcal. Com o azeite, a conta sobe muito.')],
      ['Como conservar', '<ul><li>Fechada, em local fresco e seco, dura 3 a 5 anos. Confirme a data no rótulo.</li><li>Aberta, tire do metal, guarde num recipiente de vidro ou plástico tapado, no frigorífico, e consuma em 2 a 3 dias.</li><li>Lata abaulada, amolgada com fissuras ou que solte espuma ao abrir: descarte. O botulismo começa assim, e o cheiro nem sempre avisa.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra o azeite ou a água, guardando o azeite se quiser usar.</div></li><li><div>Desfaça com um garfo e misture com ovo, milho ou feijão.</div></li><li><div>Para aquecer, não é preciso cozinhar: já está cozido.</div></li></ol>'],
      ['Alternativas', '<p>Para outra proteína em conserva, ver {{enl-sardinha-lata|sardinha em lata}}. Para proteína vegetal, {{enl-feijao-lata|feijão em lata}}.</p>']
    ]
  },

  'enl-sardinha-lata': {
    nome: 'Sardinha em lata', cat: 'Enlatados',
    resumo: 'Peixe gordo e pronto a comer, com ómega-3 e cálcio das espinhas moles. Dura anos fechada.',
    secoes: [
      ['Valor calórico', alimKcal(208, 'Em azeite, escorrida. Varia com o molho. Em molho de tomate, cerca de 150 kcal.')],
      ['Como conservar', '<ul><li>Fechada, em local fresco e seco, dura 3 a 5 anos.</li><li>Aberta, guarde no frigorífico em recipiente de vidro e consuma em 2 dias.</li><li>Lata abaulada ou com fuga: descarte, sem provar.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra e tire a pele se quiser.</div></li><li><div>Espalhe sobre pão, ou misture com ovos mexidos e cebola.</div></li><li><div>Para um refogado, aqueça em azeite com alho, 2 minutos.</div></li></ol>'],
      ['Alternativas', '<p>Para outra conserva de peixe, ver {{enl-atum|atum em conserva}}. Para o peixe fresco, {{alim-sardinha|sardinha fresca}}.</p>']
    ]
  },

  'enl-feijao-lata': {
    nome: 'Feijão em lata', cat: 'Enlatados',
    resumo: 'Feijão já cozido, pronto em minutos. Uma das fontes de proteína que mais dura.',
    secoes: [
      ['Valor calórico', alimKcal(95, 'Escorrido e cozido. Com o líquido da lata, a conta muda.')],
      ['Como conservar', '<ul><li>Fechada, dura 2 a 5 anos, em local fresco e seco.</li><li>Aberto, tire do metal e guarde tapado no frigorífico. Consuma em 2 a 3 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra e lave o feijão em água corrente.</div></li><li><div>Para sopa, junte ao caldo nos últimos 10 minutos.</div></li><li><div>Para salada, tempere com azeite, sal e cebola picada.</div></li></ol>'],
      ['Alternativas', '<p>Para feijão seco, ver {{alim-feijao|feijão-seco}}, mais barato mas com demolha e cozedura longa.</p>']
    ]
  },

  'enl-grao-lata': {
    nome: 'Grão-de-bico em lata', cat: 'Enlatados',
    resumo: 'Grão-de-bico cozido e pronto. Serve para saladas, guisados e para o tradicional húmus.',
    secoes: [
      ['Valor calórico', alimKcal(130, 'Escorrido e cozido. Com o líquido da lata, a conta muda.')],
      ['Como conservar', '<ul><li>Fechado, dura 2 a 5 anos, em local fresco e seco.</li><li>Aberto, guarde tapado no frigorífico e consuma em 2 a 3 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra e lave bem.</div></li><li><div>Para húmus, triture com azeite, limão, alho e um pouco de tahine ou água do escorrido.</div></li><li><div>Para salada, junte tomate, cebola e azeite.</div></li></ol>'],
      ['Alternativas', '<p>Para o grão seco, ver {{alim-grao-de-bico|grão-de-bico seco}}.</p>']
    ]
  },

  'enl-ervilhas-lata': {
    nome: 'Ervilhas em lata', cat: 'Enlatados',
    resumo: 'Legume cozido e doce, pronto a comer. Acompanha arroz, massa e saladas.',
    secoes: [
      ['Valor calórico', alimKcal(70, 'Escorridas. Com o líquido da lata, a conta muda.')],
      ['Como conservar', '<ul><li>Fechadas, dura 2 a 5 anos, em local fresco e seco.</li><li>Abertas, guarde no frigorífico em recipiente de vidro e consuma em 2 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra e lave.</div></li><li><div>Para arroz, junte nos últimos 3 minutos de cozedura.</div></li><li><div>Para salada, misture com cenoura ralada e azeite.</div></li></ol>'],
      ['Alternativas', '<p>Para um legume fresco, ver {{alim-cenoura|cenoura}}.</p>']
    ]
  },

  'enl-tomate-pelado': {
    nome: 'Tomate pelado em lata', cat: 'Enlatados',
    resumo: 'Tomate inteiro ou em pedaços, pronto para molhos e guisados. Dura mais do que o tomate fresco.',
    secoes: [
      ['Valor calórico', alimKcal(22, 'Muito pouca energia. A força está nas vitaminas e no sabor.')],
      ['Como conservar', '<ul><li>Fechado, dura 1 a 2 anos.</li><li>Aberto, passe para vidro e guarde no frigorífico. Consuma em 2 a 3 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Aqueça azeite e refogue alho e cebola.</div></li><li><div>Junte o tomate, esmague com a colher e deixe reduzir 15 a 20 minutos.</div></li><li><div>Tempere com sal e uma pitada de açúcar, se estiver ácido.</div></li></ol>'],
      ['Alternativas', '<p>Para o tomate fresco, ver {{alim-tomate|tomate}}.</p>']
    ]
  },

  'enl-milho-lata': {
    nome: 'Milho doce em lata', cat: 'Enlatados',
    resumo: 'Milho doce já cozido, pronto a comer. Dá energia e cor às saladas e sopas.',
    secoes: [
      ['Valor calórico', alimKcal(85, 'Escorrido. Com a água ou o xarope da lata, a conta sobe.')],
      ['Como conservar', '<ul><li>Fechado, dura 2 a 5 anos.</li><li>Aberto, passe para recipiente de vidro, no frigorífico, e consuma em 2 dias.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Escorra e lave.</div></li><li><div>Para salada, misture com tomate, cebola e azeite.</div></li><li><div>Para sopa, junte no fim, só para aquecer.</div></li></ol>'],
      ['Alternativas', '<p>Para o milho fresco, ver {{alim-milho|milho}}.</p>']
    ]
  },

  'enl-pessego-calda': {
    nome: 'Pêssego em calda', cat: 'Enlatados',
    resumo: 'Fruta em xarope, doce e calórica. Guarda-se anos, mas tem muito açúcar.',
    secoes: [
      ['Valor calórico', alimKcal(75, 'Escorrido, com o xarope à parte. O xarope sozinho tem muitas calorias.')],
      ['Como conservar', '<ul><li>Fechado, dura 2 a 3 anos.</li><li>Aberto, passe para recipiente de vidro, tapado, e guarde no frigorífico por 2 a 3 dias.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Escorra o xarope, que também pode ser usado para adoçar bebidas, com moderação.</div></li><li><div>Corte às fatias e junte a iogurte ou a papas.</div></li></ol>'],
      ['Alternativas', '<p>Para fruta fresca, ver {{fru-pessego|pêssego}}.</p>']
    ]
  },

  'enl-carne-lata': {
    nome: 'Carne em conserva', cat: 'Enlatados',
    resumo: 'Carne cozida e enlatada, como o corned beef. Muito calórica e salgada. Dura anos e é muito prática.',
    secoes: [
      ['Valor calórico', alimKcal(250, 'Valor médio. Varia muito de marca para marca, por causa da gordura e do sal.')],
      ['Como conservar', '<ul><li>Fechada, dura 3 a 5 anos.</li><li>Aberta, guarde no frigorífico, em recipiente tapado, e consuma em 2 a 3 dias.</li><li>Lata abaulada, com fuga ou cheiro estranho: descarte.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Corte às fatias ou desfaça com um garfo.</div></li><li><div>Frite em lume médio, sem óleo, até criar uma crosta.</div></li><li><div>Para ensopado, junte com batata e cebola, e cozinhe 20 minutos.</div></li></ol>'],
      ['Alternativas', '<p>Para outra proteína em conserva, ver {{enl-atum|atum}}. Para proteína vegetal, {{enl-feijao-lata|feijão em lata}}.</p>']
    ]
  }
};

/* ---------- Fauna ---------- */
var NOS_FAUNA = {
  'fau-raposa': {
    nome: 'Raposa-vermelha', cat: 'Fauna',
    resumo: 'Canídeo comum em Portugal, de caça noturna. Foge das pessoas, mas aproxima-se de lixo e galinheiros.',
    secoes: [
      ['Como reconhecer', '<p>Pelagem ruiva, focinho fino, cauda grossa e branca na ponta. As patas são pretas.</p>'],
      ['Onde vive', '<p>Matos, bosques, campos e zonas urbanas. Ativa sobretudo de noite e ao amanhecer.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Pegadas parecidas com as do cão, mas mais alinhadas. Ver a secção de pegadas, em Animais.</li><li>Não se aproxime de uma raposa, mesmo que pareça mansa: pode estar doente.</li><li>Proteja galinhas e restos de comida, porque atraem a raposa.</li></ul>'],
      ['Riscos e como agir', '<p>A raiva ainda ocorre em animais selvagens em zonas de risco. Se uma raposa morder ou arranhar, lave bem a ferida com água e sabão e procure atendimento médico o quanto antes.</p>']
    ]
  },

  'fau-texugo': {
    nome: 'Texugo', cat: 'Fauna',
    resumo: 'Mamífero de cara listrada, escavador e de hábitos noturnos. Raramente se vê.',
    secoes: [
      ['Como reconhecer', '<p>Corpo baixo e forte, com faixas brancas e pretas na cabeça. Patas curtas e garras grandes para cavar.</p>'],
      ['Onde vive', '<p>Matos e bosques com solo fofo. Faz tocas com várias entradas, chamadas tocas de texugo.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>As garras e as tocas são sinais úteis de presença: ver a secção de pegadas, em Animais.</li><li>Não se deve entrar numa toca. Pode haver animais dentro.</li></ul>'],
      ['Riscos e como agir', '<p>Texugos podem morder se estiverem encurralados. Afaste-se devagar, sem correr nem gritar.</p>']
    ]
  },

  'fau-ourico': {
    nome: 'Ouriço-cacheiro', cat: 'Fauna',
    resumo: 'Pequeno mamífero coberto de espinhos. Enrola-se em bola quando se sente ameaçado.',
    secoes: [
      ['Como reconhecer', '<p>Corpo redondo, coberto de espinhos castanhos e brancos, focinho pontiagudo e patas curtas.</p>'],
      ['Onde vive', '<p>Matos, sebes, jardins e campos. Ativo de noite, procura insetos, caracóis e pequenos animais.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Pode ser apanhado à mão com luvas, enrolado em bola. Não é comestível em termos práticos: a caça de pequenos mamíferos depende da licença e das épocas (ver a secção de caça).</li><li>Ajuda a controlar caracóis e insetos nos campos.</li></ul>'],
      ['Riscos e como agir', '<p>Os espinhos podem entrar na pele. Não pegue sem luvas. Se se espetar, retire os espinhos com uma pinça e lave a ferida.</p>']
    ]
  },

  'fau-morcego': {
    nome: 'Morcego-comum', cat: 'Fauna',
    resumo: 'O morcego mais comum em Portugal. Come insetos aos milhares por noite, por isso é um aliado.',
    secoes: [
      ['Como reconhecer', '<p>Pequeno, com cerca de 4 cm de corpo e uma envergadura de 20 cm. Voo rápido e irregular, perto de casas e de árvores.</p>'],
      ['Onde vive', '<p>Sótãos, fendas de edifícios, pontes e árvores. Procura insetos perto de luzes e de água.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Um abrigo de morcegos é sinal de muitos insetos nas redondezas.</li><li>Não o deve perturbar nem dormir em grutas com colónias.</li></ul>'],
      ['Riscos e como agir', '<p>Morcegos podem transmitir raiva. Nunca pegue num morcego à mão. Se for mordido ou tiver contacto com a saliva, lave a zona com água e sabão e procure atendimento médico.</p>']
    ]
  },

  'fau-cegonha': {
    nome: 'Cegonha-branca', cat: 'Fauna',
    resumo: 'Ave de grande porte que faz ninhos no alto de postes, torres e chaminés. Protegida em Portugal.',
    secoes: [
      ['Como reconhecer', '<p>Branca com as asas pretas nas pontas e bico vermelho e comprido. Voa com o pescoço esticado e as patas para trás.</p>'],
      ['Onde vive', '<p>Campos alagados, arrozais, pântanos e zonas agrícolas. Faz ninhos grandes em lugares altos.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Os campos húmidos onde pousa são sinal de água por perto.</li><li>É protegida: não se caça nem se perturba o ninho.</li></ul>'],
      ['Riscos e como agir', '<p>Não há riscos graves. Mantenha distância dos ninhos, sobretudo na época de cria.</p>']
    ]
  },

  'fau-lince': {
    nome: 'Lince-ibérico', cat: 'Fauna',
    resumo: 'Felino raro e ameaçado, exclusivo da Península Ibérica. Em perigo de extinção e protegido.',
    secoes: [
      ['Como reconhecer', '<p>Felino de porte médio, com tufos pretos nas orelhas, pelagem manchada e cauda curta.</p>'],
      ['Onde vive', '<p>Matos mediterrânicos densos, em zonas do sul e do centro-oeste da Península. É muito raro.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>É espécie protegida. Não se caça, não se persegue e não se mata, mesmo que cause problemas.</li><li>Se vir um, avise as autoridades (ICNF), em vez de se aproximar.</li></ul>'],
      ['Riscos e como agir', '<p>O lince só ataca se estiver encurralado. Mantenha distância, não corra e não lhe dê as costas.</p>']
    ]
  },

  'fau-escorpiao': {
    nome: 'Escorpião-amarelo', cat: 'Fauna',
    resumo: 'Escorpião comum em Portugal, de cauda fina e pinças pequenas. A picada é dolorosa, mas raramente perigosa para adultos saudáveis.',
    secoes: [
      ['Como reconhecer', '<p>Pequeno, cor amarela ou castanha clara, com cauda longa e curvada e pinças finas.</p>'],
      ['Onde vive', '<p>Sob pedras, troncos, lixo e entulho, sobretudo de noite. Gosta de calor.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Sacudir roupa e calçado antes de vestir: ver a secção de escorpiões e aranhas, em Animais.</li><li>Não mexa em pedras com as mãos. Use uma vara ou um pau.</li></ul>'],
      ['Riscos e como agir', '<p>A picada causa dor intensa, dormência e inchaço. Lave com água e sabão, aplique frio por cima sem gelo direto e tome um analgésico. Procure atendimento se houver falta de ar, vómitos, muita agitação ou se a dor não passar. Se houver rede, ligue 112.</p>']
    ]
  },

  'fau-vibora': {
    nome: 'Víbora-cornuda', cat: 'Fauna',
    resumo: 'Cobra venenosa de pequeno porte, com um pequeno "corno" acima dos olhos. Mordidas são graves e precisam de atendimento.',
    secoes: [
      ['Como reconhecer', '<p>Pequena, com cerca de 60 cm, cor cinzenta ou castanha e padrão em zigue-zague. O "corno" acima dos olhos é a marca mais clara.</p>'],
      ['Onde vive', '<p>Matos, pedras e zonas secas e arenosas, sobretudo no sul e no interior.</p>'],
      ['Ligação com a sobrevivência', '<ul><li>Mantenha-se fora da vegetação alta sem olhar onde pisa. Use botas.</li><li>Não tente apanhar nem matar. A maioria das mordidas acontece quando a cobra é pisada.</li></ul>'],
      ['Riscos e como agir', '<p>Imobilize a zona da mordida, sem torniquete e sem cortar ou chupar. Retire anéis e relógio, mantenha a pessoa calma e deitada. Procure atendimento o quanto antes. Se houver rede, ligue 112. Se não houver, a pessoa deve ser levada com cuidado para um centro de saúde.</p>']
    ]
  }
};

/* ---------- Frutas ---------- */
var NOS_FRUTAS = {
  'fru-pera': {
    nome: 'Pera', cat: 'Frutas',
    resumo: 'Fruta doce e fácil de conservar. Dá energia e fibra.',
    secoes: [
      ['Valor calórico', alimKcal(57, 'Crua, com casca. Rica em fibra e em água.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> novembro a fevereiro, em solo fundo e drenado.</li><li><strong>Colher:</strong> agosto a setembro, quando a fruta se solta com um ligeiro puxão.</li></ul><p>A árvore demora 4 a 6 anos a dar fruta. Plante um enxerto.</p>'],
      ['Como conservar', '<ul><li>À temperatura ambiente, aguenta 1 a 2 semanas.</li><li>Em local fresco e húmido, aguenta mais tempo.</li><li>Para conservar, seque em fatias ou faça compota.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave bem e corte ao meio.</div></li><li><div>Retire o miolo e as sementes.</div></li><li><div>Para compota, cozinhe com um pouco de açúcar e limão.</div></li></ol>'],
      ['Alternativas', '<p>Para outra fruta de pomar, ver {{maca|maçã}}.</p>']
    ]
  },

  'fru-pessego': {
    nome: 'Pêssego', cat: 'Frutas',
    resumo: 'Fruta de verão, macia e perfumada. Estraga depressa, por isso consuma logo.',
    secoes: [
      ['Valor calórico', alimKcal(39, 'Cru, com casca. Rico em vitamina A e em água.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> fevereiro a março.</li><li><strong>Colher:</strong> julho a agosto, quando a cor de fundo passa de verde a amarelo.</li></ul>'],
      ['Como conservar', '<ul><li>À temperatura ambiente, 2 a 3 dias, até amadurecer.</li><li>Maduro, no frigorífico, até 5 dias.</li><li>Para durar meses, faça compota ou seque.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave e corte à volta do caroço.</div></li><li><div>Para remover a casca, escalde 30 segundos em água a ferver e passe por água fria.</div></li></ol><p class="note">O caroço, as sementes e as folhas contêm compostos que libertam cianeto. Não os parta nem os coma.</p>'],
      ['Alternativas', '<p>Para outra fruta de caroço, ver {{fru-ameixa|ameixa}} e {{fru-cereja|cereja}}.</p>']
    ]
  },

  'fru-ameixa': {
    nome: 'Ameixa', cat: 'Frutas',
    resumo: 'Fruta de caroço, boa seca ou em compota. Conserva-se bem depois de passada por calor.',
    secoes: [
      ['Valor calórico', alimKcal(46, 'Crua. Seca, passa dos 240 kcal, porque perde água.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> novembro a fevereiro.</li><li><strong>Colher:</strong> junho a agosto.</li></ul>'],
      ['Como conservar', '<ul><li>Fresca, no frigorífico, 1 semana.</li><li>Seca ao sol ou no forno a baixa temperatura, dura meses em local seco.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave e tire o caroço.</div></li><li><div>Para secar, corte ao meio, ponha ao sol 3 a 5 dias, virando de vez em quando.</div></li></ol><p class="note">Não parta os caroços: contêm compostos que libertam cianeto.</p>'],
      ['Alternativas', '<p>Para outra fruta de caroço, ver {{fru-pessego|pêssego}}.</p>']
    ]
  },

  'fru-cereja': {
    nome: 'Cereja', cat: 'Frutas',
    resumo: 'Fruta de primavera, doce e rápida de estragar. Boa fresca ou em conserva.',
    secoes: [
      ['Valor calórico', alimKcal(63, 'Crua, com caroço. Tirado o caroço, pouco muda.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> novembro a fevereiro.</li><li><strong>Colher:</strong> maio a junho.</li></ul>'],
      ['Como conservar', '<ul><li>No frigorífico, 3 a 5 dias, sem lavar antes.</li><li>Congeladas, sem caroço, duram meses.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave e retire o pé.</div></li><li><div>Para tirar o caroço, use um palito ou um tirador.</div></li><li><div>Para compota, cozinhe com açúcar 15 a 20 minutos.</div></li></ol><p class="note">Os caroços contêm amigdalina, que libera cianeto. Não os coma nem os esmague.</p>'],
      ['Alternativas', '<p>Para outra fruta de caroço, ver {{fru-pessego|pêssego}}.</p>']
    ]
  },

  'fru-amora': {
    nome: 'Amora-silvestre', cat: 'Frutas',
    resumo: 'Fruta silvestre, abundante nas silvas. Muito doce, com vitamina C e antioxidantes.',
    secoes: [
      ['Valor calórico', alimKcal(43, 'Crua. Densa em fibra e de sabor doce.')],
      ['Quando apanhar', '<ul><li><strong>Apanhar:</strong> agosto a outubro, quando estão pretas e se soltam sem esforço.</li></ul><p>As silvas crescem em quase todo o lado. Procure longe de estradas, por causa da poluição.</p>'],
      ['Como conservar', '<ul><li>Fresca, no frigorífico, 2 dias.</li><li>Congelada, aguenta meses.</li><li>Em compota, dura o inverno.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave em água corrente, com cuidado para não esmagar.</div></li><li><div>Para compota, cozinhe com açúcar e um pouco de limão 15 minutos.</div></li></ol>'],
      ['Alternativas', '<p>Para outra fruta silvestre, ver {{medronho|medronho}}.</p>']
    ]
  },

  'fru-roma': {
    nome: 'Romã', cat: 'Frutas',
    resumo: 'Fruta de casca dura, cheia de grãos vermelhos e doces. Muito refrescante, dura bem.',
    secoes: [
      ['Valor calórico', alimKcal(83, 'Crua, só os grãos. A casca não se come.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> fevereiro a março, em local quente.</li><li><strong>Colher:</strong> setembro a novembro, quando a casca racha.</li></ul>'],
      ['Como conservar', '<ul><li>Inteira, em local fresco, aguenta 1 a 2 meses.</li><li>Os grãos, no frigorífico, 3 a 5 dias.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Corte a coroa e faça cortes na casca em quatro partes.</div></li><li><div>Mergulhe em água e separe os grãos com as mãos. As partes brancas amargam.</div></li></ol>'],
      ['Alternativas', '<p>Para outra fruta de verão, ver {{fru-pessego|pêssego}}.</p>']
    ]
  },

  'fru-nespera': {
    nome: 'Nêspera', cat: 'Frutas',
    resumo: 'Fruta de maio e junho, de polpa suave e azeda. Muito apreciada em compota.',
    secoes: [
      ['Valor calórico', alimKcal(47, 'Crua. Sobe em compota, por causa do açúcar.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> outubro a fevereiro.</li><li><strong>Colher:</strong> maio a junho.</li></ul>'],
      ['Como conservar', '<ul><li>Fresca, 3 a 5 dias.</li><li>Em compota, dura meses.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave e retire a casca, se preferir.</div></li><li><div>Retire os caroços grandes, que são duros e não se comem.</div></li><li><div>Coma fresca, ou faça compota com açúcar e limão.</div></li></ol>'],
      ['Alternativas', '<p>Para outra fruta de pomar, ver {{fru-pera|pera}}.</p>']
    ]
  },

  'fru-uva': {
    nome: 'Uva', cat: 'Frutas',
    resumo: 'Fruta de videira, doce e fácil de comer. Seca e vira passa, que dura meses.',
    secoes: [
      ['Valor calórico', alimKcal(69, 'Crua. Seca, passa dos 290 kcal, porque perde água.')],
      ['Quando plantar e colher', '<ul><li><strong>Plantar:</strong> novembro a fevereiro, em solo bem drenado.</li><li><strong>Colher:</strong> agosto a outubro, quando os bagos estão doces e se soltam do cacho.</li></ul>'],
      ['Como conservar', '<ul><li>No frigorífico, em saco, 1 a 2 semanas.</li><li>Seca ao sol, vira passa e dura meses.</li></ul>'],
      ['Como comer', '<ol class="steps"><li><div>Lave em água corrente.</div></li><li><div>Para passas, espalhe em tabuleiro ao sol 5 a 10 dias, até enrugar.</div></li></ol><p class="note">As sementes podem ser engolidas, mas não é preciso mastigá-las.</p>'],
      ['Alternativas', '<p>Para outra fruta de verão, ver {{fru-pessego|pêssego}}.</p>']
    ]
  }
};

Object.keys(NOS_ENLATADOS).forEach(function (k) { NOS[k] = NOS_ENLATADOS[k]; });
Object.keys(NOS_FAUNA).forEach(function (k) { NOS[k] = NOS_FAUNA[k]; });
Object.keys(NOS_FRUTAS).forEach(function (k) { NOS[k] = NOS_FRUTAS[k]; });

var COMIDA_ENLATADOS = {
  id: 'comida-enlatados',
  nome: 'Enlatados',
  desc: 'Conservas que duram anos: peixe, leguminosas, legumes, fruta e carne.',
  itens: ['enl-atum', 'enl-sardinha-lata', 'enl-feijao-lata', 'enl-grao-lata', 'enl-ervilhas-lata', 'enl-tomate-pelado', 'enl-milho-lata', 'enl-pessego-calda', 'enl-carne-lata'],
  html: '<p>Toque num enlatado para ver as calorias por 100 g, como conservar depois de aberto e como preparar.</p>'
};

var ANIMAIS_FAUNA = {
  id: 'animais-fauna',
  nome: 'Fauna: reconhecer e conviver',
  desc: 'Mamíferos, aves e peçonhentos de Portugal: como reconhecer e como agir.',
  itens: ['fau-raposa', 'fau-texugo', 'fau-ourico', 'fau-morcego', 'fau-cegonha', 'fau-lince', 'fau-escorpiao', 'fau-vibora'],
  html: '<p>Toque num animal para ver como o reconhecer, onde vive e como agir se o encontrar.</p>'
};

var FRUTAS_CATEGORIA = {
  id: 'frutas',
  nome: 'Frutas',
  desc: 'Frutas de pomar, de verão e silvestres, com calorias, época, conservação e como comer.',
  subs: [
    { id: 'frutas-lista', nome: 'Todas as frutas', desc: 'Pomar, verão e silvestres. Calorias, época e conservação.',
      itens: ['laranja', 'banana', 'melancia', 'limao', 'morango', 'maca', 'figo', 'medronho',
        'fru-pera', 'fru-pessego', 'fru-ameixa', 'fru-cereja', 'fru-amora', 'fru-roma', 'fru-nespera', 'fru-uva'],
      html: '<p>Toque numa fruta para ver as calorias por 100 g, a época de plantio e colheita, como conservar e como comer. Atenção aos caroços de frutas como o pêssego, a ameixa e a cereja: contêm compostos que libertam cianeto.</p>' }
  ]
};
