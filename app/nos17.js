/* Nova ronda de socorros: calor e frio extremos. Conhecimento geral. Confirme com a Cruz Vermelha Portuguesa antes de depender destes passos. */

var NOS_NOVOS17 = {
  'soc-insolacao': {
    nome: 'Insolação e golpe de calor', cat: 'Socorros',
    resumo: 'Calor excessivo pode levar a uma emergência. Se a pessoa estiver confusa, desmaiar ou tiver febre alta, trate como urgência e ligue 112.',
    secoes: [
      ['Sinais de alarme', '<ul><li>Confusão, agitação, fala estranha, vómitos ou desmaio.</li><li>Pele muito quente, seca ou muito suada, com cansaço forte, dor de cabeça e náuseas.</li><li>Convulsões ou temperatura muito alta.</li></ul><div class="warn"><p class="warn-label">Atenção</p><p>Confusão ou desmaio são emergência. Ligue 112 (se tiver rede) e continue a arrefecer a pessoa até chegar ajuda.</p></div>'],
      ['O que fazer', '<ol class="steps"><li><div>Leve a pessoa para sombra ou para um sítio fresco e ventilado.</div></li><li><div>Tire-lhe roupa desnecessária. Se a pessoa estiver consciente, sem risco de se afogar e houver água fria, a imersão em água fria é o método mais eficaz para baixar a temperatura. Se não for possível, arrefeça a pele com panos húmidos, sobretudo pescoço, axilas e virilhas.</div></li><li><div>Abane-a ou use um ventilador, se houver. O ar a mexer ajuda a arrefecer.</div></li><li><div>Se estiver consciente e conseguir engolir, dê água em pequenos goles. Não dê água se estiver confusa ou a vomitar.</div></li><li><div>Mantenha a pessoa deitada e vigie a respiração, até chegar ajuda.</div></li></ol>'],
      ['Prevenção', '<ul><li>Beba antes de ter sede, e com regularidade durante o calor.</li><li>Trabalhe ou caminhe nas horas mais frescas, com pausas à sombra.</li><li>Use roupa clara e larga, e chapéu.</li><li>Evite álcool e bebidas com muito açúcar, que desidratam.</li></ul>']
    ]
  },
  'soc-hipotermia': {
    nome: 'Hipotermia', cat: 'Socorros',
    resumo: 'O corpo perde calor mais depressa do que produz. Começa com tremores e pode levar à confusão e à perda de consciência. Aqueça com cuidado e chame ajuda.',
    secoes: [
      ['Sinais', '<ul><li><strong>Início:</strong> tremores fortes, mãos desajeitadas, pele fria.</li><li><strong>Mais grave:</strong> fala arrastada, confusão, sonolência e tremores que param.</li><li><strong>Muito grave:</strong> inconsciência ou respiração muito lenta.</li></ul>'],
      ['O que fazer', '<ol class="steps"><li><div>Tire a pessoa do frio e do vento, e retire roupa molhada.</div></li><li><div>Isole do chão com mantas, uma mochila ou ramos secos. Cubra a cabeça e o pescoço.</div></li><li><div>Aqueça primeiro o tronco, com roupa seca, cobertores ou o calor de outra pessoa. Não aqueça só os membros.</div></li><li><div>Se estiver consciente e conseguir engolir, dê uma bebida quente e doce, em pequenos goles.</div></li><li><div>Movimente-se com suavidade. Não esfregue nem massaje os braços e as pernas.</div></li></ol>'],
      ['Não fazer', '<ul><li>Não dê álcool, que faz perder mais calor.</li><li>Não aplique calor direto e intenso, como fogueiras, banhos muito quentes ou garrafas de água a ferver. A pele pode queimar-se sem que a pessoa sinta.</li></ul>'],
      ['Chamar ajuda', '<div class="warn"><p class="warn-label">Atenção</p><p>Se a pessoa estiver inconsciente ou respirar muito devagar, ligue 112 (se tiver rede). Manuseie-a com cuidado e deite-a de lado. Uma pessoa muito fria e inconsciente pode ainda recuperar, por isso não desista sem ajuda médica.</p></div>']
    ]
  }
};

Object.keys(NOS_NOVOS17).forEach(function (k) { NOS[k] = NOS_NOVOS17[k]; });

/* Temas novos na categoria Socorros (o merge com CATS faz-se no script principal) */
var EXTRA_SUBS17 = {
  socorros: [
    { id: 'socorros-calor-frio', nome: 'Calor e frio extremos', desc: 'Insolação, golpe de calor e hipotermia.',
      itens: ['soc-insolacao', 'soc-hipotermia'],
      html: '<p>Os dois extremos de temperatura são traiçoeiros: os sinais começam leves e agravam-se depressa. Trate cedo.</p>' }
  ]
};
