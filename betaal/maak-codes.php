<?php
// Gratis codes maken, bijvoorbeeld voor testgezinnen. Werkt alleen vanaf de server zelf:
//   php maak-codes.php 10 "testgezinnen"      maakt tien codes
//   php maak-codes.php weg ABCD-EFGH          zet een code uit
//   php maak-codes.php lijst                  aantallen per soort
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
require __DIR__ . '/kern.php'; set_exception_handler(null);
[$a, $b] = [$argv[1] ?? 'lijst', $argv[2] ?? ''];
if ($a === 'weg') exit(doe("UPDATE koop SET stand = 'terug', terug = ? WHERE code = ?", [nu(), netteCode($b)]) . " code uitgezet\n");
if ($a === 'lijst') { foreach (db()->query("SELECT stand, CASE WHEN mollie IS NULL THEN 'gratis' ELSE 'gekocht' END soort, COUNT(*) n FROM koop GROUP BY 1, 2") as $r) echo "{$r['soort']} {$r['stand']}: {$r['n']}\n"; exit; }
for ($i = 0; $i < min(200, (int) $a); $i++) { $c = nieuweCode(); doe("INSERT INTO koop (bon, wat, bedrag, stand, code, gemaakt, betaald, notitie) VALUES (?, 'app', '0.00', 'betaald', ?, ?, ?, ?)", [bin2hex(random_bytes(16)), $c, nu(), nu(), mb_substr($b, 0, 190)]); echo "$c\n"; }
