# Bioinformatica – les 11 t/m 14 en eindopdracht

Module DNA toolbox, kraak de code · LU1 · Biologie en Medisch Laboratoriumonderzoek, Avans Breda

*Laatst bijgewerkt: 16 december 2026 — les 11 met de Brightspace-opdrachten, oefenopdrachten bij les 12, 13 en 14 op basis van de slides, en een stappenplan voor de eindopdracht langs de zeven rubriccriteria.*

De eindopdracht is een individueel data-analyseverslag over één gen: identificatie, paralogen en orthologen, twee alignments en twee fylogenetische bomen. De deadline is dinsdag 19 januari 2027 om 23:59. De rubric staat online; de opdrachttekst zelf (welk gen, welke soorten) nog niet.

Elke opdracht hieronder heeft een stappenplan en een uitwerking. Bij les 11 zijn dat de echte Brightspace-opdrachten. Bij les 12, 13 en 14 zijn het oefenopdrachten op basis van de slides, omdat de officiële opdrachten nog niet online staan. Gebruik de uitwerkingen als controle en schrijf je inlevering in eigen woorden met eigen screenshots. De uitgebreide theorie, met de correcties op de slides en de vragen bij Toets jezelf, staat in het Verslag van deze module bij les 11 tot en met 14.

## Overzicht

Alleen les 11 staat volledig op Brightspace. Van les 12, 13 en 14 bestaat de inlevermap, maar de opdrachttekst is nog niet gepubliceerd; de theorie hieronder komt uit de slides in Drive.

| Les | Onderwerp                        | Opdracht                                     | Status op 16 december | Rubriccriterium |
|-----|----------------------------------|----------------------------------------------|-----------------------|-----------------|
| 11  | Databases: NCBI, Ensembl, BLASTn | AMELX/AMELY-practicum en 9 verwerkingsvragen | Volledig online       | 1 en 2          |
| 12  | BLAST en alignment               | Les 12 opdracht                              | Alleen inlevermap     | 2, 3 en 4       |
| 13  | Fylogenie                        | Les 13 opdracht                              | Alleen inlevermap     | 5 en 6          |
| 14  | SNPs en HGVS                     | Les 14 opdracht                              | Alleen inlevermap     | Geen            |

- Aanwezigheid bij les 11 t/m 14 is verplicht. Neem een opgeladen laptop mee.

- Elke lesopdracht lever je in vóór de volgende les. De huiswerkopdrachten zijn formatief.

- De koppeling met de rubriccriteria is afgeleid uit de lesinhoud, niet door Avans zo opgeschreven.

## Les 11 – Biologische databases

### Waar de les over gaat

Je leert een gen opzoeken in NCBI en Ensembl, de sequentie downloaden, twee sequenties vergelijken met BLASTn en de grootte van een PCR-product voorspellen. De casus is geslachtsbepaling met AMELX (X-chromosoom) en AMELY (Y-chromosoom).

### Theorie bij les 11

**Bio-informatica en databases.** Bio-informatica ontwikkelt methoden en software om biologische data te begrijpen. De drie primaire sequentiedatabases werken samen in het INSDC: NCBI (Verenigde Staten), EMBL-EBI (Europa) en DDBJ (Japan). De keten van gegevens volgt het centrale dogma: genoom, mRNA of cDNA, eiwitsequentie, eiwitstructuur.

**GenBank en RefSeq.**

| Kenmerk             | GenBank                                          | RefSeq                                   |
|---------------------|--------------------------------------------------|------------------------------------------|
| Aanlevering         | Door onderzoekers en sequencingcentra            | Samengesteld door NCBI                   |
| Redundantie         | Veel records per gen                             | Eén referentie per molecuul              |
| Eigenaar en updates | De inzender                                      | NCBI                                     |
| Controle            | Automatische validatie en een basiscontrole      | Curatie door experts                     |
| Gebruik             | Variatie binnen populaties, niet-modelorganismen | Referentie voor exonen, CDS en varianten |

**Accessiecodes.** De letters vooraan vertellen welk molecuul je bekijkt.

| Prefix             | Betekenis                                                  |
|--------------------|------------------------------------------------------------|
| NC\_               | Chromosoom                                                 |
| NG\_               | Genomische referentie van één gen (RefSeqGene)             |
| NM\_ / NR\_        | mRNA / niet-coderend RNA, gecureerd                        |
| NP\_               | Eiwit, gecureerd                                           |
| XM\_ / XR\_ / XP\_ | mRNA, niet-coderend RNA of eiwit, door een model voorspeld |

**Ensembl en MANE.** Ensembl is de genoombrowser van EMBL-EBI. Sinds juli 2026 draait een nieuw platform; ontbrekende functies vind je in het [archief van release 116](https://jun2026.archive.ensembl.org/). NCBI en Ensembl annoteren apart en geven daardoor soms andere transcripten. MANE Select is het ene transcript per gen dat in beide databases identiek is.

**Homologie.** Homologe sequenties delen een evolutionaire voorouder. Orthologen splitsen door soortvorming, paralogen door genduplicatie. De vuistregel uit de les: eiwit minstens 25% identiek, DNA minstens 70% identiek en langer dan ongeveer 100 bp.

**BLAST-typen.**

| Programma | Query         | Database      |
|-----------|---------------|---------------|
| blastn    | DNA           | DNA           |
| blastp    | Eiwit         | Eiwit         |
| blastx    | DNA, vertaald | Eiwit         |
| tblastn   | Eiwit         | DNA, vertaald |

Binnen blastn kies je de gevoeligheid. Megablast is snel en bedoeld voor minstens 95% identiteit. Discontiguous megablast is bedoeld voor vergelijking tussen soorten. Blastn (Somewhat similar) is traag, maar werkt ook met korte sequenties zoals primers.

### Opdracht 11.1: Finding data on NCBI

**Vraag:** voor hoeveel soorten is informatie over AmelX beschikbaar?

**Stappenplan**

1.  Ga naar ncbi.nlm.nih.gov en laat het keuzemenu op All Databases staan.

2.  Typ AmelX en klik op Search. Je ziet per database het aantal resultaten.

3.  Klik onder Genes op Gene.

4.  Kijk rechts bij Results by taxon. Daar staan de soorten met het aantal genrecords per soort.

5.  Klik op More of Tree om de volledige soortenlijst te openen en tel de soorten, niet de records.

6.  Noteer het aantal, de zoekterm en de datum. Maak een screenshot.

7.  Klik in het kader bovenaan op het menselijke gen: AMELX, Gene ID 265.

**Uitwerking**

Het aantal verandert doorlopend, dus je eigen telling met datum is het goede antwoord. De handleiding toont voor januari 2025 305 genrecords: mens 10, muis 8, rund 4, chimpansee 3, varken 3 en overige soorten 277. Het totaal is dus het aantal records, niet het aantal soorten. Met AMELX\[sym\] AND Homo sapiens\[orgn\] beperk je de zoekopdracht tot het menselijke gen.

### Opdracht 11.2: Gene information on NCBI

**Vragen:** locatie, oriëntatie, aantal exonen, grootte van exon 3 en van het gen, verschil tussen NM en NP, en download van beide gensequenties.

**Stappenplan: locatie en oriëntatie**

1.  Open de genpagina van [AMELX](https://www.ncbi.nlm.nih.gov/gene/265).

2.  Lees bij Genomic context de cytogenetische locatie achter Location.

3.  Lees in de tabel eronder de exacte positie op NC_000023.11 en noteer de assembly (GRCh38.p14).

4.  Kijk of achter de positie complement staat. Staat dat er niet, dan ligt het gen in de voorwaartse richting.

**Stappenplan: exonen**

1.  Scrol naar Genomic regions, transcripts, and products.

2.  Ga met de muis op NM_001142.2 staan en klik in de pop-up bij GenBank op NM_001142.2.

3.  Zoek in het record onder FEATURES elke regel die met exon begint.

4.  Bereken per exon: eindpositie min beginpositie plus 1.

5.  Zoek de regel CDS en vergelijk die met de exonen.

**Stappenplan: sequenties downloaden**

1.  Klik op de genpagina op Go to reference sequence details.

2.  Klik onder Genomic, RefSeqGene op FASTA.

3.  Klik rechtsboven op Send to, kies Complete Record, File en Format FASTA, en klik op Create File.

4.  Sla op als AMELX.fasta.

5.  Herhaal dit voor AMELY en sla op als AMELY.fasta.

**Uitwerking**

| Vraag                  | Antwoord op 16 december 2026                                               |
|------------------------|----------------------------------------------------------------------------|
| Cytogenetische locatie | Xp22.2                                                                     |
| Exacte locatie         | NC_000023.11, 11.293.413 tot 11.309.588 (GRCh38.p14)                       |
| Oriëntatie             | Voorwaarts, de nummering loopt op                                          |
| Aantal exonen          | 8 op genniveau; 6 in NM_001142.2                                           |
| Grootte exon 3         | 48 nucleotiden (posities 123 tot en met 170 van NM_001142.2)               |
| Grootte gen            | 16.176 bp volgens de huidige annotatie; 7.349 bp in RefSeqGene NG_012040.2 |
| NM en NP               | NM is het mRNA, NP het eiwit dat daaruit wordt vertaald                    |

**Waarom je antwoord kan afwijken van de handleiding.** De handleiding noemt 7 exonen en een gen dat eindigt op 11.300.761. NCBI heeft de annotatie daarna uitgebreid. Het aantal exonen telt alle exonen van alle transcripten samen; één transcript gebruikt er minder. Vermeld dus altijd transcript, assembly en datum.

**Exonen van NM_001142.2**

| Exon | Positie     | Lengte (nt) |
|------|-------------|-------------|
| 1    | 1 tot 56    | 56          |
| 2    | 57 tot 122  | 66          |
| 3    | 123 tot 170 | 48          |
| 4    | 171 tot 212 | 42          |
| 5    | 213 tot 638 | 426         |
| 6    | 639 tot 793 | 155         |

**Exon is niet hetzelfde als CDS.** De CDS loopt van 69 tot 644: 576 nucleotiden, dus 191 aminozuren plus een stopcodon. Exon 1 ligt volledig in de 5'-UTR. Exon 2 en 6 zijn deels coderend.

### Opdracht 11.3: CCDS

**Vraag:** waarom heeft AMELX meer dan één CCDS-record?

**Stappenplan**

1.  Scrol op de genpagina naar NCBI Reference Sequences (RefSeq).

2.  Noteer bij elke NM-code het nummer achter Consensus CDS.

3.  Lees de beschrijving van elke transcriptvariant.

4.  Vergelijk welke exonen ontbreken en hoe lang het eiwit wordt.

**Uitwerking**

| CCDS        | Transcript  | Verschil                             | Eiwit                    |
|-------------|-------------|--------------------------------------|--------------------------|
| CCDS14144.1 | NM_001142.2 | Mist één exon binnen het leesraam    | 191 aa, meest voorkomend |
| CCDS14145.1 | NM_182680.1 | Langste isovorm                      | 205 aa                   |
| CCDS14146.1 | NM_182681.1 | Mist twee exonen binnen het leesraam | 175 aa                   |

Een CCDS-nummer hoort bij één coderende sequentie, niet bij één gen. Door alternatieve splicing maakt AMELX drie verschillende coderende sequenties, dus drie records. De ontbrekende exonen liggen binnen het leesraam, zodat de rest van het eiwit gelijk blijft.

### Opdracht 11.4: BLAST van AMELX tegen AMELY

**Vragen:** waar zit het verschil van 6 nucleotiden, en welke twee gebieden kies je om het Y-chromosoom aan te tonen?

**Stappenplan: BLAST uitvoeren**

1.  Ga naar blast.ncbi.nlm.nih.gov en klik op Nucleotide BLAST.

2.  Vink Align two or more sequences aan.

3.  Upload AMELX.fasta bij Query en AMELY.fasta bij Subject.

4.  Kies bij Program Selection Somewhat similar sequences (blastn).

5.  Klik op BLAST en noteer het RID-nummer en de datum.

**Stappenplan: resultaat lezen**

1.  **Graphic Summary:** rode balken zijn alignments met een hoge score. Openingen zijn gebieden met weinig overeenkomst.

2.  **Dot Plot:** AMELX staat op de x-as, AMELY op de y-as. Een doorlopende diagonaal is overeenkomst. Een sprong in de lijn is een insertie of deletie. Een lijn in de andere richting wijst op een omgekeerde oriëntatie.

3.  **Alignments:** zoek rond querypositie 3460 naar streepjes in de regel Query.

4.  Tel de streepjes en noteer de positie ervoor en erna.

5.  Zoek een tweede gebied met een lengteverschil, met aan beide kanten minstens 20 goed passende nucleotiden voor primers.

**Uitwerking: de 6 nucleotiden**

```
AMELX 3490  GATTCTTTATCCCAGAT------GTTTCTCAAGTGG  3519
AMELY       GATTCTTCATCCCAAATAAAGTGGTTTCTCAAGTGG
```

Het gat ligt na querypositie 3506. AMELY heeft daar 6 nucleotiden extra (AAAGTG).

**Uitwerking: twee geschikte gebieden**

1.  **Rond positie 3507, verschil 6 bp.** Dit is het klassieke forensische doelgebied. De primers CCCTGGGCTCTGTAAAGAATAGTG en ATCAGAGCTTAAACTGGGAAGCTG geven 106 bp voor X en 112 bp voor Y. Dit is nagerekend op beide RefSeqGene-sequenties.

2.  **Rond positie 3708, verschil 4 bp.** AMELY heeft hier CTGA extra. Het verschil is kleiner en vraagt capillaire elektroforese.

```
AMELX 3693  GGCAAAAAGTAAACT----CTGACCAGCTTGG
AMELY       GGCAAAAAGTCAACTCTGACTGACCAGCTTGG
```

**Motivatie.** Een lengteverschil is beter dan een los basenverschil. Eén primerpaar geeft dan altijd een X-product, dat meteen laat zien dat de PCR is gelukt. Een test die alleen Y aantoont, heeft die interne controle niet.

**Intron 1 of intron 3?** Brightspace noemt beide. In NM_001142.2 ligt de deletie na exon 3, dus in intron 3. Oudere forensische artikelen noemen hetzelfde gebied [intron 1](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf). Vermeld bij je antwoord het transcript dat je gebruikt.

### Opdracht 11.5: PCR op AMELX en AMELY

**Vragen:** hoe groot is het PCR-product, en waarom tel je er 1 bij op?

Primers: forward 5'-GTCTCTYYTAATGTKAACAATTGCAT-3' en reverse 5'-CCAACCATCAGAGCTTAAACTG-3'. Y betekent C of T, K betekent G of T.

**Stappenplan**

1.  Open Nucleotide BLAST en vink Align two or more sequences aan.

2.  Upload AMELX.fasta als Query en plak de forward primer bij Subject.

3.  Kies Somewhat similar sequences (blastn). Megablast vindt zulke korte sequenties niet.

4.  Klik op BLAST, open Alignments en noteer begin en eind op de query.

5.  Herhaal dit met de reverse primer. Bij Strand staat Plus/Minus, omdat deze op de tegenstreng bindt.

6.  Zet de vier posities op een rij.

7.  Bereken: hoogste positie min laagste positie plus 1.

8.  Herhaal alles met AMELY.fasta.

**Uitwerking**

| Gen   | Forward         | Reverse         | Berekening        | Product |
|-------|-----------------|-----------------|-------------------|---------|
| AMELX | 3253 tot 3278   | 3573 tot 3552   | 3573 − 3253 + 1   | 321 bp  |
| AMELY | 41586 tot 41611 | 41912 tot 41891 | 41912 − 41586 + 1 | 327 bp  |

- **Waarom plus 1:** beide eindposities horen bij het product. Van positie 3 tot en met 5 zijn drie posities, terwijl 5 − 3 = 2.

- **XX-monster:** één product van 321 bp.

- **XY-monster:** twee producten, 321 en 327 bp. Op een gewone agarosegel vallen die samen; gebruik capillaire elektroforese.

- **Identiteit van de forward primer:** BLAST toont 22 van 26, omdat Y en K niet als match tellen. Feitelijk is er met AMELX één echte mismatch en met AMELY geen.

- **Beperking:** door mutaties of deleties in AMELY kan het Y-product ontbreken bij een man. Bevestig daarom met een tweede Y-marker.

### Opdracht 11.6: Verwerkingsvragen

**Stappenplan voor alle vragen**

1.  Beantwoord elke vraag eerst zonder slides.

2.  Controleer met de slides van les 11 en vul aan.

3.  Geef bij elk begrip een definitie en een voorbeeld.

4.  Lever in via de map LU1 Les 11 opdracht, vóór de volgende les.

5.  Bereid een mondelinge toelichting voor; de vragen worden klassikaal besproken.

**1. Welke organisatie beheert NCBI en waar komt de financiering vandaan?** NCBI is een afdeling van de National Library of Medicine, onderdeel van de National Institutes of Health. Het is in 1988 door het Amerikaanse Congres opgericht en wordt betaald door de Amerikaanse federale overheid.

**2. Noem drie voorbeelden van wat NCBI opslaat.** DNA- en RNA-sequenties (GenBank, RefSeq), eiwitsequenties (Protein) en wetenschappelijke literatuur (PubMed). Ook goed: varianten (dbSNP, ClinVar) en genexpressie (GEO).

**3. Wat is het centrale dogma?** Genetische informatie stroomt van DNA via RNA naar eiwit. Transcriptie maakt RNA van DNA, translatie maakt eiwit van mRNA. Replicatie kopieert DNA. Reverse transcriptie, van RNA naar DNA, is een bekende aanvulling.

**4. Wat zijn verschillen tussen RefSeq en GenBank?** GenBank is een archief met veel records per gen, eigendom van de inzenders. RefSeq is niet-redundant, wordt door NCBI gecureerd en continu bijgewerkt. Gebruik RefSeq als referentie en GenBank voor variatie.

**5. Wat delen homologe sequenties?** Een gemeenschappelijke evolutionaire voorouder. Overeenkomst is daarvoor het bewijs, niet de definitie. Sequenties kunnen ook op elkaar lijken door toeval of convergente evolutie.

**6. Waarom moet je eerst aligneren?** Inserties en deleties verschuiven alle posities erna. Zonder alignment vergelijk je posities die niet bij elkaar horen en tel je veel te veel mutaties.

**7. Welke homologie hebben menselijke geurreceptorgenen?** Het zijn paralogen. Ze ontstaan door genduplicatie, waarna de kopieën uiteenlopen en andere geurstoffen kunnen herkennen.

**8. Welke homologie hebben TP53 van mens en chimpansee?** Het zijn orthologen. De twee genen zijn gescheiden door soortvorming.

**9. Hoe bepaal je herkomst en gen van een onbekende DNA-sequentie?**

1.  Voer blastn uit tegen de nucleotidedatabase.

2.  Sorteer op E-value en kijk naar query cover en percentage identiteit.

3.  Geen goede hit? Gebruik blastx: eiwit blijft over grotere evolutionaire afstand herkenbaar.

4.  Open het record van de beste hit en lees organisme en gen.

5.  Controleer of meerdere goede hits hetzelfde gen en organisme aanwijzen.

6.  Bij een lage identiteit is je organisme waarschijnlijk niet aanwezig in de database. Noem dan de dichtstbijzijnde verwant.

### Inleverlijst les 11

- Beide FASTA-bestanden bewaard

- Screenshots van genpagina, exonen, Graphic Summary, Dot Plot en alignment

- Twee gekozen PCR-gebieden met motivatie

- Berekening van beide PCR-producten

- Antwoorden op de 9 verwerkingsvragen

### Bronnen bij Les 11

- Slides Les_11_databases, Avans, LU1 les 11
- Brightspace: [Week 6 - Les 11 Databases](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233470) en de [verwerkende opdracht les 11](https://avans.sharepoint.com/:w:/s/ALST-Onderwijsmateriaal-Brightspace/IQC1MtameBfVQprRPnpV5xqYATrOw_X7kR2cMMfKejmgbvg?e=dsMbVv), geraadpleegd 16 december 2026
- NCBI Gene [AMELX](https://www.ncbi.nlm.nih.gov/gene/265); NCBI Nucleotide [NM_001142.2](https://www.ncbi.nlm.nih.gov/nuccore/NM_001142.2), [NG_012040.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_012040.2) (AMELX) en [NG_008011.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_008011.2) (AMELY)
- NCBI: [missie en organisatie](https://ncbi.nlm.nih.gov/home/about/mission/); Ensembl: [archief release 116](https://jun2026.archive.ensembl.org/)
- Amelogenine: [Mannucci et al.](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf), [NIST STRBase](https://strbase-archive.nist.gov/Amelogenin.htm) en [Genetic Markers for Sex Identification](https://bahan-ajar.esaunggul.ac.id/ibk582/wp-content/uploads/sites/1689/2020/01/14.-Genetic-marker-for-sex-identification-in-forensi-dna-analysis.pdf)
- Exonlengtes, primerposities en PCR-producten zijn nagerekend op de genoemde RefSeq-sequenties

## Les 12 – BLAST: de details

### Waar de les over gaat

Je leert een BLAST-resultaat beoordelen met E-value, bit-score en identiteit, en je leert wanneer je een lokale, globale of multiple alignment gebruikt.

De officiële opdracht staat nog niet online. De inlevermap zegt alleen dat je vóór de volgende les inlevert. De opdrachten hieronder volgen de berekeningen en leerdoelen uit de slides.

### Theorie bij les 12

**Van alignment naar E-value.** BLAST telt matches op en trekt strafpunten af voor mismatches en gaps. Een gap openen kost meer dan een gap verlengen, omdat één deletie van tien basen één gebeurtenis is. Deze ruwe score is niet vergelijkbaar tussen zoekopdrachten. De genormaliseerde bit-score is dat wel.

| Begrip      | Betekenis                                   | Goed resultaat                    |
|-------------|---------------------------------------------|-----------------------------------|
| E-value     | Verwacht aantal even goede hits door toeval | Dicht bij 0                       |
| Bit-score   | Genormaliseerde alignmentscore              | Ongeveer 2 × de querylengte       |
| Max score   | Hoogste score van één gealigneerd segment   | Gelijk aan Total score            |
| Total score | Som van alle segmenten van dezelfde hit     | Hoger dan Max bij losse segmenten |
| Query cover | Deel van de query dat aligneert             | Dicht bij 100%                    |
| Per. Ident  | Identieke posities binnen de alignment      | Hangt af van de verwantschap      |

**Formule.** E = m × n / 2^S'. Hierin is m de querylengte, n de databasegrootte en S' de bit-score. Een langere query of kleinere database geeft bij dezelfde kwaliteit een betrouwbaarder resultaat.

**Identities en Positives.** Identities zijn posities met hetzelfde aminozuur. Positives zijn posities met een positieve matrixscore: de identieke plus de chemisch vergelijkbare aminozuren. Positives is dus altijd minstens zo hoog als Identities. De slides verwisselen deze twee.

**Substitutiematrix.** Leucine naar isoleucine verandert weinig aan een eiwit en krijgt een milde score. Een vervanging door een heel ander aminozuur krijgt een zware straf.

| Verwantschap                 | BLOSUM   | PAM    |
|------------------------------|----------|--------|
| Nauw                         | BLOSUM80 | PAM1   |
| Gemiddeld (standaard BLASTp) | BLOSUM62 | PAM120 |
| Ver                          | BLOSUM45 | PAM250 |

De nummering loopt tegengesteld: een hoog BLOSUM-getal past bij nauwe verwanten, een hoog PAM-getal bij verre.

### Opdracht 12.1: E-value met de hand berekenen

**Vraag:** hoe vaak verwacht je GTAC door toeval in een sequentie van 4.096 bp?

**Stappenplan**

1.  Tel de lengte van het motief.

2.  Bereken de kans op het motief: (1/4) tot de macht lengte.

3.  Bepaal het aantal startposities: lengte sequentie min lengte motief plus 1. Bij lange sequenties mag je de volledige lengte gebruiken.

4.  Vermenigvuldig kans en startposities.

**Uitwerking**

1.  Lengte is 4.

2.  Kans is (1/4)^4 = 1/256.

3.  Startposities: 4.093, afgerond 4.096.

4.  E = 4.096 / 256 = 16.

Een hit op GTAC zegt dus niets: je verwacht er al 16 door toeval.

### Opdracht 12.2: Wat doet een langere query?

**Vraag:** bereken hetzelfde voor een primer van 16 nucleotiden.

**Stappenplan**

1.  Gebruik dezelfde methode als in 12.1, met lengte 16.

2.  Vermenigvuldig de kans met 4.096 startposities.

3.  Vergelijk de uitkomst met die van GTAC.

**Uitwerking**

1.  Kans is (1/4)^16 = 2,33 × 10^-10.

2.  E = 2,33 × 10^-10 × 4.096 = 9,54 × 10^-7.

Van 4 naar 16 nucleotiden daalt E van 16 naar ongeveer één op een miljoen. Elke extra nucleotide maakt E vier keer zo klein.

### Opdracht 12.3: Primer met degeneratieve basen

**Vraag:** wat is de kans op GTCTCTYYTAATGTKAACAATTGCAT?

**Stappenplan**

1.  Tel de totale lengte.

2.  Tel de degeneratieve posities en hoeveel basen elk toestaat.

3.  Reken 1/4 voor een gewone positie en 2/4 voor Y of K.

4.  Vermenigvuldig alle kansen.

5.  Vermenigvuldig met de lengte van de doorzochte sequentie.

**Uitwerking**

1.  Lengte is 26.

2.  Er zijn 3 degeneratieve posities: Y, Y en K. Elk staat 2 basen toe.

3.  Kans is (1/4)^23 × (1/2)^3 = 1,78 × 10^-15.

4.  In één streng van het menselijk genoom, ongeveer 3,1 miljard bp, is E ongeveer 5,5 × 10^-6.

De primer is dus ook in het hele genoom naar verwachting uniek. K staat voor keto (G of T). De slides noemen K een purine; dat klopt niet, de code voor purine is R (A of G).

### Opdracht 12.4: E-value uit de bit-score

**Vraag:** je query is 100 nucleotiden, de database 10^12 nucleotiden. Wat is E bij bit-score 50 en bij 200?

**Stappenplan**

1.  Bereken m × n.

2.  Bereken 2 tot de macht bit-score.

3.  Deel de eerste uitkomst door de tweede.

4.  Vergelijk de bit-score met 2 × de querylengte.

**Uitwerking**

| Bit-score | Berekening    | E-value      | Conclusie                              |
|-----------|---------------|--------------|----------------------------------------|
| 50        | 10^14 / 2^50  | 0,089        | Niet overtuigend                       |
| 200       | 10^14 / 2^200 | 6,2 × 10^-47 | Sterke hit, precies 2 × de querylengte |

### Opdracht 12.5: De beste hit kiezen

**Vraag:** welke hit kies je? De tabel is een verzonnen oefenvoorbeeld met een query van 500 nucleotiden.

| Hit | Max score | Total score | Query cover | E-value    | Per. Ident |
|-----|-----------|-------------|-------------|------------|------------|
| A   | 900       | 900         | 100%        | 0,0        | 99%        |
| B   | 300       | 300         | 100%        | 2 × 10^-76 | 78%        |
| C   | 90        | 270         | 30%         | 4 × 10^-13 | 97%        |
| D   | 40        | 40          | 5%          | 455        | 100%       |

**Stappenplan**

1.  Verwijder hits met een hoge E-value.

2.  Vergelijk de query cover van de overgebleven hits.

3.  Vergelijk Max en Total score. Een verschil betekent losse segmenten.

4.  Kijk pas daarna naar het percentage identiteit.

5.  Controleer de alignment en het organisme.

**Uitwerking**

- **A** is de beste hit: volledige dekking, hoogste score en 99% identiteit. Waarschijnlijk hetzelfde gen.

- **B** is waarschijnlijk een homoloog, bijvoorbeeld hetzelfde gen in een andere soort.

- **C** bestaat uit losse stukken. Denk aan een gedeeld domein of aan exonen in een genomische sequentie.

- **D** valt af ondanks 100% identiteit. De match is zo kort dat je er honderden door toeval verwacht.

### Opdracht 12.6: BLASTp uitvoeren en lezen

**Vraag:** zoek homologen van een eiwit en beoordeel de resultaten.

**Stappenplan**

1.  Ga naar BLAST en kies Protein BLAST.

2.  Plak de eiwitsequentie of de NP-code, bijvoorbeeld NP_000509.1 (menselijk bèta-globine).

3.  Kies als database RefSeq Select proteins of UniProtKB/Swiss-Prot. Die zijn kleiner en beter gecontroleerd dan nr.

4.  Vul bij Organism een soort in als je paralogen binnen die soort zoekt. Laat het leeg of kies andere soorten als je orthologen zoekt.

5.  Open Algorithm parameters en controleer de matrix. BLOSUM62 is de standaard.

6.  Klik op BLAST en sorteer op E-value.

7.  Open Alignments en noteer Identities, Positives en Gaps.

8.  Bepaal per hit: ortholoog, paraloog of geen duidelijke homoloog.

**Uitwerking met de globinefamilie**

| Vergelijking met HBB | Identiteit eiwit | Identiteit CDS | Beoordeling                     |
|----------------------|------------------|----------------|---------------------------------|
| HBD                  | 93,2%            | 93,0%          | Paraloog, recente duplicatie    |
| HBE1                 | 75,5%            | 79,1%          | Paraloog                        |
| HBA1                 | 43,6%            | 58,6%          | Oude paraloog                   |
| MB (myoglobine)      | 25,3%            | 42,9%          | Zeer oude paraloog, op de grens |

HBA1 ligt op eiwitniveau ruim boven de grens van 25%. Op DNA-niveau haalt het de grens van 70% niet. Dit laat zien waarom je verre verwanten met eiwit zoekt.

### Opdracht 12.7: Lokale of globale alignment

**Vraag:** welke methode past bij welke situatie?

**Stappenplan**

1.  Vraag je af of de sequenties over de hele lengte verwant zijn.

2.  Zo ja en zijn ze ongeveer even lang: gebruik globaal, bijvoorbeeld EMBOSS Needle.

3.  Zo nee, of zoek je een deel in een groter geheel: gebruik lokaal, bijvoorbeeld BLAST of EMBOSS Water.

4.  Controleer het resultaat op lange gaps aan de uiteinden.

**Uitwerking**

| Situatie                            | Keuze   | Reden                                               |
|-------------------------------------|---------|-----------------------------------------------------|
| Primer zoeken in een gen            | Lokaal  | De primer is veel korter                            |
| HBB en HBD vergelijken              | Globaal | Beide 147 aminozuren en over de hele lengte verwant |
| mRNA tegen genomisch DNA            | Lokaal  | Alleen exonen passen, introns ontbreken             |
| Eén gedeeld domein in twee eiwitten | Lokaal  | Buiten het domein is er geen verwantschap           |

### Opdracht 12.8: Een multiple sequence alignment maken

**Vraag:** aligneer een genfamilie en wijs geconserveerde posities aan.

**Stappenplan**

1.  Verzamel de sequenties in één FASTA-bestand. Elke sequentie begint met \> en een korte unieke naam.

2.  Open [EMBL-EBI Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/) en kies Clustal Omega, MAFFT of MUSCLE.

3.  Kies Protein of DNA, plak de sequenties en klik op Submit.

4.  Bekijk het resultaat en download de alignment als FASTA.

5.  Lees de symbolen onder de alignment: \* is volledig identiek, : sterk vergelijkbaar, . zwak vergelijkbaar.

6.  Zoek blokken zonder gaps met veel \*. Dat zijn geconserveerde gebieden.

7.  Zoek gebieden met veel gaps. Dat zijn variabele gebieden.

**Uitwerking: deel van de globinefamilie**

```
HBB   VVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAF
HBD   VVYPWTQRFFESFGDLSSPDAVMGNPKVKAHGKKVLGAF
HBE1  VVYPWTQRFFDSFGNLSSPSAILGNPKVKAHGKKVLTSF
HBG1  VVYPWTQRFFDSFGNLSSASAIMGNPKVKAHGKKVLTSL
HBA1  LSFPTTKTYFPHF------DLSHGSAQVKGHGKKVADAL
```

- **Geconserveerd:** VK.HGKKV is in alle vijf aanwezig. De histidine in dit motief ligt bij de heemgroep en helpt bij zuurstofbinding.

- **Variabel:** HBA1 mist zes aminozuren in het midden. Dat wijst op een insertie of deletie na de splitsing van alfa- en bèta-globine.

- **Universele primers:** ontwerp je op DNA dat in alle sequenties gelijk is.

- **Soort- of genspecifieke primers:** ontwerp je op DNA dat alleen in jouw doelsequentie voorkomt, met het verschil aan het 3'-uiteinde.

### Bronnen bij Les 12

- Slides Les_12_BLAST, Avans, LU1 les 12
- NCBI Gene [HBB](https://www.ncbi.nlm.nih.gov/gene/3043); NCBI Nucleotide, globines: NM_000518.5, NM_000519.4, NM_000559.3, NM_000184.3, NM_005330.4, NM_000558.5, NM_005368.3 en NM_008220.5
- EMBL-EBI: [Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/docs/) (Clustal Omega, MAFFT, MUSCLE)
- E-values, identiteitspercentages en de globine-alignment zijn eigen berekeningen; de hittabel in 12.5 is een verzonnen oefenvoorbeeld

## Les 13 – Fylogenetische bomen

### Waar de les over gaat

Je leert een fylogenetische boom lezen, de betrouwbaarheid beoordelen en zelf een boom maken uit een alignment.

De officiële opdracht staat nog niet online. Het slidebestand heet Les12_phylogeny, maar volgens het lesoverzicht is dit les 13.

### Theorie bij les 13

**Onderdelen van een boom**

| Onderdeel    | Betekenis                                                 |
|--------------|-----------------------------------------------------------|
| Tip          | Huidige sequentie of soort                                |
| Node         | Splitsing door soortvorming of genduplicatie              |
| Taklengte    | Aantal substituties per site                              |
| Root         | Gemeenschappelijke voorouder van alles in de boom         |
| Outgroup     | Verwante sequentie buiten de studiegroep, bepaalt de root |
| Sister group | Twee groepen die elkaars naaste verwant zijn              |
| Topologie    | Het vertakkingspatroon                                    |

**Drie leesregels**

1.  Tijd loopt van root naar tip. Alle tips zijn even oud.

2.  Een tip is niet hoger ontwikkeld dan een andere tip.

3.  Takken rond een node draaien verandert de verwantschap niet.

**Soorten groepen**

| Type                  | Voorouder in de groep? | Alle nakomelingen in de groep? |
|-----------------------|------------------------|--------------------------------|
| Monofyletisch (clade) | Ja                     | Ja                             |
| Parafyletisch         | Ja                     | Nee                            |
| Polyfyletisch         | Nee                    | Niet van toepassing            |

**Bootstrap.** Je trekt posities uit het alignment met teruglegging tot je een even grote dataset hebt. Van elke nieuwe dataset maak je een boom. De bootstrapwaarde is het percentage bomen waarin een clade terugkomt. Vaak wordt 70% of hoger als redelijk ondersteund gezien; dat is een vuistregel en staat niet in de slides.

**Na een genduplicatie** zijn er vier uitkomsten: beide kopieën houden hun functie, één kopie valt uit, één kopie krijgt een nieuwe functie (neofunctionalisatie), of de kopieën verdelen de oude functie (subfunctionalisatie). De slidetekst noemt er drie; de figuur in de slides noemt ook de vierde.

### Opdracht 13.1: Een boom lezen

**Vraag:** wie is het nauwst verwant aan wie in onderstaande boom?

```
             ┌── HBB (mens)
         ┌───┤
         │   └── HBD (mens)
     ┌───┤
     │   └────── Hbb (muis)
 ┌───┤
 │   │   ┌────── HBE1 (mens)
 │   └───┤
 │       │   ┌── HBG1 (mens)
 │       └───┤
 │           └── HBG2 (mens)
─┤
 └────────────── HBA1 (mens)
```

**Stappenplan**

1.  Zoek de root, links in de boom.

2.  Kies twee tips en volg beide takken terug tot ze samenkomen. Die node is hun laatste gemeenschappelijke voorouder.

3.  Vergelijk nodes: hoe dichter de node bij de tips ligt, hoe nauwer de verwantschap.

4.  Kijk niet naar de afstand van boven naar beneden op papier. Die heeft geen betekenis.

5.  Schrijf per paar op: naaste verwant, sister group en gedeelde node.

**Uitwerking**

- HBB en HBD zijn elkaars naaste verwanten.

- Muis-Hbb is de sister group van HBB plus HBD.

- HBE1 is de sister group van HBG1 plus HBG2.

- HBA1 staat het verst van de andere genen af.

- HBE1 staat op papier naast muis-Hbb, maar is er niet nauwer aan verwant dan HBG2.

### Opdracht 13.2: Monofyletisch, parafyletisch of polyfyletisch

**Vraag:** benoem drie groepen uit de boom van 13.1.

**Stappenplan**

1.  Zoek de laatste gemeenschappelijke voorouder van alle leden.

2.  Noteer alle nakomelingen van die voorouder.

3.  Ontbreekt er geen enkele nakomeling? Dan is de groep monofyletisch.

4.  Ontbreken er nakomelingen, maar hoort de voorouder bij de groep? Dan is de groep parafyletisch.

5.  Zijn de leden gekozen op een kenmerk dat niet van hun gedeelde voorouder komt? Dan is de groep polyfyletisch.

**Uitwerking**

| Groep                                                   | Type          | Reden                                                    |
|---------------------------------------------------------|---------------|----------------------------------------------------------|
| HBE1, HBG1, HBG2                                        | Monofyletisch | Alle nakomelingen van hun voorouder zitten erin          |
| HBB, HBD, muis-Hbb, HBG1, HBG2                          | Parafyletisch | HBE1 ontbreekt                                           |
| HBB en HBA1, gekozen op aanwezigheid in volwassen bloed | Polyfyletisch | Het selectiekenmerk komt niet van hun gedeelde voorouder |

### Opdracht 13.3: Een outgroup kiezen

**Vraag:** welke outgroup kies je voor een boom van alfa- en bèta-globines?

**Stappenplan**

1.  Schrijf op welke sequenties je studiegroep vormen.

2.  Zoek een homoloog die zich vóór de voorouder van je hele groep heeft afgesplitst.

3.  Controleer met BLASTp of de sequentie nog betrouwbaar aligneert.

4.  Controleer dat de outgroup minder op elk groepslid lijkt dan de groepsleden op elkaar.

5.  Schrijf de motivatie op in twee zinnen.

**Uitwerking**

Myoglobine (MB) is geschikt. Het is een homoloog zuurstofbindend eiwit dat zich afsplitste vóór de scheiding van alfa- en bèta-globine. De identiteit met de groep is 23 tot 30%, terwijl de groepsleden onderling minstens 38% delen.

**Veelgemaakte fouten**

- Een outgroup die binnen de groep valt. Dan staat de root verkeerd.

- Een outgroup die te ver weg staat. Dan is het alignment onbetrouwbaar.

- Een sequentie die niet homoloog is. Dan heeft de boom geen betekenis.

### Opdracht 13.4: Bootstrap uitvoeren en interpreteren

**Vraag A:** een alignment heeft 12 posities. De trekking is 6, 7, 2, 1, 7, 11, 11, 9, 4, 12, 1, 9. Welke posities zijn dubbel en welke ontbreken?

**Stappenplan**

1.  Schrijf de posities 1 tot en met 12 op.

2.  Turf hoe vaak elke positie is getrokken.

3.  Noteer dubbele en ontbrekende posities.

4.  Bouw het nieuwe alignment met de getrokken kolommen, in de getrokken volgorde.

5.  Maak een boom en herhaal dit vaak, bijvoorbeeld 1.000 keer.

**Uitwerking A**

Dubbel: 1, 7, 9 en 11. Ontbrekend: 3, 5, 8 en 10. Dat posities ontbreken is de bedoeling: zo test je of de clade afhangt van een paar posities.

**Vraag B:** wat betekenen bootstrapwaarden van 100, 84 en 50?

| Waarde | Betekenis                                         | Zo schrijf je het op      |
|--------|---------------------------------------------------|---------------------------|
| 100    | Clade in elke replicatie aanwezig                 | Sterk ondersteund         |
| 84     | Clade in 84 van de 100 replicaties                | Redelijk ondersteund      |
| 50     | De helft van de data-trekkingen geeft iets anders | Niet betrouwbaar opgelost |

Een bootstrapwaarde is geen kans dat de clade waar is. Een systematische fout in het alignment kan ook een hoge waarde geven.

### Opdracht 13.5: Orthologen en paralogen in een boom

**Vraag:** benoem de relatie tussen vier genenparen uit 13.1.

**Stappenplan**

1.  Zoek de node waar de twee genen samenkomen.

2.  Bepaal wat daar gebeurde. Staan aan beide kanten genen van dezelfde soort, dan is er een duplicatie geweest.

3.  Staan aan beide kanten verschillende soorten zonder overlap, dan is het waarschijnlijk soortvorming.

4.  Duplicatie geeft paralogen, soortvorming geeft orthologen.

5.  Controleer je antwoord in de Gene tree van Ensembl. Rode vierkantjes zijn duplicaties, blauwe zijn soortvorming.

**Uitwerking**

| Paar            | Node                      | Relatie        |
|-----------------|---------------------------|----------------|
| HBB en HBD      | Duplicatie bij primaten   | Paralogen      |
| HBB en muis-Hbb | Soortvorming mens en muis | Orthologen     |
| HBD en muis-Hbb | Dezelfde soortvorming     | Ook orthologen |
| HBB en HBA1     | Oude duplicatie           | Paralogen      |

HBB en HBD zijn samen co-orthologen van het muizengen, omdat de duplicatie pas na de soortvorming plaatsvond.

### Opdracht 13.6: Zelf een boom maken in MEGA

**Vraag:** maak van een FASTA-bestand een boom met bootstrapwaarden en een outgroup.

MEGA is een suggestie; de docent kan een ander programma voorschrijven. Je downloadt het van megasoftware.net.

**Stappenplan: alignment**

1.  Open MEGA en kies ALIGN, Edit/Build Alignment, Retrieve a sequence from a file.

2.  Selecteer alle sequenties.

3.  Kies Alignment, Align by MUSCLE. Kies bij coderend DNA de optie Codons, zodat het leesraam heel blijft.

4.  Controleer of de CDS met ATG begint en of gaps een veelvoud van drie zijn.

5.  Verwijder onbetrouwbare uiteinden en kolommen met vooral gaps.

6.  Kies Data, Export Alignment, MEGA Format. Geef aan of de sequentie eiwitcoderend is.

**Stappenplan: boom**

1.  Open het .meg-bestand in het hoofdscherm.

2.  Kies MODELS, Find Best DNA/Protein Models (ML). Het model met de laagste BIC past het best.

3.  Kies PHYLOGENY, Construct/Test Maximum Likelihood Tree.

4.  Zet Test of Phylogeny op Bootstrap en kies 500 of 1.000 replicaties.

5.  Vul het beste model in en, als dat is aangegeven, +G of +I.

6.  Klik op OK. Dit kan lang duren.

7.  Klik op de tak van de outgroup en plaats daar de root.

8.  Exporteer de afbeelding via Image en bewaar de boom ook als MEGA-bestand.

**Uitwerking: zo controleer je de boom**

- De outgroup splitst als eerste af.

- Sterk gelijkende sequenties staan bij elkaar.

- Eén abnormaal lange tak wijst vaak op een verkeerde of onvolledige sequentie.

- Clades met een lage bootstrapwaarde beschrijf je voorzichtig.

**Alternatief zonder installatie.** Simple Phylogeny van EMBL-EBI maakt snel een boom uit een bestaand alignment. Het geeft geen bootstrapwaarden en de handleiding noemt alleen eiwitalignments als invoer.

### Opdracht 13.7: Casus cholera in Haïti

**Vraag:** hoe ondersteunt een fylogenetische boom de conclusie dat de uitbraak uit Nepal kwam?

**Stappenplan**

1.  Beschrijf de vraag: waar komt de stam vandaan?

2.  Noteer de data: 34 volledige genomen met 752 SNPs.

3.  Kijk bij welke isolaten de stammen uit Haïti clusteren.

4.  Beoordeel het aantal SNP-verschillen en de betrouwbaarheid van de boom.

5.  Scheid bewijs uit de boom van epidemiologisch bewijs.

**Uitwerking**

De isolaten uit Haïti delen hun laatste gemeenschappelijke voorouder met isolaten uit Nepal. De consistency index van 0,97 betekent dat vrijwel alle informatieve SNPs in dezelfde boom passen. De boom toont nauwe verwantschap, maar niet wie de bacterie heeft meegebracht. Die conclusie vraagt ook tijd- en plaatsgegevens. In forensisch werk geldt hetzelfde: een boom ondersteunt een scenario, maar wijst geen dader aan.

### Bronnen bij Les 13

- Slides Les12_phylogeny (volgens het lesoverzicht les 13), Avans, LU1
- Ensembl: [Gene tree Help](https://plants.ensembl.org/Help/View?id=137), [Paralogues](https://mart.ensembl.org/Help/View?id=136) en [Orthologues](https://mart.ensembl.org/Help/View?id=135)
- MEGA: [stappen van het James White Laboratory, Rutgers](https://sites.rutgers.edu/james-white-laboratory/phylogenetic-tree-construction/) en [Hall 2013, Molecular Biology and Evolution](https://academic.oup.com/mbe/article/30/5/1229/992850)
- EMBL-EBI: [Simple Phylogeny FAQ](https://www.ebi.ac.uk/jdispatcher/docs/faqs/phylogeny/)
- De vuistregel van 70% bootstrap staat niet in de slides; het is een gangbare grens uit de literatuur

## Les 14 – HGVS, SNPs en varianten

### Waar de les over gaat

Je leert varianten herkennen, ze correct noteren volgens HGVS en voorspellen wat ze met het eiwit doen.

De officiële opdracht staat nog niet online. De HGVS-opgaven hieronder komen uit de slides. De slides verwijzen voor de LAMB3-casus naar hoofdstuk 4 van een digitaal boek, dat niet op de bekeken LU1-pagina's staat.

### Theorie bij les 14

**Mutatie, variant en SNP.** Een variant is elk verschil met de referentie. Een SNP is een erfelijke verandering van één nucleotide die bij meer dan 1% van de populatie voorkomt. Alleen mutaties in geslachtscellen worden doorgegeven; somatische mutaties niet.

**Transitie en transversie.** Een transitie blijft binnen dezelfde groep: A en G, of C en T. Een transversie wisselt van groep, bijvoorbeeld G naar T.

**Minor allele frequency (MAF)**

| MAF           | Klasse        |
|---------------|---------------|
| Meer dan 5%   | Common        |
| 1 tot 5%      | Low frequency |
| Minder dan 1% | Rare          |

**Opbouw van een HGVS-code:** referentie, dubbele punt, prefix, positie, verandering. Voorbeeld: NM_000518.5:c.20A\>T.

| Prefix | Referentie                              |
|--------|-----------------------------------------|
| g\.    | Genomisch DNA                           |
| c\.    | Coderend DNA; positie 1 is de A van ATG |
| m\.    | Mitochondrieel DNA                      |
| n\.    | Niet-coderend DNA                       |
| r\.    | RNA                                     |
| p\.    | Eiwit                                   |

| Type             | Notatie             |
|------------------|---------------------|
| Substitutie      | c.123A\>G           |
| Deletie          | c.123del            |
| Duplicatie       | c.123dup            |
| Insertie         | c.123_124insC       |
| Deletie-insertie | c.123_128delinsGTAT |

### Opdracht 14.1: Is het een SNP, en is er een associatie?

**Vraag:** bij patiënten is allel T 40% en bij controles 15%. Is T het minor allel, welke klasse is het en wat kun je concluderen?

**Stappenplan**

1.  Bepaal in de controlegroep welk allel het minst voorkomt. Dat is het minor allel.

2.  Vergelijk de frequentie met de grenzen van 1% en 5%.

3.  Bereken de odds van T per groep: frequentie T gedeeld door frequentie C.

4.  Deel de odds van patiënten door die van controles.

5.  Trek een conclusie over associatie, niet over oorzaak.

**Uitwerking**

1.  T is het minor allel, met 15% bij controles.

2.  15% is hoger dan 5%, dus common.

3.  Patiënten: 0,40 / 0,60 = 0,67. Controles: 0,15 / 0,85 = 0,18.

4.  Odds ratio: 0,667 / 0,176 = 3,8.

5.  T komt vaker voor bij patiënten. Zonder groepsgroottes kun je geen significantie berekenen. Ook met significantie kan de SNP een marker zijn die naast de echte oorzaak ligt.

### Opdracht 14.2: HGVS-codes lezen

**Vraag:** wat betekenen de volgende codes?

**Stappenplan**

1.  Lees de referentie vóór de dubbele punt.

2.  Lees het prefix.

3.  Lees de positie. Let op \_, +, - en haakjes.

4.  Lees het type verandering.

5.  Schrijf de betekenis in één zin.

**Uitwerking**

| Code                            | Betekenis                                                                       |
|---------------------------------|---------------------------------------------------------------------------------|
| GJB2:c.76A\>C                   | In het coderende DNA van GJB2 is op positie 76 een A vervangen door een C       |
| chrX:g.32,218,983_32,984,039del | Deletie van 765.057 bp op het X-chromosoom                                      |
| p.Val26Tyr                      | Valine 26 is vervangen door tyrosine, op eiwitniveau aangetoond                 |
| p.(Val26Tyr)                    | Zelfde verandering, alleen voorspeld uit DNA                                    |
| p.(Cys28_Lys29insTrp)           | Voorspelde insertie van tryptofaan tussen cysteïne 28 en lysine 29              |
| c.51_52insTATTTT                | Insertie tussen coderende posities 51 en 52                                     |
| c.51-52insTATTTT                | Het minteken verwijst naar een intron: 52 nucleotiden vóór coderende positie 51 |

Formeel hoort vóór de dubbele punt een accessiecode met versienummer, bijvoorbeeld NM\_ met een punt en cijfer. Komma's in posities horen niet in een HGVS-code. Een insertie heeft bovendien altijd twee posities nodig, dus de laatste code is ook formeel onvolledig.

### Opdracht 14.3: Frameshift of niet

**Vraag:** wat is het belangrijkste verschil tussen c.51_52insTATTTT en c.51_52insTATAC?

**Stappenplan**

1.  Tel het aantal ingevoegde of verwijderde nucleotiden.

2.  Deel door drie.

3.  Deelbaar door drie: het leesraam blijft heel.

4.  Niet deelbaar door drie: frameshift, met vaak een vroegtijdig stopcodon.

**Uitwerking**

TATTTT heeft 6 nucleotiden en houdt het leesraam intact. TATAC heeft 5 nucleotiden en geeft een frameshift. De tweede variant is daarom waarschijnlijk schadelijker.

**Waarom noem je de ingevoegde basen wel en de verwijderde niet?** Verwijderde basen staan al in de referentie. Ingevoegde basen staan daar niet in en moet je dus vermelden.

### Opdracht 14.4: Intronposities

**Vraag:** een gen heeft exonen op coderende posities 1 tot 370, 371 tot 701 en 702 tot 867. Wat betekenen c.701+76A\>G en c.702-55T\>C?

**Stappenplan**

1.  Zoek op welk exon de genoemde coderende positie ligt.

2.  Plus betekent: tel vanaf het einde van dat exon het intron in.

3.  Min betekent: tel vanaf het begin van dat exon terug het intron in.

4.  Teken exon, intron en exon en zet de positie erin.

**Uitwerking**

- **c.701+76A\>G:** de 76e nucleotide van het intron na exon 2 verandert van A naar G.

- **c.702-55T\>C:** de 55e nucleotide vóór exon 3 verandert van T naar C.

- Beide varianten liggen in hetzelfde intron, tussen positie 701 en 702.

- De posities +1, +2, -1 en -2 horen bij de splice sites. Varianten daar zijn vaak schadelijk.

### Opdracht 14.5: Zelf een HGVS-code opstellen

**Vraag:** geef de code voor vier veranderingen.

**Stappenplan**

1.  Schrijf referentie en variant onder elkaar en nummer de referentie vanaf 1.

2.  Aligneer beide en zoek het verschil.

3.  Bepaal het type: substitutie, deletie, duplicatie, insertie of delins.

4.  Is een ingevoegd stuk gelijk aan het stuk direct ervoor? Dan is het een duplicatie.

5.  Zijn er meer posities mogelijk? Kies de meest 3' gelegen positie.

6.  Controleer de code door hem weer toe te passen op de referentie.

**Uitwerking**

| Referentie            | Variant            | Code        | Uitleg                                                       |
|-----------------------|--------------------|-------------|--------------------------------------------------------------|
| ATGTGGTCCAGTTCCCACGAT | ATGTGGTCCTCCCACGAT | c.10_12del  | AGT op positie 10 tot en met 12 ontbreekt                    |
| MetTrpSerSerSerHisAsp | MetTrpSerSerHisAsp | p.(Ser5del) | Eén van drie serines ontbreekt; 3'-regel kiest de laatste    |
| TGGGGCAT              | TGGGCAT            | c.5del      | Eén G uit positie 2 tot en met 5 ontbreekt; 3'-regel kiest 5 |
| ATGCCCA               | ATGCCCCA           | c.6dup      | Een extra C achter een reeks van drie                        |

- De eerste twee regels beschrijven dezelfde verandering, op DNA- en op eiwitniveau. AGT codeert voor serine.

- De slides geven bij de laatste c.6_7insC. [HGVS](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/) schrijft voor dat een kopie direct achter het origineel een duplicatie is. Gebruik c.6dup en vermeld eventueel het antwoord uit de slides.

- Bij de tweede regel staat de code tussen haakjes, omdat het eiwitgevolg is voorspeld.

### Opdracht 14.6: Eén of twee allelen

**Vraag:** wat is het verschil tussen c.\[123A\>G\];\[456C\>T\] en c.\[123A\>G;456C\>T\]?

**Stappenplan**

1.  Tel het aantal sets blokhaken.

2.  Elke set is één allel.

3.  Een puntkomma binnen een set scheidt varianten op hetzelfde allel.

4.  Bepaal of er nog een onveranderd allel over is.

**Uitwerking**

- **Twee sets:** de varianten liggen op verschillende allelen (in trans). Bij een recessieve ziekte zijn dan mogelijk beide kopieën defect.

- **Eén set:** de varianten liggen op hetzelfde allel (in cis). Het andere allel kan normaal zijn.

### Opdracht 14.7: Gevolg voor het eiwit

**Vraag:** wat is het effect van ACA TTT GGA naar ACA TTC GGA, en van TGT GGT ATA naar TGT GTT ATA?

**Stappenplan**

1.  Verdeel de sequentie in codons vanaf het juiste leesraam.

2.  Vertaal referentie en variant met de codontabel.

3.  Vergelijk de aminozuren.

4.  Benoem het type: synoniem, missense, nonsense of frameshift.

5.  Vergelijk grootte, lading en polariteit van de aminozuren.

6.  Kijk of de positie in een functioneel domein ligt.

**Uitwerking**

| Codon        | Aminozuur      | Type     | Verwacht gevolg                                                           |
|--------------|----------------|----------|---------------------------------------------------------------------------|
| TTT naar TTC | Phe blijft Phe | Synoniem | Meestal geen effect; splicing kan een uitzondering zijn                   |
| GGT naar GTT | Gly naar Val   | Missense | Mogelijk groot: glycine is klein en flexibel, valine is groter en vertakt |

### Opdracht 14.8: Een functioneel domein voorspellen

**Vraag:** ligt een aminozuurverandering in een functioneel domein?

**Stappenplan**

1.  Haal de eiwitsequentie op via de NP-code.

2.  Ga naar InterPro (ebi.ac.uk/interpro), plak de sequentie en start de zoekopdracht.

3.  Noteer per domein de naam, begin- en eindpositie.

4.  Zoek op of je aminozuurpositie binnen een domein ligt.

5.  Controleer met een MSA of de positie geconserveerd is.

6.  Combineer: ligt de positie in een domein, is zij geconserveerd en verandert het aminozuurtype, dan is een effect waarschijnlijker.

**Uitwerking met bekende eiwitten**

| Eiwit                    | Domein volgens NCBI    | Positie    |
|--------------------------|------------------------|------------|
| AMELX isovorm 1 (191 aa) | Amelogenin, smart00818 | 28 tot 191 |
| HBB (147 aa)             | Hb-beta-like, cd08925  | 8 tot 146  |

Bij HBB valt dus bijna het hele eiwit binnen het domein. De domeinnaam alleen zegt dan weinig; kijk ook naar conservering en naar de afstand tot de heemgroep.

### Opdracht 14.9: Casus LAMB3

**Vraag:** ontleed c.1977-1G\>A en leg het gevolg uit.

**Stappenplan**

1.  Lees het prefix en de positie.

2.  Bepaal of de variant in een exon of intron ligt.

3.  Bepaal welke splice site is geraakt.

4.  Beschrijf het gevolg voor mRNA, daarna voor eiwit en ten slotte voor de patiënt.

**Uitwerking**

- **c.** verwijst naar coderend DNA.

- **1977-1** is de laatste nucleotide van het intron vóór coderende positie 1977.

- **G\>A** is een transitie.

- Deze G hoort bij de acceptor splice site. Het spliceosoom herkent de grens niet meer goed.

- **mRNA:** een exon kan worden overgeslagen of intron-DNA kan achterblijven.

- **Eiwit:** de bèta-3-keten van laminine 332 wordt verkort of ontbreekt.

- **Patiënt:** opperhuid en lederhuid hechten slecht. Dit geeft blaren bij lichte wrijving: junctionele epidermolysis bullosa.

- **Oude notatie:** IVS14-1G\>A betekent hetzelfde, maar is geen officiële HGVS-notatie.

### Bronnen bij Les 14

- Slides SNPs_lecture (les 14), Avans, LU1
- HGVS: [regels voor duplicaties](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/)
- NCBI Gene [AMELX](https://www.ncbi.nlm.nih.gov/gene/265) en [HBB](https://www.ncbi.nlm.nih.gov/gene/3043) voor de domeinen in 14.8
- Achtergrond over splicing en laminine 332 komt uit algemene vakkennis en is niet per zin van een bron voorzien

## Eindopdracht

De eindopdracht is een individueel data-analyseproduct, beoordeeld met VLD of NVD. Zonder VLD haal je LU1 (5 EC) niet. De docenten lichten de opdracht toe tijdens les 11 t/m 14.

| Kans | Deadline                       |
|------|--------------------------------|
| 1    | Dinsdag 19 januari 2027, 23:59 |
| 2    | Maandag 1 februari 2027, 23:59 |

De algemene tabel Activiteiten deadlines noemt maandag 18 januari. De eindopdrachtpagina, Belangrijke data LU1 en de inlevermap noemen alle drie 19 januari.

### Waar je op beoordeeld wordt

| Criterium                    | Wat je laat zien                                                                   | Voldoende (2)                                                    | Uitstekend (4)                                                                   |
|------------------------------|------------------------------------------------------------------------------------|------------------------------------------------------------------|----------------------------------------------------------------------------------|
| 1\. Functie en identificatie | Gen, gen-ID, chromosoomlocatie, aminozuursequentie en functie op basis van Ensembl | Meerdere fouten, beperkte toelichting of onvolledige screenshots | Alles correct, met duidelijke screenshots en functie uit betrouwbare bron        |
| 2\. Paralogen en orthologen  | Juiste genen in de juiste soorten, zoekstrategie en verzamelde sequenties          | Minder dan 5 paralogen of orthologen, bewijs deels afwezig       | Alle 5 paralogen en orthologen correct, keuzes gemotiveerd                       |
| 3\. MSA                      | Twee alignments (DNA en eiwit), opgeschoond                                        | Eén MSA ontbreekt of is niet opgeschoond                         | Beide volledig en opgeschoond, met reflectie op goed en slecht alignende regio's |
| 4\. Analyse alignments       | Kwaliteit en biologische verklaring                                                | Eenvoudige beschrijving                                          | Verband met functie of evolutie uitgelegd                                        |
| 5\. Fylogenetische boom      | Boom met outgroup, clades en duplicatiepunten                                      | Eén boom, of outgroup of clades ontbreken                        | Twee leesbare bomen (DNA en eiwit), alles juist benoemd                          |
| 6\. Analyse fylogenie        | Verschillen tussen DNA- en eiwitboom, keuze outgroup                               | Beperkte verklaring                                              | Sterke analyse, outgroup duidelijk gemotiveerd                                   |
| 7\. Bewijs en rapportage     | Screenshots, structuur en helderheid                                               | Onvolledig of rommelig                                           | Alle stappen gedocumenteerd, logisch en professioneel                            |

**Slagen:** haal minstens 2 punten op elk criterium. Eén onvoldoende (1 punt) betekent geen VLD, ook als je totaal hoog genoeg is. De ondergrens voor het totaal is 14 punten.

## Aanpak eindopdracht

De stappen hieronder volgen de zeven rubriccriteria. Een officiële werkinstructie staat nog niet online, dus gen, soorten en tools kunnen nog veranderen.

Het doorlopende voorbeeld is menselijk bèta-globine (HBB). Het laat zien hoe een uitwerking eruitziet; je levert je eigen gen en eigen screenshots in.

### Voorbereiding

1.  Maak een map met submappen voor sequenties, alignments, bomen en screenshots.

2.  Maak een logboek met per stap: datum, database of tool, versie, zoekterm, instellingen en bestandsnaam.

3.  Maak een verslag met zeven hoofdstukken in de volgorde van de rubric.

4.  Spreek met jezelf korte sequentienamen af, zoals HBB_mens. Gebruik geen spaties.

5.  Maak screenshots waarop de zoekterm, de website en het resultaat zichtbaar zijn.

### Deel 1: Functie en identificatie van het gen

**Doel:** gen, gen-ID, locatie, aminozuursequentie en functie, op basis van Ensembl.

**Stappenplan**

1.  Open [Ensembl release 116](https://jun2026.archive.ensembl.org/) of de nieuwe site [ensembl.org](https://www.ensembl.org/).

2.  Heb je alleen een sequentie gekregen? Zoek het gen dan eerst met BLAST (opdracht 12.6).

3.  Zoek op gennaam en kies de juiste soort.

4.  Noteer bij Gene: naam, Ensembl-ID, chromosoom, posities, streng en assembly.

5.  Klik op Show transcript table en kies het transcript met het label MANE Select.

6.  Open bij dit transcript Sequence, Protein en kopieer de aminozuursequentie als FASTA.

7.  Lees de functie bij de genbeschrijving en de GO-termen. Controleer met NCBI Gene of UniProt.

8.  Schrijf de functie in 3 tot 5 zinnen in eigen woorden, met bronvermelding.

9.  Maak screenshots van de genpagina, de transcripttabel en de eiwitsequentie.

**Voorbeelduitwerking**

| Onderdeel    | HBB                                                                                |
|--------------|------------------------------------------------------------------------------------|
| Naam         | Hemoglobin subunit beta                                                            |
| Ensembl-ID   | ENSG00000244734                                                                    |
| NCBI Gene ID | 3043                                                                               |
| Locatie      | Chromosoom 11p15.4; 5.225.464 tot 5.229.395, reverse strand (GRCh38.p14)           |
| MANE Select  | ENST00000335295.4, gelijk aan NM_000518.5                                          |
| Eiwit        | 147 aminozuren, NP_000509.1                                                        |
| Functie      | Vormt met alfa-globine het hemoglobine A dat zuurstof vervoert in rode bloedcellen |

NCBI geeft voor hetzelfde gen 5.225.464 tot 5.227.071. Ensembl telt langere transcripten mee. Noem zo'n verschil in je verslag; het laat zien dat je de bron hebt gecontroleerd.

**Valkuilen:** verkeerde soort, verouderde assembly GRCh37, of een ander transcript dan MANE Select.

### Deel 2: Paralogen en orthologen

**Doel:** vijf paralogen en de gevraagde orthologen, met zoekstrategie, motivatie en sequenties.

**Stappenplan: paralogen**

1.  Open de genpagina in Ensembl release 116.

2.  Klik links onder Comparative Genomics op Paralogues.

3.  Bekijk per gen: Ancestral taxonomy, Target %id en Query %id.

4.  Kies vijf paralogen. Neem bij voorkeur nauwe en verre paralogen, zodat je boom duidelijke duplicaties toont.

5.  Controleer elke keuze met BLASTp tegen menselijke eiwitten. Noteer E-value, query cover en identiteit.

6.  Klik op Download paralogues en kies FASTA. Download eiwit en coderend DNA.

7.  Schrijf per gen één zin motivatie.

**Stappenplan: orthologen**

1.  Klik links op Orthologues.

2.  Filter op de soorten uit de opdracht.

3.  Lees het type: 1-to-1, 1-to-many of many-to-many.

4.  Kies bij voorkeur 1-to-1. Is er geen, leg dan uit welk gen je kiest en waarom.

5.  Controleer de keuze in de Gene tree.

6.  Download eiwit en coderend DNA van dezelfde transcripten.

**Voorbeelduitwerking**

Ensembl release 116 toont voor HBB 11 paralogen en 542 orthologen.

| Gen           | Relatie   | Identiteit eiwit met HBB | Motivatie                             |
|---------------|-----------|--------------------------|---------------------------------------|
| HBD           | Paraloog  | 93,2%                    | Jongste duplicatie                    |
| HBE1          | Paraloog  | 75,5%                    | Embryonale vorm                       |
| HBG2          | Paraloog  | 73,5%                    | Foetale vorm                          |
| HBG1          | Paraloog  | 72,8%                    | Foetale vorm, vrijwel gelijk aan HBG2 |
| HBA1          | Paraloog  | 43,5%                    | Oude duplicatie, ander chromosoom     |
| Hbb-bt (muis) | Ortholoog | 80,3%                    | Scheidt duplicatie van soortvorming   |
| MB            | Outgroup  | 24,5%                    | Verste homoloog die nog aligneert     |

**Valkuilen:** twee transcripten van hetzelfde gen als paralogen tellen, pseudogenen kiezen, of eiwit en DNA van verschillende transcripten gebruiken.

### Deel 3: Twee multiple sequence alignments

**Doel:** één DNA-MSA en één eiwit-MSA, beide opgeschoond.

**Stappenplan**

1.  Maak eiwit.fasta en cds.fasta met dezelfde genen in dezelfde volgorde.

2.  Controleer de CDS: begint met ATG, lengte deelbaar door drie, eindigt op een stopcodon. Verwijder het stopcodon bij alle sequenties.

3.  Controleer dat de vertaling van elke CDS gelijk is aan het eiwit.

4.  Aligneer het eiwit met MUSCLE, MAFFT of Clustal Omega.

5.  Aligneer het DNA per codon, bijvoorbeeld met MUSCLE (Codons) in MEGA.

6.  Maak een screenshot van beide ruwe alignments.

7.  Verwijder uiteinden waar niet alle sequenties aanwezig zijn.

8.  Verwijder kolommen met vooral gaps. Verwijder bij DNA altijd hele codons.

9.  Noteer de lengte voor en na opschonen en de regel die je hebt gebruikt.

10. Maak een screenshot van beide opgeschoonde alignments.

**Voorbeelduitwerking**

| Alignment | Voor opschonen | Na opschonen | Regel                             |
|-----------|----------------|--------------|-----------------------------------|
| Eiwit     | 156 kolommen   | 140 kolommen | Elke kolom met een gap verwijderd |
| DNA       | 468 kolommen   | 420 kolommen | Elk codon met een gap verwijderd  |

De 420 DNA-kolommen zijn precies 3 × 140. Dat is een goede controle op het leesraam.

**Valkuilen:** genomisch DNA met introns gebruiken, alignen zonder codons, of zoveel verwijderen dat er weinig informatie overblijft.

### Deel 4: Analyse van de alignments

**Doel:** uitleggen waarom sommige regio's beter aligneren dan andere.

**Stappenplan**

1.  Kies twee goed en twee slecht alignende regio's en noteer de kolomnummers.

2.  Beschrijf per regio wat je ziet: identiek, vergelijkbaar of gaps.

3.  Zoek op of de regio in een domein, bindingsplaats of signaalpeptide ligt, met InterPro of UniProt.

4.  Verklaar conservering: een verandering schaadt de functie, dus selectie verwijdert haar.

5.  Verklaar variatie: weinig functionele druk, een andere functie na duplicatie, of een insertie of deletie.

6.  Vergelijk DNA en eiwit. Derde codonposities variëren vaker, omdat veel veranderingen daar synoniem zijn.

7.  Beoordeel of de slechte regio's een biologische oorzaak hebben of een alignmentfout zijn.

**Voorbeelduitwerking**

- **Goed:** het motief KVKAHGKKV. De histidine hierin ligt bij de heemgroep en ondersteunt zuurstofbinding. Een verandering zou de functie direct schaden.

- **Goed:** het gebied ELHCDKLHVDPENF. Hierin zit de histidine die het heemijzer bindt. Dit gebied is in alle bèta-achtige globines gelijk.

- **Slecht:** HBA1 mist zes aminozuren in het midden. Dit is een insertie of deletie tussen de alfa- en bètalijn, geen alignmentfout, want de omgeving past wel.

- **Slecht:** het uiteinde, waar MB zes aminozuren langer is. Dit deel is verwijderd, omdat de andere sequenties daar geen gegevens hebben.

### Deel 5: Twee fylogenetische bomen

**Doel:** een DNA-boom en een eiwitboom met outgroup, clades en duplicatiepunten.

**Stappenplan**

1.  Volg opdracht 13.6 voor de DNA-MSA en herhaal dit voor de eiwit-MSA.

2.  Laat MEGA per dataset apart het beste model kiezen.

3.  Gebruik voor beide bomen dezelfde methode en hetzelfde aantal bootstraps.

4.  Plaats de root op de outgroup.

5.  Markeer elke clade met een kleur of haak en geef die een naam.

6.  Markeer elke node als duplicatie of soortvorming, volgens opdracht 13.5.

7.  Zet onder elke boom: aantal sequenties, aantal posities, methode, model, aantal bootstraps en betekenis van de schaal.

8.  Controleer of alle namen leesbaar zijn op A4.

**Voorbeelduitwerking**

![DNA-boom en eiwitboom van de globinefamilie naast elkaar: muis-Hbb staat in de twee bomen op een andere plek](data:image/png;base64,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J+AJ+DIV8G3btl28eLHh119/nT17ts1mi4iI2LBhg3fAz5o1y3x5Q2BgoDngd+/e/dZbby1duvSvf/3rY489RsAT8AQ8AU/AE/AEPAGvAn7SpElxcXFxcXFz5swh4G8x4G0EPAFPwBPwBHyZCnhvr7/++quvvioiR48e9Q54X5w5c6Z169anT59+6aWXNm3aVKNGDQKegCfgCXgCnoAn4G9XwGdnZ+/Zs2fOnDnh4eFpaWmFB3xcXNyKFSvCwsJiYmLyXebGLD093eFwOByOxMREl8sVExMTFha2evVq8yI7sbGxixcvXrBgwb59+8y/MCkpyeFwOByO48ePmwP+5MmTDofD4XAkJiaKiIhcvnzZ4XA4HA6PBXSSkpJ+/vnnefPmhYWFHT161LxwDwpiI+AJeAKegCfgy3jAu/39738XkZs3b5Ys4LOysv7yl79MmDDhhx9+8Pf3Z/959p9n/3n2n2f/efafZ//527X//LZt21544YV333136NChgYGBTz311MyZM/MN+Nzc3G7duj399NM9evTo169fo0aNmjdvfvHixUIC/syZMwEBAQEBAdu3bw8ICGjUqFG/fv26du1at27d6dOnZ2ZmBgYGNmjQICgo6NNPP33nnXd69uyZm5srIiJy+PDhgICAgICASZMmmQP+66+/DggICAgIiIqKEhER2bRpU0BAQEBAgHkBnWPHjjVq1Khdu3ZDhgzp169fkyZN6tev/8svvxDwhQe8jYAn4Al4Ap6AL+MBn5KSEhkZKSJ169YtWcD/61//2rx583vvvffAAw9Q79Q79U69U+/UO/V+u+o9Li6uZ8+ely9fFhElPT199OjR+a4U++WXX3qcp23v3r09e/bMy8srKOAN06dP37lzp4goOTk5Y8aMCQoKCg8PN4/sK1asMEd4icXGxgYGBl6/fl1E/vGPf/j5+YnIhQsXPvroI49ZeniwEfAEPAFPwBPw927Anz59Ot+Tve3bt6+ggI+Pjzdf5ZdffunYseP58+dfeumlZs2aeQf8vn37zJd3897T/n//938fe+wx8wAPAAA83LhxY9KkSd4KOr2cW0xMzIMPPvjFF1/s379/9erVAQEBIuJ0OoODg733m9u/f/+77767YsWKgwcPhoaGapomIrt37/7++++LDPjDhw+/9tpr06dPX7Zs2YsvvigiTqdz9erVr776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JkZHR1+/fr3UAn7Hjh2LFi1KSkoqVsCX7Fr3t9vyAoC3kn323i4TJ04cMWJEQQrf9urmyyf8qVOnjh8/frcCPjk5edGiRREREXc34O8tK1asWL58+T0d8L68Mm9dkV+BAABWYLNIwF+7dq1///4//vjjn//85zfffDMoKKht27bVqlU7dOjQ+PHjlyxZUtyAj4mJWbZsWXED/rZ48MEHR4wYMWLEiHfffVdERKRLly4jRozo06dPGQz4W1e5cuURI0aMGDHiySefvI0Bf4/atWvXsmXLihvwJbsWisRb2/utfRc/e93efvvtgIAAxd/fX0Rq1qwZEBCgNGrUqPCAt76UlJRly5Y5HI67G/AeH8se/3vnlOwdt3bt2tWrV9/TAQ8AgMFmhYC/efPmiBEjLl++3KhRo2+++aZz584NGjTQdX3MmDGDBg36wx/+sHTp0qNHjxYr4O8im81Wq1atWrVq/ec//xEREalUqVKtWrWqVKlCwJcg4P/yl7/UqlWrVq1a//u//0vAw1J4a9/KW/tOePfdd9977z2ldu3aItKwYcP33ntPeemll+71gLcIj49lj/+9c3jHWe0dBwAofTYrBPzatWsvX75cvXr1Xr16/f73vzcvVPbss8++8847Lpdr/fr15oDPzc1du3btsGHDPvjgg8GDBy9btuzmzZsiIiKxsbHBwcHr1q0TkQ0bNgQHBwcHB8fGxoqIiLhcrp9//nn06NFt27bt06fP9OnTz58/X4KAz83NXbFixcCBA9u3b//ll196HOO9bNmy4ODgixcvioiI7Nu3z5cjpXft2jVu3LgOHTr07t179uzZ165d8w74wi/z5Zdffv/998nJyXPmzOnTp89HH300b968y5cvFxLwN27cCA4ODg8Pj42N/eqrrz766KOgoKBVq1alpaV5BPyZM2e++eab7t27d+rUacKECQcOHPAO+AsXLkyZMuWjjz7q1avX/PnzvX+JcubMmW+++aZr164fffTRpEmTjh07VkjAu3kfdPrLL78MHDjwvffeCwoKKuQPGZxO5/r164cMGdK2bdsxY8bs27cv34Av5HVVuMTExDlz5nTv3v3jjz+ePn16fHy8d8Dv2rXryy+//PDDD3v27DljxoyLFy96B3whD/LPP/8cHBx85MgREfnmm2+Cg4ODg4NFRElMTAwNDf3444/btWs3bty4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)

*Figuur: oefenvoorbeeld globinefamilie · 8 sequenties, 1.000 bootstraps.*

De outgroup MB splitst in beide bomen als eerste af. De clades HBB met HBD en HBG1 met HBG2 komen in beide bomen terug. In de eiwitboom zijn de nodes niet gemarkeerd, omdat de plaats van muis-Hbb daar niet past bij de bekende duplicatiegeschiedenis.

De voorbeeldbomen zijn berekend met neighbour-joining op de opgeschoonde alignments. MEGA met maximum likelihood kan andere waarden geven.

### Deel 6: Analyse van de fylogenie

**Doel:** verschillen tussen DNA- en eiwitboom verklaren en de outgroup onderbouwen.

**Stappenplan**

1.  Leg beide bomen naast elkaar en vergelijk eerst de topologie, niet de taklengte.

2.  Noteer welke clades in beide bomen voorkomen.

3.  Noteer welke genen van plaats wisselen.

4.  Vergelijk de bootstrapwaarden bij die plekken.

5.  Verklaar het verschil: synonieme veranderingen, verzadiging, weinig posities of een lange tak.

6.  Vergelijk met de Gene tree van Ensembl en de bekende soortverwantschap.

7.  Kies welke boom je betrouwbaarder vindt en geef een reden.

8.  Onderbouw de outgroup: homoloog, buiten de groep en nog goed te aligneren.

**Voorbeelduitwerking**

- **Overeenkomst:** beide bomen groeperen HBB met HBD en HBG1 met HBG2.

- **Verschil:** in de DNA-boom hoort muis-Hbb bij HBB en HBD, met bootstrap 84. In de eiwitboom staat muis-Hbb buiten alle menselijke bèta-achtige genen, met bootstrap 93.

- **Verklaring:** de DNA-boom past bij de bekende volgorde. De bèta- en gammalijn splitsten vóór mens en muis uit elkaar gingen. De eiwitdataset heeft maar 140 posities en mist alle synonieme verschillen.

- **Les:** een hoge bootstrapwaarde bewijst niet dat een clade klopt. De eiwitboom geeft hier met 93% steun een onwaarschijnlijke plaats.

- **Outgroup:** MB is homoloog, ligt buiten de hemoglobines en deelt 23 tot 30% identiteit met de groep. Verder weg zou het alignment onbetrouwbaar worden.

### Deel 7: Bewijs en rapportage

**Doel:** een verslag waarin een ander elke stap kan herhalen.

**Stappenplan**

1.  Begin elk hoofdstuk met het antwoord, daarna de methode en het bewijs.

2.  Nummer alle figuren en tabellen en verwijs ernaar in de tekst.

3.  Snijd screenshots bij tot het relevante deel, maar laat website en zoekterm zichtbaar.

4.  Geef elk screenshot een onderschrift: wat het toont en welke conclusie eruit volgt.

5.  Noem bij elke tool naam, versie, instellingen en datum.

6.  Zet volledige sequenties en ruwe alignments in de bijlage.

7.  Maak een bronnenlijst met databases, tools en artikelen.

8.  Laat iemand anders controleren of alle stappen te volgen zijn.

**Opbouw van het verslag**

| Hoofdstuk                   | Minimaal bewijs                                     |
|-----------------------------|-----------------------------------------------------|
| 1\. Gen en functie          | Genpagina, transcript, eiwitsequentie               |
| 2\. Paralogen en orthologen | Beide Ensembl-tabellen, BLASTp-controle, keuzetabel |
| 3\. MSA's                   | Twee ruwe en twee opgeschoonde alignments           |
| 4\. Analyse alignments      | Vier gemarkeerde regio's met verklaring             |
| 5\. Bomen                   | Twee bomen met outgroup, clades en duplicaties      |
| 6\. Analyse fylogenie       | Vergelijkingstabel en motivatie outgroup            |
| 7\. Methode en bronnen      | Logboek, instellingen, bronnenlijst                 |
| Bijlage                     | FASTA-bestanden, volledige alignments, modelkeuze   |

### Eindcontrole

- Elk van de zeven criteria heeft een eigen hoofdstuk

- Vijf paralogen en alle gevraagde orthologen, elk met motivatie

- DNA- en eiwitdataset bevatten dezelfde genen en transcripten

- Beide MSA's zijn opgeschoond en de lengte voor en na is vermeld

- Beide bomen hebben een outgroup, clades, duplicatiepunten en bootstrapwaarden

- Het verschil tussen beide bomen is verklaard, of het ontbreken van verschil is benoemd

- Elk screenshot is leesbaar en heeft een onderschrift

- Ingeleverd vóór 19 januari 2027, 23:59, en de bevestiging is bewaard

## Open vragen voor de docent

- Welk gen krijg je, of kies je dat zelf?

- Welke soorten zijn verplicht voor de orthologen, en hoeveel orthologen zijn nodig?

- Welke tools zijn voorgeschreven voor het opschonen van de MSA en voor de bomen?

- Komt les 14 (SNPs en HGVS) terug in de eindopdracht? Het lesoverzicht zegt van wel, maar de rubric heeft er geen criterium voor.

- Welk bestandsformaat en welke omvang worden verwacht?

- Klopt 19 januari, en niet 18 januari?

LU1-coördinator is Maureen Hummel; contact via Brightspace.

## Bronnen

**Brightspace, BML-B DNA toolbox, kraak de code 2026-27 P2 (geraadpleegd 16 december 2026)**

- [Algemene informatie LU1](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233504) en de pagina's Belangrijke data LU1 en Activiteiten deadlines

- [Week 6 - Les 11 Databases](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233470), inclusief de onderliggende opdrachtpagina's

- [Verwerkende opdracht les 11](https://avans.sharepoint.com/:w:/s/ALST-Onderwijsmateriaal-Brightspace/IQC1MtameBfVQprRPnpV5xqYATrOw_X7kR2cMMfKejmgbvg?e=dsMbVv)

- [Eindopdracht](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233474) en de [inlevermap met rubric](https://brightspace.avans.nl/d2l/lms/dropbox/user/folder_submit_files.d2l?db=234213&grpid=0&isprv=&bp=0&ou=328921)

- [Mededeling verplichte aanwezigheid, 8 december 2026](https://brightspace.avans.nl/d2l/le/news/328921/216784/view?ou=328921)

**Slides in Google Drive**

- Les 1 Voorkennis DNA, periode 2 (lesindeling en toetsing)

- Les_11_databases

- Les_12_BLAST

- Les12_phylogeny (les 13)

- SNPs_lecture (les 14)

- Samenvatting DNA2, hele module (uitgebreide theorie en correcties op de slides); in deze app de tab Verslag

**Externe bronnen (geraadpleegd 16 december 2026)**

- NCBI Gene: [AMELX](https://www.ncbi.nlm.nih.gov/gene/265) en [HBB](https://www.ncbi.nlm.nih.gov/gene/3043)

- NCBI Nucleotide: [NM_001142.2](https://www.ncbi.nlm.nih.gov/nuccore/NM_001142.2), [NG_012040.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_012040.2) (AMELX) en [NG_008011.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_008011.2) (AMELY)

- NCBI Nucleotide, globines: NM_000518.5, NM_000519.4, NM_000559.3, NM_000184.3, NM_005330.4, NM_000558.5, NM_005368.3 en NM_008220.5

- Ensembl release 116: [paralogen van HBB](https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Paralog?g=ENSG00000244734) en [overzicht van archiefsites](https://www.ensembl.org/help/articles/archives)

- Ensembl: [Gene tree Help](https://plants.ensembl.org/Help/View?id=137), [Paralogues](https://mart.ensembl.org/Help/View?id=136), [Orthologues](https://mart.ensembl.org/Help/View?id=135) en [oefening met homologen](https://training.ensembl.org/text_module/salmon_homologues_walkthrough)

- EMBL-EBI: [Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/docs/) en [Simple Phylogeny FAQ](https://www.ebi.ac.uk/jdispatcher/docs/faqs/phylogeny/)

- MEGA: [stappen van het James White Laboratory, Rutgers](https://sites.rutgers.edu/james-white-laboratory/phylogenetic-tree-construction/) en [Hall 2013, Molecular Biology and Evolution](https://academic.oup.com/mbe/article/30/5/1229/992850)

- HGVS: [regels voor duplicaties](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/)

- NCBI: [missie en organisatie](https://ncbi.nlm.nih.gov/home/about/mission/)

- Amelogenine: [Mannucci et al.](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf), [NIST STRBase](https://strbase-archive.nist.gov/Amelogenin.htm) en [Genetic Markers for Sex Identification](https://bahan-ajar.esaunggul.ac.id/ibk582/wp-content/uploads/sites/1689/2020/01/14.-Genetic-marker-for-sex-identification-in-forensi-dna-analysis.pdf)

**Eigen berekeningen**

Exonlengtes, primerposities, PCR-producten, E-values, HGVS-codes, globine-alignments en voorbeeldbomen zijn voor dit document nagerekend met bovenstaande sequenties. Algemene achtergrond over de werking van globines, splicing en laminine 332 komt uit algemene vakkennis en is niet per zin van een bron voorzien.
