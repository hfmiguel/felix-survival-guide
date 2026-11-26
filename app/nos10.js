/* Informática sem ferramentas instaladas: o que já existe na máquina, scripts, navegador, planilhas, documentação offline e sistemas antigos. Os comandos indicados são os mais comuns; em máquinas muito antigas, pode faltar algum. */
if (NOS_CATEGORIAS.indexOf('Informática') < 0) NOS_CATEGORIAS.push('Informática');

function infCodigo(t) {
  return '<pre class="inf-codigo" style="overflow-x:auto;background:var(--surface);border:1.5px solid var(--ink);padding:10px;font-family:var(--f-mono);font-size:13px;line-height:1.45;white-space:pre;margin:0 0 14px"><code>' +
    t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</code></pre>';
}

var NOS_INFO = {
  'inf-verificar': {
    nome: 'Ver o que já existe na máquina', cat: 'Informática',
    resumo: 'Antes de instalar ou desistir, veja que linguagens e ferramentas já estão lá. Muitas máquinas têm mais do que se pensa.',
    secoes: [
      ['O que procurar', '<p>Abra a linha de comandos e escreva o comando de cada ferramenta. Se aparecer um número de versão, está instalada. Se aparecer "não é reconhecido" ou "command not found", não está.</p>' +
        '<ul><li><strong>Linux e macOS</strong> (Terminal): <code>python3 --version</code>, <code>perl -v</code>, <code>php -v</code>, <code>node -v</code>, <code>awk --version</code>.</li>' +
        '<li><strong>Windows</strong> (Prompt de comandos ou PowerShell): <code>python --version</code>, <code>php -v</code>, <code>node -v</code>, <code>$PSVersionTable</code> (só PowerShell).</li></ul>' +
        '<p>Para ver onde está o programa, use <code>which python3</code> em Linux e macOS, ou <code>where python</code> em Windows.</p>'],
      ['O que costuma existir sem instalar', '<ul><li><strong>Windows:</strong> o Prompt de comandos (cmd) e ficheiros .bat. Desde o Windows 7, também o PowerShell.</li>' +
        '<li><strong>Linux:</strong> quase sempre bash, awk, sed e, em muitas distribuições, Python e Perl.</li>' +
        '<li><strong>macOS:</strong> zsh (o shell por defeito), awk, sed e, em versões mais antigas, Python e Perl.</li>' +
        '<li><strong>Qualquer máquina com navegador:</strong> JavaScript. Não precisa de instalar nada.</li></ul>'],
      ['Se nada existir', '<p>Vá para a ficha seguinte que se adapta ao seu caso. A opção mais segura é o navegador: funciona em quase qualquer computador e não precisa de instalação.</p>']
    ]
  },

  'inf-navegador': {
    nome: 'Programar no navegador (HTML e JavaScript)', cat: 'Informática',
    resumo: 'Um único ficheiro .html, aberto com duplo clique, já é um programa. Não precisa de instalar nem de internet.',
    secoes: [
      ['Porque funciona', '<p>O navegador sabe interpretar JavaScript. Um ficheiro com a extensão .html aberto no navegador corre sem servidor e sem ligação. Serve para calculadoras, conversores, listas e pequenos jogos.</p>'],
      ['Passo a passo', '<ol class="steps"><li><div>Abra o bloco de notas (Windows) ou o TextEdit em modo de texto simples (macOS). No Linux, use gedit, nano ou outro editor de texto.</div></li>' +
        '<li><div>Copie o código abaixo e grave o ficheiro como <code>conversor.html</code>, com a codificação UTF-8.</div></li>' +
        '<li><div>Faça duplo clique no ficheiro. Ele abre no navegador.</div></li></ol>'],
      ['Código de exemplo', infCodigo('<!doctype html>\n<html lang="pt">\n<meta charset="utf-8">\n<title>Conversor</title>\n<h1>Celsius para Fahrenheit</h1>\n<input id="c" type="number" placeholder="graus Celsius">\n<p id="r"></p>\n<script>\nvar campo = document.getElementById("c");\ncampo.addEventListener("input", function () {\n  var c = parseFloat(campo.value);\n  document.getElementById("r").textContent = isNaN(c) ? "" : (c * 9 / 5 + 32).toFixed(1) + " °F";\n});\n</script>')],
      ['Guardar dados', '<p>O navegador pode guardar pequenos dados entre visitas com <code>localStorage</code>. Use sempre dentro de <code>try</code> e <code>catch</code>, porque pode estar desligado. Os dados ficam só nesse navegador.</p>'],
      ['Limites', '<ul><li>Não pode ler ficheiros do computador sem o utilizador escolher (isso é por segurança).</li><li>Para gravar um ficheiro, use a função de descarregar, ou copie o texto para o editor.</li></ul>']
    ]
  },

  'inf-shell': {
    nome: 'Scripts de shell (Linux e macOS)', cat: 'Informática',
    resumo: 'Um ficheiro de texto com comandos, que corre no terminal. Automatiza tarefas repetidas e processa ficheiros.',
    secoes: [
      ['Passo a passo', '<ol class="steps"><li><div>Grave o código abaixo como <code>soma.sh</code>, com UTF-8 e fim de linha Unix.</div></li>' +
        '<li><div>No terminal, dê permissão de execução: <code>chmod +x soma.sh</code>.</div></li>' +
        '<li><div>Execute: <code>./soma.sh 3 4 5</code>. Deve aparecer "Total: 12".</div></li></ol>'],
      ['Código de exemplo', infCodigo('#!/bin/sh\n# Soma os números passados como argumentos\ntotal=0\nfor n in "$@"; do\n  total=$((total + n))\ndone\necho "Total: $total"')],
      ['Processar um ficheiro com awk', '<p>Com um ficheiro <code>numeros.txt</code> com um número por linha, este comando soma tudo:</p>' + infCodigo('awk \'{ soma += $1 } END { print "Total:", soma }\' numeros.txt')],
      ['Cuidados', '<ul><li>Use aspas à volta das variáveis: "$total" e não $total.</li><li>Teste primeiro com poucos dados.</li><li>Não execute scripts que não escreveu ou não compreende.</li></ul>']
    ]
  },

  'inf-batch': {
    nome: 'Ficheiros .bat (Windows, incluindo versões antigas)', cat: 'Informática',
    resumo: 'O Prompt de comandos existe em todas as versões de Windows desde o MS-DOS. Um .bat é o programa mais simples que pode escrever.',
    secoes: [
      ['Passo a passo', '<ol class="steps"><li><div>Grave o código abaixo como <code>soma.bat</code>. Use apenas letras sem acentos nos nomes e no código, por causa das codificações antigas.</div></li>' +
        '<li><div>Abra o Prompt de comandos na pasta do ficheiro.</div></li>' +
        '<li><div>Execute: <code>soma.bat 3 4 5</code>. Deve aparecer "Total: 12".</div></li></ol>'],
      ['Código de exemplo', infCodigo('@echo off\nset /a total=0\nfor %%n in (%*) do set /a total+=%%n\necho Total: %total%')],
      ['Cuidados', '<ul><li>O .bat é limitado: para contas com decimais ou textos longos, prefira PowerShell ou Python.</li><li>Use <code>rem</code> ou <code>::</code> para comentários.</li><li>Teste com <code>echo</code> antes de apagar ou mover ficheiros.</li></ul>']
    ]
  },

  'inf-powershell': {
    nome: 'PowerShell (Windows 7 em diante)', cat: 'Informática',
    resumo: 'Um programa de linha de comandos mais poderoso que o .bat, já incluído no Windows 7 e versões seguintes.',
    secoes: [
      ['Como abrir', '<p>No menu Iniciar, escreva PowerShell e abra. Para correr um script, escreva o nome do ficheiro com o caminho completo, ou use <code>powershell -File soma.ps1 3 4 5</code> no Prompt de comandos.</p>'],
      ['Código de exemplo', infCodigo('# soma.ps1: soma os números passados como argumentos\n$total = 0\nforeach ($n in $args) { $total += [int]$n }\n"Total: $total"')],
      ['Ajuda incluída', '<p>O PowerShell tem ajuda sem internet: <code>Get-Help Get-ChildItem</code> mostra o que um comando faz e os exemplos.</p>'],
      ['Cuidados', '<ul><li>Se o Windows não deixar correr scripts, a política de execução pode estar bloqueada. Pode mudar só para o utilizador com <code>Set-ExecutionPolicy -Scope CurrentUser RemoteSigned</code>, mas leia antes o que isso faz.</li><li>Não copie comandos de desconhecidos sem os ler.</li></ul>']
    ]
  },

  'inf-planilha': {
    nome: 'Planilha como programa simples', cat: 'Informática',
    resumo: 'Uma folha de cálculo faz contas, decisões e tabelas sem escrever código. Serve para racionamento, inventários e orçamentos.',
    secoes: [
      ['Fórmulas úteis', '<ul><li><code>=SOMA(A1:A10)</code>: soma de A1 a A10.</li>' +
        '<li><code>=SE(A1&gt;10;"alto";"baixo")</code>: escolhe um texto conforme a condição. Em muitas configurações portuguesas, o separador é o ponto e vírgula.</li>' +
        '<li><code>=A1*B1</code>: multiplica dois valores, por exemplo quantidade vezes calorias.</li>' +
        '<li><code>=ARRED(A1;1)</code>: arredonda a uma casa decimal.</li></ul>'],
      ['Exemplo: dias de água', '<p>Na coluna A, ponha a quantidade de litros. Na B, o consumo diário do grupo. Em C, escreva <code>=A1/B1</code>. O resultado são os dias de água disponíveis.</p>'],
      ['Guardar', '<p>Guarde em formato .ods ou .xlsx, e também em .csv, que é texto simples e abre em qualquer programa.</p>']
    ]
  },

  'inf-documentacao': {
    nome: 'Ajuda sem internet', cat: 'Informática',
    resumo: 'Quase tudo o que precisa para programar vem com a máquina. Aprenda a pedir ajuda ao próprio sistema.',
    secoes: [
      ['Linux e macOS', '<ul><li><code>man ls</code>: manual de um comando. Saia com a tecla q.</li><li><code>man -k palavra</code>: procura comandos por palavra.</li><li><code>info</code> em algumas distribuições dá manuais mais completos.</li></ul>'],
      ['Windows', '<ul><li>No Prompt de comandos, <code>help</code> lista os comandos e <code>comando /?</code> mostra a ajuda de um comando específico.</li><li>No PowerShell, <code>Get-Help</code> e <code>Get-Command</code>.</li></ul>'],
      ['Antes de ficar sem internet', '<p>Guarde o que vai precisar: manuais em PDF, tabelas e exemplos. Num pendrive, com uma pasta chamada "referencia". Verifique que abrem numa máquina sem rede.</p>']
    ]
  },

  'inf-antigos': {
    nome: 'Sistemas antigos (MS-DOS, Windows 95 e 98)', cat: 'Informática',
    resumo: 'Em máquinas muito antigas, o que existe é o editor, o BASIC e o .bat. Escreva em texto simples e teste devagar.',
    secoes: [
      ['O que costuma existir', '<ul><li><strong>MS-DOS 5 e 6:</strong> o editor <code>edit</code> (MS-DOS 5 e seguintes) e o interpretador QBasic.</li>' +
        '<li><strong>Windows 95 e 98:</strong> o Prompt de comandos e, na maioria das instalações, o QBasic.</li>' +
        '<li><strong>Versões mais recentes:</strong> o QBasic pode ter sido retirado. Confirme antes de contar com ele.</li></ul>'],
      ['Programar em QBasic', infCodigo('PRINT "Olá"\nINPUT "Nome: ", n$\nPRINT "Bem-vindo, "; n$')],
      ['Limites', '<ul><li>Nomes de ficheiros com 8 letras e extensão de 3 (formato 8.3).</li><li>Sem acentos nem caracteres especiais: use o código ASCII simples.</li><li>Guarde com frequência. Estas máquinas bloqueiam-se mais.</li></ul>'],
      ['Sem máquina nenhuma', '<p>Escreva o programa em papel, passo a passo, com as variáveis numa tabela. Depois, percorra-o à mão com valores de teste. É lento, mas funciona: é como se programava antes dos computadores pessoais.</p>']
    ]
  },

  'inf-guardar': {
    nome: 'Guardar e transferir sem perder o trabalho', cat: 'Informática',
    resumo: 'Um programa perdido por causa de acentos, nomes ou um disco avariado não serve de nada. Guarde com cuidado.',
    secoes: [
      ['Codificação', '<p>Guarde o texto em UTF-8, que mantém os acentos em quase todos os programas. Em máquinas antigas, use ASCII (sem acentos) se o programa não o entender. Um .bat com caracteres errados pode não correr.</p>'],
      ['Nomes de ficheiros', '<ul><li>Sem espaços, acentos nem símbolos: <code>soma_v2.sh</code> em vez de <code>soma final (2).sh</code>.</li><li>Extensão correta: .sh, .bat, .ps1, .html, .bas.</li></ul>'],
      ['Cópias de segurança', '<ul><li>Mantenha duas cópias em suportes diferentes, por exemplo no computador e num pendrive.</li><li>Num pendrive, ejete antes de tirar: no Windows, use "Remover com segurança" e no macOS, ejetar.</li></ul>'],
      ['Transferir sem internet', '<p>Um pendrive basta para passar ficheiros de texto de uma máquina para outra. Copie só ficheiros de texto e evite programas instalados, que não funcionam noutra máquina.</p>']
    ]
  }
};

Object.keys(NOS_INFO).forEach(function (k) { NOS[k] = NOS_INFO[k]; });

var INFORMATICA_CATEGORIA = {
  id: 'informatica',
  nome: 'Informática',
  desc: 'Programar e automatizar sem ferramentas instaladas, em sistemas novos e antigos.',
  subs: [
    { id: 'informatica-basico', nome: 'Programar sem instalar nada', desc: 'Ver o que existe, scripts, navegador, planilhas, ajuda offline e máquinas antigas.',
      itens: ['inf-verificar', 'inf-navegador', 'inf-shell', 'inf-batch', 'inf-powershell', 'inf-planilha', 'inf-documentacao', 'inf-antigos', 'inf-guardar'],
      html: '<p>Comece por ver o que a máquina já tem. Se não tiver nada, o navegador é a opção mais segura: um ficheiro HTML basta para programar.</p>' }
  ]
};
