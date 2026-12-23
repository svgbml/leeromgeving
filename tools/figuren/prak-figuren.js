// Extra figuren bij "Eiwitten in de praktijk". Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, ov, pad, antistof, klodder, vol, rand } from "./stijl.js";

const bacil = (x, y, k = "rood") => ov(x, y, 14, 8, k);
const afweercel = (x, y, k, naam, r = 22) => bol(x, y, r, k) + bol(x - r / 3, y - r / 4, r / 2.6, "grijs") + (naam ? t(x, y + r + 16, naam, { m: 13, vet: true }) : "");

function antiFig(smal) {
  const m = smal ? 13 : 15, cx = smal ? 140 : 320, cy = smal ? 112 : 118, s = smal ? 1.25 : 1.6;
  const lab = (x, y, tekst, nx, ny, k = K.inkt) => lijn(`M${x} ${y}L${nx} ${ny}`, K.zacht, 1.4) + bol(nx, ny, 3, "grijs") + t(x, y, tekst, { m, vet: true, anker: x < nx ? "r" : "l", k });
  let uit = antistof(cx, cy, "blauw", s);
  uit += bacil(cx - 40 * s, cy - 42 * s, "groen") + bacil(cx + 40 * s, cy - 42 * s, "groen");
  uit += lab(cx - 70 * s, cy - 54 * s, "antigeen", cx - 44 * s, cy - 44 * s, "#22693a");
  uit += lab(cx + 76 * s, cy - 24 * s, "variabel deel: past op één antigeen", cx + 30 * s, cy - 26 * s);
  uit += lab(cx + 76 * s, cy + 30 * s, "constant deel: hieraan herkennen afweercellen hem", cx + 6 * s, cy + 24 * s);
  return uit;
}

export default {
  "afweerlinies": { soort: "stappen", panelen: [
    { kop: "Barrières", tekst: "Huid, slijmvliezen, maagzuur, traanvocht en de bacteriën die er al zitten. Wat hier blijft, wordt nooit een infectie.", beeld: vak(40, 70, 220, 26, "oranje", 6) + t(150, 88, "huid en slijmvlies", { m: 14, vet: true }) + [0, 1, 2].map(i => bacil(78 + i * 72, 52)).join("") + [0, 1, 2].map(i => lijn(`M${78 + i * 72} 62v6`, K.rood, 2.5)).join("") + t(150, 132, "komt er niet door", { m: 15, vet: true, k: K.oranje }) + t(150, 176, "altijd aanwezig", { m: 14, vet: true }) },
    { kop: "Aangeboren afweer", tekst: "Fagocyten, natural killer-cellen, complement en koorts. Snel, maar niet kieskeurig: dezelfde reactie op elke indringer.", beeld: afweercel(104, 92, "blauw", "fagocyt") + bacil(168, 84) + pijl(130, 90, 152, 86, K.blauw, 2.5) + afweercel(220, 92, "paars", "NK-cel", 18) + t(150, 176, "snel, niet specifiek", { m: 14, vet: true, k: K.blauw }) },
    { kop: "Adaptieve afweer", tekst: "T- en B-cellen herkennen één bepaald antigeen. Langzaam op gang, maar precies, en het onthoudt wat het eerder zag.", beeld: afweercel(92, 86, "groen", "T-cel", 20) + afweercel(208, 86, "oranje", "B-cel", 20) + antistof(150, 140, "blauw", .62) + t(150, 176, "traag, maar precies", { m: 14, vet: true, k: "#22693a" }) }] },
  "antilichaam": { soort: "scene", breed: [960, 240, antiFig(false)], smal: [420, 240, antiFig(true)] },
  "t-cel-of-b-cel": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "T-cellen", kleur: "groen", tekst: "Werken cel tot cel. De helper-T-cel zet de rest aan het werk; de cytotoxische T-cel doodt lichaamscellen die besmet zijn.", beeld: afweercel(84, 78, "groen", "helper", 20) + pijl(110, 86, 150, 100, K.groen, 2.5) + afweercel(196, 108, "blauw", "cytotoxisch", 20) + ov(196, 58, 26, 16, "grijs") + lijn("M196 76v10", K.rood, 3) + t(196, 36, "zieke cel", { m: 12, vet: true }) + t(150, 178, "cellulaire afweer", { m: 14, vet: true, k: "#22693a" }) },
    { kop: "B-cellen", kleur: "oranje", tekst: "Werken via antilichamen die vrij door het bloed zweven. Die plakken aan de indringer zodat die geneutraliseerd of opgeruimd wordt.", beeld: afweercel(78, 78, "oranje", "plasmacel", 20) + [0, 1, 2].map(i => antistof(150 + i * 46, 70 + (i % 2) * 20, "blauw", .55)).join("") + bacil(206, 140, "rood") + bacil(152, 146, "rood") + t(150, 178, "humorale afweer", { m: 14, vet: true, k: "#8f3d1e" }) }] },
};
