/* Espanhol: curso para falantes de português. Pronúncia da Espanha, escrita à portuguesa. */
idiomaRegistar({
  id: 'es', nome: 'Espanhol', lang: 'es-ES', html: 'es', rotuloPron: 'Pronúncia aproximada',
  desc: 'O idioma vizinho, muito próximo do português: pronúncia, gramática, verbos, vocabulário e frases.',
  pronDesc: 'Sons, alfabeto e diferenças em relação ao português.',
  pron:
    '<p class="lede">O espanhol lê-se como se escreve: cada letra tem um som quase sempre igual. É muito mais regular do que o português ou o inglês.</p>' +
    '<p class="note">As pronúncias aqui são as da Espanha. Na América Latina, «z» e «c» (antes de e, i) lêem-se como «s». A coluna «Pronúncia aproximada» é só um apoio e usa «th» para o som com a língua entre os dentes.</p>' +
    '<h3>Sons que diferem do português</h3>' +
    idTabelaLivre(['Letra', 'Som', 'Exemplos'], [
      ['<strong>j</strong>, <strong>g</strong> (antes de e, i)', 'Som aspirado forte, no fundo da garganta, como um «r» gutural. Nas pronúncias escreve-se «h».', 'jueves, mujer, gente'],
      ['<strong>z</strong>, <strong>c</strong> (antes de e, i)', 'Língua entre os dentes, como o «th» inglês (na Espanha).', 'gracias, cero, azul'],
      ['<strong>ll</strong>', 'Como um «i» consonântico («y» ou «lh» suave).', 'calle, llamar'],
      ['<strong>ñ</strong>', 'Como o «nh» português.', 'año, mañana'],
      ['<strong>ch</strong>', 'Como o «tch» de «tchau».', 'noche, mucho'],
      ['<strong>b</strong> e <strong>v</strong>', 'O mesmo som, um «b» suave. Não se distingue «v».', 'vaso, bien, ver'],
      ['<strong>h</strong>', 'Muda, como em português.', 'hombre, hola'],
      ['<strong>r</strong> inicial e <strong>rr</strong>', 'Vibrante forte, como o «rr» de «carro».', 'rio, perro'],
      ['<strong>qu</strong>, <strong>gu</strong>', 'O «u» é mudo antes de e, i: «que» = «ke», «guerra» = «guerra».', 'queso, guitarra'],
      ['<strong>s</strong>', 'Sempre «s» (nunca «z» nem «ch»). Em «casa» é «s» e não «z».', 'casa, mesa']
    ]) +
    '<h3>Vogais</h3>' +
    '<p>Só há <strong>cinco vogais</strong> (a, e, i, o, u), sempre abertas e claras. Não existem as vogais nasais nem as vogais fracas do português: «madre» lê-se «mádre», não «madr’».</p>' +
    '<h3>Acentuação</h3>' +
    '<ul><li>Termina em vogal, n ou s: acento na penúltima sílaba (<em>hablan, mesa</em>).</li>' +
    '<li>Termina em outra consoante: acento na última (<em>hablar, ciudad</em>).</li>' +
    '<li>Se o acento escrito (´) aparece, ele manda: <em>teléfono, canción</em>.</li></ul>' +
    '<h3>Pontuação invertida</h3>' +
    '<p>Perguntas e exclamações abrem com <strong>¿</strong> e <strong>¡</strong>: <em>¿Cómo estás? ¡Socorro!</em></p>' +
    '<h3>Alfabeto</h3>' +
    idTabelaLivre(['Letra', 'Nome', 'Letra', 'Nome', 'Letra', 'Nome'], [
      ['A', 'a', 'J', 'hóta', 'R', 'érre'], ['B', 'be', 'K', 'ka', 'S', 'ése'], ['C', 'the', 'L', 'éle', 'T', 'te'], ['D', 'de', 'M', 'éme', 'U', 'u'],
      ['E', 'e', 'N', 'éne', 'V', 'úbe'], ['F', 'éfe', 'Ñ', 'ênhe', 'W', 'úbe dóble'], ['G', 'he', 'O', 'o', 'X', 'ékis'], ['H', 'átche', 'P', 'pe', 'Y', 'i grieg a'], ['I', 'i', 'Q', 'ku', 'Z', 'théta']
    ]),
  gramDesc: 'Artigos, ser e estar, presente, passado, futuro e as armadilhas dos «falsos amigos».',
  gram:
    '<h3>1. Pronomes pessoais</h3>' +
    idTabelaLivre(['Pessoa', 'Espanhol', 'Notas'], [['eu', 'yo', ''], ['tu', 'tú', 'informal'], ['você', 'usted', 'formal, como «você» / «o senhor»'], ['ele / ela', 'él / ella', ''], ['nós', 'nosotros / nosotras', ''], ['vós', 'vosotros / vosotras', 'só na Espanha; na América Latina usa-se «ustedes»'], ['eles / elas', 'ellos / ellas', ''], ['vocês', 'ustedes', 'plural formal ou, na América, todos']]) +
    '<p>O pronome sujeito pode omitir-se: <em>Hablo español</em> e <em>Yo hablo español</em> são ambos corretos.</p>' +
    '<h3>2. Género e artigos</h3>' +
    '<ul><li>Nomes masculinos: <strong>el</strong> (o), <strong>los</strong> (os), <strong>un</strong> (um), <strong>unos</strong> (uns).</li>' +
    '<li>Nomes femininos: <strong>la</strong> (a), <strong>las</strong> (as), <strong>una</strong> (uma), <strong>unas</strong> (umas).</li>' +
    '<li>Neutro: <strong>lo</strong>, usado com adjetivos: <em>lo bueno</em> (o que é bom).</li>' +
    '<li>Quase sempre os nomes em -o são masculinos e em -a femininos. Exceções: <em>el día, el mapa, la mano</em>.</li></ul>' +
    '<h3>3. Plural</h3>' +
    '<ul><li>Termina em vogal: junta-se <strong>-s</strong> (casa → casas).</li>' +
    '<li>Termina em consoante: junta-se <strong>-es</strong> (ciudad → ciudades).</li>' +
    '<li>Termina em -z: troca por <strong>-ces</strong> (luz → luces).</li></ul>' +
    '<h3>4. Ser e estar</h3>' +
    '<p>O espanhol usa os dois, tal como o português, mas com mais regularidade:</p>' +
    '<ul><li><strong>ser</strong>: identidade, profissão, origem, características permanentes: <em>Soy portugués. Es alto.</em></li>' +
    '<li><strong>estar</strong>: lugar e estado temporário: <em>Estoy en Lisboa. Estoy cansado.</em></li></ul>' +
    '<h3>5. Presente do indicativo</h3>' +
    '<p>Três grupos pela terminação do infinitivo: <strong>-ar</strong> (hablar), <strong>-er</strong> (comer), <strong>-ir</strong> (vivir). Ver tabelas em «Verbos».</p>' +
    '<ul><li>Muitos verbos mudam a vogal da raiz nas pessoas yo, tú, él, ellos: <strong>e → ie</strong> (querer → quiero), <strong>o → ue</strong> (poder → puedo), <strong>e → i</strong> (pedir → pido).</li>' +
    '<li>Na 1.ª pessoa vários verbos ganham um <strong>-g-</strong>: hacer → hago, tener → tengo, poner → pongo, salir → salgo.</li></ul>' +
    '<h3>6. Passado: pretérito indefinido</h3>' +
    '<p>Ação acabada num momento: <em>Ayer comí pan.</em> (Ontem comi pão.) Há também o pretérito imperfecto (<em>comía</em>) para hábitos e descrições do passado.</p>' +
    '<h3>7. Futuro</h3>' +
    '<ul><li><strong>ir a</strong> + infinitivo (muito usado): <em>Voy a comer.</em></li>' +
    '<li>Futuro simples: infinitivo + -é, -ás, -á, -emos, -éis, -án: <em>Comeré.</em></li></ul>' +
    '<h3>8. Negação e perguntas</h3>' +
    '<ul><li>Negação: <strong>no</strong> antes do verbo: <em>No sé.</em> Duplas negativas são normais: <em>No tengo nada.</em></li>' +
    '<li>Pergunta: entoação ou inversão, com ¿ ?: <em>¿Tienes agua?</em></li></ul>' +
    idTabelaLivre(['Palavra', 'Sentido', 'Exemplo'], [['qué', 'o quê', '¿Qué es esto?'], ['dónde', 'onde', '¿Dónde está?'], ['cuándo', 'quando', '¿Cuándo sale?'], ['quién', 'quem', '¿Quién es?'], ['por qué', 'porquê', '¿Por qué?'], ['cómo', 'como', '¿Cómo estás?'], ['cuánto', 'quanto', '¿Cuánto cuesta?'], ['cuál', 'qual', '¿Cuál es?']]) +
    '<h3>9. Gustar e outros verbos «ao contrário»</h3>' +
    '<p>«Gustar» (agradar) funciona como em português «agradar-me»: <em>Me gusta el pan</em> (O pão agrada-me = gosto de pão). <em>Me gustan las manzanas</em> (plural).</p>' +
    '<h3>10. Hay</h3>' +
    '<p><strong>Hay</strong> = há, existe: <em>Hay agua aquí.</em> <em>¿Hay un hospital?</em> Não muda no plural.</p>' +
    '<h3>11. Possessivos</h3>' +
    '<p>mi(s), tu(s), su(s), nuestro/a(s), vuestro/a(s), su(s). Vêm antes do nome: <em>mi casa, tus amigos.</em></p>' +
    '<h3>12. Preposições</h3>' +
    idTabelaLivre(['Preposição', 'Sentido', 'Exemplo'], [['a', 'a, para (destino, pessoa)', 'Voy a Madrid. Veo a Juan.'], ['de', 'de', 'Soy de Lisboa.'], ['en', 'em', 'en casa'], ['con', 'com', 'con agua'], ['sin', 'sem', 'sin sal'], ['por', 'por, através, causa', 'por el río, gracias por todo'], ['para', 'para, finalidade', 'agua para beber'], ['hasta', 'até', 'hasta mañana']]) +
    '<h3>13. Falsos amigos com o português</h3>' +
    idTabelaLivre(['Espanhol', 'Parece, mas é', 'Português'], [['exquisito', 'não é «esquisito»', 'delicioso, requintado'], ['embarazada', 'não é «embaraçada»', 'grávida'], ['salir', 'não é «sair» só', 'sair (de casa)'], ['rato', 'não é «rato»', 'momento, bocado (rata = rato)'], ['largo', 'não é «largo»', 'comprido'], ['oficina', 'não é «oficina»', 'escritório; oficina é «taller»'], ['apellido', 'não é «apelido»', 'apelido (nome de família)'], ['vaso', 'não é «vaso»', 'copo'], ['borracha', 'não é «borracha»', 'bêbada; borracha é «goma»']]),
  verbosIntro: '<p class="lede">Presente, pretérito indefinido e futuro. As formas de «tú», «vosotros» e «ellos» mudam muito; as de «yo» costumam ser as mais irregulares.</p>',
  verbos: [
    { inf: 'ser', pt: 'ser', nota: 'Identidade, origem, profissão.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'soy', 'fui', 'seré'], ['tú', 'eres', 'fuiste', 'serás'], ['él / ella / usted', 'es', 'fue', 'será'], ['nosotros', 'somos', 'fuimos', 'seremos'], ['vosotros', 'sois', 'fuisteis', 'seréis'], ['ellos / ustedes', 'son', 'fueron', 'serán']] },
    { inf: 'estar', pt: 'estar', nota: 'Lugar e estados temporários.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'estoy', 'estuve', 'estaré'], ['tú', 'estás', 'estuviste', 'estarás'], ['él / ella / usted', 'está', 'estuvo', 'estará'], ['nosotros', 'estamos', 'estuvimos', 'estaremos'], ['vosotros', 'estáis', 'estuvisteis', 'estaréis'], ['ellos / ustedes', 'están', 'estuvieron', 'estarán']] },
    { inf: 'tener', pt: 'ter', nota: 'Também «tener hambre / sed / frío / calor» (ter fome, sede, frio, calor) e «tener ... años».', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'tengo', 'tuve', 'tendré'], ['tú', 'tienes', 'tuviste', 'tendrás'], ['él / ella / usted', 'tiene', 'tuvo', 'tendrá'], ['nosotros', 'tenemos', 'tuvimos', 'tendremos'], ['vosotros', 'tenéis', 'tuvisteis', 'tendréis'], ['ellos / ustedes', 'tienen', 'tuvieron', 'tendrán']] },
    { inf: 'ir', pt: 'ir', nota: 'Irregular. «Ir a» + infinitivo faz o futuro próximo.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'voy', 'fui', 'iré'], ['tú', 'vas', 'fuiste', 'irás'], ['él / ella / usted', 'va', 'fue', 'irá'], ['nosotros', 'vamos', 'fuimos', 'iremos'], ['vosotros', 'vais', 'fuisteis', 'iréis'], ['ellos / ustedes', 'van', 'fueron', 'irán']] },
    { inf: 'hablar', pt: 'falar (modelo -ar)', nota: 'Todos os verbos regulares em -ar seguem este padrão.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'hablo', 'hablé', 'hablaré'], ['tú', 'hablas', 'hablaste', 'hablarás'], ['él / ella / usted', 'habla', 'habló', 'hablará'], ['nosotros', 'hablamos', 'hablamos', 'hablaremos'], ['vosotros', 'habláis', 'hablasteis', 'hablaréis'], ['ellos / ustedes', 'hablan', 'hablaron', 'hablarán']] },
    { inf: 'comer', pt: 'comer (modelo -er)', nota: 'Todos os verbos regulares em -er seguem este padrão.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'como', 'comí', 'comeré'], ['tú', 'comes', 'comiste', 'comerás'], ['él / ella / usted', 'come', 'comió', 'comerá'], ['nosotros', 'comemos', 'comimos', 'comeremos'], ['vosotros', 'coméis', 'comisteis', 'comeréis'], ['ellos / ustedes', 'comen', 'comieron', 'comerán']] },
    { inf: 'vivir', pt: 'viver (modelo -ir)', nota: 'Todos os verbos regulares em -ir seguem este padrão.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'vivo', 'viví', 'viviré'], ['tú', 'vives', 'viviste', 'vivirás'], ['él / ella / usted', 'vive', 'vivió', 'vivirá'], ['nosotros', 'vivimos', 'vivimos', 'viviremos'], ['vosotros', 'vivís', 'vivisteis', 'viviréis'], ['ellos / ustedes', 'viven', 'vivieron', 'vivirán']] },
    { inf: 'hacer', pt: 'fazer', nota: 'Irregular: 1.ª pessoa «hago».', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'hago', 'hice', 'haré'], ['tú', 'haces', 'hiciste', 'harás'], ['él / ella / usted', 'hace', 'hizo', 'hará'], ['nosotros', 'hacemos', 'hicimos', 'haremos'], ['vosotros', 'hacéis', 'hicisteis', 'haréis'], ['ellos / ustedes', 'hacen', 'hicieron', 'harán']] },
    { inf: 'poder', pt: 'poder', nota: 'Muda o o em ue: puedo, puedes, puede, pueden.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'puedo', 'pude', 'podré'], ['tú', 'puedes', 'pudiste', 'podrás'], ['él / ella / usted', 'puede', 'pudo', 'podrá'], ['nosotros', 'podemos', 'pudimos', 'podremos'], ['vosotros', 'podéis', 'pudisteis', 'podréis'], ['ellos / ustedes', 'pueden', 'pudieron', 'podrán']] },
    { inf: 'querer', pt: 'querer', nota: 'Muda o e em ie: quiero, quieres, quiere, quieren.', cab: ['Pessoa', 'Presente', 'Pretérito', 'Futuro'],
      linhas: [['yo', 'quiero', 'quise', 'querré'], ['tú', 'quieres', 'quisiste', 'querrás'], ['él / ella / usted', 'quiere', 'quiso', 'querrá'], ['nosotros', 'queremos', 'quisimos', 'querremos'], ['vosotros', 'queréis', 'quisisteis', 'querréis'], ['ellos / ustedes', 'quieren', 'quisieron', 'querrán']] }
  ],
  irregulares: {
    titulo: 'Mais verbos irregulares', intro: 'Primeira pessoa do presente e terceira do pretérito, para completar a tabela.',
    cab: ['Infinitivo', 'yo (presente)', 'él (pretérito)', 'Português'], linhas: [
      ['decir', 'digo', 'dijo', 'dizer'], ['venir', 'vengo', 'vino', 'vir'], ['ver', 'veo', 'vio', 'ver'], ['dar', 'doy', 'dio', 'dar'], ['saber', 'sé', 'supo', 'saber'],
      ['poner', 'pongo', 'puso', 'pôr'], ['salir', 'salgo', 'salió', 'sair'], ['traer', 'traigo', 'trajo', 'trazer'], ['oír', 'oigo', 'oyó', 'ouvir'], ['dormir', 'duermo', 'durmió', 'dormir'],
      ['pedir', 'pido', 'pidió', 'pedir'], ['encontrar', 'encuentro', 'encontró', 'encontrar'], ['volver', 'vuelvo', 'volvió', 'voltar'], ['empezar', 'empiezo', 'empezó', 'começar'], ['pensar', 'pienso', 'pensó', 'pensar'], ['conocer', 'conozco', 'conoció', 'conhecer']]
  },
  vocab: {
    cumprimentos: ['hola|ôla', 'buenos días|buênos díass', 'buenas tardes|buênas tárdes', 'buenas noches|buênas nótches', 'adiós|adiós', 'hasta luego|ásta luêgo', 'por favor|por fabôr', 'gracias|gráthias', 'de nada|de náda', 'perdón|perdón', 'con permiso|con permísso', 'sí|si', 'no|nô', 'mucho gusto|mútcho gústo', '¿cómo está?|cómo está', 'estoy bien|estôi biên'],
    numeros: ['cero|théro', 'uno|úno', 'dos|dos', 'tres|tres', 'cuatro|cuátro', 'cinco|thínco', 'seis|sêis', 'siete|siéte', 'ocho|ótcho', 'nueve|nuêbe', 'diez|diéth', 'veinte|bêinte', 'cincuenta|thincuénta', 'cien|thién', 'mil|mil'],
    tempo: ['hoy|ôi', 'mañana|manhána', 'ayer|ayér', 'ahora|aôra', 'más tarde|mas tárde', 'por la mañana|por la manhána', 'por la noche|por la nótche', 'día|día', 'semana|semána', 'mes|mes', 'año|ánho', 'hora|ôra', 'lunes|lúnes', 'martes|mártes', 'miércoles|miércoles', 'jueves|huêbes', 'viernes|biérnes', 'sábado|sábado', 'domingo|domíngo'],
    pessoas: ['yo|iô', 'tú / usted|tu / ustéd', 'él|él', 'ella|éya', 'nosotros|nosótros', 'ellos|éyos', 'hombre|ômbre', 'mujer|muhér', 'niño|nínho', 'amigo|amígo', 'padre|pádre', 'madre|mádre', 'hermano|ermáno', 'hermana|ermána', 'hijo|ího', 'hija|íha'],
    comida: ['comida|comída', 'pan|pan', 'arroz|arróth', 'carne|cárne', 'pescado|pescádo', 'huevo|uêbo', 'fruta|frúta', 'verduras|berdúras', 'sal|sal', 'azúcar|athúcar', 'leche|létche', 'queso|quêso', 'patata|patáta', 'judías|hudías', 'sopa|sôpa', 'crudo|crúdo', 'cocido|cothído', 'estropeado|estropeádo', 'cocinar|cothinár', 'hambre|ámbre'],
    agua: ['agua|água', 'agua potable|água potáble', 'agua hervida|água erbída', 'agua sucia|água súthia', 'sed|sed', 'café|cafê', 'té|te', 'cerveza|therbêtha', 'vino|bíno', 'vaso|báso', 'botella|botêya', 'pozo|pôtho', 'río|rrío'],
    saude: ['cabeza|cabêtha', 'ojo|ôho', 'boca|bôca', 'mano|máno', 'brazo|brátho', 'pierna|piérna', 'pie|pie', 'barriga|barríga', 'espalda|espálda', 'corazón|corathón', 'sangre|sángre', 'dolor|dolôr', 'fiebre|fiêbre', 'herida|erída', 'médico|médico', 'hospital|ospitál', 'farmacia|farmáthia', 'medicamento|medicaménto', 'enfermo|enférmo', 'herido|erído', 'alergia|alêrhia'],
    direcoes: ['izquierda|ithquiérda', 'derecha|derêtcha', 'todo recto|tôdo rrêcto', 'cerca|thérca', 'lejos|léhos', 'aquí|aquí', 'allí|ayí', 'norte|nórte', 'sur|sur', 'este|éste', 'oeste|oéste', 'calle|cáye', 'carretera|carretéra', 'casa|cása', 'ciudad|thiudád', 'pueblo|puêblo', 'puente|puênte', 'estación|estathión', 'mapa|mápa'],
    casa: ['puerta|puêrta', 'ventana|bentána', 'cama|cáma', 'mesa|mêsa', 'silla|síya', 'cuchillo|cutchíyo', 'cuerda|cuérda', 'fuego|fuêgo', 'luz|luth', 'manta|mánta', 'mochila|motchíla', 'linterna|lintérna', 'teléfono|teléfono', 'radio|rrádio', 'pilas|pílas', 'herramienta|erramiénta'],
    natureza: ['sol|sol', 'luna|lúna', 'estrella|estréya', 'lluvia|yúbia', 'viento|biénto', 'nieve|niêbe', 'frío|frío', 'calor|calór', 'nube|núbe', 'tormenta|tormênta', 'montaña|montánha', 'bosque|bósque', 'mar|mar', 'lago|lágo', 'árbol|árbol', 'animal|animál', 'perro|pêrro', 'piedra|piédra'],
    adjetivos: ['grande|grânde', 'pequeño|pequénho', 'bueno|buêno', 'malo|málo', 'nuevo|nuêbo', 'viejo|biêho', 'caliente|caliênte', 'rápido|rrápido', 'despacio|despáthio', 'peligroso|peligróso', 'seguro|segúro', 'lleno|yêno', 'vacío|bathío', 'rojo|rôho', 'azul|athul', 'verde|bêrde', 'amarillo|amaríyo', 'blanco|blânco', 'negro|nêgro'],
    verbos: ['ir|ir', 'venir|benír', 'ver|ber', 'oír|oír', 'hablar|ablár', 'comer|comér', 'beber|bebér', 'dormir|dormír', 'caminar|caminár', 'correr|corrér', 'esperar|esperár', 'comprar|comprár', 'pagar|pagár', 'ayudar|ayudár', 'necesitar|nethesitár', 'querer|querér', 'saber|sabér', 'entender|entendér', 'buscar|buscár', 'encontrar|encontrár', 'abrir|abrír', 'cerrar|therrár', 'dar|dar', 'llevar|yebár']
  },
  frases: {
    conversa: ['¿Habla portugués?|ábla portugués', '¿Habla inglés?|ábla inglés', 'No entiendo.|no entiéndo', '¿Puede repetir?|puêde repetír', 'Más despacio, por favor.|mas despáthio por fabôr', '¿Cómo se dice esto?|cómo se díthe ésto', 'Me llamo…|me yámo', 'Soy de Portugal.|sói de portugál', '¿Dónde está el baño?|dónde está el bánho', '¿Cuánto cuesta?|cuánto cuésta', 'Entiendo.|entiéndo', 'No sé.|no sê', 'Necesito ayuda.|nethesíto ayúda', 'Gracias por su ayuda.|gráthias por su ayúda', 'Todo está bien.|tôdo está biên'],
    emergencia: ['¡Socorro!|socôrro', '¡Llame a una ambulancia!|yáme a úna ambulánthia', 'Necesito un médico.|nethesíto un médico', 'Estoy herido.|estôi erído', 'Estoy perdido.|estôi perdído', '¡Hay un incendio!|ái un inthéndio', '¡Peligro!|peligro', 'No puedo respirar.|no puêdo respirár', 'Me duele aquí.|me duêle aquí', 'Soy alérgico a…|sói alêrhico a', 'Necesito agua.|nethesíto água', '¿Dónde está el hospital?|dónde está el ospitál', '¡Llame a la policía!|yáme a la policía', 'Me han robado.|me an robádo', 'Tengo frío.|téngo frío', 'Estoy enfermo.|estôi enférmo'],
    viagem: ['¿Dónde está la estación?|dónde está la estathión', 'Un billete para…, por favor.|un biyéte pára… por fabôr', '¿A qué hora sale?|a qué ôra sále', '¿Dónde puedo dormir?|dónde puêdo dormír', '¿Tiene una habitación libre?|tiêne úna abitathión líbre', '¿Cuánto cuesta por noche?|cuánto cuésta por nótche', '¿Puede llevarme a…?|puêde yebárme a', 'Estoy buscando…|estôi buscándo', '¿Está lejos?|está léhos', 'Gire a la izquierda.|híre a la ithquiérda', 'Siga recto.|síga rrêcto', 'Pare aquí.|pare aquí', '¿Tiene un mapa?|tiêne un mápa', 'Mi teléfono no tiene cobertura.|mi teléfono no tiêne cobertúra'],
    comer: ['Tengo hambre.|téngo ámbre', 'Tengo sed.|téngo sed', 'Una mesa para dos.|úna mêsa pára dos', 'La cuenta, por favor.|la cuénta por fabôr', 'No como carne.|no cômo cárne', 'Sin sal.|sin sal', '¿El agua es potable?|el água es potáble', 'Está muy bueno.|está mui buêno', '¿Cuánto es?|cuánto es', 'Es caro.|es cáro', '¿Tiene algo más barato?|tiêne álgo mas baráto', '¿Aceptan efectivo?|athéptan efectíbo', 'Quiero comprar…|quiéro comprár', '¿Tiene pan?|tiêne pan']
  },
  notaVocab: { numeros: 'Do 16 ao 29 escrevem-se numa só palavra (dieciséis, veintiuno). A partir de 31 separam-se: treinta y uno.', pessoas: '«Tú» é informal e «usted» é formal.' }
});
