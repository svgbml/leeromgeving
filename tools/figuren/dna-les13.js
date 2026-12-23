// Figuren bij "DNA kraak de code", Les 13. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, nee, vol, rand } from "./stijl.js";

const TIP = { A: 28, B: 58, C: 88, D: 118, E: 148 };
const KNOOP = [[196, 28, 58], [160, 43, 88], [124, 65.5, 118], [80, 91.75, 148]];
/** Rechthoekige cladogram met de tips A t/m E; leden krijgt een markering. */
function boom(markering = "") {
  let uit = "";
  const yv = { A: 28, B: 58, C: 88, D: 118, E: 148 }, kx = { A: 240, B: 240, C: 240, D: 240, E: 240 };
  const paren = [[196, yv.A, yv.B, 240, 240], [160, 43, yv.C, 196, 240], [124, 65.5, yv.D, 160, 240], [80, 91.75, yv.E, 124, 240]];
  for (const [x, y1, y2, x1, x2] of paren) uit += lijn(`M${x} ${y1}V${y2}`, K.inkt, 2.5) + lijn(`M${x} ${y1}H${x1}M${x} ${y2}H${x2}`, K.inkt, 2.5);
  uit += lijn(`M80 ${(91.75 + yv.E) / 2}H56`, K.inkt, 2.5);
  for (const [n, y] of Object.entries(yv)) uit += bol(252, y, 12, "grijs") + t(252, y + 5, n, { m: 14, vet: true });
  return uit + markering;
}
const omlijn = (y1, y2, k) => `<rect x="${232}" y="${y1}" width="${44}" height="${y2 - y1}" rx="18" fill="none" stroke="${k}" stroke-width="3" stroke-dasharray="6 5"/>`;
const rondje = (y, k) => `<circle cx="252" cy="${y}" r="19" fill="none" stroke="${k}" stroke-width="3" stroke-dasharray="6 5"/>`;

const kolom = (x, y, letters, k = "blauw") => letters.map((L, i) => vak(x, y + i * 22, 24, 20, k, 3) + t(x + 12, y + i * 22 + 15, L, { m: 13, vet: true })).join("");
const miniBoom = (x, y, s = 1) => lijn(`M${x} ${y}h${10 * s}v${-14 * s}h${8 * s}M${x + 10 * s} ${y}v${14 * s}h${8 * s}M${x + 10 * s} ${y - 14 * s}`, K.inkt, 2);

const gen = (x, y, b, k, tekst) => vak(x, y, b, 24, k, 4) + t(x + b / 2, y + 17, tekst, { m: 13, vet: true });

export default {
  "clades": { soort: "stappen", panelen: [
    { kop: "Monofyletisch", tekst: "De voorouder zit erin én alle nakomelingen. Dit is een clade.", beeld: boom(omlijn(10, 106, "#22693a")) + t(150, 178, "A, B en C: compleet", { m: 14, vet: true, k: "#22693a" }) },
    { kop: "Parafyletisch", tekst: "De voorouder zit erin, maar niet al zijn nakomelingen: A en B ontbreken.", beeld: boom(omlijn(70, 166, "#b06a1e")) + t(150, 178, "C, D en E: er mist iets", { m: 14, vet: true, k: "#8f3d1e" }) },
    { kop: "Polyfyletisch", tekst: "De gemeenschappelijke voorouder zit er niet in. Dit is geen echte groep.", beeld: boom(rondje(28, "#9a2f2a") + rondje(118, "#9a2f2a")) + t(150, 178, "A en D: los van elkaar", { m: 14, vet: true, k: "#9a2f2a" }) }] },
  "bootstrap": { soort: "stappen", panelen: [
    { kop: "Je echte alignment", tekst: "Elke kolom is één positie in de sequentie. Samen leveren ze één boom op.", beeld: [["A", "A", "G", "A"], ["C", "C", "C", "T"], ["G", "G", "G", "G"], ["T", "A", "T", "T"], ["C", "C", "G", "C"]].map((kol, i) => kolom(50 + i * 42, 40, kol)).join("") + [1, 2, 3, 4, 5].map((n, i) => t(62 + i * 42, 148, n, { m: 12 })).join("") + t(150, 176, "5 posities", { m: 13, vet: true }) },
    { kop: "Trek opnieuw, mét teruglegging", tekst: "Je trekt net zoveel posities, maar sommige twee keer en andere helemaal niet.", beeld: [["C", "C", "C", "T"], ["C", "C", "C", "T"], ["T", "A", "T", "T"], ["C", "C", "G", "C"], ["A", "A", "G", "A"]].map((kol, i) => kolom(50 + i * 42, 40, kol, i < 2 ? "oranje" : "blauw")).join("") + [2, 2, 4, 5, 1].map((n, i) => t(62 + i * 42, 148, n, { m: 12, vet: true, k: i < 2 ? K.oranje : K.inkt })).join("") + t(150, 176, "positie 3 valt er nu buiten", { m: 13, vet: true }) },
    { kop: "Duizenden keren, dan tellen", tekst: "De bootstrapwaarde is het percentage bomen waarin die groepering terugkomt.", beeld: [0, 1, 2, 3, 4, 5].map(i => miniBoom(44 + (i % 3) * 84, 54 + Math.floor(i / 3) * 52, 1.4)).join("") + t(150, 150, "87 van de 100 bomen", { m: 15, vet: true }) + t(150, 176, "bootstrap = 87", { m: 15, vet: true, k: "#22693a" }) }] },
  "na-duplicatie": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Gene redundancy", kleur: "blauw", tekst: "Beide kopieën houden dezelfde functie. Handig als je veel van dat eiwit nodig hebt.", beeld: gen(90, 50, 120, "blauw", "gen A") + pijl(150, 80, 150, 100, K.zacht, 2.5) + gen(24, 110, 120, "blauw", "functie X") + gen(156, 110, 120, "blauw", "functie X") + t(150, 168, "twee keer hetzelfde", { m: 14, vet: true }) },
    { kop: "Gene copy loss", kleur: "rood", tekst: "Eén kopie raakt kapot door mutatie en wordt een pseudogen. Je bent terug bij af.", beeld: gen(90, 50, 120, "blauw", "gen A") + pijl(150, 80, 150, 100, K.zacht, 2.5) + gen(24, 110, 120, "blauw", "functie X") + gen(156, 110, 120, "grijs", "pseudogen") + nee(268, 100, 13) + t(150, 168, "één valt af", { m: 14, vet: true, k: K.rood }) },
    { kop: "Neofunctionalisatie", kleur: "groen", tekst: "Eén kopie verzamelt mutaties en gaat iets nieuws doen. Zo ontstaan genfamilies.", beeld: gen(90, 50, 120, "blauw", "gen A") + pijl(150, 80, 150, 100, K.zacht, 2.5) + gen(24, 110, 120, "blauw", "functie X") + gen(156, 110, 120, "groen", "functie Y") + t(150, 168, "er komt iets bij", { m: 14, vet: true, k: "#22693a" }) },
    { kop: "Subfunctionalisatie", kleur: "paars", tekst: "Elke kopie houdt een deel van de oude taak. Samen doen ze nog precies wat het ene gen deed.", beeld: gen(90, 50, 120, "blauw", "X én Y") + pijl(150, 80, 150, 100, K.zacht, 2.5) + gen(24, 110, 120, "paars", "alleen X") + gen(156, 110, 120, "paars", "alleen Y") + t(150, 168, "de taak is verdeeld", { m: 14, vet: true, k: K.paars }) }] },
};
