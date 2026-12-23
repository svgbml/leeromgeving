// Figuren bij "De cel", Les 6 (Celbiologie 4: fotosynthese en celademhaling). Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, pad, membraan, vol, rand } from "./stijl.js";

const eiwit = (x, y, b, h, k, naam, m) => vak(x, y, b, h, k, 8) + t(x + b / 2, y + h / 2 + m / 3, naam, { m, vet: true });

function thylakoid(smal) {
  const m = smal ? 12 : 15;
  const yM = smal ? 128 : 150, h = smal ? 54 : 68;
  const px = (v) => (smal ? 8 : 24) + v * (smal ? 404 : 912);
  let uit = `<rect x="${px(0)}" y="${yM + h}" width="${px(1) - px(0)}" height="${smal ? 52 : 70}" rx="6" fill="#eaf1f8" stroke="${K.zacht}"/>`;
  uit += t(px(0.5), yM + h + (smal ? 44 : 58), "thylako\u00efdlumen \u00b7 veel H\u207a, lage pH", { m, k: K.zacht, vet: true });
  uit += `<rect x="${px(0)}" y="${yM}" width="${px(1) - px(0)}" height="${h}" rx="4" fill="#f6e7c8" stroke="#d7b06a"/>`;
  uit += t(px(0.01), yM - (smal ? 46 : 58), "stroma", { m, k: K.zacht, vet: true, anker: "l" });
  const B = [[0.03, 0.17, "blauw", "fotosysteem II"], [0.27, 0.13, "groen", "keten"], [0.49, 0.15, "oranje", "fotosysteem I"], [0.79, 0.17, "paars", "ATP-synthase"]];
  B.forEach(([a2, b2, k, naam]) => { uit += eiwit(px(a2), yM - 6, px(a2 + b2) - px(a2), h + 12, k, "", m); uit += t((px(a2) + px(a2 + b2)) / 2, naam === "ATP-synthase" ? yM - 14 : yM + h / 2 + 5, naam, { m: m - 1, vet: true }); });
  const top = yM - (smal ? 24 : 32);
  uit += pijl(px(0.12), yM - 8, px(0.12), top, K.rood, 3) + pijl(px(0.12), top, px(0.3), top, K.rood, 3) + pijl(px(0.3), top, px(0.3), yM - 8, K.rood, 3);
  uit += pijl(px(0.36), yM - 8, px(0.36), top, K.rood, 3) + pijl(px(0.36), top, px(0.54), top, K.rood, 3) + pijl(px(0.54), top, px(0.54), yM - 8, K.rood, 3);
  uit += pijl(px(0.6), yM - 8, px(0.68), top - (smal ? 12 : 18), K.rood, 3);
  uit += t(px(0.21), top - (smal ? 6 : 8), "e\u207b", { m: m + 3, vet: true, k: K.rood }) + t(px(0.45), top - (smal ? 6 : 8), "e\u207b", { m: m + 3, vet: true, k: K.rood });
  uit += t(px(0.7), top - (smal ? 18 : 26), "NADP\u207a \u2192 NADPH", { m, vet: true, anker: "l" });
  [[0.115, "licht"], [0.565, "licht"]].forEach(([a2, L]) => { uit += t(px(a2), yM - (smal ? 54 : 70), L, { m, vet: true, k: "#b08b1e" }); uit += pijl(px(a2), yM - (smal ? 48 : 64), px(a2), yM - (smal ? 30 : 42), "#e0b93f", 3); });
  uit += t(px(0.115), yM + h + (smal ? 18 : 24), "2 H\u2082O \u2192 O\u2082 + 4 H\u207a", { m, vet: true, k: K.blauw });
  uit += pijl(px(0.435), yM - 4, px(0.435), yM + h + 8, K.groen, 2.5) + t(px(0.455), yM + h / 2 + 4, "H\u207a", { m, vet: true, anker: "l", k: "#22693a" });
  uit += pijl(px(0.875), yM + h + 8, px(0.875), yM - 4, K.paars, 2.5) + t(px(0.895), yM + h / 2 + 4, "H\u207a", { m, vet: true, anker: "l", k: K.paars });
  uit += t(px(0.99), yM - (smal ? 42 : 52), "ADP \u2192 ATP", { m, vet: true, k: K.paars, anker: "r" });
  return uit;
}

export default {
  "lichtreacties": { soort: "scene", breed: [960, 290, thylakoid(false)], smal: [420, 250, thylakoid(true)] },
  "calvincyclus": { soort: "stappen", panelen: [
    { kop: "Fixatie", tekst: "Rubisco plakt CO₂ aan RuBP (5 C). Het product valt meteen uiteen in twee moleculen 3-PGA (3 C).", beeld: vak(40, 54, 76, 36, "groen", 6) + t(78, 78, "RuBP", { m: 15, vet: true }) + t(78, 44, "5 C", { m: 13, vet: true, k: K.zacht }) + t(150, 78, "+", { m: 20, vet: true }) + bol(200, 72, 20, "grijs") + t(200, 78, "CO₂", { m: 14, vet: true }) + pijl(150, 100, 150, 122, K.zacht, 2.5) + t(216, 112, "rubisco", { m: 13, vet: true, k: K.zacht }) + vak(56, 132, 78, 34, "blauw", 6) + t(95, 155, "3-PGA", { m: 14, vet: true }) + vak(166, 132, 78, 34, "blauw", 6) + t(205, 155, "3-PGA", { m: 14, vet: true }) + t(150, 184, "2 × 3 C", { m: 14, vet: true }) },
    { kop: "Reductie", tekst: "ATP en NADPH uit de lichtreacties maken van 3-PGA het suiker G3P. Eén op de zes G3P verlaat de cyclus.", beeld: vak(56, 50, 78, 34, "blauw", 6) + t(95, 73, "3-PGA", { m: 14, vet: true }) + pijl(150, 92, 150, 122, K.zacht, 2.5) + t(226, 100, "ATP", { m: 14, vet: true, k: K.paars }) + t(226, 120, "NADPH", { m: 14, vet: true, k: K.oranje }) + vak(56, 132, 78, 34, "groen", 6) + t(95, 155, "G3P", { m: 15, vet: true }) + pijl(140, 149, 206, 149, K.groen, 3) + t(236, 154, "suiker", { m: 14, vet: true, k: "#22693a" }) + t(150, 184, "hier komt de winst uit", { m: 13, vet: true }) },
    { kop: "Regeneratie", tekst: "De overige vijf G3P worden met ATP weer tot drie RuBP omgebouwd, zodat de cyclus door kan draaien.", beeld: [0, 1, 2, 3, 4].map(i => vak(44 + i * 44, 56, 38, 30, "groen", 5) + t(63 + i * 44, 77, "G3P", { m: 12, vet: true })).join("") + pijl(150, 96, 150, 126, K.zacht, 2.5) + t(214, 114, "ATP", { m: 14, vet: true, k: K.paars }) + [0, 1, 2].map(i => vak(66 + i * 62, 134, 54, 32, "groen", 5) + t(93 + i * 62, 156, "RuBP", { m: 12, vet: true })).join("") + t(150, 184, "5 × 3 C wordt 3 × 5 C", { m: 13, vet: true }) }] },
};
