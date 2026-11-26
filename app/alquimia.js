/* Alquimia: receitas guiadas de preparos de plantas e fogo, com passos, alternativas e temporizadores.
   Só entram receitas com fonte. Tempos sem fonte são definidos por quem usa o temporizador.
   Fora deste módulo, e de todo o guia: pólvora, fósforo e preparos químicos ou de medicamentos.
   As preparações ficam guardadas neste aparelho (localStorage), se o navegador deixar. */

var ALQ_RECEITAS = [
  // ---------- Alimentação ----------
  {
    id: 'soro-reidratacao', sub: 'alimentacao', titulo: 'Soro de reidratação oral', pagina: 'op-soro-reidratacao',
    ingredientes: [
      { id: 'pacote', nome: 'Pacote de SRO', quantidade: 1, unidade: 'pacote' },
      { id: 'agua', nome: 'Água limpa', quantidade: 1, unidade: 'litro' }
    ],
    avisos: ['Sumos e bebidas muito açucaradas podem piorar a diarreia, segundo a OMS.', 'Se a pessoa estiver muito sonolenta ou inconsciente, não conseguir beber ou a pele voltar muito devagar ao ser beliscada, é urgente. Ligue 112 se houver rede.'],
    passos: [
      { id: '1', texto: 'Dilua um pacote de SRO em 1 litro de água limpa, como indica o texto da OMS.', tipo: 'preparar', ingredientes: ['pacote', 'agua'] },
      { id: '2', texto: 'Dê em pequenos goles. Crianças com menos de 2 anos: 50 a 100 ml após cada evacuação líquida. Com 2 anos ou mais: 100 a 200 ml.', tipo: 'generico', ingredientes: [] },
      { id: '3', texto: 'Adultos: a dose ainda não está verificada nesta fonte. Procure um profissional se tiver muitas evacuações, muita sede, olhos fundos, não conseguir beber, não melhorar em 3 dias ou tiver febre.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'ovo-cozido', sub: 'alimentacao', titulo: 'Ovo cozido', pagina: 'alim-ovo',
    ingredientes: [
      { id: 'ovo', nome: 'Ovo', quantidade: '', unidade: '', pagina: 'alim-ovo' },
      { id: 'agua', nome: 'Água, e um copo com água para o teste', quantidade: '', unidade: '' }
    ],
    avisos: ['Não coma ovos crus ou com a gema mole se forem de origem duvidosa: podem ter salmonela.'],
    passos: [
      { id: '1', texto: 'Teste da água: ponha o ovo num copo de água. Se afundar e ficar deitado, está fresco. Se ficar de pé, ainda é bom. Se boiar, deite fora.', tipo: 'preparar', ingredientes: ['ovo'] },
      { id: '2', texto: 'Cozinhe até a clara e a gema firmarem. O tempo não está indicado na ficha: defina o que usa.', tipo: 'ferver', cronometro: true, ingredientes: ['ovo', 'agua'] }
    ]
  },
  {
    id: 'feijao-cozido', sub: 'alimentacao', titulo: 'Feijão-seco cozido', pagina: 'alim-feijao',
    ingredientes: [
      { id: 'feijao', nome: 'Feijão-seco', quantidade: 'por confirmar', unidade: '', pagina: 'alim-feijao' },
      { id: 'agua', nome: 'Água limpa', quantidade: 'por confirmar', unidade: '' }
    ],
    avisos: ['O feijão cru ou mal cozido pode ser tóxico, sobretudo o vermelho. Não coma feijão cru.'],
    passos: [
      { id: '1', texto: 'Veja se há furos ou pó, sinais de caruncho. Se houver, descarte.', tipo: 'preparar', ingredientes: ['feijao'] },
      { id: '2', texto: 'Leve à fervura com água limpa. A fervura bem feita destrói a toxina. O tempo não está indicado na ficha: defina o que usa.', tipo: 'ferver', cronometro: true, ingredientes: ['feijao', 'agua'] },
      { id: '3', texto: 'Só coma depois de bem cozido.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'arroz-cozido', sub: 'alimentacao', titulo: 'Arroz cozido, guardado com segurança', pagina: 'alim-arroz',
    ingredientes: [{ id: 'arroz', nome: 'Arroz', quantidade: 'por confirmar', unidade: '', pagina: 'alim-arroz' }],
    avisos: ['Cozido, o arroz não pode ficar à temperatura ambiente mais de 1 a 2 horas: uma bactéria sobrevive ao calor e causa vómitos.'],
    passos: [
      { id: '1', texto: 'Cozinhe o arroz.', tipo: 'ferver', ingredientes: ['arroz'] },
      { id: '2', texto: 'Arrefeça depressa e guarde no frigorífico. O temporizador marca 1 hora, o início do intervalo de 1 a 2 horas.', tipo: 'repousar', duracao_seg: 3600, ingredientes: [] },
      { id: '3', texto: 'Ao comer, reaqueça até ficar muito quente.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'cebola-curar', sub: 'alimentacao', titulo: 'Curar e guardar cebola', pagina: 'alim-cebola',
    ingredientes: [{ id: 'cebola', nome: 'Cebolas', quantidade: '', unidade: '', pagina: 'alim-cebola' }],
    avisos: [],
    passos: [
      { id: '1', texto: 'Cura: deixe ao sol cerca de 1 semana, até a casca ficar seca e estalar.', tipo: 'generico', ingredientes: ['cebola'] },
      { id: '2', texto: 'Guarde seca e bem ventilada, em rede ou em cesto. Aguenta meses.', tipo: 'repousar', ingredientes: ['cebola'] },
      { id: '3', texto: 'Não guarde junto com batatas: a humidade e os gases fazem as duas estragarem.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'abobora-curar', sub: 'alimentacao', titulo: 'Curar e guardar abóbora', pagina: 'alim-abobora',
    ingredientes: [{ id: 'abobora', nome: 'Abóboras', quantidade: '', unidade: '', pagina: 'alim-abobora' }],
    avisos: ['Não guarde com ferimentos: a parte danificada apodrece e contamina o resto.'],
    passos: [
      { id: '1', texto: 'Cura: deixe ao sol 1 a 2 semanas, para a casca endurecer.', tipo: 'generico', ingredientes: ['abobora'] },
      { id: '2', texto: 'Guarde em local seco, fresco e ventilado, entre 10 e 15 °C. Aguenta vários meses.', tipo: 'repousar', ingredientes: ['abobora'] }
    ]
  },
  {
    id: 'tomate-secar', sub: 'alimentacao', titulo: 'Secar tomate ao sol', pagina: 'alim-tomate',
    ingredientes: [{ id: 'tomate', nome: 'Tomates maduros', quantidade: '', unidade: '', pagina: 'alim-tomate' }],
    avisos: [],
    passos: [
      { id: '1', texto: 'Corte o tomate em fatias finas.', tipo: 'picar', ingredientes: ['tomate'] },
      { id: '2', texto: 'Seque ao sol. Para durar meses, é a forma indicada na ficha. O tempo não está indicado: defina o que usa.', tipo: 'repousar', cronometro: true, ingredientes: ['tomate'] }
    ]
  },
  {
    id: 'castanha-secar', sub: 'alimentacao', titulo: 'Secar castanha-portuguesa', pagina: 'alim-castanha',
    ingredientes: [{ id: 'castanha', nome: 'Castanhas-portuguesas', quantidade: '', unidade: '', pagina: 'alim-castanha' }],
    avisos: ['As castanhas-da-índia (género Aesculus) são tóxicas e parecem-se com a castanha-portuguesa. Só coma as que reconhecer com certeza, e nunca as cruas.'],
    passos: [
      { id: '1', texto: 'Escolha só as castanhas que reconhece com certeza.', tipo: 'generico', ingredientes: ['castanha'] },
      { id: '2', texto: 'Para durar meses, seque ao sol ou ao lume brando.', tipo: 'repousar', ingredientes: ['castanha'] },
      { id: '3', texto: 'Guarde em local seco e ventilado.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'mel-bebida', sub: 'alimentacao', titulo: 'Mel em bebida morna', pagina: 'alim-mel',
    ingredientes: [{ id: 'mel', nome: 'Mel', quantidade: '', unidade: '', pagina: 'alim-mel' }],
    avisos: ['Não dê mel a bebés com menos de 1 ano: pode ter esporos de bactérias que causam botulismo infantil.'],
    passos: [
      { id: '1', texto: 'Junte o mel a bebidas mornas ou a papas.', tipo: 'misturar', ingredientes: ['mel'] },
      { id: '2', texto: 'Não ferva com o mel: o calor destrói parte do aroma e das propriedades.', tipo: 'generico', ingredientes: [] },
      { id: '3', texto: 'Se cristalizar, aqueça em banho-maria a 40 °C no máximo, sem ferver.', tipo: 'generico', ingredientes: ['mel'] }
    ]
  },
  {
    id: 'batata-guardar', sub: 'alimentacao', titulo: 'Guardar batata', pagina: 'alim-batata',
    ingredientes: [{ id: 'batata', nome: 'Batatas', quantidade: '', unidade: '', pagina: 'alim-batata' }],
    avisos: ['O verde da batata tem solanina, tóxica em quantidade. Corte fora as partes verdes antes de cozinhar.'],
    passos: [
      { id: '1', texto: 'Guarde em local escuro, fresco e arejado, entre 4 e 10 °C. A luz faz a batata ficar verde.', tipo: 'repousar', ingredientes: ['batata'] },
      { id: '2', texto: 'Não guarde junto com cebolas: a cebola acelera a germinação da batata.', tipo: 'generico', ingredientes: [] },
      { id: '3', texto: 'Retire as que estiverem verdes, com brotos ou danificadas.', tipo: 'escorrer', ingredientes: ['batata'] }
    ]
  },
  {
    id: 'sardinha-fresca', sub: 'alimentacao', titulo: 'Sardinha fresca', pagina: 'alim-sardinha',
    ingredientes: [{ id: 'sardinha', nome: 'Sardinhas frescas', quantidade: '', unidade: '', pagina: 'alim-sardinha' }],
    avisos: ['Peixe mal conservado acumula histamina, que causa intoxicação mesmo depois de cozido. Se tiver sabor azedo ou picante, não coma.'],
    passos: [
      { id: '1', texto: 'Limpe logo.', tipo: 'picar', ingredientes: ['sardinha'] },
      { id: '2', texto: 'Arrefeça e consuma no próprio dia ou no seguinte.', tipo: 'repousar', ingredientes: ['sardinha'] }
    ]
  },
  {
    id: 'azeite-cozinhar', sub: 'alimentacao', titulo: 'Azeite: cozinhar sem estragar', pagina: 'alim-azeite',
    ingredientes: [{ id: 'azeite', nome: 'Azeite', quantidade: '', unidade: '', pagina: 'alim-azeite' }],
    avisos: ['Não aqueça o azeite até fumar.'],
    passos: [
      { id: '1', texto: 'Para cozinhar, use lume médio.', tipo: 'preparar', ingredientes: ['azeite'] },
      { id: '2', texto: 'Para dar sabor, junte no fim, fora do lume.', tipo: 'misturar', ingredientes: ['azeite'] },
      { id: '3', texto: 'Guarde em garrafa escura ou lata, fechada, longe do fogão e da luz. Cheiro a verniz, a cera ou a ranço significa que estragou.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'camomila', sub: 'alimentacao', titulo: 'Infusão de camomila', pagina: 'prep-infusao',
    ingredientes: [
      { id: 'flor', nome: 'Flor de camomila seca', quantidade: '1,5 a 4', unidade: 'g por chávena (150 ml)', pagina: 'prep-camomila-dose' },
      { id: 'agua', nome: 'Água limpa a ferver', quantidade: 150, unidade: 'ml por chávena' }
    ],
    avisos: ['Não use se for alérgico a plantas da família das margaridas (Asteraceae).', 'Crianças têm doses muito mais baixas: ver a ficha de doses e cuidados.'],
    passos: [
      { id: '1', texto: 'Pese ou meça 1,5 a 4 g de flor seca.', tipo: 'preparar', grupo: 'base', ingredientes: ['flor'] },
      { id: '2', texto: 'Leve 150 ml de água a ferver.', tipo: 'ferver', grupo: 'base', ingredientes: ['agua'] },
      { id: '3', texto: 'Deite a água sobre a flor. Tempo de infusão: por confirmar. Defina o tempo que usa.', tipo: 'repousar', depende_de: ['1', '2'], cronometro: true, ingredientes: ['flor', 'agua'] },
      { id: '4', texto: 'Coe e beba. Até 3 a 4 chávenas por dia, para adultos.', tipo: 'escorrer', depende_de: ['3'], ingredientes: [] }
    ]
  },
  {
    id: 'decocao', sub: 'alimentacao', titulo: 'Decocção de raízes e cascas', pagina: 'prep-decocao',
    ingredientes: [
      { id: 'planta', nome: 'Raiz ou casca da planta, seca', quantidade: 'por confirmar', unidade: '' },
      { id: 'agua', nome: 'Água limpa', quantidade: 'por confirmar', unidade: '' }
    ],
    avisos: ['Por confirmar: quantidades, tempo de fervura e dose por idade. Não use sem esses valores confirmados.'],
    passos: [
      { id: '1', texto: 'Parta a raiz ou a casca em pedaços pequenos.', tipo: 'preparar', ingredientes: ['planta'] },
      { id: '2', texto: 'Leve a água com a planta a ferver. Tempo de fervura: por confirmar. Defina o tempo que usa.', tipo: 'ferver', cronometro: true, ingredientes: ['planta', 'agua'] },
      { id: '3', texto: 'Retire a planta e coe o líquido.', tipo: 'escorrer', ingredientes: [] }
    ]
  },
  {
    id: 'macerado', sub: 'alimentacao', titulo: 'Maceração a frio', pagina: 'prep-maceracao',
    ingredientes: [
      { id: 'planta', nome: 'Planta seca', quantidade: 'por confirmar', unidade: '' },
      { id: 'agua', nome: 'Água fria ou à temperatura ambiente', quantidade: 'por confirmar', unidade: '' }
    ],
    avisos: ['Por confirmar: quantidades, tempo de maceração e dose. Não use sem esses valores confirmados.'],
    passos: [
      { id: '1', texto: 'Ponha a planta em água fria ou à temperatura ambiente.', tipo: 'preparar', ingredientes: ['planta', 'agua'] },
      { id: '2', texto: 'Tempo de maceração: por confirmar. Defina o tempo que usa.', tipo: 'repousar', cronometro: true, ingredientes: [] },
      { id: '3', texto: 'Coe e use o líquido.', tipo: 'escorrer', ingredientes: [] }
    ]
  },
  // ---------- Ciência ----------
  {
    id: 'fogo-arco-fuso', sub: 'ciencia', titulo: 'Fogo com arco e fuso', pagina: 'fogo-arco-fuso',
    ingredientes: [
      { id: 'tabua', nome: 'Tábua de tília seca e morta', quantidade: '15 a 16', unidade: 'mm de espessura', pagina: 'fogo-arco-fuso',
        alternativas: [
          { nome: 'Tábua de salgueiro seca e morta', quantidade: '15 a 16', unidade: 'mm' },
          { nome: 'Tábua de sicómoro seca e morta', quantidade: '15 a 16', unidade: 'mm' }
        ] },
      { id: 'fuso', nome: 'Fuso da mesma madeira seca', quantidade: '15 a 18', unidade: 'cm, cerca de 2 cm de espessura' },
      { id: 'arco', nome: 'Arco rígido com cordão', quantidade: '', unidade: '' },
      { id: 'tinder', nome: 'Tinder fino de casca de tília', quantidade: '', unidade: '',
        alternativas: [
          { nome: 'Tinder de casca de clematite', quantidade: '', unidade: '' },
          { nome: 'Tinder de casca de madressilva', quantidade: '', unidade: '' }
        ] }
    ],
    avisos: ['Não use madeira húmida: a do chão costuma estar húmida.', 'Soprar com cuidado, sem muito perto da brasa.'],
    passos: [
      { id: '1', texto: 'Queime um círculo do tamanho do fuso na tábua.', tipo: 'preparar', ingredientes: ['tabua', 'fuso'] },
      { id: '2', texto: 'Corte um entalhe no centro do círculo, com cerca de 1/8 do círculo.', tipo: 'picar', ingredientes: ['tabua'] },
      { id: '3', texto: 'Coloque uma base por baixo do entalhe e gire com pressão forte para baixo. Continue até o pó fumegar sozinho.', tipo: 'misturar', cronometro: true, ingredientes: ['fuso', 'arco'] },
      { id: '4', texto: 'Deixe a brasa formar-se e retire a tábua com cuidado.', tipo: 'repousar', ingredientes: ['tabua'] },
      { id: '5', texto: 'Ponha a brasa no centro do tinder, feche-o com cuidado e sopre devagar.', tipo: 'generico', ingredientes: ['tinder'] }
    ]
  },
  {
    id: 'fogueira-piramide', sub: 'ciencia', titulo: 'Fogueira em pirâmide', pagina: 'guia-fogueira-piramide',
    ingredientes: [
      { id: 'base', nome: 'Dois troncos ou ramos grossos, paralelos', quantidade: 2, unidade: '' },
      { id: 'camadas', nome: 'Ramos mais finos, em camadas', quantidade: '', unidade: '' },
      { id: 'isca', nome: 'Gravetos finos e isca seca', quantidade: '', unidade: '' }
    ],
    avisos: [],
    passos: [
      { id: '1', texto: 'Escolha um sítio plano, limpo e protegido do vento.', tipo: 'preparar', ingredientes: [] },
      { id: '2', texto: 'Faça a base com dois troncos ou ramos grossos, paralelos, com espaço para o ar entrar.', tipo: 'preparar', ingredientes: ['base'] },
      { id: '3', texto: 'Ponha ramos mais finos atravessados por cima, em camadas.', tipo: 'picar', ingredientes: ['camadas'] },
      { id: '4', texto: 'No topo, coloque gravetos finos e a isca seca. Acenda a isca por baixo. O fogo sobe pela pilha, a arder devagar.', tipo: 'misturar', ingredientes: ['isca'] },
      { id: '5', texto: 'Acrescente lenha aos poucos, pelo lado de onde vem o vento.', tipo: 'generico', ingredientes: [] }
    ]
  },
  {
    id: 'fogueira-tipi', sub: 'ciencia', titulo: 'Fogueira em tipi', pagina: 'guia-fogueira-tipi',
    ingredientes: [
      { id: 'isca', nome: 'Isca seca', quantidade: '', unidade: '' },
      { id: 'finos', nome: 'Gravetos finos, em cone', quantidade: '', unidade: '' },
      { id: 'grossos', nome: 'Gravetos mais grossos', quantidade: '', unidade: '' }
    ],
    avisos: ['Não deixe o tipi crescer demasiado sem vigilância. Mantenha água por perto para apagar.'],
    passos: [
      { id: '1', texto: 'Ponha a isca seca no chão, num sítio protegido do vento.', tipo: 'preparar', ingredientes: ['isca'] },
      { id: '2', texto: 'Encoste gravetos finos em volta da isca, formando um cone, com uma abertura para acender.', tipo: 'picar', ingredientes: ['finos'] },
      { id: '3', texto: 'Acenda a isca pela abertura, com cuidado.', tipo: 'misturar', ingredientes: ['isca'] },
      { id: '4', texto: 'Acrescente gravetos mais grossos à medida que o fogo cresce.', tipo: 'generico', ingredientes: ['grossos'] }
    ]
  },
  {
    id: 'agua-fervura', sub: 'ciencia', titulo: 'Purificar água por fervura', pagina: 'guia-agua-fervura',
    ingredientes: [
      { id: 'agua', nome: 'Água a purificar', quantidade: '', unidade: '' },
      { id: 'pano', nome: 'Pano limpo, se a água estiver turva', quantidade: '', unidade: '' },
      { id: 'recipiente', nome: 'Recipiente limpo, com tampa, para guardar', quantidade: '', unidade: '' }
    ],
    avisos: ['Ferver só até aparecerem pequenas bolhas nas paredes da panela não chega. Água limpa à vista não está necessariamente segura.'],
    passos: [
      { id: '1', texto: 'Se a água estiver turva, filtre-a primeiro com pano limpo.', tipo: 'misturar', ingredientes: ['pano', 'agua'] },
      { id: '2', texto: 'Leve a água a uma fervura forte, com bolhas grandes e contínuas.', tipo: 'ferver', ingredientes: ['agua'] },
      { id: '3', texto: 'Mantenha a fervura 1 minuto. Acima de cerca de 2 000 m de altitude, mantenha 3 minutos.', tipo: 'ferver', duracao_seg: 60, ingredientes: [] },
      { id: '4', texto: 'Retire do lume e deixe arrefecer tapada.', tipo: 'repousar', ingredientes: ['agua'] },
      { id: '5', texto: 'Guarde num recipiente limpo, com tampa, e use dentro de poucos dias.', tipo: 'generico', ingredientes: ['recipiente'] }
    ]
  },
  {
    id: 'afiar-faca', sub: 'ciencia', titulo: 'Afiar uma faca com pedra', pagina: 'op-afiar-faca',
    ingredientes: [
      { id: 'faca', nome: 'Faca', quantidade: 1, unidade: '' },
      { id: 'pedra', nome: 'Pedra de afiar', quantidade: 1, unidade: '' },
      { id: 'vareta', nome: 'Afiador de vareta, para alinhar o gume (se a faca ainda não cortar limpo)', quantidade: '', unidade: '' }
    ],
    avisos: ['Corte sempre afastado do corpo. Uma faca embotada obriga a força e tem mais risco de escorregar.'],
    passos: [
      { id: '1', texto: 'Teste: passe a lâmina num papel de jornal, em diagonal. Se corta limpo, não precisa de afiar.', tipo: 'generico', ingredientes: ['faca'] },
      { id: '2', texto: 'Se não cortar, alinhe o gume com o afiador de vareta, a cerca de 15 graus.', tipo: 'picar', ingredientes: ['vareta', 'faca'] },
      { id: '3', texto: 'Pedra: coloque sobre um tapete antiderrapante ou pano húmido, com o lado grosso para cima.', tipo: 'preparar', ingredientes: ['pedra'] },
      { id: '4', texto: 'Segure a faca a cerca de 15 graus (faca asiática) ou 20 graus (faca ocidental) e passe-a da base à ponta, do lado de fora de si.', tipo: 'picar', ingredientes: ['faca', 'pedra'] },
      { id: '5', texto: 'Verifique a rebarba com o polegar, perpendicular ao gume, nunca paralelo a ele. Vire a faca e repita do outro lado. Passe depois ao lado fino da pedra.', tipo: 'misturar', ingredientes: ['faca'] }
    ]
  },
  {
    id: 'secar-madeira', sub: 'ciencia', titulo: 'Secar madeira para não apodrecer', pagina: 'op-madeira-secar-guardar',
    ingredientes: [
      { id: 'madeira', nome: 'Madeira', quantidade: '', unidade: '', pagina: 'op-madeira-secar-guardar' },
      { id: 'ripas', nome: 'Ripas (stickers) para separar as camadas', quantidade: '', unidade: '' },
      { id: 'lona', nome: 'Lona de plástico', quantidade: '', unidade: '' }
    ],
    avisos: ['Tempo quente e húmido, com pouco ar, favorece fungos que mancham a madeira.'],
    passos: [
      { id: '1', texto: 'Eleve a madeira pelo menos 150 mm do chão, para evitar a humidade do solo.', tipo: 'preparar', ingredientes: ['madeira'] },
      { id: '2', texto: 'Empilhe com ripas entre as camadas, para o ar circular.', tipo: 'picar', ingredientes: ['ripas', 'madeira'] },
      { id: '3', texto: 'Cubra com lona contra a chuva. Não deixe a madeira molhada ao sol ou à chuva.', tipo: 'generico', ingredientes: ['lona'] },
      { id: '4', texto: 'Deixe secar. Para tábuas de 25 mm: de 15 a 30 dias em madeiras leves, e de 200 a 300 dias em madeiras lentas. Os valores são para 25 mm.', tipo: 'repousar', ingredientes: ['madeira'], cronometro: true }
    ]
  },
  {
    id: 'rega-gota', sub: 'ciencia', titulo: 'Rega por gota a gota', pagina: 'op-rega-gota',
    ingredientes: [
      { id: 'regulador', nome: 'Regulador de pressão', quantidade: 1, unidade: '' },
      { id: 'filtro', nome: 'Filtro de 150 a 200 mesh', quantidade: 1, unidade: '' },
      { id: 'gotejadores', nome: 'Gotejadores', quantidade: '', unidade: '' }
    ],
    avisos: ['A ficha da fonte não trata da rega por gravidade, com baldes ou depósitos. Essa parte fica por verificar.'],
    passos: [
      { id: '1', texto: 'Use um regulador de pressão: o gota a gota trabalha a cerca de 20 a 30 psi, e a água da rede chega a 50 a 60 psi.', tipo: 'preparar', ingredientes: ['regulador'] },
      { id: '2', texto: 'Use um filtro de 150 a 200 mesh, para reter areia, algas e partículas que entupam os gotejadores.', tipo: 'picar', ingredientes: ['filtro'] },
      { id: '3', texto: 'Espaçamento dos gotejadores: 30 cm em areia, 45 cm em loam, 60 cm em argila.', tipo: 'generico', ingredientes: ['gotejadores'] },
      { id: '4', texto: 'Antes da primeira rega na primavera, limpe a linha principal e o filtro. Tape o sistema, pressurize e verifique se os gotejadores funcionam.', tipo: 'misturar', ingredientes: [] },
      { id: '5', texto: 'No inverno, drene a linha principal pelo ponto mais baixo, para a água não congelar dentro dos tubos.', tipo: 'escorrer', ingredientes: [] }
    ]
  }
];

var ALQ_ICONES = {
  preparar: '<path d="M4 20h16"/><path d="M6 16l9-9 3 3-9 9z"/>',
  ferver: '<path d="M5 11h14v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M9 7v-2M13 7v-2"/>',
  repousar: '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2"/>',
  escorrer: '<path d="M4 9h16l-2 10H6z"/><path d="M2 9h2M20 9h2"/>',
  picar: '<path d="M4 20l8-8"/><path d="M12 12l6-6 3 3-6 6"/>',
  misturar: '<path d="M3 11h18a9 9 0 0 1-18 0z"/>',
  generico: '<circle cx="12" cy="12" r="8"/>'
};

// Estado da página. As preparações (passos feitos, tempos, escolhas) ficam em ALQ.preps.
var ALQ = { preps: {}, aberta: null, armado: null, armTimer: null, infoAberto: {}, sub: 'alimentacao', vista: 'cards', pag: { alimentacao: 0, ciencia: 0 } };
var ALQ_POR_PAGINA = 6;
var ALQ_CHAVE = 'alquimia.preparos.v1';

function alqCarregar() {
  try {
    var s = LOCAL.ler(ALQ_CHAVE);
    if (s) { ALQ.preps = s.preps || {}; ALQ.aberta = s.aberta || null; }
  } catch (e) { ALQ.preps = {}; ALQ.aberta = null; }
}
// Guarda no aparelho e, quando o guia está no PHP, também na base SQLite
function alqSalvar() {
  try { LOCAL.gravar(ALQ_CHAVE, { preps: ALQ.preps, aberta: ALQ.aberta }); } catch (e) {}
}
alqCarregar();

function alqReceita(id) {
  for (var i = 0; i < ALQ_RECEITAS.length; i++) if (ALQ_RECEITAS[i].id === id) return ALQ_RECEITAS[i];
  return null;
}
function alqPrep() { return ALQ.aberta && ALQ.preps[ALQ.aberta] ? ALQ.preps[ALQ.aberta] : null; }
function alqQtd(x) {
  return [x.quantidade, x.unidade].filter(function (v) { return v !== '' && v != null; }).join(' ');
}
function alqData(iso) {
  try { return new Date(iso).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch (e) { return iso; }
}
function alqVibrar() { if (navigator.vibrate) { try { navigator.vibrate([400, 200, 400]); } catch (e) {} } }
function alqNaPagina() { return /^#alquimia/.test(location.hash); }
function alqIcone(tipo) {
  var c = ALQ_ICONES[tipo] || ALQ_ICONES.generico;
  return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:middle">' + c + '</svg>';
}

// Dependências de cada passo: depende_de se estiver escrito; senão, o primeiro não depende de nada;
// senão, um passo do mesmo grupo do anterior corre em paralelo com ele; senão, espera pelo anterior.
function alqDeps(passos) {
  var out = [];
  for (var i = 0; i < passos.length; i++) {
    var p = passos[i], d;
    if (p.depende_de) d = p.depende_de.slice();
    else if (i === 0) d = [];
    else if (p.grupo && passos[i - 1].grupo === p.grupo) d = out[i - 1].slice();
    else d = [passos[i - 1].id];
    out.push(d);
  }
  return out;
}

// Ingrediente que se usa de facto: o original, ou a alternativa escolhida quando marca «Não tenho».
function alqEfetivo(p, g) {
  var alts = g.alternativas || [];
  if (alts.length && p.naoTem[g.id]) {
    var a = alts[p.altIdx[g.id] || 0] || alts[0];
    return { nome: a.nome, quantidade: a.quantidade, unidade: a.unidade, substitui: g.nome };
  }
  return g;
}

// ----- Receitas e preparações -----

function alqNovaPreparacao(rid) {
  if (!alqReceita(rid)) return;
  var id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  ALQ.preps[id] = { id: id, receitaId: rid, iniciadoEm: new Date().toISOString(), comecou: false,
    naoTem: {}, altIdx: {}, feitos: {}, tempos: {}, concluidoEm: null };
  ALQ.aberta = id;
  alqSalvar();
  route();
}
function alqAbrir(id) { ALQ.aberta = id; alqSalvar(); route(); }
function alqVoltar() { ALQ.aberta = null; alqSalvar(); route(); }
function alqComecar() { var p = alqPrep(); if (!p) return; p.comecou = true; alqSalvar(); route(); }
function alqVoltarIngredientes() { var p = alqPrep(); if (!p) return; p.comecou = false; alqSalvar(); route(); }
function alqReiniciarPassos() {
  var p = alqPrep(); if (!p) return;
  p.feitos = {}; p.tempos = {}; p.concluidoEm = null;
  alqSalvar(); route();
}

// Apagar em dois cliques: o primeiro arma o botão durante 4 s, o segundo confirma.
function alqPedirApagar(tipo, id) {
  var chave = tipo + ':' + id;
  clearTimeout(ALQ.armTimer);
  if (ALQ.armado === chave) {
    ALQ.armado = null;
    delete ALQ.preps[id];
    if (ALQ.aberta === id) ALQ.aberta = null;
    alqSalvar();
    route();
    return;
  }
  ALQ.armado = chave;
  ALQ.armTimer = setTimeout(function () { ALQ.armado = null; if (alqNaPagina()) route(); }, 4000);
  route();
}

function alqTem(gid, tem) {
  var p = alqPrep(); if (!p) return;
  p.naoTem[gid] = !tem;
  if (p.altIdx[gid] === undefined) p.altIdx[gid] = 0;
  alqSalvar(); route();
}
function alqAlt(gid, k) { var p = alqPrep(); if (!p) return; p.altIdx[gid] = k; alqSalvar(); route(); }

function alqFeito(sid) {
  var p = alqPrep(); if (!p) return;
  p.feitos[sid] = true;
  var r = alqReceita(p.receitaId);
  var todos = r.passos.every(function (s) { return !!p.feitos[s.id]; });
  if (todos && !p.concluidoEm) p.concluidoEm = new Date().toISOString();
  alqSalvar(); route();
}
function alqDesfazer(sid) {
  var p = alqPrep(); if (!p) return;
  delete p.feitos[sid];
  p.concluidoEm = null;
  alqSalvar(); route();
}
function alqInfo(sid) {
  var k = ALQ.aberta + ':' + sid;
  ALQ.infoAberto[k] = !ALQ.infoAberto[k];
  route();
}

// ----- Temporizadores (por passo, por preparação) -----
// t = { duracao, restante, fim, acabou }: com fim (ms), está a correr; sem fim, está parado com restante (ms).

function alqTempoRestante(t) { return t.fim ? Math.max(0, t.fim - Date.now()) : t.restante; }
function alqFormatar(ms) {
  var s = Math.max(0, Math.ceil(ms / 1000));
  var m = Math.floor(s / 60), r = s % 60;
  return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
}
function alqCriarTempo(sid, segs) {
  var p = alqPrep(); if (!p) return;
  var ms = segs * 1000;
  p.tempos[sid] = { duracao: ms, restante: ms, fim: Date.now() + ms, acabou: false };
  alqSalvar(); route();
}
function alqDefinirMinutos(sid) {
  var p = alqPrep(); if (!p) return;
  var el = document.getElementById('alq-min-' + sid);
  var v = parseFloat(el && el.value);
  if (!(v > 0)) return;
  var ms = Math.round(v * 60000);
  p.tempos[sid] = { duracao: ms, restante: ms, fim: null, acabou: false };
  alqSalvar(); route();
}
function alqIniciarTempo(sid) {
  var p = alqPrep(), t = p && p.tempos[sid];
  if (!t || t.fim) return;
  if (t.restante <= 0) t.restante = t.duracao;
  t.acabou = false;
  t.fim = Date.now() + t.restante;
  alqSalvar(); route();
}
function alqPausarTempo(sid) {
  var p = alqPrep(), t = p && p.tempos[sid];
  if (!t || !t.fim) return;
  t.restante = Math.max(0, t.fim - Date.now());
  t.fim = null;
  alqSalvar(); route();
}
function alqZerarTempo(sid) {
  var p = alqPrep(), t = p && p.tempos[sid];
  if (!t) return;
  t.restante = t.duracao; t.fim = null; t.acabou = false;
  alqSalvar(); route();
}
function alqLimparTempo(sid) {
  var p = alqPrep(); if (!p) return;
  delete p.tempos[sid];
  alqSalvar(); route();
}

// Atualiza só os números dos relógios visíveis, sem refazer a página.
function alqAtualizarRelogios() {
  var p = alqPrep(); if (!p) return;
  document.querySelectorAll('[data-alq-tempo]').forEach(function (el) {
    var t = p.tempos[el.getAttribute('data-alq-tempo')];
    if (t) el.textContent = alqFormatar(alqTempoRestante(t));
  });
}

// Um temporizador que acaba muda o estado mesmo com a página fechada; a página é refeita só se estiver aberta.
setInterval(function () {
  var agora = Date.now(), mudou = false;
  Object.keys(ALQ.preps).forEach(function (pid) {
    var p = ALQ.preps[pid];
    Object.keys(p.tempos || {}).forEach(function (sid) {
      var t = p.tempos[sid];
      if (t.fim && agora >= t.fim) { t.restante = 0; t.fim = null; t.acabou = true; mudou = true; alqVibrar(); }
    });
  });
  if (mudou) { alqSalvar(); if (alqNaPagina()) route(); return; }
  if (alqNaPagina()) alqAtualizarRelogios();
}, 1000);

// ----- Desenho da página -----

function alqBlocoTempo(p, s) {
  var sid = s.id, t = p.tempos[sid];
  if (!t) {
    if (s.duracao_seg) {
      return '<p><button class="chip" onclick="alqCriarTempo(\'' + sid + '\', ' + s.duracao_seg + ')">Iniciar temporizador (' + alqFormatar(s.duracao_seg * 1000) + ')</button></p>';
    }
    return '<p><label>Minutos: <input type="number" min="1" max="600" value="10" id="alq-min-' + sid + '" style="width:5em"></label> ' +
      '<button class="chip" onclick="alqDefinirMinutos(\'' + sid + '\')">Definir tempo</button></p>' +
      '<p class="note">Tempo por confirmar: defina o que usa.</p>';
  }
  var fixo = !!s.duracao_seg;
  return '<p><strong data-alq-tempo="' + sid + '" style="font-size:1.6em;font-variant-numeric:tabular-nums">' + alqFormatar(alqTempoRestante(t)) + '</strong></p>' +
    '<p>' + (t.fim
      ? '<button class="chip" onclick="alqPausarTempo(\'' + sid + '\')">Pausar</button>'
      : '<button class="chip" onclick="alqIniciarTempo(\'' + sid + '\')">Iniciar</button>') +
    ' <button class="chip" onclick="alqZerarTempo(\'' + sid + '\')">Zerar</button>' +
    (fixo ? '' : ' <button class="chip" onclick="alqLimparTempo(\'' + sid + '\')">Mudar tempo</button>') + '</p>' +
    (t.acabou ? '<p><strong>Tempo acabou.</strong></p>' : '');
}

function alqInfoIngredientes(p, r, s) {
  var aberto = !!ALQ.infoAberto[p.id + ':' + s.id];
  var h = '<p><button class="chip" onclick="alqInfo(\'' + s.id + '\')">' + (aberto ? 'Ocultar ingredientes' : 'Ver ingredientes deste passo') + '</button></p>';
  if (aberto) {
    h += '<ul style="margin:0 0 8px">' + s.ingredientes.map(function (ref) {
      var g = r.ingredientes.filter(function (x) { return x.id === ref; })[0];
      if (!g) return '';
      var ef = alqEfetivo(p, g);
      return '<li>' + ef.nome + (alqQtd(ef) ? ' — ' + alqQtd(ef) : '') + '</li>';
    }).join('') + '</ul>';
  }
  return h;
}

function alqCartao(p, r, i, pronto, num, deps) {
  var s = r.passos[i];
  var h = '<div style="border-left:4px solid currentColor;padding:8px 12px;margin:10px 0;opacity:' + (pronto ? 1 : 0.6) + '">' +
    '<p class="note" style="margin:0">' + alqIcone(s.tipo) + ' Passo ' + num[s.id] + ' · ' + s.tipo + '</p>' +
    '<p><strong>' + s.texto + '</strong></p>';
  if (!pronto) h += '<p class="note">À espera de ' + deps[i].map(function (d) { return 'passo ' + num[d]; }).join(', ') + '</p>';
  if (s.ingredientes && s.ingredientes.length) h += alqInfoIngredientes(p, r, s);
  if (pronto && (s.cronometro || s.duracao_seg)) h += alqBlocoTempo(p, s);
  if (pronto) h += '<p><button class="chip" onclick="alqFeito(\'' + s.id + '\')">Feito</button></p>';
  return h + '</div>';
}

function alqRenderPassos(p, r) {
  var deps = alqDeps(r.passos);
  var num = {};
  r.passos.forEach(function (s, i) { num[s.id] = i + 1; });
  var feito = function (id) { return !!p.feitos[id]; };
  var prontos = [], espera = [], feitos = [];
  r.passos.forEach(function (s, i) {
    if (feito(s.id)) feitos.push(i);
    else if (deps[i].every(feito)) prontos.push(i);
    else espera.push(i);
  });
  var n = feitos.length, total = r.passos.length;
  var pct = Math.round(n / total * 100);
  var h = '<h3>Passos</h3>' +
    '<div style="height:6px;background:var(--linha,#ccc);border-radius:3px;overflow:hidden"><div style="height:6px;width:' + pct + '%;background:currentColor"></div></div>' +
    '<p class="note">' + n + ' de ' + total + ' passos feitos</p>';
  if (n === total) h += '<div class="warn"><p class="warn-label">Concluída</p><p>Preparação concluída. Confira a dose e as alergias antes de usar.</p></div>';
  if (prontos.length) h += '<h4>Agora</h4>' + prontos.map(function (i) { return alqCartao(p, r, i, true, num, deps); }).join('');
  if (espera.length) h += '<h4>Em espera</h4>' + espera.map(function (i) { return alqCartao(p, r, i, false, num, deps); }).join('');
  if (feitos.length) {
    h += '<h4>Feitos</h4>' + feitos.map(function (i) {
      var s = r.passos[i];
      return '<p>✓ Passo ' + num[s.id] + ' · ' + s.texto + ' <button class="chip" onclick="alqDesfazer(\'' + s.id + '\')">Desfazer</button></p>';
    }).join('');
  }
  h += '<p style="margin-top:16px"><button class="chip" onclick="alqReiniciarPassos()">Reiniciar passos</button> ' +
    '<button class="chip" onclick="alqVoltarIngredientes()">Voltar aos ingredientes</button></p>';
  return h;
}

function alqLinhaIngrediente(p, g) {
  var alts = g.alternativas || [];
  var nao = !!p.naoTem[g.id];
  var ef = alqEfetivo(p, g);
  var h = '<li style="border-bottom:1px dashed currentColor;padding:8px 0">' +
    '<div style="display:flex;justify-content:space-between;gap:12px"><span>' + (g.pagina && !ef.substitui ? '<a class="no-link" href="#no-' + g.pagina + '">' + ef.nome + '</a>' : ef.nome) +
    (ef.substitui ? ' <span class="note">(no lugar de ' + ef.substitui + ')</span>' : '') + '</span>' +
    '<span class="note">' + (alqQtd(ef) || '') + '</span></div>';
  if (alts.length) {
    h += '<div style="margin-top:6px">' +
      '<label><input type="radio" name="alq-' + p.id + '-' + g.id + '" onchange="alqTem(\'' + g.id + '\', true)"' + (nao ? '' : ' checked') + '> Tenho</label> ' +
      '<label><input type="radio" name="alq-' + p.id + '-' + g.id + '" onchange="alqTem(\'' + g.id + '\', false)"' + (nao ? ' checked' : '') + '> Não tenho</label></div>';
    if (nao) {
      h += '<div style="margin:6px 0 0 16px">' + alts.map(function (a, k) {
        return '<label style="display:block"><input type="radio" name="alq-alt-' + p.id + '-' + g.id + '" onchange="alqAlt(\'' + g.id + '\', ' + k + ')"' +
          ((p.altIdx[g.id] || 0) === k ? ' checked' : '') + '> ' + a.nome + (alqQtd(a) ? ' — ' + alqQtd(a) : '') + '</label>';
      }).join('') + '</div>';
    }
  }
  return h + '</li>';
}

// ----- Ligação ao guia: título, resumo e fontes vêm da ficha da página do guia -----

function alqGuia(r) { return r.pagina && NOS[r.pagina] ? NOS[r.pagina] : null; }
function alqTitulo(r) { var g = alqGuia(r); return r.titulo || (g ? g.nome : r.id); }
function alqResumo(r) { var g = alqGuia(r); return (g && g.resumo) || ''; }
function alqFontesNomes(r) {
  var g = alqGuia(r), ids = (g && Array.isArray(g.fontes)) ? g.fontes : [];
  return ids.map(function (f) { return (typeof BD_FONTES !== 'undefined' && BD_FONTES[f]) ? BD_FONTES[f].nome : f; });
}
function alqLinkFicha(r) {
  return r.pagina ? '<a class="no-link" href="#no-' + r.pagina + '">Ver na ficha do guia</a>' : '';
}

function alqRenderPreparo(p) {
  var r = alqReceita(p.receitaId);
  var apagarTxt = ALQ.armado === 'prep:' + p.id ? 'Confirmar apagar' : 'Apagar preparação';
  var h = '<p><button class="chip" onclick="alqVoltar()">← Receitas</button> ' +
    '<button class="chip" onclick="alqPedirApagar(\'prep\', \'' + p.id + '\')">' + apagarTxt + '</button></p>';
  h += '<h2>' + alqTitulo(r) + '</h2><p>' + alqResumo(r) + '</p>';
  h += '<p class="note">Iniciada em ' + alqData(p.iniciadoEm) + (p.concluidoEm ? ' · concluída em ' + alqData(p.concluidoEm) : ' · em curso') + '</p>';
  if (r.avisos.length) {
    h += '<div class="warn"><p class="warn-label">Atenção</p><ul>' + r.avisos.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ul></div>';
  }
  var fontes = alqFontesNomes(r);
  h += fontes.length
    ? '<p class="note">Fonte: ' + fontes.join('; ') + '.</p>'
    : '<p class="note">Fontes: ver a ficha do guia.</p>';
  h += '<p>' + alqLinkFicha(r) + '</p>';

  h += '<h3>Ingredientes</h3>' +
    '<p class="note">As quantidades são por preparação. Doses de plantas não se multiplicam por pessoa: cada pessoa segue a dose da sua ficha.</p>' +
    '<ul style="list-style:none;padding:0;margin:0">' + r.ingredientes.map(function (g) { return alqLinhaIngrediente(p, g); }).join('') + '</ul>';

  if (!p.comecou) {
    h += '<p style="margin-top:16px"><button class="chip" onclick="alqComecar()">Confirmo, começar os passos</button></p>';
    return h;
  }
  return h + alqRenderPassos(p, r);
}

// ----- Lista de receitas: submódulos, cards ou lista, paginação -----

function alqSub(s) { ALQ.sub = s; route(); }
function alqVista(v) { ALQ.vista = v; try { LOCAL.gravar('alquimia.vista', v); } catch (e) {} route(); }
function alqPagina(d) {
  var s = ALQ.sub;
  ALQ.pag[s] = Math.max(0, (ALQ.pag[s] || 0) + d);
  route();
}

function alqItemHtml(r) {
  var n = r.passos.length;
  var botao = '<button type="button" onclick="alqNovaPreparacao(\'' + r.id + '\')" style="background:none;border:0;padding:0;font:inherit;font-weight:bold;text-align:left;text-decoration:underline;cursor:pointer;color:inherit">' + alqTitulo(r) + '</button>';
  var resumo = alqResumo(r);
  if (ALQ.vista === 'lista') {
    return '<li style="border-bottom:1px dashed currentColor;padding:8px 0">' + botao + ' <span class="note">· ' + n + ' passos</span>' +
      (resumo ? '<div class="note">' + resumo + '</div>' : '') +
      '<div>' + alqLinkFicha(r) + '</div></li>';
  }
  return '<div style="border:1px solid currentColor;border-radius:6px;padding:10px;display:flex;flex-direction:column;gap:6px">' +
    botao + (resumo ? '<p class="note" style="margin:0">' + resumo + '</p>' : '') +
    '<p class="note" style="margin:0">' + n + ' passos</p>' +
    '<p style="margin:auto 0 0">' + alqLinkFicha(r) + '</p></div>';
}

function alqListaHtml() {
  var sub = ALQ.sub;
  var itens = ALQ_RECEITAS.filter(function (r) { return r.sub === sub; });
  var total = Math.max(1, Math.ceil(itens.length / ALQ_POR_PAGINA));
  var pag = Math.min(Math.max(0, ALQ.pag[sub] || 0), total - 1);
  ALQ.pag[sub] = pag;
  var pagina = itens.slice(pag * ALQ_POR_PAGINA, pag * ALQ_POR_PAGINA + ALQ_POR_PAGINA);

  var h = '<nav class="sub-tabs" aria-label="Submódulos da alquimia">' +
    [['alimentacao', 'Alimentação'], ['ciencia', 'Ciência']].map(function (t) {
      var n = ALQ_RECEITAS.filter(function (r) { return r.sub === t[0]; }).length;
      return '<button type="button" class="chip" aria-pressed="' + (ALQ.sub === t[0]) + '" onclick="alqSub(\'' + t[0] + '\')">' + t[1] + ' (' + n + ')</button>';
    }).join(' ') + '</nav>';
  h += '<p><span class="note">Vista:</span> ' +
    '<button type="button" class="chip" aria-pressed="' + (ALQ.vista !== 'lista') + '" onclick="alqVista(\'cards\')">Cards</button> ' +
    '<button type="button" class="chip" aria-pressed="' + (ALQ.vista === 'lista') + '" onclick="alqVista(\'lista\')">Lista</button></p>';

  if (ALQ.vista === 'lista') {
    h += '<ul style="list-style:none;padding:0;margin:0">' + pagina.map(alqItemHtml).join('') + '</ul>';
  } else {
    h += '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px">' + pagina.map(alqItemHtml).join('') + '</div>';
  }

  if (total > 1) {
    h += '<p class="row" style="margin-top:14px"><button type="button" class="chip" onclick="alqPagina(-1)"' + (pag === 0 ? ' disabled' : '') + '>← Anterior</button> ' +
      '<span class="note">Página ' + (pag + 1) + ' de ' + total + '</span> ' +
      '<button type="button" class="chip" onclick="alqPagina(1)"' + (pag >= total - 1 ? ' disabled' : '') + '>Seguinte →</button></p>';
  }
  return h;
}

function renderAlquimia() {
  document.title = 'Alquimia · Manual';
  setCrumbs([{ text: 'Alquimia', href: '#alquimia' }]);
  var h = '<p class="eyebrow">Alquimia</p><h1>Receitas guiadas</h1>' +
    '<p class="note">Preparos com passos e temporizador. Toda a informação vem das fichas do guia: cada receita tem a sua ligação à ficha. O que está por confirmar, define quem usa.</p>' +
    '<div class="warn"><p class="warn-label">Fora deste guia</p><p>Não há receitas de pólvora, fósforo, nem de preparos químicos ou de medicamentos sintetizados. Esses preparos são perigosos e não são guiados aqui.</p></div>';

  var p = alqPrep();
  if (p) return h + alqRenderPreparo(p);

  h += '<h2>Receitas</h2>' + alqListaHtml();

  var lista = Object.keys(ALQ.preps).map(function (k) { return ALQ.preps[k]; })
    .sort(function (a, b) { return a.iniciadoEm < b.iniciadoEm ? 1 : -1; });
  h += '<h2>Histórico de preparações</h2>';
  if (!lista.length) {
    h += '<p class="note">Ainda não fez nenhuma preparação neste aparelho.</p>';
  } else {
    h += lista.map(function (q) {
      var r = alqReceita(q.receitaId);
      return '<p style="margin:8px 0"><strong>' + (r ? alqTitulo(r) : 'Receita') + '</strong><br>' +
        '<span class="note">' + alqData(q.iniciadoEm) + ' · ' + (q.concluidoEm ? 'Concluída' : 'Em curso') + '</span><br>' +
        '<button class="chip" onclick="alqAbrir(\'' + q.id + '\')">Abrir</button> ' +
        '<button class="chip" onclick="alqPedirApagar(\'prep\', \'' + q.id + '\')">' + (ALQ.armado === 'prep:' + q.id ? 'Confirmar apagar' : 'Apagar') + '</button></p>';
    }).join('');
  }
  return h;
}

// Vista guardada neste aparelho (cards ou lista)
ALQ.vista = (LOCAL.ler('alquimia.vista') === 'lista') ? 'lista' : 'cards';
