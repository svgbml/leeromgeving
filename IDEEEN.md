# Ideeën: functies en performance

**Stand 17-11-2026:** alle nummers zijn gebouwd, behalve 43, 44, 47, 48, 54 en 61 (niet gekozen) en 65 (zie daar).
32 is af: alle 71 slidebestanden hebben een link en openen in de app. Zeg welke nummers je nog wilt ("voeg 43 en 54 toe"). Grootte: **S** = een paar uur, **M** = een dag, **L** = meerdere dagen.
Alles blijft statisch (GitHub Pages, geen server) tenzij er "server" bij staat.

---

## A. Leren en herhalen

1. **FSRS-herhaalschema** (M): het moderne algoritme van Anki in plaats van SM-2 → ±20–30% minder herhalingen voor hetzelfde onthouden. Past achter `src/domain/srs.js`.
2. **Omgekeerde kaarten** (S): uitleg → begrip als tweede richting → dubbel zoveel oefening uit dezelfde data.
3. **Typ-het-antwoord-modus** (M): begrip intypen, met tolerantie voor typfouten (Levenshtein) → actiever dan alleen omdraaien.
4. **Clozekaarten** (M): `{{c1::…}}` in een uitleg maakt invulkaarten → goed voor reeksen en definities.
5. **Ongedaan maken** (S): `Z` draait de laatste beoordeling terug → minder frustratie bij een misklik.
6. **Kaart markeren met ster** (S): plus filter "Gemarkeerd" in lijst, flashcards en toets.
7. **Eigen notitie per kaart** (S): ezelsbruggetje onder de uitleg, alleen voor jou → meegenomen in export.
8. **Herhalen over alle modules** (M): één sessie met alle kaarten die klaarstaan → jaar 2 bouwt voort op jaar 1.
9. **"Leer deze les"-modus** (S): vanuit een les direct alle nieuwe kaarten van die les, zonder daglimiet.
10. **Slimme volgorde** (S): nieuwe kaarten in de volgorde van de slides in plaats van willekeurig → bouwt logisch op.
11. **Verwante kaarten** (M): onder elke kaart "zie ook" met kaarten die dezelfde termen noemen → verbanden zien.
12. **Begrippen automatisch linken** (M): komt een ander begrip in de uitleg voor, dan wordt het een link met popover.
13. **Moeilijke kaarten herschrijven** (S): een kaart die 4× fout ging krijgt een melding "maak hem kleiner" plus een knop om een notitie toe te voegen.
14. **Dagdoel** (S): "vandaag 30 kaarten" met een ring die volloopt op Vandaag.

## B. Oefentoets

15. **Examensimulatie** (M): geen feedback tot het eind, vrij heen en terug, vragen markeren, één totale timer → zoals Remindo.
16. **Toets onderbreken en hervatten** (S): een lopende toets blijft bewaard na herladen (open bug #7).
17. **Foutenboek** (S): alles wat je fout had in één lijst, met de knop "zet in flashcards van vandaag".
18. **Toets opnieuw met dezelfde vragen** (S): "Probeer opnieuw" met exact dezelfde set → zie je groei.
19. **Gedeelde toets via link** (S): `#/toets?seed=…` geeft iedereen dezelfde vragen → oefenen met je studiegroep.
20. **Betere afleiders** (M): voorkeur voor kaarten uit dezelfde les met overlappende woorden → moeilijker en realistischer.
21. **Hulp bij open vragen** (M): sleutelwoorden van elk kernpunt die in je antwoord staan worden alvast aangevinkt → sneller en eerlijker nakijken.
22. **Normering instellen** (S): cesuur 55% of eigen norm, plus "gokcorrectie" voor meerkeuze.
23. **Vraagtype "zet in volgorde"** (M): stappen van een protocol (PCR, Western blot) slepen in de juiste volgorde.
24. **Vraagtype "koppel"** (M): vier begrippen aan vier omschrijvingen koppelen.
25. **Rekenvragen** (L): getallen per poging willekeurig (verdunningen, molariteit, Ct-waarden) met nakijken binnen een marge.
26. **Afbeeldingsvragen** (M): eigen figuren in `img/` met aanwijsvlakken ("klik op het periplasma").
27. **Toetsdatum + aftellen** (S): per module de toetsdatum; Vandaag toont "nog 12 dagen" en het tempo dat nodig is.
28. **Studieplanner** (M): verdeelt de nog niet geleerde kaarten over de dagen tot de toets.

## C. Inhoud en kwaliteit

29. **"Meld een fout" per kaart** (S): venstertje in de site zelf; de melding komt met id, module en tekst bij Instellingen › Meldingen te staan.
30. **Kwaliteitsrapport per module** (S): korte uitleg, dubbele begrippen, onderwerpen met < 4 kaarten, kaarten zonder bron → in CI.
31. **Handmatige correcties apart bewaren** (M): `<module>.overrides.json` zodat opnieuw genereren uit slides je fixes niet wist.
32. **Slidelinks invullen** (S): de vier modules zonder Drive-links (bug #11). *Gebouwd: alle 71 slidebestanden gekoppeld; ze openen in een afgeschermde viewer in de app zonder de Drive-pagina met de eigenaar (zie README › Slides en privacy).*
33. **Zoekresultaten markeren** (S): gevonden woord geel in de begrippenlijst.
34. **Filters in de URL** (S): `#/begrippen?les=3&q=dna` → herladen en delen werkt.
35. **Printversie** (S): nette begrippenlijst als pdf of op papier.
36. **Export naar Anki/CSV** (S): voor wie Anki al gebruikt.
37. **Woordenlijst Engels ↔ Nederlands** (M): veel slides mengen talen; toon de vertaling bij het begrip.
38. **Mindmap per les** (L): begrippen als netwerk via de automatische links uit 12.

## D. Motivatie

39. **Reeks (streak) en heatmap** (S): kalender met studiedagen, zoals GitHub → elke dag een beetje.
40. **Cijfertrend** (S): lijntje van je laatste toetsen per module.
41. **Mijlpalen** (S): korte felicitatie (met confetti) bij 100 beheerste kaarten, eerste 8+, 7 dagen op rij.
42. **Weekoverzicht** (S): maandag een samenvatting: geleerd, beheerst, zwakste onderwerp.
43. **Focus-timer** (S): pomodoro van 25 minuten bovenin, telt mee in de heatmap.

## E. Samen en synchronisatie

44. **Alle modules in één export** (S): één bestand voor alle voortgang, plus automatische back-up-herinnering.
45. **Sync via bestand** (M): File System Access API schrijft voortgang naar een map in OneDrive/Drive → automatisch op elk apparaat.
46. **Sync via GitHub Gist** (M): met een eigen token; geen server nodig.
47. **QR-code overzetten** (M): voortgang van laptop naar telefoon via een QR-code (gecomprimeerd).
48. **Studiegroep-scorebord** (L, server): gedeelde ranglijst per toets-seed.

## F. Interface en animaties

49. **Swipe op telefoon** (M): kaart naar links = Opnieuw, rechts = Goed, omhoog = Makkelijk, met meebewegende kaart.
50. **Onderste tabbalk op telefoon** (S): navigatie bij je duim; moduleknop in een uitschuifpaneel.
51. **Sneltoetsen-overzicht** (S): `?` toont alle toetsen.
52. **Echte 3D-flip** (S): voor- en achterkant tegelijk in de DOM, zodat de kaart echt omdraait in plaats van in te draaien.
53. **Gedeeld-element-overgang** (S): een dashboardkaart "vliegt" naar de module bij het openen (View Transitions met namen).
54. **Geluidseffecten** (S): zacht tikje bij goed en fout, standaard uit.
55. **Lettergrootte en dyslexievriendelijk lettertype** (S): instelling onder in de pagina.
56. **Focusmodus** (S): kop en voet verbergen tijdens flashcards en toets.
57. **Hoog-contrastthema** (S): naast licht en donker.

## G. App en offline

58. **Installeerknop** (S): "Zet op beginscherm" zodra de browser dat aanbiedt (`beforeinstallprompt`).
59. **PNG- en maskable-iconen** (S): iOS gebruikt geen SVG-icoon.
60. **"Nieuwe versie beschikbaar"** (S): melding met herlaadknop als de service worker een update heeft.
61. **Herinnering via melding** (M): dagelijkse notificatie "15 kaarten klaar" (Notification API, werkt als app geïnstalleerd is).
62. **Deel-doel** (S): tekst delen naar de app opent zoeken in de begrippenlijst (Web Share Target).

---

## H. Performance (gemeten op 17-11-2026)

Uitgangssituatie: zes moduledata-bestanden van samen **1,32 MB** (1,19 MB zonder inspringing), lettertype 92 kB.
Vandaag laadt **alle zes** voor de samenvatting. Een toets van 40 vragen bouwen kost 7–42 ms in Node
(op een telefoon reken ×3–5). Zoeken in 400 kaarten: 0,3–2,6 ms per toetsaanslag.

63. **Samenvatting apart** (M): CI schrijft per module een klein `index`-bestand (ids, onderwerpen, lessen, aantallen, lesinfo) → Vandaag laadt ±40 kB in plaats van 1,3 MB.
64. **Data zonder inspringing en zonder `module` per kaart** (S): −10% (−130 kB); de `module`-tekst staat nu op elke kaart (64 kB samen).
65. **Precompressie** (S): CI maakt `.br`-bestanden. *Niet gebouwd: GitHub Pages serveert geen eigen .br-bestanden; Pages comprimeert zelf al met gzip. Kan pas bij een andere host (bijv. Cloudflare Pages).*
66. **Lijst virtualiseren of `content-visibility: auto`** (S): de begrippenlijst tekent nu tot 400 kaarten in één keer; met `content-visibility` slaat de browser het tekenen buiten beeld over → snellere eerste weergave.
67. **Zoekindex vooraf** (S): `plain()` van elke kaart één keer berekenen bij het laden in plaats van per toetsaanslag.
68. **Event delegation** (S): één klik-luisteraar op `main` in plaats van luisteraars per knop na elke render.
69. **Gedeeltelijk hertekenen** (M): bij een flashcard alleen de kaart vervangen, niet kop, filters en meter.
70. **Toetsgenerator in een Web Worker** (M): bouwt de toets naast de pagina → geen hapering op trage telefoons.
71. **Afleiders vooraf berekenen** (M): CI bewaart per kaart de beste kandidaat-afleiders → `makeMC` wordt een opzoeking.
72. **Stale-while-revalidate** (S): data meteen uit de cache tonen en op de achtergrond verversen, in plaats van eerst het netwerk → direct openen, ook op slechte wifi.
73. **Alleen gekozen module vooraf cachen** (S): nu installeert de service worker alle 1,3 MB bij het eerste bezoek; beter: kern + gekozen module, de rest pas als je hem opent (of op wifi, met `navigator.connection`).
74. **Variabel lettertype** (S): één variabel Plex-bestand in plaats van vier gewichten (92 kB → ±50 kB), alleen 400 vooraf laden.
75. **localStorage minder vaak schrijven** (S): voortgang bij elke beoordeling helemaal opnieuw wegschrijven groeit mee met je geschiedenis; bundelen per seconde of naar IndexedDB.
76. **Prestatiebudget in CI** (S): Lighthouse CI faalt als de eerste weergave > 1,5 s of de data > grens → performance blijft goed.
77. **`modulepreload`** (S): `<link rel="modulepreload">` voor `src/domain/*.js` → de modules laden parallel in plaats van na elkaar.
78. **Prefetch van de volgende stap** (S): tijdens het lezen van een vraag de volgende alvast opbouwen.

## I. Ontwikkelen

79. **Views verder opsplitsen** (M): `begrippen`, `flashcards`, `toets` en `voortgang` als losse bestanden in `src/views/`, net als `vandaag.js`.
80. **End-to-end-tests** (M): Playwright klikt door dashboard, flashcards en toets in CI.
81. **Toegankelijkheidscontrole in CI** (S): axe-core op elke pagina.
82. **Voorbeeldmodule voor bijdragers** (S): kleine nep-module + uitleg, zodat medestudenten eigen modules kunnen aanleveren.

---

## Nieuwe ideeën 83–194 (december 2026)

**[gekozen]** = staat op de bouwlijst. Eigen figuren tekent Claude zelf (`tools/maak-figuren.js`); een tekenstudio (186) komt daarom als laatste.

Ook gekozen, zonder nummer: toetsvragen op een herhaalschema, "Hoe zeker ben je?", toetswijzers voor de andere vijf modules, labtimers, labrekenhulp, afvinkbare protocolstappen, zwakke-plekkensessie, twee begrippen vergelijken en deadlines in de agenda (.ics).

### Flashcards

83. Read cards aloud, with English terms pronounced properly (S)
84. Image cards: cover a label in a figure and name it (M) **[gebouwd: plaatjes in de flashcards]**
85. Listen mode: question, pause, answer, for on the bike (M) **[gekozen]**
86. Bury a card until tomorrow (S) **[gekozen]**
87. Suspend cards you never want to see again (S) **[gekozen]**
88. Explain a term in your own words, then compare with the card (S) **[gekozen]**
89. Quick round: 10 cards in 2 minutes (S) **[gekozen]**
90. Import your own CSV or Anki deck (M) **[gekozen]**
91. Your own tags on cards, such as "tentamen" (S) **[gekozen]**
92. See when each card comes back, and why (S) **[gekozen]**

### Oefentoets

93. Pre-test before a lesson, to see what you already know (M) **[gekozen]**
94. Mixed toets across several modules (M) **[gekozen]**
95. Hints in steps, each costing part of the points (M) **[gekozen]**
96. Explain why each wrong option is wrong (L) **[gekozen]**
97. "Find the mistake" in a protocol or calculation (M) **[gekozen]**
98. Fill in a table or diagram as a question type (M) **[gekozen]**
99. Read values from a graph or standard curve (M) **[gekozen]**
100. Time per question afterwards: where were you slow? (S) **[gekozen]**
101. Compare two attempts at the same toets (S) **[gekozen]**
102. Print a toets with a separate answer sheet (S) **[gekozen]**
103. Calculation drills, one type at a time (S) **[gekozen]**
104. Mark a question as "bad question" from the result page (S) **[gekozen]**

### Lab

105. Lab journal per session, exported as a document (M)
106. Photos in the journal, stored only on your device (M)
107. Standard curve tool: enter values, get the line, R² and unknowns (M)
108. Statistics helper: mean, SD, t-test and which test fits (M)
109. Error bars and simple graphs from your own data (M)
110. 96-well plate planner (M)
111. Gel planner: lanes, ladder and expected bands (M)
112. Growth curve tool: doubling time from OD values (S)
113. Buffer calculator with pH and pKa (S)
114. Unit converter: M, mg/mL, %, ×, bp to Da (S)
115. Centrifuge converter: rpm to g (S)
116. Colony count to CFU/mL, with dilution series (S)
117. "What went wrong?" guide per technique (M)
118. Packing list for tomorrow's lab session (S)
119. Night-before quiz on the protocol (M)
120. Large-text mode for reading at the bench (S)

### Bio-informatica and DNA

121. Primer checker: Tm, GC%, hairpins and dimers (M)
122. Virtual PCR: paste a sequence and primers, get the product (M)
123. Virtual restriction digest with a drawn gel (M)
124. Practise reading Sanger peaks (M)
125. Codon table with a translation game (S)
126. Practise reading BLAST results (M)
127. Pedigree practice: work out how a trait is inherited (M)
128. CRISPR guide finder for a short sequence (M)

### Learning visually

129. Step-through animations for PCR, Western blot and ELISA (L) **[gekozen]**
130. Clickable cell with links to the right cards (M) **[gebouwd: celverkenner]**
131. Metabolic pathways you fill in yourself (L) **[gekozen]**
132. Interactive enzyme kinetics: move Km and Vmax (M) **[gekozen]**
133. Amino acid trainer: structure, letter and property (M) **[gekozen]**
134. Technique picker: which method answers this question? (M) **[gekozen]**
135. One-page summary sheet per lesson, printable (M) **[gekozen]**

### Planning and motivation

136. Study plan across all modules, with free days (M) **[gekozen]**
137. "I only have 10 minutes" button on Vandaag (S) **[gekozen]**
138. Catch-up plan after a missed week (S) **[gekozen]**
139. Streak freeze for holidays (S) **[gekozen]**
140. Mastery map: all topics coloured by how well you know them (M) **[gekozen]**
141. Exam-week mode: only the coming toetsen (S)
142. Year overview of what you studied (S)

### Project and PPO

143. Self-score against the rubric, with progress over time (M)
144. STARR template for reflections (S)
145. Report checker: missing captions, units, references (M)
146. APA reference from a DOI (M)
147. Who does what: task list per project group, shared as a file (M)

### App and upkeep

148. Search everything at once: cards, protocols, videos and verslagen (M) **[gekozen]**
149. "Recently viewed" list (S) **[gekozen]**
150. Tour for first-time users (S) **[gekozen]**
151. "What's new" after an update (S) **[gekozen]**
152. Automatic check for dead links and videos (S) **[gekozen]**

### A special page per module, like the plasmid builder

**De cel**

153. Membrane simulator: change salt and sugar, watch water, ions and pumps move (M) **[gekozen]**
154. Mitosis and meiosis player: drag chromosomes, step through the phases, see the DNA amount change (M) **[gekozen]**
155. Bacteria identifier: do virtual tests (Gram, katalase, oxidase, MacConkey) until you know the species (M) **[gekozen]**
156. Virtual Gram stain: skip a step and see what goes wrong (S) **[gekozen]**
157. Photosynthesis and respiration machine: follow electrons and count ATP (L) **[gekozen]**
158. Virtual microscope: choose a lens, focus and recognise the cell (M) **[gekozen]**

**Biomoleculen en labveiligheid**

159. Molecule builder: link sugars, amino acids or fatty acids, and watch water split off (L) **[gekozen]**
160. Virtual lab safety room: find the 15 mistakes (M) **[gekozen]**
161. GHS trainer: pictograms, H-phrases and what to wear (S)
162. pH lab: titrate acid and base with a live curve (M) **[gekozen]**

**Eiwitten in de praktijk**

163. Protein folder: hydrophobic and charged amino acids fold as you change pH and heat (L) **[gekozen]**
164. Purification lab: pick columns in the right order and watch purity and yield (L) **[gekozen]**
165. Virtual SDS-PAGE: load samples, run the gel, estimate the mass (M) **[gekozen]**

**DNA ontrafeld**

166. PCR machine: set temperatures and cycles, see what the gel shows (M) **[gekozen]**
167. From gene to protein: change one base and see the effect (M) **[gekozen]**
168. Punnett and cross simulator with hundreds of offspring (M) **[gekozen]**

**Eiwitten in interactie**

169. Antibody explorer: parts, classes and binding (M) **[gekozen]**
170. ELISA builder: choose direct, indirect or sandwich, and see why a mistake gives no signal (M) **[gekozen]**
171. Binding lab: change Kd and concentration, watch the curve (M) **[gekozen]**

**DNA kraak de code**

172. Cloning simulator: cut, ligate, transform and pick the right colony (L) **[gekozen]**
173. CRISPR lab: place a guide, cut, and choose the repair (M) **[gekozen]**
174. Sequencing race: Sanger, Illumina and Nanopore side by side (M) **[gekozen]**

### Verslagen

175. Side column on wide screens with terms, notes and mini-graphics (M) **[gekozen]**
176. Click a part of a graphic to read about it (M) **[gekozen]**
177. Graphics that build up step by step as you scroll (M) **[gekozen]**
178. Short questions between paragraphs, with instant feedback (M) **[gekozen]**
179. Highlight text in colours and add your own notes (M) **[gekozen]**
180. Three reading levels: short, normal and in depth (L) **[gekozen]**
181. Hover over a term to see its flashcard (S) **[gekozen]**
182. "Make a flashcard from this sentence" (S) **[gekozen]**
183. Reading progress per lesson, and "continue where you stopped" (S) **[gekozen]**
184. Poster view: a whole lesson on one page of graphics (L) **[gekozen]**
185. Compare tables you fill in before the answer appears (M) **[gekozen]**

### Making your own graphics

186. Graphics studio: drag cells, proteins, DNA and tubes onto a canvas and add arrows (L) **[gekozen]**
187. Icon library in one style, usable in every verslag (M) **[gekozen]**
188. Protocol to picture: turn protocol steps into a flow diagram (M) **[gekozen]**
189. Download a graphic as PNG or SVG for your own report (S)
190. Label quiz made automatically from every graphic (M) **[gebouwd: plaatjes in de flashcards]**

### Games and scenarios

191. Lab detective: a failed experiment, clues, and you find the cause (M) **[gekozen]**
192. Patient case: choose tests and make the diagnosis (L) **[gekozen]**
193. Escape room per module with puzzles from the lessons (L)
194. Shrink trip: travel through the cell as a protein, from ribosoom to membrane (M)
