// Extra figuren bij "Eiwitten in interactie". Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, ov, pad, stip, grafiek, enzym, vol, rand } from "./stijl.js";

const ORGANEN = [
  ["Mond", "blauw", "Kauwen; amylase begint met zetmeel"],
  ["Slokdarm", "grijs", "Peristaltiek duwt de bolus naar beneden"],
  ["Maag", "rood", "Zoutzuur en pepsine; eiwitten gaan los"],
  ["Dunne darm", "groen", "Hier wordt bijna alles verteerd \u00e9n opgenomen"],
  ["Dikke darm", "paars", "Water terugwinnen; het microbioom aan het werk"],
];
function buikroute(smal) {
  const m = smal ? 13 : 15, x = smal ? 120 : 250, b = smal ? 150 : 210, h = smal ? 40 : 42, gat = smal ? 16 : 18;
  let uit = ORGANEN.map(([naam, k, wat], i) => {
    const y = 20 + i * (h + gat);
    return vak(x, y, b, h, k, 8) + t(x + b / 2, y + h / 2 + 5, naam, { m, vet: true })
      + (i < ORGANEN.length - 1 ? pijl(x + b / 2, y + h, x + b / 2, y + h + gat, K.zacht, 2.5) : "")
      + t(x + b + (smal ? 10 : 24), y + h / 2 + 5, wat, { m, anker: "l" });
  }).join("");
  const yd = 20 + 3 * (h + gat);
  uit += vak(x - b - (smal ? 24 : 40), yd, b, h, "oranje", 8) + t(x - b / 2 - (smal ? 24 : 40), yd + h / 2 + 5, "Pancreas en lever", { m: m - 1, vet: true });
  uit += pijl(x - (smal ? 24 : 40), yd + h / 2, x - 4, yd + h / 2, K.oranje, 2.5);
  uit += t(x - b / 2 - (smal ? 24 : 40), yd + h + (smal ? 18 : 20), "enzymen, bicarbonaat en gal", { m: m - 1, vet: true, k: "#8f3d1e" });
  return uit;
}

function energie(smal) {
  const m = smal ? 12 : 14, x = smal ? 40 : 150, b = smal ? 340 : 640, h = smal ? 180 : 210, y = 30;
  const zonder = [[0, .45], [.2, .5], [.42, .92], [.65, .35], [1, .3]];
  const met = [[0, .45], [.2, .48], [.42, .66], [.65, .33], [1, .3]];
  let uit = grafiek(x, y, b, h, [[zonder, K.rood, 3.5], [met, K.groen, 3.5]], { xas: "verloop van de reactie", yas: "vrije energie", m });
  uit += t(x + b * .42, y + h * (1 - .92) - 10, "zonder enzym", { m, vet: true, k: K.rood });
  uit += t(x + b * .42, y + h * (1 - .66) - 10, "met enzym", { m, vet: true, k: "#22693a" });
  uit += lijn(`M${x + b * .04} ${y + h * .55}H${x + b * .97}`, K.zacht, 1.5, stip);
  uit += t(x + b * .99, y + h * .55 - 8, "ΔG blijft gelijk", { m, anker: "r", vet: true, k: K.zacht });
  return uit;
}

const slot = (x, y, k, open = 0) => pad(`M${x - 30} ${y + 18}v-20q0-${20 - open} 30-${20 - open}t30 ${20 - open}v20z`, vol(k), rand(k), 1.6);

export default {
  "spijsvertering": { soort: "scene", breed: [960, 340, buikroute(false)], smal: [420, 340, buikroute(true)] },
  "activeringsenergie": { soort: "scene", breed: [960, 290, energie(false)], smal: [420, 260, energie(true)] },
  "remming": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Competitieve remming", kleur: "blauw", tekst: "De remmer lijkt op het substraat en gaat op de actieve plaats zitten. Met veel substraat win je het van de remmer: Vmax blijft gelijk, Km gaat omhoog.", beeld: enzym(150, 96, "", "blauw") + vak(132, 56, 36, 24, "rood", 4) + t(150, 73, "rem", { m: 12, vet: true }) + vak(236, 120, 40, 24, "groen", 4) + t(256, 137, "sub", { m: 12, vet: true }) + lijn("M200 132h26", K.rood, 3) + t(150, 182, "vecht om dezelfde plek", { m: 14, vet: true, k: K.blauw }) },
    { kop: "Niet-competitieve remming", kleur: "paars", tekst: "De remmer bindt ergens anders en vervormt het enzym. Meer substraat helpt dan niet: Vmax gaat omlaag, Km blijft gelijk.", beeld: enzym(150, 96, "", "paars") + vak(192, 110, 36, 24, "rood", 4) + t(210, 127, "rem", { m: 12, vet: true }) + vak(110, 50, 40, 24, "groen", 4) + t(130, 67, "sub", { m: 12, vet: true }) + lijn("M118 78v14", K.rood, 3) + t(150, 182, "past niet meer", { m: 14, vet: true, k: K.paars }) }] },
  "celademhaling-overzicht": { soort: "stappen", kolommen: 2, panelen: [
    { kop: "Glycolyse", tekst: "In het cytosol. Glucose wordt twee pyruvaat. Netto 2 ATP en 2 NADH, en er is geen zuurstof voor nodig.", beeld: vak(96, 50, 108, 32, "grijs", 6) + t(150, 72, "glucose", { m: 15, vet: true }) + pijl(150, 88, 150, 116, K.zacht, 2.5) + vak(60, 120, 76, 30, "blauw", 6) + t(98, 141, "pyruvaat", { m: 13, vet: true }) + vak(164, 120, 76, 30, "blauw", 6) + t(202, 141, "pyruvaat", { m: 13, vet: true }) + t(150, 180, "2 ATP · 2 NADH", { m: 15, vet: true, k: K.paars }) },
    { kop: "Oxidatieve decarboxylering", tekst: "In de matrix van het mitochondrion. Pyruvaat verliest een CO₂ en wordt acetyl-CoA.", beeld: vak(96, 50, 108, 32, "blauw", 6) + t(150, 72, "pyruvaat", { m: 14, vet: true }) + pijl(150, 88, 150, 116, K.zacht, 2.5) + bol(222, 100, 16, "grijs") + t(222, 105, "CO₂", { m: 12, vet: true }) + vak(86, 120, 128, 32, "groen", 6) + t(150, 142, "acetyl-CoA", { m: 14, vet: true }) + t(150, 180, "2 NADH", { m: 15, vet: true, k: K.paars }) },
    { kop: "Citroenzuurcyclus", tekst: "Ook in de matrix. De acetylgroep wordt helemaal afgebroken tot CO₂; de energie gaat naar de dragers.", beeld: `<circle cx="150" cy="104" r="46" fill="none" stroke="${rand("groen")}" stroke-width="12"/>` + pijl(190, 82, 196, 96, rand("groen"), 3) + vak(104, 40, 92, 28, "groen", 6) + t(150, 60, "acetyl-CoA", { m: 13, vet: true }) + t(150, 110, "2 × CO₂", { m: 14, vet: true }) + t(150, 180, "2 ATP · 6 NADH · 2 FADH₂", { m: 13, vet: true, k: K.paars }) },
    { kop: "Oxidatieve fosforylering", tekst: "In het binnenmembraan. De dragers geven hun elektronen af, protonen worden gepompt en ATP-synthase maakt het meeste ATP. Zuurstof vangt de elektronen op.", beeld: [0, 1, 2, 3].map(i => vak(42 + i * 46, 74, 38, 50, i === 3 ? "paars" : "blauw", 6)).join("") + t(150, 60, "keten", { m: 13, vet: true }) + pijl(42, 140, 212, 140, K.rood, 3) + t(236, 104, "O₂", { m: 15, vet: true, k: K.rood }) + t(150, 180, "ongeveer 26 ATP", { m: 15, vet: true, k: K.paars }) }] },
  "nadh-of-nadph": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "NADH", kleur: "blauw", tekst: "Komt uit de afbraak van brandstof en gaat naar de elektronentransportketen. Daar wordt het ATP.", beeld: vak(80, 54, 140, 34, "grijs", 6) + t(150, 77, "afbraak", { m: 15, vet: true }) + pijl(150, 92, 150, 118, K.blauw, 3) + vak(96, 122, 108, 34, "blauw", 6) + t(150, 145, "ATP maken", { m: 15, vet: true }) + t(150, 182, "energie leveren", { m: 14, vet: true, k: K.blauw }) },
    { kop: "NADPH", kleur: "groen", tekst: "Komt uit de pentosefosfaatroute en wordt gebruikt om nieuwe moleculen op te bouwen en oxidatieve schade tegen te gaan.", beeld: vak(60, 54, 180, 34, "grijs", 6) + t(150, 77, "pentosefosfaatroute", { m: 14, vet: true }) + pijl(150, 92, 150, 118, K.groen, 3) + vak(84, 122, 132, 34, "groen", 6) + t(150, 145, "opbouwen", { m: 15, vet: true }) + t(150, 182, "bouwstenen leveren", { m: 14, vet: true, k: "#22693a" }) }] },
};
