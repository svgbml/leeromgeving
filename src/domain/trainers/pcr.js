// PCR-trainer (#171): lees een verzonnen gel, vind de oorzaak en kies de volgende stap.
// Een gel past vaak bij meer oorzaken. Daarom staat bij elk geval extra informatie die er één aanwijst.
import { svgGel, ladderBanen, LADDERS } from "./gel.js";
import { kies, heel, opties } from "./kern.js";

export const GROEPEN = [["oorzaak", "Wat is de oorzaak?"], ["actie", "Wat doe je nu?"], ["gel", "Welke gel past erbij?"], ["controle", "Controles en lengtes lezen"]];
const M = (l = "100", s) => ({ t: "M", b: ladderBanen(l, s) });
const baan = (t, ...b) => ({ t, b });
const st = (r, a = .75, b = .95) => a + r() * (b - a);
const lengte = r => kies(r, [250, 300, 350, 400, 450, 550, 600]);
const gewoon = (r, e, { m = true, pos = true, neg = false } = {}) => [M(), ...["1", "2", "3"].map(t => baan(t, ...(m ? [[e, st(r)]] : []))), baan("+", ...(pos ? [[e, st(r)]] : [])), baan("−", ...(neg ? [[e, st(r, .4, .6)]] : []))];

// G(id, naam, info(e), teken(rng, e) → { banen, ... }, zie, oorzaak, actie, waarom, lijkt, { beeld: alleen aan de gel te herkennen })
const G = (id, naam, info, teken, zie, oorzaak, actie, waarom, lijkt, extra = {}) => ({ id, naam, info, teken, zie, oorzaak, actie, waarom, lijkt, ...extra });
export const gevallen = [
  G("goed", "Geen fout", () => "", (r, e) => ({ banen: gewoon(r, e) }),
    "Eén band op de verwachte hoogte in de monsters en in de positieve controle; de negatieve controle is leeg", "Er is niets mis: de PCR en beide controles zijn goed",
    "Noteer het resultaat en ga verder met de volgende stap", "De positieve controle laat zien dat de PCR werkt, de lege negatieve controle dat er geen vreemd DNA in de reagentia zit.", ["contaminatie", "aspecifiek", "verkeerd"], { beeld: true }),
  G("geenmix", "Een reagens ontbreekt", () => "Het programma en de annealingtemperatuur zijn nagekeken en kloppen.", (r, e) => ({ banen: gewoon(r, e, { m: false, pos: false }) }),
    "Alleen de ladder is te zien; ook de positieve controle is leeg", "In de mastermix ontbreekt een onderdeel, zoals polymerase, dNTP's of Mg²⁺",
    "Maak een nieuwe mastermix met een afvinklijst en herhaal de PCR met alle controles", "De ladder is goed, dus de gel en de kleuring werken. Als ook de positieve controle leeg is, ligt het aan de reactie en niet aan je monsters.", ["remming", "geendna", "heet"]),
  G("remming", "Remmers in het monster", () => "Baan 1v en 2v zijn dezelfde monsters als 1 en 2, maar tien keer verdund.", (r, e) => ({ banen: [M(), baan("1"), baan("1v", [e, st(r, .55, .75)]), baan("2"), baan("2v", [e, st(r, .55, .75)]), baan("+", [e, st(r)]), baan("−")] }),
    "Onverdunde monsters geven geen band, dezelfde monsters tien keer verdund (v) wel", "In het monster zitten stoffen die de polymerase remmen",
    "Zuiver het DNA opnieuw op, verdun het of voeg BSA toe", "Door te verdunnen daalt de concentratie van de remmer. Bekende remmers zijn heem uit bloed, humuszuur uit grond en indigo uit spijkerstof.", ["geendna", "geenmix", "teveel"], { beeld: true }),
  G("geendna", "Te weinig doel-DNA", () => "Als je positief controle-DNA aan monster 1 toevoegt, krijg je daar wel een band.", (r, e) => ({ banen: gewoon(r, e, { m: false }) }),
    "De monsters zijn leeg, de positieve controle heeft een band", "Er zit geen of te weinig doel-DNA in de monsters",
    "Meet de DNA-concentratie en herhaal met meer DNA of een nieuwe isolatie", "De controle met toegevoegd DNA werkt in het monster, dus er is geen remming. Dan blijft over dat het doel-DNA ontbreekt of te weinig is.", ["remming", "geenmix", "heet"]),
  G("contaminatie", "Besmetting", () => "", (r, e) => ({ banen: gewoon(r, e, { neg: true }) }),
    "De negatieve controle heeft een band op de hoogte van het product", "De reagentia of de werkplek zijn besmet met DNA of met PCR-product",
    "Gebruik de uitslag niet; herhaal met nieuwe porties reagentia en gescheiden werkplekken voor en na de PCR", "Een band in de negatieve controle betekent dat ook de banden van je monsters uit besmetting kunnen komen.", ["dimeer", "goed", "lek"], { beeld: true }),
  G("aspecifiek", "Aspecifieke producten", () => "De primers hebben een smelttemperatuur van 61 °C. De annealing stond op 48 °C.", (r, e) => { const x = [700, 850, 180].filter(z => Math.abs(z - e) > 90); const l = t => baan(t, [e, st(r)], ...x.map(z => [z, st(r, .3, .6)])); return { banen: [M(), l("1"), l("2"), l("3"), l("+"), baan("−")] }; },
    "Naast de verwachte band staan er extra banden op andere hoogtes", "De annealingtemperatuur is te laag, waardoor de primers ook op andere plekken binden",
    "Verhoog de annealingtemperatuur, bijvoorbeeld met een gradiënt, en gebruik een hotstart-polymerase", "Bij een te lage temperatuur blijven primers ook zitten op plekken die maar deels passen.", ["dimeer", "teveel", "gdna", "verkeerd"], { beeld: true }),
  G("dimeer", "Primerdimeren", () => "Je gebruikte 2 µM van elke primer. Gewoon is 0,1 tot 0,5 µM.", (r, e) => ({ banen: [M(), ...["1", "2", "3", "+"].map(t => baan(t, [e, st(r, .4, .6)], [58, st(r, .55, .75), 9])), baan("−", [58, st(r, .7, .9), 10])] }),
    "Een vage korte band onder 100 bp, ook in de negatieve controle", "De primers binden aan elkaar en worden verlengd: primerdimeren",
    "Gebruik minder primer en een hotstart-polymerase, of ontwerp primers die niet op elkaar passen", "Primerdimeren ontstaan zonder template. Daarom zijn ze het duidelijkst in de negatieve controle.", ["contaminatie", "aspecifiek", "teveel"], { beeld: true }),
  G("teveel", "Te veel template", () => "In elke buis zat 500 ng genomisch DNA, met 40 cycli. De positieve controle bevatte 5 ng.", (r, e) => ({ banen: [M(), ...["1", "2", "3"].map(t => ({ t, b: [[e, st(r, .4, .55)]], smeer: [1000, 120, st(r, .5, .65)] })), baan("+", [e, st(r)]), baan("−")] }),
    "Een smeer over de hele baan van de monsters; de positieve controle is scherp", "Er zat te veel template in de reactie",
    "Verdun het template en gebruik minder cycli", "Te veel DNA en te veel cycli geven aspecifieke producten van allerlei lengtes. Die zie je als een smeer.", ["aspecifiek", "afbraak", "overladen"], { beeld: true }),
  G("afbraak", "Afgebroken DNA", () => "Dit is een multiplex met drie producten: 150, 350 en 800 bp. De monsters zijn oude botresten.", r => ({ banen: [M(), baan("1", [150, st(r)], [350, st(r, .12, .22)]), baan("2", [150, st(r, .6, .8)]), baan("3", [150, st(r)], [350, st(r, .2, .3)]), baan("+", [150, st(r)], [350, st(r)], [800, st(r)]), baan("−")], verwacht: "150, 350 en 800 bp" }),
    "De korte producten zijn er wel, de lange niet; de positieve controle heeft alle banden", "Het DNA in de monsters is afgebroken tot korte stukken",
    "Gebruik primers voor korte producten, zoals mini-STR's", "Een PCR lukt alleen als het hele stuk tussen de primers heel is. Hoe langer het product, hoe kleiner die kans.", ["teveel", "remming", "kort"], { beeld: true }),
  G("heet", "Annealing te warm", () => "De primers hebben een smelttemperatuur van 56 °C. De annealing stond op 68 °C.", (r, e) => ({ banen: [M(), ...["1", "2", "3", "+"].map(t => baan(t, [e, st(r, .07, .14), 3])), baan("−")] }),
    "Heel zwakke banden, ook in de positieve controle", "De annealingtemperatuur is te hoog, waardoor de primers nauwelijks binden",
    "Verlaag de annealingtemperatuur tot ongeveer 5 °C onder de smelttemperatuur van de primers", "Boven de smelttemperatuur laten primers los voordat de polymerase ze verlengt. Dat geldt ook voor de positieve controle.", ["geenmix", "geendna", "kort"]),
  G("kort", "Verlenging te kort", () => "De polymerase maakt ongeveer 1 kb per minuut. De verlenging duurde 30 seconden.", r => ({ banen: [M("1kb"), baan("1"), baan("2"), baan("3"), baan("+"), baan("−")], ladder: "1kb", verwacht: `${kies(r, [3000, 4000])} bp` }),
    "Geen product, ook niet in de positieve controle; het verwachte product is lang", "De verlengingstijd is te kort voor dit product",
    "Verleng de verlengingsstap tot minstens 1 minuut per kb", "In 30 seconden haalt deze polymerase ongeveer 500 bp. Het product komt dan niet tot de tweede primer.", ["geenmix", "heet", "afbraak"]),
  G("lachen", "Lachende gel", () => "De spanning stond op 200 V voor een klein gelletje, en de buffer was warm.", (r, e) => ({ banen: gewoon(r, e), lachen: 40 }),
    "De banden lopen krom: in het midden verder dan aan de randen", "De gel is te warm geworden door een te hoge spanning",
    "Laat de gel langzamer lopen, op ongeveer 5 V per cm, met genoeg buffer", "Het midden van de gel raakt zijn warmte slechter kwijt. DNA loopt in een warme gel sneller.", ["overladen", "weg", "verkeerd"], { beeld: true }),
  G("weg", "Te lang gelopen", () => "Ook de blauwe kleurstof van de laadbuffer is niet meer te zien.", r => ({ banen: [M(), baan("1"), baan("2"), baan("3"), baan("+"), baan("−")], weg: 350, verwacht: `${kies(r, [120, 150, 180])} bp` }),
    "De korte banden van de ladder ontbreken en het korte product is nergens te zien", "De gel heeft te lang gelopen en de korte stukken zijn eraf",
    "Laad opnieuw en stop als de kleurstof op ongeveer twee derde van de gel is", "Kijk altijd eerst naar de ladder. Mist die zijn kortste banden, dan zegt een lege baan niets over een kort product.", ["geenmix", "omgekeerd", "kleuring"]),
  G("omgekeerd", "Elektroden verwisseld", () => "De blauwe laadbuffer liep vanaf de slotjes naar de bovenrand van de gel.", () => ({ banen: ["M", "1", "2", "3", "+", "−"].map(t => baan(t)) }),
    "Helemaal geen banden, ook geen ladder", "De plus en de min zijn verwisseld, waardoor het DNA de verkeerde kant op liep",
    "Giet een nieuwe gel en zet de slotjes aan de kant van de min", "DNA is negatief geladen door het fosfaat en loopt naar de plus.", ["kleuring", "weg", "geenmix"]),
  G("kleuring", "Kleurstof vergeten", () => "De blauwe laadbuffer liep gewoon de goede kant op, tot halverwege de gel.", () => ({ banen: ["M", "1", "2", "3", "+", "−"].map(t => baan(t)) }),
    "Helemaal geen banden, ook geen ladder", "De DNA-kleurstof is niet aan de gel toegevoegd",
    "Kleur de gel alsnog in een bad met kleurstof en maak een nieuwe foto", "De laadbuffer kleurt het DNA niet. Zonder kleurstof zoals ethidiumbromide of SYBR Safe zie je niets onder uv of blauw licht.", ["omgekeerd", "weg", "geenmix"]),
  G("procent", "Verkeerd percentage agarose", () => "De gel is 0,8% agarose.", r => ({ banen: [M(), ...["1", "2", "3", "+"].map(t => baan(t, [131, st(r), 9])), baan("−")], verwacht: "twee producten: 120 en 140 bp" }),
    "Eén dikke band waar je twee producten verwacht die maar 20 bp verschillen", "Het percentage agarose is te laag om deze korte stukken te scheiden",
    "Giet een gel van 3% agarose of gebruik polyacrylamide", "Meer agarose geeft kleinere poriën. Die heb je nodig om korte stukken te scheiden.", ["overladen", "dimeer", "teveel"]),
  G("gdna", "Genomisch DNA in RNA", () => "Dit is een RT-PCR op RNA. De primers liggen in twee exonen; op het genoom ligt er een intron van 500 bp tussen.", (r, e0) => { const e = Math.min(e0, 350); return { banen: [M(), ...["1", "2", "3"].map(t => baan(t, [e, st(r)], [e + 500, st(r, .4, .6)])), baan("+", [e, st(r)]), baan("−")], verwacht: `${e} bp` }; },
    "Naast het verwachte product een tweede band die precies een intron langer is", "In het RNA zit nog genomisch DNA",
    "Behandel het RNA met DNase en neem een controle zonder reverse transcriptase mee", "Uit mRNA is het intron verwijderd. Een product met intron kan dus alleen uit genomisch DNA komen.", ["aspecifiek", "contaminatie", "verkeerd"]),
  G("overladen", "Te veel geladen", () => "Je laadde 2 µg PCR-product per slot.", (r, e) => ({ banen: [M(), ...["1", "2", "3"].map(t => ({ t, b: [[e * .97, .95, 24]], smeer: [Math.min(1000, e * 1.5), e, .4] })), baan("+", [e, st(r)]), baan("−")] }),
    "Heel dikke, uitgelopen banden in de monsters", "Er is te veel DNA in de slotjes geladen",
    "Laad minder DNA, bijvoorbeeld 50 tot 100 ng per band", "Een overladen band loopt uit en komt niet meer op de juiste hoogte. Je kunt de lengte dan niet betrouwbaar aflezen.", ["teveel", "procent", "lachen"], { beeld: true }),
  G("verkeerd", "Verkeerd product", () => "De annealingtemperatuur klopt bij de primers.", (r, e) => { const x = e > 400 ? e - 220 : e + 260; return { banen: [M(), ...["1", "2", "3", "+"].map(t => baan(t, [x, st(r)])), baan("−")] }; },
    "Eén scherpe band, maar op de verkeerde hoogte, ook in de positieve controle", "Er is een verkeerd primerpaar gebruikt",
    "Controleer de buisjes en de primersequenties, bijvoorbeeld met Primer-BLAST", "De PCR zelf werkt: er is één scherp product. De primers bepalen welk stuk je krijgt.", ["aspecifiek", "goed", "gdna"]),
  G("lek", "Overgelopen slotje", () => "", (r, e) => ({ banen: [M(), { t: "1", b: [...ladderBanen("100", .3), [e, st(r)]] }, baan("2", [e, st(r)]), baan("3", [e, st(r)]), baan("+", [e, st(r)]), baan("−")] }),
    "In de baan naast de ladder staan zwak dezelfde banden als in de ladder", "Tijdens het laden is ladder in het slotje ernaast gelopen",
    "Laad opnieuw met minder volume per slotje en laat een baan leeg naast de ladder", "Het patroon is dat van de ladder. Een te vol slotje of een kapotte slotwand geeft dit beeld.", ["aspecifiek", "contaminatie", "teveel"], { beeld: true })
];
const PER = Object.fromEntries(gevallen.map(g => [g.id, g]));
export const BANEN = "M is de ladder, 1 tot en met 3 zijn monsters, + is de positieve en − de negatieve controle (water in plaats van DNA).";
const BRON = "Verzonnen gel, getekend voor deze app.";

export function maakGel(id, rng, titel) {
  const e = lengte(rng), t = PER[id].teken(rng, e);
  return { svg: svgGel(t.banen, { ...t, titel: titel || `Getekende gel met ${t.banen.length} banen` }), verwacht: t.verwacht || `${e} bp` };
}
const uitleg = g => `<b>${g.naam}.</b> ${g.zie}. ${g.waarom}<p><b>Volgende stap:</b> ${g.actie.charAt(0).toLowerCase() + g.actie.slice(1)}.</p>`;
const context = (g, verwacht) => `<span class="tr-casus">Verwacht product: <b>${verwacht}</b>. ${g.info()}</span>`;
const rest = (g, veld) => [...g.lijkt.map(i => PER[i][veld])];

// Wat zeggen de controles? [id, monsters, positief, negatief, conclusie]
const CONTROLES = [
  ["positief", true, true, false, "Het doel-DNA is aangetoond in de monsters"],
  ["negatief", false, true, false, "Het doel-DNA is niet aangetoond; de PCR heeft wel gewerkt"],
  ["besmet", true, true, true, "De uitslag is onbruikbaar door besmetting"],
  ["mislukt", false, false, false, "De PCR is mislukt; je weet niets over de monsters"]
];
const CUITLEG = {
  positief: "Beide controles doen wat ze moeten doen, dus de band in de monsters telt. Of het echt het juiste stuk is, weet je pas na sequencen of een andere bevestiging.",
  negatief: "De positieve controle werkt, dus de lege banen zijn een echt resultaat. Remming in het monster sluit je pas uit met een interne controle.",
  besmet: "De negatieve controle hoort leeg te zijn. Nu kan elke band ook uit besmetting komen.",
  mislukt: "De positieve controle had een band moeten geven. Een lege baan kan nu ook door de mislukte PCR komen."
};

export function pool() {
  const uit = [];
  for (const g of gevallen) {
    uit.push({ key: `oorzaak:${g.id}`, groep: "oorzaak", maak: rng => {
      const o = opties(rng, g.oorzaak, rest(g, "oorzaak")), gel = maakGel(g.id, rng);
      return { vraag: `${context(g, gel.verwacht)}Wat is hier de meest waarschijnlijke oorzaak?`, beeld: gel.svg, opties: o.lijst, juist: o.juist, uitleg: uitleg(g), bron: BRON }; } });
    uit.push({ key: `actie:${g.id}`, groep: "actie", maak: rng => {
      const o = opties(rng, g.actie, rest(g, "actie")), gel = maakGel(g.id, rng);
      return { vraag: `${context(g, gel.verwacht)}Wat doe je nu?`, beeld: gel.svg, opties: o.lijst, juist: o.juist, uitleg: uitleg(g), bron: BRON }; } });
    if (g.beeld) uit.push({ key: `gel:${g.id}`, groep: "gel", maak: rng => {
      const o = opties(rng, g.id, gevallen.filter(x => x.beeld).map(x => x.id));
      return { vraag: `Welke gel past bij: <b>${g.zie.charAt(0).toLowerCase() + g.zie.slice(1)}</b>?`, opties: o.lijst.map((i, n) => maakGel(i, rng, `Gel ${"ABCD"[n]}`).svg), juist: o.juist, beeldOpties: true, optieNamen: o.lijst.map(i => PER[i].naam), uitleg: uitleg(g), bron: BRON }; } });
  }
  for (const [id, m, pos, neg, conclusie] of CONTROLES) uit.push({ key: `controle:${id}`, groep: "controle", maak: rng => {
    const e = lengte(rng), o = opties(rng, conclusie, CONTROLES.map(c => c[4]));
    return { vraag: `<span class="tr-casus">Verwacht product: <b>${e} bp</b>.</span>Welke conclusie mag je uit deze gel trekken?`, beeld: svgGel(gewoon(rng, e, { m, pos, neg })), opties: o.lijst, juist: o.juist, uitleg: `<b>${conclusie}.</b> ${CUITLEG[id]}`, bron: BRON }; } });
  for (const [l, keuze] of [["100", [200, 300, 400, 500, 600, 800]], ["1kb", [1000, 1500, 2000, 3000, 4000, 6000]]]) uit.push({ key: `lees:${l}`, groep: "controle", maak: rng => {
    const juist = kies(rng, keuze), nr = heel(rng, 1, 3), i = keuze.indexOf(juist), buren = [i - 2, i - 1, i + 1, i + 2].filter(x => keuze[x]).map(x => `${keuze[x]} bp`), o = opties(rng, `${juist} bp`, buren);
    const andere = keuze.filter(x => x !== juist);
    return { vraag: `Hoe lang is het product in baan <b>${nr}</b>? De ladder is een ${LADDERS[l].naam}.`, beeld: svgGel([M(l), ...[1, 2, 3].map(n => baan(String(n), [n === nr ? juist : kies(rng, andere), st(rng)]))], { ladder: l }), opties: o.lijst, juist: o.juist,
      uitleg: `De band in baan ${nr} staat op dezelfde hoogte als de band van ${juist} bp in de ladder. Korte stukken lopen verder. De afstand volgt de logaritme van de lengte, dus de lange stukken liggen dicht op elkaar.`, bron: BRON }; } });
  return uit;
}
