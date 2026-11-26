/* Guias passo a passo, com esquemas simplificados. Conhecimento geral: confirme com formação de primeiros socorros antes de confiar. */
if (NOS_CATEGORIAS.indexOf('Guias passo a passo') < 0) NOS_CATEGORIAS.push('Guias passo a passo');

var NOS_GUIAS = {
  'guia-agua-fervura': {
    nome: 'Purificar água por fervura', cat: 'Guias passo a passo',
    resumo: 'O método mais simples e fiável para tornar a água segura, sem químicos e sem equipamento.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 170" role="img" aria-label="Panela com bolhas a ferver">' +
        '<path class="m" d="M96 40 q-6 -8 0 -16 t0 -16"/><path class="m" d="M144 40 q-6 -8 0 -16 t0 -16"/>' +
        '<path class="s" d="M60 60 H180 V120 Q180 160 120 160 Q60 160 60 120 Z"/>' +
        '<line class="s" x1="50" y1="60" x2="190" y2="60"/>' +
        '<circle class="s" cx="100" cy="100" r="6"/><circle class="s" cx="130" cy="120" r="8"/><circle class="s" cx="112" cy="138" r="5"/>' +
        '<path class="a" d="M86 178 Q72 160 84 150 Q88 160 92 154 Q100 142 106 150 Q116 162 110 178 Z"/>' +
        '<text class="t" x="120" y="22" text-anchor="middle">bolhas grandes e contínuas</text></svg>' +
        '<figcaption>Ferver até ter bolhas grandes e contínuas, que sobem à superfície.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Se a água estiver turva, filtre-a primeiro com pano limpo, para tirar a sujidade mais grossa.</div></li><li><div>Leve a água à ebulição forte, com bolhas grandes e contínuas.</div></li><li><div>Mantenha a fervura pelo menos 5 minutos, segundo a Wikipédia (pt). Algumas recomendações falam em 1 minuto; com dúvida, ferva mais.</div></li><li><div>Retire do lume e deixe arrefecer com a tampa.</div></li><li><div>Guarde num recipiente limpo, com tampa, e use dentro de poucos dias.</div></li></ol>'],
      ['Erros comuns', '<ul><li>Ferver só até aparecerem pequenas bolhas nas paredes da panela. Isso não chega.</li><li>Guardar a água num recipiente sujo, o que volta a contaminá-la.</li><li>Achar que água limpa à vista está segura. Só a fervura confirma.</li></ul>']
    ]
  },
  'guia-torniquete': {
    nome: 'Aplicar um torniquete', cat: 'Guias passo a passo',
    resumo: 'Último recurso para parar uma hemorragia grave num braço ou perna, quando a pressão direta não chega.',
    secoes: [
      ['Quando usar', '<div class="warn"><p class="warn-label">Atenção</p><p>Use só se a hemorragia for grave, num braço ou perna, e a pressão direta não parar o sangue. Um torniquete mal usado pode causar lesões graves.</p></div>'],
      ['Como se parece', '<figure><svg viewBox="0 0 240 150" role="img" aria-label="Torniquete num braço">' +
        '<path class="s" d="M20 70 H220 M20 100 H220"/>' +
        '<rect class="as" x="100" y="58" width="30" height="54" rx="4"/>' +
        '<line class="s" x1="120" y1="58" x2="120" y2="20"/><line class="s" x1="108" y1="20" x2="132" y2="20"/>' +
        '<text class="t" x="120" y="14" text-anchor="middle">pau de alavanca</text>' +
        '<text class="ta" x="120" y="136" text-anchor="middle">torniquete a 5 a 7 cm acima da ferida</text></svg>' +
        '<figcaption>Esquema: a tira à volta do membro, com um pau a torcer até parar o sangue.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Pressione a ferida com pano limpo, com força, durante vários minutos.</div></li><li><div>Se não parar, coloque a tira 5 a 7 cm acima da ferida, nunca sobre uma articulação.</div></li><li><div>Aperte a tira e faça um nó. Passe um pau por baixo do nó e torça até o sangue parar.</div></li><li><div>Prenda o pau para não desapertar.</div></li><li><div>Anote a hora em que aplicou o torniquete e não o solte.</div></li><li><div>Leve a pessoa para cuidados médicos o mais depressa possível.</div></li></ol>'],
      ['Improvisar', '<p>Serve um cinto, uma tira de tecido resistente ou uma corda larga. O pau pode ser qualquer vara firme.</p>']
    ]
  },
  'guia-orientacao-sol': {
    nome: 'Orientar-se pelo sol', cat: 'Guias passo a passo',
    resumo: 'Descobrir o oeste, o leste e o norte com uma vara e uma manhã de sol.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 240 170" role="img" aria-label="Método da sombra">' +
        '<line class="s" x1="20" y1="130" x2="220" y2="130"/>' +
        '<line class="s" x1="120" y1="130" x2="120" y2="50"/>' +
        '<line class="m" x1="120" y1="130" x2="50" y2="130"/>' +
        '<line class="m" x1="120" y1="130" x2="190" y2="130"/>' +
        '<circle class="k" cx="50" cy="130" r="4"/><circle class="k" cx="190" cy="130" r="4"/>' +
        '<text class="t" x="50" y="150" text-anchor="middle">oeste</text>' +
        '<text class="t" x="190" y="150" text-anchor="middle">leste</text>' +
        '<text class="ta" x="120" y="40" text-anchor="middle">vara</text></svg>' +
        '<figcaption>Esquema: a sombra da vara marca o oeste de manhã e o leste à tarde.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Finque uma vara reta e direita no chão, num sítio plano e com sol.</div></li><li><div>Marque a ponta da sombra com uma pedra. Esta primeira marca é o oeste.</div></li><li><div>Espere cerca de 15 minutos, até a sombra se mover, e marque de novo a ponta.</div></li><li><div>Trace uma linha entre as duas marcas. Ela vai de oeste para leste.</div></li><li><div>O norte fica perpendicular a essa linha. No hemisfério norte, fica do lado esquerdo de quem olha para leste.</div></li></ol>'],
      ['Atenção', '<p>O método é aproximado e falha perto do meio-dia e em dias nublados. Confirme com outra referência, como a Estrela Polar, quando for possível.</p>']
    ]
  },
  'guia-sinal-sos': {
    nome: 'Enviar sinal SOS', cat: 'Guias passo a passo',
    resumo: 'Pedir ajuda a quem procura, com uma lanterna, um apito ou batidas.',
    secoes: [
      ['Como se parece', '<figure><svg viewBox="0 0 260 110" role="img" aria-label="Sinal SOS em luz e som">' +
        '<rect class="k" x="10" y="50" width="22" height="22" rx="4"/><rect class="k" x="40" y="50" width="22" height="22" rx="4"/><rect class="k" x="70" y="50" width="22" height="22" rx="4"/>' +
        '<rect class="a" x="110" y="50" width="50" height="22" rx="4"/><rect class="a" x="170" y="50" width="50" height="22" rx="4"/><rect class="a" x="230" y="50" width="20" height="22" rx="4"/>' +
        '<text class="ta" x="10" y="100">···</text><text class="ta" x="110" y="100">−−−</text><text class="ta" x="210" y="100">···</text></svg>' +
        '<figcaption>Esquema: três curtos, três longos, três curtos. Cada bloco é um sinal de luz, som ou batida.</figcaption></figure>'],
      ['Passo a passo', '<ol class="steps"><li><div>Escolha um sítio alto e visível, longe de árvores.</div></li><li><div>Faça três sinais curtos: uma pausa curta entre eles.</div></li><li><div>Faça três sinais longos, com a mesma pausa curta.</div></li><li><div>Faça três sinais curtos de novo, para fechar o SOS.</div></li><li><div>Espere um minuto e repita. Quem procura precisa de tempo para ver e ouvir.</div></li></ol>'],
      ['Com que material', '<ul><li>Lanterna: curto é um clarão rápido, longo é mantê-la acesa.</li><li>Apito: curto é um sopro breve, longo é um sopro contínuo.</li><li>Batidas em metal ou pedra: a mesma lógica.</li></ul><p class="note">Para a tabela completa de letras e números, veja o <a class="no-link" href="#morse">Código Morse</a>.</p>']
    ]
  }
};

Object.keys(NOS_GUIAS).forEach(function (k) { NOS[k] = NOS_GUIAS[k]; });
