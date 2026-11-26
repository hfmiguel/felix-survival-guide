/* Idiomas: temas extra de vocabulário e frases, para os 4 idiomas.
   Carrega depois de idiomas.js e antes de idioma-*.js. Acrescenta temas às listas em português e guarda as
   traduções em IDI_MAIS, que idiomaRegistar junta ao idioma. Cada lista tem de ter o mesmo número de itens que a de português. */
var IDI_MAIS = { en: { vocab: {}, frases: {} }, es: { vocab: {}, frases: {} }, ja: { vocab: {}, frases: {} }, zh: { vocab: {}, frases: {} } };

function idiomaMais(tipo, id, titulo, pt, tr) {
  (tipo === 'vocab' ? IDI_VOCAB_PT : IDI_FRASES_PT)[id] = [titulo, pt];
  ['en', 'es', 'ja', 'zh'].forEach(function (l) {
    var lst = tr[l] || [];
    if (lst.length !== pt.length && window.console) console.warn('idiomas-mais: ' + id + ' ' + l + ' ' + lst.length + '≠' + pt.length);
    IDI_MAIS[l][tipo][id] = lst;
  });
}

/* ---------- Vocabulário ---------- */

idiomaMais('vocab', 'verbos2', 'Mais verbos', ['fazer', 'ter', 'dizer', 'pensar', 'gostar', 'viver', 'trabalhar', 'aprender', 'ensinar', 'escrever', 'ler', 'chegar', 'ficar', 'esquecer', 'lembrar', 'sair'], {
  en: ['to do|tu dú', 'to have|tu hév', 'to say|tu sêi', 'to think|tu thínk', 'to like|tu láik', 'to live|tu lív', 'to work|tu uârk', 'to learn|tu lârn', 'to teach|tu tích', 'to write|tu ráit', 'to read|tu rid', 'to arrive|tu aráiv', 'to stay|tu stêi', 'to forget|tu forguét', 'to remember|tu rimêmber', 'to leave|tu lív'],
  es: ['hacer|athêr', 'tener|tenêr', 'decir|dethír', 'pensar|pensár', 'gustar|gustár', 'vivir|bibír', 'trabajar|trabahár', 'aprender|aprendêr', 'enseñar|ensenhár', 'escribir|escribír', 'leer|leêr', 'llegar|yegár', 'quedarse|quedárse', 'olvidar|olbidár', 'recordar|recordár', 'salir|salír'],
  ja: ['する|suru', 'もつ|motsu', 'いう|iu', 'おもう|omou', 'すき|suki', 'すむ|sumu', 'はたらく|hataraku', 'ならう|narau', 'おしえる|oshieru', 'かく|kaku', 'よむ|yomu', 'つく|tsuku', 'いる|iru', 'わすれる|wasureru', 'おぼえている|oboete iru', 'でる|deru'],
  zh: ['做|zuò', '有|yǒu', '告诉|gàosu', '想|xiǎng', '喜欢|xǐhuan', '住|zhù', '工作|gōngzuò', '学|xué', '教|jiāo', '写|xiě', '读|dú', '到达|dàodá', '留|liú', '忘记|wàngjì', '记得|jìde', '离开|líkāi']
});

idiomaMais('vocab', 'verbos3', 'Verbos de sobrevivência', ['cortar', 'queimar', 'acender', 'apagar', 'subir', 'descer', 'carregar', 'esconder', 'caçar', 'pescar', 'construir', 'limpar', 'lavar', 'ferver', 'guardar', 'cair'], {
  en: ['to cut|tu cât', 'to burn|tu bârn', 'to light|tu láit', 'to put out|tu put áut', 'to climb|tu cláim', 'to go down|tu gôu dáun', 'to carry|tu quéri', 'to hide|tu háid', 'to hunt|tu hânt', 'to fish|tu fích', 'to build|tu bíld', 'to clean|tu clín', 'to wash|tu uóch', 'to boil|tu bóil', 'to keep|tu quíp', 'to fall|tu fól'],
  es: ['cortar|cortár', 'quemar|quemár', 'encender|enthendêr', 'apagar|apagár', 'subir|subír', 'bajar|bahár', 'cargar|cargár', 'esconder|escondêr', 'cazar|cathár', 'pescar|pescár', 'construir|construír', 'limpiar|limpiár', 'lavar|labár', 'hervir|erbír', 'guardar|guardár', 'caer|caêr'],
  ja: ['きる|kiru', 'もやす|moyasu', 'つける|tsukeru', 'けす|kesu', 'のぼる|noboru', 'おりる|oriru', 'はこぶ|hakobu', 'かくす|kakusu', 'かりをする|kari o suru', 'つりをする|tsuri o suru', 'たてる|tateru', 'きれいにする|kirei ni suru', 'あらう|arau', 'わかす|wakasu', 'とっておく|totte oku', 'おちる|ochiru'],
  zh: ['切|qiē', '烧|shāo', '点燃|diǎnrán', '熄灭|xīmiè', '爬|pá', '下去|xiàqù', '搬|bān', '藏|cáng', '打猎|dǎliè', '钓鱼|diàoyú', '建|jiàn', '打扫|dǎsǎo', '洗|xǐ', '煮沸|zhǔfèi', '保存|bǎocún', '掉|diào']
});

idiomaMais('vocab', 'sentimentos', 'Sentimentos e estados', ['feliz', 'triste', 'zangado', 'com medo', 'cansado', 'com frio', 'com calor', 'com sono', 'preocupado', 'calmo', 'nervoso', 'sozinho', 'confuso', 'forte', 'fraco', 'orgulhoso'], {
  en: ['happy|hépi', 'sad|séd', 'angry|éngri', 'scared|scêrd', 'tired|táiard', 'cold|côuld', 'hot|hót', 'sleepy|slípi', 'worried|uârid', 'calm|cám', 'nervous|nârvas', 'alone|alôun', 'confused|confiúzd', 'strong|stróng', 'weak|uík', 'proud|práud'],
  es: ['feliz|felíth', 'triste|tríste', 'enfadado|enfadádo', 'asustado|asustádo', 'cansado|cansádo', 'con frío|con fríio', 'con calor|con calôr', 'con sueño|con suênho', 'preocupado|preocupádo', 'tranquilo|tranquílo', 'nervioso|nerbiôso', 'solo|sôlo', 'confundido|confundído', 'fuerte|fuêrte', 'débil|débil', 'orgulloso|orguyôso'],
  ja: ['うれしい|ureshii', 'かなしい|kanashii', 'おこっている|okotte iru', 'こわい|kowai', 'つかれた|tsukareta', 'さむい|samui', 'あつい|atsui', 'ねむい|nemui', 'しんぱい|shinpai', 'おちついている|ochitsuite iru', 'きんちょう|kinchō', 'ひとり|hitori', 'こんらん|konran', 'つよい|tsuyoi', 'よわい|yowai', 'ほこらしい|hokorashii'],
  zh: ['高兴|gāoxìng', '难过|nánguò', '生气|shēngqì', '害怕|hàipà', '累|lèi', '冷|lěng', '热|rè', '困|kùn', '担心|dānxīn', '平静|píngjìng', '紧张|jǐnzhāng', '孤单|gūdān', '困惑|kùnhuò', '强壮|qiángzhuàng', '虚弱|xūruò', '骄傲|jiāo’ào']
});

idiomaMais('vocab', 'animais', 'Animais', ['cavalo', 'vaca', 'porco', 'galinha', 'ovelha', 'cabra', 'pássaro', 'lobo', 'urso', 'cobra', 'aranha', 'abelha', 'mosquito', 'rato', 'raposa', 'veado'], {
  en: ['horse|hórs', 'cow|cáu', 'pig|pig', 'chicken|tchíquin', 'sheep|chíp', 'goat|gôut', 'bird|bârd', 'wolf|uúlf', 'bear|béar', 'snake|snêik', 'spider|spáider', 'bee|bí', 'mosquito|moskítou', 'mouse|máus', 'fox|fóks', 'deer|díer'],
  es: ['caballo|cabáyo', 'vaca|báca', 'cerdo|thêrdo', 'gallina|gayína', 'oveja|obêha', 'cabra|cábra', 'pájaro|páharo', 'lobo|lôbo', 'oso|ôso', 'serpiente|serpiênte', 'araña|aránha', 'abeja|abêha', 'mosquito|mosquíto', 'ratón|rratón', 'zorro|thôrro', 'ciervo|thiêrbo'],
  ja: ['うま|uma', 'うし|ushi', 'ぶた|buta', 'にわとり|niwatori', 'ひつじ|hitsuji', 'やぎ|yagi', 'とり|tori', 'おおかみ|ōkami', 'くま|kuma', 'へび|hebi', 'くも|kumo', 'みつばち|mitsubachi', 'か|ka', 'ねずみ|nezumi', 'きつね|kitsune', 'しか|shika'],
  zh: ['马|mǎ', '牛|niú', '猪|zhū', '鸡|jī', '羊|yáng', '山羊|shānyáng', '鸟|niǎo', '狼|láng', '熊|xióng', '蛇|shé', '蜘蛛|zhīzhū', '蜜蜂|mìfēng', '蚊子|wénzi', '老鼠|lǎoshǔ', '狐狸|húli', '鹿|lù']
});

idiomaMais('vocab', 'roupa', 'Roupa e equipamento', ['camisa', 'calças', 'casaco', 'sapatos', 'botas', 'chapéu', 'luvas', 'meias', 'cinto', 'óculos', 'impermeável', 'roupa interior', 'tenda', 'saco-cama', 'bússola', 'fósforos'], {
  en: ['shirt|chârt', 'trousers|tráuzers', 'jacket|djékit', 'shoes|chúz', 'boots|búts', 'hat|hét', 'gloves|glávz', 'socks|sóks', 'belt|bélt', 'glasses|glássis', 'raincoat|rêincout', 'underwear|ânderuér', 'tent|tént', 'sleeping bag|slípin bég', 'compass|cômpas', 'matches|métchiz'],
  es: ['camisa|camísa', 'pantalones|pantalônes', 'chaqueta|tchaquêta', 'zapatos|thapátos', 'botas|bôtas', 'sombrero|sombrêro', 'guantes|guántes', 'calcetines|calthetínes', 'cinturón|thinturón', 'gafas|gáfas', 'impermeable|impermeáble', 'ropa interior|rrôpa interiôr', 'tienda de campaña|tiênda de campánha', 'saco de dormir|sáco de dormír', 'brújula|brúhula', 'cerillas|theríyas'],
  ja: ['シャツ|shatsu', 'ズボン|zubon', 'ジャケット|jaketto', 'くつ|kutsu', 'ブーツ|būtsu', 'ぼうし|bōshi', 'てぶくろ|tebukuro', 'くつした|kutsushita', 'ベルト|beruto', 'めがね|megane', 'レインコート|reinkōto', 'したぎ|shitagi', 'テント|tento', 'ねぶくろ|nebukuro', 'コンパス|konpasu', 'マッチ|matchi'],
  zh: ['衬衫|chènshān', '裤子|kùzi', '外套|wàitào', '鞋|xié', '靴子|xuēzi', '帽子|màozi', '手套|shǒutào', '袜子|wàzi', '腰带|yāodài', '眼镜|yǎnjìng', '雨衣|yǔyī', '内衣|nèiyī', '帐篷|zhàngpeng', '睡袋|shuìdài', '指南针|zhǐnánzhēn', '火柴|huǒchái']
});

idiomaMais('vocab', 'compras', 'Dinheiro e compras', ['dinheiro', 'preço', 'barato', 'caro', 'loja', 'mercado', 'padaria', 'banco', 'troco', 'cartão', 'saco', 'quilo', 'litro', 'metro', 'desconto', 'recibo'], {
  en: ['money|máni', 'price|prâis', 'cheap|tchíp', 'expensive|ikspénsiv', 'shop|chóp', 'market|márquit', 'bakery|bêiqueri', 'bank|bénk', 'change|tchêindj', 'card|kárd', 'bag|bég', 'kilo|quílou', 'litre|lítre', 'metre|mítre', 'discount|dískaunt', 'receipt|rissít'],
  es: ['dinero|dinêro', 'precio|prêthio', 'barato|baráto', 'caro|cáro', 'tienda|tiênda', 'mercado|mercádo', 'panadería|panadería', 'banco|bánco', 'cambio|cámbio', 'tarjeta|tarhêta', 'bolsa|bôlsa', 'kilo|quílo', 'litro|lítro', 'metro|mêtro', 'descuento|descuênto', 'recibo|rrethíbo'],
  ja: ['おかね|okane', 'ねだん|nedan', 'やすい|yasui', 'たかい|takai', 'みせ|mise', 'いちば|ichiba', 'パンや|pan-ya', 'ぎんこう|ginkō', 'おつり|otsuri', 'カード|kādo', 'ふくろ|fukuro', 'キロ|kiro', 'リットル|rittoru', 'メートル|mētoru', 'わりびき|waribiki', 'レシート|reshīto'],
  zh: ['钱|qián', '价格|jiàgé', '便宜|piányi', '贵|guì', '商店|shāngdiàn', '市场|shìchǎng', '面包店|miànbāodiàn', '银行|yínháng', '零钱|língqián', '卡|kǎ', '袋子|dàizi', '公斤|gōngjīn', '升|shēng', '米|mǐ', '折扣|zhékòu', '收据|shōujù']
});

idiomaMais('vocab', 'calendario', 'Meses e estações', ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro', 'primavera', 'verão', 'outono', 'inverno'], {
  en: ['January|djénuéri', 'February|fébruéri', 'March|mártch', 'April|êipril', 'May|mêi', 'June|djún', 'July|djulái', 'August|ógast', 'September|septêmber', 'October|octôuber', 'November|novêmber', 'December|dissêmber', 'spring|sprín', 'summer|sâmer', 'autumn|ótam', 'winter|uínter'],
  es: ['enero|enêro', 'febrero|febrêro', 'marzo|mártho', 'abril|abríl', 'mayo|máio', 'junio|húnio', 'julio|húlio', 'agosto|agôsto', 'septiembre|septiêmbre', 'octubre|octúbre', 'noviembre|nobiêmbre', 'diciembre|dithiêmbre', 'primavera|primabêra', 'verano|beráno', 'otoño|otónho', 'invierno|imbiêrno'],
  ja: ['いちがつ|ichigatsu', 'にがつ|nigatsu', 'さんがつ|sangatsu', 'しがつ|shigatsu', 'ごがつ|gogatsu', 'ろくがつ|rokugatsu', 'しちがつ|shichigatsu', 'はちがつ|hachigatsu', 'くがつ|kugatsu', 'じゅうがつ|jūgatsu', 'じゅういちがつ|jūichigatsu', 'じゅうにがつ|jūnigatsu', 'はる|haru', 'なつ|natsu', 'あき|aki', 'ふゆ|fuyu'],
  zh: ['一月|yīyuè', '二月|èryuè', '三月|sānyuè', '四月|sìyuè', '五月|wǔyuè', '六月|liùyuè', '七月|qīyuè', '八月|bāyuè', '九月|jiǔyuè', '十月|shíyuè', '十一月|shíyīyuè', '十二月|shí’èryuè', '春天|chūntiān', '夏天|xiàtiān', '秋天|qiūtiān', '冬天|dōngtiān']
});

idiomaMais('vocab', 'numeros2', 'Mais números e quantidades', ['onze', 'doze', 'quinze', 'trinta', 'quarenta', 'sessenta', 'setenta', 'oitenta', 'noventa', 'duzentos', 'primeiro', 'segundo (2.º)', 'metade', 'muito', 'pouco', 'todos'], {
  en: ['eleven|ilévn', 'twelve|tuélv', 'fifteen|fiftín', 'thirty|târti', 'forty|fórti', 'sixty|síksti', 'seventy|sévnti', 'eighty|êiti', 'ninety|náinti', 'two hundred|tu hândred', 'first|fârst', 'second|sécand', 'half|háf', 'a lot|a lót', 'a little|a lítl', 'all|ól'],
  es: ['once|ônthe', 'doce|dôthe', 'quince|quínthe', 'treinta|trêinta', 'cuarenta|cuarênta', 'sesenta|sesênta', 'setenta|setênta', 'ochenta|otchênta', 'noventa|nobênta', 'doscientos|dosthiêntos', 'primero|primêro', 'segundo|segúndo', 'mitad|mitád', 'mucho|mútcho', 'poco|pôco', 'todos|tôdos'],
  ja: ['じゅういち|jūichi', 'じゅうに|jūni', 'じゅうご|jūgo', 'さんじゅう|sanjū', 'よんじゅう|yonjū', 'ろくじゅう|rokujū', 'ななじゅう|nanajū', 'はちじゅう|hachijū', 'きゅうじゅう|kyūjū', 'にひゃく|nihyaku', 'いちばん|ichiban', 'にばん|niban', 'はんぶん|hanbun', 'たくさん|takusan', 'すこし|sukoshi', 'ぜんぶ|zenbu'],
  zh: ['十一|shíyī', '十二|shí’èr', '十五|shíwǔ', '三十|sānshí', '四十|sìshí', '六十|liùshí', '七十|qīshí', '八十|bāshí', '九十|jiǔshí', '二百|èrbǎi', '第一|dì yī', '第二|dì èr', '一半|yíbàn', '很多|hěn duō', '一点|yìdiǎn', '全部|quánbù']
});

/* ---------- Frases ---------- */

idiomaMais('frases', 'saude_f', 'Saúde e médico', ['Estou doente.', 'Dói-me a cabeça.', 'Tenho febre.', 'Preciso de um medicamento.', 'Onde fica a farmácia?', 'Chame um médico!', 'Sinto-me tonto.', 'Tenho náuseas.', 'Dói-me muito.', 'Estou a sangrar.', 'Preciso de descansar.', 'Já estou melhor.'], {
  en: ['I’m sick|áim sik', 'I have a headache|ái hév a hédêic', 'I have a fever|ái hév a fíver', 'I need medicine|ái níd médissin', 'Where is the pharmacy?|uér iz dê fármassi', 'Call a doctor!|cól a dóctor', 'I feel dizzy|ái fíl dízi', 'I feel nauseous|ái fíl nóchas', 'It hurts a lot|it hârts a lót', 'I’m bleeding|áim blíding', 'I need to rest|ái níd tu rést', 'I’m better now|áim béter náu'],
  es: ['Estoy enfermo|estôi enfêrmo', 'Me duele la cabeza|me duêle la cabêtha', 'Tengo fiebre|têngo fiêbre', 'Necesito una medicina|nethesíto úna medithína', '¿Dónde está la farmacia?|dónde está la farmáthia', '¡Llame a un médico!|yáme a un mêdico', 'Estoy mareado|estôi marêado', 'Tengo náuseas|têngo náuseas', 'Me duele mucho|me duêle mútcho', 'Estoy sangrando|estôi sangrándo', 'Necesito descansar|nethesíto descansár', 'Ya estoy mejor|ya estôi mehôr'],
  ja: ['びょうきです|byōki desu', 'あたまがいたいです|atama ga itai desu', 'ねつがあります|netsu ga arimasu', 'くすりがひつようです|kusuri ga hitsuyō desu', 'やっきょくはどこですか|yakkyoku wa doko desu ka', 'いしゃをよんでください|isha o yonde kudasai', 'めまいがします|memai ga shimasu', 'はきけがします|hakike ga shimasu', 'とてもいたいです|totemo itai desu', 'ちがでています|chi ga dete imasu', 'やすむひつようがあります|yasumu hitsuyō ga arimasu', 'もうよくなりました|mō yoku narimashita'],
  zh: ['我病了|wǒ bìng le', '我头疼|wǒ tóu téng', '我发烧了|wǒ fāshāo le', '我需要药|wǒ xūyào yào', '药店在哪里？|yàodiàn zài nǎlǐ', '请叫医生！|qǐng jiào yīshēng', '我头晕|wǒ tóuyūn', '我想吐|wǒ xiǎng tù', '很疼|hěn téng', '我在流血|wǒ zài liúxuè', '我需要休息|wǒ xūyào xiūxi', '我好多了|wǒ hǎo duō le']
});

idiomaMais('frases', 'abrigo_f', 'Abrigo e acampar', ['Onde posso acampar?', 'Posso acender uma fogueira?', 'Preciso de um abrigo.', 'Onde há água potável?', 'Está a chover.', 'Estou com frio.', 'Preciso de um cobertor.', 'Onde há lenha?', 'Vamos partir de manhã.', 'Fiquem juntos.', 'Apaguem o fogo.', 'Está a escurecer.'], {
  en: ['Where can I camp?|uér kén ái kémp', 'Can I light a fire?|kén ái láit a fáier', 'I need a shelter|ái níd a chélter', 'Where is there drinking water?|uér iz dér drínquin uóter', 'It’s raining|its rêinin', 'I’m cold|áim côuld', 'I need a blanket|ái níd a blénkit', 'Where is there firewood?|uér iz dér fáieruud', 'We leave in the morning|uí lív in dê mórnin', 'Stay together|stêi tuguéder', 'Put out the fire|put áut dê fáier', 'It’s getting dark|its guétin dárk'],
  es: ['¿Dónde puedo acampar?|dónde puêdo acampár', '¿Puedo encender una hoguera?|puêdo enthendêr úna ogêra', 'Necesito un refugio|nethesíto un refúhio', '¿Dónde hay agua potable?|dónde ái água potáble', 'Está lloviendo|está yobiêndo', 'Tengo frío|têngo fríio', 'Necesito una manta|nethesíto úna mánta', '¿Dónde hay leña?|dónde ái lênha', 'Salimos por la mañana|salímos por la manhána', 'Quedaos juntos|quedáos húntos', 'Apagad el fuego|apagád el fuêgo', 'Está oscureciendo|está oscurethiêndo'],
  ja: ['どこでキャンプできますか|doko de kyanpu dekimasu ka', 'たきびをしてもいいですか|takibi o shite mo ii desu ka', 'ひなんじょがひつようです|hinanjo ga hitsuyō desu', 'のめるみずはどこですか|nomeru mizu wa doko desu ka', 'あめがふっています|ame ga futte imasu', 'さむいです|samui desu', 'もうふがひつようです|mōfu ga hitsuyō desu', 'まきはどこにありますか|maki wa doko ni arimasu ka', 'あさでかけます|asa dekakemasu', 'いっしょにいてください|issho ni ite kudasai', 'ひをけしてください|hi o keshite kudasai', 'くらくなってきました|kuraku natte kimashita'],
  zh: ['我可以在哪里露营？|wǒ kěyǐ zài nǎlǐ lùyíng', '我可以生火吗？|wǒ kěyǐ shēnghuǒ ma', '我需要避难所|wǒ xūyào bìnànsuǒ', '哪里有饮用水？|nǎlǐ yǒu yǐnyòngshuǐ', '在下雨|zài xiàyǔ', '我冷|wǒ lěng', '我需要毯子|wǒ xūyào tǎnzi', '哪里有柴火？|nǎlǐ yǒu cháihuo', '我们早上出发|wǒmen zǎoshang chūfā', '大家待在一起|dàjiā dāizài yìqǐ', '把火熄灭|bǎ huǒ xīmiè', '天快黑了|tiān kuài hēi le']
});

idiomaMais('frases', 'compras_f', 'Dinheiro e preços', ['Quanto custa isto?', 'Posso pagar com cartão?', 'Tem troco?', 'Quero este.', 'Não quero, obrigado.', 'É demasiado caro.', 'Pode fazer desconto?', 'Onde há um banco?', 'Preciso de um recibo.', 'Há uma loja aqui perto?', 'Está aberto?', 'Fico com isto.'], {
  en: ['How much is this?|hau mâtch iz dis', 'Can I pay by card?|kén ái pêi bái kárd', 'Do you have change?|du iú hév tchêindj', 'I want this one|ái uónt dis uân', 'No, thank you|nôu thénk iú', 'It’s too expensive|its tú ikspénsiv', 'Can you give a discount?|kén iú guív a dískaunt', 'Where is a bank?|uér iz a bénk', 'I need a receipt|ái níd a rissít', 'Is there a shop nearby?|iz dér a chóp nírbai', 'Is it open?|iz it ôupen', 'I’ll take this|áil têik dis'],
  es: ['¿Cuánto cuesta esto?|cuánto cuêsta êsto', '¿Puedo pagar con tarjeta?|puêdo pagár con tarhêta', '¿Tiene cambio?|tiêne cámbio', 'Quiero este|quiêro êste', 'No, gracias|no gráthias', 'Es demasiado caro|es demasiádo cáro', '¿Puede hacer un descuento?|puêde athêr un descuênto', '¿Dónde hay un banco?|dónde ái un bánco', 'Necesito un recibo|nethesíto un rrethíbo', '¿Hay una tienda cerca?|ái úna tiênda thêrca', '¿Está abierto?|está abiêrto', 'Me lo quedo|me lo quêdo'],
  ja: ['これはいくらですか|kore wa ikura desu ka', 'カードではらえますか|kādo de haraemasu ka', 'おつりはありますか|otsuri wa arimasu ka', 'これがほしいです|kore ga hoshii desu', 'いいえ、けっこうです|iie, kekkō desu', 'たかすぎます|takasugimasu', 'まけてもらえますか|makete moraemasu ka', 'ぎんこうはどこですか|ginkō wa doko desu ka', 'レシートをください|reshīto o kudasai', 'ちかくにみせはありますか|chikaku ni mise wa arimasu ka', 'あいていますか|aite imasu ka', 'これをください|kore o kudasai'],
  zh: ['这个多少钱？|zhège duōshao qián', '可以刷卡吗？|kěyǐ shuākǎ ma', '有零钱吗？|yǒu língqián ma', '我要这个|wǒ yào zhège', '不用了，谢谢|búyòng le, xièxie', '太贵了|tài guì le', '能便宜一点吗？|néng piányi yìdiǎn ma', '银行在哪里？|yínháng zài nǎlǐ', '请给我收据|qǐng gěi wǒ shōujù', '附近有商店吗？|fùjìn yǒu shāngdiàn ma', '开门了吗？|kāimén le ma', '我买这个|wǒ mǎi zhège']
});

idiomaMais('frases', 'social_f', 'Conhecer pessoas', ['Como se chama?', 'Quantos anos tem?', 'De onde é?', 'Onde mora?', 'Eu moro em…', 'Posso sentar-me aqui?', 'Quer um café?', 'O que faz?', 'Trabalho como…', 'Foi um prazer.', 'Vemo-nos amanhã.', 'Boa viagem!'], {
  en: ['What’s your name?|uóts iór nêim', 'How old are you?|hau ôuld ar iú', 'Where are you from?|uér ar iú fróm', 'Where do you live?|uér du iú lív', 'I live in…|ái lív in', 'Can I sit here?|kén ái sit hír', 'Would you like a coffee?|uúd iú láik a kófi', 'What do you do?|uót du iú dú', 'I work as…|ái uârk éz', 'It was a pleasure|it uóz a plêjer', 'See you tomorrow|sí iú tumórou', 'Have a good trip!|hév a gúd trip'],
  es: ['¿Cómo se llama?|cómo se yáma', '¿Cuántos años tiene?|cuántos ánhos tiêne', '¿De dónde es?|de dónde es', '¿Dónde vive?|dónde bíbe', 'Vivo en…|bíbo en', '¿Puedo sentarme aquí?|puêdo sentárme aquí', '¿Quiere un café?|quiêre un cafê', '¿A qué se dedica?|a que se dedíca', 'Trabajo como…|trabáho cómo', 'Ha sido un placer|a sído un plathêr', 'Nos vemos mañana|nos bêmos manhána', '¡Buen viaje!|buên biáhe'],
  ja: ['おなまえは？|onamae wa', 'なんさいですか|nansai desu ka', 'どちらからですか|dochira kara desu ka', 'どこにすんでいますか|doko ni sunde imasu ka', '…にすんでいます|… ni sunde imasu', 'ここにすわってもいいですか|koko ni suwatte mo ii desu ka', 'コーヒーはいかがですか|kōhī wa ikaga desu ka', 'おしごとはなんですか|oshigoto wa nan desu ka', '…のしごとをしています|… no shigoto o shite imasu', 'たのしかったです|tanoshikatta desu', 'またあした|mata ashita', 'いってらっしゃい|itterasshai'],
  zh: ['你叫什么名字？|nǐ jiào shénme míngzi', '你多大了？|nǐ duō dà le', '你从哪里来？|nǐ cóng nǎlǐ lái', '你住在哪里？|nǐ zhù zài nǎlǐ', '我住在…|wǒ zhù zài …', '我可以坐这里吗？|wǒ kěyǐ zuò zhèlǐ ma', '你想喝咖啡吗？|nǐ xiǎng hē kāfēi ma', '你做什么工作？|nǐ zuò shénme gōngzuò', '我的工作是…|wǒ de gōngzuò shì …', '很高兴见到你|hěn gāoxìng jiàndào nǐ', '明天见|míngtiān jiàn', '一路平安！|yílù píng’ān']
});
