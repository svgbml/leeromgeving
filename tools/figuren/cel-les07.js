// Figuren bij "De cel", Les 7 (Celbiologie 5: cytoskelet en energie). Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, pad, vol, rand } from "./stijl.js";

/** Holle buis van tubulinebolletjes. */
const tubuli = (x, y, b) => { let uit = ""; for (let i = 0; i * 15 < b; i++) { uit += bol(x + 8 + i * 15, y, 8, i % 2 ? "blauw" : "teal") + bol(x + 8 + i * 15, y + 18, 8, i % 2 ? "teal" : "blauw"); } return uit; };
/** Twee gedraaide actineketens. */
const actine = (x, y, b) => { let a = `M${x} ${y}`, c = `M${x} ${y}`; for (let i = 0; i * 26 < b; i++) { a += `q13-13 26 0`; c += `q13 13 26 0`; } return pad(a, "none", rand("groen"), 6) + pad(c, "none", rand("oranje"), 6); };
/** Gevlochten touw van eiwitdraden. */
const touw = (x, y, b) => { let uit = ""; for (let j = 0; j < 3; j++) { let d = `M${x} ${y + j * 7 - 7}`; for (let i = 0; i * 18 < b; i++) d += `q9 ${i % 2 ? -9 : 9} 18 0`; uit += pad(d, "none", j === 1 ? rand("paars") : rand("blauw"), 3.5); } return uit; };

export default {
  "cytoskelet": { soort: "panelen", panelen: [
    { kop: "Microtubuli", kleur: "blauw", tekst: "Holle buizen van tubuline, ongeveer 25 nm. Spoelfiguur bij de deling, rails voor blaasjes, trilharen en flagellen.", beeld: tubuli(34, 70, 232) + t(150, 118, "≈ 25 nm", { m: 15, vet: true, k: K.zacht }) + pijl(60, 150, 240, 150, K.blauw, 3) + t(150, 178, "dik en stug", { m: 15, vet: true, k: K.blauw }) },
    { kop: "Microfilamenten", kleur: "groen", tekst: "Twee gedraaide actineketens, ongeveer 7 nm. Spiercontractie, insnoering bij de cytokinese, microvilli.", beeld: actine(34, 80, 232) + t(150, 124, "≈ 7 nm", { m: 15, vet: true, k: K.zacht }) + bol(96, 150, 10, "oranje") + bol(204, 150, 10, "oranje") + pijl(110, 150, 190, 150, K.groen, 3) + t(150, 178, "dun en trekt samen", { m: 15, vet: true, k: "#22693a" }) },
    { kop: "Intermediaire filamenten", kleur: "paars", tekst: "Gevlochten eiwitdraden van 8 tot 12 nm, bijvoorbeeld keratine. Trekvastheid, en ze houden de kern op zijn plek.", beeld: touw(34, 86, 232) + t(150, 126, "8–12 nm", { m: 15, vet: true, k: K.zacht }) + pijl(90, 152, 40, 152, K.paars, 3) + pijl(210, 152, 260, 152, K.paars, 3) + t(150, 178, "blijvend en trekvast", { m: 15, vet: true, k: K.paars }) }] },
  "fermentatie-of-ademhaling": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Fermentatie", kleur: "oranje", tekst: "Geen externe elektronenacceptor. Een organisch molecuul neemt de elektronen op, zodat NAD⁺ terugkomt. Levert alleen de 2 ATP uit de glycolyse.", beeld: vak(96, 44, 108, 32, "grijs", 6) + t(150, 66, "glucose", { m: 15, vet: true }) + pijl(150, 80, 150, 104, K.zacht, 2.5) + t(216, 96, "2 ATP", { m: 14, vet: true, k: K.paars }) + vak(96, 108, 108, 32, "blauw", 6) + t(150, 130, "pyruvaat", { m: 15, vet: true }) + pijl(150, 144, 150, 160, K.oranje, 2.5) + t(150, 182, "melkzuur of ethanol", { m: 15, vet: true, k: K.oranje }) },
    { kop: "Anaerobe ademhaling", kleur: "blauw", tekst: "Wel een elektronentransportketen, maar de laatste acceptor is niet O₂: bijvoorbeeld nitraat of sulfaat. Levert meer ATP dan fermentatie, minder dan aeroob.", beeld: vak(96, 44, 108, 32, "grijs", 6) + t(150, 66, "glucose", { m: 15, vet: true }) + pijl(150, 80, 150, 104, K.zacht, 2.5) + vak(70, 108, 160, 32, "groen", 6) + t(150, 130, "elektronenketen", { m: 14, vet: true }) + pijl(150, 144, 150, 160, K.blauw, 2.5) + t(150, 182, "NO₃⁻ of SO₄²⁻ vangt e⁻", { m: 14, vet: true, k: K.blauw }) }] },
};
