import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, t, stip } from "../figuren/stijl.js";
import { fig, n, li, re, tx, vat } from "./basis.js";

const BL = ["#7fb0e6", "#24568f"], RO = ["#ec8a84", "#8a2521"];
const hart = vat("M196 20V120M196 330V262", ...BL, 26) + vat("M256 176V108Q256 72 300 66H340M256 96Q250 78 214 74H160", ...BL, 24) + vat("M296 176V96Q296 28 344 28Q392 28 392 90V120", ...RO, 28) + vat("M424 128H366M424 154H366", ...RO, 14)
  + pad("M170 118Q210 84 250 118Q300 100 352 112Q392 132 384 184Q404 250 356 310Q322 346 292 354Q230 338 184 268Q148 220 156 160Q158 132 170 118z", "#e79a94", "#8a2521", 3)
  + pad("M174 128q36-22 70 0v54q-38 16-76 0q-8-34 6-54z", vol("blauw"), rand("blauw")) + pad("M302 124q38-14 66 6q10 26 2 50q-34 14-66 0z", vol("rood"), rand("rood")) + pad("M172 200q34 14 72 0q6 60 26 118q-66-26-90-80q-8-20-8-38z", vol("blauw"), rand("blauw")) + pad("M310 200q30 12 54 0q12 48-22 90q-20 24-40 30q-8-60 8-120z", vol("rood"), rand("rood"))
  + lijn("M174 188l34 14l34-14M308 188l30 14l28-14", "#fff", 7) + lijn("M174 188l34 14l34-14M308 188l30 14l28-14", "#94680a", 3.5) + vat("M196 20V124", ...BL, 22) + vat("M256 176V108Q256 72 300 66H336", ...BL, 20);

const nefron = lijn("M330 40V360", "#94680a", 30) + lijn("M330 40V360", "#f7cd62", 24)
  + vat("M160 90H184Q204 90 204 66T226 46T248 70T226 98T206 122T224 142V300Q224 330 244 330T264 300V170Q264 150 282 150T300 130T282 110T270 92T290 72H322", "#fff0c2", "#94680a", 13)
  + `<circle cx="138" cy="90" r="46" fill="#fff0c2" stroke="#94680a" stroke-width="4"/><path d="M172 83.5h16v13h-16z" fill="#fff0c2"/>` + vat("M56 72H112M56 108H112", ...RO, 9)
  + [[122, 72], [142, 66], [156, 80], [156, 100], [140, 112], [121, 106], [138, 88], [116, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${RO[1]}" stroke-width="8"/>`).join("") + [[122, 72], [142, 66], [156, 80], [156, 100], [140, 112], [121, 106], [138, 88], [116, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${RO[0]}" stroke-width="4.5"/>`).join("");

const schwann = x => `<rect x="${x}" y="142" width="62" height="34" rx="16" fill="${vlakv("geel")}" stroke="${rand("geel")}" stroke-width="2"/>`;
const neuron = lijn("M92 158L40 108M58 126L62 92M92 158L30 158M92 158L36 210M60 188L70 226M92 158L104 90M100 116L126 92M92 158L112 226", "#4b3388", 9) + lijn("M92 158L40 108M58 126L62 92M92 158L30 158M92 158L36 210M60 188L70 226M92 158L104 90M100 116L126 92M92 158L112 226", "#b39ce3", 5)
  + lijn("M100 159H440M440 159L486 118M440 159L496 159M440 159L486 204", "#4b3388", 11) + lijn("M100 159H440M440 159L486 118M440 159L496 159M440 159L486 204", "#b39ce3", 7) + [168, 240, 312, 384].map(schwann).join("") + ov(92, 158, 36, 32, "paars") + bol(92, 158, 14, "wit") + bol(94, 156, 5, "paars") + [[488, 116], [500, 159], [488, 206]].map(([x, y]) => bol(x, y, 9, "roze")).join("");

const blaas = (x, y) => bol(x, y, 15, "geel") + [[-5, -4], [5, -4], [0, 5]].map(([a, b]) => bol(x + a, y + b, 3, "rood")).join("");
const syn = pad("M226 10V56Q130 70 132 126Q134 178 190 178H350Q406 178 408 126Q410 70 314 56V10z", "#e6dcfa", "#4b3388", 3) + pad("M120 246H420Q440 300 396 340H144Q100 300 120 246z", "#cdf0f0", "#176266", 3) + blaas(220, 100) + blaas(280, 84) + blaas(328, 114) + pad("M252 178q-4-26 18-26t18 26z", vol("geel"), rand("geel")) + [[262, 198], [282, 208], [250, 216], [296, 196], [232, 204], [318, 214]].map(([x, y]) => bol(x, y, 4, "rood")).join("")
  + [200, 270, 340].map(x => pad(`M${x - 14} 232h9v14h10v-14h9v32h-28z`, vol("groen"), rand("groen"))).join("") + pad("M372 118h26v10h-26zM372 134h26v10h-26z", vlakv("blauw"), rand("blauw"), 1.5) + ov(180, 136, 22, 10, "oranje") + lijn("M166 136q4-7 8 0t8 0 8 0", "#8f3d1e", 2);

const cel = (x, y, r, vul, r2, i) => g(x, y, `<circle r="${r}" fill="${vul}" stroke="${r2}" stroke-width="2"/>` + i), PA = "#5b3a93";
const korrels = (k, r, m, kl) => Array.from({ length: k }, (_, i) => { const a = i * 2.4, q = Math.sqrt(i / k) * m; return `<circle cx="${(q * Math.cos(a)).toFixed(1)}" cy="${(q * Math.sin(a)).toFixed(1)}" r="${r}" fill="${kl}"/>`; }).join("");
const lob = p => lijn("M" + p.map(q => q.slice(0, 2).join(" ")).join("L"), PA, 5) + p.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PA}"/>`).join("");
const bloed = cel(75, 62, 28, "#e2736d", "#a63a34", `<circle r="12" fill="#f3b5b0"/>`) + g(205, 62, [[-22, -10], [4, 6], [20, -14], [-6, 24]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="6" fill="#b39ce3" stroke="${PA}" stroke-width="1.5" transform="rotate(${i * 40} ${x} ${y})"/>`).join("")) + cel(335, 62, 40, "#fbe3e6", "#c98a98", korrels(60, 1.5, 36, "#dba3b0") + lob([[-16, -12, 10], [2, -18, 9], [16, -2, 10], [4, 14, 9]])) + cel(465, 62, 40, "#fde0d0", "#c98a5a", korrels(70, 4, 36, "#e8663a") + lob([[-12, 0, 13], [14, 0, 13]]))
  + cel(140, 208, 40, "#e6dcfa", "#8a7ab0", lob([[-10, 4, 14], [12, -4, 14]]) + korrels(38, 5, 36, "#2e1a66")) + cel(270, 208, 31, "#cfe2f8", "#7f9cc0", `<circle cx="1" cy="-1" r="26" fill="${PA}"/>`) + cel(405, 208, 48, "#dde3ee", "#8a99b8", `<path d="M-30-12q14-26 40-16t22 34-22 20-6-20-22-2-12-16z" fill="${PA}"/>`);

const ap = lijn("M70 24V290H524", K.inkt, 2.5) + lijn("M70 190H510", "#b9c6d2", 2, stip) + lijn("M70 230H170C196 230 206 220 220 190L254 66C260 50 270 50 276 66L318 236C326 262 344 262 360 248C376 234 390 230 510 230", K.paars, 5) + [["+30", 60], ["−55", 195], ["−70", 235]].map(([s, y]) => tx(62, y, s, { anker: "r" })).join("") + tx(300, 316, "tijd (ms)") + tx(16, 14, "mV", { anker: "l" });

const domein = (x, y, rot, k) => g(x, y, `<rect x="-15" y="-31" width="30" height="62" rx="13" fill="${vlakv(k)}" stroke="${rand(k)}" stroke-width="2.2"/>`, 1, rot);
const anti = [-1, 1].map(s => { const X = v => 270 + s * v; return lijn(`M${X(22)} 206L${X(38)} 184`, "#24568f", 7) + domein(X(20), 250, 0, "blauw") + domein(X(20), 314, 0, "blauw") + domein(X(56), 156, s * 38, "blauw") + domein(X(96), 105, s * 38, "blauw") + domein(X(90), 182, s * 38, "groen") + domein(X(130), 131, s * 38, "groen"); }).join("")
  + lijn("M251 212H289M251 221H289", K.rood, 4) + [-1, 1].map(s => lijn(`M${270 + s * 63} 176l${s * 9} 7`, K.rood, 4)).join("") + pad("M114 62l16-12 18 10-4 18-18 10-14-10z", vol("rood"), rand("rood"))
  + g(157, 118, `<rect x="-44" y="-40" width="88" height="80" rx="14" fill="none" stroke="${K.inkt}" stroke-width="2" stroke-dasharray="6 5"/>`, 1, -38) + g(363, 143, `<rect x="-48" y="-72" width="96" height="146" rx="16" fill="none" stroke="${K.paars}" stroke-width="2.5" stroke-dasharray="6 5"/>`, 1, 38) + lijn("M228 222H218V344H228", K.zacht, 2.4);

export default {
  hart: fig("Hart (vooraanzicht)", 2, 408, hart, [li("bovenste|holle ader", 40, 188, 50), li("rechterboezem", 110, 190, 146), li("tricuspidalis-|klep", 172, 190, 194), li("rechterkamer", 244, 206, 236), li("onderste|holle ader", 330, 188, 342), n("tussenschot", 270, 392, 284, 280),
    re("aorta", 40, 388, 60), re("longslagader", 88, 326, 68), re("longader", 141, 412, 130), re("linkerboezem", 192, 346, 150), re("linkerkamer", 250, 336, 240), re("mitralisklep", 312, 342, 200)]),
  bloedcellen: fig("Bloedcellen in een uitstrijkje", 2, 286, bloed, [["erytrocyt", 75, 122], ["trombocyten", 205, 122], ["neutrofiel", 335, 122], ["eosinofiel", 465, 122], ["basofiel", 140, 272], ["lymfocyt", 270, 272], ["monocyt", 405, 272]].map(q => n(...q))),
  nefron: fig("Nefron", 3, 380, nefron, [n("glomerulus", 60, 22, 124, 68), n("kapsel van|Bowman", 70, 190, 124, 134), n("proximale tubulus", 230, 16, 228, 42), n("lis van Henle", 120, 300, 222, 280), n("distale|tubulus", 420, 110, 300, 132), n("verzamelbuis", 440, 250, 340, 250)]),
  neuron: fig("Zenuwcel", 4, 300, neuron, [n("dendriet", 56, 40, 60, 100), n("cellichaam", 170, 70, 108, 138), n("celkern", 60, 268, 90, 164), n("axon", 160, 230, 162, 163), n("myelineschede", 320, 90, 282, 146), n("knoop van|Ranvier", 330, 240, 307, 163), n("synapsknopje", 470, 260, 488, 212)]),
  synaps: fig("Chemische synaps", 4, 356, syn, [n("synaptisch|blaasje", 60, 60, 208, 94), li("mitochondrion", 160, 164, 140), re("calciumkanaal", 90, 392, 124), n("neurotransmitter", 460, 204, 322, 213), n("synaptische|spleet", 60, 212, 180, 212), n("receptor", 480, 272, 350, 256), n("postsynaptische cel", 270, 310), n("axonuiteinde", 440, 26, 312, 40)]),
  actiepotentiaal: fig("Actiepotentiaal", 4, 330, ap, [n("rustpotentiaal", 144, 260), n("drempelwaarde", 440, 170), n("depolarisatie", 160, 110, 238, 124), n("repolarisatie", 370, 110, 292, 132), n("hyperpolarisatie", 420, 272, 344, 256)]),
  antilichaam: fig("Antilichaam (IgG)", 5, 372, anti, [n("antigeen", 54, 34, 118, 66), n("zware keten", 430, 330, 300, 316), n("lichte keten", 70, 262, 174, 194), n("variabel deel", 270, 36, 198, 88), n("zwavelbrug", 440, 256, 292, 217), n("Fab-deel", 486, 204, 401, 172), n("Fc-deel", 130, 290, 214, 290), n("antigeenbindings-|plaats", 450, 26, 404, 88)])
};
