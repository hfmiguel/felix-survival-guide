# Livros

Esta pasta é a biblioteca offline do guia. Cada livro é um ficheiro `.json` (`<id>.json`), e o catálogo está em `indice.json`. A app lê estes ficheiros: pesquisa, filtros, leitura e progresso ficam no aparelho.

## Como adicionar livros

1. Abra o guia pelo PHP (no computador ou no telemóvel, como já faz para as definições).
2. Vá a **Apps → Livros**.
3. Cole o link direto do livro no campo «Adicionar livro por link» e carregue em **Pré-visualizar o livro**.
4. Reveja o título, o autor, a categoria, o idioma e a descrição (a app sugere os dados que vêm no ficheiro) e carregue em **Guardar na biblioteca**. Também pode cancelar; nesse caso nada é guardado.

O PHP descarrega o ficheiro e converte-o em capítulos. Só depois de confirmar é que o livro fica em `livros/<id>.json` e no `indice.json`. Se um link falhar, a app mostra o motivo. Se importar de novo um link de um livro já existente, a versão antiga é substituída.

### Enviar um ficheiro

Se já tem o livro no computador, use **Ou enviar um ficheiro**:

1. Escolha o ficheiro (**EPUB**, **PDF**, **TXT** ou **HTML**) e carregue em **Enviar ficheiro**. Fica guardado de forma temporária.
2. Carregue em **Converter e pré-visualizar**. A conversão é a mesma do link, e a barra de progresso mostra o passo em que está (o envio também tem barra).
3. Reveja os dados e carregue em **Guardar na biblioteca**.

Notas sobre cada formato:

- **EPUB**: as imagens (PNG, JPG, GIF e WebP) são guardadas em `livros/<id>/imagens/` e aparecem no texto, onde estavam no livro. As imagens em SVG não são guardadas.
- **PDF**: só texto. Precisa do **pdftotext** (pacote poppler-utils, ou Poppler para Windows) instalado e no PATH do PHP. As imagens não são preservadas, e uma digitalização (só imagem, sem texto) não funciona.
- **TXT** e **HTML**: só texto. No HTML, cada título (h1 a h4) começa um capítulo.

O tamanho máximo vem do PHP: `upload_max_filesize` e `post_max_size` no `php.ini` (para 40 MB, por exemplo, `40M` em ambos). A app mostra o limite atual por baixo do campo.

Os envios que não forem convertidos, e as pré-visualizações que não forem guardadas, são apagados ao fim de um dia.

## Como editar ou apagar um livro

Abra o livro (Apps → Livros → Iniciar leitura ou Continuar). Com o PHP deste computador ativo, aparecem os botões:

- **Editar dados**: altera título, autor, categoria, idioma e descrição. O texto do livro e a fonte não mudam.
- **Apagar livro**: pede confirmação. O livro sai do `indice.json`, e o ficheiro `<id>.json` e a pasta `<id>/` (com as imagens) são apagados. Não se desfaz; para o voltar a ter, importe o link ou o ficheiro de novo.

Os dados são alterados só neste computador. Os botões não aparecem quando o guia é aberto como ficheiro offline ou noutro aparelho.

O servidor precisa das extensões **curl**, **zip** e **dom** do PHP. Para PDF, precisa também do pdftotext.

## Fontes legais

- Projeto Gutenberg (gutenberg.org): domínio público, incluindo obras em português.
- Wikisource em português (pt.wikisource.org).
- Standard Ebooks (standardebooks.org): domínio público, em inglês.
- Livris (livris.com.br). Confirme sempre a licença de cada obra: a tradução pode não ser de domínio público, mesmo que o texto original seja.
- Domínio Público (dominiopublico.gov.br) e Biblioteca Nacional Digital (purl.pt): para já não são aceites pelo importador.
- Biblioteca municipal: muitas têm ebooks gratuitos para os seus leitores.

Use apenas livros de domínio público ou de uso livre. Confirme a licença de cada obra antes de a adicionar.
