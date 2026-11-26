<?php
/* Definições do guia: estado do PHP e da base SQLite, migrações, sincronização dos JSON e upload do ZIP.
   Só responde a pedidos vindos deste computador (127.0.0.1 ou ::1). */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const CAMINHO_BD = __DIR__ . '/../database/guia.sqlite';
const PASTA_BD = __DIR__ . '/../database';
const PASTA_MIGRACOES = __DIR__ . '/migrations';
const PASTA_BD_JSON = __DIR__ . '/bd';
const PREFIXO_ZIP = 'Felix Survival Guide/app/';
const EXTENSOES_ZIP = ['html', 'js', 'json', 'md', 'php', 'sql', 'css', 'txt', 'svg', 'png', 'jpg', 'webp', 'ico'];
const TAMANHO_MAX_ZIP = 50 * 1024 * 1024;

/* Datasets: ficheiro JSON, tabela e chave da lista dentro do ficheiro */
const DATASETS = [
    'fontes'     => ['ficheiro' => 'fontes.json',     'lista' => 'fontes'],
    'alimentos'  => ['ficheiro' => 'alimentos.json',  'lista' => 'fichas', 'tipo' => 'dicionario'],
    'plantas'    => ['ficheiro' => 'plantas.json',    'lista' => 'plantas'],
    'evidencias' => ['ficheiro' => 'evidencias.json', 'lista' => 'evidencias'],
    'operacao'   => ['ficheiro' => 'operacao.json',   'lista' => 'registos'],
    'indice'     => ['ficheiro' => 'indice.json',     'lista' => 'subseccoes'],
];

function responder(int $codigo, array $corpo): void {
    http_response_code($codigo);
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function so_deste_computador(): void {
    $ip = $_SERVER['REMOTE_ADDR'] ?? '';
    if (!in_array($ip, ['127.0.0.1', '::1'], true)) {
        responder(403, ['erro' => 'Só é possível a partir deste computador.']);
    }
}

function abrir_bd(): PDO {
    if (!is_dir(PASTA_BD) && !mkdir(PASTA_BD, 0775, true) && !is_dir(PASTA_BD)) {
        throw new RuntimeException('Não foi possível criar a pasta database/.');
    }
    $pdo = new PDO('sqlite:' . CAMINHO_BD, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    $pdo->exec('PRAGMA foreign_keys = ON');
    return $pdo;
}

/* Ficheiros de migração, por ordem de número */
function ficheiros_migracao(): array {
    $lista = glob(PASTA_MIGRACOES . '/*.sql') ?: [];
    $nomes = array_map('basename', $lista);
    sort($nomes, SORT_STRING);
    return $nomes;
}

/* Aplica as migrações que faltam. Cada uma corre numa transação própria. */
function migrar(PDO $pdo): array {
    $pdo->exec('CREATE TABLE IF NOT EXISTS schema_version (
        nome TEXT PRIMARY KEY, aplicada_em TEXT NOT NULL)');
    $feitas = $pdo->query('SELECT nome FROM schema_version')->fetchAll(PDO::FETCH_COLUMN);
    $aplicadas = [];
    foreach (ficheiros_migracao() as $nome) {
        if (in_array($nome, $feitas, true)) continue;
        $sql = file_get_contents(PASTA_MIGRACOES . '/' . $nome);
        $pdo->beginTransaction();
        try {
            $pdo->exec($sql);
            $st = $pdo->prepare('INSERT INTO schema_version (nome, aplicada_em) VALUES (?, ?)');
            $st->execute([$nome, date('c')]);
            $pdo->commit();
            $aplicadas[] = $nome;
        } catch (Throwable $e) {
            if ($pdo->inTransaction()) $pdo->rollBack();
            throw new RuntimeException('Migração ' . $nome . ' falhou: ' . $e->getMessage());
        }
    }
    return $aplicadas;
}

/* Documento completo de um dataset, tal como está no ficheiro JSON */
function ler_documento(string $nome): array {
    $cfg = DATASETS[$nome];
    $caminho = PASTA_BD_JSON . '/' . $cfg['ficheiro'];
    if (!is_file($caminho)) throw new RuntimeException('Falta o ficheiro ' . $cfg['ficheiro'] . '.');
    $dados = json_decode(file_get_contents($caminho), true);
    if (!is_array($dados) || !isset($dados[$cfg['lista']])) {
        throw new RuntimeException($cfg['ficheiro'] . ' não tem a lista «' . $cfg['lista'] . '».');
    }
    return $dados;
}

/* Lista (id, ordem, json) de cada dataset. alimentos é um objeto cujo id é a chave; indice não tem id. */
function registos_do_dataset(string $nome, array $dados): array {
    $cfg = DATASETS[$nome];
    $itens = $dados[$cfg['lista']];
    $registos = [];
    $ordem = 0;
    foreach ($itens as $chave => $valor) {
        if (is_array($valor) && isset($valor['id'])) {
            $id = (string) $valor['id'];
        } elseif (is_array($valor) && isset($valor['categoria_id'], $valor['subseccao_id'])) {
            $id = $valor['categoria_id'] . '/' . $valor['subseccao_id'];
        } else {
            $id = is_string($chave) ? $chave : (string) $ordem;
        }
        $registos[] = [$id, $ordem, json_encode($valor, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)];
        $ordem++;
    }
    return $registos;
}

/* Pontos do ficheiro arquivos/pontos.json (só leitura no guia). Substituem os importados antes;
   se o ficheiro já não existir, retiram-se. Devolve quantos pontos entraram. */
function sincronizar_pontos_ficheiro(PDO $pdo): int {
    $caminho = __DIR__ . '/../arquivos/pontos.json';
    $lista = [];
    if (is_file($caminho)) {
        $d = json_decode((string) file_get_contents($caminho), true);
        if (is_array($d)) $lista = isset($d['pontos']) && is_array($d['pontos']) ? $d['pontos'] : $d;
    }
    $pdo->exec("DELETE FROM mapa_pontos WHERE origem = 'ficheiro'");
    $ins = $pdo->prepare("INSERT OR IGNORE INTO mapa_pontos (id, nome, lat, lon, tipo, nota, origem, criado_em, atualizado_em)
        VALUES (?, ?, ?, ?, ?, ?, 'ficheiro', ?, ?)");
    $agora = date('c');
    $n = 0;
    foreach ($lista as $p) {
        if (!is_array($p) || empty($p['nome']) || !isset($p['lat'], $p['lon'])) continue;
        $lat = (float) $p['lat']; $lon = (float) $p['lon'];
        if (abs($lat) > 90 || abs($lon) > 180) continue;
        $nome = mb_substr((string) $p['nome'], 0, 60);
        $id = 'arq-' . substr(sha1($nome . '|' . $lat . '|' . $lon), 0, 16);
        $ins->execute([$id, $nome, $lat, $lon, mb_substr((string) ($p['tipo'] ?? ''), 0, 40),
            mb_substr((string) ($p['nota'] ?? ''), 0, 300), $agora, $agora]);
        $n += $ins->rowCount();
    }
    return $n;
}

/* Sincroniza todos os datasets numa transação: substitui o conteúdo de cada tabela pelo do JSON. */
function sincronizar(PDO $pdo): array {
    migrar($pdo);   // as tabelas têm de existir antes
    $resultado = [];
    $pdo->beginTransaction();
    try {
        foreach (DATASETS as $nome => $cfg) {
            $dados = ler_documento($nome);
            $registos = registos_do_dataset($nome, $dados);
            $pdo->exec('DELETE FROM ' . $nome);
            $ins = $pdo->prepare('INSERT INTO ' . $nome . ' (id, ordem, json) VALUES (?, ?, ?)');
            foreach ($registos as $r) $ins->execute($r);
            // metadados: o documento sem a lista de registos
            $meta = $dados;
            unset($meta[$cfg['lista']]);
            $pdo->prepare('INSERT INTO metadados (dataset, json, atualizado) VALUES (?, ?, ?)
                ON CONFLICT(dataset) DO UPDATE SET json = excluded.json, atualizado = excluded.atualizado')
                ->execute([$nome, json_encode($meta, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES), date('c')]);
            $versao = $dados['versao'] ?? null;
            $versaoArtefato = $dados['versao_artefato'] ?? null;
            $up = $pdo->prepare('INSERT INTO sincronizacoes (dataset, versao, versao_artefato, registos, sincronizado_em) VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(dataset) DO UPDATE SET versao = excluded.versao, versao_artefato = excluded.versao_artefato,
                registos = excluded.registos, sincronizado_em = excluded.sincronizado_em');
            $up->execute([$nome, $versao, $versaoArtefato, count($registos), date('c')]);
            $resultado[] = ['dataset' => $nome, 'registos' => count($registos)];
        }
        $n = sincronizar_pontos_ficheiro($pdo);
        $resultado[] = ['dataset' => 'mapa_pontos', 'registos' => $n];
        $pdo->commit();
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) $pdo->rollBack();
        throw new RuntimeException('Sincronização falhou: ' . $e->getMessage());
    }
    return $resultado;
}

/* Bytes de um valor do php.ini (ex.: «256M»), para mostrar limites */
function bytes_de_ini(string $valor): int {
    $n = (int) $valor;
    $u = strtolower(substr(trim($valor), -1));
    if ($u === 'g') return $n * 1024 * 1024 * 1024;
    if ($u === 'm') return $n * 1024 * 1024;
    if ($u === 'k') return $n * 1024;
    return $n;
}

/* Servidor, extensões e limites do PHP: para ver de relance o que está instalado (ex.: no telemóvel) */
function servidor(): array {
    $pdftotext = false;
    if (function_exists('exec')) {
        $saida = [];
        $rc = 1;
        @exec('pdftotext -v 2>&1', $saida, $rc);
        $pdftotext = $rc === 0;
    }
    $envio = min(bytes_de_ini((string) ini_get('upload_max_filesize')), bytes_de_ini((string) ini_get('post_max_size')), 40 * 1024 * 1024);
    return [
        'software' => (string) ($_SERVER['SERVER_SOFTWARE'] ?? ''),
        'sapi' => PHP_SAPI,
        'os' => PHP_OS_FAMILY,
        'limite_envio_mb' => (int) round($envio / 1048576),
        'extensoes' => [
            'pdo_sqlite' => extension_loaded('pdo_sqlite'),
            'zip' => extension_loaded('zip'),
            'curl' => extension_loaded('curl'),
            'dom' => extension_loaded('dom'),
            'mbstring' => extension_loaded('mbstring'),
            'exec' => function_exists('exec'),
            'pdftotext' => $pdftotext,
        ],
        'limites' => [
            'upload_max_filesize' => (string) ini_get('upload_max_filesize'),
            'post_max_size' => (string) ini_get('post_max_size'),
            'max_execution_time' => (string) ini_get('max_execution_time'),
            'max_input_time' => (string) ini_get('max_input_time'),
            'memory_limit' => (string) ini_get('memory_limit'),
        ],
    ];
}

function estado(): array {
    $existe = is_file(CAMINHO_BD);
    $info = [
        'php' => ['versao' => PHP_VERSION, 'pdo_sqlite' => extension_loaded('pdo_sqlite'), 'zip' => class_exists('ZipArchive')],
        'servidor' => servidor(),
        'base' => ['caminho' => 'database/guia.sqlite', 'existe' => $existe, 'tamanho' => $existe ? filesize(CAMINHO_BD) : 0],
        'migracoes' => ['aplicadas' => [], 'pendentes' => ficheiros_migracao()],
        'datasets' => [],
    ];
    if ($existe) {
        $pdo = abrir_bd();
        $tem = $pdo->query("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'schema_version'")->fetchColumn();
        if ($tem) {
            $info['migracoes']['aplicadas'] = $pdo->query('SELECT nome FROM schema_version ORDER BY nome')->fetchAll(PDO::FETCH_COLUMN);
            $info['migracoes']['pendentes'] = array_values(array_diff(ficheiros_migracao(), $info['migracoes']['aplicadas']));
        }
        $sync = [];
        if ($tem) {
            foreach ($pdo->query('SELECT dataset, versao, versao_artefato, registos, sincronizado_em FROM sincronizacoes') as $l) {
                $sync[$l['dataset']] = $l;
            }
        }
        foreach (DATASETS as $nome => $cfg) {
            $ficheiro = PASTA_BD_JSON . '/' . $cfg['ficheiro'];
            $info['datasets'][] = [
                'nome' => $nome,
                'ficheiro_existe' => is_file($ficheiro),
                'versao_json' => is_file($ficheiro) ? (json_decode(file_get_contents($ficheiro), true)['versao'] ?? null) : null,
                'versao_artefato_json' => is_file($ficheiro) ? (json_decode(file_get_contents($ficheiro), true)['versao_artefato'] ?? null) : null,
                'sincronizado' => $sync[$nome] ?? null,
            ];
        }
    } else {
        foreach (DATASETS as $nome => $cfg) {
            $info['datasets'][] = ['nome' => $nome, 'ficheiro_existe' => is_file(PASTA_BD_JSON . '/' . $cfg['ficheiro']), 'versao_json' => null, 'sincronizado' => null];
        }
    }
    return $info;
}

/* Junta o catálogo do ZIP ao que já existe: mantém os livros locais e acrescenta os que faltam */
function fundir_catalogo(string $local, string $vindo): void {
    $a = json_decode((string) @file_get_contents($local), true);
    $b = json_decode($vindo, true);
    $la = (is_array($a) && isset($a['livros']) && is_array($a['livros'])) ? array_values(array_filter($a['livros'], 'is_array')) : [];
    $lb = (is_array($b) && isset($b['livros']) && is_array($b['livros'])) ? $b['livros'] : [];
    $ids = [];
    foreach ($la as $l) { if (isset($l['id'])) $ids[(string) $l['id']] = true; }
    foreach ($lb as $l) {
        if (!is_array($l) || !isset($l['id']) || isset($ids[(string) $l['id']])) continue;
        $la[] = $l;
        $ids[(string) $l['id']] = true;
    }
    file_put_contents($local, json_encode(['versao' => 1, 'livros' => $la],
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), LOCK_EX);
}

/* Substitui os ficheiros de app/ pelos do ZIP. Nunca toca em database/ nem fora de app/.
   A biblioteca (livros/) é dos dados do utilizador: o catálogo funde-se e um livro já guardado nunca é substituído. */
function atualizar_com_zip(array $ficheiro): array {
    if (($ficheiro['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) throw new RuntimeException('Não foi recebido nenhum ZIP.');
    if (($ficheiro['size'] ?? 0) > TAMANHO_MAX_ZIP) throw new RuntimeException('O ZIP é demasiado grande.');
    if (!class_exists('ZipArchive')) throw new RuntimeException('Este PHP não tem a extensão ZIP.');
    $zip = new ZipArchive();
    if ($zip->open($ficheiro['tmp_name']) !== true) throw new RuntimeException('O ficheiro não é um ZIP válido.');
    $escritos = 0; $ignorados = 0; $preservados = 0;
    try {
        for ($i = 0; $i < $zip->numFiles; $i++) {
            $nome = $zip->getNameIndex($i);
            if ($nome === false || strpos($nome, PREFIXO_ZIP) !== 0 || substr($nome, -1) === '/') { $ignorados++; continue; }
            $rel = substr($nome, strlen(PREFIXO_ZIP));
            if ($rel === '' || strpos($rel, '..') !== false || strpos($rel, "\0") !== false
                || $rel[0] === '/' || strpos($rel, '\\') !== false) { $ignorados++; continue; }
            $ext = strtolower(pathinfo($rel, PATHINFO_EXTENSION));
            if (!in_array($ext, EXTENSOES_ZIP, true)) { $ignorados++; continue; }
            if ($rel === 'livros/indice.json' || preg_match('#^livros/[^/]+\.json$#', $rel)) {
                $local = __DIR__ . '/' . $rel;
                if (is_file($local)) {
                    if ($rel === 'livros/indice.json') {
                        fundir_catalogo($local, (string) $zip->getFromName($nome));
                        $escritos++;
                    } else {
                        $preservados++;
                    }
                    continue;
                }
            }
            $destino = __DIR__ . '/' . $rel;
            $pasta = dirname($destino);
            if (!is_dir($pasta) && !mkdir($pasta, 0775, true)) throw new RuntimeException('Não foi possível criar ' . $rel . '.');
            $origem = $zip->getStream($nome);
            if ($origem === false) throw new RuntimeException('Não foi possível ler ' . $rel . ' do ZIP.');
            $saida = fopen($destino, 'wb');
            if ($saida === false) throw new RuntimeException('Não foi possível gravar ' . $rel . '.');
            stream_copy_to_stream($origem, $saida);
            fclose($saida); fclose($origem);
            $escritos++;
        }
    } finally {
        $zip->close();
    }
    if ($escritos === 0) throw new RuntimeException('O ZIP não tem ficheiros de «Felix Survival Guide/app/».');
    return ['ficheiros_atualizados' => $escritos, 'ignorados' => $ignorados, 'livros_preservados' => $preservados];
}

/* Documento de um dataset, reconstruído a partir da base (o mesmo conteúdo que tem o ficheiro JSON) */
/* Documento de um dataset, reconstruído a partir da base (o mesmo conteúdo que tem o ficheiro JSON). null se não está sincronizado. */
function documento_do_dataset(PDO $pdo, string $nome): ?array {
    $cfg = DATASETS[$nome];
    $meta = $pdo->prepare('SELECT json FROM metadados WHERE dataset = ?');
    $meta->execute([$nome]);
    $m = $meta->fetchColumn();
    $sync = $pdo->prepare('SELECT versao_artefato FROM sincronizacoes WHERE dataset = ?');
    $sync->execute([$nome]);
    $va = $sync->fetchColumn();
    if ($m === false) return null;
    $doc = json_decode($m, true);
    $linhas = $pdo->prepare('SELECT id, json FROM ' . $nome . ' ORDER BY ordem');
    $linhas->execute();
    $lista = [];
    foreach ($linhas as $l) {
        $valor = json_decode($l['json'], true);
        if (($cfg['tipo'] ?? '') === 'dicionario') $lista[$l['id']] = $valor;
        else $lista[] = $valor;
    }
    $doc[$cfg['lista']] = $lista;
    return ['ok' => true, 'dataset' => $nome, 'versao_artefato' => $va === false ? null : (int) $va, 'documento' => $doc];
}

function conteudo(string $nome): void {
    if (!isset(DATASETS[$nome])) responder(400, ['erro' => 'Dataset desconhecido.']);
    if (!is_file(CAMINHO_BD)) responder(404, ['erro' => 'A base ainda não existe.']);
    $d = documento_do_dataset(abrir_bd(), $nome);
    if ($d === null) responder(404, ['erro' => 'Sem conteúdo sincronizado para ' . $nome . '.']);
    responder(200, $d);
}

/* Exporta só o conhecimento do guia (datasets) e os temas importados. Nunca inclui a tabela dados
   (Pessoas, Estoque, Listas, luz, Alquimia). Descarrega um ficheiro JSON. */
function exportar_conhecimento(): void {
    $saida = [
        'formato_exportacao' => 1,
        'exportado_em' => date('c'),
        'nota' => 'Conhecimento do guia e temas importados. Não inclui Pessoas, Estoque, Listas, luz nem Alquimia.',
        'datasets' => [],
        'temas_utilizador' => [],
    ];
    if (is_file(CAMINHO_BD)) {
        $pdo = abrir_bd();
        foreach (array_keys(DATASETS) as $nome) {
            $d = documento_do_dataset($pdo, $nome);
            $saida['datasets'][$nome] = $d ? ['versao_artefato' => $d['versao_artefato'], 'documento' => $d['documento']] : null;
        }
        $tem = $pdo->query("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'temas_utilizador'")->fetchColumn();
        if ($tem) {
            foreach ($pdo->query('SELECT documento FROM temas_utilizador ORDER BY criado_em, id') as $l) {
                $saida['temas_utilizador'][] = json_decode($l['documento'], true);
            }
        }
    }
    header('Content-Type: application/json; charset=utf-8');
    header('Content-Disposition: attachment; filename="guia-conhecimento-' . date('Y-m-d') . '.json"');
    echo json_encode($saida, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    exit;
}

try {
    so_deste_computador();
    $metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';
    if ($metodo === 'GET' && isset($_GET['exportar'])) {
        exportar_conhecimento();
    }
    if ($metodo === 'GET' && isset($_GET['conteudo'])) {
        conteudo((string) $_GET['conteudo']);
    }
    if ($metodo === 'GET') {
        responder(200, estado());
    }
    if ($metodo !== 'POST') responder(405, ['erro' => 'Método não permitido.']);

    $acao = $_POST['acao'] ?? '';
    if ($acao === 'migrar') {
        $pdo = abrir_bd();
        $aplicadas = migrar($pdo);
        responder(200, ['ok' => true, 'aplicadas' => $aplicadas, 'estado' => estado()]);
    }
    if ($acao === 'sincronizar') {
        $pdo = abrir_bd();
        $resultado = sincronizar($pdo);
        responder(200, ['ok' => true, 'datasets' => $resultado, 'estado' => estado()]);
    }
    if ($acao === 'upload') {
        $r = atualizar_com_zip($_FILES['zip'] ?? ['error' => UPLOAD_ERR_NO_FILE]);
        responder(200, ['ok' => true] + $r + ['estado' => estado()]);
    }
    responder(400, ['erro' => 'Ação desconhecida.']);
} catch (Throwable $e) {
    responder(500, ['erro' => $e->getMessage()]);
}
