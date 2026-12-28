// Vragen over aminozuren en structuren (94). pKa-waarden van de zijketens: Nelson & Cox,
// Lehninger Principles of Biochemistry, tabel 3-1. De indeling volgt de vier groepen uit de lessen.
import { AMINOZUREN, STRUCTUREN, GROEPEN } from "./moleculen-data.js";
import { svgMolecuul } from "./molecuul.js";
import { kies, opties, heel } from "./kern.js";
import { shuffle } from "../text.js";

export const KLASSEN = {
  apolair: "Apolair",
  polair: "Polair, niet geladen",
  positief: "Polair, positief geladen",
  negatief: "Polair, negatief geladen"
};
const KLASSE = { gly: "apolair", ala: "apolair", val: "apolair", leu: "apolair", ile: "apolair", met: "apolair", pro: "apolair", phe: "apolair", trp: "apolair",
  ser: "polair", thr: "polair", cys: "polair", asn: "polair", gln: "polair", tyr: "polair", lys: "positief", arg: "positief", his: "positief", asp: "negatief", glu: "negatief" };
// Boeken verschillen over deze vier; daar wordt niet naar gevraagd, wel uitgelegd.
export const TWIJFEL = { gly: "Glycine heeft geen echte zijketen en staat soms apart.", cys: "Cysteïne staat in veel boeken bij polair, maar gedraagt zich in eiwitten vaak apolair.",
  tyr: "Tyrosine heeft een OH-groep én een grote ring, en staat soms bij apolair of aromatisch.", trp: "Tryptofaan heeft een NH in de ring en staat soms bij polair." };
export const PKA = { asp: 3.65, glu: 4.25, his: 6.0, cys: 8.18, tyr: 10.07, lys: 10.53, arg: 12.48 };
const ZUUR = new Set(["asp", "glu", "cys", "tyr"]);
const KENMERK = {
  gly: "De zijketen is alleen een H: het kleinste aminozuur en het enige zonder spiegelbeeld.", ala: "De zijketen is één methylgroep.",
  val: "Een V-vormige vertakking direct aan de hoofdketen.", leu: "De vertakking zit één CH₂ verder dan bij valine.", ile: "Vertakt direct aan de hoofdketen, met een langere arm dan valine.",
  met: "Een zwavelatoom midden in de keten (thio-ether). AUG, het startcodon, codeert ervoor.", pro: "De zijketen zit vast aan de N van de hoofdketen en vormt een ring; dat geeft een knik in het eiwit.",
  phe: "Een benzeenring via één CH₂.", trp: "Een dubbele ring met een N (indool): het grootste aminozuur, met de sterkste absorptie bij 280 nm.", ser: "Een CH₂ met een OH.",
  thr: "Als serine, met een extra methylgroep.", cys: "Een CH₂ met een SH; twee cysteïnes vormen een disulfidebrug.", asn: "Een amide (CONH₂) na één CH₂.", gln: "Een amide (CONH₂) na twee CH₂: één langer dan asparagine.",
  tyr: "Fenylalanine met een OH op de ring.", lys: "Vier CH₂ met een aminogroep aan het eind.", arg: "Eindigt op een guanidiniumgroep: één C met drie N's.", his: "Een vijfring met twee N's (imidazool), met een pKa rond 6.",
  asp: "Een carboxylgroep na één CH₂.", glu: "Een carboxylgroep na twee CH₂: één langer dan asparaginezuur."
};

export const aminozuren = Object.entries(AMINOZUREN).map(([id, a]) => ({ id, ...a, klasse: KLASSE[id], pka: PKA[id] ?? null, kenmerk: KENMERK[id] })).sort((a, b) => a.nl.localeCompare(b.nl));
const AZ = Object.fromEntries(aminozuren.map(a => [a.id, a]));
export const structuren = Object.entries(STRUCTUREN).map(([id, s]) => ({ id, ...s }));
export const groepen = Object.entries(GROEPEN).map(([id, g]) => ({ id, ...g }));

// Lading van een zijketen bij een pH (Henderson-Hasselbalch), en de afgeronde vorm voor de vragen.
export function zijlading(id, ph) {
  const pka = PKA[id];
  if (pka === undefined) return 0;
  return ZUUR.has(id) ? -1 / (1 + 10 ** (pka - ph)) : 1 / (1 + 10 ** (ph - pka));
}
export const heleLading = (id, ph) => Math.round(zijlading(id, ph)) + 0;
export function peptideLading(ids, ph) { return ids.reduce((s, id) => s + heleLading(id, ph), 0) + (ph < 8 ? 1 : 0) - (ph > 3 ? 1 : 0); }
export const teken = q => (q > 0 ? `+${q}` : q < 0 ? `−${-q}` : "0");

// Aminozuren die op elkaar lijken: die maken een vraag pas echt een vraag.
const LIJKT = { asp: ["asn", "glu"], asn: ["asp", "gln"], glu: ["gln", "asp"], gln: ["glu", "asn"], leu: ["ile", "val"], ile: ["leu", "val"], val: ["leu", "ile"], ser: ["thr", "cys"], thr: ["ser", "val"],
  cys: ["ser", "met"], met: ["cys", "leu"], phe: ["tyr", "trp"], tyr: ["phe", "trp"], trp: ["phe", "his"], his: ["trp", "arg"], lys: ["arg", "met"], arg: ["lys", "his"], gly: ["ala", "ser"], ala: ["gly", "val"], pro: ["val", "his"] };
const anderen = (rng, id, n = 3) => [...new Set([...LIJKT[id], ...shuffle(Object.keys(AZ).filter(x => x !== id), rng)])].slice(0, n);
const uitlegAz = a => `<b>${a.nl}</b> (${a.drie}, ${a.een}) · ${KLASSEN[a.klasse].toLowerCase()}. ${a.kenmerk}${TWIJFEL[a.id] ? ` ${TWIJFEL[a.id]}` : ""}`;
const plaat = (a, merk) => svgMolecuul(a.t, { titel: "Structuurformule van een aminozuur bij pH 7,4", merk: merk ? a.t.r : null, rand: true });

export const SOORTEN = [
  { id: "structuur", t: "Structuur → naam" }, { id: "naam", t: "Naam → structuur" }, { id: "letters", t: "Drie- en eenlettercode" },
  { id: "klasse", t: "Eigenschap van de zijketen" }, { id: "lading", t: "Lading bij een pH" }, { id: "peptide", t: "Netto lading van een peptide" },
  { id: "groep", t: "Functionele groepen" }, { id: "overig", t: "Basen, suikers, vetten en nucleotiden" }
];

export function pool() {
  const uit = [];
  for (const a of aminozuren) {
    uit.push({ key: `structuur:${a.id}`, soort: "structuur", maak: rng => { const o = opties(rng, a.nl, anderen(rng, a.id).map(x => AZ[x].nl));
      return { vraag: "Welk aminozuur is dit?", beeld: plaat(a), beeldNa: plaat(a, true), opties: o.lijst, juist: o.juist, uitleg: uitlegAz(a) }; } });
    uit.push({ key: `naam:${a.id}`, soort: "naam", maak: rng => { const ids = shuffle([a.id, ...anderen(rng, a.id)], rng);
      return { vraag: `Welke structuur is <b>${a.nl}</b>?`, opties: ids.map(x => plaat(AZ[x])), optieNamen: ids.map(x => AZ[x].nl), beeldOpties: true, juist: ids.indexOf(a.id), uitleg: uitlegAz(a) }; } });
    uit.push({ key: `letters:${a.id}`, soort: "letters", maak: rng => {
      const [vraag, juist, veld] = kies(rng, [[`Wat is de eenlettercode van <b>${a.nl}</b>?`, a.een, "een"], [`Wat is de drielettercode van <b>${a.nl}</b>?`, a.drie, "drie"], [`Welk aminozuur heeft de code <b>${a.een}</b>?`, a.nl, "nl"]]);
      return { vraag, invoer: { label: veld === "nl" ? "Naam" : "Code", soort: veld === "nl" ? "naam" : "code", antwoord: juist, ook: veld === "nl" ? [a.en] : [] }, uitleg: uitlegAz(a) }; } });
    if (!TWIJFEL[a.id]) uit.push({ key: `klasse:${a.id}`, soort: "klasse", maak: () => {
      const ks = Object.keys(KLASSEN);
      return { vraag: `Bij welke groep hoort de zijketen van <b>${a.nl}</b>, bij neutrale pH?`, opties: Object.values(KLASSEN), juist: ks.indexOf(a.klasse), beeldNa: plaat(a, true), uitleg: `${uitlegAz(a)}${a.id === "his" ? " Bij pH 7,4 is maar een klein deel van de histidines echt geladen; hij staat bij de basische aminozuren omdat hij een H⁺ kan opnemen." : ""}` }; } });
    if (a.pka !== null) uit.push({ key: `lading:${a.id}`, soort: "lading", maak: rng => {
      // Minstens 1,5 pH-eenheid van de pKa, zodat de lading een heel getal is.
      const ph = kies(rng, [1, 2, 3, 5, 7, 8, 9, 11, 12, 13].filter(p => Math.abs(p - a.pka) >= 1.5)), q = heleLading(a.id, ph), zuur = ZUUR.has(a.id);
      return { vraag: `De zijketen van <b>${a.nl}</b> heeft pKa ${String(a.pka).replace(".", ",")}. Welke lading heeft de zijketen bij <b>pH ${ph}</b>?`, opties: ["−1", "0", "+1"], juist: q + 1,
        uitleg: `pH ${ph} is ${ph < a.pka ? "lager" : "hoger"} dan de pKa, dus de groep heeft zijn H⁺ ${ph < a.pka ? "nog" : "afgestaan"}. ${zuur ? "Een zure groep is met H⁺ neutraal en zonder H⁺ negatief." : "Een basische groep is met H⁺ positief en zonder H⁺ neutraal."} Lading: <b>${teken(q)}</b>.` }; } });
  }
  for (let n = 3; n <= 6; n++) uit.push({ key: `peptide:${n}`, soort: "peptide", maak: rng => {
    const geladen = ["asp", "glu", "lys", "arg"], ids = Array.from({ length: n }, () => (rng() < 0.6 ? kies(rng, geladen) : kies(rng, ["ala", "gly", "ser", "leu", "val", "phe", "asn"])));
    const q = peptideLading(ids, 7), plus = ids.filter(i => KLASSE[i] === "positief").length, min = ids.filter(i => KLASSE[i] === "negatief").length;
    return { vraag: `Wat is de netto lading van het peptide <b>${ids.map(i => AZ[i].drie).join("–")}</b> bij pH 7? Reken de uiteinden mee.`, invoer: { label: "Netto lading", soort: "getal", getal: q, antwoord: teken(q), marge: 0 },
      uitleg: `N-uiteinde +1, C-uiteinde −1, positieve zijketens ${plus} (Lys, Arg), negatieve zijketens ${min} (Asp, Glu). Samen 1 − 1 + ${plus} − ${min} = <b>${teken(q)}</b>.` }; } });
  for (const g of groepen) g.vb.forEach((v, i) => uit.push({ key: `groep:${g.id}:${i}`, soort: "groep", maak: rng => {
    const o = opties(rng, g.nl, groepen.map(x => x.nl));
    return { vraag: "Welke functionele groep is hier gekleurd?", beeld: svgMolecuul(v, { titel: "Molecuul met een gekleurde functionele groep", merk: v.r }), opties: o.lijst, juist: o.juist, uitleg: `<b>${g.nl}.</b> ${g.uitleg}` }; } }));
  for (const s of structuren) uit.push({ key: `overig:${s.id}`, soort: "overig", maak: rng => {
    const zelfde = structuren.filter(x => x.groep === s.groep).map(x => x.nl), meer = zelfde.length >= 4 ? zelfde : [...zelfde, ...structuren.map(x => x.nl)];
    const o = opties(rng, s.nl, meer);
    return { vraag: "Welk molecuul is dit?", beeld: svgMolecuul(s.t, { titel: "Structuurformule", schaal: s.t.a.length > 22 ? 36 : 30 }), opties: o.lijst, juist: o.juist, uitleg: `<b>${s.nl}</b> (${s.formule}, ${s.massa.toFixed(2).replace(".", ",")} g/mol). ${s.uitleg}` }; } });
  return uit;
}
