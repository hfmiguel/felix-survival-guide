<?php
/* Temas do utilizador: fichas criadas com uma LLM e importadas aqui. Ficam na base (tabela temas_utilizador),
   fora dos JSON do artefato. Só responde a pedidos vindos deste computador (127.0.0.1 ou ::1). */
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const CAMINHO_BD = __DIR__ . '/../database/guia.sqlite';
const LIMITE_HTML = 20000;
const PADRAO_ID = '/^u-[a-z0-9-]{3,60}$/';
/* HTML que nunca entra: scripts, frames, imagens (carregam da rede), estilos e atributos on… */
const PADRAO_PROIBIDO = '/<\s*\/?\s*(script|iframe|object|embed|style|link|meta|form|input|img|base|svg)\b|\son[a-z]+\s*=|javascript:/i';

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

function abrir_bd(bool $criar): ?PDO {
    if (!is_file(CAMINHO_BD) && !$criar) return null;
    if (!is_file(CAMINHO_BD)) return null;
    $pdo = new PDO('sqlite:' . CAMINHO_BD, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
    $tem = $pdo->query("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'temas_utilizador'")->fetchColumn();
    return $tem ? $pdo : null;
}

/* Verifica a forma do documento. Devolve a primeira falha, ou null se estiver bem. */
function validar_tema(array $d): ?string {
    if (($d['formato'] ?? null) !== 1) return 'O campo «formato» tem de ser 1.';
    foreach (['categoria_id', 'subseccao_id'] as $campo) {
        if (!is_string($d[$campo] ?? null) || $d[$campo] === '') return 'Falta «' . $campo . '».';
    }
    $t = $d['tema'] ?? null;
    if (!is_array($t)) return 'Falta o objeto «tema».';
    if (!is_string($t['id'] ?? null) || !preg_match(PADRAO_ID, $t['id'])) return 'tema.id tem de começar por «u-» (minúsculas, números e hífenes).';
    if (!is_string($t['nome'] ?? null) || trim($t['nome']) === '' || mb_strlen($t['nome']) > 80) return 'tema.nome em falta ou com mais de 80 caracteres.';
    if (!is_string($t['resumo'] ?? null) || mb_strlen($t['resumo']) > 240) return 'tema.resumo em falta ou com mais de 240 caracteres.';
    if (!is_array($t['secoes'] ?? null) || count($t['secoes']) < 1 || count($t['secoes']) > 12) return 'tema.secoes tem de ter entre 1 e 12 secções.';
    foreach ($t['secoes'] as $s) {
        if (!is_array($s) || count($s) !== 2 || !is_string($s[0]) || !is_string($s[1]) || mb_strlen($s[1]) > LIMITE_HTML) {
            return 'Cada secção tem de ser [título, html].';
        }
    }
    if (isset($d['subseccao_nova']) && $d['subseccao_nova'] !== null) {
        $n = $d['subseccao_nova'];
        if (!is_array($n) || !is_string($n['id'] ?? null) || !preg_match(PADRAO_ID, $n['id'])
            || !is_string($n['nome'] ?? null) || trim($n['nome']) === '') {
            return 'subseccao_nova tem de ter id (u-…) e nome.';
        }
        if ($d['subseccao_id'] !== $n['id']) return 'subseccao_id tem de ser igual ao id da subsecção nova.';
    }
    $texto = json_encode($d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if (preg_match(PADRAO_PROIBIDO, $texto)) return 'O texto tem HTML não permitido (script, iframe, imagens, estilos ou atributos on…).';
    return null;
}

try {
    so_deste_computador();
    $metodo = $_SERVER['REQUEST_METHOD'] ?? 'GET';

    if ($metodo === 'GET') {
        $pdo = abrir_bd(false);
        $temas = [];
        if ($pdo) {
            foreach ($pdo->query('SELECT id, categoria_id, subseccao_id, documento, criado_em, atualizado_em FROM temas_utilizador ORDER BY criado_em, id') as $l) {
                $doc = json_decode($l['documento'], true);
                $temas[] = ['id' => $l['id'], 'categoria_id' => $l['categoria_id'], 'subseccao_id' => $l['subseccao_id'],
                    'criado_em' => $l['criado_em'], 'atualizado_em' => $l['atualizado_em'], 'documento' => $doc];
            }
        }
        responder(200, ['ok' => true, 'temas' => $temas]);
    }

    if ($metodo !== 'POST') responder(405, ['erro' => 'Método não permitido.']);

    $acao = $_POST['acao'] ?? '';
    $pdo = abrir_bd(false);
    if (!$pdo) responder(409, ['erro' => 'A base ainda não tem a tabela de temas. Execute as migrações em Definições.']);

    if ($acao === 'guardar') {
        $doc = json_decode((string) ($_POST['json'] ?? ''), true);
        if (!is_array($doc)) responder(422, ['erro' => 'O texto não é um objeto JSON válido.']);
        if ($erro = validar_tema($doc)) responder(422, ['erro' => $erro]);
        $id = $doc['tema']['id'];
        $agora = date('c');
        $documento = json_encode($doc, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        $pdo->prepare('INSERT INTO temas_utilizador (id, categoria_id, subseccao_id, documento, criado_em, atualizado_em)
            VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET categoria_id = excluded.categoria_id, subseccao_id = excluded.subseccao_id,
              documento = excluded.documento, atualizado_em = excluded.atualizado_em')
            ->execute([$id, $doc['categoria_id'], $doc['subseccao_id'], $documento, $agora, $agora]);
        responder(200, ['ok' => true, 'id' => $id]);
    }

    if ($acao === 'apagar') {
        $id = (string) ($_POST['id'] ?? '');
        if (!preg_match(PADRAO_ID, $id)) responder(422, ['erro' => 'Id de tema inválido.']);
        $pdo->prepare('DELETE FROM temas_utilizador WHERE id = ?')->execute([$id]);
        responder(200, ['ok' => true, 'id' => $id]);
    }

    if ($acao === 'apagar_todos') {
        $apagados = $pdo->exec('DELETE FROM temas_utilizador');
        responder(200, ['ok' => true, 'apagados' => (int) $apagados]);
    }

    responder(400, ['erro' => 'Ação desconhecida.']);
} catch (Throwable $e) {
    responder(500, ['erro' => $e->getMessage()]);
}
