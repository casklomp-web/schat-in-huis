<?php
// Mollie meldt hier dat er iets veranderde. We geloven de melding niet zomaar, maar vragen het na bij Mollie.
require __DIR__ . '/kern.php';
set_exception_handler(function (Throwable $e) { error_log((string) $e); http_response_code(500); }); // Mollie probeert het later opnieuw
$k = preg_match('/^tr_\w{4,40}$/', post('id')) ? rij('SELECT * FROM koop WHERE mollie = ?', [post('id')]) : null;
if ($k) werkBij($k);
http_response_code(200); echo 'ok';
