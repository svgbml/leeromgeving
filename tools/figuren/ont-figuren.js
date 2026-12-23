// Extra figuren bij "DNA ontrafeld". Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, ov, pad, stip, vol, rand } from "./stijl.js";

const streep = (x, y, b, k, naam, m = 13) => vak(x, y, b, 24, k, 4) + (naam ? t(x + b / 2, y + 17, naam, { m, vet: true }) : "");
const tRNA = (x, y, k, letters, aa) => pad(`M${x - 16} ${y + 26}v-18l-8-8h48l-8 8v18z`, vol(k), rand(k), 1.6)
  + t(x, y + 22, letters, { m: 12, vet: true }) + (aa ? bol(x, y - 14, 11, "oranje") + t(x, y - 10, aa, { m: 11, vet: true }) : "");
const codon = (x, y, L) => vak(x, y, 34, 22, "grijs", 3) + t(x + 17, y + 16, L, { m: 12, vet: true });

function kruising(smal) {
  const m = smal ? 13 : 15, x = smal ? 110 : 330, y = smal ? 70 : 72, c = smal ? 68 : 78;
  const cel = (i, j, L, k) => vak(x + j * c, y + i * c, c - 6, c - 6, k, 6) + t(x + j * c + (c - 6) / 2, y + i * c + (c - 6) / 2 + 7, L, { m: m + 5, vet: true });
  let uit = t(x + c, y - (smal ? 34 : 40), "Aa × Aa", { m: m + 6, vet: true });
  ["A", "a"].forEach((L, j) => uit += t(x + j * c + (c - 6) / 2, y - 10, L, { m: m + 3, vet: true, k: K.blauw }));
  ["A", "a"].forEach((L, i) => uit += t(x - 14, y + i * c + (c - 6) / 2 + 6, L, { m: m + 3, vet: true, k: K.blauw, anker: "r" }));
  uit += cel(0, 0, "AA", "paars") + cel(0, 1, "Aa", "paars") + cel(1, 0, "Aa", "paars") + cel(1, 1, "aa", "grijs");
  const ly = y + 2 * c + (smal ? 24 : 30);
  uit += t(x + c, ly, "fenotype 3 : 1", { m: m + 3, vet: true, k: K.paars })
    + t(x + c, ly + (m + 6), "genotype 1 : 2 : 1", { m: m + 1, vet: true, k: K.zacht });
  return uit;
}

export default {
  "rna-processing": { soort: "stappen", panelen: [
    { kop: "Pre-mRNA", tekst: "Het RNA dat van het DNA wordt afgelezen bevat nog de intronen: stukken die niet voor eiwit coderen.", beeld: [["exon", "groen", 0], ["intron", "grijs", 1], ["exon", "groen", 2], ["intron", "grijs", 3], ["exon", "groen", 4]].map(([L, k], i) => streep(22 + i * 54, 96, 50, k, "", 11)).join("") + [0, 2, 4].map(i => t(47 + i * 54, 82, "exon", { m: 11, vet: true, k: "#22693a" })).join("") + [1, 3].map(i => t(47 + i * 54, 140, "intron", { m: 11, vet: true, k: K.zacht })).join("") + t(150, 182, "nog niet bruikbaar", { m: 14, vet: true }) },
    { kop: "Cap en staart", tekst: "Aan de 5'-kant komt een cap, aan de 3'-kant een poly-A-staart. Die beschermen het RNA en helpen het de kern uit.", beeld: bol(36, 108, 13, "oranje") + t(36, 112, "cap", { m: 10, vet: true }) + streep(54, 96, 180, "blauw", "RNA", 13) + [0, 1, 2, 3].map(i => bol(246 + i * 14, 108, 7, "paars")).join("") + t(262, 142, "AAAA", { m: 12, vet: true, k: K.paars }) + t(150, 182, "beschermd aan twee kanten", { m: 13, vet: true }) },
    { kop: "Splicing", tekst: "Het spliceosoom knipt de intronen eruit en plakt de exonen aan elkaar. Pas dan is het mRNA rijp.", beeld: [0, 1, 2].map(i => streep(34 + i * 54, 70, 50, "groen", "exon", 11)).join("") + [0, 1].map(i => pad(`M${84 + i * 54} 94q27 30 54 0`, "none", K.zacht, 2.5)).join("") + t(150, 128, "intronen eruit", { m: 13, vet: true, k: K.zacht }) + [0, 1, 2].map(i => streep(72 + i * 52, 146, 48, "groen", "exon", 11)).join("") + t(150, 184, "rijp mRNA", { m: 15, vet: true, k: "#22693a" }) }] },
  "translatie-cyclus": { soort: "stappen", panelen: [
    { kop: "Binnenkomen", tekst: "Een tRNA met het passende anticodon schuift met zijn aminozuur de A-plaats in.", beeld: ov(150, 46, 92, 28, "blauw") + ["E", "P", "A"].map((L, i) => t(110 + i * 40, 52, L, { m: 16, vet: true })).join("") + [0, 1, 2, 3].map(i => codon(76 + i * 38, 126, ["AUG", "GCA", "CUU", "GGA"][i])).join("") + tRNA(149, 92, "groen", "UAC", "M") + tRNA(187, 92, "paars", "CGU", "A") + t(150, 180, "de A-plaats vult zich", { m: 14, vet: true }) },
    { kop: "Binden", tekst: "Het ribosoom legt een peptidebinding tussen de twee aminozuren. De keten hangt nu aan het tRNA in de A-plaats.", beeld: ov(150, 46, 92, 28, "blauw") + ["E", "P", "A"].map((L, i) => t(110 + i * 40, 52, L, { m: 16, vet: true })).join("") + [0, 1, 2, 3].map(i => codon(76 + i * 38, 126, ["AUG", "GCA", "CUU", "GGA"][i])).join("") + tRNA(149, 92, "groen", "UAC", "") + tRNA(187, 92, "paars", "CGU", "") + bol(170, 78, 11, "oranje") + bol(194, 78, 11, "oranje") + lijn("M181 78h2", K.inkt, 3) + t(150, 180, "de keten groeit", { m: 14, vet: true, k: K.oranje }) },
    { kop: "Opschuiven", tekst: "Het ribosoom schuift één codon op. Het lege tRNA verlaat de E-plaats en de A-plaats komt weer vrij.", beeld: ov(150, 46, 92, 28, "blauw") + ["E", "P", "A"].map((L, i) => t(110 + i * 40, 52, L, { m: 16, vet: true })).join("") + [0, 1, 2, 3].map(i => codon(58 + i * 38, 126, ["AUG", "GCA", "CUU", "GGA"][i])).join("") + tRNA(111, 92, "groen", "UAC", "") + tRNA(149, 92, "paars", "CGU", "") + pijl(214, 98, 250, 98, K.zacht, 2.5) + t(260, 124, "weg", { m: 12, vet: true, k: K.zacht }) + t(150, 180, "één codon verder", { m: 14, vet: true }) }] },
  "negatieve-controle": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Induceerbaar (lac)", kleur: "groen", tekst: "De repressor zit standaard op de operator en de genen staan uit. Lactose haalt hem eraf, dus de genen gaan pas aan als er lactose is.", beeld: lijn("M30 86h240", K.inkt, 3) + streep(96, 74, 44, "rood", "op", 12) + ov(118, 56, 26, 14, "rood") + t(150, 40, "geen lactose: uit", { m: 13, vet: true, k: K.rood }) + lijn("M30 150h240", K.inkt, 3) + streep(96, 138, 44, "rood", "op", 12) + ov(222, 120, 26, 14, "rood") + bol(196, 120, 9, "geel") + pijl(146, 150, 266, 150, K.groen, 3) + t(150, 184, "mét lactose: aan", { m: 13, vet: true, k: "#22693a" }) },
    { kop: "Repressibel (trp)", kleur: "oranje", tekst: "De repressor past er in zijn eentje niet op; de genen staan aan. Pas als er genoeg tryptofaan is, klikt dat aan de repressor en gaan de genen uit.", beeld: lijn("M30 86h240", K.inkt, 3) + streep(96, 74, 44, "blauw", "op", 12) + ov(222, 56, 26, 14, "blauw") + pijl(146, 86, 266, 86, K.groen, 3) + t(150, 40, "weinig trp: aan", { m: 13, vet: true, k: "#22693a" }) + lijn("M30 150h240", K.inkt, 3) + streep(96, 138, 44, "blauw", "op", 12) + ov(118, 120, 26, 14, "blauw") + bol(118, 104, 9, "oranje") + t(150, 184, "veel trp: uit", { m: 13, vet: true, k: K.rood }) }] },
  "punnettvierkant": { soort: "scene", breed: [960, 300, kruising(false)], smal: [420, 300, kruising(true)] },
};
