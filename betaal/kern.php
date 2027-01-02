<?php
// Gedeelde functies voor betalen en codes. Geen los pakket nodig, alleen PHP 8 met curl en pdo.
declare(strict_types=1);
ini_set('display_errors', '0'); error_reporting(E_ALL); date_default_timezone_set('Europe/Amsterdam');

// Wat er te koop is. Een nieuw pakket is hier één regel erbij.
const WINKEL = ['app' => ['naam' => 'Schat in Huis, de hele app', 'prijs' => '14.99']];
const DAGEN = 14, MAX_TOESTELLEN = 15;

function config(): array {
  static $c = null; if ($c !== null) return $c;
  foreach ([getenv('SCHAT_CONFIG') ?: '', __DIR__ . '/../../schat-geheim/config.php'] as $f) if ($f && is_file($f)) return $c = require $f;
  http_response_code(500); exit('De winkel is nog niet ingesteld.');
}
function db(): PDO {
  static $d = null; if ($d) return $d; $c = config();
  $d = new PDO($c['dsn'], $c['db_naam'] ?? '', $c['db_woord'] ?? '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
  $nr = str_starts_with($c['dsn'], 'sqlite') ? 'INTEGER PRIMARY KEY AUTOINCREMENT' : 'INT AUTO_INCREMENT PRIMARY KEY';
  if (str_starts_with($c['dsn'], 'sqlite')) $d->exec('PRAGMA busy_timeout=5000');
  $d->exec("CREATE TABLE IF NOT EXISTS koop (nr $nr, bon CHAR(32) NOT NULL UNIQUE, t VARCHAR(64) NOT NULL DEFAULT '', mail VARCHAR(190) NOT NULL DEFAULT '', wat VARCHAR(40) NOT NULL, bedrag VARCHAR(10) NOT NULL, mollie VARCHAR(40) NULL UNIQUE, stand VARCHAR(12) NOT NULL, code CHAR(9) NULL UNIQUE, gemaakt VARCHAR(19) NOT NULL, betaald VARCHAR(19) NULL, gemaild VARCHAR(19) NULL, terug VARCHAR(19) NULL, notitie VARCHAR(190) NOT NULL DEFAULT '')");
  $d->exec('CREATE TABLE IF NOT EXISTS toestel (code CHAR(9) NOT NULL, toestel VARCHAR(40) NOT NULL, PRIMARY KEY (code, toestel))');
  return $d;
}
function rij(string $sql, array $w = []): ?array { $s = db()->prepare($sql); $s->execute($w); return $s->fetch() ?: null; }
function doe(string $sql, array $w = []): int { $s = db()->prepare($sql); $s->execute($w); return $s->rowCount(); }
function nu(): string { return date('Y-m-d H:i:s'); }
function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function euro(string $b): string { return "€\u{a0}" . str_replace('.', ',', $b); }
function dag(string $d): string { $m = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december']; $t = strtotime($d); return date('j ', $t) . $m[(int) date('n', $t) - 1] . date(' Y', $t); }
function post(string $k, int $max = 190): string { $v = $_POST[$k] ?? ''; return is_string($v) ? mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $v) ?? ''), 0, $max) : ''; }
function mailadres(string $m): string { return filter_var($m, FILTER_VALIDATE_EMAIL) && strlen($m) <= 190 ? strtolower($m) : ''; }

// Codes zonder letters en cijfers die op elkaar lijken (geen O, 0, I, 1, L, S, 5, U, V).
function nieuweCode(): string { $a = 'ABCDEFGHJKMNPQRTWXYZ2346789'; do { $c = ''; for ($i = 0; $i < 8; $i++) $c .= ($i === 4 ? '-' : '') . $a[random_int(0, strlen($a) - 1)]; } while (rij('SELECT nr FROM koop WHERE code = ?', [$c])); return $c; }
function netteCode(string $s): string { $s = preg_replace('/[^A-Z0-9]/', '', strtoupper($s)) ?? ''; return strlen($s) === 8 ? substr($s, 0, 4) . '-' . substr($s, 4) : ''; }

function mollie(string $weg, ?array $data = null): array {
  $c = config(); $k = curl_init(rtrim($c['mollie_url'] ?? 'https://api.mollie.com/v2', '/') . $weg);
  curl_setopt_array($k, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 20, CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $c['mollie'], 'Content-Type: application/json']]);
  if ($data !== null) curl_setopt_array($k, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode($data, JSON_UNESCAPED_UNICODE)]);
  $r = curl_exec($k); $s = (int) curl_getinfo($k, CURLINFO_RESPONSE_CODE); curl_close($k);
  $j = is_string($r) ? json_decode($r, true) : null;
  if ($s < 200 || $s > 299 || !is_array($j)) { error_log("Mollie $weg gaf $s"); throw new RuntimeException('mollie'); }
  return $j;
}

// Vraagt bij Mollie na hoe een betaling ervoor staat en werkt de koop bij. Mag zo vaak als nodig.
function werkBij(array $k): array {
  if (!$k['mollie']) return $k;
  $p = mollie('/payments/' . rawurlencode($k['mollie']));
  $terug = (float) ($p['amountRefunded']['value'] ?? 0) + (float) ($p['amountChargedBack']['value'] ?? 0);
  if ($terug >= (float) $k['bedrag'] - 0.001) doe("UPDATE koop SET stand = 'terug', terug = COALESCE(terug, ?) WHERE nr = ?", [nu(), $k['nr']]);
  elseif (($p['status'] ?? '') === 'paid' && ($p['amount']['currency'] ?? '') === 'EUR' && ($p['amount']['value'] ?? '') === $k['bedrag']) {
    if (in_array($k['stand'], ['open', 'mislukt'], true)) doe("UPDATE koop SET stand = 'betaald', betaald = ?, code = ? WHERE nr = ? AND code IS NULL", [nu(), nieuweCode(), $k['nr']]);
  } elseif (in_array($p['status'] ?? '', ['canceled', 'expired', 'failed'], true)) doe("UPDATE koop SET stand = 'mislukt' WHERE nr = ? AND stand = 'open'", [$k['nr']]);
  $k = rij('SELECT * FROM koop WHERE nr = ?', [$k['nr']]);
  // Eén proces tegelijk stuurt de mail: wie gemaild als eerste vult, verstuurt hem.
  if ($k['stand'] === 'betaald' && !$k['gemaild'] && $k['mail'] && doe('UPDATE koop SET gemaild = ? WHERE nr = ? AND gemaild IS NULL', [nu(), $k['nr']]) === 1) {
    if (!bevestig($k)) doe('UPDATE koop SET gemaild = NULL WHERE nr = ?', [$k['nr']]);
  }
  return $k;
}
function bevestig(array $k): bool {
  $c = config(); $w = WINKEL[$k['wat']];
  return stuur($k['mail'], 'Je code voor Schat in Huis', "Hoi!\n\nBedankt voor je aankoop. Dit is je code:\n\n{$k['code']}\n\nZo open je de hele app:\n1. Ga op je telefoon naar {$c['adres']}app/\n2. Tik op Ouders en dan op Code invullen.\n3. Vul de code in.\n\nDe code werkt op alle telefoons en tablets van je gezin. Bewaar deze mail dus goed.\n\nWat je kocht: {$w['naam']}\nBetaald: " . euro($k['bedrag']) . " inclusief btw, op " . dag($k['betaald']) . "\nBonnummer: {$k['nr']}\n\nBevalt het niet? Tot en met " . dag($k['betaald'] . ' +' . DAGEN . ' days') . " kun je je aankoop ongedaan maken, zonder reden. Je krijgt dan het hele bedrag terug:\n{$c['adres']}ongedaan.html\n\nDe voorwaarden staan op {$c['adres']}voorwaarden.html\n\nVeel plezier met zoeken!\n\n{$c['verkoper']}\n{$c['van']}\n");
}
function stuur(string $naar, string $onderwerp, string $tekst): bool {
  $c = config(); if (!mailadres($naar)) return false;
  if (!empty($c['mailmap'])) return (bool) file_put_contents($c['mailmap'] . '/' . microtime(true) . '-' . bin2hex(random_bytes(3)) . '.txt', "Aan: $naar\nOnderwerp: $onderwerp\n\n$tekst"); // alleen bij het testen
  return mail($naar, mb_encode_mimeheader($onderwerp, 'UTF-8'), chunk_split(base64_encode($tekst)), ['From' => 'Schat in Huis <' . $c['van'] . '>', 'Reply-To' => $c['van'], 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => 'base64'], '-f' . $c['van']);
}
function toon(string $titel, string $inhoud, int $status = 200): never {
  http_response_code($status); header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-store'); header('Referrer-Policy: same-origin'); header('X-Content-Type-Options: nosniff');
  exit(strtr((string) file_get_contents(__DIR__ . '/schil.html'), ['{{TITEL}}' => h($titel), '{{INHOUD}}' => '<section class="kopen kort"><div class="vak"><div><h1>' . h($titel) . '</h1></div><div class="bon">' . $inhoud . '</div></div></section>']));
}
function antwoord(array $a, int $status = 200): never { http_response_code($status); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); exit(json_encode($a, JSON_UNESCAPED_UNICODE)); }
function alleenPost(string $terug): void { if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: ../' . $terug, true, 303); exit; } }
function foutje(Throwable $e): never { error_log((string) $e); toon('Dat ging niet goed', '<p>Het ligt aan ons, niet aan jou. Probeer het over een paar minuten nog een keer. Blijft het misgaan, mail dan naar <a href="mailto:' . h(config()['van']) . '">' . h(config()['van']) . '</a>.</p>', 500); }
set_exception_handler('foutje');
