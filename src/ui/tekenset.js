// Tekenset: celonderdelen als kleine SVG-functies in één stijl (zachte vlakken, donkere rand).
// Gebruikt door de celverkenner én door tools/maak-figuren.js voor de figuren in de verslagen.
// Elke functie krijgt een middelpunt en eventueel schaal en draaiing, en geeft SVG-tekst terug.
export const KL = { inkt: "#22303c", grijs: "#5b6b7a", lijn: "#8a99a8" };
const g = (x, y, s, rot, inhoud) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inhoud}</g>`;
export const vlak = (d, vul, rand, dik = 2) => `<path d="${d}" fill="${vul}" stroke="${rand}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const lijn = (d, kleur, dik = 2, extra = "") => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
export const bol = (x, y, r, vul, rand = "none", dik = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${vul}" stroke="${rand}" stroke-width="${dik}"/>`;

export const kern = (x, y, s = 1) => g(x, y, s, 0, `
  ${bol(0, 0, 70, "#b9a7dd", "#6a4fa3", 3)}${bol(0, 0, 63, "#d9cdf0", "#8d74c2", 1.5)}
  ${[20, 75, 130, 185, 240, 295, 345].map(h => { const a = h * Math.PI / 180; return bol((66.5 * Math.cos(a)).toFixed(1), (66.5 * Math.sin(a)).toFixed(1), 5, "#f6f1ff", "#6a4fa3", 1.5); }).join("")}
  ${lijn("M-42 -12c10-16 22 8 32-8M-36 22c12-10 18 14 34 2M8 -40c4 14 20 2 24 16M22 34c-2-12 16-10 14-24", "#8d74c2", 3.5)}`);
export const nucleolus = (x, y, s = 1) => g(x, y, s, 0, bol(0, 0, 19, "#7d5fb8", "#54398a", 2) + bol(-6, -6, 4, "#a48bd6"));
export const mito = (x, y, s = 1, rot = 0) => g(x, y, s, rot, `<rect x="-46" y="-23" width="92" height="46" rx="23" fill="#f4a78f" stroke="#a8452d" stroke-width="2.5"/>
  ${vlak("M-38 0c0-12 6-17 14-17v22c0 5 7 5 7 0v-22h9v22c0 5 7 5 7 0v-22h9v22c0 5 7 5 7 0v-22c12 0 23 6 23 17s-11 17-23 17h-36c-12 0-17-6-17-17z", "#fde0d6", "#c96a50", 1.8)}`);
export const chloroplast = (x, y, s = 1, rot = 0) => g(x, y, s, rot, `<ellipse rx="50" ry="27" fill="#8fcf86" stroke="#2f7a35" stroke-width="2.5"/><ellipse rx="44" ry="21.5" fill="#c6e9bd" stroke="#58a45a" stroke-width="1.3"/>
  ${[[-26, -4], [-4, -8], [18, -4], [-10, 9], [28, 8]].map(([a, b]) => [0, 1, 2].map(i => `<rect x="${a - 8}" y="${b - 6 + i * 4.6}" width="16" height="4" rx="2" fill="#3f9447" stroke="#2f7a35" stroke-width=".8"/>`).join("")).join("")}`);
export const golgi = (x, y, s = 1, rot = 0) => g(x, y, s, rot, [0, 1, 2, 3].map(i => { const b = 48 - i * 5, h = -20 + i * 13;
  return vlak(`M${-b} ${h}q${b} 18 ${2 * b} 0q7 2 4 8q${-b - 4} 18 ${-2 * b - 8} 0q-3-6 4-8z`, ["#f9d27a", "#f6c45c", "#f2b445", "#eca430"][i], "#a86a00", 1.8); }).join(""));
export const ribosoom = (x, y, s = 1) => g(x, y, s, 0, `<ellipse cx="0" cy="2.4" rx="5" ry="3.6" fill="#3f6fb0"/><ellipse cx="0" cy="-2.4" rx="4" ry="2.4" fill="#7da7dc"/>`);
export const blaasje = (x, y, r = 11, stip = "#c8403a") => `${bol(x, y, r, "#fdeec2", "#b88a1e", 2)}${bol(x - r * .3, y, r * .22, stip)}${bol(x + r * .3, y - r * .2, r * .22, stip)}${bol(x, y + r * .42, r * .22, stip)}`;
export const lysosoom = (x, y, s = 1) => g(x, y, s, 0, bol(0, 0, 21, "#f2a7c3", "#a83265", 2.5) + ["-9 -6", "4 -10", "9 3", "-4 7", "-12 4", "3 -1"].map(p => { const [a, b] = p.split(" "); return `<path d="M${a} ${b}l4 3" stroke="#8a1f4f" stroke-width="3" stroke-linecap="round"/>`; }).join(""));
export const peroxisoom = (x, y, s = 1) => g(x, y, s, 0, bol(0, 0, 17, "#a9dfe0", "#1f7f83", 2.5) + `<rect x="-6" y="-6" width="12" height="12" rx="2" fill="#4fb3b6" stroke="#1f7f83" stroke-width="1.5" transform="rotate(20)"/>`);
export const centrosoom = (x, y, s = 1) => { const buis = `<rect x="-15" y="-7" width="30" height="14" rx="3" fill="#9fb8d3" stroke="#3a5b7e" stroke-width="2"/>${lijn("M-13 -2.4H13M-13 2.4H13", "#3a5b7e", 1.4)}`;
  return g(x, y, s, 0, bol(4, 4, 27, "#dfe8f2", "#b5c6d8", 1.2) + g(-3, -5, 1, 0, buis) + g(13, 13, 1, 90, buis)); };
/** Rij platte ER-zakken; met ribosomen is het ruw ER. */
export const ruwER = (x, y, s = 1, rot = 0) => g(x, y, s, rot, [0, 1, 2].map(i => { const h = i * 19, b = 62 - i * 7;
  return vlak(`M${-b} ${h}q${b / 2}-9 ${b} 0t${b} 0q8 5 0 10q${-b / 2} 9 ${-b} 0t${-b} 0q-8-5 0-10z`, "#a9c6ea", "#2f5f9a", 2)
    + [-.75, -.38, 0, .38, .75].map((f, k) => ribosoom((f * b).toFixed(1), (h - 6 + (k % 2 ? -3 : 1)), .9)).join(""); }).join(""));
export const gladER = (x, y, s = 1, rot = 0) => { const d = "M-34 -14q14-14 26 0t24 2q14 4 12 16M-34 -14q-6 18 8 22t22 10q14 8 26-6M-8 -14q-2 14-18 22M16 -12q-8 14-20 28M-4 18q-6 14-22 8M22 12q10 8 16-8";
  return g(x, y, s, rot, lijn(d, "#2f7f8f", 11) + lijn(d, "#a5dbe3", 7)); };
/** Dubbele DNA-helix langs een horizontale lijn. */
export const dna = (x, y, n = 4, s = 1, rot = 0, a = "#2f6fb5", b = "#d0643c") => { const p = 22; let p1 = "M0 -9", p2 = "M0 9", spo = "";
  for (let i = 0; i < n; i++) { const o = i % 2 ? -1 : 1; p1 += `C${i * p + 8} ${-9 * o} ${i * p + 14} ${9 * o} ${(i + 1) * p} ${9 * o}`; p2 += `C${i * p + 8} ${9 * o} ${i * p + 14} ${-9 * o} ${(i + 1) * p} ${-9 * o}`;
    spo += `M${i * p + 2} -7v14M${i * p + 20} -7v14`; }
  return g(x, y, s, rot, `<g transform="translate(${-n * p / 2} 0)">${lijn(spo, "#a9b6c3", 2)}${lijn(p1, a, 4)}${lijn(p2, b, 4)}</g>`); };
/** Stuk dubbellaags membraan van x tot x+b. */
export const membraan = (x, y, b, overslaan = []) => { let uit = "";
  for (let i = 6; i < b; i += 11) { if (overslaan.some(([v, t]) => i > v && i < t)) continue;
    uit += lijn(`M${x + i - 2} ${y - 12}v11M${x + i + 2} ${y - 12}v11M${x + i - 2} ${y + 12}v-11M${x + i + 2} ${y + 12}v-11`, "#c99a4a", 1.6) + bol(x + i, y - 16, 5, "#f3b95f", "#a86a00", 1.2) + bol(x + i, y + 16, 5, "#f3b95f", "#a86a00", 1.2); }
  return uit; };
export const pijl = (x1, y1, x2, y2, kleur = KL.inkt, dik = 3) => { const h = Math.atan2(y2 - y1, x2 - x1), t = 5 + dik * 2, p = d => `${(x2 - t * Math.cos(h + d)).toFixed(1)} ${(y2 - t * Math.sin(h + d)).toFixed(1)}`;
  return `<path d="M${x1} ${y1}L${(x2 - t * .7 * Math.cos(h)).toFixed(1)} ${(y2 - t * .7 * Math.sin(h)).toFixed(1)}" stroke="${kleur}" stroke-width="${dik}" fill="none" stroke-linecap="round"/><path d="M${x2} ${y2}L${p(.5)}L${p(-.5)}z" fill="${kleur}"/>`; };
