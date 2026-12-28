// Tekent een molecuul (uit moleculen-data.js) als skeletformule in SVG. Kleuren via CSS-klassen ml-*.
import { esc } from "../text.js";

const SUB = n => (n > 1 ? `<tspan class="ml-sub" dy="4">${n}</tspan><tspan dy="-4">&#8203;</tspan>` : "");
const LADING = q => (q ? `<tspan class="ml-lad" dy="-6">${q > 0 ? "+" : "−"}</tspan>` : "");

export function svgMolecuul(t, { titel = "", merk = null, schaal = 30, smal = false, rand: randMee = false } = {}) {
  const S = schaal, xs = t.a.map(a => a[1] * S), ys = t.a.map(a => a[2] * S);
  const rand = 30, x0 = Math.min(...xs) - rand, y0 = Math.min(...ys) - rand;
  const w = Math.max(...xs) - x0 + rand, h = Math.max(...ys) - y0 + rand;
  const px = i => xs[i] - x0, py = i => ys[i] - y0;
  const graad = t.a.map((_, i) => t.b.filter(b => b[0] === i || b[1] === i).length);
  const toon = t.a.map((a, i) => a[0] !== "C" || a[4] !== 0 || graad[i] === 0);
  const inMerk = i => merk?.includes(i);
  const f = n => n.toFixed(1);
  const lijnen = t.b.map(([i, j, orde, st = 0, mx, my]) => {
    let [x1, y1, x2, y2] = [px(i), py(i), px(j), py(j)];
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    // Ruimte laten voor de letters.
    if (toon[i]) { x1 += ux * 10; y1 += uy * 10; } if (toon[j]) { x2 -= ux * 10; y2 -= uy * 10; }
    // Bij een zijketen kleurt de binding naar de hoofdketen mee, bij een functionele groep niet.
    const kl = (inMerk(i) && inMerk(j)) || (randMee && (inMerk(i) || inMerk(j))) ? ` class="ml-m"` : "", nx = -uy, ny = ux;
    const lijn = (a, b, c, d) => `<line${kl} x1="${f(a)}" y1="${f(b)}" x2="${f(c)}" y2="${f(d)}"/>`;
    if (st === 1) return `<path${kl || ' class="ml-w"'} d="M${f(x1)} ${f(y1)}L${f(x2 + nx * 4)} ${f(y2 + ny * 4)}L${f(x2 - nx * 4)} ${f(y2 - ny * 4)}Z" fill="currentColor"/>`;
    if (st === 2) return Array.from({ length: 6 }, (_, k) => { const p = (k + 1) / 6, b = 4 * p, x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p; return lijn(x + nx * b, y + ny * b, x - nx * b, y - ny * b); }).join("");
    if (orde === 1) return lijn(x1, y1, x2, y2);
    // Dubbele binding: in een ring de tweede streep aan de binnenkant, anders symmetrisch.
    if (mx !== undefined) {
      const kant = Math.sign((mx * S - x0 - x1) * nx + (my * S - y0 - y1) * ny) || 1, d = 5 * kant;
      return lijn(x1, y1, x2, y2) + lijn(x1 + nx * d + ux * 3, y1 + ny * d + uy * 3, x2 + nx * d - ux * 3, y2 + ny * d - uy * 3);
    }
    return lijn(x1 + nx * 2.5, y1 + ny * 2.5, x2 + nx * 2.5, y2 + ny * 2.5) + lijn(x1 - nx * 2.5, y1 - ny * 2.5, x2 - nx * 2.5, y2 - ny * 2.5);
  }).join("");
  const letters = t.a.map((a, i) => {
    if (!toon[i]) return "";
    const [el, , , nh, q] = a, buren = t.b.filter(b => b[0] === i || b[1] === i).map(b => (b[0] === i ? b[1] : b[0]));
    const kant = buren.reduce((s, j) => s + px(j) - px(i), 0);
    // De H's aan de kant waar geen binding zit: H3N– links, –NH3 rechts.
    // Buren aan beide kanten (N in een ring of keten): de H erboven of eronder.
    if (nh > 0 && buren.length > 1 && Math.abs(kant) < 0.6 * S) {
      const op = buren.reduce((s, j) => s + py(j) - py(i), 0) > 0 ? -1 : 1, kl = `ml-${el}${inMerk(i) ? " ml-m" : ""}`;
      return `<text class="${kl}" x="${f(px(i) - 6)}" y="${f(py(i) + 5.5)}">${el}${LADING(q)}</text><text class="${kl}" x="${f(px(i) - 6)}" y="${f(py(i) + 5.5 + op * 14)}">H${SUB(nh)}</text>`;
    }
    const links = kant > 6 && nh > 0;
    const tekst = links ? `H${SUB(nh)}${el}${LADING(q)}` : `${el}${nh ? `H${SUB(nh)}` : ""}${LADING(q)}`;
    return `<text class="ml-${el}${inMerk(i) ? " ml-m" : ""}" x="${f(px(i) + (links ? 6 : -6))}" y="${f(py(i) + 5.5)}" text-anchor="${links ? "end" : "start"}">${tekst}</text>`;
  }).join("");
  return `<svg class="ml${smal ? " ml-smal" : ""}" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}" height="${f(h)}" role="img" aria-label="${esc(titel || "Structuurformule")}"><g stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none">${lijnen}</g>${letters}</svg>`;
}
