/* Energia: água (potência, moinhos de água, correntes) e vento. Valores são estimativas de planeamento.
   Confirme sempre o rendimento e as medidas no seu local. */

var NOS_ENERGIA_2 = {
  'en-potencia-agua': {
    nome: 'Quanto dá: a conta da potência da água', cat: 'Energia',
    resumo: 'Antes de construir uma roda ou uma turbina, calcule quanta energia a água pode dar.',
    fontes: ['pa-microhidro'],
    nota_fontes: 'Por confirmar: o método de medição com balde e mangueira (conhecimento geral, sem fonte registada).',
    secoes: [
      ['O que é', `<p>A energia que a água dá depende de três números: quanta água passa por segundo (caudal), a altura da queda e o rendimento do equipamento.</p>`],
      ['A fórmula', `<p><strong>P (kW) = rendimento × 9,81 × Q × H</strong></p><ul><li><strong>Q</strong>: caudal, em metros cúbicos por segundo (m³/s). 1 litro por segundo = 0,001 m³/s.</li><li><strong>H</strong>: altura da queda, em metros.</li><li><strong>Rendimento</strong>: a fonte usa cerca de 0,5 para sistemas de poucos kW. Turbinas pequenas raramente passam de 0,8.</li></ul>`],
      ['Exemplo', `<p>Um caudal de 1 litro por segundo, com uma queda de 2 metros:</p><ul><li>Potência teórica: 9,81 × 0,001 × 2 = 0,0196 kW, ou cerca de 20 W.</li><li>Com rendimento de 0,5: cerca de 10 W.</li></ul><p>Dez watts chegam para uma lâmpada LED pequena. Se o resultado for abaixo disso, a roda não compensa o trabalho.</p>`],
      ['Como medir', `<ul><li><strong>Caudal:</strong> encha um balde de volume conhecido e cronometre o tempo. Caudal (L/s) = litros ÷ segundos.</li><li><strong>Queda:</strong> uma mangueira cheia de água, com as pontas nos dois níveis, dá a diferença de altura.</li></ul><p class="note">Por confirmar: estes métodos vêm da prática geral, não de uma fonte registada.</p>`],
      ['Ver também', `<p>{{en-moinho-agua|Moinho de água}} · {{en-corrente|Correntes e fluxo}} · {{en-solar|Solar}}</p>`]
    ]
  },
  'en-moinho-agua': {
    nome: 'Moinho de água (roda)', cat: 'Energia',
    resumo: 'Uma roda que gira com a água e move um eixo, para moer grão ou gerar eletricidade. Só vale a pena com caudal constante.',
    fontes: ['pa-microhidro', 'asdso-lowhead'],
    nota_fontes: 'Por confirmar: dimensões e rendimento das rodas de pás, que a fonte consultada não dá. Improvisar com bidões: conhecimento geral.',
    secoes: [
      ['O que é', `<p>Uma roda de água transforma a força da corrente ou da queda em rotação. Essa rotação pode mover uma mó para moer grão ou um dínamo para gerar eletricidade.</p>`],
      ['Tipos', `<ul><li><strong>Roda vertical:</strong> a água cai ou empurra as pás de cima. Precisa de uma queda.</li><li><strong>Roda de correnteza:</strong> a água bate nas pás de baixo. Funciona sem queda, mas dá menos potência.</li></ul>`],
      ['Como improvisar', `<ol class="steps"><li><div>Monte pás de tábua ou bidões de plástico cortados, presos a um eixo de madeira ou metal.</div></li><li><div>Fixe o eixo em dois apoios firmes, nas margens, acima do nível da água.</div></li><li><div>Ligue o eixo a um dínamo ou a um gerador. Use a conta da ficha {{en-potencia-agua|Quanto dá}} para saber o que vai obter.</div></li></ol>`],
      ['Onde não instalar', `<div class="warn"><p>Não instale a roda na saída de um açude, de uma comporta ou de uma barragem. A água forma um rolo que arrasta e prende quem está perto, mesmo quem sabe nadar. Para a fonte consultada, é o perigo mais comum.</p></div>`],
      ['Segurança', `<ul><li>Não entre na água para ajustar a roda. Use uma corda ou uma vara a partir da margem.</li><li>Antes de mexer no eixo, pare o gerador e trave a roda.</li></ul>`],
      ['Ver também', `<p>{{en-corrente|Correntes e fluxo}} · {{en-potencia-agua|Quanto dá}} · {{en-dinamo|Dínamo}}</p>`]
    ]
  },
  'en-corrente': {
    nome: 'Correntes e fluxo de água', cat: 'Energia',
    resumo: 'Um rio sem queda também dá energia, mas pouca. Meça o caudal antes de decidir e nunca entre em água rápida.',
    fontes: ['asdso-lowhead', 'pa-microhidro'],
    nota_fontes: 'Por confirmar: o fator de correção de 0,8 no cálculo do caudal, e o método do flutuador, que vêm da prática geral.',
    secoes: [
      ['O que é', `<p>Numa corrente sem queda, a energia vem da velocidade da água. Há menos energia do que numa queda, mas ela é constante e previsível.</p>`],
      ['Medir o caudal', `<ol class="steps"><li><div>Escolha um trecho reto e de fundo regular. Meça a largura e a profundidade em vários pontos e calcule a área média.</div></li><li><div>Largue um flutuador leve (um pedaço de madeira) no meio do rio e cronometre o tempo que demora a percorrer 10 metros.</div></li><li><div>Velocidade (m/s) = 10 ÷ tempo. Caudal (m³/s) = área × velocidade × 0,8.</div></li></ol><p class="note">Por confirmar: o fator de 0,8 é uma correção usual para o fundo irregular, mas a fonte registada não o indica.</p>`],
      ['Roda flutuante', `<p>Uma roda presa a duas margens, com um cabo, sobe e desce com o nível da água. A conta da ficha {{en-potencia-agua|Quanto dá}} aplica-se à queda que a roda cria. Sem queda, a conta é mais incerta: por confirmar.</p>`],
      ['Perigo', `<div class="warn"><p>Água rápida, remoinhos ou ondas que se repetem no mesmo sítio são perigosos. Se vir isso, saia da água e contorne o trecho por terra. A fonte consultada descreve o rolo de uma barragem, mas a regra vale para qualquer corrente forte.</p></div>`],
      ['Ver também', `<p>{{en-moinho-agua|Moinho de água}} · {{en-potencia-agua|Quanto dá}}</p>`]
    ]
  },
  'en-moinho-vento': {
    nome: 'Moinho de vento e pequena turbina', cat: 'Energia',
    resumo: 'Um rotor de pás que gira com o vento. Só funciona com vento constante, e a torre é a parte mais perigosa.',
    fontes: ['energy-gov-pequena-eolica'],
    nota_fontes: 'Por confirmar: velocidade mínima de vento, dimensões das pás e a forma de subir uma torre com segurança. A fonte consultada não os dá.',
    secoes: [
      ['O que é', `<p>Um moinho de vento usa um rotor de pás presas a um eixo. O eixo move uma mó para moer grão ou um gerador para carregar baterias.</p>`],
      ['Escolher o sítio', `<ul><li>Um sítio alto e aberto, sem árvores, edifícios ou colinas perto a barrar o vento.</li><li>Vento constante, não só rajadas. Observe durante vários dias antes de construir.</li></ul>`],
      ['Como improvisar', `<ol class="steps"><li><div>Faça pás de madeira leve ou de lona esticada num aro.</div></li><li><div>Fixe as pás a um eixo e o eixo a um dínamo ou gerador.</div></li><li><div>Ligue o gerador a uma bateria, com regulador de carga, para não a estragar.</div></li></ol>`],
      ['A torre', `<p>A torre é o risco principal. Antes de a levantar, responda a estas perguntas, como sugere o energy.gov:</p><ul><li>Tem como levantar a torre com segurança?</li><li>Sabe ligar eletricidade com segurança?</li><li>Sabe manusear e instalar baterias?</li></ul><p>Se a resposta a alguma for não, use um instalador licenciado. Não suba na torre sem equipamento: por confirmar, a fonte não trata disto.</p>`],
      ['Ligação à rede e manutenção', `<ul><li>Antes de ligar à rede elétrica, contacte a distribuidora por causa da segurança.</li><li>Uma vez por ano, verifique os parafusos, as ligações elétricas e a tensão dos cabos de tensão.</li></ul>`],
      ['Ver também', `<p>{{en-solar|Solar}} · {{en-dinamo|Dínamo}} · {{en-moinho-agua|Moinho de água}}</p>`]
    ]
  }
};

Object.keys(NOS_ENERGIA_2).forEach(function (k) { NOS[k] = NOS_ENERGIA_2[k]; });

/* Duas subsecções novas na categoria Energia, com as fichas acima */
if (typeof ENERGIA_CATEGORIA !== 'undefined') {
  ENERGIA_CATEGORIA.subs.push(
    { id: 'energia-agua', nome: 'Água: moinhos e correntes', desc: 'Roda de água, correntes e a conta da potência.',
      html: '<p>Água em movimento dá energia. Quanto mais caudal e mais queda, mais potência. Faça a conta antes de construir.</p>',
      itens: ['en-potencia-agua', 'en-moinho-agua', 'en-corrente'] },
    { id: 'energia-vento', nome: 'Vento: moinhos e turbinas', desc: 'Moinho de vento e pequena turbina: o que dá e os riscos da torre.',
      html: '<p>O vento é variável. Antes de construir, veja se o sítio tem vento constante, e trate a torre como o perigo principal.</p>',
      itens: ['en-moinho-vento'] }
  );
}
