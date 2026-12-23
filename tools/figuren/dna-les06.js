// Figuren bij "DNA kraak de code", Les 6. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, ja, nee, bol, vak, streng, enzym, gel, pad, rand, vol } from "./stijl.js";

const BASE = { A: "#2f8a4a", C: "#2f6fb5", G: "#e0a526", T: "#c23b3b" };
const vijf = (cx, cy, r) => { let d = ""; for (let i = 0; i < 5; i++) { const a = (-90 + i * 72) * Math.PI / 180; d += (i ? "L" : "M") + (cx + r * Math.cos(a)) + " " + (cy + r * Math.sin(a)); } return d + "z"; };
/** Schematisch nucleotide: vijfring met fosfaat, base en een 3'-groep. */
function nucleotide(cx, cy, drie, k) {
  const r = 38, p = (h) => [cx + r * Math.cos((-90 + h * 72) * Math.PI / 180), cy + r * Math.sin((-90 + h * 72) * Math.PI / 180)];
  const [bx, by] = p(0), [dx, dy] = p(1), [vx, vy] = p(4);
  return pad(vijf(cx, cy, r), vol("geel"), rand("geel"), 2) + t(cx, cy + 5, "suiker", { m: 13, vet: true })
    + vak(bx - 26, by - 44, 52, 26, "blauw", 5) + t(bx, by - 26, "base", { m: 13, vet: true }) + lijn(`M${bx} ${by}V${by - 18}`, K.zacht, 2)
    + bol(vx - 26, vy + 10, 13, "paars") + t(vx - 26, vy + 15, "P", { m: 14, vet: true }) + lijn(`M${vx} ${vy}L${vx - 16} ${vy + 6}`, K.zacht, 2) + t(vx - 26, vy + 38, "5'", { m: 13, vet: true })
    + lijn(`M${dx} ${dy}l18 10`, K.zacht, 2) + t(dx + 24, dy + 18, drie, { m: 16, anker: "l", vet: true, k }) + t(dx + 24, dy - 4, "3'", { m: 13, anker: "l", vet: true });
}
const fragment = (x, y, b, eind) => `<rect x="${x}" y="${y - 5}" width="${b}" height="10" rx="5" fill="${vol("blauw")}" stroke="${rand("blauw")}" stroke-width="1"/>` + bol(x + b + 9, y, 9, "grijs") + t(x + b + 9, y + 5, eind, { m: 13, vet: true, k: BASE[eind] });

const LEES = "ATGCCTAG", COMP = { A: "T", T: "A", G: "C", C: "G" };
function gelLezen(smal) {
  const n = LEES.length, lanen = ["A", "C", "G", "T"].map(L => [L, [...LEES].map((b, i) => b === L ? [1 - i / (n - 1), 1] : null).filter(Boolean)]);
  const gx = smal ? 30 : 60, gy = smal ? 60 : 56, gb = smal ? 200 : 260, gh = smal ? 300 : 320;
  const tx = smal ? 30 : 390, ty = smal ? 410 : 92, m = smal ? 16 : 18;
  const sjabloon = [...LEES].map(b => COMP[b]).reverse().join("");
  return gel(gx, gy, gb, gh, lanen) + pijl(gx - 22, gy + gh - 10, gx - 22, gy + 24, K.oranje, 4) + `<g transform="translate(${gx - 34} ${gy + gh / 2}) rotate(-90)">${t(0, 0, "lees van onder naar boven", { m: 14, vet: true, k: "#8f3d1e" })}</g>`
    + t(tx, ty, "Het kleinste fragment zit onderaan.", { m, anker: "l" }) + t(tx, ty + m * 1.5, "Dat is de base vlak achter de primer.", { m, anker: "l" })
    + t(tx, ty + m * 3.6, "Wat je afleest:", { m, anker: "l", vet: true }) + t(tx, ty + m * 5, `5'-${LEES}-3'`, { m: m + 2, anker: "l", vet: true, k: K.blauw })
    + t(tx, ty + m * 6.8, "Het template was:", { m, anker: "l", vet: true }) + t(tx, ty + m * 8.2, `5'-${sjabloon}-3'`, { m: m + 2, anker: "l", vet: true, k: K.paars })
    + t(tx, ty + m * 10, "dus het reverse complement", { m: m - 2, anker: "l" });
}

export default {
  "ddntp": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "dNTP: de synthese gaat door", kleur: "groen", tekst: "De 3'-OH-groep is het haakje waaraan de volgende base vastgemaakt wordt.", beeld: nucleotide(126, 96, "OH", "#22693a") + ja(262, 150, 14) },
    { kop: "ddNTP: de keten stopt", kleur: "rood", tekst: "Hier zit geen OH maar een H. Er is niets om de volgende base aan te binden.", beeld: nucleotide(126, 96, "H", "#9a2f2a") + nee(262, 150, 14) }] },
  "sanger-principe": { soort: "stappen", panelen: [
    { kop: "Veel dNTP, weinig ddNTP", tekst: "Het polymerase bouwt meestal een gewone base in, en af en toe een terminator.", beeld: [["A", 40], ["C", 96], ["G", 152], ["T", 208]].map(([b, x]) => bol(x, 56, 17, "grijs") + t(x, 61, b, { m: 15, vet: true, k: BASE[b] })).join("") + t(258, 61, "dNTP", { m: 14, anker: "l", vet: true }) + [["A", 40], ["C", 96], ["G", 152], ["T", 208]].map(([b, x]) => bol(x, 124, 17, b === "A" ? "roze" : "grijs") + t(x, 129, b, { m: 15, vet: true, k: BASE[b] }) + t(x, 152, "dd", { m: 12, vet: true, k: K.rood })).join("") + t(258, 129, "ddNTP", { m: 14, anker: "l", vet: true }) + t(150, 176, "elk ddNTP heeft een eigen kleurstof", { m: 13 }) },
    { kop: "Eén primer, één richting", tekst: "Er is maar één primer, dus het aantal producten groeit recht evenredig, niet exponentieel.", beeld: streng(20, 52, 260, { k: "oranje", kant: -1 }) + t(150, 30, "template", { m: 14, vet: true }) + streng(20, 96, 70, { k: "groen" }) + t(55, 128, "primer", { m: 13, vet: true }) + pijl(96, 96, 250, 96, "#22693a", 3) + enzym(120, 158, "polymerase", "paars", .8) },
    { kop: "Fragmenten van elke lengte", tekst: "Elk product stopt op een ddNTP. De kleur van dat laatste nucleotide is de base.", beeld: [["A", 44], ["T", 74], ["G", 104], ["C", 134], ["C", 164]].map(([b, by], i) => fragment(24, by, 50 + i * 42, b)).join("") + t(150, 186, "kort onderaan, lang bovenaan", { m: 13, vet: true }) }] },
  "gel-lezen": { soort: "scene", breed: [960, 420, gelLezen(false)], smal: [420, 660, gelLezen(true)] },
  "pcr-vs-sanger": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "PCR: twee primers", kleur: "blauw", tekst: "Elk product is weer een template. Het aantal verdubbelt elke cyclus.", beeld: [[150, 44, 26], [94, 104, 24], [206, 104, 24], [48, 164, 20], [116, 164, 20], [184, 164, 20], [252, 164, 20]].map(([x, y, w]) => `<rect x="${x - w}" y="${y - 6}" width="${w * 2}" height="12" rx="6" fill="${vol("blauw")}" stroke="${rand("blauw")}" stroke-width="1"/>`).join("") + pijl(150, 54, 100, 94, K.zacht, 2) + pijl(150, 54, 200, 94, K.zacht, 2) + [94, 206].map(x => pijl(x, 114, x - 42, 154, K.zacht, 2) + pijl(x, 114, x + 42, 154, K.zacht, 2)).join("") + t(292, 48, "1", { m: 15, vet: true }) + t(292, 108, "2", { m: 15, vet: true }) + t(292, 168, "4", { m: 15, vet: true }) },
    { kop: "Sanger: één primer", kleur: "paars", tekst: "Producten kunnen geen template zijn. Er komt er elke cyclus maar één bij.", beeld: streng(24, 40, 252, { k: "oranje", kant: -1 }) + t(150, 22, "alleen dit template wordt gelezen", { m: 13 }) + [70, 112, 154, 196].map((b, i) => `<rect x="24" y="${60 + i * 28}" width="${b}" height="12" rx="6" fill="${vol("blauw")}" stroke="${rand("blauw")}" stroke-width="1"/>`).join("") + [0, 1, 2, 3].map(i => t(290, 70 + i * 28, i + 1, { m: 15, vet: true })).join("") + t(150, 180, "dus veel template nodig", { m: 14, vet: true }) }] },
};
