<?php
// Hier komt de ouder terug na het betalen.
require __DIR__ . '/kern.php';
$b = $_GET['b'] ?? ''; $k = is_string($b) && preg_match('/^[a-f0-9]{32}$/', $b) ? rij('SELECT * FROM koop WHERE bon = ?', [$b]) : null;
if (!$k) toon('Deze bon kennen we niet', '<p>Ben je je code kwijt? Dan sturen we hem opnieuw.</p><p><a class="knop" href="code-kwijt.html">Stuur mijn code</a></p>', 404);
if ($k['stand'] !== 'terug') try { $k = werkBij($k); } catch (RuntimeException) {}
if ($k['stand'] === 'betaald') toon('Gelukt, de app is van jullie', '<p>Dit is je code. We sturen hem ook naar <b>' . h($k['mail']) . '</b>.</p><p class="code">' . h($k['code']) . '</p><p><a class="knop" href="app/#code=' . h($k['code']) . '">Open de app</a></p><p class="klein">Staat de app al op je beginscherm? Open hem dan daar. Vul op andere telefoons de code in bij Ouders. Geen mail gekregen? Kijk bij je ongewenste mail.</p>');
if ($k['stand'] === 'terug') toon('Deze aankoop is ongedaan gemaakt', '<p>De code werkt niet meer. Je geld staat binnen 14 dagen weer op je rekening.</p>');
if ($k['stand'] === 'mislukt') toon('De betaling is niet gelukt', '<p>Er is niets afgeschreven. Je kunt het meteen nog een keer proberen.</p><p><a class="knop" href="kopen.html' . ($k['t'] ? '?t=' . h($k['t']) : '') . '">Probeer het opnieuw</a></p>');
header('Refresh: 4'); toon('We wachten op je bank', '<p>Dit duurt meestal een paar tellen. De pagina ververst vanzelf.</p><p>Je code komt ook per mail, dus je mag deze pagina sluiten.</p>');
