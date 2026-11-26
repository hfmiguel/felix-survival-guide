/* Caça, abate, pele, conservação e preparação de animais comestíveis em Portugal. Em Portugal, caçar exige licença e respeitar épocas e planos de caça (ICNF). Espécies protegidas não se caçam. Confirme sempre as regras atuais. */
if (NOS_CATEGORIAS.indexOf('Caça e preparação') < 0) NOS_CATEGORIAS.push('Caça e preparação');

var LEGAL_CACA = '<ul><li>Caçar exige licença de caça válida e a carta de caçador. Sem isso é ilegal, mesmo em situação de sobrevivência, por isso informe as autoridades assim que possível.</li><li>Cada espécie tem épocas próprias, definidas anualmente pelo ICNF e pelo plano de caça da zona. Consulte antes de sair.</li><li>Não caçar espécies protegidas, como o lobo-ibérico ou as aves de rapina.</li></ul>';

var NOS_CACA = {
  'cac-coelho': {
    nome: 'Coelho-bravo', cat: 'Caça e preparação',
    resumo: 'Caça comum em matos e campos. Carne magra, rápida de preparar e de boa conservação quando é tratada logo.',
    secoes: [
      ['Valor calórico', alimKcal(136, 'Crua, sem osso. Cozida, sobe em concentração. Carne muito magra: junte gordura na cozedura.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Procure ao amanhecer e ao entardecer, perto de silvas, valados e campos de cultura. Ver também {{cac-lebre|lebre}}, que se trata de forma parecida.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Faça o abate com rapidez, de forma a que o animal não sofra.</div></li><li><div>Sangre logo a seguir, cortando a veia do pescoço, e deixe escorrer.</div></li><li><div>Eviscere o quanto antes, nas primeiras duas horas, para a carne não aquecer demasiado.</div></li></ol>'],
      ['Tirar a pele', '<ol class="steps"><li><div>Pendure pelas patas traseiras, ou prenda com uma corda por baixo.</div></li><li><div>Faça um corte circular à volta das patas traseiras, só na pele.</div></li><li><div>Puxe a pele para baixo, como se tirasse uma meia, até ao pescoço.</div></li><li><div>Corte as patas dianteiras e a cabeça, e retire a pele por completo.</div></li></ol><p class="note">Use luvas. Ver o aviso de riscos abaixo.</p>'],
      ['Conservação', '<ul><li>Refrigere logo, ou cozinhe no próprio dia. Sem frigorífico, mantenha fresco e à sombra e consuma em 12 horas.</li><li>Para durar mais: salgue e seque, ou defume em fumeiro. Congele em porções embaladas.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Lave bem por dentro. Corte às porções.</div></li><li><div>Guise com alho, cebola e vinho ou água, em lume brando, 60 a 90 minutos, até a carne se desfazer.</div></li><li><div>Ou asse no forno a 180 °C, untado, até o interior ficar bem cozido.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Coelhos e lebres podem transmitir tularemia, doença bacteriana que passa pelo sangue e por contacto com a pele. Use luvas ao tirar a pele, lave bem as mãos e cozinhe bem a carne. Não coma animais doentes ou que pareçam fracos.</p></div>'],
      ['Alternativas', '<p>Para proteína semelhante, {{alim-feijao|feijão}} ou {{alim-lentilha|lentilha}}. Para uma caça diferente, ver {{cac-perdiz|perdiz}}.</p>']
    ]
  },

  'cac-lebre': {
    nome: 'Lebre', cat: 'Caça e preparação',
    resumo: 'Maior e mais escura que o coelho, com carne mais forte. Precisa de maturação antes de cozinhar.',
    secoes: [
      ['Valor calórico', alimKcal(133, 'Crua, sem osso. Carne magra. Varia com a época e a idade do animal.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Abre-se a época de caça à lebre com regras próprias. Confirme no plano da zona.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata de forma rápida e humana.</div></li><li><div>Sangre logo, e eviscere nas primeiras duas horas.</div></li></ol>'],
      ['Tirar a pele', '<ol class="steps"><li><div>Pendure pelas patas traseiras.</div></li><li><div>Corte a pele à volta das patas traseiras e puxe para baixo.</div></li><li><div>Retire a cabeça e as patas dianteiras. Limpe bem.</div></li></ol>'],
      ['Conservação', '<ul><li><strong>Maturação:</strong> pendure sem pele, em local fresco e arejado, 2 a 3 dias. Amacia a carne e dá mais sabor.</li><li>Depois, congele ou salgue. Consuma logo se não for maturar.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Corte às porções e passe por vinagre ou vinho tinto, de um dia para o outro, se quiser sabor mais forte.</div></li><li><div>Guise em lume brando, 2 a 3 horas, até a carne se soltar do osso.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>A lebre é um dos animais que mais transmitem tularemia. Use luvas, lave tudo e cozinhe muito bem. Não coma animais doentes.</p></div>'],
      ['Alternativas', '<p>Para uma receita parecida, ver {{cac-coelho|coelho-bravo}}.</p>']
    ]
  },

  'cac-perdiz': {
    nome: 'Perdiz', cat: 'Caça e preparação',
    resumo: 'Ave de campo, pequena e de carne magra. Depena-se com facilidade se for escaldada.',
    secoes: [
      ['Valor calórico', alimKcal(120, 'Crua, com pele e sem osso. Cozida, mais concentrada.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Procure em campos abertos, perto de searas, cabeços e matos baixos, ao amanhecer.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez.</div></li><li><div>Retire o papo e as entranhas logo, para a carne não azedar.</div></li></ol>'],
      ['Depenar', '<ol class="steps"><li><div>Mergulhe em água a 60 a 70 °C durante 20 a 30 segundos. Não ferva.</div></li><li><div>Puxe as penas no sentido contrário ao do crescimento.</div></li><li><div>Passe as chamas numa frigideira seca para tirar a penugem.</div></li></ol><p>Se preferir, deixe a pele, que dá mais sabor e protege a carne.</p>'],
      ['Conservação', '<ul><li>Depenada e limpa, no frigorífico 1 a 2 dias.</li><li>Congele embrulhada. Para mais tempo, salgue e seque.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Tempere por dentro e por fora com sal, alho e ervas.</div></li><li><div>Asse no forno a 200 °C, 35 a 45 minutos, untada, até o interior ficar bem cozido.</div></li></ol><p class="note">Confirme a cozedura com um espeto no centro da peça: o sumo deve sair claro.</p>'],
      ['Riscos e doenças', '<div class="warn"><p>Aves de caça podem ter salmonela e campilobacter. Limpe as mãos e as superfícies com água quente e sabão, e cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para uma ave menor, ver {{cac-codorniz|codorniz}}. Para uma caça maior, {{cac-coelho|coelho-bravo}}.</p>']
    ]
  },

  'cac-codorniz': {
    nome: 'Codorniz', cat: 'Caça e preparação',
    resumo: 'Ave pequena e rápida de cozinhar. Pouca carne, mas muito saborosa.',
    secoes: [
      ['Valor calórico', alimKcal(135, 'Crua, com pele. Cada ave pesa pouco, por isso conte por unidade.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Procure em searas e campos de cereal. Ao levantar voo, é difícil. Por isso, vale mais em grupo.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez.</div></li><li><div>Retire as entranhas logo, para não azedar.</div></li></ol>'],
      ['Depenar', '<ol class="steps"><li><div>Escalde 20 a 30 segundos em água quente, sem ferver.</div></li><li><div>Puxe as penas. É pequena: leva pouco tempo.</div></li><li><div>Passe pelas chamas para tirar a penugem.</div></li></ol>'],
      ['Conservação', '<ul><li>Refrigerada, consuma em 1 dia.</li><li>Congele embrulhada, ou salgue e seque.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Tempere por dentro e por fora.</div></li><li><div>Asse no forno a 200 °C, 20 a 25 minutos.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Como as outras aves de caça, pode ter salmonela. Cozinhe até o interior ficar bem cozido.</p></div>'],
      ['Alternativas', '<p>Para uma ave maior, ver {{cac-perdiz|perdiz}}.</p>']
    ]
  },

  'cac-pombo-bravo': {
    nome: 'Pombo-torcaz', cat: 'Caça e preparação',
    resumo: 'Ave de bando, comum em campos e matas. Carne escura e forte. Os pombos de cidade não se caçam.',
    secoes: [
      ['Valor calórico', alimKcal(200, 'Crua, com pele. Carne escura e gorda, por isso mais calórica que a perdiz.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Só o pombo-torcaz selvagem é caça. Os pombos de cidade ou domésticos não se caçam: têm dono ou podem estar doentes.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez.</div></li><li><div>Retire as entranhas logo.</div></li></ol>'],
      ['Depenar', '<ol class="steps"><li><div>Escalde 20 a 30 segundos em água quente, sem ferver.</div></li><li><div>Puxe as penas. Retire também a pele se estiver áspera.</div></li></ol>'],
      ['Conservação', '<ul><li>Refrigerado, consuma em 1 dia.</li><li>Congele ou salgue. A carne escura guarda mal depois de cozinhada.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Deite de molho em vinho tinto ou leite durante algumas horas, para amaciar.</div></li><li><div>Asse ou guise 40 a 60 minutos em lume brando, até a carne se soltar.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Pombos podem transportar salmonela e outras bactérias. Lave bem as mãos e os utensílios e cozinhe bem.</p></div>'],
      ['Alternativas', '<p>Para uma ave parecida, ver {{cac-pato-bravo|pato-bravo}}.</p>']
    ]
  },

  'cac-pato-bravo': {
    nome: 'Pato-bravo', cat: 'Caça e preparação',
    resumo: 'Ave de zonas húmidas, com muita gordura sob a pele. Precisa de cozedura lenta.',
    secoes: [
      ['Valor calórico', alimKcal(200, 'Crua, com pele. A gordura da pele conta muito. Sem pele, baixa bastante.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Procure em lagoas, rios, arrozais e sapais, ao amanhecer ou ao entardecer.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez.</div></li><li><div>Retire as entranhas logo.</div></li></ol>'],
      ['Depenar', '<ol class="steps"><li><div>Escalde 30 a 40 segundos em água a 60 a 70 °C.</div></li><li><div>Puxe as penas, a começar pelo peito.</div></li><li><div>Passe pelas chamas para tirar a penugem.</div></li></ol>'],
      ['Conservação', '<ul><li>Refrigerado, 1 a 2 dias.</li><li>Congele. A gordura estraga mais depressa, por isso consuma antes de um mês.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Pique a pele e retire parte da gordura, para não ficar oleosa.</div></li><li><div>Asse no forno a 180 °C, 60 a 90 minutos, com a pele por cima.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Aves de zonas húmidas podem ter salmonela. Cozinhe até o interior ficar bem cozido, sem partes rosadas.</p></div>'],
      ['Alternativas', '<p>Para uma ave mais magra, ver {{cac-perdiz|perdiz}}.</p>']
    ]
  },

  'cac-javali': {
    nome: 'Javali', cat: 'Caça e preparação',
    resumo: 'Animal grande e muito caçado, com carne forte. Exige cozedura completa por causa dos parasitas.',
    secoes: [
      ['Valor calórico', alimKcal(143, 'Crua, magra. Varia muito com a idade e com a época.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>O javali é espécie de caça com regras próprias. Os machos adultos cheiram mais forte, e a carne deles é pior. Prefira animais jovens, com menos de um ano.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez, de forma a que o animal não sofra.</div></li><li><div>Sangre logo e eviscere nas primeiras horas.</div></li><li><div>Retire o fel com cuidado, para não estragar a carne.</div></li></ol>'],
      ['Tirar a pele e o pelo', '<ol class="steps"><li><div>Escalde a pele com água a 60 a 65 °C. Não ferva, senão a pele cozinha e fica mal.</div></li><li><div>Raspe o pelo com uma faca ou com uma pedra.</div></li><li><div>Lave bem e retire a pele e a gordura se a carne for para curar.</div></li></ol>'],
      ['Conservação', '<ul><li>Pendure pelas patas traseiras em local fresco, uns 2 a 3 dias, para amaciar.</li><li>Congele em porções. Para durar mais, salgue e seque (presunto e chouriço são formas tradicionais).</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Corte em peças. Para guisar, deite de molho em vinho tinto e alho de um dia para o outro.</div></li><li><div>Guise em lume brando 2 a 3 horas, até a carne se soltar.</div></li><li><div>Para assar, use forno a 160 °C, durante várias horas, sempre com líquido.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>O javali pode ter triquina, um parasita que passa para o homem pela carne crua ou mal cozida. <strong>Cozinhe a carne até o centro atingir 70 °C</strong>, sem partes rosadas. Não prove carne crua, nem em fumado ou salgado sem tratamento adequado. Use luvas ao manusear.</p></div>'],
      ['Alternativas', '<p>Para uma carne mais magra, ver {{cac-corco|corço}}. Para proteína vegetal, {{alim-feijao|feijão}}.</p>']
    ]
  },

  'cac-corco': {
    nome: 'Corço', cat: 'Caça e preparação',
    resumo: 'Veado pequeno dos matos do norte e do centro. Carne magra e de boa qualidade quando bem tratada.',
    secoes: [
      ['Valor calórico', alimKcal(120, 'Crua, magra. Varia com a época e a condição do animal.')],
      ['Caça e legalidade', LEGAL_CACA + '<p>Caça regulada por planos de gestão e épocas próprias. Animais doentes ou que pareçam fracos não se consomem.</p>'],
      ['Como abater e sangrar', '<ol class="steps"><li><div>Abata com rapidez, de forma a que o animal não sofra.</div></li><li><div>Sangre logo e eviscere o quanto antes, para a carne não aquecer.</div></li></ol>'],
      ['Tirar a pele', '<ol class="steps"><li><div>Pendure pelas patas traseiras, com a barriga aberta.</div></li><li><div>Corte a pele à volta das patas e puxe para baixo, como no coelho, com cuidado para não furar a carne.</div></li></ol>'],
      ['Conservação', '<ul><li>Maturar 3 a 5 dias pendurada e fresca amacia a carne.</li><li>Congele em porções, ou salgue e seque, como o presunto.</li></ul>'],
      ['Como preparar', '<ol class="steps"><li><div>Deite de molho em vinho e ervas durante a noite.</div></li><li><div>Guise em lume brando, 2 a 3 horas, ou asse em peça grande, com alho e gordura por cima.</div></li></ol>'],
      ['Riscos e doenças', '<div class="warn"><p>Carne de animal caçado pode ter parasitas e doenças. Use luvas e cozinhe até o centro ficar bem cozido. Não coma carne de animal doente.</p></div>'],
      ['Alternativas', '<p>Para carne mais forte, ver {{cac-javali|javali}}. Para algo mais leve, {{cac-coelho|coelho-bravo}}.</p>']
    ]
  },

  'cac-caracol': {
    nome: 'Caracol-comestível', cat: 'Caça e preparação',
    resumo: 'Fácil de apanhar e muito nutritivo, mas só se for depurado e bem cozido. Os caracóis apanhados em jardins ou junto a estradas podem estar contaminados.',
    secoes: [
      ['Valor calórico', alimKcal(90, 'Carne cozida, sem concha. Rica em proteína, com pouca gordura.')],
      ['Apanhar', '<ul><li>Apanhe em zonas afastadas de estradas e sem pesticidas. Chuva e humidade dão mais caracóis.</li><li>Escolha os de concha inteira e sem sinais de doença.</li></ul>'],
      ['Depurar', '<ol class="steps"><li><div>Ponha os caracóis num recipiente com tampa e furos para o ar.</div></li><li><div>Alimente com plantas que sabe que não são tóxicas, como alface ou couve, durante 3 a 5 dias.</div></li><li><div>Mude a água e a alimentação diariamente, para retirar as impurezas do intestino.</div></li></ol>'],
      ['Preparar', '<ol class="steps"><li><div>Mergulhe em água a ferver durante 2 a 3 minutos e retire da concha com um palito.</div></li><li><div>Retire a parte preta do fim do corpo e lave bem.</div></li><li><div>Cozinhe em água com sal e ervas 20 a 30 minutos, até ficarem bem cozidos.</div></li></ol>'],
      ['Conservação', '<ul><li>Depurados e cozidos, no frigorífico 1 a 2 dias.</li><li>Não se guardam crus.</li></ul>'],
      ['Riscos e doenças', '<div class="warn"><p>Caracóis podem transmitir <strong>Angiostrongylus</strong>, um parasita do rato que causa meningite. Por isso, depure bem, lave bem e <strong>cozinhe muito bem</strong>. Não coma caracóis crus nem mal cozidos, e não deixe crianças comer sem cozedura completa.</p></div>'],
      ['Alternativas', '<p>Para proteína, {{alim-feijao|feijão}} ou {{alim-lentilha|lentilha}}.</p>']
    ]
  }
};

Object.keys(NOS_CACA).forEach(function (k) { NOS[k] = NOS_CACA[k]; });

/* Subsecção nova da categoria Animais, em cartões */
var ANIMAIS_CACA = {
  id: 'animais-caca',
  nome: 'Caça, pele, conservação e preparo',
  desc: 'Animais comestíveis em Portugal: abate, pele, conservação e preparo. Com as regras de caça.',
  itens: ['cac-coelho', 'cac-lebre', 'cac-perdiz', 'cac-codorniz', 'cac-pombo-bravo', 'cac-pato-bravo', 'cac-javali', 'cac-corco', 'cac-caracol'],
  html: '<p>Em sobrevivência, a caça é uma fonte de proteína, mas só depois de conhecer as regras. Toque num animal para ver as épocas, como abater, tirar a pele, conservar e preparar.</p>' +
    '<div class="warn"><p>Em Portugal, caçar exige licença e carta de caçador, e respeitar épocas e espécies protegidas. Confirme as regras atuais no ICNF.</p></div>'
};
