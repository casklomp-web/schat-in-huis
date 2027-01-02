// Maakt de pagina's in tips/ en sitemap.xml. Gebruik: node maak-tips.js (pas DAT aan bij een wijziging).
// Pas op true zetten als Cas zegt dat de app klaar is. Haal dan ook noindex uit index.html.
const GESTART=false;
const fs=require('fs'),dir=__dirname+'/';global.window={};
window.SchatPreview=require(dir+'tekeningen.js');require(dir+'themas.js');require(dir+'teksten.js');
const P=window.SchatPreview,T=window.TEKST,TH=window.THEMAS,U='https://casklomp-web.github.io/schat-in-huis/',DAT='2026-12-31';
const nav=[['./','Overzicht'],['raadsels.html','Raadsels'],['opdrachten.html','Opdrachten'],['stappenplan.html','Stappenplan'],['regen.html','Feestje bij regen'],['privacy.html','Privacy']];
const oproep=(h,t,q='')=>`<aside class="oproep"><h2>${h}</h2><p>${t}</p><a class="knop" href="../${q}">Open de app</a></aside>`;
function pagina(f,titel,oms,h1,th,body,soort='Article'){
 const url=U+'tips/'+(f==='index.html'?'':f),ld=soort==='Article'?{'@context':'https://schema.org','@type':'Article',headline:h1,description:oms,inLanguage:'nl-NL',datePublished:DAT,dateModified:DAT,image:U+'img/delen.png',author:{'@type':'Organization',name:'Schat in Huis',url:U},mainEntityOfPage:url}:{'@context':'https://schema.org','@type':'WebApplication',name:'Schat in Huis',url:U,description:oms,inLanguage:'nl-NL',applicationCategory:'GameApplication',operatingSystem:'iOS, Android',offers:{'@type':'Offer',price:'0',priceCurrency:'EUR'}};
 fs.writeFileSync(dir+'tips/'+f,`<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${titel}</title>
<meta name="description" content="${oms}">
${GESTART?"":'<meta name="robots" content="noindex">\n'}<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:locale" content="nl_NL"><meta property="og:url" content="${url}">
<meta property="og:title" content="${titel}"><meta property="og:description" content="${oms}"><meta property="og:image" content="${U}img/delen.png">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="${TH.find(t=>t.id===th).l1}">
<link rel="icon" type="image/svg+xml" href="../img/logo.svg"><link rel="stylesheet" href="stijl.css?v=1">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<header class="kop">${TH.find(t=>t.id===th).wereld(1.1)}<nav aria-label="Hoofdmenu"><a class="merk" href="./"><img src="../img/icon-180.png" alt="" width="36" height="36">Schat in Huis</a><a class="menu" href="../">Open de app</a></nav><div class="lucht"></div></header>
<main>
<h1>${h1}</h1>
${body}
</main>
<footer><nav aria-label="Meer tips">${nav.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join('')}</nav></footer>
</body>
</html>
`);}
const N=P.PLACES.length;
const OP=TH.reduce((n,t)=>n+T.opdracht[t.id].length,0);
const kamers=[['keuken','Raadsels voor de keuken'],['woonkamer','Raadsels voor de woonkamer'],['gang','Raadsels voor de gang'],['badkamer','Raadsels voor de badkamer, wc en was'],['boven','Raadsels voor de slaapkamer'],['buiten','Raadsels voor buiten']];
pagina('index.html','Speurtocht-app voor een kinderfeestje thuis | Schat in Huis','Maak een speurtocht door je eigen huis. Kies een thema, maak foto’s van de verstopplekken en laat kinderen van 4 tot 10 jaar de schat zoeken.','Een speurtocht door je eigen huis, klaar in tien minuten','piraten',`
<p class="intro">Je kiest een thema en loopt één rondje met je telefoon. Daarna kraken de kinderen raadsels, rennen ze door het huis en maken ze op elke plek een foto. Bij de laatste ligt de schat.</p>
<p><a class="knop" href="../">Open de app</a></p>
<h2>Zo werkt het</h2>
<ol><li><strong>Kies een thema en 3 tot 8 plekken.</strong> Er zijn ${TH.length} thema’s, van piraten tot brandweer. Eigen plekken, zoals een piano, kan ook.</li><li><strong>Maak van elke plek een foto.</strong> Leg bij de laatste plek iets lekkers of leuks neer.</li><li><strong>Geef de telefoon aan de kinderen.</strong> Ze lossen rijmpjes, fotopuzzels en geheimschrift op. Voor 4 en 5 jaar wordt alles voorgelezen.</li><li><strong>Ze maken op elke plek een foto.</strong> De app vergelijkt die met die van jou en geeft sterren.</li></ol>
<h2>Handig om te weten</h2>
<ul><li>De eerste speurtocht is gratis. Daarna kost de app € 14,99, één keer.</li><li>Zonder account en zonder reclame.</li><li>Je hebt geen printer nodig.</li><li>De foto’s blijven op je telefoon.</li><li>Na de eerste keer werkt de app ook zonder internet.</li></ul>
<h2>Op je telefoon zetten</h2>
<p><strong>iPhone:</strong> open de app in Safari, tik op de deelknop en kies ‘Zet op beginscherm’.<br><strong>Android:</strong> open de app in Chrome, tik op de drie puntjes en kies ‘App installeren’ of ‘Toevoegen aan startscherm’.</p>
<h2>Tips voor je speurtocht</h2>
<ul class="kaarten">${[['raadsels.html',`${N} raadsels voor in huis en tuin`,`Rijmpjes voor de koelkast, de trap en ${N-2} andere plekken.`,'#FFEDBD'],['opdrachten.html',`${OP} opdrachten in ${TH.length} thema’s`,'Korte opdrachten voor onderweg, om over te nemen.','#EBDDF9'],['stappenplan.html','Stappenplan per leeftijd','Wat werkt bij 4 en 5, 6 en 7 en 8 tot 10 jaar.','#D9E8FF'],['regen.html','Kinderfeestje bij regen','Een binnenprogramma van tweeënhalf uur, met tijden.','#CDF2F0']].map(k=>`<li><a href="${k[0]}" style="--z:${k[3]}"><b>${k[1]}</b>${k[2]}</a></li>`).join('')}</ul>`,'app');
pagina('raadsels.html',`${N} raadsels voor een speurtocht in huis | Schat in Huis`,`Raadsels op rijm voor ${N} verstopplekken in huis en tuin, met het antwoord en een tip waar je het kaartje verstopt. Gratis om over te nemen.`,`${N} raadsels voor een speurtocht in huis`,'ridders',`
<p class="intro">Elk raadsel leidt naar één plek in of om het huis. Schrijf ze over op kaartjes, of laat de app het werk doen.</p>
<p>Let op de volgorde: het kaartje dat bij de koelkast ligt, gaat over de <em>volgende</em> plek. Met zes raadsels ben je bij kinderen van 6 en 7 jaar ongeveer twintig minuten bezig.</p>
${kamers.map(k=>`<h2>${k[1]}</h2><ul class="raadsels">${P.PLACES.filter(p=>p.room===k[0]).map(p=>`<li>${P.placeIcon(p.id)}<div><p>${T.raadsels[p.id].join('<br>')}</p><small><strong>${p.label}.</strong> ${p.hide.replace('de kaart','het kaartje')}</small></div></li>`).join('')}</ul>`).join('\n')}
${oproep('Geen zin om te schrijven?','In de app zitten deze raadsels al, samen met fotopuzzels en geheimschrift. Je kiest je plekken en maakt er foto’s van. Kaartjes zijn dan niet nodig.')}
<h2>Zo gebruik je ze</h2><ul><li><strong>4 en 5 jaar:</strong> lees het raadsel voor en geef na één keer raden een hint.</li><li><strong>6 en 7 jaar:</strong> laat de kinderen om de beurt een regel lezen.</li><li><strong>8 tot 10 jaar:</strong> schrijf het antwoord in geheimschrift en geef de sleutel pas bij de tweede plek.</li></ul><p>Meer hulp vind je in het <a href="stappenplan.html">stappenplan per leeftijd</a>.</p>`);
pagina('opdrachten.html',`${OP} speurtocht-opdrachten in ${TH.length} thema’s | Schat in Huis`,'Korte opdrachten voor een speurtocht: piraten, dino, ridders, eenhoorn, jungle, voetbal en meer. Zonder spullen, geschikt voor binnen.',`${OP} opdrachten voor een speurtocht, in ${TH.length} thema’s`,'jungle',`
<p class="intro">Een opdracht tussen twee plekken geeft vaart en laat iedereen meedoen. Je hebt nergens spullen voor nodig en alles kan binnen.</p>
<p>Doe er niet bij elke plek een als de groep ongeduldig is. Twee of drie per speurtocht is genoeg voor kleuters.</p>
${TH.map(t=>`<section class="thema" id="${t.id}" style="--z:${t.zacht}">${t.wereld(1)}<div><h2>${t.label}</h2><p>${T.begin[t.id]}</p><ol>${T.opdracht[t.id].map(o=>`<li>${o}</li>`).join('')}</ol><a href="../?thema=${t.id}"><strong>Maak een speurtocht met dit thema</strong></a></div></section>`).join('\n')}
${oproep('Liever kant-en-klaar?','De app mengt deze opdrachten met raadsels over de plekken in jullie eigen huis.')}`);
const tab=(k,r)=>`<div class="tabel"><table><thead><tr>${k.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.map(x=>`<tr>${x.map(y=>`<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
pagina('stappenplan.html','Speurtocht maken voor een kinderfeestje: stappenplan | Schat in Huis','Zelf een speurtocht maken voor een kinderfeestje thuis: zeven stappen, een tijdschema en wat werkt bij 4 en 5, 6 en 7 en 8 tot 10 jaar.','Speurtocht maken voor een kinderfeestje: stappenplan per leeftijd','detective',`
<p class="intro">Je hebt drie dingen nodig: vier tot acht verstopplekken, bij elke plek een aanwijzing naar de volgende, en iets leuks aan het eind.</p>
<h2>In zeven stappen</h2>
<h3>1. Kies eerst de schatplek</h3><p>Begin achteraan. De schat ligt op een plek waar alle kinderen tegelijk bij kunnen, dus niet achter de wc. De schuur of het grote bed werkt goed.</p>
<h3>2. Loop een rondje en schrijf plekken op</h3><p>Noteer wat een kind bij naam kent: koelkast, kapstok, wasmachine, brievenbus. Laat plekken weg die heet, breekbaar of privé zijn.</p>
<h3>3. Zet ze in een handige volgorde</h3><p>Laat de route kriskras door het huis gaan, want heen en weer rennen is de helft van de lol. Zet twee plekken nooit in elkaars zicht. Stuur een groep van acht ook niet vijf keer de trap op.</p>
<h3>4. Schrijf bij elke plek een aanwijzing</h3><p>Hier gaat het vaak mis: het kaartje dat in de koelkast ligt, gaat niet over de koelkast maar over de volgende plek. Er staan <a href="raadsels.html">${N} raadsels</a> klaar om over te nemen.</p>
<h3>5. Voeg een paar opdrachten toe</h3><p>Sluipen naar de volgende kamer, of met zijn allen op één been. Kies er een paar uit de <a href="opdrachten.html">opdrachten per thema</a>.</p>
<h3>6. Vul de schat</h3><p>Een doos met voor ieder kind hetzelfde voorkomt gedoe. De uitdeelzakjes die je toch al wilde meegeven zijn een prima schat.</p>
<h3>7. Loop hem één keer zelf</h3><p>Je merkt zo of er iets ontbreekt. Dit kost vijf minuten en is de beste vijf minuten van de voorbereiding.</p>
${oproep('Stap 2 tot en met 5 overslaan?','De app maakt de route, de raadsels en de opdrachten. Jij kiest de plekken en maakt de foto’s.')}
<h2>Wat werkt per leeftijd</h2>${tab(['Leeftijd','Plekken','Duur ongeveer','Aanwijzingen'],[['4 en 5 jaar','4 tot 6','15 tot 20 minuten','Een plaatje en een kort rijmpje dat jij voorleest'],['6 en 7 jaar','6 of 7','20 tot 30 minuten','Twee korte regels die ze samen lezen'],['8 tot 10 jaar','8','30 tot 45 minuten','Geheimschrift, een code of een puzzel']])}
<p>De tijden zijn vuistregels. Een groep die elkaar goed kent gaat sneller.</p>
<h2>Als het vastloopt</h2><ul><li><strong>Ze snappen een raadsel niet.</strong> Geef hints in stapjes: eerst de kamer, dan de kleur, dan de eerste letter.</li><li><strong>Eén kind rent overal voorop.</strong> Maak hem kaartbewaarder. Die loopt achteraan.</li><li><strong>Een kaartje is weg.</strong> Houd zelf een lijstje met de route in je broekzak.</li><li><strong>Het regent.</strong> Kijk bij het <a href="regen.html">programma voor een regenachtig feestje</a>.</li></ul>`);
pagina('regen.html','Kinderfeestje thuis bij regen: programma | Schat in Huis','Regen op de feestdag? Een binnenprogramma van 2,5 uur met tijden, een speurtocht door het huis en aanpassingen voor een appartement.','Kinderfeestje thuis bij regen: een programma van 2,5 uur','onderwater',`
<p class="intro">Een feestje binnen werkt prima als je drukke en rustige dingen afwisselt en vooraf bepaalt waar gerend mag worden. Dit past in een rijtjeshuis én in een appartement.</p>
<h2>Het programma</h2>${tab(['Tijd','Wat','Waarom dan'],[['14.00','Binnenkomst, tekenen aan tafel','Niet iedereen is op tijd'],['14.15','Cadeaus in de kring','Iedereen zit nog'],['14.30','Taart en drinken','Eten voor het rennen, niet erna'],['14.50','Dansen en bevriezen op muziek','De eerste energie eruit'],['15.05','Speurtocht door het huis','Het hoogtepunt'],['15.35','Schat verdelen, fruit en water','Even landen'],['15.45','Knutselen of bouwen','Rustig, je kunt zelf even zitten'],['16.10','Twee korte spelletjes','Laatste energie, rekbaar in tijd'],['16.25','Spullen zoeken en jassen aan','Dit duurt langer dan gedacht'],['16.30','Ophalen','Zet de eindtijd op de uitnodiging']])}
<p>Bij kleuters mag het korter: laat het knutselen vervallen en stop na twee uur.</p>
<h2>Zet het huis eerst klaar</h2><ul><li><strong>Maak één natte zone.</strong> Een oude handdoek achter de voordeur en een wasrek voor de jassen. Vraag om antislipsokken, want gewone sokken op laminaat zijn schaatsen.</li><li><strong>Kies één renkamer.</strong> In de keuken en op de trap wordt gelopen.</li><li><strong>Sluit af wat niet meedoet.</strong> Een rood kruis op de deur snappen ook kinderen die nog niet lezen.</li></ul>
<h2>De speurtocht binnen</h2><p>Zes plekken in vier kamers is genoeg, zolang je de kinderen heen en weer stuurt. Een goede route is: kapstok, vaatwasser, bed, wasmachine, boekenkast, en dan de schat in de douche. Teksten vind je bij de <a href="raadsels.html">raadsels voor in huis</a>.</p>
${oproep('Morgen al feest?','Met de app zet je in ongeveer tien minuten een speurtocht klaar. Er hoeft niets geprint.')}
<h2>Woon je in een appartement?</h2><ul><li>Maak er een sluipspeurtocht van. Wie te hard stampt, maakt de draak wakker en dan bevriest de hele groep drie tellen.</li><li>Vertel de buren van hoe laat tot hoe laat het duurt.</li><li>Houd het trappenhuis, de lift en het balkon buiten het spel.</li><li>Zes kinderen in plaats van tien scheelt meer dan welk programma ook.</li></ul>
<h2>Spelletjes met wat je al in huis hebt</h2><ul><li><strong>Bekertoren.</strong> Twee teams, tien plastic bekers per team, één minuut.</li><li><strong>Wat is er weg?</strong> Tien spullen op een dienblad, theedoek erover, één ding weghalen.</li><li><strong>Sokken werpen.</strong> Opgerolde sokken in een wasmand. Schuif de mand steeds een stap naar achteren.</li></ul>`);
pagina('privacy.html','Privacy | Schat in Huis','Wat de app Schat in Huis bewaart en waar: je foto’s en namen blijven op je eigen telefoon.','Privacy','ruimte',`
<p class="intro">Je foto’s, namen en speurtochten blijven op je eigen telefoon. Ze worden nergens heen gestuurd.</p>
<ul><li><strong>Geen account, geen reclame, geen volgcookies.</strong> De app meet ook niet wat je doet.</li><li><strong>Foto’s vergelijken</strong> gebeurt op je telefoon zelf.</li><li><strong>Delen</strong> gebeurt alleen als jij op delen tikt. Jij kiest naar wie.</li><li><strong>Voorlezen</strong> gebeurt met vooraf opgenomen fragmenten. De stem is met AI gemaakt.</li><li><strong>Verwijderen:</strong> gooi een speurtocht, album of alles weg bij Beheer in de app. De app wist de foto’s na een week, of meteen als je de prullenbak leegmaakt.</li></ul>
<p>De app staat op GitHub Pages. GitHub kan bij een bezoek technische gegevens vastleggen, zoals je IP-adres, om de dienst te beveiligen.</p>`);
if(GESTART)fs.writeFileSync(dir+'sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+['','tips/','tips/raadsels.html','tips/opdrachten.html','tips/stappenplan.html','tips/regen.html','tips/privacy.html'].map(p=>`<url><loc>${U+p}</loc><lastmod>${DAT}</lastmod></url>`).join('\n')+'\n</urlset>\n');

