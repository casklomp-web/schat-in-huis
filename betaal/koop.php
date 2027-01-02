<?php
// Stap 1: bestelling maken en naar de betaalpagina sturen.
require __DIR__ . '/kern.php'; alleenPost('kopen.html');
$c = config(); $wat = 'app'; $mail = mailadres(post('mail')); $t = preg_match('/^[a-z0-9]{20,40}$/', post('t')) ? post('t') : '';
if (empty($c['open'])) toon('Nog even geduld', '<p>De winkel is nog niet open.</p>', 503);
if (!$mail) toon('Klopt je mailadres?', '<p>We kunnen hier geen code naartoe sturen. Kijk of er een @ en een punt in staat.</p><p><a class="knop" href="kopen.html">Probeer het opnieuw</a></p>', 422);
$bon = bin2hex(random_bytes(16)); $w = WINKEL[$wat];
doe("INSERT INTO koop (bon, t, mail, wat, bedrag, stand, gemaakt) VALUES (?, ?, ?, ?, ?, 'open', ?)", [$bon, $t, $mail, $wat, $w['prijs'], nu()]);
$p = mollie('/payments', ['amount' => ['currency' => 'EUR', 'value' => $w['prijs']], 'description' => $w['naam'], 'redirectUrl' => $c['adres'] . 'betaal/bedankt.php?b=' . $bon, 'webhookUrl' => $c['adres'] . 'betaal/melding.php', 'locale' => 'nl_NL', 'metadata' => ['bon' => $bon]]);
doe('UPDATE koop SET mollie = ? WHERE bon = ?', [$p['id'], $bon]);
header('Location: ' . $p['_links']['checkout']['href'], true, 303);
