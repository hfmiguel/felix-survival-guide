<?php
/* Gerir livros por link ou por ficheiro (EPUB, PDF, TXT, HTML): importar em dois passos (pré-visualizar e confirmar), editar os dados e apagar.
   Só responde a pedidos vindos deste computador. Um túnel (ex.: Cloudflare) liga-se a partir de 127.0.0.1,
   por isso os pedidos com cabeçalhos de proxy ou de túnel são recusados. */
declare(strict_types=1);

const PASTA_LIVROS = __DIR__ . '/livros';
const PASTA_PENDENTES = PASTA_LIVROS . '/pendentes';
const MAX_BYTES = 40 * 1024 * 1024;
const MAX_PEDIDO = 65536;
const DOMINIOS_PERMITIDOS = [
    'www.gutenberg.org' => 'Projeto Gutenberg',
    'gutenberg.org' => 'Projeto Gutenberg',
    'pt.wikisource.org' => 'Wikisource',
    'en.wikisource.org' => 'Wikisource',
    'standardebooks.org' => 'Standard Ebooks',
    'www.standardebooks.org' => 'Standard Ebooks',
    'livris.com.br' => 'Livris',
    'www.livris.com.br' => 'Livris',
];
const DC = 'http://purl.org/dc/elements/1.1/';
const CAP_RE = '/^\s*(CHAPTER|Chapter|CAPÍTULO|Capítulo|CAPITULO|Capitulo|LIVRO|Livro|PARTE|Parte)\b.*$/u';
const IDIOMAS = ['english' => 'en', 'portuguese' => 'pt', 'french' => 'fr', 'spanish' => 'es',
    'german' => 'de', 'italian' => 'it', 'latin' => 'la', 'dutch' => 'nl'];
/* Upload de ficheiros e imagens de livros (EPUB preserva as imagens rasterizadas; SVG não) */
const EXTENSOES_ENVIO = ['epub', 'pdf', 'txt', 'htm', 'html'];
const TAMANHO_MAX_IMAGEM = 5 * 1024 * 1024;
const TAMANHO_MAX_IMAGENS = 60 * 1024 * 1024;
const MAX_IMAGENS = 300;

function responder(int $codigo, array $corpo): void {
    http_response_code($codigo);
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function so_deste_computador(): void {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    foreach (['HTTP_CF_CONNECTING_IP', 'HTTP_CF_RAY', 'HTTP_X_FORWARDED_FOR', 'HTTP_X_REAL_IP', 'HTTP_FORWARDED'] as $cabecalho) {
        if (!empty($_SERVER[$cabecalho])) {
            responder(403, ['erro' => 'Só é possível a partir deste computador, sem túnel.']);
        }
    }
    if (!in_array($ip, ['127.0.0.1', '::1'], true)) {
        responder(403, ['erro' => 'Só é possível a partir deste computador.']);
    }
    $origem = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ($origem !== '' && !preg_match('#^https?://(localhost|127\.0\.0\.1)(:\d+)?$#', $origem)) {
        responder(403, ['erro' => 'Origem não permitida.']);
    }
}

/* ---------- Validação e descarregamento ---------- */

function validar_url(string $url): array {
    $p = parse_url($url);
    if (!is_array($p) || ($p['scheme'] ?? '') !== 'https' || empty($p['host'])) {
        throw new InvalidArgumentException('O link tem de começar por https://.');
    }
    if (isset($p['port']) && (int) $p['port'] !== 443) {
        throw new InvalidArgumentException('Porta não permitida.');
    }
    if (!array_key_exists(strtolower($p['host']), DOMINIOS_PERMITIDOS)) {
        throw new InvalidArgumentException('Só aceito links do Projeto Gutenberg, da Wikisource, da Standard Ebooks ou da Livris.');
    }
    return $p;
}

function descarregar(string $url): string {
    if (!function_exists('curl_init')) {
        throw new RuntimeException('A extensão curl do PHP não está ativa.');
    }
    $tmp = tempnam(sys_get_temp_dir(), 'livro');
    if ($tmp === false) {
        throw new RuntimeException('Não consegui criar um ficheiro temporário.');
    }
    $fh = fopen($tmp, 'wb');
    if ($fh === false) {
        @unlink($tmp);
        throw new RuntimeException('Não consegui escrever o ficheiro temporário.');
    }
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_FILE => $fh,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_MAXREDIRS => 5,
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_REDIR_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_FAILONERROR => true,
        CURLOPT_CONNECTTIMEOUT => 15,
        CURLOPT_TIMEOUT => 90,
        CURLOPT_MAXFILESIZE => MAX_BYTES,
        CURLOPT_USERAGENT => 'FelixSurvivalGuide/1.0 (biblioteca pessoal)',
    ]);
    $ok = curl_exec($ch);
    $final = (string) curl_getinfo($ch, CURLINFO_EFFECTIVE_URL);
    curl_close($ch);
    fclose($fh);
    if ($ok === false) {
        @unlink($tmp);
        throw new RuntimeException('Não consegui descarregar o link. Confirme que é o link direto do livro.');
    }
    $host = strtolower((string) parse_url($final, PHP_URL_HOST));
    if (!array_key_exists($host, DOMINIOS_PERMITIDOS)) {
        @unlink($tmp);
        throw new RuntimeException('O link redirecionou para um site que não é permitido.');
    }
    return $tmp;
}

/* ---------- Leitura de EPUB ---------- */

function primeiro_texto(DOMDocument $dom, string $ns, string $local): string {
    $nos = $dom->getElementsByTagNameNS($ns, $local);
    return $nos->length ? trim((string) $nos->item(0)->textContent) : '';
}

function normalizar_caminho(string $c): string {
    $partes = [];
    foreach (explode('/', $c) as $s) {
        if ($s === '' || $s === '.') continue;
        if ($s === '..') array_pop($partes);
        else $partes[] = $s;
    }
    return implode('/', $partes);
}

function blocos_html(string $xml): array {
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="UTF-8">' . $xml, LIBXML_NOERROR | LIBXML_NOWARNING);
    libxml_clear_errors();
    $xp = new DOMXPath($dom);
    $blocos = [];
    foreach ($xp->query('//h1|//h2|//h3|//h4|//p|//li|//blockquote|//img|//image') as $no) {
        if ($no->nodeName === 'img' || $no->nodeName === 'image') {
            $src = $no->getAttribute('src') ?: ($no->getAttribute('href') ?: $no->getAttribute('xlink:href'));
            if ($src !== '') $blocos[] = ['img', $src, trim((string) $no->getAttribute('alt'))];
            continue;
        }
        $t = trim((string) preg_replace('/\s+/u', ' ', $no->textContent));
        if ($t === '') continue;
        $tipo = preg_match('/^h[1-4]$/i', $no->nodeName) ? 'titulo' : 'par';
        $blocos[] = [$tipo, $t];
    }
    return $blocos;
}

/* Grava uma imagem rasterizada em $pastaDestino/imagens/ e devolve o caminho relativo (ou null se não for aceite).
   Reconhece o tipo pelos primeiros bytes, não pela extensão. */
function guardar_imagem(string $dados, string $pastaDestino, array &$estado): ?string {
    if ($pastaDestino === '' || $dados === '' || strlen($dados) > TAMANHO_MAX_IMAGEM) return null;
    if (str_starts_with($dados, "\xFF\xD8\xFF")) $ext = 'jpg';
    elseif (str_starts_with($dados, "\x89PNG\r\n\x1a\n")) $ext = 'png';
    elseif (str_starts_with($dados, 'GIF87a') || str_starts_with($dados, 'GIF89a')) $ext = 'gif';
    elseif (str_starts_with($dados, 'RIFF') && substr($dados, 8, 4) === 'WEBP') $ext = 'webp';
    else return null;
    if ($estado['n'] >= MAX_IMAGENS || $estado['bytes'] + strlen($dados) > TAMANHO_MAX_IMAGENS) return null;
    $pasta = $pastaDestino . '/imagens';
    if (!is_dir($pasta) && !@mkdir($pasta, 0775, true) && !is_dir($pasta)) {
        throw new RuntimeException(motivo_falha('Não consegui criar a pasta das imagens'));
    }
    $estado['n']++;
    $estado['bytes'] += strlen($dados);
    $nome = 'img-' . $estado['n'] . '.' . $ext;
    if (@file_put_contents($pasta . '/' . $nome, $dados) === false) {
        throw new RuntimeException(motivo_falha('Não consegui guardar uma imagem'));
    }
    return 'imagens/' . $nome;
}

function ler_epub(string $caminho, string $pastaDestino = '', ?callable $aoAvancar = null): array {
    $zip = new ZipArchive();
    if ($zip->open($caminho) !== true) {
        throw new RuntimeException('Não consegui abrir o EPUB.');
    }
    $container = $zip->getFromName('META-INF/container.xml');
    $cdom = new DOMDocument();
    if ($container === false || !$cdom->loadXML($container)) {
        throw new RuntimeException('EPUB sem container.xml válido.');
    }
    $rootfile = $cdom->getElementsByTagName('rootfile')->item(0);
    if (!$rootfile) {
        throw new RuntimeException('EPUB sem ficheiro de conteúdo (OPF).');
    }
    $opfCaminho = $rootfile->getAttribute('full-path');
    $base = dirname($opfCaminho);
    if ($base === '.') $base = '';
    $opfXml = $zip->getFromName($opfCaminho);
    $opf = new DOMDocument();
    if ($opfXml === false || !$opf->loadXML($opfXml)) {
        throw new RuntimeException('EPUB com OPF inválido.');
    }
    $meta = [
        'titulo' => primeiro_texto($opf, DC, 'title'),
        'autor' => primeiro_texto($opf, DC, 'creator'),
        'idioma' => primeiro_texto($opf, DC, 'language'),
        'descricao' => primeiro_texto($opf, DC, 'description'),
        'assunto' => primeiro_texto($opf, DC, 'subject'),
    ];
    $manifesto = [];
    foreach ($opf->getElementsByTagName('item') as $it) {
        $manifesto[$it->getAttribute('id')] = $it->getAttribute('href');
    }
    $caps = [];
    $imagens = ['n' => 0, 'bytes' => 0];
    $vistas = [];
    $refs = $opf->getElementsByTagName('itemref');
    $total = max(1, $refs->length);
    $feitos = 0;
    foreach ($refs as $ir) {
        $feitos++;
        if ($aoAvancar) $aoAvancar($feitos / $total);
        $href = $manifesto[$ir->getAttribute('idref')] ?? '';
        if ($href === '' || !preg_match('/\.x?html?$/i', $href)) continue;
        if (preg_match('/pg-(header|footer)/i', $href)) continue;
        $interno = normalizar_caminho(($base !== '' ? $base . '/' : '') . $href);
        $bruto = $zip->getFromName($interno);
        if ($bruto === false) continue;
        /* As imagens são relativas ao ficheiro XHTML onde estão */
        $pastaXhtml = dirname($interno);
        if ($pastaXhtml === '.') $pastaXhtml = '';
        $titulos = [];
        $pars = [];
        foreach (blocos_html($bruto) as $bloco) {
            if ($bloco[0] === 'img') {
                if ($pastaDestino === '') continue;
                $alvo = normalizar_caminho(($pastaXhtml !== '' ? $pastaXhtml . '/' : '') . rawurldecode($bloco[1]));
                if (!array_key_exists($alvo, $vistas)) {
                    $dados = $zip->getFromName($alvo);
                    $vistas[$alvo] = $dados === false ? null : guardar_imagem($dados, $pastaDestino, $imagens);
                }
                if ($vistas[$alvo] !== null) $pars[] = ['imagem' => $vistas[$alvo], 'alt' => $bloco[2]];
                continue;
            }
            [$tipo, $t] = $bloco;
            if ($tipo === 'titulo') $titulos[] = $t;
            else $pars[] = $t;
        }
        if ($pars) {
            $caps[] = ['titulo' => $titulos[0] ?? null, 'paragrafos' => $pars];
        }
    }
    $zip->close();
    return [$meta, $caps];
}

/* ---------- Leitura de TXT (Projeto Gutenberg ou texto simples) ---------- */

function ler_txt(string $bruto): array {
    $texto = str_replace(["\r\n", "\r"], "\n", $bruto);
    if (str_starts_with($texto, "\xEF\xBB\xBF")) $texto = substr($texto, 3);
    if (!mb_check_encoding($texto, 'UTF-8')) $texto = mb_convert_encoding($texto, 'UTF-8', 'ISO-8859-1');
    $linhas = explode("\n", $texto);

    $meta = [];
    foreach (array_slice($linhas, 0, 400) as $l) {
        if (preg_match('/^(Title|Author|Language):\s*(.+)$/', trim($l), $m) && !isset($meta[$m[1]])) {
            $meta[$m[1]] = trim($m[2]);
        }
    }
    $ini = null; $fim = null;
    foreach ($linhas as $i => $l) {
        if ($ini === null && stripos($l, '*** START OF') !== false) $ini = $i;
        if ($fim === null && stripos($l, '*** END OF') !== false) $fim = $i;
    }
    $a = $ini !== null ? $ini + 1 : 0;
    $b = ($fim !== null && $fim > $a) ? $fim : count($linhas);
    $corpo = array_slice($linhas, $a, $b - $a);

    $caps = [];
    $titulo = null; $bloco = [];
    foreach ($corpo as $l) {
        if (preg_match(CAP_RE, $l) && mb_strlen(trim($l)) < 120) {
            if ($bloco || $titulo) $caps[] = [$titulo, $bloco];
            $titulo = trim($l);
            $bloco = [];
        } else {
            $bloco[] = $l;
        }
    }
    if ($bloco || $titulo) $caps[] = [$titulo, $bloco];

    $saida = [];
    foreach ($caps as [$t, $b2]) {
        $pars = paragrafos_txt($b2);
        if ($pars) $saida[] = ['titulo' => $t, 'paragrafos' => $pars];
    }
    return [['titulo' => $meta['Title'] ?? '', 'autor' => $meta['Author'] ?? '', 'idioma' => $meta['Language'] ?? '',
        'descricao' => '', 'assunto' => ''], $saida];
}

function paragrafos_txt(array $linhas): array {
    $out = []; $atual = [];
    foreach ($linhas as $l) {
        $t = trim($l);
        if ($t === '') {
            if ($atual) { $out[] = implode(' ', $atual); $atual = []; }
        } else {
            $atual[] = $t;
        }
    }
    if ($atual) $out[] = implode(' ', $atual);
    return array_values(array_filter($out, fn($p) => mb_strlen($p) > 1));
}

/* ---------- PDF e HTML ---------- */

/* PDF: texto extraído pelo pdftotext (Poppler), que tem de estar instalado e no PATH. Sem imagens. */
function ler_pdf(string $caminho): array {
    if (!function_exists('exec')) {
        throw new RuntimeException('Este PHP não permite executar programas (exec está desativado), por isso não consigo ler PDF.');
    }
    $saida = [];
    $rc = 1;
    @exec('pdftotext -v 2>&1', $saida, $rc);
    if ($rc !== 0) {
        throw new RuntimeException('Para ler PDF é preciso o pdftotext (pacote poppler-utils, ou Poppler para Windows) no PATH do PHP.');
    }
    $linhas = [];
    @exec('pdftotext -enc UTF-8 -nopgbrk ' . escapeshellarg($caminho) . ' - 2>&1', $linhas, $rc);
    $texto = implode("\n", $linhas);
    if ($rc !== 0 || trim($texto) === '') {
        throw new RuntimeException('Não encontrei texto neste PDF. Se for uma digitalização (só imagens), é preciso OCR antes.');
    }
    return ler_txt($texto);
}

/* HTML simples: título e autor do cabeçalho; cada título (h1–h4) começa um capítulo. As imagens externas não entram. */
function ler_html(string $bruto): array {
    $dom = new DOMDocument();
    libxml_use_internal_errors(true);
    $dom->loadHTML('<?xml encoding="UTF-8">' . $bruto, LIBXML_NOERROR | LIBXML_NOWARNING);
    libxml_clear_errors();
    $meta = ['titulo' => '', 'autor' => '', 'idioma' => '', 'descricao' => '', 'assunto' => ''];
    $titulo = $dom->getElementsByTagName('title');
    if ($titulo->length) $meta['titulo'] = trim((string) $titulo->item(0)->textContent);
    foreach ($dom->getElementsByTagName('meta') as $m) {
        $nome = strtolower($m->getAttribute('name'));
        if ($nome === 'author') $meta['autor'] = trim($m->getAttribute('content'));
        if ($nome === 'description') $meta['descricao'] = trim($m->getAttribute('content'));
    }
    $html = $dom->getElementsByTagName('html')->item(0);
    if ($html && $html->getAttribute('lang')) $meta['idioma'] = $html->getAttribute('lang');

    $caps = [];
    $tituloAtual = null;
    $pars = [];
    foreach (blocos_html($bruto) as $bloco) {
        if ($bloco[0] === 'img') continue;
        if ($bloco[0] === 'titulo') {
            if ($pars) $caps[] = ['titulo' => $tituloAtual, 'paragrafos' => $pars];
            $pars = [];
            $tituloAtual = $bloco[1];
        } else {
            $pars[] = $bloco[1];
        }
    }
    if ($pars) $caps[] = ['titulo' => $tituloAtual, 'paragrafos' => $pars];
    return [$meta, $caps];
}

function texto_utf8(string $s): string {
    if (str_starts_with($s, "\xEF\xBB\xBF")) $s = substr($s, 3);
    if (!mb_check_encoding($s, 'UTF-8')) $s = mb_convert_encoding($s, 'UTF-8', 'ISO-8859-1');
    return $s;
}

/* Capítulos do cabeçalho e do rodapé legal do Gutenberg (licença, «Release date», «START OF»…) não entram no livro */
function e_texto_legal(array $c): bool {
    $titulo = (string) ($c['titulo'] ?? '');
    if (preg_match('/Project Gutenberg|\*\*\*\s*(START|END)\s+OF/i', $titulo)) return true;
    $texto = implode(' ', array_filter($c['paragrafos'], 'is_string'));
    return count($c['paragrafos']) <= 25
        && (bool) preg_match('/\*\*\*\s*(START|END)\s+OF|Project Gutenberg (eBook|License)|Release date:|Produced by|^Title:/i', $texto);
}

/* ---------- Id, texto e idioma ---------- */

/* Id curto e estável: o slug limitado a 60 caracteres, com um sufixo do título completo se for cortado */
function slug(string $texto): string {
    $s = iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $texto);
    if ($s === false) $s = $texto;
    $base = trim((string) strtolower((string) preg_replace('/[^a-zA-Z0-9]+/', '-', $s)), '-');
    if ($base === '') return 'livro';
    if (strlen($base) <= 60) return $base;
    return rtrim(substr($base, 0, 60), '-') . '-' . substr(md5($texto), 0, 6);
}

function idioma_normal(string $valor): string {
    $v = trim($valor);
    if (isset(IDIOMAS[strtolower($v)])) return IDIOMAS[strtolower($v)];
    if (preg_match('/^([a-zA-Z]{2})(?:[-_].*)?$/', $v, $m)) return strtolower($m[1]);
    return strtolower($v);
}

/* Texto limpo e de tamanho máximo, sempre UTF-8 válido */
function texto_limpo(string $s, int $max): string {
    if (!mb_check_encoding($s, 'UTF-8')) $s = mb_scrub($s, 'UTF-8');
    $s = trim((string) preg_replace('/\s+/u', ' ', $s));
    return mb_substr($s, 0, $max);
}

/* Categoria sugerida a partir do assunto do EPUB (ex.: «Herbals -- Early works» → «Herbals») */
function tipo_sugerido(string $assunto): string {
    $p = trim(explode(' -- ', $assunto)[0] ?? '');
    return $p !== '' ? texto_limpo($p, 40) : '';
}

/* Valor de um campo do formulário; se não veio, usa o valor atual do livro */
function campo(array $dados, array $atuais, string $nome): string {
    $v = $dados[$nome] ?? $atuais[$nome] ?? '';
    return is_scalar($v) ? (string) $v : '';
}

/* Dados revistos pelo utilizador, validados (usados ao confirmar, editar) */
function campos_do_formulario(array $dados, array $atuais): array {
    $titulo = texto_limpo(campo($dados, $atuais, 'titulo'), 200);
    if ($titulo === '') {
        throw new InvalidArgumentException('O livro precisa de um título.');
    }
    $tipo = texto_limpo(campo($dados, $atuais, 'tipo'), 40);
    $idioma = texto_limpo(campo($dados, $atuais, 'idioma'), 10);
    return [
        'titulo' => $titulo,
        'autor' => texto_limpo(campo($dados, $atuais, 'autor'), 200),
        'descricao' => texto_limpo(campo($dados, $atuais, 'descricao'), 2000),
        'tipo' => $tipo !== '' ? $tipo : 'Geral',
        'idioma' => $idioma !== '' ? idioma_normal($idioma) : '',
    ];
}

/* ---------- Ficheiro → livro ---------- */

/* Formato pelo nome (do ficheiro guardado ou do link); sem extensão, o EPUB e o PDF reconhecem-se pelos primeiros bytes */
function ficheiro_para_livro(string $caminho, string $url, string $tipo, string $pastaImagens = '', string $nomeOriginal = '', ?callable $progresso = null): array {
    $avisar = $progresso ?? static function (string $etapa, int $percentagem): void {};
    $extensao = strtolower(pathinfo($caminho, PATHINFO_EXTENSION));
    if ($extensao === '') $extensao = strtolower(pathinfo((string) parse_url($url, PHP_URL_PATH), PATHINFO_EXTENSION));
    $inicio = (string) file_get_contents($caminho, false, null, 0, 8);
    $avisar('A abrir o ficheiro', 5);
    if (str_starts_with($inicio, "PK\x03\x04")) {
        [$meta, $caps] = ler_epub($caminho, $pastaImagens, function (float $fracao) use ($avisar): void {
            $avisar('A ler o texto e as imagens', 10 + (int) round(75 * $fracao));
        });
    } elseif (str_starts_with($inicio, '%PDF')) {
        $avisar('A extrair o texto do PDF', 20);
        [$meta, $caps] = ler_pdf($caminho);
    } elseif (in_array($extensao, ['htm', 'html'], true)) {
        $avisar('A ler o HTML', 20);
        [$meta, $caps] = ler_html(texto_utf8((string) file_get_contents($caminho)));
    } else {
        $avisar('A ler o texto', 20);
        [$meta, $caps] = ler_txt(texto_utf8((string) file_get_contents($caminho)));
    }
    $avisar('A organizar os capítulos', 90);
    $caps = array_values(array_filter($caps, fn($c) => !empty($c['paragrafos']) && !e_texto_legal($c)));
    if (!$caps) {
        throw new RuntimeException('Não encontrei texto neste ficheiro.');
    }
    $host = strtolower((string) parse_url($url, PHP_URL_HOST));
    $tituloOriginal = texto_limpo((string) ($meta['titulo'] ?? ''), 200);
    if ($tituloOriginal === '') {
        $tituloOriginal = $url !== ''
            ? (basename((string) parse_url($url, PHP_URL_PATH)) ?: 'Livro')
            : (texto_limpo(pathinfo($nomeOriginal, PATHINFO_FILENAME), 200) ?: 'Livro');
    }
    foreach ($caps as $i => &$c) {
        $c['titulo'] = $c['titulo'] ? texto_limpo((string) $c['titulo'], 200) : (count($caps) === 1 ? 'Texto integral' : 'Capítulo ' . ($i + 1));
    }
    unset($c);
    $tipoFinal = $tipo !== '' ? $tipo : (tipo_sugerido((string) ($meta['assunto'] ?? '')) ?: 'Geral');
    return [
        'id' => slug($tituloOriginal),
        'titulo' => $tituloOriginal,
        'autor' => texto_limpo((string) ($meta['autor'] ?? ''), 200),
        'idioma' => idioma_normal((string) ($meta['idioma'] ?? '')),
        'tipo' => $tipoFinal,
        'fonte' => $url === '' ? 'Ficheiro enviado' : (DOMINIOS_PERMITIDOS[$host] ?? $host),
        'descricao' => texto_limpo((string) ($meta['descricao'] ?? ''), 2000),
        'capitulos' => $caps,
    ];
}

/* Resumo do catálogo (sem o texto dos capítulos) */
function resumo_de_livro(array $livro, string $id): array {
    $palavras = 0;
    $imagens = 0;
    foreach ($livro['capitulos'] ?? [] as $c) {
        foreach ($c['paragrafos'] ?? [] as $p) {
            if (is_array($p)) { $imagens++; continue; }
            $palavras += count(preg_split('/\s+/u', trim((string) $p), -1, PREG_SPLIT_NO_EMPTY) ?: []);
        }
    }
    return [
        'id' => $id,
        'titulo' => (string) ($livro['titulo'] ?? ''),
        'autor' => (string) ($livro['autor'] ?? ''),
        'idioma' => (string) ($livro['idioma'] ?? ''),
        'tipo' => (string) ($livro['tipo'] ?? 'Geral'),
        'fonte' => (string) ($livro['fonte'] ?? ''),
        'descricao' => (string) ($livro['descricao'] ?? ''),
        'ficheiro' => $id . '.json',
        'capitulos' => count($livro['capitulos'] ?? []),
        'palavras' => $palavras,
        'imagens' => $imagens,
    ];
}

/* Apaga uma pasta e tudo o que tiver dentro (imagens de um livro, restos de uma pré-visualização) */
function apagar_pasta(string $pasta): void {
    if (!is_dir($pasta)) return;
    foreach (scandir($pasta) ?: [] as $nome) {
        if ($nome === '.' || $nome === '..') continue;
        $caminho = $pasta . '/' . $nome;
        if (is_dir($caminho) && !is_link($caminho)) apagar_pasta($caminho);
        else @unlink($caminho);
    }
    @rmdir($pasta);
}

/* ---------- Ids e ficheiros existentes ---------- */

/* Só aceita ids no formato do slug, para nunca sair da pasta livros/ */
function id_valido(string $id): string {
    if (!preg_match('/^[a-z0-9][a-z0-9-]{0,80}$/', $id)) {
        throw new InvalidArgumentException('Livro inválido.');
    }
    return $id;
}

function caminho_livro(string $id): string {
    $caminho = PASTA_LIVROS . '/' . id_valido($id) . '.json';
    if (!is_file($caminho)) {
        throw new InvalidArgumentException('Livro não encontrado.');
    }
    return $caminho;
}

/* ---------- Gravação ---------- */

/* Motivo exato de uma falha de escrita (o último aviso do PHP), para aparecer no ecrã */
function motivo_falha(string $padrao): string {
    $erro = error_get_last();
    $texto = $erro['message'] ?? '';
    if (preg_match('/Failed to open stream: (.+)$/', $texto, $m)) return $padrao . ' (' . trim($m[1]) . ')';
    return $texto !== '' ? $padrao . ' (' . $texto . ')' : $padrao;
}

/* Lê, altera e grava o catálogo livros/indice.json com trinco, para não haver duas escritas ao mesmo tempo */
function alterar_indice(callable $alterar): void {
    $fh = @fopen(PASTA_LIVROS . '/indice.json', 'c+');
    if ($fh === false) throw new RuntimeException(motivo_falha('Não consegui abrir o catálogo'));
    flock($fh, LOCK_EX);
    $dados = json_decode((string) stream_get_contents($fh), true);
    $lista = (is_array($dados) && isset($dados['livros']) && is_array($dados['livros'])) ? $dados['livros'] : [];
    $lista = array_values(array_filter($lista, 'is_array'));
    $lista = $alterar($lista);
    usort($lista, fn($a, $b) => strcasecmp((string) ($a['titulo'] ?? ''), (string) ($b['titulo'] ?? '')));
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode(['versao' => 1, 'livros' => array_values($lista)],
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT));
    fflush($fh);
    flock($fh, LOCK_UN);
    fclose($fh);
}

function guardar_livro(array $livro, array $resumo): void {
    if (!is_dir(PASTA_LIVROS) && !@mkdir(PASTA_LIVROS, 0775, true) && !is_dir(PASTA_LIVROS)) {
        throw new RuntimeException(motivo_falha('Não consegui criar a pasta livros/'));
    }
    $json = json_encode($livro, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) throw new RuntimeException('Não consegui preparar o livro (texto inválido).');
    if (@file_put_contents(PASTA_LIVROS . '/' . $resumo['id'] . '.json', $json, LOCK_EX) === false) {
        throw new RuntimeException(motivo_falha('Não consegui guardar o livro'));
    }
    alterar_indice(fn(array $lista) => array_merge(
        array_values(array_filter($lista, fn($l) => ($l['id'] ?? '') !== $resumo['id'])),
        [$resumo]
    ));
}

/* Editar os dados de um livro já guardado (o texto e a fonte mantêm-se) */
function editar_livro(string $id, array $dados): array {
    $caminho = caminho_livro($id);
    $livro = json_decode((string) @file_get_contents($caminho), true);
    if (!is_array($livro)) throw new RuntimeException(motivo_falha('Não consegui ler o livro'));
    $livro = array_merge($livro, campos_do_formulario($dados, $livro));
    $resumo = resumo_de_livro($livro, $id);
    guardar_livro($livro, $resumo);
    return $resumo;
}

/* Apagar um livro: primeiro sai do catálogo, depois apaga o ficheiro */
function apagar_livro(string $id): array {
    $caminho = caminho_livro($id);
    alterar_indice(fn(array $lista) => array_values(array_filter($lista, fn($l) => ($l['id'] ?? '') !== $id)));
    if (!@unlink($caminho)) throw new RuntimeException(motivo_falha('Não consegui apagar o livro'));
    apagar_pasta(PASTA_LIVROS . '/' . id_valido($id));
    return ['id' => $id];
}

/* As imagens da pré-visualização passam para livros/<id>/imagens (as de uma versão anterior do mesmo livro saem) */
function mover_imagens(string $token, string $id): void {
    $destino = PASTA_LIVROS . '/' . id_valido($id);
    if (!is_dir($destino) && !@mkdir($destino, 0775, true) && !is_dir($destino)) {
        throw new RuntimeException(motivo_falha('Não consegui criar a pasta do livro'));
    }
    apagar_pasta($destino . '/imagens');
    $origem = PASTA_PENDENTES . '/' . $token . '/imagens';
    if (is_dir($origem) && !@rename($origem, $destino . '/imagens')) {
        throw new RuntimeException(motivo_falha('Não consegui mover as imagens do livro'));
    }
}

/* Recupera o catálogo a partir dos ficheiros livros/<id>.json (se o indice.json se perdeu) */
function reconstruir_catalogo(): array {
    $lista = [];
    foreach (glob(PASTA_LIVROS . '/*.json') ?: [] as $f) {
        $nome = basename($f, '.json');
        if ($nome === 'indice' || !preg_match('/^[a-z0-9][a-z0-9-]{0,80}$/', $nome)) continue;
        $livro = json_decode((string) @file_get_contents($f), true);
        if (!is_array($livro) || !isset($livro['titulo']) || !is_array($livro['capitulos'] ?? null)) continue;
        $lista[] = resumo_de_livro($livro, $nome);
    }
    alterar_indice(fn(array $atual) => $lista);
    return ['recuperados' => count($lista)];
}

/* ---------- Passo 1: pré-visualizar (fica pendente até confirmar) ---------- */

function guardar_pendente(array $dados, string $token): void {
    if (!is_dir(PASTA_PENDENTES) && !@mkdir(PASTA_PENDENTES, 0775, true) && !is_dir(PASTA_PENDENTES)) {
        throw new RuntimeException(motivo_falha('Não consegui criar a pasta de pré-visualização'));
    }
    $json = json_encode($dados, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false || @file_put_contents(PASTA_PENDENTES . '/' . $token . '.json', $json, LOCK_EX) === false) {
        throw new RuntimeException(motivo_falha('Não consegui guardar a pré-visualização'));
    }
}

function ler_pendente(string $token): array {
    if (!preg_match('/^[a-f0-9]{16}$/', $token)) {
        throw new InvalidArgumentException('Pré-visualização inválida. Descarregue o livro de novo.');
    }
    $caminho = PASTA_PENDENTES . '/' . $token . '.json';
    $dados = is_file($caminho) ? json_decode((string) file_get_contents($caminho), true) : null;
    if (!is_array($dados) || !isset($dados['livro']) || !is_array($dados['livro'])) {
        throw new InvalidArgumentException('Pré-visualização expirada. Descarregue o livro de novo.');
    }
    return $dados;
}

/* Remove pré-visualizações, envios e imagens com mais de um dia */
function limpar_pendentes(): void {
    if (!is_dir(PASTA_PENDENTES)) return;
    foreach (glob(PASTA_PENDENTES . '/*') ?: [] as $f) {
        if (filemtime($f) < time() - 86400) {
            if (is_dir($f)) apagar_pasta($f);
            else @unlink($f);
        }
    }
}

function previsao_ficheiro(string $caminho, string $url, string $tipo, string $nomeOriginal = '', ?callable $progresso = null): array {
    $token = bin2hex(random_bytes(8));
    $pasta = PASTA_PENDENTES . '/' . $token;
    try {
        $livro = ficheiro_para_livro($caminho, $url, $tipo, $pasta, $nomeOriginal, $progresso);
        if ($progresso) $progresso('A guardar a pré-visualização', 98);
        guardar_pendente(['livro' => $livro], $token);
    } catch (Throwable $e) {
        apagar_pasta($pasta);
        throw $e;
    }
    return ['token' => $token] + resumo_de_livro($livro, $livro['id']);
}

function previsao_link(string $url, string $tipo): array {
    validar_url($url);
    $tmp = descarregar($url);
    try {
        return previsao_ficheiro($tmp, $url, $tipo);
    } finally {
        @unlink($tmp);
    }
}

/* ---------- Progresso da conversão: o ecrã pergunta de tempos a tempos (GET ?progresso=<envio>) ---------- */

/* Um ficheiro por envio em conversão, com a etapa e a percentagem. Sai no fim da conversão. */
function caminho_progresso(string $token): string {
    return PASTA_PENDENTES . '/progresso-' . $token . '.json';
}

function marcar_progresso(string $token, string $etapa, int $percentagem): void {
    if (!is_dir(PASTA_PENDENTES)) return;
    $json = json_encode(['etapa' => $etapa, 'percentagem' => max(0, min(100, $percentagem))], JSON_UNESCAPED_UNICODE);
    if ($json !== false) @file_put_contents(caminho_progresso($token), $json, LOCK_EX);
}

/* Sem ficheiro (a conversão ainda não começou ou já acabou) devolve uma etapa vazia */
function ler_progresso(string $token): array {
    if (!preg_match('/^[a-f0-9]{16}$/', $token)) {
        throw new InvalidArgumentException('Envio inválido. Envie o ficheiro de novo.');
    }
    $dados = is_file(caminho_progresso($token))
        ? json_decode((string) @file_get_contents(caminho_progresso($token)), true)
        : null;
    if (!is_array($dados)) return ['etapa' => '', 'percentagem' => 0];
    return ['etapa' => (string) ($dados['etapa'] ?? ''), 'percentagem' => (int) ($dados['percentagem'] ?? 0)];
}

function apagar_progresso(string $token): void {
    @unlink(caminho_progresso($token));
}

/* ---------- Upload de ficheiro: enviar (guarda) e, depois, converter ---------- */

function bytes_ini(string $valor): int {
    $n = (int) $valor;
    $u = strtolower(substr(trim($valor), -1));
    if ($u === 'g') return $n * 1024 * 1024 * 1024;
    if ($u === 'm') return $n * 1024 * 1024;
    if ($u === 'k') return $n * 1024;
    return $n;
}

/* Tamanho máximo que o PHP deixa receber: o menor entre o php.ini e o limite do guia */
function limite_envio(): int {
    return min(bytes_ini((string) ini_get('upload_max_filesize')), bytes_ini((string) ini_get('post_max_size')), MAX_BYTES);
}

/* O que o servidor tem disponível, para se ver de relance no ?estado=1 (ex.: no telemóvel) */
function diagnostico(): array {
    $pdftotext = false;
    if (function_exists('exec')) {
        $saida = [];
        $rc = 1;
        @exec('pdftotext -v 2>&1', $saida, $rc);
        $pdftotext = $rc === 0;
    }
    return [
        'php' => PHP_VERSION,
        'curl' => function_exists('curl_init'),
        'zip' => class_exists('ZipArchive'),
        'dom' => class_exists('DOMDocument'),
        'mbstring' => function_exists('mb_strlen'),
        'exec' => function_exists('exec'),
        'pdftotext' => $pdftotext,
    ];
}

function receber_envio(array $f): array {
    $erro = $f['error'] ?? UPLOAD_ERR_NO_FILE;
    if ($erro === UPLOAD_ERR_INI_SIZE || $erro === UPLOAD_ERR_FORM_SIZE) {
        throw new InvalidArgumentException('O ficheiro é maior do que o PHP aceita (até ' . (int) (limite_envio() / 1048576) . ' MB). Aumente upload_max_filesize e post_max_size no php.ini, ou use um ficheiro mais pequeno.');
    }
    if ($erro === UPLOAD_ERR_NO_FILE) throw new InvalidArgumentException('Escolha um ficheiro primeiro.');
    if ($erro !== UPLOAD_ERR_OK || !is_uploaded_file((string) ($f['tmp_name'] ?? ''))) {
        throw new InvalidArgumentException('O envio não foi concluído. Tente de novo.');
    }
    $tamanho = (int) ($f['size'] ?? 0);
    if ($tamanho <= 0 || $tamanho > MAX_BYTES) throw new InvalidArgumentException('O ficheiro tem de ter entre 1 byte e 40 MB.');
    $nome = texto_limpo(basename((string) ($f['name'] ?? 'livro')), 120);
    $extensao = strtolower(pathinfo($nome, PATHINFO_EXTENSION));
    if (!in_array($extensao, EXTENSOES_ENVIO, true)) {
        throw new InvalidArgumentException('Formato não suportado. Envie um EPUB, PDF, TXT ou HTML.');
    }
    $inicio = (string) file_get_contents($f['tmp_name'], false, null, 0, 8);
    if ($extensao === 'epub' && !str_starts_with($inicio, "PK\x03\x04")) {
        throw new InvalidArgumentException('Este ficheiro não parece um EPUB válido.');
    }
    if ($extensao === 'pdf' && !str_starts_with($inicio, '%PDF')) {
        throw new InvalidArgumentException('Este ficheiro não parece um PDF válido.');
    }
    if (in_array($extensao, ['txt', 'htm', 'html'], true)
        && str_contains((string) file_get_contents($f['tmp_name'], false, null, 0, 4096), "\0")) {
        throw new InvalidArgumentException('Este ficheiro parece binário. Para TXT ou HTML, use texto simples.');
    }
    if (!is_dir(PASTA_PENDENTES) && !@mkdir(PASTA_PENDENTES, 0775, true) && !is_dir(PASTA_PENDENTES)) {
        throw new RuntimeException(motivo_falha('Não consegui criar a pasta de envios'));
    }
    $token = bin2hex(random_bytes(8));
    if (!move_uploaded_file((string) $f['tmp_name'], PASTA_PENDENTES . '/envio-' . $token . '.' . $extensao)) {
        throw new RuntimeException(motivo_falha('Não consegui guardar o ficheiro enviado'));
    }
    return ['envio' => $token, 'nome' => $nome, 'formato' => $extensao, 'tamanho' => $tamanho];
}

/* Converte um ficheiro já enviado: mesmo passo de pré-visualização do link. O envio só sai se a conversão correr bem. */
function converter_envio(string $token, string $nome, string $tipo): array {
    if (!preg_match('/^[a-f0-9]{16}$/', $token)) {
        throw new InvalidArgumentException('Envio inválido. Envie o ficheiro de novo.');
    }
    $caminhos = glob(PASTA_PENDENTES . '/envio-' . $token . '.*') ?: [];
    if (!$caminhos) {
        throw new InvalidArgumentException('O ficheiro enviado já não está disponível. Envie-o de novo.');
    }
    marcar_progresso($token, 'A preparar o ficheiro', 2);
    try {
        $previsao = previsao_ficheiro($caminhos[0], '', $tipo, $nome,
            function (string $etapa, int $percentagem) use ($token): void {
                marcar_progresso($token, $etapa, $percentagem);
            });
        @unlink($caminhos[0]);
        return $previsao;
    } finally {
        apagar_progresso($token);
    }
}

/* ---------- Passo 2: confirmar com os dados revistos ---------- */

function confirmar_livro(string $token, array $dados): array {
    $livro = ler_pendente($token)['livro'];
    $livro = array_merge($livro, campos_do_formulario($dados, $livro));
    $resumo = resumo_de_livro($livro, $livro['id']);
    mover_imagens($token, $livro['id']);
    guardar_livro($livro, $resumo);
    @unlink(PASTA_PENDENTES . '/' . $token . '.json');
    apagar_pasta(PASTA_PENDENTES . '/' . $token);
    return $resumo;
}

/* ---------- Pedido HTTP ---------- */

if (!defined('LIVROS_TESTE')) {
    so_deste_computador();
    $metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($metodo === 'GET') {
        if (isset($_GET['estado'])) responder(200, ['ativo' => true, 'limite_envio' => limite_envio(), 'diagnostico' => diagnostico()]);
        if (isset($_GET['progresso'])) {
            try {
                responder(200, ['ok' => true] + ler_progresso((string) $_GET['progresso']));
            } catch (InvalidArgumentException $e) {
                responder(400, ['erro' => $e->getMessage()]);
            }
        }
        responder(405, ['erro' => 'Use POST com o link do livro.']);
    }
    if ($metodo !== 'POST') responder(405, ['erro' => 'Método não permitido.']);
    /* Uma conversão grande pode passar do limite normal do PHP (30 s) */
    @set_time_limit(300);
    /* Envio de ficheiro (multipart): só guarda o ficheiro; a conversão é um pedido à parte */
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'multipart/form-data') !== false) {
        try {
            limpar_pendentes();
            if (($_POST['acao'] ?? '') !== 'enviar' || !isset($_FILES['ficheiro'])) {
                /* Com o pedido acima de post_max_size, o PHP deixa o $_POST e o $_FILES vazios */
                if (empty($_POST) && empty($_FILES) && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
                    responder(413, ['erro' => 'O ficheiro é maior do que o PHP aceita (até ' . (int) (limite_envio() / 1048576) . ' MB). Aumente upload_max_filesize e post_max_size no php.ini.']);
                }
                responder(400, ['erro' => ($_POST['acao'] ?? '') === 'enviar' ? 'Escolha um ficheiro primeiro.' : 'Pedido inválido.']);
            }
            responder(200, ['ok' => true] + receber_envio($_FILES['ficheiro']));
        } catch (InvalidArgumentException $e) {
            responder(400, ['erro' => $e->getMessage()]);
        } catch (RuntimeException $e) {
            responder(502, ['erro' => $e->getMessage()]);
        }
    }
    if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') === false) {
        responder(415, ['erro' => 'Pedido inválido.']);
    }
    $dados = json_decode((string) file_get_contents('php://input', false, null, 0, MAX_PEDIDO), true);
    if (!is_array($dados)) {
        responder(400, ['erro' => 'Pedido inválido.']);
    }
    try {
        limpar_pendentes();
        $acao = is_string($dados['acao'] ?? null) ? $dados['acao'] : '';
        $id = is_string($dados['id'] ?? null) ? $dados['id'] : '';
        if ($acao === 'editar') {
            responder(200, ['ok' => true, 'livro' => editar_livro($id, $dados)]);
        }
        if ($acao === 'apagar') {
            responder(200, ['ok' => true] + apagar_livro($id));
        }
        if ($acao === 'reconstruir') {
            responder(200, ['ok' => true] + reconstruir_catalogo());
        }
        if ($acao === 'converter') {
            $envio = is_string($dados['envio'] ?? null) ? $dados['envio'] : '';
            $nome = is_string($dados['nome'] ?? null) ? texto_limpo(basename($dados['nome']), 120) : '';
            $tipo = isset($dados['tipo']) && is_string($dados['tipo']) ? texto_limpo($dados['tipo'], 40) : '';
            responder(200, ['ok' => true, 'previsao' => converter_envio($envio, $nome, $tipo)]);
        }
        if (isset($dados['confirmar']) && is_string($dados['confirmar'])) {
            responder(200, ['ok' => true, 'livro' => confirmar_livro($dados['confirmar'], $dados)]);
        }
        if (!isset($dados['url']) || !is_string($dados['url'])) {
            responder(400, ['erro' => 'Indique o link do livro.']);
        }
        $tipo = isset($dados['tipo']) && is_string($dados['tipo']) ? texto_limpo($dados['tipo'], 40) : '';
        responder(200, ['ok' => true, 'previsao' => previsao_link(trim($dados['url']), $tipo)]);
    } catch (InvalidArgumentException $e) {
        responder(400, ['erro' => $e->getMessage()]);
    } catch (RuntimeException $e) {
        responder(502, ['erro' => $e->getMessage()]);
    }
}
