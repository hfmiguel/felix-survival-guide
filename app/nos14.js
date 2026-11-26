/* Nova ronda: ferramentas de pedra e madeira, velas e sal caseiros, compostagem e sementes,
   e gestão de grupo (crianças, idosos, animais e liderança). Conhecimento geral: confirme antes de confiar. */

var NOS_NOVOS14 = {
  'ferr-martelo-pedra': {
    nome: 'Martelo de pedra', cat: 'Ferramentas',
    resumo: 'Uma pedra dura presa a um cabo de madeira faz um martelo útil para bater estacas, partir lenha e trabalhar outras pedras.',
    secoes: [
      ['Material', '<ul><li>Pedra dura e compacta, com uma cintura para prender (seixo de rio, quartzito ou basalto).</li><li>Cabo de madeira dura, com cerca de 40 cm, de preferência de freixo, carvalho ou oliveira.</li><li>Tiras de couro, cordel forte ou fio de tendão para prender.</li></ul>'],
      ['Montagem', '<ol class="steps"><li>Faça uma fenda no cabo, na ponta, com a largura da cintura da pedra.</li><li>Encaixe a pedra na fenda, de modo que a face de bater fique alinhada com o cabo.</li><li>Prenda com cordel bem apertado, em voltas cruzadas, e reforce com cunhas de madeira na fenda.</li><li>Deixe secar uma noite antes de usar com força.</li></ol>']
    ]
  },
  'ferr-pinca-madeira': {
    nome: 'Pinça de madeira', cat: 'Ferramentas',
    resumo: 'Uma forquilha de madeira verde ou um ramo bifurcado segura panelas quentes e objetos que não se podem pegar com a mão.',
    secoes: [
      ['Como fazer', '<ol class="steps"><li>Escolha um ramo com duas hastes de tamanho parecido, com cerca de 40 cm.</li><li>Corte as pontas e alise as hastes, para não lascarem.</li><li>Amarre as duas hastes perto da base com cordel, de modo que se abram e fechem como uma pinça.</li></ol>'],
      ['Cuidados', '<ul><li>Use madeira que não seja resinosa: a resina pode incendiar ou pegar à comida.</li><li>Não deixe a pinça perto da chama por muito tempo. Madeira seca arde.</li></ul>']
    ]
  },
  'velas-caseiras': {
    nome: 'Velas caseiras', cat: 'Essenciais',
    resumo: 'Cera derretida sobre um pavio de algodão dá luz para horas. Derreta sempre em banho-maria, longe de chama direta.',
    secoes: [
      ['Material', '<ul><li>Cera: de abelha (a melhor), de parafina ou de sebo.</li><li>Pavio de algodão trançado, mais grosso do que um fio de costura.</li><li>Recipiente para derreter e outro, maior, com água para o banho-maria.</li></ul>'],
      ['Passo a passo', '<ol class="steps"><li>Derreta a cera no banho-maria, a fogo brando. Nunca diretamente na chama.</li><li>Prenda o pavio no centro de um recipiente ou molde, esticado.</li><li>Verta a cera, deixe arrefecer e endurecer e corte o pavio, deixando 1 cm.</li></ol>'],
      ['Atenção', '<p>A cera quente queima. Use pano para pegar no recipiente e nunca deixe uma vela acesa sem vigia, nem perto de tecidos ou de cortinas.</p>']
    ]
  },
  'sal-evaporacao': {
    nome: 'Sal por evaporação', cat: 'Comida',
    resumo: 'Água do mar deixada ao sol num tabuleiro raso deixa sal para trás. Não beba água do mar, e confirme a origem da água antes de a usar.',
    secoes: [
      ['Como fazer', '<ol class="steps"><li>Encha um tabuleiro raso com água do mar, de preferência de uma zona limpa e longe de esgotos.</li><li>Deixe ao sol e ao vento. Sem sol, aqueça em fogo brando até evaporar.</li><li>Quando a água desaparecer, raspe o sal que ficou no fundo.</li><li>Guarde o sal num frasco seco e fechado.</li></ol>'],
      ['Cuidados', '<ul><li>O sal de mar pode conter impurezas e microrganismos. Use-o sobretudo para conservar ou temperar comida cozinhada.</li><li>Não use água de zonas poluídas nem de portos, onde há muitos resíduos.</li></ul>']
    ]
  },
  'compostagem': {
    nome: 'Compostagem', cat: 'Plantas',
    resumo: 'Restos verdes e castanhos, em camadas e com humidade de esponja, viram terra fértil em alguns meses.',
    secoes: [
      ['O que misturar', '<ul><li><strong>Verdes (azotados):</strong> restos de legumes, folhas frescas, cascas de fruta.</li><li><strong>Castanhos (carbonados):</strong> folhas secas, palha, cartão rasgado, ramos finos.</li><li>Não ponha carne, peixe, gorduras, excrementos de animais de estimação nem plantas doentes.</li></ul>'],
      ['Montar', '<ol class="steps"><li>Faça uma pilha num sítio com sombra parcial e bom escoamento.</li><li>Alterne camadas de castanhos e verdes, cerca de uma parte verde para duas castanhas.</li><li>Mantenha a pilha húmida como uma esponja espremida. Vire-a com um forcado de vez em quando, para arejar.</li><li>Quando estiver escura e com cheiro a terra, está pronta a usar.</li></ol>']
    ]
  },
  'sementes-guardar': {
    nome: 'Guardar sementes', cat: 'Plantas',
    resumo: 'Uma semente seca e bem guardada germina anos depois. Guardar sementes é a forma mais barata de ter horta amanhã.',
    secoes: [
      ['Como guardar', '<ol class="steps"><li>Escolha plantas saudáveis e deixe algumas frutas madurar na planta.</li><li>Extraia as sementes e seque-as bem, espalhadas num papel, à sombra, durante uma a duas semanas.</li><li>Guarde em frascos fechados, num sítio seco e fresco, com etiqueta de nome e ano.</li></ol>'],
      ['Limites', '<ul><li>Sementes de híbridos (F1) não dão plantas iguais às mães. Para guardar, prefira variedades tradicionais ou de polinização aberta.</li><li>Cada espécie dura um tempo diferente. Teste a germinação antes de semear em grande.</li></ul>']
    ]
  },
  'grupo-criancas': {
    nome: 'Crianças em emergência', cat: 'Essenciais',
    resumo: 'Uma criança sente o medo dos adultos. Rotina, explicação simples e uma figura de confiança ajudam mais do que qualquer equipamento.',
    secoes: [
      ['O que ajuda', '<ul><li>Explique o que se passa em frases curtas e calmas, sem dramatizar nem esconder.</li><li>Mantenha a rotina possível: hora de comer, de dormir e de brincar.</li><li>Dê uma tarefa pequena e concreta. Ter um papel acalma.</li><li>Deixe levar um objeto de conforto.</li></ul>'],
      ['Segurança', '<ul><li>Não deixe a criança sozinha perto de água, fogo, animais ou escadas.</li><li>Vigie sinais de desidratação e de hipotermia, que aparecem mais depressa em crianças.</li><li>Guarde os medicamentos fora do alcance. Ver a página Pessoas para as necessidades de cada faixa etária.</li></ul>']
    ]
  },
  'grupo-idosos': {
    nome: 'Idosos em emergência', cat: 'Essenciais',
    resumo: 'Idosos sofrem mais com frio, calor, desidratação e falta de medicação. Pequenas verificações diárias evitam grandes problemas.',
    secoes: [
      ['Verificar todos os dias', '<ul><li>Se bebeu água e se comeu, mesmo que pouco.</li><li>Se tem a medicação habitual e quantos dias de stock restam.</li><li>Se houve quedas, tonturas ou confusão nova.</li></ul>'],
      ['Ajudar', '<ul><li>Mantenha o abrigo aquecido à noite e dê cobertores extra.</li><li>Ajude na mobilidade: caminhos desobstruídos, luz e apoio para se levantar.</li><li>Confusão súbita, fala arrastada ou fraqueza de um lado do corpo são sinais de alarme: procure ajuda já.</li></ul>']
    ]
  },
  'grupo-animais': {
    nome: 'Animais de estimação', cat: 'Essenciais',
    resumo: 'Um animal não se deixa para trás. Tenha comida, água, identificação e transporte preparados antes de precisar.',
    secoes: [
      ['Preparar', '<ul><li>Coleira com medalha de identificação e microchip atualizado.</li><li>Comida e água para alguns dias, numa caixa própria.</li><li>Transportadora ou trela, e a cartilha de vacinas.</li></ul>'],
      ['Em emergência', '<ul><li>Não deixe o animal preso ou sozinho em casa sem água.</li><li>Não deixe o animal solto em zonas de risco.</li><li>Se o animal estiver ferido, afaste-se de mordidas e trate-o com cuidado: a dor transforma até animais dóceis em perigosos.</li></ul>']
    ]
  },
  'grupo-lideranca': {
    nome: 'Organizar o grupo', cat: 'Essenciais',
    resumo: 'Um grupo em crise decide melhor quando sabe quem decide, quem faz o quê e quando se reúne. Clareza reduz conflitos.',
    secoes: [
      ['Estrutura', '<ul><li>Uma pessoa coordena as decisões urgentes. Pode ser rotativa, mas deve estar sempre alguém responsável.</li><li>Cada pessoa tem uma tarefa por escrito: água, comida, vigia, crianças, medicação.</li><li>Reúna-se em conversas curtas, duas vezes por dia, para rever o que falta.</li></ul>'],
      ['Conflitos', '<ul><li>Separe o problema da pessoa. Fale do que falta, não de quem falhou.</li><li>Decida com regras já combinadas: votação simples, ou quem tem a responsabilidade decide.</li><li>Não deixe uma discussão crescer perto de crianças ou de quem está doente.</li></ul>']
    ]
  }
};

Object.keys(NOS_NOVOS14).forEach(function (k) { NOS[k] = NOS_NOVOS14[k]; });

/* Temas novos, por categoria existente (o merge com CATS faz-se no script principal) */
var EXTRA_SUBS14 = {
  ferramentas: [
    { id: 'ferramentas-pedra-madeira', nome: 'Ferramentas de pedra e madeira', desc: 'Martelo de pedra e pinça de madeira, sem metal.',
      itens: ['ferr-martelo-pedra', 'ferr-pinca-madeira'],
      html: '<p>Sem metal, ainda se faz muito. Estas duas ferramentas poupam as mãos e o material.</p>' }
  ],
  essenciais: [
    { id: 'essenciais-luz', nome: 'Luz caseira', desc: 'Velas feitas com cera e pavio.',
      itens: ['velas-caseiras'],
      html: '<p>Luz para horas, sem pilhas. O fogo exige vigia; a luz também.</p>' },
    { id: 'essenciais-grupo', nome: 'Gestão do grupo', desc: 'Crianças, idosos, animais e a organização de quem está no abrigo.',
      itens: ['grupo-criancas', 'grupo-idosos', 'grupo-animais', 'grupo-lideranca'],
      html: '<p>Numa emergência, cada pessoa tem necessidades diferentes. Estas fichas ajudam a cuidar de todos. Para os números, use a página Abrigo.</p>' }
  ],
  comida: [
    { id: 'comida-producao', nome: 'Produção caseira de alimentos', desc: 'Sal de mar por evaporação.',
      itens: ['sal-evaporacao'],
      html: '<p>Alguns alimentos básicos produzem-se em casa, com materiais simples.</p>' }
  ],
  plantas: [
    { id: 'plantas-cultivo', nome: 'Cultivo e sementes', desc: 'Compostagem e guardar sementes para a próxima época.',
      itens: ['compostagem', 'sementes-guardar'],
      html: '<p>Uma horta só dá comida se houver terra boa e sementes. Estas duas técnicas tratam disso.</p>' }
  ]
};
