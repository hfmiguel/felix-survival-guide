/* Temas em rede. Cada nó tem secções e ligações no texto: {{id|texto}}.
   Uma ligação pode levar a vários nós. Conhecimento geral, ainda não conferido com a Wikipédia. */
var NOS_CATEGORIAS = ['Sobrevivência', 'Comunicação', 'Materiais e energia'];

var NOS = {
  abrigo: {
    nome: 'Abrigo', cat: 'Sobrevivência',
    resumo: 'O objetivo é ficar seco, aquecido e fora do vento. Um abrigo simples bem feito salva mais do que um fogo mal feito.',
    secoes: [
      ['O que é', '<p>Um abrigo protege do frio, da chuva, do vento e do sol. Pode ser natural, como uma rocha ou uma árvore caída, ou construído com {{madeira|madeira}} e {{corda|corda}}.</p>'],
      ['Tipos', '<ul><li>{{cabana|Cabana}}: estrutura fixa de ramos e troncos, com cobertura.</li><li>{{tenda|Tenda}}: abrigo transportável, leve e rápido de montar.</li><li>Abrigo natural: aproveita o terreno, como uma rocha ou um tronco caído.</li></ul>'],
      ['Como obter', '<p>Não se compra um abrigo, constrói-se. Procure primeiro um abrigo natural: poupa energia e tempo.</p>'],
      ['Como fazer', '<p>Escolha um local alto, plano e seco, longe de árvores mortas e de leitos de rio. Construa a estrutura com {{madeira|madeira}}, amarre com {{corda|corda}} e cubra com folhas ou lona, sempre inclinada para a chuva escorrer.</p>'],
      ['Alternativas', '<ul><li>Rocha ou gruta pouco funda, com entrada protegida do vento.</li><li>Lona ou plástico grosso esticado entre árvores.</li><li>Tábuas ou chapa de um veículo abandonado, com cuidado com as arestas.</li></ul>']
    ]
  },
  cabana: {
    nome: 'Cabana', cat: 'Sobrevivência',
    resumo: 'Um abrigo de estrutura fixa, feito com ramos e troncos. Aguenta mais tempo do que uma tenda.',
    secoes: [
      ['O que é', '<p>Uma cabana tem estrutura de {{madeira|madeira}}, paredes e cobertura. Dá mais proteção do que uma {{tenda|tenda}} e aguenta semanas com manutenção.</p>'],
      ['Como fazer', '<ol class="steps"><li><div>Escolha uma base plana e seca.</div></li><li><div>Ponha dois troncos paralelos no chão e uma viga por cima, como cumeeira.</div></li><li><div>Encoste ramos inclinados dos dois lados, formando o telhado.</div></li><li><div>Cubra com folhas, musgo, ramos densos ou terra.</div></li><li><div>Prenda com {{corda|corda}} onde houver junções.</div></li></ol>'],
      ['Como improvisar', '<p>Encoste ramos grandes numa rocha ou num tronco caído e cubra-os com ramos mais finos e folhas. Uma cabana improvisada pode levar uma tarde.</p>'],
      ['Alternativas', '<ul><li>Uma {{tenda|tenda}} para deslocações curtas.</li><li>Um abrigo natural, quando o terreno ajuda.</li></ul>']
    ]
  },
  tenda: {
    nome: 'Tenda', cat: 'Sobrevivência',
    resumo: 'Abrigo portátil, leve e rápido de montar.',
    secoes: [
      ['O que é', '<p>Uma tenda é um abrigo transportável, feito de lona ou tecido, com estrutura de varas ou cabos.</p>'],
      ['Como obter', '<p>Pode comprar uma tenda em lojas de desporto ou pedi-la emprestada. Verifique costuras e fechos antes de sair.</p>'],
      ['Como improvisar', '<p>Esticar uma lona entre duas árvores com {{corda|corda}} e prender as pontas ao chão com estacas. Inclinar a lona para um dos lados deixa a chuva escorrer.</p>'],
      ['Alternativas', '<ul><li>Lona ou plástico grosso.</li><li>Uma {{cabana|cabana}} construída no local.</li></ul>']
    ]
  },
  corda: {
    nome: 'Corda', cat: 'Sobrevivência',
    resumo: 'Fibras torcidas ou trançadas que unem, prendem e levantam.',
    secoes: [
      ['O que é', '<p>Um conjunto de fibras torcidas ou trançadas. Serve para prender, suspender, puxar e montar {{abrigo|abrigos}}. Uma tira fina chama-se cordel, e um cabo grosso chama-se amarra.</p>'],
      ['Como obter', '<p>O mais fiável é comprar cordel ou corda de nylon, ou paracord. Pode também recuperar corda de embalagens, cintos, tiras de tecido resistente ou cabos de equipamento antigo.</p>'],
      ['Como fazer', '<p>Dá para fazer corda com fibras de casca ou cipós. Torça as fibras num sentido, junte duas ou três pernadas e torça-as no sentido oposto. Assim a corda não se desfaz sozinha.</p>'],
      ['Alternativas', '<ul><li>Tiras de tecido rasgadas e torcidas.</li><li>Cipós e fibras de casca de árvores fibrosas, como a tília.</li><li>Tiras de couro.</li></ul><p class="note">Para carga pesada, prefira fibras sintéticas.</p>']
    ]
  },
  madeira: {
    nome: 'Madeira', cat: 'Sobrevivência',
    resumo: 'O material do tronco e dos ramos. Serve para lenha, abrigos, ferramentas e fogo.',
    secoes: [
      ['O que é', '<p>A madeira é o tecido do tronco e dos ramos. Há duas famílias: a madeira dura, como o carvalho, o sobreiro e a azinheira, que é boa para estacas e ferramentas; e a madeira mole, como o pinheiro e o abeto, que acende mais depressa.</p>'],
      ['Como obter', '<ul><li>Recolha lenha morta e seca, de pé ou caída, que já perdeu a casca.</li><li>Evite madeira podre, mole ou com fungos.</li><li>Madeira verde pode ser usada, mas precisa de semanas a secar.</li></ul>'],
      ['Como fazer', '<p>Para transformar um tronco em madeira utilizável, corte-o com a faca ou a serra e separe-o com cunhas de madeira ou pedra. Entalhe sempre no sentido da fibra.</p>'],
      ['Alternativas', '<ul><li>Bambu e canas.</li><li>Troncos finos de vários ramos amarrados.</li><li>Paletes e caixas, desde que não estejam tratadas com químicos.</li></ul>']
    ]
  },
  radio: {
    nome: 'Rádio', cat: 'Comunicação',
    resumo: 'Aparelho que recebe, e às vezes emite, ondas de rádio. Pode ser a melhor forma de ouvir notícias ou pedir ajuda.',
    secoes: [
      ['O que é', '<p>Um rádio converte ondas eletromagnéticas em som. Como funciona está em {{radio-funcionamento|Como funciona}}.</p>'],
      ['Tipos', '<ul><li>AM: ondas médias e longas, com alcance maior em certas condições.</li><li>FM: emissões de música e notícias, com melhor qualidade.</li><li>Ondas curtas: longo alcance, usado por radioamadores.</li><li>VHF e UHF: curto alcance, como os rádios de montanha e de náutica.</li></ul>'],
      ['Como obter', '<p>Um rádio portátil com pilhas ou manivela é uma boa escolha para emergências. Para emitir, veja {{radio-emitir|Emitir}}.</p>'],
      ['Alternativas', '<ul><li>Um {{radio-construir|rádio de cristal}}, que funciona sem pilhas.</li><li>Um rádio de bolso para FM, se houver emissoras na zona.</li></ul>']
    ]
  },
  'radio-funcionamento': {
    nome: 'Como funciona um rádio', cat: 'Comunicação',
    resumo: 'Como uma onda de rádio leva som de um sítio para outro.',
    secoes: [
      ['O que é', '<p>O transmissor junta o som a uma onda de frequência fixa, chamada portadora. A {{antena|antena}} emite essa onda, e o recetor capta-a, separa o som e envia-o para o altifalante.</p>'],
      ['Modulação', '<p>Em AM, o som altera a força (amplitude) da onda. Em FM, altera a frequência. FM tem mais qualidade e menos ruído; AM pode ir mais longe com menos potência.</p>'],
      ['Sintonizar', '<p>O recetor escolhe uma frequência com um circuito de bobina e condensador, que ressoa com essa onda e deixa passar só o sinal pretendido. Rodar o botão de sintonia muda essa ressonância.</p>'],
      ['Propagação', '<p>As ondas curtas podem refletir-se na ionosfera e chegar a grandes distâncias. VHF e UHF viajam quase em linha reta e são limitados pelo horizonte e por obstáculos. Por isso as antenas altas ajudam.</p>']
    ]
  },
  'radio-consertar': {
    nome: 'Como consertar um rádio', cat: 'Comunicação',
    resumo: 'Antes de desmontar, verifique o básico. Muitos rádios param por causa de pilhas ou contactos.',
    secoes: [
      ['Verificar primeiro', '<p>Confirme se as pilhas estão carregadas e com a polaridade certa. Experimente pilhas novas para excluir essa causa.</p>'],
      ['Contactos', '<p>Oxidação e sujidade nos contactos das pilhas causam falhas e ruído. Limpe com uma borracha de lápis ou um pano com álcool, e deixe secar bem.</p>'],
      ['Antena e cabos', '<p>Uma {{antena|antena}} partida ou um conector solto pode deixar o rádio mudo ou com ruído. Teste com outra antena, se tiver.</p>'],
      ['Fusível e botões', '<p>Se não liga com pilhas boas, pode haver um fusível queimado. Substitua sempre por um do mesmo valor. Botões encravados podem limpar-se com ar comprimido.</p>'],
      ['Cuidado', '<div class="warn"><p class="warn-label">Atenção</p><p>Não abra um equipamento ligado à corrente de casa. Baterias de lítio danificadas podem aquecer ou incendiar-se: não as deixe perto de fogo nem as carregue sem vigilância. Veja também {{pilha|Pilhas e energia}}.</p></div>']
    ]
  },
  'radio-construir': {
    nome: 'Construir um rádio de cristal', cat: 'Comunicação',
    resumo: 'Um rádio que funciona sem pilhas, só com a energia da própria onda captada.',
    secoes: [
      ['O que é', '<p>O rádio de cristal capta uma emissão AM com uma antena longa e separa o som com um díodo. Não precisa de pilhas, mas precisa de uma emissora relativamente forte e de um bom auscultador.</p>'],
      ['Material', '<ul><li>{{fio-cobre|Fio de cobre esmaltado}}, para a bobina.</li><li>Um díodo de germânio, como o 1N34A, ou um detetor de galena.</li><li>Um condensador variável ou fixo, e um auscultador de alta impedância.</li><li>Uma {{antena|antena}} longa e uma terra, ou seja, uma ligação metálica enterrada.</li></ul>'],
      ['Como fazer', '<ol class="steps"><li><div>Enrole algumas dezenas de espiras de fio num tubo de cartão ou PVC, com um ponto de ligação em cada extremidade.</div></li><li><div>Ligue uma ponta da bobina à antena e a outra ao díodo.</div></li><li><div>Ligue o díodo ao auscultador e à terra.</div></li><li><div>Mova um contacto ao longo da bobina até encontrar uma emissora.</div></li></ol>'],
      ['Dicas', '<ul><li>Use a antena mais alta e longa possível, afastada de cabos elétricos.</li><li>Nem sempre há som à primeira. Mexa devagar no ponto de ligação.</li></ul>'],
      ['Alternativas', '<p>Outros díodos funcionam, mas com menos sensibilidade. Uma galena natural, com a agulha certa, também serve.</p>']
    ]
  },
  'radio-configurar': {
    nome: 'Configurar um rádio', cat: 'Comunicação',
    resumo: 'Ajustar o rádio para ouvir e falar com quem combinou.',
    secoes: [
      ['Canal e frequência', '<p>Combine um canal com o grupo antes de sair. Em PMR446, por exemplo, há 8 canais, e todos têm de estar no mesmo.</p>'],
      ['Volume e squelch', '<p>O squelch corta o ruído quando não há sinal. Rode-o até o ruído de fundo desaparecer. Se o ajustar demais, pode perder sinais fracos.</p>'],
      ['Tons', '<p>Alguns rádios têm tons (CTCSS ou DCS) que filtram chamadas de outros grupos. Não substituem o canal, mas evitam ouvir outras conversas.</p>'],
      ['Antes de transmitir', '<p>Faça um teste com outro rádio e confirme que pode emitir: veja {{radio-emitir|Emitir}}.</p>']
    ]
  },
  'radio-emitir': {
    nome: 'Emitir sinal', cat: 'Comunicação',
    resumo: 'Ouvir é, em geral, livre. Emitir exige cuidados e, muitas vezes, uma licença.',
    secoes: [
      ['Ouvir e emitir', '<p>Ouvir emissões públicas é, em geral, livre. Emitir depende da banda, da potência e da licença.</p>'],
      ['PMR446', '<p>São rádios de uso livre na UE, sem licença individual, mas com potência baixa e alcance de alguns quilómetros em terreno aberto. Antes de sair, confirme as regras na ANACOM, porque no terreno não terá como consultar.</p>'],
      ['Radioamador', '<p>Para emitir em bandas de radioamador é preciso licença e indicativo de chamada. Trate do processo antes de sair: a ANACOM e as associações de radioamadores explicam como.</p>'],
      ['Em emergência', '<ul><li>No mar, o canal internacional de socorro é o 16 em VHF (156,8 MHz).</li><li>Na aviação, a frequência de emergência é 121,5 MHz.</li><li>Em terra, o 112 precisa de rede, mas qualquer operadora serve. Sem rede, o rádio é a alternativa.</li></ul>'],
      ['Como emitir', '<ol class="steps"><li><div>Confirme que tem a {{antena|antena}} ligada. Transmitir sem antena pode danificar o rádio.</div></li><li><div>Prima a tecla de emissão, espere um segundo e fale com clareza.</div></li><li><div>Solte a tecla para ouvir a resposta.</div></li></ol>'],
      ['Com Morse', '<p>Um rádio com modo de telegrafia (CW) pode enviar {{morse|Código Morse}}. Emitir em CW também exige licença de radioamador.</p>']
    ]
  },
  antena: {
    nome: 'Antena', cat: 'Comunicação',
    resumo: 'O elemento que liga o rádio ao ar. Uma antena bem feita vale mais do que um rádio caro.',
    secoes: [
      ['O que é', '<p>A antena converte a energia elétrica do rádio em ondas, e o contrário. O seu comprimento depende da frequência.</p>'],
      ['Como fazer', '<p>Uma antena simples de quarto de onda tem cerca de 75 dividido pela frequência em MHz, em metros. Para 145 MHz, por exemplo, cerca de 52 cm. Use {{fio-cobre|fio}} ou um varão metálico rígido, na vertical.</p>'],
      ['Como improvisar', '<p>Um fio de vários metros, esticado e alto, serve para ouvir ondas médias e longas. Afaste-o de cabos elétricos e de paredes metálicas.</p>'],
      ['Alternativas', '<ul><li>Varão metálico.</li><li>Cabo coaxial de outro equipamento.</li></ul>'],
      ['Cuidado', '<div class="warn"><p class="warn-label">Atenção</p><p>Nunca transmita sem antena. A energia volta ao rádio e pode danificar o amplificador.</p></div>']
    ]
  },
  'fio-cobre': {
    nome: 'Fio de cobre', cat: 'Materiais e energia',
    resumo: 'Condutor fácil de moldar, usado em bobinas, antenas e ligações.',
    secoes: [
      ['O que é', '<p>O cobre conduz bem a eletricidade e é fácil de moldar. O fio esmaltado tem uma película isoladora fina que deixa o cobre ligado nas bobinas.</p>'],
      ['Como obter', '<p>Recupere fio de cabos elétricos antigos, de transformadores ou de eletrodomésticos velhos. Corte a bainha e retire o isolamento. Se for esmaltado, a película pode ser raspada com lixa fina.</p>'],
      ['Como improvisar', '<p>Para uma bobina, enrole o fio num tubo de cartão ou PVC, com voltas apertadas. Deixe pontas suficientes para ligar.</p>'],
      ['Alternativas', '<ul><li>Fio de alumínio, mais fraco.</li><li>Varão metálico rígido, para antenas.</li></ul>']
    ]
  },
  pilha: {
    nome: 'Pilhas e energia', cat: 'Materiais e energia',
    resumo: 'A fonte de energia do rádio. Sem ela, não há som.',
    secoes: [
      ['O que é', '<p>Uma pilha converte energia química em elétrica. As mais comuns são as alcalinas, para uso geral. As baterias recarregáveis podem ser usadas muitas vezes, mas precisam de carregador.</p>'],
      ['Como obter', '<p>Compre pilhas de marcas conhecidas e verifique a validade. Guarde-as em local seco. Para uso prolongado, considere um painel solar ou um rádio de manivela.</p>'],
      ['Como improvisar', '<p>Uma pilha de limão ou batata, com um elétrodo de zinco e outro de cobre, gera tensão mas muito pouca corrente. Serve para demonstrações, não para alimentar um rádio.</p>'],
      ['Alternativas', '<ul><li>Painel solar com regulador.</li><li>Dínamo de manivela.</li><li>Pack de baterias de outro equipamento, com cuidado com a tensão.</li></ul>']
    ]
  }
};

/* Converte {{id|texto}} em ligação, ou em texto apagado se o nó ainda não existe */
function nosResolver(html) {
  return html.replace(/\{\{([a-z0-9-]+)\|([^}]+)\}\}/g, function (m, id, txt) {
    if (id === 'morse') return '<a class="no-link" href="#morse">' + txt + '</a>';
    if (NOS[id]) return '<a class="no-link" href="#no-' + id + '">' + txt + '</a>';
    return '<span class="no-falta" title="Ainda sem página">' + txt + '</span>';
  });
}

/* Nós que este nó referencia (sem repetições) */
function nosLigacoes(id) {
  var ids = [];
  NOS[id].secoes.forEach(function (s) {
    var re = /\{\{([a-z0-9-]+)\|/g, m;
    while ((m = re.exec(s[1])) !== null) {
      if (m[1] !== id && NOS[m[1]] && ids.indexOf(m[1]) < 0) ids.push(m[1]);
    }
  });
  return ids;
}

/* Nós que referenciam este nó */
function nosVemDe(id) {
  return Object.keys(NOS).filter(function (k) { return k !== id && nosLigacoes(k).indexOf(id) >= 0; });
}

/* Percurso da sessão: guardado em sessionStorage, com memória de reserva se não estiver disponível */
var NOS_TRILHA_KEY = 'manual-percurso';
var nosTrilhaMem = [];
function nosGetTrilha() {
  try {
    var v = JSON.parse(sessionStorage.getItem(NOS_TRILHA_KEY) || '[]');
    return Array.isArray(v) ? v.filter(function (x) { return NOS[x]; }) : [];
  } catch (e) { return nosTrilhaMem.slice(); }
}
function nosSetTrilha(t) {
  nosTrilhaMem = t.slice();
  try { sessionStorage.setItem(NOS_TRILHA_KEY, JSON.stringify(t)); } catch (e) {}
}
function nosAtualizaTrilha(id) {
  var t = nosGetTrilha();
  var i = t.indexOf(id);
  if (i >= 0) t = t.slice(0, i + 1); else t.push(id);
  if (t.length > 12) t = t.slice(t.length - 12);
  nosSetTrilha(t);
  return t;
}

function nosChips(ids) {
  return '<div class="chips">' + ids.map(function (x) { return '<a class="chip" href="#no-' + x + '">' + NOS[x].nome + '</a>'; }).join('') + '</div>';
}

/* Localização real da ficha: categoria e subsecção onde está listada (não o percurso da sessão) */
function nosLocal(id) {
  var achado = null;
  if (typeof CATS === 'undefined') return null;
  CATS.forEach(function (cat) {
    (cat.subs || []).forEach(function (sub) {
      if (!achado && sub.itens && sub.itens.indexOf(id) >= 0) achado = { cat: cat, sub: sub };
    });
  });
  return achado;
}

/* Fontes conferidas que as fichas podem citar: id -> [título, endereço]. Acrescentar aqui ao citar uma fonte nova. */
var NOS_FONTES = {
  'osha-gerador-seguro': ['OSHA, FactSheet 3286: Using Portable Generators Safely', 'https://www.osha.gov/sites/default/files/publications/OSHA3286.pdf'],
  'osha-gerador-aterramento': ['OSHA, FactSheet: Grounding Requirements for Portable Generators', 'https://www.osha.gov/sites/default/files/publications/GROUNDING_PORT_GENERATOR.pdf']
};

function nosFontesHtml(no) {
  var reg = window.BD_FONTES || {};
  var lista = (no.fontes || []).filter(function (f) { return reg[f]; });
  var html = '<div class="no-fontes"><h3>Fontes</h3>';
  if (lista.length) {
    html += '<ul>' + lista.map(function (f) {
      var e = reg[f];
      return '<li><a href="' + e.url + '" target="_blank" rel="noopener">' + e.nome + '</a>' + (e.data_acesso ? ' <span class="note">(consultada em ' + e.data_acesso + ')</span>' : '') + '</li>';
    }).join('') + '</ul>';
  } else {
    html += '<p class="note">Ainda sem fontes registadas nesta ficha. Veja «Sobre o guia» para o que foi conferido.</p>';
  }
  if (no.nota_fontes) html += '<p class="note">' + no.nota_fontes + '</p>';
  return html + '</div>';
}

function renderNo(id) {
  var no = NOS[id];
  if (!no) return renderInicio();
  document.title = no.nome + ' · Manual';
  var loc = nosLocal(id);
  var crumbs = '<a href="#">Início</a>';
  if (loc) {
    crumbs += '<span class="sep">/</span><a href="#' + loc.cat.id + '">' + loc.cat.nome + '</a>' +
      '<span class="sep">/</span><a href="#' + loc.sub.id + '">' + loc.sub.nome + '</a>' +
      '<span class="sep">/</span>' + no.nome;
  } else {
    crumbs += '<span class="sep">/</span><a href="#indice">Índice</a><span class="sep">/</span>' + no.nome;
  }
  document.getElementById('crumbs').innerHTML = crumbs;
  var html = '<p class="eyebrow">' + no.cat + '</p><h2>' + no.nome + '</h2><p class="lede">' + no.resumo + '</p>';
  if (no.secoes.length > 1) {
    html += '<nav class="sumario" aria-label="Secções desta ficha"><p class="sumario-tit">Nesta ficha</p><ol>' +
      no.secoes.map(function (s, i) {
        return '<li><button type="button" class="sumario-btn" data-secao="' + i + '">' + s[0] + (i === 0 ? '<span class="ler-primeiro">ler primeiro</span>' : '') + '</button></li>';
      }).join('') + '</ol></nav>';
  }
  no.secoes.forEach(function (s, i) {
    html += '<details class="secao" data-secao-idx="' + i + '"' + (i === 0 ? ' open' : '') + '><summary>' + s[0] + '</summary><div class="article no-texto">' + nosResolver(s[1]) + '</div></details>';
  });
  var liga = nosLigacoes(id), vem = nosVemDe(id);
  html += '<div class="no-redes"><h3>Leva a</h3>' +
    (liga.length ? nosChips(liga) : '<p class="note">Sem ligações a outros temas.</p>') +
    '<h3>Vem de</h3>' +
    (vem.length ? nosChips(vem) : '<p class="note">Ainda nenhum tema liga aqui.</p>') +
    '</div>';
  html += nosFontesHtml(no);
  return html;
}

function indiceLista(q) {
  q = (q || '').trim().toLowerCase();
  var html = '', total = 0;
  NOS_CATEGORIAS.forEach(function (cat) {
    var ids = Object.keys(NOS).filter(function (k) {
      var n = NOS[k];
      if (n.cat !== cat) return false;
      return !q || (n.nome + ' ' + n.resumo).toLowerCase().indexOf(q) >= 0;
    });
    if (!ids.length) return;
    total += ids.length;
    html += '<h3>' + cat + ' <span class="cat-n">' + ids.length + '</span></h3><ul class="nos-lista">' +
      ids.map(function (k) { return '<li><a href="#no-' + k + '">' + NOS[k].nome + '</a><span class="no-res">' + NOS[k].resumo + '</span></li>'; }).join('') +
      '</ul>';
  });
  if (!html) return '<p class="empty">Nenhum tema encontrado.</p>';
  return '<p class="summary">' + total + ' temas</p>' + html;
}

function indiceTrilha() {
  var t = nosGetTrilha();
  if (!t.length) return '<p class="note">Ainda não navegou por temas nesta sessão.</p>';
  return '<ol class="trilha">' + t.map(function (x) { return '<li><a href="#no-' + x + '">' + NOS[x].nome + '</a></li>'; }).join('') + '</ol>' +
    '<button type="button" class="chip" id="ilimpar">Limpar percurso</button>';
}

function renderIndice() {
  document.title = 'Índice · Manual';
  document.getElementById('crumbs').innerHTML = 'Índice';
  return '<p class="eyebrow">Todos os temas</p><h2>Índice</h2>' +
    '<p class="lede">Todos os temas, por categoria. Um tema pode ser alcançado por vários caminhos, e o percurso fica registado nesta sessão.</p>' +
    '<div class="filtros"><label class="search-label" for="iq">Pesquisar tema</label>' +
    '<input id="iq" class="search" type="search" placeholder="ex.: rádio, corda" autocomplete="off"></div>' +
    '<div id="ilista">' + indiceLista('') + '</div>' +
    '<h3>Percurso desta sessão</h3><div id="itrilha">' + indiceTrilha() + '</div>';
}

document.addEventListener('input', function (e) {
  if (e.target && e.target.id === 'iq') document.getElementById('ilista').innerHTML = indiceLista(e.target.value);
});
document.addEventListener('click', function (e) {
  if (e.target && e.target.id === 'ilimpar') {
    nosSetTrilha([]);
    document.getElementById('itrilha').innerHTML = indiceTrilha();
  }
});
