/* Nós básicos, em formato de cards com página própria. Esquemas simplificados, não são desenhos técnicos. */
if (NOS_CATEGORIAS.indexOf('Trabalhos manuais') < 0) NOS_CATEGORIAS.push('Trabalhos manuais');

var NOS_NOS = {
  'no-direito': {
    nome: 'Nó direito', cat: 'Trabalhos manuais',
    resumo: 'Une duas cordas da mesma espessura. Simples e fácil de desfazer.',
    pai: { id: 'manuais-nos', nome: 'Nós básicos' },
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 160" role="img" aria-label="Esquema do nó direito">' +
        '<path class="s" d="M30 40 C 90 40, 150 120, 210 120"/>' +
        '<path class="as" d="M210 40 C 150 40, 90 120, 30 120"/>' +
        '<line class="m" x1="30" y1="40" x2="10" y2="28"/><line class="m" x1="210" y1="120" x2="230" y2="132"/>' +
        '<text class="ta" x="120" y="150" text-anchor="middle">duas pontas cruzadas, dois cruzamentos</text></svg>' +
        '<figcaption>Esquema: as duas pontas cruzam-se duas vezes, em sentidos opostos.</figcaption></figure>' +
        '<p>Vistos de lado, os nós parecem um laço cruzado, simétrico nas duas pontas.</p>'],
      ['Como fazer', '<ol class="steps"><li><div>Cruze a ponta esquerda por cima da direita e passe-a por baixo.</div></li><li><div>Cruze agora a ponta direita por cima da esquerda e passe-a por baixo.</div></li><li><div>Aperte puxando as duas cordas com força, em sentidos opostos.</div></li></ol>'],
      ['Quando usar', '<p>Para unir duas cordas da mesma espessura, por exemplo para encompridar uma corda ou para fazer um embrulho.</p>'],
      ['Cuidado', '<div class="warn"><p class="warn-label">Atenção</p><p>Em cordas escorregadias ou em carga pesada, o nó direito pode desfazer-se. Não o use para segurar pessoas.</p></div>']
    ]
  },
  'no-volta': {
    nome: 'Nó de volta', cat: 'Trabalhos manuais',
    resumo: 'Cria uma laçada que não aperta. Útil para resgate e amarrações.',
    pai: { id: 'manuais-nos', nome: 'Nós básicos' },
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 160" role="img" aria-label="Esquema do nó de volta">' +
        '<circle class="s" cx="130" cy="85" r="50"/>' +
        '<circle class="m" cx="116" cy="100" r="14"/>' +
        '<path class="as" d="M30 150 L104 98"/>' +
        '<text class="t" x="130" y="30" text-anchor="middle">laçada fixa</text>' +
        '<text class="ta" x="40" y="140">ponta</text></svg>' +
        '<figcaption>Esquema: a laçada fixa não aperta, e a ponta fica presa por dentro.</figcaption></figure>'],
      ['Como fazer', '<ol class="steps"><li><div>Faça uma pequena laçada na corda, a «toca».</div></li><li><div>Passe a ponta por dentro da toca, de baixo para cima.</div></li><li><div>Dê a volta à corda fixa, atrás dela.</div></li><li><div>Volte a passar a ponta pela toca, de cima para baixo.</div></li><li><div>Aperte puxando a corda fixa e a laçada.</div></li></ol>' +
        '<p class="note">Para decorar: o coelho sai da toca, dá a volta à árvore e volta a entrar pela toca.</p>'],
      ['Quando usar', '<p>Para fazer uma laçada que não aperta, como para prender alguém a uma corda de resgate, ou para amarrar algo que tem de ser desfeito depois.</p>'],
      ['Cuidado', '<div class="warn"><p class="warn-label">Atenção</p><p>Sob forte tensão, o nó de volta pode ficar difícil de desfazer. Deixe sempre uma ponta longa.</p></div>']
    ]
  },
  'no-cabeca': {
    nome: 'Nó de cabeçada', cat: 'Trabalhos manuais',
    resumo: 'Prende uma corda a um poste ou tronco, e não escorrega.',
    pai: { id: 'manuais-nos', nome: 'Nós básicos' },
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 160" role="img" aria-label="Esquema do nó de cabeçada">' +
        '<line class="s" x1="120" y1="10" x2="120" y2="150"/>' +
        '<ellipse class="s" cx="120" cy="68" rx="46" ry="16"/>' +
        '<ellipse class="m" cx="120" cy="98" rx="46" ry="16"/>' +
        '<path class="as" d="M166 68 L196 150"/>' +
        '<text class="t" x="206" y="30">ponta</text></svg>' +
        '<figcaption>Esquema: duas voltas em torno do poste, com a ponta por baixo da última volta.</figcaption></figure>'],
      ['Como fazer', '<ol class="steps"><li><div>Dê uma volta completa em torno do poste ou tronco.</div></li><li><div>Cruze a corda por cima de si própria e dê outra volta igual.</div></li><li><div>Passe a ponta por baixo da última volta e puxe as duas pontas.</div></li></ol>'],
      ['Quando usar', '<p>Para prender um animal, uma corda de tenda ou uma carga a um poste ou tronco, de forma que a corda não escorregue.</p>'],
      ['Cuidado', '<p>Se a corda estiver sob grande tensão, o nó aperta muito e pode ser difícil de soltar. Mantenha uma ponta livre.</p>']
    ]
  }
};

Object.keys(NOS_NOS).forEach(function (k) { NOS[k] = NOS_NOS[k]; });
