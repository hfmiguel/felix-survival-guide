# CLAUDE.md — Félix Survival Guide

Guia de sobrevivência **offline** em português de Portugal (PT-PT). Não é um repositório web comum: é uma **PWA** (Progressive Web App) que corre no browser, funciona sem internet e guarda dados do utilizador num SQLite local.

Este guia serve para uma LLM (ou um assistente de código) trabalhar neste repositório com segurança e coerência.

---

## 1. O que é

- **Domínio:** guia de campo para situações sem internet, comunicações nem serviços públicos (sobrevivência, primeiros socorros, abrigo, água, alimentos, radiação, mapa, comunicação, biblioteca).
- **Não substitui** a ligação ao **112** nem orientação médica/autoridades.
- **Idioma:** português de Portugal (PT-PT). Escrever sempre em PT-PT.
- **Estado de verificação:** cada registo tem um campo `estado` (ver secção 6). Nunca falsificar o `estado`.

---

## 2. Arquitetura

```
FelixSurvivalGuide/
├── index.html              # Redireciona para app/index.html
├── CLAUDE.md               # Este guia
├── GUIA_TOPICOS.md         # Como acrescentar temas e tópicos (passo a passo)
├── database/               # Base SQLite (criada automaticamente: guia.sqlite)
└── app/
    ├── index.html          # App principal (single-page, ~132 KB)
    ├── sw.js               # Service worker (cache offline)
    ├── manifest.json       # Metadados da PWA (ícones, cores, PT-PT)
    ├── api.php             # Backend: dados do utilizador (pessoas, estoques, mapa, luz, alquimia)
    ├── definicoes.php      # Backend: migrações, sincronização JSON, upload ZIP, estado
    ├── utilizador.php      # Backend: temas importados por LLM (tabela temas_utilizador)
    ├── livros-importar.php # Backend: importar livros (EPUB/PDF/TXT/HTML)
    ├── *.js                # Módulos de funcionalidade (ver secção 4)
    ├── bd/                 # Base de conhecimento em JSON (ver secção 6)
    ├── livros/             # Biblioteca offline do utilizador (ver secção 7)
    ├── migrations/         # Migrações SQL do SQLite (ver secção 5)
    ├── vendor/             # MapLibre, three.js, pmtiles (mapas e 3D)
    ├── icons/              # Ícones da PWA
    └── img/                # Imagens do guia
```

**Regra de ouro da estrutura:** o PHP serve a **raiz** do projeto (`index.html` na raiz, `app/` a subpasta). O `api.php` procura a base em `../database/guia.sqlite` — ou seja, **fora** da pasta `app/`, para não se perder ao atualizar o projeto.

---

## 3. Como correr

### Opção A — Servidor PHP embutido (recomendado para desenvolvimento)

```bash
cd /home/felix/Projetos/Pessoal/GithubPessoal/ServicesPcLocal/FelixSurvivalGuide
php -S 127.0.0.1:8080
```

Abre `http://127.0.0.1:8080/` no browser. O `127.0.0.1` é um contexto seguro, pelo que o **service worker e a PWA funcionam**. A base `database/guia.sqlite` é criada automaticamente.

### Opção B — PSS MCP (URL acessível de outro aparelho)

O site é gerido pelo PSS MCP: `felix-survival-guide.felix-server.localhost:8012`, servidor PHP, escuta local. A criação e a aprovação do site fazem-se na página do PSS MCP, não neste repositório.

### Requisitos do PHP

- `pdo_sqlite`, `zip`, `curl`, `mbstring`, `dom`
- `exec` ativo (para ler PDF via `pdftotext`)
- `pdftotext` (Poppler) instalado no PATH (só para importar PDF)

---

## 4. Frontend (JavaScript)

A app é uma single-page em `app/index.html`. Os módulos são carregados como scripts globais (`var`), **não** como módulos ES (`import`/`export`). Não usar `export`/`import` — o runtime usa `var` global.

| Módulo | Função |
|--------|--------|
| `guia.js` | Documentação, técnica, usabilidade (secção "Sobre") |
| `estrutura.js` | Estrutura da app (menu, navegação, breadcrumbs) |
| `extras.js` | Ações da página (imprimir, guardar offline), busca global, listas com memória, referência rápida do estado de verificação, ligações "Ver também" |
| `definicoes.js` | Definições: estado do PHP e da SQLite, migrações, sincronização dos JSON, atualização por ZIP, tamanho da letra. Só funciona com o guia a correr no PHP deste computador |
| `pwa.js` | Instalar/gerir PWA |
| `sw.js` | Service worker (offline) |
| `mapa.js` | Mapas (MapLibre + PMTiles) |
| `ceu3d.js` / `ceu-dados.js` | Radiação e céu (3D) |
| `abrigo.js` / `comunicacao.js` / `radiacao.js` / `triagem.js` | Secções de conteúdo |
| `pessoas.js` / `estoque.js` / `armazenamento.js` | Dados do utilizador (localStorage) |
| `alquimia.js` / `preparos.js` | Alquimia e preparos |
| `livros.js` / `livros-importar.php` | Biblioteca offline |
| `aprender.js` | Lições de idiomas (vocabulário e frases); o progresso fica neste aparelho |
| `rotas.js` | Cálculo de rotas (funções sem DOM, testáveis) |
| `morse.js` | Código Morse |
| `idiomas.js`, `idiomas-mais.js`, `idioma-en.js`, `idioma-es.js`, `idioma-ja.js`, `idioma-zh.js` | Traduções. `idiomas-mais.js` carrega depois de `idiomas.js` e antes de `idioma-*.js` |
| `temas.js` | Temas importados por LLM |
| `nos.js`, `nos2.js` … `nos31.js` | Temas em rede: nós com secções e ligações `{{id\|texto}}`. `nos.js` define as categorias; os restantes acrescentam lotes |
| `conteudo-a.js`, `conteudo-b.js`, `conteudo-c.js` | Temas extra (`EXTRA_A`, `EXTRA_B`, `EXTRA_C`) |
| `ilustracoes.js` | Ilustrações das fichas (SVG e fotos com licença confirmada). `aplicarIlustracoes()` corre no `index.html`, depois de `reorganizarCategorias()` |
| `orfas.js` | Fichas sem subsecção, ligadas a subsecções existentes |
| `revisao.js` | Revisão das fichas (fusões, correções, fontes). Ficheiro gerado: não editar à mão |

**Acrescentar temas ou tópicos:** seguir o [GUIA_TOPICOS.md](GUIA_TOPICOS.md) (caminhos A, B e C, com checklist de verificação).

**Testar lógica sem browser:** alguns módulos expõem funções "sem DOM" (ex. `rotas.js`: `rotaKmLinhaReta`, `rotaDecodificar`). São as mais fáceis de testar; ver exemplo na secção 10. Para testar no browser, carregar os scripts via DevTools.

---

## 5. Backend PHP e base de dados

### Base: SQLite (`database/guia.sqlite`)

Criada automaticamente. As tabelas vêm de **migrações** em `app/migrations/` (executadas em transação, por ordem numérica):

| Migração | Tabela(s) |
|----------|-----------|
| `001_inicial.sql` | `dados` (chave-valor: pessoas, estoques, listas, luz, alquimia) |
| `002_conteudo.sql` | `fontes`, `alimentos`, `plantas`, `evidencias`, `operacao`, `indice` |
| `003_sincronizacoes.sql` | `sincronizacoes`, `metadados` |
| `004_metadados_versao.sql` | `metadados_versao` |
| `005_temas_utilizador.sql` | `temas_utilizador` |
| `006_mapa_pontos.sql` | `mapa_pontos` |

### Ficheiros PHP do backend

| Ficheiro | Responsabilidade |
|----------|------------------|
| `api.php` | Dados do utilizador (chave-valor + pontos do mapa). `GET /?chave=X` e `GET /?pontos`, `POST` JSON. |
| `definicoes.php` | Migrações, sincronização JSON→SQLite, upload ZIP, estado do PHP. **Só 127.0.0.1.** |
| `utilizador.php` | Temas importados por LLM. **Só 127.0.0.1.** |
| `livros-importar.php` | Importar livros (EPUB/PDF/TXT/HTML). **Só 127.0.0.1, sem túnel.** |

### Segurança do backend

- **`so_deste_computador()`:** recusa qualquer IP que não seja `127.0.0.1` ou `::1`.
- **`livros-importar.php`:** recusa cabeçalhos de túnel (`CF-Connecting-IP`, `X-Forwarded-For`, etc.) e origens que não `localhost`/`127.0.0.1`.
- **`api.php`:** lista branca de `CHAVES_PERMITIDAS`.
- **`utilizador.php`:** valida o formato dos temas e bloqueia HTML perigoso (`script`, `iframe`, `img`, `style`, `javascript:`, etc.).

**Nunca** remover ou enfraquecer estas proteções. O backend só deve ser usado localmente.

---

## 6. Base de conhecimento (`app/bd/`)

Conhecimento em JSON, com **fontes e estado de verificação**. Regras (ver `app/bd/README.md`):

1. **Sem fonte, não entra.** Cada registo tem `fontes` com IDs de `fontes.json`.
2. **Campo `estado`.** Valores usados nos dados: `verificado` (lido na fonte), `por_verificar` (memória ou resumo), `parcial`, `texto_proprio`, `texto_bd`, `sem registo de verificação`. `rejeitado` está definido no `app/bd/README.md`, mas ainda não é usado nos dados.
3. **Comestibilidade e toxicidade** ficam `"comestivel": "nao_verificado"` até haver fonte oficial/toxicologia.
4. **Imagens** só entram com licença verificada (`creditos`).
5. Dados do Trefle são CC BY 4.0, mas registo com fonte externa mantém a licença dessa fonte.
6. Nenhum registo substitui o 112 ou orientação médica.

| Ficheiro | Conteúdo |
|----------|----------|
| `fontes.json` | Registo de fontes (URL, licença, data) |
| `plantas.json` | Fichas de plantas (botânica) |
| `alimentos.json` | Fichas de alimentos (dicionário por id) |
| `evidencias.json` | Afirmações de primeiros socorros/sobrevivência, com fonte e `estado` |
| `operacao.json` | Registos de operação em casa |
| `indice.json` | Índice gerado automaticamente (não editar à mão) |

**Ao editar conteúdo:** manter sempre `fontes` e `estado`. Não inventar fontes. Não subir o `estado` de verificação sem justificativa.

---

## 7. Livros (`app/livros/`)

Biblioteca offline do utilizador. Os livros são adicionados pelo próprio utilizador: cada livro é `<id>.json`, e o catálogo está em `app/livros/indice.json`.

- **Importação:** via `livros-importar.php` (do link ou do ficheiro). Dois passos: **pré-visualizar → confirmar**.
- **Formatos:** EPUB (preserva imagens rasterizadas), PDF (via `pdftotext`), TXT, HTML.
- **Links permitidos:** Projeto Gutenberg, Wikisource, Standard Ebooks, Livris.
- **Imagens** guardadas em `app/livros/<id>/imagens/`.
- **Regra:** o catálogo funde-se; um livro já guardado nunca é substituído.
- **Conteúdo pessoal:** não se versiona (ver secção 9).

---

## 8. Offline (PWA)

- `sw.js` cacheia a SHELL (`./`, `index.html`, `manifest.json`, ícones) e atualiza o resto em segundo plano.
- **Ignora** `.php`, `arquivos/`, `Range` (mapa PMTiles), `.pmtiles`.
- **Primeira visita:** clicar em **Guardar para offline** quando a página está online.
- **ZIP:** descompactar e abrir `index.html` — corre sem servidor nem instalação.

---

## 9. Boas práticas ao trabalhar aqui

1. **PT-PT** sempre (vocabulário e ortografia de Portugal).
2. **Não inventar fontes** nem falsificar o `estado` de verificação.
3. **Não enfraquecer** as proteções do backend (ver secção 5).
4. **Módulos JS** são `var` globais — não usar `import`/`export`.
5. **Base em `../database/`** — fora de `app/`, para sobreviver a atualizações.
6. **Migrações** em vez de SQL à mão: adicionar um `NNN_nome.sql` novo, nunca editar migrações já aplicadas.
7. **`indice.json`** é gerado automaticamente — não editar à mão.
8. **Não se versiona** (conteúdo pessoal ou gerado localmente): `database/guia.sqlite` (e `-wal`, `-shm`, `-journal`), `app/livros/*.json` e `app/livros/*/` (exceto `app/livros/README.md`), `resultados_grandes/`, `.claude/settings.local.json`. As regras ficam no `.gitignore`.
9. Verificar as alterações como indicado na secção 10.
10. Ao reportar erros de conteúdo, anotar o tema e confirmar com fonte oficial antes de corrigir.

---

## 10. Comandos e verificação

```bash
# Servidor local (ver secção 3)
php -S 127.0.0.1:8080

# Endpoints do backend (com o servidor a correr)
curl "http://127.0.0.1:8080/app/definicoes.php"                 # estado do PHP e migrações
curl "http://127.0.0.1:8080/app/api.php?chave=manual-pessoas"   # dados do utilizador

# Testar rotaKmLinhaReta de rotas.js (Node): Lisboa–Porto, ≈ 275 km
node -e "eval(require('fs').readFileSync('app/rotas.js','utf8')); console.log(rotaKmLinhaReta({lat:38.7,lon:-9.1},{lat:41.15,lon:-8.61}))"
```

**Checklist antes de dar uma alteração como feita** (não há suíte de testes automáticos):

- **PHP alterado:** `php -l app/<ficheiro>.php` sem erros de sintaxe.
- **`rotas.js` alterado:** correr o comando Node acima e confirmar o resultado.
- **Outros JS alterados:** abrir `http://127.0.0.1:8080/` e confirmar que a consola do browser não tem erros.
- **Conteúdo alterado** (`app/bd/`, `nos*.js`, `conteudo-*.js`): confirmar `fontes` e `estado` em cada registo novo.

---

## 11. Glossário

| Termo | Significado |
|-------|-------------|
| **PWA** | App web instalável, funciona offline |
| **Service worker** | `sw.js`, gere o cache offline |
| **Dataset** | Um dos JSON da base de conhecimento (fontes, plantas, etc.) |
| **Tema** | Ficha criada por LLM, guardada em `temas_utilizador` |
| **Estado** | Valor do campo `estado` de um registo (secção 6), que indica o grau de verificação da informação |
| **Migração** | Ficheiro SQL que altera a base, por ordem numérica |
| **SHELL** | Ficheiros cacheados à primeira pelo service worker |
