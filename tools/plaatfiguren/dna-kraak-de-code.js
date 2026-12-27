import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, t, stip } from "../figuren/stijl.js";
import { fig, n, tx } from "./basis.js";

const band = (x, y, b, k = "#ffd9a0") => `<rect x="${x - b / 2}" y="${y}" width="${b}" height="6" rx="3" fill="${k}"/>`;
const gel = `<rect x="120" y="40" width="300" height="300" rx="8" fill="#d6eaf8" stroke="#7d8f9f" stroke-width="3"/><rect x="164" y="70" width="212" height="240" rx="5" fill="#22304a"/>` + [0, 1, 2, 3].map(i => `<rect x="${178 + i * 50}" y="80" width="34" height="9" rx="2" fill="#0a1220" stroke="#8aa3c4" stroke-width="1.2"/>`).join("")
  + [108, 128, 146, 166, 190, 218, 252, 286].map((y, i) => band(195, y, 30, i === 3 ? "#fff" : "#ffd9a0")).join("") + band(245, 132, 30) + band(295, 210, 30) + band(345, 132, 30) + band(345, 276, 30)
  + lijn("M136 56H404", "#1f2d3a", 5) + lijn("M136 324H404", K.rood, 5) + pijl(394, 110, 394, 280, "#24568f", 4);

const sig = "M70 256C190 256 214 252 250 214C286 170 300 100 350 74C380 62 430 60 510 60";
const qpcr = lijn("M60 30V270H524", K.inkt, 2.5) + lijn("M60 214H514", K.rood, 2.5, stip) + lijn(sig, K.blauw, 5) + lijn("M250 214V270", K.groen, 2.5, stip) + bol(250, 214, 6, "groen");

const piekjes = (x, y, l, b = 22) => l.map((k, i) => lijn(`M${x + i * b - 14} ${y}Q${x + i * b - 5} ${y} ${x + i * b} ${y - 40 - (i * 7) % 12}T${x + i * b + 14} ${y}`, { A: K.groen, C: K.blauw, G: K.inkt, T: K.rood }[k], 3) + tx(x + i * b, y + 18, k, { vet: true, k: { A: K.groen, C: K.blauw, G: K.inkt, T: K.rood }[k] })).join("");
const sanger = lijn("M60 60H300Q330 60 330 90V210", "#5b7a94", 22) + lijn("M60 60H300Q330 60 330 90V210", "#eef6fc", 16) + [[92, 90, "groen"], [150, 74, "rood"], [204, 62, "blauw"], [254, 52, "grijs"], [330, 0, "groen"]].slice(0, 4).map(([x, b, k]) => lijn(`M${x - b / 4} 60H${x + b / 4}`, "#8a99a8", 5) + bol(x + b / 4 + 5, 60, 6, k)).join("")
  + lijn("M330 118v8", "#8a99a8", 5) + bol(330, 150, 7, "rood") + vak(140, 134, 70, 32, "grijs", 5) + lijn("M210 150H324", "#5bd08a", 4) + pijl(340, 152, 402, 170, K.rood, 3) + vak(404, 154, 56, 40, "teal", 6) + pijl(432, 198, 432, 234, K.zacht, 3) + piekjes(300, 300, [..."GATTACAGCA"]) + lijn("M282 300H516", K.lijn, 1.5) + pijl(70, 92, 170, 92, K.zacht, 3);

const boom = `<rect x="262" y="24" width="206" height="138" rx="12" fill="#e3f3e2" stroke="${K.groen}" stroke-width="2" stroke-dasharray="6 5"/>` + lijn("M20 188H70M70 110V270M70 270H390M70 110H180M180 90V210M180 210H390M180 90H290M290 50V130M290 50H390M290 130H390", K.inkt, 4) + [[180, 110], [290, 90]].map(([x, y]) => bol(x, y, 8, "blauw")).join("") + bol(70, 188, 9, "rood") + [["soort A", 50], ["soort B", 130], ["soort C", 210], ["soort D", 270]].map(([s, y]) => bol(390, y, 5, "groen") + tx(402, y + 5, s, { anker: "l" })).join("");

export default {
  gelelektroforese: fig("Agarosegel-elektroforese (bovenaanzicht)", 2, 372, gel, [n("kathode (−)", 270, 18, 270, 54), n("anode (+)", 270, 358, 270, 327), n("slot", 480, 84, 364, 84), n("DNA-marker", 56, 190, 184, 192), n("loopbuffer", 60, 300, 142, 290), n("agarosegel", 480, 236, 372, 236), n("langste|fragmenten", 58, 112, 234, 134), n("kortste|fragment", 480, 296, 358, 279), n("looprichting", 484, 170, 398, 170)]),
  "qpcr-curve": fig("Amplificatiecurve van qPCR", 8, 316, qpcr, [n("fluorescentie", 66, 14), n("aantal cycli", 460, 292), n("Cq-waarde", 250, 292), n("drempelwaarde", 440, 190), n("basislijn", 130, 236), n("exponentiële|fase", 170, 160, 262, 196), n("lineaire|fase", 220, 80, 312, 122), n("plateaufase", 450, 36)]),
  sequencer: fig("Capillaire sequencer (Sanger)", 6, 336, sanger, [n("capillair", 240, 22, 262, 50), n("gelabeld fragment", 90, 22, 118, 54), n("laser", 100, 184, 150, 160), n("detector", 494, 128, 446, 164), n("chromatogram", 200, 270, 292, 280)]),
  "fylogenetische-boom": fig("Fylogenetische boom", 13, 326, boom, [n("wortel", 32, 230, 68, 194), n("knoop", 130, 60, 176, 104), n("tak", 240, 180, 240, 206), n("clade", 220, 24, 264, 36), n("blad (taxon)", 480, 306, 392, 274), n("buitengroep", 220, 306, 240, 272)])
};
