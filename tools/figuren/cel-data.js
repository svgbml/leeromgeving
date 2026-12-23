// Figuren bij de datavaardigheden-lessen van "De cel". Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, pad, stip, vol, rand } from "./stijl.js";

const atoom = (x, y, naam, r = 15, k = "blauw") => bol(x, y, r, k) + t(x, y + r / 2.6, naam, { m: r + 2, vet: true });
const band = (x1, y1, x2, y2) => lijn(`M${x1} ${y1}L${x2} ${y2}`, K.inkt, 3);
const paar = (x, y, hoek) => { const a = hoek * Math.PI / 180, dx = Math.cos(a) * 5, dy = Math.sin(a) * 5; return bol(x - dx, y - dy, 4, "oranje") + bol(x + dx, y + dy, 4, "oranje"); };

/** Eén molecuulvorm met bindingen en eventuele vrije elektronenparen. */
function vorm(cx, cy, soort, m) {
  const C = (n, k = "teal") => atoom(cx, cy, n, 17, k), B = (dx, dy, n) => band(cx, cy, cx + dx, cy + dy) + atoom(cx + dx, cy + dy, n, 13, "blauw");
  const V = {
    lineair: [C("C"), B(-44, 0, "O"), B(44, 0, "O"), "Lineair", "180°", "CO₂"],
    vlak: [C("B"), B(0, -40, "F"), B(-35, 20, "F"), B(35, 20, "F"), "Trigonaal vlak", "120°", "BF₃"],
    tetra: [C("C"), B(0, -40, "H"), B(-38, 16, "H"), B(38, 16, "H"), B(0, 34, "H"), "Tetraëder", "109,5°", "CH₄"],
    piramide: [C("N"), paar(cx, cy - 26, 0), B(0, 34, "H"), B(-36, 14, "H"), B(36, 14, "H"), "Trigonaal piramidaal", "107°", "NH₃"],
    gebogen: [C("O"), paar(cx - 10, cy - 24, 60), paar(cx + 10, cy - 24, 120), B(-34, 26, "H"), B(34, 26, "H"), "Gebogen", "104,5°", "H₂O"],
  }[soort];
  const [naam, hoek, vb] = V.slice(-3);
  return V.slice(0, -3).join("") + t(cx, cy + 68, naam, { m, vet: true }) + t(cx, cy + 68 + m * 1.3, `${vb} · ${hoek}`, { m: m - 1, k: K.zacht });
}
const vormen = (smal) => ["lineair", "vlak", "tetra", "piramide", "gebogen"].map((v, i) => smal
  ? vorm(106 + (i % 2) * 208, 60 + Math.floor(i / 2) * 136, v, 13)
  : vorm(100 + i * 190, 76, v, 15)).join("");

function interval(smal) {
  const m = smal ? 12 : 14, x = smal ? 30 : 90, b = smal ? 360 : 780, n = 20;
  const mu = x + b * 0.5;
  let uit = lijn(`M${mu} ${smal ? 34 : 40}V${smal ? 34 : 40}`, K.zacht, 2);
  uit += lijn(`M${mu} ${smal ? 44 : 52}V${smal ? 44 : 52}`, K.zacht, 2);
  uit += lijn(`M${mu} ${smal ? 40 : 48}V${(smal ? 40 : 48) + n * (smal ? 11 : 12) + 10}`, K.rood, 2.5, stip);
  uit += t(mu, smal ? 30 : 36, "echte waarde in de populatie", { m, vet: true, k: K.rood });
  const breedtes = [.17, .13, .15, .11, .16, .12, .14, .18, .12, .15, .13, .16, .11, .14, .12, .17, .13, .15, .12, .14];
  const mid = [.5, .45, .55, .48, .52, .46, .54, .47, .53, .5, .46, .54, .49, .51, .47, .53, .46, .54, .5, .3];
  for (let i = 0; i < n; i++) {
    const y = (smal ? 52 : 62) + i * (smal ? 11 : 12), a = x + b * (mid[i] - breedtes[i] / 2), c = x + b * (mid[i] + breedtes[i] / 2);
    const raak = a < mu && c > mu;
    uit += lijn(`M${a} ${y}H${c}M${a} ${y - 4}v8M${c} ${y - 4}v8`, raak ? K.blauw : K.rood, raak ? 2.5 : 3);
  }
  return uit + t(x, (smal ? 52 : 62) + n * (smal ? 11 : 12) + (smal ? 22 : 26), "20 steekproeven, elk met een 95%-interval: 19 bevatten de echte waarde, 1 niet.", { m, anker: "l", vet: true });
}

const deeltje = (x, y, heel) => heel ? vak(x - 17, y - 11, 34, 22, "grijs", 5) + t(x, y + 5, "HA", { m: 13, vet: true }) : bol(x - 11, y, 9, "rood") + bol(x + 11, y, 9, "blauw") + t(x - 11, y + 4, "H", { m: 11, vet: true }) + t(x + 11, y + 4, "A", { m: 11, vet: true });

export default {
  "vsepr": { soort: "scene", breed: [960, 190, vormen(false)], smal: [420, 360, vormen(true)] },
  "betrouwbaarheidsinterval": { soort: "scene", breed: [960, 330, interval(false)], smal: [420, 320, interval(true)] },
  "meetniveaus": { soort: "stappen", kolommen: 2, panelen: [
    { kop: "Nominaal", tekst: "Namen zonder volgorde. Je kunt alleen tellen hoe vaak iets voorkomt.", beeld: [["bloedgroep A", "blauw"], ["bloedgroep B", "groen"], ["bloedgroep O", "oranje"]].map(([L, k], i) => vak(60, 56 + i * 40, 180, 32, k, 6) + t(150, 78 + i * 40, L, { m: 15, vet: true })).join("") + t(150, 184, "alleen verschillend", { m: 14, vet: true }) },
    { kop: "Ordinaal", tekst: "Er zit volgorde in, maar de stappen zijn niet even groot.", beeld: ["licht", "matig", "ernstig"].map((L, i) => vak(50 + i * 70, 120 - i * 28, 60, 30 + i * 28, "blauw", 6) + t(80 + i * 70, 142, L, { m: 13, vet: true })).join("") + pijl(46, 164, 254, 164, K.zacht, 2.5) + t(150, 184, "wel volgorde, geen maat", { m: 14, vet: true }) },
    { kop: "Interval", tekst: "Gelijke stappen, maar het nulpunt is afgesproken. Verhoudingen zeggen niets.", beeld: lijn("M40 110H260", K.inkt, 2.5) + [-10, 0, 10, 20, 30].map((v, i) => lijn(`M${50 + i * 52} 104v12`, K.inkt, 2) + t(50 + i * 52, 134, v, { m: 13, vet: true })).join("") + t(150, 76, "°C", { m: 17, vet: true }) + t(150, 184, "0 is niet 'niets'", { m: 14, vet: true, k: K.oranje }) },
    { kop: "Ratio", tekst: "Gelijke stappen én een echt nulpunt. 20 is dan echt twee keer zoveel als 10.", beeld: lijn("M40 110H260", K.inkt, 2.5) + [0, 10, 20, 30, 40].map((v, i) => lijn(`M${50 + i * 52} 104v12`, K.inkt, 2) + t(50 + i * 52, 134, v, { m: 13, vet: true })).join("") + t(150, 76, "KVE/ml", { m: 16, vet: true }) + t(150, 184, "0 is echt niets", { m: 14, vet: true, k: "#22693a" }) }] },
  "sterk-of-zwak-zuur": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Sterk zuur", kleur: "rood", tekst: "Staat alle protonen af: de reactie loopt helemaal naar rechts. [H₃O⁺] is gelijk aan de concentratie van het zuur.", beeld: [0, 1, 2, 3].map(i => deeltje(72 + i * 52, 60, true)).join("") + pijl(150, 84, 150, 112, K.rood, 3) + [0, 1, 2, 3].map(i => deeltje(72 + i * 52, 140, false)).join("") + t(150, 182, "alles gesplitst", { m: 15, vet: true, k: K.rood }) },
    { kop: "Zwak zuur", kleur: "blauw", tekst: "Staat maar een klein deel van de protonen af. Er stelt zich een evenwicht in, en daarvoor heb je Ka nodig.", beeld: [0, 1, 2, 3].map(i => deeltje(72 + i * 52, 60, true)).join("") + pijl(150, 84, 150, 112, K.blauw, 3) + pijl(168, 112, 168, 84, K.zacht, 2) + [deeltje(72, 140, false), deeltje(124, 140, true), deeltje(176, 140, true), deeltje(228, 140, true)].join("") + t(150, 182, "maar een deel", { m: 15, vet: true, k: K.blauw }) }] },
};
