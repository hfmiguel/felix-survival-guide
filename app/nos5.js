/* Lote 2 de guias passo a passo: primeiros socorros, fogo, abrigo e água. Primeiros socorros: pendente de confirmação com a Cruz Vermelha Portuguesa. */
if (NOS_CATEGORIAS.indexOf('Guias passo a passo') < 0) NOS_CATEGORIAS.push('Guias passo a passo');

var NOS_GUIAS2 = {
  'guia-fratura': {
    nome: 'Imobilizar uma fratura', cat: 'Guias passo a passo',
    resumo: 'Parar o movimento de um osso partido, sem o endireitar, até chegar ajuda. Por confirmar com a Cruz Vermelha Portuguesa.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 150" role="img" aria-label="Braço imobilizado com tala">' +
        '<path class="s" d="M30 60 H210 M30 90 H210"/>' +
        '<rect class="as" x="70" y="48" width="100" height="54" rx="6"/>' +
        '<line class="m" x1="60" y1="40" x2="60" y2="100"/><line class="m" x1="180" y1="40" x2="180" y2="100"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">tala acima e abaixo da fratura</text>' +
        '<text class="ta" x="120" y="130" text-anchor="middle">a articulação de cima e a de baixo ficam imóveis</text></svg>' +
        '<figcaption>Esquema: a tala prende as articulações vizinhas do osso partido.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Não tente endireitar o membro. Imobilize-o na posição em que está.</div></li><li><div>Prepare uma tala rígida: um pau, uma tábua ou um cartão grosso, com almofada de tecido.</div></li><li><div>Coloque a tala de forma a imobilizar a articulação acima e a de baixo da fratura.</div></li><li><div>Prenda com tiras de tecido, sem apertar demais.</div></li><li><div>Verifique a circulação: pele quente e rosada, sensibilidade e movimento dos dedos. Se ficarem frios, pálidos ou dormentes, afrouxe um pouco.</div></li></ol>'],
      ['Cuidado', '<div class="warn"><p class="warn-label">Atenção</p><p>Se houver osso a sair pela pele, não o empurre para dentro. Cubra com pano limpo e imobilize. Se suspeitar de lesão na coluna ou na cabeça, não mova a pessoa, salvo perigo imediato.</p></div>']
    ]
  },
  'guia-rcp': {
    nome: 'Reanimação (RCP) em adultos', cat: 'Guias passo a passo',
    resumo: 'Manter o sangue a circular quando alguém não respira e não reage. Pode salvar uma vida.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 160" role="img" aria-label="Mãos no centro do peito">' +
        '<rect class="s" x="60" y="20" width="120" height="110" rx="20"/>' +
        '<rect class="as" x="90" y="60" width="60" height="26" rx="6"/>' +
        '<text class="t" x="120" y="110" text-anchor="middle">centro do peito</text>' +
        '<text class="ta" x="120" y="150" text-anchor="middle">100 a 120 compressões por minuto</text></svg>' +
        '<figcaption>Esquema: as mãos no centro do peito, com os braços esticados e o peso do corpo.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Verifique se o local é seguro. Chame ajuda e, se houver rede, ligue 112.</div></li><li><div>Veja se a pessoa responde. Se não responder, e não respirar ou respirar de forma anormal, comece a RCP.</div></li><li><div>Coloque as mãos uma sobre a outra no centro do peito.</div></li><li><div>Faça compressões fortes e rápidas, com 5 a 6 cm de profundidade e 100 a 120 por minuto.</div></li><li><div>Continue até chegar ajuda, a pessoa respirar ou você ficar sem forças.</div></li></ol>'],
      ['Atenção', '<p class="note">Este guia não substitui um curso prático. Com formação, acrescentam-se as insuflações (2 após cada 30 compressões). Se houver desfibrilhador (DAE) por perto, use-o e siga as instruções de voz. Confirme o protocolo atual com a Cruz Vermelha Portuguesa.</p>']
    ]
  },
  'guia-queimadura': {
    nome: 'Tratar uma queimadura', cat: 'Guias passo a passo',
    resumo: 'Arrefecer a pele cedo, cobrir e vigiar. Quanto mais cedo arrefecer, menos dano. Por confirmar com a Cruz Vermelha Portuguesa.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 130" role="img" aria-label="Água a arrefecer a queimadura">' +
        '<path class="s" d="M40 60 Q60 40 80 60 T120 60 T160 60 T200 60"/>' +
        '<path class="m" d="M40 20 Q60 0 80 20 T120 20 T160 20 T200 20"/>' +
        '<rect class="as" x="90" y="70" width="60" height="30" rx="8"/>' +
        '<text class="t" x="120" y="122" text-anchor="middle">água fresca, 20 minutos</text></svg>' +
        '<figcaption>Esquema: água fresca, corrente, sobre a zona queimada.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Afaste a pessoa da fonte de calor.</div></li><li><div>Arrefeça a zona com água fresca, corrente, durante cerca de 20 minutos.</div></li><li><div>Retire anéis, relógios e roupa apertada, antes de a zona inchar.</div></li><li><div>Cubra com pano limpo e seco. Não use algodão solto.</div></li><li><div>Não rebente bolhas e não aplique manteiga, gelo, pasta de dentes ou óleos.</div></li></ol>'],
      ['Procurar ajuda', '<div class="warn"><p class="warn-label">Atenção</p><p>Queimaduras na cara, nas mãos, nos genitais, nas articulações, muito extensas, ou em crianças e idosos, precisam de avaliação médica. Se houver rede, ligue 112.</p></div>']
    ]
  },
  'guia-corte': {
    nome: 'Tratar um corte ou ferida', cat: 'Guias passo a passo',
    resumo: 'Limpar, parar o sangue, cobrir e vigiar sinais de infeção.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 130" role="img" aria-label="Ferida limpa e coberta">' +
        '<rect class="s" x="40" y="30" width="160" height="70" rx="14"/>' +
        '<path class="as" d="M90 65 H150"/>' +
        '<rect class="m" x="80" y="50" width="80" height="30" rx="4"/>' +
        '<text class="t" x="120" y="122" text-anchor="middle">pano limpo sobre a ferida</text></svg>' +
        '<figcaption>Esquema: ferida limpa, com pano por cima a fazer pressão.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Pressione a ferida com pano limpo até o sangue abrandar.</div></li><li><div>Lave com água limpa, corrente, tirando a sujidade visível.</div></li><li><div>Cubra com pano ou penso limpo, e aperte levemente para não voltar a sangrar.</div></li><li><div>Troque o penso ao fim de algumas horas, ou se ficar molhado e sujo.</div></li></ol>'],
      ['Vigiar', '<ul><li>Calor, vermelhidão a alastrar, inchaço, pus ou cheiro desagradável são sinais de infeção.</li><li>Febre ou listras vermelhas a subir pelo membro pedem avaliação médica.</li></ul>']
    ]
  },
  'guia-fogueira-piramide': {
    nome: 'Fogueira em pirâmide', cat: 'Guias passo a passo',
    resumo: 'Uma das fogueiras mais fáceis de manter, porque o fogo sobe pela pilha e arde durante muito tempo.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 170" role="img" aria-label="Pirâmide de lenha">' +
        '<rect class="s" x="40" y="130" width="160" height="16" rx="4"/>' +
        '<rect class="s" x="60" y="100" width="120" height="16" rx="4"/>' +
        '<rect class="s" x="80" y="70" width="80" height="16" rx="4"/>' +
        '<path class="a" d="M110 60 Q100 44 116 36 Q114 48 124 52 Q130 40 124 26 Q140 40 132 60 Z"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">isca no topo</text></svg>' +
        '<figcaption>Esquema: lenha grossa em baixo, mais fina em cima, isca no topo.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Escolha um sítio plano, limpo e protegido do vento.</div></li><li><div>Faça a base com dois troncos ou ramos grossos, paralelos, com espaço para o ar entrar.</div></li><li><div>Ponha ramos mais finos atravessados por cima, em camadas.</div></li><li><div>No topo, coloque gravetos finos e a isca seca.</div></li><li><div>Acenda a isca por baixo. O fogo sobe pela pilha, a arder devagar.</div></li></ol>'],
      ['Dicas', '<ul><li>Ar a circular por baixo faz o fogo arder melhor.</li><li>Acrescente lenha aos poucos, pelo lado de onde vem o vento.</li></ul>']
    ]
  },
  'guia-fogueira-tipi': {
    nome: 'Fogueira em tipi', cat: 'Guias passo a passo',
    resumo: 'Uma fogueira de cone que arranca depressa com pouca isca e é boa para cozinhar.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 170" role="img" aria-label="Tipi de gravetos">' +
        '<path class="s" d="M120 30 L60 150 M120 30 L180 150"/>' +
        '<line class="m" x1="90" y1="100" x2="150" y2="100"/><line class="m" x1="80" y1="130" x2="160" y2="130"/>' +
        '<path class="a" d="M108 150 Q100 136 112 128 Q116 140 124 136 Q130 124 124 110 Q140 128 134 150 Z"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">gravetos inclinados sobre a isca</text></svg>' +
        '<figcaption>Esquema: gravetos em cone, com a isca no centro, na base.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Ponha a isca seca no chão, num sítio protegido do vento.</div></li><li><div>Encoste gravetos finos em volta da isca, formando um cone, com uma abertura para acender.</div></li><li><div>Acenda a isca pela abertura, com cuidado.</div></li><li><div>Acrescente gravetos mais grossos à medida que o fogo cresce.</div></li></ol>'],
      ['Atenção', '<p>Não deixe o tipi crescer demasiado sem vigilância. Mantenha água por perto para apagar.</p>']
    ]
  },
  'guia-abrigo-rapido': {
    nome: 'Abrigo de emergência em uma hora', cat: 'Guias passo a passo',
    resumo: 'Um abrigo encostado a um tronco, com estrutura de ramos e cama de folhas. Protege da chuva e do vento.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 150" role="img" aria-label="Abrigo encostado a um tronco">' +
        '<line class="s" x1="10" y1="140" x2="230" y2="140"/>' +
        '<line class="s" x1="200" y1="20" x2="200" y2="140"/>' +
        '<path class="s" d="M200 40 L60 130"/>' +
        '<path class="m" d="M190 60 L80 124 M180 80 L100 124"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">telhado inclinado para a chuva escorrer</text>' +
        '<text class="ta" x="40" y="60">abertura</text></svg>' +
        '<figcaption>Esquema: um tronco como costas, ramos inclinados e cobertura de folhas.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Escolha um local alto, plano e seco, perto de um tronco grosso ou de uma rocha.</div></li><li><div>Encoste ramos grandes ao tronco, inclinados para o chão.</div></li><li><div>Cruze ramos mais finos por cima, formando uma estrutura.</div></li><li><div>Cubra com folhas, musgo ou ramos densos, de baixo para cima, como as telhas.</div></li><li><div>Faça uma cama de folhas secas dentro, para isolar do chão.</div></li><li><div>Feche a entrada com ramos ou mochila, deixando uma pequena abertura para o ar.</div></li></ol>']
    ]
  },
  'guia-captar-agua': {
    nome: 'Destilador solar', cat: 'Guias passo a passo',
    resumo: 'Obter água limpa a partir de água salgada ou suja, usando só calor do sol. Lento, mas sem lume.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 150" role="img" aria-label="Destilador solar">' +
        '<path class="s" d="M30 110 H210"/><path class="s" d="M50 110 Q120 150 190 110"/>' +
        '<path class="m" d="M40 80 Q120 20 200 80"/>' +
        '<circle class="a" cx="120" cy="70" r="6"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">plástico preso com terra</text>' +
        '<text class="ta" x="120" y="138" text-anchor="middle">recipiente no centro, pedra no plástico</text></svg>' +
        '<figcaption>Esquema: o vapor condensa no plástico, e a gota cai no recipiente.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Escave um buraco largo, com cerca de 60 cm de diâmetro.</div></li><li><div>Coloque um recipiente limpo no centro, e encha o buraco à volta com água suja ou salgada, sem entrar no recipiente.</div></li><li><div>Cubra com plástico limpo e prenda as bordas com terra.</div></li><li><div>Ponha uma pedra no centro do plástico, para a gota cair no recipiente.</div></li><li><div>Espere algumas horas. A água no recipiente é destilada: beba sem a misturar com a outra.</div></li></ol>'],
      ['Atenção', '<p>Rende pouca água por hora. Não beba água do lado de fora do recipiente, nem água de um destilador mal montado.</p>']
    ]
  }
};

Object.keys(NOS_GUIAS2).forEach(function (k) { NOS[k] = NOS_GUIAS2[k]; });
