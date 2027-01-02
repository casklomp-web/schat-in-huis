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
Eén vlucht van 15,6 s, zonder stappen: huis in de verte bij maanlicht, de schat valt door de schoorsteen, de gevel gaat open als een poppenhuis, we vliegen de woonkamer in, mama maakt een foto en verstopt de kist achter de bank, de kinderen bedenken "de bank!", rennen erheen en vinden hem, de vriendjes vliegen het huis in, het wordt dag en de titel komt terug. Voor ouder én kind; hij moet zin geven om te spelen, niet uitleggen. Niet langer maken en geen stappen, balkjes of uitleg terugzetten (wens van Cas).
- `opening.js`: alles hangt aan de tijd `t`. Camera = `STAND` (tijd, x, y, breedte, hoogte, tempo), zinnen = `ZIN` (begin, tekst, stilstaand beeld, kaart weg), knop = `KNOP` (14,35 s). `Film.speel` speelt, `Film.proef` tekent één beeld voor een test.
- Zinnen zijn f-0, f-1, f-2 en f-6 (stonden al ingesproken). De eerste staat onder de titel, de andere op een kaart die weggaat als de stem klaar is.
- Muziek `muziek/kort.mp3` is op het beeld gemaakt (klank/stukken.py, `kort()`). Verschuif je een moment in het beeld, dan ook daar. De klap op 12,0 is de luidste plek; de stem begint daarom pas op 12,5.
- Minder beweging aan op de telefoon: vier stilstaande beelden. Trage telefoon: het beeld wordt iets grover, de film blijft op tijd.
- Gekeurd door een aparte filmregisseur: eerst een 7, na verwerking 8,5, daarna de laatste vier punten ook opgelost.

## Link vanaf de website (sinds schat-23)
- `?speel=voorbeeld` opent meteen het voorbeeld, zonder film. Een speurtocht die bezig is, gaat voor.
- `?thema=<id>` opent een nieuwe speurtocht in dat thema.

## Altijd
- Elke versie krijgt een label in GitHub (schat-21 enzovoort). Terugzetten: haal dat label op en zet het live met een hoger nummer.
- Nieuwe versie: verhoog het nummer in sw.js en achter ?v= in index.html.
- Nieuwe of gewijzigde teksten in teksten.js moeten opnieuw ingesproken worden; verhoog dan STEM in sw.js.
- Bewaarde speurtochten, albums en foto's blijven altijd werken.
