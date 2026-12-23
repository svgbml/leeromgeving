// Figuren bij "DNA kraak de code", Les 4. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, ja, nee, streng, rna, gen, blok, promotor, klodder, ring, boog } from "./stijl.js";

const lint = (x, y, b = 280) => lijn(`M${x} ${y}h${b}`, K.blauw, 5);
const eiwit = (x, y, k, s, sch = .75) => klodder(x, y, sch, k) + t(x, y + 40, s, { m: 13, vet: true });
/** Duplex met letters op beide strengen en een rode knip; ct en cb tellen basen vanaf links. */
function knip(x, y, boven, onder, ct, cb, stap = 26) {
  const b = boven.length * stap, X = i => x + i * stap;
  return streng(x, y - 22, b, { k: "blauw", kant: 1, basen: boven }) + streng(x, y + 22, b, { k: "oranje", kant: -1, basen: onder })
    + t(x - 14, y - 17, "5'", { m: 14, anker: "r", vet: true }) + t(x + b + 14, y - 17, "3'", { m: 14, anker: "l", vet: true })
    + t(x - 14, y + 27, "3'", { m: 14, anker: "r", vet: true }) + t(x + b + 14, y + 27, "5'", { m: 14, anker: "l", vet: true })
    + lijn(`M${X(ct)} ${y - 34}V${y}H${X(cb)}V${y + 34}`, K.rood, 3);
}
/** Duplex met één uitstekende streng. boven/onder beginnen links op dezelfde plek. */
function uitsteek(x, y, boven, onder, stap, merk) {
  const n = Math.min(boven.length, onder.length), ex = Math.max(boven.length, onder.length) - n, top = boven.length > onder.length;
  return streng(x, y - 20, boven.length * stap, { k: "blauw", kant: 1, basen: boven }) + streng(x, y + 20, onder.length * stap, { k: "oranje", kant: -1, basen: onder })
    + `<rect x="${x + n * stap}" y="${top ? y - 18 : y + 2}" width="${ex * stap}" height="16" rx="3" fill="${merk}" opacity=".3"/>`
    + t(x - 12, y - 15, "5'", { m: 13, anker: "r", vet: true }) + t(x - 12, y + 25, "3'", { m: 13, anker: "r", vet: true });
}
const vector = (cx, cy, r, insert, k = "oranje") => ring(cx, cy, r) + (insert ? boog(cx, cy, r, insert > 0 ? -50 : 50, insert > 0 ? 50 : -50, k, 12) : "");

export default {
  "fusies": { soort: "panelen", panelen: [
    { kop: "Translationele fusie", tekst: "Tag en gen liggen in hetzelfde leesraam. Je krijgt één eiwit met twee delen.", beeld: lint(12, 46) + promotor(16, 44) + blok(46, 46, 34, "ATG", "groen", { h: 22, m: 11 }) + gen(82, 46, 66, "tag", "paars", { h: 24, m: 12 }) + gen(150, 46, 92, "CDS", "oranje", { h: 24, m: 12 }) + blok(244, 46, 40, "stop", "rood", { h: 22, m: 11 }) + pijl(150, 74, 150, 108) + lijn("M126 136h48", "#7a8794", 5) + klodder(112, 136, .72, "paars") + klodder(188, 136, .72, "oranje") + t(150, 180, "één fusie-eiwit", { m: 14, vet: true }) },
    { kop: "Promotorfusie", tekst: "Alleen de reporter staat achter de promotor. Je ziet waar het gen wordt afgelezen.", beeld: lint(12, 46) + promotor(16, 44) + blok(50, 46, 34, "ATG", "groen", { h: 22, m: 11 }) + gen(86, 46, 120, "reporter", "groen", { h: 24, m: 12 }) + blok(208, 46, 40, "stop", "rood", { h: 22, m: 11 }) + pijl(150, 74, 150, 108) + eiwit(150, 136, "groen", "alleen de reporter") },
    { kop: "Multicistronisch", tekst: "Eén mRNA, twee eiwitten. De IRES laat het ribosoom opnieuw beginnen.", beeld: lint(12, 40) + promotor(16, 38) + gen(44, 40, 80, "gen", "oranje", { h: 24, m: 12 }) + blok(128, 40, 48, "IRES", "geel", { h: 22, m: 11 }) + gen(180, 40, 104, "reporter", "groen", { h: 24, m: 12 }) + rna(26, 86, 248) + t(150, 112, "één mRNA", { m: 13, vet: true }) + klodder(104, 150, .7, "oranje") + klodder(196, 150, .7, "groen") + t(150, 186, "twee losse eiwitten", { m: 14, vet: true }) }] },
  "tag-plek": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Tag aan de N-terminus", kleur: "paars", tekst: "De tag staat vooraan en heeft het startcodon. Het gen houdt zijn stopcodon.", beeld: lint(12, 54) + promotor(16, 52) + blok(46, 54, 34, "ATG", "groen", { h: 22, m: 11 }) + gen(82, 54, 66, "tag", "paars", { h: 24, m: 12 }) + gen(150, 54, 92, "gen", "oranje", { h: 24, m: 12 }) + blok(244, 54, 40, "stop", "rood", { h: 22, m: 11 }) + pijl(150, 82, 150, 112) + lijn("M126 140h48", "#7a8794", 5) + klodder(112, 140, .72, "paars") + klodder(188, 140, .72, "oranje") + t(104, 182, "N", { m: 15, vet: true }) + t(196, 182, "C", { m: 15, vet: true }) },
    { kop: "Tag aan de C-terminus", kleur: "oranje", tekst: "Het gen begint, zonder stopcodon. De tag sluit af en heeft het stopcodon.", beeld: lint(12, 54) + promotor(16, 52) + blok(46, 54, 34, "ATG", "groen", { h: 22, m: 11 }) + gen(82, 54, 92, "gen", "oranje", { h: 24, m: 12 }) + gen(176, 54, 66, "tag", "paars", { h: 24, m: 12 }) + blok(244, 54, 40, "stop", "rood", { h: 22, m: 11 }) + pijl(150, 82, 150, 112) + lijn("M126 140h48", "#7a8794", 5) + klodder(112, 140, .72, "oranje") + klodder(188, 140, .72, "paars") + t(104, 182, "N", { m: 15, vet: true }) + t(196, 182, "C", { m: 15, vet: true }) }] },
  "uiteinden": { soort: "scene",
    breed: [960, 262, t(30, 36, "Waar het enzym knipt, bepaalt het soort uiteinde", { m: 19, anker: "l", vet: true })
      + [["HaeIII", "GGCC", 2, 2, "bot (blunt)"], ["BamHI", "GGATCC", 1, 5, "5'-overhang: GATC"], ["PstI", "CTGCAG", 5, 1, "3'-overhang: TGCA"]].map(([n, s, ct, cb, uit], i) => {
        const x = 60 + i * 300, comp = [...s].map(b => ({ A: "T", T: "A", G: "C", C: "G" })[b]).join("");
        return t(x + s.length * 11, 76, n, { m: 17, vet: true }) + knip(x, 150, s, comp, ct, cb, 22) + t(x + s.length * 11, 228, uit, { m: 16, vet: true, k: ct === cb ? K.zacht : K.blauw });
      }).join("")],
    smal: [420, 700, [["HaeIII", "GGCC", 2, 2, "bot (blunt)"], ["BamHI", "GGATCC", 1, 5, "5'-overhang: GATC"], ["PstI", "CTGCAG", 5, 1, "3'-overhang: TGCA"]].map(([n, s, ct, cb, uit], i) => {
      const y = 70 + i * 220, comp = [...s].map(b => ({ A: "T", T: "A", G: "C", C: "G" })[b]).join("");
      return t(24, y - 42, n, { m: 18, anker: "l", vet: true }) + knip(70, y, s, comp, ct, cb, 44) + t(24, y + 74, uit, { m: 16, anker: "l", vet: true, k: ct === cb ? K.zacht : K.blauw });
    }).join("")] },
  "blunt-maken": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "5'-overhang: aanvullen", kleur: "groen", tekst: "De onderste streng steekt uit. Klenow vult de bovenste streng aan tot het eind.", beeld: uitsteek(34, 60, "ACGT", "TGCACTAG", 28, K.groen) + t(150, 122, "de onderste streng is de mal", { m: 14 }) + pijl(150, 134, 150, 158, K.groen, 3) + t(150, 182, "er komen vier basen bij: bot", { m: 14, vet: true, k: "#22693a" }) },
    { kop: "3'-overhang: wegknippen", kleur: "rood", tekst: "De bovenste streng steekt uit. Er is geen mal, dus knaagt het enzym hem weg.", beeld: uitsteek(34, 60, "ACGTTGCA", "TGCA", 28, K.rood) + nee(286, 44, 12) + t(150, 122, "hier is geen mal om af te lezen", { m: 14 }) + pijl(150, 134, 150, 158, K.rood, 3) + t(150, 182, "vier basen eraf: bot", { m: 14, vet: true, k: "#9a2f2a" }) }] },
  "enkel-dubbel": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Eén enzym: drie uitkomsten", kleur: "rood", tekst: "Beide uiteinden passen op elkaar. De vector plakt ook aan zichzelf dicht.", beeld: [["leeg", 0], ["heen", 1], ["terug", -1]].map(([s, d], i) => { const cx = 62 + i * 92; return vector(cx, 76, 34, d) + (d ? pijl(cx - 16 * d, 118, cx + 16 * d, 118, K.oranje, 3) : "") + t(cx, 144, s, { m: 13, vet: true }) + nee(cx, 36, 11); }).join("") + t(150, 176, "zelfligatie en twee richtingen", { m: 14, vet: true }) },
    { kop: "Twee enzymen: één uitkomst", kleur: "groen", tekst: "De uiteinden verschillen, dus de insert past maar op één manier.", beeld: vector(150, 86, 46, 1) + ja(150, 32, 13) + t(150, 150, "altijd dezelfde richting", { m: 14, vet: true }) + t(150, 174, "en geen lege vector", { m: 14, vet: true }) }] },
};
