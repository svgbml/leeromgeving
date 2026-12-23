// Figuren bij "DNA kraak de code", Les 8. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, streng, enzym, grafiek, ja, nee, vol, rand } from "./stijl.js";

const R = (x, y, aan = false) => bol(x, y, 13, aan ? "geel" : "grijs") + t(x, y + 5, "R", { m: 13, vet: true, k: aan ? "#8a6400" : K.zacht });
const Q = (x, y) => bol(x, y, 13, "grijs") + t(x, y + 5, "Q", { m: 13, vet: true });
const straal = (x, y) => [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return lijn(`M${x + 17 * Math.cos(r)} ${y + 17 * Math.sin(r)}l${8 * Math.cos(r)} ${8 * Math.sin(r)}`, "#e0a526", 2.5); }).join("");
const probeBalk = (x, y, b) => `<rect x="${x}" y="${y - 6}" width="${b}" height="12" rx="6" fill="${vol("paars")}" stroke="${rand("paars")}" stroke-width="1"/>`;

function curve(smal) {
  const gx = smal ? 54 : 90, gy = 40, gb = smal ? 300 : 420, gh = smal ? 230 : 250;
  const punten = [[0.08, 0.84], [0.31, 0.63], [0.54, 0.42], [0.77, 0.21]];
  const tx = smal ? 24 : gx + gb + 60, ty = smal ? gy + gh + 80 : 70, m = smal ? 15 : 17;
  return grafiek(gx, gy, gb, gh, [[[[0.03, 0.88], [0.93, 0.13]], K.blauw, 3]], { xas: "log(aantal kopieën) →", yas: "Cq" })
    + punten.map(([a, c]) => bol(gx + a * gb, gy + gh * (1 - c), 7, "oranje")).join("")
    + t(tx, ty, "Meer template = lagere Cq.", { m, anker: "l", vet: true })
    + t(tx, ty + m * 1.8, "De steilheid van de lijn (slope)", { m, anker: "l" })
    + t(tx, ty + m * 3.2, "zegt hoe goed de PCR verdubbelt:", { m, anker: "l" })
    + t(tx, ty + m * 5, "E = 10^(-1/slope)", { m: m + 2, anker: "l", vet: true, k: K.paars })
    + t(tx, ty + m * 6.8, "slope -3,3  →  factor 2,0  →  100%", { m, anker: "l", vet: true, k: "#22693a" })
    + t(tx, ty + m * 8.2, "slope -3,7  →  factor 1,86  →  86%", { m, anker: "l", k: "#8f3d1e" });
}

export default {
  "sybr-of-probe": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "SYBR Green bindt alles", kleur: "oranje", tekst: "Ook primerdimeren en aspecifieke producten geven signaal. Daarom is een smeltcurve verplicht.", beeld: streng(24, 54, 150, { k: "blauw" }) + t(99, 36, "jouw amplicon", { m: 13, vet: true }) + [40, 70, 100, 130, 160].map(x => bol(x, 54, 8, "groen")).join("") + streng(200, 54, 56, { k: "blauw" }) + t(228, 36, "dimeer", { m: 13, vet: true, k: K.rood }) + [212, 240].map(x => bol(x, 54, 8, "groen")).join("") + t(150, 108, "beide lichten op", { m: 15, vet: true, k: "#8f3d1e" }) + nee(150, 150, 16) },
    { kop: "Een probe bindt alleen je doel", kleur: "groen", tekst: "De probe past maar op één sequentie, dus een dimeer blijft donker. Geen smeltcurve nodig.", beeld: streng(24, 54, 150, { k: "blauw" }) + probeBalk(60, 54, 70) + t(99, 36, "jouw amplicon", { m: 13, vet: true }) + streng(200, 54, 56, { k: "blauw" }) + t(228, 36, "dimeer", { m: 13, vet: true }) + t(150, 108, "alleen je doel licht op", { m: 15, vet: true, k: "#22693a" }) + ja(150, 150, 16) }] },
  "hydrolyse-probe": { soort: "stappen", panelen: [
    { kop: "Probe heel: gedoofd", tekst: "Reporter en quencher zitten vlak bij elkaar. De quencher slikt het signaal op via FRET.", beeld: streng(20, 110, 260, { k: "blauw", kant: -1 }) + probeBalk(80, 70, 140) + R(88, 70) + Q(212, 70) + t(150, 36, "geen licht", { m: 15, vet: true, k: K.zacht }) + lijn("M104 70H196", K.zacht, 2, stip) + t(150, 160, "probe gebonden aan het doel", { m: 13 }) },
    { kop: "Taq knipt de probe", tekst: "Het polymerase loopt erop vast en breekt de probe af met zijn 5' naar 3' exonuclease.", beeld: streng(20, 110, 260, { k: "blauw", kant: -1 }) + probeBalk(140, 70, 80) + R(96, 70) + Q(212, 70) + enzym(70, 70, "Taq", "paars", .75) + pijl(96, 100, 150, 100, K.rood, 3) + t(150, 36, "knip", { m: 15, vet: true, k: K.rood }) + t(150, 160, "R komt los van Q", { m: 13, vet: true }) },
    { kop: "Reporter licht op", tekst: "Ver van de quencher fluoresceert de reporter. Dat meet je, tijdens de elongatiefase.", beeld: streng(20, 110, 260, { k: "blauw", kant: -1 }) + R(80, 62, true) + straal(80, 62) + Q(220, 62) + t(150, 30, "signaal", { m: 15, vet: true, k: "#8a6400" }) + t(150, 160, "elke nieuwe streng geeft één R vrij", { m: 13 }) }] },
  "beacon-scorpion": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Molecular beacon", kleur: "paars", tekst: "De stam houdt R en Q bij elkaar. Bindt de loop aan het doel, dan gaat de haarspeld open.", beeld: lijn("M96 110C56 110 56 44 110 44C150 44 150 96 110 96", K.paars, 5) + lijn("M96 110h-18M110 96h-6", K.paars, 5) + R(70, 112) + Q(70, 86) + t(104, 150, "dicht: gedoofd", { m: 13, vet: true, k: K.zacht }) + pijl(150, 96, 186, 96, K.zacht, 2.5) + streng(196, 112, 96, { k: "blauw" }) + probeBalk(206, 90, 76) + R(200, 62, true) + straal(200, 62) + Q(288, 62) + t(244, 150, "open: licht aan", { m: 13, vet: true, k: "#8a6400" }) },
    { kop: "Scorpion probe", kleur: "blauw", tekst: "De probe zit vast aan de primer. Na de eerste cyclus vouwt hij om naar zijn eigen streng.", beeld: lijn("M60 76C30 76 30 36 74 36C106 36 106 72 74 72", K.paars, 5) + R(48, 78) + Q(48, 56) + lijn("M72 92h120", "#22693a", 6) + t(140, 112, "primer", { m: 13, vet: true, k: "#22693a" }) + t(104, 130, "blocker", { m: 12, vet: true, k: K.rood }) + bol(70, 92, 7, "roze") + pijl(150, 146, 190, 146, K.zacht, 2.5) + streng(206, 160, 86, { k: "blauw" }) + probeBalk(214, 140, 70) + R(206, 116, true) + straal(206, 116) + t(224, 184, "vast aan het product", { m: 12, vet: true }) }] },
  "standaardcurve": { soort: "scene", breed: [960, 330, curve(false)], smal: [420, 560, curve(true)] },
};
