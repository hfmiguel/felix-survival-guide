<?php
/* API do guia: guarda e lê os dados do utilizador numa base SQLite.
   A base fica em ../database/guia.sqlite, fora da pasta app/, para não se perder ao atualizar o projeto. */
declare(strict_types=1);

session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const CHAVES_PERMITIDAS = ['manual-pessoas', 'manual-listas', 'manual-estoque', 'manual-luz', 'alquimia.preparos.v1', 'alquimia.vista',
    'manual-mapa-posicao', 'manual-mapa-calibracao', 'manual-mapa-declinacao', 'guia-aprender-v1'];
const FICHEIRO_BD = __DIR__ . '/../database/guia.sqlite';

function responder(int $codigo, array $corpo): void {
    http_response_code($codigo);
    echo json_encode($corpo, JSON_UNESCAPED_UNICODE);
    exit;
}

function abrirBd(): PDO {
    $pdo = new PDO('sqlite:' . FICHEIRO_BD, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    $pdo->exec('CREATE TABLE IF NOT EXISTS dados (chave TEXT PRIMARY KEY, valor TEXT NOT NULL, atualizado TEXT NOT NULL)');
    return $pdo;
}

/* Sessão: marca a última visita, para o guia saber que há uma sessão ativa */
$_SESSION['ultima_visita'] = date('c');

try {
    $pdo = abrirBd();
    $metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($metodo === 'GET' && isset($_GET['pontos'])) {
        // Pontos do Mapa: os guardados aqui e os do ficheiro arquivos/pontos.json
        $linhas = $pdo->query('SELECT id, nome, lat, lon, tipo, nota, origem, criado_em, atualizado_em FROM mapa_pontos ORDER BY origem, nome')
            ->fetchAll(PDO::FETCH_ASSOC);
        responder(200, ['pontos' => array_map(fn($l) => $l + ['lat' => (float) $l['lat'], 'lon' => (float) $l['lon']], $linhas)]);
    }

    if ($metodo === 'GET') {
        $chave = $_GET['chave'] ?? '';
        if (!in_array($chave, CHAVES_PERMITIDAS, true)) responder(400, ['erro' => 'chave desconhecida']);
        $st = $pdo->prepare('SELECT valor FROM dados WHERE chave = ?');
        $st->execute([$chave]);
        $linha = $st->fetch(PDO::FETCH_ASSOC);
        responder(200, ['chave' => $chave, 'valor' => $linha ? json_decode($linha['valor'], true) : null]);
    }

    if ($metodo === 'POST') {
        $corpo = json_decode(file_get_contents('php://input') ?: '', true);
        if (is_array($corpo) && isset($corpo['pontos']) && is_array($corpo['pontos'])) {
            // Envio em lote: apaga os ids indicados (só os manuais) e grava/atualiza os pontos manuais.
            $apagar = is_array($corpo['pontos']['apagar'] ?? null) ? $corpo['pontos']['apagar'] : [];
            $guardar = is_array($corpo['pontos']['guardar'] ?? null) ? $corpo['pontos']['guardar'] : [];
            $agora = date('c');
            $pdo->beginTransaction();
            $del = $pdo->prepare("DELETE FROM mapa_pontos WHERE id = ? AND origem = 'manual'");
            foreach ($apagar as $id) { if (is_string($id)) $del->execute([mb_substr($id, 0, 80)]); }
            $ins = $pdo->prepare("INSERT INTO mapa_pontos (id, nome, lat, lon, tipo, nota, origem, criado_em, atualizado_em)
                VALUES (?, ?, ?, ?, ?, ?, 'manual', ?, ?)
                ON CONFLICT(id) DO UPDATE SET nome = excluded.nome, lat = excluded.lat, lon = excluded.lon,
                    tipo = excluded.tipo, nota = excluded.nota, atualizado_em = excluded.atualizado_em
                WHERE mapa_pontos.origem = 'manual'");
            $gravados = 0;
            foreach ($guardar as $p) {
                if (!is_array($p) || !isset($p['id'], $p['nome'], $p['lat'], $p['lon'])) continue;
                $lat = (float) $p['lat']; $lon = (float) $p['lon'];
                $nome = trim((string) $p['nome']);
                if ($nome === '' || abs($lat) > 90 || abs($lon) > 180) continue;
                $ins->execute([mb_substr((string) $p['id'], 0, 80), mb_substr($nome, 0, 60), $lat, $lon,
                    mb_substr((string) ($p['tipo'] ?? ''), 0, 40), mb_substr((string) ($p['nota'] ?? ''), 0, 300),
                    $p['criado_em'] ?? $agora, $agora]);
                $gravados++;
            }
            $pdo->commit();
            responder(200, ['ok' => true, 'gravados' => $gravados, 'apagados' => count($apagar)]);
        }
        $chave = is_array($corpo) ? ($corpo['chave'] ?? '') : '';
        if (!in_array($chave, CHAVES_PERMITIDAS, true) || !array_key_exists('valor', $corpo)) {
            responder(400, ['erro' => 'pedido inválido']);
        }
        $st = $pdo->prepare('INSERT INTO dados (chave, valor, atualizado) VALUES (?, ?, ?)
            ON CONFLICT(chave) DO UPDATE SET valor = excluded.valor, atualizado = excluded.atualizado');
        $st->execute([$chave, json_encode($corpo['valor'], JSON_UNESCAPED_UNICODE), date('c')]);
        responder(200, ['ok' => true]);
    }

    responder(405, ['erro' => 'método não permitido']);
} catch (Throwable $e) {
    responder(500, ['erro' => 'base de dados indisponível']);
}
