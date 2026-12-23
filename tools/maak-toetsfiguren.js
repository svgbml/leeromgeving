// Tekent de eigen figuren bij de toetsbank: Lewisstructuren, structuurformules, mitosefasen en
// grafieken. Uitvoer: img/toets/<module>/*.svg. Draaien met: node tools/maak-toetsfiguren.js
import { mkdirSync, writeFileSync } from "node:fs";

const INKT = "#17212b", ROOD = "#b2392f", BLAUW = "#245a8a", ORANJE = "#b45f06", GROEN = "#1e7346";
const svg = (w, h, inhoud) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Arial, Helvetica, sans-serif">
<rect width="${w}" height="${h}" fill="#fff"/>
${inhoud}
</svg>
`;
const r1 = x => Math.round(x * 10) / 10;
const tekst = (x, y, s, { maat = 20, kleur = INKT, anker = "middle", vet = false, extra = "" } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${maat}" fill="${kleur}" text-anchor="${anker}"${vet ? ` font-weight="700"` : ""}${extra}>${s}</text>`;
const lijn = (x1, y1, x2, y2, { kleur = INKT, dik = 2, extra = "" } = {}) =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${kleur}" stroke-width="${dik}"${extra}/>`;

// ---------- structuurformules ----------
// atomen: [label, x, y, vrije paren (hoeken in graden, 0 = rechts, 90 = boven), lading]
// bindingen: [van, naar, orde]
const breedte = l => l.replace(/\d/g, "").length * 14 + (l.match(/\d/g) || []).length * 9;
function structuur(atomen, bindingen, dx = 0, dy = 0) {
  const uit = [];
  for (const [i, j, orde = 1] of bindingen) {
    const [la, xa, ya] = atomen[i], [lb, xb, yb] = atomen[j];
    const L = Math.hypot(xb - xa, yb - ya), ux = (xb - xa) / L, uy = (yb - ya) / L;
    // Begin en eind buiten het vak van de letters.
    const weg = l => Math.min((breedte(l) / 2 + 4) / Math.max(Math.abs(ux), 1e-6), 14 / Math.max(Math.abs(uy), 1e-6));
    const a = weg(la), b = L - weg(lb);
    for (let k = 0; k < orde; k++) {
      const o = (k - (orde - 1) / 2) * 6;
      uit.push(lijn(dx + xa + ux * a - uy * o, dy + ya + uy * a + ux * o, dx + xa + ux * b - uy * o, dy + ya + uy * b + ux * o));
    }
  }
  for (const [l, x, y, paren = [], lading] of atomen) {
    uit.push(tekst(dx + x, dy + y + 7, l.replace(/\d+/g, d => `<tspan font-size="13" dy="5">${d}</tspan><tspan dy="-5">&#8203;</tspan>`)));
    for (const g of paren) {
      const h = g * Math.PI / 180, cx = dx + x + Math.cos(h) * 18, cy = dy + y - Math.sin(h) * 18, px = Math.sin(h) * 4.5, py = Math.cos(h) * 4.5;
      uit.push(`<circle cx="${r1(cx + px)}" cy="${r1(cy + py)}" r="2.2" fill="${INKT}"/><circle cx="${r1(cx - px)}" cy="${r1(cy - py)}" r="2.2" fill="${INKT}"/>`);
    }
    if (lading) uit.push(tekst(dx + x + 24, dy + y - 12, lading, { maat: 15, kleur: ROOD }));
  }
  return uit.join("\n");
}
// Vierkante haken met de lading van het ion.
const haken = (w, h, lading) => `<path d="M16 12H8V${h - 12}H16M${w - 34} 12H${w - 26}V${h - 12}H${w - 34}" fill="none" stroke="${INKT}" stroke-width="2"/>${tekst(w - 13, 22, lading, { maat: 18 })}`;
const mol = (w, h, atomen, bindingen, extra = "") => svg(w, h, structuur(atomen, bindingen) + extra);

const water = (paren, orde = 1) => mol(200, 120, [["O", 100, 45, paren], ["H", 45, 90], ["H", 155, 90]], [[0, 1, orde], [0, 2]]);
const BIO = {
  "lewis-water-a": water([60, 120]), "lewis-water-b": water([90]), "lewis-water-c": water([]), "lewis-water-d": water([90], 2),
  "lewis-co2": mol(220, 100, [["O", 45, 50, [135, 225]], ["C", 110, 50], ["O", 175, 50, [45, 315]]], [[0, 1, 2], [1, 2, 2]]),
  "lewis-nf3": mol(220, 150, [["N", 110, 55, [90]], ["F", 45, 95, [135, 225, 315]], ["F", 110, 118, [180, 0, 270]], ["F", 175, 95, [45, 225, 315]]], [[0, 1], [0, 2], [0, 3]]),
  "lewis-becl2": mol(220, 100, [["Cl", 42, 50, [90, 180, 270]], ["Be", 110, 50], ["Cl", 178, 50, [90, 0, 270]]], [[0, 1], [1, 2]]),
  "lewis-ch2o": mol(200, 150, [["O", 100, 35, [45, 135]], ["C", 100, 95], ["H", 45, 125], ["H", 155, 125]], [[0, 1, 2], [1, 2], [1, 3]]),
  "lewis-ammonium": svg(230, 190, structuur([["N", 100, 95], ["H", 100, 35], ["H", 100, 155], ["H", 40, 95], ["H", 160, 95]], [[0, 1], [0, 2], [0, 3], [0, 4]]) + haken(230, 190, "+")),
  "lewis-acetaat": svg(290, 180, structuur([["CH3", 55, 110], ["C", 130, 110], ["O", 130, 45, [45, 135]], ["O", 205, 110, [90, 0, 270]]], [[0, 1], [1, 2, 2], [1, 3]])
    + `<path d="M158 45h34M166 39l-8 6 8 6" fill="none" stroke="${ROOD}" stroke-width="2"/>` + haken(290, 180, "−")),
  "lewis-co2-paar": svg(460, 130, structuur([["O", 45, 50, [135, 225]], ["C", 110, 50], ["O", 175, 50, [45, 315]]], [[0, 1, 2], [1, 2, 2]])
    + structuur([["O", 45, 50, [90, 180, 270]], ["C", 110, 50], ["O", 175, 50, [90, 0, 270]]], [[0, 1], [1, 2]], 240)
    + tekst(110, 115, "links", { maat: 15 }) + tekst(350, 115, "rechts", { maat: 15 })),
  "groep-ether": mol(330, 80, [["CH3", 45, 40], ["CH2", 125, 40], ["O", 200, 40], ["CH3", 275, 40]], [[0, 1], [1, 2], [2, 3]]),
  "groep-aldehyde": mol(280, 140, [["CH3", 45, 95], ["CH2", 125, 95], ["C", 195, 95], ["O", 195, 30], ["H", 250, 95]], [[0, 1], [1, 2], [2, 3, 2], [2, 4]]),
  "groep-ester": mol(320, 140, [["CH3", 45, 95], ["C", 120, 95], ["O", 120, 30], ["O", 185, 95], ["CH3", 260, 95]], [[0, 1], [1, 2, 2], [1, 3], [3, 4]]),
  "groep-keton": mol(320, 140, [["CH3", 45, 95], ["C", 120, 95], ["O", 120, 30], ["CH2", 190, 95], ["CH3", 270, 95]], [[0, 1], [1, 2, 2], [1, 3], [3, 4]]),
  "groep-amide": mol(270, 140, [["CH3", 45, 95], ["C", 125, 95], ["O", 125, 30], ["NH2", 205, 95]], [[0, 1], [1, 2, 2], [1, 3]]),
  "isomeer-buteen": svg(480, 190,
    structuur([["CH3", 40, 40], ["C", 90, 95], ["C", 160, 95], ["CH3", 210, 40], ["H", 45, 145], ["H", 205, 145]], [[0, 1], [1, 2, 2], [2, 3], [1, 4], [2, 5]])
    + structuur([["CH3", 40, 40], ["C", 90, 95], ["C", 160, 95], ["CH3", 210, 145], ["H", 45, 145], ["H", 205, 40]], [[0, 1], [1, 2, 2], [2, 3], [1, 4], [2, 5]], 245)
    + tekst(125, 180, "molecuul 1", { maat: 15 }) + tekst(370, 180, "molecuul 2", { maat: 15 })),
  "isomeer-butaan": svg(560, 170,
    structuur([["CH3", 35, 50], ["CH2", 105, 50], ["CH2", 180, 50], ["CH3", 255, 50]], [[0, 1], [1, 2], [2, 3]])
    + structuur([["CH3", 35, 50], ["CH", 110, 50], ["CH3", 185, 50], ["CH3", 110, 115]], [[0, 1], [1, 2], [1, 3]], 330)
    + tekst(145, 155, "molecuul 1", { maat: 15 }) + tekst(440, 155, "molecuul 2", { maat: 15 })),
  "polariteit-paar": svg(500, 110,
    structuur([["CH3", 45, 45], ["CH2", 120, 45], ["OH", 190, 45]], [[0, 1], [1, 2]])
    + structuur([["CH3", 45, 45], ["CH2", 120, 45], ["CH3", 195, 45]], [[0, 1], [1, 2]], 250)
    + tekst(118, 98, "links", { maat: 15 }) + tekst(370, 98, "rechts", { maat: 15 })),
  "atoom-natrium": (() => {
    const c = 150, bol = (r, g, kleur = INKT) => `<circle cx="${r1(c + r * Math.cos(g * Math.PI / 180))}" cy="${r1(c - r * Math.sin(g * Math.PI / 180))}" r="6" fill="${kleur}"/>`;
    const schil = r => `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#7b8894" stroke-width="1.5"/>`;
    return svg(340, 300, [50, 85, 125].map(schil).join("") + `<circle cx="${c}" cy="${c}" r="26" fill="#edf0f3" stroke="${INKT}"/>` + tekst(c, c + 6, "11+", { maat: 17 })
      + bol(50, 90, BLAUW) + bol(50, 270) + [0, 45, 90, 135, 180, 225, 270, 315].map(g => bol(85, g + 20)).join("") + bol(125, 0, ROOD)
      + lijn(c + 6, c - 53, 255, 45, { kleur: BLAUW, dik: 1.5 }) + tekst(268, 45, "P", { kleur: BLAUW, vet: true }) + tekst(300, c + 7, "Q", { kleur: ROOD, vet: true }));
  })()
};

// ---------- mitosefasen ----------
const chrom = (x, y, kleur, hoek = 0, dubbel = true) => `<g transform="translate(${x} ${y}) rotate(${hoek})" stroke="${kleur}" stroke-width="6" stroke-linecap="round" fill="none">${dubbel
  ? `<path d="M-7 -15Q0 0 -7 15M7 -15Q0 0 7 15"/>` : `<path d="M-10 -9Q8 0 -10 9"/>`}</g>`;
const cel = (rx = 88, ry = 68) => `<ellipse cx="100" cy="80" rx="${rx}" ry="${ry}" fill="#eef4f9" stroke="${INKT}" stroke-width="2"/>`;
const pool = x => `<circle cx="${x}" cy="80" r="4" fill="${ORANJE}"/>`;
const draden = (van, naar, ys) => ys.map(y => lijn(van, 80, naar, y, { kleur: "#8a97a3", dik: 1.2 })).join("");
const YS = [35, 65, 95, 125], KL = [BLAUW, ROOD, BLAUW, ROOD];
const CEL = {
  "mitose-1": svg(200, 160, cel() + `<circle cx="100" cy="80" r="50" fill="#fff" stroke="${INKT}" stroke-width="1.5" stroke-dasharray="6 5"/>`
    + chrom(80, 60, BLAUW, 30) + chrom(122, 66, ROOD, -40) + chrom(82, 104, ROOD, 80) + chrom(118, 104, BLAUW, 10)),
  "mitose-2": svg(200, 160, cel() + pool(20) + pool(180) + draden(20, 94, YS) + draden(180, 106, YS) + YS.map((y, i) => chrom(100, y, KL[i])).join("")),
  "mitose-3": svg(200, 160, cel() + pool(20) + pool(180) + YS.map((y, i) => {
    const d = (y - 80) * .7 + 80;
    return lijn(20, 80, 50, d, { kleur: "#8a97a3", dik: 1.2 }) + lijn(180, 80, 150, d, { kleur: "#8a97a3", dik: 1.2 }) + chrom(60, d, KL[i], 180, false) + chrom(140, d, KL[i], 0, false);
  }).join("")),
  "mitose-4": svg(200, 160, `<path d="M100 48C80 8 12 14 12 80S80 152 100 112C120 152 188 146 188 80S120 8 100 48Z" fill="#eef4f9" stroke="${INKT}" stroke-width="2"/>`
    + [56, 144].map(x => `<circle cx="${x}" cy="80" r="29" fill="#fff" stroke="${INKT}" stroke-width="1.5"/>` + [[-9, -10, BLAUW], [9, -8, ROOD], [-8, 11, ROOD], [10, 10, BLAUW]]
      .map(([a, b, k]) => `<path d="M${x + a - 4} ${80 + b - 5}q8 5 0 10" stroke="${k}" stroke-width="4" stroke-linecap="round" fill="none"/>`).join("")).join(""))
};

// ---------- grafieken ----------
function grafiek({ x, y, xt, yt, reeksen, yLabels = true, xLabels = true, extra = () => "" }) {
  const W = 560, H = 340, L = 78, R = 110, T = 20, B = 58;
  const px = v => L + (v - x[0]) / (x[1] - x[0]) * (W - L - R), py = v => H - B - (v - y[0]) / (y[1] - y[0]) * (H - T - B);
  const uit = [];
  for (let v = y[0]; v <= y[1] + 1e-9; v += y[2]) uit.push(lijn(L, py(v), W - R, py(v), { kleur: "#d5dbe1", dik: 1 }), yLabels ? tekst(L - 8, py(v) + 5, String(Math.round(v * 100) / 100).replace(".", ",").replace("-", "−"), { maat: 13, anker: "end" }) : "");
  if (xLabels) for (let v = x[0]; v <= x[1] + 1e-9; v += x[2]) uit.push(tekst(px(v), H - B + 19, String(v), { maat: 13 }));
  uit.push(lijn(L, T, L, H - B), lijn(L, py(Math.max(0, y[0])), W - R, py(Math.max(0, y[0]))), lijn(L, H - B, W - R, H - B, { dik: 1 }));
  uit.push(tekst((L + W - R) / 2, H - 12, xt, { maat: 14 }), tekst(20, (T + H - B) / 2, yt, { maat: 14, extra: ` transform="rotate(-90 20 ${(T + H - B) / 2})"` }));
  for (const { naam, kleur, punten, streep, stippen = true } of reeksen) {
    uit.push(`<polyline points="${punten.map(([a, b]) => `${r1(px(a))},${r1(py(b))}`).join(" ")}" fill="none" stroke="${kleur}" stroke-width="2.5"${streep ? ` stroke-dasharray="${streep}"` : ""}/>`);
    if (stippen) uit.push(...punten.map(([a, b]) => `<circle cx="${r1(px(a))}" cy="${r1(py(b))}" r="4" fill="${kleur}"/>`));
    const [a, b] = punten[punten.length - 1];
    if (naam) uit.push(tekst(px(a) + 10, py(b) + 5, naam, { maat: 14, kleur, anker: "start", vet: true }));
  }
  return svg(W, H, uit.join("\n") + extra(px, py));
}
CEL["osmose-zakjes"] = grafiek({ x: [0, 60, 15], y: [-10, 15, 5], xt: "tijd (min)", yt: "massaverandering (%)", reeksen: [
  { naam: "lijn A", kleur: GROEN, punten: [[0, 0], [15, 4.5], [30, 8], [45, 10.5], [60, 12]] },
  { naam: "lijn B", kleur: ORANJE, streep: "8 4", punten: [[0, 0], [15, .2], [30, -.1], [45, .1], [60, 0]] },
  { naam: "lijn C", kleur: BLAUW, streep: "3 4", punten: [[0, 0], [15, -3], [30, -5], [45, -6.4], [60, -7.2]] }] });
CEL["biet-lekkage"] = grafiek({ x: [30, 70, 10], y: [0, 1.2, .2], xt: "temperatuur (°C)", yt: "absorbantie bij 530 nm", reeksen: [
  { naam: "ras K", kleur: BLAUW, punten: [[30, .08], [40, .1], [50, .14], [60, .82], [70, 1.08]] },
  { naam: "ras L", kleur: ORANJE, streep: "8 4", punten: [[30, .09], [40, .2], [50, .85], [60, 1], [70, 1.0]] }] });
CEL["dna-per-cel"] = grafiek({ x: [0, 24, 6], y: [0, 3, 1], xt: "tijd", yt: "DNA per cel (relatief)", xLabels: false, yLabels: false,
  reeksen: [{ kleur: BLAUW, stippen: false, punten: [[0, 1], [8, 1], [14, 2], [20, 2], [20.4, 1], [24, 1]] }],
  extra: (px, py) => [8, 14, 20].map(v => lijn(px(v), py(0), px(v), py(2.6), { kleur: "#7b8894", dik: 1, extra: ` stroke-dasharray="4 4"` })).join("")
    + [[4, "I"], [11, "II"], [17, "III"], [22, "IV"]].map(([v, s]) => tekst(px(v), py(2.35), s, { maat: 18, vet: true })).join("") });

for (const [module, figuren] of [["biomoleculen-labveiligheid", BIO], ["de-cel", CEL]]) {
  const map = `img/toets/${module}`;
  mkdirSync(map, { recursive: true });
  for (const [naam, inhoud] of Object.entries(figuren)) writeFileSync(`${map}/${naam}.svg`, inhoud);
  console.log(`${map}: ${Object.keys(figuren).length} figuren`);
}
