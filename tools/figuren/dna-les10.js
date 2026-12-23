// Figuren bij "DNA kraak de code", Les 10. Opbouw en kleuren: zie stijl.js.
import { K, t, lijn, pijl, vak, bol, nee, ja } from "./stijl.js";

const poppetje = (x, y, k = "grijs", s = 1) => bol(x, y - 14 * s, 8 * s, k) + lijn(`M${x} ${y - 6 * s}V${y + 10 * s}M${x - 9 * s} ${y + 1 * s}H${x + 9 * s}M${x} ${y + 10 * s}l-7 ${12 * s}M${x} ${y + 10 * s}l7 ${12 * s}`, K.inkt, 2.4);

export default {
  "twee-bezwaren": { soort: "panelen", kolommen: 2, panelen: [
    { kop: "Tegen de techniek zelf", kleur: "blauw", tekst: "Dit bezwaar blijft staan, ook als de techniek perfect wordt. Het vraagt een principiële afweging.", beeld: vak(60, 50, 180, 70, "blauw", 8) + t(150, 80, "de handeling", { m: 15, vet: true }) + t(150, 102, "zelf", { m: 15, vet: true }) + nee(150, 148, 16) + t(150, 184, "beter maken helpt niet", { m: 14, vet: true, k: K.rood }) },
    { kop: "Tegen de gevolgen", kleur: "paars", tekst: "Dit bezwaar hangt af van hoe en waarvoor je de techniek inzet. Het vraagt regels en toezicht.", beeld: vak(40, 44, 100, 44, "paars", 7) + t(90, 72, "techniek", { m: 14, vet: true }) + pijl(144, 66, 176, 66, K.zacht, 2.5) + [196, 232, 268].map((x, i) => poppetje(x, 70 + i * 0, i === 1 ? "oranje" : "grijs", .8)).join("") + t(232, 118, "brede toepassing", { m: 13, vet: true }) + t(150, 154, "wie draagt het risico?", { m: 14, vet: true }) + t(150, 180, "wie beslist?", { m: 14, vet: true }) }] },
};
