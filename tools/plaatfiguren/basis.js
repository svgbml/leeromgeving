// Eigen tekeningen voor de plaatjeskaarten: elke naam staat los naast de tekening, met een aanwijslijn, zodat
// een vlakje eroverheen niets van de tekening bedekt. Eén versie voor computer en telefoon: hooguit 600 breed
// met letters van 17. De tekeningen staan per module in dit mapje; tools/plaatjes.js maakt er SVG's van.
import { K, blad, lijn, t } from "../figuren/stijl.js";

const M = 17, breedte = s => Math.max(...s.split("|").map(r => r.length)) * 9.4;
// "|" breekt een naam over twee regels. "-|" is een afbreekstreepje dat niet bij het woord hoort, "=|" een
// streepje dat er wel bij hoort: "transport-|blaasje" is transportblaasje, "poly(A)=|staart" is poly(A)-staart.
const streep = s => s.replace(/=\|/g, "-|");
/** Naam met midden (x, y) en een aanwijslijn naar (tx, ty). a: m(idden), l(inks) of r(echts) uitgelijnd. */
export const n = (s, x, y, tx, ty, a = "m") => ({ s, x, y, tx, ty, a });
/** Naam in de linker- of rechterkantlijn. */
export const li = (s, y, tx, ty) => n(s, 8, y, tx, ty, "l");
export const re = (s, y, tx, ty, b = 540) => n(s, b - 8, y, tx, ty, "r");

function naam({ s, x, y, tx, ty, a }) {
  const r = s.split("|"), h = r.length * M * 1.2, w = breedte(s), y0 = y - h / 2 + M * .92;
  let uit = t(x, y0, r.join("\n"), { m: M, anker: a, vet: true });
  if (tx == null) return uit;
  const x0 = a === "l" ? x : a === "r" ? x - w : x - w / 2, x1 = x0 + w, mx = (x0 + x1) / 2;
  // De lijn vertrekt aan de kant van het doel: opzij als het doel daar ligt, anders onder of boven de tekst.
  const [sx, sy] = tx > x1 + 6 ? [x1 + 5, y] : tx < x0 - 6 ? [x0 - 5, y] : [Math.min(x1, Math.max(x0, a === "m" ? tx : mx)), ty > y ? y + h / 2 + 2 : y - h / 2 - 2];
  uit += lijn(`M${sx} ${sy}L${tx} ${ty}`, "#fff", 4) + lijn(`M${sx} ${sy}L${tx} ${ty}`, K.zacht, 1.5) + `<circle cx="${tx}" cy="${ty}" r="3.4" fill="${K.inkt}" stroke="#fff" stroke-width="1"/>`;
  return uit;
}
/** Een figuur: beeld (SVG-tekst) en namen. `na` ligt boven op de aanwijslijnen. */
export const fig = (titel, les, h, beeld, namen, { b = 540, lek } = {}) => ({ titel, les, lek, namen: namen.map(q => q.s.includes("|") ? [streep(q.s), q.s.replace(/-\|/g, "").replace(/=\|/g, "-").replace(/\|/g, " ")] : q.s), ...blad(b, h, beeld + namen.map(q => naam({ ...q, s: streep(q.s) })).join("")) });
/** Gewone tekst in de figuur, die niet gevraagd wordt. */
export const tx = (x, y, s, o = {}) => t(x, y, s, { m: 15, k: K.zacht, ...o });
/** Buis of vat: dikke lijn met rand. */
export const vat = (d, kleur, rand, dik = 14) => lijn(d, rand, dik + 4) + lijn(d, kleur, dik);
