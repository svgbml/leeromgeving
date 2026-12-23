// Figuren bij "DNA kraak de code", Les 11. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, streng, ster, gel, grafiek, vol, rand } from "./stijl.js";

const poppetje = (x, y, k = "grijs", s = .8) => bol(x, y - 14 * s, 8 * s, k) + lijn(`M${x} ${y - 6 * s}V${y + 10 * s}M${x - 9 * s} ${y + 1 * s}H${x + 9 * s}M${x} ${y + 10 * s}l-7 ${12 * s}M${x} ${y + 10 * s}l7 ${12 * s}`, K.inkt, 2.2);
const record = (x, y, b = 70, k = "blauw") => vak(x, y, b, 18, k, 3);

function liniaal(smal) {
  const x = smal ? 24 : 70, b = smal ? 360 : 820, y = smal ? 120 : 110;
  const p = (n) => x + b * (n - 1000) / 1000;
  const F = p(1240), Re = p(1735), Rs = p(1716);
  const m = smal ? 14 : 16;
  return `<rect x="${x}" y="${y}" width="${b}" height="20" rx="4" fill="#eef2f7" stroke="${K.zacht}"/>`
    + [1000, 1250, 1500, 1750, 2000].map(n => lijn(`M${p(n)} ${y + 20}v8`, K.zacht, 2) + t(p(n), y + 44, n, { m: 12 })).join("")
    + `<rect x="${F}" y="${y - 2}" width="${p(1259) - F}" height="24" rx="4" fill="${vol("groen")}" stroke="${rand("groen")}"/>` + t(F + 20, y - 14, "forward", { m: m - 2, vet: true, k: "#22693a" })
    + `<rect x="${Rs}" y="${y - 2}" width="${Re - Rs}" height="24" rx="4" fill="${vol("rood")}" stroke="${rand("rood")}"/>` + t(Rs + 10, y - 14, "reverse", { m: m - 2, vet: true, k: "#9a2f2a" })
    + lijn(`M${F} ${y + 66}H${Re}M${F} ${y + 60}v12M${Re} ${y + 60}v12`, K.oranje, 2.5)
    + t((F + Re) / 2, y + 92, "1735 − 1240 + 1 = 496 bp", { m: m + 2, vet: true, k: "#8f3d1e" })
    + t(x, y - 46, "Tel vanaf de eerste base van de forward-primer", { m, anker: "l" })
    + t(x, y - 26, "tot en met de laatste base van de reverse-bindplaats.", { m, anker: "l" });
}

const piek = (x, h, k) => lijn(`M${x - 9} 150C${x - 4} 150 ${x - 4} ${150 - h} ${x} ${150 - h}C${x + 4} ${150 - h} ${x + 4} 150 ${x + 9} 150`, k, 3);

export default {
  "amelogenine-test": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Op agarosegel", kleur: "rood", tekst: "321 en 327 bp liggen 6 bp uit elkaar. Dat zie je op een gel niet: man en vrouw geven één band.", beeld: gel(60, 26, 180, 120, [["XX", [[0.46, 1]]], ["XY", [[0.46, 1]]]]) + t(150, 172, "niet te onderscheiden", { m: 15, vet: true, k: K.rood }) },
    { kop: "Op capillaire elektroforese", kleur: "groen", tekst: "Die scheidt tot op één basenpaar. De XY-piek valt uiteen in 321 en 327 bp.", beeld: lijn("M40 150H270", K.zacht, 2) + piek(108, 72, K.blauw) + t(108, 64, "321", { m: 13, vet: true, k: K.blauw }) + piek(186, 72, K.blauw) + piek(204, 66, K.paars) + t(186, 60, "321", { m: 13, vet: true, k: K.blauw }) + t(214, 70, "327", { m: 13, vet: true, k: K.paars }) + t(108, 168, "XX", { m: 15, vet: true }) + t(196, 168, "XY", { m: 15, vet: true }) }] },
  "genbank-refseq": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "GenBank: een archief", kleur: "blauw", tekst: "Iedereen levert aan en blijft eigenaar van zijn record. Voor één gen kunnen er honderden records zijn.", beeld: [50, 110, 170, 230].map(x => poppetje(x, 48)).join("") + [40, 40, 40, 40].map((_, i) => pijl(50 + i * 60, 76, 50 + i * 60, 96, K.zacht, 2)).join("") + [["blauw", 20], ["blauw", 112], ["blauw", 204]].map(([k, x]) => record(x, 104, 76, k)).join("") + [["blauw", 20], ["blauw", 112], ["blauw", 204]].map(([k, x]) => record(x, 128, 76, k)).join("") + t(150, 172, "veel, deels dubbel", { m: 15, vet: true }) },
    { kop: "RefSeq: één referentie", kleur: "paars", tekst: "NCBI maakt er met curatie één betrouwbaar record van, en houdt dat zelf bij.", beeld: [50, 110, 170, 230].map(x => poppetje(x, 48)).join("") + [0, 1, 2, 3].map(i => pijl(50 + i * 60, 76, 146, 96, K.zacht, 2)).join("") + ster(150, 118, 13, "oranje") + record(90, 134, 120, "paars") + t(150, 147, "één record", { m: 13, vet: true }) + t(150, 184, "niet-redundant, gecureerd", { m: 14, vet: true, k: K.paars }) }] },
  "ortholoog-paraloog": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Paralogen: genduplicatie", kleur: "oranje", tekst: "Het gen wordt binnen hetzelfde genoom gekopieerd. De twee kopieën zitten dus in één soort.", beeld: vak(40, 40, 220, 150, "grijs", 8) + t(150, 62, "één soort", { m: 14, vet: true }) + record(110, 78, 80, "blauw") + t(150, 91, "gen A", { m: 12, vet: true }) + pijl(140, 104, 96, 132, K.zacht, 2.5) + pijl(160, 104, 204, 132, K.zacht, 2.5) + record(62, 140, 70, "oranje") + t(97, 153, "A1", { m: 12, vet: true }) + record(170, 140, 70, "oranje") + t(205, 153, "A2", { m: 12, vet: true }) },
    { kop: "Orthologen: soortvorming", kleur: "groen", tekst: "De soort splitst, en elke tak houdt zijn kopie van hetzelfde gen. De twee zitten in verschillende soorten.", beeld: record(110, 44, 80, "blauw") + t(150, 57, "gen A", { m: 12, vet: true }) + pijl(140, 68, 90, 100, K.zacht, 2.5) + pijl(160, 68, 210, 100, K.zacht, 2.5) + vak(24, 106, 118, 76, "grijs", 7) + t(83, 126, "soort 1", { m: 13, vet: true }) + record(48, 136, 70, "groen") + vak(158, 106, 118, 76, "grijs", 7) + t(217, 126, "soort 2", { m: 13, vet: true }) + record(182, 136, 70, "groen") }] },
  "amplicon-rekenen": { soort: "scene", breed: [960, 300, liniaal(false)], smal: [420, 300, liniaal(true)] },
};
