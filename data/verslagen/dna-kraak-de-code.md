# **Samenvatting DNA2 – DNA technologie en analyse**

Module DNA toolbox, kraak de code · LU1 · rooster DNA\_208 · Biologie en Medisch Laboratoriumonderzoek, Avans Breda

*Laatst bijgewerkt: 21 december 2026 — afbeeldingen, kleuren en kaders toegevoegd; eerder op 5 december 2026 — alle 13 lessen met slides (1 t/m 9 en 11 t/m 14) plus les 10. Deze ronde verwerkt: de toetsmededeling van 27 november (DNA technologie I kans 1 gaat over les 2 t/m 5), de verplichte ethiekpresentatie in les 10, het gastcollege bio-informatica, de periode-2-versies van de slides van les 4, 5 en 7, de extra constructieopdracht van week 3 bij les 5, en per les een lijstje veelgemaakte fouten.*

Dit document groeit mee met de module. Elke week komt de nieuwe les er onderaan bij, met dezelfde opbouw: kernbegrippen, uitgewerkte theorie, rekenvoorbeelden, de voorbereidingsvragen en de bronnen van die les. Het lesoverzicht hieronder houdt bij wat al verwerkt is.

> [!TIP] Zo lees je dit verslag
> Kleur is nooit de enige aanwijzing; de betekenis staat er altijd ook in tekst bij. Klik op een afbeelding om haar groter te openen.
>
> | Kleur | Betekenis |
> |---|---|
> | {groen:groen} | uitkomst van een berekening, of wat klopt of goed is |
> | {rood:rood} | fout, gevaar, of een verandering (mutatie, stopcodon) |
> | {blauw:blauw} en {paars:paars} | twee dingen die je uit elkaar moet houden, zoals forward en reverse primer |
> | {oranje:oranje} | grenswaarde, richtwaarde of regel om te onthouden, of een knipplaats |
> | {grijs:grijs} | kleurloos, neutraal of een tussenstuk |

## **Lesoverzicht**

|  |  |  |  |
| :-: | :-: | :-: | :-: |
| \*\*Les\*\* | \*\*Onderwerp\*\* | \*\*Toetsonderdeel\*\* | \*\*Verwerkt\*\* |
| 1 | Voorkennis DNA | Basiskennis, niet apart getoetst | Ja — 5 dec 2026 |
| 2 | Plasmiden | Toets deel 1 | Ja — 12 nov 2026 |
| 3 | PCR en primer design | Toets deel 1 | Ja — 12 nov 2026 |
| 4 | Kloneringsstrategieën I | Toets deel 1 | Ja — 5 dec 2026 |
| 5 | Kloneringsstrategieën II | Toets deel 1 | Ja — 5 dec 2026 |
| 6 | Sanger-sequencing | Toets deel 2 | Ja — 12 nov 2026 |
| 7 | Hybridisatie | Toets deel 2 | Ja — 5 dec 2026 |
| 8 | Real-time PCR | Toets deel 2 | Ja — 12 nov 2026 |
| 9 | NGS-sequencing | Toets deel 2 | Ja — 12 nov 2026 |
| 10 | Ethiek (eigen presentatie) | Verplichte presentatie | Ja — 5 dec 2026, geen slides |
| 11 | Databases | Eindopdracht | Ja — 12 nov 2026 |
| 12 | BLAST en alignment | Eindopdracht | Ja — 12 nov 2026 |
| 13 | Fylogenie | Eindopdracht | Ja — 12 nov 2026 |
| 14 | HGVS en SNPs | Eindopdracht | Ja — 12 nov 2026 |

## **Les 1 – Voorkennis DNA**

### **Waar de les over gaat**

Deze les legt de basis voor de module. Je doet drie dingen:

1.  **Ophalen** wat je in jaar 1 over DNA leerde. De rest van de module bouwt daarop voort.
2.  **Overzicht krijgen** van leeruitkomst 1 (LU1): welke lessen er zijn en hoe je getoetst wordt.
3.  **Nadenken over ethiek**: wat mag je doen met technieken die DNA veranderen?

De stof van Les 1 geldt als **basiskennis**. Er komt geen apart toetsonderdeel over, maar je hebt haar in elke volgende les nodig. De les duurt anders dan de rest: alle andere lessen zijn blokken van 2,5 uur.

### **Voorkennis uit jaar 1 in het kort**

Kun je deze tabel uitleggen zonder te spieken, dan ben je klaar voor Les 2.

| Begrip | Wat je moet weten |
| :- | :- |
| Bouwsteen | Een nucleotide is een suiker, een fosfaatgroep en een base |
| Basenparing | A met T (twee waterstofbruggen), G met C (drie). In RNA staat U in plaats van T |
| Richting | De strengen lopen tegengesteld. Je schrijft een sequentie altijd van 5' naar 3' |
| Replicatie | DNA-polymerase bouwt nieuwe nucleotiden aan het 3'-uiteinde. Het heeft een primer nodig om te beginnen |
| Transcriptie | RNA-polymerase leest DNA af en maakt RNA |
| Splicing | In eukaryoten gaan de introns uit het pre-mRNA. De exons blijven over |
| Translatie | Een ribosoom leest mRNA per drie basen, dus per codon |

> [!VOORBEELD] Van eiwitlengte naar DNA-lengte
> Een eiwit telt 150 aminozuren. Hoe lang is het coderende stuk DNA?
>
> 1.  Elk aminozuur kost één codon van drie basen: 150 × 3 = 450.
> 2.  Het stopcodon levert geen aminozuur op, maar hoort er wel bij: 450 + 3 = {oranje:453 bp}.
>
> Controle: 453 / 3 = 151 codons, dus 150 aminozuren en één stop.

### **Opzet van LU1**

LU1 heet voluit **DNA technologie en analyse** en telt **14 bijeenkomsten in week 1 tot en met 9**. Theorie en praktijk sluiten op elkaar aan. Je bereidt elke les voor met video's en opdrachten, en voor elke casustoets is er een formatieve oefentoets.

In jaar 1 leerde je hoe DNA werkt. Nu leer je ermee **werken**. De module loopt van maken naar meten naar vergelijken:

| Blok | Vraag | Technieken |
| :- | :- | :- |
| Les 2 tot en met 5 | Hoe krijg ik een gen in een plasmide? | PCR, primerontwerp en klonering |
| Les 6 tot en met 9 | Hoe lees of meet ik DNA? | Sanger, hybridisatie, real-time PCR en NGS |
| Les 10 | Moet alles wat kan? | Presentatie over ethiek |
| Les 11 tot en met 14 | Wat vertelt een sequentie me? | Databases, BLAST, fylogenie en SNP's |

De meeste slides zijn in het Engels, omdat de literatuur dat ook is. De lessen en de twee Remindo-toetsen zijn in het Nederlands.

#### **Officiële leeruitkomst**

De student beheerst gevorderde principes in (populatie)genetica, biotechnologie, moleculaire biologie en basiskennis van bio-informatica dusdanig dat deze toegepast kan worden in complexe moleculair genetische experimenten.

### **Toetsing**

LU1 heeft drie onderdelen. Je maakt ze alle drie individueel.

| Onderdeel | Wanneer | Stof | Beoordeling |
| :- | :- | :- | :- |
| Remindo DNA technologie I | Week 4 | Les 2 tot en met 5 | Cijfer |
| Remindo DNA technologie II | Week 7 | Les 6 tot en met 9 | Cijfer |
| Eindopdracht bio-informatica | Na de lessen 11 tot en met 14 | Les 11 tot en met 14 | NVD of VLD |

De toetsen hebben open en gesloten vragen, in het Nederlands. Alle herkansingen zijn in **week 10**.

> [!KERN] Wanneer heb je LU1 gehaald?
> Het gemiddelde van de twee toetsen is {oranje:**minimaal 5,5**} én de eindopdracht is een {groen:**VLD**}.

> [!VOORBEELD] Rekenen met het gemiddelde
> Je haalt een 4,8 voor de eerste toets. Wat heb je voor de tweede nodig? Samen moeten ze 2 × 5,5 = 11 zijn, dus 11 − 4,8 = {oranje:6,2}.

#### **Wat de eerste toets dekt, en hoe de oefentoets werkt**

Dit komt uit de mededeling van het docententeam van 27 november 2026. Die gaat boven oudere overzichten.

  - **Kans 1 van DNA technologie I gaat over les 2 tot en met les 5.** De toets was op vrijdagmiddag 4 december 2026
  - Je hebt {oranje:**100 minuten**}, van begin tot eind. Voor de oefentoets in Remindo geldt dezelfde tijd
  - De oefentoets **kijk je zelf na** en je mag hem **vijf keer** maken. Hij stond open van 29 november 12:00 uur tot 4 december 9:00 uur

> [!TIP] Zo loopt je oefentoets niet vast
> Vul elk vakje in, desnoods met een streepje. Lege vakjes geven fouten bij het nakijken, en soms kun je dan geen nieuwe poging doen. Laat de toets ook niet open staan terwijl je laptop in stand-by gaat.

### **Welke les bij welk toetsonderdeel hoort**

| Les | Onderwerp | Waar het om draait | Hoort bij |
| :- | :- | :- | :- |
| 2 | Plasmiden | Onderdelen, vermeerdering en uitzonderingen | Toets 1 |
| 3 | PCR en primer design | Eigenschappen van primers en een ontwerpworkshop | Toets 1 |
| 4 | Kloneringsstrategieën I | Casussen met plasmidefeatures en klassiek kloneren | Toets 1 |
| 5 | Kloneringsstrategieën II | TOPO TA, Gibson assembly, In-Fusion en Gateway | Toets 1 |
| 6 | DNA-sequencing | Het principe, met de nadruk op Sanger | Toets 2 |
| 7 | Hybridisatie | Principe, probesynthese en toepassingen | Toets 2 |
| 8 | Real-time PCR | Probes, SYBR Green, efficiëntie en capaciteit | Toets 2 |
| 9 | Next Generation Sequencing | Illumina, Ion Torrent, Oxford Nanopore en PacBio | Toets 2 |
| 10 | Ethiek | Presentatie in een groepje | Verplichte deelname |
| 11 | Databases | NCBI en Ensembl gebruiken | Eindopdracht |
| 12 | BLAST en alignment | Sequenties zoeken en vergelijken | Eindopdracht |
| 13 | Fylogenie | Principes van fylogenetica | Eindopdracht |
| 14 | SNP's | Databases gebruiken om SNP's te analyseren | Eindopdracht |

> [!LET OP]
> Bij alle onderdelen van les 10 tot en met 14 is **deelname verplicht**.

### **Ethiek: normen, waarden en moraal**

In het lab is de vraag meestal: lukt het? In de ethiek is de vraag: is het goed om dit te doen? Om daar scherp over te praten heb je vijf begrippen nodig.

| Begrip | Betekenis | Voorbeeld |
| :- | :- | :- |
| {paars:**Waarde**} | Iets wat mensen belangrijk vinden en daarom nastreven | Privacy |
| {blauw:**Norm**} | Een regel voor hoe je handelt | Je deelt iemands DNA-gegevens niet zonder toestemming |
| **Wet** | Een norm die het bestuur van een land afdwingt | De privacywet AVG |
| **Moraal** | Alle opvattingen van een persoon, groep of samenleving over goed en kwaad, gevormd door normen en waarden | Wat jouw omgeving vindt van klonen |
| **Ethiek** | De tak van de filosofie die kritisch nadenkt over juist handelen, ook wel moraalfilosofie | Onderzoeken of een DNA-databank te verdedigen is |

De moraal hoort vaak bij een levensbeschouwing. Ze verschilt dus per groep en verandert met de tijd.

> [!TIP] Norm of waarde?
> Kun je er "je moet" of "je mag niet" voor zetten, dan is het een {blauw:norm}. Is het een zelfstandig naamwoord dat je nastreeft, zoals veiligheid of eerlijkheid, dan is het een {paars:waarde}. Vraag bij elke norm: welke waarde beschermt deze regel?

> [!KERN] Mogelijkheid en wenselijkheid
> Dat iets technisch **kan**, betekent niet dat het ook **moet**. Mogelijkheid is een feitelijke vraag, die je met een experiment beantwoordt. Wenselijkheid is een waardevraag, die je met argumenten beantwoordt.

### **DNA-modificatie: drie voorbeelden uit de les**

DNA veranderen doe je met een doel. Deze drie voorbeelden verschillen in wat er verandert, en ook in wie het risico draagt.

![Drie panelen: stier Herman met een menselijk gen, een mug met een zelfbeperkend en een fluorescent gen, en een bacterie met een plasmide die insuline maakt.](img/figuren/dna-les01-dna-modificatie.svg =960x328)
*Drie organismen met veranderd DNA. Eigen figuur.*

  - **Stier Herman** droeg een stuk menselijk DNA. Het idee was dat zijn dochters humaan lactoferrine in hun melk zouden maken, voor babymelk. In theorie een succes, in de praktijk niet
  - **Aedes aegypti** is een mug die onder meer dengue, zika en chikungunya verspreidt. Aangepaste muggen moeten de populatie kleiner maken. Het **zelfbeperkende gen** zorgt dat vrouwelijke nakomelingen niet volwassen worden. Het **fluorescente markergen** licht op onder speciaal rood licht, zodat onderzoekers de aangepaste muggen in het veld herkennen
  - **Insuline** wordt gemaakt door Saccharomyces cerevisiae (gist) of Escherichia coli

> [!VRAAG] Waarom richt het zelfbeperkende gen zich op vrouwtjes?
> Bedenk welke muggen steken.
>
> [ANTWOORD]
>
> Alleen vrouwtjes steken en brengen het virus over. Sterven zij voordat ze volwassen zijn, dan zijn er minder stekende muggen én minder nakomelingen. Mannetjes overleven en geven het gen door.

> [!NUT] Dezelfde techniek, een andere afweging
> Insulinebacteriën blijven in een gesloten tank. Muggen laat je vrij in de natuur en kun je niet terughalen. Zulke verschillen kun je gebruiken in je ethiekpresentatie.

### **Gentherapie bij spinale musculaire atrofie (SMA)**

Dit voorbeeld zet twee manieren naast elkaar om één ziekte te behandelen.

#### **Wat er misgaat**

Alfa-motorneuronen geven signalen door van het ruggenmerg naar de skeletspieren. Ze hebben het **SMN-eiwit** (survival motor neuron) nodig om te overleven. Bij SMA is het **SMN1-gen** in beide kopieën defect of afwezig. De motorneuronen gaan verloren, en dat geeft problemen met bewegen, ademen en eten. Bij type I, een zeer ernstige vorm, is de mediane overleving zonder behandeling volgens de les 7 maanden.

Je hebt ook een reservegen: **SMN2**. Dat lijkt sterk op SMN1, maar bij de splicing valt exon 7 er meestal uit. Daardoor levert het maar weinig werkend eiwit.

![Vier panelen: gezond met veel SMN-eiwit uit SMN1, SMA met alleen wat eiwit uit SMN2, Zolgensma dat via AAV9 een SMN1-kopie brengt, en Spinraza dat exon 7 in SMN2-mRNA behoudt.](img/figuren/dna-les01-sma.svg =642x650)
*SMA en twee behandelingen. Eigen figuur.*

#### **Twee behandelingen naast elkaar**

|  | {blauw:**Zolgensma**} | {paars:**Spinraza**} |
| :- | :- | :- |
| Wat is het? | Een AAV9-vector met een werkende SMN-kopie | Een synthetisch antisense-oligonucleotide |
| Grijpt aan op | De cel krijgt een extra gen | Het pre-mRNA van SMN2 |
| Effect | Vervangt de functie van SMN1 | Exon 7 blijft behouden, dus meer werkend eiwit |
| Toediening | Eenmalig | Herhaald, in de onderhoudsfase elke vier maanden |

Spinraza werkt doordat het op het pre-mRNA gaat zitten op de plek waar een remmend eiwit bindt. Dat eiwit kan de splicing dan niet meer verstoren. SMN2 vult zo het ontbrekende SMN1 deels aan.

> [!KERN] Het verschil
> Zolgensma {blauw:**vervangt het ontbrekende gen**}, Spinraza {paars:**verbetert de splicing van een reservegen**}.

> [!LET OP] Twee dingen die je makkelijk verwisselt
> **SMN1 en SMN2 zijn genen, SMN is het eiwit.** En de slides noemen Zolgensma een adenovirus, maar het is een **adeno-geassocieerd virus** (AAV9). Dat is een andere virusfamilie. De vector kan zich niet vermenigvuldigen.

> [!VRAAG] Kan een behandelde patiënt SMA nog doorgeven?
> Denk aan welke cellen behandeld worden.
>
> [ANTWOORD]
>
> Ja. Dit is **somatische** therapie: ze werkt in lichaamscellen, niet in eicellen of zaadcellen. De patiënt kan het defecte SMN1 dus nog steeds doorgeven. Alleen een ingreep in de kiembaan (germline) verandert wat je doorgeeft, en juist daarover gaat veel van het ethische debat.

### **De ethiekpresentatie (Les 10)**

Je presenteert met een groepje van 3 of 4 studenten één onderwerp, in **les 10**. In het rooster heet die bijeenkomst presentatie ethiek. De opdracht is **verplicht** voor alle studenten van LU1.

**Zo werkt de indeling:**

1.  Vorm zelf een groepje
2.  Lever voor de deadline een top 3 van onderwerpen in, met motivatie. Dat kan via het formulier bij les 10 of per mail aan het docententeam
3.  Bekijk de indeling, die onder les 10 verschijnt. Per docent komt elk onderwerp maar één keer voor

Geef je niets door, dan kiest het docententeam een onderwerp en groepje voor je.

**De acht onderwerpen:**

1.  Genetische modificatie
2.  Bio-robots en cyborgdieren
3.  DNA-profiling, databank en genetisch paspoort
4.  Biohacking of do-it-yourself biology
5.  Reproductief kloneren
6.  Kloneren en xenotransplantatie
7.  Voorspellen van genetische ziekten en exoom-sequencing
8.  Pre-implantatiediagnostiek en eugenetica

**Wat erin moet:**

  - Een goede uitleg van de techniek: wat kan het, wordt het al gebruikt en hoe?
  - Een heldere opbouw: eerst feiten, dan voor- en nadelen, dan je eigen mening
  - De wet- en regelgeving: bestaat die, ben je het ermee eens, en zo niet, wat is er nodig?

#### **Hoe je zo'n presentatie opbouwt**

Een goede presentatie is meer dan een rij voor- en nadelen. Deze volgorde helpt:

1.  Leg de techniek kort uit. Dat is de aanloop, niet het doel
2.  Stel **één scherpe vraag over wenselijkheid**
3.  Benoem de belanghebbenden: wie wint, wie draagt het risico, wie beslist?
4.  Orden de argumenten en noem bij elk de waarde eronder: veiligheid, privacy, rechtvaardigheid of autonomie
5.  Neem een standpunt in en zeg wanneer je van mening zou veranderen

> [!VOORBEELD] Van onderwerp naar standpunt
> **Onderwerp:** DNA-databank.
> **Vraag:** mag de politie een forensische databank gebruiken om familieleden van een gezochte persoon op te sporen?
> **Belanghebbenden:** slachtoffers, de samenleving, en familieleden die zelf niets deden.
> **Waarden:** veiligheid tegenover privacy.
> **Standpunt:** ja, maar alleen bij zware misdrijven en na toestemming van een rechter.

> [!LET OP]
> Som je alleen risico's op, dan blijf je hangen bij de vraag of iets kan. Maak de stap naar de vraag of je het moet willen.

### **Veelgemaakte fouten in Les 1**

  - Normen en waarden als synoniemen gebruiken. Een {blauw:norm} is een gedragsregel, een {paars:waarde} het achterliggende goed
  - "Het kan" gebruiken als argument voor "het mag", dus mogelijkheid en wenselijkheid door elkaar halen
  - SMN1, SMN2 en SMN door elkaar gebruiken. De eerste twee zijn genen, de derde is het eiwit
  - Zolgensma een adenovirustherapie noemen. Het is een AAV9-vector, een andere virusfamilie
  - Denken dat een somatische gentherapie het herhalingsrisico in de familie verlaagt. Dat doet alleen een ingreep in de germline
  - Het stopcodon vergeten bij het omrekenen van aminozuren naar nucleotiden

### **Toets jezelf**

1.  Leg het verschil uit tussen normen, waarden en wetten, met van elk een voorbeeld uit de biotechnologie.
2.  Wat is het verschil tussen mogelijkheid en wenselijkheid? Werk dat uit voor CRISPR/Cas9 bij menselijke embryo's.
3.  Noem de twee behandelingen voor SMA en leg uit waar elk op aangrijpt.
4.  Waarom is SMN2 geen volledige vervanger van SMN1?
5.  Welke twee genen zitten in de aangepaste Aedes aegypti, en wat doet elk gen?
6.  Welke lessen horen bij toets 1, welke bij toets 2 en welke bij de eindopdracht?
7.  Wat moet je halen voor de twee toetsen en voor de eindopdracht?
8.  Een eiwit telt 210 aminozuren. Hoe lang is het coderende DNA, met stopcodon?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Een waarde is iets wat je nastreeft (veiligheid). Een norm is de gedragsregel erbij (laat geen aangepaste bacteriën vrij). Een wet is een norm die de overheid afdwingt (de ggo-regels).
> 2.  Mogelijkheid: kan CRISPR een embryo gericht aanpassen, en hoe vaak gaat het mis? Wenselijkheid: mogen we erfelijke veranderingen doorgeven aan mensen die daar niet over konden beslissen?
> 3.  Zolgensma brengt met AAV9 een werkende genkopie in de cel. Spinraza bindt het pre-mRNA van SMN2 en houdt exon 7 erin.
> 4.  Bij SMN2 valt exon 7 meestal weg tijdens de splicing, dus er ontstaat weinig werkend SMN-eiwit.
> 5.  Een zelfbeperkend gen, waardoor vrouwelijke nakomelingen niet volwassen worden, en een fluorescent markergen om de muggen te herkennen.
> 6.  Toets 1: les 2 tot en met 5. Toets 2: les 6 tot en met 9. Eindopdracht: les 11 tot en met 14.
> 7.  Gemiddeld minimaal 5,5 voor de toetsen, en een VLD voor de eindopdracht.
> 8.  210 × 3 + 3 = 633 bp.

### **Bronnen bij Les 1**

**Primaire bron:** Les\_1\_Voorkennis\_DNA\_2627\_periode\_1.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, module DNA toolbox kraak de code, LU1 Les 1.

**Bronnen die op de slides worden aangehaald:** Boom Management, Ethiek, wat is dat; CDC over genetisch gemodificeerde muggen; PNAS 116(48):23866 over gentherapie bij SMA; Spierfonds, het verhaal van Mees; The Economist, augustus 2015 en 26 november 2018 over morele dilemma's in de life sciences.

> [!LET OP]
> Op één slide staat dat je de ethiekpresentatie in les 14 geeft. Dat is achterhaald: het lesoverzicht en de latere mededelingen houden les 10 aan.

## **Les 2 – Plasmiden**

### **Waar de les over gaat**

Stel: je wilt dat een bacterie het eiwit leptine voor je maakt. Dan moet het leptinegen die bacterie in, en daar heb je een vervoermiddel voor nodig. Dat vervoermiddel is een **plasmide**. Deze les gaat over de vragen die je dan achter elkaar moet beantwoorden:

1.  **Wat is een plasmide** en welke stappen zet je van gen tot eiwit?
2.  **Welke onderdelen** moet het plasmide hebben? Denk aan ori, MCS, selectiemarker, promotor, terminator, RBS en IRES.
3.  **Welk type plasmide** past bij je doel: kloneren of tot expressie brengen, in één gastheer of in twee?
4.  **Welk stuk DNA** bouw je in? Hier komen ORF, CDS en leesramen aan bod, en hoe je via RNA en cDNA aan je insert komt.
5.  **Hoe krijg je het plasmide de cel in**, en welke E. coli-stam kies je?
6.  **Hoe controleer je** dat het klopt?

> [!NUT] Waar je dit later voor gebruikt
> Het leesraam komt terug in Les 4. Daar plak je een tag of reporter aan je eiwit, en dat werkt alleen als beide stukken in hetzelfde leesraam liggen.

### **Plasmide 101 en de kloneringsprocedure**

Een **plasmide** is een klein, rond stuk DNA dat los van het chromosoom in een cel ligt en zichzelf laat kopiëren. Bouw je er je eigen DNA in om het een cel in te brengen, dan noem je het plasmide een **vector**.

Er bestaan heel veel plasmiden, en je kunt ze aanpassen. Een aantal onderdelen hebben ze bijna allemaal gemeen. Andere onderdelen zitten er alleen in voor een bepaald doel.

Welk plasmide en welke kloneringstechniek je kiest, hangt af van je onderzoeksvraag en experimentele opzet, en van snelheid, kosten, moeilijkheidsgraad, efficiëntie en het aantal inserts.

#### **De stappen van een kloneringsprocedure**

Dit is het antwoord op voorbereidingsvraag VB2.2 en tegelijk het skelet van de hele module.

![Zes stappen van klonering: RNA naar cDNA, PCR van de insert, knippen, plakken met ligase, in de bacterie brengen en controleren op gel en met sequencing.](img/figuren/dna-les02-kloneringsroute.svg =984x652)
*De route van klonering in zes stappen. Eigen figuur.*

In de praktijk komen er een paar keuzes en controles bij. De volledige lijst telt elf stappen:

1.  **Plasmide bestuderen** — welk plasmide wil ik gebruiken en wat kan ik ermee?
2.  **Insert bepalen** — afhankelijk van wat er tot expressie moet komen: hoe lang moet het zijn en welke features moeten aan- of afwezig zijn?
3.  **RNA-isolatie en cDNA-synthese** — nodig voor het kloneren van een CDS of een transcript met UTR's
4.  **PCR** van het stukje gen dat tot expressie moet worden gebracht
5.  **Digestie** van het plasmide en/of de insert
6.  **Ligatie** van de insert in het plasmide
7.  **Transformatie** naar E. coli
8.  **Kolonies checken** na transformatie, met colony-PCR of digestie
9.  **Sequencing van de insert**, omdat die met PCR verkregen is
10. Moet het naar een andere vector, dan opnieuw digestie, ligatie en transformatie naar de final destination vector
11. **Transfectie of transformatie** naar de juiste cellen

> [!KERN] De route in één zin
> Plasmide kiezen → insert kiezen → insert maken (RNA → cDNA → PCR) → knippen → plakken → in de bacterie → controleren → naar de eindcel.

> [!TIP] Waarom moet je na PCR sequencen?
> Een polymerase maakt soms een fout. Op een gel zie je alleen of de insert de juiste **lengte** heeft. Een verkeerde base zie je pas in de **sequentie**.

### **Plasmidefeatures en hun functie**

![Plasmidekaart van een expressieplasmide met ori, promotor, RBS, insert, terminator en resistentiegen, met bij elk onderdeel de functie.](img/figuren/dna-les02-plasmide-onderdelen.svg =960x440)
*De vaste onderdelen van een expressieplasmide voor een bacterie. Eigen figuur.*

Volg op de kaart eerst de boog van promotor tot terminator. Dat is de **transcriptie-eenheid**: het stuk dat RNA wordt. De ori en het resistentiegen staan daar los van en houden het plasmide in de cel.

De tabel geeft per onderdeel de functie. Dit is de kerntabel van de les en het antwoord op VB2.1.

|  |  |
| :-: | :-: |
| \*\*Feature\*\* | \*\*Functie\*\* |
| Origin of replication (ORI) | DNA-sequentie die replicatie van het plasmide start door replicatie-machinerie-eiwitten aan te trekken. Bepaalt in het algemeen het copy number in de cel |
| Promotor | Sequentie aan het 5'-eind van een gen waaraan RNA-polymerase bindt om transcriptie te starten |
| Terminatorregio | Markeert het einde van een transcriptie-eenheid en zorgt dat de transcriptiemachinerie loslaat |
| Multiple Cloning Site (MCS) | Regio met unieke restrictie-enzymsites om de insert in te bouwen |
| Antibioticaresistentiegen (AbR) | Selectie van bacteriën of gastheercellen die het plasmide bevatten, prokaryoot of eukaryoot |
| Selectiemarker | Selectie van cellen met het plasmide. Hoeft geen antibioticum te zijn |
| Insert (gene of interest) | Het gen dat je tot expressie wilt brengen in de gastheercel |
| START- en STOPcodon | START: hier begint het ribosoom met translatie. STOP: hier stopt het |
| RBS of Shine-Dalgarno | Bindingsplaats voor ribosomen om translatie te starten in een prokaryoot |
| IRES (Internal Ribosome Entry Site) | Bindingsplaats voor ribosomen om translatie te starten in een eukaryoot |
| Reporter of tag | Gefuseerd aan de insert, nodig voor visualisatie of pull-down assays |

> [!LET OP] Promotor en RBS zijn niet hetzelfde
> Aan de **promotor** bindt RNA-polymerase, op het DNA. Die start de **transcriptie**. Aan de **RBS** bindt het ribosoom, op het mRNA. Die start de **translatie**. Zonder promotor krijg je geen mRNA. Zonder RBS krijg je in een bacterie wel mRNA, maar nauwelijks eiwit.

De meeste eukaryote mRNA's hebben geen RBS en ook geen IRES nodig: daar bindt het ribosoom aan de cap en schuift het door naar het startcodon. Een IRES laat het ribosoom midden op het mRNA beginnen. Meer hierover staat in Les 4.

#### **Waarom een selectiemarker onmisbaar is**

De meeste bacteriën nemen tijdens transformatie geen plasmide op. Je moet de weinige die het wel deden dus kunnen terugvinden. Daarvoor doe je een antibioticum in het medium: alleen cellen met het resistentiegen op het plasmide groeien door.

![Drie stappen: na transformatie heeft een van de vier bacteriën een plasmide, op antibioticum overleeft alleen die cel, en daaruit groeien losse kolonies.](img/figuren/dna-les02-selectie.svg =984x328)
*Selectie met een antibioticum. Eigen figuur.*

Zonder selectiemarker groeit alles door elkaar heen en vind je jouw bacterie niet terug.

> [!LET OP] Wat een kolonie wel en niet bewijst
> Een kolonie bewijst dat de cel een plasmide met het **resistentiegen** heeft. Ze bewijst niet dat je insert erin zit, en ook niet dat je eiwit gemaakt wordt. Een leeg, weer dichtgeplakt plasmide geeft net zo goed een kolonie. Daarom volgt altijd nog een controle.

Antibiotica werken op twee manieren:

  - **bactericide**: het middel doodt de bacterie
  - **bacteriostatisch**: het middel remt groei en celdeling, maar doodt niet direct

Sommige middelen werken ook in andere celtypen. Die kun je dan ook buiten bacteriën als selectiemarker gebruiken.

### **Promotors**

De promotor is de plek waar RNA-polymerase begint. In een plasmide zit hij vlak voor de multiple cloning site, zodat alles wat je daar inbouwt achter de promotor ligt. Onthoud drie dingen:

1.  **De promotor moet bij het organisme passen.** Een bacteriële promotor werkt niet in een eukaryote cel.
2.  **Promotorsterkte bepaalt de transcriptie-initiatiesnelheid.** Een sterke promotor levert meer mRNA op.
3.  **Constitutief of induceerbaar.** Sommige promotors staan altijd aan, andere zet je aan of uit door een substraat toe te voegen.

|  |  |  |
| :-: | :-: | :-: |
| \*\*Type\*\* | \*\*Voordeel\*\* | \*\*Nadeel\*\* |
| Constitutief: altijd aan | Expressie in alle weefsels, ongeacht omgeving of ontwikkeling | Het eiwit kan giftig zijn voor het organisme. Sommige promotors raken na verloop van tijd uitgeschakeld, zoals de CMV-promotor door methylering. Hogere organismen kunnen zich aanpassen en zo het effect compenseren |
| Induceerbaar: aan te zetten | Minder bijwerkingen en off-target-effecten. Je regelt zelf wanneer en hoe sterk het gen aanstaat | De promotor kan lekken (leakiness): ook zonder inducer ontstaat dan wat eiwit |

> [!VOORBEELD] Een giftig eiwit maken
> Je wilt een eiwit maken dat slecht is voor E. coli. Met een constitutieve promotor groeien de cellen vanaf het begin slecht. Met een induceerbare promotor laat je ze eerst rustig doorgroeien. Pas als er genoeg cellen zijn, voeg je de inducer toe.

#### **Positief versus negatief induceerbaar**

Bij allebei staat het gen zonder inducer uit, en zet de inducer het aan. Het verschil zit in het eiwit dat de promotor regelt: een **repressor** die in de weg zit, of een **activator** die nog ontbreekt.

![Vier panelen: bij negatieve inductie blokkeert een repressor het gen tot de inducer hem losmaakt, bij positieve inductie helpt een activator pas met inducer.](img/figuren/dna-les02-inductie.svg =642x630)
*Negatieve inductie boven, positieve inductie onder. Links zonder inducer, rechts met. Eigen figuur.*

| Stap | Negatief induceerbaar | Positief induceerbaar |
| :- | :- | :- |
| Zonder inducer | De repressor zit op de promotor en blokkeert de transcriptie | De activator kan niet aan de promotor binden, dus er gebeurt niets |
| Inducer erbij | Bindt aan de **repressor** | Bindt aan de **activator** |
| Gevolg | De repressor laat los | De activator bindt nu wel |
| Uitkomst | {groen:transcriptie start} | {groen:transcriptie start} |

> [!TIP] Ezelsbruggetje
> Bij negatief haal je een rem weg, bij positief zet je een gaspedaal erop.

#### **Voorbeelden uit de slides**

|  |  |  |
| :-: | :-: | :-: |
| \*\*Systeem\*\* | \*\*Type\*\* | \*\*Werking\*\* |
| Lac-operon, prokaryoot | Negatief induceerbaar | De lac-repressor blokkeert transcriptie. Lactose of IPTG veroorzaakt een conformatieverandering in de repressor, die van lacO afgaat. Veel gebruikt voor bacteriële eiwitzuivering |
| Arabinose-operon, prokaryoot | Op de slide bij negatief induceerbaar; AraC doet allebei | Zonder arabinose bindt AraC aan de O- en I1-sites en blokkeert het de transcriptie. Met arabinose bindt AraC aan I1 en I2 en helpt het de transcriptie juist op gang |
| Tet-On, eukaryoot, zoogdiercel | Positief induceerbaar | Doxycycline-induceerbaar systeem, afgeleid van het bacteriële Tet-operon en aangepast voor eukaryote cellen |

> [!LET OP] AraC is rem én gaspedaal
> De slides zetten het arabinose-operon bij de negatief induceerbare systemen, omdat AraC zonder arabinose blokkeert. Met arabinose werkt hetzelfde eiwit als activator. Beschrijf in een antwoord dus het mechanisme, dan zit je altijd goed.

#### **Toepassing: IPTG en het T7-systeem**

Bij veel expressieplasmiden staat het gen achter een T7-promotor. Het polymerase van E. coli zelf herkent die niet. De stam moet het juiste polymerase dus eerst maken, en dat doet een DE3-stam pas als jij IPTG toevoegt. IPTG lijkt op lactose.

![Drie stappen: IPTG maakt de lac-repressor los, de cel maakt T7-RNA-polymerase, en dat leest het gen achter de T7-promotor op het plasmide af.](img/figuren/dna-les02-t7-systeem.svg =984x328)
*IPTG zet eerst het polymerase aan, en dat polymerase zet jouw gen aan. Eigen figuur.*

> [!LET OP] In het practicum
> Daar gebruik je de stam JM109. Dat is **geen** DE3-stam, en er zit ook geen RBS voor de insert. IPTG levert daar dus geen eiwit op via het T7-systeem.

> [!VRAAG] Denk even na
> Iemand zet een plasmide met een T7-promotor in DH5-alfa en voegt IPTG toe. Er komt geen eiwit. Wat gaat er mis?
>
> [ANTWOORD]
> DH5-alfa is geen DE3-stam en heeft dus geen gen voor T7-RNA-polymerase. IPTG kan dat gen dan ook niet aanzetten. Zonder dat polymerase leest niets de T7-promotor af.

### **Plasmidetypes**

#### **Narrow host, broad host en shuttle**

Een plasmide moet zich in de gastheer laten kopiëren. Daarvoor bindt een **Rep-eiwit** aan de ori. Het verschil tussen de drie types zit in één vraag: **wie levert dat Rep-eiwit?**

![Drie panelen: narrow host werkt alleen met Rep van de gastheer, broad host maakt zelf Rep en werkt in veel bacteriën, een shuttle-vector heeft twee ori’s.](img/figuren/dna-les02-gastheerbereik.svg =960x328)
*Waar een plasmide zich kan laten kopiëren. Eigen figuur.*

|  |  |  |
| :-: | :-: | :-: |
| \*\*Type\*\* | \*\*Ori\*\* | \*\*Gevolg\*\* |
| Narrow host range | Ori is afhankelijk van de replicatiemachinerie, het Rep-eiwit, van de gastheercel | Replicatie kan alleen in gastheren die dat Rep-eiwit leveren |
| Broad host range | Plasmide draagt zijn eigen Rep-gen, dus de ori is niet afhankelijk van de gastheer | Grotendeels gastheeronafhankelijk; gebruikt wel enkele enzymen van de gastheer |
| Shuttle vector | Twee ori's, ori1 en ori2, elk herkend door een Rep-eiwit van een andere gastheer, Rep1 en Rep2 | Hetzelfde plasmide repliceert in twee verschillende gastheren, bijvoorbeeld bacterie en gist, of bacterie en mens |

> [!NUT] Waarom je een shuttle-vector gebruikt
> Je bouwt en vermeerdert het plasmide in E. coli, want dat gaat snel, is goedkoop en is makkelijk te controleren. Daarna breng je hetzelfde plasmide naar de eindgastheer, bijvoorbeeld gist. Het plasmide heeft dan een ori voor elke gastheer nodig, en in elke gastheer een marker waarop je kunt selecteren.

Afkortingen die op de slides staan: AbR is het antibioticaresistentiegen, MCS de multiple cloning site, Ori de origin of replication en Rep de replicatiemachinerie van de gastheer.

#### **Kloneer- versus expressieplasmide**

Een kloneerplasmide is een kopieermachine voor DNA. Een expressieplasmide is een fabriek voor eiwit en heeft daarom meer onderdelen nodig.

|  |  |  |
| :-: | :-: | :-: |
|   | \*\*Kloneerplasmide\*\* | \*\*Expressieplasmide\*\* |
| Doel | DNA-fragmenten kloneren in een gastheer om er veel kopieën van te maken voor verdere analyse | Eiwit produceren vanuit het ingebouwde gen |
| Grootte | Klein, geoptimaliseerd voor de eerste kloneringsstap | Groter, meer features |
| Copy number | Vaak high copy | Varieert |
| Vereist extra | — | Promotorsequentie, transcriptieterminator, CDS van het gen, repressor om expressie te regelen, RBS of Shine-Dalgarno zodat ribosomen translatie kunnen starten |
| Vaak aanwezig | — | Tags zoals Myc, HA en Flag, en reporters zoals GFP en GUS, voor zuivering en detectie |
| Beperking | Werkt vaak alleen in bacteriën door de beperkte features | — |

Expressieplasmiden voor eukaryoten hebben vergelijkbare elementen. De slides noemen daar IRES waar een prokaryoot plasmide een RBS heeft.

#### **Overige plasmidetypes**

  - **Gene knockdown plasmiden** — verlagen de expressie van een endogeen gen; hebben promotors die korte RNA's tot expressie brengen die op dat endogene gen gericht zijn
  - **Genome engineering plasmiden** — om genomen te targeten en te bewerken, bijvoorbeeld met CRISPR
  - **Reporterplasmiden** — om de functie van promotors of enhancers te bestuderen; bevatten een reportergen zoals GFP dat makkelijk te detecteren is. Voorbeeldvraag die je ermee beantwoordt: in welke weefsels is een promotor actief?
  - **Virale plasmiden** — aangepaste virale genomen, zeer efficiënt, vaak gebruikt voor gentherapie

### **ORF, CDS en leesramen**

#### **Welk stuk DNA bouw je in?**

Dat hangt af van je proef. Je kunt het hele gen inbouwen, dus alles wat RNA wordt, of alleen de **CDS**: het deel dat eiwit wordt. De CDS begint met een startcodon en eindigt met een stopcodon. De stukken mRNA ervoor en erachter heten **UTR** (untranslated region). Die worden wel afgeschreven, maar niet vertaald.

Wil je hoge expressie van een functioneel eiwit, dan heb je minimaal nodig:

  - de volledige CDS, van start- tot stopcodon
  - een geschikte vector met de juiste elementen
  - de insert in frame met een tag of reporter, als je hem getagd wilt hebben; dit wordt uitgewerkt in Les 4

Om die CDS te krijgen isoleer je RNA, maak je er cDNA van en kloneer je dat. **Reverse transcriptase** maakt de vertaalslag: dit enzym leest RNA af en bouwt vanaf een primer DNA.

> [!KERN] Waarom via mRNA, en niet gewoon uit het genoom?
> Eukaryote genen bevatten **introns**. Een bacterie kan die niet verwijderen. In rijp mRNA zijn de introns er al uit, dus cDNA bevat alleen het stuk dat de bacterie kan vertalen.

#### **ORF versus CDS**

**ORF, open reading frame.** DNA dat begint met een startcodon en eindigt met een stopcodon, zonder stopcodons ertussen. Het heeft dus in silico de potentie om voor een eiwit te coderen.

**CDS, coding DNA sequence.** Het deel van de sequentie dat daadwerkelijk voor een eiwit codeert.

> [!KERN] Het verschil
> Alle CDS zijn ORF's, maar niet alle ORF's zijn CDS. Een ORF is een **voorspelling** op papier. Bij een CDS maakt de cel er echt eiwit van.

> [!VOORBEELD] Een ORF die geen CDS is
> Typ een willekeurige sequentie in een programma en je vindt bijna altijd wel een stukje dat met ATG begint en verderop in hetzelfde leesraam stopt. Is er geen promotor in de buurt en maakt geen cel er eiwit van, dan blijft het bij een ORF.

#### **Leesramen bepalen**

Het ribosoom leest in groepjes van drie. Waar je begint met tellen, bepaalt dus welke codons je krijgt. Vanaf base 1, 2 of 3 krijg je drie verschillende leesramen. Vanaf base 4 zit je weer in het eerste.

![De sequentie ATCTATGAAAATGGGTGCTAAC drie keer in drietallen verdeeld; alleen in frame 2 valt ATG precies in een codon.](img/figuren/dna-les02-leesramen.svg =960x300)
*Dezelfde streng in drie leesramen. Alleen in frame 2 is de eerste ATG een codon. Eigen figuur.*

DNA is dubbelstrengs, dus op de andere streng liggen er nog eens drie. In totaal zijn er **zes leesramen**.

Om een CDS te vinden:

1.  Zoek vanaf het eerste nucleotide naar een startcodon, {groen:ATG}, eerst in frame 1, daarna frame 2, daarna frame 3.
2.  De coderende sequentie eindigt met een stopcodon, {rood:TGA, TAA of TAG}, in hetzelfde frame.
3.  Houd er rekening mee dat startcodons ook binnen een CDS in frame kunnen voorkomen; daar coderen ze gewoon voor methionine.

> [!KERN] Rekenregel
> Tel het aantal nucleotiden voor de {groen:ATG} en deel door 3. Een heel getal is frame 1, een rest van een derde is frame 2, een rest van twee derde is frame 3.

#### **Uitgewerkte voorbeelden**

|  |  |  |  |
| :-: | :-: | :-: | :-: |
| \*\*Sequentie\*\* | \*\*Nucleotiden voor {groen:ATG}\*\* | \*\*Berekening\*\* | \*\*Frame\*\* |
| 5'-ATCT {groen:ATG} AAAATGGGTGCTAAC-3' | 4 | 4 / 3 = 1 rest 1 | {oranje:Frame 2} |
| 5'-CTT {groen:ATG} AAAATTGGGTGCCGCTAACTGA-3' | 3 | 3 / 3 = 1 | {oranje:Frame 1} |
| 5'-GTCAC {groen:ATG} CCCATTGCCTAATGCTGACTGA-3' | 5 | 5 / 3 = 1 rest 2 | {oranje:Frame 3} |
| CDS leptine, Photo51 | 57, CDS start op bp 58 | 57 / 3 = 19 | {oranje:Frame 1} |

Stopcodons om te onthouden: {rood:TAA, TAG en TGA}.

> [!LET OP] Valkuil
> Tel het aantal nucleotiden voor de A van {groen:ATG}, niet de positie van de A zelf. Bij leptine start de CDS op bp 58, dus er liggen 57 nucleotiden voor: 57 gedeeld door 3 is 19, een heel getal, dus frame 1.

> [!VRAAG] Zelf doen
> Op welk leesraam ligt de ORF in 5'-CCGATAATGGCTTGA-3'?
>
> [ANTWOORD]
> Voor de {groen:ATG} staat CCGATA, dus 6 nucleotiden. 6 / 3 = 2, een heel getal: frame 1. Controle in drietallen: CCG ATA {groen:ATG} GCT {rood:TGA}. Start en stop liggen in hetzelfde leesraam.

#### **Prokaryote nuance**

In prokaryoten kan een coderende sequentie starten met {groen:ATG}, GTG of TTG. Zo zoek je hem in de praktijk:

1.  Zoek een open stuk tussen twee stopcodons in hetzelfde leesraam dat lang genoeg is voor een eiwit, meestal meer dan 150 basen.
2.  Kies daarbinnen het meest linkse startcodon in frame. Dat geeft de langste voorspelde CDS.
3.  Kijk of er een RBS vlak voor ligt, meestal minder dan 10 nucleotiden voor de start. Dat steunt je keuze. Ligt er juist een RBS **binnen** je CDS, dan begint het eiwit misschien pas daar.
4.  Zoek vergelijkbare sequenties in een geannoteerde database. Dat geeft de doorslag.

### **RNA-isolatie en cDNA**

Voor je CDS heb je mRNA nodig, zonder DNA erbij. Dat krijg je met een organische extractie, bijvoorbeeld met TRIzol.

![Drie stappen van RNA-isolatie: cellen lyseren, na chloroform drie lagen met RNA in de waterfase bovenin, en RNA neerslaan tot een pellet.](img/figuren/dna-les02-trizol.svg =984x328)
*RNA-isolatie met zuur fenol. Eigen figuur.*

#### **Het principe: pH 4,5**

Alles draait om lading. Geladen moleculen blijven in water, ongeladen moleculen gaan naar de organische fase.

| | DNA bij pH 4,5 | RNA bij pH 4,5 |
| :- | :- | :- |
| Fosfaatgroepen | geneutraliseerd door H⁺ | blijven geladen |
| Lading | {grijs:ongeladen} | {rood:negatief} |
| Waar te vinden | interfase en organische fase | {blauw:waterfase, bovenin} |

Zo haal je DNA en RNA uit elkaar zonder een van de twee kapot te maken.

TRIzol bestaat uit zuur, guanidinium en fenol. De roze kleur komt van een kleurstof in het reagens; op de slides is roze het teken dat je met de zure variant werkt. Na de lysis voeg je een stof toe die de fasen scheidt: chloroform, BCP of BAN. Na centrifugeren zie je drie lagen:

1.  **Boven**: de heldere waterfase met vooral RNA. Deze pipetteer je over.
2.  **Midden**: de interfase, een wit laagje met DNA en eiwit.
3.  **Onder**: de organische fase met DNA, eiwitten en vetten.

Daarna sla je het RNA neer met alcohol, was je het met ethanol, laat je het aan de lucht drogen en los je het op in buffer.

> [!LET OP] Blijf van de interfase af
> Zuig liever een beetje waterfase te weinig op dan een beetje interfase te veel. Komt er interfase mee, dan zit er weer DNA in je RNA.

> [!VRAAG] Wat als de pH te hoog is?
> Je pakt per ongeluk fenol met een neutrale pH. Wat zit er dan in je waterfase?
>
> [ANTWOORD]
> RNA en DNA samen. Bij neutrale pH houdt ook het DNA zijn negatieve lading, en dus blijft het in het water.

#### **Functie van elk chemicalie**

Leer deze tabel per stof: wat doet hij, en in welke stap heb je hem nodig?

|  |  |
| :-: | :-: |
| \*\*Chemicalie\*\* | \*\*Functie\*\* |
| Fenol, lage pH, roze kleur | Bij deze pH worden de fosfaatgroepen van DNA geneutraliseerd met H⁺, DNA wordt ongeladen en gaat naar de organische fase. RNA heeft een hogere pKa en blijft geladen in de waterfase |
| Guanidinethiocyanaat | Denatureert eiwit door aan de polaire delen van het eiwit te binden |
| Chloroform | Fasescheiding; lost apolair eiwit, vet en celdebris op |
| Isoamylalcohol | Stabiliseert een heldere interfase tussen de organische en de waterfase |
| Isopropanol of ethanol met natriumacetaat | Na⁺ neutraliseert de fosfaatgroepen van het RNA en de alcohol haalt de waterlaag eromheen weg. Daardoor slaat het RNA neer |
| DNase | Knipt DNA weg |
| Proteinase K | Hydrolyseert peptidebindingen tot kleinere peptidefragmenten en inactiveert zo RNases |

### **Plasmideverificatie met restrictie-analyse**

Plasmiden en inserts moeten op meerdere momenten in de kloneringsprocedure gecontroleerd worden met restrictiedigesties en Sanger-sequencing. Pas als een plasmide klopt, kweek je het op in gastheercellen.

![Agarosegel onder UV-licht met meerdere banen DNA-banden naast een marker.](img/toets/dna-kraak-de-code/agarosegel.jpg =533x400)
*Een agarosegel onder UV-licht met DNA-banden naast een marker. Foto: Mnolf, CC BY-SA 3.0, Wikimedia Commons.*

#### **De drie banden van een ongeknipt plasmide**

Laad je een plasmide zonder het te knippen, dan zie je meestal **drie banden**. Het gaat om hetzelfde DNA met dezelfde lengte, maar in drie vormen. De vorm bepaalt hoe makkelijk het door de gel komt.

![Drie vormen van een plasmide met hun plek op de gel: nicked bovenaan, lineair in het midden en supercoiled onderaan.](img/figuren/dna-les02-drie-vormen.svg =960x328)
*Drie vormen, drie banden. Eigen figuur.*

> [!LET OP] Drie banden is geen vervuiling
> Drie banden bij ongeknipt plasmide is normaal. En lees de grootte alleen af bij **lineair** DNA: de marker bestaat uit lineaire stukken. Supercoiled plasmide lijkt daardoor kleiner dan het is.

Knip je één keer, dan wordt elk plasmide lineair en zie je één band ter grootte van het hele plasmide.

#### **De rekenregel**

> [!KERN] Fragmenten van een rond plasmide
> Bij **n** knipplaatsen krijg je **n** fragmenten.
>
> - Gewoon fragment = volgende site − vorige site
> - Fragment over het nulpunt = (plasmidegrootte − hoogste site) + laagste site
> - Controle: alle fragmenten samen zijn de plasmidegrootte

#### **Voorbeeld 1: pcDNA3, 5446 bp, NdeI op 484, PstI op 943 en 2328**

![Kaart van pcDNA3 met NdeI op 484 en PstI op 943 en 2328, met ernaast de gel: een band met NdeI, twee met PstI en drie met beide enzymen.](img/figuren/dna-les02-restrictie-pcdna3.svg =960x390)
*Van knipplaatsen op de kaart naar banden op de gel. Eigen figuur.*

|  |  |  |
| :-: | :-: | :-: |
| \*\*Behandeling\*\* | \*\*Aantal banden\*\* | \*\*Groottes\*\* |
| Ongeknipt | 3 | lineair, supercoiled, nicked |
| NdeI | 1 | 5446 bp, lineair |
| PstI | 2 | (5446 − 2328) + 943 = {groen:4061 bp} en 2328 − 943 = {groen:1385 bp} |
| NdeI en PstI | 3 | (5446 − 2328) + 484 = {groen:3602 bp}, 943 − 484 = {groen:459 bp}, 2328 − 943 = {groen:1385 bp} |

#### **Voorbeeld 2: pUC19, 2686 bp, BamHI op 662, ScaI op 1590**

|  |  |  |
| :-: | :-: | :-: |
| \*\*Behandeling\*\* | \*\*Aantal banden\*\* | \*\*Groottes\*\* |
| Ongeknipt | 3 | lineair, supercoiled, nicked |
| BamHI | 1 | 2686 bp, lineair |
| ScaI | 1 | 2686 bp, lineair |
| BamHI en ScaI | 2 | (2686 − 1590) + 662 = {groen:1758 bp} en 1590 − 662 = {groen:928 bp} |

#### **Photo51-oefening met pBluescript KS(-)**

De slides laten een gel zien met deze banen; bepaal zelf welke banden je verwacht.

1.  Plasmide ongeknipt
2.  Plasmide met XbaI
3.  Plasmide met HindIII
4.  Plasmide met XbaI en HindIII
5.  Chromosomaal DNA ongeknipt
6.  Chromosomaal DNA met XbaI en HindIII
7.  Track-it 1kb plus ladder

Chromosomaal, genomisch, DNA geeft één hoge band wanneer het ongeknipt is en een smear na digestie, omdat er heel veel verschillende fragmentgroottes ontstaan. Open het bestand pBluescript KS(-) in Photo51 om dit zelf na te lopen. Op Brightspace staan ook 3xIRS-plasmid.gbk en pBluescript KS(-).dna om te analyseren.

### **Transformatie en gastheerkeuze**

#### **Nomenclatuur: vier termen die door elkaar gehaald worden**

![Vier manieren om DNA in een cel te krijgen: transformatie, conjugatie tussen bacteriën, transductie met een virus en transfectie van een eukaryote cel.](img/figuren/dna-les02-dna-in-de-cel.svg =642x610)
*Vier routes de cel in. Eigen figuur.*

|  |  |
| :-: | :-: |
| \*\*Term\*\* | \*\*Definitie\*\* |
| Transformatie | Opname van genetisch materiaal uit de omgeving door bacteriële cellen |
| Transductie | Vreemd DNA of RNA wordt via een virus of virale vector in bacteriële of eukaryote cellen gebracht |
| Conjugatie | Overdracht van een donorbacterie naar een recipiëntbacterie via direct contact |
| Transfectie | Vreemd DNA wordt bewust in een eukaryote cel gebracht via niet-virale methoden |

> [!TIP] Ezelsbruggetje
> Trans**duc**tie: het virus is de chauffeur (Latijn *ducere*, leiden). **Conjug**atie: twee bacteriën verbinden zich. Trans**fec**tie: eukaryote cel, geen virus.

![Petrischaal met losse witte kolonies E. coli op agar.](img/toets/dna-kraak-de-code/ecoli-kolonies.jpg =533x400)
*Losse kolonies E. coli op een agarplaat. Foto: Gaurav, CC BY 4.0, Wikimedia Commons.*

#### **De twee transformatietechnieken**

DNA is negatief geladen en de buitenkant van een bacterie ook. Die twee stoten elkaar af, en het membraan zit bovendien dicht. Beide technieken lossen dat op.

![Links schermen calciumionen de lading af en opent een hitteschok poriën; rechts opent een elektrisch veld tussen twee elektroden de poriën.](img/figuren/dna-les02-porien.svg =642x308)
*Twee manieren om het membraan even open te krijgen. Eigen figuur.*

**Chemische transformatie.** CaCl₂ neutraliseert de ladingen in het membraan en op het DNA. Een hitteschok genereert in aanwezigheid van CaCl₂ poriën in het bacteriële membraan. Calcium bindt aan het membraan en verandert de doorlaatbaarheid. Ook vouwt het DNA zich op tot een compacte bal, die makkelijker naar binnen gaat.

**Elektroporatie.** Een elektrisch veld genereert poriën in het bacteriële membraan. Het veld verhoogt de membraanpotentiaal, waardoor het membraan tijdelijk doorlaatbaar wordt voor geladen moleculen zoals DNA.

#### **Competent maken**

|  |  |  |
| :-: | :-: | :-: |
| \*\*Stap\*\* | \*\*Elektrocompetent\*\* | \*\*Chemisch competent\*\* |
| 1 | Bacteriën kweken in groeimedium | Bacteriën kweken in groeimedium |
| 2 | Kweek 15 tot 30 minuten op ijs koelen | Kweek 10 minuten op ijs koelen |
| 3 | Centrifugeren in een gekoelde centrifuge | Centrifugeren in een gekoelde centrifuge |
| 4 | Pellet twee keer wassen in koud water, de tweede keer in kleiner volume | Pellet resuspenderen in ijskoud 0,1 M CaCl₂ en 20 minuten op ijs laten staan |
| 5 | Twee keer resuspenderen in 10% glycerol, de tweede keer in kleiner volume | Resuspenderen in CaCl₂-oplossing met 0,1 M CaCl₂ en 15% glycerol |

> [!KERN] Waarom die twee stoffen?
> - **CaCl₂** maakt het membraan doorlaatbaar, zodat DNA naar binnen kan.
> - **Glycerol** beschermt de cellen bij het invriezen: het voorkomt schade aan het membraan.

> [!LET OP] Elektrocompetent = zoutvrij
> Je wast deze cellen met koud water en glycerol om alle zouten kwijt te raken. Zit er nog zout in, dan geleidt het monster te goed en slaat de stroom over. Je hoort dan een knal en de cellen zijn dood.

#### **Keuze van de E. coli-stam**

Niet elke stam is overal goed voor. De eigenschappen van de stam bepalen wat je ermee kunt.

| Doel | Stam | Waarom |
| :- | :- | :- |
| Plasmide vermeerderen | DH5-alfa | Geschikt voor de meeste kloneringsvectoren |
| Eiwit maken achter een T7-promotor | een DE3-stam | Heeft het gen voor T7-RNA-polymerase, aan te zetten met IPTG |
| Het practicum | JM109 | Geen DE3-stam, dus niet voor T7-expressie |

### **Troubleshooting: de cellen brengen het gen niet tot expressie**

Je hebt kolonies, maar geen eiwit. Loop dan deze drie oorzaken langs, in de volgorde van DNA naar eiwit.

1.  **Geen promotor voor elk gen.** Alle genen in het plasmide moeten door een promotor aangedreven worden. Geen promotor betekent geen eiwitexpressie.
2.  **Insert niet in frame.** Wil je een getagd of gefuseerd eiwit maken, dan moet je insert in frame liggen met het fusie-eiwit of de tag. Out-of-frame inserts leveren geen functioneel fusie-eiwit op.
3.  **Verkeerde gastheer.** Je moet het plasmide in een competente gastheer tot expressie brengen. Misschien mist die gastheer iets, zoals T7-polymerase bij een T7-promotor.

Er zijn meer oorzaken mogelijk, zoals een ontbrekende RBS of een fout in de insert. Dit zijn de drie uit de les.

> [!TIP] Zo zoek je de fout
> Meet eerst of er **mRNA** is. Geen mRNA? Kijk naar de promotor en de gastheer. Wel mRNA maar geen eiwit? Kijk naar de RBS, het startcodon en het leesraam.

### **Voorbereidingsvragen VB2.1 tot en met VB2.4**

**VB2.1 — Noem vier genen of DNA-elementen die een plasmide moet bezitten om geschikt te zijn voor genklonering, en leg uit waarom.**

Vier die volstaan: ori voor replicatie in de gastheer, selectiemarker of antibioticaresistentiegen voor het selecteren van cellen met plasmide, MCS met unieke restrictiesites om de insert in te bouwen, en promotor zodat RNA-polymerase transcriptie start. Voor expressie komen daar terminator, RBS of IRES en start- en stopcodon bij. Zie de featuretabel hierboven voor de volledige lijst.

**VB2.2 — Noem zes noodzakelijke stappen van genklonering in de juiste volgorde, met korte beschrijving.**

Zie de elf stappen hierboven. Een antwoord van zes stappen: plasmide en insert kiezen, insert maken via RNA, cDNA en PCR, digestie, ligatie, transformatie, en controle met digestie en sequencing.

**VB2.3 — Een stagiair vraagt wat het verschil is tussen transformatie, conjugatie, transductie en transfectie.**

Zie de nomenclatuurtabel. Kern: transformatie is dat een bacterie DNA opneemt uit de omgeving, conjugatie gaat van bacterie naar bacterie via direct contact, transductie verloopt via een virus of virale vector, en transfectie betreft een eukaryote cel zonder virus.

**VB2.4 — Bespreek de twee meest gebruikte manieren om bacteriën te transformeren en geef aan hoe je de bacteriën competent maakt.**

Chemische transformatie met CaCl₂ en hitteschok, en elektroporatie met een elektrisch veld. Zie de tabel met de protocollen voor elektrocompetent en chemisch competent maken.

#### **Na de les: verwerkingsopdrachten**

|  |  |
| :-: | :-: |
| \*\*Opdracht\*\* | \*\*Wat\*\* |
| Studentpresentatie | Presentatie voorbereiden voor Les 14; lees de eisen waaraan de ethiekpresentatie moet voldoen |
| PowerPoint bestuderen | Bestudeer de PowerPoint van Les 2 en maak de opdrachten nog een keer |
| Assignments | Maak de verwerkingsopdrachten over plasmidefeatures. Je hebt daarvoor twee plasmiden van Brightspace nodig |

De verwerkingsopdrachten staan in LearningApps, in de map Les 2 Plasmiden onder Na de les op Brightspace. De plasmidebestanden om te analyseren zijn 3xIRS-plasmid.gbk en pBluescript KS(-).dna. Open ze in Photo51 en herken de elementen: verschillende promotors, reportergen luciferase, MCS, lac-operon, leesrichtingen en terminatorregio.

### **Veelgemaakte fouten in Les 2**

  - Een plaat met antibioticum zien als bewijs dat het gen tot expressie komt. Die plaat selecteert alleen op het resistentiegen van de vector
  - „Induceerbaar” gelijkstellen aan „met IPTG”. Het gaat om het mechanisme, niet om de stof: lac is negatief induceerbaar, het arabinosesysteem werkt via activator AraC
  - Leesramen op het oog bepalen. Schrijf de codons van drie uit vanaf het gekozen beginpunt
  - Een ORF aannemen zonder stopcodon in hétzelfde leesraam; start en stop moeten in één frame liggen
  - Bij RNA-isolatie de pH vergeten. Op pH 4,5 gaat DNA naar de interfase; bij neutrale pH komt het mee in je RNA
  - Transformatie, transfectie, transductie en conjugatie door elkaar gebruiken
  - Bij een fragmentberekening vergeten dat het fragment over positie 1 heen kan lopen. De som van alle fragmenten moet de plasmidegrootte zijn

### **Toets jezelf**

Beantwoord deze eerst zonder de slides erbij. Wat je niet in eigen woorden kunt uitleggen, gaat terug in de herhaling.

1.  Wat is het verschil tussen een ORF en een CDS? Geef een voorbeeld van een ORF die geen CDS is.
2.  Bereken op welk leesraam deze ORF ligt: 5'-GGACATGAAACCCTGA-3'.
3.  Leg het verschil uit tussen een positief en een negatief induceerbare promotor. Geef van elk een voorbeeld.
4.  Waarom gebruik je een shuttle-plasmide, en wat moet dat plasmide daarvoor bevatten?
5.  Noem het verschil tussen narrow host range en broad host range, uitgedrukt in waar de ori van afhankelijk is.
6.  Een collega laadt ongeknipt plasmide op gel en ziet drie banden. Hij denkt dat zijn prep besmet is. Wat zeg je?
7.  Plasmide van 4200 bp, EcoRI knipt op 300 en 1800, HindIII op 3000. Welke banden zie je bij een dubbele digest?
8.  Waarom moet RNA-isolatie bij lage pH gebeuren? Wat zou er bij hoge pH misgaan?
9.  Wat doet guanidinethiocyanaat en wat doet isoamylalcohol in een RNA-isolatie?
10. Noem het verschil tussen transductie en transfectie.
11. Je hebt chemisch competente cellen gemaakt. Waarvoor dient het CaCl₂ en waarvoor het glycerol?
12. Je plasmide zit in JM109 maar er komt geen eiwit uit. Noem drie mogelijke oorzaken.
13. Waarom heeft een expressieplasmide een RBS nodig en een kloneerplasmide niet per se?
14. Welke vier elementen moet een plasmide minimaal hebben om bruikbaar te zijn voor klonering?

> [!VRAAG] Kijk je antwoorden na
> Klap dit pas open als je alle vragen hebt geprobeerd.
>
> [ANTWOORD]
> 1. Een ORF loopt van start- tot stopcodon en kan in theorie eiwit geven. Een CDS geeft echt eiwit. Voorbeeld: een toevallige ORF in een stuk DNA zonder promotor.
> 2. Voor de ATG staat GGAC, dus 4 nucleotiden. 4 / 3 = 1 rest 1, dus frame 2.
> 3. Negatief: de inducer haalt een repressor weg, zoals IPTG bij het lac-operon. Positief: met de inducer kan een activator binden, zoals doxycycline bij Tet-On.
> 4. Om te bouwen in E. coli en daarna in een andere gastheer te werken. Nodig: een ori voor elke gastheer en in elke gastheer een bruikbare selectiemarker.
> 5. Narrow: de ori heeft het Rep-eiwit van de gastheer nodig. Broad: het plasmide draagt zijn eigen Rep-gen.
> 6. Drie banden is normaal: supercoiled, lineair en nicked.
> 7. Drie fragmenten: 1800 − 300 = 1500 bp, 3000 − 1800 = 1200 bp en (4200 − 3000) + 300 = 1500 bp. De twee van 1500 bp lopen samen. Je ziet dus 2 banden: 1500 bp, extra fel, en 1200 bp.
> 8. Bij lage pH verliest DNA zijn lading en verlaat het de waterfase. Bij hogere pH blijft DNA bij het RNA.
> 9. Guanidinethiocyanaat denatureert eiwit, ook RNases. Isoamylalcohol houdt de interfase helder en stabiel.
> 10. Transductie gaat met een virus, transfectie zonder virus en in een eukaryote cel.
> 11. CaCl₂ maakt het membraan doorlaatbaar, glycerol beschermt de cellen bij het invriezen.
> 12. JM109 heeft geen T7-RNA-polymerase, de insert ligt niet in frame, of er ontbreekt een promotor of RBS.
> 13. Een expressieplasmide moet eiwit opleveren, en daarvoor moet het ribosoom kunnen binden. Een kloneerplasmide hoeft alleen gekopieerd te worden.
> 14. Ori, selectiemarker, MCS en promotor (zie VB2.1).

### **Bronnen bij Les 2**

Alle inhoud van deze samenvatting komt uit de collegeslides. De literatuurverwijzingen hieronder staan op die slides zelf vermeld.

**Primaire bron:** [Les\_2\_Plasmiden\_2627\_periode\_1\_docentenversie.pptx](https://drive.google.com/file/d/1umzsZkF7aTZNoNWv_o1H_NZb1a1FbGRl/view), Avans Hogeschool, Lectoraat Scheidingstechnieken, module DNA toolbox kraak de code, LU1 Les 2. Op Brightspace: cursus BML-B DNA toolbox, kraak de code 2026-27 P2 Breda, module LU1, Week 1, Les 2 Plasmiden.

**Bronnen die op de slides worden aangehaald:**

1.  Addgene Blog, Plasmids 101-serie: [What is a plasmid](https://blog.addgene.org/plasmids-101-what-is-a-plasmid), [antibiotic resistance genes](https://blog.addgene.org/plasmids-101-everything-you-need-to-know-about-antibiotic-resistance-genes), [inducible promoters](https://blog.addgene.org/plasmids-101-inducible-promoters), [transformation, transduction, bacterial conjugation and transfection](https://blog.addgene.org/plasmids-101-transformation-transduction-bacterial-conjugation-and-transfection), [common lab E. coli strains](https://blog.addgene.org/plasmids-101-common-lab-e-coli-strains)
2.  [Plasmid vectors for broad host range, narrow host range and shuttle applications](https://pmc.ncbi.nlm.nih.gov/articles/PMC6302727/), Microbial Biotechnology, 26 september 2018, 12(1):125–147, doi:10.1111/1751-7915.13318, figuur 2a over ori- en Rep-afhankelijkheid
3.  [Promotoroverzicht](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6721553/), Cells, augustus 2019, 8(8):796, doi:10.3390/cells8080796, voor- en nadelen van constitutief versus induceerbaar
4.  Protein Expression and Purification, volume 144, april 2018, pagina 12 tot 18, doi:10.1016/j.pep.2017.11.005, algemene features van een E. coli-expressievector
5.  [What is TRIzol](https://www.zymoresearch.com/pages/what-is-trizol), Zymo Research, werking van zuur-guanidinium-fenolextractie
6.  [GenScript molecular cloning strategy](https://www.genscript.com/molecular-cloning-strategy.html), stappen van een kloneringsprocedure
7.  [Competent cell basics](https://www.thermofisher.com/nl/en/home/life-science/cloning/cloning-learning-center/invitrogen-school-of-molecular-biology/molecular-cloning/transformation/competent-cell-basics.html), Thermo Fisher, transformatietechnieken
8.  [A deep dive into IPTG induction](https://www.goldbio.com/articles/article/a-deep-dive-into-iptg-induction), GoldBio, T7- en DE3-systeem

## **Les 3 – PCR en primer design**

### **Waar de les over gaat**

In Les 2 koos je een plasmide. Nu heb je een insert nodig, en die maak je met **PCR**: je vermeerdert precies het stuk DNA dat je wilt hebben. Welk stuk dat is, bepalen je **primers**. Een slechte primer geeft geen product, of het verkeerde.

Na deze les kun je:

1.  uitleggen hoe PCR werkt en wat elke stof in de mix doet
2.  een forward en reverse primer afleiden uit een sequentie
3.  een primer beoordelen op lengte, Tm, GC-gehalte en structuren
4.  een pipetteerschema invullen en controles op een gel lezen

De les sluit af met de primer design workshop, die je thuis afmaakt.

### **DNA-replicatie in de cel versus PCR**

PCR is het kopiëren van DNA zoals de cel dat doet, maar dan in een buisje en met temperatuur in plaats van enzymen. Eén cyclus heeft drie stappen.

![Drie stappen van een PCR-cyclus: bij ongeveer 95 graden gaan de strengen uit elkaar, bij 52 tot 58 graden hechten de primers, bij 72 graden verlengt Taq ze.](img/figuren/dna-les03-pcr-cyclus.svg =984x308)
*Eén PCR-cyclus. Eigen figuur.*

De tabel zet beide processen naast elkaar. Dit is voorbereidingsvraag VB3.1.

| Vraag | In de cel | Bij PCR |
| :- | :- | :- |
| Wat is nodig om te starten? | Een RNA-primer | Een synthetische DNA-primer (oligo) |
| Wat haalt de strengen uit elkaar? | Helicase | Hitte boven 90 °C |
| Hoe komt de primer op het DNA? | Primase maakt hem ter plekke | De annealingtemperatuur laat hem hechten |
| Wat is het resultaat? | Eén verdubbeld genoom, voor mitose of meiose | Duizenden tot miljarden kopieën van één kort stuk |

> [!VOORBEELD] Hoeveel kopieën krijg je?
> Elke cyclus verdubbelt het aantal kopieën, als alles perfect gaat. Na n cycli heb je dus 2ⁿ kopieën per startmolecuul. Na 30 cycli: 2³⁰ = {oranje:ruim 1 miljard}. In het echt is het minder, omdat de reactie niet elke cyclus volledig verloopt en de primers en dNTP's opraken.

### **De componenten van een PCR-mix**

Elke stof in de mix lost een probleem op. Weet je welk probleem, dan hoef je de tabel niet te stampen. Dit is VB3.2.

| Component | Wat doet het? |
| :- | :- |
| FW-primer | Bindt aan de template-streng en is het startpunt voor de synthese |
| RV-primer | Bindt aan de coderende streng en is het startpunt voor de synthese |
| dNTP's | De bouwstenen die Taq tijdens de extensie inbouwt |
| Taq DNA-polymerase | Het enzym dat de dNTP's inbouwt. Het overleeft de hitte |
| MgCl₂ (Mg²⁺) | Cofactor van Taq. Schermt ook de negatieve lading van het DNA af |
| Tris-HCl | Buffer: houdt de pH goed, zodat Taq kan werken |
| KCl (K⁺) | Schermt de negatieve lading van de DNA-backbone af, zodat de primer beter hecht |
| Tween | Neutraliseert resten SDS, die Taq zouden remmen |

De temperatuurwisselingen regelt een thermocycler.

![Thermocycler met geopend deksel en een 96-wells blok.](img/toets/dna-kraak-de-code/thermocycler.jpg =227x400)
*Een thermocycler wisselt de temperaturen van de PCR automatisch. Foto: GFJ, CC BY-SA 4.0, Wikimedia Commons.*

> [!TIP] Waarom hebben Mg²⁺ en K⁺ met lading te maken?
> Beide DNA-strengen zijn negatief en stoten elkaar af. Positieve ionen zitten ertussen en dempen dat. Daardoor hecht de primer steviger. Mg²⁺ doet nog iets extra's: zonder Mg²⁺ werkt Taq niet.

> [!LET OP]
> De slides zeggen dat Taq nucleotiden inbouwt in de leading strand. Bij PCR bestaat het verschil tussen leading en lagging strand niet: elke streng wordt vanaf zijn eigen primer in één keer doorgemaakt.

### **Wat is een PCR-primer?**

Een primer is een kort, synthetisch stukje enkelstrengs DNA (ssDNA) dat complementair is aan je template. Waar hij hecht, ontstaat een stukje dubbelstrengs DNA met een **vrije 3'-OH-groep**. Die heeft het polymerase nodig, want het kan geen streng uit het niets beginnen.

Je hebt er altijd twee nodig: een **forward** en een **reverse**. Ze hechten elk op een andere streng en wijzen naar elkaar toe. Het stuk ertussen, met de primers zelf erbij, wordt je product.

#### **Primers afleiden in vier stappen**

Een sequentie schrijf je altijd van 5' naar 3'. Houd je daar streng aan, dan gaat deze opgave bijna vanzelf goed.

![Het 38 basen lange voorbeeld in vier stappen: complementaire streng, reverse primer op de bovenste streng, forward primer op de onderste streng, en beide uitgeschreven van 5' naar 3'.](img/figuren/dna-les03-primers-afleiden.svg =960x512)
*Een forward en reverse primer van 10 basen afleiden. Eigen figuur.*

1.  **Schrijf de complementaire streng eronder**, of stel je die voor
2.  **Haal de strengen in gedachten uit elkaar**
3.  **Zet de primers erbij.** De reverse hecht aan de streng die je ziet, de forward aan de streng die je net toevoegde
4.  **Schrijf beide primers van 5' naar 3'**

> [!KERN] De snelle manier
> **Forward** = de eerste basen van de gegeven streng, letterlijk overgenomen.
> **Reverse** = de laatste basen, {oranje:complementair én omgekeerd}.

> [!VOORBEELD] De valkuil stap voor stap
> De laatste tien basen uit de figuur zijn TGGACCATCT.
>
> 1.  Neem het complement: {rood:ACCTGGTAGA}. Dit leest van 3' naar 5', dus je bent er nog niet.
> 2.  Draai het om: 5'-{paars:AGATGGTCCA}-3'. Dit is je reverse primer.
>
> Controle: de eerste base van de reverse primer paart met de **laatste** base van de sequentie. A paart met T, dus dat klopt.

> [!VRAAG] Nu jij (VB3.4)
> Een sequentie begint met 5'-gtacgtagac… en eindigt op …tcgactcgta-3'. Geef beide primers van 10 basen.
>
> [ANTWOORD]
>
> FW: 5'-{groen:gtacgtagac}-3', letterlijk het begin.
> RV: 5'-{paars:tacgagtcga}-3'. Het complement van tcgactcgta is agctgagcat, en omgekeerd wordt dat tacgagtcga.

### **De eisen aan een goede primer**

Alle eisen komen neer op twee vragen. Hecht de primer **op de goede plek**? En hecht hij **niet aan iets anders**, zoals zichzelf?

| Eigenschap | Eis | Waarom |
| :- | :- | :- |
| Lengte | {oranje:18 tot 22 basen}, maximaal 30 | Lang genoeg om uniek te zijn, kort genoeg om vlot te hechten |
| Annealingtemperatuur (Ta) | Liefst {oranje:52 tot 58 °C}, mag 45 tot 65 °C | Te laag wordt aspecifiek |
| Verschil tussen FW en RV | {oranje:Maximaal 5 °C} | Beide moeten in dezelfde stap hechten |
| GC-gehalte | {oranje:Ongeveer 50%}, minimaal 35% en maximaal 65% | Houdt de Tm in het goede gebied |
| GC-clamp | {oranje:Niet meer dan 3} G's of C's in de laatste 5 basen aan het 3'-uiteinde | Wel houvast, geen primer-dimeren |
| Laatste base (3') | Liever geen T | Een T geeft eerder een mismatch |
| ΔG van het 3'-uiteinde | Tussen −5 en −8 of −9 kcal/mol | Niet te stevig, anders start Taq op de verkeerde plek |
| Repeats en runs | Vermijd ATATAT en GGGGG | Polymerase kan verschuiven, en er ontstaan hairpins |

Voor structuren die de primer met zichzelf of de andere primer vormt, gelden deze grenzen. De ΔG mag **niet negatiever** zijn dan:

| Structuur | Aan het 3'-uiteinde | Intern |
| :- | :- | :- |
| Hairpin | −2 kcal/mol | −3 kcal/mol |
| Homodimeer | −5 kcal/mol | −6 kcal/mol |
| Heterodimeer | −5 kcal/mol | −6 kcal/mol |

Aan het 3'-uiteinde is de grens steeds strenger. Daar begint Taq te bouwen, dus daar doet een foute binding de meeste schade.

> [!VOORBEELD] Een primer beoordelen
> Primer: 5'-ATGGCTAGCAAGGAGAAGTC-3'.
>
> 1.  **Lengte:** 20 basen. {groen:Goed}
> 2.  **GC:** 7 G's en 3 C's, samen 10 van de 20 = 50%. {groen:Goed}
> 3.  **Laatste 5 basen:** AAGTC, met één G en één C. {groen:Goed}
> 4.  **Laatste base:** C, geen T. {groen:Goed}
> 5.  **Tm:** 2 × 10 + 4 × 10 = 60 °C, dus Ta = 55 °C. {groen:Goed}
>
> Daarna controleer je in software nog op hairpins en dimeren.

### **Melting temperature versus annealing temperature**

De **melting temperature (Tm)** is een eigenschap van je primer: de temperatuur waarbij 50% aan de template gebonden is en 50% los. De **annealing temperature (Ta)** is een instelling die jij kiest in de thermocycler.

![Curve van het gebonden deel van de primers tegen de temperatuur; bij Tm is de helft gebonden, bij een 5 graden lagere Ta een veel groter deel.](img/figuren/dna-les03-smeltcurve.svg =720x370)
*Bij Ta zitten veel meer primers vast dan bij Tm. Schematische curve, eigen figuur.*

Zet je de machine op de Tm, dan doet de helft van je primers niet mee. Daarom begin je standaard 5 °C lager.

> [!KERN] Vuistregel
> Tm = {oranje:2 × (aantal A + T) + 4 × (aantal G + C)}
> Ta = {oranje:Tm − 5 °C}

G en C tellen dubbel, omdat ze drie waterstofbruggen vormen en steviger binden dan A en T met twee.

| Ta is… | Wat je ziet | Wat je doet |
| :- | :- | :- |
| Te laag | De primer hecht ook op plekken die bijna passen: extra banden | Ta verhogen |
| Te hoog | De primer hecht te weinig: zwakke of geen band | Ta verlagen |

#### **Met zout erbij**

De echte Tm valt vaak lager uit dan de vuistregel zegt. Meer zout in de buffer verhoogt de Tm: de positieve ionen dempen de afstoting tussen de strengen. Deze formule houdt daar rekening mee:

Tm = 81,5 + 16,6 × log\[Na⁺\] + 0,41 × (%GC) − 675 / primerlengte

> [!VOORBEELD] Dezelfde primer, twee formules
> Een primer van 20 basen met 50% GC, bij 0,05 M Na⁺.
>
> **Vuistregel:** 2 × 10 + 4 × 10 = {oranje:60 °C}.
> **Met zout:** 81,5 + 16,6 × (−1,30) + 0,41 × 50 − 675 / 20 = 81,5 − 21,6 + 20,5 − 33,75 = {oranje:46,7 °C}.
>
> Het verschil is ruim 13 °C. Een berekende Tm is dus een startpunt. Test de Ta in het lab, bijvoorbeeld met een temperatuurgradiënt. Vul de Na⁺-concentratie in **mol per liter** in.

#### **Primerlengte en Tm**

Een langere primer en een hoger percentage GC geven allebei een hogere Tm. Welke lengte je kiest, hangt af van je doel:

| Lengte | Gebruik |
| :- | :- |
| Ongeveer 12 basen | Arbitrarily primed PCR, waarbij de primer juist op veel plekken mag hechten |
| 18 tot 22 basen | Specifieke genen aantonen: de standaard |
| 30 tot meer dan 60 basen | Klonering of mutagenese, met extra basen aan het 5'-uiteinde |

Een primer met een te lage Tm dwingt je tot een lage Ta en wordt daardoor minder specifiek. Een primer met een veel te hoge Tm blijft bij een gewone Ta juist zitten op plekken die maar deels passen, en vormt makkelijker structuren met zichzelf.

### **De GC-clamp**

De G's en C's in de **laatste vijf basen** aan het 3'-uiteinde heten samen de GC-clamp. Precies daar begint Taq, dus dat stuk moet goed vastzitten. G en C helpen daarbij: ze vormen drie waterstofbruggen, A en T maar twee.

Te veel is ook niet goed. Bij {oranje:meer dan 3 G's of C's} plakt het 3'-uiteinde ook aan andere primers, en dan krijg je primer-dimeren.

| Laatste 5 basen (5' naar 3') | G + C | Oordeel |
| :- | :- | :- |
| TATAA | 0 | {rood:Te los} |
| ATGAC | 2 | {groen:Goed} |
| GAGCA | 3 | {groen:Goed, dit is de grens} |
| GCGCA | 4 | {rood:Te plakkerig} |

### **Gibbs vrije energie (ΔG)**

ΔG vertelt hoe stevig een binding is. Hecht een primer aan de template, dan komt er energie vrij: ΔG is negatief. Om de binding weer te verbreken, moet je dezelfde hoeveelheid energie erin stoppen, als warmte.

> [!KERN]
> Hoe **negatiever** de ΔG, hoe **stabieler** de binding, en hoe hoger de temperatuur die je nodig hebt om hem te verbreken.

> [!TIP] Hoger of lager?
> De woorden hoger en lager zorgen hier voor verwarring. −2 is **hoger** dan −9, maar bindt **zwakker**. Zeg liever "negatiever" of "minder negatief", dan vergis je je niet.

Voor de binding aan je template is een sterk negatieve ΔG prettig. Maar een stuk primer met een zeer negatieve ΔG vormt ook makkelijker structuren met zichzelf.

#### **Interne stabiliteit van de primer**

Een primer is niet overal even stevig. Je berekent daarom de ΔG voor elk groepje van vijf basen (een **pentameer**) en zet die uit van 5' naar 3'.

![Twee panelen met elk een lijn van de ΔG per pentameer van 5' naar 3'; links loopt de lijn van sterk negatief naar minder negatief, rechts omgekeerd.](img/toets/dna-kraak-de-code/l23-dg-interne-stabiliteit.svg =640x310)
*Primer X heeft een stabiel 5'-uiteinde en een instabiel 3'-uiteinde: gunstig. Bij primer Y is het omgekeerd, met risico op false priming. Eigen figuur.*

|  | {groen:Goede primer} | {rood:Slechte primer} |
| :- | :- | :- |
| 5'-uiteinde | Stabiel: ΔG sterk negatief | Minder stabiel |
| 3'-uiteinde | Instabiel: ΔG minder negatief | Stabiel: ΔG sterk negatief |
| Op een verkeerde plek | Het 3'-uiteinde laat los, dus Taq start niet | Het 3'-uiteinde blijft zitten en Taq start: **false priming** |

Een stevig 3'-uiteinde klinkt gunstig, maar het hecht ook als de rest van de primer niet past. Bij een goede primer houdt het 5'-uiteinde de boel vast. Het 3'-uiteinde blijft alleen zitten als de hele primer klopt.

> [!LET OP] Botst dat niet met de GC-clamp?
> Het zijn twee kanten van dezelfde afweging. Het 3'-uiteinde moet genoeg houvast hebben om te starten (één tot drie G's of C's), maar niet zoveel dat het overal blijft plakken. Sommige slides en websites draaien de regel om. De bron van de les, Rychlik, zegt: stabiel 5', instabiel 3'.

### **Secundaire structuren**

Een primer die aan zichzelf of aan een andere primer vastzit, kan niet aan je template hechten. Er zijn drie vormen.

![Drie panelen: een hairpin waarbij een primer op zichzelf terugvouwt, een homodimeer van twee dezelfde primers en een heterodimeer van forward en reverse.](img/figuren/dna-les03-secundaire-structuren.svg =960x308)
*Drie structuren die je wilt vermijden. Eigen figuur.*

#### **Waar zit de complementariteit?**

Dat bepaalt hoe erg het is. Taq kan alleen verder bouwen aan een 3'-uiteinde dat vastzit op een matrijs.

![Twee panelen: zijn de 3'-uiteinden gepaard, dan verlengt Taq beide primers tot een primer-dimeer; zijn de 5'-uiteinden gepaard, dan is er geen verlenging mogelijk.](img/figuren/dna-les03-dimeer-verlengen.svg =642x328)
*Alleen gepaarde 3'-uiteinden geven een primer-dimeer als product. Eigen figuur.*

  - **Aan het 3'-uiteinde:** Taq verlengt de primers. Je krijgt primer-dimeren, en die verbruiken primers en dNTP's
  - **Aan het 5'-uiteinde of in het midden:** geen verlenging. De primer hecht misschien wat minder goed, dus de opbrengst kan dalen

Ook een hairpin aan het 3'-uiteinde verlaagt de PCR-opbrengst.

> [!KERN] De stabiliteitsregel
> De ΔG van een hairpin of dimeer moet **minder negatief** zijn dan de ΔG van de primer op zijn template. Dan valt de structuur eerder uit elkaar dan de binding die je wilt.

> [!VOORBEELD] Is dit een probleem?
> De primer bindt de template met ΔG = −20 kcal/mol. De dimeer heeft ΔG = −3 kcal/mol. Er is veel minder warmte nodig om de dimeer te verbreken dan om de primer van de template te halen. De primer kiest dus voor de template: {groen:geen probleem}. Zijn de getallen omgekeerd, dan plakt de primer liever aan zichzelf.

### **Primers kiezen: met de hand of met software**

  - **Empirisch**, dus op ervaring: je kiest zelf, test en past aan. Dat vraagt oefening en een beetje geluk
  - **Met software**, zoals Primer3 of OLIGO: het programma controleert alle eisen tegelijk en je kunt de reactiecondities instellen

> [!NUT] In het lab
> Software rekent snel, maar kent je doel niet. Controleer zelf of de primers het goede stuk omsluiten, en zoek met BLAST (Les 12) of ze nergens anders in het genoom passen.

### **Het pipetteerschema (VB3.3)**

Alle rijen los je op met één formule: **C₁ × V₁ = C₂ × V₂**. C₁ en V₁ horen bij de stock, C₂ en V₂ bij het eindmengsel. V₂ is hier steeds 25 µl.

| Component | Volume | Berekening | Uitkomst |
| :- | :- | :- | :- |
| 10× PCR-buffer | 2,5 µl | 10 × 2,5 / 25 | {groen:1×} |
| dNTP's, 10 mM | gevraagd | 0,4 × 25 / 10 | {groen:1 µl} |
| FW-primer, 5 µM | 1 µl | 5 × 1 / 25 = 0,2 µM | {groen:200.000 pM} |
| RV-primer, 5 µM | 1 µl | 5 × 1 / 25 = 0,2 µM | {groen:200.000 pM} |
| MgCl₂, eind 2 mM | 2 µl | 2 × 25 / 2 = 25 mM | {groen:25.000.000 nM} |
| Taq, 1 U/µl | 1 µl | 1 × 1 | {groen:1 U} |
| Template | 2,5 µl | gegeven | 2,5 µl |
| H₂O (MQ) | gevraagd | 25 − (2,5 + 1 + 1 + 1 + 2 + 1 + 2,5) | {groen:14 µl} |

> [!TIP] Eenheden omrekenen
> Elke stap van mM naar µM naar nM naar pM is × 1000. Dus 0,2 µM = 200 nM = 200.000 pM, en 25 mM = 25.000 µM = 25.000.000 nM.

#### **De vier reacties**

| Reactie | Template | Waarvoor |
| :- | :- | :- |
| 1 | cDNA | Het monster |
| 2 | RNA | Controle op DNA-besmetting: Taq kopieert geen RNA, dus een band komt van DNA |
| 3 | Humaan genomisch DNA, 50 ng/µl | Positieve controle: werkt de PCR? |
| 4 | MQ | Negatieve controle: is de mix schoon? |

Alleen de template verschilt. Alles wat gelijk is, doe je samen in een **mastermix**. Dat scheelt pipetteerfouten.

> [!VOORBEELD] Mastermix voor vier reacties
> Reken één reactie extra voor verlies, dus 5 reacties. Per reactie gaat er 25 − 2,5 = 22,5 µl mix in.
>
> Buffer 12,5 µl, dNTP's 5 µl, FW 5 µl, RV 5 µl, MgCl₂ 10 µl, Taq 5 µl en MQ 70 µl. Controle: samen 112,5 µl = 5 × 22,5 µl. Verdeel 22,5 µl per buisje en voeg dan pas 2,5 µl template toe.

### **Een band in de negatieve controle (VB3.5)**

In de negatieve controle (NTC, no template control) zit geen DNA. Zie je toch een band, kijk dan eerst **hoe groot** hij is.

| Band in de NTC | Meest waarschijnlijk | Wat nu? |
| :- | :- | :- |
| Laag op de gel, rond twee keer de primerlengte | Primer-dimeren: zonder template hechten de primers aan elkaar | Ta verhogen, minder primer, of nieuwe primers ontwerpen |
| Even groot als je amplicon | Besmetting met DNA | Resultaat niet gebruiken, nieuwe reagentia, opnieuw |

![Schets van een agarosegel met ladder, twee stalen, een negatieve en een positieve controle; banden op 620 en 340 bp.](img/toets/dna-kraak-de-code/gel-pcr-controles.svg =616x440)
*De negatieve controle heeft een band van 340 bp. Primer-dimeren lopen rond 40 bp, dus dit wijst op contaminatie; de stalen kun je niet rapporteren. Eigen figuur.*

> [!LET OP] VB3.5 vraagt naar primer-dimeren
> Het antwoord bij de voorbereidingsvraag is: mogelijk primer-dimeren. Dat klopt voor een lage band. Noem in je antwoord dus altijd de grootte erbij.

### **Veelgemaakte fouten in Les 3**

  - De reverseprimer als complement opschrijven zonder hem om te keren. Schrijf elke primer van 5' naar 3'
  - Een Tm-verschil van meer dan ongeveer 5 °C tussen de twee primers laten staan
  - De spacer en de restrictiesite meerekenen in de Tm. Die binden in de eerste cycli nog niet aan het doel
  - Meer dan drie G's en C's in de laatste vijf basen aan het 3'-uiteinde zetten: de primer plakt dan ook op bijna-passende plaatsen en aan andere primers
  - Het template aan de mastermix toevoegen. Dan kun je geen negatieve controle meer meenemen
  - Een band in de negatieve controle wegwuiven en de rest van de gel toch rapporteren
  - Bij de mastermix eerst per reactie rekenen en pas daarna de marge optellen; reken het eindvolume inclusief marge en daarna elk component

### **Toets jezelf**

1.  Noem drie verschillen tussen DNA-replicatie in de cel en PCR.
2.  Wat is de functie van Mg²⁺, van K⁺ en van Tween in een PCR-mix?
3.  Bereken de Tm van 5'-ATGCGCATGCAATGCG-3' met de vuistregel, en leid de annealingtemperatuur af.
4.  Waarom wil je een GC-clamp, maar niet meer dan drie G's of C's in de laatste vijf basen?
5.  Een primer vormt een homodimeer met ΔG van −7 kcal/mol, met de complementariteit aan het 5'-uiteinde. Is dat een probleem? Waarom wel of niet?
6.  Waarom moet de ΔG van een hairpin hoger zijn dan de ΔG van de primer-templatebinding?
7.  Je ziet een laag bandje in je negatieve controle. Wat is de meest waarschijnlijke oorzaak?
8.  Geef de FW- en RV-primer van 10 basen voor 5'-CCTAGGATCCGTTACGATCAGGCTAATCGA-3'.
9.  Je PCR-buffer bevat meer zout dan normaal. Wat gebeurt er met de Tm en waarom?
10. Waarom is een instabiel 3'-uiteinde juist gunstig voor een primer?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Bijvoorbeeld: RNA-primer tegenover DNA-primer, helicase tegenover hitte, en het hele genoom één keer tegenover één kort stuk heel vaak.
> 2.  Mg²⁺ is de cofactor van Taq en schermt lading af. K⁺ schermt de negatieve backbone af. Tween neutraliseert SDS.
> 3.  A + T = 7 en G + C = 9. Tm = 2 × 7 + 4 × 9 = 50 °C, dus Ta = 45 °C.
> 4.  G en C geven houvast waar Taq begint. Bij meer dan drie plakt het 3'-uiteinde ook aan andere primers.
> 5.  Je krijgt geen primer-dimeerproduct, want Taq kan aan een 5'-uiteinde niet verlengen. De waarde is wel negatiever dan de interne grens van −6, dus de opbrengst kan dalen. Is er een betere primer, neem die.
> 6.  Minder negatief betekent zwakker. De hairpin valt dan eerder uit elkaar dan de primer van de template loslaat.
> 7.  Primer-dimeren. Een band op de hoogte van je amplicon zou op besmetting wijzen.
> 8.  FW: 5'-CCTAGGATCC-3'. RV: de laatste tien basen zijn GGCTAATCGA, het complement is CCGATTAGCT, omgekeerd 5'-TCGATTAGCC-3'.
> 9.  De Tm stijgt. Positieve ionen dempen de afstoting tussen de twee negatieve strengen.
> 10. Op een verkeerde plek laat het 3'-uiteinde los, zodat Taq daar niet start.

### **Bronnen bij Les 3**

Primaire bron: Les\_3\_PCR\_and\_primer\_design\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 3. Daarnaast hoort bij deze les het document Les\_3\_Primer\_design\_2627\_periode\_1\_docentenversie.docx met de primer design workshop; die oefeningen maak je zelf af.

Bronnen die op de slides worden aangehaald: GenScript, molecular cloning strategy; Rychlik W., Selection of primers for polymerase chain reaction, Methods Mol. Biol. 1993;15:31-40, doi:10.1385/0-89603-244-2:31, en Rychlik W. (2000) in Rapley R. (eds), The Nucleic Acid Protocols Handbook, doi:10.1385/1-59259-038-1:581; TopTipBio, features of good qPCR primers; Integrated DNA Technologies (2016) over primer-dimeeranalyse; BioRender, primer-dimer formation.

## **Les 4 – Kloneringsstrategieën I**

### **Waar de les over gaat**

Je hebt een plasmide (Les 2) en een insert uit de PCR (Les 3). Nu moet je die twee aan elkaar krijgen, en je wilt later kunnen zien of het gelukt is. Deze les gaat over twee vragen:

1.  **Hoe bouw je het construct op?** Waar zet je een tag of reporter, en in welk leesraam?
2.  **Hoe plak je het aan elkaar?** Dat is de klassieke strategie met restrictie-enzymen en ligase.

Daartussen zit de bouwopdracht met blokjes, waarin je zelf plasmiden ontwerpt.

> [!NUT] Waarom dit telt in het lab
> Een fout in het leesraam of een restrictiesite die ook in je insert zit, merk je pas weken later, bij het sequencen. Deze les is bedoeld om dat vooraf te zien.

### **Wat een gen nodig heeft**

Een gen tot expressie brengen gebeurt in twee stappen, en elke stap heeft zijn eigen signalen nodig. Verwar ze niet: transcriptie leest **DNA** en maakt RNA, translatie leest **mRNA** en maakt eiwit.

| Stap | Nodig | Waar staat het? |
| :- | :- | :- |
| Transcriptie starten | Promotor | Op het DNA, aan het 5'-eind van het gen |
| Transcriptie stoppen | Terminator | Op het DNA, achter het gen |
| Translatie starten | RBS (prokaryoot) of 5'-cap (eukaryoot) | Op het mRNA, vóór het startcodon |
| Eerste aminozuur | Startcodon ATG, altijd methionine | Op het mRNA |
| Translatie stoppen | Stopcodon | Op het mRNA |

> [!KERN] De elementen liggen in elkaar
> De translatiesignalen liggen **binnen** de transcriptie-eenheid. Op het mRNA lees je achter elkaar: 5'-UTR, startcodon, CDS, stopcodon, 3'-UTR. Precies die volgorde moet je construct ook hebben.

### **Tags en reporters**

Een eiwit is op zichzelf onzichtbaar. Je plakt er daarom een stuk aan dat je wél kunt zien of vastpakken.

  - Een **reporter** laat zien *waar en wanneer* een gen aanstaat, bijvoorbeeld GFP dat oplicht
  - Een **tag** laat je het eiwit *isoleren* uit alle andere eiwitten en celresten, bijvoorbeeld een HIS-tag

Zonder tag of reporter kun je de regulatie van je gen niet volgen.

#### **N-terminaal versus C-terminaal**

De tag kan vooraan of achteraan. Welke kant het wordt, bepaalt waar het startcodon en het stopcodon staan.

![Twee constructen: links de tag vóór het gen, rechts het gen vóór de tag, met daaronder het eiwit met de N- en C-kant.](img/figuren/dna-les04-tag-plek.svg =642x328)
*De plek van de tag bepaalt welk onderdeel het start- en stopcodon draagt. Eigen figuur.*

| | N-terminaal | C-terminaal |
| :- | :- | :- |
| Volgorde | promotor, tag, gen | promotor, gen, tag |
| Startcodon zit bij | de tag | het gen |
| Stopcodon zit bij | het gen | de tag |

> [!LET OP] De plek is niet vrij te kiezen
> Leptine wordt door de cel uitgescheiden. Daarbij knipt de cel een stuk van de **N-terminus** af, en een tag die daar zit gaat mee. Een HIS-tag kan bij leptine dus alleen aan de **C-terminus**.

### **Translationele versus transcriptionele fusie**

Dit is de kern van de les. Het verschil zit in één vraag: wordt de reporter **deel van je eiwit**, of wordt het een **apart eiwit**?

![Drie constructen: een translationele fusie die één eiwit geeft, een promotorfusie die alleen de reporter geeft, en een multicistronisch construct met IRES dat twee eiwitten geeft.](img/figuren/dna-les04-fusies.svg =960x328)
*Drie manieren om een reporter aan een gen te koppelen. Eigen figuur.*

| | {paars:Translationele fusie} | {groen:Transcriptionele fusie} |
| :- | :- | :- |
| Zitten ze in één leesraam? | Ja, één doorlopend leesraam | Nee, elk onderdeel heeft eigen start en stop |
| Wat komt eruit? | Eén eiwit met twee delen | Twee losse eiwitten |
| Welke vraag beantwoordt het? | Waar zit het eiwit in de cel? | Waar en wanneer wordt het gen afgelezen? |
| Valkuil | Het stopcodon van het voorste deel moet weg | Het achterste deel heeft een RBS of IRES nodig |

#### **Translationele fusie (in frame)**

Gen en reporter zitten aan elkaar in hetzelfde leesraam, dus het ribosoom leest in één keer door. Je kunt twee dingen fuseren:

  - **CDS-fusie:** alleen exons. De expressie hangt dan alleen van de promotor af
  - **Fusie met het hele gen:** exons én introns, eventueel met een UTR. Nu telt ook de regulatie in de introns mee

#### **Transcriptionele fusie**

Beide onderdelen staan achter dezelfde promotor, maar hebben elk hun eigen start- en stopcodon.

  - **Promotorfusie:** alleen de reporter staat achter de promotor van je gen. Zo meet je promotoractiviteit
  - **Multicistronisch transcript:** gen én reporter op één mRNA, met een IRES (eukaryoot) of een RBS (prokaryoot) ertussen zodat het ribosoom opnieuw kan beginnen

> [!VRAAG] Welke kies je?
> Je wilt weten of jouw gen alleen in de lever aanstaat. Translationeel of transcriptioneel?
>
> [ANTWOORD]
>
> **Transcriptioneel**, als promotorfusie. Je vraagt waar het gen wordt afgelezen, niet waar het eiwit terechtkomt. Een translationele fusie zou het eiwit ook nog eens van plaats kunnen veranderen.

### **RBS, Kozak en IRES**

Alle drie helpen ze het ribosoom op het mRNA, maar ze horen bij verschillende cellen en plekken.

| | Waar | Waar op het mRNA | Sequentie |
| :- | :- | :- | :- |
| RBS (Shine-Dalgarno) | Prokaryoot | Vlak vóór het startcodon | AGGAGG |
| Kozak | Eukaryoot | Rondom het startcodon | A/GCCACCAUGG |
| IRES | Eukaryoot | Midden in het mRNA | Een gevouwen RNA-structuur |

Een bacterie maakt **polycistronische** mRNA's: één mRNA, meerdere eiwitten, elk met een eigen RBS. Een eukaryoot maakt **monocistronische** mRNA's: één mRNA, één eiwit. Wil je in een eukaryote cel toch twee eiwitten van één transcript, dan zet je er een IRES tussen.

> [!LET OP]
> De expressie na een IRES ligt in de praktijk lager dan die ervoor. Zet je reporter dus achter de IRES en je gen ervoor, niet andersom, tenzij je juist weinig reporter wilt.

### **Reportergenen en tags in de praktijk**

| Reporter of tag | Wat je ziet of doet | Typisch gebruik |
| :- | :- | :- |
| GFP | Groen licht onder uv | Levende cellen en weefsels volgen |
| GUS (bèta-glucuronidase) | Blauwe kleuring van substraat | Transgene planten |
| LacZ | Blauwe of witte kolonies | Blauw-wit screening |
| Luciferase | Licht, ook door weefsel en bloed heen | Tumorcellen in een muis volgen |
| HIS-tag | Bindt aan een nikkelkolom | Eiwit zuiveren, pull-down |

#### **TEV-protease**

Een tag is handig bij het zuiveren, maar kan daarna in de weg zitten bij metingen. Daarom bouw je er een knipplek tussen.

TEV-protease komt uit het Tobacco Etch Virus. Het is een cysteïneprotease uit de chymotrypsine-achtige familie en herkent zijn sequentie zeer precies, dus het knipt niet zomaar ergens anders.

**Het construct:** promotor, CDS (met startcodon, zonder stopcodon), TEV-site, HIS-tag (met stopcodon).

De volgorde is de truc: de TEV-site staat **tussen** je eiwit en de tag. Eerst zuiver je met de tag, daarna knip je de tag eraf en houd je je eigen eiwit over.

### **De bouwopdrachten met blokjes**

In zes opdrachten teken je zelf een plasmide met blokjes. De vraag die elke keer terugkomt is: **hoeveel ORF's heb je getekend?** Een ORF is een pijl met een leesrichting, dus een stuk met een eigen startcodon dat doorloopt tot een stopcodon.

| Opdracht | Wat je bouwt | Waar het om draait |
| :- | :- | :- |
| Leptine maken in E. coli | Constitutieve promotor, bijvoorbeeld T7, met de CDS erachter | De lac-promotor zonder operon kan ook |
| Leptine isoleren met een HIS-tag | Translationele fusie met een TEV-site tussen CDS en tag | T7 geeft zeer veel transcriptie; de tag kan er na het zuiveren af |
| Hetzelfde, maar induceerbaar | Arabinose- of lac-systeem; van het operon houd je alleen AraC over | Je induceert tijdens de early-log phase, als er nog weinig eiwit is opgehoopt |
| Leptine::GFP | Translationele fusie, dus GFP **zonder** eigen startcodon | Eén ORF, dus één eiwit met twee delen |
| GFP dat pas aangaat met insert | GFP krijgt géén ATG | Zonder insert is er geen ORF bij GFP, dus geen groen licht |
| Leptine volgen in een muis | Eukaryoot construct | Je mist naast de terminator ook de poly-A-staart. In de praktijk gaat dit viraal, buiten deze cursus om |

Afkortingen in de tekeningen: **P** is een prokaryote promotor, **P+R** een prokaryoot resistentiegen en **TR** de terminatorregio.

> [!TIP] ORF's tellen
> Zoek elk startcodon en volg het leesraam tot een stopcodon. Twee onderdelen achter elkaar zonder stopcodon ertussen vormen samen **één** ORF, niet twee.

### **Restrictie-enzymen**

Restrictie-enzymen zijn de schaar van de moleculaire biologie. Bacteriën gebruiken ze van huis uit om vreemd DNA, zoals dat van een faag, kapot te knippen. Wij gebruiken ze omdat ze **altijd op dezelfde sequentie** knippen: dezelfde digestie geeft steeds dezelfde fragmenten.

#### **Nucleasen**

| Soort | Waar knipt het? | Gevolg |
| :- | :- | :- |
| Exonuclease | Vanaf een uiteinde, 5' naar 3' of 3' naar 5' | Knabbelt nucleotiden af |
| Endonuclease | Binnen in de streng | Knipt het molecuul in stukken |

Restrictie-enzymen zijn **endonucleasen**. Ze knippen beide strengen op een korte palindrome sequentie en laten een 5'-fosfaat en een 3'-hydroxyl achter. Die twee groepen heeft ligase straks nodig.

#### **Blunt en sticky ends**

Het enzym knipt beide strengen, maar niet altijd op dezelfde hoogte. Daar zit het verschil.

![Drie duplexen met de knipplaats: HaeIII knipt recht door en geeft botte uiteinden, BamHI geeft een 5'-overhang en PstI een 3'-overhang.](img/figuren/dna-les04-uiteinden.svg =960x262)
*De knipplaats bepaalt het soort uiteinde. Eigen figuur.*

| Enzym | Herkenning | Uiteinde |
| :- | :- | :- |
| HaeIII | GG\|CC | {grijs:Bot (blunt)}: beide strengen op dezelfde plek |
| BamHI | G\|GATCC | {blauw:Sticky, 5'-overhang} van vier basen |
| PstI | CTGCA\|G | {paars:Sticky, 3'-overhang} van vier basen |

> [!TIP] Is het een 5'- of een 3'-overhang?
> Kijk welk uiteinde van de **uitstekende** streng vrij is. Steekt de streng uit met zijn 5'-kant, dan is het een 5'-overhang. Je kunt ook tellen: valt de knip op de bovenste streng **links** van die op de onderste, dan krijg je een 5'-overhang.

> [!VRAAG] VB4.2: SalI knipt G\|TCGAC
> Welk soort uiteinde krijg je, en hoe lang is de overhang?
>
> [ANTWOORD]
>
> Een {blauw:5'-overhang van 4 nucleotiden}, namelijk 5'-TCGA. De knip op de bovenste streng zit na de eerste base, op de onderste streng na de vijfde.

#### **Hoeveel fragmenten verwacht je?**

Een enzym dat n basen herkent, vindt die sequentie gemiddeld eens per 4ⁿ basen. Dat is kansrekening: elke positie heeft vier mogelijke basen.

> [!VOORBEELD] Menselijk genoom van 3,3 miljard bp
> **4-base cutter:** 4⁴ = 256, dus 3,3 × 10⁹ / 256 = {oranje:ongeveer 12,9 miljoen fragmenten}.
> **6-base cutter:** 4⁶ = 4096, dus 3,3 × 10⁹ / 4096 = {oranje:ongeveer 806.000 fragmenten}.
>
> Hoe langer de herkenningssequentie, hoe zeldzamer de knip en hoe groter de stukken. Voor klonering wil je grote stukken, dus kies je een 6-base cutter of langer.

#### **Star activity**

Onder afwijkende omstandigheden knipt een enzym ook op sequenties die **lijken** op zijn herkenningssequentie, maar er net niet gelijk aan zijn. Dat heet star activity, en het geeft fragmenten die je niet verwacht. Houd je daarom aan de buffer, de temperatuur en de hoeveelheid enzym die de leverancier opgeeft.

#### **Nomenclatuur van herkenningssequenties**

  - Een streepje of pijltje geeft de knipplaats aan, bijvoorbeeld HindIII: A\|AGCTT
  - Letters voor meerdere basen: W is A of T, S is C of G, R is A of G (purine), Y is C of T (pyrimidine), M is A of C, K is T of G
  - Soms staan die tussen haakjes, zoals AvaII: G\|G(AT)CC
  - Nx geeft losse basen aan die van alles mogen zijn, zoals AspI: GACN\|N2GTC
  - Nx/y hoort bij enzymen die buiten hun herkenningssequentie knippen, zoals BcefI: ACGGCN12/13

### **De klassieke kloneringsstrategie**

Knippen met restrictie-enzymen en plakken met ligase. In Les 5 komen de nieuwere methoden: TOPO TA, Gibson assembly, In-Fusion en Gateway.

![Klonering in vier stappen: knippen, ligeren, transformeren en selecteren](img/figuren/klonering.svg =934x297)
*Klassieke klonering in vier stappen. Eigen figuur.*

#### **Sticky-end versus blunt-end**

|  | {blauw:Sticky-end} | {grijs:Blunt-end} |
| :- | :- | :- |
| Efficiëntie | Hoog, dus weinig insert nodig | 10 tot 100 keer lager |
| Richting | Stuurbaar met twee enzymen | Niet stuurbaar: 50% staat verkeerd om |
| Voorwaarde | Je primers krijgen restrictiesites, en die sites mogen niet in je insert zitten | Geen eisen aan de sequentie |
| Extra basen | De restrictiesite blijft in je construct achter | Geen extra basen |
| Risico | — | Meerdere inserts in één plasmide, en zelfligatie |
| Goed voor | Gericht één insert inbouwen | Bibliotheken van genomisch DNA of cDNA bouwen |

#### **DNA-ligase**

Ligase sluit het laatste gaatje: het maakt een fosfodiesterbinding tussen een 3'-OH en een 5'-fosfaat die naast elkaar liggen. Het werkt op sticky én blunt uiteinden. Eerst zet het een AMP-nucleotide op het 5'-fosfaat, daarna sluit het de binding en komt AMP weer vrij.

> [!LET OP] Een PCR-product heeft geen 5'-fosfaat
> Gewone primers worden zonder fosfaat geleverd, dus je PCR-product ook. Je lost dat op door het product te knippen met een restrictie-enzym (dat laat een 5'-fosfaat achter) of door gefosforyleerde primers te bestellen.

| Vector | Insert | Ligatie? |
| :- | :- | :- |
| Met fosfaat | Zonder fosfaat | {groen:Ja} |
| Zonder fosfaat | Met fosfaat | {groen:Ja} |
| Zonder fosfaat | Zonder fosfaat | {rood:Nee, er is nergens een fosfaat} |

Eén fosfaat per verbinding is genoeg: de cel repareert het overgebleven gaatje na transformatie zelf.

#### **Primers ontwerpen met restrictiesites**

Zo'n primer heeft drie delen, van 5' naar 3': de **restrictiesite**, een **spacer** van ongeveer 6 nucleotiden, en je **doelsequentie**.

De spacer is nodig omdat een restrictie-enzym slecht knipt vlak bij het uiteinde van een DNA-molecuul. Het heeft houvast nodig aan beide kanten.

> [!LET OP] Tm berekenen
> Tel de spacer en de restrictiesite **niet** mee. Die hechten in de eerste cycli nog nergens aan, want ze staan niet in je template. Reken de Tm alleen over het deel dat wél past. Let er ook op dat de toegevoegde basen zelf niet palindroom zijn en geen primer-dimeren vormen.

#### **Oriëntatie en zelfligatie**

Gebruik je één enzym, dan passen beide uiteinden van de vector ook op elkaar. Dan krijg je drie uitkomsten, waarvan er maar één klopt.

![Links een vector die met één enzym is geknipt, met een lege ring en de insert in twee richtingen; rechts een vector met twee enzymen, waarbij de insert maar op één manier past.](img/figuren/dna-les04-enkel-dubbel.svg =642x308)
*Twee enzymen maken de klonering richtinggevoelig. Eigen figuur.*

Dit speelt bij één enzym voor insert én plasmide, bij twee enzymen die tóch passende overhangs maken, en bij blunt-end klonering.

**De beste oplossing** is een double digest met twee enzymen die niet op elkaar passen. Kan dat niet, dan heb je deze alternatieven:

  - Eén enzym, plus de vector **defosforyleren** zodat hij niet aan zichzelf kan plakken. Dat doe je met CIP, shrimp alkaline phosphatase, Antarctic phosphatase of gewone alkaline phosphatase
  - Blunt-end klonering, met de nadelen uit de tabel hierboven
  - Twee enzymen waarvan de een een blunt en de ander een sticky end maakt
  - Twee enzymen die allebei sticky ends maken, waarna je er aan één kant een blunt van maakt

#### **Sticky ends blunt maken**

![Links een 5'-overhang die wordt aangevuld tot een bot uiteinde, rechts een 3'-overhang die wordt weggeknipt.](img/figuren/dna-les04-blunt-maken.svg =642x328)
*Een 5'-overhang vul je aan, een 3'-overhang knip je weg. Eigen figuur.*

Het verschil komt door de richting waarin een polymerase werkt: alleen van 5' naar 3', en alleen als er een mal tegenover ligt.

| Uiteinde | Wat kan | Waarmee |
| :- | :- | :- |
| 5'-overhang | Aanvullen (fill-in): de tegenoverliggende streng is de mal | T4 DNA-polymerase of het Klenow-fragment |
| 5'-overhang | Of wegknippen | Mung bean nuclease |
| 3'-overhang | Alleen wegknippen; aanvullen kan niet, want er is geen mal | De 3' naar 5' exonuclease-activiteit van DNA-polymerase I |

Het **Klenow-fragment** is DNA-polymerase I uit E. coli zonder zijn 5' naar 3' exonuclease-activiteit. De polymerase-activiteit en de 3' naar 5' proofreading zitten er nog wel in.

> [!LET OP]
> De slides noemen mung bean nuclease een 5' naar 3' exonuclease. Volgens de enzymindeling is het een **enkelstrengsspecifiek endonuclease**: het ruimt enkelstrengs stukken op, zowel 5'- als 3'-overhangs. Gebruik het alleen als je de sequentie van het blunt gemaakte uiteinde wilt behouden.

### **Blauw-wit screening**

Na transformatie weet je nog niet welke kolonie je insert heeft. Blauw-wit screening maakt dat zichtbaar met een kleur, zodat je niet elke kolonie hoeft te testen.

De vector draagt het **lacZ**-gen. Midden in dat gen zit de multiple cloning site.

| Situatie | lacZ | Met IPTG en X-Gal | Betekenis |
| :- | :- | :- | :- |
| Geen insert | Heel | {blauw:Blauwe kolonie} | De vector plakte leeg weer dicht |
| Insert erin | Onderbroken | {grijs:Witte kolonie} | Waarschijnlijk jouw construct |

IPTG zet het lacZ-gen aan. Is lacZ heel, dan ontstaat bèta-galactosidase, en dat zet X-Gal om in een blauwe kleurstof. Zit je insert in de MCS, dan is het gen onderbroken, wordt X-Gal niet omgezet, en blijft de kolonie wit.

![Agarplaat met blauwe en witte bacteriekolonies na blauw-witscreening met X-gal.](img/toets/dna-kraak-de-code/blauw-wit-screening.jpg =400x400)
*Blauw = lacZ is intact (geen insert), wit = lacZ is onderbroken (waarschijnlijk een insert). Foto: Stefan Walkowski, CC BY-SA 4.0, Wikimedia Commons.*

> [!LET OP] Wit is nog geen bewijs
> Wit betekent alleen dat lacZ kapot is. Dat kan ook door een paar basen die bij het knippen verloren gingen. Controleer een witte kolonie dus altijd met een digestie of met sequencen.

#### **De klassenoefening met pBluescript KS(-)**

| Wat je oplegt | Plaat met IPTG en X-Gal | Verklaring |
| :- | :- | :- |
| Geknipt plasmide + geknipte insert | Blauwe én witte kolonies | Beide uitkomsten komen voor |
| Gedefosforyleerd plasmide + insert | Minder kolonies, blauw en wit | Zelfligatie is geremd, dus minder kolonies |
| Niet-geknipt plasmide + insert | Alleen blauw | Er kan niets inligeren, lacZ blijft heel |
| Alle platen zonder IPTG en X-Gal | Alles wit | Zonder inductor en substraat is er geen kleur |

> [!LET OP]
> Geen enkele reactie is 100% efficiënt. Er blijft altijd wat ongeknipt of zelfgeligeerd plasmide over, dus je ziet bijna nooit alleen maar wit.

### **Voorbereidingsvragen VB4.1 tot en met VB4.4**

VB4.1 — Wat is de functie van RBS, IRES, His-tag en TEV-protease? Zie de secties hierboven: de RBS trekt ribosomen aan in prokaryoten, de IRES doet dat intern in eukaryoten zodat een polycistronisch transcript mogelijk wordt, de His-tag dient voor pull-down en zuivering, en TEV-protease knipt de tag er daarna weer af.

VB4.2 — SalI (GTCGAC) geeft een 5'-overhang van 4 nucleotiden, 5'-TCGA. PstI (CTGCAG) geeft een 3'-overhang, die je niet kunt aanvullen maar alleen kunt wegknippen met de 3' naar 5' exonuclease-activiteit van DNA-polymerase I. Dat is precies het verschil met SalI, waarvan de 5'-overhang wél aangevuld kan worden.

VB4.3 — Bij een digestie van een plasmide die fragmenten van 1500, 1500, 1500, 1500, 2000 en 2000 bp oplevert, zie je op de gel twee banden: 1500 en 2000 bp. De band van 1500 bp heeft de grootste UV-intensiteit, want die vertegenwoordigt vier fragmenten. Let op de inconsistentie in de opgave: er staan zes fragmenten, en een circulair plasmide levert evenveel fragmenten als knipplaatsen, dus horen daar zes EcoRI-sites bij en niet de vijf die genoemd worden

VB4.4 — Single of double digest: een single digest is eenvoudiger maar geeft zelfligatie en een willekeurige oriëntatie van de insert; een double digest met twee niet-compatibele enzymen geeft directionele klonering en voorkomt zelfligatie, maar vraagt twee geschikte restrictiesites die niet in je insert voorkomen en soms een compromis in bufferkeuze.

### **De periode-2-versie van de slides**

Sinds eind november staat er een nieuwe docentenversie van deze les klaar (periode 2 in plaats van periode 1). Inhoudelijk is er niets geschrapt; wat opvalt:

  - De voorbeelden met de TEV-site zijn iets ruimer geformuleerd: \[promotor\]; \[CDS met of zonder startcodon en zonder stopcodon\]; \[TEV\]; \[HIS-tag met stopcodon\]. Of het voorste onderdeel een eigen startcodon heeft, hangt af van wat er vóór staat; het stopcodon moet er in elk geval af
  - Bij de eukaryote IRES-slide staat in de nieuwe versie per ongeluk dat eukaryoten monocistronische mRNA's maken die "meerdere eiwitten" coderen. Dat is een typefout: monocistronisch is één eiwit, en juist daarom heb je een IRES nodig voor een tweede ORF
  - De docentinstructies maken de tijdsverdeling expliciet: ongeveer 45 minuten bouwen met blokjes, 90 minuten restrictie-enzymen en de klassieke strategie, en 15 minuten primerworkshop als er tijd over is
  - De uitwerking van VB4.3 blijft: twee banden, 1500 en 2000 bp, waarbij de band van 1500 bp de sterkste is omdat hij vier fragmenten vertegenwoordigt

### **Veelgemaakte fouten in Les 4**

  - Bij een translationele fusie het stopcodon van het voorste onderdeel laten staan. Dan stopt de translatie vóór de reporter
  - Een transcriptionele fusie gebruiken voor de vraag waar het eiwit zít, of een translationele fusie voor de vraag waar het gen getranscribeerd wordt
  - Vergeten te controleren of het gekozen restrictie-enzym ook in de insert knipt
  - Twee enzymen kiezen die compatibele uiteinden maken; dan is de klonering alsnog niet directioneel
  - Denken dat een 3'-overhang aangevuld kan worden. Die kan alleen weggeknipt worden
  - Bij blauw-wit screening een plaat zonder IPTG en X-Gal interpreteren. Zonder inductor en substraat is er geen kleuring
  - Een gedefosforyleerde vector afkeuren omdat er minder kolonies staan. Minder kolonies is hier het verwachte gedrag

### **Toets jezelf**

1.  Wanneer kies je een translationele fusie en wanneer een transcriptionele fusie?
2.  Waarom heb je een RBS of een IRES nodig bij een multicistronisch transcript?
3.  Wat is het verschil tussen de Shine-Dalgarno-sequentie en de Kozak-sequentie?
4.  Wat is de functie van een TEV-site tussen je eiwit en een tag?
5.  Waarom kan bij leptine een HIS-tag alleen aan de C-terminus?
6.  Wat is star activity en wanneer treedt die op?
7.  Hoeveel fragmenten verwacht je bij digestie van 3,3 miljard bp met een 6-base cutter?
8.  Noem twee voordelen en twee nadelen van blunt-end cloning.
9.  Je hebt een gedefosforyleerde vector en een niet-gefosforyleerd PCR-product. Treedt er ligatie op?
10. Hoe maak je een 3'-overhang blunt, en waarom gaat dat anders dan bij een 5'-overhang?
11. Waarom tel je de spacer en de restrictiesite niet mee bij het berekenen van de Tm?
12. Je ziet op een IPTG- en X-Gal-plaat alleen blauwe kolonies. Wat is er waarschijnlijk misgegaan?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Translationeel als je het eiwit zelf wilt zien of vastpakken. Transcriptioneel als je wilt weten waar en wanneer het gen wordt afgelezen.
> 2.  Het ribosoom laat na een stopcodon los. Zonder een nieuw startsignaal wordt het tweede gen niet vertaald.
> 3.  De Shine-Dalgarno ligt vóór het startcodon in een bacterie, de Kozak ligt eromheen in een eukaryoot.
> 4.  Je knipt de tag eraf nadat je het eiwit ermee gezuiverd hebt.
> 5.  Bij de uitscheiding knipt de cel de N-terminus af, en een tag die daar zit gaat mee.
> 6.  Knippen op sequenties die lijken op de herkenningssequentie, bij afwijkende buffer, temperatuur of te veel enzym.
> 7.  4⁶ = 4096, dus 3,3 × 10⁹ / 4096 is ongeveer 806.000 fragmenten.
> 8.  Voordelen: geen eisen aan de sequentie en geen extra basen. Nadelen: veel minder efficiënt, geen vaste richting, en kans op zelfligatie of meerdere inserts.
> 9.  Nee. Er is nergens een 5'-fosfaat, dus ligase kan geen binding maken.
> 10. Alleen wegknippen, met de 3' naar 5' exonuclease-activiteit van DNA-polymerase I. Aanvullen kan niet, want er ligt geen mal tegenover.
> 11. Die delen zitten niet in je template en hechten in de eerste cycli dus nergens aan.
> 12. De vector is waarschijnlijk niet (volledig) geknipt, of hij is zonder insert weer dichtgeplakt. Dan blijft lacZ heel.

### **Bronnen bij Les 4**

Primaire bron: Les\_4\_Features\_en\_kloneringsstrategieen\_I\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 4. Bij deze les hoort ook een tweede slideset, Les\_4\_Michel\_slides.pptx.

Bronnen die op de slides worden aangehaald: Addgene, Plasmids 101 restriction cloning; NEB over exonucleasen, endonucleasen, star activity en DNA blunting; REBASE (rebase.neb.com); SnapGene, restriction enzyme cloning; Khan Academy over restrictie-enzymen en DNA-ligase; Thermo Fisher over pull-down assays; Nieuwkoop et al. 2020, doi:10.1016/j.molcel.2020.09.014; Maurya G.K. (2019), Restriction Enzyme, doi:10.1007/978-3-319-47829-6\_2101; protean.bio over TEV-protease; BiteSizeBio over DNA-ligatie; doi:10.1186/2193-1801-2-89 over inductie in de early-log phase.

## **Les 5 – Kloneringsstrategieën II**

### **Waar de les over gaat**

De klassieke methode uit Les 4 heeft twee lastige eisen: je hebt restrictiesites nodig, en die sites mogen niet in je insert zitten. De technieken in deze les omzeilen dat elk op hun eigen manier.

| Techniek | Hoe het plakt | Sterk punt | Zwak punt |
| :- | :- | :- | :- |
| Klassiek (Les 4) | Restrictie-enzym en ligase | Bekend en goedkoop | Je hebt bruikbare sites nodig |
| TOPO TA | Eén A tegenover één T | Heel snel, geen ligase nodig | Niet richtinggevoelig |
| Gibson en In-Fusion | Overlappende uiteinden | Meerdere fragmenten tegelijk, elke sequentie mag | Primerontwerp luistert nauw |
| Gateway | Recombinatie van att-sites | Eén insert naar veel vectoren | Dure kit, vaste sites blijven achter |

Daarna volgen de kloneeropdrachten in Photo51.

> [!KERN] De rode draad
> Alle vier moeten ze hetzelfde bereiken: de uiteinden van insert en vector moeten **bij elkaar passen**. Ze verschillen alleen in hoe ze die passende uiteinden maken.

### **TOPO TA cloning**

De simpelste manier om uiteinden te laten passen: geef de insert één uitstekende **A** en de vector één uitstekende **T**. Die twee vormen een basenpaar, en meer is er niet nodig.

![Drie stappen: de insert krijgt een 3'-A, de vector heeft een 3'-T met topoisomerase eraan, en beide worden aan elkaar gesloten.](img/figuren/dna-les05-topo-ta.svg =984x328)
*TOPO TA cloning in drie stappen. Eigen figuur.*

  - Beide overhangs zitten aan een **3'-uiteinde**. Alleen dan komen de A en de T tegenover elkaar te liggen
  - Taq-polymerase zet vanzelf een A aan het eind van elk product
  - High-fidelity polymerasen doen dat niet; die leveren botte uiteinden
  - Heb je een high-fidelity product, dan voeg je de A alsnog toe met Taq, dATP en Taq-buffer

> [!LET OP] Twee fouten op de periode-2-slides
> Daar staat dat de vector een **5'-T-overhang** heeft. Dat kan niet: dan liggen de A en de T niet tegenover elkaar. De T zit aan het **3'-uiteinde**. Ook staat er dat topoisomerase I de uiteinden na het knippen weer religeert, alsof dat een bijzaak is. Juist die ligase-functie maakt de techniek bruikbaar.

#### **Fidelity van DNA-polymerasen**

Fidelity is hoe nauwkeurig een polymerase kopieert. Dat komt vooral door **proofreading**: 3' naar 5' exonuclease-activiteit haalt een verkeerd ingebouwde base er meteen weer uit.

| Eigenschap | Taq | High-fidelity |
| :- | :- | :- |
| 5' naar 3' polymerase | Ja | Ja |
| 5' naar 3' exonuclease | Ja; nodig voor nick translation in Les 7 | Meestal niet |
| 3' naar 5' exonuclease (proofreading) | Nee | Ja, sterk |
| Nauwkeurigheid | De maatstaf, 1× | Tot 280× Taq |
| Uiteinde van het product | 3'-A | Bot |

> [!TIP] Welk enzym kies je?
> Gaat je product in een eiwit, dan wil je **high-fidelity**: een fout in de sequentie is een fout in je eiwit. Doe je alleen een controle-PCR, dan is Taq prima en goedkoper.

#### **Het principe: topoisomerase I**

Topoisomerase I doet hier twee dingen tegelijk: het knipt én het plakt.

Het enzym uit het vacciniavirus herkent de site 5'-(C/T)CCTT-3'. Daar breekt het één streng en gaat het met een tyrosylrest vastzitten aan het 3'-fosfaat. De energie van de verbroken binding blijft zo bewaard. Komt er een 5'-hydroxylgroep van een ander stuk DNA langs, dan valt die de binding aan: de strengen worden verbonden en het enzym laat los.

Daarom heb je geen ligase en geen ATP nodig; de energie zat al in de vastgehouden binding.

### **Gibson assembly**

Gibson plakt fragmenten aan elkaar die **dezelfde sequentie** aan hun uiteinden delen, een overlap van 15 tot 40 bp. Je kiest die overlap zelf en bouwt hem in je primers in, dus je hebt geen restrictiesites nodig.

![Drie stappen: het exonuclease knabbelt de 5'-uiteinden weg, de enkelstrengs overlappen hechten aan elkaar, en polymerase en ligase maken het af.](img/figuren/dna-les05-gibson.svg =984x328)
*Gibson assembly in drie stappen, alles in één buisje. Eigen figuur.*

Alle drie de enzymen zitten in één mix en werken na elkaar:

| Enzym | Wat het doet |
| :- | :- |
| 5' naar 3' exonuclease | Knabbelt de 5'-uiteinden weg, zodat enkelstrengs 3'-staarten overblijven |
| DNA-polymerase | Vult de gaten weer aan nadat de staarten gehecht zijn |
| DNA-ligase | Sluit de laatste nicks |

Zo bouw je meerdere fragmenten tegelijk in, in een volgorde die je zelf bepaalt. Handig als je bijvoorbeeld leptine én GFP in één vector wilt zetten terwijl de reporter er nog niet in zit.

### **In-Fusion cloning**

In-Fusion werkt met hetzelfde idee als Gibson, maar met een andere enzymmix en een laatste stap in de bacterie.

1.  Ontwerp primers met 18 tot 25 nucleotiden die aan je doel binden, plus een extensie van 15 nucleotiden die bij je vector past
2.  Maak de insert met PCR
3.  Meng insert en gelineariseerde vector met de IF-enzymmix, die de uiteinden terugknabbelt zodat ze kunnen hechten
4.  Transformeer naar speciale competente cellen, die de insert covalent in de vector vastzetten

#### **Gibson en In-Fusion naast elkaar**

| | Gibson assembly | In-Fusion |
| :- | :- | :- |
| Overlap | 15 tot 40 bp | 15 nucleotiden met de vector |
| Richting | {groen:Stuurbaar} | {groen:Stuurbaar} |
| Restrictie-enzym nodig? | Alleen om de vector te openen | Alleen om de vector te openen |
| Ligase nodig? | Ja, in de mix | Nee |
| Kleine fragmenten | {rood:Onder ongeveer 200 bp kan het exonuclease ze helemaal opeten} | {groen:Geen probleem} |
| Meerdere fragmenten tegelijk | Ja | Ja |

> [!NUT] Waarom deze technieken het lab veranderd hebben
> Je bent niet langer afhankelijk van toevallig bruikbare restrictiesites. Je plakt elk stuk op elke plek, en je laat geen ongewenste extra basen achter. Dat scheelt vaak weken zoeken naar een geschikt enzym.

### **Gateway cloning**

Stel dat je hetzelfde gen in tien verschillende vectoren wilt hebben: voor bacteriën, voor zoogdiercellen, met en zonder tag. Tien keer klassiek kloneren is veel werk. Gateway lost dat op: je zet de insert **één keer** in een entry-vector en kopieert hem daarna in één reactie naar elke doelvector.

Er komt geen restrictie-enzym en geen ligase aan te pas. Gateway gebruikt de recombinatie waarmee de lambda-faag zichzelf in het bacteriegenoom invoegt, maar dan in een buisje.

![Twee reacties: de BP-reactie maakt van attB en attP een entry clone met attL, de LR-reactie maakt daar met Xis erbij een expression clone met attB van.](img/figuren/dna-les05-gateway.svg =642x308)
*De BP- en de LR-reactie. Eigen figuur.*

> [!KERN] att-sites paren niet
> attB en attP lijken op elkaar, maar ze zijn niet identiek en ook **niet complementair**. De recombinatie berust niet op basenparing, maar op eiwitten die de sites naast elkaar leggen en de strengen uitwisselen.

#### **De twee reacties**

| | BP-reactie | LR-reactie |
| :- | :- | :- |
| Je begint met | attB (insert) en attP (donorvector) | attL (entry clone) en attR (destination vector) |
| Je houdt over | attL: de entry clone | attB: de expression clone |
| Enzymen | Int en IHF | Int, IHF {oranje:én Xis} |
| Waarvoor | De insert vastleggen | De insert naar de eindvector brengen |

Xis (excisionase) is er alleen bij de LR-reactie nodig, want daar moet de insert eerst **uit** de entry clone geknipt worden. Int en IHF doen bij beide reacties mee.

> [!TIP] Hoe je de namen onthoudt
> **B**egin en **P**artner geven **L**inks en **R**echts. Draai je het om (L en R), dan krijg je B en P weer terug. De letters wisselen dus heen en weer tussen de twee reacties.

De attB1- en attB2-sites zet je zelf in je primers, net zoals je bij klassiek kloneren restrictiesites toevoegt.

#### **De Gateway-cassette en het ccdB-gen**

Hoe weet je dat de recombinatie gelukt is? Door de vectoren die het níét deden te laten doodgaan.

De Gateway-cassette bevat naast een chlooramfenicol-resistentiegen (CmR) het **ccdB**-gen. Dat codeert voor een gif dat DNA-gyrase vastzet, een enzym dat de bacterie nodig heeft voor replicatie en transcriptie. Het gevolg zijn dubbelstrengs breuken, en de cel gaat dood.

Lukt de reactie, dan ruilt je insert de cassette uit en is ccdB weg. Lukt het niet, dan zit ccdB er nog en overleeft de cel niet. Je selecteert dus vanzelf op geslaagde constructen.

Een cassette in een donorvector ziet er zo uit: attP1, promotor, RBS, CmR, RBS, ccdB, attP2, terminator. Na de BP-reactie houd je over: attL1, jouw CDS, attL2, terminator.

#### **Selectie van getransformeerde cellen**

| Wat je vermeerdert | Stam | Waarom |
| :- | :- | :- |
| Vector mét intacte Gateway-cassette | DB3.1 of ccdB survival 2 T1R | Die stammen zijn ongevoelig voor ccdB |
| Entry clone of expression clone, dus zonder cassette | DH5-alfa | Gewone stam; ccdB zou hem doden |

### **Primerontwerp per kloneringstechniek**

Elke primer bestaat uit twee delen: een stuk dat aan je **template** bindt, en een stuk dat de **techniek** nodig heeft. Dat tweede stuk hangt er in de eerste cycli los bij.

| Techniek | Wat je aan de primer toevoegt |
| :- | :- |
| Klassiek | Restrictiesite plus een spacer van ongeveer 6 nucleotiden |
| TOPO TA | CCTT, deel van de topoisomerase-site 5'-(C/T)CCTT-3' |
| Gibson | 15 tot 40 nucleotiden die overlappen met het buurfragment |
| In-Fusion | 18 tot 25 nucleotiden op je doel, plus 15 die bij de vector passen |
| Gateway | De attB1- en attB2-sites |

> [!LET OP] Tm berekenen
> Alleen het deel dat **aan de template bindt** telt mee. De toegevoegde site of overlap hangt er in de eerste cycli nog los bij en doet dus niet mee aan de hechting.

### **De Leptine-EBFP2-casus, stap voor stap**

Doel: een leptine-fusie met EBFP2 tot expressie brengen in Addgene-plasmide 14891, isoleren via de HIS-tag, en die tag er daarna afknippen. Deze casus combineert alles uit Les 4 en 5 en is een typisch toetsvoorbeeld.

![Lineair schema van RBS, His6 met ATG, TEV, leptine-CDS zonder ATG en zonder stopcodon, EBFP2 met stopcodon en terminator, met één doorlopend leesraam.](img/toets/dna-kraak-de-code/fusie-leesraam.svg =640x268)
*De fusie heeft één startcodon (vóór de His-tag) en één stopcodon (achter EBFP2). Eigen figuur.*

1.  Bepaal de plaatsing. Je wilt na het afknippen van de HIS-tag het leptine-EBFP2-fusie-eiwit overhouden, dus de TEV-site moet tussen de HIS-tag en EBFP2 liggen. Volgorde: \[promotor\]; \[RBS\]; \[HIS-tag met startcodon\]; \[TEV\]; \[CDS zonder stopcodon\]; \[EBFP2\]; \[terminator\]
2.  Kies CDS of gen. Het is een translationele fusie, dus gebruik je de CDS om regulatie via introns of UTR's te vermijden
3.  Zoek restrictiesites bij de TEV-site. In de buurt liggen XhoI, MsiI, BstLI, BamHI en Bsp139I; controleer welke tussen TEV en EBFP2 vallen
4.  Controleer of die enzymen ook in de leptine-CDS knippen. In dit geval niet
5.  Kies het enzym: XhoI heeft de makkelijkste site om mee te werken
6.  Ontwerp de primers met de XhoI-site erin

![Twee rijen codonvakjes vanaf een startcodon: bij zeven nucleotiden valt het begin van de insert midden in een codon, bij negen precies op een codongrens.](img/figuren/dna-les05-leesraam-check.svg =642x308)
*Tel de nucleotiden tussen het startcodon en de insert: alleen een veelvoud van drie houdt het leesraam heel. Eigen figuur.*

> [!TIP] De controle in één handeling
> Tel het aantal nucleotiden tussen het ATG en het eerste codon van je insert. Is dat deelbaar door 3, dan loopt het leesraam door. Zo niet, voeg er één of twee bij, vóór het startcodon en niet erna.

Het leesraam is hier de valkuil. EBFP2 begint op 4504 bp in frame 1 en het startcodon op 4399 bp ligt eveneens in frame 1. Plak je de XhoI-site direct aan het leptine-startcodon, dan krijg je een {rood:frameshift}. Door één extra nucleotide tussen de restrictiesite en het startcodon te zetten herstel je het frame.

Aan de andere kant moet het stopcodon van leptine weg, anders stopt de translatie voordat EBFP2 bereikt wordt. De elegantste oplossing is de laatste base van het laatste leptine-codon te verwijderen; die wordt in het leesraam vervangen door de eerste base van de XhoI-site.

De resulterende primers zijn: FW 5'-{grijs:AATTGA} {oranje:CTCGAG} A {blauw:ATGCATTGGGGAACCCTGT-3'} en RV 5'-{grijs:AATTGA} {oranje:CTCGAG} {paars:CACCCAGGGCTGAGGTCC-3'}, met {grijs:AATTGA} als spacer en {oranje:CTCGAG} als XhoI-site. Het eindproduct is één fusie-eiwit, van het startcodon vlak vóór de HIS-tag tot het einde van EBFP2: His-tag::T7-tag::TEV-site::leptine::EBFP2.

### **Controleren of de insert goed zit**

Dit is VB5.1. Twee manieren:

  - Restrictiedigestie
  - Colony-PCR, met drie mogelijke primerkeuzes

Insert-specifieke primers controleren de oriëntatie niet. Backbone-specifieke primers controleren de oriëntatie evenmin en zijn lastig te amplificeren bij een grote insert. Alleen oriëntatie-specifieke primers controleren wél de oriëntatie en leveren geen vals-positieve PCR-producten op.

![Schematische gel met een ladder en twee lanen: laan 1 met banden van 3965 en 467 bp, laan 2 met banden van 4282 en 150 bp.](img/toets/dna-kraak-de-code/gel-orientatie-hindiii.svg =616x440)
*HindIII-digestie: laan 1 is de forward-oriëntatie (3965 en 467 bp), laan 2 de reverse-oriëntatie (4282 en 150 bp). Eigen figuur.*

#### **Restrictie-analyse na TA-cloning (VB5.2)**

TA-cloning is niet-directioneel, dus de insert kan er op twee manieren in. HindIII knipt één keer in het plasmide en één keer in de insert, waardoor je de oriëntatie kunt onderscheiden:

  - Forward-oriëntatie — fragmenten van {blauw:3965 bp en 467 bp}
  - Reverse-oriëntatie — fragmenten van {paars:4282 bp en 150 bp}

#### **In-Fusion-analyse (VB5.3)**

In het APOE-voorbeeld knipt NdaI twee keer wanneer APOE aanwezig is, met fragmenten van 4677 en 2654 bp, en één keer zonder APOE, wat een lineair fragment van 6380 bp geeft.

APOE is in dat plasmide gefuseerd met BirA(R118G), een biotineligase die biotine aan het tot expressie gebrachte eiwit koppelt. Biotine bindt aan streptavidine, waardoor je het eiwit als aas kunt gebruiken om interagerende eiwitten te vangen. Dat is bijzonder nuttig voor het bestuderen van eiwit-eiwitinteracties.

#### **Gateway-oefening: is het gefuseerd of niet?**

In de Cas9-FOXO-oefening blijkt na de LR-reactie dat Cas9 en FOXO níét gefuseerd zijn, omdat ze niet in hetzelfde leesraam liggen.

  - Oplossing: voeg twee nucleotiden toe direct ná de attB1-site in de forward-primer, in dit geval TC. Plaats ze precies tussen de attachment site en het ATG; zet je ze ná het startcodon, dan verander je een aminozuur
  - Het stopcodon van FOXO is verplicht bij een N-terminale fusie, anders eindigt het fusie-eiwit niet. Neem het endogene stopcodon dus mee in het primerontwerp
  - Het startcodon van FOXO is idealiter aanwezig, maar mag weggelaten worden: het startcodon van het fusie-eiwit is namelijk dat van Cas9

### **De constructieopdracht van week 3: His6::TEV::leptine::EBFP2 in pBAD-EBFP2**

Bij les 5 staat sinds eind november een extra opdracht met drie sequentiebestanden: de vector pBAD-EBFP2 (Addgene 14891), het leptine-insert en een slideset met de uitwerking. Het is dezelfde casus als hierboven, maar nu helemaal uitgeschreven als kloneerprotocol. Daarmee is het de beste oefening voor een toetsvraag over leesramen.

![Plasmidekaart met araBAD-promotor, His6-tag, TEV-site, leptine-CDS, EBFP2, ampR en ori.](img/toets/dna-kraak-de-code/plasmide-leptine-ebfp2.svg =520x440)
*Plasmidekaart van het eindproduct. Eigen figuur.*

**De opdracht.** Breng menselijk leptine in E. coli tot expressie als leptine-EBFP2-fusie-eiwit met een N-terminale His-tag en een TEV-knipplaats, dus His6::TEV::leptine::EBFP2.

**Wat de vector meebrengt:**

  - Transcriptie staat onder de **araBAD-promotor**, die je induceert met arabinose
  - **ampR** is de selectiemarker
  - Er zit één **unieke XhoI-site** tussen de TEV-knipplaats en het EBFP2-leesraam; daar gaat de insert in
  - Vóór de 6×His-tag ligt al een ATG in frame, stroomafwaarts van de RBS

**Waarom de insert zonder ATG en zonder stopcodon wordt geamplificeerd:**

  - Het startcodon van het fusie-eiwit zit al vóór de His-tag, dus de forwardprimer hoeft het ATG van leptine niet mee te nemen
  - Het leesraam moet doorlopen in EBFP2, dus het stopcodon van leptine moet eruit. Dat doet de reverseprimer

**Het leesraam rond de XhoI-site.** In de vector leest het ORF daar AG GGC / TCG AGC, dus de aminozuren G-S-S. Het leptine-ORF zonder ATG begint met GAC CAG ACA, dus D-Q-T. Plak je die achter elkaar, dan krijg je G-S-S-D-Q-T en loopt het frame door. Aan de achterkant leest leptine zonder stopcodon GAC CTC AGC CCT GGG TGC (D-L-S-P-G-C) en vervolgt de vector met TCG AGC ATG (S-S-M).

**De primers uit deze opdracht:** FW 5'-{blauw:AGGGCTCGAGCGACCAGACACTGGCAGTC-3'} en RV 5'-{paars:CATGCTCGAGCACCCAGGGCTGAGGTC-3'}. De vier nucleotiden vóór de XhoI-site zijn de spacer, die het restrictie-enzym ruimte geeft om te binden. **Alleen het deel dat aan de template bindt telt mee in de Tm-berekening**, dus niet de spacer en niet de site.

> [!LET OP]
> Let op het verschil met de uitwerking in de les zelf: daar staat tussen de XhoI-site en het eerste leptine-codon nog een extra nucleotide (FW 5'-{grijs:AATTGA} {oranje:CTCGAG} A ATG…), omdat daar met een iets andere aansluiting en een langere spacer wordt gewerkt. Welke variant je ook volgt, de controle is dezelfde: tel na of het aantal nucleotiden tussen het ATG vóór de His-tag en het eerste insertcodon een veelvoud van drie is, en controleer dat er tot het stopcodon van EBFP2 geen stopcodon in frame staat.

**De klonering in stappen:**

1.  PCR op leptine-cDNA met de XhoI-primers. Door 1 tot 6% DMSO toe te voegen loopt de reactie op dit GC-rijke doel beter
2.  Het PCR-product knippen met XhoI. Dat maakt de sticky ends én levert het 5'-fosfaat dat een PCR-product van zichzelf niet heeft
3.  De vector pBAD-EBFP2 knippen met XhoI en **5'-defosforyleren met shrimp alkaline phosphatase**, want met één enzym passen de vectoruiteinden op elkaar en zou de vector zichzelf sluiten
4.  Insert en vector ligeren
5.  **Elektroporatie naar E. coli DH5-alfa** en selecteren op ampicilline
6.  Controleren of het open reading frame doorloopt van het ATG via de His-tag en de TEV-site tot het stopcodon van EBFP2

**Wat de opdracht zelf over de primers zegt:** de belangrijkste zorgen waren de XhoI-site en het behouden van het leesraam. Daardoor zijn de 3'-uiteinden iets te GC-rijk en kan de forwardprimer een korte interne hairpin vormen. Verdere zelfcomplementariteit is er niet, en het Tm-verschil van ongeveer 5 °C los je op door de laatste C van de reverseprimer weg te laten. Dat is een nuttig voorbeeld van een afweging: aan een kloneringsprimer mag je niet alle eisen van een gewone PCR-primer opleggen, want de site en het frame liggen vast.

### **Veelgemaakte fouten in Les 5**

  - De T-overhang van de TOPO-vector aan het 5'-uiteinde plaatsen. Alleen een 3'-T staat tegenover de 3'-A van de insert
  - Een high-fidelity polymerase gebruiken voor TA-cloning zonder de A alsnog toe te voegen
  - Fidelity verwarren met snelheid of processiviteit. Fidelity gaat alleen over inbouwfouten per basenpaar
  - Fragmenten onder ongeveer 200 bp in een Gibson-reactie stoppen; de exonuclease kan ze helemaal wegknabbelen
  - Xis ook aan de BP-reactie toekennen. Int en IHF doen mee aan BP én LR, Xis alleen aan LR
  - Een vector met intacte Gateway-cassette in DH5-alfa willen vermeerderen. Het ccdB-product doodt die cellen
  - Bij een fusie het leesraam niet natellen. Tel het aantal nucleotiden tussen het ATG en het eerste codon van de insert; dat moet een veelvoud van drie zijn

### **Toets jezelf**

1.  Waarom kun je een high-fidelity polymerase niet zonder meer gebruiken voor TOPO TA cloning, en hoe los je dat op?
2.  Welke drie enzymactiviteiten gebruikt Gibson assembly, en wat doet elk?
3.  Noem twee verschillen tussen Gibson assembly en In-Fusion cloning.
4.  Waarom zijn fragmenten kleiner dan 200 bp een probleem bij Gibson assembly?
5.  Welke enzymen gebruikt de BP-reactie en welke de LR-reactie?
6.  Welke attachment sites gaan er in en welke komen eruit bij de BP-reactie? En bij de LR-reactie?
7.  Wat doet het ccdB-gen en waarom zit het in de Gateway-cassette?
8.  In welke stam kweek je een vector met een intacte Gateway-cassette op, en waarom niet in DH5-alfa?
9.  Welke sites voeg je aan je primer toe bij TOPO TA, bij In-Fusion en bij Gateway?
10. Je wilt een C-terminale fusie maken. Wat doe je met het stopcodon van je gen van interesse?
11. Je hebt een insert via TA-cloning ingebouwd. Hoe controleer je de oriëntatie?
12. Waarom geven insert-specifieke colony-PCR-primers geen uitsluitsel over de oriëntatie?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Een high-fidelity polymerase laat botte uiteinden achter, zonder de 3'-A die op de T van de vector moet passen. Je voegt de A alsnog toe met Taq, dATP en Taq-buffer.
> 2.  Een 5' naar 3' exonuclease knabbelt de 5'-uiteinden weg, polymerase vult de gaten aan en ligase sluit de nicks.
> 3.  In-Fusion heeft geen ligase nodig en heeft geen last van fragmenten onder 200 bp. De laatste stap gebeurt daar bovendien in speciale competente cellen.
> 4.  Het exonuclease kan zo'n klein fragment helemaal opeten, zodat er alleen enkelstrengs DNA overblijft.
> 5.  BP gebruikt Int en IHF. LR gebruikt Int, IHF én Xis.
> 6.  BP: attB en attP erin, attL (en attR) eruit. LR: attL en attR erin, attB (en attP) eruit.
> 7.  Het maakt een gif dat DNA-gyrase vastzet, waardoor de bacterie doodgaat. Zo overleven alleen cellen waarin de cassette door jouw insert vervangen is.
> 8.  In DB3.1 of ccdB survival 2 T1R, want die zijn ongevoelig voor ccdB. DH5-alfa zou doodgaan aan het ccdB-product.
> 9.  TOPO TA: CCTT. In-Fusion: 15 nucleotiden die bij de vector passen. Gateway: attB1 en attB2.
> 10. Dat haal je eruit, anders stopt de translatie vóór de tag. De tag levert het stopcodon.
> 11. Met een restrictiedigestie die verschillende fragmentgroottes geeft per richting, of met oriëntatie-specifieke primers in een colony-PCR.
> 12. Die primers binden allebei in de insert zelf, dus ze geven hetzelfde product, hoe de insert er ook in zit.

### **Bronnen bij Les 5**

Primaire bron: Les\_5\_kloneringsstrategieen\_en\_meer\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 5.

Bronnen die op de slides worden aangehaald: Addgene, Plasmids 101 over TOPO cloning, Gateway cloning en common lab E. coli strains; NEB over Gibson Assembly, fidelity, de DNA polymerase selection chart en PCR-producteinden; Thermo Fisher, TOPO PCR cloning handbook en de Gateway cloning technology brochure; Takara Bio over In-Fusion cloning en de vergelijking met GeneArt Gibson Assembly; sharebiology.com over Gibson assembly versus In-Fusion; Katzen 2007, Expert Opinion on Drug Discovery; Addgene protocol diagnostic digest.

## **Les 6 – Sanger DNA-sequencing**

### **Waar de les over gaat**

Tot nu toe keek je op een gel of je insert de juiste **lengte** had. Dat zegt niets over de **volgorde** van de basen. Sequencing leest die volgorde letter voor letter, en dat is de enige manier om zeker te weten dat je construct klopt.

Deze les gaat over Sanger-sequencing: hoe het werkt, hoe je de uitslag leest en waar de grenzen liggen. Het is de eerste les van toetsonderdeel 2.

> [!NUT] Waarom je dit altijd doet na een PCR
> Een polymerase maakt soms een fout. Eén verkeerde base kan een aminozuur veranderen of een stopcodon maken. Op een gel zie je daar niets van; in de sequentie wel.

### **Van Sanger naar NGS: de context**

De kosten per megabase sequentie van het humane genoom zijn enorm gedaald door nieuwe sequencingtechnologieën en meer capaciteit. In de grafieken van het NHGRI wordt dat afgezet tegen de wet van Moore, die een verdubbeling van rekenkracht elke twee jaar beschrijft.

Vanaf januari 2008 gaan de kosten plotseling veel sneller omlaag dan de wet van Moore. Dat markeert het moment waarop de sequencingcentra overstapten van Sanger-gebaseerde dideoxy chain termination sequencing naar second generation, oftewel next generation, sequencing.

### **Maxam-Gilbert: chemische sequencing**

De voorloper van Sanger, in vier stappen:

1.  5'-eindlabeling met 32P, dus radioactief fosfor
2.  Isolatie van enkelstrengs DNA
3.  Basemodificatie en chemische breuk aan het 5'-uiteinde van een specifieke base
4.  Scheiding van de fragmenten met PAGE, polyacrylamide-gelelektroforese

Deze technologie is niet verder ontwikkeld, onder meer vanwege de toxiciteit van de gebruikte chemicaliën.

### **Het principe van Sanger-sequencing**

Sanger bedacht in 1977 een slimme truc. Laat DNA-polymerase een nieuwe streng maken, maar zorg dat de synthese af en toe **willekeurig stopt**. Doe je dat vaak genoeg, dan krijg je fragmenten van elke mogelijke lengte, en de laatste base van elk fragment verraadt welke base op die positie staat.

#### **Het ddNTP is de stopknop**

![Twee nucleotiden naast elkaar: het dNTP heeft een 3'-OH waaraan de volgende base kan binden, het ddNTP heeft daar alleen een H.](img/figuren/dna-les06-ddntp.svg =642x328)
*Een ddNTP mist de 3'-OH-groep, dus de keten kan niet verder. Schematisch, eigen figuur.*

Een polymerase maakt een fosfodiesterbinding tussen het 3'-OH van de laatste base en het fosfaat van de volgende. Een **dideoxynucleotide (ddNTP)** heeft op die plek geen OH maar een H. Er is dus geen haakje meer, en de keten stopt.

In de mix zitten veel dNTP's en weinig ddNTP's. Het polymerase pakt meestal een gewone base, maar nu en dan een terminator. Elk ddNTP draagt zijn eigen fluorescente kleurstof, zodat de kleur van het laatste nucleotide zegt of het A, C, G of T was.

![Drie stappen: de mix met veel dNTP's en weinig ddNTP's, de synthese vanaf één primer, en fragmenten van elke lengte die elk op een ddNTP eindigen.](img/figuren/dna-les06-sanger-principe.svg =984x328)
*Sanger-sequencing in drie stappen. Eigen figuur.*

#### **Wat er in de reactie gaat**

  - DNA-template
  - DNA-polymerase
  - dNTP's
  - ddNTP's als terminator
  - **Eén** primer: forward óf reverse, nooit allebei
  - Buffer

#### **Waarom Sanger geen PCR is**

![Links PCR met twee primers waarbij het aantal producten verdubbelt, rechts Sanger met één primer waarbij er per cyclus één product bij komt.](img/figuren/dna-les06-pcr-vs-sanger.svg =642x308)
*Met één primer groeit het aantal producten lineair, niet exponentieel. Eigen figuur.*

| | PCR | Sanger |
| :- | :- | :- |
| Primers | Twee, naar elkaar toe | Eén |
| Groei | Exponentieel: 2ⁿ | Lineair: één erbij per cyclus |
| Dient het product als template? | Ja | {rood:Nee} |
| Gevolg | Weinig startmateriaal volstaat | Je moet veel template toevoegen, bijvoorbeeld een PCR-product |

> [!LET OP] De oude methode zag er anders uit
> Vroeger zette je **vier aparte reacties** op, elk met één soort ddNTP. Die ddNTP's waren toen niet gelabeld: het radioactieve label zat op een van de dNTP's (in Sangers artikel uit 1977 \[alfa-32P\]dATP) of op het 5'-uiteinde van de primer. De baan op de gel vertelde dus welke base het was. Tegenwoordig heeft elk ddNTP zijn eigen kleur en kan alles in één reactie.

### **De zes stappen van Big-Dye Sanger-sequencing**

| Stap | Wat je doet | Waarom |
| :- | :- | :- |
| 1. PCR-amplificatie | Je maakt veel kopieën van je doel | Sanger verbruikt template zonder het te vermeerderen |
| 2. PCR clean-up | Je haalt overgebleven primers en dNTP's weg | Oude primers zouden ook in de sequencingreactie starten |
| 3. Cycle sequencing | De eigenlijke Sanger-reactie met gekleurde ddNTP's | Hier ontstaan de fragmenten van elke lengte |
| 4. Sequencing clean-up | Je haalt vrije ddNTP's en zout weg | Vrije kleurstof geeft grote pieken aan het begin |
| 5. Capillaire elektroforese | Scheiden op lengte, tot 96 capillairen tegelijk | Eén base verschil moet zichtbaar zijn |
| 6. Data-analyse | De software bepaalt de basen | Van signaal naar sequentie |

> [!TIP] Waar het meestal misgaat
> De twee clean-ups worden het vaakst overgeslagen en veroorzaken de meeste slechte reads. Overgebleven primers geven dubbele sequenties, vrije kleurstof geeft rommel in de eerste basen.

### **Het electroferogram**

De laser laat elk fluorochroom oplichten met zijn eigen golflengte. Zo onderscheid je vier basen in één injectie, en je krijgt een grafiek met gekleurde pieken: het electroferogram.

![Sanger-chromatogram met gekleurde pieken per base](img/toets/dna-kraak-de-code/sanger-chromatogram.png =640x148)
*Elke base geeft een piek in een eigen kleur. Afbeelding: Loris, publiek domein, Wikimedia Commons.*

#### **Vier correcties die de software uitvoert**

| Stap | Wat het oplost |
| :- | :- |
| Multicomponent-analyse | De emissiespectra van de kleurstoffen overlappen elkaar deels |
| Base calling | Elke piek krijgt de juiste letter |
| Mobility shift correction | De kleurstofmoleculen hebben elk een eigen gewicht en remmen het fragment anders af |
| Quality value (QV) | Geeft per base de kans dat de call fout is |

#### **Hoe betrouwbaar is een read?**

![Lijndiagram van de Q-waarde tegen de positie in de read; de curve stijgt steil, blijft hoog en zakt aan het eind weg. Drie gebieden zijn gemarkeerd met A, B en C.](img/toets/dna-kraak-de-code/l67-readkwaliteit.svg =640x320)
*Q-waarde langs een read: A = rommelig begin, B = betrouwbaar deel, C = wegzakkende kwaliteit aan het eind. Eigen figuur.*

| Gebied | Wat je ziet | Wat je ermee doet |
| :- | :- | :- |
| A, de eerste tientallen basen | Lage Q, brede pieken | Wegknippen (trimmen); dit is normaal, geen mislukte run |
| B, het middenstuk | Hoge Q, scherpe pieken | Dit is je bruikbare sequentie, ongeveer 500 tot 900 basen |
| C, het eind | Q zakt weg, pieken lopen in elkaar | Wegknippen |

> [!LET OP] Wat Sanger niet kan
> Een variant die in minder dan ongeveer {oranje:15 tot 20 procent} van de moleculen zit, verdwijnt in de ruis. Wil je zeldzame varianten aantonen, dan heb je NGS nodig (Les 9).

### **Een sequentiegel lezen**

Dit is de klassieke toetsvraag, en hier gaat het het vaakst mis. Je leest een sequentiegel {oranje:van onder naar boven}.

![Gel met vier banen A, C, G en T en banden op verschillende hoogtes; van onder naar boven gelezen leveren ze de sequentie, en het template is het reverse complement.](img/figuren/dna-les06-gel-lezen.svg =960x420)
*Van onder naar boven lezen geeft de nieuwe streng van 5' naar 3'. Eigen figuur.*

De reden is de fragmentlengte. Het eerste ddNTP dat ingebouwd wordt, zit vlak achter de primer. Dat geeft het **kortste** fragment, dat het verst door de gel of het capillair loopt en dus onderaan eindigt.

> [!KERN] Twee stappen, in deze volgorde
> 1. Lees van onder naar boven. Dat is de **nieuw gemaakte streng**, van 5' naar 3'.
> 2. Wil je het **template**, neem dan het reverse complement.

> [!VOORBEELD] Voorbeeld uit de les
> Je leest van onderaf 5'-{blauw:ataaaaaactcagaacggcttcgta-3'}. Het template was dan 5'-{paars:tacgaagccgttctgagttttttat-3'}.
>
> Controle: de **eerste** base die je afleest hoort bij de **laatste** base van het template. Een a tegenover een t klopt.

> [!VRAAG] Oefen zelf
> Je leest van onderaf 5'-ATGCCTAG-3'. Wat was het template?
>
> [ANTWOORD]
>
> Complement: TACGGATC. Omgekeerd: 5'-CTAGGCAT-3'.

### **Voorbereidingsvragen VB6.1 en VB6.2**

VB6.1 — Je hebt een recombinante bacterie gemaakt en gescreend op LacZ-expressie. Hoe onderzoek je de witte kolonies nader? Drie manieren:

1.  Plasmide-isolatie gevolgd door digestie, met een restrictiesite in vector en insert, met één of twee restrictie-enzymen
2.  Colony-PCR, of plasmide-isolatie gevolgd door een check op de insert, met een forward-primer in de vector en een reverse-primer in de insert
3.  Plasmide-isolatie gevolgd door Sanger-sequencing

VB6.2 — Het verschil tussen de twee weergaven. De streepjesmethode is de oude methode, waarbij radioactief gelabeld ddATP, ddGTP, ddCTP of ddTTP in vier aparte reacties werd gebruikt. De piekenmethode is de moderne variant, waarbij fluorescent gelabelde ddNTPs in één reactie worden gebruikt.

VB6.2 vervolg — Je kunt per run ongeveer 500 bp aflezen, maar je fragment is 3000 bp lang. Oplossing: meerdere runs met verschillende primers, zo gekozen dat het hele gebied gedekt wordt en de stukken elkaar deels overlappen, zodat je de sequentie kunt bevestigen.

### **Veelgemaakte fouten in Les 6**

  - Een Sanger-reactie zien als een gewone PCR. Er is één primer, dus de amplificatie is lineair
  - De eerste tientallen basen van een read als mislukt beschouwen. Dat gebied is standaard rommelig; je trimt het weg
  - Een dubbele piek op één positie direct als artefact afdoen, of direct als variant rapporteren zonder de tegenoverliggende streng te sequencen
  - De ddNTP-verhouding uit het oog verliezen: te veel terminator geeft alleen korte fragmenten, te weinig een zwak signaal aan het begin
  - Een variant van enkele procenten met Sanger willen aantonen. De praktische grens ligt rond 15 tot 20 procent
  - Een sequentiegel in de verkeerde richting lezen

### **Toets jezelf**

1.  Beschrijf het principe van Sanger-sequencing in twee zinnen.
2.  Waarom stopt de synthese na inbouw van een ddNTP?
3.  Waarom gebruik je in een sequencingreactie maar één primer en niet twee?
4.  Waarom moet je veel template toevoegen bij Sanger, terwijl dat bij PCR niet hoeft?
5.  Noem de zes stappen van Big-Dye Sanger-sequencing.
6.  Waarom is een PCR clean-up nodig vóór de cycle sequencing?
7.  Wat doet mobility shift correction, en waarom is die nodig?
8.  Wat zegt de quality value?
9.  Van welke kant lees je een sequentiegel, en waarom?
10. Je leest van onderaf 5'-ATGCCTAG-3'. Wat was de templatesequentie?
11. Je fragment is 3000 bp en je leest 500 bp per run. Hoe pak je dat aan?
12. Noem drie manieren om een witte kolonie na blauw-wit screening nader te controleren.
13. Waarom is Maxam-Gilbert niet doorontwikkeld?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Het polymerase maakt een nieuwe streng en stopt willekeurig als er een ddNTP wordt ingebouwd. De lengte van elk fragment zegt wáár het stopte, de kleur zegt wélke base dat was.
> 2.  Een ddNTP heeft geen 3'-OH-groep, dus er kan geen fosfodiesterbinding met de volgende base gemaakt worden.
> 3.  Met twee primers zou je twee sequenties door elkaar lezen. Eén primer geeft één startpunt en dus één leesrichting.
> 4.  De producten eindigen op een ddNTP en kunnen geen template zijn. Er komt per cyclus maar één product bij, dus de groei is lineair.
> 5.  PCR-amplificatie, PCR clean-up, cycle sequencing, sequencing clean-up, capillaire elektroforese en data-analyse.
> 6.  Overgebleven primers starten ook in de sequencingreactie, wat een tweede sequentie door de jouwe heen geeft.
> 7.  De vier kleurstoffen hebben elk een eigen gewicht en remmen het fragment verschillend af. De correctie zet de pieken weer op de juiste positie.
> 8.  De kans dat de toegekende base fout is.
> 9.  Van onder naar boven. Het kortste fragment loopt het verst en hoort bij de base vlak achter de primer.
> 10. Complement TACGGATC, omgekeerd 5'-CTAGGCAT-3'.
> 11. Meerdere runs met verschillende primers, verdeeld over het fragment en met overlap, zodat je elk stuk twee keer leest.
> 12. Plasmide isoleren en knippen met restrictie-enzymen, een colony-PCR met een primer in de vector en een in de insert, of de insert sequencen.
> 13. De chemicaliën zijn giftig, en de methode is bewerkelijker dan Sanger.

### **Bronnen bij Les 6**

Primaire bron: Les\_6\_Sanger\_DNA\_sequencing\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 6.

Bronnen die op de slides worden aangehaald: Wetterstrand K.A., DNA Sequencing Costs, NHGRI Genome Sequencing Program, genome.gov/sequencingcostsdata; Saini et al., hoofdstuk 20 in Crop Genomics and Food Security, 2018; Prokop et al., 2018, Translational Physiology, doi:10.1152/physiolgenomics.00046.2018; Thermo Fisher, What is Sanger sequencing en de DNA Sequencing by Capillary Electrophoresis Chemistry Guide; Michigan State University RTSF, Sanger Sequencing Best and Worst Practices Guide, 25 april 2024; dnalc.org over early DNA sequencing; IndiaBioscience over sense- en antisense-strengen.

## **Les 7 – Hybridisatie: Southern blotting**

### **Waar de les over gaat**

Knip je een heel genoom met een restrictie-enzym, dan krijg je zoveel fragmenten dat je op de gel alleen een veeg ziet. Hybridisatie haalt uit die veeg precies het fragment dat je zoekt: je laat een gelabelde, enkelstrengs probe aan zijn complement binden en maakt alleen dat zichtbaar.

De les bestaat uit twee delen. Eerst de techniek: hoe een blot werkt, hoe je een probe maakt en wat de hybridisatie-omstandigheden doen. Daarna een werkopdracht waarin je een echte Southern blot uit een publicatie leest: de casus Bt-rijst.

> [!KERN] Waarom dit werkt
> Een probe bindt alleen waar hij past. Een label maakt alleen de probe zichtbaar. Samen laten die twee één fragment oplichten tussen duizenden.

### **Southern, Northern en Western: dezelfde truc, drie doelen**

De drie blots werken volgens hetzelfde stramien: scheiden op gel, overbrengen op een membraan, en met een probe één doel zichtbaar maken. Ze verschillen alleen in wat je zoekt en waarmee je het zoekt.

![Drie panelen: Southern met een ssDNA-probe op DNA, Northern met een ssRNA-probe op RNA, Western met een antilichaam op een eiwit.](img/figuren/dna-les07-blots.svg =960x328)
*Dezelfde opzet, drie doelen. Eigen figuur.*

| Blot | Wat je aantoont | Probe | Wat je ermee te weten komt |
| :- | :- | :- | :- |
| Southern | DNA | Enkelstrengs DNA | Zit het gen erin, hoe vaak, in welk fragment |
| Northern | RNA | Enkelstrengs RNA | Wordt het gen afgelezen, en hoeveel |
| Western | Eiwit | Antilichaam | Wordt het eiwit gemaakt; komt terug in de eiwitmodule |

> [!TIP] Hoe je de namen onthoudt
> Southern is de achternaam van de bedenker, Edwin Southern. De andere twee zijn als grap naar windrichtingen vernoemd: Northern voor RNA, Western voor eiwit.

### **De procedure: van gel naar membraan**

Je kunt niet rechtstreeks op een gel hybridiseren: die is te kwetsbaar en het DNA spoelt eruit. Daarom breng je het DNA eerst over op een membraan dat je wel kunt wassen en bewaren.

![Stapel voor capillair blotten: bufferbak, filterpapieren brug, gel, membraan, stapel papieren handdoeken en een gewicht, met pijlen die de buffer omhoog voeren.](img/figuren/dna-les07-capillair-blotten.svg =960x320)
*Capillair blotten. De stapel handdoeken zuigt de buffer omhoog en het DNA mee. Eigen figuur.*

| Stap | Wat je doet | Waarom |
| :- | :- | :- |
| 1 | Gelelektroforese | Scheiden op grootte |
| 2 | Gel in HCl | Gedeeltelijke depurinering; grote fragmenten breken in kleinere, die beter overgaan |
| 3 | Denatureren met NaOH | Het DNA wordt enkelstrengs; anders kan een probe nergens aan binden |
| 4 | Neutraliseren in zoutbuffer | Bevordert de overdracht naar het membraan |
| 5 | Blotten in 20× SSC | Het DNA gaat naar het membraan, op precies dezelfde plek |
| 6 | Hybridiseren met gelabelde probe | De probe bindt aan zijn complement |
| 7 | Wassen en detecteren | Alles wat niet gebonden is gaat eraf; wat overblijft is je signaal |

#### **Membraan en fixatie**

| Membraan | Kenmerk |
| :- | :- |
| Nitrocellulose | De klassieke keuze, goedkoper |
| Positief geladen nylon | Bindt nucleïnezuren sterker, dus een feller signaal |

Of je het DNA daarna nog moet vastzetten, hangt af van de buffer. Met een **alkalische** transferbuffer bindt het DNA tijdens de overdracht al covalent; dan hoeft er niets meer. Met een **neutrale** buffer fixeer je achteraf, met UV-licht of door te bakken bij 80 °C.

> [!LET OP] Klassiek of semi-droog blotten
> Bij klassiek capillair blotten trekt de buffer het DNA mee omhoog; dat duurt 6 tot 24 uur. Bij semi-droog blotten doet een **elektrische stroom** het werk, en is het DNA in zo'n 10 minuten over.

### **De probe: hoe je er een label in krijgt**

Een probe is een stuk enkelstrengs DNA of RNA dat past op wat je zoekt, met een label eraan. Je maakt hem door een nieuwe streng te synthetiseren waarin één van de nucleotiden gelabeld is.

![Drie manieren om een gelabelde probe te maken: nick translation, random priming en in-vitrotranscriptie.](img/figuren/dna-les07-probe-maken.svg =984x328)
*Drie manieren om een label in een probe te krijgen. Eigen figuur.*

| Methode | Hoe het begint | Welk enzym | Wat je krijgt |
| :- | :- | :- | :- |
| Nick translation | DNase I maakt enkelstrengs breuken met een vrij 3'-OH | DNA-polymerase I, met zowel 5' naar 3' exonuclease als polymerase | Gelabeld dsDNA; gelijkmatig over lange fragmenten |
| Random priming | Denatureren, daarna binden willekeurige hexameren | Klenow: polymerase plus proofreading, {rood:geen} 5' naar 3' exonuclease | Gelabeld dsDNA, hoge opbrengst |
| In-vitrotranscriptie | Je stuk DNA zit tussen twee promotoren in een vector | SP6- of T7-RNA-polymerase | Gelabeld {paars:ssRNA} |

> [!KERN] Waarom juist die enzymen
> Nick translation heeft het 5' naar 3' exonuclease nodig: het eet de oude streng vooruit op en vervangt hem. Bij random priming wil je dat juist **niet**, want dan zou het enzym de pas gemaakte probestukken voor zich uit opeten. Daarom gebruik je Klenow, polymerase I zonder die activiteit.

> [!LET OP] Richting bij een RNA-probe
> Een ssRNA-probe moet complementair zijn aan zijn doel, dus antisense ten opzichte van het mRNA. Zit je insert verkeerd om tussen de promotoren, dan maak je de verkeerde streng en bindt je probe nergens aan.

#### **Welke labels zijn er?**

| Soort | Voorbeeld | Hoe je het ziet |
| :- | :- | :- |
| Isotoop | 32P, 3H, 14C | Röntgenfilm (autoradiografie) of een scintillatieteller |
| Niet-isotoop, direct | Nucleotide met een fluorofoor eraan | Fluorescentie meten |
| Niet-isotoop, indirect | Biotine of digoxigenine | Streptavidine of een antilichaam eraan, met een kleurstof of een enzym dat een substraat omzet |

### **Stringentie: hoe streng wordt er geselecteerd?**

Stringentie is hoe goed de probe moet passen om te blijven zitten. Je stelt dat zelf in, met temperatuur, zoutconcentratie en formamide.

![Twee panelen: bij lage stringentie blijft een probe met twee mismatches hangen, bij hoge stringentie alleen een probe die helemaal past.](img/figuren/dna-les07-stringentie.svg =642x328)
*Stringentie bepaalt hoeveel mismatches je toelaat. Eigen figuur.*

| Knop | Hoge stringentie | Lage stringentie |
| :- | :- | :- |
| Temperatuur | {groen:Hoog} | {oranje:Laag} |
| Zout (Na⁺) | {groen:Laag} | {oranje:Hoog} |
| Formamide | {groen:Veel} | {oranje:Weinig} |
| Gevolg | Alleen een goede match blijft zitten; schoon signaal | Ook een probe die wat afwijkt blijft hangen; meer achtergrond |

Waarom zout zo werkt: de suiker-fosfaatruggengraat is negatief geladen, en twee strengen stoten elkaar dus af. Natriumionen schermen die lading af, zodat de strengen makkelijker bij elkaar komen. Veel zout betekent dus een hogere Tm en losser binden; weinig zout betekent strenger.

#### **Smelttemperatuur van een lang hybride**

De Tm is de temperatuur waarbij de helft van de moleculen dubbelstrengs is. De vuistregel van 2 °C per A of T en 4 °C per G of C geldt alleen tot ongeveer 20 bp. Voor een hybride langer dan 50 nucleotiden hangt de Tm af van vier dingen:

  - De lengte in basenparen
  - Het GC-percentage; meer GC geeft een hogere Tm
  - De zoutconcentratie
  - Het formamidepercentage; formamide verlaagt de Tm

> [!TIP] Je hoeft de lange formule niet te kennen
> Wat je wél moet kunnen: zeggen welke kant een knop op gaat. Temperatuur omhoog betekent strenger. Zout omlaag betekent strenger. Formamide erbij betekent strenger.

#### **Achtergrond tegengaan**

  - **Prehybridisatie**: je verzadigt eerst alle plekken op het membraan waar geen doel zit, zodat de probe daar niet blijft plakken
  - **Tijdens de hybridisatie**: de temperatuur bepaalt hoeveel ruis je toelaat
  - **Na afloop**: wassen haalt de niet-gebonden probe weg; hoe warmer en zoutarmer je wast, hoe schoner de blot

### **Andere toepassingen van hybridisatie**

Dezelfde truc, probe bindt aan complement, zit in veel meer technieken dan alleen blots.

| Toepassing | Hoe hybridisatie erin zit |
| :- | :- |
| Beadselectie | Dynabeads met oligo(dT)₂₅ vangen de poly-A-staart van mRNA, zodat je mRNA uit totaal-RNA haalt |
| NGS (Les 9) | Op een Illumina-flowcell hecht je fragment aan vaste oligo's; probes kunnen ook vooraf een deel van het genoom selecteren |
| DNA-microarray | Duizenden probes op vaste plekken; gelabeld monster erover, en je meet per plek hoeveel bindt |
| FISH | Fluorescente probes op chromosomen of cellen, om te zien waar een gen ligt of welk chromosoom afwijkt |

### **Wat een band je eigenlijk vertelt**

> [!KERN] Twee dingen tegelijk
> Een band zegt dat de gezochte sequentie aanwezig is, en de **loophoogte** zegt hoe groot het restrictiefragment is waarin die sequentie zit. Dat tweede is de sleutel tot de hele opdracht hieronder.

### **De casus: Bt-rijst**

De opdracht gebruikt figuren uit Cheng, Sardana, Kaplan en Altosaar (1998), PNAS 95: 2767–2772: Agrobacterium-transformed rice plants expressing synthetic cryIA(b) and cryIA(c) genes are highly toxic to striped stem borer and yellow stem borer.

![Rijpe rijstpluimen in een rijstveld.](img/toets/dna-kraak-de-code/rijstplanten.jpg =533x400)
*Rijpe rijstpluimen. Foto: IRRI Images (International Rice Research Institute), CC BY 2.0, Wikimedia Commons.*

Rijstplanten zijn getransformeerd met Ti-plasmiden die cry1A(b) of cry1A(c) als insert hebben, zodat de plant zijn eigen insecticide aanmaakt. Op het plasmide pKHG4-cryA zitten drie elementen die je moet kennen:

  - cryA — het insecticidegen uit Bacillus thuringiensis
  - hph — hygromycineresistentie, de selectiemarker
  - GUS — β-glucuronidase, het reportergen

Een deel van het plasmide integreert in het rijstgenoom. Per geïntegreerd pKHG-cryA plasmide krijg je één GUS-hybridisatiesignaal in BamHI-geknipt chromosomaal DNA.

### **De kernlogica: waarom de bandgrootte varieert**

Dit is het begrip waar alles in deze les op rust. Het GUS-hybridisatiesignaal is het BamHI-fragment dat met de GUS-probe reageert. De grootte van dat fragment wordt bepaald door de afstand tussen twee dingen:

  - {blauw:de interne BamHI-site in het transformerende DNA}, bij GUS — die ligt altijd op dezelfde plek
  - {paars:de eerstvolgende BamHI-site in het chromosomale DNA} van de plant — en die ligt per integratieplaats elders

> [!KERN] Vast en variabel
> Één van die twee grenzen ligt dus vast en de andere niet. Daarom is de bandgrootte een directe uitlezing van waar in het genoom het DNA terecht is gekomen.

### **Deel A — Integratieplaats en aantal integraties**

#### **Vraag: wat zeggen de hybridisatiesignalen in Figuur 2 over de plaats van integratie?**

De grootte van de hybridisatiesignalen is verschillend per plasmide en per rijstplant. Daarom zijn de plasmidegedeelten op verschillende plaatsen geïntegreerd.

![Southern blot met acht lanen; laan 1 zonder band, lanen 2 tot 5 met een of meer banden op verschillende hoogtes, lanen 6 tot 8 met elk een band op dezelfde hoogte.](img/toets/dna-kraak-de-code/southern-blot-gus.svg =640x384)
*Laan 1 is de niet-getransformeerde controle: geen band. In laan 2 tot en met 5 staat elke band voor een integratie. In laan 6 tot en met 8 zit de band steeds op dezelfde hoogte: dat past bij een plasmide dat niet is geïntegreerd. Eigen figuur.*

Waarom dat zo is: in planten verloopt integratie van T-DNA grotendeels via non-homologous end joining, dus zonder sequentiespecifieke doelplaats. Integratie op steeds dezelfde plek is daardoor niet te verwachten.

#### **Vraag: en over het aantal geïntegreerde plasmidegedeelten?**

Bij de rijstplanten zijn meerdere hybridisatiesignalen te zien, die ook onderling verschillen in grootte. Daarom zijn er meerdere plasmidegedeelten geïntegreerd, op verschillende plaatsen: meer dan één integratie per plant.

#### **Vraag: hoe toon je aan dat het plasmide autonoom repliceert in plaats van geïntegreerd?**

Breng het DNA uit de transformanten ongeknipt op gel, óf knip het met een restrictie-enzym dat niet in het plasmide knipt. Een autonoom replicerend plasmide geeft dan in alle transformanten hetzelfde hybridisatiesignaal, ter grootte van het plasmide zelf.

> [!LET OP]
> De opdracht noemt het plasmide 8,6 kb groot, maar het antwoord noemt een signaal van 6,8 kb. Dat is een verwisseling in de opgave. De logica is wat telt: één band, in alle transformanten dezelfde, ter grootte van het hele plasmide. Geïntegreerd DNA geeft juist banden van ongelijke grootte, en vaak meer dan één.

### **Deel B — Is de expressiecassette nog intact?**

Bij integratie van een Ti-plasmide vindt recombinatie (crossing-over) plaats met het chromosomale DNA. Gebeurt die crossing-over bínnen de expressiecassette promotor::cryA-ORF::terminator, dan wordt de cassette in tweeën gesplitst en is hij {rood:niet meer functioneel}. Voor een biotechnoloog is het dus van belang te weten of de cassettes na integratie nog heel zijn.

![Schematische restrictiekaart van een geïntegreerd T-DNA met promotor, cryA-ORF, terminator, hph en GUS, met HindIII-sites op 0,0 en 4,1 kb en een BamHI-site op 6,5 kb.](img/toets/dna-kraak-de-code/l67-restrictiekaart-tdna.svg =640x291)
*HindIII knipt aan weerszijden van de cassette. Is die intact, dan is het fragment 4,1 kb. Eigen figuur.*

#### **Vraag: welk enzym en welke probe gebruik je daarvoor?**

Knip met HindIII en gebruik een Cry1A(b)-probe. Is er één hybridisatiesignaal zichtbaar ter grootte van de expressiecassette, dan zit die cassette intact in het genoom.

Waarom dit werkt: HindIII snijdt aan beide zijden van de cassette, dus beide grenzen van het fragment liggen in het transformerende DNA en niet in het plantengenoom. De verwachte bandgrootte is daarmee vast en bekend. Een afwijkende grootte betekent dat één van die twee HindIII-sites verloren is gegaan, en dus dat de cassette gebroken is. Dit is het spiegelbeeld van de GUS/BamHI-opzet in Deel A: daar wilde je juist dat de tweede grens in het genoom lag, zodat de band iets zei over de plaats.

Verwachte groottes in de blot van Figuur 3: {groen:4,1 kb} in laantjes 1 tot en met 13, {rood:2,9 kb en 2,6 kb} in de latere laantjes. De laantjesnummering in de legenda van de opgave loopt niet overal gelijk; ga uit van de drie verwachte groottes, niet van de exacte laantjesnummers.

![Southern blot met zes lanen na HindIII-digestie; vier lanen met een band bij 4,1 kb, een laan met twee lagere banden en een laan zonder signaal.](img/toets/dna-kraak-de-code/l67-blot-hindiii-cassette.svg =640x363)
*Laan 1, 2 en 5: alleen de intacte cassette van 4,1 kb. Laan 3: intact én een los stuk van 2,2 kb. Laan 4: alleen kortere fragmenten, dus geen intacte cassette. Laan 6 is de niet-getransformeerde controle. Eigen figuur.*

#### **Vraag: waar komen de extra, afwijkende signalen in laantjes 8 tot en met 11 vandaan?**

Dat zijn waarschijnlijk expressiecassettes waarbij de crossing-over in de cassette zelf heeft plaatsgevonden. Die cassettes zijn gesplitst en dus niet meer functioneel. Je ziet ze wel terug op de blot, omdat de probe nog steeds aan het achtergebleven stuk cryA bindt.

### **Deel C — Waar kun je Southern blotting voor gebruiken?**

Vijf vragen, en welke je met een Southern blot kunt beantwoorden:

1.  Is het plasmide geïntegreerd of gedraagt het zich autonoom replicerend? — {groen:Ja}, met Southern blotting. Een autonoom plasmide geeft één band ter grootte van het plasmide; geïntegreerd DNA geeft banden van andere en onderling verschillende groottes, en vaak meerdere.
2.  Zit het DNA bij verschillende transformanten op dezelfde plaats in het genoom? — {groen:Ja}, met Southern blotting. Verschillende bandgroottes betekenen verschillende integratieplaatsen.
3.  Zijn de expressiecassettes intact geïntegreerd? — {groen:Ja}, met Southern blotting, via de HindIII-opzet van Deel B.
4.  Hoeveel kopieën van het transformerende DNA zijn er per celkern? — {rood:Hier is Southern blotting niet de aangewezen methode}; dit los je op met real-time PCR.
5.  Is er een verband tussen het aantal intacte cassettes en de expressie van de toxinegenen? — {rood:Niet met Southern blotting alleen}. Expressie meet je met real-time PCR, Western blotting of ELISA, ondersteund door een Southern blot analyse.

> [!KERN] De rode draad
> Een Southern blot zegt iets over DNA — aanwezigheid, fragmentgrootte, structuur, aantal integratieplaatsen. Zodra de vraag over hoeveelheid of over expressie gaat, heb je een andere techniek nodig.

### **Deel D — Ethiek: nadelen van deze toepassing**

De opdracht vraagt vier nadelen te benoemen. De docentenversie geeft acht mogelijke antwoorden:

  - Door kruisbestuiving kunnen deze genen zich verspreiden naar wilde (rijst)planten
  - Onschadelijke insecten worden ook blootgesteld aan de toxines
  - Insecten kunnen resistentie opbouwen tegen het toxine
  - De onschadelijkheid voor andere organismen moet eerst vastgesteld worden
  - Boeren worden mogelijk afhankelijk van één grote multinational voor hun zaaigoed
  - Je introduceert antibioticaresistentiegenen (hph) in de voedselketen
  - Naast de toxinegenen introduceer je een onnodige marker (GUS) in de voedselketen
  - De expressie van de toxines is constitutief, dus mogelijk toxisch voor de omgeving

Hoe de transformatie zelf gaat, zoals in Figuur 4: het gen van interesse wordt in het Ti-plasmide geligeerd en via transformatie teruggeplaatst in Agrobacterium. Door plantenweefsel met de bacterie te inoculeren brengt die het Ti-plasmide in de plantencellen. De plantenhormonen en het resistentiegen op het Ti-plasmide zorgen voor woekering van getransformeerde cellen. Is het gen van interesse voorzien van plantentranscriptiesignalen, dan komt het tot expressie en wordt het gewenste eiwit geproduceerd.

### **Fouten en inconsistenties in de opgave**

Nuttig om te weten, zodat je niet gaat twijfelen aan je eigen antwoord:

  - 8,6 kb in de vraag tegenover 6,8 kb in het antwoord — een verwisseling van cijfers. **In de periode-2-versie van de opgave (eind november 2026) is dit gecorrigeerd: daar staat zowel in de vraag als in het antwoord 6,8 kb.** Houd die versie aan
  - Het nummer Figuur 3 wordt twee keer gebruikt: eerst voor het schema van de crossing-over, daarna voor de Cry1A(b)-blot
  - Het antwoord bij de extra signalen verwijst naar Figuur 4B, maar bedoelt het schema van de gesplitste cassette
  - Cheng et al. wordt één keer als 1989 geciteerd; het artikel is uit 1998
  - De laantjesnummering in de figuurlegenda's overlapt (6 t/m 9 en dan 9 en 10) en is op één plek onafgemaakt
  - GUS staat gespeld als β-gluceronidase; het is β-glucuronidase

### **Veelgemaakte fouten in Les 7**

  - Vergeten dat het DNA gedenatureerd moet zijn voordat een enkelstrengs probe kan binden
  - Een enzym kiezen dat aan beide zijden büiten het transgen knipt als je het aantal integraties wilt weten. Dan hebben alle integraties dezelfde bandgrootte
  - Een Southern blot gebruiken voor een vraag over hoeveelheid of expressie. Daarvoor heb je real-time PCR, Western blot of ELISA nodig
  - De controle met ongetransformeerd materiaal overslaan. Zonder die laan weet je niet of de probe aspecifiek bindt
  - Een gesplitste, niet-functionele cassette niet verwachten op de blot. De probe bindt nog steeds aan het achtergebleven stuk
  - De wasstringentie negeren: bij te mild wassen blijft de probe ook op bijna-passende sequenties zitten

### **Toets jezelf**

1.  Noem de zeven stappen van een Southern blot, van gelelektroforese tot detectie.
2.  Waarom moet het DNA gedenatureerd zijn voordat de probe kan binden?
3.  Welke twee membranen kun je gebruiken, en wat is het verschil?
4.  Wanneer hoef je het DNA na het blotten niet meer te fixeren?
5.  Wat is het verschil tussen klassiek capillair blotten en semi-droog blotten?
6.  Welke twee activiteiten van DNA-polymerase I zijn nodig voor nick translation?
7.  Waarom gebruik je bij random priming Klenow en niet het hele polymerase I?
8.  Hoe maak je een gelabelde ssRNA-probe, en waar moet je bij het kloneren op letten?
9.  Noem een isotoop en een niet-isotoop label, en hoe je elk detecteert.
10. Je hebt te veel achtergrond op je blot. Welke drie knoppen kun je omdraaien, en welke kant op?
11. Waarom verhoogt veel zout de Tm?
12. Waarvoor dient een prehybridisatiestap?
13. Wat bepaalt de grootte van een GUS-hybridisatiesignaal in BamHI-geknipt DNA van een transformant?
14. Waarom verschillen de bandgroottes tussen transformanten?
15. Je ziet in één plant vier banden van verschillende grootte met de GUS-probe. Wat concludeer je?
16. Hoe toon je aan dat een plasmide autonoom repliceert in plaats van geïntegreerd is? Noem twee manieren om het DNA voor te bereiden.
17. Waarom gebruik je voor de cassette-integriteit HindIII en niet BamHI?
18. Je verwacht 4,1 kb en ziet een band van 2,2 kb. Wat is er gebeurd?
19. Welke van de vijf vragen uit Deel C kun je níet met Southern blotting beantwoorden, en waarmee dan?
20. Waarom zie je een gesplitste, niet-functionele cassette nog steeds op de blot?
21. Waarvoor dienen GUS en hph op het Ti-plasmide?
22. Noem vier nadelen van Bt-rijst, waarvan minstens twee die niets met de insecten te maken hebben.

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Gelelektroforese, HCl (depurinering), NaOH (denaturatie), neutraliseren, blotten in 20× SSC, hybridiseren met de gelabelde probe, wassen en detecteren.
> 2.  Een probe kan alleen basenparen vormen met een enkelstrengs doel. Tegen dubbelstrengs DNA is geen plek vrij.
> 3.  Nitrocellulose is de klassieke, goedkopere keuze. Positief geladen nylon bindt nucleïnezuren sterker en geeft een feller signaal.
> 4.  Bij een alkalische transferbuffer; dan bindt het DNA tijdens de overdracht al covalent aan het membraan.
> 5.  Klassiek wordt het DNA meegevoerd door buffer die door de stapel omhoog wordt gezogen, in 6 tot 24 uur. Semi-droog gebeurt het met een elektrische stroom, in ongeveer 10 minuten.
> 6.  De 5' naar 3' exonuclease-activiteit, om de oude streng voor zich uit af te breken, en de polymerase-activiteit, om er een gelabelde streng voor terug te leggen.
> 7.  Klenow mist de 5' naar 3' exonuclease-activiteit. Het hele polymerase I zou de stukken probe die er al liggen weer opeten.
> 8.  Je kloneert je DNA tussen twee promotoren in een vector en transcribeert in vitro met bijvoorbeeld SP6-polymerase en één gelabeld NTP. Let op de oriëntatie: de probe moet antisense zijn ten opzichte van het mRNA.
> 9.  32P detecteer je met röntgenfilm of een scintillatieteller. Biotine detecteer je indirect, met streptavidine dat een kleurstof of een enzym meebrengt.
> 10. Temperatuur omhoog, zout omlaag, formamide erbij. En wassen na afloop onder diezelfde strengere omstandigheden.
> 11. Natriumionen schermen de negatieve lading van de ruggengraat af, zodat de strengen elkaar minder afstoten en de duplex stabieler is.
> 12. Die verzadigt de plekken op het membraan waar geen doel zit, zodat de probe daar niet aan blijft plakken.
> 13. De afstand tussen de vaste BamHI-site in het transformerende DNA en de eerstvolgende BamHI-site in het plantengenoom.
> 14. Omdat die tweede site per integratieplaats ergens anders ligt. T-DNA integreert via non-homologous end joining, dus zonder vaste doelplaats.
> 15. Vier integraties, op vier verschillende plaatsen in het genoom.
> 16. Breng het DNA ongeknipt op gel, of knip met een enzym dat niet in het plasmide knipt. Een autonoom plasmide geeft dan in alle transformanten dezelfde band, ter grootte van het plasmide.
> 17. HindIII knipt aan beide zijden van de cassette, dus beide grenzen liggen in het transformerende DNA en de verwachte grootte staat vast. Bij BamHI ligt één grens in het genoom en varieert de grootte juist.
> 18. De crossing-over heeft binnen de cassette plaatsgevonden, dus die is gesplitst en niet meer functioneel.
> 19. Vraag 4 (aantal kopieën per celkern) en vraag 5 (verband met expressie). Daarvoor gebruik je real-time PCR, en voor expressie ook Western blotting of ELISA.
> 20. De probe bindt nog steeds aan het achtergebleven stuk cryA, ook al is de cassette in tweeën gebroken.
> 21. GUS is het reportergen (β-glucuronidase) en hph geeft hygromycineresistentie, de selectiemarker.
> 22. Bijvoorbeeld: verspreiding naar wilde planten door kruisbestuiving, resistentie bij insecten, antibioticaresistentie in de voedselketen, afhankelijkheid van één leverancier voor zaaigoed, en een onnodige marker (GUS) in voedsel.

### **Bronnen bij Les 7**

Primaire bron: Les\_7\_hybridisatie\_DNA\_module\_jaar\_2\_periode\_2\_docentenversie.docx, Avans Hogeschool, LU1 Les 7, inclusief de uitwerkingen in de docentenversie.

Bron van de figuren en de casus: Cheng X., Sardana R., Kaplan H. en Altosaar I. (1998), Agrobacterium-transformed rice plants expressing synthetic cryIA(b) and cryIA(c) genes are highly toxic to striped stem borer and yellow stem borer, Proceedings of the National Academy of Sciences USA 95: 2767–2772. Figuur 2 en Figuur 3 van de opdracht zijn Figuur 2A en 2B uit dat artikel.

De algemene beschrijving van het Southern-blotprincipe en van T-DNA-integratie via non-homologous end joining staat niet in de opdracht en komt uit standaard moleculair-biologische leerstof; de opdracht zelf noemt alleen de non-homologous end joining, in de docentenuitleg bij vraag b.

## **Les 8 – Real-time PCR**

### **Waar de les over gaat**

Een gewone PCR vertelt je óf iets er is. Real-time PCR vertelt je hoevéél. Het verschil zit in het moment van meten: niet achteraf op een gel, maar tijdens de reactie, cyclus voor cyclus.

Deze les gaat over waarom dat nodig is, hoe je fluorescentie omzet in een getal, welke detectiechemie je kiest, en hoe je efficiëntie en Cq uitrekent.

> [!KERN] De kern in één zin
> De informatie over de starthoeveelheid zit in het **begin** van de curve, niet in het eind. Eindpunt-PCR meet precies op het moment dat die informatie al weg is.

### **Eindpunt-PCR: wat je wel en niet ziet**

Een typisch eindpunt-PCR-experiment: PCR-mix klaarmaken, amplificeren in een thermal cycler, product op gel analyseren, vaststellen of er een amplicon van de juiste grootte aanwezig is. Is dat er, dan was het doel-DNA in het monster aanwezig.

![Eén S-vormige amplificatiecurve (ΔRn tegen cyclus) met een stippellijn als threshold en vier omkaderde gebieden A tot en met D: A in de vlakke beginfase, B waar de curve de threshold kruist, C in het steile tot afvlakkende deel, D in het plateau](img/toets/dna-kraak-de-code/l89-amplificatieplot-fasen.svg =640x373)
*A = basislijn, B = begin van de exponentiële fase (hier meet je), C = lineaire fase, D = plateau. Eigen figuur.*

Wat de hoeveelheid detecteerbaar amplicon bepaalt:

  - Het aantal cycli in de reactie
  - Hoeveel template, dNTPs, DNA-polymerase, Mg2+, buffer en primers je toevoegt
  - Welk DNA-polymerase en welke buffer je gebruikt
  - Het GC-percentage van het product of van de primers
  - De annealingstemperatuur

Je gebruikt gewoonlijk 30 tot 40 cycli. In het voorbeeld van de slides is het amplicon na ongeveer 22 tot 25 cycli te onderscheiden, maar op gel alleen als het DNA-bindend agens genoeg onderscheid maakt tussen kleine concentratieverschillen.

#### **De twee fasen, en welke van de twee informatie bevat**

Dit is de kern van de hele les. Het begin van de exponentiële fase is direct afhankelijk van de hoeveelheid template: meer template, eerder begin. De plateaufase is juist grotendeels onafhankelijk van de hoeveelheid template.

Eindpunt-PCR meet in de plateaufase, en dus precies op het moment dat de informatie over de starthoeveelheid verdwenen is. Real-time PCR kijkt tijdens de reactie mee en ziet wanneer de exponentiële fase begint; daaruit leidt je af hoeveel template er was.

#### **Beperkingen van eindpunt-PCR**

  - Het product moet op gel geanalyseerd worden
  - Lage sensitiviteit: minder goed in het aantonen van aanwezigheid van template dan real-time PCR
  - Lage dynamic range: kan monsters met kleine verschillen niet onderscheiden
  - Niet kwantitatief, omdat de amplicons meestal tot in de plateaufase geamplificeerd zijn

### **Real-time PCR: voor- en nadelen**

Voordelen:

  - Real-time monitoring van de amplificatie, dus kwantitatief
  - Geen post-PCR-bewerking van de producten: hoge throughput en laag contaminatierisico
  - Dynamic range tot 10^10 keer groter dan bij eindpunt-PCR, en dus zeer sensitief

Nadelen:

  - Relatief hoge apparatuurkosten
  - Vraagt aanzienlijke technische expertise; kleine fouten worden makkelijk gedetecteerd
  - De experimentopzet is uitgebreider, met validatie van de PCR-efficiëntie
  - Dataverwerking vraagt specifieke software


![Real-time PCR-apparaat met uitgeschoven lade voor een 96-wells plaat](img/toets/dna-kraak-de-code/qpcr-apparaat.jpg =533x400)
*Een real-time PCR-apparaat met de lade voor een 96-wells plaat. Foto: Ca.garcia.s, CC BY-SA 4.0, Wikimedia Commons.*

### **MIQE: de terminologie die je moet gebruiken**

De MIQE-richtlijnen geven specificaties voor de minimale informatie die je over een qPCR-experiment rapporteert, zodat anderen het relevant, nauwkeurig en juist kunnen interpreteren en kunnen reproduceren.

De voorgeschreven termen, met wat je níet moet gebruiken:

  - Cq, de quantification cycle: de fractionele PCR-cyclus die voor kwantificering gebruikt wordt. Gebruik niet de leveranciersnamen threshold cycle (Ct), crossing point (Cp) of take-off point (TOP)
  - Reference genes: de genen voor normalisatie in RT-qPCR. Gebruik niet de term housekeeping genes
  - Quantification, niet quantitation
  - Hydrolysis probes, niet TaqMan probes
  - Dual hybridization probes: de juiste naam voor LightCycler-type probes

### **De PCR-soorten uit elkaar houden**

Dit is een klassieke verwarringsvraag, omdat RT twee dingen kan betekenen. In RT-PCR staat RT voor reverse transcription, niet voor real-time.

  - PCR: amplificatie van DNA
  - RT-PCR: amplificatie van cDNA, gemaakt uit RNA (RT = reverse transcription)
  - real-time PCR: kwalitatieve of kwantitatieve amplificatie van DNA of cDNA in een real-time PCR-machine
  - qPCR: kwantitatieve real-time PCR van DNA of cDNA; een vorm van real-time PCR
  - real-time RT-PCR: kwalitatieve of kwantitatieve amplificatie van RNA met reverse transcriptase gevolgd door real-time PCR; kan in één stap
  - RT-qPCR: reverse transcription-qPCR, dus kwantitatieve real-time PCR van RNA

### **Van ruwe fluorescentie naar een bruikbaar signaal: R, Rn en ΔRn**

Drie niveaus, elk met een eigen correctie:

  - R: de fluorescentie zonder normalisatie, de ruwe data
  - Rn, het genormaliseerde reportersignaal = emissie-intensiteit van de reporter gedeeld door de emissie van de passieve referentie. Dit corrigeert voor verschillen in reactievolume per well
  - ΔRn = Rn min de achtergrond, gemeten in de No Template Control (NTC). Dit corrigeert voor achtergrondruis

#### **De passieve referentiekleurstof**

Een passieve referentie, bijvoorbeeld ROX (carboxy-X-rhodamine), is een fluorofoor die:

  - niet betrokken is bij de PCR-reactie
  - geen enkele relatie heeft met de hoeveelheid DNA in de well
  - een constant, niet-veranderend fluorescentiesignaal geeft tijdens de PCR

Je voegt hem toe om te normaliseren voor kleine verschillen in volume tussen wells en voor verschillen in optisch pad, dus de afstand van de well tot de detector. Verschillende real-time PCR-systemen vragen verschillende optimale ROX-concentraties, door hun verschillende optische configuraties.

### **Detectiechemie 1: SYBR Green**

Je moet de groei van je product kunnen zien. De goedkoopste manier: een kleurstof die oplicht zodra hij aan dubbelstrengs DNA zit.

![Twee panelen: SYBR Green geeft signaal bij zowel het amplicon als een primerdimeer, een probe alleen bij het amplicon.](img/figuren/dna-les08-sybr-of-probe.svg =642x328)
*SYBR Green bindt elk dubbelstrengs DNA; een probe is kieskeurig. Eigen figuur.*

#### **Hoe een kleurstof aan DNA gaat zitten**

| Manier | Wat er gebeurt |
| :- | :- |
| Intercalatie | De kleurstof schuift tussen de basenvlakken en vervormt het DNA flink |
| Groevebinding | De kleurstof gaat in een groeve liggen, zonder grote vormverandering |

De **major groove** is breed genoeg voor eiwitten zoals transcriptiefactoren en telt mee bij replicatie en transcriptie. De **minor groove** is smaller en doet daar veel minder aan mee. Groevebinders gaan meestal in de minor groove zitten, en SYBR Green ook.

DNA-bindende kleurstoffen zijn vaak mutageen, maar niet allemaal even sterk. Met de Ames-test is vastgesteld dat SYBR Green I minder mutageen is dan ethidiumbromide.

#### **Hoe SYBR Green signaal geeft**

Los in oplossing fluoresceert SYBR Green nauwelijks. Zodra het aan dubbelstrengs DNA bindt, schiet de fluorescentie omhoog. Je exciteert bij 490 nm en meet bij 520 nm, tijdens de **elongatiefase**, want dan is er dubbelstrengs product.

| Voordeel | Nadeel |
| :- | :- |
| Werkt voor elke dsDNA-sequentie | {rood:Niet specifiek}: primerdimeren en aspecifieke producten lichten ook op |
| Geen probe nodig, dus goedkoop | Een langer amplicon geeft een sterker signaal, want er zijn meer bindplaatsen |

### **Smeltcurve-analyse: verplicht bij SYBR Green**

Omdat SYBR Green alles bindt wat dubbelstrengs is, moet je achteraf controleren of je één product hebt gemaakt of meer. Hoe het werkt:

1.  Aan het eind van de real-time PCR zit SYBR Green aan het product gebonden en fluoresceert
2.  De temperatuur wordt langzaam verhoogd
3.  Bij de smelttemperatuur daalt de fluorescentie snel, omdat dsDNA enkelstrengs wordt en SYBR Green dissocieert
4.  Verschillende producten hebben verschillende smeltcurves, dus dat gebeurt bij verschillende temperaturen

Één amplicon geeft een vloeiende curve. Twee amplicons geven een knik in de curve.

![Smeltpiekdiagram (-dF/dT tegen temperatuur) met een hoge piek bij 84 °C en een kleinere piek bij 74 °C](img/toets/dna-kraak-de-code/smeltpiek.svg =640x363)
*De piek bij 84 °C is het amplicon. De kleinere piek bij 74 °C wijst op een korter product, zoals primerdimeren; controleer of hij ook in de NTC zit. Eigen figuur.*

#### **Van smeltcurve naar smeltpiek**

Een knik in de smeltcurve is moeilijk te zien en te interpreteren. Daarom wordt de curve omgezet in een grafiek van het verschil in fluorescentie over kleine naast elkaar liggende temperatuurintervallen: tussen 51 en 52 graden, tussen 52 en 53, en zo verder. Valt een smelttemperatuur in een interval, dan zie je daar een grote verandering, die als piek verschijnt. Meerdere producten geven dus meerdere pieken.

#### **Wat je met de smeltpiek opspoort**

Twee veelvoorkomende problemen zijn op deze manier te herkennen, omdat SYBR Green elk dubbelstrengs DNA detecteert:

  - gDNA-contaminatie: naast de cDNA-piek verschijnt een piek van genomisch DNA. Die pieken kunnen deels overlappen
  - Primerdimeren: naast de monsterpiek verschijnt een piek die ook in de NTC zichtbaar is. Ook hier is overlap mogelijk

Een piek die ook in de NTC zit, kan onmogelijk van je template komen. Dat is de snelste manier om primerdimeren te herkennen.

### **Detectiechemie 2: probes en FRET**

Een probe is kieskeuriger: hij bindt alleen op jouw sequentie, dus een dimeer blijft donker. Alle probes werken op **FRET**: zit een quencher dicht bij een reporter, dan slikt hij diens signaal op. Pas als die twee uit elkaar komen, zie je licht.

Er zijn twee hoofdtypen, en ze verschillen op één punt dat je moet onthouden.

| | Hydrolyseprobe | (Duale) hybridisatieprobe |
| :- | :- | :- |
| Wat er met de probe gebeurt | {rood:Wordt kapotgeknipt} | {groen:Blijft heel} |
| Wat het signaal losmaakt | Het 5' naar 3' exonuclease van Taq | De probes komen head-to-tail naast elkaar te liggen |
| Je meet in de | Elongatiefase | Annealingfase |
| Hoe je exciteert en meet | Reporter direct | Exciteren op de donor, meten op de acceptor |

> [!TIP] Het ezelsbruggetje
> Hydrolyse = **h**akken: de probe gaat kapot, dus je meet als het polymerase langskomt, in de elongatie. Hybridisatie = **h**echten: de probe blijft heel en geeft signaal juist terwijl hij hecht, in de annealing.

#### **Hoe een hydrolyseprobe werkt**

![Drie stappen: de intacte probe met reporter en quencher naast elkaar, Taq dat de probe doorknipt, en de losgekomen reporter die oplicht.](img/figuren/dna-les08-hydrolyse-probe.svg =984x328)
*De hydrolyseprobe in drie stappen. Eigen figuur.*

1.  De probe hecht aan zijn doel. Reporter en quencher zitten vlak bij elkaar, dus er komt geen licht uit
2.  Het polymerase loopt tegen de probe aan, duwt hem los en knipt hem door met zijn 5' naar 3' exonuclease
3.  De reporter drijft weg van de quencher en gaat fluoresceren

Elke nieuwe streng maakt dus één reporter vrij. Het signaal loopt daarmee gelijk op met de hoeveelheid product.

#### **Molecular beacons en scorpion probes**

![Links een molecular beacon die opengaat als de loop aan het doel bindt, rechts een scorpion probe die vastzit aan de primer.](img/figuren/dna-les08-beacon-scorpion.svg =642x328)
*Twee hybridisatieprobes met een haarspeld. Eigen figuur.*

Een **molecular beacon** is 25 tot 40 nucleotiden lang en vouwt zich tot een haarspeld:

  - De 5 tot 6 nucleotiden aan het 5'- en het 3'-uiteinde zijn complementair aan elkaar en vormen de **stam**
  - Daartussen zit de **loop** van 15 tot 30 nucleotiden, die complementair is aan je doel
  - De reporter zit op het 5'-uiteinde, de quencher op het 3'-uiteinde

Zolang de stam dicht is, zitten reporter en quencher naast elkaar en zie je niets. Bindt de loop aan het doel, dan trekt de haarspeld open en komen ze uit elkaar. Beacons gaan niet kapot tijdens de PCR, geven weinig achtergrond en zijn heel specifiek.

> [!LET OP] Fout op de slides
> Daar staat dat de complementaire uiteinden de loop vormen en de haarspeld het doelcomplementaire deel bevat. Dat is omgedraaid. De complementaire uiteinden zijn de **stam**; de **loop** past op je doel. Alleen zo werkt het mechanisme ook.

Een **scorpion probe** is hetzelfde idee, maar de probe zit vast aan de primer:

1.  De haarspeldprimer bindt aan het template en wordt verlengd
2.  Daarbij ontstaat op diezelfde streng de sequentie waar de loop op past
3.  Na de volgende denaturatie en annealing vouwt de loop om naar dat stuk op zijn eigen streng; reporter en quencher raken van elkaar los
4.  Een **PCR-blocker** net na de quencher voorkomt dat het polymerase van de tegenoverliggende streng er doorheen leest

Omdat de probe fysiek aan het product vastzit, hoeft hij niet eerst zijn doel te zoeken. De annealing- en detectiestap kan daarom heel kort zijn.

### **De Cq-waarde bepalen**

  - Baseline: het fluorescentiesignaal tijdens de eerste cycli, dus de ruis
  - Threshold: de grens waarboven het signaal significant boven de baseline uitkomt
  - Cq: de PCR-cyclus waarin het signaal de thresholdwaarde overschrijdt

De Cq-waarde is omgekeerd proportioneel aan de hoeveelheid doel-DNA in het monster. Hoe hoger de Cq, hoe mínder template als input is gebruikt.

![Vier amplificatiecurves (stalen A tot en met D) met een horizontale drempellijn; A kruist de drempel het eerst, D het laatst](img/toets/dna-kraak-de-code/amplificatiecurves.svg =640x373)
*Staal A kruist de drempel het eerst: laagste Cq, dus de meeste template. Staal D heeft de minste. Eigen figuur.*

### **Dynamic range en efficiëntie**

Om van een Cq een hoeveelheid te maken, heb je een ijklijn nodig: een verdunningsreeks waarvan je de concentraties kent.

![Grafiek van Cq tegen log(aantal kopieën) met vier meetpunten op een dalende rechte lijn, en de formule E = 10^(-1/slope).](img/figuren/dna-les08-standaardcurve.svg =960x330)
*De standaardcurve. Uit de steilheid van de lijn volgt de efficiëntie. Eigen figuur.*

  - **Dynamic range**: de laagste en hoogste concentratie die nog op de rechte lijn liggen
  - **Efficiëntie**: met welke factor het product per cyclus vermenigvuldigt, binnen het exponentiële deel
  - **Slope**: de richtingscoëfficiënt van die lijn, en dus de maat voor de efficiëntie

> [!LET OP] Een te mooie efficiëntie is een alarmbel
> Boven de 110 procent kan niet: meer dan verdubbelen per cyclus bestaat niet. Zie je dat toch, dan zit er een pipetteerfout in je reeks of een remmer in je laagste verdunning. Zitten er remmers in, dan ligt de lijn ook niet meer recht.

### **Rekenen met real-time PCR**

#### **Hoeveel moleculen heb je na afloop?**

Bij een perfecte PCR verdubbelt het product elke cyclus:

> N\_t = N\_0 × 2^cycli

Start je met 10 kopieën, dan heb je na 37 cycli 10 × 2³⁷ ≈ {groen:1,37 × 10¹² kopieën}.

In de praktijk is de efficiëntie zelden 100 procent. Dan gebruik je:

> N\_t = N\_0 × (1 + E)^cycli

waarin E de efficiëntie als **fractie** is. Bij 100 procent is E = 1, dus (1+1) = 2 en je hebt de eerste formule terug. Bij 80 procent is E = 0,8, dus de factor is 1,8.

#### **Waarom tien procent zo veel uitmaakt**

Twee reacties, beide met 100 kopieën en 30 cycli:

| Efficiëntie | Berekening | Resultaat |
| :- | :- | :- |
| 90 % | 100 × 1,9³⁰ | {groen:2,3 × 10¹⁰} |
| 80 % | 100 × 1,8³⁰ | {groen:4,6 × 10⁹} |

Tien procentpunt verschil levert na 30 cycli ruim {oranje:5 keer} zoveel product op. Omdat elke primerset zijn eigen efficiëntie heeft, moet je daarvoor corrigeren voordat je twee assays met elkaar vergelijkt.

#### **De efficiëntie uit de slope halen**

> E = 10^(−1 / slope)

Voorbeeld met slope −3,703:

1.  10^(−1 / −3,703) = 10^0,270 = 1,862
2.  Dat is de **amplificatiefactor**. De efficiëntie is 1,862 − 1 = {groen:86,2 procent}

> [!LET OP] Factor of fractie?
> In N\_t = N\_0 × (1+E)^cycli is E de **fractie** (0,862). Maar 10^(−1/slope) geeft de **factor** (1,862). De slides noemen ze allebei E. Reken dus eerst uit wat je in handen hebt, en trek er 1 af als je het percentage wilt.

Bij 100 procent efficiëntie is de factor 2, en dan is de slope −1 / log(2) = −3,32. Een slope van {oranje:ongeveer −3,3} is dus wat je wilt zien.

#### **Uitgewerkte opgave: efficiëntie en Cq**

Gegeven: een verdunningsreeks met slope −3,364 en een snijpunt met de y-as van 42,90. Dat snijpunt is de Cq bij N\_0 = 1, dus het detectielimiet.

**De efficiëntie:**

> E = 10^(−1 / −3,364) = 10^0,297 = 1,982 → {groen:98 procent}

**De Cq bij 10⁹ kopieën.** De x-as is logaritmisch, dus je mag gewoon y = ax + b invullen:

> Cq = −3,364 × log(10⁹) + 42,90 = −3,364 × 9 + 42,90 = −30,276 + 42,90 = {groen:12,62}

> [!LET OP] Het antwoordmodel klopt hier niet
> De docentenversie geeft {rood:12,90}. Dat volgt niet uit deze getallen; daarvoor zou het intercept 43,18 moeten zijn. Schrijf de tussenstap −3,364 × 9 = −30,276 op, dan is je antwoord verdedigbaar wat er ook in het model staat.

### **Waarom PCR niet puur exponentieel is**

Zuiver exponentiële amplificatie zou onbeperkt doorgaan. De werkelijke opbrengst van een PCR hangt af van de capaciteit van het systeem, dus van hoeveel moleculen de reactie kan maken. Op een bepaald moment vlakt de exponentiële fase af en ontstaat het plateau. De amplificatie is daardoor niet exponentieel maar logistisch.

In het experiment op de slides is het template 10 tot 10.000 keer verdund (10^-1 tot 10^-4), maar varieert de hoeveelheid PCR-product veel minder dan de voorspelde factor 10^4.

#### **Oorzaken van het plateau-effect**

1.  Substraatuitputting: dNTPs of primers raken op
2.  Stabiliteit van de reagentia (dNTPs, enzym), vooral bij de denaturatietemperatuur
3.  Eindproductinhibitie door pyrofosfaat, duplex-DNA en het aantal moleculen in de reactie
4.  Competitie om reagentia door aspecifieke producten of primerdimeren
5.  Reannealing van PCR-product bij concentraties boven 10^-8 M, wat de extensiesnelheid of processiviteit van Taq beïnvloedt
6.  Incomplete denaturatie en strengscheiding van het product bij hoge productconcentraties
7.  Inhibitie van het DNA-polymerase door contaminatie

### **Toepassingen**

#### **Genexpressie meten**

De route is: RNA-extractie, reverse transcriptie, real-time PCR. Hoge expressie van gen A geeft meer mRNA, dus meer cDNA, dus een lage Cq-waarde. Lage expressie geeft een hoge Cq-waarde.

Het probleem: het verschil dat je meet hangt ook af van de RNA-extractie, die per monster anders kan uitvallen. Daarom meet je een referentiegen mee, waarvan de expressie constant is. Het referentiegen corrigeert voor de verschillen in RNA-extractie, zodat het overblijvende verschil echt expressieverschil is. Volgens MIQE heet dit een reference gene en niet een housekeeping gene.

#### **SNP- en variantdetectie met HRM**

High Resolution Melting. Zelfs de verandering van één A-T-paar naar een G-C-paar is met smeltcurve-analyse te detecteren. Mutaties zijn te zien als een kleine verschuiving in Tm of als een verandering in de vorm van de curve. Toepassingen: mutation discovery of gene scanning, mutatieanalyse, SNP-detectie en methylatie-analyse.

Het voorbeeld uit een diagnostisch laboratorium betreft G20210A protrombine en G1691A factor V Leiden, waarbij homozygoot wildtype, heterozygoot en homozygoot mutant van elkaar te onderscheiden zijn.

> [!KERN] Belangrijk
> De slide met de uitleg over HRM-curve-analyse is in de docentenversie gemarkeerd als EXTRA, geen onderdeel van de toets. De twee voorafgaande HRM-slides dragen die markering niet. Vraag na of het hele HRM-blok buiten de toets valt of alleen die ene slide.

### **Voorbereidingsvragen VB8.1 en VB8.2**

VB8.1 gaat over wat de hoeveelheid detecteerbaar amplicon bepaalt, hoeveel cycli je gebruikt, en na hoeveel cycli je de vier monsters in Figuur 1 kunt onderscheiden. De antwoorden staan hierboven onder Eindpunt-PCR: de genoemde factoren, 30 tot 40 cycli, en ongeveer 22 tot 25 cycli, op gel alleen zichtbaar als het DNA-bindend agens voldoende onderscheid maakt.

VB8.2 vraagt wat het plateau-effect veroorzaakt. Het antwoord is de lijst met zeven oorzaken hierboven.

### **Fouten en aandachtspunten in de slides**

  - De uitkomst 12,90 bij de Cq-opgave is onjuist; met de gegeven slope en intercept is het 12,62
  - Bij molecular beacons zijn stam en loop verwisseld in de beschrijving
  - E wordt in twee betekenissen gebruikt: als amplificatiefactor (1,862) en als efficiëntiefractie (0,862)
  - De markering EXTRA, geen onderdeel van de toets staat op één HRM-slide, niet op het hele HRM-blok
  - Dynamic range tot 10^10 staat op de slide geschreven als 1010; dat is een exponent, geen getal

### **Veelgemaakte fouten in Les 8**

  - Eindfluorescentie gebruiken in plaats van de Cq. Alleen de exponentiële fase is kwantitatief
  - Het teken van de slope of de richting van ΔΔCq kwijtraken. Een lágere Cq betekent méér startmateriaal
  - Cq-waarden uit assays met verschillende efficiëntie zonder correctie vergelijken
  - De smeltcurve-analyse bij SYBR Green overslaan, of de Cq van een reactie met twee smeltpieken toch rapporteren
  - De no template control of de controle zonder reverse transcriptase weglaten
  - Ct of Cp schrijven. MIQE schrijft de neutrale term Cq voor
  - Een efficiëntie boven 110 procent als „extra goed” lezen; dat wijst eerder op inhibitie of een pipetteerfout in de reeks

### **Toets jezelf**

1.  Waarom is eindpunt-PCR niet kwantitatief?
2.  Welke van de twee PCR-fasen hangt af van de hoeveelheid template, en welke niet?
3.  Noem vier beperkingen van eindpunt-PCR.
4.  Noem drie voordelen en drie nadelen van real-time PCR.
5.  Waar staat RT voor in RT-PCR, en waar níet voor?
6.  Wat is het verschil tussen real-time PCR en qPCR?
7.  Wat betekent Cq, en welke drie termen mag je er volgens MIQE niet voor gebruiken?
8.  Wat is het verschil tussen R, Rn en ΔRn, en waarvoor corrigeert elke stap?
9.  Waarom voeg je ROX toe, en waarom mag het geen relatie hebben met de hoeveelheid DNA?
10. Wat is het verschil tussen intercalatie en groove binding?
11. Waarom is een smeltcurve-analyse verplicht bij SYBR Green, en niet bij een hydrolyseprobe?
12. Je ziet in de smeltpiekgrafiek twee pieken, waarvan één ook in de NTC zit. Wat concludeer je?
13. In welke fase van de PCR detecteer je met een hydrolyseprobe, en in welke met een hybridisatieprobe? Waarom verschilt dat?
14. Beschrijf hoe FRET bij een hydrolyseprobe tot een signaal leidt.
15. Welk deel van een molecular beacon is complementair aan het target: de stam of de loop?
16. Waarvoor dient de PCR-blocker in een scorpion probe?
17. Wat is het verschil tussen baseline en threshold?
18. Monster A heeft Cq = 18, monster B Cq = 27. In welk monster zat meer template?
19. Je vindt een slope van -3,10. Is dat een efficiëntie boven of onder 100 procent? Reken na.
20. Bereken de efficiëntie bij een slope van -3,50.
21. Je start met 50 kopieën en hebt een efficiëntie van 85 procent. Hoeveel moleculen na 25 cycli?
22. Waarom levert 10 procent meer efficiëntie na 30 cycli een factor 5 verschil op?
23. Noem vijf oorzaken van het plateau-effect.
24. Waarom is PCR-amplificatie logistisch en niet exponentieel?
25. Waarom meet je bij genexpressie een referentiegen mee, en waarvoor corrigeert dat?
26. Welke vier toepassingen heeft HRM?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Je meet in de plateaufase, en daar is de hoeveelheid product niet meer afhankelijk van hoeveel template je begon.
> 2.  Het begin van de exponentiële fase hangt af van de template: meer template betekent eerder beginnen. De plateaufase niet.
> 3.  Je moet het product op gel bekijken, de gevoeligheid is laag, de dynamic range is klein en het is niet kwantitatief.
> 4.  Voordelen: kwantitatief, geen bewerking achteraf (dus minder contaminatie en hoge doorzet), en een enorm meetbereik. Nadelen: dure apparatuur, veel technische kennis nodig en een uitgebreidere opzet met efficiëntievalidatie.
> 5.  Voor reverse transcription. Níet voor real-time.
> 6.  qPCR is de kwantitatieve vorm van real-time PCR. Real-time PCR kan ook alleen kwalitatief gebruikt worden.
> 7.  Quantification cycle. Niet Ct (threshold cycle), Cp (crossing point) of TOP (take-off point).
> 8.  R is de ruwe fluorescentie. Rn is R gedeeld door de passieve referentie en corrigeert voor volumeverschillen per well. ΔRn is Rn min de achtergrond uit de NTC en corrigeert voor ruis.
> 9.  Om te corrigeren voor kleine volumeverschillen en voor verschillen in optisch pad. Zou het signaal met de hoeveelheid DNA meebewegen, dan kun je er niet mee delen.
> 10. Bij intercalatie schuift de kleurstof tussen de basenvlakken en vervormt het DNA. Bij groevebinding gaat hij in een groeve liggen, zonder grote vormverandering.
> 11. SYBR Green bindt élk dubbelstrengs DNA, dus je moet achteraf controleren of je één product hebt. Een probe bindt alleen je doel, dus dat is niet nodig.
> 12. De piek die ook in de NTC zit kan niet van je template komen: dat zijn primerdimeren.
> 13. Hydrolyseprobe in de elongatiefase, want dan knipt Taq hem door. Hybridisatieprobe in de annealingfase, want dan liggen de probes naast elkaar.
> 14. In de intacte probe dooft de quencher de reporter via FRET. Taq knipt de probe met zijn 5' naar 3' exonuclease, de reporter komt los en gaat fluoresceren.
> 15. De loop.
> 16. Die voorkomt dat het polymerase van de tegenoverliggende streng door de probe heen leest.
> 17. De baseline is het signaal van de eerste cycli, dus de ruis. De threshold is de grens waarboven het signaal daar significant bovenuit komt.
> 18. In A. Een lagere Cq betekent meer startmateriaal; het verschil van 9 cycli komt neer op ongeveer 500 keer zoveel.
> 19. 10^(1/3,10) = 2,10, dus 110 procent: bóven de 100. Dat is verdacht en wijst eerder op een fout in de reeks of op remming.
> 20. 10^(1/3,50) = 1,93, dus ongeveer 93 procent.
> 21. 50 × 1,85²⁵ ≈ 2,4 × 10⁸ moleculen.
> 22. Omdat de efficiëntie in de macht staat: 1,9³⁰ gedeeld door 1,8³⁰ is ruim 5.
> 23. Substraat raakt op, reagentia worden onstabiel, eindproducten remmen (pyrofosfaat, duplex-DNA), aspecifieke producten concurreren om reagentia, product hybridiseert weer met zichzelf, denaturatie wordt onvolledig, en verontreinigingen remmen het polymerase.
> 24. Omdat de reactie een begrensde capaciteit heeft: op een gegeven moment vlakt de groei af en ontstaat een plateau.
> 25. Omdat de RNA-extractie per monster anders kan uitvallen. Het referentiegen corrigeert daarvoor, zodat wat overblijft echt expressieverschil is.
> 26. Mutation discovery of gene scanning, mutatieanalyse, SNP-detectie en methylatie-analyse.

### **Bronnen bij Les 8**

Primaire bron: Les\_8\_Real-time\_PCR\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 8, inclusief de docentinstructies en de uitgewerkte voorbereidingsvragen.

Bronnen die op de slides worden aangehaald: de MIQE-richtlijnen voor qPCR-rapportage; Bio-Rad over ROX passive reference dye en over primer- en probechemieën; Singer et al., Mutation Research 1999, 439: 37-47, over de mutageniteit van SYBR Green I, met Ames-testresultaten van Molecular Probes; IDT (Integrated DNA Technologies) over het interpreteren van smeltcurves en over SYBR Green assay-troubleshooting; Thermo Fisher Scientific, Real-time PCR handbook en de real-time PCR-toepassingenpagina; Van den Bergh et al., Clinical Chemistry 2000, 46: 1191, over HRM-genotypering van protrombine G20210A en factor V Leiden; Chen et al., 2005; Memorial University of Newfoundland over major en minor groove.

De rekencontrole op de uitkomst 12,62 tegenover de 12,90 in de docentenversie, en de correctie op de stam-loopbeschrijving bij molecular beacons, zijn eigen verificaties bij deze samenvatting en staan niet in de slides.

## **Les 9 – Next generation sequencing**

### **Waar de les over gaat**

Sanger leest één fragment per capillair, hooguit 96 tegelijk. Een menselijk genoom van 3,3 miljard basen zou op die manier jaren kosten. Next generation sequencing lost dat op door miljoenen fragmenten **tegelijk** te lezen.

In deze les zie je welke vier aanpassingen daarvoor nodig waren, hoe de vier platforms hun signaal meten, en waarvoor je welke generatie kiest.

### **Van eerste naar tweede generatie: vier aanpassingen**

Dit is VB9.1 en een kernvraag van de les. Om van eerstegeneratie- naar tweedegeneratiesequencing te komen waren vier aanpassingen nodig:

1.  Repeated cycling: herhaalde denaturatie en synthese van DNA-fragmenten
2.  Massive parallel sequencing: duizenden fragmenten tegelijk sequencen
3.  Methoden om binnenkomende nucleotiden aan de keten toe te voegen, met gelabelde of ongelabelde dNTPs afhankelijk van de methode, plus detectiemethoden om die inbouw te meten
4.  Immobilisatie van oligo's en het invangen van fragmenten, op een glasplaatje of flowcell, of op basis van emulsie-PCR

> [!KERN] Waarom dit nodig was
> Sanger leest één fragment per capillair, maximaal 96 tegelijk. Wil je een heel genoom lezen, dan moet je parallel kunnen werken, en dan moeten de fragmenten vastzitten op een vaste plaats zodat je per positie kunt uitlezen welke base er is ingebouwd.

### **De indeling: tweede en derde generatie**

Tweede en derde generatie heten samen next generation sequencing. Het verschil zit in wat je meet.

  - {blauw:Tweede generatie} meet de **synthese** van een kopie: Sequencing By Synthesis (SBS). Daarvoor heb je veel identieke kopieën nodig
  - {paars:Derde generatie} meet **één molecuul** rechtstreeks: Single Molecule Sequencing (SMS). Geen kopieën nodig

![Vier panelen: Illumina meet licht, Ion Torrent meet pH, PacBio meet een lichtflits in een ZMW, Nanopore meet een dip in de ionenstroom.](img/figuren/dna-les09-platforms.svg =642x650)
*De vier platforms en wat elk eigenlijk meet. Eigen figuur.*

| Platform | Generatie | Principe | Wat de sensor meet |
| :- | :- | :- | :- |
| Illumina | {blauw:Tweede} | SBS | Fluorescentie, per cluster gefotografeerd |
| Ion Torrent | {blauw:Tweede} | SBS | Een H⁺-ion, dus een pH-sprong, omgezet in spanning |
| PacBio | {paars:Derde} | SMS | Een lichtflits per ingebouwde base |
| Oxford Nanopore | {paars:Derde} | SMS | Een verstoring van de elektrische stroom |

### **Library preparation**

De algemene stappen, met RNA of DNA als input:

1.  Fragmentatie
2.  cDNA-synthese, alleen bij RNA-input
3.  Adaptor- en barcode-PCR
4.  PCR clean-up
5.  Quality check
6.  Multiplexen, dus poolen van meerdere monsters

#### **Wat adapters doen**

Een adapter is een kort, synthetisch, dubbelstrengs DNA- of RNA-molecuul met een bekende sequentie, dat aan de uiteinden van andere DNA-fragmenten wordt gezet. Hun functies:

  - De DNA-fragmenten uit stap 1 of 2 binden
  - Bindplaatsen leveren voor hybridisatie aan de complementaire primers op beads of de glasplaat
  - Een bindplaats leveren voor PCR-amplificatie
  - De barcode introduceren

De barcode is een {oranje:unieke sequentie per monster}, die multiplexen mogelijk maakt. Daardoor kun je meerdere monsters in één run stoppen en achteraf de reads weer per monster uitsorteren.

### **Klonale amplificatie: waarom één molecuul niet genoeg is**

Een enkele base-inbouw geeft te weinig licht om te zien. Daarom maakt de tweede generatie eerst duizenden identieke kopieën op één plek, zodat ze samen één meetbaar signaal geven. Dat heet klonale amplificatie.

| Route | Hoe het gaat | Gebruikt door |
| :- | :- | :- |
| Emulsie-PCR | Elk fragment krijgt zijn eigen bead in een waterdruppeltje in olie, en wordt daar gekopieerd tot de bead bedekt is | Ion Torrent |
| Bridge amplification | Het fragment buigt om op een veld van oligo's op de glasplaat en wordt daar gekopieerd tot een cluster | Illumina |

![Drie stappen: het fragment hecht met zijn adapter aan een oligo op de plaat, buigt om tot een brug en wordt gekopieerd tot een cluster.](img/figuren/dna-les09-bridge-amplificatie.svg =984x348)
*Bridge amplification: van één fragment naar een cluster van duizenden. Eigen figuur.*

De derde generatie slaat deze stap over: die meet het molecuul zoals het is. Dat heet **native sequencing**.

| Methode | Status |
| :- | :- |
| Sequencing by synthesis (Illumina) | {groen:Doorontwikkeld} |
| Proton sequencing (Ion Torrent) | {groen:Doorontwikkeld} |
| Pyrosequencing (Roche 454) | {rood:Gestopt} |
| Sequencing by ligation (SOLiD) | {rood:Gestopt} |

### **Illumina**

#### **De flowcell**

De flowcell is een platte glasplaat met een veld van korte oligo's die passen op de adapters aan je fragmenten. Elk fragment hecht daaraan en groeit via bridge amplification uit tot een cluster van identieke moleculen, zodat er genoeg signaal is om te meten.

![Illumina MiSeq-sequencer op een labtafel](img/toets/dna-kraak-de-code/ngs-sequencer.jpg =533x400)
*Een Illumina MiSeq. Foto: Konrad Förstner, CC0, Wikimedia Commons.*

#### **Eén base per cyclus, dankzij een omkeerbaar blokje**

![Drie stappen: een gelabelde base met een blokje op de 3'-OH wordt ingebouwd, de camera fotografeert de kleur per cluster, en daarna worden kleur en blokje er chemisch af gehaald.](img/figuren/dna-les09-illumina-cyclus.svg =984x328)
*Eén Illumina-cyclus. Het blokje op de 3'-OH zorgt dat er per ronde precies één base bij komt. Eigen figuur.*

Alle vier de nucleotiden worden elke cyclus aangeboden, want elk draagt zijn eigen kleur. Toch wordt er per ronde maar één ingebouwd: op de 3'-OH zit een **blocking group**, en zolang die er zit kan het polymerase niet verder.

> [!KERN] De parallel met Sanger
> Ook bij Sanger stopt de synthese doordat de 3'-positie niet beschikbaar is. Het verschil: een ddNTP is **definitief**, het blokje van Illumina is **tijdelijk en omkeerbaar**. Daarom kun je bij Illumina na elke foto weer verder lezen.

Eerst wordt de forward-streng gelezen, daarna de reverse. Elke cyclus bestaat uit vijf stappen:

1.  Het polymerase bouwt één gelabeld, geblokkeerd nucleotide in
2.  Wat niet is ingebouwd, wordt weggewassen
3.  De flowcell wordt gefotografeerd: per cluster zie je één kleur
4.  De fluorescente groep wordt chemisch afgesplitst
5.  De 3'-OH wordt gedeblokkeerd, en de volgende cyclus begint

### **Ion Torrent**

#### **Opzet**

De flowcell is een chip met miljoenen wells. Het DNA in het monster wordt gefragmenteerd en elk fragment wordt aan zijn eigen bead gehangen en gekopieerd tot het de bead bedekt; dat is de klonale amplificatie via emulsie-PCR. De beads met klonaal geamplificeerd DNA worden over de chip verdeeld, zodat elke bead apart in een well komt. De sequencer overstroomt de chip daarna achtereenvolgens met nucleotiden om het base calling te starten.

#### **Detectie**

Per sequencingronde wordt een oplossing met één nucleotide aan de well toegevoegd:

  - Inbouw van de base geeft afgifte van een H+-ion, wat de pH van de oplossing in de well verandert
  - Die pH-verandering wordt gemeten via een metaaloxide-sensorlaag op de bodem van de well, die de pH-verandering omzet in een spanning die wordt opgeslagen
  - Dit proces wordt elke 15 seconden herhaald met een andere nucleotide-oplossing
  - Is er geen inbouw, dan wordt geen spanningsverandering gedetecteerd
  - Worden twee van dezelfde basen ingebouwd, dan wordt een verdubbeling van de spanning gedetecteerd

> [!LET OP] Homopolymeren
> Dat laatste punt is de zwakte van het principe: de lengte van een homopolymeer, dus een rij identieke basen, moet uit de hoogte van het signaal worden afgeleid. Bij lange rijen wordt dat onbetrouwbaar.

### **PacBio**

#### **Opzet: de SMRTbell**

PacBio is native sequencing: er is geen PCR-amplificatie of modificatie nodig.

  - Hairpin-loop-adapters, de SMRTbell, worden aan beide uiteinden van het template-DNA van 1 tot 25 kb geligeerd, waardoor een circulair molecuul ontstaat
  - Primers en polymerase kunnen aan de hairpin-loop binden; het polymerase leest rond het circulaire molecuul
  - Het polymerase is geïmmobiliseerd in een Zero-mode waveguide (ZMW)

Het circulaire ontwerp is de truc: het polymerase kan hetzelfde molecuul meerdere keren rondlezen, en door die herhaalde metingen van hetzelfde fragment wordt de nauwkeurigheid hoger dan je bij één enkele passage van één molecuul zou verwachten.

#### **Detectie**

1.  Een SMRTbell diffundeert in een ZMW, waar één polymerase op de bodem is geïmmobiliseerd; dat bindt de hairpin-adapter en start de replicatie
2.  Gelabelde nucleotiden associëren met het template in de actieve plaats van het polymerase
3.  Elk nucleotide heeft een ander label en dus een ander emissiespectrum; inbouw geeft een fluorescente lichtpuls
4.  De kleurstof wordt na inbouw weggewassen
5.  Het polymerase translokeert naar de volgende positie

### **Oxford Nanopore**

#### **Opzet**

  - Gesuspendeerde DNA-moleculen met adapters worden geconcentreerd bij de nanoporen in de membraan
  - Een spanning over de membraan induceert een stroom door de poren
  - Het construct is: dubbelstrengs DNA geligeerd aan een adapter met een motorproteïne, plus een hairpin-adapter voorgeladen met een hairpin-proteïne, plus tethering-oligo's die het molecuul aan de flowcell koppelen
  - Het motorproteïne duwt het molecuul door de nanopore
  - De vier nucleotiden geven elk een andere verandering in de spanning, en die wordt gedetecteerd

Twee eigenschappen die Nanopore apart zetten: deze technologie kan ook RNA direct sequencen, en er is geen DNA-polymerase bij de sequencing betrokken. Je meet het molecuul zelf, niet de synthese van een kopie.

#### **Detectie**

  - Een flowcell heeft 512 kanalen en vier wells per kanaal; elke well heeft een nanopore en een sensor
  - De verstoring van de stroom over de nanopore wordt in elke well 3.000 keer per seconde gemeten, terwijl enkelstrengs DNA erdoor gaat
  - De templatestreng wordt door het potentiaalverschil over de membraan door de pore getrokken
  - De sequencing begint aan het 5'-uiteinde van de leader-adapter
  - Het motorproteïne windt het dubbelstrengs molecuul af, zodat het als enkelstrengs molecuul en base per base door de pore gaat
  - De translocatie van ssDNA door de pore geeft een stroomdaling die karakteristiek is voor de basen die op dat moment contact met de pore maken
  - De sensor meet die verstoringen in de ionische stroom, en die worden omgezet in een signaalspoor: het base calling

### **Tweede tegenover derde generatie**

![Twee panelen: tweede generatie met veel korte fragmenten en een lage error rate, derde generatie met twee lange moleculen en een hogere error rate.](img/figuren/dna-les09-generaties.svg =642x328)
*Kort en nauwkeurig tegenover lang en ruwer. Eigen figuur.*

| | {blauw:Tweede generatie} | {paars:Derde generatie} |
| :- | :- | :- |
| Fragmentatie nodig? | Ja | {groen:Nee} |
| Readlengte | Kort | {groen:Lang} |
| Klonale PCR nodig? | Ja | {groen:Nee, native sequencing} |
| Doorzet | De hoogste | Hoog |
| Leesfouten | {groen:Weinig} | {rood:Meer} |

> [!NUT] Waarom je soms allebei gebruikt
> Lange reads overbruggen repeats waar korte reads in verdwalen. Nauwkeurige korte reads corrigeren de leesfouten van die lange reads. De twee zwaktes heffen elkaar op; dat is precies het idee achter een hybrid assembly.

### **De vier platforms vergeleken**

Naar Hu et al., 2021. Max read length:

  - Illumina: meestal tot 300 bp (paired-end), inmiddels tot 10 kb
  - Ion Torrent: tot 600 bp
  - PacBio: 300.000 bp
  - Oxford Nanopore: tot 4.000.000 bp

Kwaliteit en nauwkeurigheid:

  - Illumina: tot Q30 voor 80 procent van de reads, nauwkeurigheid tot meer dan 99 procent
  - Ion Torrent: tot Q30 voor 80 procent, nauwkeurigheid tot meer dan 99 procent
  - PacBio: HiFi reads met meer dan 99 procent nauwkeurigheid, tot 5 miljoen reads
  - Oxford Nanopore: tot Q50, maar de meeste reads liggen veel lager, rond Q10 tot Q20; nauwkeurigheid tot 99 procent

Voordelen:

  - Illumina: hoge nauwkeurigheid met goede dekkingsdiepte
  - Ion Torrent: hoge nauwkeurigheid met goede dekkingsdiepte
  - PacBio: zeer lange reads, geen amplificatie nodig, snellere doorlooptijd
  - Oxford Nanopore: snelle sequencing, klein instrument, portable, real-time data-analyse

Nadelen:

  - Illumina: lange looptijd met phasing-problemen
  - Ion Torrent: lange looptijd met phasing-problemen
  - PacBio: duur, groot instrument, hoge error rate
  - Oxford Nanopore: hogere error rate

#### **De Q-score, en waarom hij logaritmisch is**

De Q-score geeft de kans op een base-call-fout, en elke 10 punten is een factor 10:

  - Q10 = {rood:1 fout per 10 bp}
  - Q20 = {oranje:1 fout per 100 bp}
  - Q30 = {groen:1 fout per 1.000 bp}

> [!LET OP] Een piekwaarde is geen gemiddelde
> Dus Q50 zou 1 fout per 100.000 bp zijn. Dat verklaart waarom de Nanopore-regel zo belangrijk is: de piekwaarde Q50 klinkt indrukwekkend, maar de mééste reads liggen op Q10 tot Q20, en dat is 1 fout per 10 tot 100 basen. Een piekwaarde is geen gemiddelde.

![Lijngrafiek van de gemiddelde Q-score per positie in een read van 150 bp: rond Q34 tot ongeveer positie 105, daarna dalend tot ongeveer Q17 bij positie 150. Stippellijnen bij Q30 en Q20, en omkaderde gebieden A (begin), B (midden) en C (eind)](img/toets/dna-kraak-de-code/l89-kwaliteit-per-positie.svg =640x373)
*Q-score per positie in een read van 150 bp: aan het eind (C) zakt de kwaliteit onder Q30 en daarna onder Q20. Daarom worden reads aan het uiteinde getrimd. Eigen figuur.*

### **Toepassingen**

NGS heeft diverse toepassingen en kan een breed scala aan biologische vragen beantwoorden. Integratie van meerdere omics is mogelijk. RNA-seq-toepassingen zijn in opkomst voor enkele cellen, cellen in bulk en ruimtelijke analyse, dus in de context van een weefselcoupe of van de omgeving.

Twee technieken die de slides in de notities noemen: ADT's om tegelijk mRNA- en eiwit-expressiedata te krijgen, en ChIP-seq om regio's te identificeren die door DNA-bindende proteïnen gebonden worden, wat belangrijk is voor expressieregulatie.

#### **NGS-analyse is een meerstapsanalyse**

Drie niveaus, elk met een eigen doel:

  - Primair — data collection. Doel: sequenties. Voorbeeld: slechte reads weggooien
  - Secundair — reduce, applicatiespecifiek. Doel: alignments. Voorbeeld: mappen op genomen, en een variantlijst zoals een lijst SNPs
  - Tertiair — compare en discover, experimentspecifiek. Doel: visualisatie, vergelijkingsstatistiek zoals genexpressie, clustering van gerelateerde of co-geëxpresseerde genen, allelfrequenties, pathways, ontologieën om genen op functie te groeperen, netwerken en annotaties om nieuwe genen te identificeren en te labelen

#### **RNA-seq**

RNA-seq onderzoekt de relatieve expressie van alle genen in een genoom.

1.  Totaal-RNA wordt geëxtraheerd
2.  Daaruit worden de mRNA's geselecteerd, met bead-selectie
3.  De mRNA's worden via reverse transcriptie omgezet in cDNA
4.  Library preparation begint met cDNA of met mRNA; in dat laatste geval zit de cDNA-synthese in de library prep
5.  NGS levert miljoenen reads per monster
6.  De reads worden op het genoom gemapt
7.  De proportie reads per gen wordt geteld en tussen monsters vergeleken

Genexpressie-analyse is een meerstapsbenadering die normalisatie van read counts per monster en vergelijkingsstatistiek bevat. De parallel met Les 8 is direct: ook hier moet je normaliseren voordat je monsters mag vergelijken, alleen gebeurt dat hier met read counts in plaats van met een referentiegen.

#### **Whole genome sequencing**

WGS is te gebruiken om onder meer te onderzoeken hoe individuen variëren over hun genoom en welke variaties aan genen gekoppeld zijn. Genomisch DNA wordt met een NGS-methode gesequencet, wat vele miljoenen reads oplevert. Die reads worden vervolgens op twee manieren verwerkt:

  - Mappen op een referentiegenoom, dus een al bestaand genoom
  - De novo assembly, om een nieuwe genome assembly te bouwen of nieuwe genen te ontdekken

#### **De novo assembly**

De novo assembly, letterlijk nieuw samenstellen, is een benadering om een genoom samen te stellen of om een genome build te verbeteren vanuit een al bestaand genoom. Het is een meerstapsproces, met onder meer:

1.  Overlappende reads als een puzzel aan elkaar leggen, wat {oranje:contigs} oplevert
2.  Contigs samenvoegen tot grotere stukken, {oranje:scaffolds} genaamd

Scaffolds hebben echter meestal nog gaten waar de sequentie onduidelijk is, waardoor de assembly incompleet blijft. Om die gaten te vullen gebruik je een hybrid assembly, waarbij reads van zowel tweede- als derdegeneratie-NGS worden gebruikt. Daarmee neemt de nauwkeurigheid van de assembly toe.

> [!KERN] De logica achter hybrid assembly
> Lange reads van de derde generatie overbruggen repeats en gaten waar korte reads niet uitkomen, en de nauwkeurige korte reads van de tweede generatie corrigeren de hogere error rate van die lange reads. De twee zwaktes heffen elkaar op.

#### **Bio-informatica**

Voor een NGS-analyse zijn bio-informaticatools nodig; dat is onderdeel van de minor bio-informatica. Er zijn veel tools beschikbaar, en specifieke toepassingen vragen soms de ontwikkeling van nieuwe tools. Daardoor is bio-informatica een vakgebied met hoge vraag. De data-analyse van alle DNA-sequencingmethoden, Sanger inbegrepen, is en blijft fundamenteel voor de ontwikkeling van tools en van de biologische databases die later in LU1 aan bod komen.

### **Voorbereidingsvragen VB9.1, VB9.2 en VB9.3**

VB9.1 — welke aanpassingen waren nodig om van eerste naar tweede generatie te gaan, en waarom? Het antwoord zijn de vier punten aan het begin van dit hoofdstuk.

VB9.2, eerste deel — wat is het essentiële verschil in fragmentlengte en readkwaliteit tussen tweede en derde generatie?

  - {blauw:Tweede generatie} sequencet korte fragmenten, 150 tot 600 bp, met een lage error rate
  - {paars:Derde generatie} kan veel langere fragmenten sequencen, 1.500 tot 4.000.000 bp, met een hoge error rate

VB9.2, tweede deel — noem een toepassing van de derde generatie en leg uit waarom je die niet met de tweede zou doen. Omdat de readlengte van de derde generatie veel langer is, is het makkelijker om splice-producten van bijvoorbeeld alternative splicing te ontdekken, ook al is de readkwaliteit door de hogere error rate lager. Ook de novo assembly van een nieuw ontdekt genoom is makkelijker met derdegeneratietechnologie. Om de lagere kwaliteit te compenseren en de assembly of de ontdekking van splice-producten te verbeteren is het vaak beter om reads van beide generaties te gebruiken: de hybrid assembly.

VB9.3 — lees Hu et al., 2021 en geef per platform de maximale fragmentgrootte, de kwaliteit Q en één voordeel en één nadeel. Dat zijn de vier lijsten onder De vier platforms vergeleken.

### **Aandachtspunten in de slides**

  - VB9.2 noemt voor de tweede generatie 150 tot 600 bp, terwijl de vergelijkingstabel voor Illumina ook tot 10 kb noemt. Houd de tabel aan voor de platformvraag en de VB-waarden voor de generatievraag, en noem desnoods beide
  - In de PacBio-kolom staan nauwkeurigheid en readaantal door elkaar: bedoeld is een nauwkeurigheid van meer dan 99 procent voor HiFi reads, en tot 5 miljoen reads
  - De les verwijst voor de opdracht tijdens de les naar een paper van Reynoso 2018, dat op Brightspace staat onder Tijdens de les en niet in de slides zelf

### **Veelgemaakte fouten in Les 9**

  - Q-scores als een lineair percentage lezen. Tien punten erbij is tien keer minder fouten
  - Coverage als garantie per positie zien. Het is een gemiddelde; een gemiddelde van 50× kan stukken met 5× bevatten
  - Illumina kiezen voor een assembly met lange repeats, of een derdegeneratieplatform kiezen waar juist nauwkeurigheid per base nodig is
  - Vergeten dat Ion Torrent en nanopore juist in homopolymeren inserties en deleties maken
  - De index of barcode uit de library prep weglaten en toch willen multiplexen
  - NGS-analyse als één stap behandelen. Een fout bij het trimmen valt pas op bij de variant calling

### **Toets jezelf**

1.  Noem de vier aanpassingen die nodig waren om van eerste naar tweede generatie sequencing te komen.
2.  Waarom was massive parallel sequencing nodig, en waarom immobilisatie?
3.  Welke generatie gebruikt SBS en welke SMS?
4.  Geef per platform het principe en de detectiewijze: Illumina, Ion Torrent, PacBio, Nanopore.
5.  Noem de zes stappen van library preparation.
6.  Noem de vier functies van een adapter.
7.  Wat is een barcode en waarvoor dient hij?
8.  Wat is het verschil tussen emulsie-PCR en bridge amplification?
9.  Welke twee tweedegeneratiemethoden zijn gestopt, en van welke fabrikanten waren ze?
10. Waarom is klonale amplificatie nodig bij tweedegeneratiesequencing, en waarom niet bij de derde?
11. Waarom worden bij Illumina alle vier de nucleotiden elke cyclus aangeboden, terwijl er maar één wordt ingebouwd?
12. Welke rol speelt de blocking group op de 3'-OH bij Illumina, en wat is het verschil met een ddNTP bij Sanger?
13. Noem de vijf stappen van één Illumina-detectiecyclus.
14. Hoe wordt bij Ion Torrent base-inbouw omgezet in een meetbaar signaal?
15. Wat meet Ion Torrent als er geen inbouw is, en wat bij twee identieke basen achter elkaar?
16. Waarom is Ion Torrent kwetsbaar bij homopolymeren?
17. Wat is een SMRTbell en waarom is het molecuul circulair?
18. Wat is een ZMW en wat zit erin geïmmobiliseerd?
19. Noem de vijf stappen van PacBio-detectie.
20. Welke twee eigenschappen maken Nanopore anders dan de andere drie platforms?
21. Welke rol spelen het motorproteïne en het potentiaalverschil bij Nanopore?
22. Hoe vaak per seconde wordt bij Nanopore de stroom gemeten, en hoeveel kanalen heeft een flowcell?
23. Noem de vijf verschillen tussen tweede en derde generatie.
24. Wat betekent native sequencing?
25. Zet de vier platforms op volgorde van maximale readlengte.
26. Wat betekent Q30, en hoeveel fouten per bp is Q50?
27. Waarom is Q50 bij Nanopore misleidend als je naar de praktijk kijkt?
28. Noem de drie niveaus van NGS-analyse, met per niveau het doel.
29. Beschrijf de route van totaal-RNA naar een expressievergelijking bij RNA-seq.
30. Wat is het verschil tussen mappen op een referentiegenoom en de novo assembly?
31. Wat zijn contigs en scaffolds, en waarom blijven er gaten?
32. Wat is een hybrid assembly, en waarom werkt het beter dan één generatie alleen?
33. Waarvoor gebruik je ChIP-seq?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Herhaald cycli draaien, massaal parallel sequencen, manieren om de inbouw van elk nucleotide te meten, en het vastzetten van oligo's en fragmenten op een flowcell of bead.
> 2.  Parallel, omdat je anders niet aan een heel genoom toekomt. Vastzetten, omdat je per plek moet kunnen uitlezen welke base erbij kwam.
> 3.  Tweede generatie gebruikt SBS, derde generatie SMS.
> 4.  Illumina: SBS met fluorescentie. Ion Torrent: SBS met protonen via een halfgeleider. PacBio: SMS met fluorescentie. Nanopore: SMS met elektrische geleiding.
> 5.  Fragmentatie, cDNA-synthese (alleen bij RNA), adaptor- en barcode-PCR, clean-up, kwaliteitscontrole en multiplexen.
> 6.  De fragmenten binden, een bindplaats leveren voor de oligo's op de flowcell of bead, een bindplaats leveren voor de PCR, en de barcode meebrengen.
> 7.  Een unieke sequentie per monster, zodat je meerdere monsters in één run kunt stoppen en de reads achteraf per monster kunt uitsorteren.
> 8.  Emulsie-PCR kopieert op beads in waterdruppeltjes in olie. Bridge amplification kopieert op een veld van oligo's op de glasplaat en levert clusters.
> 9.  Pyrosequencing (Roche 454) en sequencing by ligation (SOLiD).
> 10. Eén molecuul geeft te weinig signaal, dus de tweede generatie maakt er duizenden kopieën van. De derde generatie meet gevoelig genoeg om één molecuul te volgen.
> 11. Omdat elk nucleotide zijn eigen kleur draagt, dus de machine ziet aan de kleur welke er is ingebouwd.
> 12. De blocking group zorgt dat er per cyclus maar één base bij komt. Anders dan een ddNTP is hij omkeerbaar: je haalt hem eraf en leest verder.
> 13. Inbouwen, wegwassen, fotograferen, het label afsplitsen en de 3'-OH deblokkeren.
> 14. Bij elke inbouw komt een H⁺-ion vrij. Dat verandert de pH in het putje, en een sensorlaag op de bodem zet die verandering om in een spanning.
> 15. Geen inbouw betekent geen spanningsverandering. Twee identieke basen geven een dubbel zo grote verandering.
> 16. Omdat je de lengte van een rij identieke basen uit de hoogte van het signaal moet afleiden. Bij lange rijen wordt dat onbetrouwbaar.
> 17. Een hairpin-adapter aan beide uiteinden, waardoor het template een cirkel wordt. Zo kan het polymerase hetzelfde molecuul meerdere keren rondlezen, en dat maakt de uitkomst nauwkeuriger.
> 18. Een Zero-mode waveguide: een piepklein putje met één polymerase op de bodem.
> 19. De SMRTbell diffundeert naar binnen en bindt aan het polymerase, gelabelde nucleotiden komen in de actieve plaats, de inbouw geeft een lichtflits in de eigen kleur, de kleurstof spoelt weg, en het polymerase schuift door.
> 20. Nanopore kan RNA rechtstreeks sequencen, en er komt geen polymerase aan te pas: je meet het molecuul zelf.
> 21. Het motorproteïne windt het dubbelstrengs molecuul af en duwt het door de porie. Het potentiaalverschil over de membraan trekt de streng erdoorheen en levert de stroom die je meet.
> 22. 3.000 keer per seconde, over 512 kanalen.
> 23. Fragmentatie nodig of niet, korte of lange reads, wel of geen klonale PCR, de hoogste of hoge doorzet, en weinig of meer leesfouten.
> 24. Het molecuul sequencen zoals het is, zonder het eerst te kopiëren.
> 25. Nanopore (tot 4 Mb), PacBio (300 kb), Ion Torrent (600 bp), Illumina (meestal tot 300 bp).
> 26. Q30 is één fout per 1.000 basen. Q50 zou één fout per 100.000 basen zijn.
> 27. Omdat Q50 de piekwaarde is. De meeste Nanopore-reads liggen op Q10 tot Q20, dus één fout per 10 tot 100 basen.
> 28. Primair: data verzamelen, doel sequenties. Secundair: terugbrengen, doel alignments en varianten. Tertiair: vergelijken en ontdekken, doel visualisatie en statistiek.
> 29. Totaal-RNA isoleren, mRNA selecteren met beads, omzetten in cDNA, library prep, sequencen, de reads op het genoom mappen, per gen tellen en na normalisatie tussen monsters vergelijken.
> 30. Bij mappen leg je je reads naast een bestaand genoom. Bij de novo assembly bouw je het genoom zelf op uit de overlap tussen reads, zonder referentie.
> 31. Contigs zijn stukken die je uit overlappende reads hebt gelegd; scaffolds zijn contigs die je aan elkaar hebt geknoopt. Er blijven gaten waar de sequentie onduidelijk is, bijvoorbeeld in repeats.
> 32. Een assembly uit reads van beide generaties. De lange reads overbruggen de gaten, de korte reads corrigeren de leesfouten.
> 33. Om te vinden welke stukken DNA door een DNA-bindend eiwit gebonden worden, wat van belang is voor expressieregulatie.

### **Bronnen bij Les 9**

Primaire bron: Les\_9\_NGS\_sequencing\_2627\_periode\_1\_docentenversie.pptx, Avans Hogeschool, Lectoraat Scheidingstechnieken, LU1 Les 9, inclusief de docentinstructies en de uitgewerkte voorbereidingsvragen.

Bronnen die op de slides worden aangehaald: Hu T. et al., 2021, Next-generation sequencing technologies: an overview, Human Immunology 82(11): 801-811, doi:10.1016/j.humimm.2021.02.012, de bron van de vergelijkingstabel; Mardis E.R., 2013, Next-Generation Sequencing Platforms, Annual Review of Analytical Chemistry 6: 287-303, doi:10.1146/annurev-anchem-062012-092628, voor Illumina; Golan et al., 2013, Using state machines to model the Ion Torrent sequencing process and to improve read error rates, ISMB/ECCB vol. 29, plus de Thermo Fisher Scientific Next Generation Sequencing handbook, voor Ion Torrent; Rhoads A. en Au K.F., 2015, PacBio sequencing and its applications, Genomics Proteomics & Bioinformatics, doi:10.1016/j.gpb.2015.08.002, en Oehler et al., 2023, The application of long-read sequencing in clinical settings, Human Genomics 17: 73, doi:10.1186/s40246-023-00522-3, voor PacBio; Ip et al., 2015, MinION Analysis and Reference Consortium: Phase 1 data release and analysis, F1000Research, doi:10.12688/f1000research.7201.1, voor Nanopore; Baym et al., PLoS ONE 2015, Inexpensive multiplexed library preparation for megabase-sized genomes, voor de library prep; Timsit et al., 2024, Infectious Diseases Now, voor WGS en de novo assembly; Bio-Rad over next-generation sequencing technology, voor de klonale amplificatie; PacBio, The evolution of DNA sequencing tools; de Illumina 20 year eBook, Getting started with NGS.

De opdracht tijdens de les gebruikt een paper van Reynoso (2018), dat via Brightspace wordt verstrekt en niet in de slides is opgenomen.

## **Les 10 – Ethiekpresentatie**

### **Waar de les over gaat**

Les 10 heeft geen slides en geen nieuwe techniek: het is de bijeenkomst waarin alle studenten hun ethiekpresentatie geven. Het is een **verplichte opdracht** binnen leeruitkomst 1. In het rooster staat die bijeenkomst niet als theorieles DNA technologie en analyse, maar als presentatie ethiek, dus kijk niet naar het vak maar naar de dag.

De eisen, de acht onderwerpen en de manier waarop je de presentatie opbouwt staan bij Les 1, onder "De ethiekpresentatie (Les 10)". Hieronder staat wat daar nog bijkomt.

### **Ethiek en wetenschappelijke integriteit**

Bij deze les hoort een aparte presentatie over ethiek en wetenschappelijke integriteit, met vijf vragen die je voor jezelf moet kunnen beantwoorden:

  - Wat zijn normen en waarden?
  - Wat is ethiek, en wat is toegepaste ethiek?
  - Wat is wetenschappelijke integriteit?
  - Wat doe je als er in een lab met data gerommeld wordt?
  - Wat doe je als iemand jouw data voor zijn of haar eigen belang gebruikt?

> [!VOORBEELD] Een werkbare lijn bij problemen met data
> De laatste twee zijn geen retorische vragen. Een werkbare lijn:
>
>   - **Selectief rapporteren is het probleem, niet het weglaten zelf.** Een meting uitsluiten mag, maar alleen op een criterium dat je vooraf hebt vastgelegd, bijvoorbeeld een mislukte controle. Je rapporteert dan het criterium én het aantal uitgesloten metingen
>   - **Bewaar de ruwe data.** Wat niet navolgbaar is, kan niemand verdedigen, ook jij niet
>   - **Spreek het eerst zelf aan**, en meld het bij je docent of begeleider als het niet wordt opgelost
>   - **Bij hergebruik van andermans data** geldt dezelfde regel als bij bronnen: vermelden wie het heeft gemaakt. Zonder vermelding is het geen samenwerking meer

### **Hoe je de twee vragen scheidt in je eigen onderwerp**

Bij elk van de acht onderwerpen kun je twee soorten bezwaren onderscheiden. Dat onderscheid maken is wat een presentatie sterk maakt.

![Twee panelen: links een bezwaar tegen de handeling zelf, dat blijft staan als de techniek beter wordt; rechts een bezwaar tegen de gevolgen van brede toepassing, met de vragen wie het risico draagt en wie beslist.](img/figuren/dna-les10-twee-bezwaren.svg =642x328)
*Twee soorten bezwaar, met elk een ander soort antwoord. Eigen figuur.*

| | {blauw:Tegen de techniek zelf} | {paars:Tegen de gevolgen} |
| :- | :- | :- |
| Waar het over gaat | De handeling zelf | Hoe en waarvoor je hem inzet |
| Verdwijnt het als de techniek beter wordt? | {rood:Nee} | {groen:Deels} |
| Wat vraagt het | Een principiële afweging | Regulering en toezicht |
| Voorbeeld bij PGD | Er worden embryo's geselecteerd en niet-gekozen embryo's gaan verloren | Een glijdende schaal naar selectie op niet-medische kenmerken, of druk op ouders om te testen |

> [!KERN] Waarom dit onderscheid ertoe doet
> Wie die twee door elkaar haalt, praat langs de ander heen: de een wil een principe bespreken, de ander een regel. Zeg in je presentatie dus telkens welk van de twee je op tafel legt.

### **Veelgemaakte fouten in Les 10**

  - De presentatie vullen met techniek en de ethische vraag in één slide afdoen
  - Voor- en nadelen opsommen zonder te zeggen welke waarde eronder zit
  - Geen positie innemen, of een positie innemen zonder voorwaarden en zonder te zeggen wat die zou doen kantelen
  - Alleen risico's behandelen. Risico's horen bij de mogelijkheidsvraag; de opdracht gaat over wenselijkheid
  - Vergeten dat deelname verplicht is, of de deadline voor de drie voorkeursonderwerpen missen en ingedeeld worden

### **Toets jezelf**

1.  Wat is het verschil tussen ethiek en moraal, en wat voegt "toegepaste" toe aan toegepaste ethiek?
2.  Noem drie eisen waaraan jouw presentatie moet voldoen.
3.  Formuleer voor je eigen onderwerp één concrete wenselijkheidsvraag.
4.  Wie draagt bij jouw onderwerp het risico, en wie beslist?
5.  Een groepsgenoot laat een meetpunt weg omdat de reeks dan mooier wordt. Wat is hier precies fout, en wat doe je?
6.  Wanneer mag je een meting wél uitsluiten, en wat rapporteer je dan?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Moraal is wat mensen feitelijk goed of fout vinden; ethiek is het systematisch nadenken daarover. "Toegepast" betekent dat je dat nadenken op een concreet veld richt, zoals de biotechnologie.
> 2.  Bijvoorbeeld: je neemt een standpunt in, je benoemt de waarde die eronder zit, en je zegt wat je standpunt zou doen kantelen. De volledige eisen staan bij Les 1.
> 3.  Een wenselijkheidsvraag gaat over of iets zou móéten, niet of het kán. Bijvoorbeeld: willen we dat embryo's op niet-medische kenmerken geselecteerd kunnen worden?
> 4.  Benoem die twee apart. Vaak draagt de een het risico (het kind, de patiënt, de omgeving) terwijl een ander beslist (de ouders, de arts, een bedrijf, de overheid).
> 5.  Niet het weglaten zelf, maar het **selectief** weglaten: er was geen vooraf vastgelegd criterium. Spreek de persoon er zelf op aan en meld het bij je docent als het niet wordt opgelost.
> 6.  Wanneer je een criterium vooraf hebt vastgelegd, bijvoorbeeld een mislukte controle. Je rapporteert dan dat criterium én hoeveel metingen je hebt uitgesloten.

### **Bronnen bij Les 10**

Geen slides van een theorieles. De informatie komt uit de opdrachtbeschrijving bij Les 1 en Les 10 in de digitale leeromgeving, uit de aparte presentatie over ethiek en wetenschappelijke integriteit die bij deze les hoort, en uit de aankondigingen van het docententeam van 20 november en 1 december 2026 over de deadline, de indeling en de plaats in het rooster.

## **Les 11 – Biologische databases**

### **Waar de les over gaat**

Leren werken met NCBI, Ensembl en BLAST. Deze les is de eerste van twee over databases; Les 12 gaat dieper op BLAST in.

**Gastcollege bio-informatica.** In week 5 (25 november 2026) was er voor alle LU1-studenten een verplicht gastcollege van bio-informatici uit twee expertisecentra van de hogeschool, over wat je met bio-informatica kunt bij het analyseren van grote datasets uit DNA- en ander macromoleculenonderzoek. Dat sluit direct aan op deze les en op de eindopdracht: de databases en tools uit les 11 tot en met 14 zijn precies het gereedschap waarmee zo'n analyse begint. Gastcolleges zijn verplicht om bij te zijn.

### **De vragen waarmee de les opent**

De docent laat studenten eerst deze zeven vragen beantwoorden. Ze zijn de rode draad van het hele hoofdstuk:

  - Wat is een biologische database?
  - Welke informatie staat erin?
  - Wie betaalt ervoor?
  - Wie mag informatie aanleveren?
  - Wat wordt er met die informatie gedaan?
  - Wie mag ze gebruiken?
  - Hoe hangen ze samen met bio-informatica?

### **Bio-informatica**

Bio-informatica is gedefinieerd als een interdisciplinair vakgebied dat methoden en softwaretools ontwikkelt om biologische data te begrijpen. Bio-informatici gebruiken van huis uit computerprogrammeren als onderdeel van hun methodologie, om grote omics-datasets te analyseren.

Waarom het nodig is: om de analysebehoefte van de grote omics-datasets te bedienen die wetenschappers over de hele wereld produceren. En een belangrijk praktisch punt uit de les: veel bio-informaticatools zijn publiek beschikbaar en gebruikersvriendelijk, en dus bruikbaar door jou en mij.

### **De drie primaire databases: het INSDC**

De drie primaire databases vormen samen de International Nucleotide Sequence Database Collaboration (INSDC), een samenwerking tussen organisaties op drie continenten:

  - DNA Data Bank of Japan (DDBJ) — Azië
  - EMBL's European Bioinformatics Institute (EMBL-EBI) — Europa
  - National Center for Biotechnology Information (NCBI) — Noord-Amerika

> [!LET OP]
> Let op de aard van dit vakgebied: door de enorme toename van datasets, soms meer dan 1.000 genoomsequenties met bijbehorende informatie per jaar, worden databases en tools zoals Ensembl (EMBL-EBI) en RefSeq (NCBI) voortdurend gewijzigd en bijgewerkt. Wat je vandaag opzoekt kan er volgend jaar anders uitzien.

### **Leerdoelen van deze les**

  - Weten wat NCBI en Ensembl zijn
  - DNA-sequenties kunnen ophalen uit NCBI en Ensembl
  - BLAST kunnen gebruiken om twee gensequenties te vergelijken
  - De typen BLAST kennen
  - De parameters in BLAST kennen
  - De genen AMYLX en AMYLY kennen
  - Weten welk PCR-product je met AMYLX en AMYLY verwacht in een PCR-experiment
  - Weten hoe je een primer of primerset in een gensequentie localiseert
  - Weten hoe je de grootte van je verwachte PCR-product berekent

De laatste vier leerdoelen zijn praktisch: je moet in een opgehaalde sequentie de primers kunnen terugvinden en daaruit de amplicongrootte berekenen.

![Liniaal langs een sequentie met posities 1000 tot 2000; de forward-primer begint op 1240, de reverse-bindplaats eindigt op 1735, en daaronder staat de som 1735 min 1240 plus 1 is 496 bp.](img/figuren/dna-les11-amplicon-rekenen.svg =960x300)
*De grootte van je PCR-product afleiden uit de primerposities. Eigen figuur.*

Zoek de forward-primer op in de sequentie en noteer de positie van zijn **eerste** base. Zoek daarna waar de reverse-primer bindt en noteer de positie van de **laatste** base van die bindplaats. De lengte is dan {groen:eindpositie − beginpositie + 1}.

> [!LET OP] De plus één wordt het vaakst vergeten
> Reken na met een klein voorbeeld: van positie 10 tot en met 12 zijn dat de basen 10, 11 en 12, dus drie. 12 − 10 = 2, en dat klopt niet. Je telt de eerste base mee, dus komt er altijd 1 bij.

> [!LET OP] De reverse-primer lees je andersom
> De reverse-primer staat in de database als het reverse complement van wat je in de sequentie ziet staan. Zoek dus het reverse complement van je reverse-primer op in de gegeven streng.

### **Het centrale dogma en biologische data**

De slides zetten de datatypen in de lijn van het centrale dogma:

  - Originele DNA-sequenties, dus genomen, verkregen door directe sequencing
  - Tot expressie gebrachte DNA-sequenties, dus mRNA- of cDNA-sequenties, en Expressed Sequence Tags (ESTs)
  - Proteïnesequenties, die uit de DNA-sequentie worden afgeleid (inferred)
  - Proteïnestructuren, uit experimenten of uit modellen van homologen
  - Literatuurinformatie

### **NCBI**

Het National Center for Biotechnology Information is in 1988 opgericht als onderdeel van de National Library of Medicine bij het NIH, de National Institutes of Health, en zit in Bethesda, Maryland. De vier taken:

  - Publieke databases opzetten
  - Onderzoek doen in computational biology
  - Softwaretools voor sequentieanalyse ontwikkelen
  - Biomedische informatie verspreiden

> [!KERN] Hoe NCBI gevuld wordt
> De data in NCBI wordt door gebruikers aangeleverd, en slechts een deel ervan is gecureerd. De route is {blauw:GenBank}, dan biocuratie, dan {paars:RefSeq}.

### **GenBank tegenover RefSeq**

Dit is het belangrijkste onderscheid van de les. Beide zitten bij NCBI, maar ze doen iets heel anders.

![Links GenBank, waar veel mensen elk hun eigen record aanleveren; rechts RefSeq, waar NCBI daar met curatie één record van maakt.](img/figuren/dna-les11-genbank-refseq.svg =642x348)
*GenBank is een archief, RefSeq een gecureerde selectie. Eigen figuur.*

| | {blauw:GenBank} | {paars:RefSeq} |
| :- | :- | :- |
| Wie levert aan | Iedereen | NCBI stelt samen uit computatie, curatie en INSDC-data |
| Wie is eigenaar | De aanleveraar; alleen die werkt het bij | NCBI, die het continu bijwerkt |
| Hoeveel records per gen | {rood:Veel}, soms honderden | {groen:Eén} per molecuul |
| Controle | Verplichte automatische validatie plus een handmatige check | Expertcuratie |
| Waar het sterk in is | Populatievariatie en niet-modelorganismen | Een stabiele referentie voor annotatie, genidentificatie en expressieanalyse |

> [!KERN] NCBI verandert nooit een inzending
> Een GenBank-record blijft precies zoals de inzender het heeft aangeleverd. Wil NCBI een betere versie, dan maakt het die apart, in RefSeq. De route is dus {blauw:GenBank} → biocuratie → {paars:RefSeq}.

#### **Waarom RefSeq handig is**

  - Niet-redundante, gecureerde records
  - Actuele annotaties
  - Gevalideerde sequentiedata
  - Een vast formaat
  - Eigen RefSeq-accessienummers
  - Curatie door NCBI-medewerkers en partners

RefSeq bevat 28.000 benoemde soorten met geannoteerde genomen: ruim 6.600 virussen, 20.000 prokaryoten en 1.900 eukaryoten.

> [!TIP] Welke van de twee kies je?
> Wil je **de** sequentie van een humaan gen, neem RefSeq. Wil je zien hoevéél variatie er in een gen zit tussen individuen of stammen, dan heb je juist alle losse inzendingen uit GenBank nodig.

#### **Het voorbeeld uit de les: APOE**

Het humane APOE-gen codeert voor apolipoproteïne E, dat een sleutelrol speelt in het transport en de stofwisseling van vetten, en vooral van cholesterol.

Zoek je APOE in {blauw:GenBank}, dan krijg je een hele lijst sequenties. Zoek je in {paars:RefSeq}, dan krijg je één gecureerde pagina. Klik daar op de blauwe code naast **MANE Select** om bij de sequentie, de exonen en de intronen te komen.

### **Ensembl**

Het Ensembl-project is in 1999 gestart door het European Bioinformatics Institute (EMBL-EBI) en het Wellcome Trust Sanger Institute, om de naderende afronding van het Human Genome Project automatisch te annoteren en te beheren. Het zit op de Wellcome Genome Campus in Hinxton, ten zuiden van Cambridge in het Verenigd Koninkrijk.

Ensembl heeft vergelijkbare doelen als NCBI, namelijk het organiseren, annoteren en vrij publiek toegankelijk maken van genomische en biologische data, maar de twee verschillen aanzienlijk in scope, architectuur en annotatiepijplijnen.

#### **De overgang van 2026**

In 2026 begon de oudere infrastructuur over te gaan naar een nieuw Ensembl-platform. De oorspronkelijke, langlopende versie heet sindsdien legacy Ensembl, met meerjarige archiefondersteuning voor reproduceerbaar onderzoek. Ensembl 116 en Ensembl Genomes 63 zijn de aanduidingen van specifieke data-releases van het project.

Wat het nieuwe platform brengt:

  - Breder aanbod van soorten en genomen, met ondersteuning voor duizenden genomen
  - Volledig herontworpen om het snel groeiende datavolume efficiënter te verwerken
  - Een snellere, gebruikersvriendelijkere interface, met alle organismegroepen in één centrale omgeving
  - Nieuwe functies voor het analyseren van pangenomen en structurele varianten
  - Een moderne GraphQL-API voor flexibele dataopvraging, en frequentere updates

De praktische consequentie voor jou: omdat het platform nog in ontwikkeling is, zijn niet alle functies van legacy Ensembl beschikbaar. BioMart en delen van de Variant Effect Predictor (VEP) zijn momenteel alleen via de legacy-omgeving te gebruiken. Kom je die tools tegen in een opdracht, zoek dan de legacy-site op.

#### **Wat je in Ensembl vindt**

Op ensembl.org kies je in het zoekvak het genoom van een soort. De genomen zijn gekoppeld aan een schat aan informatie:

  - De locatie van genen
  - De proteïnen waarvoor ze coderen
  - Alternative splicing
  - Varianten en SNPs
  - Expressie

Verwacht een uitbreiding met meer dan 1.000 genomen per jaar. De les waarschuwt eerlijk dat het soms verwarrend is om de informatie te vinden die je zoekt, dus verwacht in het begin wat frustratie. Het voorbeeldgen in de slides is BRCA2; met het scrollwieltje zoom je in op de genstructuur of de sequentie.

### **MANE: waarom NCBI en Ensembl samenwerken**

Zowel NCBI als Ensembl cureren sequenties en annoteren genomen, maar hun algoritmes daarvoor zijn niet hetzelfde, en dat veroorzaakt verschillen in genoomannotatie.

Historisch genereerden Ensembl/GENCODE (EMBL-EBI) en RefSeq (NCBI) afzonderlijke, onafhankelijke gen- en transcriptmodellen met verschillende methodologieën. Dat zorgde voor aanzienlijke verwarring: één genetische mutatie kon op verschillende coördinaatposities of zelfs op een heel ander default-transcript gerapporteerd worden, afhankelijk van welke database een laboratorium gebruikte.

Om die kloof te overbruggen is MANE opgezet, Matched Annotation from NCBI and EMBL-EBI: een groot initiatief om de annotatie van het humane genoom te verenigen, discrepanties tussen biologische databases weg te nemen en een universele standaard voor klinische variantrapportage te maken.

#### **Wat een MANE Select-transcript is**

  - Een transcript waarvan de identiteit door zowel NCBI als EMBL-EBI is gecureerd en vastgesteld
  - Een gestandaardiseerde, genoomwijde set representatieve humane transcripten, één per protein-coding gen
  - Bedoeld als universele basislijn voor klinische rapportage, onderzoek en genome browsers
  - Bedoeld om stabiel te zijn en zelden te hoeven worden bijgewerkt
  - Identiek in RefSeq en in de Ensembl/GENCODE-annotatiesets, zodat communicatie en data-uitwisseling in de wetenschappelijke gemeenschap beter verlopen
  - Een hoogwaardige annotatiesubset, gesteund door expertcuratoren en de gecombineerde rekenkracht van NCBI en EMBL-EBI

> [!KERN] MANE Select als ankerpunt
> Praktisch bij het vergelijken van de twee databases: de curatiestatussen heten in NCBI en Ensembl verschillend, behalve MANE Select. Ook het aantal transcripten kan verschillen, en de namen van de transcripten kunnen verschillen. MANE Select is dus het enige label dat je in beide databases hetzelfde terugvindt, en daarom je ankerpunt.

### **Hoe data in bio-informatica aan elkaar hangt**

De keten die de slides tonen: van DNA-sequentie via de nucleotide-proteïnelink naar gerelateerde proteïnen, en van daar via de proteïne-structuurlink naar de 3D-structuur. Één zoekresultaat leidt je dus door naar de volgende laag.

### **Andere databases**

Er zijn heel veel databases. Een paar typen met voorbeelden uit de les:

  - Databases voor specifieke genomen, dus model organism databases: TAIR voor Arabidopsis thaliana, PomBase voor Schizosaccharomyces pombe
  - Proteïnedatabases: UniProt, voor proteïnesequenties, -structuur en -functie
  - Nucleotidedatabases voor specifieke doelen: STRBase voor STRs, miRBase voor miRNA's

STRBase is voor forensisch werk het relevante voorbeeld in deze rij, omdat STR-profielen de basis van DNA-identificatie zijn.

### **BLAST**

Basic Local Alignment Search Tool. Heb je in je eigen studie een sequentie gegenereerd en wil je die vergelijken met sequenties in de database, dan gebruik je BLAST. BLAST vindt de sequenties in een database, bijvoorbeeld GenBank, die het meest op jouw sequentie lijken.

Wat dat je kan vertellen:

  - Voor welk gen jouw sequentie is, dus een onbekende sequentie identificeren, of controleren of je de juiste sequentie hebt verkregen
  - Hetzelfde gen in andere soorten vinden, wat iets kan zeggen over de functie
  - Hoeveel variatie er in dit gen aanwezig is
  - Welke andere genen aan jouw sequentie gerelateerd zijn

Te bereiken via blast.ncbi.nlm.nih.gov, of door te googelen op NCBI blast.

#### **De twee hoofdvarianten**

  - {blauw:Nucleotide BLAST (BLASTn)}: vergelijkt een nucleotide-query met sequenties in de GenBank-nucleotidedatabase
  - {paars:Protein BLAST (BLASTp)}: vergelijkt een proteïne-query met sequenties in de GenBank-proteïnedatabase

In deze les gebruik je alleen BLASTn, en alleen om twee DNA-sequenties met elkaar te vergelijken. In Les 12 leer je zoeken tegen alle referentiesequenties, en komt BLASTp met de bijbehorende theorie aan bod.

#### **Hoe je het instelt**

Je voert je query-sequentie in, kiest je opties, bijvoorbeeld de database RefSeq\_Gene en de instelling somewhat similar sequences, of de optie om simpelweg twee sequenties te vergelijken, en klikt op de BLAST-knop onderaan de pagina.

#### **Hoe BLAST werkt**

BLAST neemt een query-sequentie, dus de sequentie waarmee je begint, en vergelijkt die met miljarden sequenties in de databases door lokale alignments te construeren: het zoekt stukken sequentie die matchen. Het resultaat is een lijst sequenties die op de query lijken, de hit list, plus statistiek die je helpt beslissen of de sequenties werkelijk homoloog zijn.

De formulering uit de les die je moet onthouden: BLAST makes the suggestions, you make the decisions. De tool levert kandidaten en getallen; de conclusie dat iets homoloog is, trek jij.

### **Homologie**

Je bent eigenlijk alleen geïnteresseerd in sequenties die op je eigen sequentie lijken omdát ze homoloog zijn. Homoloog betekent: een gemeenschappelijke evolutionaire oorsprong delend. De sequenties lijken dus op elkaar omdat ze verwant zijn.

Er zijn twee andere redenen waarom sequenties op elkaar kunnen lijken, en die moet je uitsluiten:

1.  Overeenkomst door toeval, onwaarschijnlijk behalve bij zeer korte sequenties
2.  Convergente evolutie, zoals de vleugel van een vleermuis en die van een vogel

#### **Orthologen en paralogen**

Twee genen kunnen om twee verschillende redenen op elkaar lijken, en het verschil zit in wát er gesplitst is: de soort of het gen.

![Links paralogen: binnen één soort dupliceert gen A tot A1 en A2. Rechts orthologen: de soort splitst en elke tak houdt hetzelfde gen.](img/figuren/dna-les11-ortholoog-paraloog.svg =642x348)
*Paralogen ontstaan bij genduplicatie, orthologen bij soortvorming. Eigen figuur.*

| | Orthologen | Paralogen |
| :- | :- | :- |
| Ontstaan bij | Soortvorming | Genduplicatie |
| Waar vind je ze | In {groen:verschillende} soorten | In {oranje:dezelfde} soort |
| Voorbeeld | Het Adh-gen bij mens en chimpansee | De verschillende geurreceptoren binnen één soort |

> [!TIP] De vuistregel
> Zit het verschil **tussen** soorten, dan zijn het orthologen. Zit het **binnen** één soort, dan zijn het paralogen.

#### **Genduplicatie in de evolutie**

Alle genen komen voort uit duplicatiegebeurtenissen, waarbij een gen binnen hetzelfde genoom wordt gekopieerd. Wat er daarna gebeurt, kan drie kanten op:

1.  Beide kopieën houden dezelfde functie, wat nuttig is voor genen met zeer hoge expressie
2.  Één kopie wordt inactief, bijvoorbeeld door een mutatie die een stopcodon introduceert
3.  Één kopie neemt in de loop van de tijd een nieuwe maar gerelateerde functie aan; zo evolueren genfamilies

Over langere evolutionaire tijd kunnen de sequenties en hun functies verder divergeren, tot homologie niet langer herkenbaar is. De les merkt zelf op dat dit een wat simplistisch scenario is.

#### **Wanneer noem je twee sequenties homoloog?**

  - Proteïnen: we nemen homologie aan als de aminozuursequenties minstens 25 procent identiek zijn
  - DNA: we nemen homologie aan als de sequenties minstens 70 procent identiek zijn en niet te kort, dus meer dan ongeveer 100 bp

BLAST levert daarnaast statistiek die je helpt beslissen; die komt in Les 12 aan bod.

#### **DNA of aminozuursequentie gebruiken in je BLAST-zoekopdracht?**

Beide kunnen, als je homologe sequenties zoekt die recenter zijn gedivergeerd. Voor verder verwante sequenties is het makkelijker om homologe aminozuursequenties te vinden dan homologe DNA-sequenties.

De reden is de redundantie van de genetische code: meer dan één codon codeert voor hetzelfde aminozuur. Daardoor divergeren DNA-sequenties sneller dan aminozuursequenties. Een stille mutatie verandert het DNA wel, maar het proteïne niet, dus op aminozuurniveau blijft de verwantschap langer zichtbaar.

### **Sequence alignment**

Een sequence alignment is een arrangement van twee of meer sequenties dat hun overeenkomst zichtbaar maakt. De sequenties worden opgevuld met gaps, weergegeven als streepjes, zodat homologe posities op één lijn komen en vergeleken kunnen worden.

![Alignment van twee regels. Query: ATGCCTGA--TCAGGTACCATG. Sbjct: ATGCATGATTTCAGGTA-CATG. Tussen de regels staan verticale streepjes bij identieke basen.](img/toets/dna-kraak-de-code/l1112-alignment-gaps.svg =640x213)
*Een streepje is een gelijke base, een lege plek een mismatch en '-' een gap. Eigen figuur.*

In een BLAST-alignment zie je twee soorten verschillen: een mismatch, waar twee verschillende basen tegenover elkaar staan, en een gap, waar in één van de twee sequenties een streepje staat.

Waarom alignment noodzakelijk is: er zijn gewoonlijk gaps, veroorzaakt door mutaties die nucleotiden deleteren of inserteren. Zonder eerst te aligneren vergelijk je de verkeerde posities en zou je veel te veel mutaties afleiden. Één insertie van drie basen aan het begin zou zonder alignment de hele rest van de sequentie laten verschuiven, en dan lijkt alles een mismatch.

### **Veelgemaakte fouten in Les 11**

  - GenBank en RefSeq door elkaar gebruiken. GenBank is een archief van inzendingen, RefSeq een gecureerde selectie met één record per molecuul
  - Orthologen en paralogen verwisselen: orthologen scheiden bij soortvorming, paralogen bij genduplicatie
  - Hoge sequentie-identiteit automatisch homologie noemen, zeker bij korte stukken
  - In een rapport een willekeurig transcript citeren in plaats van het transcript dat als referentie is afgesproken
  - Een nucleotide-BLAST doen waar een eiwit-BLAST hoort, bijvoorbeeld bij verre verwantschap

### **Toets jezelf**

1.  Wat is bio-informatica, en waarom is het nodig?
2.  Welke drie databases vormen het INSDC, en op welke continenten zitten ze?
3.  Wanneer en door wie is NCBI opgericht, en onder welke organisatie valt het?
4.  Noem de vier taken van NCBI.
5.  Wie mag data aanleveren aan GenBank, en wie is daarna eigenaar van dat record?
6.  Welke controles ondergaat een GenBank-inzending?
7.  Wijzigt NCBI een GenBank-inzending ooit? Wat doet NCBI in plaats daarvan?
8.  Noem de drie kernverschillen tussen GenBank en RefSeq.
9.  Waarvoor is GenBank juist nuttiger dan RefSeq?
10. Noem zes voordelen van RefSeq.
11. Hoeveel benoemde soorten zitten in RefSeq, en hoe is dat verdeeld over virussen, prokaryoten en eukaryoten?
12. Wat doet het APOE-gen?
13. Wanneer en door wie is Ensembl gestart, en met welk doel?
14. Waar is Ensembl gevestigd?
15. Wat is legacy Ensembl, en welke twee tools zijn daar nu nog alleen te vinden?
16. Noem vijf soorten informatie die in Ensembl aan een genoom gekoppeld zijn.
17. Waarom verschillen de genoomannotaties van NCBI en Ensembl?
18. Welk probleem veroorzaakte dat in klinische variantrapportage?
19. Waar staat MANE voor, en wat is een MANE Select-transcript?
20. Welk label vind je in beide databases hetzelfde terug, en wat verschilt er juist wel?
21. Noem per categorie één alternatieve database: modelorganisme, proteïne, nucleotide voor een specifiek doel.
22. Waar staat BLAST voor?
23. Noem vier dingen die een BLAST-resultaat je kan vertellen.
24. Wat is het verschil tussen BLASTn en BLASTp?
25. Wat is een query-sequentie, en wat is een hit list?
26. Wat betekent: BLAST makes the suggestions, you make the decisions?
27. Wat betekent homoloog?
28. Noem de twee andere redenen waarom sequenties op elkaar kunnen lijken.
29. Wat is het verschil tussen orthologen en paralogen? Geef van elk een voorbeeld.
30. Noem de drie mogelijke uitkomsten na een genduplicatie.
31. Bij welk percentage identiteit nemen we homologie aan voor proteïnen, en bij welk voor DNA? Welke extra eis geldt bij DNA?
32. Waarom is het bij ver verwante sequenties makkelijker homologie te vinden op aminozuurniveau dan op DNA-niveau?
33. Wat is een sequence alignment, en wat is het verschil tussen een gap en een mismatch?
34. Waarom kun je sequenties niet vergelijken zonder ze eerst te aligneren?
35. Hoe bereken je de grootte van een verwacht PCR-product als je de posities van beide primers in de sequentie hebt?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Een vakgebied dat methoden en software ontwikkelt om biologische data te begrijpen. Het is nodig omdat omics-experimenten datasets opleveren die je met de hand niet meer kunt doorzoeken.
> 2.  DDBJ in Azië, EMBL-EBI in Europa en NCBI in Noord-Amerika.
> 3.  In 1988, als onderdeel van de National Library of Medicine bij het NIH, in Bethesda, Maryland.
> 4.  Publieke databases opzetten, onderzoek doen in computational biology, softwaretools ontwikkelen en biomedische informatie verspreiden.
> 5.  Iedereen mag aanleveren, en de aanleveraar blijft eigenaar van het record.
> 6.  Verplichte automatische validaties plus een handmatige controle door NCBI-medewerkers.
> 7.  Nee. NCBI laat de inzending staan en maakt waar nodig een gecureerde versie in RefSeq.
> 8.  Redundantie (veel records tegenover één), curatie (nauwelijks tegenover expertcuratie) en eigendom (de aanleveraar tegenover NCBI).
> 9.  Voor populatievariatie en voor niet-modelorganismen, want daar wil je juist alle losse inzendingen zien.
> 10. Niet-redundante gecureerde records, actuele annotaties, gevalideerde data, een vast formaat, eigen accessienummers en expertcuratie.
> 11. 28.000 soorten: ruim 6.600 virussen, 20.000 prokaryoten en 1.900 eukaryoten.
> 12. Het codeert voor apolipoproteïne E, dat vetten en vooral cholesterol helpt transporteren.
> 13. In 1999, door EMBL-EBI en het Wellcome Trust Sanger Institute, om het bijna afgeronde Human Genome Project automatisch te annoteren en te beheren.
> 14. Op de Wellcome Genome Campus in Hinxton, ten zuiden van Cambridge.
> 15. De oude infrastructuur, die als archief blijft bestaan voor reproduceerbaar onderzoek. BioMart en delen van de Variant Effect Predictor zitten alleen daar.
> 16. De locatie van genen, de eiwitten waarvoor ze coderen, alternative splicing, varianten en SNPs, en expressie.
> 17. Omdat NCBI en Ensembl elk hun eigen curatie- en annotatiealgoritmes gebruiken.
> 18. Eén mutatie kon op verschillende coördinaten of op een heel ander standaardtranscript gerapporteerd worden, afhankelijk van welke database een lab gebruikte.
> 19. Matched Annotation from NCBI and EMBL-EBI. Een MANE Select-transcript is één representatief transcript per eiwitcoderend gen, door beide partijen gecureerd en in beide databases identiek.
> 20. MANE Select vind je in beide hetzelfde terug. Het aantal transcripten, de transcriptnamen en de namen van de curatiestatussen verschillen juist wel.
> 21. Modelorganisme: TAIR of PomBase. Eiwit: UniProt. Specifiek doel: STRBase of miRBase.
> 22. Basic Local Alignment Search Tool.
> 23. Voor welk gen je sequentie is, hetzelfde gen in andere soorten, hoeveel variatie er in het gen zit, en welke andere genen eraan verwant zijn.
> 24. BLASTn vergelijkt nucleotiden met een nucleotidedatabase, BLASTp eiwitten met een eiwitdatabase.
> 25. De query is de sequentie waarmee je begint. De hit list is de lijst sequenties uit de database die erop lijken.
> 26. BLAST levert kandidaten en statistiek; de conclusie dat twee sequenties homoloog zijn, trek jij.
> 27. Dat ze een gemeenschappelijke evolutionaire oorsprong delen.
> 28. Toeval, wat vooral bij heel korte sequenties kan, en convergente evolutie.
> 29. Orthologen ontstaan bij soortvorming en zitten in verschillende soorten (het Adh-gen bij mens en chimpansee). Paralogen ontstaan bij genduplicatie en zitten in dezelfde soort (de geurreceptoren).
> 30. Beide kopieën houden dezelfde functie, één kopie wordt inactief, of één kopie krijgt een nieuwe maar verwante functie.
> 31. Eiwitten vanaf 25 procent identiteit, DNA vanaf 70 procent. Bij DNA geldt bovendien dat het stuk niet te kort mag zijn, dus meer dan ongeveer 100 bp.
> 32. Door de redundantie van de genetische code. Een stille mutatie verandert het DNA wel maar het eiwit niet, dus op aminozuurniveau blijft de verwantschap langer zichtbaar.
> 33. Een opstelling van twee of meer sequenties die hun overeenkomst zichtbaar maakt. Bij een mismatch staan twee verschillende basen tegenover elkaar; bij een gap staat er in één van de twee een streepje.
> 34. Omdat inserties en deleties alles erachter verschuiven. Zonder aligneren vergelijk je de verkeerde posities en lijkt bijna alles een mismatch.
> 35. Eindpositie van de reverse-bindplaats min de beginpositie van de forward-primer, plus één.

### **Bronnen bij Les 11**

Primaire bron: Les\_11\_databases.pptx, Avans Hogeschool, LU1 Les 11, inclusief de docentinstructies en notities.

Databases en pagina's die de slides aanhalen: INSDC (insdc.org); NCBI (ncbi.nlm.nih.gov), inclusief de pagina's over GenBank, de Sample GenBank Record-pagina, RefSeq en de RefSeq-pagina voor het humane APOE-gen; BLAST bij NCBI (blast.ncbi.nlm.nih.gov); EMBL-EBI (ebi.ac.uk); DDBJ (ddbj.nig.ac.jp); Ensembl (ensembl.org), zowel het nieuwe platform als legacy Ensembl 116 en Ensembl Genomes 63; TAIR, PomBase, UniProt, STRBase en miRBase als alternatieve databases.

Publicaties die de slides aanhalen: het MANE-artikel, A joint NCBI and EMBL-EBI transcript set for clinical genomics and research, Nature 2022 (s41586-022-04558-8); de RefSeq-statistieken uit een publicatie in Nucleic Acids Research (gkae1038); ORNL Human Genome primer voor de figuur over het centrale dogma; Wikimedia Commons voor de foto van het EMBL-EBI-gebouw in Hinxton; ResearchGate voor de figuur over de groeiende boom van biologische databases en voor de fylogenetische boom van olfactorische receptoren.

De uitwerking van de primerlocatie en de berekening van de amplicongrootte, en de vuistregel om orthologen en paralogen te scheiden, zijn toelichtingen bij deze samenvatting; de slides noemen de leerdoelen wel maar werken de rekenstap niet uit.

## **Les 12 – BLAST: de details**

### **Waar de les over gaat**

BLAST-output leren beoordelen. De leerdoelen:

  - Weten hoe je een BLAST-output evalueert: E-value, bit-score en identity- of similarity-percentage
  - Het verschil tussen local en global alignment begrijpen
  - Alignment-analyse kunnen uitvoeren met tools van NCBI en EBI

De praktische vraag waarmee de les opent: je blast en krijgt een rij hits die er allemaal ongeveer hetzelfde uitzien. Welke neem je, en waarom? Antwoord: kijk naar de E-value.

### **De E-value**

Definitie: de E-value is het aantal sequenties dat je puur op basis van toeval zou verwachten te vinden met hetzelfde niveau van overeenkomst met je query, of hoger. Dat vertelt je dus of de gevonden sequentie waarschijnlijk homoloog is met je query.

> [!KERN] Vuistregel
> {oranje:hoe lager de E-value}, hoe significanter de alignment-score van die match. Je wil een E-value die heel laag is, dicht bij nul.

#### **De statistiek erachter, stap voor stap**

Begin klein. Hoe vaak vind je op grond van toeval de combinatie GTAC in een gen van 4096 bp?

1.  De kans op een G op een willekeurige positie is 1/4, want er zijn vier mogelijkheden: A, T, C of G
2.  De kans op de combinatie GTAC in een stuk van vier nucleotiden is dus 1/4 maal 1/4 maal 1/4 maal 1/4, dus (1/4)^4 = 1/256
3.  Het aantal posities waar GTAC kan beginnen in een gen van 4096 bp is 4096 min 3; bij lange sequenties kun je die min 3 verwaarlozen
4.  De verwachting is dan {groen:1/256 maal 4096 = 16}

Dus louter door toeval verwacht je GTAC zestien keer in elke sequentie van 4096 nucleotiden. Komt BLAST tijdens het zoeken met één van die GTAC's terug, dan is de E-value van dat resultaat 16, als de database alleen uit die ene sequentie van 4096 nucleotiden bestaat.

#### **Hetzelfde met een langere query**

Hoe vaak vind je een specifieke primer van 16 nucleotiden in een gen van 4096 bp?

  - De kans op die specifieke samenstelling in een willekeurig stuk van 16 nucleotiden is 1/4^16 = 2,32 maal 10^-10
  - De kans om dat in een sequentie van 4096 nucleotiden te vinden is (1/4^16) maal 4096 = {groen:9,54 maal 10^-7}

Hieruit volgt de kernrelatie die je moet kennen:

  - Langere query plus kleinere database {blauw:geeft een lagere E-value}
  - Kortere query plus grotere database {paars:geeft een hogere E-value}

Met een langere query zakt de E-value dus snel. Met een grotere database, miljarden sequenties, gaat hij weer omhoog. Maar is je sequentie van redelijke lengte, dan verwacht je ook in een grote database geen toevallige match.

#### **Waar de E-value van afhangt**

![Links een lange query tegen een kleine database met een lage E-value, rechts een korte query tegen een grote database met een hoge E-value.](img/figuren/dna-les12-e-value-factoren.svg =642x328)
*Twee dingen bepalen hoe vaak toeval je een treffer oplevert: hoe lang je query is en hoe groot de database. Eigen figuur.*

| | Effect op de E-value |
| :- | :- |
| Langere query | {groen:Omlaag}: zo'n lang stuk vind je bijna nooit per ongeluk |
| Grotere database | {rood:Omhoog}: meer plekken waar het toevallig kan staan |

Hoe lager de E-value, hoe significanter het resultaat, want de kans dat je die sequentie dóór toeval vindt is dan heel klein. Zoals de les het zegt: de sequentie is bedoeld om daar te zijn.

#### **En wat als de query degeneraat is?**

De les stelt de vraag: hoe bereken je de kans voor een primer als GTCTCTYYTAATGTKAACAATTGCAT, met Y = C of T en K = G of T?

De methode: een gewone positie heeft kans 1/4, een degenerate positie met twee mogelijke basen heeft kans 2/4, dus 1/2. Deze primer is 26 nucleotiden lang en heeft drie degenerate posities: twee keer Y en één keer K. De kans is dus (1/4)^23 maal (1/2)^3 = 1,78 maal 10^-15, wat gelijk is aan 2^-49.

> [!LET OP]
> Let op een fout in de slide: K wordt daar aangeduid als purine. Dat is niet juist. K staat voor keto en betekent G of T, en T is een pyrimidine. De code voor purine, dus A of G, is R. De aanduiding Y = C of T (pyrimidine) is wel correct.

### **Van Raw Score naar bit-score naar E-value**

De zuivere kansberekening hierboven is de basis, maar de E-value die BLAST je werkelijk geeft is iets anders. De echte E-value is gebaseerd op de kwaliteit van de alignment en neemt gaps en mismatches mee:

  - Gaps
  - Goede of perfecte matches
  - Mismatches

Die eigenschappen worden samengevat in een Raw Score (S).

#### **De Raw Score**

De raw score van een alignment is de som van de substitutiescores en de gapscores.

  - Voor DNA tel je de matches, en geef je mismatches eventueel een penalty
  - Gapscores bestaan uit een penalty voor het **openen** van een gap en een penalty voor de **lengte** ervan
  - De keuze van die kosten is empirisch, maar in de praktijk is openen duur en verlengen goedkoop

![Links één gap van vijf basen, dus één keer openen; rechts vijf losse gaps, dus vijf keer openen.](img/figuren/dna-les12-gapkosten.svg =642x348)
*Openen is duur, verlengen goedkoop. Eigen figuur.*

> [!KERN] Waarom dat logisch is
> Eén insertie of deletie is **één mutatiegebeurtenis**, of die nu één of tien basen lang is. Vijf losse gaten zijn vijf gebeurtenissen, en dus veel onwaarschijnlijker. De scoring volgt dus de biologie.

Niet alle substituties zijn even waarschijnlijk, dus tellen we ze ook niet allemaal hetzelfde. Daarvoor is een **substitutiematrix**: een tabel met een eigen score per vervanging. Bij aminozuren maakt dat veel meer uit dan bij nucleotiden.

#### **Wat een hogere Raw Score oplevert**

De keten die de les trekt: minder gaps, kortere gaplengtes en hogere identiteit tussen de sequenties geven een betere alignment, dus een hogere Raw Score, dus een significanter resultaat.

#### **De bit-score**

Raw scores zijn specifiek voor de sequenties in kwestie en kunnen niet tussen zoekopdrachten vergeleken worden. Daarom wordt een genormaliseerde bit-score (S') gebruikt, met normalisatieparameters lambda en K, die wél vergelijkbaar is.

Hoe hoger de bit-score, hoe beter de alignment-kwaliteit in de hele set. Vuistregel uit de les: een goede bit-score is ongeveer twee keer de lengte van de query.

#### **Terug naar de E-value**

De formule die de les geeft: E = m maal n gedeeld door 2 tot de macht S', waarbij m de lengte van de query-sequentie is en n de totale lengte van de database, dus de som van alle sequenties, tot in de miljarden.

Omdat S' in de exponent van de noemer zit, geldt: hoe hoger de bit-score, hoe lager de E-value. En omdat n in de teller zit, zie je hier de databasegrootte terug die je bij de simpele kansberekening ook al tegenkwam.

#### **Wat je moet onthouden**

  - Hoe hoger de bit-score, hoe beter de sequentie-overeenkomst
  - De raw score hangt samen met gaps en met matches en mismatches
  - Bij een goede BLAST-hit is de bit-score ongeveer twee keer de lengte van de alignment
  - Hoe hoger de bit-score, hoe lager de E-value, hoe beter de hit

Een goede hit is dus: bit-score rond twee keer de lengte van je inputsequentie, en een E-value extreem dicht bij nul.

En over de verhouding tussen de simpele en de echte statistiek: in een perfecte wereld zonder gaps en mismatches zou je E-value gelijk zijn aan de zuivere kansberekening uit het eerste deel. Biologie is nooit perfect, maar de basisstatistiek kennen maakt BLASTN makkelijker te begrijpen.

### **BLASTP: van 4 nucleotiden naar 20 aminozuren**

Bij BLASTP worden een paar extra parameters gebruikt om de kwaliteit van de alignment te beoordelen: Identities en Positives.

> [!LET OP]
> Let op, de slides verwisselen deze twee. In de slide staat Identities omschreven als vergelijkbare posities en Positives als identieke karakters. Dat is omgekeerd. Correct is:
>
>   - Identities: de posities waar de karakters identiek zijn
>   - Positives: de posities waar de karakters niet identiek zijn maar de substitutie wel positief scoort in de matrix, dus chemisch vergelijkbare aminozuren

Dat Positives altijd groter of gelijk is aan Identities volgt direct uit die definities, en dat is ook wat je in een BLASTP-output ziet.

#### **Waarom aminozuren een matrix nodig hebben**

Bij DNA zijn alle vier de basen chemisch vergelijkbaar. Bij aminozuren niet: twintig stuks, met heel verschillende eigenschappen. Of een vervanging het eiwit kapotmaakt, hangt af van wélke twee het betreft.

![Links Leu naar Ile, beide hydrofoob, met een vinkje; rechts Leu naar Asp, hydrofoob tegenover geladen, met een kruisje.](img/figuren/dna-les12-aminozuur-ruil.svg =642x348)
*Een ruil binnen dezelfde chemische groep is goedkoop, een ruil tussen groepen duur. Eigen figuur.*

Leucine vervangen door isoleucine verandert bijna niets aan structuur en functie. Zulke ruilen gebeuren dus vaak tijdens divergentie, en krijgen daarom een kleine penalty of zelfs een positieve score. Een aminozuur vervangen door één met heel andere eigenschappen is zeldzaam, en krijgt een grote penalty.

Een scoringsmatrix bevat precies dat: per mogelijke vervanging een waarde die meebeweegt met hoe waarschijnlijk die vervanging is.

> [!LET OP] Tegenstrijdigheid in de slides
> Op één slide staat dat het verwisselen van aminozuren met dezelfde eigenschappen EXPENSIVE is. Dat spreekt alle omringende slides tegen. De juiste richting is andersom: {groen:dezelfde eigenschappen is goedkoop en gebeurt vaak}, {rood:andere eigenschappen is duur}.

#### **Hoe de score wordt opgebouwd**

  - Een gap is een penalty
  - Een identiteit is een award
  - Is het niet identiek, dan bepaalt de matrix, bijvoorbeeld PAM, de penalty

De bit-score- en E-value-regels zijn bij BLASTP hetzelfde als bij BLASTN.

#### **PAM en BLOSUM**

PAM en BLOSUM doen hetzelfde werk, maar hun nummers lopen in tegengestelde richting. Dat is een klassieke verwarring.

![Een schaal van sterk verwant naar ver verwant, met BLOSUM 80, 62 en 45 erboven en PAM 1, 120 en 250 eronder; de BLOSUM-nummers dalen naar rechts, de PAM-nummers stijgen.](img/figuren/dna-les12-blosum-pam.svg =960x300)
*Bij BLOSUM betekent een hoger nummer sterker verwant, bij PAM juist een lager nummer. Eigen figuur.*

| Voor welke eiwitten | BLOSUM | PAM |
| :- | :- | :- |
| Sterk verwant | 80 | 1 |
| Midrange, rond 62 procent identiteit | {groen:62, de standaard van BLASTP} | 120 |
| Ver verwant | 45 | 250 |

> [!TIP] Hoe je de richting onthoudt
> **BLOSUM** is genoemd naar het **identiteitspercentage** van de blokken waaruit hij is afgeleid: hoger getal, meer identiteit, dus sterker verwant. **PAM** telt **geaccepteerde mutaties** per 100 aminozuren: hoger getal, meer mutaties, dus verder uit elkaar.

### **De BLAST-output lezen**

#### **Graphic summary**

Die toont een grafiek van de volledige lengte van je query, met de high-scoring pairs (HSPs) van je databasematches daartegen uitgelijnd.

![Schets van een graphic summary. Bovenaan de query van 500 nt. Hit 1: rode balk over de hele lengte. Hit 2: rode balk tot ongeveer nt 480. Hit 3: twee paarse balken, rond nt 1 tot 156 en nt 313 tot 500, verbonden door een dunne lijn. Hit 4: groene balk rond nt 209 tot 333. Hit 5: korte zwarte balk rond nt 375 tot 437. Legenda: zwart onder 40, blauw 40 tot 50, groen 50 tot 80, paars 80 tot 200, rood 200 of hoger.](img/toets/dna-kraak-de-code/l1112-graphic-summary.svg =640x320)
*Graphic summary: hit 1 past over de hele query met een hoge score, hit 3 bestaat uit twee losse stukken, hit 5 is kort en heeft een lage score. Eigen figuur.*

Een High-scoring Segment Pair (HSP) is een lokale alignment zonder gaps die één van de hoogste alignment-scores in een gegeven zoekopdracht haalt.

  - Een dunne lijn geeft aan dat twee HSPs uit dezelfde sequentie komen
  - Kleine verticale lijnen geven breaks aan, dus segmenten die in de werkelijke alignment niet verbonden zijn

#### **De kolommen in de hit list**

| Kolom | Wat er staat |
| :- | :- |
| Max score | De bit-score. Bestaat de hit uit meerdere losse stukken (HSPs), dan is dit de hoogste daarvan |
| Total score | De som van alle segmentscores van die hit |
| Query cover | Welk percentage van jouw query in de gealigneerde stukken zit |
| Perc. Ident | Welk percentage van de posities werkelijk matcht |
| Acc. len | De lengte van de sequentie in de database |

> [!TIP] Een snelle controle
> Zijn **max score en total score gelijk**, dan bestaat de hit uit één stuk. Verschillen ze, dan weet je meteen dat de hit uit meerdere losse HSPs bestaat en dat je query niet in één stuk gedekt is.

> [!LET OP] Kijk niet alleen naar de bovenste hit
> Een hit kan een prachtige E-value hebben op een stuk van 60 basen, terwijl je query 900 lang is. Dan is je query cover 7 procent, en zegt die hit weinig over je sequentie als geheel. Lees E-value, query cover en identiteit altijd samen.

### **Local tegenover global alignment**

BLAST staat voor Basic Local Alignment Search Tool, en dat woord local is wezenlijk.

![Twee panelen. In beide een lange grijze balk met daaronder de korte sequentie in oranje stukken. Paneel 1: de korte sequentie is in acht kleine stukjes over de hele lengte verdeeld, met veel kleine gaps. Paneel 2: de korte sequentie ligt in twee stukken onder het begin en het eind van de lange sequentie, met één grote gap ertussen.](img/toets/dna-kraak-de-code/l1112-local-global.svg =640x299)
*Paneel 1 = global: de korte sequentie is over de hele lengte uitgesmeerd. Paneel 2 = local: de gelijke stukken liggen goed uitgelijnd met één grote gap ertussen. Eigen figuur.*

  - Local alignment zoekt kleinere segmenten in sequenties die goed aligneren. Dat is nuttig om snel sequenties of delen daarvan te vinden die bij een query passen
  - Global alignment probeert zoveel mogelijk van de sequentie zo goed mogelijk te matchen. Dat is nodig voor gedetailleerde sequentievergelijking en -analyse

Het beeld dat de les gebruikt: probeer een mini met een limousine te aligneren.

  - Local alignment wijst de meest overeenkomende en de meest verschillende delen aan: je krijgt één grote gap, maar de vergelijkbare delen zijn goed uitgelijnd
  - Global alignment levert een hoop gaps op: je dacht dat je goed aligneerde, maar het resultaat is rommelig

De les eindigt hier dus met een waarschuwing: de keuze tussen local en global is niet een kwestie van beter of slechter, maar van wat je wil weten. Zoek je een stuk terug, neem local. Wil je twee sequenties over hun volle lengte vergelijken, neem global.

### **Multiple sequence alignment**

Multiple Sequence Alignment (MSA) is het aligneren van meer dan twee sequenties tegelijk. Het wordt niet gebruikt om databases te doorzoeken; het is wat je dóet nadat je meerdere homologe sequenties hebt gevonden die je wil vergelijken of waarmee je bijvoorbeeld een evolutionaire boom wil maken.

  - MSA gebruikt een vergelijkbaar proces om het resultaat van de alignment te beoordelen
  - Het kan op zowel DNA als aminozuren worden toegepast
  - Ook hier worden substitutiematrices gebruikt, om onderscheid te maken tussen meer en minder gangbare nucleotide- of aminozuursubstituties

#### **Wat je met een MSA kunt doen**

Geconserveerde delen van sequenties vinden, om primers te ontwerpen op DNA dat in alle onderzochte soorten voorkomt: universele primers.

Unieke stukken sequentie in een specifieke soort vinden, om primers te ontwerpen op DNA dat uniek is voor die soort: soortspecifieke primers.

Daarnaast:

  - Fylogenetische analyse maken
  - Evolutie volgen, bijvoorbeeld wanneer bepaalde eigenschappen zijn geëvolueerd
  - Verwantschappen tussen soorten afleiden
  - Bronnen van infecties identificeren
  - Functionele domeinen in proteïnen identificeren

Die eerste twee toepassingen zijn elkaars spiegelbeeld en zijn een klassieke toetsvraag: kijk je naar wat alle sequenties gemeen hebben, dan ontwerp je universele primers; kijk je naar wat één sequentie uniek maakt, dan ontwerp je soortspecifieke primers. Precies dezelfde MSA, tegengestelde uitlezing. Het identificeren van infectiebronnen is de forensisch-microbiologische variant daarvan.

### **Fouten en aandachtspunten in de slides**

  - Identities en Positives zijn in de definitie verwisseld; Identities zijn de identieke posities, Positives de positief scorende substituties
  - K wordt aangeduid als purine; K is keto, dus G of T. De purinecode is R (A of G)
  - Op één slide staat dat het verwisselen van aminozuren met dezelfde eigenschappen expensive is; dat is omgekeerd en spreekt de omringende slides tegen
  - In de kansberekening staat (1/4)^4 geschreven als 1:44; bedoeld is 1 gedeeld door 4 tot de macht 4, dus 1/256

### **Veelgemaakte fouten in Les 12**

  - Een lage E-value lezen als „veel overeenkomst”. Het is de verwachte hoeveelheid toevallige treffers van die score
  - Raw scores tussen zoekopdrachten vergelijken. Daarvoor zijn bit-scores genormaliseerd
  - Vergeten dat de E-value stijgt als de database groter wordt, bij dezelfde alignment
  - Bij een korte query verwachten dat de E-value even laag wordt als bij een lange
  - Alleen naar de bovenste treffer kijken en de query cover en identiteit negeren
  - Local en global alignment verwisselen: BLAST werkt local, dus hij vindt ook het passende stúk van een lange sequentie

### **Toets jezelf**

1.  Geef de definitie van de E-value.
2.  Wil je een hoge of een lage E-value, en waarom?
3.  Hoe vaak verwacht je GTAC door toeval in een sequentie van 4096 bp? Reken het uit.
4.  Waarom mag je de min 3 in die berekening verwaarlozen?
5.  Bereken de kans om een specifieke primer van 16 nt te vinden in een sequentie van 4096 bp.
6.  Wat doet een langere query met de E-value, en wat doet een grotere database?
7.  Bereken de kans voor de primer GTCTCTYYTAATGTKAACAATTGCAT. Hoeveel degenerate posities zijn er?
8.  Waar staan Y, K en R voor?
9.  Welke drie zaken vat de Raw Score samen?
10. Waaruit bestaan gapscores, en waarom is het aantal gaps duurder dan de gaplengte?
11. Waarom kun je raw scores niet tussen zoekopdrachten vergelijken, en wat is de oplossing?
12. Wat is de vuistregel voor een goede bit-score?
13. Geef de formule voor de E-value en benoem m en n.
14. Waarom geeft een hogere bit-score een lagere E-value?
15. Beschrijf een goede BLAST-hit in twee getallen.
16. Wat is het verschil tussen Identities en Positives, en welke is altijd groter of gelijk?
17. Waarom hebben aminozuursequenties een substitutiematrix nodig en nucleotiden minder?
18. Waarom krijgt leucine naar isoleucine een kleine penalty?
19. Welke drie elementen bepalen de score bij BLASTP?
20. Welke BLOSUM en welke PAM gebruik je voor sterk verwante proteïnen, en welke voor ver verwante?
21. Welke matrix is de default van BLASTP?
22. In welke richting lopen de nummers van BLOSUM en van PAM?
23. Wat is een HSP?
24. Wat betekent het als max score en total score verschillen?
25. Wat is query cover, en wat volgt eruit als die 100 procent is?
26. Wat is het verschil tussen local en global alignment, en wanneer kies je welke?
27. Leg met het mini-en-limousinevoorbeeld uit wat local en global alignment opleveren.
28. Wat is een MSA, en waarvoor gebruik je die juist níet?
29. Hoe ontwerp je met een MSA universele primers, en hoe soortspecifieke primers?
30. Noem vijf andere toepassingen van een MSA.

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Het aantal sequenties dat je puur door toeval zou verwachten te vinden met dezelfde overeenkomst met je query, of meer.
> 2.  Laag, zo dicht mogelijk bij nul. Dan is de kans dat je die treffer aan toeval te danken hebt verwaarloosbaar.
> 3.  De kans op GTAC is (1/4)⁴ = 1/256. Keer 4096 posities geeft 16 keer.
> 4.  Omdat 4093 en 4096 nauwelijks verschillen; bij lange sequenties valt die correctie weg in de ruis.
> 5.  (1/4)¹⁶ × 4096 = 9,54 × 10⁻⁷.
> 6.  Een langere query verlaagt de E-value, een grotere database verhoogt hem.
> 7.  Drie degenerate posities (twee keer Y, één keer K) en 23 gewone. De kans is (1/4)²³ × (1/2)³ = 1,78 × 10⁻¹⁵.
> 8.  Y is pyrimidine (C of T), K is keto (G of T) en R is purine (A of G).
> 9.  Gaps, goede of perfecte matches, en mismatches.
> 10. Uit een penalty voor het openen van een gap en een penalty voor de lengte. Openen is duurder omdat elke nieuwe gap een aparte mutatiegebeurtenis is, terwijl verlengen bij dezelfde gebeurtenis hoort.
> 11. Omdat een raw score afhangt van de gebruikte scores en sequenties. De oplossing is de genormaliseerde bit-score, met lambda en K.
> 12. Ongeveer twee keer de lengte van de query.
> 13. E = m × n / 2^S', waarin m de lengte van de query is en n de totale lengte van de database.
> 14. Omdat S' in de exponent van de noemer staat: een hogere bit-score maakt de noemer veel groter.
> 15. Een bit-score van ongeveer twee keer de lengte van je query, en een E-value heel dicht bij nul.
> 16. Identities zijn de posities waar de karakters identiek zijn; Positives zijn de posities waar ze verschillen maar de substitutie positief scoort in de matrix. Positives is altijd groter of gelijk.
> 17. Omdat de twintig aminozuren sterk in eigenschappen verschillen, dus de ene vervanging is veel ingrijpender dan de andere. De vier nucleotiden lijken chemisch veel meer op elkaar.
> 18. Omdat ze allebei hydrofoob zijn en ongeveer even groot. Het eiwit verandert er nauwelijks door, dus zo'n ruil komt vaak voor.
> 19. Een award voor identiteit, een penalty voor een gap, en voor een niet-identieke positie de waarde uit de matrix.
> 20. Sterk verwant: BLOSUM80 of PAM1. Ver verwant: BLOSUM45 of PAM250.
> 21. BLOSUM62.
> 22. Tegengesteld: bij BLOSUM betekent een hoger nummer sterker verwant, bij PAM een lager nummer.
> 23. Een High-scoring Segment Pair: een lokale alignment zonder gaps met een van de hoogste scores in de zoekopdracht.
> 24. Dat de hit uit meerdere losse HSPs bestaat; de total score telt ze bij elkaar op.
> 25. Het percentage van je query dat in de gealigneerde stukken zit. Is die 100 procent, dan zijn max score en total score gelijk.
> 26. Local zoekt kleinere stukken die goed passen; global probeert de hele lengte te matchen. Zoek je een stuk terug, neem local. Wil je twee sequenties over hun volle lengte vergelijken, neem global.
> 27. Local wijst de echt overeenkomende delen aan en zet er één grote gap tussen. Global smeert de korte sequentie uit over de hele lange en levert een rommelige alignment met veel gaps op.
> 28. Het aligneren van meer dan twee sequenties tegelijk. Je gebruikt het níet om databases te doorzoeken; dat doe je met BLAST.
> 29. Universele primers ontwerp je op de stukken die in alle sequenties hetzelfde zijn. Soortspecifieke primers ontwerp je juist op een stuk dat alleen in die ene soort zo staat.
> 30. Fylogenetische analyse, evolutie volgen, verwantschappen tussen soorten afleiden, infectiebronnen identificeren en functionele domeinen in eiwitten vinden.

### **Bronnen bij Les 12**

Primaire bron: Les\_12\_BLAST.pptx, Avans Hogeschool, LU1 Les 12, inclusief de notities bij de slides.

Bronnen die op de slides worden aangehaald: NLM/NCBI, BLAST and Evolution workshop 2023, de pagina over de E-value (nlm.nih.gov/ncbi/workshops/2023-08\_BLAST\_evol/e\_value.html); McMillan, Comp 555 Lecture 14, University of North Carolina (csbio.unc.edu/mcmillan/Comp555S16/Lecture14.html), de bron van de uitleg over raw score, bit-score en de E-value-formule; UC Berkeley Library Guides, NCBI Bioinformatics Resources, de pagina BLAST: compare and identify sequences, voor de uitleg van de kolommen in de hit list; Nature Scitable, Trait evolution on a phylogenetic tree, en een MSA-pagina van University College London, bij de toepassingen van multiple sequence alignment.

De drie gesignaleerde fouten en de nagerekende kansen, waaronder de uitkomst 1,78 maal 10^-15 voor de degenerate primer, zijn eigen verificaties bij deze samenvatting.

## **Les 13 – Van alignment naar een fylogenetische boom**

### **Waar de les over gaat**

Fylogenie begrijpen. Let op de bestandsnaam: het bestand heet Les12\_phylogeny.pptx, maar volgens het lesoverzicht van Les 1 is fylogenie Les 13 en BLAST Les 12. In dit document volgen we de officiële nummering.

De leerdoelen, in drie blokken:

  - Basis van de fylogenetische boom: de verschillende typen nodes herkennen, taklengtes interpreteren in het licht van evolutionaire tijd, weten wat bootstrapping is, en topologie begrijpen
  - Genevolutie: orthologe en paraloge genen in een boom onderscheiden, en uitleggen hoe genfuncties evolueren
  - Het bouwen van een fylogenetische boom

### **Basis van de fylogenetische boom**

  - Fylogenetische bomen geven evolutionaire verwantschappen weer
  - Ze zijn gebaseerd op moleculaire of morfologische data
  - Lineages zijn reeksen organismen, populaties, cellen of genen die door voorouder-nakomelingrelaties verbonden zijn
  - Speciatie en genduplicatie leiden tot een splitsing in een lineage
  - Paden kunnen leiden tot uitsterven of tot divergentie in andere lineages

De taklengte wordt gemeten in substituties per site, en dat correleert met tijd. Dat is het punt om vast te houden: een lange tak betekent veel sequentieverandering, en daarmee indirect veel verstreken evolutionaire tijd.

#### **De anatomie van de boom**

  - De oudste lineage is voorouderlijk aan alle organismen in de boom
  - De node onderaan is de meest recente gemeenschappelijke voorouder van alle groepen, dus taxa, in de boom
  - De tips van de takken zijn de huidige organismen of sequenties
  - Branching points of nodes zijn de splitsingen van een voorouderlijke lineage in nakomelinglineages, door speciatie of door genduplicatie

Dus: elke node is een splitsingsgebeurtenis, en of dat een speciatie of een genduplicatie was, bepaalt later of de twee genen orthologen of paralogen zijn.

#### **Dezelfde boom, verschillende weergaven**

Er zijn verschillende manieren om dezelfde verwantschappen in een boom weer te geven. Sommige weergaven zijn echter gevoeliger voor misverstanden en misvattingen over evolutionaire verwantschappen. De les verwijst naar de interactieve field guide van Berkeley om die varianten naast elkaar te bekijken.

### **Clades**

Een **clade** is een groep die één voorouder omvat én alle nakomelingen daarvan. Zo'n groep heet ook monofyletisch. Twee andere groeperingen lijken erop, maar zijn het niet.

![Drie keer dezelfde boom met tips A tot en met E. Monofyletisch: A, B en C samen. Parafyletisch: C, D en E, waarbij A en B ontbreken. Polyfyletisch: A en D, twee losse takken.](img/figuren/dna-les13-clades.svg =984x308)
*Dezelfde boom, drie groeperingen. Alleen de eerste is een clade. Eigen figuur.*

| Groep | Zit de gemeenschappelijke voorouder erin? | Zitten alle nakomelingen erin? |
| :- | :- | :- |
| {groen:Monofyletisch} | Ja | Ja |
| {oranje:Parafyletisch} | Ja | {rood:Nee} |
| {rood:Polyfyletisch} | {rood:Nee} | — |

> [!KERN] Twee vragen, drie termen
> Zit de gemeenschappelijke voorouder er niet in, dan is het {rood:polyfyletisch} en houdt het op. Zit hij er wél in, dan beslist de tweede vraag: alle nakomelingen erbij is {groen:monofyletisch}, een paar missen is {oranje:parafyletisch}.

> [!VOORBEELD] Het klassieke voorbeeld
> "Reptielen" zonder de vogels is parafyletisch: de gemeenschappelijke voorouder zit erin, maar één tak nakomelingen, de vogels, is eruit gelaten. "Dieren die kunnen vliegen" is polyfyletisch: vleermuizen en vogels delen geen vliegende voorouder.

Clades collapsen of prunen is gewoon gebruik om een grote boom leesbaar te houden.

> [!LET OP] Spelling in de slides
> Daar staat Monopheletic, Parapheletic en Polypheletic. Het is monofyletisch, parafyletisch en polyfyletisch, in het Engels monophyletic, paraphyletic en polyphyletic.

### **Sister group, outgroup en de root**

  - Sister group: twee clades die elkaars naaste verwant zijn
  - Outgroup: een organisme dat als referentie wordt meegenomen om te bepalen waar de meest recente gemeenschappelijke voorouder van al je studieorganismen in de boom ligt
  - Die gemeenschappelijke voorouder is de root van de boom

Twee regels bij de outgroup. Je moet zorgen dat de outgroup buiten je studieorganismen valt: studeer je katten, dan kun je een hond als outgroup gebruiken. En zonder root kun je geen verwantschappen binnen een boom afleiden.

Waarom dat laatste zo is: zonder root weet je niet welke richting tijd op loopt, en dus ook niet wie van wie afstamt. De outgroup geeft de boom zijn richting.

In de slides staat op dit punt een typefout: er staat dat de outgroup niet without je studieorganismen mag vallen, waar within bedoeld is. De regel is dus: de outgroup moet buiten de groep vallen.

### **Tree thinking: drie regels**

1.  Tijd loopt van de root naar de tips van de boom, en de taklengte vertegenwoordigt de evolutionaire tijd
2.  Bomen geven evolutionaire verwantschappen weer, niet evolutionaire voortgang. De tips of terminale taxa zijn niet altijd de meest geavanceerde
3.  Rotatie van takken verandert de weergegeven evolutionaire verwantschappen niet

> [!LET OP] Klassieke misvatting
> De soort die het meest rechts in de boom staat is niet verder geëvolueerd dan de rest. Alle tips zijn even oud, want ze zijn allemaal nu.

![Drie rechthoekige bomen met de taxa A tot en met E; E is steeds de outgroup](img/toets/dna-kraak-de-code/l1314-drie-bomen.svg =640x240)
*Boom 1 en 2 zijn dezelfde boom, alleen om de knopen gedraaid. Boom 3 is een andere boom: daar is A het nauwst verwant aan C. Eigen figuur.*

#### **Topologie**

Topologie is de takstructuur, en die geeft het patroon van verwantschap in de boom aan. Rotatie op interne nodes verandert de topologie niet.

Dat is de praktische consequentie van regel 3: twee bomen die er heel anders uitzien kunnen exact dezelfde topologie hebben. Je vergelijkt bomen dus op topologie, niet op uiterlijk.

### **Bootstrapping**

Bootstrap-waarden ondersteunen de topologie. Ze geven aan hoeveel van de data de topologie ondersteunt, dus hoe zeker we kunnen zijn dat een clade correct is.

![Gewortelde boom van zes Legionella-isolaten met bootstrapwaarden 100, 97, 88 en 42 bij de knopen](img/toets/dna-kraak-de-code/l1314-boom-bootstrap.svg =640x360)
*De knoop met 42 is zwak onderbouwd; de knopen met 88, 97 en 100 zijn sterk. Eigen figuur.*

  - Het is een evaluatie van de betrouwbaarheid van de boom
  - De waarden liggen tussen 1 en 100, als percentage
  - Hoe hoger de bootstrap-waarde, hoe betrouwbaarder je groepering, omdat meer data die ondersteunt

Het scenario uit de les: twee datasets kunnen dezelfde boom opleveren. Welke van de twee is betrouwbaarder? Dat kun je niet aan de boom zien; bootstrap vertelt het je.

#### **Hoe het werkt: trekken met teruglegging**

![Drie stappen: de echte alignment met vijf posities, een nieuwe set waarin positie 2 twee keer is getrokken en positie 3 ontbreekt, en een stapel bomen waarvan er 87 van de 100 dezelfde groepering geven.](img/figuren/dna-les13-bootstrap.svg =984x348)
*Bootstrapping: steeds opnieuw trekken uit je eigen data en kijken hoe vaak dezelfde boom eruit komt. Eigen figuur.*

1.  Trek een willekeurige positie uit je alignment; die wordt de eerste positie van je nieuwe set
2.  Trek opnieuw, uit de volledige oorspronkelijke set
3.  Ga door tot je nieuwe set even groot is als het origineel
4.  Bouw daar een boom van
5.  Herhaal dat duizenden keren

> [!KERN] Waarom mét teruglegging?
> Zonder teruglegging trek je uiteindelijk precies dezelfde posities, alleen in een andere volgorde. Elke replicaat zou dan dezelfde boom geven en je meet niets. Juist doordat sommige posities dubbel meetellen en andere wegvallen, zie je hoe gevoelig je boom is voor welke posities je toevallig hebt.

#### **De uitkomst lezen**

De bootstrap-waarde bij een node is het percentage van de resampled datasets dat een boom met die groepering oplevert. Twee voorbeelden uit de les:

  - Bootstrap = {oranje:50} betekent dat 50 procent van de resampled datasets een boom oplevert waarin Species 2 en Species 3 samen clusteren
  - Bootstrap = {groen:100} betekent dat 100 procent van de resampled datasets die clustering oplevert

Het voorbeeld uit de literatuur op de slides: Efron et al., PNAS 1996, waarin 200 bootstrap-replicaties werden gedaan op 11 soorten.

### **Casus: de cholera-epidemie in Haïti**

Dit is het toepassingsvoorbeeld van de les, en meteen de forensisch-epidemiologische kant van fylogenie.

  - Cholera, veroorzaakt door Vibrio cholerae, is nog steeds een indicator van ongelijkheid en gebrek aan sociale ontwikkeling
  - Infectie ontstaat door het eten of drinken van besmet voedsel of water
  - In 2010, na een verwoestende aardbeving, werd cholera opnieuw in Haïti geïntroduceerd, met hoge morbiditeit en mortaliteit
  - In 2016 gaf de VN een rol toe in de introductie van cholera door VN-vredestroepen uit Nepal
  - Een fylogenie van V. cholerae-DNA-sequenties uit Haïti en elders toonde dat de monsters uit Haïti en Nepal een meest recente gemeenschappelijke voorouder delen

De fylogenetische details uit Hendriksen et al., 2011, mBio, Figuur 1: één maximum parsimony-boom, gereconstrueerd uit 752 SNPs uit 34 volledige genoomsequenties. Daarvan waren 184 SNPs parsimony-informatief, en zes daarvan homoplastisch, wat een consistency index van {groen:0,97} oplevert, uitgezonderd de niet-informatieve karakters.

Wat die cijfers betekenen. Parsimony-informatief betekent dat een SNP daadwerkelijk onderscheid maakt tussen mogelijke boomtopologieën; de overige SNPs zijn constant of uniek voor één isolaat en dragen niets bij. Homoplasie is dezelfde verandering die onafhankelijk op twee plaatsen in de boom ontstaat, en die verstoort het signaal. Een consistency index van 0,97 is dus hoog: bijna alle informatieve karakters passen in één boom, en de conclusie over de verwantschap tussen Haïti en Nepal staat daarmee stevig.

### **Genevolutie: homologen, orthologen en paralogen**

Elk gen evolueert op zijn eigen manier. Homologen zijn genen die een gemeenschappelijke voorouder delen. Er zijn twee vormen:

  - {blauw:Ortholoog}: de gemeenschappelijke voorouder splitste in twee lineages door speciatie
  - {paars:Paraloog}: de gemeenschappelijke voorouder splitste in twee lineages door genduplicatie

Hoe je dat in een boom leest:

  - Delen genen van verschillende soorten een meest recente gemeenschappelijke voorouder, dan zijn het orthologen
  - Delen genen binnen één soort een meest recente gemeenschappelijke voorouder, dan zijn het paralogen

Dus je kijkt bij de relevante node: staat er een speciatie-gebeurtenis, dan {blauw:orthologen}; staat er een duplicatie binnen dezelfde soort, dan {paars:paralogen}.

![Genboom: een voorouderlijk gen splitst bij knooppunt P in twee takken. De bovenste tak splitst bij knooppunt Q in mens gen-A en muis gen-A, de onderste tak bij knooppunt R in mens gen-B en muis gen-B.](img/toets/dna-kraak-de-code/l1112-genboom-duplicatie.svg =640x341)
*P is een genduplicatie, Q en R zijn soortsplitsingen. Mens gen-A en muis gen-A zijn ortholoog; gen-A en gen-B zijn paraloog. Eigen figuur.*

#### **Wat er na een genduplicatie kan gebeuren**

Genfamilies ontstaan door genduplicatie. Wat er daarna met de tweede kopie gebeurt, kan vier kanten op.

![Vier panelen: gene redundancy met twee keer dezelfde functie, gene copy loss met een pseudogen, neofunctionalisatie met een nieuwe functie, en subfunctionalisatie waarbij de oude taak over twee kopieën verdeeld raakt.](img/figuren/dna-les13-na-duplicatie.svg =642x650)
*Vier mogelijke uitkomsten na een genduplicatie. Eigen figuur.*

| Uitkomst | Wat er gebeurt |
| :- | :- |
| Gene redundancy | Beide kopieën blijven hetzelfde doen; nuttig als je veel van dat eiwit nodig hebt |
| Gene copy loss | Eén kopie wordt gedeleteerd of een pseudogen; je bent terug bij de oude situatie |
| Neofunctionalisatie | Eén kopie verzamelt mutaties en krijgt een nieuwe functie |
| Subfunctionalisatie | Elke kopie houdt een deel van de oude taak; samen doen ze nog het hele werk |

> [!LET OP] Drie of vier?
> De slidetekst noemt er drie en laat subfunctionalisatie weg; de bijbehorende figuur noemt er vier. Vraagt de toets om drie, geef de drie uit de tekst. Is de vraag open, noem dan alle vier.

Het voorbeeld uit de les: alle geurreceptoren in zes soorten geleedpotigen komen uit één voorouderlijk receptorgen. Daarin zie je beide relaties tegelijk: receptoren van verschillende soorten zijn onderling {blauw:orthologen}, receptoren binnen één soort zijn {paars:paralogen}.

### **Een fylogenetische boom bouwen**

De pijplijn volgens Kapli et al., 2020, Nature Reviews Genetics, Figuur 1:

1.  Data verzamelen met all-against-all-vergelijkingen (BLAST of vergelijkbaar) om sequenties te vinden die homoloog zijn tussen alle soorten van interesse; clusteringalgoritmes identificeren vervolgens de vermoedelijke orthologe genen, waarvan de verwantschappen de soortfylogenie zouden moeten weerspiegelen. Een alternatief is directe orthologvoorspelling, bijvoorbeeld met OrthoFinder
2.  De sequenties van die vermoedelijke orthologen aligneren tot een multiple sequence alignment (MSA)
3.  Uit die MSA een eerste fylogenetische boom maken, om resterende paralogen, contaminanten en andere problematische sequenties op te sporen; die vallen op door ongewoon lange takken
4.  De MSA filteren om regio's met onbetrouwbare alignment te verwijderen
5.  De orthologen concateneren tot een supermatrix, en die analyseren om de soortfylogenie af te leiden. Voor verschillende partities van de MSA mogen daarbij verschillende modellen worden gebruikt, of onafhankelijk geschatte substitutieparameters onder hetzelfde algemene model

> [!LET OP]
> De slide vat deze stappen samen als vier punten en labelt stap c als alignment- en site-filtering en stap d als phylogeny inference. De figuurlegenda die eronder staat geeft vijf stappen, waarbij c de eerste boom is, d de filtering en e de supermatrix. Houd de vijf stappen van de legenda aan; die zijn volledig.

De logica van die eerste boom in stap 3 is het aardigste deel van deze pijplijn: je maakt een boom niet alleen als eindresultaat, maar ook als controle-instrument op je eigen dataset. Een sequentie die er niet thuishoort verraadt zichzelf door een abnormaal lange tak.

### **Fouten en aandachtspunten in de slides**

  - De bestandsnaam zegt Les 12, maar volgens het lesoverzicht is fylogenie Les 13
  - Monopheletic, Parapheletic en Polypheletic zijn verkeerd gespeld; het is monophyletic, paraphyletic en polyphyletic
  - Bij de outgroup staat without waar within bedoeld is: de outgroup moet buiten je studiegroep vallen
  - De slidetekst noemt drie uitkomsten na genduplicatie, de bijbehorende figuur vier; subfunctionalisatie ontbreekt in de tekst
  - De stappenlabels van de boombouwpijplijn lopen niet gelijk met de figuurlegenda: de slide geeft vier stappen, de legenda vijf

### **Veelgemaakte fouten in Les 13**

  - Een bootstrapwaarde lezen als de kans dat de boom juist is. Het is de steun van de data voor die ene groepering
  - Takken op het oog groeperen omdat ze in de weergave naast elkaar staan. Alleen de topologie telt; rotatie om een knoop verandert niets
  - De outgroup vergeten of willekeurig kiezen. Zonder outgroup ligt de wortel niet vast
  - Een lange tak als „meer verwant” lezen. Een lange tak betekent veel verandering, niet nabijheid
  - Takafstanden negeren bij een boom die alleen de topologie laat zien

### **Toets jezelf**

1.  Waarop zijn fylogenetische bomen gebaseerd?
2.  Wat is een lineage, en wat laat een lineage splitsen?
3.  In welke eenheid wordt taklengte gemeten, en waarmee correleert dat?
4.  Wat stellen de tips van de takken voor, en wat de nodes?
5.  Wat is de node onderaan de boom?
6.  Definieer monofyletisch, polyfyletisch en parafyletisch.
7.  Welke twee vragen onderscheiden die drie termen van elkaar?
8.  Waarom collapse of prune je clades?
9.  Wat is een sister group?
10. Wat is een outgroup, waarvoor dient die, en welke eis geldt bij de keuze?
11. Waarom kun je zonder root geen verwantschappen afleiden?
12. Noem de drie regels van tree thinking.
13. Waarom is de meest rechtse soort in een boom niet de meest geëvolueerde?
14. Wat is topologie, en wat doet rotatie op een interne node ermee?
15. Wat geeft een bootstrap-waarde aan, en tussen welke waarden ligt die?
16. Wat betekent sampling with replacement, en waarom is teruglegging noodzakelijk?
17. Beschrijf de bootstrapprocedure in vijf stappen.
18. Wat betekent een bootstrap-waarde van 50 bij een node?
19. Twee datasets geven dezelfde boom. Hoe bepaal je welke betrouwbaarder is?
20. Wat gebeurde er in 2010 en in 2016 rond de cholera in Haïti?
21. Wat toonde de fylogenie van V. cholerae aan, en op basis van hoeveel SNPs en genomen?
22. Wat betekent parsimony-informatief, en wat is homoplasie?
23. Wat zegt een consistency index van 0,97?
24. Wat zijn homologen, en welke twee vormen zijn er?
25. Hoe zie je in een boom of twee genen orthologen of paralogen zijn?
26. Hoe worden genfamilies gevormd?
27. Noem de vier mogelijke evolutionaire uitkomsten na een genduplicatie.
28. Wat is het verschil tussen neofunctionalisatie en subfunctionalisatie?
29. Noem de vijf stappen van het bouwen van een fylogenetische boom.
30. Waarom maak je in stap 3 al een boom, voordat de definitieve analyse klaar is?
31. Waaraan herken je een problematische sequentie in die eerste boom?
32. Wat is een supermatrix?

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Op moleculaire data, zoals DNA- of eiwitsequenties, of op morfologische data.
> 2.  Een reeks organismen, populaties, cellen of genen die door voorouder-nakomelingrelaties verbonden zijn. Een lineage splitst bij soortvorming of bij genduplicatie.
> 3.  In substituties per site, en dat correleert met verstreken evolutionaire tijd.
> 4.  De tips zijn de huidige organismen of sequenties; de nodes zijn de splitsingsgebeurtenissen.
> 5.  De meest recente gemeenschappelijke voorouder van alle taxa in de boom: de wortel.
> 6.  Monofyletisch: de voorouder plus alle nakomelingen. Parafyletisch: de voorouder, maar niet alle nakomelingen. Polyfyletisch: de gemeenschappelijke voorouder zit er niet in.
> 7.  Zit de gemeenschappelijke voorouder erin? En zo ja, zitten alle nakomelingen erin?
> 8.  Om een grote boom leesbaar te houden.
> 9.  Twee clades die elkaars naaste verwant zijn.
> 10. Een organisme dat je als referentie meeneemt om de wortel te bepalen. Het moet buiten je studiegroep vallen: bestudeer je katten, neem dan bijvoorbeeld een hond.
> 11. Zonder wortel weet je niet welke kant de tijd op loopt, en dus ook niet wie van wie afstamt.
> 12. Tijd loopt van de wortel naar de tips; een boom toont verwantschap en geen vooruitgang; en takken om een knoop draaien verandert niets.
> 13. Omdat alle tips even oud zijn: ze zijn allemaal nu. De volgorde van links naar rechts is alleen een tekenkeuze.
> 14. De takstructuur, dus het patroon van verwantschap. Rotatie op een interne node verandert de topologie niet.
> 15. Hoeveel van de data die groepering ondersteunt, uitgedrukt als percentage tussen 1 en 100.
> 16. Dat je dezelfde positie meer dan één keer kunt trekken. Zonder teruglegging krijg je elke keer dezelfde data terug en meet je niets.
> 17. Trek een willekeurige positie, trek opnieuw, ga door tot de set even groot is, bouw er een boom van, en herhaal dat duizenden keren.
> 18. Dat de helft van de nieuwe datasets een boom met die groepering oplevert. Dat is zwakke steun.
> 19. Niet aan de boom zelf; daarvoor kijk je naar de bootstrapwaarden.
> 20. In 2010 werd cholera na de aardbeving opnieuw in Haïti geïntroduceerd. In 2016 erkende de VN een rol van haar vredestroepen uit Nepal daarin.
> 21. Dat de isolaten uit Haïti en Nepal een meest recente gemeenschappelijke voorouder delen. De boom is gebaseerd op 752 SNPs uit 34 volledige genomen.
> 22. Parsimony-informatief betekent dat een SNP onderscheid maakt tussen mogelijke topologieën. Homoplasie is dezelfde verandering die onafhankelijk op twee plekken in de boom ontstaat.
> 23. Dat bijna alle informatieve karakters in één boom passen, dus dat de conclusie stevig staat.
> 24. Genen met een gemeenschappelijke voorouder. De twee vormen zijn orthologen (ontstaan bij soortvorming) en paralogen (ontstaan bij genduplicatie).
> 25. Je kijkt wat er bij de gedeelde knoop gebeurde. Een soortsplitsing geeft orthologen, een duplicatie binnen dezelfde soort geeft paralogen.
> 26. Door genduplicatie: genen met een gemeenschappelijke voorouder en verwante functies horen in één familie.
> 27. Gene redundancy, gene copy loss, neofunctionalisatie en subfunctionalisatie.
> 28. Bij neofunctionalisatie krijgt één kopie een nieuwe functie erbij. Bij subfunctionalisatie verdelen de twee kopieën de oude functie onder elkaar.
> 29. Homologen zoeken met all-against-all-vergelijkingen, die aligneren tot een MSA, daar een eerste boom van maken als controle, de MSA filteren, en de orthologen concateneren tot een supermatrix voor de uiteindelijke analyse.
> 30. Als controle op je eigen dataset: zo zie je of er sequenties tussen zitten die er niet thuishoren.
> 31. Aan een ongewoon lange tak.
> 32. De aan elkaar geplakte alignments van alle orthologe genen, die je samen analyseert om de soortfylogenie af te leiden.

### **Bronnen bij Les 13**

Primaire bron: Les12\_phylogeny.pptx, Avans Hogeschool, LU1 Les 13 volgens het lesoverzicht, inclusief de notities bij de slides.

Bronnen die op de slides worden aangehaald: Understanding Evolution van UC Berkeley, de Tree Room, met de pagina's What is an evolutionary tree, Field guide to evolutionary trees, Understanding evolutionary relationships, Clades within clades en Tips for tree reading (evolution.berkeley.edu); EMBL-EBI Training, Introduction to phylogenetics, de pagina over topologie (ebi.ac.uk/training); Efron B., Halloran E. en Holmes S., 1996, Bootstrap confidence levels for phylogenetic trees, PNAS 93(23): 13429, doi:10.1073/pnas.93.23.13429; Hendriksen R.S. et al., 2011, Population genetics of Vibrio cholerae from Nepal in 2010, mBio, doi:10.1128/mbio.00157-11, de bron van de Haïti-casus; United Nations Peacekeeping, Remarks to the General Assembly on a New Approach to Address Cholera in Haiti (2016); Canestro C. et al., 2013, Seminars in Cell and Developmental Biology, doi:10.1016/j.semcdb.2012.12.008, de bron van de figuur over de evolutionaire uitkomsten van genduplicatie; een studie over geurreceptoren in geleedpotigen in eLife, doi:10.7554/eLife.02115; Kapli P., Yang Z. en Telford M.J., 2020, Phylogenetic tree building in the genomic age, Nature Reviews Genetics, doi:10.1038/s41576-020-0233-0, de bron van de boombouwpijplijn.

De uitleg van parsimony-informatief, homoplasie en de consistency index, de twee-vragenregel om monofyletisch, parafyletisch en polyfyletisch te scheiden, en het signaleren van de vierde duplicatie-uitkomst uit de figuurlegenda, zijn toelichtingen bij deze samenvatting.

## **Les 14 – Van SNP naar functioneel proteïnedomein**

### **Waar de les over gaat**

HGVS-nomenclatuur, SNPs en varianten, en de voorspelling van functionele proteïnedomeinen. De leerdoelen:

  - Weten wat een SNP is en wat een genvariant
  - De basismethoden kennen om een SNP of variant te detecteren
  - Leren werken met de HGVS-nomenclatuur
  - Het effect van een SNP of variant op een functioneel proteïnedomein en op de proteïnefunctie kennen
  - Functionele proteïnedomeinen voorspellen uit aminozuursequenties

> [!LET OP]
> Het laatste leerdoel, het voorspellen van functionele domeinen met tools, komt in de slides niet aan de orde. Dat zit in hoofdstuk 4 van het digitale boek, samen met de casus. De slides dekken de SNP-theorie en de nomenclatuur.

### **Mutaties: twee indelingen**

Mutaties ontstaan door fouten tijdens de DNA-replicatie, replication-dependent, of onafhankelijk van de replicatie, replication-independent. De tweede indeling is naar het celtype waarin ze optreden:

  - {blauw:Somatische mutaties}, in elk celtype behalve gameten of stamcellen: niet erfelijk, en spelen géén grote rol in de evolutie
  - {paars:Germ-line-mutaties}, in de gameten: erfelijk, en belangrijk in de evolutie

De koppeling tussen die twee is de kern: evolutie werkt alleen op wat doorgegeven wordt, dus alleen germ-line-mutaties tellen evolutionair, hoe ingrijpend een somatische mutatie voor het individu ook kan zijn.

### **Wat is een SNP?**

Een SNP, Single Nucleotide Polymorphism, is een variatie in één nucleotide op een specifieke positie in het genoom. Een paar getallen om te onthouden:

  - SNPs komen normaal voor in het DNA van iedereen
  - Gemiddeld één per 1.000 nucleotiden
  - Dat betekent ruwweg 10 miljoen SNPs in het humane genoom

De definitie heeft echter een drempel. We noemen een variant geen SNP tenzij die erfelijk is én in een populatie aanwezig is met een frequentie van {oranje:meer dan 1 procent}. De slides schrijven dat elders als een frequentie van 0,01, wat hetzelfde getal is.

> [!KERN] SNP of variant?
> Dat is dus het onderscheid tussen een SNP en een variant in het algemeen: elke SNP is een variant, maar niet elke variant is een SNP. Een zeldzame pathogene substitutie in één familie is een variant, geen SNP.

#### **Transitie en transversie**

Een SNP ontstaat door substitutie van één basenpaar. Of dat een transitie of een transversie heet, hangt af van de chemische groep waar de basen in zitten.

![A en G staan in een kader purines, C en T in een kader pyrimidines. Pijlen binnen een kader heten transitie, pijlen tussen de kaders transversie.](img/figuren/dna-les14-transitie-transversie.svg =960x330)
*Binnen de groep blijven is een transitie, oversteken is een transversie. Eigen figuur.*

| | Wat er verandert | Voorbeeld |
| :- | :- | :- |
| {blauw:Transitie} | Purine naar purine, of pyrimidine naar pyrimidine | A naar G, C naar T |
| {paars:Transversie} | Purine naar pyrimidine, of andersom | G naar T, A naar C |

> [!TIP] Onthouden met twee letters
> Tran**si**tie blijft bin**si**de de eigen groep; tran**s**ver**s**ie **s**teekt over. Of simpeler: ken je purines (A en G) en pyrimidines (C en T) uit je hoofd, dan is de rest rekenwerk.

Het voorbeeld in de slides is G naar T: purine naar pyrimidine, dus een {paars:transversie}.

### **Minor allele frequency**

De minor allele frequency (MAF) is het aandeel van het tweede meest voorkomende allel, het minor allel, in een gegeven populatie. De drie klassen:

  - Common variant: {oranje:meer dan 5 procent}
  - Low frequency: {oranje:1 tot 5 procent}
  - Rare variant: {oranje:minder dan 1 procent}

Varianten kunnen geassocieerd zijn met genetische ziekten. Genome Wide Association Studies (GWAS) proberen het verband tussen varianten en ziektefenotypen te vinden.

#### **Waarom je veel mensen nodig hebt om zeldzame SNPs te vinden**

De slides leggen uit waarom het aantal bemonsterde chromosomen bepaalt welke SNPs je kunt ontdekken. Met slechts twee chromosomen kun je nooit meer dan 50 procent van de meest voorkomende SNPs leren kennen, die bij 50 procent allelfrequentie zitten. Bij ongeveer acht chromosomen kun je bijna alle zeer frequente polymorfismen vaststellen, maar een veel lager percentage van de zeldzame SNPs; in dat geval ongeveer 50 procent van de SNPs die bij 10 procent frequentie in de populatie voorkomen.

De logica: om de kans te overwinnen dat je een zeldzame SNP überhaupt tegenkomt, moet je van meer mensen bemonsteren. Hoe zeldzamer de variant, hoe groter de steekproef die je nodig hebt.

> [!LET OP]
> Let op de slotregel van die slide. Daar staat dat het niet onmogelijk is om het hele spectrum van gangbare en zeldzame SNPs met zulke grootschalige random-benaderingen te ontdekken. Dat is het omgekeerde van wat het hele betoog erboven aantoont; er is vermoedelijk een ontkenning weggevallen. De conclusie die bij het argument hoort is dat je met dit soort steekproeven het volledige spectrum juist níet dekt.

### **Hoe genetische analyse is opgezet**

De slides zetten twee onderzoeksstrategieën naast elkaar, en dat schema is een nuttige samenvatting van het hele veld:

  - Families — linkage studies — simpele overerving (segregeert) — één gen met een groot effect — variant zeldzaam in de populatie — ongeveer 600 short tandem repeat-markers
  - Populaties — association studies — complexe overerving (aggregeert) — meerdere genen met kleine bijdragen plus omgevingscontext — variant(en) gangbaar in de populatie — meer dan 500.000 tot 1.000.000 polymorfe markers, dus SNPs

De rode draad: zoek je een zeldzaam gen met groot effect, dan kijk je binnen families met weinig markers; zoek je gangbare varianten met kleine effecten, dan kijk je in populaties met honderdduizenden SNPs. Dat verklaart ook waarom GWAS zulke grote cohorten nodig heeft.

En de bredere context die de openingsslide schetst: DNA-sequentie, dus het genotype, plus de omgeving, bepaalt samen de biologie of ziekte, dus het fenotype.

### **HGVS-nomenclatuur**

Een variant beschrijven in gewone taal werkt niet: "een A die een G wordt, ergens vooraan in het gen" is niet terug te vinden. De Human Genome Variation Society heeft daarom één vaste schrijfwijze vastgelegd, en die is opgebouwd uit onderdelen die elk precies één ding zeggen.

![De code OX176218.1:c.301A>G uit elkaar getrokken: de accessiecode is de referentie, c. zegt coderend DNA, 301 is de positie, A is de referentiebase en G is jouw base.](img/figuren/dna-les14-hgvs-opbouw.svg =960x230)
*Elk onderdeel van een HGVS-code zegt precies één ding. Eigen figuur.*

De beschrijving begint altijd met een accessiecode naar de sequentie in een database die als referentie dient. Daarna volgt het letterprefix, en dat is verplicht: het zegt wát voor referentie je gebruikt.

| Prefix | Referentiesequentie |
| :- | :- |
| g. | Genomisch DNA |
| c. | Coderend DNA |
| m. | Mitochondriaal DNA |
| n. | Niet-coderend DNA |
| r. | RNA, dus een transcript |
| p. | Eiwit |

> [!LET OP] Zonder referentie betekent een nummer niets
> Hetzelfde nucleotide krijgt in een g.-notatie een heel ander nummer dan in een c.-notatie, en bij een ander transcript van hetzelfde gen verschuift de c.-nummering opnieuw. Een losse "c.301A>G" zonder accessiecode is dus niet te controleren.

#### **De typen variatie**

Simpel:

  - Substitutie: c.123A\>G — op positie 123 heeft de referentie een A, de variant een G
  - Deletie: c.123del
  - Duplicatie: c.123dup
  - Insertie: c.123\_124insC — bij een insertie moet je een positie tússen twee posities aangeven, anders is niet duidelijk of de insertie vóór of ná 123 valt

Complex:

  - Indel: c.123\_128delinsGTAT — de posities 123 tot en met 128 zijn vervangen door GTAT, dus een deletie gevolgd door een insertie

Combinaties van varianten:

  - Twee allelen: c.\[123A\>G\];\[456C\>T\] — de puntkomma buiten de blokhaken scheidt de twee allelen
  - Meer dan één variant per allel: c.\[123A\>G;456C\>T\] — alles binnen één set blokhaken zit op hetzelfde allel

Dat verschil tussen de haakjes is het hele punt: de plaatsing van de blokhaken, niet het scheidingsteken, vertelt of de varianten in cis of in trans liggen. De slides schrijven de deletie en duplicatie als c.123delA en c.123dupA, met de basenletter erachter, maar gebruiken later c.51del en c.5del zonder letter. De huidige HGVS-aanbeveling is zonder die letter.

#### **Varianten in introns**

In een c.-notatie worden alleen de exonposities geteld: van c.701 springt de nummering meteen door naar c.702 in het volgende exon. Een variant midden in het intron heeft dan geen eigen nummer. HGVS lost dat op door vanaf de dichtstbijzijnde exonpositie te tellen.

![Twee exonen met een intron ertussen. Vanaf c.701 telt een groene pijl 76 posities het intron in, vanaf c.702 telt een oranje pijl 55 posities terug.](img/figuren/dna-les14-intronpositie.svg =960x260)
*Zit de variant in de eerste helft van het intron, dan tel je vooruit met een plus; zit hij in de tweede helft, dan tel je terug met een min. Eigen figuur.*

  - c.701+76A\>G: op de 76e positie van het intron dat ná coderende positie 701 begint, staat in de referentie een A en in jouw sequentie een G
  - c.702-55T\>C: op de 55e positie vóór het einde van het intron dat vóór coderende positie 702 eindigt, staat een T in plaats van een C

> [!KERN] Vooruit of terug
> Dichter bij het vorige exon: plus. Dichter bij het volgende exon: min. Je kiest dus altijd het exon waar je het snelst bij bent, zodat het getal klein blijft.

> [!LET OP] Alleen bij een c.-referentie
> Is de referentie genomisch (g.), dan tellen de intronposities gewoon mee en geef je een intronpositie net zo aan als een exonpositie. De plus- en min-notatie hoort bij een coderende referentie.

Het voorbeeld in de slides heeft drie exonen op de coderende posities 1 tot 370, 371 tot 701 en 702 tot 867, met twee intronen ertussen.

![Drie coderende exonen: exon 1 c.1–c.412, exon 2 c.413–c.688, exon 3 c.689–c.1050, met twee intronen ertussen](img/toets/dna-kraak-de-code/l1314-exonstructuur.svg =640x170)
*Zelfde principe met andere getallen: drie coderende exonen van een fictief gen. De c.-nummering loopt over de intronen heen door, van c.412 naar c.413 en van c.688 naar c.689. Eigen figuur.*

### **De HGVS-opgaven uitgewerkt**

#### **Insertie en frameshift**

Wat is het belangrijkste verschil tussen c.51\_52insTATTTT en c.51\_52insTATAC? De tweede veroorzaakt een frameshift. TATTTT is zes nucleotiden, een veelvoud van drie, dus {groen:in frame}. TATAC is vijf nucleotiden, geen veelvoud van drie, dus {rood:het leesraam verschuift}.

Waarom moet je volgens HGVS de ingevoegde sequentie wél noemen, maar bij een deletie niet, zodat c.51del is toegestaan? Omdat je weet welke posities in de referentiesequentie gedeleteerd zijn, maar niet kunt weten welke extra nucleotiden jouw variant heeft die de referentie niet heeft. De referentie bevat de informatie van de deletie al; die van de insertie niet.

Wat is het verschil tussen c.51\_52insTATTTT en c.51-52insTATTTT? De eerste is een insertie in de coderende sequentie, tussen de posities 51 en 52. De tweede zit in een intron: het min-teken betekent dat je terugtelt vanaf coderende positie 52, dus 51 posities vóór het einde van het intron dat daarvoor ligt. Één teken verschil, een heel andere locatie.

#### **Coördinaten en zekerheid**

Stel dat de sequencing in het lab de eerste nucleotide van een coderende sequentie niet heeft kunnen vastleggen; welke coördinaat gebruik je dan? Je begint te tellen bij het begin van je referentiesequentie. De nummering hangt aan de referentie, niet aan wat jij hebt kunnen meten.

Wat is het verschil tussen p.(Val26Tyr) en p.Val26Tyr? De ronde haakjes betekenen {blauw:voorspeld}; zonder haakjes is het {paars:experimenteel vastgesteld}. Je gebruikt dus haakjes als je het eiwitgevolg uit de DNA-variant hebt afgeleid en niet op eiwitniveau hebt gemeten.

Wat betekent p.(Cys28\_Lys29insTrp)? Er is een tryptofaan ingevoegd tussen de aminozuren 28 en 29, en dat gevolg is voorspeld.

#### **Lezen wat er staat**

Wat betekent chrX:g.32,218,983\_32,984,039del? Een grote deletie op het X-chromosoom, met een genomische referentie, van ruim 765 kb.

Wat betekent GJB2:c.76A\>C? Een substitutie in het GJB2-gen, op coderende positie 76, waar de referentie een A heeft en de variant een C.

#### **Zelf de code opstellen**

Hier komt de 3\'-regel in beeld: kan een variant op meerdere manieren beschreven worden, dan kies je altijd de meest 3\' gelegen mogelijkheid. Dat is geen inhoudelijke keuze, maar een afspraak, zodat twee labs dezelfde variant hetzelfde opschrijven.

**MetTrpSerSerSerHisAsp wordt MetTrpSerSerHisAsp.** Er verdwijnt één serine uit een reeks van drie, op de posities 3, 4 en 5. De 3\'-regel kiest de laatste: {groen:p.Ser5del}. De slides schrijven p.5del zonder het aminozuur; de volledige notatie noemt het mee.

**ATGTGGTCCAGTTCCCACGAT wordt ATGTGGTCCTCCCACGAT.** Er verdwijnen drie nucleotiden. Nagerekend past er maar één mogelijkheid: AGT op de posities 10 tot en met 12, dus {groen:c.10\_12del}.

**TGGGGCAT wordt TGGGCAT.** Er verdwijnt één G uit een reeks van vier, dus de posities 2, 3, 4 en 5 passen allemaal. De 3\'-regel kiest de laatste: {groen:c.5del}.

**ATGCCCA wordt ATGCCCCA.** Er komt één C bij in een reeks van drie C\'s. De slides geven {rood:c.6\_7insC}, en dat is niet HGVS-conform.

![Twee panelen: links wordt een C toegevoegd achter een rij C\'s, wat een duplicatie is en c.6dup heet; rechts wordt een A tussen andere basen gezet, wat wel een insertie is.](img/figuren/dna-les14-dup-of-ins.svg =642x328)
*Is de toegevoegde base een kopie van de buur, dan is het een dup en geen ins. Eigen figuur.*

> [!KERN] dup of ins?
> Is de toegevoegde sequentie een kopie van wat er direct vóór staat, dan is het volgens HGVS een duplicatie, geen insertie. De toegevoegde C staat achter een bestaande C, dus met de 3\'-regel wordt het {groen:c.6dup}. Gebruik die notatie, en vermeld eventueel dat het antwoordmodel c.6\_7insC geeft.

#### **Varianten op RNA-niveau**

De slides geven ook een RNA-voorbeeld op LRG\_199t1, met de referentie AGAUGAAAGUGCUAGGCUGAGUCGCUAG:

  - Varianten op twee allelen: r.\[76a\>u\];\[79u\>c\], met twee aparte sets blokhaken
  - Varianten op één allel: alles binnen één set blokhaken

> [!LET OP]
> Let op dat de slide bij het ene-allel-geval een komma gebruikt waar bij DNA een puntkomma staat. HGVS gebruikt binnen één allel een puntkomma. Houd de puntkomma aan.

### **Van DNA-mutatie naar verandering in proteïnefunctie**

De twee voorbeelden uit de slides laten precies het verschil tussen een stille en een missense-mutatie zien:

  - ACA TT{blauw:T} GGA wordt ACA TT{rood:C} GGA. Dat is Thr Phe Gly in beide gevallen: de derde positie van het Phe-codon verandert, maar door de redundantie van de genetische code blijft het aminozuur gelijk. Een stille, synonieme mutatie
  - TGT G{blauw:G}T ATA wordt TGT G{rood:T}T ATA. Dat is Cys Gly Ile tegenover Cys Val Ile: glycine wordt valine. Een missense-mutatie

Dit is dezelfde redundantie van de genetische code die in Les 11 verklaarde waarom DNA-sequenties sneller divergeren dan aminozuursequenties. Hier zie je het gevolg op het niveau van één mutatie.

![Domeinkaart van een eiwit van 640 aminozuren met signaalpeptide 1–24, kinasedomein 96–352, coiled-coil 401–455 en bindingsdomein 512–598](img/toets/dna-kraak-de-code/l1314-domeinkaart.svg =640x200)
*Domeinkaart van een fictief eiwit: het domein waarin een mutatie valt, zegt iets over het mogelijke effect. Eigen figuur.*

### **Casus: Junctional Epidermolysis Bullosa**

JEB is een zeldzame huidziekte waarbij patiënten zeer fragiele huid hebben, met blaren en huiderosie als reactie op relatief onschuldig trauma. De ziekte wordt veroorzaakt door de afwezigheid of het functieverlies van laminine 332 (LM332), type VII collageen, of integrine alfa-6-bèta-4.

De casus in hoofdstuk 4 gaat over een acceptor splice site-mutatie in LAMB3, een subunit van LM332. Die mutatie wordt op twee manieren genoteerd, en je moet beide kunnen lezen.

#### **c.1977-1G\>A ontleed**

  - c. betekent dat de referentie coderend DNA is
  - 1977 is de coderende positie
  - \-1 betekent één positie vóór coderende positie 1977, dus de laatste nucleotide van het voorafgaande intron
  - G\>A is een substitutie van G naar A, en omdat dat purine naar purine is, een transitie

Die -1-positie is de acceptor splice site, in de slides splice receptor site genoemd. Dat is de 3'-splitsingsplaats van het intron. Doordat die plaats stuk is, kan het spliceosoom het intron niet correct verwijderen, en kan het LAMB3-proteïne zeer slecht gevormd raken. Daarmee is dit het schoolvoorbeeld van hoe ingrijpend één SNP kan zijn: een enkele basenverandering buiten de coderende sequentie, die het hele proteïne sloopt.

#### **IVS 14-1G\>A ontleed**

  - IVS staat voor intervening sequences, en verwijst hier naar een intron
  - 14 betekent intron 14
  - \-1 is weer de -1-positie van het intron, dus de acceptor splice site
  - G\>A is dezelfde substitutie

> [!KERN] Belangrijk
> IVS is géén officiële HGVS-nomenclatuur, vanwege verwarring in de annotatie en problemen bij softwareontwikkeling. Je komt het tegen in oudere literatuur en moet het kunnen lezen, maar je schrijft zelf c.1977-1G\>A.

### **Fouten en aandachtspunten in de slides**

  - Het antwoord c.6\_7insC op de opgave ATGCCCA naar ATGCCCCA is niet HGVS-conform; een insertie die een kopie is van de voorafgaande sequentie is een duplicatie, dus c.6dup
  - Het antwoord p.5del mist het aminozuur; de volledige notatie is p.Ser5del
  - De slotregel over het ontdekken van het volledige SNP-spectrum zegt het omgekeerde van wat het betoog erboven aantoont; er lijkt een ontkenning weggevallen
  - Laminine 322 moet laminine 332 zijn; de slide schrijft verderop zelf LM332
  - Type VII collageen wordt afgekort als C17; de gangbare afkortingen zijn COL7 of C7
  - De mutatie wordt geschreven als C1977-1G\>A met een hoofdletter C; het HGVS-prefix is een kleine letter: c.1977-1G\>A
  - Het RNA-voorbeeld gebruikt binnen één allel een komma waar HGVS een puntkomma voorschrijft
  - De deletie en duplicatie staan in de typenlijst als c.123delA en c.123dupA, met basenletter, terwijl de opgaven verderop de huidige notatie zonder letter gebruiken
  - Splice receptor site is de term in de slides; de gangbare term is acceptor splice site
  - Het leerdoel over het voorspellen van functionele domeinen komt in de slides niet aan de orde; dat zit in hoofdstuk 4 van het digitale boek

### **Veelgemaakte fouten in Les 14**

  - Een c.-notatie geven zonder de referentie waarop hij betrokken is. Dezelfde variant krijgt bij een ander transcript een ander nummer
  - p. opschrijven als vaststelling. Tussen haakjes betekent het een voorspelling, zolang het eiwit niet gemeten is
  - Transitie en transversie verwisselen. Een transitie blijft binnen de purines of binnen de pyrimidines
  - Bij een deletie of duplicatie de 3'-regel vergeten: bij meerdere gelijkwaardige notaties kies je de meest 3'-gelegen
  - Elke SNP een mutatie noemen. Een variant die vaak voorkomt in de populatie is daarmee niet ziekmakend
  - Een variant beoordelen zonder te kijken of hij in een functioneel domein of een splice site valt

### **Toets jezelf**

1.  Noem de twee indelingen van mutaties, en zeg bij elk waarin de twee categorieën verschillen.
2.  Waarom spelen somatische mutaties geen rol in de evolutie?
3.  Geef de definitie van een SNP, inclusief de frequentiedrempel.
4.  Hoe vaak komt een SNP gemiddeld voor, en hoeveel SNPs heeft het humane genoom ruwweg?
5.  Wat is het verschil tussen een SNP en een variant?
6.  Wat is het verschil tussen een transitie en een transversie? Is G naar T er een van beide?
7.  Wat is de minor allele frequency, en wat zijn de drie klassen?
8.  Waarvoor dient een GWAS?
9.  Waarom heb je grote steekproeven nodig om zeldzame SNPs te vinden?
10. Zet de twee onderzoeksstrategieën naast elkaar: welk studieontwerp, welk type overerving, welk type gen, welke variantfrequentie en welke markers horen bij families en welke bij populaties?
11. Noem de zes HGVS-letterprefixen met hun betekenis.
12. Met wat begint een HGVS-beschrijving, vóór het prefix?
13. Geef de notatie voor een substitutie, deletie, duplicatie, insertie en indel.
14. Waarom moet je bij een insertie twee posities aangeven?
15. Wat is het verschil tussen c.\[123A\>G\];\[456C\>T\] en c.\[123A\>G;456C\>T\]?
16. Wat betekent c.701+76A\>G, en wat betekent c.702-55T\>C?
17. Wanneer tel je met een plus en wanneer met een min in een intron?
18. Wat is het verschil in intronnummering tussen een c.- en een g.-referentie?
19. Welke van c.51\_52insTATTTT en c.51\_52insTATAC geeft een frameshift, en waarom?
20. Waarom moet je bij een insertie de sequentie noemen en bij een deletie niet?
21. Wat is het verschil tussen c.51\_52insTATTTT en c.51-52insTATTTT?
22. Wat is het verschil tussen p.(Val26Tyr) en p.Val26Tyr?
23. Wat betekent p.(Cys28\_Lys29insTrp)?
24. Wat is de 3'-regel, en wanneer gebruik je die?
25. MetTrpSerSerSerHisAsp wordt MetTrpSerSerHisAsp. Geef de HGVS-code.
26. TGGGGCAT wordt TGGGCAT. Geef de HGVS-code en leg uit waarom.
27. ATGCCCA wordt ATGCCCCA. Geef de HGVS-code en leg uit waarom het geen insertie is.
28. Wanneer is een toevoeging een dup en wanneer een ins?
29. ACA TTT GGA wordt ACA TTC GGA. Wat voor mutatie is dit, en waarom verandert het proteïne niet?
30. TGT GGT ATA wordt TGT GTT ATA. Wat voor mutatie is dit?
31. Wat is JEB, en door welke drie proteïnen kan het veroorzaakt worden?
32. Ontleed c.1977-1G\>A in vier delen.
33. Waarom is de -1-positie van een intron zo kritisch?
34. Ontleed IVS 14-1G\>A, en zeg waarom je deze notatie niet zelf moet gebruiken.

> [!VRAAG] Klaar? Kijk jezelf na
> [ANTWOORD]
>
> 1.  Naar het moment van ontstaan: afhankelijk of onafhankelijk van de replicatie. En naar het celtype: somatisch (niet erfelijk) of germ-line (erfelijk).
> 2.  Omdat ze niet in de gameten zitten en dus niet worden doorgegeven. Evolutie werkt alleen op wat overgaat naar de volgende generatie.
> 3.  Een variatie in één nucleotide op een bepaalde positie, die erfelijk is en in meer dan 1 procent van de populatie voorkomt.
> 4.  Gemiddeld één per 1.000 nucleotiden, dus ruwweg 10 miljoen in het humane genoom.
> 5.  Elke SNP is een variant, maar niet elke variant is een SNP: een zeldzame variant haalt de drempel van 1 procent niet.
> 6.  Een transitie blijft binnen de purines of binnen de pyrimidines; een transversie steekt over. G naar T is purine naar pyrimidine, dus een transversie.
> 7.  Het aandeel van het op één na meest voorkomende allel. Common: meer dan 5 procent. Low frequency: 1 tot 5 procent. Rare: minder dan 1 procent.
> 8.  Om verbanden te vinden tussen varianten en ziektefenotypen in grote populaties.
> 9.  Omdat je een zeldzame variant alleen tegenkomt als je genoeg mensen bemonstert. Hoe zeldzamer de variant, hoe groter de steekproef.
> 10. Families: linkage studies, simpele overerving, één gen met een groot effect, een zeldzame variant, ongeveer 600 STR-markers. Populaties: association studies, complexe overerving, meerdere genen met kleine bijdragen plus omgeving, gangbare varianten, meer dan 500.000 SNP-markers.
> 11. g. genomisch, c. coderend DNA, m. mitochondriaal, n. niet-coderend, r. RNA, p. eiwit.
> 12. Met een accessiecode naar de referentiesequentie in een database.
> 13. c.123A>G, c.123del, c.123dup, c.123_124insC en c.123_128delinsGTAT.
> 14. Omdat anders niet duidelijk is of de insertie vóór of ná die positie valt.
> 15. In het eerste geval liggen de twee varianten op verschillende allelen, in het tweede op hetzelfde allel. De plaatsing van de blokhaken bepaalt dat.
> 16. c.701+76A>G: de 76e positie van het intron dat ná c.701 begint. c.702-55T>C: de 55e positie vóór het einde van het intron dat vóór c.702 eindigt.
> 17. Met een plus als de variant dichter bij het vorige exon ligt, met een min als hij dichter bij het volgende exon ligt.
> 18. Bij een c.-referentie tellen alleen de exonposities mee, dus heb je de plus- en min-notatie nodig. Bij een g.-referentie tellen de intronposities gewoon mee.
> 19. c.51_52insTATAC, want TATAC is vijf nucleotiden en dus geen veelvoud van drie. TATTTT is er zes en blijft in frame.
> 20. Omdat de referentie al vastlegt welke nucleotiden er op die posities staan, maar niet welke extra nucleotiden jouw variant heeft.
> 21. De eerste zit tussen de coderende posities 51 en 52. De tweede zit in een intron, 51 posities vóór coderende positie 52.
> 22. De ronde haakjes betekenen voorspeld; zonder haakjes is het op eiwitniveau vastgesteld.
> 23. Dat er een tryptofaan is ingevoegd tussen de aminozuren 28 en 29, en dat dat gevolg voorspeld is.
> 24. Kan een variant op meerdere manieren worden beschreven, dan kies je de meest 3' gelegen mogelijkheid. Je gebruikt hem bij deleties, duplicaties en inserties in herhalingen.
> 25. p.Ser5del: er verdwijnt een serine uit een reeks van drie, en de 3'-regel kiest de laatste.
> 26. c.5del. Er verdwijnt één G uit een reeks van vier, dus de posities 2 tot en met 5 passen allemaal; de 3'-regel kiest positie 5.
> 27. c.6dup. De toegevoegde C is een kopie van de C die er direct voor staat, en dat heet volgens HGVS een duplicatie.
> 28. Een dup als de toegevoegde sequentie een kopie is van wat er direct voor staat, anders een ins.
> 29. Een stille of synonieme mutatie. De derde positie van het codon verandert, maar door de redundantie van de genetische code blijft het aminozuur fenylalanine.
> 30. Een missense-mutatie: glycine wordt valine.
> 31. Junctional Epidermolysis Bullosa, een zeldzame ziekte met zeer fragiele huid. Oorzaak: afwezigheid of functieverlies van laminine 332, type VII collageen of integrine alfa-6-bèta-4.
> 32. c. is een coderende referentie, 1977 de coderende positie, -1 de laatste nucleotide van het voorafgaande intron, en G>A een substitutie die een transitie is.
> 33. Omdat dat de acceptor splice site is. Is die stuk, dan kan het spliceosoom het intron niet goed verwijderen en raakt het eiwit zwaar beschadigd.
> 34. IVS staat voor intervening sequence, 14 is intron 14, -1 is de acceptor splice site en G>A de substitutie. IVS is geen officiële HGVS-nomenclatuur, dus je schrijft zelf c.1977-1G>A.

### **Bronnen bij Les 14**

Primaire bron: SNPs\_lecture.pptx, Avans Hogeschool, LU1 Les 14 volgens het lesoverzicht, inclusief de notities bij de slides. De casus en het onderdeel over het voorspellen van functionele domeinen staan in hoofdstuk 4 van het digitale boek.

Bronnen die op de slides worden aangehaald: de Human Genome Variation Society, HGVS-nomenclatuur (hgvs-nomenclature.org en varnomen.hgvs.org), met specifiek de pagina's General recommendations en Substitution; NCBI voor de global minor allele frequency; Frontiers in Bioengineering and Biotechnology, Analysis of Genetic Variation and Potential Applications in Genome-Scale Metabolic Modeling, 2015, doi:10.3389/fbioe.2015.00013, de bron van de figuur over variatie op nucleotide- en structuurniveau.

De nagerekende HGVS-antwoorden, waaronder de correctie c.6dup in plaats van c.6\_7insC en de volledige notatie p.Ser5del, en de signalering van de weggevallen ontkenning en van de naamfouten bij laminine 332 en type VII collageen, zijn eigen verificaties bij deze samenvatting. De HGVS-regel dat een insertie die een kopie is van de direct voorafgaande sequentie als duplicatie beschreven moet worden, komt uit de HGVS-aanbevelingen zelf en niet uit de slides.
