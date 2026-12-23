// Figuren bij "De cel", Les 1 (Biochemie & Microbiologie 1). Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pad, stip, pijl, vak, bol, ov, membraan, bacterie, ster, vol, rand } from "./stijl.js";

const laag = (x, b, y, h, k, tekst, m = 14) => vak(x, y, b, h, k, 3) + (tekst ? t(x + b / 2, y + h / 2 + m / 3, tekst, { m, vet: true }) : "");
const zijlabel = (x, y, tekst, m = 14, anker = "l") => t(x, y, tekst, { m, anker, vet: true });

/** Dwarsdoorsnede van de celwand; negatief = Gram-negatief. */
function wand(x, b, negatief, smal) {
  const m = smal ? 13 : 15, g = x + (smal ? 118 : 146), x0 = g + 10, bb = x + b - x0;
  const rechts = (y, tekst, mm = m) => t(g, y, tekst, { m: mm, anker: "r", vet: true });
  let uit = t(x0 + bb / 2, 32, negatief ? "Gram-negatief" : "Gram-positief", { m: m + 5, vet: true, k: negatief ? K.rood : K.paars });
  if (negatief) {
    for (let i = 0; i < 6; i++) { const px = x0 + 26 + i * ((bb - 52) / 5);
      uit += lijn(`M${px} 104V74l-7-7 7-7-7-7 7-7`, K.groen, 2.5) + bol(px, 46, 5, "groen"); }
    uit += rechts(60, "O-antigeen") + rechts(84, "lipide A", m) + rechts(104, "= endotoxine", m - 2);
    uit += membraan(x0, 122, bb, [[bb - 86, bb - 50]]);
    uit += vak(x0 + bb - 84, 104, 32, 36, "blauw", 4) + t(x0 + bb - 68, 96, "porine", { m: m - 2, vet: true, k: K.blauw });
    uit += rechts(127, "buitenmembraan");
    uit += laag(x0, bb, 168, 14, "oranje", "") + rechts(180, "peptidoglycaan (dun)");
    uit += rechts(155, "periplasma", m - 1);
  } else {
    uit += laag(x0, bb, 96, 86, "oranje", "peptidoglycaan (dik)", m + 1);
    for (let i = 0; i < 5; i++) { const px = x0 + 34 + i * ((bb - 68) / 4);
      uit += lijn(`M${px} 182V92`, K.paars, 3) + bol(px, 88, 5, "paars"); }
    uit += rechts(72, "lipoteichoïnezuur") + rechts(142, "celwand", m - 1);
  }
  uit += membraan(x0, 240, bb) + rechts(245, "cytoplasmamembraan");
  uit += laag(x0, bb, 300, 44, "grijs", "cytoplasma", m + 1);
  return uit;
}
const wanden = (smal) => smal
  ? wand(6, 408, false, true) + `<g transform="translate(0 348)">${wand(6, 408, true, true)}</g>`
  : wand(20, 450, false, false) + wand(490, 450, true, false);

const vorm = (cx, cy, soort, naam) => {
  const k = "teal";
  const vormen = {
    coccus: [0, 1, 2].map(i => bol(cx - 14 + i * 14, cy + (i % 2 ? 8 : -8), 13, k)).join(""),
    staaf: bacterie(cx, cy, 76, 30),
    spirillum: pad(`M${cx - 36} ${cy}q12-22 24 0t24 0t24 0`, "none", rand(k), 7),
    spirocheet: pad(`M${cx - 40} ${cy}q7-16 14 0t14 0t14 0t14 0t14 0t14 0`, "none", rand(k), 5),
    knop: bacterie(cx - 12, cy, 46, 26) + bol(cx + 24, cy, 13, k) + lijn(`M${cx + 11} ${cy}H${cx + 14}`, rand(k), 4),
    draad: bacterie(cx, cy, 108, 18),
  }[soort];
  return vormen + t(cx, cy + 36, naam, { m: 15, vet: true });
};
const aanhangsel = (cx, cy, soort, naam) => {
  let uit = bacterie(cx, cy, 86, 34);
  if (soort === "fimbriae") for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, dx = Math.cos(a) * 46, dy = Math.sin(a) * 20; uit += lijn(`M${cx + dx * .9} ${cy + dy * .9}l${dx * .28} ${dy * .55}`, K.zacht, 2); }
  if (soort === "pilus") uit += lijn(`M${cx + 43} ${cy}h34`, K.paars, 4) + bacterie(cx + 118, cy, 70, 30) + t(cx + 60, cy - 14, "pilus", { m: 13, vet: true, k: K.paars });
  if (soort === "monotrich") uit += pad(`M${cx + 43} ${cy}q14-14 28 0t28 0`, "none", K.blauw, 3);
  if (soort === "peritrich") for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI, sx = cx + Math.cos(a) * 44, sy = cy + Math.sin(a) * 18; uit += pad(`M${sx} ${sy}q${Math.cos(a) * 12} ${Math.sin(a) * 14} ${Math.cos(a) * 24} ${Math.sin(a) * 20}`, "none", K.blauw, 2.5); }
  return uit + t(cx, cy + 46, naam, { m: 15, vet: true });
};
const morf = (smal) => smal
  ? [["coccus", "coccen"], ["staaf", "staaf"], ["spirillum", "spirillum"], ["spirocheet", "spirocheet"], ["knop", "knopvormend"], ["draad", "filamenteus"]].map((v, i) => vorm(105 + (i % 2) * 210, 50 + Math.floor(i / 2) * 100, v[0], v[1])).join("")
  : [["coccus", "coccen"], ["staaf", "staaf"], ["spirillum", "spirillum"], ["spirocheet", "spirocheet"], ["knop", "knopvormend"], ["draad", "filamenteus"]].map((v, i) => vorm(100 + i * 152, 70, v[0], v[1])).join("");
const aanhang = (smal) => smal
  ? [["fimbriae", "fimbriae"], ["monotrich", "monotrich"], ["peritrich", "peritrich"]].map((v, i) => aanhangsel(210, 56 + i * 112, v[0], v[1])).join("")
  : [["fimbriae", "fimbriae: hechten"], ["monotrich", "monotrich: één flagel"], ["peritrich", "peritrich: rondom"]].map((v, i) => aanhangsel(180 + i * 300, 80, v[0], v[1])).join("");

const stip2 = (x, y, k) => bol(x, y, 7, k);
const vlak = (y) => membraan(40, y, 220);

export default {
  "celwand": { soort: "scene", breed: [960, 360, wanden(false)], smal: [420, 690, wanden(true)] },
  "bacterievormen": { soort: "scene", breed: [960, 120, morf(false)], smal: [420, 320, morf(true)] },
  "aanhangsels": { soort: "scene", breed: [960, 150, aanhang(false)], smal: [420, 350, aanhang(true)] },
  "transport": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Passief transport", kleur: "blauw", tekst: "Met de concentratiegradiënt mee, dus zonder energie. Osmose is hetzelfde, maar dan voor water.", beeld: vlak(96) + [0, 1, 2, 3].map(i => stip2(70 + i * 22, 46, "blauw")).join("") + stip2(150, 150, "blauw") + pijl(150, 60, 150, 140, K.blauw, 3) + t(150, 184, "hoog naar laag", { m: 14, vet: true }) },
    { kop: "Actief transport", kleur: "oranje", tekst: "Tegen de gradiënt in, dus mét energie. Uniport verplaatst één stof, symport twee dezelfde kant op, antiport twee tegengesteld.", beeld: vlak(96) + stip2(150, 150, "oranje") + pijl(150, 140, 150, 58, K.oranje, 3) + t(206, 100, "ATP", { m: 15, vet: true, k: K.oranje }) + [0, 1, 2, 3].map(i => stip2(70 + i * 22, 46, "oranje")).join("") + t(150, 184, "laag naar hoog", { m: 14, vet: true }) },
    { kop: "ABC-transporter", kleur: "groen", tekst: "Een bindingseiwit in het periplasma vangt de stof en geeft hem door; ATP levert de energie.", beeld: vlak(96) + stip2(150, 152, "groen") + bol(118, 152, 13, "paars") + pijl(150, 140, 150, 58, K.groen, 3) + t(206, 100, "ATP", { m: 15, vet: true, k: K.groen }) + t(150, 184, "eigen bindingseiwit", { m: 14, vet: true }) },
    { kop: "Groepstranslocatie", kleur: "paars", tekst: "De stof wordt tijdens het transport chemisch veranderd, bijvoorbeeld glucose tot glucose-6-fosfaat. Zo kan hij niet terug.", beeld: vlak(96) + stip2(150, 152, "paars") + pijl(150, 140, 150, 58, K.paars, 3) + stip2(150, 46, "rood") + bol(162, 38, 6, "oranje") + t(150, 184, "komt er anders uit", { m: 14, vet: true }) }] },
  "antibiotica-doelen": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Celwandsynthese", kleur: "oranje", tekst: "β-lactams zoals penicilline blokkeren de aanmaak van peptidoglycaan. De cel barst: bacteriolytisch.", beeld: t(150, 54, "peptidoglycaan", { m: 15, vet: true }) + laag(46, 84, 64, 40, "oranje", "") + laag(170, 84, 64, 40, "oranje", "") + lijn("M136 64v32M164 64v32", K.rood, 4) + t(150, 118, "gat", { m: 14, vet: true, k: K.rood }) + bacterie(150, 150, 150, 46) + t(150, 184, "muur blijft open", { m: 14, vet: true, k: K.rood }) },
    { kop: "Eiwitsynthese", kleur: "blauw", tekst: "Veel antibiotica binden aan de 30S- of de 50S-subeenheid van het bacteriële ribosoom. Dat van ons is 80S en blijft buiten schot.", beeld: ov(150, 86, 56, 22, "blauw") + t(150, 93, "50S", { m: 16, vet: true }) + ov(150, 124, 44, 16, "blauw") + t(150, 130, "30S", { m: 15, vet: true }) + lijn("M70 60l160 100M230 60l-160 100", K.rood, 4) + t(150, 180, "geen eiwit meer", { m: 14, vet: true, k: K.rood }) },
    { kop: "DNA en RNA", kleur: "groen", tekst: "Chinolonen remmen DNA-gyrase, rifampicine remt het RNA-polymerase.", beeld: pad("M60 110q22-34 44 0t44 0t44 0t44 0", "none", rand("groen"), 5) + pad("M60 128q22-34 44 0t44 0t44 0t44 0", "none", rand("groen"), 5) + lijn("M110 70l80 86M190 70l-80 86", K.rood, 4) + t(150, 182, "kopiëren stopt", { m: 14, vet: true, k: K.rood }) },
    { kop: "Celmembraan en foliumzuur", kleur: "paars", tekst: "Polymyxines slaan gaten in het membraan; sulfonamiden blokkeren de aanmaak van foliumzuur.", beeld: membraan(50, 100, 200, [[88, 126]]) + t(150, 100, "gat", { m: 15, vet: true, k: K.rood }) + t(150, 160, "foliumzuur ✗", { m: 16, vet: true, k: K.paars }) + t(150, 184, "cel lekt leeg", { m: 14, vet: true }) }] },
  "resistentie": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Afbreken", kleur: "rood", tekst: "Een enzym knipt het middel kapot, zoals β-lactamase en ESBL bij penicillines.", beeld: bol(90, 90, 20, "groen") + t(150, 96, "+", { m: 22, vet: true }) + ov(216, 90, 32, 20, "paars") + t(216, 96, "enzym", { m: 13, vet: true }) + pijl(150, 118, 150, 142, K.zacht, 2.5) + bol(126, 160, 12, "grijs") + bol(174, 160, 12, "grijs") + t(150, 184, "middel kapot", { m: 14, vet: true, k: K.rood }) },
    { kop: "Doelwit veranderen", kleur: "oranje", tekst: "De bacterie maakt een eiwit waar het middel niet meer op past. MRSA doet dat met het mecA-gen.", beeld: bol(94, 100, 22, "groen") + vak(190, 70, 60, 26, "blauw", 4) + vak(190, 118, 60, 26, "oranje", 4) + t(220, 162, "past niet meer", { m: 13, vet: true }) + lijn("M124 100H184", K.rood, 3) + t(150, 184, "ander eiwit", { m: 14, vet: true, k: K.oranje }) },
    { kop: "Effluxpomp", kleur: "blauw", tekst: "Een pomp in het membraan gooit het middel er weer uit voordat het kan werken.", beeld: vlak(110) + vak(134, 78, 32, 64, "blauw", 6) + bol(150, 160, 11, "groen") + pijl(150, 150, 150, 66, K.blauw, 3) + t(150, 184, "eruit gepompt", { m: 14, vet: true, k: K.blauw }) },
    { kop: "Minder doorlaten", kleur: "paars", tekst: "Minder of andere porines in de buitenmembraan, zodat het middel niet binnenkomt.", beeld: membraan(50, 110, 200) + bol(150, 50, 12, "groen") + pijl(150, 64, 150, 88, K.zacht, 3) + lijn("M126 96h48", K.rood, 5) + t(150, 184, "komt niet binnen", { m: 14, vet: true, k: K.paars }) }] },
};
