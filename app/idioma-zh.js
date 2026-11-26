/* Chinês (mandarim): curso para falantes de português. Caracteres simplificados e pinyin com tons. */
(function () {
  function z(s) { return '<span class="kana" lang="zh">' + s + '</span>'; }
  function frase(h, p, pt) { return [z(h), p, pt]; }
  idiomaRegistar({
    id: 'zh', nome: 'Chinês (mandarim)', lang: 'zh-CN', html: 'zh', rotuloPron: 'Pinyin (leitura)',
    desc: 'O mandarim: tons, pinyin, caracteres e gramática sem conjugações.',
    pronDesc: 'Os quatro tons, o pinyin, os caracteres e a ordem dos traços.',
    pron:
      '<p class="lede">O mandarim tem três coisas que o português não tem: <strong>tons</strong> (a altura da voz muda o significado), <strong>caracteres</strong> (cada um representa uma sílaba com sentido) e <strong>pinyin</strong> (a escrita em letras latinas para aprender a pronúncia).</p>' +
      '<p class="note">Use o botão ▶ para ouvir (precisa de uma voz chinesa instalada no telemóvel). O guia usa caracteres simplificados, os da China continental e de Singapura. Taiwan e Hong Kong usam os tradicionais.</p>' +
      '<h3>Os quatro tons (e o neutro)</h3>' +
      idTabelaLivre(['Tom', 'Como é', 'Exemplo', 'Significado'], [
        ['1.º, ˉ', 'Alto e plano, como cantar uma nota fixa.', z('妈') + ' mā', 'mãe'],
        ['2.º, ˊ', 'Sobe, como numa pergunta de surpresa («hã?»).', z('麻') + ' má', 'cânhamo'],
        ['3.º, ˇ', 'Desce e sobe, como uma dúvida («hmm…»).', z('马') + ' mǎ', 'cavalo'],
        ['4.º, ˋ', 'Desce depressa, como uma ordem («já!»).', z('骂') + ' mà', 'insultar'],
        ['neutro', 'Curto e fraco, sem tom próprio.', z('吗') + ' ma', 'partícula de pergunta']
      ]) +
      '<p class="note">Sem o tom certo a palavra pode ser outra. <em>mǎi</em> (comprar) e <em>mài</em> (vender) só se distinguem pelo tom.</p>' +
      '<h3>Mudanças de tom</h3>' +
      '<ul><li><strong>Dois terceiros tons seguidos</strong>: o primeiro passa a segundo. <em>nǐ hǎo</em> diz-se «ní hǎo».</li>' +
      '<li><strong>不 (bù)</strong> passa a <strong>bú</strong> antes de um quarto tom: <em>bú shì</em>, <em>bú yào</em>.</li>' +
      '<li><strong>一 (yī)</strong> passa a <strong>yí</strong> antes de um quarto tom (<em>yí ge</em>) e a <strong>yì</strong> antes de 1.º, 2.º e 3.º (<em>yì tiān</em>). Na escrita pinyin dos tons costuma-se assinalar a mudança.</li></ul>' +
      '<h3>Pinyin: consoantes</h3>' +
      idTabelaLivre(['Letra', 'Som aproximado em português'], [
        ['b, d, g', '«p», «t», «c» suaves, sem sopro. Ex.: <em>bā</em> ≈ «pá» suave.'],
        ['p, t, k', '«p», «t», «c» com um sopro de ar (aspirados).'],
        ['m, n, l, f', 'Como em português.'],
        ['h', 'Fricativa no fundo da garganta, como um «r» gutural.'],
        ['j', '«dji», com a língua atrás dos dentes de baixo.'],
        ['q', '«tchi» com sopro de ar.'],
        ['x', '«chi» suave, entre «s» e «ch» (<em>xiè</em> ≈ «chiê»).'],
        ['zh', '«dj» com a língua enrolada para trás.'],
        ['ch', '«tch» com a língua enrolada e sopro.'],
        ['sh', '«ch» com a língua enrolada (<em>shì</em>).'],
        ['r', 'Entre «r» e o «j» de «jornal», com a língua enrolada.'],
        ['z, c', '«dz» e «ts». O «c» tem sopro.'],
        ['s', '«s», como em «sapo».'],
        ['y, w', 'Como «i» e «u» antes de vogal: <em>yǒu</em>, <em>wǒ</em>.']
      ]) +
      '<h3>Pinyin: vogais</h3>' +
      '<ul><li><strong>a, o, e, i, u</strong> são as vogais base. O «e» soa como um «ê» fechado no fundo da garganta (<em>hē</em>).</li>' +
      '<li><strong>ü</strong> é um «u» francês: lábios em «u» e língua em «i». Escreve-se «u» depois de j, q, x, y (<em>qù</em> = ü).</li>' +
      '<li>«i» depois de zh, ch, sh, r, z, c, s é uma vogal zumbida, não um «i» claro (<em>shì</em>, <em>sì</em>).</li>' +
      '<li>Finais comuns: <em>ai, ei, ao, ou, an, en, ang, eng, ong, ia, ie, iao, iu, ian, in, iang, ing, ua, uo, uai, ui, uan, un, uang</em>.</li></ul>' +
      '<h3>Caracteres (汉字 hànzì)</h3>' +
      '<ul><li>Cada caracter é uma sílaba e geralmente tem um significado. Muitas palavras juntam dois: ' + z('电话') + ' diànhuà = «eletricidade + fala» = telefone.</li>' +
      '<li>Não há espaços entre palavras nem maiúsculas.</li>' +
      '<li>Para ler um jornal bastam cerca de 3000 caracteres. Com 500 já se reconhece muito do dia a dia.</li>' +
      '<li>Os caracteres simplificados têm menos traços. Exemplo: ' + z('门') + ' (simplificado) e ' + z('門') + ' (tradicional), «porta».</li></ul>' +
      '<h3>Radicais</h3>' +
      '<p>Muitos caracteres juntam um <strong>radical</strong> (a categoria de sentido) a uma parte que sugere o som.</p>' +
      idTabelaLivre(['Radical', 'Sentido', 'Exemplos'], [
        [z('氵'), 'água', z('河') + ' hé (rio), ' + z('海') + ' hǎi (mar)'], [z('口'), 'boca', z('吃') + ' chī (comer), ' + z('喝') + ' hē (beber)'],
        [z('木'), 'árvore, madeira', z('树') + ' shù (árvore), ' + z('桌') + ' zhuō (mesa)'], [z('亻'), 'pessoa', z('你') + ' nǐ (tu), ' + z('他') + ' tā (ele)'],
        [z('女'), 'mulher', z('妈') + ' mā (mãe), ' + z('好') + ' hǎo (bom)'], [z('心'), 'coração', z('想') + ' xiǎng (pensar), ' + z('忙') + ' máng (ocupado)'],
        [z('火'), 'fogo', z('灯') + ' dēng (lâmpada), ' + z('热') + ' rè (quente)'], [z('讠'), 'fala', z('说') + ' shuō (falar), ' + z('请') + ' qǐng (por favor)'],
        [z('扌'), 'mão', z('打') + ' dǎ (bater), ' + z('找') + ' zhǎo (procurar)']
      ]) +
      '<h3>Ordem dos traços</h3>' +
      '<ul><li>Da esquerda para a direita e de cima para baixo.</li>' +
      '<li>Horizontais antes de verticais: ' + z('十') + ' (primeiro o traço horizontal).</li>' +
      '<li>Traços que atravessam o caracter ficam para o fim: ' + z('中') + '.</li>' +
      '<li>Traço da esquerda antes do da direita: ' + z('人') + '.</li>' +
      '<li>Fecha-se o quadrado no fim: ' + z('国') + '.</li></ul>' +
      '<h3>Caracteres básicos que vale a pena reconhecer</h3>' +
      idTabelaLivre(['Caracter', 'Pinyin', 'Significado'], [
        [z('人'), 'rén', 'pessoa'], [z('大'), 'dà', 'grande'], [z('小'), 'xiǎo', 'pequeno'], [z('水'), 'shuǐ', 'água'], [z('火'), 'huǒ', 'fogo'], [z('山'), 'shān', 'montanha'], [z('木'), 'mù', 'árvore'],
        [z('日'), 'rì', 'sol, dia'], [z('月'), 'yuè', 'lua, mês'], [z('口'), 'kǒu', 'boca, entrada'], [z('门'), 'mén', 'porta'], [z('中'), 'zhōng', 'meio, China'], [z('出'), 'chū', 'sair'], [z('入'), 'rù', 'entrar'],
        [z('上'), 'shàng', 'cima'], [z('下'), 'xià', 'baixo'], [z('左'), 'zuǒ', 'esquerda'], [z('右'), 'yòu', 'direita'], [z('男'), 'nán', 'homem'], [z('女'), 'nǚ', 'mulher'], [z('好'), 'hǎo', 'bom'], [z('不'), 'bù', 'não']
      ]) +
      '<p class="note">Sinais úteis em lugares públicos: ' + z('出口') + ' chūkǒu (saída), ' + z('入口') + ' rùkǒu (entrada), ' + z('厕所') + ' cèsuǒ (casa de banho), ' + z('危险') + ' wēixiǎn (perigo), ' + z('禁止') + ' jìnzhǐ (proibido).</p>',
    gramDesc: 'Sem conjugações nem género: ordem das palavras, «shì» e «yǒu», negação, perguntas e classificadores.',
    gram:
      '<h3>1. O que é simples</h3>' +
      '<ul><li><strong>Os verbos não se conjugam.</strong> «Comer» é sempre ' + z('吃') + ' chī, para eu, tu, ele ou eles, ontem ou amanhã.</li>' +
      '<li><strong>Não há género nem artigos.</strong> ' + z('人') + ' rén é homem, mulher, pessoa ou pessoas.</li>' +
      '<li><strong>Não há plural obrigatório.</strong> Só os pronomes levam ' + z('们') + ' men: ' + z('我们') + ' wǒmen (nós).</li></ul>' +
      '<h3>2. Ordem: sujeito, verbo, objeto</h3>' +
      '<p>Como em português: ' + z('我吃面包') + ' <em>wǒ chī miànbāo</em> (eu como pão). Tempo e lugar vêm <strong>antes do verbo</strong>: ' + z('我明天去医院') + ' <em>wǒ míngtiān qù yīyuàn</em> (eu amanhã vou ao hospital).</p>' +
      '<h3>3. Pronomes</h3>' +
      idTabelaLivre(['Pessoa', 'Chinês', 'Pinyin'], [['eu', z('我'), 'wǒ'], ['tu', z('你'), 'nǐ'], ['você (formal)', z('您'), 'nín'], ['ele', z('他'), 'tā'], ['ela', z('她'), 'tā'], ['isto, ele (coisa)', z('它'), 'tā'], ['nós', z('我们'), 'wǒmen'], ['vocês', z('你们'), 'nǐmen'], ['eles', z('他们'), 'tāmen']]) +
      '<p>«Tā» (ele, ela, isso) diz-se igual; só se distingue na escrita.</p>' +
      '<h3>4. «Ser»: shì</h3>' +
      '<p>' + z('是') + ' <em>shì</em> liga dois nomes: ' + z('我是葡萄牙人') + ' <em>wǒ shì pútáoyá rén</em> (sou português). Negação: ' + z('不是') + ' <em>bú shì</em>.</p>' +
      '<p><strong>Com adjetivos não se usa «shì»</strong>: ' + z('我很好') + ' <em>wǒ hěn hǎo</em> (estou bem), com «hěn» (muito) como apoio. Não se diz «wǒ shì hǎo».</p>' +
      '<h3>5. «Ter»: yǒu</h3>' +
      '<p>' + z('我有水') + ' <em>wǒ yǒu shuǐ</em> (tenho água). Negação: ' + z('没有') + ' <em>méiyǒu</em> (nunca «bù yǒu»). Também significa «haver»: ' + z('这里有医院') + ' <em>zhèlǐ yǒu yīyuàn</em> (aqui há um hospital).</p>' +
      '<h3>6. Negação: bù e méi</h3>' +
      idTabelaLivre(['Palavra', 'Quando', 'Exemplo'], [[z('不') + ' bù', 'presente, futuro, hábitos, vontade, adjetivos', z('我不去') + ' wǒ bú qù'], [z('没') + ' méi', 'passado e «ter»', z('我没吃') + ' wǒ méi chī (não comi)']]) +
      '<h3>7. Perguntas</h3>' +
      '<ul><li><strong>Com 吗 ma</strong> no fim: ' + z('你去吗？') + ' <em>nǐ qù ma?</em> (vais?)</li>' +
      '<li><strong>Verbo + não + verbo</strong>: ' + z('你去不去？') + ' <em>nǐ qù bu qù?</em> (vais ou não?)</li>' +
      '<li><strong>Palavra interrogativa</strong> no lugar da resposta, sem «ma»:</li></ul>' +
      idTabelaLivre(['Pergunta', 'Chinês', 'Pinyin'], [['o quê', z('什么'), 'shénme'], ['quem', z('谁'), 'shéi'], ['onde', z('哪里'), 'nǎlǐ'], ['quando', z('什么时候'), 'shénme shíhou'], ['porquê', z('为什么'), 'wèishénme'], ['como', z('怎么'), 'zěnme'], ['quanto (custa)', z('多少'), 'duōshao'], ['quantos (até ~10)', z('几'), 'jǐ']]) +
      '<h3>8. Passado e ação concluída: 了 le</h3>' +
      '<p>' + z('了') + ' <em>le</em> depois do verbo marca que a ação se completou: ' + z('我吃了') + ' <em>wǒ chī le</em> (comi). Também marca mudança de estado: ' + z('我饿了') + ' <em>wǒ è le</em> (fiquei com fome).</p>' +
      '<h3>9. Ação em curso: 在 zài</h3>' +
      '<p>' + z('我在吃饭') + ' <em>wǒ zài chīfàn</em> (estou a comer). Também é a preposição de lugar: ' + z('我在家') + ' <em>wǒ zài jiā</em> (estou em casa).</p>' +
      '<h3>10. Poder e querer</h3>' +
      idTabelaLivre(['Verbo', 'Sentido', 'Exemplo'], [
        [z('会') + ' huì', 'saber fazer (aprendido)', z('我会说中文') + ' wǒ huì shuō zhōngwén'], [z('能') + ' néng', 'poder (capacidade, circunstância)', z('我不能呼吸') + ' wǒ bù néng hūxī'],
        [z('可以') + ' kěyǐ', 'poder (permissão)', z('可以进来吗？') + ' kěyǐ jìnlái ma?'], [z('想') + ' xiǎng', 'querer, pensar em', z('我想喝水') + ' wǒ xiǎng hē shuǐ'], [z('要') + ' yào', 'querer (forte), precisar, ir', z('我要去') + ' wǒ yào qù']
      ]) +
      '<h3>11. Classificadores</h3>' +
      '<p>Entre o número e o nome vai um <strong>classificador</strong> (como «duas <em>folhas</em> de papel»). O mais geral é ' + z('个') + ' <em>ge</em>.</p>' +
      idTabelaLivre(['Classificador', 'Para', 'Exemplo'], [[z('个') + ' ge', 'pessoas e coisas em geral', z('一个人') + ' yí ge rén'], [z('杯') + ' bēi', 'copos', z('两杯水') + ' liǎng bēi shuǐ'], [z('瓶') + ' píng', 'garrafas', z('一瓶水') + ' yì píng shuǐ'], [z('张') + ' zhāng', 'coisas planas (bilhete, papel)', z('一张票') + ' yì zhāng piào'], [z('本') + ' běn', 'livros', z('一本书') + ' yì běn shū'], [z('条') + ' tiáo', 'coisas compridas', z('一条路') + ' yì tiáo lù']]) +
      '<p>«Dois» diz-se ' + z('二') + ' <em>èr</em> ao contar e ' + z('两') + ' <em>liǎng</em> antes de um classificador: ' + z('两个人') + ' <em>liǎng ge rén</em>.</p>' +
      '<h3>12. 的 de: posse e descrição</h3>' +
      '<p>' + z('我的朋友') + ' <em>wǒ de péngyou</em> (o meu amigo). ' + z('好的') + ' <em>hǎo de</em> (bom).</p>' +
      '<h3>13. Comparar com 比 bǐ</h3>' +
      '<p>' + z('他比我大') + ' <em>tā bǐ wǒ dà</em> (ele é mais velho / maior do que eu). Superlativo: ' + z('最') + ' <em>zuì</em> + adjetivo: ' + z('最好') + ' <em>zuì hǎo</em> (o melhor).</p>' +
      '<h3>14. Cortesia</h3>' +
      '<ul><li>' + z('请') + ' <em>qǐng</em> = por favor (também «faça favor»).</li>' +
      '<li>' + z('您') + ' <em>nín</em> é o «tu / você» formal. Use com pessoas mais velhas.</li>' +
      '<li>Apelidos vêm primeiro: ' + z('王先生') + ' <em>Wáng xiānsheng</em> (Sr. Wang).</li></ul>' +
      '<h3>15. Números</h3>' +
      '<p>Regulares: ' + z('十一') + ' shíyī (11), ' + z('二十') + ' èrshí (20), ' + z('二十三') + ' èrshísān (23), ' + z('一百') + ' yìbǎi (100), ' + z('一千') + ' yìqiān (1000), ' + z('一万') + ' yíwàn (10 000).</p>' +
      '<h3>16. Armadilhas comuns</h3>' +
      '<ul><li>Não se diz «wǒ shì è» (sou com fome): diz-se ' + z('我饿') + ' <em>wǒ è</em>.</li>' +
      '<li>Aprenda cada palavra já com o seu tom. Decorar só as letras do pinyin não chega.</li>' +
      '<li>«Ma» (pergunta) não se usa com palavras interrogativas.</li>' +
      '<li>O verbo não muda: a ideia de tempo vem de palavras (ontem, amanhã) ou de «le», «zài», «yào».</li></ul>',
    verbosIntro: '<p class="lede">O chinês não conjuga os verbos. O que muda é a frase à volta: negação, passado com «le», ação em curso com «zài» e vontade com «yào» ou «xiǎng». Aqui estão os verbos principais com essas estruturas.</p>',
    verbos: [
      { inf: z('是') + ' shì', pt: 'ser', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['afirmativo', z('我是学生'), 'wǒ shì xuésheng'], ['negativo', z('我不是学生'), 'wǒ bú shì xuésheng'], ['pergunta', z('你是学生吗？'), 'nǐ shì xuésheng ma?']] },
      { inf: z('有') + ' yǒu', pt: 'ter, haver', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['afirmativo', z('我有水'), 'wǒ yǒu shuǐ'], ['negativo', z('我没有水'), 'wǒ méiyǒu shuǐ'], ['pergunta', z('你有水吗？'), 'nǐ yǒu shuǐ ma?'], ['«há»', z('这里有医院'), 'zhèlǐ yǒu yīyuàn']] },
      { inf: z('去') + ' qù', pt: 'ir', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我去'), 'wǒ qù'], ['negativo', z('我不去'), 'wǒ bú qù'], ['passado', z('我去了'), 'wǒ qù le'], ['futuro', z('我要去'), 'wǒ yào qù'], ['pergunta', z('你去吗？'), 'nǐ qù ma?']] },
      { inf: z('来') + ' lái', pt: 'vir', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('他来'), 'tā lái'], ['negativo', z('他不来'), 'tā bù lái'], ['passado', z('他来了'), 'tā lái le'], ['futuro', z('他要来'), 'tā yào lái']] },
      { inf: z('吃') + ' chī', pt: 'comer', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我吃面包'), 'wǒ chī miànbāo'], ['negativo', z('我不吃肉'), 'wǒ bù chī ròu'], ['passado', z('我吃了'), 'wǒ chī le'], ['em curso', z('我在吃饭'), 'wǒ zài chīfàn'], ['querer', z('我想吃'), 'wǒ xiǎng chī']] },
      { inf: z('喝') + ' hē', pt: 'beber', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我喝水'), 'wǒ hē shuǐ'], ['negativo', z('我不喝酒'), 'wǒ bù hē jiǔ'], ['passado', z('我喝了'), 'wǒ hē le'], ['querer', z('我想喝水'), 'wǒ xiǎng hē shuǐ']] },
      { inf: z('说') + ' shuō', pt: 'falar, dizer', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我说中文'), 'wǒ shuō zhōngwén'], ['negativo', z('我不说英语'), 'wǒ bù shuō yīngyǔ'], ['pedir', z('请再说一遍'), 'qǐng zài shuō yí biàn']] },
      { inf: z('看') + ' kàn', pt: 'ver, olhar, ler', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我看地图'), 'wǒ kàn dìtú'], ['passado', z('我看了'), 'wǒ kàn le'], ['negativo', z('我没看'), 'wǒ méi kàn']] },
      { inf: z('买') + ' mǎi', pt: 'comprar', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['presente', z('我买面包'), 'wǒ mǎi miànbāo'], ['passado', z('我买了'), 'wǒ mǎi le'], ['querer', z('我想买'), 'wǒ xiǎng mǎi']] },
      { inf: z('想') + ' xiǎng / ' + z('要') + ' yào', pt: 'querer, pensar / querer, precisar', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['querer fazer', z('我想去'), 'wǒ xiǎng qù'], ['querer algo', z('我要水'), 'wǒ yào shuǐ'], ['não querer', z('我不要'), 'wǒ bú yào'], ['pensar em', z('我想你'), 'wǒ xiǎng nǐ (penso em ti, tenho saudades)']] },
      { inf: z('能') + ' néng / ' + z('会') + ' huì / ' + z('可以') + ' kěyǐ', pt: 'poder, saber, ser permitido', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['saber fazer', z('我会游泳'), 'wǒ huì yóuyǒng'], ['poder', z('我能来'), 'wǒ néng lái'], ['não poder', z('我不能来'), 'wǒ bù néng lái'], ['permissão', z('我可以坐吗？'), 'wǒ kěyǐ zuò ma?']] },
      { inf: z('在') + ' zài', pt: 'estar em, estar a', cab: ['Estrutura', 'Chinês', 'Pinyin'], linhas: [['lugar', z('我在家'), 'wǒ zài jiā'], ['ação em curso', z('他在睡觉'), 'tā zài shuìjiào'], ['negativo', z('我不在'), 'wǒ bú zài']] }
    ],
    vocab: {
      cumprimentos: ['你好|nǐ hǎo', '早上好|zǎoshang hǎo', '下午好|xiàwǔ hǎo', '晚上好|wǎnshang hǎo', '再见|zàijiàn', '一会儿见|yíhuìr jiàn', '请|qǐng', '谢谢|xièxie', '不客气|bú kèqi', '对不起|duìbuqǐ', '劳驾|láojià', '是|shì', '不|bù', '很高兴认识你|hěn gāoxìng rènshi nǐ', '你好吗？|nǐ hǎo ma', '我很好|wǒ hěn hǎo'],
      numeros: ['零|líng', '一|yī', '二|èr', '三|sān', '四|sì', '五|wǔ', '六|liù', '七|qī', '八|bā', '九|jiǔ', '十|shí', '二十|èrshí', '五十|wǔshí', '一百|yìbǎi', '一千|yìqiān'],
      tempo: ['今天|jīntiān', '明天|míngtiān', '昨天|zuótiān', '现在|xiànzài', '以后|yǐhòu', '早上|zǎoshang', '晚上|wǎnshang', '天|tiān', '星期|xīngqī', '月|yuè', '年|nián', '小时|xiǎoshí', '星期一|xīngqīyī', '星期二|xīngqī’èr', '星期三|xīngqīsān', '星期四|xīngqīsì', '星期五|xīngqīwǔ', '星期六|xīngqīliù', '星期天|xīngqītiān'],
      pessoas: ['我|wǒ', '你|nǐ', '他|tā', '她|tā', '我们|wǒmen', '他们|tāmen', '男人|nánrén', '女人|nǚrén', '孩子|háizi', '朋友|péngyou', '爸爸|bàba', '妈妈|māma', '哥哥|gēge (mais velho)', '姐姐|jiějie (mais velha)', '儿子|érzi', '女儿|nǚ’ér'],
      comida: ['食物|shíwù', '面包|miànbāo', '米饭|mǐfàn', '肉|ròu', '鱼|yú', '鸡蛋|jīdàn', '水果|shuǐguǒ', '蔬菜|shūcài', '盐|yán', '糖|táng', '牛奶|niúnǎi', '奶酪|nǎilào', '土豆|tǔdòu', '豆子|dòuzi', '汤|tāng', '生的|shēng de', '熟的|shú de', '坏了|huài le', '做饭|zuòfàn', '饿|è'],
      agua: ['水|shuǐ', '饮用水|yǐnyòngshuǐ', '开水|kāishuǐ', '脏水|zāngshuǐ', '渴|kě', '咖啡|kāfēi', '茶|chá', '啤酒|píjiǔ', '葡萄酒|pútáojiǔ', '杯子|bēizi', '瓶子|píngzi', '井|jǐng', '河|hé'],
      saude: ['头|tóu', '眼睛|yǎnjing', '嘴|zuǐ', '手|shǒu', '手臂|shǒubì', '腿|tuǐ', '脚|jiǎo', '肚子|dùzi', '背|bèi', '心脏|xīnzàng', '血|xuè', '疼|téng', '发烧|fāshāo', '伤口|shāngkǒu', '医生|yīshēng', '医院|yīyuàn', '药店|yàodiàn', '药|yào', '生病|shēngbìng', '受伤|shòushāng', '过敏|guòmǐn'],
      direcoes: ['左|zuǒ', '右|yòu', '直走|zhí zǒu', '近|jìn', '远|yuǎn', '这里|zhèlǐ', '那里|nàlǐ', '北|běi', '南|nán', '东|dōng', '西|xī', '街|jiē', '公路|gōnglù', '家|jiā', '城市|chéngshì', '村庄|cūnzhuāng', '桥|qiáo', '车站|chēzhàn', '地图|dìtú'],
      casa: ['门|mén', '窗户|chuānghu', '床|chuáng', '桌子|zhuōzi', '椅子|yǐzi', '刀|dāo', '绳子|shéngzi', '火|huǒ', '灯|dēng', '毯子|tǎnzi', '背包|bēibāo', '手电筒|shǒudiàntǒng', '电话|diànhuà', '收音机|shōuyīnjī', '电池|diànchí', '工具|gōngjù'],
      natureza: ['太阳|tàiyáng', '月亮|yuèliang', '星星|xīngxing', '雨|yǔ', '风|fēng', '雪|xuě', '冷|lěng', '热|rè', '云|yún', '暴风雨|bàofēngyǔ', '山|shān', '森林|sēnlín', '海|hǎi', '湖|hú', '树|shù', '动物|dòngwù', '狗|gǒu', '石头|shítou'],
      adjetivos: ['大|dà', '小|xiǎo', '好|hǎo', '坏|huài', '新|xīn', '旧|jiù', '热|rè', '快|kuài', '慢|màn', '危险|wēixiǎn', '安全|ānquán', '满|mǎn', '空|kōng', '红色|hóngsè', '蓝色|lánsè', '绿色|lǜsè', '黄色|huángsè', '白色|báisè', '黑色|hēisè'],
      verbos: ['去|qù', '来|lái', '看|kàn', '听|tīng', '说|shuō', '吃|chī', '喝|hē', '睡觉|shuìjiào', '走|zǒu', '跑|pǎo', '等|děng', '买|mǎi', '付钱|fùqián', '帮助|bāngzhù', '需要|xūyào', '想要|xiǎngyào', '知道|zhīdào', '明白|míngbai', '找|zhǎo', '找到|zhǎodào', '打开|dǎkāi', '关|guān', '给|gěi', '带|dài']
    },
    frases: {
      conversa: ['你会说葡萄牙语吗？|nǐ huì shuō pútáoyáyǔ ma', '你会说英语吗？|nǐ huì shuō yīngyǔ ma', '我不明白|wǒ bù míngbai', '请再说一遍|qǐng zài shuō yí biàn', '请说慢一点|qǐng shuō màn yìdiǎn', '这个怎么说？|zhège zěnme shuō', '我叫…|wǒ jiào …', '我来自葡萄牙|wǒ láizì pútáoyá', '厕所在哪里？|cèsuǒ zài nǎlǐ', '多少钱？|duōshao qián', '我明白|wǒ míngbai', '我不知道|wǒ bù zhīdào', '我需要帮助|wǒ xūyào bāngzhù', '谢谢你的帮助|xièxie nǐ de bāngzhù', '一切都好|yíqiè dōu hǎo'],
      emergencia: ['救命！|jiùmìng', '请叫救护车！|qǐng jiào jiùhùchē', '我需要医生|wǒ xūyào yīshēng', '我受伤了|wǒ shòushāng le', '我迷路了|wǒ mílù le', '着火了！|zháohuǒ le', '危险！|wēixiǎn', '我不能呼吸|wǒ bù néng hūxī', '这里疼|zhèlǐ téng', '我对…过敏|wǒ duì … guòmǐn', '我需要水|wǒ xūyào shuǐ', '医院在哪里？|yīyuàn zài nǎlǐ', '请报警！|qǐng bàojǐng', '我被抢了|wǒ bèi qiǎng le', '我很冷|wǒ hěn lěng', '我生病了|wǒ shēngbìng le'],
      viagem: ['车站在哪里？|chēzhàn zài nǎlǐ', '请给我一张去…的票|qǐng gěi wǒ yì zhāng qù … de piào', '几点出发？|jǐ diǎn chūfā', '我在哪里可以睡觉？|wǒ zài nǎlǐ kěyǐ shuìjiào', '有空房吗？|yǒu kòngfáng ma', '一晚多少钱？|yì wǎn duōshao qián', '你能带我去…吗？|nǐ néng dài wǒ qù … ma', '我在找…|wǒ zài zhǎo …', '远吗？|yuǎn ma', '请向左转|qǐng xiàng zuǒ zhuǎn', '请一直走|qǐng yìzhí zǒu', '请在这里停|qǐng zài zhèlǐ tíng', '有地图吗？|yǒu dìtú ma', '我的手机没有信号|wǒ de shǒujī méiyǒu xìnhào'],
      comer: ['我饿了|wǒ è le', '我渴了|wǒ kě le', '两位|liǎng wèi', '请结账|qǐng jiézhàng', '我不吃肉|wǒ bù chī ròu', '不要盐|bú yào yán', '这水可以喝吗？|zhè shuǐ kěyǐ hē ma', '很好吃|hěn hǎochī', '多少钱？|duōshao qián', '太贵了|tài guì le', '有便宜一点的吗？|yǒu piányi yìdiǎn de ma', '可以付现金吗？|kěyǐ fù xiànjīn ma', '我想买…|wǒ xiǎng mǎi …', '有面包吗？|yǒu miànbāo ma']
    },
    notaVocab: { numeros: '11 a 19: «shí» + número (shíyī). Dezenas: número + «shí» (èrshí, sānshí). O 4 (sì) soa parecido com «morte» e evita-se em alguns números.', pessoas: '«Tā» (ele, ela) diz-se igual; só se distingue na escrita. Irmãos e irmãs têm nomes diferentes consoante sejam mais velhos ou mais novos.', tempo: 'Os dias da semana são «xīngqī» + número (segunda = 1). Domingo é «xīngqītiān» ou «xīngqīrì».' }
  });
})();
