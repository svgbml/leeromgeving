// Tekeningen van de celverkenner: drie cellen met aanklikbare structuren, en zoomtekeningen.
import { esc } from "../domain/text.js";
import { structuur } from "../domain/cel.js";
import { KL, vlak, lijn, bol, kern, nucleolus, mito, chloroplast, golgi, ribosoom, blaasje, lysosoom, peroxisoom, centrosoom, ruwER, gladER, membraan, dna, pijl } from "./tekenset.js";

const DIER = "M372 38c92-10 176 26 222 98 44 70 42 168-2 236-46 72-136 112-228 108-90-2-170-44-208-116-36-70-34-166 8-232C206 70 284 46 372 38z";
const BACT = "M250 150h260a110 110 0 0 1 0 220h-260a110 110 0 0 1 0-220z";
const bactRand = d => `M250 ${150 - d}h260a${110 + d} ${110 + d} 0 0 1 0 ${220 + 2 * d}h-260a${110 + d} ${110 + d} 0 0 1 0 ${-220 - 2 * d}z`;
const verspreid = lijst => lijst.map(([x, y]) => ribosoom(x, y, 1.15)).join("");
const skelet = d => lijn(d, "#7fa58a", 3) + lijn(d, "#cfe3d5", 1);
const rand = (d, dik, kleur) => lijn(d, "transparent", 22) + lijn(d, kleur, dik);

// Per cel, van achter naar voren: [structuur, tekening, labelkant, labelhoogte, aanwijspunt].
const LAGEN = {
  dier: [
    ["cytosol", vlak(DIER, "#fdf0e4", "none"), "r", 480, [500, 432]],
    ["cytoskelet", skelet("M166 250C230 330 300 380 390 462M560 110C500 170 480 330 590 360M200 140C290 90 420 70 540 92"), "l", 72, [228, 126]],
    ["membraan", rand(DIER, 7, "#d08a3c"), "r", 50, [560, 92]],
    ["ruwer", ruwER(262, 300, 1.12, -14), "l", 330, [205, 322]],
    ["gladder", gladER(218, 212, 1.05), "l", 215, [185, 210]],
    ["kern", kern(352, 208, 1.12), "l", 105, [298, 158]],
    ["nucleolus", nucleolus(376, 196, 1), "l", 40, [370, 180]],
    ["centrosoom", centrosoom(462, 128, .95), "r", 110, [482, 122]],
    ["golgi", golgi(452, 330, 1.15, -24), "r", 330, [490, 322]],
    ["vesikel", blaasje(368, 336, 11) + blaasje(394, 356, 9) + blaasje(520, 330, 10) + blaasje(546, 306, 10), "r", 270, [556, 304]],
    ["mito", mito(548, 212, .98, 24) + mito(318, 424, .9, -12) + mito(214, 392, .72, 52), "r", 190, [588, 222]],
    ["lysosoom", lysosoom(512, 398, 1) + lysosoom(392, 450, .8), "r", 385, [530, 396]],
    ["peroxisoom", peroxisoom(436, 426, 1), "r", 440, [450, 434]],
    ["ribosoom", verspreid([[402, 92], [420, 104], [300, 82], [322, 70], [470, 254], [488, 266], [462, 276], [392, 398], [376, 412], [180, 280], [170, 262], [570, 280], [586, 290]]), "l", 272, [168, 262]]
  ],
  plant: [
    ["celwand", vlak("M150 30h460q24 0 24 24v412q0 24-24 24h-460q-24 0-24-24v-412q0-24 24-24z", "#cfe0a8", "#6f8f3a", 3), "r", 40, [628, 60]],
    ["cytosol", vlak("M158 46h444q16 0 16 16v396q0 16-16 16h-444q-16 0-16-16v-396q0-16 16-16z", "#f3f8e6", "none"), "l", 470, [180, 446]],
    ["membraan", rand("M158 46h444q16 0 16 16v396q0 16-16 16h-444q-16 0-16-16v-396q0-16 16-16z", 5, "#d08a3c"), "l", 60, [143, 90]],
    ["plasmodesmata", [[120, 200], [120, 330], [610, 250], [610, 390]].map(([x, y]) => `<rect x="${x}" y="${y}" width="30" height="13" rx="4" fill="#f3f8e6" stroke="#d08a3c" stroke-width="2"/>`).join(""), "r", 260, [636, 256]],
    ["cytoskelet", skelet("M160 180C200 130 300 90 420 84M600 330C570 420 470 462 330 458"), "l", 150, [186, 152]],
    ["vacuole", vlak("M330 150c70-20 170-16 210 28s34 150-12 188-170 40-222 10-60-88-44-138 26-76 68-88z", "#cfe4f7", "#3f7fb5", 3) + bol(420, 270, 0, "none"), "r", 222, [545, 225]],
    ["ruwer", ruwER(222, 336, .72, -72), "l", 300, [232, 340]],
    ["gladder", gladER(368, 122, .82), "l", 20, [352, 106]],
    ["kern", kern(222, 214, .74), "l", 225, [172, 220]],
    ["nucleolus", nucleolus(238, 204, .72), "l", 105, [232, 194]],
    ["golgi", golgi(470, 428, .8, -6), "r", 470, [500, 436]],
    ["vesikel", blaasje(412, 436, 9) + blaasje(538, 412, 9), "r", 425, [546, 412]],
    ["mito", mito(330, 432, .78, 6) + mito(582, 168, .62, 84), "r", 180, [600, 168]],
    ["chloroplast", chloroplast(460, 96, .95, 4) + chloroplast(560, 98, .78, 34) + chloroplast(578, 296, .84, 88) + chloroplast(214, 432, .86, 14) + chloroplast(254, 96, .8, -8), "r", 110, [592, 116]],
    ["peroxisoom", peroxisoom(566, 382, .95), "r", 345, [580, 376]],
    ["ribosoom", verspreid([[290, 172], [282, 186], [178, 288], [168, 300], [390, 394], [376, 402], [532, 146], [520, 138], [176, 132], [190, 122]]), "l", 375, [170, 300]]
  ],
  bacterie: [
    ["flagel", rand("M140 268C100 220 84 330 48 282S14 236 4 300", 5, "#6b7f3f"), "l", 210, [88, 270]],
    ["pili", rand([[270, 126, -10], [330, 124, 4], [400, 124, -4], [470, 126, 8], [300, 396, -6], [370, 398, 4], [450, 396, -8]].map(([x, y, d]) => `M${x} ${y}q${d} ${y < 200 ? -24 : 24} ${d / 2} ${y < 200 ? -46 : 46}`).join(""), 3.5, "#6b7f3f"), "l", 60, [264, 98]],
    ["kapsel", vlak(bactRand(26), "#e3eef2", "#9db8c4", 2), "r", 120, [601, 169]],
    ["bactwand", vlak(bactRand(12), "#d9b8dd", "#7a3f86", 3), "r", 190, [610, 206]],
    ["cytosol", vlak(BACT, "#fdf6e3", "none"), "r", 440, [520, 340]],
    ["membraan", rand(BACT, 6, "#d08a3c"), "r", 260, [620, 262]],
    ["nucleoide", lijn("M300 262c10-50 70-54 84-18s52 38 78 4 66-6 52 28-60 14-84 22-22 36-64 26-40-38-62-24-18-16-4-38zM330 250c30 40 60-6 92 22s52-12 70 6M320 288c34-20 62 22 104 4", "#2f6fb5", 5), "l", 400, [330, 300]],
    ["plasmide", `<circle cx="556" cy="222" r="17" fill="none" stroke="#c8403a" stroke-width="5"/><circle cx="246" cy="222" r="14" fill="none" stroke="#c8403a" stroke-width="5"/>`, "r", 330, [566, 236]],
    ["ribosoom", verspreid([[210, 270], [222, 284], [204, 296], [250, 320], [268, 334], [286, 186], [304, 176], [360, 184], [420, 178], [474, 190], [560, 300], [546, 314], [500, 336], [420, 348], [350, 346], [580, 268]]), "l", 470, [270, 336]]
  ]
};

/** De losse tekeningen van een cel, voor de plaatjeskaarten (tools/plaatfiguren). */
export const lagenVan = cel => LAGEN[cel];
/** De cel als SVG. `namen`: labels met aanwijslijnen; `sel`: gekozen; `goed`/`fout`: kleur na een antwoord. */
export function celSvg(cel, { sel = "", namen = true, goed = "", fout = "" } = {}) {
  const lagen = LAGEN[cel], dicht = !namen;
  const delen = lagen.map(([id, svg]) => `<g class="ce-s${id === sel ? " aan" : ""}${id === goed ? " goed" : ""}${id === fout ? " fout" : ""}" data-actie="kies" data-id="${id}"><title>${dicht ? "" : esc(structuur(id).naam)}</title>${svg}</g>`).join("");
  const labels = namen ? lagen.map(([id, , kant, y, [tx, ty]]) => { const links = kant === "l", x = links ? -28 : 788, lx = links ? -24 : 784, n = structuur(id).naam.replace(/ \(.*| met .*| van .*/, "");
    const b = n.length * 8.8 + 8;
    return `<g class="ce-l${id === sel ? " aan" : ""}" data-actie="kies" data-id="${id}"><path d="M${links ? x + b : x - b} ${y - 5}L${tx} ${ty}"/><circle cx="${tx}" cy="${ty}" r="3"/><text x="${lx}" y="${y}" text-anchor="${links ? "start" : "end"}">${esc(n)}</text></g>`; }).join("") : "";
  const beeld = namen ? "-30 0 820 520" : cel === "bacterie" ? "0 60 680 400" : "110 14 540 492";
  return `<svg class="ce-svg" viewBox="${beeld}" role="img" aria-label="${dicht ? "Tekening van de cel zonder namen. Gebruik de knoppen eronder om een structuur te kiezen." : `Tekening van de cel met ${lagen.map(l => esc(structuur(l[0]).naam)).join(", ")}.`}">${delen}${labels}</svg>`;
}
export const getekend = cel => LAGEN[cel].map(l => l[0]);

// ---------- zoomtekeningen ----------
const t = (x, y, s, a = "middle", vet = false) => `<text x="${x}" y="${y}" text-anchor="${a}"${vet ? ' font-weight="700"' : ""}>${s}</text>`;
const wijs = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${KL.grijs}" stroke-width="1.2" fill="none"/>${bol(x2, y2, 2.4, KL.grijs)}`;
const ZOOM = {
  membraan: ["Het membraan: fosfolipiden met eiwitten en cholesterol", `${membraan(10, 118, 340, [[78, 122], [212, 262]])}
    ${vlak("M92 84q-14 34 0 68h12q-6-34 0-68zM128 84q14 34 0 68h-12q6-34 0-68z", "#8fb4dd", "#2f5f9a")}${pijl(110, 66, 110, 170, "#2f6fb5", 2.5)}
    ${vlak("M228 82q24-10 40 0t2 36 0 34-38 2-4-36z", "#b9a7dd", "#6a4fa3")}${lijn("M250 78v-16m0 0l-12-12m12 12l12-12m-12 12v-18", "#3f9447", 3)}${bol(238, 50, 5, "#8fcf86", "#2f7a35")}${bol(262, 50, 5, "#8fcf86", "#2f7a35")}${bol(250, 42, 5, "#8fcf86", "#2f7a35")}
    ${vlak("M176 106l8 0 5 8-5 8h-8l-5-8z", "#f7e08a", "#a88a14", 1.5)}
    ${t(110, 56, "kanaaleiwit")}${t(292, 34, "suikerketen")}${t(180, 196, "cholesterol")}${wijs(180, 184, 180, 122)}${t(40, 84, "kop: houdt")}${t(40, 98, "van water")}${t(310, 170, "staart: stoot")}${t(310, 184, "water af")}`],
  kern: ["De kern: dubbel membraan met poriën", `${bol(150, 118, 92, "#b9a7dd", "#6a4fa3", 3)}${bol(150, 118, 82, "#e6ddf7", "#8d74c2", 2)}
    ${[-40, 10, 60, 130, 200, 260].map(h => { const a = h * Math.PI / 180; return bol((150 + 87 * Math.cos(a)).toFixed(1), (118 + 87 * Math.sin(a)).toFixed(1), 8, "#fffdf6", "#6a4fa3", 2); }).join("")}
    ${lijn("M96 80c20-24 34 14 56-10s30 10 48 0M90 130c24-12 30 20 56 6M100 168c24 8 40-16 70 0", "#2f6fb5", 5)}${nucleolus(170, 122, 1.35)}
    ${pijl(214, 128, 280, 144, "#c8403a", 3)}${t(312, 148, "mRNA")}${t(300, 40, "kernporie")}${wijs(268, 38, 219, 64)}${t(304, 84, "nucleolus")}${wijs(270, 82, 190, 116)}${t(290, 214, "chromatine")}${wijs(250, 210, 164, 170)}`],
  mito: ["Het mitochondrion van binnen", `${mito(180, 108, 3.05)}
    ${t(60, 22, "buitenmembraan")}${wijs(80, 28, 92, 46)}${t(290, 22, "cristae")}${wijs(280, 28, 226, 80)}${t(180, 210, "matrix: citroenzuurcyclus")}${wijs(180, 198, 150, 142)}`],
  chloroplast: ["De chloroplast van binnen", `${chloroplast(180, 112, 2.9)}
    ${t(70, 22, "dubbel membraan")}${wijs(90, 28, 96, 54)}${t(286, 22, "granum: lichtreacties")}${wijs(280, 28, 234, 90)}${t(180, 212, "stroma: Calvincyclus")}${wijs(190, 200, 190, 158)}`],
  er: ["Ruw ER met ribosomen, glad ER zonder", `${ruwER(110, 74, 1.35)}${gladER(272, 104, 1.6)}${blaasje(196, 168, 13)}${pijl(212, 176, 262, 196, KL.grijs, 2.5)}
    ${t(110, 30, "ruw ER: eiwitten", "middle", true)}${t(278, 30, "glad ER: lipiden", "middle", true)}${t(302, 212, "naar het Golgi")}${t(80, 186, "blaasje met eiwit")}${wijs(136, 180, 184, 172)}`],
  golgi: ["Het Golgi-apparaat: cis naar trans", `${golgi(180, 112, 1.9)}${blaasje(120, 40, 12)}${blaasje(162, 30, 12)}${pijl(140, 52, 152, 70, KL.grijs, 2.5)}${blaasje(214, 190, 12)}${blaasje(254, 178, 12)}${pijl(262, 192, 296, 204, KL.grijs, 2.5)}
    ${t(266, 44, "cis-kant: ontvangt", "middle", true)}${t(92, 196, "trans-kant: verstuurt", "middle", true)}`],
  ribosoom: ["Een ribosoom leest mRNA en bouwt een eiwit", `${lijn("M20 138H340", "#c8403a", 5)}${lijn(Array.from({ length: 21 }, (_, i) => `M${28 + i * 15} 138v9`).join(""), "#c8403a", 2.5)}
    ${vlak("M110 142q70 46 140 0q12 40-70 44t-70-44z", "#3f6fb0", "#26497a")}${vlak("M96 134q-6-74 84-76t84 76q-84 12-168 0z", "#8fb4dd", "#26497a")}
    ${lijn("M180 90q10-34 44-30t40-22 34 8", KL.lijn, 2)}${[[184, 78], [196, 64], [214, 59], [232, 58], [250, 50], [264, 38], [282, 36], [298, 46]].map(([x, y], i) => bol(x, y, 8, ["#f3b95f", "#8fcf86", "#f2a7c3", "#b9a7dd"][i % 4], KL.grijs, 1.2)).join("")}
    ${t(180, 118, "grote subeenheid")}<g fill="#fff">${t(180, 176, "kleine")}</g>${t(44, 126, "mRNA")}${t(100, 34, "groeiend eiwit")}${wijs(142, 30, 206, 54)}`],
  cytoskelet: ["De drie soorten draden", `${[[44, "Microtubuli", "25 nm: rails en spoelfiguur"], [112, "Intermediaire filamenten", "8–12 nm: stevigheid"], [178, "Microfilamenten (actine)", "7 nm: vorm en beweging"]].map(([y, a, b]) => t(16, y - 14, a, "start", true) + t(344, y + 30, b, "end")).join("")}
    <rect x="16" y="38" width="328" height="20" rx="4" fill="#9fd0a8" stroke="#2f7a35" stroke-width="2"/>${lijn("M18 45H342M18 51H342", "#2f7a35", 1.2)}
    ${lijn("M18 112q10-10 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0", "#a8452d", 6)}${Array.from({ length: 33 }, (_, i) => bol(22 + i * 10, 178 + (i % 2 ? 3 : -3), 5, "#f3b95f", "#a86a00", 1)).join("")}`],
  gram: ["Gram-positief en Gram-negatief", `${t(88, 20, "Gram-positief (paars)", "middle", true)}${t(270, 20, "Gram-negatief (roze)", "middle", true)}
    ${membraan(10, 182, 156)}${membraan(192, 182, 156)}${membraan(192, 64, 156)}
    ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="12" y="${62 + i * 13}" width="150" height="9" rx="4" fill="#b98cc4" stroke="#7a3f86" stroke-width="1"/>`).join("")}<rect x="194" y="116" width="150" height="9" rx="4" fill="#e7a3bd" stroke="#a83265" stroke-width="1"/>
    ${lijn(Array.from({ length: 13 }, (_, i) => `M${200 + i * 11.5} 42v-10`).join(""), "#c8403a", 2)}
    ${t(88, 54, "dik peptidoglycaan")}${t(270, 104, "buitenmembraan met LPS")}${t(270, 144, "dun peptidoglycaan")}${t(180, 218, "plasmamembraan")}`]
};
export const zoomSvg = id => ZOOM[id] ? `<figure class="ce-zoom"><svg viewBox="0 0 360 224" role="img" aria-label="${esc(ZOOM[id][0])}">${ZOOM[id][1]}</svg><figcaption>${esc(ZOOM[id][0])}</figcaption></figure>` : "";
