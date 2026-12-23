// Figuren bij "DNA kraak de code", Les 3. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, ja, nee, streng, dubbel, enzym, thermometer, grafiek } from "./stijl.js";

const BOVEN = "AGCTCTGGACCTCGGCAGTTAGCTAATCTGGACCATCT", comp = s => [...s].map(b => ({ A: "T", T: "A", G: "C", C: "G" })[b]).join(""), ONDER = comp(BOVEN);
const eind = (x, y, s) => t(x, y + 5, s, { m: 15, vet: true, k: K.zacht });
/** Eén regel sequentie; op de telefoon alleen de eerste en laatste tien basen. */
function afleiden(smal) {
  const st = smal ? 17 : 22, x = smal ? 32 : 62, tien = st * 10, rx = smal ? 220 : x + 28 * st, eindx = rx + tien;
  const rij = (y, s, k, kant, l, r) => (smal ? streng(x, y, tien, { k, kant, basen: s.slice(0, 10) }) + streng(rx, y, tien, { k, kant, basen: s.slice(-10) }) + t(211, y + 4, "…", { m: 18, vet: true }) : streng(x, y, 38 * st, { k, kant, basen: s })) + eind(x - 16, y, l) + eind(eindx + 15, y, r);
  const kop = (y, s) => t(smal ? 14 : 24, y, s, { m: 17, anker: "l", vet: true }), m = smal ? 16 : 17, lx = smal ? 14 : 24;
  return kop(30, "1. Schrijf de complementaire streng eronder") + rij(62, BOVEN, "blauw", 1, "5'", "3'") + rij(106, ONDER, "oranje", -1, "3'", "5'")
    + kop(164, "2. Reverse: hecht aan de streng die je ziet") + rij(196, BOVEN, "blauw", 1, "5'", "3'") + streng(rx, 240, tien, { k: "paars", kant: -1, basen: ONDER.slice(-10) }) + eind(eindx + 15, 240, "5'") + (smal ? pijl(214, 240, 130, 240, "#4b3388", 4) + t(122, 245, "3' groeit door", { anker: "r", m: 15 }) : pijl(rx - 6, 240, rx - 110, 240, "#4b3388", 4) + t(rx - 122, 245, "het 3'-uiteinde groeit door", { anker: "r", m: 15 }))
    + kop(300, "3. Forward: hecht aan de onderste streng") + streng(x, 332, tien, { k: "groen", kant: 1, basen: BOVEN.slice(0, 10) }) + eind(x - 16, 332, "5'") + pijl(x + tien + 6, 332, x + tien + (smal ? 84 : 104), 332, "#22693a", 4) + t(x + tien + (smal ? 92 : 116), 337, smal ? "3' groeit door" : "het 3'-uiteinde groeit door", { anker: "l", m: 15 }) + rij(376, ONDER, "oranje", -1, "3'", "5'")
    + kop(436, "4. Schrijf beide van 5' naar 3'") + t(lx, 464, "Forward: 5'-AGCTCTGGAC-3'", { m, anker: "l", vet: true, k: "#22693a" }) + t(lx + (smal ? 0 : 280), smal ? 484 : 464, "gelijk aan het begin van de bovenste streng", { m: 15, anker: "l" }) + t(lx, smal ? 516 : 492, "Reverse: 5'-AGATGGTCCA-3'", { m, anker: "l", vet: true, k: "#4b3388" }) + t(lx + (smal ? 0 : 280), smal ? 536 : 492, "het reverse complement van het eind", { m: 15, anker: "l" });
}
const temp = (deel, s) => thermometer(270, 74, deel, K.rood, .9) + t(262, 134, s, { m: 15, vet: true });
const smelt = (x, y, b, h) => grafiek(x, y, b, h, [[[[0, .99], [.2, .97], [.375, .85], [.5, .5], [.625, .15], [.8, .03], [1, .01]], K.blauw]], { xas: "temperatuur", yas: "deel van de primers gebonden", drempel: .5, m: 15 })
  + lijn(`M${x + b * .5} ${y + h * .5}V${y + h}`, K.rood, 2, stip) + lijn(`M${x + b * .375} ${y + h * .15}V${y + h}`, K.groen, 2, stip) + `<circle cx="${x + b * .5}" cy="${y + h * .5}" r="6" fill="${K.rood}"/><circle cx="${x + b * .375}" cy="${y + h * .15}" r="6" fill="${K.groen}"/>`
  + t(x + b * .5 + 14, y + h * .5 - 10, "Tm: 50% gebonden", { m: 16, anker: "l", vet: true, k: K.rood }) + t(x + b * .375 + 14, y + h * .15 - 2, "Ta: 5 °C lager", { m: 16, anker: "l", vet: true, k: "#22693a" });
const paar = (x1, x2, y) => Array.from({ length: 5 }, (_, i) => lijn(`M${x1 + (i + .5) * (x2 - x1) / 5} ${y - 12}v24`, K.zacht, 2)).join("");
const kaal = (x, y, b, k) => `<rect x="${x}" y="${y - 5}" width="${b}" height="10" rx="5" fill="${k}"/>`;

export default {
  "pcr-cyclus": { soort: "stappen", panelen: [
    { kop: "Denaturatie", kleur: "rood", tekst: "Hitte verbreekt de waterstofbruggen. De twee strengen laten los.", beeld: streng(24, 50, 200, { k: "blauw" }) + streng(24, 130, 200, { k: "oranje", kant: -1 }) + pijl(124, 84, 124, 66) + pijl(124, 96, 124, 114) + temp(.95, "± 95 °C") },
    { kop: "Annealing", kleur: "blauw", tekst: "De primers hechten aan hun eigen plek, elk op een andere streng.", beeld: streng(24, 40, 200, { k: "blauw" }) + streng(154, 62, 70, { k: "paars", kant: -1 }) + t(189, 86, "reverse", { vet: true }) + streng(24, 118, 70, { k: "groen" }) + streng(24, 140, 200, { k: "oranje", kant: -1 }) + t(59, 106, "forward", { vet: true }) + temp(.45, "52–58 °C") },
    { kop: "Extensie", kleur: "groen", tekst: "Taq bouwt dNTP's in, telkens aan het 3'-uiteinde van de primer.", beeld: streng(24, 34, 200, { k: "blauw" }) + streng(84, 56, 140, { k: "paars", kant: -1 }) + enzym(70, 58, "Taq", "geel", .75) + streng(24, 124, 140, { k: "groen" }) + streng(24, 146, 200, { k: "oranje", kant: -1 }) + enzym(178, 126, "Taq", "geel", .75) + temp(.7, "72 °C") }] },
  "primers-afleiden": { soort: "scene", breed: [960, 512, afleiden(false)], smal: [430, 556, afleiden(true)] },
  "smeltcurve": { soort: "scene", breed: [720, 370, smelt(70, 30, 600, 280)], smal: [420, 370, smelt(46, 30, 350, 280)] },
  "secundaire-structuren": { soort: "panelen", panelen: [
    { kop: "Hairpin", tekst: "Eén primer vouwt terug op zichzelf en vormt een lus.", beeld: lijn("M50 78H168C250 40 250 150 168 112H84", "#22693a", 10) + paar(90, 164, 95) + t(36, 83, "5'", { vet: true }) + t(70, 117, "3'", { vet: true }) },
    { kop: "Homodimeer", tekst: "Twee dezelfde primers plakken aan elkaar.", beeld: kaal(40, 78, 160, K.groen) + kaal(100, 112, 160, K.groen) + paar(110, 190, 95) + t(26, 83, "5'", { vet: true }) + t(274, 117, "5'", { vet: true }) + t(120, 58, "forward", { vet: true }) + t(180, 142, "forward", { vet: true }) },
    { kop: "Heterodimeer", tekst: "De forward en de reverse primer plakken aan elkaar.", beeld: kaal(40, 78, 160, K.groen) + kaal(100, 112, 160, K.paars) + paar(110, 190, 95) + t(26, 83, "5'", { vet: true }) + t(274, 117, "5'", { vet: true }) + t(120, 58, "forward", { vet: true }) + t(180, 142, "reverse", { vet: true }) }] },
  "dimeer-verlengen": { soort: "panelen", panelen: [
    { kop: "3'-uiteinden gepaard", kleur: "rood", tekst: "Taq verlengt beide primers. Je krijgt een primer-dimeer als product.", beeld: kaal(40, 78, 130, K.groen) + kaal(120, 112, 130, K.paars) + paar(122, 168, 95) + lijn("M178 78H250M112 112H40", K.rood, 4, 'stroke-dasharray="8 6"') + t(26, 83, "5'", { vet: true }) + t(264, 117, "5'", { vet: true }) + t(166, 62, "3'", { vet: true }) + t(124, 138, "3'", { vet: true }) + nee(150, 26, 13) },
    { kop: "5'-uiteinden gepaard", kleur: "groen", tekst: "De 3'-uiteinden steken los uit. Er is geen matrijs, dus geen verlenging.", beeld: kaal(40, 78, 130, K.groen) + kaal(120, 112, 130, K.paars) + paar(122, 168, 95) + t(26, 83, "3'", { vet: true }) + t(264, 117, "3'", { vet: true }) + t(166, 62, "5'", { vet: true }) + t(124, 138, "5'", { vet: true }) + ja(150, 26, 13) }] },
};
