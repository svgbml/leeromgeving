import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, t, gen, blok, promotor, terminator, enzym, streng, klodder, stip } from "../figuren/stijl.js";
import { fig, n, tx } from "./basis.js";

const S = (x1, x2, y, k, d = 8) => lijn(`M${x1} ${y}H${x2}`, k, d), OUD = "#24568f", NIEUW = "#d0643c", RNA = K.rood;
const sport = (x1, x2, y1, y2) => lijn(Array.from({ length: Math.floor((x2 - x1) / 12) }, (_, i) => `M${x1 + 6 + i * 12} ${y1}V${y2}`).join(""), "#b9c6d2", 3);
const vork = sport(40, 340, 120, 142) + sport(50, 150, 270, 292) + sport(166, 270, 270, 292) + sport(306, 356, 270, 292) + sport(452, 590, 196, 216)
  + lijn("M36 120H380L446 196H592", OUD, 8) + lijn("M36 292H380L446 216H592", OUD, 8) + S(40, 344, 142, NIEUW) + S(50, 150, 270, NIEUW) + S(166, 270, 270, NIEUW) + S(306, 356, 270, NIEUW) + S(130, 150, 270, RNA, 9) + S(250, 270, 270, RNA, 9) + S(336, 356, 270, RNA, 9)
  + g(350, 132, pad("M-26-24q26-14 52 0t0 46-52 0 0-46z", vol("groen"), rand("groen"))) + g(300, 281, pad("M-24-22q24-14 48 0t0 44-48 0 0-44z", vol("groen"), rand("groen"))) + g(440, 206, pad("M-30-30L26-14V14L-30 30q-12-30 0-60z", vol("paars"), rand("paars")))
  + ov(378, 262, 15, 12, "geel") + [[396, 274], [410, 257]].map(([x, y]) => bol(x, y, 8, "teal")).join("") + ov(158, 276, 15, 17, "roze") + pad("M536 178q20-12 40 0v56q-20 12-40 0z", vol("blauw"), rand("blauw")).replace(/fill="url[^"]*"/, 'fill="#cfe2f8" fill-opacity=".85"')
  + tx(22, 126, "3'") + tx(22, 148, "5'") + tx(22, 276, "3'") + tx(22, 298, "5'") + pijl(462, 240, 520, 240, K.zacht, 3);

const G = 92, genb = lijn(`M10 ${G}H530`, OUD, 7) + blok(30, G, 66, "", "geel", { h: 34 }) + promotor(116, G - 8) + blok(130, G, 86, "", "groen", { h: 34 }) + blok(276, G, 64, "", "groen", { h: 34 }) + blok(400, G, 100, "", "groen", { h: 34 })
  + pijl(270, 138, 270, 196, K.zacht, 4) + tx(284, 162, "transcriptie en processing", { anker: "l" }) + tx(4, 58, "DNA", { anker: "l", vet: true }) + tx(4, 222, "mRNA", { anker: "l", vet: true })
  + S(60, 480, 250, RNA, 7) + bol(60, 250, 13, "paars") + vak(150, 236, 212, 28, "groen", 4) + lijn("M438 250H524", "#8a2521", 9, 'stroke-dasharray="7 4"') + lijn("M150 230V270M362 230V270", K.inkt, 3);

const trna = lijn("M258 76V150Q258 168 240 168H190M190 200H236Q256 200 256 220V282M284 282V220Q284 204 300 200H350M350 168H300Q282 168 282 150V46", "#8a2521", 10) + lijn("M258 76V150Q258 168 240 168H190M190 200H236Q256 200 256 220V282M284 282V220Q284 204 300 200H350M350 168H300Q282 168 282 150V46", "#ec8a84", 5)
  + lijn("M190 168A27 27 0 1 0 190 200M350 168A27 27 0 1 1 350 200M256 282A28 28 0 1 0 284 282", "#8a2521", 10) + lijn("M190 168A27 27 0 1 0 190 200M350 168A27 27 0 1 1 350 200M256 282A28 28 0 1 0 284 282", "#ec8a84", 5)
  + lijn([88, 102, 116, 130, 144].map(y => `M262 ${y}H278`).join("") + [204, 218, 224].map(x => `M${x} 173V195`).join("") + [316, 328, 340].map(x => `M${x} 173V195`).join("") + [226, 242, 258, 274].map(y => `M261 ${y}H279`).join(""), "#7a8794", 3)
  + bol(300, 26, 18, "groen") + [254, 270, 286].map(x => bol(x, 330 + (x === 270 ? 4 : 0), 8, "geel")).join("");

const kort = (x, y, k) => g(x, y, pad("M-15-46h30v34q10 4 10 14t-10 12v32h-30v-32q-10-2-10-12t10-14z", vol(k), rand(k), 1.8));
const ribo = pad("M96 214q176 40 348 0q20 62-174 66t-174-66z", vol("blauw"), rand("blauw"), 2.5) + pad("M84 200q-14-150 186-156t186 156q-186 26-372 0z", "#dceafa", rand("blauw"), 2.5)
  + [180, 270, 360].map(x => `<rect x="${x - 32}" y="106" width="64" height="106" rx="8" fill="#fff" fill-opacity=".7" stroke="#24568f" stroke-width="1.5" stroke-dasharray="4 4"/>`).join("") + kort(180, 160, "grijs") + kort(270, 160, "oranje") + kort(360, 160, "oranje")
  + S(20, 520, 218, RNA, 9) + lijn(Array.from({ length: 26 }, (_, i) => `M${39 + i * 18} 222v11`).join(""), RNA, 3) + lijn("M270 114L262 84L232 66L206 44L176 30L146 32", "#7a8794", 3) + [[270, 108], [262, 84], [234, 66], [206, 46], [176, 30], [146, 32]].map(([x, y], i) => bol(x, y, 10, ["geel", "groen", "roze", "paars", "teal", "geel"][i])).join("") + bol(360, 108, 10, "groen")
  + tx(14, 246, "5'") + tx(524, 246, "3'") + pijl(300, 304, 380, 304, K.zacht, 3) + tx(290, 309, "leesrichting", { anker: "r" });

const arm = (x, r) => `<path d="M${x} 60q${22 * r} 0 ${22 * r} 26v50q0 20 ${-16 * r} 34q${20 * r} 16 ${20 * r} 38v96q0 26 ${-24 * r} 26t${-20 * r}-26v-84q0-28 ${8 * r}-50q${-10 * r}-22 ${-10 * r}-40v-44q0-26 ${20 * r}-26z" fill="${vol(r > 0 ? "blauw" : "teal")}" stroke="${rand(r > 0 ? "blauw" : "teal")}" stroke-width="2.5"/>`;
const chrom = arm(246, -1) + arm(294, 1) + ov(270, 170, 26, 13, "oranje") + [[246, 72], [294, 72], [240, 318], [300, 318]].map(([x, y]) => ov(x, y, 13, 9, "geel")).join("") + lijn("M352 62H362V160H352M352 182H362V328H352", K.zacht, 2.4) + lijn("M224 346v8h92v-8", K.zacht, 2.4);

const L = 200, lac = lijn(`M10 ${L}H590`, OUD, 7) + blok(24, L, 34, "", "geel", { h: 34 }) + gen(64, L, 76, "", "paars", { h: 34 }) + blok(176, L, 46, "", "geel", { h: 34 }) + blok(226, L, 46, "", "rood", { h: 34 }) + gen(284, L, 104, "", "groen", { h: 34 }) + gen(394, L, 82, "", "groen", { h: 34 }) + gen(482, L, 82, "", "groen", { h: 34 })
  + pijl(100, 176, 100, 136, K.zacht, 3) + klodder(100, 106, .8, "rood") + pijl(132, 108, 214, 156, K.zacht, 3, .12) + klodder(249, 172, .8, "rood") + g(182, 166, pad("M-34 2c-4-26 18-36 36-32 20-6 34 8 30 30-10 12-60 14-66 2z", vol("blauw"), rand("blauw")), .75) + pad("M330 104l12 7v14l-12 7-12-7v-14z", vol("geel"), rand("geel")) + pijl(314, 122, 278, 152, K.zacht, 3);

const piek = (x, h, w = 9) => `M${x - w * 2.2} 250C${x - w} 250 ${x - w * .5} ${250 - h} ${x} ${250 - h}S${x + w} 250 ${x + w * 2.2} 250`;
const epg = lijn("M60 40V250H524", K.inkt, 2.5) + [[150, 14], [185, 130], [255, 118], [430, 196], [395, 18], [220, 12]].map(([x, h]) => pad(piek(x, h), "#cfe2f8", K.blauw, 2.5)).join("") + [[185, "14"], [255, "16"], [430, "9"]].map(([x, s]) => vak(x - 16, 260, 32, 22, "wit", 3) + tx(x, 277, s, { vet: true })).join("")
  + lijn("M136 292v6h144v-6", K.zacht, 2);

export default {
  replicatievork: fig("Replicatievork", 3, 400, vork, [n("leidende streng", 130, 70, 170, 138), n("DNA-polymerase", 340, 54, 350, 112), n("helicase", 470, 110, 438, 186), n("topo-isomerase", 520, 300, 556, 226), n("DNA-ligase", 70, 344, 156, 288), n("Okazaki=|fragment", 220, 350, 206, 274), n("RNA-primer", 340, 356, 346, 274), n("SSB-eiwitten", 500, 336, 402, 276), n("primase", 452, 370, 380, 270)], { b: 600 }),
  "eukaryoot-gen": fig("Eukaryoot gen en mRNA", 6, 340, genb, [n("promotor", 62, 26, 62, 78), n("transcriptiestart", 200, 26, 122, 70), n("exon", 172, 140, 172, 104), n("intron", 372, 26, 372, 90), n("5'-cap", 44, 316, 58, 260), n("startcodon", 150, 316, 150, 272), n("stopcodon", 374, 316, 362, 272), n("poly(A)=|staart", 484, 312, 480, 256), n("coderend|gebied", 250, 314, 250, 262)]),
  trna: fig("tRNA", 8, 380, trna, [n("aminozuur", 430, 26, 316, 26), n("3'-uiteinde", 420, 74, 286, 58), n("5'-uiteinde", 120, 60, 256, 80), n("acceptorstam", 110, 116, 256, 118), n("D-lus", 70, 226, 148, 196), n("TΨC-lus", 470, 226, 392, 196), n("anticodon", 420, 330, 292, 330)]),
  ribosoom: fig("Ribosoom tijdens translatie", 8, 326, ribo, [n("polypeptide", 66, 66, 140, 38), n("grote|subeenheid", 474, 60, 420, 90), n("E-plaats", 60, 120, 152, 134), n("P-plaats", 340, 22, 296, 116), n("A-plaats", 486, 140, 390, 150), n("tRNA", 50, 170, 262, 168), n("kleine|subeenheid", 480, 292, 400, 250), n("mRNA", 60, 290, 66, 228)]),
  chromosoom: fig("Chromosoom in metafase", 11, 390, chrom, [n("telomeer", 90, 60, 236, 72), n("centromeer", 90, 170, 248, 170), n("korte arm (p)", 450, 110, 364, 110), n("lange arm (q)", 450, 254, 364, 254), n("zusterchromatiden", 270, 372)]),
  "lac-operon": fig("Lac-operon", 7, 330, lac, [n("lacI", 100, 254, 100, 206), n("repressor", 110, 60, 100, 94), n("RNA-polymerase", 200, 100, 184, 148), n("promotor", 180, 290, 198, 210), n("operator", 270, 254, 250, 210), n("lacZ", 340, 254, 334, 206), n("lacY", 440, 254, 432, 206), n("lacA", 526, 254, 520, 206), n("allolactose", 420, 90, 340, 114)], { b: 600 }),
  "str-profiel": fig("STR-profiel lezen", 10, 350, epg, [n("signaal (RFU)", 66, 20), n("fragmentlengte (bp)", 440, 336), n("stutterpiek", 124, 180, 149, 238), n("heterozygoot", 208, 316), n("homozygoot", 330, 80, 424, 80), n("allelnummer", 342, 271, 274, 271)])
};
