// Maakt de eigen uitlegfiguren voor de verslagen: img/figuren/<naam>.svg en <naam>-smal.svg (telefoon).
// Draaien: node tools/maak-figuren.js. Een nieuwe figuur is een regel in FIGUREN: panelen met een
// tekening (200 × 140), een titel en een korte uitleg. De celonderdelen komen uit src/ui/tekenset.js,
// dezelfde tekeningen als in de celverkenner; labspullen en moleculen staan hieronder.
// In een verslag: ![alt](img/figuren/<naam>.svg =BxH) en op de regel eronder *bijschrift*.
import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { maak } from "./figuren/stijl.js";
import { KL, vlak, lijn, bol, kern, mito, golgi, ribosoom, blaasje, ruwER, membraan, dna, pijl } from "../src/ui/tekenset.js";

const g = (x, y, s, rot, i) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${i}</g>`;
const t = (x, y, s, a = "middle", k = KL.inkt, m = 13) => `<text x="${x}" y="${y}" text-anchor="${a}" fill="${k}" font-size="${m}">${s}</text>`;
const PAARS = "#6d4bb0", ROZE = "#d9628d", ROOD = "#c8403a", BLAUW = "#2f6fb5", GROEN = "#3f9447", GEEL = "#e3a72f";

// ---------- labspullen en moleculen ----------
const buis = (x, y, vul, hoogte = 40) => `${vlak(`M${x - 16} ${y - 50}h32v66l-16 30-16-30z`, "#f4f9fc", KL.lijn)}<path d="M${x - 14.5} ${y + 16 - Math.max(0, hoogte - 30)}h29v${Math.max(0, hoogte - 30)}l-14.5 27-14.5-27z" fill="${vul}"/><rect x="${x - 19}" y="${y - 57}" width="38" height="9" rx="3" fill="#dbe5ec" stroke="${KL.lijn}" stroke-width="2"/>`;
const antilichaam = (x, y, k = BLAUW, rot = 0, s = 1) => g(x, y, s, rot, lijn("M-4 24V0L-20-22M4 24V0L20-22", k, 6) + lijn("M-12 2L-27-18M12 2L27-18", "#8fb4dd", 5));
const eiwit = (x, y, k = "#f3b95f", s = 1) => g(x, y, s, 0, vlak("M-14-4c-2-14 14-18 20-9s14 4 10 14-12 14-20 10-9-5-10-15z", k, KL.grijs, 1.5));
const staaf = (x, y, k, rand, rot = 0) => g(x, y, 1, rot, `<rect x="-24" y="-10" width="48" height="20" rx="10" fill="${k}" stroke="${rand}" stroke-width="2"/>`);
const kok = (x, y, k, rand) => [[0, 0], [18, -4], [8, 15], [26, 12], [-9, 14]].map(([a, b]) => bol(x + a, y + b, 10, k, rand, 2)).join("");
const streng = (x, y, b, k, tand = 1) => lijn(`M${x} ${y}h${b}`, k, 5) + lijn(Array.from({ length: Math.floor(b / 11) }, (_, i) => `M${x + 6 + i * 11} ${y}v${8 * tand}`).join(""), k, 2.5);
const cel = (x, y, r, i) => bol(x, y, r, "#fdf0e4", "#d08a3c", 3) + i;
const chrom = (x, y, k, s = 1, rot = 0) => g(x, y, s, rot, lijn("M-7-12Q0 0-7 12M7-12Q0 0 7 12", k, 5));
const half = (x, y, k, kant) => lijn(`M${x} ${y - 9}Q${x + kant * 10} ${y} ${x} ${y + 9}`, k, 5);
const plasmide = (x, y, r, insert) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${BLAUW}" stroke-width="7"/>${insert ? lijn(`M${x - r * .7} ${y - r * .7}A${r} ${r} 0 0 1 ${x + r * .7} ${y - r * .7}`, ROOD, 8) : ""}`;
const put = (i, vloer = "#eef4f8") => `<path d="M24 16v96q0 12 12 12h128q12 0 12-12v-96" fill="${vloer}" stroke="${KL.lijn}" stroke-width="3"/>${i}`;
const gel = (banden, x = 60, b = 80) => `<rect x="${x}" y="8" width="${b}" height="126" rx="4" fill="#e6eef8" stroke="${KL.lijn}" stroke-width="2"/>${banden}`;
const band = (x, y, k = "#3a5b9a", b = 22, h = 6) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="2" fill="${k}"/>`;
const deeltjes = (l, k, r = 5) => l.map(([x, y]) => bol(x, y, r, k, KL.inkt, .8)).join("");
const vang = [50, 100, 150].map(x => antilichaam(x, 98, BLAUW)).join("");

// ---------- de figuren ----------
const FIGUREN = {
  secretieroute: { stap: true, panelen: [
    ["Kern", "Het gen wordt afgelezen. Het mRNA gaat door een kernporie naar buiten.", kern(84, 70, .82) + lijn("M146 84q12-10 20 0t20 0", ROOD, 4)],
    ["Ruw ER", "Ribosomen maken het eiwit. Het schuift naar binnen, vouwt en krijgt suikers.", ruwER(100, 50, 1.250)],
    ["Transportblaasje", "Een blaasje snoert zich af en brengt het eiwit naar het Golgi-apparaat.", ruwER(46, 50, .6) + blaasje(112, 62, 17) + pijl(136, 64, 180, 70, KL.grijs)],
    ["Golgi-apparaat", "Bewerkt en sorteert: binnen aan de cis-kant, eruit aan de trans-kant.", golgi(100, 68, 1.5) + blaasje(66, 18, 9) + blaasje(140, 124, 11)],
    ["Exocytose", "Het blaasje versmelt met het plasmamembraan. Het eiwit is buiten de cel.", membraan(4, 74, 192, [[70, 122]]) + lijn("M74 60q-10 52 26 54t26-54", "#d08a3c", 6) + deeltjes([[94, 92], [108, 80], [98, 60], [112, 42], [90, 34], [104, 18]], ROOD, 5)]] },
  membraantransport: { panelen: [
    ["Diffusie", "Kleine apolaire stoffen, zoals O₂, gaan vanzelf door het membraan. Kost geen ATP.", membraan(4, 72, 192) + deeltjes([[50, 20], [80, 34], [104, 16], [130, 36], [150, 18], [66, 42], [100, 122]], "#7fc4e8") + pijl(100, 40, 100, 108, BLAUW)],
    ["Gefaciliteerde diffusie", "Ionen en glucose gaan door een eiwit, met hun gradiënt mee. Kost geen ATP.", membraan(4, 72, 192, [[70, 124]]) + vlak("M78 48q-12 24 0 48h12q-5-24 0-48zM118 48q12 24 0 48h-12q5-24 0-48z", "#8fb4dd", "#2f5f9a") + deeltjes([[50, 18], [80, 28], [104, 14], [130, 30], [152, 20], [98, 124]], GEEL) + pijl(98, 34, 98, 114, BLAUW)],
    ["Actief transport", "Een pomp brengt stoffen tegen de gradiënt in. Dat kost energie, meestal ATP.", membraan(4, 72, 192, [[66, 128]]) + vlak("M74 46h48l-8 26 8 26h-48l8-26z", "#b9a7dd", PAARS) + deeltjes([[40, 20], [66, 30], [130, 18], [154, 32], [98, 12], [50, 122]], GEEL) + pijl(98, 116, 98, 26, ROOD) + bol(152, 114, 17, "#fde08a", "#a88a14", 2) + t(152, 119, "ATP")],
    ["Endocytose", "Het membraan stulpt in en neemt grote deeltjes op in een blaasje.", membraan(4, 46, 192, [[62, 134]]) + lijn("M66 34q-8 54 34 56t34-56", "#d08a3c", 6) + eiwit(98, 56, GROEN) + bol(150, 112, 19, "#fdeec2", "#b88a1e", 2.5) + eiwit(148, 113, GROEN, .7) + pijl(112, 98, 128, 108, KL.grijs)]] },
  gramkleuring: { stap: true, panelen: [
    ["Kristalviolet", "Alle bacteriën kleuren paars.", kok(46, 60, "#8e6cc9", "#54398a") + staaf(140, 62, "#8e6cc9", "#54398a", -20)],
    ["Lugol", "Jodium maakt grote complexen met de kleurstof. Alles blijft paars.", kok(46, 60, "#6d4bb0", "#3d2670") + staaf(140, 62, "#6d4bb0", "#3d2670", -20)],
    ["Ontkleuren", "Alcohol: de dikke wand houdt de kleur vast, de dunne wand niet.", kok(46, 60, "#6d4bb0", "#3d2670") + staaf(140, 62, "#f7f9fa", KL.lijn, -20)],
    ["Tegenkleuring", "Fuchsine kleurt de kleurloze cellen rood-roze.", kok(46, 60, "#6d4bb0", "#3d2670") + staaf(140, 62, "#ef9ab8", "#b03a68", -20)]]
      .map(([a, b, c]) => [a, b, c + t(54, 116, "Gram-positief") + t(142, 116, "Gram-negatief")]) },
  celademhaling: { stap: true, panelen: [
    ["Glycolyse", "In het cytosol wordt glucose gesplitst in 2 pyruvaat. Netto 2 ATP.", vlak("M34 44l22-13 22 13v26l-22 13-22-13z", "#fbe3a4", "#a88a14", 3) + pijl(86, 57, 120, 57) + vlak("M134 22l16 9v18l-16 9M134 66l16 9v18l-16 9", "none", "#a88a14", 5) + t(170, 66, "2×") + bol(56, 112, 17, "#fde08a", "#a88a14", 2) + t(56, 117, "2 ATP")],
    ["Pyruvaatoxidatie", "In de matrix ontstaan 2 acetyl-CoA en 2 NADH. Er komt CO₂ vrij.", mito(100, 72, 1.9) + deeltjes([[72, 66], [84, 76]], GEEL, 6) + pijl(98, 72, 122, 72) + deeltjes([[134, 72]], ROOD, 7) + pijl(140, 44, 158, 16, KL.grijs) + t(182, 20, "CO₂")],
    ["Citroenzuurcyclus", "De rest wordt afgebroken tot CO₂. Levert 2 ATP, 6 NADH en 2 FADH₂.", `<circle cx="100" cy="70" r="44" fill="none" stroke="${GROEN}" stroke-width="7"/>` + [0, 90, 180, 270].map(h => g(100, 70, 1, h, `<path d="M-6-54l14 10-14 10z" fill="${GROEN}"/>`)).join("") + t(100, 66, "2 ATP") + t(100, 84, "4 CO₂")],
    ["Oxidatieve fosforylering", "NADH en FADH₂ drijven de protonpompen aan. ATP-synthase maakt 26–28 ATP.", membraan(4, 70, 192, [[26, 68], [122, 170]]) + vlak("M34 46h28v48h-28z", "#b9a7dd", PAARS) + pijl(48, 106, 48, 26, ROOD) + t(48, 18, "H⁺") + vlak("M136 44h22v46h-22zM128 92h38v24q-19 12-38 0z", "#8fcf86", "#2f7a35") + pijl(147, 26, 147, 86, ROOD) + t(147, 18, "H⁺") + t(147, 110, "ATP")]] },
  mitose: { stap: true, panelen: [
    ["Profase", "Chromosomen worden kort en zichtbaar. De spoelfiguur begint.", cel(100, 70, 60, `<circle cx="100" cy="70" r="38" fill="#efe8fb" stroke="${PAARS}" stroke-width="2" stroke-dasharray="5 5"/>` + chrom(86, 58, BLAUW, .8, 30) + chrom(116, 66, ROOD, .8, -40) + chrom(90, 88, ROOD, .8, 70) + chrom(114, 90, BLAUW, .8, 10))],
    ["Prometafase", "Het kernmembraan valt uiteen. Spoeldraden hechten aan de chromosomen.", cel(100, 70, 60, lijn("M46 70L84 54M46 70L88 88M154 70L116 62M154 70L112 92", KL.lijn, 1.5) + chrom(86, 54, BLAUW, .8, 20) + chrom(114, 62, ROOD, .8, -30) + chrom(90, 88, ROOD, .8, 40) + chrom(112, 92, BLAUW, .8))],
    ["Metafase", "Alle chromosomen liggen op één lijn in het midden.", cel(100, 70, 60, [34, 58, 82, 106].map(y => lijn(`M44 70L100 ${y}L156 70`, KL.lijn, 1.5)).join("") + [34, 58, 82, 106].map((y, i) => chrom(100, y, i % 2 ? ROOD : BLAUW, .8)).join(""))],
    ["Anafase", "De chromatiden gaan uit elkaar, elk naar een eigen pool.", cel(100, 70, 60, [40, 60, 80, 100].map((y, i) => lijn(`M44 70L70 ${y}M156 70L130 ${y}`, KL.lijn, 1.5) + half(70, y, i % 2 ? ROOD : BLAUW, 1) + half(130, y, i % 2 ? ROOD : BLAUW, -1)).join(""))],
    ["Telofase en cytokinese", "Er ontstaan twee kernen. De cel snoert in en deelt.", cel(62, 70, 42, "") + cel(138, 70, 42, "") + bol(62, 70, 23, "#d9cdf0", PAARS, 2.5) + bol(138, 70, 23, "#d9cdf0", PAARS, 2.5) + [62, 138].map(x => lijn(`M${x - 12} 64q6-8 12 0t12 0`, BLAUW, 3) + lijn(`M${x - 12} 78q6-8 12 0t12 0`, ROOD, 3)).join("")]] },
  biomoleculen: { panelen: [
    ["Koolhydraten", "Suikers met glycosidische bindingen. Energie en stevigheid.", [40, 100, 160].map((x, i) => vlak(`M${x - 22} 58l22-13 22 13v26l-22 13-22-13z`, "#fbe3a4", "#a88a14", 2.5) + (i < 2 ? lijn(`M${x + 23} 70h14`, ROOD, 5) : "")).join("")],
    ["Lipiden", "Glycerol en vetzuren met esterbindingen. Opslag en membranen.", vlak("M34 24h18v92h-18z", "#f3b95f", "#a86a00") + [38, 70, 102].map(y => lijn(`M53 ${y}h12`, ROOD, 5) + lijn(`M66 ${y}l12-7 12 14 12-14 12 14 12-14 12 14 12-14 12 7`, "#a86a00", 4)).join("")],
    ["Eiwitten", "Aminozuren met peptidebindingen. Enzymen, transport en afweer.", lijn("M26 96q14-60 44-40t40 10 34-34 36 20", ROOD, 5) + [[26, 96], [38, 64], [62, 52], [84, 68], [108, 68], [126, 42], [150, 32], [176, 52]].map(([x, y], i) => bol(x, y, 12, ["#8fcf86", "#f2a7c3", "#8fb4dd", "#f3b95f"][i % 4], KL.grijs, 1.5)).join("")],
    ["Nucleïnezuren", "Nucleotiden met fosfodi-esterbindingen. Erfelijke informatie.", dna(100, 70, 6, 1.350)]] },
  eiwitstructuur: { stap: true, panelen: [
    ["Primair", "De volgorde van aminozuren, met peptidebindingen.", lijn("M18 70h164", KL.grijs, 4) + Array.from({ length: 8 }, (_, i) => bol(22 + i * 22, 70 + (i % 2 ? 9 : -9), 12, ["#8fcf86", "#f2a7c3", "#8fb4dd", "#f3b95f", "#b9a7dd"][i * 3 % 5], KL.grijs, 1.5)).join("")],
    ["Secundair", "Helix en sheet, door waterstofbruggen in de hoofdketen.", lijn("M18 58q8-40 17 0t17 0 17 0 17 0", ROOD, 9) + vlak("M108 24h52v-9l22 17-22 17v-9h-52zM182 72h-52v-9l-22 17 22 17v-9h52z", "#8fb4dd", "#2f5f9a") + lijn("M130 44v24M150 44v24", KL.grijs, 2, ' stroke-dasharray="3 4"') + t(52, 116, "α-helix") + t(146, 122, "β-sheet")],
    ["Tertiair", "De 3D-vorm van één keten, door bindingen tussen zijketens.", vlak("M52 70c-8-40 30-60 58-46s50 8 44 44-34 50-62 42-34-10-40-40z", "#cfe0f5", "#8fb4dd") + lijn("M64 80q-6-34 16-34t10 32 24 6 0-42 26 10 0 44-34 14", ROOD, 7) + lijn("M80 96l14 4", GEEL, 5)],
    ["Quaternair", "Meer ketens samen, zoals de vier van hemoglobine.", [[74, 44, "#f2a7c3"], [126, 44, "#8fb4dd"], [74, 96, "#8fb4dd"], [126, 96, "#f2a7c3"]].map(([x, y, k]) => bol(x, y, 28, k, KL.grijs, 2) + bol(x, y, 7, ROOD, "#7a1f1a", 1.5)).join("")]] },
  "sds-page": { stap: true, panelen: [
    ["Denatureren", "SDS en een reductor ontvouwen het eiwit bij verhitten.", eiwit(46, 64, "#8fcf86", 1.7) + pijl(82, 66, 108, 66) + lijn("M118 66q9-14 18 0t18 0 18 0 14 0", GROEN, 6)],
    ["Negatieve lading", "SDS bedekt elke keten. De lading past nu bij de lengte.", lijn("M20 50h160M20 98h84", GROEN, 6) + Array.from({ length: 8 }, (_, i) => t(30 + i * 20, 40, "–", "middle", ROOD, 20)).join("") + Array.from({ length: 4 }, (_, i) => t(30 + i * 20, 88, "–", "middle", ROOD, 20)).join("")],
    ["Lopen door de gel", "Eiwitten gaan naar de pluspool. Kleine lopen het verst.", gel(band(74, 30) + band(74, 64) + band(74, 106) + pijl(118, 30, 118, 112, KL.grijs), 60, 80) + t(42, 24, "–", "middle", ROOD, 24) + t(42, 130, "+", "middle", BLAUW, 24) + t(170, 38, "groot") + t(170, 114, "klein")],
    ["Kleuren en aflezen", "Vergelijk de band met de marker voor de massa in kDa.", gel([20, 40, 58, 80, 108].map(y => band(48, y, "#7a8794")).join("") + band(88, 58) + band(126, 30) + band(126, 58) + band(126, 92), 36, 122) + lijn("M72 61h14", ROOD, 2)]] },
  dogma: { stap: true, panelen: [
    ["Replicatie", "DNA-polymerase kopieert het DNA voor een nieuwe cel.", dna(100, 26, 6, 1.1) + pijl(100, 46, 100, 72) + dna(100, 90, 6, .9) + dna(100, 122, 6, .9)],
    ["Transcriptie", "RNA-polymerase leest de template-streng en maakt RNA.", dna(100, 50, 7, 1.2) + `<ellipse cx="104" cy="50" rx="36" ry="28" fill="#b9a7dd" stroke="${PAARS}" stroke-width="2.5" opacity=".88"/>` + lijn("M110 74q4 24 22 20t22 14 26 0", ROOD, 5)],
    ["Translatie", "Het ribosoom leest codons en koppelt aminozuren.", streng(10, 104, 180, ROOD, -1) + vlak("M58 108q42 26 84 0q6 26-42 28t-42-28z", "#3f6fb0", "#26497a") + vlak("M50 92q-2-44 50-46t50 46q-50 8-100 0z", "#8fb4dd", "#26497a") + [[104, 54], [116, 42], [132, 36], [149, 32], [164, 22]].map(([x, y], i) => bol(x, y, 9, ["#f3b95f", "#8fcf86", "#f2a7c3"][i % 3], KL.grijs, 1.5)).join("")],
    ["Eiwit", "De keten vouwt en doet zijn werk in de cel.", eiwit(98, 70, "#8fcf86", 3) + lijn("M72 78q8-34 26-12t26-14 8 30", "#2f7a35", 4)]] },
  pcr: { stap: true, panelen: [
    ["Denaturatie", "92–95 °C. De twee strengen gaan uit elkaar.", streng(16, 36, 168, BLAUW) + streng(16, 104, 168, "#d0643c", -1) + pijl(100, 62, 100, 50, KL.grijs, 2.5) + pijl(100, 78, 100, 90, KL.grijs, 2.5)],
    ["Annealing", "Meestal 50–65 °C. De primers hechten aan het begin van het doelstuk.", streng(16, 32, 168, BLAUW) + streng(130, 52, 44, GROEN, -1) + streng(16, 108, 168, "#d0643c", -1) + streng(26, 88, 44, GROEN)],
    ["Extensie", "72 °C. Taq-polymerase verlengt de primers van 5′ naar 3′.", streng(16, 32, 168, BLAUW) + streng(76, 52, 98, GROEN, -1) + streng(16, 108, 168, "#d0643c", -1) + streng(26, 88, 98, GROEN) + `<ellipse cx="72" cy="48" rx="20" ry="15" fill="#f3b95f" stroke="#a86a00" stroke-width="2"/><ellipse cx="130" cy="92" rx="20" ry="15" fill="#f3b95f" stroke="#a86a00" stroke-width="2"/>` + t(72, 52, "Taq") + t(130, 96, "Taq")],
    ["Herhalen", "Elke cyclus verdubbelt het doelstuk: 1, 2, 4, 8 …", [[1, 24], [2, 56], [4, 88], [8, 120]].map(([n, y]) => t(20, y + 5, n) + Array.from({ length: n }, (_, i) => band(36 + i * (160 / n), y - 5, i % 2 ? GROEN : BLAUW, 160 / n - 5, 9)).join("")).join("")]] },
  "sandwich-elisa": { stap: true, panelen: [
    ["Vangen", "Het vangantilichaam zit vast op de bodem. Vrije plekken worden geblokkeerd.", put(vang + deeltjes([[76, 118], [126, 118]], "#cfd8df", 5))],
    ["Monster", "Het antigeen bindt aan het vangantilichaam. Daarna wassen.", put(vang + [50, 100, 150].map(x => eiwit(x - 2, 66, GEEL, .9)).join(""))],
    ["Detectie", "Een tweede antilichaam met het enzym HRP bindt het antigeen. Weer wassen.", put(vang + [50, 100, 150].map(x => eiwit(x - 2, 66, GEEL, .9) + antilichaam(x, 38, GROEN, 180, .85) + bol(x, 12, 7, ROOD, "#7a1f1a", 1.5)).join(""))],
    ["Kleur meten", "HRP maakt TMB blauw. Zuur maakt het geel; je meet bij 450 nm.", put(`<path d="M26 44h148v68q0 10-10 10h-128q-10 0-10-10z" fill="#f7dc5e"/>` + pijl(100, 4, 100, 136, KL.grijs, 3) + t(140, 32, "450 nm"))]] },
  klonering: { stap: true, panelen: [
    ["Knippen", "Hetzelfde restrictie-enzym knipt de vector en het insert.", `<path d="M44 40A36 36 0 1 0 84 40" fill="none" stroke="${BLAUW}" stroke-width="7"/>` + lijn("M124 70h58", ROOD, 8) + t(64, 76, "vector") + t(153, 96, "insert") + lijn("M54 14l20 22M74 14L54 36", KL.grijs, 3)],
    ["Ligeren", "DNA-ligase sluit het insert in de vector.", plasmide(100, 74, 42, true) + bol(68, 42, 9, GEEL, "#a86a00") + bol(132, 42, 9, GEEL, "#a86a00") + t(100, 79, "ligase")],
    ["Transformeren", "Bacteriën nemen het plasmide op.", `<rect x="22" y="38" width="156" height="70" rx="35" fill="#fdf6e3" stroke="#7a3f86" stroke-width="4"/>` + lijn("M48 72c4-20 24-18 28-4s22-14 28 2-10 24-24 16-34 10-32-14z", BLAUW, 4) + plasmide(142, 73, 15, true)],
    ["Selecteren", "Op een plaat met antibioticum groeien alleen cellen met plasmide.", bol(100, 72, 60, "#fbeecb", KL.lijn, 4) + bol(100, 72, 53, "#fdf6e3", "#d9c896", 1.5) + deeltjes([[78, 52], [118, 46], [98, 80], [132, 86], [70, 92]], "#fffdf4", 7)]] }
};

// ---------- opmaak ----------
const breek = (s, n) => s.split(" ").reduce((r, w) => { const l = r[r.length - 1]; if ((l + " " + w).trim().length > n) r.push(w); else r[r.length - 1] = (l + " " + w).trim(); return r; }, [""]);
const xml = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function figuur({ panelen, stap }, kolommen) {
  const PB = 216, GAT = 14, rijen = [], delen = [];
  const blokken = panelen.map(([kop, tekst, beeld]) => ({ kop: breek(kop, 20), tekst: breek(tekst, 26), beeld }));
  for (let i = 0; i < blokken.length; i += kolommen) rijen.push(blokken.slice(i, i + kolommen));
  let y = GAT, nr = 0;
  for (const rij of rijen) {
    const hoogte = Math.max(...rij.map(b => 170 + b.kop.length * 19 + b.tekst.length * 18)) + 8;
    rij.forEach((b, k) => { const x = GAT + k * (PB + GAT); nr++;
      delen.push(`<g transform="translate(${x} ${y})"><rect width="${PB}" height="${hoogte}" rx="8" fill="#f7fafc" stroke="#d3dde5"/><rect x="1" y="1" width="${PB - 2}" height="152" rx="7" fill="#fff"/><g transform="translate(8 8)">${b.beeld}</g>
        ${stap ? `<circle cx="18" cy="172" r="12" fill="#245a8a"/><text x="18" y="177" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${nr}</text>` : ""}
        ${b.kop.map((r, i) => `<text x="${stap ? 37 : 12}" y="${178 + i * 19}" font-size="17" font-weight="700">${xml(r)}</text>`).join("")}
        ${b.tekst.map((r, i) => `<text x="12" y="${182 + b.kop.length * 19 + i * 18}" font-size="14.5" fill="#33434f">${xml(r)}</text>`).join("")}</g>`); });
    y += hoogte + GAT;
  }
  const b = GAT + kolommen * (PB + GAT);
  // Getallen als 2.5 in de tekeningen worden korter weggeschreven.
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${y}" width="${b}" height="${y}" font-family="'Source Sans 3','Segoe UI',Roboto,Arial,sans-serif" fill="#22303c"><rect width="${b}" height="${y}" fill="#fff"/>${delen.join("")}</svg>`;
  return { b, h: y, svg: svg.replace(/\n\s*/g, "").replace(/(\d*\.\d+)(?=[^\d])/g, m => String(+(+m).toFixed(2))) };
}

mkdirSync("img/figuren", { recursive: true });
// De nieuwe stijl: bestanden in tools/figuren/, namen als <bestand>-<figuur>.svg. Eén bestand: node tools/maak-figuren.js dna-les02
for (const b of readdirSync("tools/figuren").filter(b => b.endsWith(".js") && b !== "stijl.js" && b.startsWith(process.argv[2] || ""))) {
  for (const [naam, f] of Object.entries((await import(`./figuren/${b}`)).default)) {
    const { breed, smal } = maak(f), n = `${b.slice(0, -3)}-${naam}`;
    writeFileSync(`img/figuren/${n}.svg`, breed.svg); writeFileSync(`img/figuren/${n}-smal.svg`, smal.svg);
    console.log(`![](img/figuren/${n}.svg =${breed.b}x${breed.h})`);
  }
}
for (const [naam, f] of Object.entries(FIGUREN)) {
  const breed = figuur(f, Math.min(5, f.panelen.length)), smal = figuur(f, 2);
  writeFileSync(`img/figuren/${naam}.svg`, breed.svg); writeFileSync(`img/figuren/${naam}-smal.svg`, smal.svg);
  console.log(`${naam} =${breed.b}x${breed.h}`);
}
