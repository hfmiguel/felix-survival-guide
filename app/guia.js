/* Sobre o guia: documentação (fontes e estado da verificação), técnica (funcionamento offline e dados)
   e usabilidade (como navegar e usar em emergência). */

var SOBRE_SECOES = [
  { key: 'documentacao', nome: 'Documentação' },
  { key: 'tecnica', nome: 'Técnica' },
  { key: 'usabilidade', nome: 'Usabilidade' }
];

function sobreDocumentacao() {
  return '<h2>Documentação</h2>' +
    '<h3>O que é este guia</h3>' +
    '<p>Um guia de campo de conhecimento geral para situações sem internet, comunicações nem serviços públicos. Não substitui formação prática, nem a orientação das autoridades.</p>' +
    '<h3>De onde vem o conteúdo</h3>' +
    '<p>Parte dos temas foi conferida com a Wikipédia em português. O resto foi escrito a partir de conhecimento geral e de fontes oficiais quando foi possível consultá-las.</p>' +
    '<h3>Pontos que devem ser conferidos na fonte antes de confiar</h3>' +
    '<p>Estes pontos vieram de pesquisa e de referências gerais. As fontes oficiais diretas nem sempre puderam ser abertas, por isso não os trate como confirmados.</p>' +
    '<ul class="dicas">' +
    '<li>RCP em adultos: 100 a 120 compressões por minuto, 5 a 6 cm (ERC, via INEM).</li>' +
    '<li>Engasgamento em adultos: 5 pancadas nas costas e 5 compressões abdominais (ERC).</li>' +
    '<li>Caça: carta de caçador, licença e seguro; épocas fixadas pelo ICNF.</li>' +
    '<li>Pesca em águas interiores: licença do ICNF.</li>' +
    '<li>Tamanhos mínimos de pesca marinha (DGRM, 2026), na ficha de Peixe e marisco.</li>' +
    '<li>PMR446: isento de licença em Portugal (ANACOM).</li>' +
    '</ul>' +
    '<h3>Ainda por confirmar</h3>' +
    '<ul class="dicas">' +
    '<li>Calorias dos alimentos: a tabela do INSA não pôde ser consultada.</li>' +
    '<li>Épocas de plantio: são de um calendário comercial, não oficial.</li>' +
    '<li>Queimaduras e fraturas: as fontes consultadas não cobriram estes temas.</li>' +
    '<li>Hipotermia e picadas: confirmadas só em parte.</li>' +
    '<li>Nova orientação do INEM de 2026: ainda não foi lida no texto oficial. Confronte as fichas de socorro com essa versão.</li>' +
    '<li>Dose de lixívia, racionamento de água e prazo de troca da água armazenada: usam referências gerais. Confirme no rótulo ou com a Proteção Civil.</li>' +
    '</ul>' +
    '<h3>Como reportar um erro</h3>' +
    '<p>Se encontrar um erro, anote o tema e o que está errado, e confirme com uma fonte oficial antes de corrigir. Num guia de socorros, um número errado é pior do que um espaço em branco.</p>';
}

function sobreTecnica() {
  return '<h2>Técnica</h2>' +
    '<h3>Funcionar sem internet</h3>' +
    '<ol class="steps"><li>No topo, use o botão <strong>Guardar para offline</strong> (disponível quando a página está online).</li><li>Descompacte o ZIP num sítio à sua escolha.</li><li>Abra o ficheiro <strong>index.html</strong> no navegador. Não precisa de servidor nem de instalação.</li></ol>' +
    '<p class="note">O conteúdo do ZIP ainda deve ser validado num aparelho sem ligação antes de depender dele.</p>' +
    '<h3>Onde ficam os dados</h3>' +
    '<ul class="dicas">' +
    '<li><strong>Pessoas e Listas</strong> ficam guardadas no próprio navegador deste aparelho (armazenamento local). Funcionam sem internet.</li>' +
    '<li>Com ligação e sessão iniciada, também são sincronizadas com a conta. Assim, aparecem noutro aparelho com a mesma conta.</li>' +
    '<li>Limpar os dados do navegador apaga o que está só neste aparelho. Guarde uma cópia em papel do que for essencial.</li>' +
    '<li>O percurso de navegação fica só na sessão e desaparece ao fechar a janela.</li>' +
    '</ul>' +
    '<h3>Atualizar</h3>' +
    '<p>Sempre que o guia mudar, guarde de novo o ZIP. Uma versão antiga não recebe as correções.</p>' +
    '<h3>Imprimir</h3>' +
    '<p>O botão Imprimir esconde o menu e abre todas as secções, para a impressão sair completa.</p>';
}

function sobreUsabilidade() {
  return '<h2>Usabilidade</h2>' +
    '<h3>Como navegar</h3>' +
    '<ul class="dicas">' +
    '<li><strong>Menu:</strong> o botão Menu, no topo, abre a lista completa. A secção atual aparece ao lado do botão.</li>' +
    '<li><strong>Barra inferior:</strong> as áreas (Essenciais, Água, Natureza, Técnica) ficam sempre à mão, com o polegar.</li>' +
    '<li><strong>Buscar:</strong> escreva duas letras ou mais. A busca ignora acentos.</li>' +
    '<li><strong>Dentro de uma ficha:</strong> o sumário «Nesta ficha» leva diretamente à secção que procura. A primeira secção está sempre aberta.</li>' +
    '<li><strong>Ver também:</strong> ligações para temas relacionados, no fim das páginas.</li>' +
    '</ul>' +
    '<h3>Em emergência</h3>' +
    '<ul class="dicas">' +
    '<li><strong>SOS:</strong> dez passos, por ordem, para começar sem ler o resto do guia.</li>' +
    '<li><strong>Luz vermelha:</strong> no menu. Protege a visão noturna e, em alguns ecrãs, pode poupar bateria. Fica guardada neste aparelho.</li>' +
    '<li><strong>Abrigo:</strong> o resumo de pessoas e de listas traz estimativas e dicas, sem precisar de cálculos.</li>' +
    '</ul>' +
    '<h3>Ler com pouco tempo</h3>' +
    '<p>Comece pelas fichas com o sumário e pela secção marcada «ler primeiro». O resto pode esperar.</p>';
}

function renderSobre(sub) {
  var nav = '<nav class="sub-tabs" aria-label="Secções sobre o guia">' +
    SOBRE_SECOES.map(function (s) {
      return '<a href="#sobre-' + s.key + '"' + (s.key === sub ? ' aria-current="page"' : '') + '>' + s.nome + '</a>';
    }).join('') + '</nav>';
  var corpo = sub === 'tecnica' ? sobreTecnica() : sub === 'usabilidade' ? sobreUsabilidade() : sobreDocumentacao();
  var nome = sub === 'tecnica' ? 'Técnica' : sub === 'usabilidade' ? 'Usabilidade' : 'Documentação';
  document.title = nome + ' · Sobre o guia · Manual';
  setCrumbs([{ text: 'Sobre o guia', href: '#sobre' }, { text: nome }]);
  return '<p class="eyebrow">Sobre o guia</p><h1>Sobre o guia</h1>' + nav + '<div class="article">' + corpo + '</div>';
}
