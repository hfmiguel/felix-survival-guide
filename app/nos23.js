/* Inteligência artificial no computador, sem internet: correr modelos (usar) e treinar ou ajustar (construir).
   Baseado na documentação oficial do llama.cpp, do Ollama, do nanoGPT e da Unsloth (ver bd/fontes.json).
   Os tempos e requisitos são os dos autores, não medidos aqui. Confirme os comandos antes de depender deles. */

function iaCodigo(t) {
  return '<pre class="inf-codigo" style="overflow-x:auto;background:var(--surface);border:1.5px solid var(--ink);padding:10px;font-family:var(--f-mono);font-size:13px;line-height:1.45;white-space:pre;margin:0 0 14px"><code>' +
    t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre>';
}

var NOS_IA23 = {
  'inf-ia-ollama': {
    nome: 'Correr um modelo com o Ollama', cat: 'Informática',
    resumo: 'A forma mais simples de ter um assistente de texto no computador. Descarrega-se o modelo uma vez e depois ele corre do disco.',
    fontes: ['ollama-faq'],
    nota_fontes: 'Por confirmar no seu computador: que o modelo responde com a rede desligada. A lista de modelos e os seus tamanhos mudam: confirme no site do Ollama.',
    secoes: [
      ['Passos', `<ol class="steps"><li><div>Instale o Ollama a partir do site oficial, conforme o seu sistema.</div></li><li><div>Com internet, descarregue um modelo pequeno, que caiba na memória do seu computador: <code>ollama run NOME-DO-MODELO</code>.</div></li><li><div>Depois de descarregado, o modelo fica no disco. Desligue a rede e volte a correr o mesmo comando para confirmar.</div></li></ol>`],
      ['Onde ficam os modelos', `<ul><li><strong>macOS:</strong> <code>~/.ollama/models</code></li><li><strong>Linux:</strong> <code>/usr/share/ollama/.ollama/models</code></li><li><strong>Windows:</strong> <code>C:\\Users\\SEU-NOME\\.ollama\\models</code></li></ul><p>Para mudar a pasta, defina a variável de ambiente <code>OLLAMA_MODELS</code>. Ajuda quando o disco do sistema é pequeno.</p>`],
      ['Modo só local', `<p>Para desligar as funções da nuvem, defina <code>OLLAMA_NO_CLOUD=1</code>, ou ponha <code>"disable_ollama_cloud": true</code> em <code>~/.ollama/server.json</code> e reinicie. Perde-se o acesso aos modelos da nuvem e à pesquisa na web. O que sobra corre só no seu computador.</p>`],
      ['Janela de contexto', `<p>O contexto é quanto texto o modelo tem em conta de uma vez. Mais contexto gasta mais memória. Defina-o no arranque do servidor com <code>OLLAMA_CONTEXT_LENGTH=8192</code>, ou dentro do <code>ollama run</code> com <code>/set parameter num_ctx 4096</code>.</p>`],
      ['Atenção', `<div class="warn"><p class="warn-label">Atenção</p><p>Descarregar um modelo exige internet e espaço livre no disco. Os modelos grandes ocupam vários gigabytes. Faça isso antes de precisar.</p></div>`]
    ]
  },

  'inf-ia-llamacpp': {
    nome: 'Compilar o llama.cpp', cat: 'Informática',
    resumo: 'Construir o motor de inferência a partir do código. Dá mais trabalho do que o Ollama, mas fica a saber exatamente o que está a correr.',
    fontes: ['llamacpp-build'],
    nota_fontes: 'Os comandos são os do documento oficial de 2 de novembro de 2026. Por confirmar: os passos para placa gráfica, que dependem do fabricante e da versão dos drivers.',
    secoes: [
      ['Preparar', `<ul><li><strong>Linux e macOS:</strong> git, CMake e um compilador C++ instalados.</li><li><strong>Windows:</strong> Visual Studio 2022 com a carga de trabalho «Desktop development with C++», que inclui CMake e Git. Use sempre a Developer Command Prompt ou o PowerShell do VS 2022.</li></ul>`],
      ['Compilar', `${iaCodigo('git clone https://github.com/ggml-org/llama.cpp\ncd llama.cpp\ncmake -B build\ncmake --build build --config Release -j 8')}<p>O <code>-j 8</code> compila com 8 processos em paralelo. Ajuste ao número de núcleos do seu processador.</p>`],
      ['Correr', `${iaCodigo('build/bin/llama-cli -m caminho/para/modelo.gguf')}<p>O ficheiro <code>.gguf</code> é o modelo. Para um servidor compatível com a API da OpenAI, use <code>build/bin/llama-server --model caminho/para/modelo.gguf</code>. No Windows, o programa pode estar em <code>build\\bin\\Release\\</code>.</p>`],
      ['Placa gráfica sem memória', `<p>Numa placa Nvidia, em Linux, <code>GGML_CUDA_ENABLE_UNIFIED_MEMORY=1</code> permite usar a RAM do sistema quando a memória da placa se esgota, em vez de falhar. Tende a ficar mais lento, mas não cai.</p>`]
    ]
  },

  'inf-ia-quantizacao': {
    nome: 'Escolher o modelo: tamanho, memória e quantização', cat: 'Informática',
    resumo: 'Um modelo tem de caber na memória, com folga para a conversa. A quantização comprime os números do modelo para ocupar menos, com alguma perda de qualidade.',
    fontes: ['llamacpp-build', 'unsloth-finetuning'],
    nota_fontes: 'Por confirmar: o tamanho exato de cada ficheiro e a perda de qualidade por nível, que dependem do modelo. Os 75 % de poupança vêm da Unsloth, num caso de treino.',
    secoes: [
      ['Regra prática', `<ul><li>Um número com 4 bits ocupa um quarto do espaço de um com 16 bits. Por isso a quantização 4-bit é tão usada.</li><li>O ficheiro tem de caber na RAM (ou na placa gráfica), e ainda sobra espaço para a conversa.</li><li>Comece por um modelo pequeno. Se a resposta demorar muito, o modelo é grande demais para a sua máquina.</li></ul>`],
      ['Ler o nome do ficheiro', `<p>Os ficheiros <code>.gguf</code> trazem no nome o nível de quantização, por exemplo Q4 ou Q8. Quanto mais baixo o número, menor o ficheiro e menos precisa a resposta. Q4 é um compromisso comum entre tamanho e qualidade.</p>`],
      ['Treinar e usar na mesma precisão', `<p>A Unsloth explica que treinar e servir na mesma precisão ajuda a manter a qualidade. Se o modelo vai correr em 4 bits, treine em 4 bits.</p>`],
      ['Atenção', `<div class="warn"><p class="warn-label">Atenção</p><p>Um modelo que cabe mas responde devagar não serve para uso real. Teste com uma pergunta curta e cronometre a resposta antes de confiar nele.</p></div>`]
    ]
  },

  'inf-ia-nanogpt': {
    nome: 'Treinar um modelo pequeno do zero (nanoGPT)', cat: 'Informática',
    resumo: 'Um modelo de caracteres aprende o estilo de Shakespeare em poucos minutos, até num portátil sem placa gráfica. Serve para perceber o treino, não para conversar.',
    fontes: ['nanogpt-readme'],
    nota_fontes: 'O autor marcou o repositório como antigo e substituído pelo nanochat (novembro de 2025). Os tempos e perdas são os do README, não medidos aqui.',
    secoes: [
      ['Preparar', `<p>Precisa de Python. Descarregue o código e instale as dependências:</p>${iaCodigo('git clone https://github.com/karpathy/nanoGPT\ncd nanoGPT\npip install torch numpy transformers datasets tiktoken wandb tqdm')}<p>Depois prepare os dados de Shakespeare, que criam os ficheiros <code>train.bin</code> e <code>val.bin</code>:</p>${iaCodigo('python data/shakespeare_char/prepare.py')}`],
      ['Treinar com placa gráfica', `<p>Com uma GPU, o autor treina este modelo pequeno em cerca de 3 minutos, numa A100:</p>${iaCodigo('python train.py config/train_shakespeare_char.py')}`],
      ['Treinar só com processador', `<p>Num portátil sem GPU, o README sugere valores menores:</p>${iaCodigo('python train.py config/train_shakespeare_char.py --device=cpu --compile=False --eval_iters=20 --log_interval=1 --block_size=64 --batch_size=12 --n_layer=4 --n_head=4 --n_embd=128 --max_iters=2000 --lr_decay_iters=2000 --dropout=0.0')}<p>Segundo o README, demora cerca de 3 minutos, com perda de 1,88 e amostras ainda sem sentido. É o esperado. No Mac com Apple Silicon, use <code>--device=mps</code> para a GPU integrada.</p>`],
      ['Gerar texto', `${iaCodigo('python sample.py --out_dir=out-shakespeare-char --device=cpu')}<p>O modelo só escreve no estilo de Shakespeare, porque foi treinado só nisso.</p>`],
      ['Ajustar em vez de treinar do zero', `<p>O mesmo código ajusta um modelo GPT-2 já treinado, com uma taxa de aprendizagem menor. O README diz que, numa GPU, pode levar só alguns minutos.</p>`],
      ['Atenção', `<div class="warn"><p class="warn-label">Atenção</p><p>Se a instalação falhar com erros do <code>torch.compile</code>, acrescente <code>--compile=False</code> aos comandos. Fica mais lento, mas corre.</p></div>`]
    ]
  },

  'inf-ia-lora': {
    nome: 'Ajustar um modelo existente com LoRA e QLoRA', cat: 'Informática',
    resumo: 'Em vez de treinar um modelo inteiro, treina-se uma camada pequena por cima de um modelo já pronto. Poupa memória e tempo, e é o ponto de partida mais prático.',
    fontes: ['unsloth-finetuning'],
    nota_fontes: 'Os números de memória e o requisito de 3 GB de VRAM são do fabricante (Unsloth), não testados aqui. Confirme no seu hardware.',
    secoes: [
      ['Como funciona', `<ul><li><strong>LoRA:</strong> o modelo original fica congelado e treinam-se duas matrizes finas, A e B, por cima dos pesos. Otimiza-se cerca de 1 % dos valores.</li><li><strong>QLoRA:</strong> o mesmo, mas o modelo base é comprimido para 4 bits, o que poupa cerca de 75 % de memória.</li></ul><p>O ajuste completo é pesado e, segundo a Unsloth, normalmente desnecessário.</p>`],
      ['O que precisa', `<ul><li>Windows ou Linux. A Unsloth instala-se com <code>pip install unsloth</code>. No Windows, siga o guia de instalação próprio.</li><li>Uma placa gráfica com memória suficiente. A Unsloth diz que o QLoRA funciona com 3 GB de VRAM nos seus notebooks.</li><li>Um modelo base pequeno e de instrução, como o Llama 3.1 (8B), para começar.</li></ul>`],
      ['Os dados', `<p>Prepare pares de pergunta e resposta. A qualidade pesa mais do que a quantidade: um conjunto pequeno e bem escrito ensina melhor do que muito texto mal estruturado. Pode gerar pares com um modelo local, mas revise-os à mão.</p>`],
      ['Treinar', `<p>Os valores por defeito da Unsloth servem para começar:</p><ul><li>taxa de aprendizagem <code>2e-4</code>; baixe para <code>1e-4</code> ou <code>5e-5</code> se o treino for instável;</li><li><code>max_steps = 60</code> para um teste rápido; num treino completo, <code>num_train_epochs = 1</code> a 3;</li><li>lotes: <code>per_device_train_batch_size = 2</code> e <code>gradient_accumulation_steps = 4</code>.</li></ul><p>A perda deve descer. Se chegar a zero, pode ser sobreajuste: teste com perguntas que não estavam no treino.</p>`],
      ['Guardar e usar', `<p>O resultado é um adaptador LoRA de cerca de 100 MB, que só faz sentido junto com o modelo base. Para o usar no Ollama, no LM Studio ou no llama.cpp, converta-o para GGUF com o llama.cpp, como indica a Unsloth.</p>`],
      ['Atenção', `<div class="warn"><p class="warn-label">Atenção</p><p>Não comece pelo ajuste completo. Se o LoRA não resultar, o completo também não resolve: o problema costuma estar nos dados ou nos parâmetros.</p></div>`]
    ]
  }
};

Object.keys(NOS_IA23).forEach(function (k) { NOS[k] = NOS_IA23[k]; });

/* Duas subsecções novas na categoria Informática (o merge com CATS faz-se no script principal) */
var EXTRA_SUBS23 = {
  informatica: [
    { id: 'informatica-ia-usar', nome: 'Inteligência artificial: correr modelos', desc: 'Modelos de linguagem no seu computador, sem internet.',
      itens: ['inf-ia-ollama', 'inf-ia-llamacpp', 'inf-ia-quantizacao'],
      html: '<p>Primeiro descarrega-se o modelo, o que precisa de rede. Depois ele fica no disco e responde offline. Comece pelo mais simples e só depois compile o motor.</p>' },
    { id: 'informatica-ia-construir', nome: 'Inteligência artificial: treinar e ajustar', desc: 'Treinar um modelo pequeno do zero e ajustar um modelo existente.',
      itens: ['inf-ia-nanogpt', 'inf-ia-lora'],
      html: '<p>Treinar é ensinar um modelo a partir de texto. Pode treinar um pequeno do zero, para perceber como funciona, ou ajustar um modelo já pronto. Os tempos são os dos autores, em hardware de referência: o seu computador pode demorar mais.</p>' }
  ]
};
