/* Inglês: curso para falantes de português. Pronúncia aproximada, escrita à portuguesa. */
idiomaRegistar({
  id: 'en', nome: 'Inglês', lang: 'en-US', html: 'en', rotuloPron: 'Pronúncia aproximada',
  desc: 'A língua mais útil para falar com estrangeiros: pronúncia, gramática, verbos, vocabulário e frases.',
  pronDesc: 'Sons que não existem em português, o alfabeto e como ler.',
  pron:
    '<p class="lede">A escrita do inglês engana: a mesma letra tem vários sons. Aprenda a pronúncia de cada palavra, não a deduza pela escrita.</p>' +
    '<p class="note">A coluna «Pronúncia aproximada» das tabelas é escrita à portuguesa e é só um apoio. Para ouvir, use o botão ▶ (precisa de uma voz inglesa instalada no telemóvel).</p>' +
    '<h3>Sons difíceis para quem fala português</h3>' +
    idTabelaLivre(['Som', 'Como fazer', 'Exemplos'], [
      ['<strong>th</strong> (surdo)', 'Ponha a ponta da língua entre os dentes e sopre, como um «s» mole.', 'think, thank, three'],
      ['<strong>th</strong> (sonoro)', 'Igual, mas com vibração da voz, como um «d» mole.', 'the, this, mother'],
      ['<strong>h</strong>', 'Aspirado, um sopro. Não é mudo como em português.', 'house, help, hello'],
      ['<strong>r</strong>', 'A língua não toca no céu da boca. Não é o «r» de «carro» nem o de «caro».', 'red, right, car'],
      ['<strong>w</strong>', 'Lábios em «u» e abrem-se, como «u» rápido.', 'water, we, window'],
      ['<strong>sh</strong> e <strong>ch</strong>', 'sh = «ch» português de «chave». ch = «tch» de «tchau».', 'she, shop, chair, church'],
      ['<strong>j</strong> e <strong>g</strong> (antes de e, i)', 'Como «dj».', 'job, just, general'],
      ['<strong>i</strong> curto e longo', 'Curto: «i» muito breve (sit). Longo: «ii» esticado (seat).', 'sit / seat, ship / sheep'],
      ['vogal neutra (schwa)', 'Som fraco, quase um «ã», nas sílabas sem acento.', 'about, banana, today']
    ]) +
    '<h3>Terminações que mudam de som</h3>' +
    '<ul><li><strong>-s</strong> do plural e da 3.ª pessoa: «s» (cats), «z» (dogs) ou «iz» (buses).</li>' +
    '<li><strong>-ed</strong> do passado: «t» (worked), «d» (played) ou «id» (wanted).</li>' +
    '<li>A sílaba com acento é mais forte e mais longa. O inglês marca o ritmo pelo acento, não pelo número de sílabas.</li></ul>' +
    '<h3>Letras duplas e silenciosas</h3>' +
    '<ul><li><strong>ough</strong> tem vários sons: though (dô), through (thru), enough (inãf).</li>' +
    '<li>Letras mudas: knife (náif), write (ráit), listen (lísn), know (nôu).</li>' +
    '<li>«e» final geralmente é mudo e alonga a vogal anterior: cap (kép) / cape (kêip).</li></ul>' +
    '<h3>Alfabeto</h3>' +
    idTabelaLivre(['Letra', 'Nome', 'Letra', 'Nome', 'Letra', 'Nome'], [
      ['A', 'êi', 'J', 'djêi', 'S', 'és'], ['B', 'bí', 'K', 'kêi', 'T', 'tí'], ['C', 'sí', 'L', 'él', 'U', 'iú'], ['D', 'dí', 'M', 'ém', 'V', 'ví'],
      ['E', 'í', 'N', 'én', 'W', 'dãbliu'], ['F', 'éf', 'O', 'ôu', 'X', 'éks'], ['G', 'djí', 'P', 'pí', 'Y', 'uái'], ['H', 'êitch', 'Q', 'kiú', 'Z', 'zí'], ['I', 'ái', 'R', 'ar', '', '']
    ]) +
    '<p>Para soletrar um nome por telefone ou rádio, o alfabeto da NATO evita confusões: Alpha, Bravo, Charlie, Delta, Echo, Foxtrot, Golf, Hotel, India, Juliett, Kilo, Lima, Mike, November, Oscar, Papa, Quebec, Romeo, Sierra, Tango, Uniform, Victor, Whiskey, X-ray, Yankee, Zulu.</p>',
  gramDesc: 'Pronomes, verbo «to be», tempos, perguntas, negação e frases úteis.',
  gram:
    '<h3>1. Pronomes pessoais</h3>' +
    idTabelaLivre(['Sujeito', 'Complemento', 'Possessivo'], [['I (eu)', 'me', 'my (meu)'], ['you (tu, você, vocês)', 'you', 'your'], ['he (ele)', 'him', 'his'], ['she (ela)', 'her', 'her'], ['it (isto, coisa, animal)', 'it', 'its'], ['we (nós)', 'us', 'our'], ['they (eles, elas)', 'them', 'their']]) +
    '<p>O sujeito é <strong>obrigatório</strong>: diz-se «I am hungry», nunca só «am hungry». Há só um «you», para todas as pessoas.</p>' +
    '<h3>2. Artigos</h3>' +
    '<ul><li><strong>the</strong> é o artigo definido, igual para todos os géneros e números: the man, the women.</li>' +
    '<li><strong>a / an</strong> é o indefinido singular: a book, an apple (an antes de som de vogal).</li>' +
    '<li>Não existe género nos nomes. Só se distingue em pessoas e animais (he / she); as coisas são «it».</li></ul>' +
    '<h3>3. Plural</h3>' +
    '<ul><li>Regra geral, junta-se <strong>-s</strong>: dog → dogs.</li><li>Depois de s, x, ch, sh, junta-se <strong>-es</strong>: box → boxes.</li>' +
    '<li>Consoante + y troca por <strong>-ies</strong>: city → cities.</li>' +
    '<li>Irregulares: man → men, woman → women, child → children, foot → feet, tooth → teeth, person → people.</li></ul>' +
    '<h3>4. O verbo «to be» (ser/estar)</h3>' +
    '<p>Serve para ser e para estar. <em>I am a doctor. I am tired.</em> Ver tabela completa em «Verbos».</p>' +
    '<h3>5. Presente simples (hábitos e factos)</h3>' +
    '<p>É o infinitivo sem «to». Na 3.ª pessoa do singular junta-se <strong>-s</strong>: <em>I work, you work, he works.</em></p>' +
    '<ul><li>Pergunta: <strong>Do / Does</strong> + sujeito + verbo: <em>Do you work here? Does she work here?</em></li>' +
    '<li>Negação: <strong>don’t / doesn’t</strong> + verbo: <em>I don’t know. He doesn’t eat meat.</em></li>' +
    '<li>Com «does» o verbo volta à forma base: <em>Does he work?</em> (nunca «works»).</li></ul>' +
    '<h3>6. Presente contínuo (o que está a acontecer)</h3>' +
    '<p><strong>am / is / are</strong> + verbo em <strong>-ing</strong>: <em>I am eating. She is sleeping. We are waiting.</em></p>' +
    '<h3>7. Passado simples</h3>' +
    '<ul><li>Verbos regulares: <strong>-ed</strong> (work → worked). O mesmo para todas as pessoas.</li>' +
    '<li>Verbos irregulares: formas próprias (go → went, eat → ate). Ver tabela em «Verbos».</li>' +
    '<li>Pergunta e negação usam <strong>did / didn’t</strong> + verbo base: <em>Did you see it? I didn’t see it.</em></li></ul>' +
    '<h3>8. Futuro</h3>' +
    '<ul><li><strong>will</strong> + verbo: <em>I will help you.</em> (decisão ou promessa)</li>' +
    '<li><strong>be going to</strong> + verbo: <em>We are going to leave at six.</em> (plano)</li></ul>' +
    '<h3>9. Verbos modais (can, must, should, may)</h3>' +
    '<p>Vêm antes do verbo base, sem «to» e sem -s: <em>I can swim. She must go. You should rest.</em></p>' +
    idTabelaLivre(['Modal', 'Sentido', 'Exemplo'], [['can', 'poder, saber fazer', 'I can help.'], ['can’t', 'não poder', 'I can’t breathe.'], ['must', 'ter de (forte)', 'You must wait.'], ['should', 'dever (conselho)', 'You should drink water.'], ['may / might', 'talvez, permissão', 'It might rain.'], ['would like', 'gostaria / queria', 'I would like some water.']]) +
    '<h3>10. Perguntas com palavras interrogativas</h3>' +
    idTabelaLivre(['Palavra', 'Sentido', 'Exemplo'], [['what', 'o quê', 'What is this?'], ['where', 'onde', 'Where is the hospital?'], ['when', 'quando', 'When does it leave?'], ['who', 'quem', 'Who is that?'], ['why', 'porquê', 'Why is it closed?'], ['how', 'como', 'How are you?'], ['how much / many', 'quanto / quantos', 'How much is it?'], ['which', 'qual', 'Which road?']]) +
    '<h3>11. Ordem das palavras e adjetivos</h3>' +
    '<ul><li>Ordem fixa: sujeito + verbo + complemento: <em>I see the dog.</em></li>' +
    '<li>O adjetivo vem <strong>antes</strong> do nome e não muda: <em>a red car, red cars.</em></li></ul>' +
    '<h3>12. Comparativos e superlativos</h3>' +
    '<ul><li>Adjetivos curtos: <strong>-er / the -est</strong>: big, bigger, the biggest.</li>' +
    '<li>Adjetivos longos: <strong>more / the most</strong>: dangerous, more dangerous, the most dangerous.</li>' +
    '<li>Irregulares: good, better, the best; bad, worse, the worst.</li></ul>' +
    '<h3>13. Preposições mais usadas</h3>' +
    idTabelaLivre(['Preposição', 'Sentido', 'Exemplo'], [['in', 'em (dentro, meses, anos)', 'in the house, in May'], ['on', 'sobre, em (dias)', 'on the table, on Monday'], ['at', 'em (ponto, horas)', 'at the station, at six'], ['to', 'para, a (destino)', 'go to the river'], ['from', 'de (origem)', 'from Portugal'], ['with', 'com', 'with water'], ['without', 'sem', 'without salt'], ['near', 'perto de', 'near the bridge'], ['between', 'entre', 'between the trees']]) +
    '<h3>14. Erros comuns de quem fala português</h3>' +
    '<ul><li>«I have 30 years» está errado. Diz-se <em>I am 30 years old</em> (com «to be»).</li>' +
    '<li>«Make» é fazer algo novo (make a fire); «do» é fazer uma ação (do the dishes).</li>' +
    '<li>Não há «he/she» para coisas: use «it».</li>' +
    '<li>«Pretend» não é «pretender» (é fingir). «Actually» não é «atualmente» (é na verdade). «Library» é biblioteca, não livraria.</li></ul>',
  verbosIntro: '<p class="lede">Os tempos usados no dia a dia: presente, passado e futuro. A forma do verbo muda pouco, por isso o essencial é decorar as formas irregulares.</p>',
  verbos: [
    { inf: 'to be', pt: 'ser, estar', nota: 'O mais importante. É irregular e serve também para a idade, o frio e o calor: I am cold. I am 30.',
      cab: ['Pessoa', 'Presente', 'Passado', 'Futuro', 'Contínuo'], linhas: [
        ['I', 'am', 'was', 'will be', 'am being'], ['you', 'are', 'were', 'will be', 'are being'], ['he / she / it', 'is', 'was', 'will be', 'is being'], ['we', 'are', 'were', 'will be', 'are being'], ['they', 'are', 'were', 'will be', 'are being']] },
    { inf: 'to have', pt: 'ter', nota: 'Também serve para comer e beber: have lunch, have a coffee. Contrações: I’ve, he’s got.',
      cab: ['Pessoa', 'Presente', 'Passado', 'Futuro'], linhas: [['I / you / we / they', 'have', 'had', 'will have'], ['he / she / it', 'has', 'had', 'will have']] },
    { inf: 'to do', pt: 'fazer (ação)', nota: 'Também é o auxiliar das perguntas e negações no presente (do) e no passado (did).',
      cab: ['Pessoa', 'Presente', 'Passado', 'Futuro'], linhas: [['I / you / we / they', 'do', 'did', 'will do'], ['he / she / it', 'does', 'did', 'will do']] },
    { inf: 'to go', pt: 'ir', nota: 'Irregular no passado: went. Particípio: gone.',
      cab: ['Pessoa', 'Presente', 'Passado', 'Futuro', 'Contínuo'], linhas: [['I / you / we / they', 'go', 'went', 'will go', 'am/are going'], ['he / she / it', 'goes', 'went', 'will go', 'is going']] },
    { inf: 'to work', pt: 'trabalhar (modelo dos regulares)', nota: 'Todos os regulares seguem este padrão: base, -s na 3.ª pessoa, -ed no passado.',
      cab: ['Pessoa', 'Presente', 'Passado', 'Futuro', 'Contínuo'], linhas: [['I / you / we / they', 'work', 'worked', 'will work', 'am/are working'], ['he / she / it', 'works', 'worked', 'will work', 'is working']] },
    { inf: 'can', pt: 'poder, saber', nota: 'Modal: não muda e não leva «to». Passado: could.',
      cab: ['Pessoa', 'Presente', 'Passado', 'Negativa'], linhas: [['todas', 'can', 'could', 'can’t / cannot']] },
    { inf: 'to want / to need', pt: 'querer / precisar', nota: 'Regulares. «I want» é direto; «I would like» é mais educado.',
      cab: ['Pessoa', 'Presente', 'Passado'], linhas: [['I / you / we / they', 'want / need', 'wanted / needed'], ['he / she / it', 'wants / needs', 'wanted / needed']] }
  ],
  irregulares: {
    titulo: 'Verbos irregulares mais úteis', intro: 'Infinitivo, passado e particípio passado. Decore por grupos com o mesmo padrão.',
    cab: ['Infinitivo', 'Passado', 'Particípio', 'Português'], linhas: [
      ['be', 'was / were', 'been', 'ser, estar'], ['have', 'had', 'had', 'ter'], ['do', 'did', 'done', 'fazer'], ['go', 'went', 'gone', 'ir'], ['come', 'came', 'come', 'vir'],
      ['see', 'saw', 'seen', 'ver'], ['hear', 'heard', 'heard', 'ouvir'], ['say', 'said', 'said', 'dizer'], ['tell', 'told', 'told', 'contar, dizer'], ['know', 'knew', 'known', 'saber, conhecer'],
      ['think', 'thought', 'thought', 'pensar'], ['take', 'took', 'taken', 'levar, tomar'], ['give', 'gave', 'given', 'dar'], ['get', 'got', 'got', 'obter, chegar'], ['make', 'made', 'made', 'fazer (criar)'],
      ['eat', 'ate', 'eaten', 'comer'], ['drink', 'drank', 'drunk', 'beber'], ['sleep', 'slept', 'slept', 'dormir'], ['run', 'ran', 'run', 'correr'], ['buy', 'bought', 'bought', 'comprar'],
      ['find', 'found', 'found', 'encontrar'], ['bring', 'brought', 'brought', 'trazer'], ['leave', 'left', 'left', 'sair, deixar'], ['lose', 'lost', 'lost', 'perder'], ['meet', 'met', 'met', 'encontrar (alguém)'],
      ['pay', 'paid', 'paid', 'pagar'], ['sit', 'sat', 'sat', 'sentar-se'], ['stand', 'stood', 'stood', 'estar de pé'], ['write', 'wrote', 'written', 'escrever'], ['read', 'read (red)', 'read (red)', 'ler'],
      ['speak', 'spoke', 'spoken', 'falar'], ['break', 'broke', 'broken', 'partir'], ['build', 'built', 'built', 'construir'], ['catch', 'caught', 'caught', 'apanhar'], ['cut', 'cut', 'cut', 'cortar'],
      ['feel', 'felt', 'felt', 'sentir'], ['keep', 'kept', 'kept', 'guardar'], ['let', 'let', 'let', 'deixar, permitir'], ['put', 'put', 'put', 'pôr'], ['swim', 'swam', 'swum', 'nadar']]
  },
  vocab: {
    cumprimentos: ['hello|hélou', 'good morning|gud mórnin', 'good afternoon|gud afternún', 'good evening|gud ívnin', 'goodbye|gudbái', 'see you later|sí iú lêiter', 'please|plíz', 'thank you|thénk iú', 'you’re welcome|iór uélcam', 'sorry|sóri', 'excuse me|iksquiúz mi', 'yes|iés', 'no|nôu', 'nice to meet you|náis tu mít iú', 'how are you?|hau ar iú', 'I’m fine|áim fáin'],
    numeros: ['zero|zírou', 'one|uãn', 'two|tu', 'three|thri', 'four|fór', 'five|fáiv', 'six|siks', 'seven|sévn', 'eight|êit', 'nine|náin', 'ten|tén', 'twenty|tuénti', 'fifty|fífti', 'one hundred|uãn hãndrid', 'one thousand|uãn tháuzand'],
    tempo: ['today|tudêi', 'tomorrow|tumórou', 'yesterday|iésterdei', 'now|náu', 'later|lêiter', 'in the morning|in dhe mórnin', 'at night|et náit', 'day|dêi', 'week|uík', 'month|mãnth', 'year|iér', 'hour|áuer', 'Monday|mãndei', 'Tuesday|tiúzdei', 'Wednesday|uénzdei', 'Thursday|thârzdei', 'Friday|fráidei', 'Saturday|sétrdei', 'Sunday|sãndei'],
    pessoas: ['I|ái', 'you|iú', 'he|hi', 'she|chi', 'we|uí', 'they|dhêi', 'man|mén', 'woman|uúman', 'child|tcháild', 'friend|frénd', 'father|fádher', 'mother|mãdher', 'brother|brãdher', 'sister|sister', 'son|sãn', 'daughter|dórter'],
    comida: ['food|fud', 'bread|bréd', 'rice|ráis', 'meat|mít', 'fish|fich', 'egg|ég', 'fruit|frut', 'vegetables|védjtabls', 'salt|sólt', 'sugar|chúgar', 'milk|milk', 'cheese|tchíz', 'potato|potêitou', 'beans|bínz', 'soup|sup', 'raw|ró', 'cooked|kukt', 'spoiled|spóild', 'to cook|tu kuk', 'hungry|hãngri'],
    agua: ['water|uóter', 'drinking water|drínkin uóter', 'boiled water|bóild uóter', 'dirty water|dârti uóter', 'thirsty|thârsti', 'coffee|kófi', 'tea|tí', 'beer|bíer', 'wine|uáin', 'glass|glás', 'bottle|bótl', 'well|uél', 'river|ríver'],
    saude: ['head|héd', 'eye|ái', 'mouth|máuth', 'hand|hénd', 'arm|árm', 'leg|lég', 'foot|fut', 'stomach|stãmak', 'back|bék', 'heart|hárt', 'blood|blãd', 'pain|pêin', 'fever|fíver', 'wound|uund', 'doctor|dóktor', 'hospital|hóspitl', 'pharmacy|fármasi', 'medicine|médsin', 'sick|sik', 'injured|índjurd', 'allergy|álerdji'],
    direcoes: ['left|léft', 'right|ráit', 'straight ahead|strêit ahéd', 'near|níer', 'far|far', 'here|hír', 'there|dhér', 'north|nórth', 'south|sáuth', 'east|ist', 'west|uést', 'street|strit', 'road|rôud', 'house|háus', 'city|síti', 'village|vílidj', 'bridge|brídj', 'station|stêichan', 'map|mép'],
    casa: ['door|dór', 'window|uíndou', 'bed|béd', 'table|têibl', 'chair|tchér', 'knife|náif', 'rope|rôup', 'fire|fáier', 'light|láit', 'blanket|blénkit', 'backpack|békpék', 'flashlight|fléchláit', 'phone|fôun', 'radio|rêidiou', 'batteries|bétriz', 'tool|tul'],
    natureza: ['sun|sãn', 'moon|mun', 'star|star', 'rain|rêin', 'wind|uínd', 'snow|snôu', 'cold|kôuld', 'heat|hit', 'cloud|kláud', 'storm|stórm', 'mountain|máuntn', 'forest|fórist', 'sea|si', 'lake|lêik', 'tree|tri', 'animal|énimal', 'dog|dóg', 'stone|stôun'],
    adjetivos: ['big|big', 'small|smól', 'good|gud', 'bad|béd', 'new|niu', 'old|ôuld', 'hot|hót', 'fast|fést', 'slow|slôu', 'dangerous|dêindjerus', 'safe|sêif', 'full|ful', 'empty|émpti', 'red|réd', 'blue|blu', 'green|grin', 'yellow|iélou', 'white|uáit', 'black|blék'],
    verbos: ['to go|tu gôu', 'to come|tu kãm', 'to see|tu si', 'to hear|tu hír', 'to speak|tu spik', 'to eat|tu it', 'to drink|tu drínk', 'to sleep|tu slip', 'to walk|tu uók', 'to run|tu rãn', 'to wait|tu uêit', 'to buy|tu bái', 'to pay|tu pêi', 'to help|tu hélp', 'to need|tu nid', 'to want|tu uónt', 'to know|tu nôu', 'to understand|tu anderstánd', 'to look for|tu luk fór', 'to find|tu fáind', 'to open|tu ôupn', 'to close|tu klôuz', 'to give|tu giv', 'to take|tu têik']
  },
  frases: {
    conversa: ['Do you speak Portuguese?|du iú spik pórtchuguiz', 'Do you speak English?|du iú spik ínglich', 'I don’t understand.|ái dôunt anderstánd', 'Can you repeat that?|kén iú ripít dhét', 'Slower, please.|slôuer plíz', 'How do you say this?|hau du iú sêi dhis', 'My name is…|mái nêim iz', 'I’m from Portugal.|áim fram pórtchugal', 'Where is the bathroom?|uér iz dhe bátrum', 'How much is it?|hau mãtch iz it', 'I understand.|ái anderstánd', 'I don’t know.|ái dôunt nôu', 'I need help.|ái nid hélp', 'Thank you for your help.|thénk iú fór iór hélp', 'Everything is fine.|évrithin iz fáin'],
    emergencia: ['Help!|hélp', 'Call an ambulance!|kól en émbiulans', 'I need a doctor.|ái nid e dóktor', 'I’m hurt.|áim hârt', 'I’m lost.|áim lóst', 'There’s a fire!|dhérz e fáier', 'Danger!|dêindjer', 'I can’t breathe.|ái kent briz', 'It hurts here.|it hârts hír', 'I’m allergic to…|áim alârdjik tu', 'I need water.|ái nid uóter', 'Where is the hospital?|uér iz dhe hóspitl', 'Call the police!|kól dhe polís', 'I’ve been robbed.|áiv bin róbd', 'I’m cold.|áim kôuld', 'I’m sick.|áim sik'],
    viagem: ['Where is the station?|uér iz dhe stêichan', 'One ticket to…, please.|uãn tíkit tu… plíz', 'What time does it leave?|uót táim dãz it liv', 'Where can I sleep?|uér kén ái slip', 'Do you have a free room?|du iú hév e fri rum', 'How much is it per night?|hau mãtch iz it pér náit', 'Can you take me to…?|kén iú têik mi tu', 'I’m looking for…|áim lúkin fór', 'Is it far?|iz it far', 'Turn left.|târn léft', 'Go straight.|gôu strêit', 'Stop here.|stóp hír', 'Do you have a map?|du iú hév e mép', 'My phone has no signal.|mái fôun hez nôu sígnal'],
    comer: ['I’m hungry.|áim hãngri', 'I’m thirsty.|áim thârsti', 'A table for two.|e têibl fór tu', 'The bill, please.|dhe bil plíz', 'I don’t eat meat.|ái dôunt it mit', 'No salt.|nôu sólt', 'Is the water safe to drink?|iz dhe uóter sêif tu drínk', 'It’s very good.|its véri gud', 'How much is it?|hau mãtch iz it', 'It’s expensive.|its ikspénsiv', 'Do you have anything cheaper?|du iú hév énithin tchíper', 'Do you take cash?|du iú têik kéch', 'I want to buy…|ái uónt tu bái', 'Do you have bread?|du iú hév bréd']
  },
  notaVocab: { numeros: 'Do 13 ao 19 acaba em «-teen» (thirteen), as dezenas em «-ty» (thirty). Cuidado: thirteen e thirty soam parecido; o acento cai na última sílaba em «-teen» (thirtín) e na primeira em «-ty» (thârti).', pessoas: '«You» serve para tu, você e vocês.' }
});
