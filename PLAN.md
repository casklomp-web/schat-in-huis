# Schat in Huis: notities voor de bouw
**De promotie is nog niet gestart.** Het hele plan staat niet in deze map. Begin pas als de eigenaar zegt dat het mag. Tot die tijd blijft GESTART=false in maak-tips.js en noindex in index.html staan.
## Eerst te bouwen
1. Stemmen afmaken: de vrouwenstem is compleet sinds schat-22. De mannenstem volgt (MAN_KLAAR in app.js op true als alle 401 zinnen in stem-man/ staan).
2. De tuin: staat erin sinds schat-21. Nog te doen: de tien raadsels van glijbaan, zandbak, tuintafel, trampoline en vogelhuisje inspreken (haal de plek dan uit TUIN_STIL in app.js) en twee gezinnen in hun eigen tuin laten spelen.
3. Pakketten voor speciale dagen, met elk een eigen spelletje.
## Zo zit de app in elkaar (sinds schat-21)
- Onderin drie vaste plekken: Spelen (begin), Kinderhoek (hoek) en Ouders.
- Een speurtocht maken gaat met één vraag per scherm: wie, oud, waar, tuin, thema, route (stappen in app.js).
- Zet geen nieuwe knoppen op het begin. Extra's horen bij Kinderhoek of Ouders.
- t.ligt houdt bij of de schat er ligt: 0 is nog verstoppen, 1 is klaar.
## Sinds schat-24
- Alles moet passen zonder schuiven op 375x667 en groter, ook met de hulp van Hint erbij. Meet dat na elke wijziging aan een raadsel.
- Past iets toch niet, dan maakt rafel() in app.js een zachte onderrand.
- Bij een nieuwe speurtocht staan de namen van eerdere kinderen klaar (eerder), en foto's van dezelfde plek kunnen opnieuw gebruikt worden (oudeFoto).
- Rijen bij Ouders en Tips: één regel uitleg en een plaatje uit PIC dat zegt wat erachter zit.

## De openingsfilm (sinds schat-25)
- Voor de ouder en kort: drie scènes, samen elf seconden. Niet langer maken.
- De muziek is muziek/kort.mp3 en valt precies op het beeld.
- De zinnen f-a, f-b en f-c moeten nog worden ingesproken. Zet daarna FILM_KLAAR in app.js op true. De oude zinnen f-0 tot en met f-6 doen niet meer mee.

## Link vanaf de website (sinds schat-23)
- `?speel=voorbeeld` opent meteen het voorbeeld, zonder film. Een speurtocht die bezig is, gaat voor.
- `?thema=<id>` opent een nieuwe speurtocht in dat thema.

## Altijd
- Elke versie krijgt een label in GitHub (schat-21 enzovoort). Terugzetten: haal dat label op en zet het live met een hoger nummer.
- Nieuwe versie: verhoog het nummer in sw.js en achter ?v= in index.html.
- Nieuwe of gewijzigde teksten in teksten.js moeten opnieuw ingesproken worden; verhoog dan STEM in sw.js.
- Bewaarde speurtochten, albums en foto's blijven altijd werken.
