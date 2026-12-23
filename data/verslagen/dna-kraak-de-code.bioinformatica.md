# Bioinformatica – les 11 t/m 14 en eindopdracht

Module DNA toolbox, kraak de code · LU1 · Biologie en Medisch Laboratoriumonderzoek, Avans Breda

*Laatst bijgewerkt: 18 december 2026 — les 12: de drie Brightspace-quizzen (12.1 tot en met 12.3) en het VWF-practicum (12.4 tot en met 12.7) toegevoegd; elke opdracht apart uitgewerkt met stappenplan, schermafbeeldingen, het nut voor lab en forensisch onderzoek en veelgemaakte fouten; alle getallen opnieuw nagerekend op 16 december 2026.*

De eindopdracht is een individueel data-analyseverslag over één gen: identificatie, paralogen en orthologen, twee alignments en twee fylogenetische bomen. De deadline is dinsdag 19 januari 2027 om 23:59. De rubric staat online; de opdrachttekst zelf (welk gen, welke soorten) nog niet.

Bij les 11 en bij 12.1 tot en met 12.7 zijn de opdrachten de echte Brightspace-opdrachten. De andere opdrachten van les 12 en die van les 13 en 14 zijn oefenopdrachten op basis van de slides, omdat de officiële opdrachten nog niet online staan. Gebruik de uitwerkingen als controle en schrijf je inlevering in eigen woorden met eigen screenshots. De uitgebreide theorie, met de correcties op de slides en de vragen bij Toets jezelf, staat in het Verslag van deze module bij les 11 tot en met 14.

### Zo lees je deze pagina

Elke opdracht heeft dezelfde opbouw:

1.  **Vraag**: wat er gevraagd wordt.
2.  **Waar gebruik je het voor**: het nut in het lab en in forensisch onderzoek (groen kader met een erlenmeyer).
3.  **Stappenplan**: genummerd, één handeling per stap, met een afbeelding waarin een {rood:rode ring}, een muispijl en een stapnummer laten zien waar je klikt.
4.  **Uitwerking**: het antwoord met de redenering erbij.
5.  **Veelgemaakte fouten**.

> [!NUT] Waar gebruik je het voor
> Dit kader legt uit waarom je de opdracht doet: welk probleem in het lab of in een forensische zaak je ermee oplost.

> [!TIP]
> Een handigheidje dat tijd scheelt of fouten voorkomt.

> [!LET OP]
> Een plek waar het vaak misgaat, of waar de website anders werkt dan de handleiding zegt.

**Twee soorten afbeeldingen.** Een *echte screenshot* is gemaakt op de website zelf (NCBI-startpagina, de nieuwe Ensembl-site en InterPro). Een afbeelding met de balk **SCHEMATISCH – geen screenshot** is nagebouwd. Dat geldt voor NCBI Gene, Nucleotide en BLAST, het Ensembl-archief, de EMBL-EBI Job Dispatcher en MEGA: die konden bij het maken van deze pagina niet automatisch worden vastgelegd. De schematische weergaven gebruiken wel de echte gegevens (opgehaald via de NCBI E-utilities en de Ensembl REST API, en nagerekend met BLAST+ 2.12 en Clustal Omega 1.2.4). De knoppen en teksten heten zoals op de echte site; de opmaak wijkt af. Klik op een afbeelding om haar op volle grootte te openen.

**Kleuren in alignments en codes.** Kleur is nooit de enige aanwijzing; er staat altijd een teken of tekst bij.

| Kleur | Betekenis in een alignment | Betekenis in een sequentie of code |
|---|---|---|
| {groen:groen} | gelijke base of aminozuur (ook: \| in de middelste regel) | uitkomst van een berekening |
| {rood:rood} | verschil (mismatch, spatie in de middelste regel) | de verandering in een HGVS-code |
| {grijs:grijs} | gap (streepje) of de basen tegenover een gap | — |
| {oranje:oranje} | degeneratieve base die wel past (Y, K) | positie in een HGVS-code |
| {blauw:blauw} | — | forward primer; referentie in een HGVS-code |
| {paars:paars} | — | reverse primer; prefix in een HGVS-code |

## Overzicht

Les 11 staat volledig op Brightspace; les 12 sinds 18 december met drie oefenquizzen en het VWF-practicum. Van les 13 en 14 bestaat de inlevermap, maar de opdrachttekst is nog niet gepubliceerd; de theorie hieronder komt uit de slides.

| Les | Onderwerp                        | Opdracht                                     | Status op 18 december | Rubriccriterium |
|-----|----------------------------------|----------------------------------------------|-----------------------|-----------------|
| 11  | Databases: NCBI, Ensembl, BLASTn | AMELX/AMELY-practicum en 9 verwerkingsvragen | Volledig online       | 1 en 2          |
| 12  | BLAST en alignment               | Drie quizzen en het VWF-practicum            | Online                | 2, 3 en 4       |
| 13  | Fylogenie                        | Les 13 opdracht                              | Alleen inlevermap     | 5 en 6          |
| 14  | SNPs en HGVS                     | Les 14 opdracht                              | Alleen inlevermap     | Geen            |

- Aanwezigheid bij les 11 t/m 14 is verplicht. Neem een opgeladen laptop mee.
- Elke lesopdracht lever je in vóór de volgende les. De huiswerkopdrachten zijn formatief.
- De koppeling met de rubriccriteria is afgeleid uit de lesinhoud, niet door Avans zo opgeschreven.

## Les 11 – Biologische databases

### Waar de les over gaat

Je leert een gen opzoeken in NCBI en Ensembl, de sequentie downloaden, twee sequenties vergelijken met BLASTn en de grootte van een PCR-product voorspellen. De casus is geslachtsbepaling met AMELX (X-chromosoom) en AMELY (Y-chromosoom).

> [!NUT] Waarom deze casus
> Elke forensische DNA-kit voor STR-profielen bevat de amelogeninetest. AMELX en AMELY lijken sterk op elkaar, maar AMELY heeft op één plek 6 basen extra. Eén primerpaar geeft daardoor bij een vrouw één piek (X) en bij een man twee pieken (X en Y). Zo zie je in een sporenprofiel of er DNA van een man in zit, en de X-piek laat tegelijk zien dat de PCR gelukt is ([STRBase, NIST](https://strbase-archive.nist.gov/Amelogenin.htm); [Sullivan et al. 1993](https://pubmed.ncbi.nlm.nih.gov/8251166/)). In les 11 zoek je zelf uit waarom dat werkt.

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

> [!TIP] Versienummer
> Schrijf een accessiecode altijd mét versie: NM_001142.2, niet NM_001142. Bij een nieuwe versie kunnen posities verschuiven. Een rapport met alleen NM_001142 is achteraf niet te controleren.

**Ensembl en MANE.** Ensembl is de genoombrowser van EMBL-EBI. Sinds juli 2026 draait een nieuw platform; ontbrekende functies vind je in het [archief van release 116](https://jun2026.archive.ensembl.org/). NCBI en Ensembl annoteren apart en geven daardoor soms andere transcripten. MANE Select is het ene transcript per gen dat in beide databases identiek is.

**Homologie.** Homologe sequenties delen een evolutionaire voorouder. Orthologen splitsen door soortvorming, paralogen door genduplicatie. De vuistregel uit de les: eiwit minstens 25% identiek, DNA minstens 70% identiek en langer dan ongeveer 100 bp.

**BLAST-typen.**

| Programma | Query         | Database      | Voorbeeld uit het lab                                   |
|-----------|---------------|---------------|---------------------------------------------------------|
| blastn    | DNA           | DNA           | Sanger-read van een onbekend spoor identificeren        |
| blastp    | Eiwit         | Eiwit         | Homologen van een eiwit zoeken                          |
| blastx    | DNA, vertaald | Eiwit         | Onbekende DNA-read zonder goede blastn-hit              |
| tblastn   | Eiwit         | DNA, vertaald | Een eiwit terugvinden in een nog niet geannoteerd genoom |

Binnen blastn kies je de gevoeligheid. Megablast is snel en bedoeld voor minstens 95% identiteit. Discontiguous megablast is bedoeld voor vergelijking tussen soorten. Blastn (Somewhat similar) is trager, maar werkt ook met korte sequenties zoals primers.

### Opdracht 11.1: Finding data on NCBI

**Vraag:** voor hoeveel soorten is informatie over AmelX beschikbaar?

> [!NUT]
> Zoeken in NCBI is de eerste stap bij elke onbekende: welk gen, welke soort, welke sequentie. In het forensisch lab gebruik je dezelfde zoekroute om de referentiesequentie van een marker op te halen voordat je primers controleert, en om na te gaan of een gen ook bij dieren voorkomt. Dat laatste telt bij gemengde sporen met dierlijk materiaal: een primer die ook op hond of kat past, kan een extra piek geven.

#### Stappenplan

1.  Ga naar ncbi.nlm.nih.gov. Laat het keuzemenu links van het zoekveld op **All Databases** staan.
    ![Echte screenshot van de NCBI-startpagina: rode ring met muispijl om het keuzemenu All Databases links van het zoekveld](img/bioinformatica/11-1-stap-1.webp =1400x361)

2.  Typ **AmelX** in het zoekveld en klik op **Search**.
    ![Echte screenshot van de NCBI-startpagina: AmelX staat in het zoekveld, rode ring om de knop Search](img/bioinformatica/11-1-stap-2.webp =1400x361)

3.  Je ziet per database het aantal resultaten. Klik onder **Genes** op **Gene**.
    ![Schematische weergave van de NCBI-zoekresultaten voor AmelX per database, rode ring om Gene met 387 resultaten](img/bioinformatica/11-1-stap-3.webp =1362x719)

4.  Kijk rechts bij **Results by taxon**. Daar staan de soorten met het aantal genrecords per soort. Klik op **Tree** (of **More…**) om de volledige soortenlijst te openen.
    ![Schematische weergave van NCBI Gene met rechts het kader Results by taxon, rode ring om de link Tree](img/bioinformatica/11-1-stap-4.webp =1400x801)

5.  Tel de soorten, niet de records. Wil je alleen actuele genrecords, zet dan achter de zoekterm een filter: **AmelX[sym] AND alive[prop]**.
    ![Schematische weergave van NCBI Gene met de zoekterm AmelX sym AND alive prop (met blokhaken) in het zoekveld, rode ring om de zoekterm](img/bioinformatica/11-1-stap-5.webp =1362x690)

6.  Noteer het aantal, de zoekterm en de datum. Maak een screenshot.

7.  Klik in het kader bovenaan op het menselijke gen: **AMELX, Gene ID 265**. Daar begin je opdracht 11.2.

#### Uitwerking

Aantallen op 16 december 2026, opgehaald via de NCBI E-utilities met precies dezelfde zoektermen als op de website:

| Zoekterm                          | Genrecords                  | Soorten | Toelichting                                          |
|-----------------------------------|-----------------------------|---------|------------------------------------------------------|
| AmelX                             | 387 (waarvan 376 actueel)   | 344     | Ook aliassen en vermeldingen in de beschrijving tellen mee |
| AmelX[sym] AND alive[prop]        | 343                         | {groot:{groen:341}} | Alleen genen met het symbool AmelX, zonder vervallen records |
| AMELX[sym] AND Homo sapiens[orgn] | 1 (Gene ID 265)             | 1       | Alleen het menselijke gen                            |

Bovenaan Results by taxon stonden: mens 12, muis 8, rund 5, chimpansee 4 en paard 4. De mens heeft er 12 omdat ook andere genen met "AmelX" in hun beschrijving of als alias meetellen; met [sym] blijft er voor de mens één over.

**Redenering.** De vraag is hoeveel *soorten*, niet hoeveel *records*. Het totaal bovenaan (387) is het aantal records. Eén soort kan meerdere records hebben, en de brede zoekterm vangt ook genen die alleen in de tekst "AmelX" noemen. Het zuiverste antwoord is dus het aantal soorten bij de zoekterm met [sym]: 341 op 16 december 2026. Het aantal groeit doorlopend, omdat er steeds genomen bij komen; de handleiding noemt voor januari 2025 nog 305 records. Je eigen telling met zoekterm en datum is daarom het goede antwoord.

#### Veelgemaakte fouten

- Het totaal aantal records (387) noemen als het aantal soorten.
- De datum niet noteren. Zonder datum is het getal niet te controleren.
- In Gene het verkeerde gen openen, bijvoorbeeld een muizengen dat bovenaan staat. Kijk naar de soortnaam tussen blokhaken.

### Opdracht 11.2: Gene information on NCBI

**Vragen:** locatie, oriëntatie, aantal exonen, grootte van exon 3 en van het gen, verschil tussen NM en NP, en download van beide gensequenties.

> [!NUT]
> Voor elke PCR, primercontrole of variantbeschrijving heb je de juiste referentie nodig: welk chromosoom, welke streng, welke exonen. In de diagnostiek beschrijf je een variant altijd ten opzichte van een NM-transcript; in het forensisch lab controleer je met de genomische sequentie waar je primers binden. Een verkeerde streng of een ander transcript geeft verkeerde posities in je rapport.

#### Stappenplan: locatie en oriëntatie

1.  Open de genpagina van [AMELX](https://www.ncbi.nlm.nih.gov/gene/265). Lees bij **Summary** de cytogenetische locatie achter **Location** (ring 1). Lees bij **Exon count** het aantal exonen.

2.  Scrol naar **Genomic context**. Lees in de tabel de exacte positie op NC_000023.11 en noteer de assembly, GRCh38.p14 (ring 2).
    ![Schematische weergave van de NCBI Gene-pagina van AMELX: ring 1 om Location Xp22.2, ring 2 om NC_000023.11 (11293413..11309588) bij Genomic context](img/bioinformatica/11-2-stap-1.webp =1400x736)

3.  Kijk of achter de positie **complement** staat. Staat dat er niet, dan ligt het gen in de voorwaartse richting en loopt de nummering op.

#### Stappenplan: exonen

1.  Scrol naar **Genomic regions, transcripts, and products**. Ga met de muis op **NM_001142.2** staan.

2.  Er verschijnt een venstertje. Klik daarin bij **GenBank** op NM_001142.2.
    ![Schematische weergave van de transcriptweergave in NCBI Gene: paarse blokken zijn exonen, rode ring om de link GenBank in het venstertje van NM_001142.2](img/bioinformatica/11-2-stap-2.webp =1400x586)

3.  Zoek in het record onder **FEATURES** elke regel die met **exon** begint (ring 3 wijst exon 3 aan). Bereken per exon: eindpositie min beginpositie plus 1.

4.  Zoek de regel **CDS** (ring 4) en vergelijk die met de exonen.
    ![Schematische weergave van het GenBank-record NM_001142.2: ring 3 om de regel exon 123..170, ring 4 om de regel CDS 69..644](img/bioinformatica/11-2-stap-3.webp =1362x960)

#### Stappenplan: sequenties downloaden

1.  Scrol op de genpagina naar **NCBI Reference Sequences (RefSeq)**. Klik onder **Genomic, RefSeqGene** naast **Range 5002..12350** op **FASTA**.
    ![Schematische weergave van het RefSeq-blok in NCBI Gene: rode ring om de link FASTA naast Range 5002..12350 van NG_012040.2](img/bioinformatica/11-2-stap-4.webp =1400x604)

2.  Controleer de kopregel. Er moet staan **>NG_012040.2:5002-12350**. Dan heb je alleen het genbereik (7.349 bp) en niet het hele NG-record (23.176 bp).

3.  Klik rechtsboven op **Send to** (ring 1), kies **Complete Record**, **File** en **Format FASTA**, en klik op **Create File** (ring 2).
    ![Schematische weergave van de FASTA-pagina met het geopende menu Send to: ring 1 om Send to, ring 2 om Create File](img/bioinformatica/11-2-stap-5.webp =1400x711)

4.  Sla op als AMELX.fasta.

5.  Herhaal dit voor AMELY (Gene ID 266). De kopregel is daar **>NG_008011.2:5000-50834** (45.835 bp). Sla op als AMELY.fasta.

> [!LET OP] Welke FASTA je downloadt bepaalt je posities
> Alle posities in opdracht 11.4 en 11.5 gelden voor de FASTA van het **genbereik**. Download je het volledige NG-record, dan schuift alles op: de forward primer ligt dan op positie 8254 in plaats van 3253. Controleer daarom altijd de kopregel.

#### Uitwerking

| Vraag                  | Antwoord op 16 december 2026                                               |
|------------------------|----------------------------------------------------------------------------|
| Cytogenetische locatie | Xp22.2: X-chromosoom, korte arm (p), band 22.2                             |
| Exacte locatie         | NC_000023.11, 11.293.413 tot 11.309.588 (GRCh38.p14)                       |
| Oriëntatie             | Voorwaarts: geen complement, de nummering loopt op                         |
| Aantal exonen          | 8 op genniveau (Exon count); 6 in NM_001142.2                              |
| Grootte exon 3         | {groot:{groen:48 nucleotiden}} (170 − 123 + 1, in NM_001142.2)             |
| Grootte gen            | 16.176 bp volgens de huidige annotatie (11.309.588 − 11.293.413 + 1); 7.349 bp in RefSeqGene NG_012040.2 |
| NM en NP               | NM_001142.2 is het mRNA, NP_001133.1 het eiwit dat daaruit wordt vertaald  |

**Exonen van NM_001142.2**

| Exon | Positie     | Berekening      | Lengte (nt) | Coderend?                    |
|------|-------------|-----------------|-------------|------------------------------|
| 1    | 1 tot 56    | 56 − 1 + 1      | 56          | Nee, 5'-UTR                  |
| 2    | 57 tot 122  | 122 − 57 + 1    | 66          | Deels: CDS begint op 69      |
| 3    | 123 tot 170 | 170 − 123 + 1   | {groen:48}  | Ja                           |
| 4    | 171 tot 212 | 212 − 171 + 1   | 42          | Ja                           |
| 5    | 213 tot 638 | 638 − 213 + 1   | 426         | Ja                           |
| 6    | 639 tot 793 | 793 − 639 + 1   | 155         | Deels: CDS eindigt op 644    |

**Exon is niet hetzelfde als CDS.** De CDS loopt van 69 tot en met 644: 644 − 69 + 1 = 576 nucleotiden. Dat zijn 192 codons: 191 aminozuren plus een stopcodon. De eerste 48 nucleotiden van de CDS (69 tot 116) coderen voor het signaalpeptide. Exon 1 ligt volledig in de 5'-UTR.

**Waarom je antwoord kan afwijken van de handleiding.** De handleiding noemt 7 exonen en een gen dat eindigt op 11.300.761. NCBI heeft de annotatie daarna uitgebreid. Exon count telt alle exonen van alle transcripten samen; één transcript gebruikt er minder. Vermeld dus altijd transcript, assembly en datum.

#### Veelgemaakte fouten

- De +1 vergeten bij een lengte: 170 − 123 = 47 is fout, beide eindposities horen erbij.
- Exon count (8) verwarren met het aantal exonen in één transcript (6).
- Het volledige NG-record downloaden in plaats van het genbereik; dan kloppen de posities in 11.4 en 11.5 niet.
- De oude assembly GRCh37 gebruiken. Daar liggen dezelfde genen op andere coördinaten.

### Opdracht 11.3: CCDS

**Vraag:** waarom heeft AMELX meer dan één CCDS-record?

> [!NUT]
> Een CCDS-nummer zegt dat NCBI, Ensembl en de genoomconsortia het over exact dezelfde coderende sequentie eens zijn. Die zekerheid heb je nodig als je een variant rapporteert: zit de variant in een exon dat in alle isovormen voorkomt, of alleen in één? In de klinische genetica bepaalt dat mee of een variant het eiwit raakt.

#### Stappenplan

1.  Scrol op de genpagina naar **NCBI Reference Sequences (RefSeq)**, onderdeel **mRNA and Protein(s)**.

2.  Noteer bij elke NM-code het nummer achter **Consensus CDS** (ring 1 wijst het eerste aan).
    ![Schematische weergave van het blok mRNA and Protein(s) in NCBI Gene AMELX: drie transcriptvarianten met hun beschrijving, rode ring om CCDS14144.1](img/bioinformatica/11-3-stap-1.webp =1400x564)

3.  Lees bij elke variant de regel **Description**: welke exonen ontbreken er?

4.  Noteer de lengte van het eiwit (NP-code, aantal aminozuren).

#### Uitwerking

| CCDS        | Transcript  | Eiwit       | CDS          | Verschil volgens NCBI                |
|-------------|-------------|-------------|--------------|--------------------------------------|
| CCDS14145.1 | NM_182680.1 | NP_872621.1, 205 aa | 69 tot 686 | Langste isovorm                      |
| CCDS14144.1 | NM_001142.2 | NP_001133.1, 191 aa | 69 tot 644 | Mist één exon binnen het leesraam    |
| CCDS14146.1 | NM_182681.1 | NP_872622.1, 175 aa | 69 tot 596 | Mist twee exonen binnen het leesraam |

**Redenering.** Een CCDS-nummer hoort bij één coderende sequentie, niet bij één gen. Door alternatieve splicing maakt AMELX drie verschillende coderende sequenties, dus drie records. Controle met de CDS-lengtes: (686 − 69 + 1) / 3 = 206 codons = 205 aa + stop; (596 − 69 + 1) / 3 = 176 codons = 175 aa + stop. De ontbrekende exonen zijn een veelvoud van drie lang (42 en 48 nt), dus het leesraam erna blijft gelijk.

#### Veelgemaakte fouten

- Denken dat meerdere CCDS-records betekent dat er meerdere genen zijn.
- Exon count gebruiken als bewijs; het gaat om de coderende sequentie per transcript.

### Opdracht 11.4: BLAST van AMELX tegen AMELY

**Vragen:** waar zit het verschil van 6 nucleotiden, en welke twee gebieden kies je om het Y-chromosoom aan te tonen?

> [!NUT]
> Twee sequenties naast elkaar leggen is de basis van primerontwerp. Een forensische geslachtstest heeft een plek nodig waar X en Y **in lengte** verschillen, met aan beide kanten een stuk dat in X en Y gelijk is. Daar zet je één primerpaar op dat beide chromosomen vermenigvuldigt. Dezelfde werkwijze gebruik je bij elke test die twee bijna gelijke genen moet onderscheiden.

#### Stappenplan

1.  Ga naar blast.ncbi.nlm.nih.gov en klik op **Nucleotide BLAST**.
    ![Schematische weergave van de BLAST-startpagina: vier tegels, rode ring om Nucleotide BLAST](img/bioinformatica/11-4-stap-1.webp =1362x491)

2.  Vink **Align two or more sequences** aan. Er verschijnt dan een tweede vak, Subject.
    ![Schematische weergave van het formulier Standard Nucleotide BLAST: rode ring om het vinkje Align two or more sequences](img/bioinformatica/11-4-stap-2.webp =1362x744)

3.  Klik bij **Enter Query Sequence** op **Choose File** en kies AMELX.fasta.

4.  Klik bij **Enter Subject Sequence** op **Choose File** en kies AMELY.fasta.
    ![Schematische weergave van het BLAST-formulier met twee vakken: ring 3 om Choose File bij Query, ring 4 om Choose File bij Subject](img/bioinformatica/11-4-stap-3.webp =1362x873)

5.  Kies bij **Program Selection** de optie **Somewhat similar sequences (blastn)**.

6.  Klik op **BLAST**. Noteer het RID-nummer en de datum.
    ![Schematische weergave van Program Selection: ring 5 om Somewhat similar sequences (blastn), ring 6 om de knop BLAST](img/bioinformatica/11-4-stap-4.webp =1362x671)

7.  Open **Graphic Summary**. Elke balk is een stuk van AMELX dat op AMELY lijkt; rood betekent een hoge score. Een opening tussen balken is een gebied met weinig overeenkomst.
    ![Schematische weergave van de Graphic Summary van AMELX tegen AMELY, gemaakt met de echte BLAST-uitkomst: rode en paarse balken, rode ring om de tweede balk](img/bioinformatica/11-4-stap-5.webp =1362x725)

8.  Open **Dot Plot**. AMELX staat op de x-as, AMELY op de y-as. Een doorlopende diagonaal is overeenkomst. Een sprongetje in de lijn is een insertie of deletie; een lijn in de andere richting een omgekeerd stuk.
    ![Schematische weergave van de dot plot van AMELX tegen AMELY met diagonale lijnstukken, rode ring om één diagonaal](img/bioinformatica/11-4-stap-6.webp =1362x1011)

9.  Open **Alignments** en zoek rond querypositie 3500 naar streepjes in de regel **Query**. Tel de streepjes en noteer de positie ervoor en erna. Zoek daarna een tweede gebied met een lengteverschil, met aan beide kanten minstens 20 goed passende nucleotiden voor primers.
    ![Schematische weergave van het tabblad Alignments met de echte BLAST-uitvoer: rode ring om zes streepjes in de regel Query](img/bioinformatica/11-4-stap-7.webp =1362x788)

#### Uitwerking: hoe het resultaat eruitziet

De grootste overeenkomsten (eigen controle met BLAST+ 2.12, blastn, 16 december 2026):

| AMELX (query) | AMELY (subject) | Identities      | Gaps | Bit-score | E-value | Strand     |
|---------------|-----------------|-----------------|------|-----------|---------|------------|
| 3952 – 6647   | 42111 – 44797   | 2415/2704 (89%) | 25   | 3534      | 0,0     | Plus/Plus  |
| 1729 – 3759   | 40076 – 42103   | 1781/2051 (87%) | 43   | 2449      | 0,0     | Plus/Plus  |
| 6637 – 7349   | 45120 – 45835   | 633/725 (87%)   | 21   | 867       | 0,0     | Plus/Plus  |
| 446 – 1571    | 38189 – 39337   | 828/1190 (70%)  | 105  | 434       | 7e-123  | Plus/Plus  |
| 4979 – 5024   | 43179 – 43134   | 35/46 (76%)     | 0    | 34,6      | 0,023   | Plus/Minus |

Beide gaten die je zoekt (6 bp en 4 bp) liggen in de tweede regel, het stuk 1729 – 3759. De korte hit op Plus/Minus is in de dot plot het enige lijntje dat de andere kant op loopt.

AMELX is 7.349 bp, AMELY 45.835 bp. Het deel van AMELY dat op AMELX lijkt, ligt aan het eind van de AMELY-FASTA (ongeveer 37.700 tot 45.835). De rest van AMELY heeft geen tegenhanger: daardoor zie je in de dot plot alleen rechtsboven diagonalen.

#### Uitwerking: de 6 nucleotiden

```kleur
AMELX  3460  {groen:T}{rood:G}{groen:CCCTGGGCTCTGTAAAGAATAGTG}{rood:T}{groen:GT}{rood:T}{groen:GATTCTT}{rood:T}{groen:ATCCCA}{rood:G}{groen:AT}{grijs:------}{groen:GTTTCTC}  3513
             | |||||||||||||||||||||||| || ||||||| |||||| ||      |||||||
AMELY  41793 {groen:T}{rood:C}{groen:CCCTGGGCTCTGTAAAGAATAGTG}{rood:G}{groen:GT}{rood:G}{groen:GATTCTT}{rood:C}{groen:ATCCCA}{rood:A}{groen:AT}{grijs:AAAGTG}{groen:GTTTCTC}  41852
```

*Legenda:* {groen:groen} met | = gelijk, {rood:rood} met een spatie = verschillende base, {grijs:grijs} met streepjes = gap. De klassieke forward primer CCCTGGGCTCTGTAAAGAATAGTG (zie hieronder) ligt in dit stuk en is in X en Y volledig gelijk.

Het gat ligt na querypositie 3506 van AMELX. Op AMELY zijn dat de posities 41840 tot en met 41845. AMELY heeft daar 6 nucleotiden extra: {grijs:AAAGTG}.

#### Uitwerking: twee geschikte gebieden

1.  **Rond AMELX-positie 3507, verschil 6 bp.** Dit is het klassieke forensische doelgebied. De primers {blauw:CCCTGGGCTCTGTAAAGAATAGTG} (forward) en {paars:ATCAGAGCTTAAACTGGGAAGCTG} (reverse) geven {groot:{groen:106 bp}} voor X en {groot:{groen:112 bp}} voor Y. Nagerekend op beide FASTA-bestanden.

2.  **Rond AMELX-positie 3708, verschil 4 bp.** AMELY heeft hier {grijs:CTGA} extra. Het verschil is kleiner en vraagt capillaire elektroforese.

```kleur
AMELX  3693  {groen:GGCAAAAAGT}{rood:A}{groen:AACT}{grijs:----}{groen:CTGACCAGCTTGGTTCTA}{rood:A}{groen:CCCA}{rood:G}{groen:C}{rood:TA}{groen:GTAAAATGTAA}{rood:G}{groen:GA}  3748
             |||||||||| ||||    |||||||||||||||||| |||| |  ||||||||||| ||
AMELY  42033 {groen:GGCAAAAAGT}{rood:C}{groen:AACT}{grijs:CTGA}{groen:CTGACCAGCTTGGTTCTA}{rood:T}{groen:CCCA}{rood:T}{groen:C}{rood:CG}{groen:GTAAAATGTAA}{rood:A}{groen:GA}  42092
```

*Legenda:* zelfde kleuren als hierboven. Let op het verschil links van het gat (A tegenover C): een primer die hier precies op het gat eindigt, past niet perfect op beide.

**Motivatie.** Een lengteverschil is beter dan een los basenverschil. Eén primerpaar geeft dan altijd een X-product, dat meteen laat zien dat de PCR gelukt is. Een test die alleen Y aantoont, heeft die interne controle niet: geen Y-product kan dan ook betekenen dat de PCR mislukte.

**Intron 1 of intron 3?** Brightspace noemt beide. In NM_001142.2 ligt de deletie na exon 3, dus in intron 3. Oudere forensische artikelen noemen hetzelfde gebied [intron 1](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf), omdat ze een andere exonnummering gebruiken. Vermeld bij je antwoord welk transcript je gebruikt.

#### Veelgemaakte fouten

- Megablast laten staan. Megablast is voor bijna identieke sequenties en geeft hier minder en kortere hits.
- Query en subject omdraaien en daarna de posities door elkaar halen. De posities in de regel Query horen bij AMELX, die in de regel Sbjct bij AMELY.
- Een gebied kiezen met een verschil van één base. Dat lukt alleen met sequencing of een SNP-test, niet met een lengteverschil op gel.
- Primers kiezen die over het gat heen liggen; die passen dan maar op één van de twee.

### Opdracht 11.5: PCR op AMELX en AMELY

**Vragen:** hoe groot is het PCR-product, en waarom tel je er 1 bij op?

Primers: forward 5'-{blauw:GTCTCTYYTAATGTKAACAATTGCAT}-3' en reverse 5'-{paars:CCAACCATCAGAGCTTAAACTG}-3'. Y betekent C of T, K betekent G of T.

> [!NUT]
> Voordat je een PCR inzet, voorspel je de productgrootte. Dan weet je bij welke lengte je het bandje of de piek moet zoeken, en of X en Y op jouw scheidingsmethode uit elkaar te halen zijn. In het forensisch lab is dat het verschil tussen agarosegel (verschil van 6 bp niet te zien) en capillaire elektroforese (verschil van 1 bp wel te zien).

#### Stappenplan

1.  Open Nucleotide BLAST en vink **Align two or more sequences** aan (zoals in 11.4).

2.  Upload AMELX.fasta als Query en plak de forward primer bij Subject.

3.  Kies **Somewhat similar sequences (blastn)**. Megablast vindt zulke korte sequenties niet.

4.  Klik op **BLAST**, open **Alignments** en noteer begin en eind op de query (ring 1 in de afbeelding).

5.  Herhaal dit met de reverse primer. Bij **Strand** staat dan **Plus/Minus** (ring 2), omdat deze primer op de tegenstreng bindt.
    ![Schematische weergave van twee BLAST-alignments met de echte uitvoer: ring 1 om de forward primer op AMELX-positie 3253 tot 3278 (Plus/Plus), ring 2 om Plus/Minus van de reverse primer op 3573 tot 3552](img/bioinformatica/11-5-stap-1.webp =1362x921)

6.  Zet de vier posities op een rij en bereken: hoogste positie min laagste positie plus 1.
    ![Schema van het PCR-product op AMELX: forward primer bij 3253, reverse primer bij 3573, product 3573 min 3253 plus 1 is 321 bp](img/bioinformatica/11-5-figuur.webp =1362x395)

7.  Herhaal alles met AMELY.fasta.

#### Uitwerking

| Gen   | Forward         | Reverse         | Berekening        | Product |
|-------|-----------------|-----------------|-------------------|---------|
| AMELX | 3253 tot 3278   | 3573 tot 3552   | 3573 − 3253 + 1   | {groot:{groen:321 bp}} |
| AMELY | 41586 tot 41611 | 41912 tot 41891 | 41912 − 41586 + 1 | {groot:{groen:327 bp}} |

Gecontroleerd met BLAST+ 2.12 (blastn, task blastn) op de FASTA-bestanden van het genbereik, 16 december 2026.

**Waarom plus 1.** Beide eindposities horen bij het product. Van positie 3 tot en met 5 zijn drie posities (3, 4, 5), terwijl 5 − 3 = 2.

**De forward primer tegen AMELX:**

```kleur
AMELX   3253  {groen:GTCTC}{rood:C}{oranje:TT}{groen:TAATGT}{oranje:G}{groen:AACAATTGCAT}  3278
              |||||   |||||| |||||||||||
primer  1     {groen:GTCTC}{rood:T}{oranje:YY}{groen:TAATGT}{oranje:K}{groen:AACAATTGCAT}  26
```

**De forward primer tegen AMELY:**

```kleur
AMELY   41586 {groen:GTCTCT}{oranje:CT}{groen:TAATGT}{oranje:T}{groen:AACAATTGCAT}  41611
              ||||||  |||||| |||||||||||
primer  1     {groen:GTCTCT}{oranje:YY}{groen:TAATGT}{oranje:K}{groen:AACAATTGCAT}  26
```

*Legenda:* {groen:groen} met | = gelijk, {oranje:oranje} = degeneratieve base die wel past (Y = C of T, K = G of T) maar door BLAST als mismatch geteld wordt, {rood:rood} = echte mismatch.

- **Identiteit van de forward primer:** BLAST toont 22/26 (85%) op AMELX en 23/26 op AMELY, omdat Y en K niet als match tellen. Feitelijk is er met AMELX één echte mismatch (C tegenover T op positie 6) en met AMELY geen.
- **XX-monster:** één product van 321 bp.
- **XY-monster:** twee producten, 321 en 327 bp. Op een gewone agarosegel vallen die samen; gebruik capillaire elektroforese.
![Links een agarosegel waarop XX en XY allebei één band geven, rechts een capillair elektroferogram waarin het XY-monster twee pieken geeft bij 321 en 327 bp.](img/figuren/dna-les11-amelogenine-test.svg =642x328)
*Waarom de amelogenine-test capillaire elektroforese nodig heeft: 6 bp verschil valt op een gel weg. Eigen figuur.*

- **Beperking:** door een deletie van AMELY kan het Y-product ontbreken bij een man ("AMELY-dropout"). Bevestig daarom met Y-STR's ([STRBase, NIST](https://strbase-archive.nist.gov/Amelogenin.htm)).

> [!TIP] blastn-short kapt af
> Plak je de primer als Query en het gen als Subject, dan kiest BLAST soms automatisch blastn-short. Die stopt de alignment bij de eerste mismatches: je krijgt dan 3261 tot 3278 (17/18) in plaats van 3253 tot 3278. Zet het gen als Query en de primer als Subject, en kies zelf Somewhat similar sequences.

#### Veelgemaakte fouten

- De +1 vergeten: 3573 − 3253 = 320 is één te weinig.
- Bij de reverse primer begin en eind omdraaien. Neem gewoon het hoogste en het laagste getal van de vier.
- De klassieke primers uit 11.4 (106 en 112 bp) verwarren met de primers van deze opdracht (321 en 327 bp).
- Posities van het volledige NG-record gebruiken; dan krijg je 8254 in plaats van 3253.

### Opdracht 11.6: Verwerkingsvragen

> [!NUT]
> Deze begrippen komen terug in elk volgend practicum en in de eindopdracht. Vraag 9 is precies wat een forensisch lab doet bij een onbekend biologisch spoor: is het menselijk, en zo niet, van welke soort? Bij stroperij- en dierenmishandelingszaken wordt dit routinematig gedaan met BLAST op cytochroom b of COI ([Dalton en Kotze 2011](https://pubmed.ncbi.nlm.nih.gov/21277124/)).

#### Stappenplan voor alle vragen

1.  Beantwoord elke vraag eerst zonder slides.
2.  Controleer met de slides van les 11 en vul aan.
3.  Geef bij elk begrip een definitie en een voorbeeld.
4.  Lever in via de map LU1 Les 11 opdracht, vóór de volgende les.
5.  Bereid een mondelinge toelichting voor; de vragen worden klassikaal besproken.

#### Uitwerking

**1. Welke organisatie beheert NCBI en waar komt de financiering vandaan?** NCBI is een afdeling van de National Library of Medicine, onderdeel van de National Institutes of Health. Het is in 1988 door het Amerikaanse Congres opgericht en wordt betaald door de Amerikaanse federale overheid.

**2. Noem drie voorbeelden van wat NCBI opslaat.** DNA- en RNA-sequenties (GenBank, RefSeq), eiwitsequenties (Protein) en wetenschappelijke literatuur (PubMed). Ook goed: varianten (dbSNP, ClinVar) en genexpressie (GEO).

**3. Wat is het centrale dogma?** Genetische informatie stroomt van DNA via RNA naar eiwit. Transcriptie maakt RNA van DNA, translatie maakt eiwit van mRNA. Replicatie kopieert DNA. Reverse transcriptie, van RNA naar DNA, is een bekende aanvulling.

**4. Wat zijn verschillen tussen RefSeq en GenBank?** GenBank is een archief met veel records per gen, eigendom van de inzenders. RefSeq is niet-redundant, wordt door NCBI gecureerd en continu bijgewerkt. Gebruik RefSeq als referentie en GenBank voor variatie.

**5. Wat delen homologe sequenties?** Een gemeenschappelijke evolutionaire voorouder. Overeenkomst is daarvoor het bewijs, niet de definitie. Sequenties kunnen ook op elkaar lijken door toeval of convergente evolutie.

**6. Waarom moet je eerst aligneren?** Inserties en deleties verschuiven alle posities erna. Zonder alignment vergelijk je posities die niet bij elkaar horen en tel je veel te veel mutaties. Voorbeeld: zonder de gap van 6 in 11.4 zou alles na positie 3506 er als mismatch uitzien.

**7. Welke homologie hebben menselijke geurreceptorgenen?** Het zijn paralogen. Ze ontstaan door genduplicatie, waarna de kopieën uiteenlopen en andere geurstoffen kunnen herkennen.

**8. Welke homologie hebben TP53 van mens en chimpansee?** Het zijn orthologen. De twee genen zijn gescheiden door soortvorming.

**9. Hoe bepaal je herkomst en gen van een onbekende DNA-sequentie?**

1.  Voer blastn uit tegen de nucleotidedatabase (core_nt of nt).
2.  Sorteer op E-value en kijk naar query cover en percentage identiteit.
3.  Geen goede hit? Gebruik blastx: eiwit blijft over grotere evolutionaire afstand herkenbaar.
4.  Open het record van de beste hit en lees organisme en gen.
5.  Controleer of meerdere goede hits hetzelfde gen en organisme aanwijzen.
6.  Bij een lage identiteit is je organisme waarschijnlijk niet aanwezig in de database. Noem dan de dichtstbijzijnde verwant, niet de soort.

#### Veelgemaakte fouten

- Homoloog en "lijkt op" als hetzelfde behandelen. Homologie is ja of nee; percentage overeenkomst is een getal.
- Bij vraag 9 alleen naar het percentage identiteit kijken. Een korte hit van 100% kan toeval zijn (zie opdracht 12.12).

### Inleverlijst les 11

- Beide FASTA-bestanden bewaard, met de kopregel gecontroleerd
- Screenshots van genpagina, exonen, Graphic Summary, Dot Plot en alignment
- Twee gekozen PCR-gebieden met motivatie
- Berekening van beide PCR-producten
- Antwoorden op de 9 verwerkingsvragen

### Bronnen bij Les 11

- Slides Les_11_databases, Avans, LU1 les 11
- Brightspace: [Week 6 - Les 11 Databases](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233470) en de verwerkende opdracht les 11 (via die pagina), geraadpleegd 16 december 2026
- NCBI Gene [AMELX](https://www.ncbi.nlm.nih.gov/gene/265) en [AMELY](https://www.ncbi.nlm.nih.gov/gene/266); NCBI Nucleotide [NM_001142.2](https://www.ncbi.nlm.nih.gov/nuccore/NM_001142.2), [NM_182680.1](https://www.ncbi.nlm.nih.gov/nuccore/NM_182680.1), [NM_182681.1](https://www.ncbi.nlm.nih.gov/nuccore/NM_182681.1), [NG_012040.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_012040.2) (AMELX) en [NG_008011.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_008011.2) (AMELY), geraadpleegd 16 december 2026
- Aantallen in 11.1: NCBI [E-utilities](https://www.ncbi.nlm.nih.gov/books/NBK25501/) (esearch en esummary op Gene), 16 december 2026
- BLAST: [NCBI BLAST](https://blast.ncbi.nlm.nih.gov/) en BLAST+ 2.12 (lokaal, blastn met task blastn en blastn-short) voor de posities, gaps en scores in 11.4 en 11.5
- NCBI: [missie en organisatie](https://ncbi.nlm.nih.gov/home/about/mission/); Ensembl: [archief release 116](https://jun2026.archive.ensembl.org/)
- Amelogenine: [Sullivan et al. 1993, BioTechniques](https://pubmed.ncbi.nlm.nih.gov/8251166/), [Mannucci et al. 1994, Int J Legal Med](https://pubmed.ncbi.nlm.nih.gov/8038111/), [Mannucci et al. (ISFG)](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf), [NIST STRBase](https://strbase-archive.nist.gov/Amelogenin.htm) en [Genetic Markers for Sex Identification](https://bahan-ajar.esaunggul.ac.id/ibk582/wp-content/uploads/sites/1689/2020/01/14.-Genetic-marker-for-sex-identification-in-forensi-dna-analysis.pdf)
- Soortidentificatie: [Dalton en Kotze 2011, Forensic Sci Int](https://pubmed.ncbi.nlm.nih.gov/21277124/)

## Les 12 – BLAST: de details

### Waar de les over gaat

Je leert een BLAST-resultaat beoordelen met E-value, bit-score en identiteit, en je leert wanneer je een lokale, globale of multiple alignment gebruikt.

Op Brightspace staan sinds 18 december drie oefenquizzen (opdracht 12.1 tot en met 12.3) en een practicum over de von Willebrand-factor (VWF): BLASTn, twee keer BLASTp en een multiple sequence alignment (opdracht 12.4 tot en met 12.7). Opdracht 12.8 tot en met 12.15 zijn zelf gemaakte oefenopdrachten die de berekeningen en leerdoelen uit de slides volgen.

> [!NUT] Waarom deze les
> Een BLAST-hit is pas bewijs als je kunt uitleggen waarom hij niet op toeval berust. Bij soortidentificatie van een spoor, bij het controleren van primers en bij het zoeken naar homologen moet je in je rapport de E-value, de dekking en de identiteit noemen én interpreteren. Les 12 leert je die getallen lezen.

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

### Opdracht 12.1: Kansen, machten en de E-value (quiz)

**Vragen:** de Brightspace-quiz *Exercises for E value and score* (12 vragen). Hoe groot is de kans op een base of een basenpaar, hoe reken je met machten van 2, 4 en 10, en waar staat de E-value in een BLAST-uitslag?

> [!NUT]
> De E-value is een kansberekening: hoe vaak verwacht je deze treffer door puur toeval? Wie de kans op één base en op een korte reeks kan uitrekenen, snapt waarom een korte primer overal bindt en waarom een lange query een betrouwbaardere hit geeft.

De quiz gebruikt een stukje BLAST-uitslag (BLASTp met een chymosine-achtig eiwit als query):

| Nr | Hit                                              | Score (bits) | E-value |
|----|--------------------------------------------------|--------------|---------|
| 1  | prochymosin [*Bubalus bubalis*] (AAF27315.1)      | 41,6         | 0,008   |
| 2  | chymosin [*Camelus dromedarius*] (CAC19554.1)     | 40,4         | 0,017   |
| 3  | prochymosin [synthetic construct] (AAW72828.1)    | 40,4         | 0,017   |
| 4  | PREDICTED: similar to prochymosin (XP_547233.1)   | 36,6         | 0,25    |
| 5  | LOC496913 protein [*Xenopus tropicalis*]          | 36,2         | 0,33    |
| 6  | Pepsin A precursor, kip (P00793)                  | 35,8         | 0,43    |

#### Stappenplan

1.  Open in Brightspace *Week 6 – less 12 Blast and alignments* en start de quiz *Exercises for E value and score*. Je mag hem zo vaak maken als je wilt.
2.  Kansvragen: een DNA-positie heeft vier mogelijke basen, dus de kans op één bepaalde base is 1/4. Voor een reeks van *n* basen vermenigvuldig je: (1/4)^n.
3.  Verwacht aantal in een sequentie: kans × aantal startposities (lengte − n + 1).
4.  Machten: zoek x in 10^x, 4^x of 2^x door te tellen hoe vaak je het grondtal met zichzelf vermenigvuldigt.
5.  BLAST-tabel: de laatste kolom is de E-value, de kolom ervoor de bit-score. Hoe kleiner de E-value, hoe beter.

#### Uitwerking

| Vraag | Antwoord | Waarom |
|-------|----------|--------|
| 1. Kans op A | {groen:25%} | 1 van de 4 basen |
| 2. 10^x = 10.000 | {groen:4} | 10 × 10 × 10 × 10 |
| 3. Formule E-value | {groen:E = A × B / 2^S} | A = databaselengte, B = querylengte, S = bit-score. Voor een exacte DNA-match zonder score: E ≈ A × (1/4)^B |
| 4. 4^x = 256 | {groen:4} | 4 × 4 × 4 × 4 |
| 5. 4^x = 16 | {groen:2} | 4 × 4 |
| 6. 2^x = 256 | {groen:8} | 2^8 = 256 |
| 7. Waar staat de E-value? | {groen:laatste kolom} | de kolom ervoor is de bit-score |
| 8. Minst significante hit | {groen:nr 6} | hoogste E-value (0,43) |
| 9. AT in 100 basen | {groen:ongeveer 6 keer} | (1/4)² × 99 = 99/16 ≈ 6,2 |
| 10. 2^x = 8 | {groen:3} | 2 × 2 × 2 |
| 11. A in 100 basen | {groen:25 keer} | 100 × 1/4 |
| 12. "Hoe … de E-value, hoe significanter de hit" | {groen:lager} | E is het verwachte aantal toevalstreffers |

#### Veelgemaakte fouten

- Bij vraag 9 met (1/4) × 2 rekenen in plaats van (1/4)². Twee posities moeten allebei kloppen, dus vermenigvuldigen.
- Bit-score en E-value door elkaar halen. Een hoge bit-score is goed, een hoge E-value is slecht.

### Opdracht 12.2: Bit-score tegenover E-value (quiz)

**Vragen:** de Brightspace-quiz *Exercises for E value and score – continued* (8 vragen) over dezelfde BLAST-tabel als in 12.1. Hoe hangen bit-score, E-value en alignmentlengte samen?

> [!NUT]
> In een rapport kies je de beste hit niet op naam maar op score. Bit-score en E-value vertellen hetzelfde verhaal van twee kanten: hoe hoger de score, hoe kleiner de kans dat de match toeval is.

#### Stappenplan

1.  Start de quiz *Exercises for E value and score – continued* in Brightspace.
2.  Zoek in de tabel van 12.1 per hit de bit-score (voorlaatste kolom) en de E-value (laatste kolom).
3.  Schat de alignmentlengte met de vuistregel uit de theorie: bit-score ≈ 2 × het aantal gealigneerde posities.
4.  Onthoud de richting: hogere bit-score betekent lagere E-value en een significantere hit.

#### Uitwerking

| Vraag | Antwoord | Waarom |
|-------|----------|--------|
| 1. Hoe lang is de overeenkomst bij hit 1? | {groen:ongeveer 20 residuen} | 41,6 bits / 2 ≈ 20 |
| 2. "Hoe … de bit-score, hoe significanter de hit" | {groen:hoger} | |
| 3. Minst significante score | {groen:nr 6} | laagste bit-score (35,8) |
| 4. Waar staat de bit-score? | {groen:voorlaatste kolom} | de laatste is de E-value |
| 5. Langste overeenkomst | {groen:nr 1} | hoogste bit-score |
| 6. Kortste overeenkomst | {groen:nr 6} | laagste bit-score |
| 7. Meest significante score | {groen:nr 1} | hoogste bit-score, laagste E-value |
| 8. "Hoe groter de bit-score, hoe … de E-value" | {groen:kleiner} | E = m × n / 2^S daalt als S stijgt |

Let op: alle zes hits zijn zwak. Een E-value van 0,008 betekent dat je bij één op de 125 zoekopdrachten zo'n treffer door toeval krijgt. Voor een betrouwbare homoloog zoek je E < 0,001.

#### Veelgemaakte fouten

- Denken dat hit 2 en 3 verschillen omdat ze verschillende namen hebben. Ze hebben dezelfde score en E-value; even goed dus.
- De vuistregel "2 × lengte" gebruiken voor de hele query in plaats van voor het gealigneerde stuk.

### Opdracht 12.3: BLASTp van insuline, mens tegen hond (quiz)

**Vragen:** de Brightspace-quiz *Exercise BLASTP* (7 open vragen). Aligneer insuline van mens en hond met BLASTp en verklaar Positives, de kleurlijn, de E-value, de methode, de identiteit en gaps, de verschillende aminozuren en de bit-score.

> [!NUT]
> Insuline van dier en mens lijken sterk op elkaar; daarom konden diabetespatiënten vroeger insuline van varken en rund gebruiken. Met een BLASTp zie je precies waar de verschillen liggen en of ze in het werkzame hormoon zitten of in stukken die eraf worden geknipt.

#### Stappenplan

1.  Open [Protein BLAST](https://blast.ncbi.nlm.nih.gov/Blast.cgi?PAGE=Proteins) en vink **Align two or more sequences** aan.
2.  Vul bij Query **NP_000198.1** in (insuline van de mens) en bij Subject **NP_001123565.1** (insuline van de hond).
3.  Klik op **BLAST**. Lees bovenaan de **Graphic Summary**, daarna het tabblad **Alignments**.
4.  Noteer Score (bits), Expect, Method, Identities, Positives en Gaps.
5.  Klik boven de alignment op **Graphics**: niet-identieke aminozuren worden rood. Noteer ze met positie.

#### Uitwerking

Eigen BLASTp via NCBI (blast2seq, BLOSUM62), 18 december 2026:

| Score | Expect | Method | Identities | Positives | Gaps |
|-------|--------|--------|------------|-----------|------|
| 170 bits | 2e-61 | Compositional matrix adjust | 97/110 (88%) | 98/110 (89%) | 0/110 (0%) |

1.  **Positives.** Het percentage posities met een positieve score in de BLOSUM62-matrix: identieke plus chemisch vergelijkbare aminozuren. De "98%" in de vraag komt uit de VWF-vergelijking van opdracht 12.5 (mens tegen stompneusaap); bij insuline van mens tegen hond is het {groen:89%}. Het verschil met Identities (88%) is één vergelijkbare vervanging: S85A, in de alignment gemarkeerd met een +.
2.  **De roze/paarse lijn.** In de Graphic Summary geeft de kleur de alignmentscore: zwart < 40, blauw 40–50, groen 50–80, {paars:roze/paars 80–200}, rood ≥ 200 bits. Deze hit valt met 170 bits in de klasse 80 tot 200.
3.  **E-value.** {groen:2e-61}: ver onder 0,001, dus deze overeenkomst is geen toeval. Uitstekend.
4.  **Methode.** *Compositional matrix adjust*: BLASTp past de BLOSUM62-scores aan de aminozuursamenstelling van beide eiwitten aan, zodat eiwitten met een scheve samenstelling niet ten onrechte hoog scoren. BLASTn kent dit niet: DNA-BLAST werkt met vaste scores voor match en mismatch.
5.  **Identiteit en gaps.** {groen:88%} identiek (97 van 110), {groen:0 gaps}. Beide preproinsulines zijn 110 aminozuren.
6.  **Verschillen.** Dertien posities: G18A, D20A, A22T, A23R (signaalpeptide), {rood:T54A} (B-keten), A58V, G64R, Q65D, G69A, G71A, A74E, S76G, S85A (C-peptide). De A-keten (90 tot 110) is identiek. In het werkzame hormoon verschilt alleen B30, positie 54 van het voorloper-eiwit: threonine bij de mens, alanine bij de hond. Signaalpeptide en C-peptide worden eraf geknipt.
7.  **Bit-score.** {groen:170 bits}: goed. Een volledig identieke match van 110 aminozuren geeft ongeveer 2 × 110 = 220 bits; 170 past bij een lange, sterk overeenkomende alignment.

#### Veelgemaakte fouten

- Positives en Identities verwisselen. Positives is altijd minstens zo hoog.
- Alle dertien verschillen als verschil in het hormoon tellen. Twaalf liggen in stukken die bij het rijpen worden verwijderd.
- De kleur van de lijn lezen als soort of streng. De kleur zegt alleen iets over de score.

### Opdracht 12.4: BLASTn van VWF tegen alle DNA

**Vragen:** komt de von Willebrand-factor (VWF) ook bij andere organismen voor, en hoe lees je de uitslag van een BLASTn tegen de hele nucleotidedatabase?

> [!NUT]
> VWF laat bloedplaatjes aan een beschadigde vaatwand hechten; een fout in het gen geeft de ziekte van von Willebrand, de meest voorkomende erfelijke bloedingsstoornis. Met één BLASTn tegen alle DNA zie je in welke soorten het gen voorkomt. Dezelfde zoekactie gebruik je bij een onbekend spoor: welk organisme en welk gen is dit?

#### Stappenplan

1.  Download het mRNA van VWF (NM_000552.5) hieronder, of kopieer het van de Brightspace-pagina *Search in a DNA database by BLAST*.
2.  Open BLAST en klik op **Nucleotide BLAST**. Plak de sequentie of upload het bestand.
3.  Kies bij **Database** de standaardnucleotidedatabase. Brightspace noemt *Nucleotide collection (nr/nt)*; op de huidige site staat standaard *Core nucleotide database (core_nt)*. Beide zijn goed.
4.  Kies bij **Program Selection** de optie **Somewhat similar sequences (blastn)** en klik op **BLAST**.
5.  Bekijk de drie delen van de uitslag: Graphic Summary, Descriptions en Alignments. Klap ze in en uit door op de titel te klikken.
6.  Lees in Descriptions per hit: Description, Max score, Total score, Query cover, E value, Per. Ident en Accession.

#### Uitwerking

Eigen BLASTn via NCBI (core_nt, *Somewhat similar sequences*), 18 december 2026. De bovenste hits:

| Hit | Soort | Max score (bits) | E-value | Ident. |
|-----|-------|------------------|---------|--------|
| NM_000552.5 | mens (de query zelf) | 15925 | 0,0 | 100% |
| XM_003820327.5 | bonobo (*Pan paniscus*) | 15586 | 0,0 | 99% |
| XM_001160508.8 | chimpansee (*Pan troglodytes*) | 15568 | 0,0 | 99% |
| XM_031016658.2 | gorilla | 15469 | 0,0 | 99% |
| NM_001246277.1 | Sumatraanse orang-oetan (*Pongo abelii*) | 15129 | 0,0 | 98% |
| XM_017883319.1 | zwarte stompneusaap (*Rhinopithecus bieti*) | 14382 | 0,0 | 96% |
| XM_032254537.1 | bruine kapucijnaap (*Sapajus apella*) | 13587 | 0,0 | 94% |
| XM_079142379.1 | rode eekhoorn (*Sciurus vulgaris*) | 11119 | 0,0 | 88% |
| XM_070269189.1 | paard (*Equus caballus*) | 10770 | 0,0 | 87% |

- **Komt VWF ook bij andere organismen voor?** {groen:Ja.} Alle 100 getoonde hits zijn VWF, allemaal met E-value 0,0. Eerst mensapen (98 tot 99%), dan apen van de Oude Wereld (96%), apen van de Nieuwe Wereld (93 tot 94%) en daarna andere zoogdieren zoals eekhoorn, paard, katachtigen en vleermuizen (87 tot 88%).
- **Meer menselijke hits.** Naast de query staan nog andere menselijke records bovenaan: een tweede transcript (NM_001445507.1), een oud mRNA-record (X04385.1) en kloonconstructen. Die zijn 100% identiek maar korter, dus met een lagere score.
- **PREDICTED.** Records die met XM_ beginnen zijn door software voorspeld uit een genoom, niet in het lab gecontroleerd. NM_ is gecontroleerd (RefSeq).
- **Volgorde.** De lijst is gesorteerd op score. Omdat alle E-values 0,0 zijn, onderscheid je de hits op Max score en identiteit.

#### Veelgemaakte fouten

- Alleen naar de bovenste hit kijken. Die is vaak het eigen record; de vraag gaat juist over de andere soorten.
- Max score en Total score als hetzelfde zien. Ze verschillen zodra één hit meerdere losse alignments heeft.

### Opdracht 12.5: BLASTp van VWF, mens tegen stompneusaap

**Vragen:** is VWF van de mens gelijk aan VWF van de zwarte stompneusaap (*Rhinopithecus bieti*)? Waarom gebruik je hier BLASTp, en welke matrix staat standaard aan?

> [!NUT]
> Bij een verwante soort zoek je de verschillen tussen twee eiwitten, niet alleen of ze lijken. Dat is dezelfde vraag als bij een variant in een patiënt: welke aminozuren zijn anders, en waar?

#### Stappenplan

1.  Download de FASTA-bestanden van VWF van mens en stompneusaap hieronder (Ensembl ENSP00000261405 en ENSRBIP00000027817).
2.  Open **Protein BLAST** en vink **Align two or more sequences** aan.
3.  Zet VWF van de mens bij Query en VWF van de stompneusaap bij Subject.
4.  Klik op **Algorithm parameters** en controleer dat **Matrix** op **BLOSUM62** staat. Laat de rest standaard.
5.  Klik op **BLAST** en noteer Score, Expect, Identities, Positives en Gaps.

#### Uitwerking

Eigen BLASTp via NCBI (blast2seq, BLOSUM62), 18 december 2026:

| Score | Expect | Identities | Positives | Gaps |
|-------|--------|------------|-----------|------|
| 5596 bits | 0,0 | 2704/2813 (96%) | 2750/2813 (98%) | 0/2813 (0%) |

- **Waarom BLASTp.** Je vergelijkt eiwitten, dus aminozuren. Eiwit is beter geconserveerd dan DNA: door de gedegenereerde code geeft lang niet elke DNA-mutatie een ander aminozuur. En met 20 letters zegt één overeenkomende positie meer dan met 4.
- **Conclusie.** Bijna gelijk maar niet identiek: {groen:109 van de 2813 aminozuren verschillen}. Van die 109 zijn er 46 chemisch vergelijkbaar (Positives 98% tegenover Identities 96%). Geen gaps: beide eiwitten zijn even lang.
- **Waar de verschillen liggen.** 2 in het signaalpeptide (1 tot 22), 28 in het propeptide (23 tot 763) en 79 in het rijpe VWF (764 tot 2813). De eerste zijn L13V, I16V, T32M en V43I.
- **E-value 0,0.** Kleiner dan de computer kan weergeven: deze overeenkomst is zeker geen toeval.
- **Bit-score.** 5596 is bijna precies 2 × 2813 = 5626: de vuistregel "bit-score ≈ 2 × alignmentlengte" klopt hier mooi.

Dit is ook de "positive 98%" uit de BLASTP-quiz (opdracht 12.3).

#### Veelgemaakte fouten

- BLASTn gebruiken op eiwitsequenties, of BLASTp op DNA. Kijk eerst of je letters ACGT zijn of twintig aminozuren.
- Identities 96% lezen als "4% van het gen is anders". Het gaat om aminozuren in de alignment, niet om het DNA.

### Opdracht 12.6: BLASTp van VWF tegen alle eiwitten

**Vragen:** in welke soorten komt een eiwit voor dat op VWF van de mens lijkt? Welke soorten staan het dichtst bij en welke het verst weg?

> [!NUT]
> Zo vind je orthologen voor een stamboom, zoals in de eindopdracht. Het principe is hetzelfde als bij soortidentificatie: de hits met de hoogste score en identiteit wijzen de nauwste verwanten aan.

#### Stappenplan

1.  Open **Protein BLAST** en plak VWF van de mens (of upload het bestand). Vink *Align two or more sequences* uit.
2.  Kies bij Database **Non-redundant protein sequences (nr)** en klik op **BLAST**. Dit duurt even: je eiwit wordt met miljoenen andere vergeleken.
3.  Controleer dat de eerste hit je eigen sequentie is (100% identiek).
4.  Scrol door de Descriptions: de identiteit daalt naar beneden toe. Klik op een accessienummer als de soortnaam niet duidelijk is (wat is *Pan paniscus*? Een bonobo).
5.  Kies de primaten uit de lijst op Brightspace en klik bovenaan op **Distance tree of results** om te zien welke soorten het verst van de mens staan.

#### Uitwerking

Brightspace laat je deze primaten uit de lijst kiezen. Hieronder per soort de identiteit met VWF van de mens: eigen berekening op de NCBI-eiwitten (globale alignment, BLOSUM62), 18 december 2026. Een BLASTp tegen *nr* geeft vrijwel dezelfde percentages.

| Soort | Nederlandse naam | Eiwit | Identiek | Verschillen |
|-------|------------------|-------|----------|-------------|
| *Pan paniscus* | bonobo | XP_003820375.3 | 99,1% | 26 |
| *Pan troglodytes* | chimpansee | XP_001160508.4 | 99,0% | 29 |
| *Gorilla gorilla gorilla* | westelijke laaglandgorilla | XP_030872518.2 | 98,7% | 37 |
| *Pongo pygmaeus* | Borneose orang-oetan | XP_054298701.1 | 98,0% | 56 |
| *Pongo abelii* | Sumatraanse orang-oetan | NP_001233206.1 | 98,0% | 57 |
| *Symphalangus syndactylus* | siamang | XP_055136942.2 | 97,7% | 64 |
| *Hylobates moloch* | zilvergibbon | XP_032015257.1 | 97,7% | 65 |
| *Nomascus leucogenys* | witwanggibbon | XP_030660340.2 | 97,7% | 65 |
| *Theropithecus gelada* | gelada | XP_025257537.2 | 96,4% | 101 |
| *Mandrillus leucophaeus* | dril | XP_011838322.1 | 96,3% | 104 |
| *Rhinopithecus bieti* | zwarte stompneusaap | XP_017738808.1 | 96,1% | 109 |
| *Macaca fascicularis* | Java-aap (isoform X1) | XP_005569944.3 | 96,0% | 114, waarvan 11 gap |
| *Papio anubis* | anubisbaviaan | XP_021777625.2 | 95,9% | 114 |

- **Volgorde.** Eerst de mensapen (98 tot 99%), dan de gibbons (bijna 98%), dan de apen van de Oude Wereld (rond 96%). Dat volgt de stamboom van de primaten: hoe langer geleden de splitsing, hoe meer verschillen.
- **Verst weg.** De anubisbaviaan heeft de meeste verschillen (114). Brightspace noemt baviaan en gelada als verste takken in de *Distance tree*. De gelada heeft hier 101 verschillen, iets minder dan de stompneusaap (109). Een distance tree rekent anders dan één percentage, dus kleine verschuivingen binnen de apen van de Oude Wereld zijn normaal.
- **Isoform X1 en X2.** Bij de Java-aap en de baviaan bestaan twee varianten. X1 is 11 aminozuren langer (2824), wat in de alignment een gap van 11 geeft. Brightspace vraagt bij de Java-aap alleen isoform X1.
- **Pan paniscus** is de bonobo, *Pan troglodytes* de chimpansee.
- **Homoloog?** {groen:Ja.} Alle soorten hebben een VWF van precies of bijna dezelfde lengte, met meer dan 95% identiteit en E-value 0,0. Dat zijn orthologen: hetzelfde gen in verschillende soorten.

#### Veelgemaakte fouten

- Een isoform of een "PREDICTED"-record als ander gen lezen. Kijk naar de soortnaam en de beschrijving.
- Een hoge identiteit gelijkstellen aan "dezelfde soort". 99% kan een andere mensaap zijn.

### Opdracht 12.7: Een multiple sequence alignment van VWF

**Vragen:** hoe vergelijk je VWF van meerdere soorten tegelijk, in NCBI en met Clustal Omega?

> [!NUT]
> Twee sequenties vergelijk je met een pairwise alignment; drie of meer met een multiple sequence alignment (MSA). Een MSA laat geconserveerde en variabele posities in één beeld zien en is het startpunt voor een stamboom.

#### Stappenplan: NCBI

1.  Klik in je BLASTp-uitslag van 12.6 bovenaan op **Multiple alignment** (MSA viewer).
2.  Bekijk eerst het bovenste deel: zie je gaps?
3.  Scrol naar beneden en zet de conservation-instelling op **Identity**. Afwijkende aminozuren vallen dan op.
4.  Zoek welke soorten de meeste verschillen met de mens hebben.

#### Stappenplan: Clustal Omega

1.  Zoek *Clustal Omega EBI* op (de link verandert soms) en open het in de EMBL-EBI Job Dispatcher.
2.  Kies **PROTEIN** en plak VWF van mens en stompneusaap, of upload het bestand met beide.
3.  Klik op **Submit**, wacht en klik op **View results** en daarna op **Alignments**.
4.  Zoek de posities zonder \* onder de kolom: daar verschillen de twee eiwitten.

#### Uitwerking

- **NCBI.** De primaten aligneren over de hele lengte zonder gap (behalve isoform X1, zie 12.6). Met *Identity* vallen de apen van de Oude Wereld op: de anubisbaviaan heeft de meeste afwijkende aminozuren (114), de gelada 101. Mensapen wijken maar op 26 tot 57 posities af.
- **Clustal Omega, mens tegen stompneusaap.** Dezelfde {groen:109 verschillen} als in 12.5, en geen gaps. Onder elke afwijkende kolom staat een : of . (vergelijkbaar) of niets (ongelijk) in plaats van een \*.
- **Pairwise of MSA.** Met twee sequenties is Clustal Omega een pairwise alignment. Pas vanaf drie sequenties spreek je van een MSA.

#### Veelgemaakte fouten

- Bij Clustal Omega DNA kiezen terwijl je eiwit plakt.
- Een MSA van ongelijke stukken maken (bijvoorbeeld één isoform met een extra exon). Dan ontstaan lange gaps die niets met evolutie te maken hebben.

### Opdracht 12.8: E-value met de hand berekenen

**Vraag:** hoe vaak verwacht je GTAC door toeval in een sequentie van 4.096 bp?

> [!NUT]
> GTAC is de herkenningsplaats van het restrictie-enzym RsaI. Met deze som voorspel je hoeveel knipplaatsen je in een stuk DNA kunt verwachten, en dus hoeveel fragmenten je op gel ziet bij een RFLP-analyse. Dezelfde som laat zien waarom een primer van 4 basen onbruikbaar is: hij past op tientallen plekken.

#### Stappenplan

1.  Tel de lengte van het motief.
2.  Bereken de kans op het motief: (1/4) tot de macht lengte. Elke positie heeft vier mogelijke basen.
3.  Bepaal het aantal startposities: lengte sequentie min lengte motief plus 1. Bij lange sequenties mag je de volledige lengte gebruiken.
4.  Vermenigvuldig kans en startposities.

#### Uitwerking

1.  Lengte is 4.
2.  Kans is (1/4)^4 = 1/256.
3.  Startposities: 4.096 − 4 + 1 = 4.093, afgerond 4.096.
4.  E = 4.096 / 256 = {groot:{groen:16}}.

Een hit op GTAC zegt dus niets: je verwacht er al 16 door toeval. Gaat het om dubbelstrengs DNA, dan zoek je op beide strengen; GTAC is palindroom (de complementaire streng leest ook GTAC), dus het blijft 16 plekken.

#### Veelgemaakte fouten

- 1/4 × 4 rekenen in plaats van (1/4)^4.
- Een kleine E-value als slecht zien. Hoe kleiner E, hoe minder waarschijnlijk toeval.

### Opdracht 12.9: Wat doet een langere query?

**Vraag:** bereken hetzelfde voor een primer van 16 nucleotiden.

> [!NUT]
> Dit is de reden dat PCR-primers meestal 18 tot 25 nucleotiden lang zijn. Een primer moet in het hele genoom maar op één plek passen. In een forensische multiplex met tientallen primers voorkomt dat extra pieken die je als allel zou kunnen aanzien.

#### Stappenplan

1.  Gebruik dezelfde methode als in 12.8, met lengte 16.
2.  Vermenigvuldig de kans met 4.096 startposities.
3.  Vergelijk de uitkomst met die van GTAC.
4.  Reken ook uit wat er gebeurt in een menselijk genoom (ongeveer 3,1 × 10^9 bp per streng).

#### Uitwerking

1.  Kans is (1/4)^16 = 1 / 4.294.967.296 = 2,33 × 10^-10.
2.  E = 2,33 × 10^-10 × 4.096 = {groot:{groen:9,54 × 10^-7}}.
3.  Van 4 naar 16 nucleotiden daalt E van 16 naar ongeveer één op een miljoen. Elke extra nucleotide maakt E vier keer zo klein.
4.  In een menselijk genoom: 2,33 × 10^-10 × 3,1 × 10^9 ≈ 0,72. Een primer van 16 nt kan in het hele genoom dus nog net door toeval een tweede plek vinden. Bij 20 nt is dat 0,72 / 4^4 ≈ 0,003.

#### Veelgemaakte fouten

- Denken dat 16 nt "dus 4 keer zo goed" is als 4 nt. Het effect is exponentieel: 4^12 ≈ 16,8 miljoen keer.

### Opdracht 12.10: Primer met degeneratieve basen

**Vraag:** wat is de kans op {blauw:GTCTCTYYTAATGTKAACAATTGCAT}?

> [!NUT]
> Degeneratieve primers gebruik je als de doelsequentie op een paar plekken verschilt, bijvoorbeeld tussen X en Y (zoals hier) of tussen diersoorten. Bij soortidentificatie met cytochroom b worden zulke "universele" primers gebruikt om één stuk DNA uit veel soorten te vermenigvuldigen. De prijs is een lagere specificiteit, en die reken je hier uit.

#### Stappenplan

1.  Tel de totale lengte.
2.  Tel de degeneratieve posities en hoeveel basen elk toestaat.
3.  Reken 1/4 voor een gewone positie en 2/4 = 1/2 voor Y of K.
4.  Vermenigvuldig alle kansen.
5.  Vermenigvuldig met de lengte van de doorzochte sequentie.

#### Uitwerking

1.  Lengte is 26.
2.  Er zijn 3 degeneratieve posities: {oranje:Y}, {oranje:Y} en {oranje:K}. Elk staat 2 basen toe.
3.  Kans is (1/4)^23 × (1/2)^3 = 1,42 × 10^-14 × 0,125 = 1,78 × 10^-15.
4.  In één streng van het menselijk genoom, ongeveer 3,1 miljard bp: E = 1,78 × 10^-15 × 3,1 × 10^9 ≈ {groot:{groen:5,5 × 10^-6}}.

De primer is dus ook in het hele genoom naar verwachting uniek. Hij is eigenlijk een mengsel van 2 × 2 × 2 = 8 verschillende primers.

> [!LET OP] Fout in de slides
> K staat voor **keto** (G of T). De slides noemen K een purine; dat klopt niet, de code voor purine is R (A of G). Y is pyrimidine (C of T). Zie de IUPAC-codes in de [NCBI-handleiding bij BLAST](https://blast.ncbi.nlm.nih.gov/doc/blast-help/).

#### Veelgemaakte fouten

- Y en K als 1/4 rekenen. Ze staan elk twee basen toe, dus 2/4.
- De degeneratieve posities niet aftrekken: het zijn 23 gewone en 3 degeneratieve posities, samen 26.

### Opdracht 12.11: E-value uit de bit-score

**Vraag:** je query is 100 nucleotiden, de database 10^12 nucleotiden. Wat is E bij bit-score 50 en bij 200?

> [!NUT]
> Bij een spoor dat je met BLAST identificeert, schrijf je de E-value in het rapport. Met deze som zie je waar het omslagpunt ligt: een bit-score van 50 kan in een grote database nog toeval zijn, een score van 200 niet. Zo onderbouw je dat een hit "significant" is.

#### Stappenplan

1.  Bereken m × n.
2.  Bereken 2 tot de macht bit-score.
3.  Deel de eerste uitkomst door de tweede.
4.  Vergelijk de bit-score met 2 × de querylengte.

#### Uitwerking

| Bit-score | Berekening    | E-value                         | Conclusie                              |
|-----------|---------------|---------------------------------|----------------------------------------|
| 50        | 10^14 / 2^50  | 10^14 / 1,13 × 10^15 = {groot:{rood:0,089}} | Niet overtuigend: bijna 1 op 10 kans op zo'n hit door toeval |
| 200       | 10^14 / 2^200 | 10^14 / 1,61 × 10^60 = {groot:{groen:6,2 × 10^-47}} | Sterke hit, precies 2 × de querylengte |

#### Veelgemaakte fouten

- 2^50 verwarren met 2 × 50.
- De databasegrootte vergeten. Dezelfde hit krijgt in een grotere database een hogere (slechtere) E-value.

### Opdracht 12.12: De beste hit kiezen

**Vraag:** welke hit kies je? De tabel is een verzonnen oefenvoorbeeld met een query van 500 nucleotiden.

| Hit | Max score | Total score | Query cover | E-value    | Per. Ident |
|-----|-----------|-------------|-------------|------------|------------|
| A   | 900       | 900         | 100%        | 0,0        | 99%        |
| B   | 300       | 300         | 100%        | 2 × 10^-76 | 78%        |
| C   | 90        | 270         | 30%         | 4 × 10^-13 | 97%        |
| D   | 40        | 40          | 5%          | 455        | 100%       |

> [!NUT]
> Dit is de beslissing die je neemt bij elk onbekend spoor: welke hit wijst het organisme of gen aan? Een verkeerde keuze, bijvoorbeeld op basis van alleen 100% identiteit, leidt tot een verkeerde soort in een rapport. De volgorde in het stappenplan voorkomt dat.

#### Stappenplan

1.  Verwijder hits met een hoge E-value.
2.  Vergelijk de query cover van de overgebleven hits.
3.  Vergelijk Max en Total score. Een verschil betekent losse segmenten.
4.  Kijk pas daarna naar het percentage identiteit.
5.  Controleer de alignment en het organisme.

#### Uitwerking

- **{groen:A} is de beste hit:** volledige dekking, hoogste score en 99% identiteit. Waarschijnlijk hetzelfde gen in dezelfde soort; de 1% verschil kan een SNP of een leesfout zijn.
- **B** is waarschijnlijk een homoloog, bijvoorbeeld hetzelfde gen in een andere soort. De E-value is zeer laag, dus geen toeval; de 78% identiteit wijst op verwantschap, niet op dezelfde sequentie.
- **C** bestaat uit losse stukken: Total (270) is drie keer Max (90). Denk aan een gedeeld domein of aan exonen in een genomische sequentie.
- **{rood:D} valt af** ondanks 100% identiteit. De match is maar 25 nt (5% van 500) en E = 455: je verwacht honderden van zulke hits door toeval.

#### Veelgemaakte fouten

- Sorteren op Per. Ident en de bovenste kiezen. Dan kies je D.
- Total score gebruiken zonder naar Max te kijken. Hit C lijkt dan beter dan hij is.

### Opdracht 12.13: BLASTp uitvoeren en lezen

**Vraag:** zoek homologen van menselijk bèta-globine (HBB) en beoordeel de resultaten.

> [!NUT]
> Paralogen die sterk lijken, zijn in het lab een valkuil. HBB en HBD zijn 93% identiek: een primer voor HBB-sequencing (bijvoorbeeld bij onderzoek naar sikkelcelziekte) moet zo gekozen zijn dat hij HBD niet meeneemt, anders lees je twee genen door elkaar. Met BLASTp zie je welke genen op jouw gen lijken; in de eindopdracht gebruik je dezelfde zoekactie om paralogen en orthologen te vinden.

#### Stappenplan

1.  Ga naar BLAST en klik op **Protein BLAST**.
    ![Schematische weergave van de BLAST-startpagina, rode ring om de tegel Protein BLAST](img/bioinformatica/12-6-stap-1.webp =1362x491)

2.  Plak bij **Enter Query Sequence** de NP-code **NP_000509.1** (menselijk bèta-globine) of de eiwitsequentie (ring 2).

3.  Kies bij **Database** de optie **Reference Select proteins (refseq_select)** of UniProtKB/Swiss-Prot (ring 3). Die zijn kleiner en beter gecontroleerd dan nr.

4.  Vul bij **Organism** een soort in als je paralogen binnen die soort zoekt, hier **Homo sapiens (taxid:9606)** (ring 4). Laat het leeg of kies andere soorten als je orthologen zoekt.
    ![Schematisch BLASTp-formulier: ring 2 om NP_000509.1 in het queryvak, ring 3 om de database refseq_select, ring 4 om Organism Homo sapiens](img/bioinformatica/12-6-stap-2.webp =1362x812)

5.  Open **Algorithm parameters** en controleer bij **Matrix** dat **BLOSUM62** staat (ring 5).

6.  Klik op **BLAST** (ring 6) en sorteer de resultaten op E-value.
    ![Schematische weergave van Algorithm parameters: ring 5 om Matrix BLOSUM62, ring 6 om de knop BLAST](img/bioinformatica/12-6-stap-3.webp =1362x800)

7.  Open **Alignments** en noteer per hit **Identities**, **Positives** en **Gaps** (ring 7).
    ![Schematische weergave van een blastp-alignment van HBB tegen HBA1 met de echte uitvoer: rode ring om Identities 63/145 (43%), Positives 88/145 (61%), Gaps 8/145](img/bioinformatica/12-6-stap-4.webp =1362x731)

8.  Bepaal per hit: ortholoog, paraloog of geen duidelijke homoloog.

#### Uitwerking met de globinefamilie

Eigen controle op 16 december 2026: blastp (BLOSUM62) voor de hits, EMBOSS Needle (globaal, gap open 10, extend 0,5) voor de identiteit over de hele lengte, met de RefSeq-eiwitten en hun CDS.

| Vergelijking met HBB | Identiteit eiwit | Identiteit CDS | blastp                             | Beoordeling                        |
|----------------------|------------------|----------------|------------------------------------|------------------------------------|
| HBD                  | 93,2%            | 93,0%          | Sterke hit                         | Paraloog, recente duplicatie       |
| HBE1                 | 75,5%            | 78,2%          | Sterke hit                         | Paraloog                           |
| HBG1                 | 72,8%            | 75,5%          | Sterke hit                         | Paraloog                           |
| HBA1                 | 43,6%            | 60,8%          | 63/145 identiek, 88/145 positief, bit-score 114 | Oude paraloog          |
| Hbb-bt (muis)        | 80,3%            | 83,1%          | Sterke hit (zonder organismefilter) | Ortholoog                         |
| MB (myoglobine)      | {rood:23,9%}     | 47,1%          | Geen significante hit (E = 13)     | Homoloog, maar onder de grens van BLAST |

**Redenering.**

- HBA1 ligt op eiwitniveau (43,6%) ruim boven de grens van 25%. Op DNA-niveau (60,8%) haalt het de grens van 70% niet. Dit laat zien waarom je verre verwanten met eiwit zoekt: door de degeneratie van de code verandert DNA sneller dan het eiwit.
- Positives (61%) is hoger dan Identities (43%): veel verschillen zijn vervangingen door een vergelijkbaar aminozuur.
- MB zit met 23,9% onder de vuistregel van 25%. Dat MB toch homoloog is, weet je uit de eiwitstructuur (dezelfde globinevouwing). Dit grensgebied heet de twilight zone: lage identiteit bewijst geen homologie, maar sluit haar ook niet uit.

> [!TIP] Paralogen en orthologen uit elkaar houden
> Zoek eerst met het organismefilter op je eigen soort: alle hits daar zijn paralogen. Zoek daarna zonder filter of met andere soorten: de beste hit per soort is meestal de ortholoog. Controleer dat in Ensembl (Deel 2 van de eindopdracht).

#### Veelgemaakte fouten

- De database nr kiezen. Je krijgt dan honderden bijna gelijke records van dezelfde genen.
- Identities en Positives omdraaien (de slides doen dat ook).
- Een hit met 100% identiteit over 20 aminozuren als homoloog zien. Kijk altijd naar de dekking.

### Opdracht 12.14: Lokale of globale alignment

**Vraag:** welke methode past bij welke situatie?

> [!NUT]
> In het forensisch lab gebruik je beide. Een mtDNA-sequentie van een haar vergelijk je globaal met de referentie (rCRS) om alle verschillen te noteren. Een korte read uit een gemengd spoor zoek je lokaal in een groot genoom. De verkeerde keuze geeft lange gaps aan de uiteinden of mist juist het stuk dat je zoekt.

#### Stappenplan

1.  Vraag je af of de sequenties over de hele lengte verwant zijn.
2.  Zo ja en zijn ze ongeveer even lang: gebruik globaal (Needleman-Wunsch), bijvoorbeeld EMBOSS Needle.
3.  Zo nee, of zoek je een deel in een groter geheel: gebruik lokaal (Smith-Waterman), bijvoorbeeld BLAST of EMBOSS Water.
4.  Controleer het resultaat op lange gaps aan de uiteinden.
    ![Schema: boven een globale alignment van HBB tegen HBD over de hele lengte, onder een lokale alignment van een primer van 26 nt in een gen van 7.349 bp](img/bioinformatica/12-7-figuur.webp =1362x470)

#### Uitwerking

| Situatie                            | Keuze   | Reden                                               |
|-------------------------------------|---------|-----------------------------------------------------|
| Primer zoeken in een gen            | Lokaal  | De primer is veel korter                            |
| HBB en HBD vergelijken              | Globaal | Beide 147 aminozuren en over de hele lengte verwant |
| mRNA tegen genomisch DNA            | Lokaal  | Alleen exonen passen, introns ontbreken             |
| Eén gedeeld domein in twee eiwitten | Lokaal  | Buiten het domein is er geen verwantschap           |
| mtDNA-controleregio tegen de rCRS   | Globaal | Zelfde gebied, alle verschillen tellen              |

#### Veelgemaakte fouten

- Een globale alignment gebruiken voor een primer: Needle plakt dan duizenden gaps rond de primer.
- Denken dat BLAST globaal werkt omdat het "de hele database" doorzoekt.

### Opdracht 12.15: Een multiple sequence alignment maken

**Vraag:** aligneer de globinefamilie en wijs geconserveerde en variabele posities aan.

> [!NUT]
> Een MSA is het startpunt voor primerontwerp over meerdere soorten of genen. Universele primers zet je op kolommen die overal gelijk zijn; soort- of genspecifieke primers op kolommen die alleen in jouw doel voorkomen. Hetzelfde principe zit achter de forensische soortidentificatie en achter tests die één paraloog moeten aantonen zonder de andere.

#### Stappenplan

1.  Verzamel de sequenties in één FASTA-bestand. Elke sequentie begint met > en een korte unieke naam zonder spaties, bijvoorbeeld >HBB_mens.

2.  Open de [EMBL-EBI Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/) en kies **Clustal Omega** (of MAFFT of MUSCLE).

3.  Kies bij **sequence type** de optie **PROTEIN** (ring 1). Plak de sequenties in het invoervak (ring 2) en klik op **Submit** (ring 3).
    ![Schematische weergave van Clustal Omega in de Job Dispatcher: ring 1 om PROTEIN, ring 2 om het invoervak met acht globinesequenties, ring 3 om Submit](img/bioinformatica/12-8-stap-1.webp =1362x909)

4.  Wacht tot de job klaar is. Klik op **Download Alignment File** (ring 4) en bewaar de alignment.

5.  Lees de symbolen onder de alignment: \* is volledig identiek, : sterk vergelijkbaar, . zwak vergelijkbaar. Zoek blokken met veel \* (geconserveerd) en gebieden met streepjes (ring 5: variabel).
    ![Schematische weergave van het resultaat van Clustal Omega: ring 4 om Download Alignment File, ring 5 om een gap van zes posities in HBA1](img/bioinformatica/12-8-stap-2.webp =1362x789)

#### Uitwerking: de globinefamilie

Eigen alignment met Clustal Omega 1.2.4, 8 eiwitten, 16 december 2026. Kolommen 1 tot 60:

```kleur
HBB_mens         MVHLTPEEKSAVTAL{groen:W}G{groen:K}VNV{grijs:--}DEV{groen:G}G{groen:E}A{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRF{groen:F}ES{groen:F}GDLSTPDAVMGN
HBD_mens         MVHLTPEEKTAVNAL{groen:W}G{groen:K}VNV{grijs:--}DAV{groen:G}G{groen:E}A{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRF{groen:F}ES{groen:F}GDLSSPDAVMGN
HBE1_mens        MVHFTAEEKAAVTSL{groen:W}S{groen:K}MNV{grijs:--}EEA{groen:G}G{groen:E}A{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRF{groen:F}DS{groen:F}GNLSSPSAILGN
HBG1_mens        MGHFTEEDKATITSL{groen:W}G{groen:K}VNV{grijs:--}EDA{groen:G}G{groen:E}T{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRF{groen:F}DS{groen:F}GNLSSASAIMGN
HBG2_mens        MGHFTEEDKATITSL{groen:W}G{groen:K}VNV{grijs:--}EDA{groen:G}G{groen:E}T{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRF{groen:F}DS{groen:F}GNLSSASAIMGN
HBA1_mens        {grijs:-}MVLSPADKTNVKAA{groen:W}G{groen:K}VGAHAGEY{groen:G}A{groen:E}A{groen:L}E{groen:R}MFLSF{groen:P}T{groen:T}KTY{groen:F}PH{groen:F}DL{grijs:------}SHGS
MB_mens          {grijs:-}MGLSDGEWQLVLNV{groen:W}G{groen:K}VEADIPGH{groen:G}Q{groen:E}V{groen:L}I{groen:R}LFKGH{groen:P}E{groen:T}LEK{groen:F}DK{groen:F}KHLKSEDEMKAS
Hbb-bt_muis      MVHLTDAEKAAVSGL{groen:W}G{groen:K}VNA{grijs:--}DEV{groen:G}G{groen:E}A{groen:L}G{groen:R}LLVVY{groen:P}W{groen:T}QRY{groen:F}DS{groen:F}GDLSSASAIMGN
                    ::  :   :   *.*: .     * *.* *::  .* *   *  *          ..
```

Kolommen 61 tot 120:

```kleur
HBB_mens         PKV{groen:K}A{groen:HG}KK{groen:V}LGAFSDGLAHLDNLKGTFAT{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFRLLGNVLVCV{groen:L}AHH
HBD_mens         PKV{groen:K}A{groen:HG}KK{groen:V}LGAFSDGLAHLDNLKGTFSQ{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFRLLGNVLVCV{groen:L}ARN
HBE1_mens        PKV{groen:K}A{groen:HG}KK{groen:V}LTSFGDAIKNMDNLKPAFAK{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFKLLGNVMVII{groen:L}ATH
HBG1_mens        PKV{groen:K}A{groen:HG}KK{groen:V}LTSLGDATKHLDDLKGTFAQ{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFKLLGNVLVTV{groen:L}AIH
HBG2_mens        PKV{groen:K}A{groen:HG}KK{groen:V}LTSLGDAIKHLDDLKGTFAQ{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFKLLGNVLVTV{groen:L}AIH
HBA1_mens        AQV{groen:K}G{groen:HG}KK{groen:V}ADALTNAVAHVDDMPNALSA{groen:L}SDL{groen:H}AH{groen:K}LRVDPVNFKLLSHCLLVT{groen:L}AAH
MB_mens          EDL{groen:K}K{groen:HG}AT{groen:V}LTALGGILKKKGHHEAEIKP{groen:L}AQS{groen:H}AT{groen:K}HKIPVKYLEFISECIIQV{groen:L}QSK
Hbb-bt_muis      AKV{groen:K}A{groen:HG}KK{groen:V}ITAFNDGLNHLDSLKGTFAS{groen:L}SEL{groen:H}CD{groen:K}LHVDPENFRLLGNMIVIV{groen:L}GHH
                  .:* ** .*  :: .   : .     :  *:: *. * ::    :.::.. ::  *  :
```

*Legenda:* {groen:groen} = kolom die in alle acht sequenties gelijk is (\* in de onderste regel), {grijs:grijs} = gap. Ongekleurde letters verschillen tussen de sequenties.

- **Geconserveerd: de twee histidines bij het heem.** In kolom 66 staat in alle acht een H: de distale histidine (His63 in HBB, geteld zonder de startmethionine). In kolom 95 staat de proximale histidine (His92 in HBB), die direct aan het ijzer van het heem bindt. Zonder deze histidines bindt het eiwit geen zuurstof meer; daarom zijn ze ook in myoglobine gelijk gebleven.
- **Geconserveerd: W en F.** De tryptofaan (kolom 16) en de fenylalanines (kolom 45 en 48) liggen in de kern van de globinevouwing en houden het heem op zijn plek.
- **Variabel:** HBA1 heeft in kolom 51 tot 56 een gap van zes; de bètalijn heeft daar zes aminozuren extra. Dat wijst op een insertie of deletie na de splitsing van alfa- en bèta-globine. Ook kolom 22 en 23 (gap in alle bèta-achtige genen) is zo'n plek.
- **Universele primers** ontwerp je op DNA dat in alle sequenties gelijk is, zoals rond de histidinemotieven.
- **Gen-specifieke primers** ontwerp je op DNA dat alleen in jouw doelsequentie voorkomt, met het verschil aan het 3'-uiteinde.

#### Veelgemaakte fouten

- Lange namen met spaties in de FASTA. Clustal kapt ze af en dan zijn HBG1 en HBG2 niet meer te onderscheiden.
- DNA en eiwit door elkaar in één bestand.
- Een gap aanzien voor een fout van het programma. Kijk eerst of de omgeving goed aligneert; dan is de gap meestal echt.

### Inleverlijst les 12

- **12.1 tot en met 12.3** zijn oefenquizzen in Brightspace (onbeperkt aantal pogingen). Lever ze in met **Submit Quiz**. De quiz *Exercise 2.1* in het VWF-deel is dezelfde E-value-oefening.
- **12.4 tot en met 12.7** zijn het VWF-practicum. Bewaar je screenshots en antwoorden; Brightspace zegt niet apart hoe je ze inlevert.
- De map *Homework Lesson 12* vraagt om vragen te beantwoorden vóór de volgende les, maar was op 18 december nog leeg. Kijk daar vóór 6 januari opnieuw.
- **Let op de inleverlinks.** Onder *LU1 inleverlinks* staan de lesnummers één verschoven: "LU1 Les 11 BLAST" hoort bij deze les 12, "LU1 Les 12 Fylogenie" bij les 13 enzovoort. Kies de link op onderwerp. Er is ook een aparte link *LU1 Les 12 opdracht*; vraag de docent welke van de twee je moet gebruiken.
- **12.8 tot en met 12.15** zijn zelf gemaakte oefenopdrachten op basis van de slides. Die lever je niet in.

### Bronnen bij Les 12

- Slides Les_12_BLAST, Avans, LU1 les 12
- Brightspace, Week 6 – less 12 Blast and alignments: de lespagina's *Understand E-value when you do DNA search*, *Understand E-value with Amino Acids search* en *Multiple sequence alignment*, en de quizzen *Exercises for E value and score*, *… – continued* en *Exercise BLASTP*, gelezen op 18 december 2026; de vragen zijn in eigen woorden samengevat
- NCBI Nucleotide NM_000552.5 (VWF-mRNA); Ensembl ENSP00000261405.5 (VWF, mens) en ENSRBIP00000027817.1 (VWF, zwarte stompneusaap), gelijk aan de sequenties op Brightspace; eigen BLASTn (core_nt) en BLASTp (nr en blast2seq) via NCBI, 18 december 2026
- NCBI Protein NP_000198.1 (insuline, mens) en NP_001123565.1 (insuline, hond); eigen BLASTp via NCBI blast2seq, 18 december 2026
- NCBI Gene [HBB](https://www.ncbi.nlm.nih.gov/gene/3043); NCBI Protein [NP_000509.1](https://www.ncbi.nlm.nih.gov/protein/NP_000509.1); NCBI Nucleotide, globines: NM_000518.5 (HBB), NM_000519.4 (HBD), NM_005330.4 (HBE1), NM_000559.3 (HBG1), NM_000184.3 (HBG2), NM_000558.5 (HBA1), NM_005368.3 (MB) en NM_008220.5 (muis Hbb-bt), geraadpleegd 16 december 2026
- NCBI: [BLAST](https://blast.ncbi.nlm.nih.gov/) en de [BLAST-handleiding](https://blast.ncbi.nlm.nih.gov/doc/blast-help/); eigen controle met BLAST+ 2.12 (blastp, BLOSUM62)
- EMBL-EBI: [Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/docs/) (Clustal Omega, MAFFT, MUSCLE, EMBOSS Needle en Water); eigen controle met Clustal Omega 1.2.4 en EMBOSS needle 6.6 (gap open 10, extend 0,5)
- E-values in 12.8 tot 12.11 en de globine-alignment zijn eigen berekeningen; de hittabel in 12.12 is een verzonnen oefenvoorbeeld
- RsaI-herkenningsplaats GTAC en het gebruik van universele cytochroom-b-primers: algemene vakkennis; zie voor soortidentificatie ook [Dalton en Kotze 2011](https://pubmed.ncbi.nlm.nih.gov/21277124/)

## Les 13 – Fylogenetische bomen

### Waar de les over gaat

Je leert een fylogenetische boom lezen, de betrouwbaarheid beoordelen en zelf een boom maken uit een alignment.

De officiële opdracht staat nog niet online. Het slidebestand heet Les12_phylogeny, maar volgens het lesoverzicht is dit les 13.

> [!NUT] Waarom deze les
> Fylogenie wordt in rechtszaken gebruikt. In 2002 werd voor het eerst in de Verenigde Staten een boom van HIV-sequenties als bewijs toegelaten: de virussen van het slachtoffer lagen genest binnen die van een patiënt van de verdachte arts ([Metzker et al. 2002](https://pubmed.ncbi.nlm.nih.gov/12388776/)). Latere zaken lieten zien dat je uit de vorm van de boom ook de richting van overdracht kunt afleiden ([Scaduto et al. 2010](https://pubmed.ncbi.nlm.nih.gov/21078965/)). Hetzelfde werk doe je bij uitbraken van voedselinfecties en bij microbiële forensiek.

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

![Cladogram van de globinefamilie: HBB en HBD vormen samen een paar, daarnaast muis-Hbb; HBE1 staat naast het paar HBG1 en HBG2; HBA1 splitst als eerste af. Een open rondje markeert de laatste gemeenschappelijke voorouder van HBB en HBD.](img/bioinformatica/13-1-figuur.webp =1362x534)

> [!NUT]
> Een boom lezen is de basis van elke fylogenetische conclusie, in een uitbraakonderzoek of in een rechtszaak. De meest gemaakte fout, verwantschap aflezen aan hoe dicht twee namen op papier bij elkaar staan, kan een verkeerd beeld geven van wie met wie verbonden is.

#### Stappenplan

1.  Zoek de root, links in de boom.
2.  Kies twee tips en volg beide takken terug tot ze samenkomen. Die node is hun laatste gemeenschappelijke voorouder.
3.  Vergelijk nodes: hoe dichter de node bij de tips ligt, hoe nauwer de verwantschap.
4.  Kijk niet naar de afstand van boven naar beneden op papier. Die heeft geen betekenis.
5.  Schrijf per paar op: naaste verwant, sister group en gedeelde node.

#### Uitwerking

- HBB en HBD zijn elkaars naaste verwanten: hun node (het rondje) ligt het dichtst bij de tips.
- Muis-Hbb is de sister group van HBB plus HBD.
- HBE1 is de sister group van HBG1 plus HBG2.
- HBA1 staat het verst van de andere genen af: de node die HBA1 met de rest verbindt, is de root.
- HBE1 staat op papier vlak onder muis-Hbb, maar is er niet nauwer aan verwant dan HBG2. Beide delen pas bij de node vóór de splitsing in twee groepen een voorouder met muis-Hbb.

#### Veelgemaakte fouten

- Verwantschap aflezen aan de volgorde van boven naar beneden.
- Denken dat HBA1 "primitiever" is omdat het apart staat. Alle tips zijn even oud.

### Opdracht 13.2: Monofyletisch, parafyletisch of polyfyletisch

**Vraag:** benoem drie groepen uit de boom van 13.1.

![Dezelfde globineboom: HBE1, HBG1 en HBG2 zijn groen gekleurd en omcirkeld met een gestippelde lijn als clade, met de tekst voorouder plus alle nakomelingen](img/bioinformatica/13-2-figuur.webp =1362x534)

> [!NUT]
> In de HIV-zaak van [Metzker et al. 2002](https://pubmed.ncbi.nlm.nih.gov/12388776/) was precies dit het argument: de virussen van de patiënt vormden een **parafyletische** groep, met die van het slachtoffer erin genest. Dat past bij overdracht van patiënt naar slachtoffer en niet andersom. Het verschil tussen mono- en parafyletisch is dus geen woordspel; het bepaalt de richting van overdracht.

#### Stappenplan

1.  Zoek de laatste gemeenschappelijke voorouder van alle leden.
2.  Noteer alle nakomelingen van die voorouder.
3.  Ontbreekt er geen enkele nakomeling? Dan is de groep monofyletisch.
4.  Ontbreken er nakomelingen, maar hoort de voorouder bij de groep? Dan is de groep parafyletisch.
5.  Zijn de leden gekozen op een kenmerk dat niet van hun gedeelde voorouder komt? Dan is de groep polyfyletisch.

#### Uitwerking

| Groep                                                   | Type          | Reden                                                    |
|---------------------------------------------------------|---------------|----------------------------------------------------------|
| {groen:HBE1, HBG1, HBG2}                                | Monofyletisch | Alle nakomelingen van hun voorouder zitten erin          |
| HBB, HBD, muis-Hbb, HBG1, HBG2                          | Parafyletisch | Hun voorouder is de node waar alle bèta-achtige genen samenkomen; HBE1 hoort daar ook bij maar ontbreekt |
| HBB en HBA1, gekozen op aanwezigheid in volwassen bloed | Polyfyletisch | Het selectiekenmerk komt niet van hun gedeelde voorouder |

#### Veelgemaakte fouten

- Een groep monofyletisch noemen omdat de leden bij elkaar staan, zonder te controleren of er een nakomeling ontbreekt.
- Parafyletisch en polyfyletisch verwarren. Vraag je af: is de groep een clade min een stukje (para), of is hij uit verschillende takken bij elkaar geraapt (poly)?

### Opdracht 13.3: Een outgroup kiezen

**Vraag:** welke outgroup kies je voor een boom van alfa- en bèta-globines?

![Boom met MB als outgroup die als eerste afsplitst; daarbinnen alfa-globines HBA1 en HBA2 en bèta-achtige globines HBB, HBD, HBG1 en HBG2. Tekst: MB is homoloog, 21 tot 27 procent identiek met de groepsleden](img/bioinformatica/13-3-figuur.webp =1362x549)

> [!NUT]
> Zonder root heeft een boom geen richting: je weet niet wat ouder is. Bij overdrachtsonderzoek wordt een outgroup van niet-gerelateerde sequenties uit dezelfde regio gebruikt, zodat duidelijk is welke virussen bij elkaar horen en welke niet. Een slechte outgroup verplaatst de root en daarmee de conclusie.

#### Stappenplan

1.  Schrijf op welke sequenties je studiegroep vormen.
2.  Zoek een homoloog die zich vóór de voorouder van je hele groep heeft afgesplitst.
3.  Controleer met BLASTp of een globale alignment dat de sequentie nog betrouwbaar aligneert.
4.  Controleer dat de outgroup minder op elk groepslid lijkt dan de groepsleden op elkaar.
5.  Schrijf de motivatie op in twee zinnen.

#### Uitwerking

Myoglobine (MB) is geschikt. Het is een homoloog zuurstofbindend eiwit dat zich afsplitste vóór de scheiding van alfa- en bèta-globine.

| Vergelijking (Clustal Omega, 16 december 2026) | Identiteit eiwit |
|------------------------------------------------|------------------|
| MB tegen de groepsleden                        | {rood:21,1 tot 27,2%} |
| Groepsleden onderling, laagste waarde          | {groen:33,8%}    |

MB lijkt op elk groepslid minder dan de groepsleden op elkaar. Het aligneert nog wel: de heembindende histidines en de tryptofaan uit opdracht 12.15 staan in dezelfde kolommen.

#### Veelgemaakte fouten

- Een outgroup die binnen de groep valt, bijvoorbeeld HBE1 bij een boom van bèta-globines. Dan staat de root verkeerd.
- Een outgroup die te ver weg staat, bijvoorbeeld een bacterieel globine. Dan is het alignment onbetrouwbaar.
- Een sequentie die niet homoloog is. Dan heeft de boom geen betekenis.

### Opdracht 13.4: Bootstrap uitvoeren en interpreteren

**Vraag A:** een alignment heeft 12 posities. De trekking is 6, 7, 2, 1, 7, 11, 11, 9, 4, 12, 1, 9. Welke posities zijn dubbel en welke ontbreken?

> [!NUT]
> Een deskundige die een boom presenteert, moet ook zeggen hoe zeker de vertakking is. De bootstrapwaarde is dat getal. In de HIV-zaken werden meerdere methoden en twee genen gebruikt, juist om te laten zien dat de conclusie niet afhing van een paar posities ([Metzker et al. 2002](https://pubmed.ncbi.nlm.nih.gov/12388776/)).

#### Stappenplan

1.  Schrijf de posities 1 tot en met 12 op.
2.  Turf hoe vaak elke positie is getrokken.
3.  Noteer dubbele en ontbrekende posities.
4.  Bouw het nieuwe alignment met de getrokken kolommen, in de getrokken volgorde.
5.  Maak een boom en herhaal dit vaak, bijvoorbeeld 1.000 keer.
    ![Schema van één bootstrapreplicaat: bovenste rij kolommen 1 tot 12, onderste rij de trekking 6, 7, 2, 1, 7, 11, 11, 9, 4, 12, 1, 9, met dubbele kolommen 1, 7, 9 en 11 oranje omrand](img/bioinformatica/13-4-figuur.webp =1362x425)

#### Uitwerking A

| Positie        | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|----------------|---|---|---|---|---|---|---|---|---|----|----|----|
| Aantal keer    | {oranje:2} | 1 | {grijs:0} | 1 | {grijs:0} | 1 | {oranje:2} | {grijs:0} | {oranje:2} | {grijs:0} | {oranje:2} | 1 |

Dubbel: {oranje:1, 7, 9 en 11}. Ontbrekend: {grijs:3, 5, 8 en 10}. Controle: 4 × 2 + 4 × 1 + 4 × 0 = 12 trekkingen. Dat posities ontbreken is de bedoeling: zo test je of de clade afhangt van een paar posities.

**Vraag B:** wat betekenen bootstrapwaarden van 100, 84 en 50?

| Waarde | Betekenis                                         | Zo schrijf je het op      |
|--------|---------------------------------------------------|---------------------------|
| {groen:100} | Clade in elke replicatie aanwezig            | Sterk ondersteund         |
| 84     | Clade in 84 van de 100 replicaties                | Redelijk ondersteund      |
| {rood:50} | De helft van de data-trekkingen geeft iets anders | Niet betrouwbaar opgelost |

Een bootstrapwaarde is geen kans dat de clade waar is. Een systematische fout in het alignment kan ook een hoge waarde geven (zie Deel 6 van de eindopdracht).

#### Veelgemaakte fouten

- Trekken zonder teruglegging. Dan krijg je dezelfde kolommen in een andere volgorde en verandert de boom niet.
- 84 lezen als "84% kans dat het klopt".

### Opdracht 13.5: Orthologen en paralogen in een boom

**Vraag:** benoem de relatie tussen vier genenparen uit 13.1.

![Genboom van de globines met gemarkeerde knopen: rode vierkantjes zijn duplicaties, een blauw vierkantje is soortvorming tussen mens en muis, boven de paren HBB, HBD en muis-Hbb](img/bioinformatica/13-5-figuur.webp =1362x534)

> [!NUT]
> Voor soortidentificatie en voor vergelijkingen tussen soorten wil je orthologen vergelijken: hetzelfde gen in twee soorten. Vergelijk je per ongeluk een paraloog, dan meet je de leeftijd van een genduplicatie in plaats van de afstand tussen soorten, en kan een spoor bij de verkeerde soort uitkomen.

#### Stappenplan

1.  Zoek de node waar de twee genen samenkomen.
2.  Bepaal wat daar gebeurde. Staan aan beide kanten genen van dezelfde soort, dan is er een duplicatie geweest.
3.  Staan aan beide kanten verschillende soorten zonder overlap, dan is het waarschijnlijk soortvorming.
4.  Duplicatie geeft paralogen, soortvorming geeft orthologen.
5.  Controleer je antwoord in de **Gene tree** van Ensembl (Deel 2 van de eindopdracht). Rode vierkantjes zijn duplicaties, blauwe zijn soortvorming.

#### Uitwerking

| Paar            | Node                      | Relatie        |
|-----------------|---------------------------|----------------|
| HBB en HBD      | Duplicatie bij primaten   | Paralogen      |
| HBB en muis-Hbb | Soortvorming mens en muis | Orthologen     |
| HBD en muis-Hbb | Dezelfde soortvorming     | Ook orthologen |
| HBB en HBA1     | Oude duplicatie           | Paralogen      |

HBB en HBD zijn samen co-orthologen van het muizengen, omdat de duplicatie pas na de soortvorming plaatsvond. Ensembl noemt zo'n relatie 1-to-many.

#### Veelgemaakte fouten

- Elk paar uit twee soorten ortholoog noemen. HBA1 van de mens en Hbb-bt van de muis zijn paralogen: hun node is de oude alfa-bèta-duplicatie.
- De kleuren van Ensembl onthouden zonder te weten waarom: rood vierkant = er staat aan beide kanten dezelfde soort.

### Opdracht 13.6: Zelf een boom maken in MEGA

**Vraag:** maak van een FASTA-bestand een boom met bootstrapwaarden en een outgroup.

MEGA is een suggestie; de docent kan een ander programma voorschrijven. Je downloadt het gratis van megasoftware.net. MEGA draait op je eigen computer; de afbeeldingen hieronder zijn daarom schematisch.

> [!NUT]
> Dit is dezelfde werkwijze als in de eindopdracht en in een echt uitbraakonderzoek: alignment, modelkeuze, boom met bootstrap, root op de outgroup. Door elke keuze te noteren (model, aantal bootstraps, behandeling van gaps) kan een ander je boom precies herhalen. Dat is wat een forensisch rapport vraagt.

#### Stappenplan: alignment

1.  Open MEGA en klik in de menubalk op **ALIGN** (ring 1). Kies **Edit/Build Alignment** (ring 2) en daarna **Retrieve a sequence from a file**. Kies je FASTA-bestand.
    ![Schematische weergave van het hoofdscherm van MEGA: ring 1 om het menu ALIGN, ring 2 om Edit/Build Alignment](img/bioinformatica/13-6-stap-1.webp =1362x584)

2.  Selecteer alle sequenties met Ctrl+A.

3.  Klik op **Alignment** (ring 3) en kies **Align by MUSCLE (Codons)** (ring 4) bij coderend DNA, of **Align by MUSCLE** bij eiwit.
    ![Schematische weergave van de Alignment Explorer: ring 3 om het menu Alignment, ring 4 om Align by MUSCLE (Codons)](img/bioinformatica/13-6-stap-2.webp =1362x647)

4.  Controleer of elke CDS met ATG begint en of gaps een veelvoud van drie zijn.

5.  Verwijder onbetrouwbare uiteinden en kolommen met vooral gaps.

6.  Kies **Data**, **Export Alignment**, **MEGA Format**. Geef aan of de sequentie eiwitcoderend is.

#### Stappenplan: boom

7.  Open het .meg-bestand in het hoofdscherm.

8.  Klik op **MODELS** (ring 5) en kies **Find Best DNA/Protein Models (ML)**. Het model met de laagste **BIC** (ring 6) staat bovenaan en past het best.
    ![Schematische weergave van MEGA: ring 5 om het menu MODELS, ring 6 om de kolom BIC in de uitvoertabel](img/bioinformatica/13-6-stap-3.webp =1362x678)

9.  Kies **PHYLOGENY**, **Construct/Test Maximum Likelihood Tree**.

10. Zet **Test of Phylogeny** op **Bootstrap method** (ring 7) en **No. of Bootstrap Replications** op 500 of 1000 (ring 8). Vul bij **Model/Method** het beste model in en, als dat model +G heeft, bij **Rates among Sites** de optie Gamma Distributed (G). Klik op **OK** (ring 9). Dit kan lang duren.
    ![Schematische weergave van Analysis Preferences: ring 7 om Bootstrap method, ring 8 om 1000 replicaties, ring 9 om OK](img/bioinformatica/13-6-stap-4.webp =1362x957)

11. Klik in de Tree Explorer op **Root on Branch** (ring 10) en daarna op de tak van de outgroup (ring 11, hier MB_mens).
    ![Schematische weergave van de Tree Explorer: ring 10 om de knop Root on Branch, ring 11 om de tak van MB_mens; blauwe getallen zijn bootstrapwaarden](img/bioinformatica/13-6-stap-5.webp =1362x735)

12. Exporteer de afbeelding via **Image** en bewaar de boom ook als MEGA-bestand (.mts).

#### Uitwerking: zo controleer je de boom

- De outgroup splitst als eerste af.
- Sterk gelijkende sequenties staan bij elkaar, zoals HBB en HBD (bootstrap 100).
- Eén abnormaal lange tak wijst vaak op een verkeerde of onvolledige sequentie.
- Clades met een lage bootstrapwaarde beschrijf je voorzichtig.

> [!TIP] Alternatief zonder installatie
> Clustal Omega in de Job Dispatcher heeft na het aligneren een tabblad **Phylogenetic Tree** (ring 1). Dat geeft snel een boom, maar zonder bootstrapwaarden en zonder modelkeuze. Gebruik het als controle, niet als eindresultaat. Simple Phylogeny van EMBL-EBI doet hetzelfde vanuit een bestaand alignment.
> ![Schematische weergave van het resultaat van Clustal Omega: rode ring om het tabblad Phylogenetic Tree](img/bioinformatica/13-6-alt.webp =1362x789)

#### Veelgemaakte fouten

- Bij coderend DNA zonder (Codons) aligneren. Gaps vallen dan midden in een codon en het leesraam raakt kwijt.
- Het model niet noteren. Zonder model is de boom niet te herhalen.
- De root niet zetten. MEGA tekent dan een willekeurige root en je leest de verkeerde volgorde van splitsingen.

### Opdracht 13.7: Casus cholera in Haïti

**Vraag:** hoe ondersteunt een fylogenetische boom de conclusie dat de uitbraak uit Nepal kwam?

![Vereenvoudigde opbouw van de cholera-boom, geen echte data: twee isolaten uit Haïti in rood staan als paar naast Nepal in blauw; Bangladesh, India en Kameroen vormen een aparte groep](img/bioinformatica/13-7-figuur.webp =1362x483)

> [!NUT]
> Dit is microbiële forensiek: de herkomst van een ziekteverwekker vaststellen. Na de aardbeving in Haïti in 2010 ging het gerucht dat VN-militairen uit Nepal cholera hadden meegebracht. Hele-genoomanalyse liet zien dat isolaten uit Nepal en Haïti bijna identiek waren ([Hendriksen et al. 2011](https://pubmed.ncbi.nlm.nih.gov/21862630/)). Dezelfde aanpak gebruik je bij voedselinfecties (welke fabriek?) en bij verdenking van opzettelijke verspreiding.

#### Stappenplan

1.  Beschrijf de vraag: waar komt de stam vandaan?
2.  Noteer de data: welke isolaten, uit welke landen, welke methode.
3.  Kijk bij welke isolaten de stammen uit Haïti clusteren.
4.  Beoordeel het aantal SNP-verschillen en de betrouwbaarheid van de boom.
5.  Scheid bewijs uit de boom van epidemiologisch bewijs.

#### Uitwerking

- **Data:** 24 isolaten uit Nepal (juli tot november 2010) vergeleken met 10 eerder gesequencede isolaten, waarvan 3 uit Haïti: samen 34 genomen ([Hendriksen et al. 2011](https://pubmed.ncbi.nlm.nih.gov/21862630/)). Volgens de slides ging het om 752 SNPs.
- **Boom:** alle isolaten uit Nepal vormen één monofyletische groep, samen met isolaten uit Bangladesh en Haïti. Eén cluster bevat drie isolaten uit Nepal en drie uit Haïti die maar {groot:{groen:1 of 2 bp}} verschillen.
- **Betrouwbaarheid:** de slides noemen een consistency index van 0,97: vrijwel alle informatieve SNPs passen in dezelfde boom, dus er is weinig tegenstrijdig signaal.
- **Conclusie:** de resultaten passen bij Nepal als herkomst. De boom toont nauwe verwantschap, maar niet wie de bacterie heeft meegebracht. Die conclusie vraagt ook tijd- en plaatsgegevens; in het artikel kwamen die uit epidemiologisch onderzoek, gevoeligheid voor antibiotica en PFGE.

In forensisch werk geldt hetzelfde: een boom ondersteunt een scenario, maar wijst geen dader aan.

#### Veelgemaakte fouten

- "De boom bewijst dat de militairen het meebrachten." De boom bewijst verwantschap, niet de route.
- Vergeten dat een bijna identiek isolaat ook bij een gemeenschappelijke derde bron kan horen die niet bemonsterd is.

### Bronnen bij Les 13

- Slides Les12_phylogeny (volgens het lesoverzicht les 13), Avans, LU1
- Ensembl: [Gene tree Help](https://plants.ensembl.org/Help/View?id=137), [Paralogues](https://mart.ensembl.org/Help/View?id=136) en [Orthologues](https://mart.ensembl.org/Help/View?id=135)
- MEGA: [stappen van het James White Laboratory, Rutgers](https://sites.rutgers.edu/james-white-laboratory/phylogenetic-tree-construction/) en [Hall 2013, Molecular Biology and Evolution](https://academic.oup.com/mbe/article/30/5/1229/992850)
- EMBL-EBI: [Simple Phylogeny FAQ](https://www.ebi.ac.uk/jdispatcher/docs/faqs/phylogeny/)
- Forensische fylogenie: [Metzker et al. 2002, PNAS](https://pubmed.ncbi.nlm.nih.gov/12388776/) en [Scaduto et al. 2010, PNAS](https://pubmed.ncbi.nlm.nih.gov/21078965/)
- Cholera Haïti: [Hendriksen et al. 2011, mBio](https://pubmed.ncbi.nlm.nih.gov/21862630/)
- Identiteitspercentages in 13.3: eigen berekening met Clustal Omega 1.2.4 (percent identity matrix), 16 december 2026
- De vuistregel van 70% bootstrap staat niet in de slides; het is een gangbare grens uit de literatuur

## Les 14 – HGVS, SNPs en varianten

### Waar de les over gaat

Je leert varianten herkennen, ze correct noteren volgens HGVS en voorspellen wat ze met het eiwit doen.

De officiële opdracht staat nog niet online. De HGVS-opgaven hieronder komen uit de slides. De slides verwijzen voor de LAMB3-casus naar hoofdstuk 4 van een digitaal boek, dat niet op de bekeken LU1-pagina's staat.

> [!NUT] Waarom deze les
> Een variant die niet eenduidig is opgeschreven, kun je niet opzoeken, niet vergelijken en niet in een rapport verdedigen. HGVS is de afspraak die diagnostische labs, ClinVar en de literatuur gebruiken. Forensisch komt het terug bij DNA-onderzoek naar uiterlijke kenmerken (SNPs voor oog- en haarkleur) en bij een moleculaire autopsie, waarin na een onverklaard overlijden genen worden onderzocht op varianten die bijvoorbeeld een hartritmestoornis kunnen verklaren.

### Theorie bij les 14

**Mutatie, variant en SNP.** Een variant is elk verschil met de referentie. Een SNP is een erfelijke verandering van één nucleotide die bij meer dan 1% van de populatie voorkomt. Alleen mutaties in geslachtscellen worden doorgegeven; somatische mutaties niet.

**Transitie en transversie.** Een transitie blijft binnen dezelfde groep: A en G (purines), of C en T (pyrimidines). Een transversie wisselt van groep, bijvoorbeeld G naar T.

**Minor allele frequency (MAF)**

| MAF           | Klasse        |
|---------------|---------------|
| Meer dan 5%   | Common        |
| 1 tot 5%      | Low frequency |
| Minder dan 1% | Rare          |

**Opbouw van een HGVS-code:** {blauw:referentie}, dubbele punt, {paars:prefix}, {oranje:positie}, {rood:verandering}. Voorbeeld: {blauw:NM_000518.5}:{paars:c.}{oranje:20}{rood:A\>T}.

![Opbouw van de HGVS-code NM_000518.5:c.20A>T in vier gekleurde delen: referentie NM_000518.5 (blauw), prefix c. (paars), positie 20 (oranje) en verandering A>T (rood). Dit is de sikkelcelvariant, op eiwitniveau p.(Glu7Val).](img/bioinformatica/14-2-figuur.webp =1362x317)

| Prefix | Referentie                              |
|--------|-----------------------------------------|
| g\.    | Genomisch DNA                           |
| c\.    | Coderend DNA; positie 1 is de A van ATG |
| m\.    | Mitochondrieel DNA                      |
| n\.    | Niet-coderend DNA                       |
| r\.    | RNA                                     |
| p\.    | Eiwit; de startmethionine is positie 1  |

| Type             | Notatie             |
|------------------|---------------------|
| Substitutie      | c.123A\>G           |
| Deletie          | c.123del            |
| Duplicatie       | c.123dup            |
| Insertie         | c.123_124insC       |
| Deletie-insertie | c.123_128delinsGTAT |

> [!LET OP] Nummering van het eiwit
> HGVS telt de startmethionine mee. Daarom heet de sikkelcelvariant op eiwitniveau p.Glu7Val, terwijl oudere literatuur Glu6Val schrijft (geteld zonder methionine). Kijk bij een eiwitpositie altijd welke telling een bron gebruikt.

### Opdracht 14.1: Is het een SNP, en is er een associatie?

**Vraag:** bij patiënten is allel T 40% en bij controles 15%. Is T het minor allel, welke klasse is het en wat kun je concluderen?

> [!NUT]
> Associatie tussen een SNP en een kenmerk is de basis van forensische fenotypering. IrisPlex voorspelt blauwe of bruine ogen uit zes SNPs; de sterkste is rs12913832 in het HERC2-gen, die de expressie van OCA2 regelt ([Walsh et al. 2011](https://pubmed.ncbi.nlm.nih.gov/20457092/); uitgebreid tot haarkleur in [HIrisPlex](https://pubmed.ncbi.nlm.nih.gov/22917817/)). Zo'n voorspelling is een kans, geen zekerheid, en dat moet in een rapport staan.

#### Stappenplan

1.  Bepaal in de controlegroep welk allel het minst voorkomt. Dat is het minor allel.
2.  Vergelijk de frequentie met de grenzen van 1% en 5%.
3.  Bereken de odds van T per groep: frequentie T gedeeld door frequentie C.
4.  Deel de odds van patiënten door die van controles. Dat is de odds ratio.
5.  Trek een conclusie over associatie, niet over oorzaak.

#### Uitwerking

1.  T is het minor allel: 15% bij controles, C is dan 85%.
2.  15% is hoger dan 5%, dus common.
3.  Odds patiënten: 0,40 / 0,60 = 0,667. Odds controles: 0,15 / 0,85 = 0,176.
4.  Odds ratio: 0,667 / 0,176 = {groot:{groen:3,8}}.
5.  T komt bij patiënten ongeveer vier keer zo vaak voor (in odds). Zonder groepsgroottes kun je geen significantie berekenen. Ook met significantie kan de SNP een marker zijn die naast de echte oorzaak ligt (koppelingsonevenwicht).

#### Veelgemaakte fouten

- Het minor allel bepalen in de patiëntengroep. Gebruik de controlegroep, die staat voor de populatie.
- 40 / 15 = 2,7 als odds ratio noemen. Dat is een verhouding van frequenties, geen odds ratio.
- "T veroorzaakt de ziekte" schrijven.

### Opdracht 14.2: HGVS-codes lezen

**Vraag:** wat betekenen de volgende codes?

> [!NUT]
> In een DNA-diagnostiekverslag of een moleculaire autopsie staat de variant als HGVS-code. Wie de code kan lezen, weet zonder verdere uitleg waar de variant ligt en wat er verandert, en kan haar opzoeken in ClinVar of de literatuur.

#### Stappenplan

1.  Lees de {blauw:referentie} vóór de dubbele punt.
2.  Lees het {paars:prefix}.
3.  Lees de {oranje:positie}. Let op \_, +, - en haakjes.
4.  Lees het type {rood:verandering}.
5.  Schrijf de betekenis in één zin.

#### Uitwerking

| Code                            | Betekenis                                                                       |
|---------------------------------|---------------------------------------------------------------------------------|
| {blauw:GJB2}:{paars:c.}{oranje:76}{rood:A\>C} | In het coderende DNA van GJB2 is op positie 76 een A vervangen door een C |
| {blauw:chrX}:{paars:g.}{oranje:32,218,983_32,984,039}{rood:del} | Deletie van 32.984.039 − 32.218.983 + 1 = {groot:{groen:765.057 bp}} op het X-chromosoom |
| {paars:p.}{rood:Val}{oranje:26}{rood:Tyr} | Valine 26 is vervangen door tyrosine, op eiwitniveau aangetoond       |
| {paars:p.}({rood:Val}{oranje:26}{rood:Tyr}) | Zelfde verandering, alleen voorspeld uit DNA                        |
| {paars:p.}({oranje:Cys28_Lys29}{rood:insTrp}) | Voorspelde insertie van tryptofaan tussen cysteïne 28 en lysine 29 |
| {paars:c.}{oranje:51_52}{rood:insTATTTT} | Insertie van 6 nucleotiden tussen coderende posities 51 en 52          |
| {paars:c.}{oranje:51-52}{rood:insTATTTT} | Het minteken verwijst naar een intron: 52 nucleotiden vóór coderende positie 51 |

*Legenda:* {blauw:referentie}, {paars:prefix}, {oranje:positie}, {rood:verandering}.

Formeel hoort vóór de dubbele punt een accessiecode met versienummer, bijvoorbeeld NM\_ met een punt en cijfer. GJB2 en chrX zijn dus niet volgens de regels. Komma's in posities horen niet in een HGVS-code. Een insertie heeft bovendien altijd twee naast elkaar liggende posities nodig, dus de laatste code is ook formeel onvolledig ([HGVS, insertie](https://hgvs-nomenclature.org/stable/recommendations/DNA/insertion/)).

#### Veelgemaakte fouten

- c.51_52 (liggend streepje, twee posities) en c.51-52 (minteken, intronpositie) als hetzelfde lezen.
- Haakjes bij p. negeren. Zonder haakjes is het eiwit echt onderzocht; met haakjes is het een voorspelling.
- Bij een deletie de +1 vergeten.

### Opdracht 14.3: Frameshift of niet

**Vraag:** wat is het belangrijkste verschil tussen c.51_52insTATTTT en c.51_52insTATAC?

> [!NUT]
> Bij het beoordelen van een variant is "frameshift of niet" de eerste vraag. Een frameshift leidt meestal tot een vroegtijdig stopcodon en een kapot eiwit, en wordt in diagnostische richtlijnen zwaarder gewogen dan een in-frame insertie.

#### Stappenplan

1.  Tel het aantal ingevoegde of verwijderde nucleotiden.
2.  Deel door drie.
3.  Deelbaar door drie: het leesraam blijft heel.
4.  Niet deelbaar door drie: frameshift, met vaak een vroegtijdig stopcodon.

#### Uitwerking

| Variant          | Aantal nt | ÷ 3        | Gevolg                                            |
|------------------|-----------|------------|---------------------------------------------------|
| c.51_52insTATTTT | 6         | 2, rest 0  | {groen:In-frame}: twee extra aminozuren, rest gelijk |
| c.51_52insTATAC  | 5         | 1, rest 2  | {rood:Frameshift}: alle codons erna veranderen    |

De tweede variant is daarom waarschijnlijk schadelijker.

**Waarom noem je de ingevoegde basen wel en de verwijderde niet?** Verwijderde basen staan al in de referentie. Ingevoegde basen staan daar niet in en moet je dus vermelden.

#### Veelgemaakte fouten

- Denken dat een in-frame insertie altijd onschuldig is. Twee extra aminozuren midden in een domein kunnen het eiwit nog steeds verstoren.

### Opdracht 14.4: Intronposities

**Vraag:** een gen heeft exonen op coderende posities 1 tot 370, 371 tot 701 en 702 tot 867. Wat betekenen c.701+76A\>G en c.702-55T\>C?

> [!NUT]
> Een groot deel van de ziekmakende varianten ligt niet in een exon maar vlak ernaast, in de splice sites. Met deze notatie lees je in een rapport direct af hoe ver een intronvariant van het exon ligt, en dus of zij de splicing waarschijnlijk raakt.

#### Stappenplan

1.  Zoek op welk exon de genoemde coderende positie ligt.
2.  Plus betekent: tel vanaf het einde van dat exon het intron in.
3.  Min betekent: tel vanaf het begin van dat exon terug het intron in.
4.  Teken exon, intron en exon en zet de positie erin.
    ![Schema van exon 2 (c.371 tot c.701), intron 2 en exon 3 (c.702 tot c.867): c.701+76A>G ligt 76 nucleotiden na het einde van exon 2, c.702-55T>C ligt 55 nucleotiden vóór het begin van exon 3](img/bioinformatica/14-4-figuur.webp =1362x365)

#### Uitwerking

- **c.{oranje:701+76}A\>G:** de 76e nucleotide van het intron na exon 2 verandert van A naar G.
- **c.{oranje:702-55}T\>C:** de 55e nucleotide vóór exon 3 verandert van T naar C.
- Beide varianten liggen in hetzelfde intron, tussen positie 701 en 702.
- De posities +1, +2 (donor, GT) en -1, -2 (acceptor, AG) zijn de splice sites. Varianten daar zijn vaak schadelijk; op 55 of 76 nucleotiden afstand is een effect minder waarschijnlijk, maar niet uitgesloten.

#### Veelgemaakte fouten

- c.701+76 lezen als coderende positie 777.
- Plus en min verwisselen: min hoort altijd bij het exon erna.

### Opdracht 14.5: Zelf een HGVS-code opstellen

**Vraag:** geef de code voor vier veranderingen.

> [!NUT]
> Eén variant kan op meerdere manieren beschreven worden. De 3'-regel en de duplicatieregel zorgen dat iedereen dezelfde code gebruikt, zodat je een variant in ClinVar of in een eerder rapport terugvindt. Een andere schrijfwijze betekent in een database: niet gevonden.

#### Stappenplan

1.  Schrijf referentie en variant onder elkaar en nummer de referentie vanaf 1.
2.  Aligneer beide en zoek het verschil.
3.  Bepaal het type: substitutie, deletie, duplicatie, insertie of delins.
4.  Is een ingevoegd stuk gelijk aan het stuk direct ervoor? Dan is het een duplicatie.
5.  Zijn er meer posities mogelijk? Kies de meest 3' gelegen positie.
6.  Controleer de code door hem weer toe te passen op de referentie.

#### Uitwerking

```kleur
positie    1   5    10   15   20
referentie ATGTGGTCC{rood:AGT}TCCCACGAT
variant    ATGTGGTCC{grijs:---}TCCCACGAT    → c.{oranje:10_12}{rood:del}
```

| Referentie            | Variant            | Code        | Uitleg                                                       |
|-----------------------|--------------------|-------------|--------------------------------------------------------------|
| ATGTGGTCCAGTTCCCACGAT | ATGTGGTCCTCCCACGAT | {groen:c.10_12del}  | AGT op positie 10 tot en met 12 ontbreekt; schuiven naar 3' kan niet, want positie 13 is een T en geen A |
| MetTrpSerSerSerHisAsp | MetTrpSerSerHisAsp | {groen:p.(Ser5del)} | Eén van drie serines (3, 4, 5) ontbreekt; 3'-regel kiest de laatste |
| TGGGGCAT              | TGGGCAT            | {groen:c.5del}      | Eén G uit de reeks op positie 2 tot en met 5 ontbreekt; 3'-regel kiest 5 |
| ATGCCCA               | ATGCCCCA           | {groen:c.6dup}      | Een extra C achter de reeks op positie 4 tot en met 6        |

- De eerste twee regels beschrijven dezelfde verandering, op DNA- en op eiwitniveau. De codons zijn ATG TGG TCC AGT TCC CAC GAT; AGT codeert voor serine.
- De slides geven bij de laatste c.6_7insC. [HGVS](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/) schrijft voor dat een kopie direct achter het origineel een duplicatie is. Gebruik c.6dup en vermeld eventueel het antwoord uit de slides.
- Bij de tweede regel staat de code tussen haakjes, omdat het eiwitgevolg is voorspeld.

#### Veelgemaakte fouten

- c.2del schrijven bij TGGGGCAT. Je kunt het verschil niet aan één G toeschrijven; HGVS kiest de meest 3' positie.
- Een duplicatie als insertie schrijven (zoals de slides).

### Opdracht 14.6: Eén of twee allelen

**Vraag:** wat is het verschil tussen c.\[123A\>G\];\[456C\>T\] en c.\[123A\>G;456C\>T\]?

> [!NUT]
> Bij een recessieve ziekte bepaalt dit de diagnose. Twee varianten in trans (op elk allel één) betekenen dat geen enkele kopie goed is; in cis blijft één kopie intact en is de persoon drager. Om de fase vast te stellen test je meestal de ouders.

#### Stappenplan

1.  Tel het aantal sets blokhaken.
2.  Elke set is één allel.
3.  Een puntkomma binnen een set scheidt varianten op hetzelfde allel.
4.  Bepaal of er nog een onveranderd allel over is.

#### Uitwerking

- **Twee sets, c.\[123A\>G\];\[456C\>T\]:** de varianten liggen op verschillende allelen (**in trans**). Bij een recessieve ziekte zijn dan mogelijk beide kopieën defect.
- **Eén set, c.\[123A\>G;456C\>T\]:** de varianten liggen op hetzelfde allel (**in cis**). Het andere allel kan normaal zijn.
- **Onbekend:** weet je de fase niet, dan schrijf je c.123A\>G(;)456C\>T ([HGVS, allelen](https://hgvs-nomenclature.org/stable/recommendations/DNA/alleles/)).

#### Veelgemaakte fouten

- De puntkomma tussen twee sets lezen als "op hetzelfde allel".

### Opdracht 14.7: Gevolg voor het eiwit

**Vraag:** wat is het effect van ACA TTT GGA naar ACA TTC GGA, en van TGT GGT ATA naar TGT GTT ATA?

> [!NUT]
> Dit is de eerste stap bij het beoordelen van een gevonden variant: verandert het aminozuur, en hoe sterk? Een synonieme variant wordt meestal als onschuldig beoordeeld; een missense-variant vraagt verder onderzoek (opdracht 14.8).

#### Stappenplan

1.  Verdeel de sequentie in codons vanaf het juiste leesraam.
2.  Vertaal referentie en variant met de codontabel.
3.  Vergelijk de aminozuren.
4.  Benoem het type: synoniem, missense, nonsense of frameshift.
5.  Vergelijk grootte, lading en polariteit van de aminozuren.
6.  Kijk of de positie in een functioneel domein ligt.

#### Uitwerking

```kleur
ACA TT{rood:T} GGA   Thr Phe Gly
ACA TT{rood:C} GGA   Thr Phe Gly   → {groen:synoniem}

TGT G{rood:G}T ATA   Cys Gly Ile
TGT G{rood:T}T ATA   Cys Val Ile   → {rood:missense}
```

| Codon        | Aminozuur      | Type     | Verwacht gevolg                                                           |
|--------------|----------------|----------|---------------------------------------------------------------------------|
| TTT naar TTC | Phe blijft Phe | Synoniem | Meestal geen effect; splicing kan een uitzondering zijn                   |
| GGT naar GTT | Gly naar Val   | Missense | Mogelijk groot: glycine is klein en flexibel, valine is groter en vertakt |

#### Veelgemaakte fouten

- In het verkeerde leesraam vertalen. Begin bij de eerste base van het eerste codon.

### Opdracht 14.8: Een functioneel domein voorspellen

**Vraag:** ligt een aminozuurverandering in een functioneel domein?

> [!NUT]
> Een missense-variant in een geconserveerd, functioneel domein is verdachter dan een variant in een variabel stuk. Labs combineren daarom domeinen (InterPro), conservering (MSA) en het type aminozuurverandering om een variant te klasseren.

#### Stappenplan

1.  Haal de eiwitsequentie op via de NP-code, bijvoorbeeld NP_000509.1 (HBB), als FASTA.

2.  Ga naar InterPro (ebi.ac.uk/interpro) en kies **Search**, **by sequence** (ring 1).
    ![Echte screenshot van InterPro: rode ring om de tab by sequence op de zoekpagina](img/bioinformatica/14-8-stap-1.webp =1400x459)

3.  Plak de sequentie in het vak en klik op **Search** (ring 2).
    ![Echte screenshot van InterPro: de HBB-sequentie staat in het invoervak, rode ring om de knop Search](img/bioinformatica/14-8-stap-2.webp =1400x569)

4.  Open in het resultaat de balk **Domains** (ring 3). Noteer per domein de naam, begin- en eindpositie. Bij **Conserved Residues** zie je bovendien de plekken die het heem binden.
    ![Echte screenshot van de InterPro-pagina van P68871 (HBB): rode ring om Domains, daaronder Conserved Residues met Heme binding site en de ijzerbindende histidine](img/bioinformatica/14-8-stap-3.webp =1400x569)

5.  Zoek op of je aminozuurpositie binnen een domein ligt.

6.  Controleer met een MSA of de positie geconserveerd is (opdracht 12.15).

7.  Combineer: ligt de positie in een domein, is zij geconserveerd en verandert het aminozuurtype, dan is een effect waarschijnlijker.

#### Uitwerking met bekende eiwitten

| Eiwit                    | Domein volgens NCBI    | Positie    |
|--------------------------|------------------------|------------|
| AMELX isovorm 1 (191 aa) | Amelogenin, smart00818 | 28 tot 191 |
| HBB (147 aa)             | Hb-beta-like, cd08925  | 8 tot 146  |

Bij HBB valt bijna het hele eiwit binnen het domein. De domeinnaam alleen zegt dan weinig; kijk ook naar conservering en naar de afstand tot het heem. InterPro markeert bij cd08925 de heembindende plaatsen en het contact met de andere ketens (tetramer interface). Voorbeeld: de proximale histidine (His93 in HGVS-telling, His92 zonder methionine) is in alle globines uit opdracht 12.15 gelijk en bindt het ijzer. Een missense-variant daar heeft vrijwel zeker effect.

#### Veelgemaakte fouten

- Alleen naar de domeinnaam kijken en niet naar de positie.
- De nummering van InterPro (met methionine) vergelijken met een oudere bron zonder methionine.

### Opdracht 14.9: Casus LAMB3

**Vraag:** ontleed c.1977-1G\>A en leg het gevolg uit.

> [!NUT]
> Dit is een volledige variantinterpretatie, zoals een klinisch-genetisch lab die doet: notatie lezen, plaats bepalen, mechanisme benoemen en het gevolg voor de patiënt verklaren. Dezelfde redenering gebruik je bij een moleculaire autopsie.

#### Stappenplan

1.  Lees het prefix en de positie.
2.  Bepaal of de variant in een exon of intron ligt.
3.  Bepaal welke splice site is geraakt.
4.  Beschrijf het gevolg voor mRNA, daarna voor eiwit en ten slotte voor de patiënt.
    ![Schema van LAMB3 c.1977-1G>A: de G van de AG vlak vóór het exon dat bij c.1977 begint verandert in A; normaal blijft het exon in het mRNA, bij de variant wordt het exon overgeslagen of blijft intron staan](img/bioinformatica/14-9-figuur.webp =1362x395)

#### Uitwerking

- **{paars:c.}** verwijst naar coderend DNA.
- **{oranje:1977-1}** is de laatste nucleotide van het intron vóór coderende positie 1977.
- **{rood:G\>A}** is een transitie (purine naar purine).
- Deze G hoort bij de acceptor splice site (AG). Het spliceosoom herkent de grens niet meer goed.
- **mRNA:** een exon kan worden overgeslagen of intron-DNA kan achterblijven.
- **Eiwit:** de bèta-3-keten van laminine 332 wordt verkort of ontbreekt.
- **Patiënt:** opperhuid en lederhuid hechten slecht. Dit geeft blaren bij lichte wrijving: junctionele epidermolysis bullosa.
- **Oude notatie:** IVS14-1G\>A betekent hetzelfde, maar is geen officiële HGVS-notatie.

#### Veelgemaakte fouten

- c.1977-1 lezen als positie 1976 in het exon. Het minteken betekent intron.
- Het gevolg alleen op DNA-niveau beschrijven. De vraag gaat over mRNA, eiwit én patiënt.

### Bronnen bij Les 14

- Slides SNPs_lecture (les 14), Avans, LU1
- HGVS: [algemene regels](https://hgvs-nomenclature.org/stable/recommendations/general/), [nummering](https://hgvs-nomenclature.org/stable/background/numbering/), [substitutie](https://hgvs-nomenclature.org/stable/recommendations/DNA/substitution/), [deletie](https://hgvs-nomenclature.org/stable/recommendations/DNA/deletion/), [duplicatie](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/), [insertie](https://hgvs-nomenclature.org/stable/recommendations/DNA/insertion/), [allelen](https://hgvs-nomenclature.org/stable/recommendations/DNA/alleles/) en [eiwit, substitutie](https://hgvs-nomenclature.org/stable/recommendations/protein/substitution/), geraadpleegd 16 december 2026
- NCBI Gene [AMELX](https://www.ncbi.nlm.nih.gov/gene/265) en [HBB](https://www.ncbi.nlm.nih.gov/gene/3043) voor de domeinen in 14.8; InterPro [P68871](https://www.ebi.ac.uk/interpro/protein/UniProt/P68871/), geraadpleegd 16 december 2026
- Fenotypering: [Walsh et al. 2011 (IrisPlex)](https://pubmed.ncbi.nlm.nih.gov/20457092/) en [Walsh et al. 2013 (HIrisPlex)](https://pubmed.ncbi.nlm.nih.gov/22917817/)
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

> [!LET OP] Slagen
> Haal minstens 2 punten op **elk** criterium. Eén onvoldoende (1 punt) betekent geen VLD, ook als je totaal hoog genoeg is. De ondergrens voor het totaal is 14 punten.

## Aanpak eindopdracht

De stappen hieronder volgen de zeven rubriccriteria. Een officiële werkinstructie staat nog niet online, dus gen, soorten en tools kunnen nog veranderen.

Het doorlopende voorbeeld is menselijk bèta-globine (HBB). Het laat zien hoe een uitwerking eruitziet; je levert je eigen gen en eigen screenshots in. Alle getallen zijn gecontroleerd op 16 december 2026.

> [!NUT] Waar gebruik je het voor
> De eindopdracht is een volledige analyse zoals een onderzoekslab of een forensisch DNA-lab die maakt: gen vaststellen, verwanten zoeken, aligneren, een boom bouwen en alles zo vastleggen dat een ander het kan herhalen. Een deskundigenrapport over bijvoorbeeld soortidentificatie of overdracht van een virus heeft dezelfde opbouw.

### Voorbereiding

1.  Maak een map met submappen voor sequenties, alignments, bomen en screenshots.
2.  Maak een logboek met per stap: datum, database of tool, versie, zoekterm, instellingen en bestandsnaam.
3.  Maak een verslag met zeven hoofdstukken in de volgorde van de rubric.
4.  Spreek met jezelf korte sequentienamen af, zoals HBB_mens. Gebruik geen spaties.
5.  Maak screenshots waarop de zoekterm, de website en het resultaat zichtbaar zijn.

> [!TIP] Ensembl: nieuwe site en archief
> Sinds juli 2026 draait [www.ensembl.org](https://www.ensembl.org/) op een nieuw platform. Genpagina, transcripten en eiwitsequentie vind je daar (Deel 1). De tabellen **Paralogues**, **Orthologues** en de **Gene tree** staan nog in het [archief van release 116](https://jun2026.archive.ensembl.org/) (Deel 2). Noteer welke van de twee je gebruikt.

### Deel 1: Functie en identificatie van het gen

**Doel:** gen, gen-ID, locatie, aminozuursequentie en functie, op basis van Ensembl.

> [!NUT]
> Elk vervolg (primers, varianten, bomen) hangt af van het juiste gen in de juiste soort en de juiste assembly. In een forensisch of diagnostisch rapport vermeld je daarom altijd gen-ID, transcript en assembly; anders kan niemand je posities controleren.

#### Stappenplan

1.  Open [www.ensembl.org](https://www.ensembl.org/). Heb je alleen een sequentie gekregen? Zoek het gen dan eerst met BLAST (opdracht 12.13).

2.  Zoek op gennaam en kies de juiste soort (Human). Noteer bovenaan de genpagina: naam, Ensembl-ID, chromosoom, posities en streng (ring 1).
    ![Echte screenshot van de nieuwe Ensembl-genpagina van HBB: rode ring om de positie 11:5,225,464-5,229,395 in de genbalk](img/bioinformatica/e-1-stap-1.webp =1400x416)

3.  Zoek in de transcriptweergave het transcript met het label **MANE Select** (ring 2).
    ![Echte screenshot van Ensembl: rode ring om het label MANE Select bij het transcript van HBB](img/bioinformatica/e-1-stap-2.webp =1400x459)

4.  Klik op **Transcripts table** (ring 3).
    ![Echte screenshot van Ensembl: rode ring om de knop Transcripts table](img/bioinformatica/e-1-stap-3.webp =1400x328)

5.  Noteer in de tabel het transcript-ID van MANE Select, hier **ENST00000335295.4** (ring 4), en de lengte van het eiwit.
    ![Echte screenshot van de transcripttabel in Ensembl: rode ring om ENST00000335295.4](img/bioinformatica/e-1-stap-4.webp =1400x394)

6.  Klik op **Gene function**. Vink bij het MANE Select-eiwit **Protein sequence** aan (ring 5) en klik op **Download**. Je krijgt de aminozuursequentie als FASTA.
    ![Echte screenshot van het tabblad Gene function in Ensembl: eiwit van 147 aa met PANTHER- en Pfam-domein, rode ring om het vinkje Protein sequence naast Download](img/bioinformatica/e-1-stap-5.webp =1400x569)

7.  Lees de functie bij de genbeschrijving en de GO-termen. Controleer met NCBI Gene of UniProt (voor HBB: P68871).

8.  Schrijf de functie in 3 tot 5 zinnen in eigen woorden, met bronvermelding.

9.  Bewaar screenshots van de genpagina, de transcripttabel en de eiwitsequentie.

#### Voorbeelduitwerking

| Onderdeel    | HBB                                                                                |
|--------------|------------------------------------------------------------------------------------|
| Naam         | Hemoglobin subunit beta                                                            |
| Ensembl-ID   | ENSG00000244734                                                                    |
| NCBI Gene ID | 3043                                                                               |
| Locatie      | Chromosoom 11p15.4; 5.225.464 tot 5.229.395, reverse strand (GRCh38.p14)           |
| MANE Select  | ENST00000335295.4, gelijk aan NM_000518.5                                          |
| Eiwit        | 147 aminozuren, NP_000509.1 (Ensembl ENSP00000333994.3, UniProt P68871)            |
| Functie      | Vormt met alfa-globine het hemoglobine A dat zuurstof vervoert in rode bloedcellen |

NCBI geeft voor hetzelfde gen 5.225.464 tot 5.227.071. Ensembl telt langere transcripten mee. Noem zo'n verschil in je verslag; het laat zien dat je de bron hebt gecontroleerd.

#### Veelgemaakte fouten

- Verkeerde soort, bijvoorbeeld de muizenpagina openen via de zoekresultaten.
- Verouderde assembly GRCh37 (grch37.ensembl.org): andere coördinaten.
- Een ander transcript dan MANE Select gebruiken, waardoor eiwit en CDS niet bij elkaar passen.

### Deel 2: Paralogen en orthologen

**Doel:** vijf paralogen en de gevraagde orthologen, met zoekstrategie, motivatie en sequenties.

> [!NUT]
> Orthologen gebruik je om soorten te vergelijken; paralogen moet je kennen om ze niet per ongeluk mee te nemen. Een test of primer die specifiek één gen moet aantonen, controleer je altijd tegen de paralogen in dezelfde soort.

#### Stappenplan: overzicht op de nieuwe site

1.  Klik op de genpagina op **Gene relationships** (ring 1). De tabel **Homology** toont verwante genen met **% Protein similarity**, **% Coverage** en **Hit type** (RBBH = wederzijds beste hit, BH = beste hit).
    ![Echte screenshot van het tabblad Gene relationships op de nieuwe Ensembl-site: tabel Homology met 36 rijen, bovenaan chimpansee HBB met 100 procent, rode ring om de knop Gene relationships](img/bioinformatica/e-2-stap-1.webp =1400x613)

#### Stappenplan: paralogen in het archief

2.  Open dezelfde genpagina in [Ensembl release 116](https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000244734). Klik links onder Comparative Genomics op **Paralogues** (ring 1 in de afbeelding).

3.  Bekijk per gen **Target %id** en **Query %id** (ring 2) en de kolom Ancestral taxonomy.

4.  Kies vijf paralogen. Neem bij voorkeur nauwe en verre paralogen, zodat je boom duidelijke duplicaties toont.

5.  Klik op **Download paralogues** (ring 3) en kies FASTA. Download eiwit en coderend DNA.
    ![Schematische weergave van de tabel Paralogues in het Ensembl-archief release 116, met de echte waarden: ring 1 om Paralogues in het menu, ring 2 om de kolom Target %id, ring 3 om Download paralogues](img/bioinformatica/e-2-stap-2.webp =1400x1180)

6.  Controleer elke keuze met BLASTp tegen menselijke eiwitten (opdracht 12.13). Noteer E-value, query cover en identiteit. Schrijf per gen één zin motivatie.

#### Stappenplan: orthologen in het archief

7.  Klik links op **Orthologues** (ring 4). Bovenaan staat hoeveel orthologen van elk type er zijn (ring 5).

8.  Typ in het filtervak (ring 6) de soorten uit de opdracht.
    ![Schematische weergave van de tabel Orthologues in het Ensembl-archief: ring 4 om Orthologues, ring 5 om de telling 1-to-1: 12, 1-to-many: 26, many-to-many: 504, ring 6 om het filtervak](img/bioinformatica/e-2-stap-3.webp =1400x669)

9.  Lees het type: 1-to-1, 1-to-many of many-to-many. Kies bij voorkeur 1-to-1. Is er geen, leg dan uit welk gen je kiest en waarom.

10. Controleer de keuze in de **Gene tree** (ring 7): rode vierkantjes zijn duplicaties, blauwe soortvorming (opdracht 13.5).
    ![Schematische weergave van de Gene tree in het Ensembl-archief: ring 7 om Gene tree in het menu](img/bioinformatica/e-2-stap-4.webp =1400x786)

11. Download eiwit en coderend DNA van dezelfde transcripten.

#### Voorbeelduitwerking

Ensembl release 116 toont voor HBB 11 paralogen en 542 orthologen (12 1-to-1, 26 1-to-many, 504 many-to-many). De chimpansee-ortholoog ENSPTRG00000040047 is 1-to-1 en 100% identiek. De nieuwe site toont onder Gene relationships 36 rijen; dat is een andere selectie (beste hits per soort) en geen volledige lijst.

| Gen           | Relatie   | Ensembl Target / Query %id | Motivatie                             |
|---------------|-----------|----------------------------|---------------------------------------|
| HBD           | Paraloog  | 93,2 / 93,2                | Jongste duplicatie                    |
| HBE1          | Paraloog  | 75,5 / 75,5                | Embryonale vorm                       |
| HBG2          | Paraloog  | 73,5 / 73,5                | Foetale vorm                          |
| HBG1          | Paraloog  | 72,8 / 72,8                | Foetale vorm, vrijwel gelijk aan HBG2 |
| HBA1          | Paraloog  | 45,1 / 43,5                | Oude duplicatie, ander chromosoom     |
| Hbb-bt (muis) | Ortholoog | 80,3 (EMBOSS Needle)       | Scheidt duplicatie van soortvorming   |
| MB            | Outgroup  | 23,4 / 24,5                | Verste homoloog die nog aligneert     |

Target %id is het deel van het andere eiwit dat gelijk is aan HBB; Query %id het deel van HBB. Ze verschillen als de eiwitten niet even lang zijn (HBA1 heeft 142 aminozuren, MB 154).

#### Veelgemaakte fouten

- Twee transcripten van hetzelfde gen als paralogen tellen.
- Pseudogenen kiezen (in de tabel te herkennen aan het biotype).
- Eiwit en DNA van verschillende transcripten gebruiken.

### Deel 3: Twee multiple sequence alignments

**Doel:** één DNA-MSA en één eiwit-MSA, beide opgeschoond.

> [!NUT]
> Een boom is zo goed als de alignment eronder. In gepubliceerde forensische analyses staat daarom precies welke kolommen zijn verwijderd en waarom. Met de lengte voor en na opschonen kan een ander jouw dataset nabouwen.

#### Stappenplan

1.  Maak eiwit.fasta en cds.fasta met dezelfde genen in dezelfde volgorde.
2.  Controleer de CDS: begint met ATG, lengte deelbaar door drie, eindigt op een stopcodon. Verwijder het stopcodon bij alle sequenties.
3.  Controleer dat de vertaling van elke CDS gelijk is aan het eiwit.
4.  Aligneer het eiwit met MUSCLE, MAFFT of Clustal Omega (opdracht 12.15).
5.  Aligneer het DNA per codon, bijvoorbeeld met MUSCLE (Codons) in MEGA (opdracht 13.6).
6.  Maak een screenshot van beide ruwe alignments.
7.  Verwijder uiteinden waar niet alle sequenties aanwezig zijn.
8.  Verwijder kolommen met vooral gaps. Verwijder bij DNA altijd hele codons.
9.  Noteer de lengte voor en na opschonen en de regel die je hebt gebruikt.
10. Maak een screenshot van beide opgeschoonde alignments.

#### Voorbeelduitwerking

| Alignment | Voor opschonen | Na opschonen | Regel                             |
|-----------|----------------|--------------|-----------------------------------|
| Eiwit     | 155 kolommen   | {groen:140 kolommen} | Elke kolom met een gap verwijderd |
| DNA       | 465 kolommen   | {groen:420 kolommen} | Elk codon met een gap verwijderd  |

Controle: 465 = 3 × 155 en 420 = 3 × 140. Dat het DNA precies drie keer zo lang is als het eiwit, bewijst dat het leesraam heel is gebleven.

#### Veelgemaakte fouten

- Genomisch DNA met introns gebruiken in plaats van de CDS.
- DNA aligneren zonder codons, waardoor gaps midden in een codon vallen.
- Zoveel verwijderen dat er weinig informatie overblijft.

### Deel 4: Analyse van de alignments

**Doel:** uitleggen waarom sommige regio's beter aligneren dan andere.

> [!NUT]
> Geconserveerde posities zijn functioneel belangrijk. Die kennis gebruik je bij het beoordelen van een variant (opdracht 14.8) en bij het kiezen van een plek voor primers die in meerdere soorten moeten werken.

#### Stappenplan

1.  Kies twee goed en twee slecht alignende regio's en noteer de kolomnummers.
2.  Beschrijf per regio wat je ziet: identiek, vergelijkbaar of gaps.
3.  Zoek op of de regio in een domein, bindingsplaats of signaalpeptide ligt, met InterPro of UniProt.
4.  Verklaar conservering: een verandering schaadt de functie, dus selectie verwijdert haar.
5.  Verklaar variatie: weinig functionele druk, een andere functie na duplicatie, of een insertie of deletie.
6.  Vergelijk DNA en eiwit. Derde codonposities variëren vaker, omdat veel veranderingen daar synoniem zijn.
7.  Beoordeel of de slechte regio's een biologische oorzaak hebben of een alignmentfout zijn.

#### Voorbeelduitwerking

De kolomnummers verwijzen naar de eiwitalignment in opdracht 12.15.

- **Goed, kolom 62 tot 70:** het motief KVKAHGKKV, met in kolom 66 de distale histidine. Die ligt bij het heem en stabiliseert gebonden zuurstof. Een verandering zou de functie direct schaden.
- **Goed, kolom 91 tot 106:** het gebied LSELHCDKLHVDPENF in de bèta-achtige globines, met in kolom 95 de proximale histidine die het heemijzer bindt. Die histidine is in alle acht sequenties gelijk, ook in MB.
- **Slecht, kolom 51 tot 56:** HBA1 mist zes aminozuren die de bèta-achtige globines wel hebben. Dit is een insertie of deletie tussen de alfa- en bètalijn, geen alignmentfout, want de omgeving past wel.
- **Slecht, het C-terminale uiteinde:** MB is zes aminozuren langer (ELGFQG). Dit deel is verwijderd, omdat de andere sequenties daar geen gegevens hebben.

#### Veelgemaakte fouten

- Alleen beschrijven ("hier zijn veel sterretjes") zonder biologische verklaring.
- Elke gap als fout van het programma zien.

### Deel 5: Twee fylogenetische bomen

**Doel:** een DNA-boom en een eiwitboom met outgroup, clades en duplicatiepunten.

> [!NUT]
> Twee bomen uit hetzelfde materiaal, met DNA en met eiwit, zijn een controle op elkaar. Komt een groepering in beide terug, dan is zij robuuster. In de HIV-zaken werden om dezelfde reden twee genen en meerdere methoden gebruikt ([Metzker et al. 2002](https://pubmed.ncbi.nlm.nih.gov/12388776/)).

#### Stappenplan

1.  Volg opdracht 13.6 voor de DNA-MSA en herhaal dit voor de eiwit-MSA.
2.  Laat MEGA per dataset apart het beste model kiezen.
3.  Gebruik voor beide bomen dezelfde methode en hetzelfde aantal bootstraps.
4.  Plaats de root op de outgroup.
5.  Markeer elke clade met een kleur of haak en geef die een naam.
6.  Markeer elke node als duplicatie of soortvorming, volgens opdracht 13.5.
7.  Zet onder elke boom: aantal sequenties, aantal posities, methode, model, aantal bootstraps en betekenis van de schaal.
8.  Controleer of alle namen leesbaar zijn op A4.

#### Voorbeelduitwerking

![DNA-boom en eiwitboom van de globinefamilie naast elkaar: muis-Hbb staat in de twee bomen op een andere plek](img/bioinformatica/e-5-bomen.webp =1344x806)

*Figuur: oefenvoorbeeld globinefamilie · 8 sequenties, 1.000 bootstraps. In de DNA-boom markeert een blauw vierkantje een duplicatie en een oranje rondje een soortvorming.*

De outgroup MB splitst in beide bomen als eerste af. De clades HBB met HBD en HBG1 met HBG2 komen in beide bomen terug. In de eiwitboom zijn de nodes niet gemarkeerd, omdat de plaats van muis-Hbb daar niet past bij de bekende duplicatiegeschiedenis.

De voorbeeldbomen zijn berekend met neighbour-joining op de opgeschoonde alignments. MEGA met maximum likelihood kan andere waarden geven.

#### Veelgemaakte fouten

- Twee bomen met verschillende methoden maken en dan de verschillen aan DNA of eiwit toeschrijven.
- Geen legenda bij kleuren of symbolen.

### Deel 6: Analyse van de fylogenie

**Doel:** verschillen tussen DNA- en eiwitboom verklaren en de outgroup onderbouwen.

> [!NUT]
> Een deskundige moet kunnen uitleggen waarom twee analyses verschillen en welke betrouwbaarder is. Dat is precies wat dit deel vraagt: niet alleen beschrijven, maar beoordelen.

#### Stappenplan

1.  Leg beide bomen naast elkaar en vergelijk eerst de topologie, niet de taklengte.
2.  Noteer welke clades in beide bomen voorkomen.
3.  Noteer welke genen van plaats wisselen.
4.  Vergelijk de bootstrapwaarden bij die plekken.
5.  Verklaar het verschil: synonieme veranderingen, verzadiging, weinig posities of een lange tak.
6.  Vergelijk met de Gene tree van Ensembl en de bekende soortverwantschap.
7.  Kies welke boom je betrouwbaarder vindt en geef een reden.
8.  Onderbouw de outgroup: homoloog, buiten de groep en nog goed te aligneren.

#### Voorbeelduitwerking

- **Overeenkomst:** beide bomen groeperen HBB met HBD en HBG1 met HBG2.
- **Verschil:** in de DNA-boom hoort muis-Hbb bij HBB en HBD, met bootstrap 84. In de eiwitboom staat muis-Hbb buiten alle menselijke bèta-achtige genen, met bootstrap 93.
- **Verklaring:** de DNA-boom past bij de bekende volgorde. De bèta- en gammalijn splitsten vóór mens en muis uit elkaar gingen. De eiwitdataset heeft maar 140 posities en mist alle synonieme verschillen.
- **Les:** een hoge bootstrapwaarde bewijst niet dat een clade klopt. De eiwitboom geeft hier met 93% steun een onwaarschijnlijke plaats.
- **Outgroup:** MB is homoloog, ligt buiten de hemoglobines en deelt 21 tot 27% identiteit met de groepsleden, terwijl die onderling minstens 34% delen (Clustal Omega). Verder weg zou het alignment onbetrouwbaar worden.

#### Veelgemaakte fouten

- Taklengtes vergelijken voordat je de topologie hebt vergeleken.
- De boom met de hoogste bootstrapwaarden automatisch de beste noemen.

### Deel 7: Bewijs en rapportage

**Doel:** een verslag waarin een ander elke stap kan herhalen.

> [!NUT]
> Herhaalbaarheid is de kern van een forensisch rapport: een tweede deskundige moet met jouw gegevens tot hetzelfde resultaat komen. Datum, versie en instellingen zijn daarom geen bijzaak.

#### Stappenplan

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

#### Veelgemaakte fouten

- Screenshots zonder onderschrift of zonder zichtbare zoekterm.
- Geen versie of datum bij een database: de resultaten veranderen per release.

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
- Mag je de nieuwe Ensembl-site gebruiken, of moet het het archief van release 116 zijn?
- Komt les 14 (SNPs en HGVS) terug in de eindopdracht? Het lesoverzicht zegt van wel, maar de rubric heeft er geen criterium voor.
- Welk bestandsformaat en welke omvang worden verwacht?
- Klopt 19 januari, en niet 18 januari?

Stel je vragen aan de LU1-coördinator via Brightspace.

## Bronnen

**Brightspace, BML-B DNA toolbox, kraak de code 2026-27 P2 (geraadpleegd 16 december 2026)**

- [Algemene informatie LU1](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233504) en de pagina's Belangrijke data LU1 en Activiteiten deadlines
- [Week 6 - Les 11 Databases](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233470), inclusief de onderliggende opdrachtpagina's en de verwerkende opdracht les 11
- [Eindopdracht](https://brightspace.avans.nl/d2l/le/lessons/328921/lessons/2233474) en de [inlevermap met rubric](https://brightspace.avans.nl/d2l/lms/dropbox/user/folder_submit_files.d2l?db=234213&grpid=0&isprv=&bp=0&ou=328921)
- [Mededeling verplichte aanwezigheid, 8 december 2026](https://brightspace.avans.nl/d2l/le/news/328921/216784/view?ou=328921)

**Slides van de module (Avans, niet openbaar)**

- Les 1 Voorkennis DNA, periode 2 (lesindeling en toetsing)
- Les_11_databases
- Les_12_BLAST
- Les12_phylogeny (les 13)
- SNPs_lecture (les 14)
- Samenvatting DNA2, hele module (uitgebreide theorie en correcties op de slides); in deze app de tab Verslag

**Databases en tools (geraadpleegd 16 december 2026)**

- NCBI Gene: [AMELX](https://www.ncbi.nlm.nih.gov/gene/265), [AMELY](https://www.ncbi.nlm.nih.gov/gene/266) en [HBB](https://www.ncbi.nlm.nih.gov/gene/3043); NCBI [E-utilities](https://www.ncbi.nlm.nih.gov/books/NBK25501/)
- NCBI Nucleotide: [NM_001142.2](https://www.ncbi.nlm.nih.gov/nuccore/NM_001142.2), [NG_012040.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_012040.2) (AMELX) en [NG_008011.2](https://www.ncbi.nlm.nih.gov/nuccore/NG_008011.2) (AMELY)
- NCBI Nucleotide, globines: NM_000518.5, NM_000519.4, NM_000559.3, NM_000184.3, NM_005330.4, NM_000558.5, NM_005368.3 en NM_008220.5
- Ensembl: [nieuwe site, HBB](https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000244734), [release 116: paralogen van HBB](https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Paralog?g=ENSG00000244734), [orthologen van HBB](https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Ortholog?g=ENSG00000244734), de [Ensembl REST API](https://rest.ensembl.org/) en het [overzicht van archiefsites](https://www.ensembl.org/help/articles/archives)
- Ensembl: [Gene tree Help](https://plants.ensembl.org/Help/View?id=137), [Paralogues](https://mart.ensembl.org/Help/View?id=136), [Orthologues](https://mart.ensembl.org/Help/View?id=135) en [oefening met homologen](https://training.ensembl.org/text_module/salmon_homologues_walkthrough)
- EMBL-EBI: [Job Dispatcher](https://www.ebi.ac.uk/jdispatcher/docs/), [Simple Phylogeny FAQ](https://www.ebi.ac.uk/jdispatcher/docs/faqs/phylogeny/) en [InterPro](https://www.ebi.ac.uk/interpro/)
- MEGA: [stappen van het James White Laboratory, Rutgers](https://sites.rutgers.edu/james-white-laboratory/phylogenetic-tree-construction/) en [Hall 2013, Molecular Biology and Evolution](https://academic.oup.com/mbe/article/30/5/1229/992850)
- HGVS: [regels voor varianten](https://hgvs-nomenclature.org/stable/recommendations/general/) en [regels voor duplicaties](https://hgvs-nomenclature.org/stable/recommendations/DNA/duplication/)
- NCBI: [missie en organisatie](https://ncbi.nlm.nih.gov/home/about/mission/)

**Artikelen**

- Amelogenine: [Sullivan et al. 1993](https://pubmed.ncbi.nlm.nih.gov/8251166/), [Mannucci et al. 1994](https://pubmed.ncbi.nlm.nih.gov/8038111/), [Mannucci et al. (ISFG)](https://isfg.org/downloads/AFH/978-3-642-78782-9_086.pdf), [NIST STRBase](https://strbase-archive.nist.gov/Amelogenin.htm) en [Genetic Markers for Sex Identification](https://bahan-ajar.esaunggul.ac.id/ibk582/wp-content/uploads/sites/1689/2020/01/14.-Genetic-marker-for-sex-identification-in-forensi-dna-analysis.pdf)
- Soortidentificatie: [Dalton en Kotze 2011](https://pubmed.ncbi.nlm.nih.gov/21277124/)
- Forensische fylogenie: [Metzker et al. 2002](https://pubmed.ncbi.nlm.nih.gov/12388776/), [Scaduto et al. 2010](https://pubmed.ncbi.nlm.nih.gov/21078965/); cholera Haïti: [Hendriksen et al. 2011](https://pubmed.ncbi.nlm.nih.gov/21862630/)
- Fenotypering: [Walsh et al. 2011](https://pubmed.ncbi.nlm.nih.gov/20457092/) en [Walsh et al. 2013](https://pubmed.ncbi.nlm.nih.gov/22917817/)

**Eigen berekeningen en afbeeldingen**

Exonlengtes, primerposities, PCR-producten, E-values, HGVS-codes, globine-alignments en voorbeeldbomen zijn voor dit document nagerekend met bovenstaande sequenties, op 16 december 2026, met BLAST+ 2.12, Clustal Omega 1.2.4 en EMBOSS 6.6. De echte screenshots zijn gemaakt op de NCBI-startpagina, de nieuwe Ensembl-site en InterPro; de overige afbeeldingen zijn schematische weergaven met dezelfde gegevens (zie Zo lees je deze pagina). De scripts staan in de map tools van deze repository. Algemene achtergrond over de werking van globines, splicing en laminine 332 komt uit algemene vakkennis en is niet per zin van een bron voorzien.
