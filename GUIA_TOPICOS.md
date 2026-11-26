# GUIA_TOPICOS.md — Como acrescentar tópicos ao Félix Survival Guide

Este documento é para uma LLM (ou pessoa) que vai **acrescentar tópicos** ao guia. Descreve os dois caminhos possíveis, onde mexer em cada um, como ligar o tópico ao menu, como verificar o resultado e o que nunca fazer.

Leia primeiro o [CLAUDE.md](CLAUDE.md). As regras gerais (PT-PT, não inventar fontes, comestibilidade e toxicidade só com fonte, nunca substituir o 112) aplicam-se aqui sem exceções.

Todos os caminhos deste documento são relativos à raiz do projeto (`FelixSurvivalGuide/`), salvo indicação contrária.

---

## Índice

1. [Escolher o caminho certo](#1-escolher-o-caminho-certo)
2. [Conceitos: tópico, ficha, subsecção, categoria](#2-conceitos-tópico-ficha-subsecção-categoria)
3. [Caminho A — Tema do utilizador (sem mexer no código)](#3-caminho-a--tema-do-utilizador-sem-mexer-no-código)
4. [Caminho B — Tópico do guia (no repositório)](#4-caminho-b--tópico-do-guia-no-repositório)
5. [Caminho C — Nova categoria ou nova subsecção](#5-caminho-c--nova-categoria-ou-nova-subsecção)
6. [Fontes, ilustrações e revisão](#6-fontes-ilustrações-e-revisão)
7. [Versões e cache](#7-versões-e-cache)
8. [Verificação](#8-verificação)
9. [O que nunca fazer](#9-o-que-nunca-fazer)
10. [Anexo A — Modelo completo de ficheiro `nosNN.js`](#10-anexo-a--modelo-completo-de-ficheiro-nosnnjs)
11. [Anexo B — Mapa de categorias, subsecções e grupos](#11-anexo-b--mapa-de-categorias-subsecções-e-grupos)
12. [Anexo C — Ficheiros e funções de referência](#12-anexo-c--ficheiros-e-funções-de-referência)

---

## 1. Escolher o caminho certo

| Situação | Caminho | Muda o código? | Onde fica guardado |
|----------|---------|----------------|--------------------|
| Um utilizador quer um tema novo, para o seu uso | **A** — Tema do utilizador | Não | Base SQLite (`temas_utilizador`), via `utilizador.php` |
| Um tema deve fazer parte do guia, para toda a gente | **B** — Tópico do guia | Sim | Ficheiros `app/nosNN.js` (e `app/conteudo-*.js`, `app/estrutura.js`, `app/index.html`) |
| O tema não cabe em nenhuma categoria ou subsecção existente | **C** — Nova categoria/subsecção | Sim | `app/estrutura.js` (e, se preciso, `app/index.html`) |

**Regra prática:**

- Se for um pedido **pontual** de um utilizador, use **A**. Não toca no repositório, não precisa de rebuild e não é apagado por atualizações do guia.
- Se for **conteúdo permanente** do guia, use **B**. Os temas do caminho B ficam no repositório e entram em todos os aparelhos depois de atualizar.
- Use **C** só quando **B** não chegar. Criar categorias novas afeta a estrutura do menu inteiro.

Por omissão, quando não houver indicação, **prefira B**, porque é o que fica versionado e revisto.

---

## 2. Conceitos: tópico, ficha, subsecção, categoria

| Termo | Significado | Onde aparece no código |
|-------|-------------|------------------------|
| **Categoria** | Nível mais alto do menu (ex.: «Saúde»). | `EST_CATS` em `app/estrutura.js`; `CATS` em `app/index.html` |
| **Subsecção** | Nível do meio (ex.: «Sinais e sintomas»). Tem `id`, `nome`, `desc` e uma lista `itens` de ids de tópicos. | `subs` dentro de cada categoria |
| **Grupo** | Nível opcional abaixo da subsecção (ex.: «Primeiros socorros» → «Queimaduras»). Só existe em `EST_CATS`. | `grupos` em `EST_CATS`; ids `sg-…` |
| **Tópico / ficha** | Página com título, resumo, secções de texto e fontes. É um objeto `NOS[id]`. | `NOS` (definido em `app/nos.js`, preenchido pelos `nosNN.js`) |
| **Id** | Identificador único, em minúsculas, com hífenes. Usa-se em ligações `{{id\|texto}}` e nas listas de itens. | Ex.: `'queimadura'`, `'u-fogueira-cacador'` |

**Cadeia de um tópico na app** (do ficheiro até ao ecrã):

```
nosNN.js  →  NOS[id]  (o conteúdo)
   +
conteudo-*.js / EXTRA_SUBSnn  →  subsecção com itens: ['id']  (a ligação a uma subsecção)
   +
estrutura.js  →  EST_ITEM[id] e EST_SUB[subId]  (onde aparece no menu final)
   +
index.html  →  <script src="nosNN.js"> carregado ANTES do bloco inline que monta CATS
```

Se um destes elos faltar, o tópico existe no código mas não aparece no menu, ou aparece no sítio errado.

---

## 3. Caminho A — Tema do utilizador (sem mexer no código)

Este caminho é o que a app já oferece na página **«+ Pedir um tema»** (`#novo-tema`, em `app/index.html`, linha ~812; a função é `renderNovoTema()` em `app/temas.js`).

### 3.1 Como funciona

1. O utilizador escolhe **categoria**, **subsecção** (existente ou nova) e escreve o **tema pedido**.
2. A app gera um **prompt** com o conteúdo atual (para não duplicar) e copia-o para a área de transferência.
3. Essa prompt é colada numa LLM, que responde com **JSON** (sem texto antes nem depois, sem blocos de código).
4. O utilizador cola o JSON na app. A app verifica-o (`temasVerificar`) e, se estiver certo, grava-o em `temas_utilizador` através de `utilizador.php`.
5. O tema fica com id `u-…`. Nunca é escrito nos JSON do guia, por isso uma atualização do guia **não o apaga**.

### 3.2 Formato do JSON (contrato validado por `temasVerificar`)

```json
{
  "formato": 1,
  "categoria_id": "saude",
  "subseccao_id": "sc-saude-sinais-e-sintomas",
  "subseccao_nova": null,
  "tema": {
    "id": "u-exemplo-tema",
    "nome": "Nome do tema",
    "resumo": "Uma frase que resume o tema.",
    "secoes": [
      ["O que é", "<p>…</p>"],
      ["Como fazer", "<ol><li>…</li></ol>"],
      ["Cuidados", "<ul><li>…</li></ul>"]
    ]
  },
  "nota": ""
}
```

**Regras que a app verifica** (se uma falhar, a importação é recusada com mensagem):

| Campo | Regra |
|-------|-------|
| `formato` | Tem de ser `1` (`TEMAS_FORMATO`). |
| `categoria_id` | Tem de ser a categoria escolhida pelo utilizador. |
| `subseccao_id` | Tem de ser a subsecção escolhida. |
| `subseccao_nova` | `null` se a subsecção já existe; objeto `{id, nome, desc}` se for nova, com o mesmo `id` escolhido. |
| `tema.id` | Começa por `u-`, só minúsculas, números e hífenes, entre 3 e 60 caracteres depois de `u-`. Não pode colidir com um tema do guia. |
| `tema.nome` | Texto não vazio, até 80 caracteres. |
| `tema.resumo` | Até 240 caracteres. |
| `tema.secoes` | Lista de 1 a 12 secções. Cada secção é `[título, html]` (dois textos). |
| HTML | Proibido: `script`, `iframe`, `object`, `embed`, `style`, `link`, `meta`, `form`, `input`, `img`, `base`, `svg`, atributos `on…=` e `javascript:`. Na prática, use só `<p>`, `<ul>`, `<ol>`, `<li>`, `<strong>`, `<em>`. |
| Ligações `{{id\|texto}}` | Só para ids que **já existem** em `NOS`. Um id inexistente é recusado. |

### 3.3 Instruções para a LLM que gera o JSON

A prompt gerada pela app já contém estas regras. Se a LLM for usada fora da app, garanta que cumpre:

- Responder **apenas** com JSON válido.
- Usar **exatamente** o id da subsecção indicado.
- Português europeu, prático, com passos claros.
- Não inventar fontes: deixar o campo de fontes vazio se não houver certeza (o formato do tema do utilizador não tem campo de fontes; a referência fica na secção de texto ou em `nota`).
- Se o tema envolver plantas, cogumelos, dosagens, fogo, eletricidade ou primeiros socorros, incluir uma secção de **cuidados e limites**.
- Se o tema já existir, escrever um complemento e explicá-lo em `nota`, em vez de um duplicado.

### 3.4 Editar ou apagar um tema do utilizador

A página `#novo-tema` lista os temas guardados com ações para editar (`temasEditar`), mover de subsecção (`temasMover`), apagar (`temasApagar`) e apagar todos (`temasApagarTodos`). Não é preciso editar código para isto.

**Limite importante:** os temas do utilizador só se gravam com o PHP a correr no computador (`utilizador.php` só responde a `127.0.0.1`). Sem PHP, a app continua a funcionar, mas a lista de temas fica vazia.

---

## 4. Caminho B — Tópico do guia (no repositório)

Este é o caminho para conteúdo **permanente**. Siga os passos por ordem.

### Passo B1 — Escolher o id

- Minúsculas, sem acentos, com hífenes: `queimadura-solar`, `medronho`, `aquecedor-de-emergencia`.
- Único no guia. Antes de criar, verifique se o id já existe:

```bash
cd /home/felix/Projetos/Pessoal/GithubPessoal/ServicesPcLocal/FelixSurvivalGuide
grep -rn "'meu-id'\|\"meu-id\"\|^  meu-id: {" app --include='*.js' --include='*.json'
```

Se aparecer alguma linha, **não** use esse id. Escolha outro.

- Não use o prefixo `u-` (reservado aos temas do utilizador do caminho A).
- Para fichas de operação em casa, o prefixo é `op-` (ver secção 4.7, só para quem souber o formato). Para os restantes, não use prefixos especiais.

### Passo B2 — Escolher o ficheiro

Os tópicos ficam em `app/nosNN.js`, um ficheiro por lote. Para um tópico novo, crie **um ficheiro novo** com o próximo número livre:

```bash
ls app/nos*.js | sort -V | tail -3
```

Atualmente o último é `app/nos31.js`, por isso o próximo é `app/nos32.js`. Não reutilize um número existente.

Exceção: se o tópico for só uma correção de um tópico existente, edite o ficheiro onde ele está (procure com `grep -rln "^  id-do-topico: {" app/`).

### Passo B3 — Escrever o objeto do tópico

Dentro do ficheiro, use `var` (nunca `import`/`export`, ver CLAUDE.md). Modelo mínimo:

```js
var NOS_NOVOS32 = {
  'meu-id': {
    nome: 'Nome visível',
    cat: 'Saúde',                       // nome exato de uma categoria (ver Anexo B)
    resumo: 'Uma frase curta, para a lista do índice.',
    secoes: [
      ['O que é', '<p>Texto simples, em PT-PT.</p>'],
      ['Como fazer', '<ol class="steps"><li><div>Primeiro passo.</div></li><li><div>Segundo passo.</div></li></ol>'],
      ['Cuidados', '<ul><li>Limite ou risco, com clareza.</li></ul>']
    ],
    fontes: []                          // ids de fontes.json (secção 6); vazio se não houver fonte
  }
};
Object.keys(NOS_NOVOS32).forEach(function (k) { NOS[k] = NOS_NOVOS32[k]; });
```

**Campos e significado:**

| Campo | Obrigatório | Significado |
|-------|-------------|-------------|
| `nome` | Sim | Título visível. |
| `cat` | Sim | Nome da categoria, igual ao de `EST_CATS` (ver Anexo B). A reorganização corrige-o para os tópicos que ficam colocados (ver B6). |
| `resumo` | Sim | Frase curta. Aparece no cabeçalho e no índice. |
| `secoes` | Sim | Lista de `[título, html]`. A primeira secção abre por omissão. Se houver mais de uma, a página mostra um sumário. |
| `fontes` | Recomendado | Lista de ids de fontes (ver secção 6). Só aparecem as fontes que existem no registo. |
| `nota_fontes` | Não | Texto livre de nota sobre as fontes (ex.: «Conhecimento geral, ainda não conferido»). |

**Sintaxe permitida no HTML das secções:**

- Tags: `<p>`, `<ul>`, `<ol>`, `<li>`, `<strong>`, `<em>`, `<div>`, `<table>`/`<tr>`/`<td>`, `<h3>`, `<details>` (quando já usadas no guia). Para passos numerados use `<ol class="steps"><li><div>…</div></li></ol>`, que é o padrão do guia.
- Classes existentes: `steps`, `note` (para avisos), `cells` (grelhas). Não invente classes novas sem verificar em `app/index.html` se o CSS existe.
- **Ligações internas:** `{{id|texto}}`. O `id` deve ser um tópico existente (`NOS[id]`). Se não existir, a app mostra o texto sem link, com a classe `no-falta` (a ligação fica quebrada em silêncio). Confirme cada id com `grep`.
- Ligação especial: `{{morse|texto}}` leva à página do código Morse.
- **Não** use `<script>`, `<img>`, `<iframe>`, atributos `on…=` nem `javascript:`. Imagens só pelo caminho das ilustrações (secção 6.2).

**Qualidade do texto (PT-PT):**

- Frases curtas, passos concretos, um aviso quando há risco (fogo, água, plantas, dosagens, eletricidade, primeiros socorros).
- Se o tema tiver risco, inclua uma secção **Cuidados** com os limites e a indicação de procurar o 112 ou um profissional quando for caso disso.
- Plantas, cogumelos e alimentos: `comestivel` e toxicidade só com fonte oficial ou toxicológica. Sem fonte, escreva «não verificado» e não afirme comestibilidade.

### Passo B4 — Registar a categoria (só se for nova)

Se `cat` não existir em `EST_CATS`, a categoria tem de ser criada (ver Caminho C). Dentro do próprio ficheiro, o padrão usado em `nos3.js`–`nos10.js` regista o nome na lista de categorias do índice:

```js
if (NOS_CATEGORIAS.indexOf('Nome da categoria') < 0) NOS_CATEGORIAS.push('Nome da categoria');
```

Use esta linha **antes** do objeto, para o índice mostrar a categoria mesmo que o tópico não esteja colocado no menu.

### Passo B5 — Ligar o tópico a uma subsecção (obrigatório para aparecer no menu)

Um tópico só aparece no menu se estiver na lista `itens` de uma **subsecção** de `CATS`. Há duas formas, e a mais segura para um lote novo é a segunda.

**Forma 1 — Acrescentar a uma subsecção que já existe (em `app/index.html`)**

Procure a subsecção no bloco `var CATS = [` (linha ~474) e acrescente o id a `itens`. Se a subsecção não tiver `itens`, acrescente o campo. Esta forma mexe em `index.html`, por isso é mais arriscada.

**Forma 2 — Bloco `EXTRA_SUBSnn` no próprio ficheiro (recomendada)**

Declare um bloco no mesmo ficheiro, com o id da categoria como chave. Cada entrada acrescenta uma subsecção à categoria. Exemplo real, em `app/nos14.js`:

```js
var EXTRA_SUBS32 = {
  saude: [
    { id: 'saude-sinais-meu-tema', nome: 'Meu tema, sinais', desc: 'Sinais de alerta do meu tema.',
      itens: ['meu-id'],
      html: '<p>Texto curto de introdução à subsecção.</p>' }
  ]
};
```

- `saude` tem de ser um id de categoria de `CATS` (ver Anexo B, coluna «id»).
- Os ids de subsecção novos devem ser únicos. Se a subsecção já existir, use o mesmo id e só acrescente o tópico a `itens` (ver nota abaixo).
- `itens` é uma lista de ids de tópicos. Pode ter vários.

**Obrigatório:** `EXTRA_SUBS32` só é usado se `app/index.html` tiver a linha de merge correspondente. Hoje existem as linhas para `EXTRA_SUBS`, `12`, `14`, `15`, `16`, `17`, `18` e `23` (linhas ~682–690). Para um bloco novo, acrescente **no `index.html`**, junto às outras:

```js
if (typeof EXTRA_SUBS32 !== 'undefined') CATS.forEach(function (c) { if (EXTRA_SUBS32[c.id]) c.subs = c.subs.concat(EXTRA_SUBS32[c.id]); });
```

Sem esta linha o bloco é ignorado sem aviso.

**Nota:** se a subsecção já existir em `CATS` com o mesmo id, o `concat` cria uma **segunda** subsecção com o mesmo id. Para acrescentar só um tópico a uma subsecção existente, use a Forma 1 ou escolha a subsecção certa no `EST_ITEM` (passo B6), que move o tópico depois da montagem.

### Passo B6 — Escolher o sítio exato no menu (`app/estrutura.js`)

Este passo decide o caminho final no menu (categoria → subsecção → grupo). Há dois mecanismos:

1. **`EST_ITEM`** — mapeia um tópico para o sítio final:

   ```js
   "meu-id": ["saude", "sc-saude-sinais-e-sintomas", null]
   ```

   - Primeiro valor: id da categoria final (ver Anexo B).
   - Segundo valor: id da subsecção final (`sc-…`).
   - Terceiro valor: id do grupo (`sg-…`), ou `null` se não houver grupo.

   A regra de `reorganizarCategorias()` é `destino = porId[terceiro || segundo]`. Se o id da subsecção não existir em `EST_CATS`, o destino fica indefinido e o tópico **não é movido** (fica onde foi declarado).

   `EST_ITEM` está numa linha longa de JSON, em `app/estrutura.js` (linha ~424). Ao acrescentar, mantenha a sintaxe: aspas duplas, vírgulas, sem vírgula final.

2. **`EST_SUB`** — mapeia uma subsecção antiga (id de `CATS`) para a subsecção nova. Serve para subsecções novas criadas no caminho B (ver Caminho C). Se a subsecção não estiver em `EST_SUB`, vai para **«Outros temas»** da categoria de fallback (`EST_FALLBACK`).

**Quando não há entrada em `EST_ITEM`:** o tópico continua na subsecção onde foi declarado no passo B5 (ou em «Outros temas», se essa subsecção não tiver destino). Ou seja, o tópico aparece sempre, mas pode não estar no sítio ideal. Para um sítio definido, acrescente a entrada em `EST_ITEM`.

**Verificação do passo:** depois de acrescentar, confirme que o id de subsecção existe em `EST_CATS`:

```bash
node -e "eval(require('fs').readFileSync('app/estrutura.js','utf8')); const ids=new Set(); EST_CATS.forEach(c=>c.subs.forEach(s=>{ids.add(s.id); (s.grupos||[]).forEach(g=>ids.add(g.id));})); console.log(ids.has('sc-saude-sinais-e-sintomas'))"
```

Se imprimir `false`, o id está errado.

### Passo B7 — Carregar o ficheiro no `index.html`

Os scripts de conteúdo estão em `app/index.html`, entre as linhas ~394 e ~464 (um `<script src="…">` por linha). O bloco inline que monta `CATS` começa na linha ~465 e corre **depois** de todos.

- Acrescente `<script src="nos32.js"></script>` **depois** de `nos.js` (que define `NOS`, `NOS_CATEGORIAS` e funções) e **antes** da linha `<script>` inline (~465). A ordem entre os `nosNN.js` não importa, exceto se um depender de outro.
- Se o ficheiro usar `EXTRA_SUBS32`, acrescente também a linha de merge (passo B5).
- Se o ficheiro usar `ILUSTRACOES`, ver secção 6.2 (esse ficheiro já é carregado; só mexe nele se for preciso).

Exemplo:

```html
<script src="nos31.js"></script>
<script src="nos32.js"></script>
<script src="triagem.js"></script>
```

**Atenção:** não coloque o `<script>` depois do bloco inline (~465) nem dentro dele. O tópico seria criado tarde demais e não aparecia no menu.

### Passo B8 — Ilustração (opcional)

Para uma ilustração SVG ou fotografia, ver secção 6.2. Não é obrigatória.

### Passo B9 — Fontes (quando houver fontes)

Ver secção 6.1.

### Passo B10 — Verificar (obrigatório)

Ver secção 8.

### 4.7 — Fichas de operação em casa (`bd/operacao.json`) — só para quem conhece o formato

As fichas de operação (ids `op-…`) são dados em `app/bd/operacao.json` com os campos `avisos`, `sinais_de_falha`, `quando_nao_usar`, `erros_comuns` e `fontes`. O espelho em `app/bd/operacao.js` tem de ter **o mesmo conteúdo**, e o carregamento é feito por `app/bd/operacao-carregar.js`. Não há script de geração no repositório (ver secção 6.3). Para um tópico novo **de conteúdo geral**, prefira o caminho B com `nosNN.js`. Só use `operacao.json` se o tema for de operação em casa e depois de ler `app/bd/operacao-carregar.js` por inteiro.

---

## 5. Caminho C — Nova categoria ou nova subsecção

Use este caminho só quando o tópico não cabe em nenhuma categoria ou subsecção existente.

### C1 — Nova subsecção numa categoria existente

1. **`EST_CATS`** em `app/estrutura.js` (linha 5 em diante). Dentro da categoria certa, acrescente um objeto ao array `subs`:

   ```js
   {
     "id": "sc-saude-meu-tema",
     "nome": "Meu tema",
     "grupos": []
   }
   ```

   Use o prefixo `sc-` + id da categoria + nome em kebab-case. Os ids `sg-` são para grupos.

2. **`EST_SUB`** (linha ~423). Se houver uma subsecção antiga que deve passar para esta, acrescente a entrada. Caso contrário, não é preciso.

3. **Bloco `EXTRA_SUBSnn`** (passo B5) com `id` igual ao da subsecção nova, para que o tópico entre em `CATS`. **Atenção:** `reorganizarCategorias()` só move tópicos que já estejam em `itens` de uma subsecção de `CATS`. Por isso, a subsecção nova em `EST_CATS` precisa de ao menos um tópico em `CATS`, ou ser criada pelo mesmo bloco.

4. Confirme que a subsecção nova sobrevive à reorganização. Subsecções sem tópicos são **removidas** (`cat.subs.filter(... vazio ...)`). Uma subsecção vazia não aparece.

### C2 — Nova categoria

1. **`EST_CATS`**: acrescente um objeto de nível superior, com `id` (minúsculas, sem acentos), `nome` (o que aparece no menu), `desc` e `subs`.

2. **`EST_FALLBACK`** (linha ~426): acrescente `"id-antigo": "id-da-nova-categoria"` se houver tópicos antigos que devam cair nela por omissão. Não é obrigatório para um tópico novo.

3. Os tópicos novos da categoria usam `cat: 'Nome da nova categoria'` no `NOS` (passo B3) e `EST_ITEM` com o id da nova categoria (passo B6).

4. **`index.html`**: a lista `CATS` é substituída pelo resultado de `reorganizarCategorias()` (chamado na linha ~699). Não é preciso acrescentar a categoria em `index.html`, desde que exista em `EST_CATS`.

5. Confirme no navegador que a categoria aparece no menu e que o índice a mostra.

**Cuidado:** uma categoria nova muda o menu de toda a app. Antes de criar, confirme que nenhuma categoria existente serve (Anexo B).

---

## 6. Fontes, ilustrações e revisão

### 6.1 Fontes

O registo oficial de fontes é **`app/bd/fontes.json`**. Cada fonte tem: `id`, `nome`, `url`, `licenca`, `licenca_url`, `termos`, `data_acesso`, `notas`.

Para citar uma fonte num tópico:

1. Confirme que a fonte existe no `fontes.json` (`grep -n '"id": "nome-da-fonte"' app/bd/fontes.json`). Se não existir, **acrescente-a** com os campos reais, incluindo `data_acesso` (data em que foi consultada, formato `AAAA-MM-DD`). Não invente URLs nem datas.
2. No tópico, use `fontes: ['id-da-fonte']`. A app só mostra fontes que existam no registo (`nosFontesHtml` filtra por `BD_FONTES`).
3. Se o registo mudar, o espelho `app/bd/fontes.js` (ficheiro «gerado a partir de fontes.json», mas sem gerador no repositório) tem de ser atualizado com **o mesmo conteúdo**. Sem gerador, faça as duas alterações à mão e confirme que ficam iguais.

**Não use `NOS_FONTES`** (em `app/nos.js`, linha ~219). A variável existe mas não é lida por nenhum código. A fonte de verdade é `fontes.json`.

**Regras de conteúdo (de `app/bd/README.md`):**

1. **Sem fonte, não entra.** Um tópico com afirmações factuais deve ter `fontes`. Se não houver fonte, o texto fica com nota («Conhecimento geral, ainda não conferido»), como o guia já faz em vários ficheiros.
2. O `estado` de verificação (ver CLAUDE.md, secção 6) só sobe com justificação.
3. Comestibilidade e toxicidade ficam **«não verificado»** até haver fonte oficial ou toxicológica.
4. Nenhum tópico substitui o 112 nem orientação médica.

### 6.2 Ilustrações

- Ficheiro: `app/ilustracoes.js`. Contém `ILUSTRACOES` (chave: id do tópico; valor: lista de `{svg: "…"}` ou referência a ficheiro) e `ILUSTRACOES_FICHEIROS` (caminhos em `app/img/`).
- Ilustrações SVG: são diagramas feitos para o guia. Use `viewBox`, `role="img"` e `aria-label`. Não use `<script>` nem elementos externos.
- Fotografias: só com **licença confirmada** e crédito visível junto à foto (a regra está no cabeçalho de `ilustracoes.js`). Guarde o ficheiro em `app/img/` (para funcionar offline) e acrescente o caminho a `ILUSTRACOES_FICHEIROS`.
- `aplicarIlustracoes()` corre no `index.html` depois de `reorganizarCategorias()` (linha ~700). Não é preciso chamá-la à mão.

### 6.3 Ficheiros gerados (não editar à mão)

Estes ficheiros têm cabeçalho a dizer que são gerados ou revistos por outra ferramenta:

| Ficheiro | Nota | O que fazer |
|----------|------|-------------|
| `app/revisao.js` | «Gerado por build_revisao.py a partir de revisao.json». O script **não está no repositório**. | Não editar. Se precisar de uma fusão ou correção, pergunte ao autor. |
| `app/bd/indice.json` | «Índice gerado automaticamente». | Não editar à mão. |
| `app/bd/fontes.js`, `app/bd/alimentos.js`, `app/bd/operacao.js` | Espelhos dos JSON, sem gerador no repositório. | Se mudar o JSON, mude o espelho com o mesmo conteúdo. |

---

## 7. Versões e cache

Há um número de versão do conteúdo do guia repetido em vários sítios. Hoje está **157** em todos:

| Onde | Valor | Função |
|------|-------|--------|
| `app/sw.js` → `VERSAO_CACHE` | `'guia-cache-157'` | Nome da cache do service worker. Ao mudar, a cache antiga é apagada na ativação. |
| `app/bd/carregar-conteudo.js` → `GUIA_VERSAO` | `157` | Versão do conteúdo do artefacto. A base de dados só é lida se a versão for igual. |
| `app/bd/operacao.json` → `versao_artefato` | `157` | Versão associada aos registos de operação. |
| `app/bd/fontes.json` e `app/bd/alimentos.json` → `versao_artefato` | `157` | Idem, para fontes e alimentos. |

**Regra prática:**

- **Não altere estes números** sem instrução explícita do autor. Não há documentação no repositório que diga quando subir a versão.
- Acrescentar um tópico novo em `nosNN.js` **não exige** mudar a versão para a app o mostrar. A cache do service worker atualiza os ficheiros em segundo plano (`sw.js`, estratégia «mostra a cópia guardada e atualiza»). Por isso, numa primeira visita após a alteração, o tópico pode não aparecer. Recarregue a página.
- Se o utilizador tiver a base SQLite sincronizada, a versão só importa para os datasets desincronizados. Para tópicos em `nosNN.js` isso não se aplica, porque os tópicos do caminho B **não** estão nos datasets da base (`fontes`, `alimentos`, `plantas`, `evidencias`, `operacao`, `indice`).

---

## 8. Verificação

Não há testes automáticos. Siga esta lista e confirme cada ponto no navegador.

### 8.1 Servidor

```bash
cd /home/felix/Projetos/Pessoal/GithubPessoal/ServicesPcLocal/FelixSurvivalGuide
php -S 127.0.0.1:8080
```

Abra `http://127.0.0.1:8080/` (o `127.0.0.1` é o contexto seguro para o service worker).

### 8.2 Sintaxe

- Ficheiros PHP alterados: `php -l <ficheiro>`.
- Ficheiros JS alterados: abra a app e confirme que a consola do navegador não mostra erros (`read_console_messages` no browser, ou F12 → Consola).
- JSON alterado: `node -e "JSON.parse(require('fs').readFileSync('app/bd/fontes.json','utf8'))"` (ou o ficheiro que mudou). Um JSON inválido não mostra erro na app, só deixa de carregar.

### 8.3 Presença no menu

Confirme todos os pontos:

- [ ] O tópico aparece no **índice** (`#indice`), na categoria certa.
- [ ] O tópico abre em `#no-<id>` e mostra o título, o resumo e as secções.
- [ ] As **migalhas** (breadcrumbs) mostram Categoria → Subsecção → Tópico. Se mostrarem só «Índice», o tópico não está em nenhuma subsecção (volte ao passo B5/B6).
- [ ] A subsecção onde o tópico está aparece no menu, e o tópico está listado nela.
- [ ] A pesquisa global encontra o tópico pelo nome e pelo resumo.

### 8.4 Ligações

- [ ] Cada `{{id|texto}}` aparece como ligação, não como texto simples. Texto simples com a classe `no-falta` significa id inexistente.
- [ ] Na secção «Leva a» e «Vem de» do tópico, as ligações estão corretas.
- [ ] Se o tópico for ligado por outro, esse tópico passa a mostrar o novo tópico em «Leva a».

### 8.5 Fontes e ilustrações

- [ ] A secção «Fontes» mostra as fontes citadas, com a data de consulta.
- [ ] As imagens (se houver) aparecem, com crédito visível.

### 8.6 Offline

- [ ] Com o servidor a correr, carregue **Guardar para offline** (ou recarregue a página, para o service worker atualizar a cache).
- [ ] Desligue o servidor e recarregue: o tópico continua visível (se a página tiver sido guardada).

### 8.7 Não regredir

- [ ] Abra 2 ou 3 tópicos antigos (um de cada categoria mexida) e confirme que continuam a aparecer no mesmo sítio.
- [ ] Se mexeu em `estrutura.js`, confirme que nenhuma subsecção antiga desapareceu sem razão.

---

## 9. O que nunca fazer

1. **Não inventar fontes**, URLs, datas de acesso nem estados de verificação.
2. **Não afirmar comestibilidade** de plantas ou cogumelos sem fonte oficial ou toxicológica.
3. **Não usar `import`/`export`**: os módulos são `var` globais.
4. **Não reutilizar um número de ficheiro** `nosNN.js` que já exista.
5. **Não usar ids `u-`** no caminho B (reservados aos temas do utilizador).
6. **Não editar** `app/revisao.js`, `app/bd/indice.json` nem os espelhos `.js` sem alterar o JSON correspondente.
7. **Não alterar** os números de versão (157) sem instrução do autor.
8. **Não criar** `<script>` com código externo, `<img>` ou `<iframe>` nas secções de texto.
9. **Não pôr** `<script src="nosNN.js">` depois do bloco inline que monta `CATS` (~linha 465).
10. **Não remover** as proteções do backend nem a lista de chaves permitidas (CLAUDE.md, secção 5).
11. **Não criar** um tópico com o mesmo `id` de um tópico já existente: o último a carregar substitui o anterior, sem aviso.
12. **Não dar um commit** com a base SQLite, livros pessoais, `resultados_grandes/` ou `.claude/settings.local.json` (ver `.gitignore`).

---

## 10. Anexo A — Modelo completo de ficheiro `nosNN.js`

Copie este modelo para `app/nos32.js` (ou o número livre seguinte). Substitua os valores entre `< >`. Não deixe placeholders no ficheiro final.

```js
/* <Descrição do lote, numa linha>. Conhecimento geral, ainda não conferido com a Wikipédia.
   Este lote acrescenta: <lista curta dos ids novos>. */

/* 1. Categoria (só se for nova ou se não estiver já registada) */
if (typeof NOS_CATEGORIAS !== 'undefined' && NOS_CATEGORIAS.indexOf('<Nome da categoria>') < 0) NOS_CATEGORIAS.push('<Nome da categoria>');

/* 2. Tópicos novos */
var NOS_NOVOS32 = {
  '<id-1>': {
    nome: '<Nome visível>',
    cat: '<Nome da categoria>',
    resumo: '<Uma frase curta.>',
    secoes: [
      ['O que é', '<p><Texto.></p>'],
      ['Como fazer', '<ol class="steps"><li><div><Passo 1.></div></li><li><div><Passo 2.></div></li></ol>'],
      ['Cuidados', '<ul><li><Limite ou risco.></li></ul>']
    ],
    fontes: ['<id-da-fonte-em-fontes.json>'],
    nota_fontes: '<Opcional: ex.: «Fontes conferidas em <data>.»>'
  },
  '<id-2>': {
    nome: '<Nome visível>',
    cat: '<Nome da categoria>',
    resumo: '<Uma frase curta.>',
    secoes: [
      ['O que é', '<p><Texto com ligação a {{<id-1>|<texto>}}.></p>']
    ],
    fontes: []
  }
};
Object.keys(NOS_NOVOS32).forEach(function (k) { NOS[k] = NOS_NOVOS32[k]; });

/* 3. Ligação à subsecção (sem isto o tópico não aparece no menu) */
var EXTRA_SUBS32 = {
  '<id-da-categoria-em-CATS>': [
    { id: '<id-da-subsecao>', nome: '<Nome da subsecção>', desc: '<Descrição curta.>',
      itens: ['<id-1>', '<id-2>'],
      html: '<p><Introdução curta à subsecção.></p>' }
  ]
};
```

**Lembrete de ligação no `app/index.html`:**

1. `<script src="nos32.js"></script>` entre as linhas ~394 e ~464.
2. `if (typeof EXTRA_SUBS32 !== 'undefined') CATS.forEach(function (c) { if (EXTRA_SUBS32[c.id]) c.subs = c.subs.concat(EXTRA_SUBS32[c.id]); });` junto às outras linhas de merge (~682–690).

**Lembrete de posicionamento no `app/estrutura.js`:** entradas em `EST_ITEM` para cada id novo, com a categoria, subsecção e grupo finais (ver passo B6).

---

## 11. Anexo B — Mapa de categorias, subsecções e grupos

Extraído de `app/estrutura.js` (`EST_CATS`). Use os ids exatos. O campo `cat` de um tópico usa o **nome** da categoria, não o id.

### Categorias (nome → id)

| Nome (`cat`) | id | Subsecções |
|--------------|----|------------|
| Essenciais | `essenciais` | 8 |
| Saúde | `saude` | 7 |
| Água | `agua` | 4 |
| Alimentação | `alimentacao` | 8 |
| Casa e catástrofes | `casa` | 4 |
| Natureza | `natureza` | 2 |
| Ferramentas e ofícios | `ferramentas` | 4 |
| Energia e comunicação | `energia` | 2 |
| Informática | `informatica` | 2 |

### Subsecções

| id da subsecção | Nome | Categoria | Grupos |
|-----------------|------|-----------|--------|
| `sc-essenciais-prioridades-e-preparacao` | Prioridades e preparação | essenciais | — |
| `sc-essenciais-abrigo-roupa-e-dormir` | Abrigo, roupa e dormir | essenciais | — |
| `sc-essenciais-fogo` | Fogo | essenciais | — |
| `sc-essenciais-orientacao-e-ceu` | Orientação e céu | essenciais | — |
| `sc-essenciais-sinalizacao` | Sinalização | essenciais | — |
| `sc-essenciais-gestao-do-grupo` | Gestão do grupo | essenciais | — |
| `sc-essenciais-documentos-dinheiro-e-folhas` | Documentos, dinheiro e folhas | essenciais | — |
| `sc-essenciais-treino` | Treino | essenciais | — |
| `sc-saude-primeiros-socorros` | Primeiros socorros | saude | 9 |
| `sc-saude-sinais-e-sintomas` | Sinais e sintomas | saude | — |
| `sc-saude-doencas-e-infecoes` | Doenças e infeções | saude | — |
| `sc-saude-pele-parasitas-e-incomodos` | Pele, parasitas e incómodos | saude | — |
| `sc-saude-higiene-e-contagio` | Higiene e contágio | saude | — |
| `sc-saude-medicina-sem-medico` | Medicina sem médico | saude | — |
| `sc-saude-saude-mental` | Saúde mental | saude | — |
| `sc-agua-beber-e-racionar` | Beber e racionar | agua | — |
| `sc-agua-encontrar-e-captar` | Encontrar e captar | agua | — |
| `sc-agua-tratar-a-agua` | Tratar a água | agua | — |
| `sc-agua-outras-bebidas` | Outras bebidas | agua | — |
| `sc-alimentacao-regras-de-seguranca` | Regras de segurança | alimentacao | — |
| `sc-alimentacao-recolher-na-natureza` | Recolher na natureza | alimentacao | — |
| `sc-alimentacao-frutas` | Frutas | alimentacao | — |
| `sc-alimentacao-alimentos-calorias-e-plantio` | Alimentos: calorias e plantio | alimentacao | — |
| `sc-alimentacao-caca-e-pesca` | Caça e pesca | alimentacao | 3 |
| `sc-alimentacao-cozinhar` | Cozinhar | alimentacao | — |
| `sc-alimentacao-conservar` | Conservar | alimentacao | 5 |
| `sc-alimentacao-produzir` | Produzir | alimentacao | 3 |
| `sc-casa-operacao-em-casa` | Operação em casa | casa | — |
| `sc-casa-frio-calor-e-apagao` | Frio, calor e apagão | casa | — |
| `sc-casa-catastrofes` | Catástrofes | casa | 6 |
| `sc-casa-radiacao-e-nuclear` | Radiação e nuclear | casa | — |
| `sc-natureza-animais` | Animais | natureza | 4 |
| `sc-natureza-plantas` | Plantas | natureza | 1 |
| `sc-ferramentas-ferramentas` | Ferramentas | ferramentas | 4 |
| `sc-ferramentas-nos-e-cordas` | Nós e cordas | ferramentas | — |
| `sc-ferramentas-cestaria-fibras-e-costura` | Cestaria, fibras e costura | ferramentas | — |
| `sc-ferramentas-madeira-e-materiais` | Madeira e materiais | ferramentas | — |
| `sc-energia-energia` | Energia | energia | — |
| `sc-energia-comunicar-sem-rede` | Comunicar sem rede | energia | — |
| `sc-informatica-programar-sem-internet` | Programar sem internet | informatica | — |
| `sc-informatica-inteligencia-artificial` | Inteligência artificial | informatica | — |

### Grupos (id → subsecção)

Os grupos (`sg-…`) só existem nas subsecções com número na coluna «Grupos». Os ids completos estão em `app/estrutura.js`. Para listá-los:

```bash
node -e "eval(require('fs').readFileSync('app/estrutura.js','utf8')); EST_CATS.forEach(c=>c.subs.forEach(s=>(s.grupos||[]).forEach(g=>console.log(s.id,'→',g.id,'|',g.nome))))"
```

### Mapas de apoio em `app/estrutura.js`

| Variável | Tamanho aproximado | Função |
|----------|--------------------|--------|
| `EST_CATS` | 9 categorias, 41 subsecções | Estrutura final do menu. |
| `EST_SUB` | ~205 entradas | Subsecção antiga → nova (`[categoria, subsecção, grupo]`). |
| `EST_ITEM` | ~182 entradas | Tópico → sítio final (`[categoria, subsecção, grupo]`). |
| `EST_FALLBACK` | 15 entradas | Categoria antiga → categoria nova, para «Outros temas». |
| `EST_OCULTAR_VAZIA` | 5 ids | Subsecções que não aparecem se ficarem vazias. |

---

## 12. Anexo C — Ficheiros e funções de referência

| Ficheiro | Papel para quem acrescenta tópicos |
|----------|------------------------------------|
| `app/nos.js` | Define `NOS` (objeto de tópicos), `NOS_CATEGORIAS`, `nosResolver` (ligações `{{id\|texto}}`), `nosLigacoes`, `nosVemDe`, `renderNo`, `renderIndice`. |
| `app/nos2.js` … `app/nos31.js` | Lotes de tópicos. O modelo está no Anexo A. |
| `app/conteudo-a.js`, `conteudo-b.js`, `conteudo-c.js` | Temas extra (`EXTRA_A`, `EXTRA_B`, `EXTRA_C`). Merge feito no `index.html` (~linha 663). Para acrescentar, siga o caminho B com `nosNN.js` (mais simples). |
| `app/estrutura.js` | `EST_CATS`, `EST_SUB`, `EST_ITEM`, `EST_FALLBACK`, `reorganizarCategorias()`, `EST_REG`. |
| `app/index.html` | Lista de `<script>` (~394–464), bloco inline que monta `CATS` (~465), merges `EXTRA_SUBS*` (~682–690), chamadas `temasAplicar`, `reorganizarCategorias`, `aplicarIlustracoes` (~697–700). |
| `app/temas.js` | Temas do utilizador (caminho A): `temasPrompt`, `temasVerificar`, `temasGravar`, `temasAplicar`, `renderNovoTema`. |
| `app/ilustracoes.js` | `ILUSTRACOES`, `ILUSTRACOES_FICHEIROS`, `aplicarIlustracoes()`. |
| `app/nos18.js` | `migraTopicos()`: migração de tópicos antigos (formato `{id, nome, desc, html}`) para fichas próprias. Não é preciso para tópicos novos. |
| `app/orfas.js` | `LIGAR_ORFAS`: fichas sem subsecção, ligadas a subsecções existentes. |
| `app/bd/fontes.json` / `fontes.js` | Registo de fontes (`BD_FONTES`). |
| `app/bd/README.md` | Regras da base de conhecimento. |
| `app/sw.js` | Service worker: `VERSAO_CACHE`. |
| `app/bd/carregar-conteudo.js` | `GUIA_VERSAO` e carregamento condicionado da base SQLite. |
| `app/utilizador.php` | Backend dos temas do utilizador (só `127.0.0.1`). |
