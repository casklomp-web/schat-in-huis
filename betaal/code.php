<?php
// De app vraagt hier: klopt deze code, of is er al betaald voor mijn aanvraag? Er komt geen naam, foto of speurtocht langs.
require __DIR__ . '/kern.php';
set_exception_handler(function (Throwable $e) { error_log((string) $e); antwoord(['fout' => 'storing'], 500); });
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') antwoord(['fout' => 'post'], 405);
$toestel = preg_match('/^[a-z0-9]{20,40}$/', post('toestel')) ? post('toestel') : ''; if (!$toestel) antwoord(['fout' => 'toestel'], 422);
$t = post('t');
if ($t !== '') { // terug uit de winkel: is mijn aanvraag betaald?
  $k = preg_match('/^[a-z0-9]{20,40}$/', $t) ? rij("SELECT * FROM koop WHERE t = ? ORDER BY CASE stand WHEN 'betaald' THEN 0 ELSE 1 END, nr DESC", [$t]) : null;
  if ($k && $k['stand'] === 'open') try { $k = werkBij($k); } catch (RuntimeException) {}
  if (!$k || $k['stand'] !== 'betaald') antwoord(['fout' => 'wacht']);
} else {
  $code = netteCode(post('code')); $k = $code ? rij('SELECT * FROM koop WHERE code = ?', [$code]) : null;
  if (!$k) { usleep(random_int(400000, 800000)); antwoord(['fout' => 'onbekend']); } // raden duurt zo te lang
  if ($k['stand'] !== 'betaald') antwoord(['fout' => 'ingetrokken']);
}
if (!rij('SELECT code FROM toestel WHERE code = ? AND toestel = ?', [$k['code'], $toestel])) {
  if ((int) rij('SELECT COUNT(*) n FROM toestel WHERE code = ?', [$k['code']])['n'] >= MAX_TOESTELLEN) antwoord(['fout' => 'vol']);
  try { doe('INSERT INTO toestel (code, toestel) VALUES (?, ?)', [$k['code'], $toestel]); } catch (PDOException) {} // net door een ander verzoek gedaan
}
antwoord(['code' => $k['code'], 'wat' => [$k['wat']]]);
