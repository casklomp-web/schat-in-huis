<?php
// Aankoop ongedaan maken binnen 14 dagen: eerst controleren, dan bevestigen, dan meteen een ontvangstbewijs.
require __DIR__ . '/kern.php'; alleenPost('ongedaan.html');
$naam = post('naam', 80); $code = netteCode(post('code')); $mail = mailadres(post('mail')); $van = h(config()['van']);
$k = $code ? rij('SELECT * FROM koop WHERE code = ?', [$code]) : null; $terug = '<p><a class="knop" href="ongedaan.html">Probeer het opnieuw</a></p>';
if (!$naam || !$mail) toon('Er ontbreekt nog iets', '<p>Vul je naam, je code en je mailadres in.</p>' . $terug, 422);
if (!$k || ($k['mail'] !== '' && $k['mail'] !== $mail)) { usleep(600000); toon('We vinden deze aankoop niet', '<p>Controleer je code en gebruik het mailadres waarmee je kocht. Lukt het niet, mail dan naar <a href="mailto:' . $van . '">' . $van . '</a>. Ook zo telt je aanvraag mee.</p>' . $terug, 404); }
if ($k['stand'] !== 'betaald') toon('Dit is al ongedaan gemaakt', '<p>Je geld staat binnen 14 dagen na je aanvraag op je rekening.</p>');
if (!$k['mollie']) toon('Deze code was gratis', '<p>Er is niets betaald, dus je krijgt ook niets terug.</p>');
$tot = strtotime(date('Y-m-d 23:59:59', strtotime($k['betaald'] . ' +' . DAGEN . ' days')));
if (time() > $tot) toon('De bedenktijd is voorbij', '<p>Je kocht de app op ' . dag($k['betaald']) . '. De bedenktijd van 14 dagen is voorbij. Werkt er iets niet, mail dan naar <a href="mailto:' . $van . '">' . $van . '</a>. Dan zoeken we een oplossing.</p>');
if (post('zeker') !== 'ja') toon('Weet je het zeker?', '<p>Je kocht <b>' . h(WINKEL[$k['wat']]['naam']) . '</b> op ' . dag($k['betaald']) . '. Je krijgt ' . euro($k['bedrag']) . ' terug. De code werkt daarna niet meer.</p><form action="betaal/ongedaan.php" method="post"><input type="hidden" name="naam" value="' . h($naam) . '"><input type="hidden" name="code" value="' . h($code) . '"><input type="hidden" name="mail" value="' . h($mail) . '"><input type="hidden" name="zeker" value="ja"><button class="knop">Maak mijn aankoop ongedaan</button></form><p><a href="index.html">Toch niet, ik houd de app</a></p>');
// Alleen het eerste verzoek telt, ook als iemand twee keer tikt.
if (doe("UPDATE koop SET stand = 'terug', terug = ?, notitie = ? WHERE nr = ? AND stand = 'betaald'", [nu(), 'ongedaan door ' . $naam, $k['nr']]) === 1) {
  $gelukt = true; try { mollie('/payments/' . rawurlencode($k['mollie']) . '/refunds', ['amount' => ['currency' => 'EUR', 'value' => $k['bedrag']], 'description' => 'Aankoop ongedaan gemaakt']); } catch (RuntimeException) { $gelukt = false; }
  stuur($mail, 'Je aankoop is ongedaan gemaakt', "Hoi $naam,\n\nJe hebt je aankoop ongedaan gemaakt op " . dag(nu()) . ' om ' . date('H:i') . ".\n\nWat: " . WINKEL[$k['wat']]['naam'] . "\nCode: $code\nBonnummer: {$k['nr']}\nBedrag: " . euro($k['bedrag']) . "\n\nHet geld staat binnen 14 dagen op de rekening waarmee je betaalde. De code werkt niet meer.\n\n" . config()['verkoper'] . "\n" . config()['van'] . "\n");
  stuur(config()['van'], ($gelukt ? 'Geld terug: bon ' : 'ZELF TERUGBETALEN: bon ') . $k['nr'], "Bon {$k['nr']} is ongedaan gemaakt door $naam ($mail).\n" . ($gelukt ? 'Mollie betaalt het bedrag terug.' : "Automatisch terugbetalen lukte niet. Doe dit zelf bij Mollie, binnen 14 dagen. Betaling: {$k['mollie']}") . "\n");
}
toon('Je aankoop is ongedaan gemaakt', '<p>Je krijgt ' . euro($k['bedrag']) . ' binnen 14 dagen terug. We sturen een bevestiging naar <b>' . h($mail) . '</b>.</p>');
