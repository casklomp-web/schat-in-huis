<?php
// Kopieer dit bestand naar ../../schat-geheim/config.php, dus BUITEN de map www. Zet de sleutel nooit op internet.
return [
  'mollie'   => 'test_VUL_HIER_DE_SLEUTEL_IN',       // begint met test_ tijdens het testen en met live_ bij de echte verkoop
  'dsn'      => 'mysql:host=DATABASEHOST;dbname=DATABASENAAM;charset=utf8mb4', // of 'sqlite:/pad/naar/schat.sqlite'
  'db_naam'  => '', 'db_woord' => '',
  'adres'    => 'https://schatinhuis.nl/',           // met schuine streep aan het eind
  'van'      => 'hallo@schatinhuis.nl',              // afzender van de mail en het adres waar meldingen binnenkomen
  'verkoper' => '[Naam van het bedrijf, adres, KVK-nummer en btw-nummer]', // staat onder elke bevestiging
  'open'     => false,                               // true = kopen mag
];
