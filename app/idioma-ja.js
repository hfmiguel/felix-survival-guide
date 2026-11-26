/* Japonês: curso para falantes de português, com escrita original (kana e kanji) e romaji. */
(function () {
  /* Kana: tabelas geradas a partir da grelha; o katakana vem do hiragana (+0x60 no código Unicode). */
  var GOJUON = [
    ['あ', 'a', 'い', 'i', 'う', 'u', 'え', 'e', 'お', 'o'],
    ['か', 'ka', 'き', 'ki', 'く', 'ku', 'け', 'ke', 'こ', 'ko'],
    ['さ', 'sa', 'し', 'shi', 'す', 'su', 'せ', 'se', 'そ', 'so'],
    ['た', 'ta', 'ち', 'chi', 'つ', 'tsu', 'て', 'te', 'と', 'to'],
    ['な', 'na', 'に', 'ni', 'ぬ', 'nu', 'ね', 'ne', 'の', 'no'],
    ['は', 'ha', 'ひ', 'hi', 'ふ', 'fu', 'へ', 'he', 'ほ', 'ho'],
    ['ま', 'ma', 'み', 'mi', 'む', 'mu', 'め', 'me', 'も', 'mo'],
    ['や', 'ya', '', '', 'ゆ', 'yu', '', '', 'よ', 'yo'],
    ['ら', 'ra', 'り', 'ri', 'る', 'ru', 'れ', 're', 'ろ', 'ro'],
    ['わ', 'wa', '', '', '', '', '', '', 'を', 'wo (o)'],
    ['ん', 'n', '', '', '', '', '', '', '', '']
  ];
  var DAKUTEN = [
    ['が', 'ga', 'ぎ', 'gi', 'ぐ', 'gu', 'げ', 'ge', 'ご', 'go'],
    ['ざ', 'za', 'じ', 'ji', 'ず', 'zu', 'ぜ', 'ze', 'ぞ', 'zo'],
    ['だ', 'da', 'ぢ', 'ji', 'づ', 'zu', 'で', 'de', 'ど', 'do'],
    ['ば', 'ba', 'び', 'bi', 'ぶ', 'bu', 'べ', 'be', 'ぼ', 'bo'],
    ['ぱ', 'pa', 'ぴ', 'pi', 'ぷ', 'pu', 'ぺ', 'pe', 'ぽ', 'po']
  ];
  var COMBOS = [
    ['きゃ', 'kya', 'きゅ', 'kyu', 'きょ', 'kyo'], ['しゃ', 'sha', 'しゅ', 'shu', 'しょ', 'sho'], ['ちゃ', 'cha', 'ちゅ', 'chu', 'ちょ', 'cho'],
    ['にゃ', 'nya', 'にゅ', 'nyu', 'にょ', 'nyo'], ['ひゃ', 'hya', 'ひゅ', 'hyu', 'ひょ', 'hyo'], ['みゃ', 'mya', 'みゅ', 'myu', 'みょ', 'myo'],
    ['りゃ', 'rya', 'りゅ', 'ryu', 'りょ', 'ryo'], ['ぎゃ', 'gya', 'ぎゅ', 'gyu', 'ぎょ', 'gyo'], ['じゃ', 'ja', 'じゅ', 'ju', 'じょ', 'jo'],
    ['びゃ', 'bya', 'びゅ', 'byu', 'びょ', 'byo'], ['ぴゃ', 'pya', 'ぴゅ', 'pyu', 'ぴょ', 'pyo']
  ];
  function kata(s) { return s.replace(/[ぁ-ゖ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 0x60); }); }
  function celula(k, r, katakana) { return k ? '<span class="kana" lang="ja">' + (katakana ? kata(k) : k) + '</span><br><small>' + r + '</small>' : ''; }
  function grelha(linhas, katakana, cols) {
    var cab = []; for (var i = 0; i < cols; i++) cab.push('');
    return '<div class="id-tab kana-tab"><table><tbody>' + linhas.map(function (l) {
      var tds = ''; for (var j = 0; j < l.length; j += 2) tds += '<td>' + celula(l[j], l[j + 1], katakana) + '</td>';
      return '<tr>' + tds + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  var KANJI = [
    ['一', 'ichi', 'um'], ['二', 'ni', 'dois'], ['三', 'san', 'três'], ['十', 'jū', 'dez'], ['百', 'hyaku', 'cem'], ['千', 'sen', 'mil'],
    ['人', 'hito / jin', 'pessoa'], ['男', 'otoko', 'homem'], ['女', 'onna', 'mulher'], ['子', 'ko', 'criança'], ['父', 'chichi', 'pai'], ['母', 'haha', 'mãe'],
    ['日', 'hi / nichi', 'sol, dia'], ['月', 'tsuki / getsu', 'lua, mês'], ['火', 'hi / ka', 'fogo'], ['水', 'mizu / sui', 'água'], ['木', 'ki / moku', 'árvore'], ['金', 'kane / kin', 'ouro, dinheiro'], ['土', 'tsuchi / do', 'terra'],
    ['山', 'yama', 'montanha'], ['川', 'kawa', 'rio'], ['口', 'kuchi', 'boca'], ['目', 'me', 'olho'], ['手', 'te', 'mão'], ['足', 'ashi', 'pé, perna'],
    ['大', 'ō(kii)', 'grande'], ['小', 'chii(sai)', 'pequeno'], ['上', 'ue / jō', 'cima'], ['下', 'shita / ka', 'baixo'], ['中', 'naka / chū', 'dentro, meio'],
    ['食', 'ta(beru)', 'comer'], ['飲', 'no(mu)', 'beber'], ['見', 'mi(ru)', 'ver'], ['行', 'i(ku)', 'ir'], ['来', 'ku(ru)', 'vir'], ['出', 'de(ru)', 'sair'], ['入', 'hai(ru)', 'entrar']
  ];

  idiomaRegistar({
    id: 'ja', nome: 'Japonês', lang: 'ja-JP', html: 'ja', rotuloPron: 'Romaji (leitura)',
    desc: 'Uma língua com três escritas: kana, kanji e romaji. Gramática regular, pronúncia simples.',
    pronDesc: 'As três escritas, hiragana, katakana e sons.',
    pron:
      '<p class="lede">O japonês escreve-se com três sistemas ao mesmo tempo. A pronúncia é simples: cada sílaba tem um som fixo e há só cinco vogais.</p>' +
      '<p class="note">«Romaji» é a escrita em letras latinas. Serve para ler e para escrever à máquina, mas na vida real o japonês escreve-se em kana e kanji. Use o botão ▶ para ouvir (precisa de uma voz japonesa no telemóvel).</p>' +
      '<h3>As três escritas</h3>' +
      idTabelaLivre(['Sistema', 'Para quê', 'Exemplo'], [
        ['<strong>Hiragana</strong> (46 sinais)', 'Palavras japonesas, terminações dos verbos e partículas.', '<span lang="ja">ありがとう</span>'],
        ['<strong>Katakana</strong> (46 sinais)', 'Palavras estrangeiras, nomes de países e pessoas estrangeiras, ênfase.', '<span lang="ja">パン, コーヒー, ポルトガル</span>'],
        ['<strong>Kanji</strong> (milhares)', 'Caracteres de origem chinesa, com significado. Usam-se para substantivos e raízes.', '<span lang="ja">水, 山, 食べる</span>'],
        ['<strong>Romaji</strong>', 'Letras latinas. Para estrangeiros, sinais de trânsito e teclado.', 'arigatō, pan']
      ]) +
      '<h3>Hiragana</h3><p>Cada sinal é uma sílaba. As 5 vogais são a, i, u, e, o. Aprenda uma linha de cada vez, por esta ordem.</p>' +
      grelha(GOJUON, false) +
      '<h3>Hiragana com marcas (dakuten e handakuten)</h3><p>Dois pontinhos (゛) tornam a consoante sonora (k→g, s→z, t→d, h→b). Um círculo (゜) transforma «h» em «p».</p>' +
      grelha(DAKUTEN, false) +
      '<h3>Sílabas combinadas</h3><p>Um «や / ゆ / よ» pequeno junta-se ao sinal anterior numa só sílaba: <span lang="ja">きゃ</span> = kya.</p>' +
      grelha(COMBOS, false) +
      '<h3>Katakana</h3><p>Os mesmos sons, com outra forma, para palavras estrangeiras. Tem as mesmas linhas do hiragana.</p>' +
      grelha(GOJUON, true) +
      '<h3>Regras de pronúncia</h3>' +
      '<ul><li><strong>Vogais</strong>: curtas e claras, como em espanhol. Não se reduzem nem se nasalizam.</li>' +
      '<li><strong>Vogais longas</strong>: «ō», «ū», «ē» valem duas batidas. Muda o significado: <em>obasan</em> (tia) e <em>obāsan</em> (avó). No hiragana escreve-se com «う» ou «い» a seguir.</li>' +
      '<li><strong>っ pequeno</strong> (<em>sokuon</em>): pausa curta que dobra a consoante seguinte: <span lang="ja">きっぷ</span> = kippu (bilhete).</li>' +
      '<li><strong>ん</strong>: soa «n», «m» ou «ng», conforme o som que vem a seguir.</li>' +
      '<li><strong>r</strong>: um toque rápido da língua, entre «r», «l» e «d».</li>' +
      '<li><strong>fu</strong> (ふ): meio entre «f» e «h», soprando com os lábios.</li>' +
      '<li><strong>Ritmo</strong>: todas as sílabas duram o mesmo tempo. Não há acento forte como em português; há altura (tom) de voz.</li></ul>' +
      '<h3>Kanji básicos</h3>' +
      '<p>Cada kanji tem um sentido. Muitos têm duas leituras: <em>kun</em> (japonesa, quando está sozinho) e <em>on</em> (chinesa, nas palavras compostas). Estes 36 aparecem em placas, mapas e rótulos.</p>' +
      idTabelaLivre(['Kanji', 'Leitura', 'Significado'], KANJI.map(function (k) { return ['<span class="kana" lang="ja">' + k[0] + '</span>', k[1], k[2]]; })) +
      '<p class="note">Ordem dos traços, em geral: de cima para baixo e da esquerda para a direita; os traços horizontais antes dos verticais; fecha-se o quadrado no fim.</p>' +
      '<h3>Números maiores</h3>' +
      '<p>Forma-se por multiplicação e soma: <span lang="ja">十一 (jūichi) = 11, 二十 (nijū) = 20, 百二十 (hyaku nijū) = 120</span>.</p>',
    gramDesc: 'Ordem das palavras, partículas, «desu», verbos, adjetivos e níveis de cortesia.',
    gram:
      '<h3>1. Ordem das palavras: sujeito, objeto, verbo</h3>' +
      '<p>O verbo vai <strong>sempre no fim</strong>. <em>Watashi wa pan o tabemasu</em> = Eu pão como (Eu como pão). Não há artigos, género nem plural obrigatório: <span lang="ja">いぬ</span> (inu) é cão, cães ou o cão.</p>' +
      '<h3>2. Partículas</h3>' +
      '<p>Pequenas palavras que marcam a função de cada parte da frase. Vêm <strong>depois</strong> da palavra.</p>' +
      idTabelaLivre(['Partícula', 'Função', 'Exemplo'], [
        ['<span lang="ja">は</span> (wa)', 'Tema da frase («quanto a…»)', 'Watashi wa Felix desu. Eu sou o Felix.'],
        ['<span lang="ja">が</span> (ga)', 'Sujeito (sobretudo com novidade)', 'Inu ga imasu. Há um cão.'],
        ['<span lang="ja">を</span> (o)', 'Objeto direto', 'Mizu o nomimasu. Bebo água.'],
        ['<span lang="ja">に</span> (ni)', 'Destino, tempo exato, existência', 'Eki ni ikimasu. Vou à estação.'],
        ['<span lang="ja">で</span> (de)', 'Local da ação, meio', 'Basu de ikimasu. Vou de autocarro.'],
        ['<span lang="ja">へ</span> (e)', 'Direção', 'Kyōto e ikimasu. Vou para Quioto.'],
        ['<span lang="ja">と</span> (to)', 'Com, e', 'Tomodachi to. Com o amigo.'],
        ['<span lang="ja">の</span> (no)', 'Posse, ligação', 'Watashi no tokei. O meu relógio.'],
        ['<span lang="ja">も</span> (mo)', 'Também', 'Watashi mo. Eu também.'],
        ['<span lang="ja">か</span> (ka)', 'Marca de pergunta no fim', 'Genki desu ka. Está bem?'],
        ['<span lang="ja">から</span> / <span lang="ja">まで</span>', 'de, desde / até', 'Ichiji kara niji made. Da 1 às 2.']
      ]) +
      '<h3>3. A cópula «desu»</h3>' +
      idTabelaLivre(['Forma', 'Japonês', 'Português'], [['presente', '<span lang="ja">です</span> (desu)', 'é, sou, estou'], ['negativo', '<span lang="ja">ではありません</span> (dewa arimasen)', 'não é'], ['passado', '<span lang="ja">でした</span> (deshita)', 'era, foi'], ['passado negativo', '<span lang="ja">ではありませんでした</span>', 'não era']]) +
      '<p>Pergunta: acrescenta-se «ka»: <em>Porutogarujin desu ka?</em> Resposta: <em>Hai, so desu</em> (sim) / <em>Iie, chigaimasu</em> (não).</p>' +
      '<h3>4. Verbos: três grupos</h3>' +
      '<ul><li><strong>Grupo 2</strong> (<em>ichidan</em>): acabam em <em>-iru</em> ou <em>-eru</em>. Tira-se <span lang="ja">る</span>: <span lang="ja">たべる → たべます</span>.</li>' +
      '<li><strong>Grupo 1</strong> (<em>godan</em>): os restantes. A última sílaba passa de «u» a «i»: <span lang="ja">のむ → のみます</span>.</li>' +
      '<li><strong>Grupo 3</strong>: irregulares, só dois: <span lang="ja">する → します</span> (fazer) e <span lang="ja">くる → きます</span> (vir).</li></ul>' +
      '<p>O verbo <strong>não muda com a pessoa nem o número</strong>. Só muda com o tempo e com a cortesia.</p>' +
      '<h3>5. Forma polida (-masu)</h3>' +
      idTabelaLivre(['Tempo', 'Afirmativo', 'Negativo'], [['presente / futuro', '-<span lang="ja">ます</span> (-masu)', '-<span lang="ja">ません</span> (-masen)'], ['passado', '-<span lang="ja">ました</span> (-mashita)', '-<span lang="ja">ませんでした</span> (-masen deshita)']]) +
      '<p>Não há futuro à parte. «Tabemasu» pode ser «como» ou «comerei». O contexto ou uma palavra de tempo (<em>ashita</em>, amanhã) esclarece.</p>' +
      '<h3>6. Forma «te»: a mais útil</h3>' +
      '<p>Serve para pedir, ligar frases e formar o presente contínuo.</p>' +
      idTabelaLivre(['Terminação (dicionário)', '→ forma te', 'Exemplo'], [
        ['<span lang="ja">う, つ, る</span>', '<span lang="ja">って</span>', '<span lang="ja">かう → かって</span>, <span lang="ja">まつ → まって</span>'],
        ['<span lang="ja">む, ぶ, ぬ</span>', '<span lang="ja">んで</span>', '<span lang="ja">のむ → のんで</span>'],
        ['<span lang="ja">く</span>', '<span lang="ja">いて</span>', '<span lang="ja">かく → かいて</span> (exceção: いく → いって)'],
        ['<span lang="ja">ぐ</span>', '<span lang="ja">いで</span>', '<span lang="ja">およぐ → およいで</span>'],
        ['<span lang="ja">す</span>', '<span lang="ja">して</span>', '<span lang="ja">はなす → はなして</span>'],
        ['grupo 2', 'tira <span lang="ja">る</span> + <span lang="ja">て</span>', '<span lang="ja">たべる → たべて</span>'],
        ['grupo 3', '—', '<span lang="ja">する → して</span>, <span lang="ja">くる → きて</span>']
      ]) +
      '<ul><li><strong>~てください</strong> (-te kudasai): por favor faça. <em>Tasukete kudasai</em> = ajude-me, por favor.</li>' +
      '<li><strong>~ています</strong> (-te imasu): estar a fazer. <em>Tabete imasu</em> = estou a comer.</li>' +
      '<li><strong>~てもいいですか</strong>: posso? <em>Haitte mo ii desu ka?</em> = posso entrar?</li></ul>' +
      '<h3>7. Querer e poder</h3>' +
      '<ul><li><strong>~たい</strong> (-tai): querer fazer. <span lang="ja">たべたいです</span> (tabetai desu) = quero comer.</li>' +
      '<li><strong>Querer algo</strong>: <span lang="ja">ほしい</span> (hoshii): <em>Mizu ga hoshii desu.</em> Quero água.</li>' +
      '<li><strong>Poder</strong>: <span lang="ja">できます</span> (dekimasu). <em>Eigo ga dekimasu</em> = sei falar inglês.</li></ul>' +
      '<h3>8. Existir: aru e iru</h3>' +
      '<ul><li><span lang="ja">あります</span> (arimasu): coisas inanimadas. <em>Mizu ga arimasu.</em> Há água.</li>' +
      '<li><span lang="ja">います</span> (imasu): pessoas e animais. <em>Inu ga imasu.</em> Há um cão.</li>' +
      '<li>Lugar: <em>Eki wa doko desu ka?</em> / <em>Toire wa asoko ni arimasu.</em></li></ul>' +
      '<h3>9. Adjetivos</h3>' +
      '<ul><li><strong>Adjetivos em -i</strong> (<span lang="ja">おおきい</span>): vêm antes do nome sem mudar. Negativo: troca «i» por <em>-kunai</em> (<em>ōkikunai</em>). Passado: <em>-katta</em> (<em>ōkikatta</em>).</li>' +
      '<li><strong>Adjetivos em -na</strong> (<span lang="ja">きれい</span>, <span lang="ja">あんぜん</span>): levam <span lang="ja">な</span> antes do nome: <span lang="ja">あんぜんな みち</span> (caminho seguro). Negativo: <em>anzen dewa arimasen</em>.</li>' +
      '<li>«Muito»: <span lang="ja">とても</span> (totemo). «Pouco»: <span lang="ja">すこし</span> (sukoshi).</li></ul>' +
      '<h3>10. Demonstrativos</h3>' +
      idTabelaLivre(['Perto de mim', 'Perto de ti', 'Longe', 'Qual?'], [['<span lang="ja">これ</span> kore (isto)', '<span lang="ja">それ</span> sore', '<span lang="ja">あれ</span> are', '<span lang="ja">どれ</span> dore'], ['<span lang="ja">この</span> kono + nome', '<span lang="ja">その</span> sono', '<span lang="ja">あの</span> ano', '<span lang="ja">どの</span> dono'], ['<span lang="ja">ここ</span> koko (aqui)', '<span lang="ja">そこ</span> soko', '<span lang="ja">あそこ</span> asoko (ali)', '<span lang="ja">どこ</span> doko (onde)']]) +
      '<h3>11. Palavras interrogativas</h3>' +
      idTabelaLivre(['Palavra', 'Sentido'], [['<span lang="ja">なに / なん</span> nani / nan', 'o quê'], ['<span lang="ja">だれ</span> dare', 'quem'], ['<span lang="ja">いつ</span> itsu', 'quando'], ['<span lang="ja">どこ</span> doko', 'onde'], ['<span lang="ja">なぜ / どうして</span>', 'porquê'], ['<span lang="ja">どう</span> dō', 'como'], ['<span lang="ja">いくら</span> ikura', 'quanto custa'], ['<span lang="ja">いくつ</span> ikutsu', 'quantos']]) +
      '<h3>12. Contadores</h3>' +
      '<p>Em japonês conta-se com «contadores» que mudam com o tipo de coisa.</p>' +
      idTabelaLivre(['Para contar', 'Contador', 'Exemplo'], [['objetos em geral', '<span lang="ja">ひとつ, ふたつ, みっつ…</span> (1, 2, 3…)', '<span lang="ja">みっつ</span> mittsu = 3 coisas'], ['pessoas', '<span lang="ja">ひとり, ふたり, さんにん</span>', '<span lang="ja">ふたり</span> futari = 2 pessoas'], ['coisas finas e planas', '<span lang="ja">いちまい</span> ichimai', 'um papel, um bilhete'], ['bebidas em copo', '<span lang="ja">いっぱい</span> ippai', 'um copo'], ['horas', '<span lang="ja">いちじ, にじ, さんじ</span>', 'sanji = 3 horas']]) +
      '<h3>13. Cortesia e nomes</h3>' +
      '<ul><li>A forma <strong>-masu</strong> é a segura para estrangeiros. A forma de dicionário (<em>taberu</em>) é informal, entre amigos.</li>' +
      '<li>Acrescenta-se <strong>-san</strong> aos nomes dos outros, nunca ao seu: <em>Tanaka-san</em>. Diz-se primeiro o apelido.</li>' +
      '<li>Família: para a sua própria usa-se <em>chichi</em>, <em>haha</em>; para a dos outros, <em>otōsan</em>, <em>okāsan</em>.</li>' +
      '<li>Cumprimentos têm fórmulas fixas: <em>itadakimasu</em> antes de comer, <em>gochisōsama deshita</em> depois.</li></ul>' +
      '<h3>14. Armadilhas comuns</h3>' +
      '<ul><li>O sujeito costuma omitir-se quando é claro: <em>Tabemasu</em> pode ser «como», «come», «comemos».</li>' +
      '<li>«Hai» não é sempre «sim»: pode ser «estou a ouvir». Um «sim» educado nem sempre é concordância.</li>' +
      '<li><em>Sumimasen</em> serve para «desculpe», «com licença» e «obrigado» (por incomodar).</li></ul>',
    verbosIntro: '<p class="lede">O verbo japonês não muda com a pessoa. Aprenda estas formas e consegue falar de tudo: dicionário, polido, negativo, passado e «te».</p>' +
      '<p class="note">Todas as formas vêm em hiragana. «Grupo» indica o padrão de conjugação (ver Gramática).</p>',
    verbos: [
      { inf: '<span lang="ja">です</span> (desu)', pt: 'ser, estar', nota: 'Cópula. Não tem forma «te» nem se usa como verbo normal.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['afirmativo', '<span lang="ja">です</span>', 'desu'], ['negativo', '<span lang="ja">ではありません</span>', 'dewa arimasen'], ['passado', '<span lang="ja">でした</span>', 'deshita'], ['passado neg.', '<span lang="ja">ではありませんでした</span>', 'dewa arimasen deshita']] },
      { inf: '<span lang="ja">いく</span> (iku)', pt: 'ir (grupo 1)', nota: 'Exceção na forma «te»: iku → itte.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'いく', 'iku'], ['polido', 'いきます', 'ikimasu'], ['negativo', 'いきません', 'ikimasen'], ['passado', 'いきました', 'ikimashita'], ['forma te', 'いって', 'itte']] },
      { inf: '<span lang="ja">くる</span> (kuru)', pt: 'vir (grupo 3)', nota: 'Irregular.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'くる', 'kuru'], ['polido', 'きます', 'kimasu'], ['negativo', 'きません', 'kimasen'], ['passado', 'きました', 'kimashita'], ['forma te', 'きて', 'kite']] },
      { inf: '<span lang="ja">する</span> (suru)', pt: 'fazer (grupo 3)', nota: 'Irregular. Forma muitos verbos: <span lang="ja">べんきょうする</span> estudar, <span lang="ja">りょうりする</span> cozinhar.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'する', 'suru'], ['polido', 'します', 'shimasu'], ['negativo', 'しません', 'shimasen'], ['passado', 'しました', 'shimashita'], ['forma te', 'して', 'shite']] },
      { inf: '<span lang="ja">たべる</span> (taberu)', pt: 'comer (grupo 2)', nota: 'Modelo dos verbos em -eru / -iru.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'たべる', 'taberu'], ['polido', 'たべます', 'tabemasu'], ['negativo', 'たべません', 'tabemasen'], ['passado', 'たべました', 'tabemashita'], ['forma te', 'たべて', 'tabete']] },
      { inf: '<span lang="ja">のむ</span> (nomu)', pt: 'beber (grupo 1)', nota: 'Modelo dos verbos em -mu, -bu, -nu.', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'のむ', 'nomu'], ['polido', 'のみます', 'nomimasu'], ['negativo', 'のみません', 'nomimasen'], ['passado', 'のみました', 'nomimashita'], ['forma te', 'のんで', 'nonde']] },
      { inf: '<span lang="ja">みる</span> (miru)', pt: 'ver (grupo 2)', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'みる', 'miru'], ['polido', 'みます', 'mimasu'], ['negativo', 'みません', 'mimasen'], ['passado', 'みました', 'mimashita'], ['forma te', 'みて', 'mite']] },
      { inf: '<span lang="ja">かう</span> (kau)', pt: 'comprar (grupo 1)', nota: 'Modelo dos verbos em -u, -tsu, -ru (forma te em -tte).', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'かう', 'kau'], ['polido', 'かいます', 'kaimasu'], ['negativo', 'かいません', 'kaimasen'], ['passado', 'かいました', 'kaimashita'], ['forma te', 'かって', 'katte']] },
      { inf: '<span lang="ja">はなす</span> (hanasu)', pt: 'falar (grupo 1)', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'はなす', 'hanasu'], ['polido', 'はなします', 'hanashimasu'], ['negativo', 'はなしません', 'hanashimasen'], ['passado', 'はなしました', 'hanashimashita'], ['forma te', 'はなして', 'hanashite']] },
      { inf: '<span lang="ja">ある</span> (aru) / <span lang="ja">いる</span> (iru)', pt: 'haver, estar, existir', nota: '«Aru» para coisas, «iru» para seres vivos.', cab: ['Forma', 'aru (coisas)', 'iru (seres vivos)'], linhas: [['polido', 'あります', 'います'], ['negativo', 'ありません', 'いません'], ['passado', 'ありました', 'いました'], ['forma te', 'あって', 'いて']] },
      { inf: '<span lang="ja">まつ</span> (matsu)', pt: 'esperar (grupo 1)', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'まつ', 'matsu'], ['polido', 'まちます', 'machimasu'], ['negativo', 'まちません', 'machimasen'], ['passado', 'まちました', 'machimashita'], ['forma te', 'まって', 'matte']] },
      { inf: '<span lang="ja">ねる</span> (neru)', pt: 'dormir, deitar-se (grupo 2)', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'ねる', 'neru'], ['polido', 'ねます', 'nemasu'], ['negativo', 'ねません', 'nemasen'], ['passado', 'ねました', 'nemashita'], ['forma te', 'ねて', 'nete']] },
      { inf: '<span lang="ja">はたらく</span> (hataraku)', pt: 'trabalhar (grupo 1)', cab: ['Forma', 'Japonês', 'Romaji'], linhas: [['dicionário', 'はたらく', 'hataraku'], ['polido', 'はたらきます', 'hatarakimasu'], ['negativo', 'はたらきません', 'hatarakimasen'], ['passado', 'はたらきました', 'hatarakimashita'], ['forma te', 'はたらいて', 'hataraite']] }
    ],
    vocab: {
      cumprimentos: ['こんにちは|konnichiwa', 'おはようございます|ohayō gozaimasu', 'こんにちは|konnichiwa', 'こんばんは|konbanwa', 'さようなら|sayōnara', 'では、また|de wa, mata', 'おねがいします|onegai shimasu', 'ありがとうございます|arigatō gozaimasu', 'どういたしまして|dō itashimashite', 'すみません|sumimasen', 'しつれいします|shitsurei shimasu', 'はい|hai', 'いいえ|iie', 'はじめまして|hajimemashite', 'おげんきですか|o-genki desu ka', 'げんきです|genki desu'],
      numeros: ['ゼロ|zero', 'いち|ichi', 'に|ni', 'さん|san', 'よん|yon (ou shi)', 'ご|go', 'ろく|roku', 'なな|nana (ou shichi)', 'はち|hachi', 'きゅう|kyū', 'じゅう|jū', 'にじゅう|nijū', 'ごじゅう|gojū', 'ひゃく|hyaku', 'せん|sen'],
      tempo: ['きょう|kyō', 'あした|ashita', 'きのう|kinō', 'いま|ima', 'あとで|ato de', 'あさ|asa', 'よる|yoru', 'ひ|hi', 'しゅう|shū', 'つき|tsuki', 'とし|toshi', 'じかん|jikan', 'げつようび|getsuyōbi', 'かようび|kayōbi', 'すいようび|suiyōbi', 'もくようび|mokuyōbi', 'きんようび|kin\'yōbi', 'どようび|doyōbi', 'にちようび|nichiyōbi'],
      pessoas: ['わたし|watashi', 'あなた|anata', 'かれ|kare', 'かのじょ|kanojo', 'わたしたち|watashitachi', 'かれら|karera', 'おとこのひと|otoko no hito', 'おんなのひと|onna no hito', 'こども|kodomo', 'ともだち|tomodachi', 'ちち|chichi', 'はは|haha', 'あに|ani (mais velho)', 'あね|ane (mais velha)', 'むすこ|musuko', 'むすめ|musume'],
      comida: ['たべもの|tabemono', 'パン|pan', 'ごはん|gohan', 'にく|niku', 'さかな|sakana', 'たまご|tamago', 'くだもの|kudamono', 'やさい|yasai', 'しお|shio', 'さとう|satō', 'ぎゅうにゅう|gyūnyū', 'チーズ|chīzu', 'じゃがいも|jagaimo', 'まめ|mame', 'スープ|sūpu', 'なま|nama', 'ゆでた|yudeta', 'くさった|kusatta', 'りょうりする|ryōri suru', 'おなかがすいた|onaka ga suita'],
      agua: ['みず|mizu', 'のめるみず|nomeru mizu', 'ふっとうしたみず|futtō shita mizu', 'きたないみず|kitanai mizu', 'のどがかわいた|nodo ga kawaita', 'コーヒー|kōhī', 'おちゃ|ocha', 'ビール|bīru', 'ワイン|wain', 'コップ|koppu', 'びん|bin', 'いど|ido', 'かわ|kawa'],
      saude: ['あたま|atama', 'め|me', 'くち|kuchi', 'て|te', 'うで|ude', 'あし|ashi (perna)', 'あし|ashi (pé)', 'おなか|onaka', 'せなか|senaka', 'しんぞう|shinzō', 'ち|chi', 'いたみ|itami', 'ねつ|netsu', 'きず|kizu', 'いしゃ|isha', 'びょういん|byōin', 'やっきょく|yakkyoku', 'くすり|kusuri', 'びょうき|byōki', 'けが|kega', 'アレルギー|arerugī'],
      direcoes: ['ひだり|hidari', 'みぎ|migi', 'まっすぐ|massugu', 'ちかい|chikai', 'とおい|tōi', 'ここ|koko', 'あそこ|asoko', 'きた|kita', 'みなみ|minami', 'ひがし|higashi', 'にし|nishi', 'みち|michi', 'どうろ|dōro', 'いえ|ie', 'まち|machi', 'むら|mura', 'はし|hashi', 'えき|eki', 'ちず|chizu'],
      casa: ['ドア|doa', 'まど|mado', 'ベッド|beddo', 'テーブル|tēburu', 'いす|isu', 'ナイフ|naifu', 'ロープ|rōpu', 'ひ|hi', 'あかり|akari', 'もうふ|mōfu', 'リュック|ryukku', 'かいちゅうでんとう|kaichū dentō', 'でんわ|denwa', 'ラジオ|rajio', 'でんち|denchi', 'どうぐ|dōgu'],
      natureza: ['たいよう|taiyō', 'つき|tsuki', 'ほし|hoshi', 'あめ|ame', 'かぜ|kaze', 'ゆき|yuki', 'さむい|samui', 'あつい|atsui', 'くも|kumo', 'あらし|arashi', 'やま|yama', 'もり|mori', 'うみ|umi', 'みずうみ|mizūmi', 'き|ki', 'どうぶつ|dōbutsu', 'いぬ|inu', 'いし|ishi'],
      adjetivos: ['おおきい|ōkii', 'ちいさい|chiisai', 'いい|ii', 'わるい|warui', 'あたらしい|atarashii', 'ふるい|furui', 'あつい|atsui', 'はやい|hayai', 'おそい|osoi', 'あぶない|abunai', 'あんぜん|anzen', 'いっぱい|ippai', 'からっぽ|karappo', 'あかい|akai', 'あおい|aoi', 'みどり|midori', 'きいろい|kiiroi', 'しろい|shiroi', 'くろい|kuroi'],
      verbos: ['いく|iku', 'くる|kuru', 'みる|miru', 'きく|kiku', 'はなす|hanasu', 'たべる|taberu', 'のむ|nomu', 'ねる|neru', 'あるく|aruku', 'はしる|hashiru', 'まつ|matsu', 'かう|kau', 'はらう|harau', 'てつだう|tetsudau', 'ひつよう|hitsuyō', 'ほしい|hoshii', 'しる|shiru', 'わかる|wakaru', 'さがす|sagasu', 'みつける|mitsukeru', 'あける|akeru', 'しめる|shimeru', 'あげる|ageru', 'もっていく|motte iku']
    },
    frases: {
      conversa: ['ポルトガルごをはなせますか|Porutogarugo o hanasemasu ka', 'えいごをはなせますか|eigo o hanasemasu ka', 'わかりません|wakarimasen', 'もういちどおねがいします|mō ichido onegai shimasu', 'ゆっくりおねがいします|yukkuri onegai shimasu', 'これはなんといいますか|kore wa nan to iimasu ka', 'わたしのなまえは…です|watashi no namae wa … desu', 'ポルトガルからきました|Porutogaru kara kimashita', 'トイレはどこですか|toire wa doko desu ka', 'いくらですか|ikura desu ka', 'わかります|wakarimasu', 'しりません|shirimasen', 'たすけてください|tasukete kudasai', 'たすけてくれてありがとうございます|tasukete kurete arigatō gozaimasu', 'だいじょうぶです|daijōbu desu'],
      emergencia: ['たすけて！|tasukete', 'きゅうきゅうしゃをよんでください|kyūkyūsha o yonde kudasai', 'いしゃがひつようです|isha ga hitsuyō desu', 'けがをしています|kega o shite imasu', 'まいごです|maigo desu', 'かじです！|kaji desu', 'あぶない！|abunai', 'いきができません|iki ga dekimasen', 'ここがいたいです|koko ga itai desu', '…アレルギーです|… arerugī desu', 'みずがほしいです|mizu ga hoshii desu', 'びょういんはどこですか|byōin wa doko desu ka', 'けいさつをよんでください|keisatsu o yonde kudasai', 'ぬすまれました|nusumaremashita', 'さむいです|samui desu', 'びょうきです|byōki desu'],
      viagem: ['えきはどこですか|eki wa doko desu ka', '…までのきっぷをください|… made no kippu o kudasai', 'なんじにでますか|nanji ni demasu ka', 'どこでねられますか|doko de neraremasu ka', 'あいているへやはありますか|aite iru heya wa arimasu ka', 'いっぱくいくらですか|ippaku ikura desu ka', '…までつれていってくれますか|… made tsurete itte kuremasu ka', '…をさがしています|… o sagashite imasu', 'とおいですか|tōi desu ka', 'ひだりにまがってください|hidari ni magatte kudasai', 'まっすぐいってください|massugu itte kudasai', 'ここでとめてください|koko de tomete kudasai', 'ちずはありますか|chizu wa arimasu ka', 'けいたいがつながりません|keitai ga tsunagarimasen'],
      comer: ['おなかがすきました|onaka ga sukimashita', 'のどがかわきました|nodo ga kawakimashita', 'ふたりのせきをおねがいします|futari no seki o onegai shimasu', 'おかんじょうをおねがいします|okanjō o onegai shimasu', 'にくはたべません|niku wa tabemasen', 'しおなしでおねがいします|shio nashi de onegai shimasu', 'このみずはのめますか|kono mizu wa nomemasu ka', 'とてもおいしいです|totemo oishii desu', 'いくらですか|ikura desu ka', 'たかいです|takai desu', 'もっとやすいのはありますか|motto yasui no wa arimasu ka', 'げんきんでいいですか|genkin de ii desu ka', '…をかいたいです|… o kaitai desu', 'パンはありますか|pan wa arimasu ka']
    },
    notaVocab: { numeros: 'Os números 4 e 7 têm duas leituras (yon/shi, nana/shichi). «Shi» também soa como «morte», por isso evita-se em alguns contextos. 11 = jūichi, 12 = jūni, 21 = nijūichi.', pessoas: 'Para a família de outras pessoas usam-se outras palavras: otōsan (pai), okāsan (mãe), onīsan (irmão mais velho), onēsan (irmã mais velha).', tempo: 'Os dias da semana vêm dos astros: lua (getsu), fogo (ka), água (sui), madeira (moku), ouro (kin), terra (do), sol (nichi).' }
  });
})();
