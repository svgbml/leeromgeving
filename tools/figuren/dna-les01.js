// Figuren bij "DNA kraak de code", Les 1. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, ja, nee, bol, ov, helix, gen, blok, klodder, bacterie, chromosoom, ring, boog, pad, rand, vol } from "./stijl.js";

const eiwit = (x, y, n) => Array.from({ length: n }, (_, i) => klodder(x + i * 34, y, .5, "groen")).join("");
const exonen = (x, y, met7) => blok(x, y, 46, "6", "blauw") + (met7 ? blok(x + 46, y, 46, "7", "geel") : "") + blok(x + (met7 ? 92 : 46), y, 46, "8", "blauw");
const virus = (x, y, r = 26) => pad(`M${x} ${y - r}l${r * .87} ${r / 2}v${r}l${-r * .87} ${r / 2}l${-r * .87} ${-r / 2}v${-r}z`, vol("paars"), rand("paars"), 2) + lijn(`M${x - 12} ${y}q6-10 12 0t12 0`, K.oranje, 3.5);

export default {
  "sma": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Gezond", kleur: "groen", tekst: "SMN1 levert genoeg SMN-eiwit. SMN2 is een reservegen en voegt weinig toe.", beeld: gen(20, 50, 110, "SMN1", "blauw") + pijl(138, 50, 172, 50) + eiwit(196, 52, 3) + gen(20, 120, 110, "SMN2", "paars") + pijl(138, 120, 172, 120) + eiwit(196, 122, 1) + t(230, 168, "SMN-eiwit", { vet: true }) },
    { kop: "SMA", kleur: "rood", tekst: "SMN1 ontbreekt of is defect. SMN2 alleen maakt te weinig eiwit.", beeld: gen(20, 50, 110, "SMN1", "grijs") + nee(196, 50, 14) + gen(20, 120, 110, "SMN2", "paars") + pijl(138, 120, 172, 120) + eiwit(196, 122, 1) + t(222, 168, "te weinig eiwit", { vet: true }) },
    { kop: "Zolgensma: nieuw gen", kleur: "blauw", tekst: "Een AAV9-vector brengt een werkende kopie van SMN1 naar de cel.", beeld: virus(52, 66) + t(52, 116, "AAV9", { vet: true }) + pijl(86, 66, 112, 66) + gen(118, 66, 76, "SMN1", "blauw") + pijl(202, 66, 224, 66) + eiwit(246, 50, 1) + eiwit(262, 84, 1) + t(150, 160, "het gen wordt aangevuld", { vet: true }) },
    { kop: "Spinraza: betere splicing", kleur: "paars", tekst: "Een antisense-oligo bindt het pre-mRNA van SMN2. Exon 7 blijft nu behouden.", beeld: t(14, 45, "zonder", { anker: "l" }) + exonen(80, 40, false) + nee(256, 40, 12) + t(14, 105, "met", { anker: "l" }) + exonen(80, 100, true) + ja(256, 100, 12) + t(150, 160, "exon 7 zit weer in het mRNA", { vet: true }) }] },
  "dna-modificatie": { soort: "panelen", panelen: [
    { kop: "Stier Herman", tekst: "Menselijk gen in het rund. Doel: dochters met lactoferrine in de melk.", beeld: helix(40, 48, 120) + t(222, 53, "humaan gen", { vet: true }) + pijl(100, 68, 100, 96) + ov(100, 134, 58, 28, "bruin") + bol(164, 116, 17, "geel") + lijn("M154 101l-8-11M174 101l8-11", "#94680a", 4) + lijn("M66 156v22M84 160v18M118 160v18M134 156v22", "#5b6b7a", 5) + t(238, 150, "transgeen", { vet: true }) },
    { kop: "Aedes aegypti", tekst: "Twee genen: één remt vrouwelijke nakomelingen, één laat de mug oplichten.", beeld: ov(150, 62, 44, 9, "grijs") + bol(200, 58, 10, "grijs") + lijn("M209 61l24 14", "#5b6b7a", 2.5) + ov(134, 40, 32, 9, "blauw", 'opacity=".6" transform="rotate(24 134 40)"') + lijn("M130 70l-16 26M148 71l-4 27M166 70l12 26", "#5b6b7a", 2.5) + gen(20, 140, 124, "zelfbeperkend", "rood", { m: 12 }) + gen(156, 140, 124, "fluorescent", "groen", { m: 12 }) },
    { kop: "Insuline uit microben", tekst: "E. coli of gist krijgt het insulinegen en maakt het eiwit in een tank.", beeld: bacterie(112, 88, 180, 92, chromosoom(-46, 0, 1.2) + ring(34, 0, 22) + boog(34, 0, 22, -40, 60, "oranje", 10, false)) + pijl(206, 88, 230, 88) + eiwit(256, 66, 1) + eiwit(256, 104, 1) + t(112, 164, "plasmide met insulinegen", { vet: true }) }] },
};
