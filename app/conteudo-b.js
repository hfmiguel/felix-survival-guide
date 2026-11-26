/* Temas extra: Ferramentas, Trabalhos manuais, Animais. Conhecimento geral, ainda não conferido com a Wikipédia. */
var EXTRA_B = {
ferramentas: [
{ id: 'ferr-martelo', nome: 'Martelo de pedra', desc: 'Percutor para partir, bater e moldar.', html:
'<h4>O que é</h4><p>Uma pedra dura e pesada, presa ou segura, usada para bater, partir outras pedras e moldar.</p>' +
'<h4>Como fazer</h4><ol class="steps"><li><div>Escolha uma pedra dura, sem fissuras, do tamanho de um punho.</div></li><li><div>Enrole uma tira de couro ou cordel no meio, para ter onde pegar.</div></li><li><div>Teste o peso: deve ser pesada, mas controlável com uma mão.</div></li></ol>' },
{ id: 'ferr-lanca', nome: 'Vara afiada', desc: 'Haste de madeira com ponta, para tarefas de apoio.', html:
'<h4>O que é</h4><p>Uma vara reta de madeira dura, com a ponta afiada. Serve para apoiar, cutucar e prender.</p>' +
'<h4>Como fazer</h4><ul><li>Escolha madeira dura e reta, com cerca de 1,5 metros.</li><li>Retire a casca e afie a ponta com a faca em golpes curtos.</li><li>Endureça a ponta ao lume, afastando-a das chamas, até ficar castanha.</li></ul>' },
{ id: 'ferr-vara', nome: 'Vara de escavação', desc: 'Para cavar raízes e terra mole.', html:
'<h4>O que é</h4><p>Uma vara resistente, com a ponta endurecida, usada para cavar raízes, abrir valas e remover terra.</p>' +
'<h4>Como fazer</h4><ul><li>Use madeira dura, com cerca de 1 metro.</li><li>Afie a ponta e endureça-a ao lume.</li><li>Use com as duas mãos e alavanque a terra, em vez de forçar só com o braço.</li></ul>' },
{ id: 'ferr-pa', nome: 'Pá de madeira', desc: 'Remover terra e neve, com uma tábua.', html:
'<h4>O que é</h4><p>Uma tábua plana presa a um cabo, para remover terra, neve ou cinzas.</p>' +
'<h4>Como fazer</h4><ol class="steps"><li><div>Corte uma tábua fina e larga de madeira leve.</div></li><li><div>Faça um cabo com um ramo reto, e prenda-o à tábua com cordel.</div></li><li><div>Alise as bordas com a faca para não ferir as mãos.</div></li></ol>' },
{ id: 'ferr-cinzel', nome: 'Cinzel de pedra', desc: 'Pedra fina e afiada para entalhar madeira.', html:
'<h4>O que é</h4><p>Uma lasca de pedra com gume, presa a um cabo, usada para entalhar e abrir madeira.</p>' +
'<h4>Como fazer</h4><ul><li>Use um sílex ou pedra de grão fino, lascada até ficar com gume estreito.</li><li>Prenda a lasca a um cabo com cordel e resina.</li><li>Use com um martelo de pedra e trabalhe a madeira em pequenos golpes.</li></ul>' +
'<div class="warn"><p class="warn-label">Atenção</p><p>As lascas cortam facilmente. Proteja os olhos e as mãos.</p></div>' },
{ id: 'ferr-bambu', nome: 'Faca de bambu', desc: 'Lâmina improvisada quando não há metal.', html:
'<h4>O que é</h4><p>Uma lasca de bambu com gume natural. Corta fibras e alimentos leves, mas não serve para lenha grossa.</p>' +
'<h4>Como fazer</h4><ul><li>Escolha um bambu seco, de parede fina.</li><li>Parta uma lasca comprida e raspe o gume com pedra de grão fino.</li><li>Substitua quando perder o gume.</li></ul>' },
{ id: 'ferr-gancho', nome: 'Gancho de madeira', desc: 'Um ramo com curva para pendurar e puxar.', html:
'<h4>O que é</h4><p>Um ramo com curva natural, usado para pendurar panelas, puxar objetos e arrastar.</p>' +
'<h4>Como fazer</h4><ul><li>Procure um ramo com forquilha ou curva forte.</li><li>Seque-o antes de usar, para não se partir.</li><li>Corte a extremidade a um comprimento confortável.</li></ul>' },
{ id: 'ferr-tenda', nome: 'Tenda com lona', desc: 'Abrigo simples com lona e cordas.', html:
'<h4>O que é</h4><p>Uma lona esticada entre árvores ou uma estrutura de ramos, para proteger da chuva e do vento.</p>' +
'<h4>Como montar</h4><ol class="steps"><li><div>Escolha dois pontos altos e firmes, como árvores, com 2 a 3 metros de distância.</div></li><li><div>Estique a corda entre eles, a uma altura confortável.</div></li><li><div>Passe a lona por cima e prenda as pontas ao chão com estacas.</div></li><li><div>Incline a lona para a chuva escorrer para o lado oposto ao abrigo.</div></li></ol>' },
{ id: 'ferr-recipiente', nome: 'Recipiente de barro', desc: 'Panela simples de barro cozido.', html:
'<h4>O que é</h4><p>Um recipiente de barro moldado e cozido, útil para cozinhar e guardar água.</p>' +
'<h4>Como fazer</h4><ol class="steps"><li><div>Amasse argila limpa com um pouco de água, sem pedras.</div></li><li><div>Molde uma taça com as mãos e deixe secar à sombra, durante vários dias.</div></li><li><div>Cozinhe devagar ao lume, aumentando a temperatura aos poucos, para não rachar.</div></li></ol>' +
'<p class="note">Não é uma panela para ferver água se não estiver bem cozido. Teste antes de usar.</p>' },
{ id: 'ferr-pinca', nome: 'Pinça de madeira', desc: 'Para pegar em panelas e objetos quentes.', html:
'<h4>O que é</h4><p>Uma vara dobrada em forma de V, que pega em objetos quentes sem queimar as mãos.</p>' +
'<h4>Como fazer</h4><ul><li>Escolha uma vara flexível e verde, de cerca de 40 cm.</li><li>Dobre-a ao meio e prenda as pontas com cordel.</li><li>Teste antes de pegar em qualquer coisa quente.</li></ul>' },
{ id: 'ferr-tripe', nome: 'Tripé para panela', desc: 'Suporte alto para pendurar uma panela sobre o fogo.', html:
'<h4>O que é</h4><p>Três varas amarradas no topo, formando um tripé, de onde se pendura a panela sobre o fogo.</p>' +
'<h4>Como montar</h4><ol class="steps"><li><div>Corte três varas do mesmo tamanho, com cerca de 1,5 metros.</div></li><li><div>Amarre as pontas no topo com cordel firme.</div></li><li><div>Abra as pernas e pendure a panela num gancho ou corda a uma altura segura.</div></li></ol>' },
{ id: 'ferr-crivo', nome: 'Crivo de cesto', desc: 'Peneira para separar grãos e sujidade.', html:
'<h4>O que é</h4><p>Uma base de fibras trançadas que deixa passar o pó e retém grãos ou sementes.</p>' +
'<h4>Como fazer</h4><ul><li>Use fibras flexíveis, como vime ou junco.</li><li>Trance em malha apertada, formando um fundo plano com aro.</li><li>Use sacudindo com suavidade, deixando o pó cair.</li></ul>' },
{ id: 'ferr-furador', nome: 'Furador de osso ou pedra', desc: 'Ponta para furar couro e madeira mole.', html:
'<h4>O que é</h4><p>Uma ponta fina de osso ou de pedra, usada para furar couro, tecido grosso e madeira mole.</p>' +
'<h4>Como fazer</h4><ul><li>Afie a ponta de um osso longo ou de uma pedra lascada.</li><li>Prenda-a a um cabo ou use-a à mão, com cuidado.</li><li>Faça furos pequenos e alinhados, para não rasgar o material.</li></ul>' }
],
manuais: [
{ id: 'manuais-escota', nome: 'Nó de escota', desc: 'Une duas cordas de espessuras diferentes.', html:
'<p>Serve para unir duas cordas, mesmo que sejam de espessura diferente. É mais seguro do que o nó direito nesse caso.</p>' +
'<ol class="steps"><li><div>Faça uma laçada na corda grossa.</div></li><li><div>Passe a ponta da corda fina por dentro da laçada, por baixo.</div></li><li><div>Dê a volta à laçada e passe a ponta por baixo de si própria.</div></li><li><div>Aperte puxando as duas cordas em sentidos opostos.</div></li></ol>' },
{ id: 'manuais-correr', nome: 'Nó de correr', desc: 'Laço que aperta quando se puxa.', html:
'<p>Um laço que aperta à medida que se puxa a ponta. Útil para prender e levantar objetos.</p>' +
'<ul><li>Faça uma laçada e passe a ponta por dentro dela.</li><li>Puxe o standing part para apertar.</li><li>Não o use em situações em que possa apertar o pescoço de alguém.</li></ul>' },
{ id: 'manuais-pescador', nome: 'Nó de pescador', desc: 'Une duas linhas finas, sem escorregar.', html:
'<p>Une duas linhas, com as pontas das duas a ficarem a salvo de deslizar.</p>' +
'<ol class="steps"><li><div>Faça uma volta simples com a primeira linha à volta da segunda.</div></li><li><div>Repita a volta, mais uma vez, com a mesma linha.</div></li><li><div>Passe a ponta por dentro da abertura central.</div></li><li><div>Repita do outro lado e aperte.</div></li></ol>' },
{ id: 'manuais-catau', nome: 'Nó de catau', desc: 'Encurta uma corda sem cortá-la.', html:
'<p>Encurta uma corda, criando um laço de reserva no meio. A tensão mantém o laço no sítio.</p>' +
'<ul><li>Faça dois laços em sentidos opostos, na corda.</li><li>Passe cada laço por cima do ramo ou da fixação.</li><li>Puxe as duas pontas para apertar.</li></ul>' },
{ id: 'manuais-amarracao', nome: 'Amarração quadrada', desc: 'Prender duas varas em cruz, como numa mesa ou tripé.', html:
'<p>Serve para prender duas varas que se cruzam, formando um ângulo reto.</p>' +
'<ol class="steps"><li><div>Cruze as varas e prenda a corda no ponto de cruzamento, com um nó de volta ou de ancoragem.</div></li><li><div>Dê cinco ou seis voltas apertadas em torno das duas varas.</div></li><li><div>Passe a corda entre as varas, dando duas voltas em cada sentido.</div></li><li><div>Termine com um nó firme.</div></li></ol>' },
{ id: 'manuais-cesto', nome: 'Cesto de vime', desc: 'Tecer um recipiente simples.', html:
'<p>Um cesto é um recipiente leve e útil para transportar lenha, frutos e ferramentas.</p>' +
'<ol class="steps"><li><div>Corte varas flexíveis de vime, algumas mais grossas para a base e outras finas para tecer.</div></li><li><div>Faça uma cruz com as varas grossas e tranças pela base.</div></li><li><div>Continue a tecer em espiral, subindo as paredes.</div></li><li><div>Prenda as pontas por dentro, para não picarem.</div></li></ol>' },
{ id: 'manuais-esteira', nome: 'Esteira de juncos', desc: 'Juntar juncos para fazer uma base para dormir.', html:
'<p>Uma esteira isola do chão e do frio. Faz-se com juncos ou caniço, unidos com cordel.</p>' +
'<ul><li>Corte juncos secos e do mesmo tamanho.</li><li>Alinhe-os lado a lado e prenda-os com cordel a cada 15 a 20 centímetros.</li><li>Dobre as pontas por baixo para não se soltarem.</li></ul>' },
{ id: 'manuais-saco', nome: 'Saco de fibras', desc: 'Tecer um saco simples com fibras de casca.', html:
'<p>Um saco de fibras transporta comida, lenha e água. Faz-se com cordas ou fibras trançadas.</p>' +
'<ul><li>Faça uma base de quatro cordas cruzadas.</li><li>Trance o corpo do saco, subindo em espiral.</li><li>Feche o topo com uma corda ou alça, e alivie o peso ao transportar.</li></ul>' },
{ id: 'manuais-entalhe', nome: 'Entalhe básico em madeira', desc: 'Cortar com a faca no sentido certo da fibra.', html:
'<p>Entalhar é cortar a madeira no sentido da fibra, para que ela não se parta. A faca deve seguir a fibra, não cortá-la de través.</p>' +
'<ul><li>Observe a direção da fibra, que aparece como linhas na madeira.</li><li>Faça cortes curtos e controlados.</li><li>Mantenha a mão de apoio atrás da lâmina.</li></ul>' },
{ id: 'manuais-secar', nome: 'Secar madeira', desc: 'Madeira seca queima melhor e fica mais forte.', html:
'<p>Madeira verde tem muita água e queima mal. Secá-la leva tempo, mas compensa.</p>' +
'<ul><li>Empilhe as peças em cima de estacas, com ar a circular entre elas.</li><li>Proteja a pilha da chuva, mas deixe os lados abertos.</li><li>Use madeira seca: ao bater, soa oca e não tem água nos cortes.</li></ul>' },
{ id: 'manuais-colher', nome: 'Colher de madeira', desc: 'Um utensílio simples para cozinhar.', html:
'<p>Uma colher de madeira não queima e não absorve sabores. É fácil de fazer com faca e paciência.</p>' +
'<ol class="steps"><li><div>Escolha um pedaço de madeira de grão fechado, sem nós.</div></li><li><div>Desbaste a forma com a faca, seguindo a fibra.</div></li><li><div>Lixe com pedra de grão fino ou areia até ficar lisa.</div></li></ol>' },
{ id: 'manuais-cola', nome: 'Cola de resina', desc: 'Uma cola natural para prender cabos e lâminas.', html:
'<p>Resina de pinheiro misturada com carvão moído dá uma cola simples, que endurece ao arrefecer.</p>' +
'<ul><li>Aqueça a resina devagar até ficar mole.</li><li>Misture carvão moído fino e mexa até ficar uniforme.</li><li>Aplique ainda morna e deixe arrefecer completamente antes de usar.</li></ul>' +
'<div class="warn"><p class="warn-label">Atenção</p><p>A resina aquece e pode queimar. Trabalhe longe da chama aberta, com cuidado.</p></div>' }
],
animais: [
{ id: 'animais-javali', nome: 'Rastos de javali', desc: 'Pegadas em forma de coração e sinais no terreno.', html:
'<p>As pegadas do javali são em forma de coração, com duas unhas grandes e marcadas. Costuma deixar sinais de focinho no solo.</p>' +
'<ul><li>Não se aproxime de uma fêmea com crias.</li><li>Se for atacado, suba para algo alto e firme, ou afaste-se devagar.</li></ul>' },
{ id: 'animais-veado', nome: 'Rastos de veado', desc: 'Pegadas estreitas e pontiagudas.', html:
'<p>As pegadas do veado são estreitas e pontiagudas, com duas unhas bem separadas. Deixam pouco rasto em terra dura.</p>' +
'<ul><li>Os veados fogem, por isso raramente são perigosos.</li><li>Não tente aproximar-se de um animal a pastar, porque o assusta.</li></ul>' },
{ id: 'animais-lobo', nome: 'Sinais de lobo', desc: 'Pegadas e uivos, e como agir.', html:
'<p>O lobo-ibérico é esquivo e raramente se aproxima de pessoas. As pegadas são grandes e alinhadas, com unhas visíveis.</p>' +
'<ul><li>Evite deixar comida ou lixo perto do acampamento.</li><li>Se aparecer, fique firme, faça barulho e não corra.</li></ul>' },
{ id: 'animais-raposa', nome: 'Rastos de raposa', desc: 'Pegadas em linha, de passo estreito.', html:
'<p>As pegadas da raposa são em linha reta, uma atrás da outra, com passo estreito. Mostram as almofadas e as unhas.</p>' +
'<ul><li>A raposa é tímida e raramente representa perigo.</li><li>Não a alimente: habitua-a a aproximar-se.</li></ul>' },
{ id: 'animais-lagartos', nome: 'Lagartos', desc: 'Répteis inofensivos, que ajudam a controlar insetos.', html:
'<p>Os lagartos são inofensivos para as pessoas e alimentam-se de insetos. Muitas vezes são confundidos com cobras.</p>' +
'<ul><li>Não os mate: ajudam a controlar insetos.</li><li>Se encontrar um, deixe-o seguir o seu caminho.</li></ul>' },
{ id: 'animais-cobra-inofensiva', nome: 'Cobras não venenosas', desc: 'Como distinguir das venenosas.', html:
'<p>Muitas cobras em Portugal não são venenosas. Confundi-las com víboras é comum, por isso não as mate.</p>' +
'<ul><li>Olhe para o padrão, a cabeça e a forma geral, mas não confie só numa característica.</li><li>Não se aproxime de nenhuma cobra. Afaste-se devagar.</li><li>Se houver dúvida sobre a espécie, trate como venenosa.</li></ul>' },
{ id: 'animais-escorpiao', nome: 'Escorpiões', desc: 'Sinais de presença e como evitar picadas.', html:
'<p>Os escorpiões escondem-se debaixo de pedras, troncos e roupa. Ficam ativos sobretudo à noite.</p>' +
'<ul><li>Sacuda roupa e calçado antes de vestir.</li><li>Use lanterna à noite e não ponha as mãos em buracos ou pedras sem olhar.</li><li>Em caso de picada, mantenha a pessoa calma e procure ajuda.</li></ul>' },
{ id: 'animais-aranhas-venenosas', nome: 'Aranhas venenosas', desc: 'Viúva-negra e outras a ter cuidado.', html:
'<p>Em Portugal, a viúva-negra é a aranha mais temida, mas a maioria das aranhas não é perigosa para pessoas saudáveis.</p>' +
'<ul><li>Não ponha a mão em buracos ou sob pedras.</li><li>Em caso de picada com dor forte, sudação ou tremores, procure ajuda.</li></ul>' },
{ id: 'animais-carracas', nome: 'Carraças', desc: 'Remover com cuidado e vigiar a pele.', html:
'<p>As carraças prendem-se à pele para se alimentar e podem transmitir doenças. Procure-as depois de andar no mato.</p>' +
'<ol class="steps"><li><div>Use uma pinça fina, agarre a carraça junto à pele.</div></li><li><div>Puxe devagar e de forma firme, sem torcer.</div></li><li><div>Desinfete a zona e lave as mãos.</div></li></ol>' +
'<p class="note">Não use óleo, álcool ou fogo para a retirar. Vigie a zona nas semanas seguintes e procure um médico se surgir uma mancha ou febre.</p>' },
{ id: 'animais-medusas', nome: 'Medusas e águas-vivas', desc: 'Picada no mar: lavar e retirar com cuidado.', html:
'<p>As picadas de medusa ardem e deixam marcas. Na maioria dos casos são desconfortáveis, mas não graves.</p>' +
'<ul><li>Saia da água e lave a zona com água do mar. Não use água doce.</li><li>Retire os tentáculos com uma pinça, sem os esfregar com a mão.</li><li>Procure ajuda se houver dor forte, falta de ar ou sinais de reação alérgica.</li></ul>' },
{ id: 'animais-ratos', nome: 'Ratos e roedores', desc: 'Doenças transmitidas pela urina e pelas fezes.', html:
'<p>Ratos e roedores podem transmitir doenças através da urina e das fezes, sobretudo em água parada.</p>' +
'<ul><li>Guarde a comida em recipientes fechados.</li><li>Não durma em locais com marcas de roedores.</li><li>Lave bem as mãos e trate sempre a água antes de beber.</li></ul>' },
{ id: 'animais-morcegos', nome: 'Morcegos', desc: 'Não tocar e vacinar-se após mordida.', html:
'<p>Os morcegos são importantes para o ambiente, mas podem transmitir a raiva.</p>' +
'<ul><li>Não toque num morcego caído ou doente.</li><li>Se for mordido ou arranhado, lave a zona com água e sabão e procure um médico para avaliar a vacina.</li></ul>' },
{ id: 'animais-caes', nome: 'Cães desconhecidos', desc: 'Como reagir a um cão que se aproxima.', html:
'<p>A maioria dos cães não ataca, mas um cão com medo ou a proteger território pode reagir.</p>' +
'<ul><li>Fique parado, de lado, sem olhar fixamente para o cão.</li><li>Não corra: a corrida desperta o instinto de perseguição.</li><li>Afaste-se devagar quando o cão se acalmar.</li></ul>' },
{ id: 'animais-mosquitos', nome: 'Mosquitos e doenças', desc: 'Repelente, roupa e mosquiteiro.', html:
'<p>Os mosquitos transmitem doenças, sobretudo em zonas húmidas. Proteger-se é mais eficaz do que tratar depois.</p>' +
'<ul><li>Use roupa de manga comprida e calças ao entardecer.</li><li>Aplique repelente na pele exposta, seguindo o rótulo.</li><li>Durma com mosquiteiro ou afastado de zonas paradas de água.</li></ul>' }
]
};
