// Extra figuren bij "Biomoleculen en labveiligheid". Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, ov, pad, stip, vol, rand } from "./stijl.js";

const A = (x, y, s, k = K.inkt, m = 17) => t(x, y + m / 3, s, { m, vet: true, k });
const bind = (x1, y1, x2, y2) => lijn(`M${x1} ${y1}L${x2} ${y2}`, K.inkt, 2.2);
const dubbel = (x1, y1, x2, y2) => { const dx = y2 - y1, dy = x1 - x2, L = Math.hypot(dx, dy) || 1, ox = dx / L * 2.6, oy = dy / L * 2.6; return bind(x1 + ox, y1 + oy, x2 + ox, y2 + oy) + bind(x1 - ox, y1 - oy, x2 - ox, y2 - oy); };
/** Carbonylkoolstof op (x,y) met de O erboven. */
const carbonyl = (x, y) => dubbel(x, y - 8, x, y - 26) + A(x, y - 36, "O", K.rood) + A(x, y, "C");

const GROEPEN = [
  ["Alcohol", "-ol", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 32, y) + A(x + 44, y, "OH", K.rood)],
  ["Ether", "-oxy-", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 28, y) + A(x + 38, y, "O", K.rood) + bind(x + 48, y, x + 65, y) + A(x + 76, y, "R′")],
  ["Amine", "-amine", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + A(x + 48, y, "NH₂", K.blauw)],
  ["Aldehyde", "-al", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + carbonyl(x + 40, y) + bind(x + 50, y, x + 67, y) + A(x + 78, y, "H")],
  ["Keton", "-on", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + carbonyl(x + 40, y) + bind(x + 50, y, x + 67, y) + A(x + 80, y, "R′")],
  ["Carbonzuur", "-zuur", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + carbonyl(x + 40, y) + bind(x + 50, y, x + 67, y) + A(x + 82, y, "OH", K.rood)],
  ["Ester", "-oaat", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + carbonyl(x + 40, y) + bind(x + 50, y, x + 65, y) + A(x + 75, y, "O", K.rood) + bind(x + 85, y, x + 100, y) + A(x + 111, y, "R′")],
  ["Amide", "-amide", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 30, y) + carbonyl(x + 40, y) + bind(x + 50, y, x + 67, y) + A(x + 84, y, "NH₂", K.blauw)],
  ["Fosfaat", "fosfo-", (x, y) => A(x, y, "R") + bind(x + 11, y, x + 28, y) + A(x + 38, y, "O", K.rood) + bind(x + 48, y, x + 64, y) + A(x + 86, y, "PO₃²⁻", K.paars)],
];
function groepen(smal) {
  const kol = smal ? 2 : 3, cb = smal ? 210 : 310, ch = smal ? 118 : 124, m = smal ? 13 : 15;
  return GROEPEN.map(([naam, su, teken], i) => {
    const x = (smal ? 4 : 20) + (i % kol) * cb, y = 30 + Math.floor(i / kol) * ch;
    return vak(x, y, cb - 10, ch - 14, "wit", 8) + t(x + 14, y + 22, naam, { m: m + 2, anker: "l", vet: true, k: K.blauw })
      + t(x + cb - 24, y + 22, su, { m, anker: "r", k: K.zacht, vet: true })
      + teken(x + (smal ? 22 : 40), y + (smal ? 74 : 76));
  }).join("");
}

const bord = (cx, cy, punten, naam, oordeel, k) => `<circle cx="${cx}" cy="${cy}" r="44" fill="#fff" stroke="${K.zacht}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="28" fill="#fdf0ee" stroke="${K.zacht}" stroke-width="1.5"/><circle cx="${cx}" cy="${cy}" r="12" fill="#f7cfc8" stroke="${K.zacht}" stroke-width="1.5"/>`
  + punten.map(([a, b]) => bol(cx + a, cy + b, 5.5, k)).join("") + t(cx, cy + 66, naam, { m: 15, vet: true }) + t(cx, cy + 86, oordeel, { m: 13, vet: true, k: K.zacht });
const doelen = (smal) => {
  const r = [[[2, -3], [-4, 4], [5, 3], [-2, -6]], [[26, 24], [31, 29], [24, 31], [29, 22]], [[-30, 8], [22, -26], [4, 34], [-14, -22]], [[-34, -20], [28, 26], [-6, 36], [36, -30]]];
  const n = [["Juist én precies", "dicht bij de waarde, en bij elkaar", "groen"], ["Precies, niet juist", "netjes bij elkaar, maar ernaast", "oranje"], ["Juist, niet precies", "gemiddeld goed, grote spreiding", "blauw"], ["Niet juist, niet precies", "alle kanten op", "rood"]];
  return n.map(([naam, oordeel, k], i) => smal
    ? bord(106 + (i % 2) * 208, 60 + Math.floor(i / 2) * 170, r[i], naam, "", k)
    : bord(120 + i * 240, 60, r[i], naam, oordeel, k)).join("");
};

export default {
  "functionele-groepen": { soort: "scene", breed: [960, 420, groepen(false)], smal: [420, 620, groepen(true)] },
  "nauwkeurig-precies": { soort: "scene", breed: [960, 170, doelen(false)], smal: [420, 340, doelen(true)] },
  "isomerie": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Structuurisomeren", kleur: "blauw", tekst: "Dezelfde atomen, een andere volgorde. Butaan en isobutaan hebben allebei C₄H₁₀, maar een ander skelet en andere eigenschappen.", beeld: lijn("M54 84l26 16 26-16 26 16", K.inkt, 2.5) + t(80, 126, "butaan", { m: 13, vet: true }) + lijn("M166 100l26-16 26 16M192 84v-20", K.inkt, 2.5) + t(196, 126, "isobutaan", { m: 13, vet: true }) + t(150, 180, "andere volgorde", { m: 14, vet: true, k: K.blauw }) },
    { kop: "Cis-trans-isomeren", kleur: "oranje", tekst: "Dezelfde volgorde, maar om een dubbele binding kun je niet draaien. De groepen staan aan dezelfde kant (cis) of aan weerszijden (trans).", beeld: dubbel(56, 92, 104, 92) + bind(56, 92, 40, 74) + bind(104, 92, 120, 74) + t(80, 126, "cis", { m: 14, vet: true }) + dubbel(176, 92, 224, 92) + bind(176, 92, 160, 74) + bind(224, 92, 240, 110) + t(200, 126, "trans", { m: 14, vet: true }) + t(150, 180, "andere stand", { m: 14, vet: true, k: K.oranje }) },
    { kop: "Enantiomeren", kleur: "paars", tekst: "Elkaars spiegelbeeld, niet over elkaar te leggen, net als je twee handen. Ze draaien gepolariseerd licht de andere kant op.", beeld: lijn("M150 50v110", K.zacht, 2, stip) + [-1, 1].map(d => bind(150 + d * 50, 100, 150 + d * 84, 100) + bind(150 + d * 50, 100, 150 + d * 28, 78) + bind(150 + d * 50, 100, 150 + d * 28, 122) + bol(150 + d * 50, 100, 11, "paars")).join("") + t(150, 180, "spiegelbeeld", { m: 14, vet: true, k: K.paars }) },
    { kop: "Waarom het uitmaakt", kleur: "rood", tekst: "Enzymen en receptoren zijn zelf chiraal: ze pakken maar één van de twee spiegelbeelden. Dat is het verschil tussen werkzaam en werkloos, of erger.", beeld: pad("M74 124q0-44 40-44t40 44z", vol("groen"), rand("groen"), 1.8) + bol(114, 100, 13, "paars") + t(114, 150, "past", { m: 14, vet: true, k: "#22693a" }) + pad("M186 124q0-44 40-44t40 44z", vol("grijs"), rand("grijs"), 1.8) + bol(226, 86, 13, "paars") + lijn("M208 112h36", K.rood, 3) + t(226, 150, "past niet", { m: 14, vet: true, k: K.rood }) + t(150, 182, "één van de twee werkt", { m: 14, vet: true }) }] },
  "polariteit": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Polair", kleur: "blauw", tekst: "De bindingen zijn polair én de vorm is niet symmetrisch, dus de ladingen vallen niet tegen elkaar weg. Water lost dit soort stoffen op.", beeld: bol(150, 96, 20, "rood") + A(150, 96, "O", "#fff", 17) + bol(112, 128, 14, "blauw") + bol(188, 128, 14, "blauw") + bind(150, 96, 112, 128) + bind(150, 96, 188, 128) + t(150, 62, "δ−", { m: 16, vet: true, k: K.rood }) + t(90, 152, "δ+", { m: 15, vet: true, k: K.blauw }) + t(210, 152, "δ+", { m: 15, vet: true, k: K.blauw }) + t(150, 180, "H₂O: gebogen, dus polair", { m: 14, vet: true, k: K.blauw }) },
    { kop: "Apolair", kleur: "grijs", tekst: "Hier zijn de bindingen wél polair, maar de vorm is symmetrisch: de twee kanten heffen elkaar op. Het molecuul als geheel is apolair.", beeld: bol(150, 100, 20, "teal") + A(150, 100, "C", "#fff", 17) + bol(88, 100, 15, "rood") + bol(212, 100, 15, "rood") + bind(108, 100, 130, 100) + bind(170, 100, 192, 100) + pijl(146, 100, 112, 100, K.zacht, 2.5) + pijl(154, 100, 188, 100, K.zacht, 2.5) + t(150, 150, "heffen elkaar op", { m: 14, vet: true, k: K.zacht }) + t(150, 180, "CO₂: lineair, dus apolair", { m: 14, vet: true }) }] },
};
