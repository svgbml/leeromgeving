import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, boog, grafiek } from "../figuren/stijl.js";
import { lagenVan } from "../../src/ui/cel-teken.js";
import { ribosoom } from "../../src/ui/tekenset.js";
import { fig, n, li, re, tx } from "./basis.js";

const NAMEN = { cytosol: "cytosol", cytoskelet: "cytoskelet", membraan: "plasma-|membraan", ruwer: "ruw ER", gladder: "glad ER", kern: "celkern", nucleolus: "kernlichaampje", centrosoom: "centrosoom",
  golgi: "Golgi-apparaat", vesikel: "transport-|blaasje", mito: "mitochondrion", lysosoom: "lysosoom", peroxisoom: "peroxisoom", ribosoom: "ribosoom", celwand: "celwand", plasmodesmata: "plasmodesma",
  vacuole: "vacuole", chloroplast: "chloroplast", flagel: "flagel", pili: "pilus", kapsel: "kapsel", bactwand: "celwand", nucleoide: "nucleoïde", plasmide: "plasmide" };
// De cel uit de celverkenner, met de namen in twee kolommen.
function cel(id, titel, { h, s, dx, dy, top = 24, wijs = {}, erbij = "" }) {
  const lagen = lagenVan(id), kolom = k => { const l = lagen.filter(q => q[2] === k).sort((a, b) => a[3] - b[3]), stap = (h - 2 * top) / (l.length - 1);
    return l.map(([naam, , , , punt], i) => [naam, i, ...(wijs[naam] || punt)]).map(([naam, i, x, y]) => (k === "l" ? li : re)(NAMEN[naam], top + i * stap, dx + x * s, dy + y * s, 600)); };
  return fig(titel, 3, h, g(dx, dy, lagen.map(l => l[1]).join("") + erbij, s), [...kolom("l"), ...kolom("r")], { b: 600 });
}

// Binnenmembraan van een mitochondrion met plooien (cristae), als één gesloten lijn.
const ellipsY = (x, cx, cy, rx, ry, kant) => cy + kant * ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
function cristae(cx, cy, rx, ry) {
  let d = `M${cx - rx} ${cy}`;
  const rij = (xs, kant, diep) => xs.map(x => { const w = 8, y1 = ellipsY(x - w, cx, cy, rx, ry, kant), y2 = ellipsY(x + w, cx, cy, rx, ry, kant), e = cy - kant * diep, r = kant < 0 ? [x - w, y1, x + w, y2] : [x + w, y2, x - w, y1];
    return `A${rx} ${ry} 0 0 1 ${r[0]} ${r[1]}V${e}A${w} ${w} 0 0 0 ${r[2]} ${e}V${r[3]}`; }).join("");
  d += rij([-100, -50, 0, 50, 100].map(q => cx + q), -1, 22) + `A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}` + rij([75, 25, -25, -75].map(q => cx + q), 1, 22) + `A${rx} ${ry} 0 0 1 ${cx - rx} ${cy}z`;
  return d;
}
const mito = ov(270, 170, 172, 108, "oranje") + `<ellipse cx="270" cy="170" rx="165" ry="101" fill="#fbd9c8"/>` + pad(cristae(270, 170, 150, 86), "#fff3e2", "#a8452d", 4)
  + [[232, 238], [300, 100], [196, 112]].map(([x, y]) => bol(x, y, 4.5, "blauw")).join("") + `<circle cx="396" cy="172" r="12" fill="none" stroke="${K.blauw}" stroke-width="4"/>`
  + [[312, 140], [312, 158]].map(([x, y]) => lijn(`M${x} ${y}h-7`, "#4b3388", 3) + bol(x - 10, y, 5, "paars")).join("");

const granum = (x, y, k) => Array.from({ length: k }, (_, i) => `<rect x="${x - 24}" y="${y + i * 11}" width="48" height="9" rx="4.5" fill="#3f9447" stroke="#1f5c27" stroke-width="1.5"/><rect x="${x - 19}" y="${y + 3 + i * 11}" width="38" height="3" rx="1.5" fill="#bfe6b8"/>`).join("");
const chloro = `<ellipse cx="270" cy="170" rx="180" ry="112" fill="#8fcf86" stroke="#1f5c27" stroke-width="4"/><ellipse cx="270" cy="170" rx="167" ry="100" fill="#dff3d8" stroke="#2f7a35" stroke-width="4"/>`
  + lijn("M190 150H262M286 128H358M180 186L236 224M282 224L340 196", "#3f9447", 7) + granum(180, 128, 6) + granum(270, 104, 5) + granum(358, 122, 7) + granum(258, 200, 4)
  + `<ellipse cx="330" cy="232" rx="17" ry="8" fill="none" stroke="${K.blauw}" stroke-width="4"/>` + bol(178, 226, 8, "geel") + [[220, 172], [310, 180], [300, 250]].map(([x, y]) => bol(x, y, 4, "blauw")).join("");

// Membraan met losse lipiden.
const lipide = (x, kant) => { const y = kant < 0 ? 140 : 250, r = kant < 0 ? 1 : -1; return lijn(`M${x - 4} ${y + 8 * r}q-3 ${11 * r} 0 ${20 * r}t0 ${20 * r}M${x + 4} ${y + 8 * r}q3 ${11 * r} 0 ${20 * r}t0 ${20 * r}`, "#c99a4a", 2.6) + bol(x, y, 9, "geel"); };
const inMembraan = [[136, 184], [318, 376]];
const memb = Array.from({ length: 24 }, (_, i) => 30 + i * 21).filter(x => !inMembraan.some(([a, b]) => x > a && x < b)).map(x => lipide(x, -1) + lipide(x, 1)).join("")
  + pad("M140 128q14-8 16 6v124q-2 14-16 6q-8-68 0-136z", vlakv("blauw"), rand("blauw")) + pad("M180 128q-14-8-16 6v124q2 14 16 6q8-68 0-136z", vlakv("blauw"), rand("blauw")) + pijl(160, 104, 160, 290, K.blauw, 3)
  + pad("M324 134q22-16 46 0q8 60 0 122q-24 14-46 0q-8-60 0-122z", vol("paars"), rand("paars"))
  + lijn("M347 126V96M347 96l-20-20M347 96l20-20M327 76v-22M367 76v-22", K.groen, 3) + [[347, 110], [347, 94], [327, 74], [367, 74], [327, 54], [367, 54]].map(([x, y]) => bol(x, y, 7, "groen")).join("")
  + pad("M410 272q22-14 44 0t-4 26-40-4z", vol("roze"), rand("roze")) + [220, 262].map(x => pad(`M${x} 168l9 5v11l-9 5-9-5v-11z`, "#f7e08a", "#8a6a00", 2) + lijn(`M${x} 189v10`, "#8a6a00", 2.5)).join("") + `<rect x="459" y="127" width="24" height="70" rx="8" fill="none" stroke="${K.inkt}" stroke-width="2" stroke-dasharray="5 4"/>`;

const kromme = "M70 262C120 262 130 256 150 240L240 92C252 76 262 74 280 74H372C396 76 410 100 500 210";
const groei = lijn("M60 40V270H520", K.inkt, 2.5) + [150, 252, 376].map(x => lijn(`M${x} 50V270`, "#b9c6d2", 1.5, 'stroke-dasharray="5 5"')).join("") + lijn(kromme, K.blauw, 5) + tx(290, 298, "tijd") + `<g transform="translate(40 156) rotate(-90)">${tx(0, 0, "log (levende cellen per mL)")}</g>`;

const R = [[2, 148, "blauw"], [152, 253, "groen"], [257, 313, "geel"], [317, 343, "roze"], [347, 358, "paars"]];
const cyclus = R.map(([a, b, k]) => boog(270, 185, 104, a, b, k, 34, b < 340 || b > 350)).join("") + pijl(378, 196, 440, 196, K.zacht, 3.5) + ov(480, 196, 24, 20, "grijs")
  + tx(270, 182, "met de klok mee,") + tx(270, 202, "begin bovenaan");

export default {
  "dierlijke-cel": cel("dier", "Dierlijke cel", { h: 410, s: .6, dx: 66, dy: 46, wijs: { ribosoom: [158, 312] }, erbij: ribosoom(166, 308, 1.5) + ribosoom(180, 322, 1.5) }),
  "plantencel": cel("plant", "Plantencel", { h: 430, s: .6, dx: 72, dy: 60, wijs: { cytosol: [286, 392] } }),
  "bacteriecel": cel("bacterie", "Bacteriecel", { h: 330, s: .6, dx: 72, dy: 8 }),
  mitochondrion: fig("Mitochondrion", 6, 350, mito, [n("buitenmembraan", 110, 22, 160, 88), n("intermembraan-|ruimte", 420, 34, 372, 97), n("binnenmembraan", 90, 316, 158, 224), n("matrix", 270, 316, 270, 238),
    n("crista", 270, 22, 270, 120), n("ATP-synthase", 440, 316, 304, 162), n("mitochondriaal|DNA", 466, 268, 400, 184)]),
  chloroplast: fig("Chloroplast", 6, 350, chloro, [n("buitenmembraan", 90, 24, 152, 85), n("binnenmembraan", 440, 24, 385, 98), n("granum", 270, 24, 270, 104), n("thylakoïde", 56, 262, 158, 176), n("stroma", 210, 330, 214, 246),
    n("stromalamel", 470, 280, 318, 209), n("DNA", 350, 330, 334, 240), n("zetmeelkorrel", 74, 310, 174, 231)]),
  celmembraan: fig("Celmembraan", 4, 390, memb, [n("hydrofiele kop", 72, 86, 51, 134), n("hydrofobe staart", 74, 330, 72, 215), n("kanaaleiwit", 160, 22, 150, 132), n("suikerketen", 450, 40, 372, 62), n("cholesterol", 262, 330, 262, 184),
    n("integraal eiwit", 330, 360, 347, 236), n("perifeer eiwit", 460, 336, 436, 292), n("fosfolipide", 474, 92, 471, 126)]),
  groeicurve: fig("Groeicurve van bacteriën", 1, 310, groei, [n("lagfase", 106, 226), n("exponentiële|fase", 126, 120, 204, 152), n("stationaire|fase", 314, 112), n("afstervings-|fase", 458, 84, 444, 142)]),
  celcyclus: fig("Celcyclus", 5, 370, cyclus, [n("G₁-fase", 440, 90, 366, 146), n("S-fase", 236, 344, 246, 298), n("G₂-fase", 70, 184, 158, 170), n("mitose", 110, 70, 212, 98), n("cytokinese", 220, 26, 258, 76), n("G₀-fase", 480, 240, 480, 214)])
};
