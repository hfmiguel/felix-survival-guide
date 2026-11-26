/* Temas extra: Primeiros socorros (EXTRA_C) e duas categorias novas (CATS_NOVAS). Conhecimento geral, ainda não conferido com a Wikipédia. */
var EXTRA_C = {
socorros: [
{ id: 'socorros-entorse', nome: 'Entorse', desc: 'Gelo embrulhado, elevação e repouso.', html:
'<p>Uma entorse é uma torção de uma articulação, com dor e inchaço. Em geral, melhora com repouso e cuidado.</p>' +
'<ul><li>Pare de usar a articulação e eleve-a.</li><li>Aplique gelo embrulhado num pano, durante cerca de 15 a 20 minutos, de cada vez.</li><li>Imobilize com uma ligadura, sem a apertar demais.</li></ul>' +
'<p class="note">Procure um médico se não conseguir apoiar a articulação ou se houver deformação.</p>' },
{ id: 'socorros-luxacao', nome: 'Luxação', desc: 'Articulação fora do sítio. Não tente endireitar.', html:
'<p>Numa luxação, o osso sai da articulação. Não tente voltar a colocá-lo no sítio.</p>' +
'<ul><li>Imobilize a articulação na posição em que está.</li><li>Aplique gelo embrulhado, sem pressionar.</li><li>Se for possível, leve a pessoa ao hospital.</li></ul>' },
{ id: 'socorros-desmaio', nome: 'Desmaio', desc: 'Deitar, elevar as pernas e verificar a respiração.', html:
'<p>Um desmaio é uma perda de consciência breve. Quase sempre passa, mas a causa deve ser vista.</p>' +
'<ol class="steps"><li><div>Deite a pessoa de costas e eleve as pernas, se não houver lesão.</div></li><li><div>Afrouxe a roupa apertada e garanta ar fresco.</div></li><li><div>Se não recuperar em 1 minuto, ou se houver dor no peito ou dificuldade em respirar, se tiver rede, ligue 112.</div></li></ol>' },
{ id: 'socorros-convulsao', nome: 'Convulsão', desc: 'Proteger a cabeça e não meter nada na boca.', html:
'<p>Uma convulsão é um movimento involuntário do corpo. Durante uma convulsão, o objetivo é proteger a pessoa de lesões.</p>' +
'<ul><li>Afaste objetos duros e proteja a cabeça com algo macio.</li><li>Não segure a pessoa nem meta nada na boca.</li><li>Quando passar, coloque-a de lado, para a respiração ficar livre.</li><li>Se houver rede, ligue 112 se durar mais de 5 minutos ou se for a primeira vez.</li></ul>' },
{ id: 'socorros-engasgo', nome: 'Engasgo', desc: 'Manobra de Heimlich em adultos.', html:
'<p>Se a pessoa não consegue falar, tosse ou respirar, está engasgada. É uma emergência.</p>' +
'<ol class="steps"><li><div>Peça para tossir. Se conseguir, deixe-a continuar.</div></li><li><div>Se não conseguir, fique por trás, com os braços à volta da cintura.</div></li><li><div>Antes de qualquer pressão no abdómen, dê cinco pancadas firmes com a palma da mão entre as omoplatas, com a pessoa inclinada para a frente.</div></li><li><div>Faça cinco pressões rápidas para cima e para dentro, acima do umbigo.</div></li><li><div>Repita até o objeto sair ou a pessoa perder a consciência. Nesse caso, comece a RCP.</div></li></ol>' },
{ id: 'socorros-afogamento', nome: 'Afogamento', desc: 'Retirar da água e verificar a respiração.', html:
'<p>Um afogado precisa de oxigénio rapidamente. Retire-o da água com segurança, sem se colocar em perigo.</p>' +
'<ul><li>Se houver rede, ligue 112 e peça ajuda.</li><li>Verifique se respira. Se não respirar, comece a RCP.</li><li>Mesmo que pareça bem, se for possível, leve sempre a pessoa ao hospital.</li></ul>' },
{ id: 'socorros-rcp', nome: 'RCP', desc: 'Reanimação cardiorrespiratória em adultos.', html: '<p>Se a pessoa não responder nem respirar normalmente, ligue 112 e siga a ficha completa abaixo.</p>' },
{ id: 'socorros-alergia', nome: 'Reação alérgica grave', desc: 'Anafilaxia: sinais de alarme e o que fazer.', html:
'<p>A anafilaxia é uma reação alérgica grave e rápida. Pode ser mortal, por isso é uma emergência.</p>' +
'<ul><li>Sinais: inchaço da cara ou da garganta, dificuldade em respirar, tontura, urticária generalizada.</li><li>Se houver rede, ligue 112 imediatamente.</li><li>Se a pessoa tiver adrenalina auto-injetável prescrita, use-a como indicado.</li><li>Deite a pessoa, com as pernas elevadas, se tiver tonturas.</li></ul>' },
{ id: 'socorros-olho', nome: 'Corpo estranho no olho', desc: 'Lavar com água limpa, sem esfregar.', html:
'<p>Um cisco ou um pó no olho causa dor e lágrimas. Quase sempre sai com lavagem, mas não deve ser esfregado.</p>' +
'<ul><li>Lave o olho com água limpa ou soro, de dentro para fora.</li><li>Não esfregue, porque pode riscar a córnea.</li><li>Se houver dor forte, visão turva ou o objeto estiver cravado, procure ajuda.</li></ul>' },
{ id: 'socorros-cabeca', nome: 'Ferimento na cabeça', desc: 'Sangram muito. Vigiar a consciência.', html:
'<p>Os ferimentos na cabeça sangram muito, mesmo quando são pequenos. O problema maior pode estar por dentro.</p>' +
'<ul><li>Pressione com pano limpo, sem parar.</li><li>Vigie a pessoa: sonolência, confusão, vómitos ou desigualdade das pupilas são sinais de alarme.</li><li>Se houver rede, ligue 112 se houver perda de consciência ou os sinais acima.</li></ul>' },
{ id: 'socorros-congelamento', nome: 'Congelamento', desc: 'Aquecer com cuidado, sem esfregar.', html:
'<p>O congelamento afeta sobretudo dedos das mãos e dos pés, nariz e orelhas. A pele fica branca, dura e sem sensibilidade.</p>' +
'<ul><li>Tire a pessoa do frio e retire roupa molhada ou apertada.</li><li>Aqueça a zona com água morna, a cerca de 37 a 39 °C, nunca quente.</li><li>Não esfregue nem use fogo ou aquecedores diretos.</li><li>Procure ajuda médica.</li></ul>' },
{ id: 'socorros-intoxicacao', nome: 'Intoxicação alimentar', desc: 'Vómitos e diarreia: hidratar e vigiar.', html:
'<p>Dores de barriga, vómitos e diarreia após comer algo suspeito são sinais de intoxicação alimentar. Para a perda de líquidos, use o soro de reidratação oral: veja a ficha Soro de reidratação oral.</p>' +
'<ul><li>Procure um profissional se não melhorar em 3 dias, tiver febre ou muita sede.</li><li>Se houver uma substância tóxica, ligue ao CIAV: 808 250 143.</li><li>Receitas caseiras de SRO: ainda por confirmar.</li></ul>' },
{ id: 'socorros-hipoglicemia', nome: 'Hipoglicemia', desc: 'Açúcar rápido para quem tem diabetes ou jejum longo.', html:
'<p>A hipoglicemia é uma descida forte do açúcar no sangue. Causa tremores, suor, confusão e fraqueza.</p>' +
'<ul><li>Se a pessoa estiver consciente e conseguir engolir, dê açúcar rápido: sumo, mel ou açúcar dissolvido.</li><li>Se estiver inconsciente, não dê nada pela boca. Se tiver rede, ligue 112.</li><li>Depois, dê algo com hidratos de carbono de absorção mais lenta.</li></ul>' },
{ id: 'socorros-peito', nome: 'Dor no peito', desc: 'Pode ser um enfarte. Trate como emergência.', html:
'<p>A dor no peito pode ser sinal de enfarte, uma emergência. Não espere para ver se passa.</p>' +
'<ul><li>Se houver rede, ligue 112 imediatamente.</li><li>Sente a pessoa, em posição confortável, e não a deixe fazer esforço.</li><li>Se for prescrito, ajude a pessoa a tomar a medicação indicada.</li></ul>' }
]
};

var CATS_NOVAS = [
{
  id: 'clima', nome: 'Clima e tempo',
  desc: 'Tempestades, vento, neve, cheias, sismos e incêndios.',
  subs: [
  { id: 'clima-trovoada', nome: 'Tempestade e trovoada', desc: 'Onde ficar quando há trovoada.', html:
    '<p>Durante uma trovoada, o perigo está no raio e nas árvores isoladas. Procure um abrigo sólido, longe de árvores altas e de água.</p>' +
    '<ul><li>Evite o topo de colinas, árvores isoladas e margens de rio.</li><li>Um carro fechado é um abrigo mais seguro do que uma tenda.</li><li>Espere pelo menos 30 minutos depois do último trovão.</li></ul>' },
  { id: 'clima-raio', nome: 'Raio', desc: 'Posição de segurança quando a trovoada se aproxima.', html:
    '<p>Não há posição que proteja totalmente do raio. A melhor opção é reduzir a superfície de contacto com o chão.</p>' +
    '<ul><li>Agache-se com os pés juntos, sem se deitar, e tape os ouvidos.</li><li>Afaste-se de metal, cercas e água.</li><li>Se o cabelo começar a levantar-se, o risco é alto: agache-se o mais depressa possível.</li></ul>' },
  { id: 'clima-vento', nome: 'Vento forte', desc: 'Proteger-se de objetos soltos e árvores.', html:
    '<p>Ventos fortes derrubam árvores, levantam objetos e são perigosos ao ar livre.</p>' +
    '<ul><li>Procure abrigo longe de árvores mortas e de telhados soltos.</li><li>Não faça fogueira com vento forte.</li><li>Se estiver a conduzir, reduza a velocidade e segure bem o volante.</li></ul>' },
  { id: 'clima-cheias', nome: 'Cheias e enxurradas', desc: 'Subir e nunca atravessar água a correr.', html:
    '<p>Uma enxurrada pode arrastar um carro ou uma pessoa. Poucos centímetros de água a correr já são perigosos.</p>' +
    '<ul><li>Suba para um sítio alto e não atravesse água a correr, a pé ou de carro.</li><li>Não entre em caves ou garagens inundadas.</li><li>Desligue a eletricidade se houver água em casa, desde que seja seguro.</li></ul>' },
  { id: 'clima-neve', nome: 'Neve e frio intenso', desc: 'Manter o corpo quente e não se perder.', html:
    '<p>Em zonas de neve, como a Serra da Estrela, o frio pode aparecer rapidamente e a visibilidade desaparecer.</p>' +
    '<ul><li>Vista roupa seca em camadas e proteja mãos, pés, orelhas e nariz.</li><li>Se a visibilidade cair, pare e espere, em vez de avançar às cegas.</li><li>Leve sempre um mapa, bússola e alimentos energéticos.</li></ul>' },
  { id: 'clima-avalanche', nome: 'Avalanche', desc: 'Sinais de perigo e como reagir.', html:
    '<p>Uma avalanche é uma massa de neve que desliza encosta abaixo. Em Portugal é rara, mas pode acontecer em zonas altas com neve acumulada.</p>' +
    '<ul><li>Evite encostas íngremes logo após nevões intensos.</li><li>Se for apanhado, tente afastar-se do caminho da neve e agarrar-se a algo sólido.</li><li>Se houver rede, ligue 112 e informe onde estava.</li></ul>' },
  { id: 'clima-nevoeiro', nome: 'Nevoeiro', desc: 'Não avançar sem referências.', html:
    '<p>Com nevoeiro, é fácil perder a direção. Mesmo caminhos conhecidos parecem diferentes.</p>' +
    '<ul><li>Pare se não conseguir ver as referências seguintes.</li><li>Use bússola e marque o caminho com uma linha de pedras ou ramos, se possível.</li><li>Não ande sozinho em terreno desconhecido com nevoeiro.</li></ul>' },
  { id: 'clima-sismo', nome: 'Sismo', desc: 'Durante e depois de um terramoto.', html:
    '<p>Portugal tem sismos. Durante um abalo, o mais importante é proteger a cabeça e manter-se no lugar.</p>' +
    '<ol class="steps"><li><div>Durante: baixe-se, proteja-se debaixo de uma mesa resistente e segure-se.</div></li><li><div>Afaste-se de janelas, prateleiras e objetos que possam cair.</div></li><li><div>Depois: saia com calma, pelas escadas, nunca pelo elevador.</div></li><li><div>Afaste-se de edifícios danificados e vigie os feridos.</div></li></ol>' },
  { id: 'clima-incendio', nome: 'Incêndio florestal', desc: 'Sair cedo e fugir pelo caminho certo.', html:
    '<p>Um incêndio florestal propaga-se depressa, sobretudo com vento e em encostas. A melhor defesa é sair cedo.</p>' +
    '<ul><li>Siga as indicações das autoridades e saia logo que for aconselhado.</li><li>Fuja para o lado oposto ao fogo, de preferência para zonas já queimadas ou com pouca vegetação.</li><li>Evite vales e encostas, onde o fogo sobe depressa.</li><li>Proteja as vias respiratórias com pano húmido.</li></ul>' },
  { id: 'clima-geada', nome: 'Geada', desc: 'Cuidado com estradas e caminhos escorregadios.', html:
    '<p>Com geada, a água congela sobre o chão e as superfícies. Fica escorregadio, sobretudo ao amanhecer.</p>' +
    '<ul><li>Ande devagar e com passos curtos.</li><li>Cuidado com pontes, rampas e estradas de sombra.</li><li>Use calçado com boa aderência.</li></ul>' },
  { id: 'clima-avisos', nome: 'Avisos meteorológicos', desc: 'Antes de sair, consulte o IPMA. No terreno, observe o céu.', html:
    '<p>O IPMA publica previsões e avisos meteorológicos. Consulte-os antes de sair, porque no terreno não terá acesso.</p>' +
    '<ul><li>Verifique o aviso da sua zona antes de sair. Já no terreno, observe o céu e o vento.</li><li>Avisos amarelos, laranja e vermelhos indicam risco crescente.</li><li>Se o aviso for vermelho, fique em casa ou em abrigo seguro.</li></ul>' },
  { id: 'clima-mare', nome: 'Mar e ondas', desc: 'Correntes de retorno e ondas fortes.', html:
    '<p>No mar, as correntes de retorno são o maior perigo. Puxam para longe da praia, mais depressa do que se nada.</p>' +
    '<ul><li>Nade sempre com vigilância ou perto de um nadador-salvador.</li><li>Se for apanhado por uma corrente, não lute contra ela: nade paralelamente à praia até sair.</li><li>Não entre no mar com ondas fortes ou em zonas de rochas.</li></ul>' }
  ]
},
{
  id: 'plantas', nome: 'Plantas',
  desc: 'Plantas úteis e medicinais, e as que queimam ou são tóxicas.',
  subs: [
  { id: 'plantas-aloe', nome: 'Aloé', desc: 'Gel para queimaduras leves.', html:
    '<p>O gel de aloé, retirado de uma folha cortada, acalma queimaduras leves e pequenas feridas.</p>' +
    '<ul><li>Corte uma folha, retire a casca verde e aplique o gel na pele.</li><li>Não ingira o gel sem orientação, porque pode causar desconforto intestinal.</li></ul>' },
  { id: 'plantas-camomila', nome: 'Camomila', desc: 'Infusão calmante para o estômago.', html:
    '<p>A camomila faz uma infusão suave, usada tradicionalmente para acalmar o estômago e a tensão.</p>' +
    '<ul><li>Deite as flores num copo de água a ferver e tape durante 5 minutos.</li><li>Evite em caso de alergia a plantas da família das margaridas.</li></ul>' },
  { id: 'plantas-eucalipto', nome: 'Eucalipto', desc: 'Folhas para inalação, não para ingerir.', html:
    '<p>As folhas de eucalipto, em água quente, libertam vapor que ajuda a desobstruir o nariz.</p>' +
    '<ul><li>Use as folhas em infusão ou inalação, com cuidado para não queimar.</li><li>Não ingira óleo de eucalipto: é tóxico em quantidade.</li></ul>' },
  { id: 'plantas-hera', nome: 'Hera', desc: 'Irrita a pele e as bagas são tóxicas.', html:
    '<p>A hera causa irritação na pele ao contacto, e as bagas são tóxicas se forem ingeridas.</p>' +
    '<ul><li>Evite tocar sem luvas e lave bem as mãos depois.</li><li>Não coma bagas nem folhas.</li></ul>' },
  { id: 'plantas-mamona', nome: 'Mamona', desc: 'Sementes muito tóxicas. Nunca ingerir.', html:
    '<p>A mamona produz sementes que contêm uma toxina muito forte. Algumas sementes são suficientes para causar uma intoxicação grave.</p>' +
    '<div class="warn"><p class="warn-label">Atenção</p><p>Nunca ingira sementes de mamona. Se houver suspeita de ingestão, se tiver rede, ligue 112.</p></div>' },
  { id: 'plantas-cidreira', nome: 'Erva-cidreira', desc: 'Infusão calmante e agradável.', html:
    '<p>A erva-cidreira tem cheiro a limão e faz uma infusão calmante e agradável.</p>' +
    '<ul><li>Use folhas frescas ou secas, em água quente, durante 5 a 7 minutos.</li><li>Evite em grandes quantidades se estiver a tomar medicação, sem consultar um médico.</li></ul>' },
  { id: 'plantas-musgo', nome: 'Musgo e líquenes', desc: 'Isolamento, isca e curativos simples.', html:
    '<p>Musgo seco isola bem e pega fogo com facilidade. Alguns líquenes também servem como isca.</p>' +
    '<ul><li>Seque o musgo ao sol ou perto do fogo antes de usar.</li><li>Não coma musgo nem líquenes: não são alimento para o corpo.</li></ul>' },
  { id: 'plantas-salgueiro', nome: 'Salgueiro', desc: 'Casca com efeito analgésico, tradicionalmente.', html:
    '<p>A casca de salgueiro contém salicina, substância semelhante à do ácido acetilsalicílico. Foi usada tradicionalmente para dores.</p>' +
    '<ul><li>Não use a casca como substituto de medicação prescrita.</li><li>Evite se for alérgico à aspirina ou tiver problemas de estômago.</li></ul>' },
  { id: 'plantas-silva', nome: 'Silva e espinhos', desc: 'Amoras à vista e espinhos a respeitar.', html:
    '<p>As silvas dão amoras, mas também espinhos que causam arranhões. Use luvas ou roupa resistente.</p>' +
    '<ul><li>Colha as amoras maduras e pretas.</li><li>Lave as mãos e a zona picada, porque os arranhões podem infetar.</li></ul>' },
  { id: 'plantas-leitosas', nome: 'Plantas leitosas', desc: 'Seiva que irrita os olhos e a pele.', html:
    '<p>Algumas plantas, como as eufórbias, deixam sair um látex branco ao serem cortadas. Esse látex irrita muito os olhos e a pele.</p>' +
    '<ul><li>Não toque nem esfregue os olhos depois de tocar na planta.</li><li>Não ingira a seiva nem use o látex sobre feridas.</li></ul>' },
  { id: 'plantas-pinheiro', nome: 'Pinheiro', desc: 'Resina para cola e lenha que arde bem.', html:
    '<p>O pinheiro dá resina, que serve para colar e impermeabilizar. A madeira é inflamável e ótima para acender fogo.</p>' +
    '<ul><li>A resina é pegajosa e difícil de limpar: use óleo vegetal para a tirar da pele.</li><li>Evite fumar carne com lenha de pinheiro, porque a resina dá sabor forte e fumo espesso.</li></ul>' }
  ]
}
];
