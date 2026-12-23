// Figuren bij "DNA kraak de code", Les 12. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, ja, nee, vol, rand } from "./stijl.js";

const balk = (x, y, b, k, h = 14) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${h / 2}" fill="${vol(k)}" stroke="${rand(k)}" stroke-width="1"/>`;
const stapelDb = (x, y, n, b, k) => Array.from({ length: n }, (_, i) => balk(x, y + i * 14, b, k, 10)).join("");

function schaal(smal) {
  const x = smal ? 30 : 110, b = smal ? 360 : 740, y = smal ? 150 : 140;
  const p = (f) => x + b * f;
  const m = smal ? 14 : 16;
  return lijn(`M${x} ${y}H${x + b}`, K.inkt, 3)
    + t(x, y + 30, "sterk verwant", { m: m + 1, anker: "l", vet: true }) + t(x + b, y + 30, "ver verwant", { m: m + 1, anker: "r", vet: true })
    + t(x - 4, y - 56, "BLOSUM", { m: m + 2, anker: "r", vet: true, k: K.blauw })
    + [["80", 0.06], ["62", 0.46], ["45", 0.9]].map(([n, f]) => vak(p(f) - 30, y - 76, 60, 30, "blauw", 6) + t(p(f), y - 56, n, { m: m + 2, vet: true }) + lijn(`M${p(f)} ${y - 46}V${y - 6}`, K.zacht, 2, stip)).join("")
    + t(x - 4, y + 76, "PAM", { m: m + 2, anker: "r", vet: true, k: K.paars })
    + [["1", 0.06], ["120", 0.46], ["250", 0.9]].map(([n, f]) => vak(p(f) - 30, y + 60, 60, 30, "paars", 6) + t(p(f), y + 80, n, { m: m + 2, vet: true }) + lijn(`M${p(f)} ${y + 6}V${y + 56}`, K.zacht, 2, stip)).join("")
    + pijl(p(0.2), y - 104, p(0.78), y - 104, K.blauw, 3) + t(p(0.49), y - 114, "nummer omlaag", { m: m - 1, vet: true, k: K.blauw })
    + pijl(p(0.2), y + 112, p(0.78), y + 112, K.paars, 3) + t(p(0.49), y + 134, "nummer omhoog", { m: m - 1, vet: true, k: K.paars });
}

export default {
  "e-value-factoren": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Lange query, kleine database", kleur: "groen", tekst: "Een lang stuk vind je bijna nooit per ongeluk, zeker niet in een kleine database. E gaat omlaag.", beeld: balk(24, 48, 252, "blauw") + t(150, 32, "query: lang", { m: 13, vet: true }) + stapelDb(90, 84, 4, 120, "grijs") + t(150, 156, "database: klein", { m: 13, vet: true }) + t(150, 184, "lage E-value", { m: 16, vet: true, k: "#22693a" }) },
    { kop: "Korte query, grote database", kleur: "rood", tekst: "Een kort stuk komt ergens in miljarden basen vanzelf een keer voor. E gaat omhoog.", beeld: balk(120, 48, 60, "blauw") + t(150, 32, "query: kort", { m: 13, vet: true }) + stapelDb(40, 84, 5, 220, "grijs") + t(150, 164, "database: groot", { m: 13, vet: true }) + t(150, 190, "hoge E-value", { m: 16, vet: true, k: K.rood }) }] },
  "aminozuur-ruil": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Vergelijkbaar: goedkoop", kleur: "groen", tekst: "Leucine en isoleucine lijken chemisch op elkaar. Het eiwit merkt er weinig van, dus deze ruil gebeurt vaak.", beeld: bol(90, 76, 30, "groen") + t(90, 83, "Leu", { m: 16, vet: true }) + pijl(126, 76, 174, 76, K.zacht, 3) + bol(210, 76, 30, "groen") + t(210, 83, "Ile", { m: 16, vet: true }) + t(150, 128, "allebei hydrofoob", { m: 14, vet: true }) + ja(150, 166, 15) },
    { kop: "Heel anders: duur", kleur: "rood", tekst: "Leucine en asparaginezuur verschillen sterk. Zo'n ruil verandert het eiwit en krijgt een grote penalty.", beeld: bol(90, 76, 30, "groen") + t(90, 83, "Leu", { m: 16, vet: true }) + pijl(126, 76, 174, 76, K.zacht, 3) + bol(210, 76, 30, "rood") + t(210, 83, "Asp", { m: 16, vet: true }) + t(150, 128, "hydrofoob tegenover geladen", { m: 13, vet: true }) + nee(150, 166, 15) }] },
  "blosum-pam": { soort: "scene", breed: [960, 300, schaal(false)], smal: [420, 320, schaal(true)] },
  "gapkosten": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Eén gap van vijf", kleur: "groen", tekst: "Eén insertie of deletie is één gebeurtenis, of die nu één of tien basen lang is. Je betaalt één keer voor het openen.", beeld: balk(24, 60, 252, "blauw") + balk(24, 100, 90, "oranje") + balk(186, 100, 90, "oranje") + lijn("M118 106H182", K.rood, 3, stip) + t(150, 134, "1× openen", { m: 15, vet: true, k: "#22693a" }) + t(150, 158, "+ 5× verlengen", { m: 14 }) + t(150, 182, "goedkoper", { m: 14, vet: true, k: "#22693a" }) },
    { kop: "Vijf losse gaps", kleur: "rood", tekst: "Vijf aparte gaten betekenen vijf gebeurtenissen. Daarom is openen duur en verlengen goedkoop.", beeld: balk(24, 60, 252, "blauw") + [24, 76, 128, 180, 232].map(x => balk(x, 100, 38, "oranje")).join("") + [66, 118, 170, 222].map(x => lijn(`M${x} 106h10`, K.rood, 3, stip)).join("") + t(150, 134, "5× openen", { m: 15, vet: true, k: K.rood }) + t(150, 158, "+ 5× verlengen", { m: 14 }) + t(150, 182, "duurder", { m: 14, vet: true, k: K.rood }) }] },
};
