// Figuren bij "DNA kraak de code", Les 14. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, stip, pijl, vak, bol, vol, rand } from "./stijl.js";

const tweepijl = (x1, y1, x2, y2, k, d = 3) => pijl(x1, y1, x2, y2, k, d) + pijl(x2, y2, x1, y1, k, d);

function basen(smal) {
  const s = smal ? 0.62 : 1, L = smal ? 16 : 70, R = smal ? 232 : 390, bb = smal ? 172 : 200, y0 = smal ? 54 : 56, h = smal ? 150 : 180;
  const by = (i) => y0 + 40 * s + i * (h - 80 * s);
  const bas = (x, y, L2, k) => bol(x, y, smal ? 24 : 30, k) + t(x, y + (smal ? 8 : 10), L2, { m: smal ? 20 : 26, vet: true });
  const cx1 = L + bb / 2, cx2 = R + bb / 2;
  const m = smal ? 14 : 17;
  return vak(L, y0, bb, h, "grijs", 10) + t(cx1, y0 - 12, "purines", { m: m + 1, vet: true }) + vak(R, y0, bb, h, "grijs", 10) + t(cx2, y0 - 12, "pyrimidines", { m: m + 1, vet: true })
    + bas(cx1, by(0), "A", "blauw") + bas(cx1, by(1), "G", "blauw") + bas(cx2, by(0), "C", "roze") + bas(cx2, by(1), "T", "roze")
    + tweepijl(cx1, by(0) + 34, cx1, by(1) - 34, K.blauw) + tweepijl(cx2, by(0) + 34, cx2, by(1) - 34, K.blauw)
    + tweepijl(cx1 + 34, by(0), cx2 - 34, by(0), K.paars) + tweepijl(cx1 + 34, by(1), cx2 - 34, by(1), K.paars)
    + tweepijl(cx1 + 28, by(0) + 18, cx2 - 28, by(1) - 18, K.paars, 2.5) + tweepijl(cx1 + 28, by(1) - 18, cx2 - 28, by(0) + 18, K.paars, 2.5)
    + t(cx1 - (smal ? 30 : 44), (by(0) + by(1)) / 2, "transitie", { m, anker: "r", vet: true, k: K.blauw })
    + t(cx2 + (smal ? 30 : 44), (by(0) + by(1)) / 2, "transitie", { m, anker: "l", vet: true, k: K.blauw })
    + t((cx1 + cx2) / 2, y0 + h + (smal ? 40 : 48), "transversie: van de ene groep naar de andere", { m, vet: true, k: K.paars });
}

function hgvs(smal) {
  const delen = [["OX176218.1", "de referentie", "grijs"], [":", "", ""], ["c.", "coderend DNA", "blauw"], ["301", "positie", "groen"], ["A", "referentiebase", "oranje"], [">", "", ""], ["G", "jouw base", "rood"]];
  const m = smal ? 15 : 19, br = smal ? [120, 14, 36, 46, 30, 16, 30] : [190, 18, 56, 70, 44, 24, 44];
  let x = smal ? 20 : 90, y = smal ? 70 : 90, uit = "", i = 0, beurt = 0;
  for (const [tekst, label, k] of delen) {
    const b = br[i++];
    if (k) { uit += vak(x, y, b, 48, k, 6) + t(x + b / 2, y + 32, tekst, { m: m + 3, vet: true });
      const ly = y + 76 + (beurt++ % 2) * (smal ? 34 : 30);
      uit += lijn(`M${x + b / 2} ${y + 52}V${ly - 16}`, K.zacht, 2, stip) + t(x + b / 2, ly, label, { m, vet: true }); }
    else uit += t(x + b / 2, y + 32, tekst, { m: m + 4, vet: true });
    x += b + (smal ? 5 : 10);
  }
  return uit + t(smal ? 20 : 90, (smal ? 70 : 90) - 26, "Elke HGVS-code is opgebouwd uit vaste onderdelen:", { m, anker: "l" });
}

function intronPos(smal) {
  const x = smal ? 20 : 80, b = smal ? 376 : 800, y = smal ? 90 : 96, h = 36;
  const dl = [0.3, 0.52], E = [[0, 0.3, "exon 1"], [0.52, 1, "exon 2"]];
  const px = (f) => x + b * f, m = smal ? 13 : 16;
  let uit = E.map(([a, c, naam]) => `<rect x="${px(a)}" y="${y}" width="${px(c) - px(a)}" height="${h}" rx="4" fill="${vol("blauw")}" stroke="${rand("blauw")}"/>` + t((px(a) + px(c)) / 2, y + 24, naam, { m: m + 1, vet: true })).join("");
  uit += lijn(`M${px(dl[0])} ${y + h / 2}H${px(dl[1])}`, K.zacht, 3);
  uit += t(px(0.3), y + h + 20, "c.701", { m, vet: true }) + t(px(0.41), y + h + 20, "intron", { m, vet: true, k: K.zacht }) + t(px(0.52), y + h + 20, "c.702", { m, vet: true });
  uit += lijn(`M${px(0.355)} ${y - 10}V${y + h + 8}`, K.groen, 3) + t(px(0.355) - 8, y - 16, "c.701+76", { m: m + 1, anker: "r", vet: true, k: "#22693a" });
  uit += lijn(`M${px(0.47)} ${y - 10}V${y + h + 8}`, K.oranje, 3) + t(px(0.47) + 8, y - 16, "c.702−55", { m: m + 1, anker: "l", vet: true, k: "#8f3d1e" });
  uit += pijl(px(0.3), y + h + 48, px(0.355), y + h + 48, K.groen, 2.5) + t(px(0.33), y + h + 70, "vooruit tellen", { m, vet: true, k: "#22693a" });
  uit += pijl(px(0.52), y + h + 48, px(0.47), y + h + 48, K.oranje, 2.5) + t(px(0.49), y + h + 70, "terugtellen", { m, vet: true, k: "#8f3d1e" });
  return uit + t(x, y - 52, "In een c.-notatie tellen alleen de exonposities mee.", { m: m + 2, anker: "l", vet: true })
    + t(x, y - 32, "Een intronpositie geef je dus aan vanaf de dichtstbijzijnde exonpositie.", { m: m + 1, anker: "l" });
}

export default {
  "transitie-transversie": { soort: "scene", breed: [960, 330, basen(false)], smal: [420, 300, basen(true)] },
  "hgvs-opbouw": { soort: "scene", breed: [960, 230, hgvs(false)], smal: [420, 220, hgvs(true)] },
  "intronpositie": { soort: "scene", breed: [960, 260, intronPos(false)], smal: [420, 260, intronPos(true)] },
  "dup-of-ins": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Duplicatie", kleur: "groen", tekst: "De toegevoegde base is een kopie van wat er direct voor staat. HGVS noemt dat een dup.", beeld: [..."ATGCCC"].map((L, i) => vak(50 + i * 34, 50, 30, 30, "grijs", 4) + t(65 + i * 34, 72, L, { m: 16, vet: true })).join("") + pijl(150, 92, 150, 110, K.zacht, 2.5) + [..."ATGCCCC"].map((L, i) => vak(33 + i * 34, 120, 30, 30, i === 6 ? "groen" : "grijs", 4) + t(48 + i * 34, 142, L, { m: 16, vet: true })).join("") + t(150, 180, "c.6dup", { m: 17, vet: true, k: "#22693a" }) },
    { kop: "Insertie", kleur: "blauw", tekst: "De toegevoegde base is géén kopie van de buurbase. Pas dan schrijf je ins.", beeld: [..."ATGCCC"].map((L, i) => vak(50 + i * 34, 50, 30, 30, "grijs", 4) + t(65 + i * 34, 72, L, { m: 16, vet: true })).join("") + pijl(150, 92, 150, 110, K.zacht, 2.5) + [..."ATGCCAC"].map((L, i) => vak(33 + i * 34, 120, 30, 30, i === 5 ? "blauw" : "grijs", 4) + t(48 + i * 34, 142, L, { m: 16, vet: true })).join("") + t(150, 180, "c.5_6insA", { m: 17, vet: true, k: K.blauw }) }] },
};
