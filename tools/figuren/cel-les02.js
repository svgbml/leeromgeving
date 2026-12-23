// Figuren bij "De cel", Les 2 (Biochemie & Microbiologie 2). Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, buis, pad, vol, rand } from "./stijl.js";

const KLASSEN = [
  ["Obligaat\naeroob", [0.08, 0.2, 0.32], "Heeft zuurstof nodig en groeit alleen bovenin."],
  ["Obligaat\nanaeroob", [0.78, 0.9], "Gaat dood van zuurstof en groeit alleen onderin."],
  ["Facultatief\nanaeroob", [0.08, 0.2, 0.34, 0.5, 0.66, 0.82, 0.92], "Groeit overal, maar het liefst bovenin: met zuurstof levert het meer op."],
  ["Micro-\naerofiel", [0.3, 0.38, 0.46], "Wil weinig zuurstof: een bandje net onder het oppervlak."],
  ["Aerotolerant\nanaeroob", [0.1, 0.26, 0.42, 0.58, 0.74, 0.9], "Gebruikt geen zuurstof, maar heeft er ook geen last van: overal evenveel."],
];
/** Reageerbuis met een gelaagde kweek; stippen staan voor groei op die diepte. */
function kweekbuis(cx, cy, stippen, naam, m) {
  let uit = buis(cx, cy, "grijs", 1);
  for (const d of stippen) for (let j = 0; j < 3; j++) uit += bol(cx - 8 + j * 8 + (j % 2 ? 2 : -2), cy - 36 + d * 70, 3.4, "teal");
  return uit + t(cx, cy + 62, naam, { m, vet: true });
}
const zuurstof = (smal) => {
  const m = smal ? 13 : 15;
  return KLASSEN.map(([naam, d], i) => smal
    ? kweekbuis(60, 74 + i * 136, d, naam.replace("\n", " "), m) + t(126, 56 + i * 136, KLASSEN[i][2], { m, anker: "l", k: K.inkt }).replace(/.{0}/, "")
    : kweekbuis(96 + i * 176, 90, d, naam, m)).join("")
    + (smal ? "" : t(480, 196, "Zuurstof dringt van boven de buis in; de diepte waarop de bacterie groeit verraadt wat hij met zuurstof doet.", { m: m - 1 }));
};

const bouwsteen = (x, y, b, tekst, k, m) => vak(x, y, b, 36, k, 6) + t(x + b / 2, y + 24, tekst, { m, vet: true });
function trofie(smal) {
  const m = smal ? 13 : 15, b = smal ? 118 : 180, x0 = smal ? 14 : 70;
  const kol = [["energie", [["foto-", "licht", "geel"], ["chemo-", "chemische stof", "oranje"]]],
    ["elektronen", [["litho-", "anorganisch", "blauw"], ["organo-", "organisch", "groen"]]],
    ["koolstof", [["auto-", "CO₂", "paars"], ["hetero-", "organische stof", "rood"]]]];
  let uit = "";
  kol.forEach(([kop, rijen], i) => {
    const x = x0 + i * (b + (smal ? 8 : 40));
    uit += t(x + b / 2, 34, kop, { m, vet: true, k: K.zacht });
    rijen.forEach(([deel, bron, k], j) => {
      uit += bouwsteen(x, 48 + j * 74, b, deel, k, m + 3) + t(x + b / 2, 48 + j * 74 + 56, bron, { m: m - 1 });
    });
  });
  const y = smal ? 216 : 212;
  uit += t(x0, y, "Plak de drie delen achter elkaar:", { m, anker: "l", vet: true });
  const vb = [["fotoautotroof", "plant, cyanobacterie"], ["chemoorganoheterotroof", "E. coli, de mens"], ["chemolithoautotroof", "nitrificerende bacterie"]];
  vb.forEach(([a, wie], i) => {
    uit += t(x0, y + 28 + i * (smal ? 44 : 30), a, { m: m + 1, anker: "l", vet: true, k: K.blauw })
      + t(x0 + (smal ? 0 : 240), y + 28 + i * (smal ? 44 : 30) + (smal ? 18 : 0), wie, { m, anker: "l" });
  });
  return uit;
}

export default {
  "zuurstofklassen": { soort: "scene", breed: [960, 220, zuurstof(false)], smal: [420, 720, zuurstof(true)] },
  "trofie-naamgeving": { soort: "scene", breed: [960, 320, trofie(false)], smal: [420, 380, trofie(true)] },
  "katalase-oxidase": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Katalasetest", kleur: "blauw", tekst: "Een druppel waterstofperoxide op een kolonie. Bruist het, dan heeft de bacterie katalase en breekt hij H₂O₂ af tot water en zuurstof.", beeld: t(150, 56, "H₂O₂", { m: 20, vet: true }) + pijl(150, 68, 150, 96, K.zacht, 2.5) + vak(60, 100, 180, 40, "grijs", 8) + [0, 1, 2, 3, 4, 5].map(i => bol(78 + i * 18, 96 - (i % 3) * 12, 6 + (i % 2) * 2, "blauw")).join("") + t(150, 162, "bruisen = positief", { m: 15, vet: true, k: K.blauw }) },
    { kop: "Oxidasetest", kleur: "paars", tekst: "Een kolonie op een oxidasestrookje. Kleurt het binnen enkele seconden paars, dan heeft de bacterie cytochroom-c-oxidase.", beeld: vak(84, 60, 132, 76, "wit", 8) + bol(150, 98, 24, "paars") + pijl(150, 146, 150, 160, K.zacht, 2) + t(150, 180, "paars = positief", { m: 15, vet: true, k: K.paars }) }] },
};
