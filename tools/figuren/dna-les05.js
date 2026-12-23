// Figuren bij "DNA kraak de code", Les 5. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, ja, nee, streng, enzym, gen, blok, vak, klodder, pad, rand, vol } from "./stijl.js";

const lint = (x, y, b, k = K.blauw) => lijn(`M${x} ${y}h${b}`, k, 5);
/** Streng met een enkelstrengs staart; kant 1 = boven, -1 = onder. richting 1 = staart rechts. */
const staart = (x, y, b, st, k, kant = 1, richting = 1) => `<rect x="${x}" y="${y - 5}" width="${b}" height="10" rx="5" fill="${vol(k)}" stroke="${rand(k)}" stroke-width="1"/>`
  + `<rect x="${richting > 0 ? x + b : x - st}" y="${y - 5 + kant * -0}" width="${st}" height="10" rx="5" fill="${vol(k)}" stroke="${rand(k)}" stroke-width="1" opacity=".55"/>`;
const att = (x, y, s, k) => blok(x, y, 54, s, k, { h: 24, m: 12 });
/** Codonvakjes vanaf een ATG, met de insert als gekleurde laag erover. */
function frame(x, y, codons, grens, stap = 14) {
  const b = codons * 3 * stap;
  let uit = Array.from({ length: codons }, (_, i) => `<rect x="${x + i * 3 * stap}" y="${y}" width="${3 * stap}" height="30" rx="4" fill="${i % 2 ? "#e6ecf1" : "#f4f7f9"}" stroke="#a3b2bf" stroke-width="1.2"/>`).join("");
  uit += `<rect x="${x + grens * stap}" y="${y + 4}" width="${b - grens * stap}" height="22" rx="3" fill="${K.oranje}" opacity=".32"/>`;
  uit += lijn(`M${x + grens * stap} ${y - 12}V${y + 42}`, K.inkt, 2.5);
  return uit + t(x + 1.5 * stap, y + 21, "ATG", { m: 13, vet: true }) + t(x + grens * stap + 8, y + 56, "insert begint hier", { m: 14, anker: "l", vet: true }) + t(x, y - 20, `${grens} nucleotiden ertussen`, { m: 14, anker: "l" });
}

export default {
  "topo-ta": { soort: "stappen", panelen: [
    { kop: "Insert met een A", tekst: "Taq zet er vanzelf een A op. Na een high-fidelity PCR voeg je die zelf toe.", beeld: staart(30, 60, 190, 22, "oranje") + t(150, 34, "PCR-product", { m: 14, vet: true }) + t(246, 65, "A", { m: 15, vet: true, k: "#8f3d1e" }) + enzym(90, 128, "Taq", "geel", .8) + t(206, 126, "+ dATP", { m: 15, vet: true }) + t(150, 176, "3'-A-overhang", { m: 14, vet: true }) },
    { kop: "Vector met een T", tekst: "De TOPO-vector heeft een 3'-T en draagt topoisomerase I al bij zich.", beeld: staart(80, 60, 190, 22, "blauw", 1, -1) + t(174, 34, "TOPO-vector", { m: 14, vet: true }) + t(52, 65, "T", { m: 15, vet: true, k: "#24568f" }) + enzym(174, 132, "topo I", "paars", .85) + t(174, 180, "zit vast aan het 3'-fosfaat", { m: 13 }) },
    { kop: "A en T vinden elkaar", tekst: "Topoisomerase I laat los en sluit de streng. Je hebt geen ligase nodig.", beeld: streng(30, 74, 240, { k: "blauw" }) + streng(30, 116, 240, { k: "oranje", kant: -1 }) + t(150, 44, "A tegenover T", { m: 14, vet: true }) + ja(150, 160, 15) }] },
  "gibson": { soort: "stappen", panelen: [
    { kop: "Exonuclease knabbelt", tekst: "Het 5'-uiteinde van elk fragment gaat eraf. De 3'-uiteinden blijven enkelstrengs over.", beeld: staart(24, 58, 130, 44, "blauw") + staart(146, 110, 130, 44, "oranje", 1, -1) + enzym(150, 32, "exo", "paars", .7) + t(150, 176, "overlap van 15 tot 40 bp", { m: 14, vet: true }) },
    { kop: "De overlap plakt", tekst: "De enkelstrengs uiteinden zijn complementair en hechten aan elkaar.", beeld: staart(24, 70, 130, 44, "blauw") + staart(102, 98, 130, 44, "oranje", 1, -1) + Array.from({ length: 5 }, (_, i) => lijn(`M${114 + i * 14} 72v24`, K.zacht, 2)).join("") + t(150, 150, "zelfde sequentie, dus ze passen", { m: 13 }) + t(150, 176, "geen restrictiesites nodig", { m: 14, vet: true }) },
    { kop: "Aanvullen en sluiten", tekst: "Polymerase vult de gaten, ligase sluit de nicks. Eén doorlopend molecuul.", beeld: streng(24, 76, 252, { k: "blauw" }) + streng(24, 118, 252, { k: "oranje", kant: -1 }) + enzym(84, 36, "pol", "geel", .7) + enzym(216, 36, "ligase", "teal", .7) + ja(150, 162, 15) }] },
  "gateway": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "BP-reactie: entry clone", kleur: "blauw", tekst: "Int en IHF wisselen attB en attP uit. Het ccdB-gen verlaat de vector.", beeld: lint(14, 44, 272) + att(16, 44, "attB1", "groen") + gen(76, 44, 110, "insert", "oranje", { h: 24, m: 12 }) + att(194, 44, "attB2", "groen") + t(150, 76, "+", { m: 18, vet: true }) + lint(14, 104, 272) + att(16, 104, "attP1", "paars") + gen(76, 104, 110, "ccdB", "rood", { h: 24, m: 12 }) + att(194, 104, "attP2", "paars") + pijl(150, 124, 150, 146, "#245a8a", 3) + t(252, 136, "Int + IHF", { m: 13, anker: "r", vet: true }) + lint(14, 172, 272) + att(16, 172, "attL1", "blauw") + gen(76, 172, 110, "insert", "oranje", { h: 24, m: 12 }) + att(194, 172, "attL2", "blauw") },
    { kop: "LR-reactie: expression clone", kleur: "groen", tekst: "Met Xis erbij knipt de insert los en gaat hij naar de doelvector.", beeld: lint(14, 44, 272) + att(16, 44, "attL1", "blauw") + gen(76, 44, 110, "insert", "oranje", { h: 24, m: 12 }) + att(194, 44, "attL2", "blauw") + t(150, 76, "+", { m: 18, vet: true }) + lint(14, 104, 272) + att(16, 104, "attR1", "paars") + gen(76, 104, 110, "ccdB", "rood", { h: 24, m: 12 }) + att(194, 104, "attR2", "paars") + pijl(150, 124, 150, 146, "#22693a", 3) + t(260, 136, "Int + IHF + Xis", { m: 13, anker: "r", vet: true }) + lint(14, 172, 272) + att(16, 172, "attB1", "groen") + gen(76, 172, 110, "insert", "oranje", { h: 24, m: 12 }) + att(194, 172, "attB2", "groen") }] },
  "leesraam-check": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "7 nucleotiden: frameshift", kleur: "rood", tekst: "7 is niet deelbaar door 3. De insert begint midden in een codon.", beeld: frame(24, 70, 6, 7) + nee(150, 160, 14) + t(150, 188, "alles erna wordt verkeerd gelezen", { m: 13 }) },
    { kop: "9 nucleotiden: in frame", kleur: "groen", tekst: "9 is deelbaar door 3. De insert begint precies op een codongrens.", beeld: frame(24, 70, 6, 9) + ja(150, 160, 14) + t(150, 188, "het leesraam loopt door", { m: 13 }) }] },
};
