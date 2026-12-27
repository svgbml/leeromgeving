import { K, rand, vol, vlakv, lijn, pad, bol, ov, vak, g, pijl, t, schaduw } from "../figuren/stijl.js";
import { fig, n, li, re, tx } from "./basis.js";

const atoom = (x, y, s, k, r = 19) => bol(x, y, r, k) + t(x, y + 6, s, { m: 17, vet: true });
const amino = lijn("M130 190H270H400M270 190V100M270 190V290M400 190L452 130M407 197L455 246M399 205L447 254", K.inkt, 4)
  + atoom(130, 190, "H₃N⁺", "blauw", 32) + atoom(270, 190, "C", "grijs", 24) + atoom(270, 96, "H", "wit") + pad("M222 268h96v52h-96z", vlakv("groen"), rand("groen")) + t(270, 302, "R", { m: 22, vet: true })
  + atoom(400, 190, "C", "grijs", 24) + atoom(456, 126, "O⁻", "rood", 22) + atoom(456, 254, "O", "rood", 22);

const nucleo = lijn("M112 130H190L236 170M360 206V160M236 270V318M236 170L300 140L360 206L330 270H236L236 170", K.inkt, 4) + pad("M236 172L298 138L360 204L330 270H238z", vol("geel"), rand("geel"), 3)
  + bol(112, 130, 40, "oranje") + t(112, 137, "P", { m: 24, vet: true }) + pad("M338 62h44l24 45-24 45h-44l-24-45z", vlakv("groen"), rand("groen"), 2.5) + lijn("M360 152V204", K.inkt, 4) + bol(298, 138, 14, "rood") + t(298, 143, "O", { m: 15, vet: true })
  + [[214, 118, "5'"], [222, 188, "4'"], [250, 292, "3'"], [340, 292, "2'"], [380, 214, "1'"]].map(([x, y, s]) => tx(x, y, s, { vet: true })).join("") + t(236, 338, "OH", { m: 17, vet: true });

const zigzag = (x, y, k, s = 9) => Array.from({ length: k }, (_, i) => `${i ? "L" : "M"}${x + (i % 2 ? s : -s)} ${y + i * 13}`).join("");
const fosfo = pad("M222 26h96v34h-96z", vlakv("blauw"), rand("blauw"), 2) + lijn("M270 60V72M270 106V118", K.inkt, 4) + bol(270, 89, 18, "oranje") + t(270, 95, "P", { m: 17, vet: true }) + pad("M214 118h112v34h-112z", vlakv("geel"), rand("geel"), 2)
  + lijn("M236 152V166M304 152V166", K.inkt, 4) + lijn(zigzag(236, 166, 17), "#8a6a00", 5) + lijn("M313 166L295 179L313 192L295 205L313 218L295 231L313 244L313 262L332 266L331 285L350 289L349 308L368 312L367 331L386 335", "#8a6a00", 5) + lijn("M306 246V262", "#8a6a00", 3.5)
  + lijn("M196 30H188V152H196M196 164H188V378H196", K.zacht, 2.2);

const titr = lijn("M110 360H330M140 360V30", "#7d8f9f", 9) + lijn("M140 110H252", "#7d8f9f", 7) + vak(236, 98, 40, 24, "grijs", 5) + `<rect x="248" y="34" width="18" height="176" fill="#f4f9fc" stroke="#7d8f9f" stroke-width="2"/><rect x="249" y="84" width="16" height="126" fill="#9fc7ee"/>`
  + lijn(Array.from({ length: 9 }, (_, i) => `M248 ${50 + i * 17}h${i % 2 ? 5 : 9}`).join(""), "#4a5a69", 1.4) + lijn("M257 210V244", "#7d8f9f", 6) + lijn("M242 220H274", K.rood, 8) + pad("M257 250q5 8 0 11q-5-3 0-11z", "#7fb0e6", K.blauw, 1)
  + vak(192, 336, 130, 24, "grijs", 5) + pad("M244 268h26v18l34 48h-94l34-48z", "#f4f9fc", "#7d8f9f", 2.4) + pad("M231 304h52l21 30h-94z", "#f7c6d8", "#d25a8a", 1.5) + `<rect x="240" y="324" width="34" height="8" rx="4" fill="#fff" stroke="#5b6b7a" stroke-width="2"/>`;

const straal = (x1, x2, k, d) => lijn(`M${x1} 140H${x2}`, k, d);
const spectro = straal(74, 150, "#f7cd62", 16) + straal(190, 262, "#7fb0e6", 10) + straal(262, 330, "#7fb0e6", 10) + straal(368, 440, "#7fb0e6", 4) + bol(56, 140, 24, "geel") + lijn("M56 104v-12M56 176v12M24 140h-10M34 116l-8-8M34 164l-8 8", K.geel, 4)
  + pad("M150 184L170 96L190 184z", vlakv("paars"), rand("paars"), 2) + `<rect x="248" y="84" width="10" height="46" fill="#4a5a69"/><rect x="248" y="150" width="10" height="46" fill="#4a5a69"/>` + `<rect x="330" y="84" width="38" height="106" rx="3" fill="#eef6fc" stroke="#7d8f9f" stroke-width="3"/><rect x="332" y="104" width="34" height="84" fill="#9fc7ee"/>`
  + straal(330, 368, "#5b93d0", 6) + vak(440, 104, 44, 72, "teal", 6) + tx(300, 128, "I₀", { vet: true }) + tx(404, 128, "I", { vet: true });

// Laboratoriumglaswerk.
const glas = (d, i = "") => pad(d, "#f4f9fc", "#5b7a94", 2.5) + i, blauw = d => pad(d, "#9fc7ee", "none", 0);
const maat = (x, ys, b = 10) => lijn(ys.map(y => `M${x} ${y}h${b}`).join(""), "#4a5a69", 1.6);
const glaswerk = g(80, 0, blauw("M-30 92h60v36h-60z") + pad("M-32 50h64M-32 50v80h64v-80", "none", "#5b7a94", 2.5) + maat(-32, [70, 84, 98, 112]))
  + g(216, 0, blauw("M-20 92h40l18 36h-76z") + pad("M-12 40v36l-28 54h80l-28-54v-36M-16 40h32", "none", "#5b7a94", 2.5)) + g(350, 0, blauw("M-34 104a34 30 0 0 0 68 0q-2-10-10-18h-48q-8 8-10 18z") + pad("M-7 30v46a34 30 0 1 0 14 0v-46M-10 30h20", "none", "#5b7a94", 2.5) + lijn("M-10 54h20", K.rood, 2.5))
  + g(474, 0, blauw("M-13 70h26v56h-26z") + pad("M-14 34h28M-14 34v94h28v-94M-28 132h56", "none", "#5b7a94", 2.5) + maat(-14, [50, 64, 78, 92, 106]))
  + g(80, 180, blauw("M-9 40h18v44a9 9 0 0 1-18 0z") + pad("M-10 14v70a10 10 0 0 0 20 0v-70M-14 14h28", "none", "#5b7a94", 2.5)) + g(216, 180, pad("M-36 18h72l-30 44v38h-12v-38z", "#f4f9fc", "#5b7a94", 2.5))
  + g(350, 180, blauw("M-32 64a32 32 0 0 0 64 0z") + pad("M-9 10v26a34 34 0 1 0 18 0v-26M-13 10h26", "none", "#5b7a94", 2.5)) + g(474, 180, pad("M-4 4v34q-12 4-12 14t12 14v26l4 10 4-10v-26q12-4 12-14t-12-14v-34z", "#f4f9fc", "#5b7a94", 2.5) + lijn("M-6 18h12", K.rood, 2.5));

// GHS-pictogrammen, zelf getekend naar de vorm uit de CLP-verordening.
const ruit = (x, y, i) => g(x, y, `<path d="M0-56L56 0L0 56L-56 0z" fill="#fff" stroke="#d3222a" stroke-width="7" stroke-linejoin="round"/>` + i), Z = "#111";
const v = d => `<path d="${d}" fill="${Z}"/>`, s = (d, w = 3) => lijn(d, Z, w);
const vlam = "M-3 24C-20 18-20 2-10-8C-9-2-6 0-4 0C-8-14 0-24 8-32C6-20 20-10 19 6C19 16 12 22 4 24C10 14 4 8 2 2C0 10-8 14-3 24z";
const ghs = [["explosief", v("M-10 2a12 12 0 1 0 0.1 0zM-4-4l-6-14 12 8 2-20 8 18 14-14-4 18 16 0-14 10 10 12-16-4-4 12-8-12z") + s("M-22 32h44", 3)], ["ontvlambaar", v(vlam) + s("M-18 30h36", 4)], ["oxiderend", g(0, -6, v(vlam), .8) + `<circle cx="0" cy="18" r="12" fill="#fff" stroke="${Z}" stroke-width="5"/>` + s("M-18 36h36", 4)],
  ["gas onder druk", g(0, 0, `<rect x="-32" y="-9" width="50" height="18" rx="8" fill="${Z}"/><rect x="16" y="-5" width="10" height="10" fill="${Z}"/><rect x="25" y="-8" width="6" height="16" fill="${Z}"/>`, 1, -20)], ["corrosief", s("M-30-26l20 8M8-26l20 8", 6) + v("M-12-12l4 8h-7zM-6 0l3 7h-6zM26-12l4 8h-7zM22 0l3 7h-6z") + v("M-34 12h12q4 8 8 0h14v8h-34z") + v("M4 14q14-8 28 0l-4 6q-10 2-14 0z") + s("M-34 26H32", 3)],
  ["acuut giftig", v("M0-32c-15 0-20 9-20 18 0 7 4 10 7 12v8h26v-8c3-2 7-5 7-12 0-9-5-18-20-18z") + `<circle cx="-8" cy="-13" r="5" fill="#fff"/><circle cx="8" cy="-13" r="5" fill="#fff"/><path d="M0-7l-3 6h6z" fill="#fff"/><path d="M-5 1v5M0 1v5M5 1v5" stroke="#fff" stroke-width="1.6"/>` + s("M-24 12L24 30M24 12L-24 30", 6)],
  ["schadelijk,|irriterend", v("M-6-34h12l-3 42h-6z") + `<circle cy="20" r="7" fill="${Z}"/>`], ["gezondheids-|gevaar", v("M0-38a9 10 0 1 0 .1 0zM-20 28v-24q0-16 14-18h12q14 2 14 18v24z") + `<path d="M0-8l4 9 9-5-5 9 10 4-10 4 5 9-9-4-4 9-4-9-9 4 5-9-10-4 10-4-5-9 9 5z" fill="#fff"/>`],
  ["gevaar voor|het milieu", s("M-8 20V-14M-8-4L-22-18M-8-10L4-24M-8 4L-20-4M-8-14L-10-30", 4) + v("M-2 18q12-12 26 0l8-7v14l-8-7q-14 12-26 0z") + s("M-36 24H36", 3)]];
const ghsBeeld = ghs.map(([, i], k) => ruit(100 + (k % 3) * 170, 66 + Math.floor(k / 3) * 178, i)).join("");

export default {
  "ghs-pictogrammen": fig("Gevarenpictogrammen (GHS)", 1, 546, ghsBeeld, ghs.map(([naam], k) => n(naam, 100 + (k % 3) * 170, 148 + Math.floor(k / 3) * 178))),
  glaswerk: fig("Glaswerk in het lab", 1, 330, glaswerk, [["bekerglas", 80, 156], ["erlenmeyer", 216, 156], ["maatkolf", 350, 156], ["maatcilinder", 474, 156], ["reageerbuis", 80, 304], ["trechter", 216, 304], ["rondbodem-|kolf", 350, 304], ["volumepipet", 474, 304]].map(([s, x, y]) => n(s, x, y))),
  nucleotide: fig("Nucleotide", 3, 390, nucleo, [n("fosfaatgroep", 100, 40, 108, 96), n("desoxyribose", 440, 280, 318, 226), n("stikstofbase", 460, 40, 392, 92), n("N-glycosidische|binding", 462, 180, 361, 182), n("hydroxylgroep", 100, 332, 218, 332)]),
  spectrofotometer: fig("Spectrofotometer", 5, 270, spectro, [n("lichtbron", 60, 226, 56, 160), n("monochromator", 170, 44, 170, 104), n("spleet", 253, 230, 253, 190), n("cuvet", 349, 44, 349, 92), n("detector", 462, 226, 462, 168)]),
  titratie: fig("Titratieopstelling", 9, 390, titr, [n("buret", 400, 70, 262, 70), n("statief", 60, 60, 138, 76), n("statiefklem", 400, 124, 268, 112), n("kraan", 400, 206, 272, 220), n("erlenmeyer", 430, 276, 282, 296), n("roervlo", 420, 316, 268, 328), n("magneetroerder", 430, 358, 316, 350)]),
  aminozuur: fig("Aminozuur (bij pH 7)", 13, 390, amino, [n("aminogroep", 80, 96, 122, 164), n("carboxylgroep", 456, 330, 420, 214), n("zijketen", 90, 330, 228, 296), n("α-C-atoom", 172, 262, 254, 204), n("waterstofatoom", 400, 50, 284, 88)]),
  fosfolipide: fig("Fosfolipide", 13, 424, fosfo, [n("choline", 440, 42, 312, 44), n("fosfaatgroep", 440, 88, 284, 90), n("glycerol", 440, 134, 320, 136), n("hydrofiele kop", 76, 90, 186, 90), n("hydrofobe|staarten", 76, 272, 186, 272), n("verzadigd vetzuur", 236, 406, 236, 378), n("onverzadigd|vetzuur", 470, 376, 372, 334), n("dubbele|binding", 440, 222, 314, 254)])
};
