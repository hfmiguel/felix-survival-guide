/* Temas extra: Essenciais, Água e bebidas, Comida. Conhecimento geral, ainda não conferido com a Wikipédia. */
var EXTRA_A = {
essenciais: [
{ id: 'ess-kit', nome: 'Kit de primeiro dia', desc: 'O que levar sempre, mesmo numa saída curta.', html:
'<p>Um kit pequeno que vai sempre consigo resolve mais do que um kit grande que fica em casa.</p>' +
'<ul><li>Água (pelo menos 1 litro) e forma de a ferver ou tratar.</li><li>Lanterna frontal com pilhas extra.</li><li>Isqueiro e fósforos à prova de água.</li><li>Manta de sobrevivência, apito e canivete.</li><li>Pensos, fita adesiva, luvas e a medicação pessoal, se precisar.</li></ul>' +
'<p class="note">Guarde o kit num saco impermeável e confira-o a cada estação.</p>' },
{ id: 'ess-roupa', nome: 'Roupa em camadas', desc: 'Como vestir-se para não suar nem arrefecer.', html:
'<p>Três camadas funcionam melhor do que uma camada grossa: a interior tira o suor da pele, a do meio isola e a exterior protege do vento e da chuva.</p>' +
'<ul><li><strong>Interior:</strong> tecido sintético ou lã. O algodão molhado não seca e arrefece.</li><li><strong>Meio:</strong> lã ou polar, que aquece mesmo húmido.</li><li><strong>Exterior:</strong> impermeável e respirável, para vento e chuva.</li></ul>' +
'<p>Se começar a suar, abra ou tire uma camada antes de ficar encharcado.</p>' },
{ id: 'ess-dormir', nome: 'Dormir ao frio', desc: 'Isolar-se do chão e manter o calor corporal.', html:
'<p>Durante o sono o corpo arrefece mais depressa. O maior responsável pela perda de calor é o chão, mais do que o ar.</p>' +
'<ul><li>Ponha uma camada isoladora por baixo: ramos, folhas secas, mochila ou manta.</li><li>Durma com gorro e meias secas. Tire a roupa molhada antes.</li><li>Feche o abrigo para o calor ficar dentro, mas deixe uma pequena entrada de ar.</li></ul>' +
'<div class="warn"><p class="warn-label">Atenção</p><p>Não durma junto a uma fogueira sem a deixar controlada. O fumo em espaço fechado pode ser fatal.</p></div>' },
{ id: 'ess-chuva', nome: 'Fogo com chuva', desc: 'Onde procurar material seco quando tudo está molhado.', html:
'<p>A chuva molha a superfície, mas o interior de muitos troncos e ramos continua seco.</p>' +
'<ul><li>Procure lenha morta ainda de pé, em árvores caídas e debaixo de ramos que protegeram o chão.</li><li>Parta os ramos: o interior seco aparece.</li><li>Faça um suporte de pedras ou troncos para o fogo não ficar no chão molhado.</li><li>Proteja a isca com casca ou lona.</li></ul>' },
{ id: 'ess-calor', nome: 'Calor e sombra', desc: 'Como arrefecer quando o sol aperta.', html:
'<p>Em dias quentes, o maior risco é a desidratação. Procure sombra, poupe energia e beba aos poucos.</p>' +
'<ul><li>Trabalhe de manhã cedo e ao fim da tarde, e descanse ao meio-dia.</li><li>Molhe a roupa ou a cabeça, se tiver água, para arrefecer por evaporação.</li><li>Um abrigo com sombra e ar a circular vale mais do que um abrigo fechado.</li></ul>' },
{ id: 'ess-avisar', nome: 'Avisar alguém', desc: 'Deixe um plano antes de sair.', html:
'<p>A regra mais simples e mais útil: diga a alguém onde vai, por onde vai e a que horas espera voltar.</p>' +
'<ul><li>Deixe um itinerário escrito com o ponto de partida e o de chegada.</li><li>Combine uma hora para avisar que chegou. Se não avisar, a pessoa deve procurar ajuda pelo caminho combinado, ou ligar para o 112 se houver rede.</li><li>Leve o telemóvel carregado e, se possível, uma bateria extra.</li></ul>' },
{ id: 'ess-perigos', nome: 'Sinais de perigo', desc: 'Reconhecer quando é hora de recuar.', html:
'<p>Parar a tempo é uma habilidade de sobrevivência. Há sinais que pedem recuo imediato.</p>' +
'<ul><li>Céu a escurecer depressa, trovoada ou vento que sobe de repente.</li><li>Terreno instável, pedras soltas ou margens de rio a encher.</li><li>Cansaço extremo, confusão ou frio que não passa com o movimento.</li></ul>' },
{ id: 'ess-rota', nome: 'Escolher a rota', desc: 'Seguir trilhos e evitar atalhos.', html:
'<p>Seguir um trilho marcado é quase sempre mais seguro do que atalhar. Os atalhos parecem curtos no mapa e são longos no terreno.</p>' +
'<ul><li>Leve um mapa em papel e uma bússola, mesmo que use o telemóvel.</li><li>Na descida, o risco é escorregar. Na subida, é a fadiga.</li><li>Se mudar de plano, avise quem ficou de saber.</li></ul>' },
{ id: 'ess-tempo', nome: 'Ler o tempo', desc: 'Sinais simples de mudança de tempo.', html:
'<p>O tempo muda com mais frequência do que se pensa. Alguns sinais anunciam a mudança.</p>' +
'<ul><li>Vento que roda e sobe de repente pode anunciar uma frente fria.</li><li>Nuvens baixas, escuras e em rolos podem trazer chuva forte.</li><li>Pressão a descer, com barómetro, costuma anunciar mau tempo.</li></ul>' },
{ id: 'ess-fogo-seguro', nome: 'Fogo seguro', desc: 'Como controlar um fogo do início ao fim.', html:
'<p>Um fogo seguro é um fogo que se pode apagar a qualquer momento. Antes de sair ou de dormir, tem de estar completamente apagado.</p>' +
'<ol class="steps"><li><div>Escolha um local sem folhas secas, longe de árvores e raízes.</div></li><li><div>Faça um círculo de pedras para conter as brasas.</div></li><li><div>Mantenha um balde ou garrafa de água por perto.</div></li><li><div>No fim, molhe bem, mexa as cinzas e volte a molhar até ficarem frias ao toque.</div></li></ol>' }
],
agua: [
{ id: 'agua-desidratacao', nome: 'Sinais de desidratação', desc: 'Reconhecer cedo e agir antes de piorar.', html:
'<p>A desidratação começa devagar. Reconhecê-la cedo evita que se torne grave.</p>' +
'<ul><li>Sede, boca seca, urina escura e pouca urina.</li><li>Cansaço, dores de cabeça e tonturas.</li><li>Em casos graves: confusão, pele que não volta ao sítio ao ser apertada e batimento acelerado. Procure ajuda.</li></ul>' +
'<p>Beba em goles pequenos e regulares, em vez de grandes quantidades de uma vez.</p>' },
{ id: 'agua-racionar', nome: 'Racionar a água', desc: 'Quanto beber quando a água é pouca.', html:
'<p>Quando a água é escassa, o objetivo é gerir o que tem sem entrar em desidratação.</p>' +
'<ul><li>Fique à sombra e poupe energia. Calor e esforço aumentam a perda de água.</li><li>Beba pequenos goles. Não é preciso esperar pela sede extrema para começar.</li><li>Não coma comida seca sem água suficiente. A digestão também gasta água.</li></ul>' },
{ id: 'agua-chuva', nome: 'Recolher água da chuva', desc: 'Lonas, tabuleiros e recipientes limpos.', html:
'<p>A chuva é uma das fontes mais limpas em situações de sobrevivência, mas só depois de tratada.</p>' +
'<ul><li>Estique uma lona ou manta inclinada para um recipiente limpo.</li><li>Descarte a primeira água, que lava o pó e a sujidade do ar.</li><li>Ferva ou trate a água recolhida antes de beber.</li></ul>' },
{ id: 'agua-orvalho', nome: 'Recolher orvalho', desc: 'Um pano limpo sobre a erva de manhã cedo.', html:
'<p>De manhã cedo, o orvalho pode juntar-se em pequenas quantidades sobre a vegetação e as superfícies frias.</p>' +
'<ul><li>Passe um pano limpo e absorvente pela erva ou por uma superfície metálica fria.</li><li>Torça o pano num recipiente limpo.</li><li>Trate sempre a água antes de beber.</li></ul>' },
{ id: 'agua-plantas', nome: 'Água de plantas', desc: 'Cipós e troncos com água, com cuidado.', html:
'<p>Algumas plantas guardam água, mas a identificação tem de ser certa e a água também deve ser tratada.</p>' +
'<ul><li>Corte um cipó jovem e verde e deixe escorrer para um recipiente. Não faça isto com plantas que não conhece.</li><li>Nunca beba seiva de plantas leitosas ou de cor estranha.</li><li>Ferva ou trate a água antes de a beber.</li></ul>' },
{ id: 'agua-carvao', nome: 'Filtro de carvão', desc: 'Carvão e areia para tirar sujidade e cheiro.', html:
'<p>Carvão ativado e areia removem sujidade, cor e alguns cheiros. Não garantem que a água fique livre de germes.</p>' +
'<ul><li>Monte camadas num tubo ou garrafa sem fundo: pano, areia, carvão de madeira triturado, pano.</li><li>Passe a água devagar pelo filtro.</li><li>Ferva a água filtrada antes de beber.</li></ul>' },
{ id: 'agua-origem', nome: 'Escolher a origem', desc: 'Nascente, rio, lago ou charco: o que preferir.', html:
'<p>A origem da água influencia o trabalho que vai ter para a tornar segura.</p>' +
'<ul><li><strong>Nascente:</strong> em geral a mais limpa, mas ferva sempre.</li><li><strong>Rio que corre:</strong> boa opção, sempre tratada.</li><li><strong>Lago ou charco parado:</strong> mais sujidade e germes. Exige filtragem e fervura.</li><li><strong>Água a jusante de povoações ou campos:</strong> evite.</li></ul>' },
{ id: 'agua-cheiro', nome: 'Cheiro e sabor não bastam', desc: 'Porque o teste dos sentidos é só um alerta.', html:
'<p>Muitos germes e substâncias perigosas não têm cheiro nem sabor. Por isso, o teste dos sentidos é um alerta, não uma garantia.</p>' +
'<p>Se a água cheirar a químico, a gasolina ou a esgoto, não a beba sem tratamento intenso. Se não cheirar a nada, continue a tratá-la.</p>' }
],
comida: [
{ id: 'comida-cogumelos', nome: 'Cogumelos comestíveis', desc: 'Como reconhecer os mais comuns, com cuidado.', html:
'<p>Há cogumelos comestíveis muito bons, mas a identificação errada pode ser fatal. Sem um especialista, não os colha para comer.</p>' +
'<ul><li>Tire fotografias e observe o chapéu, as lamelas, a base e a cor da esporada.</li><li>Confirme sempre a identificação com um livro de referência e com um micologista.</li><li>Desconfie de qualquer cogumelo com volva na base ou com lamelas brancas.</li></ul>' +
'<div class="warn"><p class="warn-label">Atenção</p><p>A amanita-verde tem base com volva e lamelas brancas. Veja o tema Venenosas.</p></div>' },
{ id: 'comida-enganos', nome: 'Plantas que enganam', desc: 'Semelhantes a comestíveis e perigosas.', html:
'<p>Algumas plantas tóxicas parecem muito com plantas comestíveis. Esta confusão é a causa de muitas intoxicações.</p>' +
'<ul><li>A cicuta é muitas vezes confundida com aipo, salsa e outras plantas da família das umbelíferas.</li><li>Ervas de cheiro parecido com as comestíveis podem ser tóxicas.</li><li>Regra prática: a semelhança não é prova. Só coma o que identificou com certeza.</li></ul>' },
{ id: 'comida-insetos', nome: 'Insetos comestíveis', desc: 'Uma fonte de proteína, sempre cozinhados.', html:
'<p>Vários insetos são comestíveis e ricos em proteína, mas devem ser sempre cozinhados.</p>' +
'<ul><li>Evite insetos com cores vivas, pelos ou ferrão, e os que vivem em sítios sujos.</li><li>Cozinhe bem, até ficarem completamente cozidos.</li><li>Quem tem alergia a crustáceos deve evitar insetos, por reação cruzada.</li></ul>' },
{ id: 'comida-peixe-doce', nome: 'Peixe de água doce', desc: 'Como pescar e preparar com segurança.', html:
'<p>Os peixes de rios e lagos são uma boa fonte de proteína. Cozinhados, são seguros.</p>' +
'<ul><li>Prefira peixe de água corrente e limpa.</li><li>Limpe-o logo, retire as tripas e lave bem.</li><li>Cozinhe até a carne ficar opaca e se soltar em lascas.</li></ul>' },
{ id: 'comida-brasas', nome: 'Cozinhar nas brasas', desc: 'Assar sem panela, em cima de brasas.', html:
'<p>As brasas dão calor uniforme e não precisam de panela. A chave é esperar que as chamas baixem.</p>' +
'<ol class="steps"><li><div>Espere que as chamas se apaguem e fiquem só brasas.</div></li><li><div>Afaste algumas brasas para o lado e ponha a comida sobre as que sobram.</div></li><li><div>Vire a comida de tempos a tempos e cozinhe até ficar bem passada.</div></li></ol>' +
'<p class="note">Carne e peixe devem ficar completamente cozidos, sem partes rosadas.</p>' },
{ id: 'comida-ervas', nome: 'Ervas aromáticas', desc: 'Tomilho, alecrim, orégãos e hortelã.', html:
'<p>As ervas aromáticas são fáceis de reconhecer pelo cheiro, mas o cheiro sozinho não basta para plantas desconhecidas.</p>' +
'<ul><li><strong>Tomilho, alecrim e orégãos:</strong> comuns em Portugal, com cheiro forte e característico.</li><li><strong>Hortelã:</strong> cheiro intenso a menta. Use com moderação.</li></ul>' +
'<p>Use as ervas para dar sabor e para infusões, não como base da alimentação.</p>' },
{ id: 'comida-pinhoes', nome: 'Pinhões e castanhas', desc: 'Como aproveitar frutos secos da floresta.', html:
'<p>Pinhões e castanhas são boas fontes de energia. Devem ser cozinhados ou assados antes de comer.</p>' +
'<ul><li><strong>Pinhões:</strong> cozinhe ou asse. Ficam mais fáceis de digerir.</li><li><strong>Castanhas:</strong> asse ou cozinhe. Cruas ficam duras e pesadas de digerir.</li><li>Evite frutos bolorentos ou com furos de insetos.</li></ul>' },
{ id: 'comida-frutos', nome: 'Frutos silvestres com cuidado', desc: 'Frutos parecidos com outros tóxicos.', html:
'<p>Muitos frutos silvestres são comestíveis, mas alguns parecem-se com frutos tóxicos.</p>' +
'<ul><li>Só coma frutos maduros e identificados com certeza.</li><li>Não coma frutos de plantas que não conhece, mesmo que os pássaros comam.</li><li>Experimente pouca quantidade e espere algumas horas antes de comer mais.</li></ul>' },
{ id: 'comida-cozer', nome: 'Cozer e ferver', desc: 'Como cozinhar sem desperdiçar água.', html:
'<p>Cozer é a forma mais segura de tornar a comida digerível e de matar germes.</p>' +
'<ul><li>Aproveite o caldo da cozedura. Tem nutrientes e água.</li><li>Ponha os alimentos duros, como raízes, em água fria e deixe ferver devagar.</li><li>Tape a panela para poupar energia e água.</li></ul>' },
{ id: 'comida-gordura', nome: 'Gordura e energia', desc: 'Porque a gordura ajuda em situações de frio.', html:
'<p>A gordura dá mais energia por grama do que proteína ou hidratos de carbono. Em frio intenso, ajuda a manter o calor.</p>' +
'<ul><li>Peixe gordo, carne bem cozinhada e frutos secos são boas fontes.</li><li>Acompanhe a gordura com água, porque a digestão gasta água.</li></ul>' },
{ id: 'comida-ovos', nome: 'Ovos e leite', desc: 'Ovos de aves selvagens e leite de animais.', html:
'<p>Ovos e leite são alimentos completos, mas exigem cuidado com a origem.</p>' +
'<ul><li>Ovos de aves selvagens só devem ser comidos bem cozinhados.</li><li>Leite de animais não deve ser consumido sem fervura.</li><li>Se houver dúvida sobre a origem, não consuma.</li></ul>' }
]
};
