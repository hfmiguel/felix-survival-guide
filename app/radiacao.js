/* Radiação: abrigo, cuidados, iodo, medição e construção de um detetor, para fazer sem depender de ninguém.
   Cada registo indica de onde vem a informação. Onde não há fonte, está marcado "por confirmar". */

var NOS_RADIACAO = {
  'rad-abrigo-entrar': {
    nome: 'Entrar e fechar tudo', cat: 'Radiação',
    resumo: 'Primeiro passo: ir para dentro de um edifício, para o centro ou para a cave, longe de janelas e portas.',
    fontes: ['cdc-radiacao-resposta', 'gov-uk-radiacao-publico', 'epa-proteger-radiacao'],
    nota_fontes: 'Medidas de abrigo do CDC, GOV.UK e EPA. Edifícios de tijolo, pedra ou betão protegem melhor (GOV.UK).',
    secoes: [
      ['Como fazer', `<p>Entre no edifício mais próximo o mais depressa possível. Edifícios de tijolo, pedra ou betão protegem melhor, mas qualquer edifício é melhor do que estar ao ar livre.</p>
<ol class="steps">
<li><div><strong>Vá para o centro do edifício</strong> ou para uma cave, longe de portas, janelas e paredes exteriores.</div></li>
<li><div><strong>Feche portas e janelas</strong> exteriores e tranque-as.</div></li>
<li><div><strong>Leve os animais</strong> para dentro.</div></li>
<li><div><strong>Fique lá dentro.</strong> Não saia para buscar família ou animais.</div></li>
</ol>`]
    ]
  },
  'rad-abrigo-ventilacao': {
    nome: 'Desligar a ventilação', cat: 'Radiação',
    resumo: 'Ventiladores e ar condicionado que puxam ar de fora devem ser desligados, e as grelhas fechadas.',
    fontes: ['gov-uk-radiacao-publico'],
    nota_fontes: 'O GOV.UK fala de sistemas críticos, sem exemplos. Por confirmar: quais são em casa.',
    secoes: [
      ['Como fazer', `<p>Desligue os ventiladores e o ar condicionado que puxam ar do exterior, e feche as grelhas de ventilação, incluindo as de entrada de ar.</p>
<ul>
<li>Sistemas indispensáveis podem continuar ligados.</li>
<li>Se não souber qual é o sistema, desligue-o.</li>
</ul>`]
    ]
  },
  'rad-abrigo-quanto': {
    nome: 'Quanto tempo ficar dentro', cat: 'Radiação',
    resumo: 'Fique dentro um a dois dias, ou mais. Depois, o tempo depende de quanto cai a radiação, e isso mede-se.',
    fontes: ['gov-uk-radiacao-publico', 'sciam-agua-radiacao'],
    nota_fontes: 'O GOV.UK fala em um a dois dias ou mais. O iodo-131 tem meia-vida de 8 dias (SciAm). Saber quando sair com segurança é raciocínio prático, por confirmar com medição real.',
    secoes: [
      ['Como fazer', `<p>O GOV.UK fala em <strong>um a dois dias, ou mais</strong> de abrigo.</p>
<ul>
<li>Tenha água e comida em embalagem selada para esse período (ver {{rad-comida-agua|Comida e água}}).</li>
<li>Para decidir quando sair, meça no exterior com um instrumento, como em {{rad-medir-procedimento|Como medir}}. Quando a leitura estiver perto do fundo normal do local, a saída é mais segura.</li>
<li>Sem instrumento, a referência é o tempo: o iodo-131 perde metade da radiação em 8 dias. O césio-137 demora cerca de 30 anos.</li>
</ul>`]
    ]
  },
  'rad-roupa-exterior': {
    nome: 'Tirar a roupa exterior', cat: 'Radiação',
    resumo: 'Se esteve ao ar livre perto do incidente, tire a roupa exterior o mais cedo possível, antes de entrar.',
    fontes: ['gov-uk-radiacao-publico'],
    nota_fontes: 'O GOV.UK diz que tirar a roupa exterior pode remover cerca de 90% da contaminação. Ensacar a roupa não vem na fonte: por confirmar.',
    secoes: [
      ['Como fazer', `<p>Se esteve ao ar livre perto do incidente, <strong>tire a roupa exterior</strong> antes de entrar em casa. Segundo o GOV.UK, só isto pode remover cerca de 90% da contaminação.</p>
<ul>
<li>Por confirmar: meter a roupa num saco fechado e guardá-la longe das pessoas, até poder lavá-la ou eliminá-la.</li>
</ul>`]
    ]
  },
  'rad-lavar': {
    nome: 'Lavar pele e cabelo', cat: 'Radiação',
    resumo: 'Duche, ou limpeza com um pano húmido, com sabão ou champô suave e sem condicionador.',
    fontes: ['cdc-radiacao-resposta', 'gov-uk-radiacao-publico', 'epa-proteger-radiacao'],
    nota_fontes: 'Por confirmar: o procedimento completo de autodescontaminação, que o GOV.UK remete para uma página própria, não lida.',
    secoes: [
      ['Como fazer', `<p>Lave as partes do corpo que estiveram expostas:</p>
<ul>
<li><strong>Duche</strong>, se for possível, com sabão ou champô suave.</li>
<li>Se não houver duche, <strong>limpe as partes expostas com um pano húmido</strong>.</li>
<li>Não use condicionador no cabelo.</li>
</ul>`]
    ]
  },
  'rad-comida-agua': {
    nome: 'Comida e água', cat: 'Radiação',
    resumo: 'Coma alimentos em embalagem selada e beba água engarrafada. Ferver não tira a radiação da água.',
    fontes: ['epa-proteger-radiacao', 'cdc-radiacao-resposta', 'sciam-agua-radiacao'],
    nota_fontes: 'Embalagem selada e água engarrafada: EPA e CDC. Ferver, lixívia e UV não removem material radioativo: SciAm. Por confirmar: a lista de alimentos a descartar.',
    secoes: [
      ['Como fazer', `<p>Durante o abrigo, use <strong>água engarrafada</strong> e <strong>alimentos em embalagem selada</strong>, como dizem a EPA e o CDC.</p>
<ul>
<li>Não coma alimentos que estiveram ao ar livre sem embalagem.</li>
<li>Se só tiver água da torneira, de poço ou de rio, veja {{rad-agua-tratar|Água contaminada: o que funciona}}.</li>
</ul>`]
    ]
  },
  'rad-agua-tratar': {
    nome: 'Água contaminada: o que funciona', cat: 'Radiação',
    resumo: 'Ferver, lixívia e UV não tiram a radiação. Carvão ativado, osmose inversa e abrandamento tiram a maioria dos isótopos.',
    fontes: ['sciam-agua-radiacao'],
    nota_fontes: 'Fonte jornalística (SciAm), não técnica. Por confirmar com um ensaio: a eficácia real de filtros caseiros de carvão ativado para césio e iodo. O trítio não se filtra.',
    secoes: [
      ['O que funciona', `<p>Ferver e lixívia matam germes, mas <strong>não tiram material radioativo</strong> da água.</p>
<ul>
<li><strong>Carvão ativado, osmose inversa ou abrandamento:</strong> podem remover iodo-131 e césio-134/137.</li>
<li><strong>Espera:</strong> o iodo-131 perde metade da radiação em 8 dias. O césio-137 demora cerca de 30 anos, por isso a espera não serve para ele.</li>
<li><strong>Trítio:</strong> não se filtra.</li>
</ul>
<p class="note">Por confirmar em casa: a eficácia de um filtro de carvão improvisado para estes isótopos. Depois de filtrar, a fervura continua a ser necessária para os germes.</p>`]
    ]
  },
  'rad-iodo-quem': {
    nome: 'Iodo estável: quem toma e quando', cat: 'Radiação',
    resumo: 'O iodo estável protege a tiroide do iodo radioativo. Uma dose protege cerca de 24 horas, e tem de ser tomada antes ou logo após a exposição.',
    fontes: ['nys-ki-informacao-publico', 'fda-ki-perguntas'],
    nota_fontes: 'Departamento de Saúde de Nova Iorque, com base nas recomendações da FDA. A FDA é um rascunho, não vinculativo. Por confirmar: que comprimidos existem no seu país.',
    secoes: [
      ['Timing e efeito', `<ul>
<li>Funciona melhor <strong>antes ou logo depois</strong> da exposição. Ainda ajuda 3 a 4 horas depois, com menos efeito.</li>
<li>Uma dose protege <strong>cerca de 24 horas</strong>. A FDA não dá prazo para repetir a dose.</li>
<li>Depois de sair da zona afetada, não é preciso continuar a tomar.</li>
</ul>`],
      ['Não tomar se', `<ul>
<li><strong>Alergia ao iodo</strong> ou ao iodeto de potássio.</li>
<li>Doença da tiroide, como Graves ou nódulos: a FDA recomenda evitar.</li>
</ul>
<p class="note">Recém-nascidos, grávidas e lactantes têm prioridade para outras medidas, como o abrigo. Os recém-nascidos devem ser vigiados para sintomas da tiroide.</p>`]
    ]
  },
  'rad-iodo-doses': {
    nome: 'Iodo estável: a dose por idade', cat: 'Radiação',
    resumo: 'Tabela de doses por idade. Confirme sempre o rótulo do comprimido que tiver.',
    fontes: ['nys-ki-informacao-publico', 'fda-ki-perguntas'],
    nota_fontes: 'Doses do fact sheet de Nova Iorque, baseado na FDA. Os comprimidos reais variam: confirme sempre o rótulo. Por confirmar: a dose para quem pesa menos do que o indicado.',
    secoes: [
      ['Tabela', `<table class="tabela">
<thead><tr><th>Idade</th><th>Dose de iodeto de potássio</th><th>Comprimidos de 65 mg</th><th>Comprimidos de 130 mg</th></tr></thead>
<tbody>
<tr><td>Adultos, mais de 18 anos</td><td>130 mg</td><td>2</td><td>1</td></tr>
<tr><td>12 a 18 anos, mais de 68 kg (150 lb)</td><td>130 mg</td><td>2</td><td>1</td></tr>
<tr><td>12 a 18 anos, menos de 68 kg</td><td>65 mg</td><td>1</td><td>1/2</td></tr>
<tr><td>3 a 12 anos</td><td>65 mg</td><td>1</td><td>1/2</td></tr>
<tr><td>1 mês a 3 anos</td><td>32 mg</td><td>1/2</td><td>1/4</td></tr>
<tr><td>Recém-nascidos até 1 mês</td><td>16 mg</td><td>1/4</td><td>1/8</td></tr>
</tbody></table>
<p class="note">Por confirmar: se o rótulo do seu comprimido indica outras doses. Não dê metades de comprimido a crianças sem confirmar a dose no rótulo.</p>`]
    ]
  },
  'rad-tempo-distancia': {
    nome: 'Tempo, distância e blindagem', cat: 'Radiação',
    resumo: 'Três formas de reduzir a dose: menos tempo, mais distância e barreiras entre si e a fonte.',
    fontes: ['epa-proteger-radiacao'],
    nota_fontes: 'A EPA descreve o princípio, sem valores de referência.',
    secoes: [
      ['Como fazer', `<p>A dose de radiação depende de três coisas:</p>
<ul>
<li><strong>Tempo:</strong> quanto menos tempo se está exposto, menor a dose.</li>
<li><strong>Distância:</strong> a dose desce muito ao afastar-se da fonte.</li>
<li><strong>Blindagem:</strong> chumbo, betão ou água bloqueiam os raios gama e X. É por isso que o abrigo em edifício sólido ajuda.</li>
</ul>`]
    ]
  },
  'rad-cenario-portugal': {
    nome: 'O risco em Portugal: o cenário Almaraz', cat: 'Radiação',
    resumo: 'O cenário de referência em Portugal é uma nuvem vinda de Almaraz (Espanha). O risco é moderado e de probabilidade baixa.',
    fontes: ['anepc-anr-2019'],
    nota_fontes: 'Avaliação Nacional de Riscos 2019, secção 4.24. Não há registo de emergências radiológicas críticas em Portugal.',
    secoes: [
      ['O que a avaliação prevê', `<p>Um acidente em <strong>Almaraz</strong>, a cerca de 100 km da fronteira, no inverno:</p>
<ul>
<li>A nuvem radioativa chega à zona de fronteira algum tempo depois, e a água contaminada pode chegar ao Tejo, a jusante.</li>
<li>A avaliação <strong>não espera efeitos diretos da nuvem</strong>, e não prevê deslocar populações.</li>
<li>A pesca, a agricultura e a pecuária podem ser restringidas, com monitorização.</li>
<li>Probabilidade baixa, período de retorno superior a 200 anos. Risco global: moderado.</li>
</ul>
<p class="note">A avaliação não traz medidas de abrigo, iodo nem medição. Essas vêm das fontes desta categoria.</p>`]
    ]
  },
  'rad-medir-unidades': {
    nome: 'Unidades: o que significa a leitura', cat: 'Radiação',
    resumo: 'O medidor dá a taxa de dose em microsieverts por hora (µSv/h). Perceber a unidade evita erros de leitura.',
    fontes: ['arpansa-guia-medidor'],
    nota_fontes: 'O valor de 0,05 a 0,4 µSv/h é o natural típico indicado pela ARPANSA para a Austrália. Por confirmar: valores de referência do seu local, que variam com o solo e a altitude.',
    secoes: [
      ['Como ler', `<p>Um medidor mostra normalmente:</p>
<ul>
<li><strong>Taxa de dose (µSv/h):</strong> quanta radiação recebe por hora no local.</li>
<li><strong>Dose acumulada (µSv):</strong> o total recebido durante o tempo de medição.</li>
</ul>
<p>Como referência, a ARPANSA indica <strong>0,05 a 0,4 µSv/h</strong> como natural típico na Austrália. Meça sempre o seu fundo para ter a sua própria referência.</p>`]
    ]
  },
  'rad-medir-instrumento': {
    nome: 'Que instrumento usar', cat: 'Radiação',
    resumo: 'Para medir a taxa de dose com precisão, a referência é a câmara de ionização. Um contador GM é mais simples, mas menos exato.',
    fontes: ['hps-detetores-ate'],
    nota_fontes: 'Health Physics Society. Por confirmar: o custo e a disponibilidade de cada tipo no seu país.',
    secoes: [
      ['Tipos', `<p>Há dois tipos comuns:</p>
<ul>
<li><strong>Câmara de ionização:</strong> é a referência para medir a taxa de dose com a maior precisão.</li>
<li><strong>Contador GM:</strong> mede contagens e é mais barato, mas não mede a energia depositada e tende a dar valores altos em radiação natural.</li>
</ul>
<p class="note">Leituras muito baixas, no limite inferior de um medidor, são menos fiáveis.</p>`]
    ]
  },
  'rad-medir-procedimento': {
    nome: 'Como medir: fundo, local e registo', cat: 'Radiação',
    resumo: 'Primeiro mede-se o fundo, sem fonte por perto. Depois cada local, durante cinco minutos, com registo das leituras.',
    fontes: ['arpansa-guia-medidor'],
    nota_fontes: 'Procedimento do medidor RDS-120 (ARPANSA). Os limiares de 1 e 10 µSv/h são os desse modelo e desse guia.',
    secoes: [
      ['Passos', `<ol class="steps">
<li><div><strong>Leitura de fundo.</strong> Deixe o medidor 5 minutos num sítio sem fonte conhecida e anote o valor.</div></li>
<li><div><strong>Cada local.</strong> Coloque o medidor no sítio a medir, durante 5 minutos, e anote a leitura.</div></li>
<li><div><strong>Registo.</strong> Anote a hora, o local e o valor de cada leitura.</div></li>
</ol>
<p>O guia ARPANSA trata leituras entre 1 e 10 µSv/h como nível de atenção, e o alarme do modelo dispara aos 10 µSv/h. Com leituras assim, afaste-se da fonte e volte ao abrigo.</p>`]
    ]
  },
  'rad-detetor-construir': {
    nome: 'Construir um contador Geiger', cat: 'Radiação',
    resumo: 'Um contador Geiger de tubo SBM-20 funciona com cerca de 400 V. O perigo principal é o choque. Calibrar é a parte difícil.',
    fontes: ['mit-geiger-diy'],
    nota_fontes: 'Handout do MIT (22.S902, 2015). O handout não descreve calibração nem contagens esperadas. Por confirmar: como calibrar sem fonte conhecida.',
    secoes: [
      ['Visão geral', `<p>O circuito do MIT usa um tubo <strong>SBM-20</strong> e um conversor que sobe os 9 V de uma pilha para cerca de <strong>400 V</strong>. O tubo gera um impulso por cada partícula beta ou gama, e o circuito transforma esse impulso num clique e num LED.</p>
<ul>
<li>Deteta <strong>beta e gama</strong>, não alfa: as paredes de aço do tubo são grossas de mais para o alfa.</li>
<li>O circuito é analógico, sem microcontrolador.</li>
</ul>`],
      ['Segurança', `<p class="note">Há partes da placa a 400 V sempre que a pilha está ligada. A corrente é pequena, mas dá um choque forte. Não toque na placa com a pilha ligada. Desligue a bateria quando acabar, e apoie a placa para que nada faça curto-circuito.</p>`],
      ['Testar', `<ol class="steps">
<li><div><strong>Tensão de saída do regulador:</strong> confirme cerca de 5 V.</div></li>
<li><div><strong>Impulso de teste:</strong> encoste brevemente os pontos do tubo: deve haver um clique e um pulso no LED.</div></li>
<li><div><strong>Alta tensão:</strong> ajuste o potenciómetro até ler cerca de 400 V (o handout usa um divisor de 1000:1 e um multímetro com a escala de 10 MΩ).</div></li>
<li><div><strong>Fundo:</strong> no fundo normal, deve ouvir-se um clique a cada poucos segundos ou menos.</div></li>
</ol>`],
      ['Calibrar', `<p>O handout não diz como calibrar. Sem uma fonte conhecida, não sabe a sua contagem por minuto para uma dose conhecida.</p>
<ul>
<li>Por confirmar: comparar com um medidor já calibrado, no mesmo sítio e ao mesmo tempo.</li>
<li>Por confirmar: usar uma fonte de referência conhecida.</li>
</ul>
<p class="note">Um contador caseiro serve para ver se a radiação está acima do fundo. Para decidir doses, use um medidor calibrado ou fontes validadas.</p>`]
    ]
  }
};

Object.keys(NOS_RADIACAO).forEach(function (k) { NOS[k] = NOS_RADIACAO[k]; });

var RADIACAO_CATEGORIA = {
  id: 'radiacao',
  nome: 'Radiação',
  desc: 'Abrigo, cuidados, iodo, medição e construção de um detetor, para fazer sem ajuda de terceiros.',
  subs: [
    { id: 'rad-abrigo', nome: 'Abrigo', desc: 'Onde ficar, como fechar a casa e quando sair.',
      html: '<p>O melhor abrigo é um edifício sólido, por dentro e longe das janelas.</p>',
      itens: ['rad-abrigo-entrar', 'rad-abrigo-ventilacao', 'rad-abrigo-quanto'] },
    { id: 'rad-cuidados', nome: 'Roupas e cuidados', desc: 'Roupa, banho, comida e água.',
      html: '<p>Depois de estar exposto, tire a contaminação do corpo e não a leve para dentro de casa.</p>',
      itens: ['rad-roupa-exterior', 'rad-lavar', 'rad-comida-agua', 'rad-agua-tratar'] },
    { id: 'rad-iodo', nome: 'Iodo estável', desc: 'Quando tomar, quem não deve tomar e a dose por idade.',
      html: '<p>O iodo estável protege a tiroide do iodo radioativo. Não protege de outros isótopos nem de quem está fora da zona de exposição.</p>',
      itens: ['rad-iodo-quem', 'rad-iodo-doses'] },
    { id: 'rad-principios', nome: 'Princípios de proteção', desc: 'Tempo, distância, blindagem e o risco do cenário.',
      html: '<p>Três princípios que valem para qualquer fonte de radiação.</p>',
      itens: ['rad-tempo-distancia', 'rad-cenario-portugal'] },
    { id: 'rad-medir', nome: 'Medir e construir', desc: 'Unidades, instrumentos, como registar leituras e como construir um contador.',
      html: '<p>Medir mostra se a radiação está acima do fundo. Só faz sentido com uma referência de fundo e um registo.</p>',
      itens: ['rad-medir-unidades', 'rad-medir-instrumento', 'rad-medir-procedimento', 'rad-detetor-construir'] }
  ]
};
