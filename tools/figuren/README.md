# Schrijfwijzer voor de verslagen

Het voorbeeld is Les 2 in `data/verslagen/dna-kraak-de-code.md`, met de figuren in `dna-les02.js`.

## Per onderwerp (elke `###`-kop)

1. Lees de huidige tekst en de bronnen. Wat moet je na dit stuk kunnen, en waar gaat het meestal mis?
2. Herschrijf de uitleg: eerst waarom, dan hoe, dan de details. Korte zinnen, je-vorm, gewone woorden. Leg een term uit als hij voor het eerst valt. Laat geen vakinhoud weg.
3. Kies de vorm die het beste uitlegt. Niet elk onderwerp heeft alles nodig.

| Vorm | Wanneer |
| :- | :- |
| Eigen figuur | een proces, ruimtelijke bouw, vergelijking of aflezing (gel, curve, kaart) |
| Tabel | drie of meer dingen vergelijken op dezelfde punten |
| `> [!KERN]` | de ene regel die moet blijven hangen |
| `> [!VOORBEELD]` | een concreet geval of een uitgewerkte berekening, stap voor stap met controle |
| `> [!TIP]` | ezelsbruggetje of aanpak |
| `> [!LET OP]` | een echte valkuil |
| `> [!NUT]` | waar je het in het lab of later voor gebruikt |
| `> [!VRAAG]` | zelf nadenken; zet `> [ANTWOORD]` op een eigen regel, dan klapt de rest dicht |

Kleuren: `{groen:…}` goed of start, `{rood:…}` fout of stop, `{oranje:…}` uitkomst, `{blauw:…}`, `{paars:…}`, `{grijs:…}`. Zet geen kaders pal achter elkaar in een lange rij; lopende tekst blijft de basis.

## Vaste regels

- Koppen `## Les <nr> – <titel>` blijven letterlijk gelijk: kaarten en toets linken ernaar. Hernoem ook `###`-koppen alleen als het moet.
- Eigen woorden. Geen slides, slidebeelden of practicumteksten overnemen, geen namen of e-mailadressen van docenten.
- Feiten kloppen of staan er niet. Wijkt een slide af van wat klopt, schrijf dan wat klopt en noem kort wat de slide zegt.
- Geen uitspraken over wat er op de toets komt, tenzij de bron dat zelf zegt.
- Een afbeelding heeft een alt-tekst die de inhoud beschrijft en op de volgende regel een *bijschrift*. Eigen figuren: `Eigen figuur.` Foto's: maker, licentie en vindplaats.
- Niets mag zijwaarts scrollen: geen brede codeblokken en geen tabellen met lange onafgebroken tekenreeksen.

## Figuren

Eén bestand per les in deze map, met `export default { "naam": { … } }`. Tekenfuncties, vaste kleuren en indelingen staan in `stijl.js`.

- `soort: "stappen"` (nummers en pijlen) of `"panelen"`: elk paneel tekent op 300 × 190, `kolommen` is optioneel. Houd de kop onder 26 tekens en de tekst onder 100.
- `soort: "scene"`: `breed: [b, h, svg]` en `smal: [b, h, svg]`. Breed is ongeveer 960, smal 420 met letters van minstens 15.
- Tekst raakt nooit een vorm of een rand. Kleur is nooit de enige drager.
- `node tools/maak-figuren.js dna-les02` schrijft de svg's en geeft de regel voor in het verslag.
- Namen die je in de tab Plaatjes wilt oefenen, zet je per figuur in `PLAATJES` in `tools/plaatjes.js`. Draai `node tools/plaatjes.js` na elke wijziging van een figuur die daar staat.
