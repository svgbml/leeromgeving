// Microscopiequiz (#96): getekende preparaten (preparaten.js) en foto's met een vrije licentie die al in de
// app zaten (img/toets, met maker en licentie). Per beeld: wat is het, waaraan zie je het, welke kleuring.
import { svgPreparaat, TEKEN } from "./preparaten.js";
import { esc } from "../text.js";
import { kies, opties } from "./kern.js";

export const GROEPEN = [["weefsel", "Weefsels"], ["bloed", "Bloedcellen"], ["bacterie", "Bacteriën"], ["cel", "Losse cellen en planten"], ["em", "Elektronenmicroscopie"], ["kleuring", "Kleuringen"]];

// id, groep, naam, kenmerk (goed bij "waaraan herken je dit"), kleuring, uitleg, lijkt (ids waar je het mee verwart)
const T = (id, groep, naam, kenmerk, kleuring, uitleg, lijkt) => ({ id, groep, naam, kenmerk, kleuring, uitleg, lijkt });
export const beelden = [
  T("plaveisel-1", "weefsel", "Eenlagig plaveiselepitheel", "Eén laag heel platte cellen met platte kernen", "HE", "De cellen zijn zo plat dat je vooral de kernen ziet. Je vindt het waar stoffen snel door moeten: longblaasjes en de binnenkant van bloedvaten (endotheel).", ["plaveisel-n", "bindweefsel", "cilinder"]),
  T("plaveisel-n", "weefsel", "Meerlagig plaveiselepitheel", "Veel lagen: onderin ronde cellen, naar boven steeds platter", "HE", "De bovenste laag bepaalt de naam: die is plat. Het beschermt tegen slijtage, zoals in huid, mond, slokdarm en vagina.", ["overgang", "plaveisel-1", "trilhaar"]),
  T("kubisch", "weefsel", "Eenlagig kubisch epitheel", "Cellen even hoog als breed met een ronde kern in het midden, rond een holte", "HE", "Typisch voor buisjes: nierbuisjes en afvoergangen van klieren.", ["cilinder", "vet", "overgang"]),
  T("cilinder", "weefsel", "Eenlagig cilinderepitheel", "Hoge smalle cellen met de kernen op één rij onderin", "HE", "Hoge cellen hebben ruimte voor opname en afgifte. Je vindt het in de maag en de darm; in de darm met microvilli (borstelzoom).", ["trilhaar", "kubisch", "overgang"]),
  T("trilhaar", "weefsel", "Meerrijig trilhaarepitheel", "Kernen op verschillende hoogten, trilharen bovenop en slijmbekercellen ertussen", "HE", "Alle cellen staan op het basaalmembraan, maar niet alle cellen komen bovenaan. Het bekleedt de luchtwegen: slijm vangt stof, de trilharen voeren het af.", ["cilinder", "plaveisel-n", "overgang"]),
  T("overgang", "weefsel", "Overgangsepitheel (urotheel)", "Meerdere lagen met bovenop grote, bolle cellen, soms met twee kernen", "HE", "De bolle bovenste cellen (paraplucellen) worden plat als de blaas zich vult. Je vindt het in blaas en urineleiders.", ["plaveisel-n", "trilhaar", "kubisch"]),
  T("skeletspier", "weefsel", "Dwarsgestreept skeletspierweefsel", "Lange vezels met duidelijke dwarsstrepen en veel kernen aan de rand", "HE", "Een vezel is een versmelting van veel cellen en heeft daarom veel kernen, die tegen het celmembraan liggen.", ["hartspier", "gladspier", "bindweefsel"]),
  T("hartspier", "weefsel", "Hartspierweefsel", "Vertakte cellen met één kern in het midden en intercalaire schijven", "HE", "De intercalaire schijven verbinden de cellen mechanisch en elektrisch, zodat het hart als één geheel samentrekt. Er zijn wel dwarsstrepen, maar minder opvallend dan in skeletspier.", ["skeletspier", "gladspier", "bindweefsel"]),
  T("gladspier", "weefsel", "Glad spierweefsel", "Spoelvormige cellen met één langwerpige kern in het midden, zonder strepen", "HE", "Geen strepen, omdat actine en myosine niet in sarcomeren liggen. Je vindt het in de wand van darm, bloedvaten en baarmoeder.", ["bindweefsel", "skeletspier", "hartspier"]),
  T("kraakbeen", "weefsel", "Hyalien kraakbeen", "Cellen in holtes (lacunes), vaak in groepjes, in een gladde matrix zonder vaten", "HE", "De chondrocyten zitten in lacunes. Groepjes ontstaan doordat een cel in de matrix deelt. Kraakbeen heeft geen bloedvaten.", ["bot", "vet", "bindweefsel"]),
  T("bot", "weefsel", "Compact botweefsel", "Ringen (lamellen) rond een centraal kanaal, met lacunes en fijne kanaaltjes", null, "Zo'n eenheid heet een osteon. In het centrale kanaal (kanaal van Havers) lopen bloedvaten. Dit is een geslepen, ongekleurd botpreparaat.", ["kraakbeen", "vet", "kubisch"]),
  T("vet", "weefsel", "Vetweefsel", "Grote lege cellen met een dunne rand en de kern tegen de zijkant gedrukt", "HE", "Het vet lost op bij het inbedden in paraffine, daarom lijken de cellen leeg.", ["kraakbeen", "bot", "kubisch"]),
  T("bindweefsel", "weefsel", "Dicht regelmatig bindweefsel", "Evenwijdige collageenvezels met dunne, platte kernen ertussen", "HE", "De platte kernen zijn van fibroblasten. Pezen en gewrichtsbanden zijn zo gebouwd. Verschil met glad spierweefsel: hier zijn de vezels zelf geen cellen.", ["gladspier", "skeletspier", "plaveisel-1"]),
  T("neuron", "weefsel", "Zenuwcel (neuron)", "Groot cellichaam met een heldere kern, veel vertakte dendrieten en één lang axon", null, "De kern is licht met een duidelijke nucleolus. De dendrieten ontvangen signalen, het axon geeft ze door.", ["gladspier", "bindweefsel", "bot"]),
  T("erytrocyten", "bloed", "Rode bloedcellen (erytrocyten)", "Ronde cellen zonder kern, in het midden lichter", "Giemsa", "Het midden is lichter omdat de cel daar dunner is. De kleine paarse puntjes zijn bloedplaatjes.", ["lymfocyt", "neutrofiel", "monocyt"]),
  T("neutrofiel", "bloed", "Neutrofiele granulocyt", "Kern met drie tot vijf lobben en heel fijne, bleke korrels", "Giemsa", "De meest voorkomende witte bloedcel bij volwassenen, ongeveer 50 tot 70%. Hij neemt bacteriën op (fagocytose).", ["eosinofiel", "basofiel", "monocyt"]),
  T("eosinofiel", "bloed", "Eosinofiele granulocyt", "Kern met twee lobben en grove oranjerode korrels", "Giemsa", "De korrels bevatten basische eiwitten die het zure eosine binden. Het aantal stijgt bij wormen en allergie.", ["basofiel", "neutrofiel", "monocyt"]),
  T("basofiel", "bloed", "Basofiele granulocyt", "Grove donkerpaarse korrels die de kern bijna bedekken", "Giemsa", "De zeldzaamste witte bloedcel, meestal onder de 1%. De korrels bevatten onder meer histamine en heparine.", ["eosinofiel", "neutrofiel", "lymfocyt"]),
  T("lymfocyt", "bloed", "Lymfocyt", "Ronde, donkere kern die bijna de hele cel vult, met een smal blauw randje", "Giemsa", "Weinig groter dan een rode bloedcel. T- en B-lymfocyten zijn in dit beeld niet te onderscheiden.", ["monocyt", "basofiel", "neutrofiel"]),
  T("monocyt", "bloed", "Monocyt", "De grootste witte bloedcel, met een niervormige kern en grijsblauw cytoplasma", "Giemsa", "In het weefsel wordt een monocyt een macrofaag.", ["lymfocyt", "neutrofiel", "eosinofiel"]),
  T("stafylokokken", "bacterie", "Grampositieve kokken in trosjes", "Paarse bolletjes die in onregelmatige trosjes liggen", "Gram", "Past bij stafylokokken. Ze delen in meerdere vlakken en blijven aan elkaar liggen. Vorm en kleur alleen zijn geen bewijs van de soort.", ["streptokokken", "diplokokken", "staven-spoor"]),
  T("streptokokken", "bacterie", "Grampositieve kokken in ketens", "Paarse bolletjes op een rij", "Gram", "Past bij streptokokken: ze delen in één vlak.", ["stafylokokken", "diplokokken", "staven-spoor"]),
  T("diplokokken", "bacterie", "Gramnegatieve diplokokken", "Roze boontjes in paren, met de platte kanten naar elkaar", "Gram", "Past bij Neisseria. Pneumokokken liggen ook in paren, maar zijn grampositief.", ["stafylokokken", "staven-neg", "streptokokken"]),
  T("staven-neg", "bacterie", "Gramnegatieve staven", "Roze staafjes die los door elkaar liggen", "Gram", "Past bij E. coli en andere darmbacteriën. De dunne peptidoglycaanlaag houdt het kristalviolet niet vast bij het ontkleuren.", ["staven-spoor", "diplokokken", "spirillen"]),
  T("staven-spoor", "bacterie", "Grampositieve staven met sporen", "Paarse staven met een kleurloze ovale plek", "Gram", "Een endospore neemt de kleurstof niet op en blijft dus leeg. Past bij Bacillus en Clostridium.", ["staven-neg", "streptokokken", "stafylokokken"]),
  T("spirillen", "bacterie", "Gramnegatieve spiraalvormige bacteriën", "Roze golvende draadjes", "Gram", "Voorbeelden van gebogen of spiraalvormige gramnegatieve bacteriën zijn Campylobacter en Helicobacter.", ["staven-neg", "staven-spoor", "diplokokken"]),
  T("zuurvast", "bacterie", "Zuurvaste staven", "Rode staafjes tegen een blauwe achtergrond", "Ziehl-Neelsen", "Mycobacteriën houden carbolfuchsine vast, ook na zure alcohol, door mycolzuren in hun wand. De rest kleurt blauw met methyleenblauw.", ["staven-neg", "staven-spoor", "spirillen"]),
  T("pas", "weefsel", "Slijmbekercellen in cilinderepitheel", "Magenta gevulde bekers tussen de hoge cellen", "PAS", "PAS kleurt suikers, dus ook de mucines (glycoproteïnen) in slijm en het basaalmembraan.", ["cilinder", "trilhaar", "vet"]),
  T("blad", "cel", "Bladcellen met chloroplasten", "Rechthoekige cellen met een dikke wand en groene korrels langs de rand", null, "De grote vacuole drukt de chloroplasten naar de rand. Ongekleurd: het groen is chlorofyl.", ["ui", "plasmolyse", "wang"]),
  T("ui", "cel", "Uienrokcellen", "Rechthoekige cellen met een dikke wand en een kern aan de zijkant, zonder groen", "Jodium", "Een ui groeit onder de grond en heeft in de rok geen chloroplasten. Jood (lugol) maakt de kern geelbruin.", ["blad", "plasmolyse", "wang"]),
  T("plasmolyse", "cel", "Plantencellen in plasmolyse", "De gekleurde celinhoud laat los van de celwand", null, "In een hypertone oplossing gaat water de cel uit. De paarse kleur is van anthocyaan in de vacuole.", ["ui", "blad", "wang"]),
  T("wang", "cel", "Wangslijmvliescellen", "Losse, onregelmatige platte cellen met één kern en zonder celwand", "Methyleenblauw", "Plaveiselcellen uit de bovenste laag van het mondslijmvlies. Methyleenblauw hecht aan negatief geladen DNA en RNA.", ["ui", "gist", "plasmolyse"]),
  T("gist", "cel", "Gistcellen met knopvorming", "Ovale cellen, sommige met een kleiner bolletje eraan", null, "Gist is een eukaryoot en ongeveer 5 µm groot, dus veel groter dan een bacterie.", ["wang", "erytrocyten", "stafylokokken"])
];
const PER = Object.fromEntries(beelden.map(b => [b.id, b]));

// Foto's uit de oefentoetsen: bestand, wat je ziet, uitleg, afleiders, maker en licentie (alle van Wikimedia Commons).
const P = (map, src, groep, vraag, goed, fout, uitleg, alt, credit) => ({ id: src.split(".")[0], src: `img/toets/${map}/${src}`, groep, vraag, goed, fout, uitleg, alt, credit });
export const fotos = [
  P("de-cel", "gram-s-aureus.jpg", "bacterie", "Wat zie je op deze foto?", "Grampositieve kokken in trosjes", ["Gramnegatieve staven", "Grampositieve staven met sporen", "Zuurvaste staven"], "Paarse bolletjes in trosjes. De foto is van Staphylococcus aureus.", "Microscoopfoto van een Gramkleuring", "Dr Graham Beards, CC BY-SA 4.0"),
  P("eiwitten-in-interactie", "ecoli-gram.jpg", "bacterie", "Wat zie je op deze foto?", "Gramnegatieve staven", ["Grampositieve kokken in trosjes", "Grampositieve staven", "Gramnegatieve diplokokken"], "Roze staafjes. De foto is van E. coli.", "Microscoopfoto van een Gramkleuring", "Y. Tambe, CC BY-SA 3.0"),
  P("eiwitten-in-interactie", "saureus-gram.jpg", "bacterie", "Wat gebeurt er met deze bacteriën bij de ontkleurstap van de Gramkleuring?", "Ze houden het kristalviolet vast en blijven paars", ["Ze verliezen het kristalviolet en worden daarna roze", "Ze nemen pas dan kristalviolet op", "Ze worden groen door malachietgroen"], "Paars na afloop, dus grampositief: de dikke peptidoglycaanlaag houdt het complex van kristalviolet en jood vast.", "Microscoopfoto van een Gramkleuring", "Y. Tambe, CC BY-SA 3.0"),
  P("de-cel", "neutrofiel.jpg", "bloed", "Welke witte bloedcel staat in het midden?", "Neutrofiele granulocyt", ["Lymfocyt", "Monocyt", "Basofiele granulocyt"], "De kern heeft meerdere lobben en de korrels zijn fijn en bleek.", "Microscoopfoto van een bloeduitstrijkje", "hematologist, bewerkt door patient-doc, CC BY-SA 3.0"),
  P("eiwitten-in-de-praktijk", "neutrofiel-bacterien.png", "bloed", "Wat zijn de donkere puntjes in het cytoplasma van deze neutrofielen?", "Opgenomen bacteriën", ["Stukjes van de celkern van een delende cel", "Bloedplaatjes op de cel", "Grove basofiele korrels"], "Een neutrofiel is een fagocyt. Bij een ernstige infectie zijn opgenomen bacteriën soms zichtbaar.", "Microscoopfoto van twee witte bloedcellen", "Spicy, CC BY-SA 4.0"),
  P("biomoleculen-labveiligheid", "sikkelcellen.jpg", "bloed", "Wat valt op aan dit bloeduitstrijkje?", "Een deel van de rode bloedcellen is sikkelvormig", ["De rode bloedcellen hebben een kern", "Er zijn veel te veel witte bloedcellen", "De rode bloedcellen liggen in ketens"], "Bij sikkelcelziekte klontert hemoglobine S bij weinig zuurstof tot vezels, die de cel vervormen.", "Microscoopfoto van een bloeduitstrijkje", "SpicyMilkBoy, CC BY-SA 4.0"),
  P("eiwitten-in-de-praktijk", "hartspier-he.jpg", "weefsel", "Welk weefsel is dit?", "Hartspierweefsel", ["Glad spierweefsel", "Dwarsgestreept skeletspierweefsel", "Dicht regelmatig bindweefsel"], "De vezels vertakken en de ovale kernen liggen in het midden van de cel. HE-kleuring, 400×.", "Microscoopfoto van een weefselcoupe", "Alexander G. Cheroske, CC BY-SA 4.0"),
  P("biomoleculen-labveiligheid", "he-kleuring.jpg", "kleuring", "Wat kleurt in deze HE-coupe donker blauwpaars?", "De celkernen", ["Het collageen", "Het vet", "Het slijm"], "Hematoxyline kleurt zure (basofiele) structuren zoals DNA. Eosine kleurt de rest roze.", "Microscoopfoto van een HE-gekleurde coupe", "Iceclanl, CC BY-SA 3.0"),
  P("eiwitten-in-de-praktijk", "neuron.jpg", "cel", "Welke cel is dit?", "Een zenuwcel", ["Een gladde spiercel", "Een vetcel", "Een fibroblast"], "Een piramidecel uit de hippocampus: een driehoekig cellichaam met vertakte dendrieten.", "Microscoopfoto van een cel met uitlopers", "MethoxyRoxy, CC BY-SA 2.5"),
  P("eiwitten-in-interactie", "eilandje.jpg", "weefsel", "Dit is de alvleesklier met een immuunkleuring. Wat is de groep blauw en rood gekleurde cellen?", "Een eilandje van Langerhans", ["Een klierbuisje met verteringsenzymen", "Een bloedvat in dwarsdoorsnede", "Een lymfeklier"], "Een groep hormoonmakende cellen midden in exocrien weefsel. Er zijn twee kleurstoffen gebruikt voor twee verschillende eiwitten.", "Microscoopfoto van alvleesklierweefsel", "Afferent, CC BY-SA 3.0"),
  P("de-cel", "elodea-chloroplasten.jpg", "cel", "Wat zijn de groene korrels in deze bladcellen?", "Chloroplasten", ["Mitochondriën", "Celkernen", "Zetmeelkorrels"], "Waterpest. Chloroplasten zijn groen door chlorofyl en zonder kleuring te zien.", "Microscoopfoto van bladcellen", "Juan Carlos Fonseca Mata, CC BY-SA 4.0"),
  P("de-cel", "plasmolyse-ui.jpg", "cel", "In welke oplossing liggen deze rode uiencellen?", "Hypertoon", ["Hypotoon", "Isotoon", "Zuiver water"], "In een deel van de cellen laat de paarse inhoud los van de celwand: plasmolyse. Water is de cel uit gegaan.", "Microscoopfoto van uiencellen", "Trương Minh Khải, CC BY 4.0"),
  P("dna-ontrafeld", "gist.jpg", "cel", "Hoe vermeerderen deze cellen zich hier?", "Door knopvorming", ["Door sporen in de cel", "Door deling in twee gelijke cellen", "Door conjugatie"], "Bakkersgist (Saccharomyces cerevisiae). De dochtercel begint als een kleine uitstulping. DIC-microscopie, geen kleuring.", "Microscoopfoto van ovale cellen", "Masur, publiek domein"),
  P("eiwitten-in-interactie", "mitochondrion.jpg", "em", "Welk organel zie je hier twee keer?", "Mitochondrion", ["Chloroplast", "Golgi-apparaat", "Celkern"], "Een glad buitenmembraan en een geplooid binnenmembraan. De plooien heten cristae.", "Elektronenmicroscopische foto", "Louisa Howard, publiek domein"),
  P("dna-ontrafeld", "rer.jpg", "em", "Welke structuur ligt als evenwijdige lagen om de kern?", "Ruw endoplasmatisch reticulum", ["Golgi-apparaat", "Mitochondriën", "Spiervezels"], "De puntjes op de membranen zijn ribosomen. Dit is een cel van de alvleesklier, die veel enzymen maakt.", "Elektronenmicroscopische foto van een cel", "Louisa Howard, publiek domein"),
  P("dna-ontrafeld", "chromatine.jpg", "em", "Wat zijn de bolletjes op de draad?", "Nucleosomen", ["Ribosomen op mRNA", "RNA-polymerasen", "Replicatievorken"], "Elk bolletje is DNA rond acht histonen; ertussen ligt linker-DNA. Chromatine van een kip.", "Elektronenmicroscopische foto van draden met bolletjes", "Chris Woodcock, bewerkt door Gouttegd, CC BY-SA 3.0")
];

export const kleuringen = [
  { id: "HE", naam: "HE (hematoxyline en eosine)", kort: "HE-kleuring", ziet: "Kernen blauwpaars, cytoplasma en collageen roze", voor: "Standaard overzichtskleuring van een weefselcoupe", hoe: "Hematoxyline bindt aan zure structuren zoals DNA; eosine is zelf zuur en bindt aan basische eiwitten." },
  { id: "Gram", naam: "Gramkleuring", kort: "Gramkleuring", ziet: "Grampositief paars, gramnegatief roze", voor: "Bacteriën indelen op de bouw van hun celwand", hoe: "Kristalviolet, jood (lugol), ontkleuren met alcohol of aceton, en tegenkleuren met safranine of fuchsine." },
  { id: "Ziehl-Neelsen", naam: "Ziehl-Neelsen", kort: "Ziehl-Neelsenkleuring", ziet: "Zuurvaste staven rood, de rest blauw", voor: "Mycobacteriën aantonen, zoals bij tuberculose", hoe: "Carbolfuchsine met warmte, ontkleuren met zure alcohol, tegenkleuren met methyleenblauw." },
  { id: "PAS", naam: "PAS (perjoodzuur-Schiff)", kort: "PAS-kleuring", ziet: "Suikers magenta", voor: "Glycogeen, slijm, basaalmembraan en schimmels aantonen", hoe: "Perjoodzuur oxideert suikers tot aldehyden, die met Schiff-reagens een magenta product geven." },
  { id: "Giemsa", naam: "Giemsa of May-Grünwald-Giemsa", kort: "Giemsakleuring", ziet: "Kernen paars, rode bloedcellen roze, korrels in hun eigen kleur", voor: "Bloeduitstrijkjes en parasieten in bloed", hoe: "Een mengsel van eosine en azuur- en methyleenblauwkleurstoffen (Romanowsky-kleuring)." },
  { id: "Methyleenblauw", naam: "Methyleenblauw", kort: "Methyleenblauwkleuring", ziet: "Alles in één kleur blauw, de kern het donkerst", voor: "Snel de vorm van cellen of bacteriën zien", hoe: "Een positief geladen kleurstof die aan DNA en RNA bindt. Een enkelvoudige kleuring." },
  { id: "Jodium", naam: "Jodium (lugol)", kort: "Jodiumkleuring", ziet: "Zetmeel blauwzwart, kernen geelbruin", voor: "Zetmeel in plantencellen aantonen", hoe: "Jood schuift in de spiraal van amylose. Een ui heeft bijna geen zetmeel en kleurt vooral geelbruin." },
  { id: "Oil Red O", naam: "Oil Red O", kort: "Oil Red O-kleuring", ziet: "Vet rood", voor: "Neutraal vet in een vriescoupe aantonen", hoe: "De kleurstof lost op in vet. Paraffine werkt niet, want bij het ontwateren verdwijnt het vet." },
  { id: "Trypaanblauw", naam: "Trypaanblauw", kort: "Trypaanblauwkleuring", ziet: "Dode cellen blauw, levende kleurloos", voor: "De levensvatbaarheid van gekweekte cellen tellen", hoe: "De kleurstof komt niet door een intact celmembraan." },
  { id: "Malachietgroen", naam: "Malachietgroen (sporenkleuring)", kort: "Sporenkleuring", ziet: "Sporen groen, de rest van de cel roze", voor: "Endosporen van Bacillus en Clostridium aantonen", hoe: "Met warmte dringt malachietgroen de spore in; de cel zelf wordt met water ontkleurd en met safranine tegengekleurd." }
];

const wat = b => `<b>${b.naam}.</b> ${b.kenmerk}. ${b.uitleg}`;
const SCHEMA = "Schematische tekening, gemaakt voor deze app.";
const anders = b => [...b.lijkt, ...beelden.filter(x => x.groep === b.groep && x.id !== b.id).map(x => x.id)];

export function pool() {
  const uit = [];
  for (const b of beelden) {
    uit.push({ key: `wat:${b.id}`, groep: b.groep, soort: "tekening", maak: rng => {
      // De verwarrende eerst: die maken de vraag. Daarna pas door elkaar.
      const o = opties(rng, b.naam, anders(b).slice(0, 4).map(i => PER[i].naam));
      return { vraag: "Wat zie je hier?", beeld: svgPreparaat(b.id, rng), opties: o.lijst, juist: o.juist, uitleg: wat(b), bron: SCHEMA }; } });
    uit.push({ key: `kenmerk:${b.id}`, groep: b.groep, soort: "tekening", maak: rng => {
      const o = opties(rng, b.kenmerk, b.lijkt.map(i => PER[i].kenmerk));
      return { vraag: `Waaraan herken je <b>${b.naam.charAt(0).toLowerCase() + b.naam.slice(1)}</b>?`, opties: o.lijst, juist: o.juist, beeldNa: svgPreparaat(b.id, rng), uitleg: wat(b), bron: SCHEMA }; } });
  }
  for (const k of kleuringen) {
    const vb = beelden.filter(b => b.kleuring === k.id), rest = kleuringen.filter(x => x.id !== k.id);
    if (vb.length) uit.push({ key: `kleur:${k.id}`, groep: "kleuring", soort: "tekening", maak: rng => {
      const o = opties(rng, k.naam, rest.map(x => x.naam)), b = kies(rng, vb);
      return { vraag: "Welke kleuring past bij dit beeld?", beeld: svgPreparaat(b.id, rng), opties: o.lijst, juist: o.juist, uitleg: `<b>${k.naam}.</b> ${k.ziet}. ${k.hoe}`, bron: SCHEMA }; } });
    uit.push({ key: `doel:${k.id}`, groep: "kleuring", soort: "tekst", maak: rng => {
      const [vraag, veld] = kies(rng, [[`Waarvoor gebruik je de <b>${k.kort}</b>?`, "voor"], [`Wat zie je na de <b>${k.kort}</b>?`, "ziet"], [`Welke kleuring kies je hiervoor: <b>${k.voor.charAt(0).toLowerCase() + k.voor.slice(1)}</b>?`, "naam"]]);
      const o = opties(rng, k[veld], rest.map(x => x[veld]));
      return { vraag, opties: o.lijst, juist: o.juist, uitleg: `<b>${k.naam}.</b> ${k.ziet}. ${k.hoe}` }; } });
  }
  for (const p of fotos) uit.push({ key: `foto:${p.id}`, groep: p.groep, soort: "foto", maak: rng => {
    const o = opties(rng, p.goed, p.fout);
    return { vraag: p.vraag, beeld: `<img class="tr-foto" src="${esc(p.src)}" alt="${esc(p.alt)}">`, opties: o.lijst, juist: o.juist, uitleg: `<b>${p.goed}.</b> ${p.uitleg}`, bron: `Foto: ${esc(p.credit)}, Wikimedia Commons.` }; } });
  return uit;
}
export const zonderTekening = () => beelden.filter(b => !TEKEN[b.id]).map(b => b.id);
