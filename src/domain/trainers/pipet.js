// Pipetteerspel (#172): zoek de fout in een getekende 96-wellsplaat, lees een pipet af en kies de juiste techniek.
// Een putje: { v: volume (1 = zoals bedoeld), c: kleur 0..1, bel? }. Alle platen zijn verzonnen.
import { esc } from "../text.js";
import { kies, heel, opties } from "./kern.js";

export const GROEPEN = [["zoek", "Zoek het putje"], ["wat", "Wat ging er mis?"], ["voorkom", "Hoe voorkom je het?"], ["aflezen", "Pipet kiezen en aflezen"], ["techniek", "Techniek"]];
const RIJEN = "ABCDEFGH";
export const putje = (r, k) => `${RIJEN[r]}${k + 1}`;
const plaat = fn => Array.from({ length: 96 }, (_, i) => fn(Math.floor(i / 12), i % 12));
const ruis = r => .97 + r() * .06;

// De drie platen waar een fout in komt.
const PLANNEN = {
  gelijk: { tekst: "Elk putje hoort <b>100 µL van dezelfde gekleurde oplossing</b> te krijgen.", maak: r => plaat(() => ({ v: ruis(r), c: .6 })) },
  reeks: { tekst: "Elke rij is een <b>verdunningsreeks van 1:2</b>: het sterkst in kolom 1, elke kolom twee keer zo licht tot en met kolom 11. Kolom 12 is de <b>blanco</b> zonder kleurstof. Overal 100 µL.", maak: r => plaat((_, k) => ({ v: ruis(r), c: k === 11 ? 0 : .95 * .62 ** k })) },
  duplo: { tekst: "Kolom 1 en 2 zijn de <b>standaardreeks in duplo</b>: het sterkst in rij A, elke rij lichter, en rij H is de blanco. Vanaf kolom 3 staan <b>monsters in duplo</b>, steeds twee kolommen naast elkaar. Overal 100 µL.", maak: r => {
    const m = plaat(() => r()), c = (y, k) => (k < 2 ? (y === 7 ? 0 : .95 * .62 ** y) : .1 + .8 * m[y * 12 + (k - k % 2)]);
    return plaat((y, k) => ({ v: ruis(r), c: c(y, k) }));
  } }
};

// F(id, naam, plan, fout(p, rng) → { goed: [putjes], tekst }, zie, oorzaak, voorkom, lijkt)
const F = (id, naam, plan, fout, zie, oorzaak, voorkom, lijkt, zoek = true) => ({ id, naam, plan, fout, zie, oorzaak, voorkom, lijkt, zoek });
const rijVan = (y, van = 0, tot = 11) => Array.from({ length: tot - van + 1 }, (_, i) => putje(y, van + i));
const kolomVan = k => Array.from({ length: 8 }, (_, y) => putje(y, k));
export const fouten = [
  F("leeg", "Putje overgeslagen", "gelijk", (p, r) => { const y = heel(r, 0, 7), k = heel(r, 0, 11); p[y * 12 + k] = { v: 0, c: 0 }; return { goed: [putje(y, k)], tekst: putje(y, k) }; },
    "Eén putje is leeg", "Eén putje is overgeslagen", "Pipetteer in een vaste volgorde en houd bij waar je bent, bijvoorbeeld met de doos tips als plattegrond", ["dubbel", "kanaal", "schuif"]),
  F("dubbel", "Putje dubbel gevuld", "gelijk", (p, r) => { const y = heel(r, 0, 7), k = heel(r, 0, 11); p[y * 12 + k].v = 2; return { goed: [putje(y, k)], tekst: putje(y, k) }; },
    "Eén putje heeft twee keer zoveel volume", "Eén putje is twee keer gevuld", "Stop niet halverwege een rij en kruis op je plaatschema af wat je hebt gedaan", ["leeg", "verzet", "schuif"]),
  F("schuif", "Kolom dubbel en kolom leeg", "gelijk", (p, r) => { const k = heel(r, 1, 9), n = k + 1; for (let y = 0; y < 8; y++) { p[y * 12 + k].v = 2; p[y * 12 + n] = { v: 0, c: 0 }; } return { goed: [...kolomVan(k), ...kolomVan(n)], tekst: `kolom ${k + 1} en ${n + 1}` }; },
    "Eén kolom heeft het dubbele volume en de kolom ernaast is leeg", "Met de meerkanaalspipet is dezelfde kolom twee keer gevuld en de volgende overgeslagen", "Schuif de deksel of een vel papier mee over de kolommen die klaar zijn", ["dubbel", "kanaal", "verzet"]),
  F("kanaal", "Eén kanaal van de meerkanaalspipet", "gelijk", (p, r) => { const y = heel(r, 0, 7); for (let k = 0; k < 12; k++) p[y * 12 + k].v = .45 + r() * .15; return { goed: rijVan(y), tekst: `rij ${RIJEN[y]}` }; },
    "Eén hele rij heeft te weinig volume, de andere rijen zijn goed", "Eén tip zat los op de meerkanaalspipet en zoog lucht aan", "Druk de tips recht en stevig aan en vergelijk voor het uitspuiten of alle tips even vol zijn", ["verzet", "rand", "leeg"]),
  F("verzet", "Volume verlopen", "gelijk", (p, r) => { const s = heel(r, 4, 8); for (let y = 0; y < 8; y++) for (let k = s; k < 12; k++) p[y * 12 + k].v = .7 * ruis(r); return { goed: Array.from({ length: 12 - s }, (_, i) => kolomVan(s + i)).flat(), tekst: `kolom ${s + 1} tot en met 12` }; },
    "Vanaf een bepaalde kolom hebben alle putjes minder volume", "Het ingestelde volume is tijdens het werk verdraaid", "Vergrendel het volume en kijk bij elke nieuwe kolom op het venster van de pipet", ["kanaal", "rand", "schuif"]),
  F("rand", "Verdamping aan de rand", "gelijk", p => { const g = []; for (let y = 0; y < 8; y++) for (let k = 0; k < 12; k++) if (y % 7 === 0 || k % 11 === 0) { p[y * 12 + k].v = .68; p[y * 12 + k].c = .85; g.push(putje(y, k)); } return { goed: g, tekst: "de buitenste rand van de plaat" }; },
    "De buitenste putjes hebben minder volume en een sterkere kleur", "Uit de buitenste putjes is vloeistof verdampt tijdens de incubatie", "Plak de plaat af, incubeer vochtig en vul de rand zo nodig met alleen buffer", ["verzet", "kanaal", "gedraaid"]),
  F("bel", "Luchtbel", "gelijk", (p, r) => { const y = heel(r, 0, 7), k = heel(r, 0, 11); p[y * 12 + k].bel = true; return { goed: [putje(y, k)], tekst: putje(y, k) }; },
    "In één putje zit een luchtbel", "Bij het uitspuiten is lucht meegekomen", "Druk bij het uitspuiten van schuimende vloeistof niet door tot de tweede stop en prik een bel door met een schone naald", ["leeg", "dubbel", "besmet"]),
  F("stap", "Verdunningsstap overgeslagen", "reeks", (p, r) => { const y = heel(r, 0, 7), k = heel(r, 2, 4); for (let i = k; i < 11; i++) p[y * 12 + i].c = 0; return { goed: [putje(y, k)], tekst: `${putje(y, k)}, het eerste putje zonder kleur` }; },
    "In één rij stopt de verdunningsreeks: vanaf een putje is er geen kleur meer", "In één rij kwam bij een stap niets in het volgende putje, bijvoorbeeld door een verstopte tip; daarna is alleen buffer verdund", "Kijk bij elke stap of alle tips gevuld zijn en of de kleur in het nieuwe putje verandert", ["omgekeerd", "besmet", "extra"]),
  F("extra", "Te veel overgebracht", "reeks", (p, r) => { const y = heel(r, 0, 7), k = heel(r, 3, 5); for (let i = k; i < 11; i++) p[y * 12 + i].c = .95 * .62 ** (i - 2); return { goed: [putje(y, k)], tekst: `${putje(y, k)}, het eerste putje dat te donker is` }; },
    "In één rij zijn alle putjes vanaf een bepaalde stap te donker", "Bij één stap is te veel overgebracht, en die fout werkt door in alle volgende putjes", "Controleer het ingestelde volume en veeg een druppel buiten aan de tip af voordat je uitspuit", ["stap", "omgekeerd", "besmet"]),
  F("omgekeerd", "Reeks de verkeerde kant op", "reeks", (p, r) => { const y = heel(r, 0, 7); for (let i = 0; i < 11; i++) p[y * 12 + i].c = .95 * .62 ** (10 - i); return { goed: rijVan(y), tekst: `rij ${RIJEN[y]}` }; },
    "In één rij loopt de verdunningsreeks de andere kant op", "De reeks in die rij is aan de verkeerde kant begonnen", "Zet op de plaat zelf een pijl met de richting van de verdunning", ["stap", "gedraaid", "extra"]),
  F("besmet", "Blanco besmet", "reeks", (p, r) => { const y = heel(r, 0, 7); p[y * 12 + 11].c = .3; return { goed: [putje(y, 11)], tekst: putje(y, 11) }; },
    "Eén putje van de blanco is gekleurd", "Er is monster in de blanco gekomen, door spatten of door een gebruikte tip", "Vul de blanco als eerste en neem voor elke nieuwe oplossing een schone tip", ["stap", "extra", "omgekeerd"]),
  F("wissel", "Twee monsters verwisseld", "duplo", (p, r) => {
    const y = heel(r, 0, 7), k = kies(r, [3, 5, 7, 9]), a = y * 12 + k, b = a + 1;
    for (const i of [a - 1, a]) p[i].c = .85; for (const i of [b, b + 1]) p[i].c = .15;
    [p[a].c, p[b].c] = [p[b].c, p[a].c];
    return { goed: [putje(y, k), putje(y, k + 1)], tekst: `${putje(y, k)} en ${putje(y, k + 1)}` };
  }, "Bij twee duplo's naast elkaar is er één donker en één licht putje, terwijl duplo's gelijk horen te zijn", "Twee monsters zijn verwisseld", "Zet de buizen in dezelfde volgorde als het plaatschema en verplaats een buis zodra je hem hebt gebruikt", ["gedraaid", "besmet", "dubbel"]),
  F("gedraaid", "Plaat gedraaid", "duplo", p => { p.reverse(); return { goed: [], tekst: "" }; },
    "De standaardreeks staat in kolom 11 en 12 en loopt van onder naar boven", "De plaat lag een halve slag gedraaid", "Leg de afgeschuinde hoek of A1 altijd linksboven en schrijf op de plaat wat boven is", ["wissel", "omgekeerd", "rand"], false)
];
const PER = Object.fromEntries(fouten.map(x => [x.id, x]));

export function maakPlaat(id, rng) {
  const p = PLANNEN[PER[id].plan].maak(rng);
  return { putjes: p, plan: PLANNEN[PER[id].plan].tekst, ...PER[id].fout(p, rng) };
}
const hoeVol = v => (v === 0 ? "leeg" : `${Math.round(v * 20) * 5} µL`), kleurWoord = c => (c <= .01 ? "kleurloos" : c < .12 ? "heel licht" : c < .3 ? "licht" : c < .6 ? "middel" : "donker");
// De plaat als raster. Met `wijs` is elk putje een knop.
export function htmlPlaat(putjes, { wijs = false, titel = "Getekende plaat met 96 putjes" } = {}) {
  const cel = (w, i) => {
    const n = putje(Math.floor(i / 12), i % 12), stijl = `style="--v:${(w.v * 44).toFixed(0)}%;--c:${(w.c * 100).toFixed(0)}%"`, bel = w.bel ? '<i class="pp-bel"></i>' : "";
    return wijs ? `<button type="button" class="pp-w" data-actie="trwijs" data-w="${n}" tabindex="${i ? -1 : 0}" aria-label="${n}: ${hoeVol(w.v)}${w.v ? `, ${kleurWoord(w.c)}` : ""}${w.bel ? ", met luchtbel" : ""}" ${stijl}>${bel}</button>` : `<span class="pp-w" ${stijl}>${bel}</span>`;
  };
  return `<div class="pp" ${wijs ? `role="group" aria-label="${esc(titel)}. Gebruik de pijltjestoetsen."` : `role="img" aria-label="${esc(titel)}"`}>
    <div class="pp-k" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span>${i + 1}</span>`).join("")}</div><div class="pp-r" aria-hidden="true">${[...RIJEN].map(x => `<span>${x}</span>`).join("")}</div>
    <div class="pp-g" data-kolommen="12">${putjes.map(cel).join("")}</div></div>`;
}

// Pipetten: het venster heeft drie cijfers; waar de komma staat, hangt af van het model.
export const PIPETTEN = [{ naam: "P10", min: .5, max: 10, deel: 10 }, { naam: "P20", min: 2, max: 20, deel: 10 }, { naam: "P200", min: 20, max: 200, deel: 1 }, { naam: "P1000", min: 100, max: 1000, deel: .1 }];
const nl = x => String(+(+x).toFixed(2)).replace(".", ",");
export const venster = (p, ul) => String(Math.round(ul * p.deel)).padStart(3, "0");
const svgPipet = (p, cijfers) => `<svg class="pp-pipet" viewBox="0 0 300 150" role="img" aria-label="Pipet ${p.naam}, venster van boven naar beneden: ${[...cijfers].join(", ")}"><rect x="8" y="30" width="150" height="90" rx="14" class="pp-lijf"/><rect x="158" y="52" width="70" height="46" class="pp-lijf"/><path d="M228 60h22l42 11v8l-42 11h-22z" class="pp-lijf"/><text x="28" y="82" class="pp-naam">${p.naam}</text><rect x="104" y="36" width="36" height="78" rx="4" class="pp-venster"/>${[...cijfers].map((c, i) => `<text x="122" y="${57 + i * 24}" text-anchor="middle" class="pp-cijfer">${c}</text>`).join("")}</svg>`;

// Techniek: [id, vraag, juist, afleiders, uitleg]
const TECHNIEK = [
  ["viskeus", "Je pipetteert glycerol. Welke techniek geeft het juiste volume?", "Omgekeerd pipetteren: tot de tweede stop opzuigen en tot de eerste stop uitspuiten", ["Gewoon pipetteren, maar zo snel mogelijk", "Gewoon pipetteren en de tip na afloop spoelen met ethanol", "Een groter volume instellen en het restje laten zitten"], "Een stroperige vloeistof blijft aan de tipwand hangen. Bij omgekeerd pipetteren zit er een overschot in de tip, dat je niet uitspuit."],
  ["bevochtig", "Waarom zuig je de vloeistof eerst een paar keer op en weer uit voordat je het monster neemt?", "De lucht in de tip raakt verzadigd met damp, zodat er minder verdampt", ["De tip wordt er steriel van", "De pipet stelt zich dan zelf opnieuw in", "De tip gaat er strakker van op de pipet zitten"], "Verdamping in de tip duwt een beetje vloeistof naar buiten. Dat speelt vooral bij ethanol, aceton en methanol."],
  ["hoek", "Hoe houd je de pipet bij het opzuigen?", "Rechtop, met de tip een paar millimeter onder het oppervlak", ["Schuin onder 45 graden, met de tip op de bodem", "Rechtop, met de tip zo diep mogelijk in de vloeistof", "Schuin, met de tip net boven de vloeistof"], "Een schuine pipet zuigt iets te veel op. Zit de tip te diep, dan blijft er vloeistof aan de buitenkant hangen."],
  ["los", "Wat gebeurt er als je de knop bij het opzuigen laat schieten?", "Er kan lucht of vloeistof in de pipet komen en het volume klopt niet", ["Het volume klopt beter, want er verdampt minder", "Alleen de tip slijt sneller", "Er gebeurt niets, zolang de tip diep genoeg zit"], "Laat de knop langzaam terugkomen en wacht even. Vloeistof in de schacht geeft ook besmetting."],
  ["klein", "Je moet 1 µL in een buis met 20 µL buffer brengen. Hoe doe je dat?", "Spuit uit in de vloeistof en meng door een paar keer op en neer te pipetteren", ["Laat de druppel van boven in de buis vallen", "Spuit uit tegen de droge wand en sluit de buis", "Spuit uit in het deksel en draai de buis om"], "Een druppel van 1 µL laat niet vanzelf los. In de vloeistof komt hij wel uit de tip."],
  ["bereik", "Je moet 15 µL pipetteren. Welke pipet is het nauwkeurigst?", "P20", ["P200", "P1000", "P2"], "Kies de kleinste pipet waar het volume nog in past. Onderin zijn bereik is een pipet in verhouding het onnauwkeurigst."],
  ["mastermix", "Je hebt 24 reacties met elk 0,5 µL enzym. Hoe pipetteer je het enzym?", "In één keer in een mastermix, met een paar reacties extra", ["Per buis 0,5 µL, met steeds een nieuwe tip", "Per buis 0,5 µL, met steeds dezelfde tip", "Verdeel het enzym over de deksels en centrifugeer"], "Zulke kleine volumes zijn per stuk onnauwkeurig. In een mastermix krijgen alle reacties dezelfde hoeveelheid."],
  ["controle", "Hoe controleer je snel of een P1000 het juiste volume geeft?", "Weeg een paar keer 1000 µL water; dat hoort ongeveer 1,00 g te zijn", ["Kijk of het water tot de rand van de tip komt", "Meet de absorptie van het water bij 260 nm", "Vergelijk het venster met dat van een andere pipet"], "Dit heet gravimetrisch controleren. Water van 20 °C weegt 0,998 g per mL. ISO 8655 beschrijft de officiële methode."],
  ["filtertip", "Waarvoor gebruik je een filtertip?", "Om te voorkomen dat nevel met DNA in de pipet komt en zo het volgende monster besmet", ["Om deeltjes uit het monster te zeven", "Om stroperige vloeistof beter op te zuigen", "Om het monster steriel te maken"], "Het filter zit boven in de tip, boven de vloeistof. Belangrijk bij PCR en bij sporenonderzoek."],
  ["temperatuur", "Je monster komt net uit de koelkast en de pipet is op kamertemperatuur. Wat is het gevolg?", "Het opgezogen volume wijkt af, omdat de lucht in de tip afkoelt en krimpt", ["Geen, want het venster geeft het juiste volume aan", "Het monster bevriest in de tip", "De pipet moet daarna opnieuw worden gekocht"], "Een luchtkussenpipet meet met lucht. Laat monsters als dat kan eerst op temperatuur komen; anders pipetteer je vlot en zonder voorbevochtigen."]
];

export function pool() {
  const uit = [], uitleg = x => `<b>${x.naam}.</b> ${x.zie}. ${x.oorzaak}.<p><b>Voorkomen:</b> ${x.voorkom.charAt(0).toLowerCase() + x.voorkom.slice(1)}.</p>`;
  for (const x of fouten) {
    if (x.zoek) uit.push({ key: `zoek:${x.id}`, groep: "zoek", maak: rng => {
      const p = maakPlaat(x.id, rng);
      return { vraag: `<span class="tr-casus">${p.plan}</span>Tik op een putje waar het misging.`, beeld: htmlPlaat(p.putjes, { wijs: true }), wijs: { goed: p.goed, tekst: p.tekst }, uitleg: uitleg(x) }; } });
    uit.push({ key: `wat:${x.id}`, groep: "wat", maak: rng => {
      const p = maakPlaat(x.id, rng), o = opties(rng, x.oorzaak, x.lijkt.map(i => PER[i].oorzaak));
      return { vraag: `<span class="tr-casus">${p.plan}</span>Wat ging hier mis?`, beeld: htmlPlaat(p.putjes), opties: o.lijst, juist: o.juist, uitleg: uitleg(x) }; } });
    uit.push({ key: `voorkom:${x.id}`, groep: "voorkom", maak: rng => {
      const o = opties(rng, x.voorkom, x.lijkt.map(i => PER[i].voorkom));
      return { vraag: `${x.zie}. Hoe voorkom je dit de volgende keer?`, opties: o.lijst, juist: o.juist, uitleg: uitleg(x) }; } });
  }
  for (const p of PIPETTEN) uit.push({ key: `lees:${p.naam}`, groep: "aflezen", maak: rng => {
    const stap = 1 / p.deel, van = Math.max(p.min, p.max * .1), ul = van + heel(rng, 0, Math.round((p.max - van) / stap)) * stap, c = venster(p, ul);
    return { vraag: `Op welk volume staat deze <b>${p.naam}</b>?`, beeld: svgPipet(p, c), invoer: { soort: "getal", getal: +ul.toFixed(2), antwoord: nl(ul), eenheid: "µL", marge: .001 },
      uitleg: `Het venster lees je van boven naar beneden: ${[...c].join(" ")}. Bij een ${p.naam} is het bovenste cijfer het ${{ 10: "tiental, en het onderste het cijfer achter de komma", 1: "honderdtal", .1: "duizendtal, en het onderste het tiental" }[p.deel]}. Dat is <b>${nl(ul)} µL</b>.` }; } });
  uit.push({ key: "welke", groep: "aflezen", maak: rng => {
    const lijst = PIPETTEN.slice(1), p = kies(rng, lijst), ul = p.naam === "P20" ? heel(rng, 3, 19) : p.naam === "P200" ? heel(rng, 5, 38) * 5 : heel(rng, 11, 19) * 50, namen = lijst.map(x => x.naam);
    return { vraag: `Je hebt een P20, een P200 en een P1000. Met welke pipetteer je <b>${ul} µL</b>?`, opties: namen, juist: namen.indexOf(p.naam), uitleg: `De ${p.naam} gaat van ${p.min} tot ${p.max} µL. Kies de kleinste pipet waar het volume in past.` }; } });
  for (const [id, vraag, juist, fout, waarom] of TECHNIEK) uit.push({ key: `techniek:${id}`, groep: "techniek", maak: rng => { const o = opties(rng, juist, fout); return { vraag, opties: o.lijst, juist: o.juist, uitleg: `<b>${juist}.</b> ${waarom}` }; } });
  return uit;
}
