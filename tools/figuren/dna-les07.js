// Figuren bij "DNA kraak de code", Les 7. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, streng, rna, enzym, antistof, gel, schaduw, vol, rand } from "./stijl.js";

const strook = (x, y, b, h, k, kop) => vak(x, y, b, h, k, 4) + t(x + b / 2, y + h / 2 + 5, kop, { m: 14, vet: true });
/** Stapel voor capillair blotten, van onder naar boven. */
function stapel(smal) {
  const x = smal ? 20 : 150, b = smal ? 250 : 300, L = x + b + 16;
  const rijen = [["Gewicht", "grijs", 30], ["Stapel papieren handdoeken", "geel", 46], ["Membraan", "roze", 24], ["Gel", "blauw", 26], ["Dikke filterpapieren brug", "groen", 24]];
  let y = smal ? 40 : 30, uit = "";
  for (const [naam, k, h] of rijen) { uit += strook(x, y, b, h, k, naam); y += h + 8; }
  const by = y + 6;
  uit += vak(x - 30, by, b + 60, 54, "blauw", 6) + t(x + b / 2, by + 32, "bufferbak", { m: 14, vet: true });
  uit += pijl(x - 14, by, x - 14, 44, K.oranje, 3) + pijl(x + b + 14, by, x + b + 14, 44, K.oranje, 3);
  const ty = smal ? by + 76 : 40, tm = smal ? 15 : 17, tx = smal ? 20 : L + 40;
  uit += t(tx, ty, "De buffer wordt omhoog gezogen", { m: tm, anker: "l", vet: true })
    + t(tx, ty + tm * 1.5, "door de stapel handdoeken.", { m: tm, anker: "l" })
    + t(tx, ty + tm * 3.2, "Onderweg neemt hij het DNA", { m: tm, anker: "l" })
    + t(tx, ty + tm * 4.7, "uit de gel mee naar het membraan,", { m: tm, anker: "l" })
    + t(tx, ty + tm * 6.2, "op precies dezelfde plek.", { m: tm, anker: "l" })
    + t(tx, ty + tm * 8, "Duurt 6 tot 24 uur.", { m: tm, anker: "l", vet: true, k: K.blauw });
  return uit;
}
/** Duplex met een paar basenparen; mis = aantal mismatches dat als kruisje komt. */
function paring(x, y, n, mis, kleur) {
  let uit = lijn(`M${x} ${y}H${x + n * 20}`, K.zacht, 3) + lijn(`M${x} ${y + 44}H${x + n * 20}`, K.zacht, 3);
  for (let i = 0; i < n; i++) { const cx = x + 10 + i * 20, fout = i >= n - mis;
    uit += fout ? lijn(`M${cx - 5} ${y + 14}l10 16M${cx + 5} ${y + 14}l-10 16`, K.rood, 2.5) : lijn(`M${cx} ${y + 4}V${y + 40}`, kleur, 2.5); }
  return uit;
}

export default {
  "blots": { soort: "panelen", panelen: [
    { kop: "Southern: DNA", kleur: "blauw", tekst: "Je zoekt één DNA-fragment tussen duizenden andere. De probe is enkelstrengs DNA.", beeld: streng(40, 60, 220, { k: "blauw" }) + t(150, 44, "doel: DNA op het membraan", { m: 13 }) + streng(70, 120, 120, { k: "groen" }) + t(130, 150, "ssDNA-probe", { m: 14, vet: true }) + [0, 1, 2, 3, 4, 5].map(i => lijn(`M${78 + i * 22} ${74}V${114}`, K.zacht, 2)).join("") },
    { kop: "Northern: RNA", kleur: "paars", tekst: "Zelfde idee, maar je meet of een gen wordt afgelezen. De probe is enkelstrengs RNA.", beeld: rna(40, 64, 220) + t(150, 44, "doel: RNA op het membraan", { m: 13 }) + rna(70, 124, 120) + t(130, 154, "ssRNA-probe", { m: 14, vet: true }) },
    { kop: "Western: eiwit", kleur: "oranje", tekst: "Hier gaat het om het eiwit zelf. De probe is een antilichaam. Komt terug in de eiwitmodule.", beeld: enzym(150, 72, "eiwit", "oranje", 1.1) + antistof(150, 140, 1.1) + t(150, 178, "antilichaam herkent het eiwit", { m: 13 }) }] },
  "capillair-blotten": { soort: "scene", breed: [960, 320, stapel(false)], smal: [420, 560, stapel(true)] },
  "probe-maken": { soort: "stappen", panelen: [
    { kop: "Nick translation", tekst: "DNase I maakt nicks. Polymerase I eet de oude streng op en legt er een gelabelde voor terug.", beeld: streng(20, 50, 260, { k: "blauw" }) + lijn("M120 40V62", K.rood, 3) + t(120, 32, "nick", { m: 12, vet: true, k: K.rood }) + enzym(60, 104, "DNase I", "grijs", .75) + enzym(210, 104, "pol I", "paars", .75) + streng(20, 150, 100, { k: "blauw" }) + streng(120, 150, 160, { k: "groen" }) + pijl(126, 136, 270, 136, "#22693a", 2.5) + t(200, 180, "nieuw en gelabeld", { m: 13, vet: true, k: "#22693a" }) },
    { kop: "Random priming", tekst: "Je denatureert het DNA en laat willekeurige zesmeren binden. Klenow verlengt ze met gelabelde dNTP's.", beeld: streng(20, 48, 260, { k: "oranje", kant: -1 }) + [30, 110, 190].map(x => streng(x, 92, 40, { k: "groen" }) + pijl(x + 44, 92, x + 74, 92, "#22693a", 2.5)).join("") + t(150, 126, "random hexameren", { m: 13, vet: true }) + enzym(150, 160, "Klenow", "paars", .8) },
    { kop: "In-vitrotranscriptie", tekst: "Je zet je stuk DNA tussen twee promotoren in een vector en schrijft het over naar RNA.", beeld: vak(24, 54, 252, 36, "blauw", 5) + t(60, 78, "SP6", { m: 13, vet: true }) + t(150, 78, "jouw DNA", { m: 14, vet: true }) + t(246, 78, "T7", { m: 13, vet: true }) + pijl(84, 112, 230, 112, K.paars, 3) + rna(60, 140, 180) + t(150, 176, "ssRNA-probe, antisense", { m: 13, vet: true, k: K.paars }) }] },
  "stringentie": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Lage stringentie", kleur: "oranje", tekst: "Lage temperatuur, veel zout. Ook een probe die niet helemaal past blijft hangen: meer achtergrond.", beeld: paring(70, 48, 8, 2, K.blauw) + t(150, 122, "blijft plakken", { m: 15, vet: true, k: "#8f3d1e" }) + t(150, 150, "lage T, hoog [NaCl]", { m: 14 }) + t(150, 176, "weinig formamide", { m: 14 }) },
    { kop: "Hoge stringentie", kleur: "groen", tekst: "Hoge temperatuur, weinig zout. Alleen een probe die goed past blijft zitten: schoon signaal.", beeld: paring(70, 48, 8, 0, "#22693a") + t(150, 122, "alleen een goede match", { m: 15, vet: true, k: "#22693a" }) + t(150, 150, "hoge T, laag [NaCl]", { m: 14 }) + t(150, 176, "meer formamide", { m: 14 }) }] },
};
