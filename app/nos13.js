/* Energia: o básico da eletricidade, produzir, armazenar, usar e segurança elétrica, sem rede.
   Valores são estimativas de planeamento: confirme sempre o rótulo do equipamento. */

var NOS_ENERGIA = {
  'en-basico': {
    nome: 'O básico da eletricidade', cat: 'Energia',
    resumo: 'Três grandezas explicam quase tudo: tensão, corrente e potência. Com elas, percebe quanto pode ligar e por quanto tempo.',
    secoes: [
      ['As grandezas', '<ul><li><strong>Tensão (V, volt):</strong> a força que empurra a corrente. Os pontos de 12 V são típicos de baterias de carro; as tomadas em Portugal dão 230 V.</li><li><strong>Corrente (A, ampere):</strong> a quantidade que passa por segundo.</li><li><strong>Potência (W, watt):</strong> o trabalho feito. Potência = tensão × corrente.</li><li><strong>Energia (Wh, watt-hora):</strong> potência × horas. É isto que as baterias guardam.</li></ul>'],
      ['Conta rápida', '<p>Um aparelho de 10 W ligado 5 horas gasta 50 Wh. Uma bateria de 12 V e 100 Ah guarda cerca de 1200 Wh no total, mas o valor aproveitável depende do tipo de bateria (ver Armazenar).</p>']
    ]
  },
  'en-solar': {
    nome: 'Painel solar', cat: 'Energia',
    resumo: 'Um painel converte luz em eletricidade. Com sol forte, dá o suficiente para carregar equipamentos pequenos e uma bateria.',
    secoes: [
      ['O que é', '<p>Um painel solar é um conjunto de células que convertem a luz do sol em corrente contínua. Não guarda energia: se não tiver bateria, a energia só serve enquanto houver sol.</p>'],
      ['O sistema mínimo', '<ol class="steps"><li><strong>Painel:</strong> produz eletricidade quando há luz.</li><li><strong>Regulador de carga:</strong> protege a bateria de sobrecarga. Sem ele, a bateria estraga-se.</li><li><strong>Bateria:</strong> guarda a energia para as horas sem sol (ver {{en-baterias|baterias}}).</li><li><strong>Consumo:</strong> lâmpadas LED, rádio e carregadores, de preferência com inversor (ver {{en-inversor|inversor}}).</li></ol>'],
      ['Estimativa', '<p>Um painel de 100 W, em dia de sol, costuma dar cerca de 300 a 500 Wh por dia. É uma estimativa: a época, a orientação e a sujidade mudam o valor.</p>'],
      ['Cuidados', '<ul><li><strong>Nunca ligue um painel diretamente a um telemóvel ou a um aparelho sem regulador.</strong></li><li>Limpe o painel e oriente-o para sul, a inclinação aproximada da latitude.</li></ul>'],
      ['Se não tiver painel', '<ul><li><strong>Painel portátil dobrável com regulador incluído:</strong> é a opção mais simples e segura para uma casa ou um abrigo.</li><li><strong>Painel usado de sistema solar:</strong> aceitável se testar a tensão em sol forte antes de o ligar à bateria.</li><li><strong>Sem painel e sem sol suficiente:</strong> use o {{en-dinamo|dínamo}} para pouca energia, ou carregue as baterias com antecedência numa fonte que tenha.</li></ul><p><strong>Não tente fazer um painel solar em casa.</strong> As células de silício exigem processo industrial. As «células caseiras» de demonstração (sumo, cobre, óxido de cobre) dão correntes tão pequenas que não carregam nada útil (conhecimento geral, não confirmado em fonte oficial).</p>']
    ]
  },
  'en-dinamo': {
    nome: 'Dínamo e gerador de bicicleta', cat: 'Energia',
    resumo: 'Pedalar gera eletricidade. Dá pouca potência, mas chega para carregar um rádio ou uma lanterna.',
    secoes: [
      ['O que é', '<p>Um dínamo é um gerador pequeno: um íman a girar dentro de uma bobina de fio. A variação do campo magnético cria corrente elétrica (indução). Por isso, quanto mais depressa roda, mais tensão dá. O dínamo da bicicleta dá corrente alternada, por isso precisa de um regulador antes de carregar um equipamento USB (5 V contínua).</p>'],
      ['Como montar', '<ol class="steps"><li>Ligue o gerador (dínamo ou motor de corrente contínua) à roda por uma correia ou pelo próprio pneu.</li><li>Ligue a saída a um carregador USB com regulador, ou a uma bateria através de regulador.</li><li>Pedale de forma constante. Pouca velocidade dá pouca energia.</li></ol>'],
      ['Como improvisar', '<ul><li><strong>Motor de corrente contínua pequeno</strong> (de brinquedo, impressora ou ventoinha velha) pode servir de gerador: faça-o girar por uma correia ligada à roda.</li><li>Teste com um multímetro: com rotação constante, a tensão deve ser estável. Se oscilar muito, a rotação não é regular.</li><li>Ligue a saída a um regulador USB antes de qualquer equipamento.</li><li>Fixe tudo bem: correia tensa, peças longe da roda e sem nada solto.</li></ul><p>Um dínamo feito em casa dá muito menos e é menos seguro do que um comprado. Se a fonte for para algo essencial, compre o dínamo ou o gerador de manivela já feitos.</p>'],
      ['Limites', '<p>Um adulto consegue, com esforço contínuo, uma potência modesta, e só durante alguns minutos. Use-o para carregar pequenos equipamentos, não para ligar grandes consumos.</p>'],
      ['Alternativas', '<ul><li>{{en-solar|Painel solar}} com regulador.</li><li>Rádio ou lanterna de manivela, que funcionam sem bateria.</li><li>Pilhas recarregáveis carregadas pelo dínamo ao longo de vários dias de pedaladas curtas.</li></ul>']
    ]
  },
  'en-combustao': {
    nome: 'Geradores a combustível', cat: 'Energia',
    resumo: 'Um gerador a gasolina ou gasóleo dá muita potência, mas emite monóxido de carbono, que mata sem avisar.',
    fontes: ['osha-gerador-seguro', 'osha-gerador-aterramento'],
    secoes: [
      ['O que é', '<p>Um gerador junta um motor a combustão com um alternador. O motor queima o combustível e roda o alternador, que produz eletricidade. A potência indicada é o máximo; em uso contínuo, convém ficar abaixo dela.</p>'],
      ['Regras de ouro', '<ul><li><strong>Nunca use um gerador dentro de casa, numa garagem, num abrigo ou numa tenda.</strong> Deve ficar ao ar livre, longe de janelas e portas.</li><li>Instale um detetor de monóxido de carbono se usar gerador em casa.</li><li>Não encha o combustível com o motor quente. Guarde o combustível num bidão próprio, longe de fogo.</li></ul>'],
      ['Que combustível', '<p>Use o combustível indicado no manual: normalmente gasolina sem chumbo ou gasóleo, conforme o motor. Não use gasolina de mistura (2 tempos) num motor de 4 tempos, nem o contrário. Guarde o combustível em bidão homologado, num local ventilado e longe de calor.</p>'],
      ['Ligar', '<p>Ligue só o necessário e use uma extensão própria, sem sobrecarga. Ligue o gerador à instalação da casa só com um quadro de transferência, para não alimentar a rede ao contrário.</p>'],
      ['Se não tiver combustível', '<ul><li><strong>Não tente fabricar gasolina, gasóleo, álcool ou biodiesel para queimar.</strong> A destilação e as reações químicas para fazer combustível são perigosas (fogo, explosão, vapores tóxicos) e não compensam.</li><li>Alternativas reais: {{en-solar|painel solar}}, {{en-dinamo|dínamo}} e {{en-baterias|baterias}} carregadas com antecedência.</li><li>Guarde o combustível que já tem, em quantidade pequena e segura, para as horas em que o gerador for indispensável.</li></ul>'],
      ['Construir ou improvisar?', '<p><strong>Não construa nem improvise um gerador a combustão.</strong> O motor junta três riscos que não se controlam em casa: gases de escape com monóxido de carbono, combustível inflamável e ligações elétricas que podem alimentar a rede ao contrário e ferir quem está a reparar a rede.</p><p>O que se pode fazer em vez disso:</p><ul><li>Comprar um gerador portátil já fabricado e usá-lo nas regras acima.</li><li>Para energia sem combustível, usar um {{en-solar|painel solar}} com regulador e bateria, ou um {{en-dinamo|dínamo de bicicleta}} para pouca potência.</li></ul><p>Fontes: ver «Fontes» no fim desta ficha.</p>']
    ]
  },
  'en-baterias': {
    nome: 'Baterias: guardar energia', cat: 'Energia',
    resumo: 'Chumbo-ácido e lítio são os tipos mais comuns. Cada um tem regras próprias de carga, descarga e ventilação.',
    secoes: [
      ['Tipos', '<ul><li><strong>Chumbo-ácido (carro, solar antiga):</strong> barata e robusta. Só se deve descarregar até cerca de metade, senão estraga-se. Liberta gases na carga: ventile.</li><li><strong>Lítio (LiFePO4 ou similares):</strong> mais cara, mas aguenta muito mais ciclos e descarga profunda. Exige um sistema de gestão (BMS).</li></ul>'],
      ['Guardar', '<ul><li>Guarde carregada, num sítio seco, fresco e ventilado. Calor e frio extremo estragam-na.</li><li>Recarregue a cada poucos meses, mesmo sem uso.</li><li>Nunca carregue uma bateria danificada, inchada ou a deitar cheiro: afaste-a de materiais inflamáveis.</li></ul>']
    ]
  },
  'en-pilhas-guardar': {
    nome: 'Pilhas: escolher e guardar', cat: 'Energia',
    resumo: 'Pilhas alcalinas duram para emergências. Recarregáveis compensam se tiver como carregá-las.',
    secoes: [
      ['Regras', '<ul><li>Não misture pilhas novas com usadas, nem tipos diferentes, no mesmo aparelho.</li><li>Tire as pilhas de aparelhos que não vai usar durante muito tempo.</li><li>Guarde-as num sítio seco e fresco, de preferência nas embalagens, para não criar curto-circuito entre os polos.</li></ul>'],
      ['Verificar', '<p>Um voltímetro simples mostra o estado. Uma pilha AA nova tem cerca de 1,5 V. Abaixo de cerca de 1,2 V, já está gasta para a maioria dos aparelhos.</p>']
    ]
  },
  'en-inversor': {
    nome: 'Inversor: de 12 V para 230 V', cat: 'Energia',
    resumo: 'O inversor transforma a corrente da bateria em corrente de tomada. Perde energia no processo, por isso conte com menos do que a bateria tem.',
    secoes: [
      ['Como escolher', '<ul><li>Escolha a potência pelo maior aparelho que quer ligar. Um inversor de 300 W não liga um aquecedor de 1000 W.</li><li>Prefira inversores de onda sinusoidal pura para aparelhos eletrónicos sensíveis.</li><li>Desligue o inversor quando não o usa: mesmo em vazio, consome energia.</li></ul>']
    ]
  },
  'en-carregar': {
    nome: 'Carregar telemóvel e rádio', cat: 'Energia',
    resumo: 'A maioria dos telemóveis carrega a 5 V por USB. Com uma bateria de reserva, o cálculo é simples.',
    secoes: [
      ['Cálculo', '<ol class="steps"><li>Veja a capacidade da bateria de reserva, em mAh. Ex.: 10 000 mAh com tensão nominal de 3,7 V = cerca de 37 Wh.</li><li>Um telemóvel tem uma bateria de cerca de 3000 a 4000 mAh a 3,7 V, ou seja, cerca de 11 a 15 Wh.</li><li>Conte com perdas de cerca de 20 a 30% na carga. Num caso assim, uma bateria de reserva carrega um telemóvel umas duas a três vezes.</li></ol>'],
      ['Poupar', '<ul><li>Ponha o telemóvel em modo de poupança e desligue Wi-Fi e dados.</li><li>Reduza o brilho do ecrã e feche aplicações em segundo plano.</li></ul>']
    ]
  },
  'en-seguranca': {
    nome: 'Segurança elétrica', cat: 'Energia',
    resumo: 'A eletricidade mata sem aviso. Corte a fonte antes de tocar em qualquer coisa que esteja ligada.',
    secoes: [
      ['Regras', '<ul><li><strong>Nunca toque em fios partidos ou danificados.</strong> Corte a fonte primeiro.</li><li><strong>Água e eletricidade não se misturam.</strong> Não mexa em equipamentos com as mãos molhadas, nem perto de poças.</li><li>Não sobrecarregue extensões nem tomadas: uma ligação para vários aparelhos grandes aquece.</li><li>Use fichas e cabos em bom estado. Substitua os que aquecem ou cheiram a queimado.</li></ul>'],
      ['Em caso de incêndio elétrico', '<p>Corte a corrente pelo quadro se for seguro. Nunca use água sobre um equipamento ligado. Use um extintor de pó ou uma manta de incêndio, e saia se o fogo não ceder.</p>']
    ]
  },
  'en-choque': {
    nome: 'Choque elétrico: o que fazer', cat: 'Energia',
    resumo: 'Não toque na vítima enquanto ela estiver ligada à corrente. Primeiro corte a fonte, depois avalie a respiração e peça ajuda.',
    secoes: [
      ['Passos', '<ol class="steps"><li><strong>Corte a corrente</strong> no quadro ou na tomada. Se não conseguir, afaste a fonte com material isolante seco, como madeira, plástico ou borracha.</li><li>Só depois de a vítima estar livre da corrente, avalie a consciência e a respiração.</li><li>Se não respira normalmente, comece RCP (ver a ficha de RCP) e ligue ao 112.</li><li>Se está consciente, deite-a numa posição confortável e mantenha-a aquecida. Procure ajuda médica, mesmo que pareça bem: o choque pode causar lesões internas.</li></ol>']
    ]
  }
};

Object.keys(NOS_ENERGIA).forEach(function (k) { NOS[k] = NOS_ENERGIA[k]; });

var ENERGIA_CATEGORIA = {
  id: 'energia',
  nome: 'Energia',
  desc: 'Eletricidade sem rede: o básico, produzir, armazenar, usar e manter tudo seguro.',
  subs: [
    { id: 'energia-basico', nome: 'O básico', desc: 'Tensão, corrente, potência e como fazer contas.',
      itens: ['en-basico'],
      html: '<p>Antes de produzir ou guardar energia, convém perceber as grandezas. Com três números, faz as contas do que precisa.</p>' },
    { id: 'energia-produzir', nome: 'Produzir', desc: 'Painel solar, dínamo de bicicleta e geradores a combustível.',
      itens: ['en-solar', 'en-dinamo', 'en-combustao'],
      html: '<p>Escolha a fonte pelo que precisa: o solar é silencioso e seguro, o dínamo serve para pouca energia, e o gerador dá muita potência com risco de monóxido.</p>' },
    { id: 'energia-armazenar', nome: 'Armazenar', desc: 'Baterias e pilhas: tipos, carga e cuidados.',
      itens: ['en-baterias', 'en-pilhas-guardar'],
      html: '<p>Guardar energia é tão importante como produzi-la. Cada tipo de bateria tem regras próprias.</p>' },
    { id: 'energia-usar', nome: 'Usar', desc: 'Inversor, carregar telemóvel e rádio, poupar energia.',
      itens: ['en-inversor', 'en-carregar'],
      html: '<p>Ligue só o que precisa, e calcule antes. A energia de reserva acaba mais depressa do que parece.</p>' },
    { id: 'energia-seguranca', nome: 'Segurança elétrica', desc: 'Regras de segurança e o que fazer em caso de choque.',
      itens: ['en-seguranca', 'en-choque'],
      html: '<p>A eletricidade é o risco mais silencioso de uma emergência em casa ou no abrigo.</p>' }
  ]
};
