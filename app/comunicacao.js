/* Comunicação: menu principal com Código Morse, Libras e Línguas de sinais.
   COM_PAGINAS[id] = { titulo, pai, desc, filhos: [ids] }  (páginas com cards)
                   | { titulo, pai, html }                  (páginas de leitura)
   O Código Morse tem o seu próprio motor (morse.js) e fica sob #morse. */
var COM_PAGINAS = {
  'comunicacao': {
    titulo: 'Comunicação', pai: null,
    desc: 'Comunicar sem rede e sem voz: código Morse, línguas de sinais, Braille e idiomas para aprender a falar.',
    filhos: ['morse', 'sinais', 'braille']
  },

  /* ---------- Línguas de sinais (inclui Libras e LGP) ---------- */
  'sinais': {
    titulo: 'Línguas de sinais', pai: 'comunicacao',
    desc: 'Libras, LGP e outras: como funcionam, alfabetos manuais, como comunicar com uma pessoa surda e o sinal de pedido de ajuda.',
    filhos: ['sinais-sobre', 'sinais-libras', 'sinais-lgp', 'sinais-paises', 'sinais-alfabetos', 'sinais-comunicar', 'sinais-cartoes', 'sinais-ajuda']
  },
  'sinais-sobre': {
    titulo: 'O que são', pai: 'sinais', desc: 'Línguas naturais, completas e visuais.', meta: 'Ler',
    html:
      '<h3>Línguas completas</h3>' +
      '<p>As línguas de sinais (em Portugal, «línguas gestuais») são línguas naturais, nascidas nas comunidades surdas. Têm vocabulário e gramática próprios e servem para tudo: conversar, ensinar, discutir, contar piadas. Usam as mãos, o rosto, o tronco e o espaço.</p>' +
      '<h3>Ideias erradas comuns</h3>' +
      '<ul><li>«É uma tradução gestual da língua falada.» Não é: tem gramática própria, com uma ordem das palavras diferente.</li>' +
      '<li>«É universal.» Não é: cada país ou região tem a sua.</li>' +
      '<li>«É só mímica.» Não é: a maior parte dos sinais é convencional e tem de ser aprendida.</li></ul>' +
      '<h3>Quantas há</h3>' +
      '<p>A Federação Mundial dos Surdos fala em mais de 70 milhões de pessoas surdas no mundo, que usam mais de 300 línguas de sinais diferentes.</p>' +
      '<h3>Como se forma um sinal</h3>' +
      '<p>Um sinal combina quatro elementos: a forma da mão, o sítio onde é feito, o movimento e a orientação da palma. A expressão do rosto acrescenta o sentido, por exemplo numa pergunta ou numa negação.</p>' +
      '<p class="note">As línguas de sinais são para pessoas surdas. Para pessoas cegas existe o Braille, que é um sistema de escrita por toque. Ver o menu «Braille».</p>'
  },
  'sinais-libras': {
    titulo: 'Libras', pai: 'sinais', desc: 'A Língua Brasileira de Sinais.', meta: 'Ler',
    html:
      '<h3>Uma língua, não um código</h3>' +
      '<p>Libras é a Língua Brasileira de Sinais, a língua usada pela comunidade surda do Brasil. É uma língua visuoespacial, com gramática própria. Não é mímica, não é português feito com as mãos e não é universal.</p>' +
      '<h3>Reconhecimento e origem</h3>' +
      '<p>Foi reconhecida por lei no Brasil em 2002 (Lei n.º 10.436) e regulamentada em 2005 (Decreto n.º 5.626). A sua origem liga-se à língua de sinais francesa, trazida com a criação do Instituto Imperial de Surdos-Mudos, no Rio de Janeiro, em 1857.</p>' +
      '<h3>O que importa saber</h3>' +
      '<ul><li>A expressão facial faz parte da gramática: uma pergunta, uma negação ou uma ênfase mudam com o rosto, não só com as mãos.</li>' +
      '<li>Cada sinal combina forma da mão, posição, movimento e orientação da palma. Mudar um destes elementos pode mudar o significado.</li>' +
      '<li>Há variações regionais, tal como há sotaques e palavras diferentes no português.</li>' +
      '<li>Libras e a Língua Gestual Portuguesa são línguas diferentes. Quem sabe uma não entende automaticamente a outra.</li></ul>' +
      '<div class="warn"><p class="warn-label">Aprender a sério</p><p>Este guia dá o essencial para um primeiro contacto. Uma língua aprende-se com pessoas surdas e com cursos. Se houver uma associação de surdos ou um intérprete perto de si, é aí que se aprende bem.</p></div>'
  },
  'sinais-lgp': {
    titulo: 'LGP, Língua Gestual Portuguesa', pai: 'sinais', desc: 'A língua gestual da comunidade surda portuguesa.', meta: 'Ler',
    html:
      '<h3>O que é</h3>' +
      '<p>A Língua Gestual Portuguesa (LGP) é a língua da comunidade surda em Portugal. Tem gramática própria e é uma língua diferente da Libras e das restantes línguas de sinais.</p>' +
      '<h3>Origem e reconhecimento</h3>' +
      '<ul><li>A educação de surdos começou em Lisboa em 1823, com o professor sueco Pär Aron Borg. Por isso a LGP tem influência da língua de sinais sueca.</li>' +
      '<li>A Constituição da República Portuguesa protege a LGP desde 1997.</li></ul>' +
      '<h3>Para quem não sabe LGP</h3>' +
      '<p>Use as regras de «Comunicar com uma pessoa surda» e os «Cartões de emergência».</p>' +
      '<div class="warn"><p class="warn-label">Aprender a sério</p><p>Uma língua aprende-se com pessoas surdas e com cursos. Este guia não descreve sinais individuais, porque um sinal mal descrito por escrito ensina-se mal.</p></div>'
  },
  'sinais-paises': {
    titulo: 'Línguas por país', pai: 'sinais', desc: 'LGP, Libras, ASL, BSL e outras: parecidas na ideia, diferentes na prática.', meta: 'Ler',
    html:
      '<div class="tabela-rolar"><table><thead><tr><th>Língua</th><th>Onde</th><th>Notas</th></tr></thead><tbody>' +
      '<tr><td>LGP, Língua Gestual Portuguesa</td><td>Portugal</td><td>Protegida na Constituição desde 1997. Influência da língua de sinais sueca.</td></tr>' +
      '<tr><td>Libras</td><td>Brasil</td><td>Origem na língua de sinais francesa. Reconhecida por lei em 2002.</td></tr>' +
      '<tr><td>ASL</td><td>EUA e Canadá anglófono</td><td>Também com raízes francesas. Não é a mesma língua que a britânica.</td></tr>' +
      '<tr><td>BSL</td><td>Reino Unido</td><td>Muito diferente da ASL, apesar de os dois países falarem inglês.</td></tr>' +
      '<tr><td>LSF</td><td>França</td><td>Muito influente na história de outras línguas de sinais.</td></tr>' +
      '</tbody></table></div>' +
      '<h3>Sinais Internacionais</h3>' +
      '<p>Em encontros internacionais usam-se os Sinais Internacionais (International Sign). Não é uma língua completa: é um conjunto de sinais e de recursos visuais que as pessoas surdas de vários países combinam para se fazerem entender.</p>' +
      '<p class="note">«Língua gestual» (Portugal) e «língua de sinais» (Brasil) são a mesma ideia com nomes diferentes.</p>'
  },
  'sinais-alfabetos': {
    titulo: 'Alfabeto manual', pai: 'sinais', desc: 'Soletrar nomes e palavras letra a letra com a mão.', meta: 'Ler',
    html:
      '<h3>Para que serve</h3>' +
      '<p>O alfabeto manual (também chamado datilologia) tem uma forma de mão para cada letra. Serve para soletrar nomes de pessoas, lugares e palavras que ainda não têm sinal. É um apoio da língua, não a língua inteira: uma conversa em Libras ou em LGP usa sobretudo sinais.</p>' +
      '<h3>Uma mão ou duas</h3>' +
      '<ul><li>Uma mão: LGP, Libras e ASL.</li><li>Duas mãos: BSL (britânica).</li></ul>' +
      '<p>As formas são, em geral, inspiradas nas letras escritas, mas não são iguais de uma língua para outra. Se for soletrar um nome a uma pessoa surda de outro país, é melhor escrevê-lo.</p>' +
      '<h3>Como soletrar</h3>' +
      '<ul><li>Use a mão dominante, à frente do ombro, com a palma voltada para quem lê.</li>' +
      '<li>Mantenha a mão quase parada. Mude só a forma dos dedos, de letra em letra.</li>' +
      '<li>Faça uma pausa curta entre palavras.</li>' +
      '<li>Algumas letras, como o J e o Z, têm movimento.</li>' +
      '<li>Soletre devagar. Quem lê vê a palavra como um conjunto, não letra a letra.</li></ul>' +
      '<h3>Como treinar</h3>' +
      '<ul><li>Aprenda por grupos de 4 a 5 letras e soletre o seu nome.</li>' +
      '<li>Soletre o que vê à volta: placas, rótulos, nomes de ruas.</li>' +
      '<li>Treine ao espelho, para ver o que o outro vê.</li></ul>'
  },
  'sinais-comunicar': {
    titulo: 'Comunicar com uma pessoa surda', pai: 'sinais', desc: 'Como chamar a atenção e fazer-se entender, mesmo sem saber sinais.', meta: 'Ler',
    html:
      '<h3>Chamar a atenção</h3>' +
      '<ul><li>Acene com a mão no campo de visão, ou toque de leve no ombro ou no braço.</li>' +
      '<li>Acenda e apague a luz, ou bata na mesa se a pessoa tocar na superfície.</li>' +
      '<li>Não grite: não ajuda e pode assustar.</li></ul>' +
      '<h3>Falar para ser entendido</h3>' +
      '<ul><li>Fique de frente, com boa luz sobre o seu rosto, não nas costas.</li>' +
      '<li>Não tape a boca nem fale a andar. Fale normalmente e com clareza, sem exagerar.</li>' +
      '<li>Use frases curtas e uma ideia de cada vez.</li>' +
      '<li>Não conte com a leitura labial: parte da fala não se vê nos lábios e muitas pessoas surdas não a usam.</li>' +
      '<li>Use gestos, expressão do rosto e apontar. Mostre o que quer dizer.</li></ul>' +
      '<h3>Quando falha</h3>' +
      '<ul><li>Escreva num papel, no telemóvel ou no chão com um pau.</li>' +
      '<li>Desenhe. Um desenho simples resolve muita coisa.</li>' +
      '<li>Use números e setas: horas, distâncias, direções.</li></ul>' +
      '<h3>Se houver intérprete</h3>' +
      '<p>Olhe e fale para a pessoa surda, não para o intérprete. Fale em frases curtas e faça pausas.</p>' +
      '<div class="warn"><p class="warn-label">Em emergência</p><p>Se for uma pessoa surda que está ferida ou perdida, não assuma que ela o ouve. Aproxime-se de frente, mostre calma, aponte para a ferida ou para o que quer ver e escreva o essencial.</p></div>'
  },
  'sinais-cartoes': {
    titulo: 'Cartões de emergência', pai: 'sinais', desc: 'Frases curtas para mostrar por escrito. Funcionam em qualquer língua escrita.', meta: 'Mostrar',
    html:
      '<p class="lede">Para mostrar a quem não ouve, ou a quem não partilha a sua língua. Escreva-as num papel grande, em letra de imprensa.</p>' +
      '<div class="grid">' +
      ['Sou surdo/a. Não ouço.', 'Preciso de ajuda.', 'Estou ferido/a.', 'Dói aqui.', 'Preciso de água.', 'Preciso de um médico.', 'Estou perdido/a.', 'Pode escrever?', 'Mais devagar, por favor.', 'Não percebi.', 'Há perigo aqui.', 'Siga-me.']
        .map(function (f) { return '<div class="card"><p class="card-title" style="font-size:22px;margin:0">' + f + '</p></div>'; }).join('') +
      '</div>' +
      '<h3>Gestos que quase toda a gente entende</h3>' +
      '<ul><li>Apontar para o ouvido e abanar a cabeça: «não ouço».</li>' +
      '<li>Mão aberta, a baixar devagar: «calma» ou «devagar».</li>' +
      '<li>Apontar para a boca: «comer» ou «beber».</li>' +
      '<li>Mão no peito, depois a apontar para fora: «eu» e «tu».</li></ul>' +
      '<p class="note">Cuidado com gestos que variam entre culturas, como o polegar para cima ou o sinal de OK. Em alguns países têm outro sentido.</p>'
  },
  'sinais-ajuda': {
    titulo: 'Sinal de ajuda silencioso', pai: 'sinais', desc: 'Um gesto de uma mão para pedir ajuda sem falar.', meta: 'Aprender',
    html:
      '<p>Existe um gesto de uma mão, criado em 2020 para videochamadas, que se tornou conhecido como «sinal de ajuda»: serve para dizer que se precisa de ajuda sem falar. É útil quando falar não é seguro, por exemplo perante um agressor.</p>' +
      '<h3>Como fazer</h3>' +
      '<ol><li>Mostre a mão com a palma virada para quem vê.</li><li>Dobre o polegar para dentro da palma.</li><li>Feche os outros quatro dedos sobre o polegar.</li></ol>' +
      '<p>Repita o gesto para chamar a atenção, se puder.</p>' +
      '<div class="warn"><p class="warn-label">Atenção</p><p>É um gesto de apoio conhecido, não um sinal oficial de uma língua de sinais, e muita gente não o conhece. Se vir alguém a fazê-lo, não faça perguntas à frente de outras pessoas: afaste-se com calma, pergunte se está bem e, se estiver em perigo e houver rede, ligue ao 112.</p></div>' +
      '<h3>Outros pedidos de socorro sem voz</h3>' +
      '<ul><li>SOS em luz ou som: ver «Código Morse».</li>' +
      '<li>Sinais visuais para ver do ar: três de qualquer coisa (fogos, apitos, clarões) é pedido de socorro.</li></ul>'
  },

  /* ---------- Braille ---------- */
  'braille': {
    titulo: 'Braille', pai: 'comunicacao',
    desc: 'Escrita e leitura por toque, para pessoas cegas: como funciona, alfabeto, tradutor, escrever sem material e como ajudar.',
    filhos: ['braille-sobre', 'braille-alfabeto', 'braille-tradutor', 'braille-escrever', 'braille-comunicar']
  },
  'braille-sobre': {
    titulo: 'O que é o Braille', pai: 'braille', desc: 'Pontos em relevo que se leem com a ponta dos dedos.', meta: 'Ler',
    html:
      '<h3>Escrita por toque</h3>' +
      '<p>O Braille é um sistema de escrita e leitura por toque, usado por pessoas cegas ou com muito pouca visão. Não é uma língua: é uma forma de escrever as línguas que já existem, em português, em inglês, em música ou em matemática.</p>' +
      '<h3>A célula</h3>' +
      '<p>Cada símbolo cabe numa célula de 6 pontos, em 2 colunas e 3 linhas. Os pontos numeram-se 1, 2, 3 na coluna da esquerda (de cima para baixo) e 4, 5, 6 na da direita. Cada ponto pode estar em relevo ou não, o que dá 63 combinações (sem contar a célula vazia, que é o espaço).</p>' +
      '<h3>História</h3>' +
      '<p>Foi criado em França por Louis Braille, que ficou cego em criança. Aperfeiçoou o sistema a partir de um código militar de escrita noturna de Charles Barbier e publicou-o em 1829.</p>' +
      '<h3>Como se lê</h3>' +
      '<ul><li>Da esquerda para a direita, com a ponta do dedo indicador (muitas pessoas usam as duas mãos).</li>' +
      '<li>O dedo desliza de leve. Carregar com força apaga a sensação.</li>' +
      '<li>O papel usado é grosso, para o relevo aguentar.</li></ul>' +
      '<div class="warn"><p class="warn-label">Atenção</p><p>As letras acentuadas e a pontuação têm células próprias, que variam um pouco de língua para língua. Este guia mostra a base: letras sem acento e números.</p></div>'
  },
  'braille-alfabeto': {
    titulo: 'Alfabeto e números', pai: 'braille', desc: 'As 26 letras e os números, célula a célula.', meta: '26 letras · 10 números',
    html: ''   /* preenchido por brailleAlfabetoHtml() */
  },
  'braille-tradutor': {
    titulo: 'Texto para Braille', pai: 'braille', desc: 'Escreva uma palavra e veja as células.', meta: 'Tradutor',
    html: ''   /* preenchido por brailleTradutorHtml() */
  },
  'braille-escrever': {
    titulo: 'Escrever sem material', pai: 'braille', desc: 'Como furar pontos em papel com um objeto pontiagudo.', meta: 'Ler',
    html:
      '<h3>Com reglete e punção</h3>' +
      '<p>A forma tradicional é uma reglete (uma régua com janelas, uma por célula) e uma punção. O papel fica entre as duas peças e cada ponto é furado de cima, para fazer o relevo do outro lado.</p>' +
      '<h3>Regras que evitam erros</h3>' +
      '<ul><li>Escreve-se da <strong>direita para a esquerda</strong>, por trás do papel, porque o relevo fica do lado de baixo.</li>' +
      '<li>Por isso as células são escritas ao <strong>espelho</strong>: o que na leitura é o ponto 1 é furado do lado direito da célula.</li>' +
      '<li>Ao virar o papel, lê-se da esquerda para a direita, como sempre.</li></ul>' +
      '<h3>Se não tiver material</h3>' +
      '<ul><li>Um papel grosso ou cartolina, apoiado sobre um pano dobrado ou uma almofada, e um prego, um alfinete ou uma agulha grossa servem para pontos curtos.</li>' +
      '<li>Marque primeiro a grelha de células a lápis, com espaço igual entre pontos.</li>' +
      '<li>Fure sem rasgar o papel. O relevo fica pequeno, mas legível.</li></ul>' +
      '<p class="note">Para ensaiar, escreva primeiro no lado de leitura e depois passe para o espelho. A maior parte dos erros é trocar a direção.</p>'
  },
  'braille-comunicar': {
    titulo: 'Como ajudar uma pessoa cega', pai: 'braille', desc: 'Falar, guiar e ajudar sem atrapalhar. Inclui surdocegueira.', meta: 'Ler',
    html:
      '<h3>Aproximar-se</h3>' +
      '<ul><li>Diga o seu nome antes de tocar e antes de falar de perto.</li>' +
      '<li>Pergunte: «Precisa de ajuda?» Não agarre.</li>' +
      '<li>Fale diretamente à pessoa, não a quem a acompanha.</li></ul>' +
      '<h3>Guiar</h3>' +
      '<ul><li>Ofereça o seu braço: a pessoa segura-o acima do cotovelo e vai um passo atrás, ao seu lado.</li>' +
      '<li>Avise de degraus, portas, buracos e curvas: «degrau a descer», «porta à direita».</li>' +
      '<li>Dê direções claras: «dois passos à frente», «à sua esquerda».</li>' +
      '<li>Ao sentar, ponha a mão da pessoa no encosto da cadeira.</li></ul>' +
      '<h3>Em casa ou no abrigo</h3>' +
      '<ul><li>Descreva o espaço quando a pessoa entrar e diga onde estão as saídas.</li>' +
      '<li>Não mude as coisas de sítio sem avisar.</li>' +
      '<li>Avise sempre que sair: ninguém gosta de falar sozinho.</li></ul>' +
      '<h3>Cão-guia</h3>' +
      '<p>Não faça festas, não dê comida e não chame. Quando está com o arnês, está a trabalhar.</p>' +
      '<h3>Surdocegueira</h3>' +
      '<p>Quando a pessoa também não ouve, a comunicação passa pelo toque: escrever letras com o dedo na palma da mão, ou usar um alfabeto manual tátil, em que a pessoa apoia a mão sobre a sua. Anuncie-se sempre com o mesmo toque, por exemplo duas pancadinhas no ombro.</p>' +
      '<div class="warn"><p class="warn-label">Em emergência</p><p>Diga com clareza o que está a acontecer e o que vai fazer antes de agir. Se tiver de levar a pessoa para um sítio seguro, ofereça o braço em vez de a puxar.</p></div>'
  }
};

/* ---------- Braille: células, alfabeto e tradutor ---------- */
var BRAILLE_LETRAS = {
  a: [1], b: [1, 2], c: [1, 4], d: [1, 4, 5], e: [1, 5], f: [1, 2, 4], g: [1, 2, 4, 5], h: [1, 2, 5], i: [2, 4], j: [2, 4, 5],
  k: [1, 3], l: [1, 2, 3], m: [1, 3, 4], n: [1, 3, 4, 5], o: [1, 3, 5], p: [1, 2, 3, 4], q: [1, 2, 3, 4, 5], r: [1, 2, 3, 5], s: [2, 3, 4], t: [2, 3, 4, 5],
  u: [1, 3, 6], v: [1, 2, 3, 6], w: [2, 4, 5, 6], x: [1, 3, 4, 6], y: [1, 3, 4, 5, 6], z: [1, 3, 5, 6]
};
var BRAILLE_SINAL_NUMERO = [3, 4, 5, 6];
var BRAILLE_NUMEROS = { '1': 'a', '2': 'b', '3': 'c', '4': 'd', '5': 'e', '6': 'f', '7': 'g', '8': 'h', '9': 'i', '0': 'j' };

function brailleUnicode(pontos) {
  var v = 0; pontos.forEach(function (p) { v |= 1 << (p - 1); });
  return String.fromCharCode(0x2800 + v);
}
/* Célula em SVG: coluna esquerda 1-2-3, coluna direita 4-5-6 */
function brailleCelula(pontos, legenda) {
  var pos = { 1: [10, 10], 2: [10, 24], 3: [10, 38], 4: [26, 10], 5: [26, 24], 6: [26, 38] };
  var c = '';
  for (var p = 1; p <= 6; p++) {
    var on = pontos.indexOf(p) >= 0;
    c += '<circle cx="' + pos[p][0] + '" cy="' + pos[p][1] + '" r="5" ' + (on ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="1.2"') + '/>';
  }
  return '<svg class="bcel" viewBox="0 0 36 48" width="36" height="48" role="img" aria-label="pontos ' + (pontos.join(', ') || 'nenhum') + '">' + c + '</svg>';
}
function brailleItem(rotulo, pontos) {
  return '<div class="bitem" style="display:inline-block;text-align:center;margin:0 10px 14px 0;min-width:44px"><div style="font-size:22px;line-height:1.1">' + brailleCelula(pontos) + '</div>' +
    '<div style="font-family:var(--f-mono);font-size:14px">' + rotulo + '</div><div style="font-size:20px;line-height:1">' + brailleUnicode(pontos) + '</div></div>';
}
function brailleAlfabetoHtml() {
  var html = '<p class="lede">Cada célula tem 6 pontos. Os cheios são o relevo. Os números dos pontos vão de cima para baixo: 1, 2, 3 à esquerda e 4, 5, 6 à direita.</p>' +
    '<h3>Letras</h3><div>' + Object.keys(BRAILLE_LETRAS).map(function (l) { return brailleItem(l.toUpperCase(), BRAILLE_LETRAS[l]); }).join('') + '</div>' +
    '<h3>Números</h3><p>Escreve-se o sinal de número (pontos 3, 4, 5, 6) e depois as letras de A a J, que passam a ser 1 a 9 e 0.</p><div>' +
    brailleItem('nº', BRAILLE_SINAL_NUMERO) + '<span style="display:inline-block;width:12px"></span>' +
    '1234567890'.split('').map(function (n) { return brailleItem(n, BRAILLE_LETRAS[BRAILLE_NUMEROS[n]]); }).join('') + '</div>' +
    '<h3>Como decorar</h3>' +
    '<ul><li>A a J usam só os pontos de cima: 1, 2, 4 e 5.</li>' +
    '<li>K a T repetem A a J com o ponto 3 acrescentado.</li>' +
    '<li>U, V, X, Y e Z repetem A, B, C, D e E com os pontos 3 e 6 acrescentados.</li>' +
    '<li>O W é a exceção: foi acrescentado mais tarde, porque não existe em francês.</li>' +
    '<li>Os números são as letras A a J precedidas do sinal de número.</li></ul>' +
    '<p class="note">Letras acentuadas, maiúsculas e pontuação têm células próprias, que variam um pouco com a língua. Não estão aqui.</p>';
  return html;
}
function brailleTraduzir(txt) {
  var s = String(txt).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  var celulas = [], emNumero = false, ignorados = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    if (BRAILLE_NUMEROS[c]) {
      if (!emNumero) { celulas.push({ c: '#', p: BRAILLE_SINAL_NUMERO }); emNumero = true; }
      celulas.push({ c: c, p: BRAILLE_LETRAS[BRAILLE_NUMEROS[c]] });
    } else if (BRAILLE_LETRAS[c]) {
      emNumero = false; celulas.push({ c: c, p: BRAILLE_LETRAS[c] });
    } else if (c === ' ') {
      emNumero = false; celulas.push({ c: ' ', p: [] });
    } else if (!/\s/.test(c)) { ignorados++; }
  }
  return { celulas: celulas, ignorados: ignorados };
}
function brailleTradutorHtml() {
  return '<p class="lede">Escreva uma palavra ou um número. Vê as células com os pontos que devem ficar em relevo.</p>' +
    '<label for="b-texto">Texto</label><input id="b-texto" type="text" autocomplete="off" value="socorro" style="box-sizing:border-box;width:100%;max-width:420px;font:inherit;padding:10px;margin:4px 0 14px">' +
    '<div id="b-saida" aria-live="polite"></div>';
}
function brailleAtualizaTraduzir() {
  var el = document.getElementById('b-saida'), tx = document.getElementById('b-texto');
  if (!el || !tx) return;
  var r = brailleTraduzir(tx.value);
  el.innerHTML = (r.celulas.length ? '<p class="morse-out" style="font-size:28px;letter-spacing:.1em">' + r.celulas.map(function (x) { return brailleUnicode(x.p); }).join('') + '</p>' +
    '<div>' + r.celulas.map(function (x) { return x.c === ' ' ? '<span style="display:inline-block;width:24px"></span>' : brailleItem(x.c === '#' ? 'nº' : x.c.toUpperCase(), x.p); }).join('') + '</div>' : '<p>Escreva algo acima.</p>') +
    (r.ignorados ? '<p class="note">' + r.ignorados + ' carácter(es) sem célula nesta versão (pontuação, símbolos) foram ignorados. Acentos e maiúsculas são simplificados.</p>' : '');
}
document.addEventListener('input', function (e) { if (e.target && e.target.id === 'b-texto') brailleAtualizaTraduzir(); });
function comAposRender(id) { if (id === 'braille-tradutor') brailleAtualizaTraduzir(); if (typeof idAposRender === 'function') idAposRender(id); }

function comSecao(id) { return COM_PAGINAS[id] || null; }

/* Caminho até à página, para as migalhas: Comunicação / Libras / página */
function comCaminho(id) {
  var cadeia = [], p = id;
  while (p && COM_PAGINAS[p]) { cadeia.unshift(p); p = COM_PAGINAS[p].pai; }
  return cadeia;
}

function comCrumbs(id) {
  var cadeia = comCaminho(id), html = '';
  cadeia.forEach(function (k, i) {
    html += (i ? '<span class="sep">/</span>' : '');
    html += i === cadeia.length - 1 ? COM_PAGINAS[k].titulo : '<a href="#' + k + '">' + COM_PAGINAS[k].titulo + '</a>';
  });
  document.getElementById('crumbs').innerHTML = html;
}

/* Cartão de um filho; o Código Morse tem o seu próprio resumo */
function comCartao(k) {
  if (k === 'morse') return cardHtml('#morse', 'Código Morse', 'Informação, tabela para aprender, tradutor de texto para sinais e leitor de sinais.', '4 secções');
  var p = COM_PAGINAS[k];
  return cardHtml('#' + k, p.titulo, p.desc || '', p.filhos ? p.filhos.length + ' itens' : (p.meta || 'Ler'));
}

function renderCom(id) {
  var p = COM_PAGINAS[id];
  if (!p) return renderInicio();
  document.title = p.titulo + ' · Manual';
  comCrumbs(id);
  if (p.filhos) {
    return '<p class="eyebrow">' + (p.pai ? COM_PAGINAS[p.pai].titulo : 'Menu principal') + '</p><h1>' + p.titulo + '</h1>' +
      '<p class="lede">' + p.desc + '</p>' +
      '<div class="grid">' + p.filhos.map(comCartao).join('') + '</div>';
  }
  var irmaos = COM_PAGINAS[p.pai].filhos;
  var nav = '<nav class="chips morse-nav" aria-label="Secções de ' + COM_PAGINAS[p.pai].titulo + '">' +
    irmaos.map(function (k) { return '<a class="chip" href="#' + k + '"' + (k === id ? ' aria-current="page"' : '') + '>' + COM_PAGINAS[k].titulo + '</a>'; }).join('') + '</nav>';
  var corpo = p.render ? p.render() : id === 'braille-alfabeto' ? brailleAlfabetoHtml() : id === 'braille-tradutor' ? brailleTradutorHtml() : p.html;
  return '<p class="eyebrow">' + COM_PAGINAS[p.pai].titulo + '</p><h1>' + p.titulo + '</h1>' + nav + '<div class="article">' + corpo + '</div>';
}
