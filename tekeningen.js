/* Schat in Huis: openbaar deel (thema's, plekken, tekeningen, voorbeeldpagina's).
 * window.SchatPreview. Pagina-html is altijd een compleet <section class="pk-page ...">-element
 * van 210x297mm; laad css/pack.css erbij. Geen inline stijlen of scripts, dus veilig onder een strenge CSP.
 * `_` is intern en wordt gebruikt door private/engine.full.js. */
(function (root, factory) {
  var api = factory();
  root.SchatPreview = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  var K = '#231815', Y = '#FFC629', R = '#E8412A', P = '#FFD9DE', W = '#FFFFFF', B = '#A9D3F5', G = '#86C06A', N = '#C98B55', S = '#DDD8D3';

  var THEMES = [
    { id: 'piraten', label: 'Piraten', tagline: 'Een kapitein is zijn schat kwijt. In jullie huis.', colors: { bg: '#FFC629', ink: K, accent: '#C92F1B' } },
    { id: 'detective', label: 'Detective', tagline: 'De feestschat is verdwenen. Er zijn sporen, en kruimels.', colors: { bg: '#FFD9DE', ink: K, accent: '#0F5E63' } },
    { id: 'dino', label: 'Dino', tagline: 'Moeder-dino heeft iets bij jullie verstopt. Loop op je tenen.', colors: { bg: '#CDE9A9', ink: K, accent: '#2C6E2F' } },
    { id: 'ruimte', label: 'Ruimte', tagline: 'Er is een schatkist uit een ruimtestation gevallen. Raad eens waar.', colors: { bg: '#CFE0FF', ink: K, accent: '#4A2BB0' } }
  ];

  var AGES = [
    { id: '4-5', label: '4 en 5 jaar', hint: 'Zonder lezen. Jij leest één zin voor, zij lossen het op met plaatjes.' },
    { id: '6-7', label: '6 en 7 jaar', hint: 'Korte woorden, geheimschrift met sleutel en rijmraadsels.' },
    { id: '8-10', label: '8 tot en met 10 jaar', hint: 'Codes kraken, rekenen, routes volgen en logisch nadenken.' }
  ];

  // w = het woord dat uit letterpuzzels komt, art = lidwoord bij label, wa = lidwoord bij w als dat anders is
  var PLACES = [
    { id: 'koelkast', label: 'Koelkast', room: 'keuken', art: 'de', w: 'KOELKAST', hide: 'Op de middelste plank, in een boterhamzakje zodat de kaart droog blijft.' },
    { id: 'oven', label: 'Oven', room: 'keuken', art: 'de', w: 'OVEN', hide: 'Met plakband op de buitenkant van de deur. Nooit erin, en de oven staat uit en is koud.' },
    { id: 'vaatwasser', label: 'Vaatwasser', room: 'keuken', art: 'de', w: 'VAATWASSER', hide: 'Met plakband op de voorkant. Laat hem dicht en uit.' },
    { id: 'prullenbak', label: 'Prullenbak', room: 'keuken', art: 'de', w: 'PRULLENBAK', hide: 'Met plakband op de zijkant of het deksel, dus niet tussen het afval.' },
    { id: 'eettafel', label: 'Eettafel', room: 'woonkamer', art: 'de', w: 'EETTAFEL', hide: 'Met plakband tegen de onderkant van het tafelblad, bij een hoek.' },
    { id: 'bank', label: 'Bank', room: 'woonkamer', art: 'de', w: 'BANK', hide: 'Tussen twee kussens, met een randje dat eruit steekt.' },
    { id: 'televisie', label: 'Televisie', room: 'woonkamer', art: 'de', w: 'TELEVISIE', hide: 'Op het meubel, net onder het scherm. Niet achter het toestel bij de snoeren.' },
    { id: 'boekenkast', label: 'Boekenkast', room: 'woonkamer', art: 'de', w: 'BOEKENKAST', hide: 'Tussen twee boeken op kinderhoogte, met een puntje dat eruit steekt.' },
    { id: 'speelgoedkist', label: 'Speelgoedkist', room: 'boven', art: 'de', w: 'SPEELGOEDKIST', hide: 'Bovenop het speelgoed, onder het deksel.' },
    { id: 'bed', label: 'Bed', room: 'boven', art: 'het', w: 'BED', hide: 'Onder het kussen.' },
    { id: 'bureau', label: 'Bureau', room: 'boven', art: 'het', w: 'BUREAU', hide: 'In de bovenste la, of onder het toetsenbord.' },
    { id: 'douche', label: 'Douche', room: 'badkamer', art: 'de', w: 'DOUCHE', hide: 'Met plakband op de deur of een droge tegel, op kinderhoogte.' },
    { id: 'wc', label: 'Wc', room: 'badkamer', art: 'de', wa: 'het', w: 'TOILET', hide: 'Achter de reserverollen, of met plakband aan de binnenkant van de deur.' },
    { id: 'wasmachine', label: 'Wasmachine', room: 'badkamer', art: 'de', w: 'WASMACHINE', hide: 'Met plakband op de buitenkant van de deur. Nooit in de trommel, en de machine staat uit.' },
    { id: 'trap', label: 'Trap', room: 'gang', art: 'de', w: 'TRAP', hide: 'Met plakband tegen de voorkant van de derde tree. Niet los op de tree, dat is glad.' },
    { id: 'kapstok', label: 'Kapstok', room: 'gang', art: 'de', w: 'KAPSTOK', hide: 'In de jaszak van een grote jas, half zichtbaar.' },
    { id: 'schoenenkast', label: 'Schoenenkast', room: 'gang', art: 'de', w: 'SCHOENENKAST', hide: 'In de grootste schoen die je kunt vinden.' },
    { id: 'voordeur', label: 'Voordeur', room: 'gang', art: 'de', w: 'VOORDEUR', hide: 'Met plakband aan de binnenkant van de deur, onder de klink.' },
    { id: 'brievenbus', label: 'Brievenbus', room: 'gang', art: 'de', w: 'BRIEVENBUS', hide: 'In de bus, of half door de klep van de voordeur.' },
    { id: 'schuur', label: 'Schuur', room: 'buiten', art: 'de', w: 'SCHUUR', hide: 'Net naast de deur, op kinderhoogte. Leg scherp gereedschap eerst weg.' },
    { id: 'schommel', label: 'Schommel', room: 'buiten', art: 'de', w: 'SCHOMMEL', hide: 'Met plakband onder het zitje. Bij regen in een boterhamzakje.' },
    { id: 'boom', label: 'Boom', room: 'buiten', art: 'de', w: 'BOOM', hide: 'Met een touwtje om de stam, op kinderhoogte. Niet in de takken, dan gaan ze klimmen.' },
    { id: 'fiets', label: 'Fiets', room: 'buiten', art: 'de', w: 'FIETS', hide: 'Onder de snelbinders of in het mandje. Zet de fiets stevig neer.' },
    { id: 'bloempot', label: 'Bloempot', room: 'buiten', art: 'de', w: 'BLOEMPOT', hide: 'Onder de pot, met een hoekje dat eruit steekt.' },
    { id: 'glijbaan', label: 'Glijbaan', room: 'buiten', art: 'de', w: 'GLIJBAAN', hide: 'Onderaan, aan de zijkant. Niet op de glijbaan zelf en niet bovenaan.' },
    { id: 'zandbak', label: 'Zandbak', room: 'buiten', art: 'de', w: 'ZANDBAK', hide: 'Half onder het zand, in een dicht zakje. Laat een hoekje zien.' },
    { id: 'tuintafel', label: 'Tuintafel', room: 'buiten', art: 'de', w: 'TUINTAFEL', hide: 'Met plakband onder het tafelblad, bij een hoek.' },
    { id: 'trampoline', label: 'Trampoline', room: 'buiten', art: 'de', w: 'TRAMPOLINE', hide: 'Met plakband aan een poot, aan de buitenkant. Niet eronder: daar kruipt niemand als er iemand springt.' },
    { id: 'vogelhuisje', label: 'Vogelhuisje', room: 'buiten', art: 'het', w: 'VOGELHUISJE', hide: 'Onder het huisje, op kinderhoogte. Niet erin, en niet in het voorjaar als er vogels wonen.' }
  ];

  /* ---------- tekeningen ---------- */
  function r(x, y, w, h, f, rx, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + f + '"' + (sw === undefined ? '' : ' stroke-width="' + sw + '"') + '/>'; }
  function c(x, y, q, f, sw) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"' + (sw === undefined ? '' : ' stroke-width="' + sw + '"') + '/>'; }
  function p(d, f, sw) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (sw === undefined ? '' : ' stroke-width="' + sw + '"') + '/>'; }
  function svg(vb, body, cls, sw) { return '<svg class="' + (cls || 'pk-ico') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="' + K + '" stroke-width="' + (sw || 4) + '" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false">' + body + '</svg>'; }

  var ICON = {
    koelkast: r(10, 6, 46, 86, W, 5) + p('M10 32H56M10 56H56M10 74H56', null, 3) + r(18, 13, 12, 19, B, 2, 3) + c(43, 25, 7, G, 3) + p('M17 56V46L36 40V56Z', Y, 3) + c(47, 50, 5, R, 3) + r(18, 62, 28, 12, P, 2, 3) + p('M16 92V82H50V92', B, 3) + p('M56 6L88 14V96L56 92Z', B) + p('M64 26L80 29M64 52L80 54', null, 3) + p('M64 26V17M80 29V20M64 52V43M80 54V45', null, 3),
    oven: r(10, 8, 80, 84, W, 6) + p('M10 28H90', null) + c(23, 18, 4, R, 3) + c(38, 18, 4, R, 3) + c(77, 18, 4, R, 3) + r(50, 14, 16, 8, K, 1, 1) + p('M26 37H74', null, 5) + r(20, 46, 60, 36, Y, 4) + p('M32 74V64H68V74Z', N, 3) + p('M32 64Q36 56 42 61Q50 52 57 61Q64 56 68 64Z', P, 3) + c(50, 55, 3, R, 2),
    wasmachine: r(12, 6, 76, 86, W, 6) + p('M12 25H88') + r(20, 12, 18, 7, S, 1, 3) + c(66, 15.5, 4, R, 3) + c(78, 15.5, 4, Y, 3) + c(50, 58, 27, S) + c(50, 58, 20, W) + p('M30.500 60Q38 54 45 60T59 60T69.500 60A20 20 0 0 1 30.500 60Z', B, 3) + p('M46 42H56V52L64 57Q66 63 59 63L46 57Z', R, 3) + p('M46 46H56', null, 3) + p('M22 92V96M78 92V96'),
    vaatwasser: r(12, 6, 76, 52, B, 5) + p('M12 17H88') + c(22, 11.500, 2, R, 2) + p('M72 11.500H80', null, 3) + c(32, 40, 13, W, 3) + c(32, 40, 6, W, 3) + c(52, 40, 13, W, 3) + c(52, 40, 6, W, 3) + p('M67 30H81L78 52H70Z', Y, 3) + p('M12 58H88L96 84H4Z', W) + p('M16 66H84M13 75H87M30 60L27 82M50 60V82M70 60L73 82', null, 3),
    bank: p('M18 52V30Q18 20 28 20H72Q82 20 82 30V52', R) + p('M50 21V56', null, 3) + r(18, 50, 64, 22, R, 4) + p('M50 50V66', null, 3) + p('M18 74V48Q18 40 11 40T4 48V78H96V48Q96 40 89 40T82 48V74', R) + p('M18 66H82') + p('M14 79V88M86 79V88', null, 6) + p('M56 34L72 30L76 46L60 50Z', Y, 3),
    bed: p('M8 20V88M8 78H92V88M92 78V56') + r(8, 56, 84, 22, W, 3) + p('M12 56V46Q12 40 18 40H30Q36 40 36 46V56Z', W) + p('M30 56Q34 38 52 40L82 44Q92 46 92 58V70H30Z', R) + p('M30 60Q60 54 92 60', null, 3) + p('M58 10H68L58 22H68M74 22H81L74 31H81', null, 3) + c(8, 18, 4, Y, 3),
    boekenkast: r(12, 5, 76, 88, N, 3) + r(19, 12, 62, 20, W, 0, 3) + r(19, 38, 62, 20, W, 0, 3) + r(19, 64, 62, 20, W, 0, 3) + r(22, 15, 8, 17, R, 0, 3) + r(30, 18, 7, 14, Y, 0, 3) + r(37, 14, 9, 18, B, 0, 3) + p('M52 32L58 15L66 18L60 32Z', G, 3) + r(24, 41, 9, 17, G, 0, 3) + r(33, 44, 7, 14, P, 0, 3) + c(55, 51, 7, Y, 3) + r(68, 41, 10, 17, R, 0, 3) + r(22, 67, 9, 17, B, 0, 3) + r(31, 70, 9, 14, R, 0, 3) + p('M45 84L49 67L57 69L54 84Z', Y, 3) + r(62, 67, 8, 17, P, 0, 3) + r(70, 70, 8, 14, G, 0, 3),
    douche: p('M18 92V16Q18 8 26 8H52Q60 8 60 16V24', null, 5) + p('M40 36Q42 24 60 24T80 36Z', Y) + p('M44 46V52M54 44V52M66 44V52M76 46V52M40 61V68M50 60V68M60 60V68M70 60V68M80 61V68', B, 4) + p('M30 80H92L88 94H34Z', B) + c(18, 56, 6, R, 3) + p('M18 56H28', null, 4),
    wc: r(26, 6, 48, 34, W, 5) + p('M22 14H78', null, 5) + c(50, 25, 4, Y, 3) + p('M22 52Q22 40 50 40T78 52Q78 72 62 78L64 94H36L38 78Q22 72 22 52Z', W) + '<ellipse cx="50" cy="53" rx="27" ry="12" fill="' + P + '"/><ellipse cx="50" cy="53" rx="17" ry="6.500" fill="' + B + '" stroke-width="3"/>',
    trap: p('M6 92V78H24V62H42V46H60V30H78V14H94V92Z', Y) + p('M24 78V92M42 62V92M60 46V92M78 30V92', null, 3) + p('M9 50L70 6', null, 5) + p('M15 76V46M33 60V33M51 44V20', null, 3),
    kapstok: r(6, 8, 88, 14, N, 4) + p('M20 22V32Q20 38 26 36M50 22V28M80 22V30Q80 36 86 34', null, 4) + p('M44 28H56L72 38L78 66L66 68L64 56V92H36V56L34 68L22 66L28 38Z', R) + p('M50 30V92', null, 3) + c(55, 58, 2, Y, 2) + c(55, 72, 2, Y, 2) + p('M76 40Q86 32 95 42V50H75Z', Y, 3) + p('M8 40H20V78H8Z', B, 3) + p('M8 70H20', null, 3),
    schoenenkast: r(8, 16, 84, 74, W, 3) + p('M8 52H92') + p('M14 46V28H24V34L40 38Q46 40 46 46Z', R, 3) + p('M54 46V28H64V34L80 38Q86 40 86 46Z', R, 3) + p('M14 40H46M54 40H86', null, 2.500) + p('M16 82V58H28V70L42 74Q46 76 46 82Z', Y, 3) + p('M54 82V58H66V70L80 74Q84 76 84 82Z', Y, 3) + p('M14 90V96M86 90V96'),
    brievenbus: p('M44 60H56V95H44Z', N) + p('M10 60V34Q10 16 28 16H76Q90 16 90 34V60Z', R) + p('M10 60V34Q10 16 28 16T46 34V60Z', R) + r(17, 34, 22, 6, K, 1, 2) + p('M14 36L6 46L30 56L40 40', W, 3) + p('M10 44L25 45L36 38', null, 3) + p('M70 16V4H84V11H70', Y, 3) + p('M54 36H80V50H54Z', W, 3) + p('M54 36L67 45L80 36', null, 3),
    televisie: r(5, 12, 90, 58, K, 5) + r(11, 18, 78, 46, B, 2, 2) + c(72, 30, 6, Y, 3) + p('M11 58Q28 34 46 54Q60 42 89 60V62Q89 64 87 64H13Q11 64 11 62Z', G, 3) + p('M50 70V80M30 82H70', null, 5) + p('M76 84H92V94H76Z', S, 3) + c(81, 89, 1, R, 2) + p('M86 89H88', null, 2),
    eettafel: p('M10 26V90M10 60H24V90M90 26V90M90 60H76V90', null, 5) + p('M30 52V92M70 52V92', null, 6) + r(16, 42, 68, 11, N, 3) + p('M36 42Q38 34 50 34T64 42Z', W, 3) + p('M42 34Q50 18 58 34Z', Y, 3) + p('M28 42V26M25 24V29Q25 32 28 32T31 29V24', null, 2.500) + p('M71 42V24Q76 26 75 34H71', null, 2.500),
    bureau: p('M14 48V92M86 48V92', null, 5) + r(56, 48, 30, 40, N, 2) + p('M56 61H86M56 74H86') + p('M69 55H73M69 68H73M69 81H73', null, 3) + r(6, 40, 88, 9, N, 3) + p('M18 40H34M26 40V26L36 14', null, 4) + p('M32 8L48 18L38 28Z', Y, 3) + r(54, 32, 18, 8, W, 1, 3) + p('M78 40V26H86V40Z', B, 3) + p('M80 26L78 14M84 26L87 16', null, 3),
    speelgoedkist: p('M14 52L8 16Q8 10 14 10H86Q92 10 92 16L86 52Z', N) + p('M22 48L18 20H82L78 48Z', W, 3) + c(34, 38, 12, N, 3) + c(26, 27, 4, N, 3) + c(42, 27, 4, N, 3) + c(30, 37, 1, K, 2) + c(38, 37, 1, K, 2) + p('M31 43Q34 46 37 43', null, 2.500) + c(66, 40, 13, R, 3) + p('M54 36Q66 42 78 34', Y, 3) + r(8, 52, 84, 40, Y, 3) + p('M8 64H92', null, 3) + p('M42 58H58V74H42Z', W, 3) + p('M50 64V69', null, 3),
    voordeur: r(20, 5, 60, 84, R, 3) + p('M33 34V26Q33 15 50 15T67 26V34Z', B, 3) + p('M50 15V34', null, 3) + r(33, 60, 34, 20, R, 1, 3) + r(38, 44, 18, 5, Y, 1, 3) + c(71, 50, 4, Y, 3) + p('M8 89H92V96H8Z', S) + c(90, 48, 4, Y, 3),
    schuur: p('M14 40V92H86V40', N) + p('M4 42L50 8L96 42L90 48L50 20L10 48Z', R) + p('M14 46L50 20L86 46V92H14Z', N) + r(30, 52, 40, 40, Y, 0) + p('M50 52V92') + p('M30 52L50 92M50 52L30 92M50 52L70 92M70 52L50 92', null, 3) + c(50, 38, 6, B, 3),
    schommel: p('M22 10L6 94M22 10L36 94M78 10L64 94M78 10L94 94', null, 5) + p('M14 10H86', null, 7) + p('M42 10L38 66M58 10L62 66', null, 3) + r(33, 64, 34, 8, R, 3),
    boom: p('M42 94L45 58H55L58 94Z', N) + p('M50 68L62 58', null, 3) + p('M28 62Q10 62 12 46Q4 32 20 26Q24 8 44 10Q60 0 72 14Q90 16 88 34Q98 48 82 58Q74 68 60 62Q44 70 28 62Z', G) + c(32, 40, 5, R, 3) + c(54, 26, 5, R, 3) + c(68, 46, 5, R, 3) + c(46, 50, 5, R, 3),
    fiets: c(23, 66, 19, W) + c(77, 66, 19, W) + c(23, 66, 3, K, 2) + c(77, 66, 3, K, 2) + p('M23 66L38 36H68L50 66Z', null, 5) + p('M38 36L50 66M77 66L64 24H76', null, 5) + p('M36 36L33 26', null, 4) + p('M24 24H42', null, 7) + c(50, 66, 6, Y, 3) + p('M50 66L56 78H62', null, 3) + c(78, 21, 4, R, 3),
    bloempot: p('M50 60V34', null, 5) + p('M50 54Q32 54 30 40Q46 38 50 54Z', G, 3) + p('M50 50Q68 50 70 36Q54 34 50 50Z', G, 3) + c(50, 10, 7, R, 3) + c(38, 19, 7, R, 3) + c(62, 19, 7, R, 3) + c(43, 32, 7, R, 3) + c(57, 32, 7, R, 3) + c(50, 21, 7, Y, 3) + r(22, 58, 56, 12, N, 2) + p('M27 70H73L67 95H33Z', N),
    glijbaan: p('M14 92V26M36 92V26', null, 5) + p('M14 44H36M14 58H36M14 72H36', null, 4) + p('M36 28Q52 30 60 52Q68 76 96 78V91Q62 91 48 62Q42 46 36 44Z', R) + p('M44 36Q54 40 60 56Q69 78 92 82', null, 2.5) + p('M12 28V10H38V28', null, 4) + p('M8 28H42', null, 6),
    zandbak: p('M10 62Q22 40 38 54Q50 34 64 52Q80 42 90 62Z', Y) + p('M26 54V58M50 50V55M72 54V58', null, 3) + p('M56 22H84L79 50H61Z', R) + p('M56 22Q70 4 84 22', null, 3) + p('M58 30H82', null, 3) + p('M28 8V34', null, 5) + p('M20 8H36', null, 5) + p('M20 32H36V42Q28 52 20 42Z', B) + p('M4 62H96V80H4Z', N) + p('M12 80V92M88 80V92', null, 6) + p('M4 71H96', null, 3),
    tuintafel: p('M50 20V58', null, 5) + p('M10 32Q16 6 50 6T90 32Q80 26 70 32Q60 26 50 32Q40 26 30 32Q20 26 10 32Z', R) + p('M30 32Q34 12 50 6Q66 12 70 32', null, 3) + p('M32 64L20 94M68 64L80 94', null, 5) + r(14, 56, 72, 9, N, 2) + p('M2 78H30M70 78H98', null, 7) + p('M24 44H36L34 56H26Z', Y, 3) + p('M31 44L36 36', null, 2.5),
    trampoline: p('M12 64V94M88 64V94M34 72V96M66 72V96', null, 5) + '<ellipse cx="50" cy="62" rx="46" ry="16" fill="' + B + '"/><ellipse cx="50" cy="62" rx="32" ry="9" fill="' + K + '"/>' + c(50, 12, 8, Y, 3) + p('M50 21V33M50 25L34 15M50 25L66 15M50 33L39 42M50 33L61 42', null, 5) + p('M22 46V34M17 39L22 33L27 39M78 46V34M73 39L78 33L83 39', null, 3),
    vogelhuisje: p('M45 72H55V96H45Z', N) + p('M22 40V74H78V40L50 18Z', Y) + p('M12 44L50 10L88 44L81 51L50 23L19 51Z', R) + c(50, 48, 10, K, 2) + p('M50 64V67', null, 7) + p('M66 24Q67 10 80 9Q89 9 91 17L98 20L90 24Q88 36 76 36L62 42Z', B, 3) + c(82, 17, 1, K, 2),
    prullenbak: p('M22 32H78L71 94H29Z', S) + p('M39 44L41 82M50 44V82M61 44L59 82', null, 3) + p('M14 30L82 14L85 23L17 39Z', S) + p('M40 23L38 14L54 10L56 19', null, 4) + p('M66 42Q80 40 86 52Q94 60 90 74Q86 68 82 66Q84 76 78 82Q76 68 70 62Q68 54 64 54Z', Y, 3)
  };

  function placeIcon(id, cls) { return ICON[id] ? svg('0 0 100 100', ICON[id], cls) : ''; }

  // thema-tekeningen: klein (100x100)
  var SHIP = p('M50 6V66', null, 5) + p('M50 6H74L68 13L74 20H50Z', R, 3) + p('M46 24V58H14Q28 42 22 24Z', W) + p('M54 28H84Q90 44 82 58H54Z', W) + p('M54 38H87M54 48H86', R, 3) + p('M6 66H94Q92 84 78 88H24Q8 86 6 66Z', N) + p('M8 74H92', null, 3) + c(34, 80, 3, Y, 3) + c(50, 80, 3, Y, 3) + c(66, 80, 3, Y, 3) + p('M2 94Q10 86 18 94T34 94T50 94T66 94T82 94T98 94', null, 4);
  var LOEP = p('M62 62L92 92', null, 13) + p('M66 66L90 90', null, 5).replace('/>', ' stroke="' + R + '"/>') + c(40, 40, 32, W, 5) + p('M27 22Q36 16 37 28T33 41H26Q24 28 27 22ZM26 45H33Q34 54 29 54T26 45Z', K, 1) + p('M46 34Q55 28 56 40T52 53H45Q43 40 46 34ZM45 57H52Q53 66 48 66T45 57Z', K, 1) + p('M16 36Q20 22 32 17', null, 3);
  var DINO = p('M4 74Q14 78 24 66Q36 48 54 52Q60 40 60 24Q60 8 76 8Q94 8 94 20Q94 30 80 30Q76 32 76 44Q78 62 72 72V92H60V78H44V92H32V78Q18 86 4 74Z', G) + p('M34 55L38 46L43 51L48 42L52 50L57 38', null, 4) + c(78, 18, 2, K, 3) + p('M82 25H92', null, 3) + p('M36 66H37M46 62H47M56 66H57', null, 5);
  var RAKET = p('M36 66L20 80V60L34 46ZM64 66L80 80V60L66 46Z', R) + p('M42 74Q38 86 50 97Q62 86 58 74Z', Y) + p('M50 4Q70 20 68 48Q68 62 62 74H38Q32 62 32 48Q30 20 50 4Z', W) + p('M50 4Q61 13 65.500 27H34.500Q39 13 50 4Z', R) + c(50, 42, 9, B) + p('M37 64H63', null, 3) + p('M12 18V28M7 23H17M88 26V34M84 30H92', null, 3);
  var THEMEICON = { piraten: SHIP, detective: LOEP, dino: DINO, ruimte: RAKET };
  function themeIcon(id, cls) { return svg('0 0 100 100', THEMEICON[id] || SHIP, cls); }

  /* ---------- hulpjes ---------- */
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"'`]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;' }[x]; }); }
  function hash(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // vaste toevalsgenerator: zelfde seed, zelfde pakket
  function makeRng(key) {
    var a = hash(String(key));
    function f() { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
    f.int = function (lo, hi) { return lo + Math.floor(f() * (hi - lo + 1)); };
    f.pick = function (l) { return l[Math.floor(f() * l.length)]; };
    f.shuffle = function (l) { l = l.slice(); for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(f() * (i + 1)), t = l[i]; l[i] = l[j]; l[j] = t; } return l; };
    return f;
  }
  function byId(l, id) { for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function place(id) { return byId(PLACES, id); }
  function theme(id) { return byId(THEMES, id) || THEMES[0]; }
  function the(id) { var q = place(id); return q.art + ' ' + q.label.toLowerCase(); }
  function clean(t, max) { return Array.from(String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069]/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, max).join(''); }
  function list(names) { return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' en ' + names[names.length - 1]; }
  var NUM = ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien'];
  function fill(t, o) { // teksten zijn van ons, namen worden hier ge-escaped
    return t.replace(/\{(\w+)\}/g, function (m, k) {
      return k === 'naam' ? '<b>' + esc(o.name) + '</b>' : k === 'gasten' ? (o.kids.length ? '<b>' + esc(list(o.kids)) + '</b>' : 'al je gasten') : k === 'jaar' ? String(o.turns) : k === 'n' ? NUM[o.places.length] : m;
    });
  }
  function normalize(order) {
    order = order || {};
    var age = byId(AGES, order.age) ? order.age : '6-7', places = [];
    (Array.isArray(order.places) ? order.places : []).forEach(function (id) { if (place(id) && places.indexOf(id) < 0 && places.length < 8) places.push(id); });
    ['koelkast', 'bank', 'wasmachine', 'boekenkast', 'bed', 'kapstok', 'trap', 'eettafel'].forEach(function (id) { if (places.length < 6 && places.indexOf(id) < 0) places.push(id); });
    var turns = parseInt(order.turns, 10);
    return {
      theme: theme(order.theme).id, age: age, name: clean(order.name, 20) || 'Noor',
      turns: turns >= 1 && turns <= 99 ? turns : { '4-5': 5, '6-7': 7, '8-10': 9 }[age],
      kids: (Array.isArray(order.kids) ? order.kids : []).map(function (k) { return clean(k, 20); }).filter(Boolean).slice(0, 12),
      places: places, date: /^\d{4}-\d{2}-\d{2}$/.test(order.date || '') ? order.date : '', time: /^\d{2}:\d{2}$/.test(order.time || '') ? order.time : '',
      where: clean(order.where, 80), seed: parseInt(order.seed, 10) || 1
    };
  }
  function dateNl(d) {
    if (!d) return '';
    var q = d.split('-'), x = new Date(Date.UTC(+q[0], q[1] - 1, +q[2]));
    if (isNaN(x)) return '';
    return ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'][x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'][x.getUTCMonth()];
  }

  /* ---------- decors (400x130, voor uitnodiging, brief, label, diploma) ---------- */
  function g(x, y, s, body) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + body + '</g>'; }
  function star(x, y, q, f) { var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, z = i % 2 ? q * 0.45 : q; d += (i ? 'L' : 'M') + (x + z * Math.cos(a)).toFixed(1) + ' ' + (y + z * Math.sin(a)).toFixed(1); } return p(d + 'Z', f || Y, 3); }
  var FOOT = p('M-5 -12Q4 -18 5 -6T1 7H-6Q-8 -6 -5 -12ZM-6 11H1Q2 20 -3 20T-6 11Z', K, 1);
  function foot(x, y, a, s) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ') scale(' + (s || 1) + ')">' + FOOT + '</g>'; }
  var EGG = p('M50 10Q74 10 82 52Q86 90 50 90T18 52Q26 10 50 10Z', W) + p('M36 30Q44 24 48 32T38 42T36 30ZM58 44Q70 42 70 52T58 58T58 44ZM32 60Q42 56 44 66T34 74T32 60Z', G, 3) + p('M54 78H60M52 24H56', null, 4);
  var PLANET = c(50, 50, 30, R) + p('M24 38Q40 46 62 36T79 42M22 58Q42 66 78 58', null, 3) + p('M23 60Q0 72 6 78Q16 86 56 62T94 24Q90 16 74 28', null, 5) + p('M23 60Q0 72 6 78Q16 86 56 62T94 24Q90 16 74 28', null, 1);
  var SCENE = {
    piraten: c(206, 52, 24, W) + p('M206 14V22M170 26L176 32M242 26L236 32M160 52H168M244 52H252', null, 4) +
      p('M262 104Q276 78 322 78T390 104Z', Y) + p('M330 80Q326 52 338 30', null, 9) + p('M330 80Q326 52 338 30', null, 3).replace('/>', ' stroke="' + N + '"/>') +
      p('M338 30Q318 12 302 30Q318 26 338 30Q312 30 308 48Q322 36 338 30Q342 8 362 10Q350 18 338 30Q362 22 372 38Q356 32 338 30Q356 38 354 52Q344 42 338 30Z', G, 3) +
      p('M290 88L302 98M302 88L290 98', null, 5).replace('/>', ' stroke="' + R + '"/>') + g(48, 2, 1.12, SHIP) +
      p('M-68 106Q-56 96 -44 106T-20 106T4 106T28 106T52 106T76 106T100 106T124 106T148 106T172 106T196 106T220 106T244 106T268 106T292 106T316 106T340 106T364 106T388 106T412 106T436 106T460 106M20 120Q30 112 40 120T60 120M180 120Q190 112 200 120T220 120M320 120Q330 112 340 120T360 120M-50 122Q-40 114 -30 122T-10 122M410 122Q420 114 430 122T450 122', null, 4),
    detective: p('M250 118V60L304 24L358 60V118Z', W) + p('M242 64L304 20L366 64', null, 7) + r(294, 82, 24, 36, R, 1) + c(312, 101, 1.500, K) + r(264, 72, 20, 20, Y, 1) + p('M274 72V92M264 82H284', null, 3) + r(328, 72, 20, 20, Y, 1) + p('M338 72V92M328 82H348', null, 3) + r(334, 24, 12, 22, N, 0) + p('M340 16Q332 10 340 4', null, 3) +
      p('M-80 118H480') + foot(160, 104, 70, 0.8) + foot(184, 90, 80, 0.8) + foot(208, 104, 85, 0.8) + foot(232, 92, 88, 0.8) + g(24, 6, 1.1, LOEP) + p('M382 118V96M382 102Q370 100 372 90Q382 90 382 102M382 98Q394 94 392 86Q382 86 382 98', G, 3),
    dino: p('M214 116L252 40Q258 34 264 42Q270 48 276 40Q282 34 288 42L330 116Z', N) + p('M252 40Q258 34 264 42Q270 48 276 40Q282 34 288 42L296 58Q288 64 284 54Q278 78 270 60Q262 66 260 54Q250 66 244 56Z', R, 3) + p('M258 26Q250 16 262 10M276 28Q288 18 278 6', null, 4) +
      p('M-80 116H480') + g(34, 4, 1.18, DINO) + g(334, 56, 0.56, EGG) + p('M326 114Q328 100 340 104Q360 112 382 102Q394 100 392 114Z', Y, 4) + p('M190 116Q186 96 172 92M190 116Q190 92 194 82M190 116Q194 96 208 92', null, 5).replace('/>', ' stroke="' + K + '"/>') + p('M16 116Q14 100 6 96M16 116Q18 98 28 94', null, 4),
    ruimte: p('M-80 134V104Q60 78 200 96T480 86V134Z', S) + p('M60 108Q70 100 82 104T84 114Q70 118 60 108ZM250 108Q262 102 276 106T278 116Q262 120 250 108ZM150 104Q156 100 164 102T164 108Q156 110 150 104Z', W, 3) +
      g(276, 0, 0.95, PLANET) + '<g transform="translate(120 88) rotate(58) scale(.98) translate(-50 -80)">' + RAKET + '</g>' + star(40, 34, 12) + star(232, 26, 9) + star(384, 74, 8) + star(258, 72, 6, W) + p('M96 14V22M92 18H100M210 62V70M206 66H214M16 72V78M13 75H19', null, 3)
  };
  function scene(id) { return svg('0 0 400 130', SCENE[id] || SCENE.piraten, 'pk-scene'); }
  // kleine losse dingen per thema (tellen, patronen)
  var BITS = {
    piraten: [c(50, 50, 40, Y, 6) + c(50, 50, 28, Y, 4) + star(50, 52, 17, W), p('M50 12V84M34 30H66M16 56Q20 84 50 86Q80 84 84 56M50 12Q42 12 42 18', null, 9)],
    detective: [g(0, 0, 1, LOEP), p('M14 62Q50 78 86 62L78 54Q78 22 60 22Q50 30 40 22Q22 22 22 54Z', N, 5) + p('M22 54Q50 64 78 54', null, 8)],
    dino: [EGG, p('M50 92Q22 92 26 66L14 40L32 46L34 14L50 40L66 14L68 46L86 40L74 66Q78 92 50 92Z', G, 6)],
    ruimte: [star(50, 52, 44), g(0, 0, 1, PLANET)]
  };
  function bit(o, i) { return svg('0 0 100 100', BITS[o.theme][i], 'pk-ico'); }

  /* ---------- pagina en kaart ---------- */
  function page(o, type, id, title, inner) {
    return { id: id, type: type, title: title, html: '<section class="pk-page pk-' + type + ' pk-t-' + o.theme + ' pk-a-' + o.age + '" aria-label="' + esc(title) + '">' + inner + '</section>' };
  }
  function trail(o, i) {
    var n = o.places.length, w = 300, out = '', d = '', pts = [], a = theme(o.theme).colors.accent;
    for (var k = 0; k <= n; k++) pts.push([14 + k * (w - 28) / n, 22 + (k % 2 ? 7 : -7)]);
    pts.forEach(function (q, k) { d += k ? 'Q' + ((pts[k - 1][0] + q[0]) / 2) + ' ' + (pts[k - 1][1] + (k % 2 ? 14 : -14) * 0.2) + ' ' + q[0] + ' ' + q[1] : 'M' + q[0] + ' ' + q[1]; });
    out += '<path d="' + d + '" fill="none" stroke-width="2.5" stroke-dasharray="1 6"/>';
    pts.forEach(function (q, k) {
      if (k === n) out += '<path d="M' + (q[0] - 8) + ' ' + (q[1] - 8) + 'l16 16m0 -16l-16 16" stroke="' + a + '" stroke-width="6"/>';
      else out += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (k === i ? 10 : 6) + '" fill="' + (k < i ? K : k === i ? a : W) + '" stroke-width="2.5"/>';
    });
    return svg('0 0 300 44', out, 'pk-trail', 2.5);
  }
  function boxes(word) { return '<span class="pk-boxes' + (word.length > 9 ? ' pk-boxes-l' : '') + '">' + word.split('').map(function (x) { return x === ' ' ? '<i class="pk-gap"></i>' : '<i></i>'; }).join('') + '</span>'; }
  function holder(o, i) { var all = [o.name].concat(o.kids); return all[i % all.length]; }
  function card(o, i, q, story, task) {
    var n = o.places.length, last = i === n - 1, h = holder(o, i);
    return page(o, 'kaart', 'kaart-' + (i + 1), 'Kaart ' + (i + 1),
      '<header class="pk-top"><p class="pk-nr"><span>Kaart</span>' + (i + 1) + '</p><div class="pk-route">' + trail(o, i) +
      '<p class="pk-holder' + (h.length > 12 ? ' pk-long' : '') + '">Kaarthouder: <b>' + esc(h) + '</b></p></div>' + themeIcon(o.theme, 'pk-mark') + '</header>' +
      '<p class="pk-story">' + fill(story, o) + '</p>' +
      '<div class="pk-task">' + (o.age === '4-5' ? '<span class="pk-say">Voorlezen</span>' : '') + '<h2>' + esc(q.title) + '</h2><p>' + q.text + '</p></div>' +
      '<div class="pk-puzzle pk-q-' + q.type + '">' + q.html + '</div>' +
      '<div class="pk-found">' + (q.answer ? '<p class="pk-answer"><b>Kijk bij:</b> ' + q.answer + '</p>' : '') +
      '<p>' + (last ? 'Weet je de plek? Daar ligt <b>de schat</b>.' : 'Weet je de plek? Daar ligt <b>kaart ' + (i + 2) + '</b>.') + '</p></div>' +
      '<footer class="pk-do"><h3>Doe dit voor je gaat: ' + esc(task[0].charAt(0).toLowerCase() + task[0].slice(1)) + '</h3><p>' + fill(task[1], o) + (o.age === '8-10' && task[2] ? ' ' + fill(task[2], o) : '') + '</p></footer>');
  }
  var LINE = '<span class="pk-line"></span>';

  /* ---------- eerste raadsel per leeftijd ---------- */
  // plekken die te veel op elkaar lijken staan nooit samen als keuze op een kaart
  var CLASH = [['voordeur', 'brievenbus'], ['vaatwasser', 'wasmachine'], ['oven', 'wasmachine'], ['eettafel', 'bureau'], ['boom', 'bloempot'], ['bank', 'bed'], ['kapstok', 'schoenenkast'], ['douche', 'wc'], ['boekenkast', 'schoenenkast'], ['voordeur', 'schuur'], ['voordeur', 'wc'], ['koelkast', 'vaatwasser'], ['boekenkast', 'speelgoedkist'], ['boekenkast', 'bureau'], ['tuintafel', 'eettafel'], ['tuintafel', 'bureau'], ['vogelhuisje', 'brievenbus'], ['vogelhuisje', 'schuur'], ['vogelhuisje', 'boom'], ['schommel', 'glijbaan'], ['trampoline', 'tuintafel']];
  function clash(a, b) { return CLASH.some(function (q) { return (q[0] === a && q[1] === b) || (q[0] === b && q[1] === a); }); }
  // foute keuzes: nooit een plek die in deze route zit
  function decoys(o, id, k, rng) {
    // In huis kiezen we eerst plekken in huis, in de tuin eerst plekken in de tuin: anders is het antwoord te makkelijk.
    var l = rng.shuffle(PLACES.map(function (q) { return q.id; }).filter(function (x) { return o.places.indexOf(x) < 0 && !clash(x, id); }));
    var tuin = function (x) { return (place(x) || {}).room === 'buiten'; }, zelfde = function (x) { return tuin(x) === tuin(id); };
    return l.filter(zelfde).concat(l.filter(function (x) { return !zelfde(x); })).slice(0, k);
  }
  function tweeling(o, id, rng) {
    var d = decoys(o, id, 7, rng), cells = rng.shuffle(d.concat(d, [id]));
    return { type: 'tweeling', data: { cells: cells }, title: 'Wie heeft geen tweeling?', text: 'Alle plaatjes staan er twee keer, behalve één. Welk plaatje is alleen? Daar moeten we heen.',
      html: '<div class="pk-grid pk-g5">' + cells.map(function (x) { return '<span>' + placeIcon(x) + '</span>'; }).join('') + '</div>', solve: 'Alleen dit plaatje staat er één keer. Streep samen de tweelingen weg.' };
  }
  var GLYPH = [c(20, 20, 13, W, 3.5), r(8, 8, 24, 24, W, 0, 3.5), p('M20 6L34 32H6Z', W, 3.5), p('M20 34L34 8H6Z', K, 3.5), p('M20 4L35 20L20 36L5 20Z', W, 3.5), star(20, 21, 16, K), p('M20 33Q4 22 6 13Q10 4 20 13Q30 4 34 13Q36 22 20 33Z', W, 3.5), p('M20 6V34M6 20H34', null, 6), p('M9 9L31 31M31 9L9 31', null, 6), p('M26 6Q8 8 8 21T28 34Q18 28 18 20T26 6Z', W, 3.5), p('M20 5Q32 20 32 25Q32 35 20 35T8 25Q8 20 20 5Z', K, 3.5), p('M4 16Q9 6 14 16T24 16T36 16M4 28Q9 18 14 28T24 28T36 28', null, 4), p('M4 20H32M22 9L34 20L22 31', null, 5), p('M7 28A13 13 0 0 1 33 28Z', K, 3.5), p('M23 4L9 22H19L15 36L31 17H21Z', W, 3.5), c(20, 20, 13, W, 3.5) + c(20, 20, 4, K), p('M12 6V34M28 6V34M6 14H34M6 27H34', null, 4), p('M6 34V22H16V12H26V5H35', null, 5)];
  function glyph(i) { return svg('0 0 40 40', GLYPH[i], 'pk-glyph', 3.5); }
  function symbolen(o, id, rng) {
    var w = place(id).w, used = w.split('').filter(function (x, i, l) { return l.indexOf(x) === i; });
    var extra = rng.shuffle('ABDEGHIKLMNOPRSTUVZ'.split('').filter(function (x) { return used.indexOf(x) < 0; })).slice(0, Math.max(3, 12 - used.length));
    var letters = used.concat(extra).sort(), ids = rng.shuffle(GLYPH.map(function (x, i) { return i; })), key = {};
    letters.forEach(function (l, i) { key[l] = ids[i]; });
    var code = w.split('').map(function (l) { return key[l]; });
    return { type: 'symbolen', data: { key: key, code: code }, title: 'Geheimschrift', text: 'Elk teken is een letter. Zoek het teken op in de sleutel en schrijf de letter eronder.',
      html: '<div class="pk-code' + (w.length > 9 ? ' pk-code-l' : '') + '">' + code.map(function (x) { return '<span>' + glyph(x) + '<i></i></span>'; }).join('') + '</div><div class="pk-key"><b>De sleutel</b><div>' + letters.map(function (l) { return '<span>' + glyph(key[l]) + '<em>' + l + '</em></span>'; }).join('') + '</div></div>',
      solve: 'Teken voor teken opzoeken. Er staat ' + w + '.' };
  }
  function caesar(o, id, rng) {
    var q = place(id), msg = 'BIJ ' + (q.wa || q.art).toUpperCase() + ' ' + q.w, shift = rng.int(2, 5), t = o.turns, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (shift === t) shift = shift === 5 ? 4 : shift + 1;
    var op = t > shift ? '-' : '+', n = Math.abs(t - shift);
    var code = msg.split('').map(function (l) { return l === ' ' ? ' ' : A[(A.indexOf(l) + shift) % 26]; }).join('');
    var ring = c(150, 150, 142, W, 4) + c(150, 150, 104, theme(o.theme).colors.bg, 4), i, a, x, y;
    for (i = 0; i < 26; i++) {
      a = (i - 0.5) / 26 * 2 * Math.PI; ring += p('M' + (150 + 104 * Math.sin(a)).toFixed(1) + ' ' + (150 - 104 * Math.cos(a)).toFixed(1) + 'L' + (150 + 142 * Math.sin(a)).toFixed(1) + ' ' + (150 - 142 * Math.cos(a)).toFixed(1), null, 2);
      a = i / 26 * 2 * Math.PI; x = 150 + 123 * Math.sin(a); y = 150 - 123 * Math.cos(a);
      ring += '<text x="' + x.toFixed(1) + '" y="' + (y + 7.5).toFixed(1) + '" text-anchor="middle" class="pk-t" font-size="21">' + A[i] + '</text>';
    }
    ring += p('M110 66A92 92 0 0 0 66 188', null, 5) + p('M56 172L67 190L84 178', null, 5) + '<text x="150" y="62" text-anchor="middle" class="pk-t" font-size="14">terug</text>' + g(106, 104, 0.92, THEMEICON[o.theme]);
    return { type: 'caesar', data: { turns: t, op: op, n: n, code: code }, title: 'Het verschoven alfabet',
      text: 'Alle letters zijn een paar plaatsen opgeschoven. Hoeveel? <b>' + esc(o.name) + '</b> wordt ' + t + '. ' + (op === '-' ? 'Haal daar ' + n + ' af.' : 'Tel daar ' + n + ' bij op.') + ' Zoveel plaatsen moet je bij elke letter terug. (Met één plaats terug wordt B een A.)',
      html: '<div class="pk-words">' + code.split(' ').map(function (wd) { return '<span class="pk-code' + (wd.length > 9 ? ' pk-code-l' : '') + '">' + wd.split('').map(function (l) { return '<span><em>' + l + '</em><i></i></span>'; }).join('') + '</span>'; }).join('') + '</div>' + svg('0 0 300 300', ring, 'pk-ring'),
      solve: t + (op === '-' ? ' min ' : ' plus ') + n + ' is ' + shift + ', dus elke letter ' + shift + ' plaatsen terug. Er staat: ' + msg + '.' };
  }
  function firstPuzzle(o) { var rng = makeRng(o.seed + '|1|' + o.places[0] + '|' + o.age); return { '4-5': tweeling, '6-7': symbolen, '8-10': caesar }[o.age](o, o.places[0], rng); }

  var STORY1 = {
    piraten: 'De kapitein schreef deze eerste kaart met inkt van een inktvis. De inktvis was daar niet blij mee.',
    detective: 'Het eerste spoor. De dader heeft een net handschrift, dus de juf is verdacht.',
    dino: 'Deze kaart lag onder een enorme voetafdruk. Maat 212, schat de professor.',
    ruimte: 'Dit bericht kwam binnen met veel gekraak. De robot heeft het drie keer nagekeken. Bliep.'
  };
  var TASK1 = {
    piraten: ['Hijs de zeilen', 'Ga in een kring staan en trek samen aan een onzichtbaar touw. Roep bij elke ruk: hee-hop. Na vijf rukken varen jullie.', 'Doe het daarna nog eens zonder geluid, maar wel precies tegelijk.'],
    detective: ['De eed', 'Steek je rechterhand op en zeg samen: ik kijk goed, ik luister goed en ik eet geen bewijs op.', 'Zeg hem daarna achterstevoren, woord voor woord.'],
    dino: ['Stampen', 'Stamp samen tien keer als een brachiosaurus. Eerst zwaar en langzaam, en de laatste drie zo zacht dat niemand het hoort.', 'Lukt het precies tegelijk?'],
    ruimte: ['Aftellen', 'Ga op je hurken zitten, tel samen af van tien naar nul en spring bij nul zo hoog als je kunt.', 'Tel daarna af met sprongen van twee, vanaf twintig.']
  };
  function firstCard(o) { return card(o, 0, firstPuzzle(o), STORY1[o.theme], TASK1[o.theme]); }

  /* ---------- uitnodiging ---------- */
  var INVITE = {
    piraten: ['Bemanning gezocht', '{naam} wordt {jaar}. Er ligt ergens in huis een schat, en de kapitein weet niet meer waar. Kom je helpen zoeken?', 'Trek iets aan waarin je kunt kruipen, sluipen en taart morsen.'],
    detective: ['Speurneus gezocht', '{naam} wordt {jaar}, en uitgerekend op die dag verdwijnt er een schat. We kunnen je scherpe ogen goed gebruiken.', 'Kom vermomd of gewoon als jezelf. Allebei verdacht.'],
    dino: ['Kom je mee brullen?', '{naam} wordt {jaar} en gaat op expeditie. Moeder-dino heeft iets bij ons verstopt en dat gaan we zoeken.', 'Neem stevige voeten mee en je hardste brul.'],
    ruimte: ['Klaar voor vertrek?', '{naam} wordt {jaar} en is die dag commandant. Er is een schatkist uit de ruimte gevallen, midden in ons huis.', 'Een ruimtepak hoeft niet. Sokken waar je niet op uitglijdt wel.']
  };
  function invite(o, kid) {
    var t = INVITE[o.theme], d = dateNl(o.date);
    return '<article class="pk-half pk-inv"><div class="pk-inv-top">' + scene(o.theme) + '</div><div class="pk-inv-body"><h1>' + t[0] + '</h1><p class="pk-inv-for">Voor ' + (kid ? '<b class="' + (kid.length > 12 ? 'pk-long' : '') + '">' + esc(kid) + '</b>' : LINE) + '</p><p>' + fill(t[1], o) + '</p>' +
      '<dl><div><dt>Wanneer</dt><dd>' + (d || LINE) + '</dd></div><div><dt>Hoe laat</dt><dd>' + (o.time ? esc(o.time.replace(':', '.')) + ' uur' : LINE) + '</dd></div><div class="pk-wide"><dt>Waar</dt><dd>' + (o.where ? esc(o.where) : LINE) + '</dd></div></dl><p class="pk-small">' + t[2] + ' Laat je even weten of je komt?</p></div></article>';
  }
  function invitePages(o) {
    var k = o.kids.slice(), out = [];
    if (!k.length) k = [null, null];
    if (k.length % 2) k.push(null);
    for (var i = 0; i < k.length; i += 2) out.push(page(o, 'uitnodiging', 'uitnodiging-' + (i / 2 + 1), 'Uitnodigingen' + (k.length > 2 ? ' ' + (i / 2 + 1) : ''), invite(o, k[i]) + '<div class="pk-cut" aria-hidden="true"></div>' + invite(o, k[i + 1])));
    return out;
  }

  function samplePages(order) {
    var o = normalize(order);
    return [invitePages(o)[0], firstCard(o)].map(function (q) { return { id: q.id, title: q.title, html: q.html }; });
  }

  return {
    THEMES: THEMES, AGES: AGES, PLACES: PLACES.map(function (q) { return { id: q.id, label: q.label, room: q.room, hide: q.hide }; }),
    placeIcon: placeIcon, themeIcon: themeIcon, samplePages: samplePages,
    _: { GLYPH: GLYPH, K: K, C: { Y: Y, R: R, P: P, W: W, B: B, G: G, N: N, S: S }, r: r, c: c, p: p, g: g, svg: svg, star: star, ICON: ICON, THEMEICON: THEMEICON, esc: esc, makeRng: makeRng, place: place, theme: theme, the: the, list: list, NUM: NUM, fill: fill, normalize: normalize, dateNl: dateNl, scene: scene, bit: bit, page: page, card: card, boxes: boxes, holder: holder, decoys: decoys, clash: clash, LINE: LINE, firstPuzzle: firstPuzzle, firstCard: firstCard, STORY1: STORY1, invitePages: invitePages, PLACES: PLACES }
  };
});
