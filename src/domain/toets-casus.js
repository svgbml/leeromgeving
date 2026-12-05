// Oefentoets: casussen op één pagina, afbeeldingen bij vragen en de snelkeuzes per officiële toets.
//
// Formaat (alles optioneel; bestaande toetsdata werkt ongewijzigd):
//
// Casus in de moduledata (`data.casussen[]`) of in de examenbank (`bank.casussen[]`):
//   { id: "c1", titel: "GFP kloneren in pUC19", tekst: "Een student wil …",
//     afbeelding: { src, alt, bijschrift },                      // oud: hoogstens één afbeelding
//     afbeeldingen: [{ src, alt, bijschrift }, …],                // nieuw: een of meer afbeeldingen
//     achtergrond: ["…"], bron: "Les_2_….pptx",
//     vragen: ["kaart-id", …] }                                  // moduledata; in de bank wijst een vraag
//                                                                 // zelf naar zijn casus met `casus: "c1"`
// Een losse vraag (kaart, bankvraag of toetsitem) mag ook een afbeelding hebben:
//   { …, afbeelding: { src, alt, bijschrift } }  of  { …, afbeeldingen: [ … ] }
//
// Een toetsitem uit een casus draagt `it.casus = { id|gid, titel, tekst, afbeelding(en), achtergrond,
// bron, letter, n, punten }`. Opeenvolgende items met dezelfde casus vormen één pagina met alle
// deelvragen onder elkaar; zie `groepeerPerCasus`.

/** Alle afbeeldingen van een casus of vraag, als lijst {src, alt, bijschrift}. Lege bronnen vallen weg. */
export function afbeeldingenVan(x) {
  if (!x) return [];
  const lijst = [...(Array.isArray(x.afbeeldingen) ? x.afbeeldingen : []), x.afbeelding];
  const gezien = new Set();
  return lijst.filter(a => a && typeof a.src === "string" && a.src && !gezien.has(a.src) && gezien.add(a.src))
    .map(a => ({ src: a.src, alt: a.alt || "", bijschrift: a.bijschrift || "" }));
}

/** Waaraan twee items herkennen dat ze bij dezelfde casus horen. */
export function casusSleutel(c) {
  if (!c) return null;
  if (c.id !== undefined && c.id !== null && c.id !== "") return `id:${c.id}`;
  if (c.gid !== undefined && c.gid !== null) return `gid:${c.gid}`;
  return `titel:${c.titel || ""}`;
}

/**
 * Deelt de items van een toets op in pagina's: elke losse vraag is een pagina, opeenvolgende items
 * van dezelfde casus samen één pagina.
 * @returns {{start: number, eind: number, idx: number[], casus: object|null}[]}  `eind` is inclusief.
 */
export function groepeerPerCasus(items = []) {
  const blokken = [];
  items.forEach((it, i) => {
    const s = casusSleutel(it?.casus), vorige = blokken[blokken.length - 1];
    if (s && vorige?.sleutel === s) { vorige.idx.push(i); vorige.eind = i; return; }
    blokken.push({ sleutel: s, start: i, eind: i, idx: [i], casus: it?.casus || null });
  });
  return blokken.map(({ sleutel, ...b }) => b);
}

/** De pagina waar item i op staat. */
export const blokVan = (blokken, i) => blokken.find(b => i >= b.start && i <= b.eind) || blokken[0] || null;

/** "5–8" of "4": de vraagnummers van een pagina. */
export const nummers = b => b.start === b.eind ? `${b.start + 1}` : `${b.start + 1}–${b.eind + 1}`;

/**
 * De officiële toetsen uit <module>.deadlines.json die over een reeks lessen gaan, bijvoorbeeld
 * "Reminqo Toets 1 (les 1 t/m 5)". Alleen lessen die in de module bestaan tellen mee.
 * @returns {{label: string, termijn: string, nrs: number[]}[]}
 */
export function toetsSnelkeuzes(deadlines, lessen = []) {
  const bestaat = new Set(lessen.map(l => Number(l.nr)));
  const uit = [];
  for (const a of Array.isArray(deadlines?.activiteiten) ? deadlines.activiteiten : []) {
    const m = /^(.*?toets\s*(\d+))\s*\(\s*les\s*(\d+)\s*(?:t\/m|tot en met|-|–)\s*(\d+)\s*\)/i.exec(a?.toets || "");
    if (!m || a.herkansing) continue;
    const van = +m[3], tot = +m[4];
    const nrs = [];
    for (let n = van; n <= tot; n++) if (bestaat.has(n)) nrs.push(n);
    if (!nrs.length || uit.some(u => u.label === `Toets ${m[2]}: les ${van}–${tot}`)) continue;
    uit.push({ label: `Toets ${m[2]}: les ${van}–${tot}`, termijn: a.termijn || "", nrs });
  }
  return uit;
}
