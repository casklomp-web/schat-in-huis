<?php
// Code opnieuw sturen. Het antwoord is altijd hetzelfde, zodat niemand kan uitvinden wie iets kocht.
require __DIR__ . '/kern.php'; alleenPost('code-kwijt.html');
$m = mailadres(post('mail'));
if ($m) { $s = db()->prepare("SELECT code, betaald FROM koop WHERE mail = ? AND stand = 'betaald' ORDER BY nr"); $s->execute([$m]); $l = $s->fetchAll();
  // hooguit één mail per tien minuten naar hetzelfde adres
  if ($l && doe("UPDATE koop SET notitie = ? WHERE mail = ? AND stand = 'betaald' AND (notitie = '' OR notitie NOT LIKE 'opnieuw%' OR notitie < ?)", ['opnieuw ' . nu(), $m, 'opnieuw ' . date('Y-m-d H:i:s', time() - 600)]) > 0)
    stuur($m, 'Je code voor Schat in Huis', "Hoi!\n\n" . (count($l) > 1 ? "Dit zijn je codes:\n\n" : "Dit is je code:\n\n") . implode("\n", array_map(fn($r) => $r['code'] . '  (gekocht op ' . dag($r['betaald']) . ')', $l)) . "\n\nGa op je telefoon naar " . config()['adres'] . "app/, tik op Ouders en dan op Code invullen.\n\nHeb je dit niet gevraagd? Dan hoef je niets te doen.\n\nSchat in Huis\n" . config()['van'] . "\n"); }
toon('Kijk in je mail', '<p>Hebben we een aankoop met dit adres gevonden, dan is je code onderweg. Kijk ook bij je ongewenste mail.</p><p>Niets gekregen? Dan kocht je misschien met een ander adres. Mail ons gerust op <a href="mailto:' . h(config()['van']) . '">' . h(config()['van']) . '</a>.</p>');
