// Labrekentrainer (#95): eindeloos nieuwe opgaven met een uitwerking in stappen.
// Gebruikt de sjablonen van de oefentoets (rekenen.js) en voegt er een reeks aan toe.
// Een sjabloon hier: { id, titel, groep, formule, maak(rng) → { vraag, antwoord, eenheid, marge, stappen, let? } }.
import { SJABLONEN, fmt } from "../rekenen.js";
import { kies, heel } from "./kern.js";

export const GROEPEN = [["oplossing", "Oplossingen en verdunnen"], ["dna", "DNA, PCR en primers"], ["cel", "Cellen en kolonies"], ["meten", "Meten, eiwit en buffers"], ["bio", "Bio-informatica"]];
const r1 = (rng, a, b, d = 1) => heel(rng, a * 10 ** d, b * 10 ** d) / 10 ** d;
const f = fmt;

// Formule en groep bij de sjablonen die er al waren.
const BESTAAND = {
  verdunning: ["oplossing", "C₁ · V₁ = C₂ · V₂"], molariteit: ["oplossing", "n = m / M en c = n / V"], a260: ["dna", "c = A₂₆₀ × factor × verdunning"], ddct: ["dna", "ΔΔCt = ΔCt(behandeld) − ΔCt(controle); fold change = 2^−ΔΔCt"],
  "pcr-kopieen": ["dna", "N = N₀ × 2ⁿ"], kopieaantal: ["dna", "kopieën = massa × Nₐ / (lengte × 650)"], kve: ["cel", "KVE/mL = kolonies / (volume × verdunning)"], generatietijd: ["cel", "n = log₂(Nₜ / N₀) en g = t / n"],
  henderson: ["meten", "pH = pKa + log([base] / [zuur])"], "lambert-beer": ["meten", "A = ε · c · l"], kalibratielijn: ["meten", "y = a·x + b, dus x = (y − b) / a"], ligatie: ["dna", "ng insert = ng vector × (bp insert / bp vector) × verhouding"],
  standaarddeviatie: ["meten", "VC = s / gemiddelde × 100%"], "kans-reeks": ["bio", "verwachting = (1/4)ⁿ × lengte"], "kans-degeneraat": ["bio", "kans = product van de kans per positie"], "e-waarde-database": ["bio", "E is evenredig met de grootte van de database"],
  identiteit: ["bio", "identiteit = gelijke posities / lengte van de uitlijning × 100%"], amplicon: ["bio", "lengte = eind − begin + 1"], "aminozuren-orf": ["bio", "aminozuren = (bp − 3) / 3"]
};

export const EXTRA = [
  { id: "afwegen", titel: "Hoeveel gram afwegen", groep: "oplossing", formule: "m = c · V · M", maak(rng) {
    const [stof, mw] = kies(rng, [["NaCl", 58.44], ["glucose", 180.16], ["Tris", 121.14], ["KCl", 74.55], ["glycine", 75.07], ["NaOH", 40.0]]), c = kies(rng, [10, 25, 50, 100, 150, 250, 500]), v = kies(rng, [50, 100, 250, 500, 1000]);
    const m = c / 1000 * v / 1000 * mw;
    return { vraag: `Hoeveel gram <b>${stof}</b> (M = ${f(mw)} g/mol) weeg je af voor <b>${v} mL</b> van <b>${c} mM</b>?`, antwoord: m, eenheid: "g",
      stappen: [`Reken om: ${c} mM = ${f(c / 1000, 3)} mol/L en ${v} mL = ${f(v / 1000, 3)} L.`, `Aantal mol: n = c × V = ${f(c / 1000, 3)} × ${f(v / 1000, 3)} = ${f(c * v / 1e6, 5)} mol.`, `Massa: m = n × M = ${f(c * v / 1e6, 5)} × ${f(mw)} = <b>${f(m, 3)} g</b>.`] };
  } },
  { id: "massaprocent", titel: "Procent w/v", groep: "oplossing", formule: "% (w/v) = gram per 100 mL", maak(rng) {
    const [stof, p] = kies(rng, [["agarose", kies(rng, [0.8, 1, 1.2, 1.5, 2])], ["SDS", kies(rng, [0.1, 1, 10])], ["BSA", kies(rng, [1, 3, 5])], ["NaCl", kies(rng, [0.9, 5])]]), v = kies(rng, [40, 50, 80, 120, 150, 250]);
    return { vraag: `Hoeveel gram <b>${stof}</b> heb je nodig voor <b>${v} mL</b> van <b>${f(p)}% (w/v)</b>?`, antwoord: p * v / 100, eenheid: "g",
      stappen: [`${f(p)}% (w/v) betekent ${f(p)} g per 100 mL.`, `m = ${f(p)} × ${v} / 100 = <b>${f(p * v / 100, 3)} g</b>.`] };
  } },
  { id: "procent-molair", titel: "Van procent naar molair", groep: "oplossing", formule: "c = (% × 10) / M", maak(rng) {
    const [stof, mw, ps] = kies(rng, [["NaCl", 58.44, [0.9, 3, 5]], ["glucose", 180.16, [1, 5, 10]], ["SDS", 288.38, [0.1, 1, 10]]]), p = kies(rng, ps), c = p * 10 / mw * 1000;
    return { vraag: `Een oplossing bevat <b>${f(p)}% (w/v) ${stof}</b> (M = ${f(mw)} g/mol). Hoeveel mM is dat?`, antwoord: c, eenheid: "mM",
      stappen: [`${f(p)}% (w/v) = ${f(p)} g per 100 mL = ${f(p * 10)} g/L.`, `c = ${f(p * 10)} / ${f(mw)} = ${f(c / 1000, 4)} mol/L.`, `Maal 1000: <b>${f(c)} mM</b>.`] };
  } },
  { id: "stock-x", titel: "Werken met een 10× of 50× stock", groep: "oplossing", formule: "V(stock) = V(eind) × X(eind) / X(stock)", maak(rng) {
    const [naam, x] = kies(rng, [["TAE", 50], ["TBE", 10], ["PBS", 10], ["TBS", 20], ["loopbuffer", 10]]), v = kies(rng, [200, 300, 500, 750, 1000, 2000]), e = kies(rng, [1, 1, 0.5]);
    const s = v * e / x;
    return { vraag: `Je maakt <b>${v} mL ${f(e)}× ${naam}</b> uit een <b>${x}×</b> stock. Hoeveel mL <b>water</b> voeg je toe?`, antwoord: v - s, eenheid: "mL", marge: 0.005,
      stappen: [`Stock: ${v} × ${f(e)} / ${x} = ${f(s)} mL.`, `Water: ${v} − ${f(s)} = <b>${f(v - s)} mL</b>.`], let: "Er wordt naar het water gevraagd, niet naar de stock." };
  } },
  { id: "verdunningsfactor", titel: "Verdunningsfactor", groep: "oplossing", formule: "factor = totaal volume / volume monster", maak(rng) {
    const a = kies(rng, [5, 10, 20, 25, 50, 100]), b = a * kies(rng, [1, 3, 4, 9, 19, 24, 49]);
    return { vraag: `Je mengt <b>${a} µL</b> monster met <b>${b} µL</b> buffer. Hoeveel keer is het monster verdund?`, antwoord: (a + b) / a, eenheid: "×",
      stappen: [`Totaal volume: ${a} + ${b} = ${a + b} µL.`, `Factor: ${a + b} / ${a} = <b>${f((a + b) / a)}×</b>.`], let: `Deel door het totaal, niet door de buffer: ${b} / ${a} = ${f(b / a)} is fout.` };
  } },
  { id: "reeks", titel: "Seriële verdunning", groep: "oplossing", formule: "cₙ = c₀ / factorⁿ", maak(rng) {
    const c0 = kies(rng, [50, 100, 200, 500, 1000, 2000]), fac = kies(rng, [2, 3, 5, 10]), n = heel(rng, 2, fac === 10 ? 5 : 6), c = c0 / fac ** n;
    return { vraag: `Je begint met <b>${c0} µg/mL</b> en verdunt <b>${n} keer</b> achter elkaar <b>1:${fac}</b> (1 deel op ${fac} delen totaal). Wat is de concentratie in de laatste buis?`, antwoord: c, eenheid: "µg/mL",
      stappen: [`Totale verdunning: ${fac}^${n} = ${f(fac ** n)}.`, `c = ${c0} / ${f(fac ** n)} = <b>${f(c, 4)} µg/mL</b>.`] };
  } },
  { id: "rcf", titel: "Van rpm naar g", groep: "meten", formule: "RCF = 1,118 · 10⁻⁵ × r × rpm² (r in cm)", maak(rng) {
    const r = r1(rng, 6, 18), n = kies(rng, [1000, 1500, 3000, 4000, 8000, 10000, 13000]), g = 1.118e-5 * r * n * n;
    return { vraag: `Een rotor heeft een straal van <b>${f(r)} cm</b> en draait op <b>${n} rpm</b>. Hoe groot is de RCF in × g?`, antwoord: g, eenheid: "× g",
      stappen: [`rpm² = ${n}² = ${f(n * n)}.`, `RCF = 1,118 × 10^-5 × ${f(r)} × ${f(n * n)} = <b>${f(g, 0)} × g</b>.`] };
  } },
  { id: "rpm", titel: "Van g naar rpm", groep: "meten", formule: "rpm = √(RCF / (1,118 · 10⁻⁵ × r))", maak(rng) {
    const r = r1(rng, 6, 18), g = kies(rng, [200, 300, 500, 1000, 4000, 10000, 12000]), n = Math.sqrt(g / (1.118e-5 * r));
    return { vraag: `Het protocol vraagt <b>${g} × g</b>. Je rotor heeft een straal van <b>${f(r)} cm</b>. Hoeveel rpm stel je in?`, antwoord: n, eenheid: "rpm",
      stappen: [`Noemer: 1,118 × 10^-5 × ${f(r)} = ${f(1.118e-5 * r, 2)}.`, `${g} / (${f(1.118e-5 * r, 2)}) = ${f(g / (1.118e-5 * r))}.`, `Wortel: <b>${f(n, 0)} rpm</b>.`] };
  } },
  { id: "enzymactiviteit", titel: "Enzymactiviteit", groep: "meten", formule: "U/mL = (ΔA/min × Vtotaal) / (ε × l × Venzym)", maak(rng) {
    const da = r1(rng, 0.03, 0.4, 3), vt = kies(rng, [1, 1.5, 2, 3]), ve = kies(rng, [10, 20, 50, 100]), u = da * vt / (6.22 * ve / 1000);
    return { vraag: `De absorptie van NADH bij 340 nm verandert met <b>${f(da, 3)} per minuut</b>. Het cuvet bevat <b>${f(vt)} mL</b> met <b>${ve} µL</b> enzym (ε = 6,22 mM⁻¹·cm⁻¹, l = 1 cm). Wat is de activiteit in U/mL enzym?`, antwoord: u, eenheid: "U/mL",
      stappen: [`Snelheid: ${f(da, 3)} / 6,22 = ${f(da / 6.22, 5)} mM per minuut, dus µmol per mL per minuut.`, `In het hele cuvet: ${f(da / 6.22, 5)} × ${f(vt)} = ${f(da / 6.22 * vt, 5)} µmol/min = U.`, `Per mL enzym: ${f(da / 6.22 * vt, 5)} / ${f(ve / 1000, 3)} = <b>${f(u)} U/mL</b>.`] };
  } },
  { id: "specifiek", titel: "Specifieke activiteit en zuivering", groep: "meten", formule: "specifieke activiteit = U / mg eiwit", maak(rng) {
    const u0 = kies(rng, [2000, 5000, 8000, 12000]), m0 = kies(rng, [200, 400, 500, 800]), op = kies(rng, [0.3, 0.45, 0.6, 0.75]), m1 = kies(rng, [2, 4, 5, 8, 10]), u1 = u0 * op, x = (u1 / m1) / (u0 / m0);
    return { vraag: `Ruw extract: <b>${u0} U</b> in <b>${m0} mg</b> eiwit. Na zuivering: <b>${f(u1)} U</b> in <b>${m1} mg</b>. Hoeveel keer is het enzym gezuiverd?`, antwoord: x, eenheid: "×",
      stappen: [`Voor: ${u0} / ${m0} = ${f(u0 / m0)} U/mg.`, `Na: ${f(u1)} / ${m1} = ${f(u1 / m1)} U/mg.`, `Zuiveringsfactor: ${f(u1 / m1)} / ${f(u0 / m0)} = <b>${f(x)}×</b>.`], let: `De opbrengst is iets anders: ${f(u1)} / ${u0} = ${f(op * 100)}%.` };
  } },
  { id: "rf", titel: "Rf-waarde", groep: "meten", formule: "Rf = afstand stof / afstand loopfront", maak(rng) {
    const fr = r1(rng, 6, 14), s = r1(rng, 1, fr - 1);
    return { vraag: `Op een TLC-plaat loopt het front <b>${f(fr)} cm</b> en de vlek <b>${f(s)} cm</b> vanaf de startlijn. Wat is de Rf?`, antwoord: s / fr, eenheid: "",
      stappen: [`Rf = ${f(s)} / ${f(fr)} = <b>${f(s / fr)}</b>.`], let: "Een Rf heeft geen eenheid en ligt tussen 0 en 1." };
  } },
  { id: "terugvinding", titel: "Terugvinding (recovery)", groep: "meten", formule: "terugvinding = (gevonden met spike − zonder spike) / toegevoegd × 100%", maak(rng) {
    const c = r1(rng, 5, 40), s = kies(rng, [10, 20, 25, 50]), t = r1(rng, c + s * 0.8, c + s * 1.1), p = (t - c) / s * 100;
    return { vraag: `Een monster bevat <b>${f(c)} ng/mL</b>. Je voegt <b>${s} ng/mL</b> toe en meet daarna <b>${f(t)} ng/mL</b>. Wat is de terugvinding?`, antwoord: p, eenheid: "%",
      stappen: [`Teruggevonden: ${f(t)} − ${f(c)} = ${f(t - c)} ng/mL.`, `Ten opzichte van wat je toevoegde: ${f(t - c)} / ${s} × 100% = <b>${f(p)}%</b>.`] };
  } },
  { id: "qpcr-efficientie", titel: "qPCR-efficiëntie uit de helling", groep: "dna", formule: "E = (10<sup>−1/helling</sup> − 1) × 100%", maak(rng) {
    const h = -r1(rng, 3.1, 3.8, 2), e = (10 ** (-1 / h) - 1) * 100;
    return { vraag: `De ijklijn van een qPCR (Ct tegen log kopieën) heeft een helling van <b>${f(h)}</b>. Wat is de efficiëntie in procent?`, antwoord: e, eenheid: "%", marge: 0.01,
      stappen: [`−1 / helling = −1 / ${f(h)} = ${f(-1 / h, 4)}.`, `10^${f(-1 / h, 4)} = ${f(10 ** (-1 / h), 3)}: zoveel keer meer product per cyclus.`, `E = (${f(10 ** (-1 / h), 3)} − 1) × 100% = <b>${f(e, 1)}%</b>.`], let: "Een helling van −3,32 hoort bij 100%." };
  } },
  { id: "gc", titel: "GC-percentage", groep: "dna", formule: "GC% = (G + C) / lengte × 100%", maak(rng) {
    const s = Array.from({ length: heel(rng, 18, 24) }, () => kies(rng, "ACGT")).join(""), n = [...s].filter(b => "GC".includes(b)).length;
    return { vraag: `Wat is het GC-percentage van deze primer? <span class="tr-seq">${s}</span>`, antwoord: n / s.length * 100, eenheid: "%", marge: 0.01,
      stappen: [`Lengte: ${s.length} nt.`, `G en C samen: ${n}.`, `${n} / ${s.length} × 100% = <b>${f(n / s.length * 100, 1)}%</b>.`] };
  } },
  { id: "wallace", titel: "Smelttemperatuur (2+4-regel)", groep: "dna", formule: "Tm = 2 × (A + T) + 4 × (G + C)", maak(rng) {
    const s = Array.from({ length: heel(rng, 14, 20) }, () => kies(rng, "ACGT")).join(""), gc = [...s].filter(b => "GC".includes(b)).length, at = s.length - gc;
    return { vraag: `Schat de Tm van deze primer met de 2+4-regel (Wallace): <span class="tr-seq">${s}</span>`, antwoord: 2 * at + 4 * gc, eenheid: "°C", marge: 0,
      stappen: [`A en T: ${at}. G en C: ${gc}.`, `Tm = 2 × ${at} + 4 × ${gc} = <b>${2 * at + 4 * gc} °C</b>.`], let: "De regel is een grove schatting voor korte oligo's in 1 M zout." };
  } },
  { id: "pmol", titel: "Van ng naar pmol DNA", groep: "dna", formule: "pmol = ng × 1000 / (bp × 650)", maak(rng) {
    const ng = kies(rng, [10, 25, 50, 100, 200, 500]), bp = kies(rng, [200, 500, 800, 1200, 3000, 5400]), x = ng * 1000 / (bp * 650);
    return { vraag: `Hoeveel pmol is <b>${ng} ng</b> dubbelstrengs DNA van <b>${bp} bp</b>? (650 g/mol per bp)`, antwoord: x, eenheid: "pmol",
      stappen: [`Molmassa: ${bp} × 650 = ${f(bp * 650)} g/mol, dus pg/pmol.`, `${ng} ng = ${ng * 1000} pg.`, `${ng * 1000} / ${f(bp * 650)} = <b>${f(x, 4)} pmol</b>.`] };
  } },
  { id: "mastermix", titel: "Mastermix voor PCR", groep: "dna", formule: "volume = µL per reactie × (reacties + extra)", maak(rng) {
    const n = heel(rng, 6, 40), ex = kies(rng, [1, 2, 10]), [wat, v] = kies(rng, [["2× mastermix", 12.5], ["forward-primer", 0.5], ["10× buffer", 2.5], ["water", 8.5], ["dNTP-mix", 0.5]]), tot = ex === 10 ? n * 1.1 : n + ex;
    return { vraag: `Je maakt een mastermix voor <b>${n} reacties</b> plus ${ex === 10 ? "<b>10% extra</b>" : `<b>${ex} extra</b>`}. Per reactie gaat er <b>${f(v)} µL ${wat}</b> in. Hoeveel µL ${wat} heb je nodig?`, antwoord: tot * v, eenheid: "µL", marge: 0.01,
      stappen: [ex === 10 ? `Reken met ${n} × 1,1 = ${f(tot)} reacties.` : `Reken met ${n} + ${ex} = ${tot} reacties.`, `${f(tot)} × ${f(v)} = <b>${f(tot * v)} µL</b>.`] };
  } },
  { id: "eindconcentratie", titel: "Eindconcentratie van een primer", groep: "dna", formule: "V₁ = C₂ · V₂ / C₁", maak(rng) {
    const e = kies(rng, [0.2, 0.25, 0.4, 0.5]), s = kies(rng, [5, 10, 20]), v = kies(rng, [20, 25, 50]), x = e * v / s;
    return { vraag: `Je wilt <b>${f(e)} µM</b> primer in een PCR van <b>${v} µL</b>. De primerstock is <b>${s} µM</b>. Hoeveel µL primer pipetteer je?`, antwoord: x, eenheid: "µL",
      stappen: [`V₁ = C₂ × V₂ / C₁ = ${f(e)} × ${v} / ${s}.`, `= <b>${f(x, 3)} µL</b>.`] };
  } },
  { id: "telkamer", titel: "Cellen tellen in een Bürker- of Neubauer-telkamer", groep: "cel", formule: "cellen/mL = gemiddelde per groot vak × 10⁴ × verdunning", maak(rng) {
    const xs = Array.from({ length: 4 }, () => heel(rng, 25, 70)), d = kies(rng, [2, 5, 10]), g = xs.reduce((a, b) => a + b, 0) / 4, c = g * 1e4 * d;
    return { vraag: `Je telt in vier grote vakken (1 mm² × 0,1 mm diep) <b>${xs.join(", ")}</b> cellen. De suspensie was <b>${d}×</b> verdund. Hoeveel cellen per mL zaten er in de suspensie?`, antwoord: c, eenheid: "cellen/mL",
      stappen: [`Gemiddelde: ${xs.reduce((a, b) => a + b, 0)} / 4 = ${f(g)} per vak.`, `Een vak bevat 0,1 mm³ = 10^-4 mL, dus maal 10^4: ${f(g * 1e4)}.`, `Maal de verdunning: × ${d} = <b>${f(c)} cellen/mL</b>.`] };
  } },
  { id: "levensvatbaar", titel: "Levensvatbaarheid met trypaanblauw", groep: "cel", formule: "levend% = levend / (levend + dood) × 100%", maak(rng) {
    const a = heel(rng, 90, 260), b = heel(rng, 5, 50);
    return { vraag: `Na kleuring met trypaanblauw tel je <b>${a} kleurloze</b> en <b>${b} blauwe</b> cellen. Wat is de levensvatbaarheid?`, antwoord: a / (a + b) * 100, eenheid: "%", marge: 0.01,
      stappen: ["Blauwe cellen zijn dood: hun membraan laat de kleurstof door.", `Totaal: ${a} + ${b} = ${a + b}.`, `${a} / ${a + b} × 100% = <b>${f(a / (a + b) * 100, 1)}%</b>.`] };
  } },
  { id: "uitzaaien", titel: "Cellen uitzaaien", groep: "cel", formule: "V = gewenst aantal cellen / concentratie", maak(rng) {
    const n = kies(rng, [1e5, 2e5, 3e5, 5e5]), w = kies(rng, [3, 6, 12]), c = heel(rng, 8, 40) * 1e5, x = n * w / c;
    return { vraag: `Je hebt een suspensie van <b>${f(c)}</b> cellen/mL en wilt <b>${w} putjes</b> met elk <b>${f(n)}</b> cellen. Hoeveel mL suspensie heb je in totaal nodig?`, antwoord: x, eenheid: "mL",
      stappen: [`Cellen nodig: ${w} × ${f(n)} = ${f(n * w)}.`, `V = ${f(n * w)} / ${f(c)} = <b>${f(x, 3)} mL</b>.`] };
  } },
  { id: "moi", titel: "MOI: hoeveel virus", groep: "cel", formule: "V = MOI × cellen / titer", maak(rng) {
    const m = kies(rng, [0.1, 0.5, 1, 5]), n = kies(rng, [2e5, 5e5, 1e6]), t = kies(rng, [1e7, 5e7, 1e8, 2e8]), x = m * n / t * 1000;
    return { vraag: `Je infecteert <b>${f(n)}</b> cellen met een virus bij een MOI van <b>${f(m)}</b>. De titer is <b>${f(t)}</b> pfu/mL. Hoeveel µL voeg je toe?`, antwoord: x, eenheid: "µL",
      stappen: [`Deeltjes nodig: ${f(m)} × ${f(n)} = ${f(m * n)} pfu.`, `V = ${f(m * n)} / ${f(t)} = ${f(x / 1000, 5)} mL.`, `Maal 1000: <b>${f(x, 3)} µL</b>.`] };
  } }
];

// Een opgave uit een bestaand sjabloon heeft één regel uitwerking: op de puntkomma's knippen geeft de stappen.
const uitBestaand = s => ({ id: s.id, titel: s.titel, groep: BESTAAND[s.id][0], formule: BESTAAND[s.id][1], maak: rng => { const o = s.maak(rng); return { ...o, stappen: o.uitwerking.split(/;\s+/) }; } });
export const opgavesoorten = [...SJABLONEN.filter(s => BESTAAND[s.id]).map(uitBestaand), ...EXTRA];

export const netjes = x => { const a = Math.abs(x); return fmt(x, a && (a >= 1e5 || a < 1e-3) ? 2 : a >= 1000 ? 0 : a >= 10 ? 1 : a >= 0.1 ? 3 : 5); };
// 10^-5 en 2^19 als echte machten tonen.
const macht = s => s.replace(/\^([-−]?\d+|−ΔΔCt)/g, (_, m) => `<sup>${m.replace("-", "−")}</sup>`);
export function pool() {
  return opgavesoorten.map(s => ({ key: s.id, soort: s.id, groep: s.groep, maak: rng => {
    const o = s.maak(rng);
    return { vraag: macht(o.vraag), invoer: { label: "Antwoord", soort: "getal", getal: o.antwoord, antwoord: netjes(o.antwoord), eenheid: o.eenheid, marge: o.marge ?? 0.02 },
      uitleg: `<p class="tr-formule">${macht(s.formule)}</p><ol class="tr-stappen">${o.stappen.map(x => `<li>${macht(x)}</li>`).join("")}</ol>${o.let ? `<p class="tr-letop">${o.let}</p>` : ""}` };
  } }));
}
