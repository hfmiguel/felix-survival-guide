/* Fichas de sintomas, causas e sinais de alarme. Toda a informação da triagem vem daqui.
   Campos usados pela triagem:
   - tags.tipo: 'sintoma' | 'causa' | 'alarme'
   - triagem.perguntas: [{id, texto, alerta?}] (só em sintomas com filtro)
   - triagem.sintoma + triagem.excluir: a causa aparece se nenhuma resposta a excluir for dada
   - triagem.direto + triagem.alerta: sintoma que mostra logo a ficha (sem filtro)
   - itens: lista de sinais (só em 'alarme')
   Fontes: SNS 24 (Febre, Diarreia e Enfarte agudo do miocárdio, todas atualizadas em 2025).
   Os restantes sinais de alarme são conhecimento geral, por confirmar com uma fonte registada. */

if (typeof NOS_CATEGORIAS !== 'undefined' && NOS_CATEGORIAS.indexOf('Sintomas') < 0) NOS_CATEGORIAS.push('Sintomas');

var NOS_SINTOMAS = {
  'sinais-112': {
    nome: 'Sinais que pedem 112 agora', cat: 'Sintomas',
    resumo: 'Se algum destes sinais aparecer, não use a triagem. Peça socorro já, por qualquer meio disponível, e aplique os primeiros socorros do guia.',
    tags: { tipo: 'alarme' },
    itens: [
      'Falta de ar grave ou dificuldade em respirar',
      'Dor forte no peito',
      'Confusão súbita ou dificuldade em acordar',
      'Desmaio ou perda de consciência',
      'Hemorragia que não para com pressão',
      'Fraqueza de um lado do corpo, cara descaída ou fala arrastada',
      'Convulsão',
      'Inchaço da cara ou da garganta depois de uma picada ou alimento'
    ],
    secoes: [
      ['Porque é urgente', '<p>Estes sinais podem significar uma situação que não espera. Não tente diagnosticar. Peça socorro já e siga as ações da ficha de cada problema.</p>'],
      ['Fonte', '<p class="note">Falta de ar, confusão, dor no peito e dificuldade em respirar: SNS 24 (febre e enfarte, 2025). Os restantes: conhecimento geral, por confirmar com uma fonte registada.</p>']
    ]
  },

  'sint-febre': {
    nome: 'Febre', cat: 'Sintomas',
    resumo: 'Subida da temperatura. Na maioria dos casos é uma resposta normal a uma infeção e passa sozinha.',
    tags: { tipo: 'sintoma' },
    triagem: {
      perguntas: [
        { id: 'calor', texto: 'Esteve muito ao sol, em calor intenso ou a fazer esforço nas últimas horas?' },
        { id: 'medic', texto: 'Tomou algum medicamento ou vacina nos últimos dias?' },
        { id: 'dias', texto: 'A febre dura há mais de 3 dias?', alerta: 'Febre que não cede em 3 a 5 dias é sinal para procurar ajuda de saúde, se houver.' },
        { id: 'sinais', texto: 'Tem rigidez no pescoço, manchas na pele de aparecimento recente, sensibilidade forte à luz, confusão ou vómitos persistentes?', alerta: 'Estes sinais são urgentes. Se houver confusão ou dificuldade em respirar, trate como emergência e peça socorro.' }
      ]
    },
    secoes: [
      ['O que é', '<p>A febre é uma subida da temperatura de pelo menos 1 °C acima da temperatura habitual da pessoa. Em adultos, considera-se febre uma temperatura axilar acima de 37,5 °C ou timpânica acima de 37,7 °C.</p><p>A febre, por si só, não é uma doença. É uma resposta normal do organismo, e a sua altura não diz se a situação é grave.</p>'],
      ['Quando procurar ajuda', '<p>A febre, por si só, não é uma emergência. Procure ajuda de saúde, se houver, se tiver:</p><ul><li>Dor de cabeça que interfere com as atividades diárias.</li><li>Rigidez no pescoço e dor ao dobrar a cabeça para a frente.</li><li>Sensibilidade anormal à luz intensa.</li><li>Manchas na pele de aparecimento recente.</li><li>Confusão mental.</li><li>Vómitos persistentes.</li><li>Dificuldade em respirar ou dor no peito (é urgente).</li><li>Urina mais escura que o habitual.</li><li>Febre que não resolve em 3 a 5 dias.</li></ul><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['Crianças', '<p>Em crianças, a febre pede ajuda de saúde, se houver, nestes casos: menos de 3 meses de idade, temperatura axilar acima de 40 °C ou retal acima de 41 °C, febre com mais de 5 dias, convulsão, manchas na pele nas primeiras 24 a 48 horas, respiração rápida com cansaço, ou sonolência excessiva.</p><p>Trate como urgente se houver tosse rouca com respiração ruidosa, respiração com pieira e dificuldade, ou cansaço físico invulgar.</p><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['O que fazer', '<ul><li>Meça a temperatura. A febre pode ser medida com termómetro digital, sob a axila, no ouvido ou na boca, conforme a idade.</li><li>Beba líquidos com frequência e use roupa leve, sem cobertores extra.</li><li>Se estiver desconfortável, pode usar paracetamol ou ibuprofeno, seguindo o folheto. O intervalo mínimo entre duas tomas de paracetamol é de 4 horas.</li><li>Não dê aspirina a menores de 12 anos.</li><li>Não arrefeça com álcool nem com banho de água fria. Não baixam a febre e podem causar desconforto.</li><li>Os antibióticos não baixam a febre. Só devem ser usados se alguém com formação de saúde os indicar.</li></ul><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['Como evitar', '<ul><li>Lave as mãos antes das refeições e depois de contacto com pessoas doentes.</li><li>Evite o calor excessivo e o esforço forte nas horas mais quentes.</li></ul>']
    ]
  },
  'febre-infecao': {
    nome: 'Infeção viral ou bacteriana', cat: 'Sintomas',
    resumo: 'A causa mais comum de febre. Costuma durar entre 3 dias e uma semana.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-febre', excluir: {} },
    secoes: [
      ['O que pode ser', '<p>A febre é, na maioria das vezes, a resposta do organismo a uma infeção por vírus ou bactérias. Costuma durar entre 3 dias e uma semana.</p><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['O que fazer', '<p>Ver a ficha <a class="no-link" href="#no-sint-febre">Febre</a>, em «O que fazer».</p>'],
      ['Como evitar', '<p>Lave as mãos com frequência e evite contacto próximo com pessoas doentes.</p>']
    ]
  },
  'febre-calor': {
    nome: 'Calor, insolação ou esforço excessivo', cat: 'Sintomas',
    resumo: 'O calor e o esforço forte podem causar febre, sem infeção.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-febre', excluir: { calor: 'nao' } },
    secoes: [
      ['O que pode ser', '<p>Calor intenso, sol ou esforço físico forte podem elevar a temperatura sem infeção. O SNS 24 refere a insolação e a exposição a temperatura ambiente alta como causas comuns de febre.</p><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['O que fazer', '<p>Saia do sol, beba água e descanse num sítio fresco. Se a temperatura não baixar em pouco tempo, ou houver confusão, trate como insolação e como urgente. Ver também a ficha <a class="no-link" href="#no-soc-insolacao">Insolação e golpe de calor</a>.</p>'],
      ['Como evitar', '<p>Beba antes de ter sede, sobretudo no calor. Faça esforço nas horas mais frescas e use roupa clara e larga.</p>']
    ]
  },
  'febre-medicamento': {
    nome: 'Reação a medicamento ou vacina', cat: 'Sintomas',
    resumo: 'A febre pode surgir como reação a um medicamento ou a uma vacina.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-febre', excluir: { medic: 'nao' } },
    secoes: [
      ['O que pode ser', '<p>O SNS 24 refere que a febre pode surgir como reação a medicamentos ou vacinas.</p><p class="note">Fonte: SNS 24 · Febre (2025).</p>'],
      ['O que fazer', '<p>Se a febre vier com erupção na pele, inchaço ou dificuldade em respirar, é urgente. Não tome outra dose do medicamento suspeito sem avaliação de quem tiver formação de saúde.</p>'],
      ['Como evitar', '<p>Guarde o nome dos medicamentos e vacinas recentes para dar a quem o possa avaliar.</p>']
    ]
  },

  'sint-diarreia': {
    nome: 'Diarreia', cat: 'Sintomas',
    resumo: 'Alteração no volume e na consistência das fezes. Na maioria dos casos passa em alguns dias.',
    tags: { tipo: 'sintoma' },
    triagem: {
      perguntas: [
        { id: 'comida', texto: 'Comeu algo suspeito, bebeu água duvidosa ou viajou recentemente?' },
        { id: 'antibiotico', texto: 'Tomou antibiótico nas últimas semanas?' },
        { id: 'sangue', texto: 'Há sangue ou pus nas fezes, ou dor abdominal intensa?', alerta: 'Sangue nas fezes ou dor forte na barriga precisam de avaliação de saúde o quanto antes, se houver.' },
        { id: 'duracao', texto: 'A diarreia dura há mais de duas semanas?', alerta: 'Diarreia de mais de duas semanas precisa de avaliação de saúde, se houver.' },
        { id: 'desid', texto: 'Tem sinais de desidratação: muita sede, boca seca, pouca urina ou urina escura, tonturas?', alerta: 'Desidratação é urgente. Não espere que piore.' }
      ]
    },
    secoes: [
      ['O que é', '<p>A diarreia é uma alteração no volume e na consistência das fezes, com aumento do número de dejeções diárias. A diarreia aguda dura menos de duas semanas.</p><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['Quando procurar ajuda', '<p>Procure ajuda de saúde, se houver, quando:</p><ul><li>Diarreia com mais de duas semanas.</li><li>Dor intensa no abdómen.</li><li>Febre acima de 39 °C.</li><li>Sangue nas fezes.</li><li>Sinais de desidratação: sede, boca seca, pouca ou nenhuma urina, fraqueza, dores de cabeça ou urina escura.</li><li>Emagrecimento.</li></ul><p><strong>Crianças:</strong> observar com urgência se houver sangue ou pus nas fezes, dor abdominal intensa, febre elevada, boca e língua secas, ausência de lágrimas ao chorar, olhos encovados ou irritabilidade.</p><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['O que fazer', '<ul><li>Evite a desidratação: beba soluções de reidratação oral, aos poucos e com frequência. Sem elas, água limpa em pequenos goles.</li><li>Coma bananas e alimentos simples, como arroz ou torradas.</li><li>Evite, até melhorar, leite e derivados, gorduras, fibras em excesso, doces e bebidas açucaradas.</li><li>Lave bem as mãos, sobretudo depois da casa de banho e antes de comer, para não transmitir a outras pessoas.</li></ul><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['Como evitar', '<ul><li>Lave as mãos antes das refeições e depois de contacto com pessoas com sintomas de gastroenterite.</li><li>Lave e cozinhe bem os alimentos.</li></ul><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>']
    ]
  },
  'diarreia-gastro': {
    nome: 'Gastroenterite viral ou bacteriana', cat: 'Sintomas',
    resumo: 'Infeção do intestino, geralmente por vírus ou bactérias. A maioria passa em alguns dias.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-diarreia', excluir: {} },
    secoes: [
      ['O que pode ser', '<p>Uma das causas agudas mais frequentes de diarreia. Costuma ser causada por vírus ou bactérias.</p><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['O que fazer', '<p>Ver a ficha <a class="no-link" href="#no-sint-diarreia">Diarreia</a>, em «O que fazer».</p>'],
      ['Como evitar', '<p>Lave bem as mãos e cozinhe bem os alimentos e a água.</p>']
    ]
  },
  'diarreia-intoxicacao': {
    nome: 'Intoxicação alimentar', cat: 'Sintomas',
    resumo: 'Comida ou água contaminadas. Pode começar poucas horas depois da refeição.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-diarreia', excluir: { comida: 'nao' } },
    secoes: [
      ['O que pode ser', '<p>O SNS 24 indica a intoxicação alimentar, por alimentos ou água contaminados, como causa frequente de diarreia aguda.</p><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['O que fazer', '<p>Siga os cuidados da ficha <a class="no-link" href="#no-sint-diarreia">Diarreia</a>. Trate como urgente se houver sangue, dor forte ou sinais de desidratação.</p>'],
      ['Como evitar', '<p>Não consuma alimentos que tenham ficado muito tempo ao calor, sobretudo carne, peixe e ovos. Lave e cozinhe bem os alimentos.</p>']
    ]
  },
  'diarreia-antibiotico': {
    nome: 'Diarreia associada a antibiótico', cat: 'Sintomas',
    resumo: 'Os antibióticos alteram a flora intestinal e podem causar diarreia durante ou depois do tratamento.',
    tags: { tipo: 'causa' },
    triagem: { sintoma: 'sint-diarreia', excluir: { antibiotico: 'nao' } },
    secoes: [
      ['O que pode ser', '<p>Diarreia durante ou depois de um antibiótico. O SNS 24 refere-a como causa aguda frequente.</p><p class="note">Fonte: SNS 24 · Diarreia (2025).</p>'],
      ['O que fazer', '<p>Não pare o antibiótico por conta própria sem avaliação de quem tiver formação de saúde. Siga os cuidados da ficha <a class="no-link" href="#no-sint-diarreia">Diarreia</a>. Se a diarreia for forte ou tiver sangue, trate como urgente.</p>'],
      ['Como evitar', '<p>Tome o antibiótico só quando prescrito e como indicado.</p>']
    ]
  },

  'sint-peito': {
    nome: 'Dor no peito', cat: 'Sintomas',
    resumo: 'Pode ser um enfarte. Trate sempre como emergência e peça socorro.',
    tags: { tipo: 'sintoma' },
    triagem: { direto: true, alerta: 'Trate como emergência. Peça socorro já e não espere para ver se a dor passa.' },
    secoes: [
      ['Sinais', '<p>A dor forte e intensa no peito é o sintoma mais frequente de enfarte. Pode vir acompanhada de dor abdominal que se estende aos braços, às costas e ao maxilar, náuseas e vómitos, suores, falta de ar e tonturas.</p><p>Os sintomas costumam durar mais de 20 minutos, mas também podem ser intermitentes.</p><p class="note">Fonte: SNS 24 · Enfarte agudo do miocárdio (2025).</p>'],
      ['O que fazer', '<ol class="steps"><li><div>Peça socorro imediatamente, por qualquer meio disponível.</div></li><li><div>Sente a pessoa, numa posição confortável, e não a deixe fazer esforço.</div></li><li><div>Se houver medicamento prescrito para o coração, ajude a pessoa a tomá-lo como indicado.</div></li><li><div>Se a pessoa perder a consciência e deixar de respirar normalmente, comece a RCP: ver <a class="no-link" href="#no-guia-rcp">Reanimação (RCP)</a>.</div></li></ol>'],
      ['Como evitar', '<p>Deixar de fumar, controlar a pressão arterial, o colesterol e a glicemia, fazer exercício e ter uma alimentação equilibrada reduzem o risco de enfarte.</p><p class="note">Fonte: SNS 24 · Enfarte agudo do miocárdio (2025).</p>']
    ]
  },

  'sint-queimadura': {
    nome: 'Queimadura', cat: 'Sintomas',
    resumo: 'Arrefecer com água fresca cedo, cobrir e vigiar.',
    tags: { tipo: 'sintoma' },
    triagem: { direto: true, alerta: 'Trate como urgente se a queimadura for extensa, na cara, nas mãos, nos genitais ou nas articulações, ou se for em criança ou idoso.' },
    secoes: [
      ['O que fazer', '<p>Ver a ficha <a class="no-link" href="#no-guia-queimadura">Tratar uma queimadura</a>: arrefecer com água fresca durante cerca de 20 minutos, cobrir com pano limpo e não usar gelo, manteiga ou pasta de dentes.</p>']
    ]
  },
  'sint-hemorragia': {
    nome: 'Hemorragia', cat: 'Sintomas',
    resumo: 'Sangue que não para. Pressão direta primeiro; torniquete só como último recurso.',
    tags: { tipo: 'sintoma' },
    triagem: { direto: true, alerta: 'Se o sangue não parar com pressão, é urgente.' },
    secoes: [
      ['O que fazer', '<p>Pressione a ferida com pano limpo, com força, durante vários minutos. Só use torniquete se a pressão não chegar, num braço ou perna. Ver a ficha <a class="no-link" href="#no-guia-torniquete">Aplicar um torniquete</a>.</p>']
    ]
  },
  'sint-entorse': {
    nome: 'Entorse', cat: 'Sintomas',
    resumo: 'Torção de uma articulação, com dor e inchaço. Gelo embrulhado, elevação e repouso.',
    tags: { tipo: 'sintoma' },
    triagem: { direto: true, alerta: 'Se não conseguir apoiar a articulação ou houver deformação, pode ser fratura: ver a ficha de fratura.' },
    secoes: [
      ['O que fazer', '<p>Ver a ficha <a class="no-link" href="#socorros-entorse">Entorse</a>: pare de usar a articulação, eleve-a e aplique gelo embrulhado durante 15 a 20 minutos de cada vez.</p>']
    ]
  },
  'sint-fratura': {
    nome: 'Fratura ou osso partido', cat: 'Sintomas',
    resumo: 'Dor forte, deformação ou incapacidade de usar o membro. Imobilize e não tente endireitar o osso.',
    tags: { tipo: 'sintoma' },
    triagem: { direto: true, alerta: 'Trate como urgente se o osso estiver fora do sítio, se a pele estiver aberta com osso à vista, ou se houver sangue que não para.' },
    secoes: [
      ['O que fazer', '<p>Ver a ficha <a class="no-link" href="#no-guia-fratura">Imobilizar uma fratura</a>: imobilize o membro sem o endireitar, e pare o movimento até o osso estar seguro.</p>'],
      ['Fonte', '<p class="note">Por confirmar: esta ficha ainda não tem fonte registada.</p>']
    ]
  }
};

Object.keys(NOS_SINTOMAS).forEach(function (k) { NOS[k] = NOS_SINTOMAS[k]; });
