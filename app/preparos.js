/* Preparos: infusões, decocção e maceração de plantas, segurança das plantas e fogo sem fósforos.
   Só entra informação com fonte. O que não tem fonte está marcado "por confirmar" ou fica de fora. */

var NOS_PREPAROS = {
  'prep-infusao': {
    nome: 'Infusão: como fazer', cat: 'Preparos',
    resumo: 'Água a ferver sobre a planta seca, tapada. É o preparo mais simples e o mais usado para chás.',
    fontes: ['ema-camomila-monografia'],
    nota_fontes: 'A EMA dá quantidades para a camomila: 1,5 a 4 g em 150 ml de água a ferver. Não dá tempo de infusão. Por confirmar: o tempo para outras plantas.',
    secoes: [
      ['Como fazer', `<ol class="steps">
<li><div><strong>Meça a planta seca.</strong> Para a camomila, a EMA indica 1,5 a 4 g por chávena de 150 ml.</div></li>
<li><div><strong>Ferva a água</strong> e deite-a sobre a planta.</div></li>
<li><div><strong>Coe</strong> e beba.</div></li>
</ol>
<p class="note">Por confirmar: o tempo de infusão e se deve tapar o recipiente. A fonte não o indica.</p>`]
    ]
  },
  'prep-camomila-dose': {
    nome: 'Camomila: doses e cuidados', cat: 'Preparos',
    resumo: 'A camomila em infusão: 3 a 4 chávenas por dia para adultos. Cuidado com alergia a plantas da família das margaridas.',
    fontes: ['ema-camomila-monografia'],
    nota_fontes: 'Monografia da EMA (HMPC) para a flor de camomila. Não há dose máxima diária em gramas na fonte.',
    secoes: [
      ['Doses', `<ul>
<li><strong>Adultos, adolescentes e idosos:</strong> 1,5 a 4 g por chávena de 150 ml, 3 a 4 vezes por dia.</li>
<li><strong>6 a 12 anos:</strong> 1,5 a 3 g por dose, 2 a 4 vezes por dia.</li>
<li><strong>2 a 6 anos:</strong> 1 a 1,5 g por dose, 2 a 4 vezes por dia.</li>
<li><strong>6 meses a 2 anos:</strong> 0,5 a 1 g por dose, 2 a 4 vezes por dia.</li>
</ul>`],
      ['Cuidados', `<ul>
<li><strong>Não use</strong> se for alérgico a plantas da família Asteraceae (margaridas, camomila, arnica, girassol, entre outras).</li>
<li>Há relatos de reações alérgicas graves, incluindo choque anafilático, em preparações líquidas. Se houver inchaço, falta de ar ou urticária, trate como urgente e pare de usar.</li>
<li>Se os sintomas durarem mais de uma semana ou piorarem, a fonte recomenda avaliação por profissional de saúde, se houver.</li>
<li>Grávidas e lactantes: a monografia diz que a segurança está estabelecida para esta infusão. Por confirmar para outras preparações.</li>
</ul>`]
    ]
  },
  'prep-decocao': {
    nome: 'Decocção: para raízes e cascas', cat: 'Preparos',
    resumo: 'Ferver a planta dentro da água durante algum tempo. É o método para raízes, cascas e partes mais duras.',
    fontes: [],
    nota_fontes: 'Sem fonte registada nesta pesquisa. Os tempos de fervura e as doses ficam por confirmar.',
    secoes: [
      ['O que é', `<p>Decocção é ferver a planta dentro da água. Serve para partes mais duras, como raízes e cascas. Definição geral, sem fonte registada.</p>
<p class="note">Por confirmar: tempo de fervura, quantidade de planta por litro e dose por idade. Sem fonte, não há valores aqui.</p>`]
    ]
  },
  'prep-maceracao': {
    nome: 'Maceração: a frio ou à temperatura ambiente', cat: 'Preparos',
    resumo: 'Deixar a planta de molho em água fria ou à temperatura ambiente durante algumas horas.',
    fontes: [],
    nota_fontes: 'Sem fonte registada nesta pesquisa. Tempo de maceração e dose ficam por confirmar.',
    secoes: [
      ['O que é', `<p>Maceração é deixar a planta de molho em água fria ou à temperatura ambiente, durante algumas horas. Não há fervura.</p>
<p class="note">Por confirmar: tempo de maceração, quantidade de planta e dose. Uma fonte académica que tentámos ler não abriu.</p>`]
    ]
  },
  'prep-seguranca-plantas': {
    nome: 'Plantas: o que fazer antes de usar', cat: 'Preparos',
    resumo: 'Antes de qualquer preparo: confirme a planta, teste pouco e tenha em conta alergias.',
    fontes: ['ema-camomila-monografia'],
    nota_fontes: 'Regras da monografia da camomila. As regras gerais de identificação estão em fichas do guia de plantas, não nesta.',
    secoes: [
      ['Regras', `<ol class="steps">
<li><div><strong>Identifique a planta com certeza.</strong> Muitas plantas parecidas são tóxicas. Veja as fichas de plantas do guia antes de usar.</div></li>
<li><div><strong>Comece pouco.</strong> Para quem nunca usou a planta, comece com a menor dose. Conselho geral, sem fonte registada.</div></li>
<li><div><strong>Veja as alergias.</strong> Quem tem alergia a plantas da família Asteraceae não deve usar camomila.</div></li>
<li><div><strong>Respeite as crianças.</strong> Os valores de dose para crianças são muito mais baixos (ver «Camomila: doses e cuidados»).</div></li>
</ol>`]
    ]
  },
  'fogo-arco-fuso': {
    nome: 'Fogo com arco e fuso', cat: 'Preparos',
    resumo: 'Fazer uma brasa com fricção de madeira contra madeira. Precisa de madeira seca, paciência e tinder fino.',
    fontes: ['jonsbushcraft-arco-fuso'],
    nota_fontes: 'Tutorial prático de um autor, não académico. Testado pelo autor, não por nós. Por confirmar em prática antes de depender dele.',
    secoes: [
      ['Material', `<ul>
<li><strong>Tábua:</strong> madeira seca e morta, como tília, salgueiro ou sicómoro, com cerca de 15 a 16 mm. A do chão costuma estar húmida.</li>
<li><strong>Fuso:</strong> cerca de 2 cm de espessura e 15 a 18 cm de comprimento, da mesma madeira seca, de preferência.</li>
<li><strong>Arco:</strong> rígido, para não escorregar. Com cordão.</li>
<li><strong>Tinder:</strong> casca de tília, de clematite ou de madressilva, esfregada entre as mãos até ficar fina e fofa. Mantenha-a seca.</li>
</ul>`],
      ['Como fazer', `<ol class="steps">
<li><div><strong>Faça o círculo:</strong> queime um círculo do tamanho do fuso na tábua.</div></li>
<li><div><strong>Faça o entalhe:</strong> corte um entalhe no centro do círculo, com cerca de 1/8 do círculo.</div></li>
<li><div><strong>Recolha a brasa:</strong> coloque uma base por baixo do entalhe e continue a girar, com pressão forte para baixo. Quando o pó fumegar sozinho, espere que a brasa se forme e retire a tábua.</div></li>
<li><div><strong>Passe a brasa para o tinder:</strong> ponha a brasa no centro do tinder e feche-o com cuidado, depois sopre devagar.</div></li>
</ol>`],
      ['Erros comuns', `<ul>
<li><strong>Pouca pressão:</strong> a fricção cai e as superfícies polem-se.</li>
<li><strong>Arco flexível:</strong> o cordão pode escorregar.</li>
<li><strong>Fuso a balançar:</strong> apoie o bloco de apoio na canela, como o autor indica.</li>
<li><strong>Madeira húmida:</strong> a madeira fresca ou húmida acende mal.</li>
<li><strong>Soprar de perto:</strong> a humidade do ar expirado pode apagar a brasa.</li>
</ul>`]
    ]
  }
};

Object.keys(NOS_PREPAROS).forEach(function (k) { NOS[k] = NOS_PREPAROS[k]; });

var PREP_CATEGORIA = {
  id: 'preparos',
  nome: 'Preparos',
  desc: 'Infusões, decocção e maceração de plantas, segurança antes de usar e fogo com arco e fuso.',
  subs: [
    { id: 'prep-infusoes', nome: 'Infusões e decoções', desc: 'Como preparar chás de plantas e com que cuidados.',
      html: '<p>Os preparos de plantas dependem da parte usada e do modo de extração. Confira sempre a dose e a planta antes de usar.</p>',
      itens: ['prep-infusao', 'prep-camomila-dose', 'prep-decocao', 'prep-maceracao', 'prep-seguranca-plantas'] },
    { id: 'prep-fogo', nome: 'Fogo sem fósforos', desc: 'Fazer uma brasa por fricção, sem precisar de fósforos ou isqueiro.',
      html: '<p>Só fogo por fricção tem fonte nesta versão. Outros métodos ficam de fora até haver fonte.</p>',
      itens: ['fogo-arco-fuso'] }
  ]
};
