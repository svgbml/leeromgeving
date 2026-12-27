import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, t, stip, membraan, petri } from "../figuren/stijl.js";
import { fig, n, tx } from "./basis.js";

const E = "M-62 0Q-66-46-30-50L-14-20H14L30-50Q66-46 62 0Q58 50 0 50T-62 0z", sub = "M-14-20L-28-46H28L14-20z";
const enz = (x, y) => g(x, y, pad(E, vol("paars"), rand("paars"), 2.5)), S = (x, y) => g(x, y, pad(sub, vol("geel"), rand("geel"), 2.5));
const enzymen = enz(88, 200) + S(88, 126) + enz(270, 200) + S(270, 200) + enz(452, 200) + g(436, 118, pad("M-14-14H12L6 12H-6z", vol("oranje"), rand("oranje"), 2.5), 1, -18) + g(476, 118, pad("M-12-14H14L6 12H-6z", vol("groen"), rand("groen"), 2.5), 1, 18) + pijl(158, 200, 200, 200, K.zacht, 4) + pijl(340, 200, 382, 200, K.zacht, 4);

const MM = x => 250 - 190 * x / (x + 70);
const punten = Array.from({ length: 44 }, (_, i) => `${i ? "L" : "M"}${70 + i * 10} ${MM(i * 10).toFixed(1)}`).join("");
const mm = lijn("M70 24V250H524", K.inkt, 2.5) + lijn("M70 60H510", K.rood, 2.5, stip) + lijn("M70 155H140V250", K.groen, 2.5, stip) + lijn(punten, K.blauw, 5) + bol(140, 155, 6, "groen");
const lb = lijn("M40 260H524M210 24V270", K.inkt, 2.5) + lijn("M90 260L210 198", K.blauw, 4, 'stroke-dasharray="8 6"') + lijn("M210 198L480 58", K.blauw, 5) + bol(90, 260, 7, "groen") + bol(210, 198, 7, "rood") + lijn("M320 141H400V100", K.zacht, 2.5, stip);

const M = 170, cx = (x, k, b, h, y = M) => g(x, y, pad(`M${-b} ${-h}q${b}-16 ${2 * b} 0q10 ${h} 0 ${2 * h}q${-b} 16 ${-2 * b} 0q-10 ${-h} 0 ${-2 * h}z`, vol(k), rand(k), 2.2));
const h = (x, op) => pijl(x, op ? 214 : 96, x, op ? 96 : 236, K.rood, 3) + tx(x + 4, op ? 88 : 256, "H⁺", { vet: true, k: K.rood });
const etc = membraan(6, M, 588, [[42, 104], [190, 222], [262, 322], [398, 456], [506, 566]]) + cx(80, "blauw", 28, 40) + cx(170, "groen", 22, 20, 194) + bol(212, 168, 13, "geel") + cx(298, "paars", 28, 40) + bol(366, 134, 13, "oranje") + cx(432, "roze", 26, 40) + cx(542, "teal", 16, 32) + bol(542, 236, 28, "teal") + lijn("M542 200v16", rand("teal"), 9)
  + [80, 298, 432].map(x => h(x + 10, true)).join("") + h(560, false).replace(/<text.*?<\/text>/, "") + tx(580, 104, "H⁺", { vet: true, k: K.rood }) + tx(38, 246, "NADH", { vet: true }) + tx(142, 250, "FADH₂", { vet: true }) + tx(474, 250, "O₂ → H₂O", { vet: true });

const kol = pad("M232 40H308V270L278 296H262L232 270z", "#f4f9fc", "#5b7a94", 3) + `<rect x="234" y="62" width="72" height="42" fill="#cfe2f8"/><rect x="234" y="104" width="72" height="160" fill="#efe3c4"/>` + Array.from({ length: 60 }, (_, i) => `<circle cx="${242 + (i % 6) * 11.4}" cy="${110 + Math.floor(i / 6) * 16}" r="5" fill="#fffaf0" stroke="#c9a96a"/>`).join("")
  + `<rect x="234" y="136" width="72" height="12" fill="${K.rood}" opacity=".6"/><rect x="234" y="200" width="72" height="14" fill="${K.blauw}" opacity=".6"/>` + pad("M234 264H306V270L278 294H262L234 270z", "#d3dce4", "#5b7a94", 1.5) + lijn("M270 296V318", "#5b7a94", 6) + lijn("M256 306H284", K.rood, 7) + [190, 230, 270, 310].map((x, i) => pad(`M${x - 11} 334v36a11 11 0 0 0 22 0v-36z`, "#f4f9fc", "#5b7a94", 2) + (i < 2 ? `<path d="M${x - 9} 352v18a9 9 0 0 0 18 0v-18z" fill="#9fc7ee"/>` : "")).join("");

const schijf = (x, y, z) => (z ? `<circle cx="${x}" cy="${y}" r="${z}" fill="#fbf4d8"/>` : "") + `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="#5b6b7a" stroke-width="2"/>`;
const plaat = `<circle cx="270" cy="180" r="152" fill="#e8eef3" stroke="#7d8f9f" stroke-width="4"/><circle cx="270" cy="180" r="140" fill="#d9c98c"/>` + Array.from({ length: 150 }, (_, i) => { const a = i * 2.4, q = Math.sqrt(i / 150) * 134; return `<circle cx="${(270 + q * Math.cos(a)).toFixed(1)}" cy="${(180 + q * Math.sin(a)).toFixed(1)}" r="2" fill="#b8a45e"/>`; }).join("")
  + schijf(212, 118, 44) + schijf(334, 122, 26) + schijf(214, 244, 0) + schijf(332, 240, 50) + lijn("M282 240H382", K.rood, 2.5) + lijn("M282 233v14M382 233v14", K.rood, 2.5);

export default {
  kolomchromatografie: fig("Kolomchromatografie", 2, 392, kol, [n("eluens", 430, 76, 296, 80), n("stationaire fase", 456, 174, 298, 174), n("minst gebonden|eiwit", 80, 226, 238, 208), n("sterkst gebonden|eiwit", 82, 126, 238, 142), n("kraan", 420, 306, 288, 306), n("fractie", 90, 350, 182, 358)]),
  enzym: fig("Enzym en substraat", 4, 330, enzymen, [n("substraat", 88, 40, 88, 84), n("actief centrum", 80, 300, 88, 184), n("enzym-substraat-|complex", 270, 90, 270, 146), n("producten", 456, 60), n("enzym", 370, 296, 296, 236)]),
  "michaelis-menten": fig("Michaelis-Menten-curve", 4, 300, mm, [n("Vmax", 34, 60), n("½Vmax", 36, 155), n("Km", 140, 272), n("substraatconcentratie", 420, 278), n("reactiesnelheid", 78, 12)]),
  "lineweaver-burk": fig("Lineweaver-Burk-grafiek", 4, 310, lb, [n("−1/Km", 90, 288), n("1/Vmax", 150, 176, 202, 194), n("1/[S]", 490, 284), n("1/v", 210, 12), n("helling = Km/Vmax", 440, 180, 394, 141)]),
  ademhalingsketen: fig("Elektronentransportketen", 5, 330, etc, [n("complex I", 78, 292, 78, 204), n("complex II", 182, 292, 178, 208), n("ubichinon", 210, 60, 212, 156), n("complex III", 296, 292, 296, 206), n("cytochroom c", 366, 60, 366, 122), n("complex IV", 410, 292, 424, 206), n("ATP-synthase", 536, 292, 540, 262), n("intermembraanruimte", 100, 20), n("matrix", 40, 318)], { b: 600 }),
  antibiogram: fig("Antibiogram (diskdiffusie)", 7, 360, plaat, [n("antibioticum-|schijfje", 64, 60, 204, 112), n("remzone", 476, 60, 344, 104), n("resistent", 60, 280, 204, 248), n("bacterielaag", 476, 160, 392, 168), n("zonediameter", 474, 290, 376, 242), n("agarplaat", 66, 340, 156, 268)])
};
