/* Nova ronda: cenários de apagão e de incêndio florestal. Conhecimento geral: confirme com a Proteção Civil e o 112. */

var NOS_NOVOS16 = {
  'cenario-apagao': {
    nome: 'Apagão prolongado', cat: 'Essenciais',
    resumo: 'Sem eletricidade caem a água canalizada, o frigorífico, as comunicações e as bombas de combustível. Prepare-se para dias, não horas.',
    secoes: [
      ['Primeiras horas', '<ol class="steps"><li>Confirme se o apagão é da casa ou da zona, junto dos vizinhos.</li><li>Desligue aparelhos sensíveis e deixe ligado só um candeeiro, para saber quando a luz volta.</li><li>Feche o frigorífico e o congelador. Um congelador fechado mantém os alimentos frios durante horas.</li><li>Encha recipientes com água enquanto a bomba ainda funciona.</li></ol>'],
      ['Dias seguintes', '<ul><li>Consuma primeiro os alimentos que estragam depressa, como carne, peixe e lacticínios.</li><li>Use lanternas e candeeiros a pilhas. Guarde as velas para quando não houver outra luz.</li><li>Oiça a rádio a pilhas para saber as instruções das autoridades.</li><li>Não use geradores, grelhadores nem fogareiros dentro de casa ou na garagem. O monóxido de carbono mata sem aviso.</li></ul>'],
      ['Medicação e frio', '<ul><li>Verifique se a medicação precisa de frio. Alguma pode ser guardada num recipiente fresco, outra não.</li><li>No frio, vista camadas e cubra a cabeça. Ver a ficha de Hipotermia.</li></ul>']
    ]
  },
  'cenario-incendio': {
    nome: 'Incêndio florestal: o que fazer', cat: 'Clima e tempo',
    resumo: 'O fogo avança depressa com vento e calor. A decisão mais importante é sair cedo, antes de o fogo chegar, e pela direção que não o leve ao encontro.',
    secoes: [
      ['Antes', '<ul><li>Saiba o caminho de saída da zona e um ponto de encontro fora da floresta.</li><li>Limpe o terreno à volta da casa e guarde combustíveis longe das paredes.</li><li>Tenha um saco com documentos, medicação, água e roupa de algodão.</li></ul>'],
      ['Se o fogo se aproxima', '<ol class="steps"><li>Ligue o 112 assim que vir fumo ou fogo.</li><li>Se tiver ordem de evacuação, saia já, pela via que as autoridades indicarem.</li><li>Feche portas e janelas, mas não as tranque. Desligue o gás e o ar condicionado.</li><li>Molhe o que puder à volta da casa e proteja a boca e o nariz com um pano molhado.</li></ol>'],
      ['Se ficar retido', '<ul><li>Não corra pela encosta acima. O fogo sobe depressa pelo declive.</li><li>Procure um local sem vegetação, como uma estrada larga, um leito de rio ou uma zona de terra nua.</li><li>Deite-se no chão, com o rosto junto ao solo, e cubra-se com um cobertor molhado.</li></ul>']
    ]
  }
};

Object.keys(NOS_NOVOS16).forEach(function (k) { NOS[k] = NOS_NOVOS16[k]; });

/* Temas novos (o merge com CATS faz-se no script principal) */
var EXTRA_SUBS16 = {
  essenciais: [
    { id: 'essenciais-apagao', nome: 'Apagão e falta de energia', desc: 'O que fazer quando a luz, a água e as comunicações falham.',
      itens: ['cenario-apagao'],
      html: '<p>Um apagão longo é o cenário mais provável numa crise. A preparação é simples: água, luz a pilhas e alimentos que não estragam.</p>' }
  ],
  clima: [
    { id: 'clima-incendio-cenario', nome: 'Incêndio: passos e fuga', desc: 'Sair a tempo e o que fazer se o fogo chegar.',
      itens: ['cenario-incendio'],
      html: '<p>Em época de risco, o mais seguro é sair antes de o fogo chegar. Confirme as regras locais com a Proteção Civil.</p>' }
  ]
};
