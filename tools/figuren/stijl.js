// Tekenstijl voor de uitlegfiguren in de verslagen: vormen met licht en schaduw, vaste kleuren per
// betekenis en drie indelingen (stappen, vergelijk, scene). Elke figuur krijgt een brede versie en een
// versie voor de telefoon. De figuren zelf staan per module in tools/figuren/<module>.js.
//
// Vaste kleuren: DNA blauw/oranje, RNA rood, eiwit groen, enzym paars, primer groen, antistof blauw,
// membraan geelbruin, waarschuwing rood. Gebruik kleur nooit als enige drager: zet er altijd een woord bij.
export const K = { inkt: "#1f2d3a", zacht: "#4a5a69", lijn: "#8a99a8", blauw: "#2f6fb5", oranje: "#d0643c", rood: "#c23b3b", groen: "#2f8a4a", paars: "#6d4bb0", geel: "#e0a526", roze: "#d25a8a", teal: "#1f8a8f", bruin: "#a86a00" };
// Per kleur: licht, midden, donker (voor het verloop) en de rand.
const TOON = { blauw: ["#cfe2f8", "#7fb0e6", "#3f7cc4", "#24568f"], oranje: ["#fde0d0", "#f0a27f", "#d0643c", "#8f3d1e"], rood: ["#fbd3d0", "#ec8a84", "#c8443f", "#8a2521"], groen: ["#d5f2d3", "#8bcf8f", "#46a05a", "#22693a"], paars: ["#e6dcfa", "#b39ce3", "#7a58c0", "#4b3388"], geel: ["#fff0c2", "#f7cd62", "#e0a526", "#94680a"], roze: ["#fbdbe7", "#f0a0be", "#d25a8a", "#8e2d57"], teal: ["#cdf0f0", "#7fcfd1", "#2f9da1", "#176266"], grijs: ["#f4f7f9", "#d3dce4", "#a3b2bf", "#5b6b7a"], wit: ["#ffffff", "#f3f7fa", "#dde6ed", "#8a99a8"], cel: ["#fff8ec", "#fdebd3", "#f3cf9f", "#c98a3d"] };
const naam = k => TOON[k] ? k : "grijs";
export const rand = k => TOON[naam(k)][3];
export const vol = k => `url(#b-${naam(k)})`;   // bol verloop, voor eiwitten en organellen
export const vlakv = k => `url(#v-${naam(k)})`; // van boven naar beneden, voor staven en vlakken
const DEFS = `<defs>${Object.entries(TOON).map(([n, [a, b, c]]) => `<radialGradient id="b-${n}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient><linearGradient id="v-${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join("")}<filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#1f2d3a" flood-opacity=".22"/></filter><filter id="gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter><linearGradient id="glas" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#7a93a8" stop-opacity=".28"/></linearGradient></defs>`;

// ---------- basis ----------
export const xml = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const g = (x, y, i, s = 1, rot = 0) => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${i}</g>`;
export const pad = (d, vul = "none", lijn = K.inkt, dik = 2, extra = "") => `<path d="${d}" fill="${vul}" stroke="${lijn}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const lijn = (d, k = K.inkt, dik = 2, extra = "") => pad(d, "none", k, dik, extra);
export const stip = "stroke-dasharray=\"5 5\"";
export const bol = (x, y, r, k = "grijs", extra = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${vol(k)}" stroke="${rand(k)}" stroke-width="1.5" ${extra}/>`;
export const ov = (x, y, rx, ry, k = "grijs", extra = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${vol(k)}" stroke="${rand(k)}" stroke-width="1.5" ${extra}/>`;
export const vak = (x, y, b, h, k = "wit", r = 6, extra = "") => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${vlakv(k)}" stroke="${rand(k)}" stroke-width="1.5" ${extra}/>`;
export const schaduw = i => `<g filter="url(#s)">${i}</g>`;
/** Tekst. anker: m(idden), l(inks), r(echts). \n geeft een nieuwe regel. */
export const t = (x, y, s, { m = 14, anker = "m", k = K.inkt, vet = false } = {}) => String(s).split("\n").map((r, i) => `<text x="${x}" y="${y + i * m * 1.2}" font-size="${m}" text-anchor="${{ m: "middle", l: "start", r: "end" }[anker]}" fill="${k}"${vet ? ' font-weight="700"' : ""}>${xml(r)}</text>`).join("");
/** Label met een aanwijslijn van (x,y) naar (nx,ny). */
export const label = (x, y, s, nx, ny, o = {}) => { const a = o.anker || (nx > x ? "r" : "l"); return lijn(`M${x + (a === "r" ? 4 : a === "l" ? -4 : 0)} ${y - 4 + (a === "m" ? (ny > y ? 10 : -12) : 0)}L${nx} ${ny}`, K.zacht, 1.2) + `<circle cx="${nx}" cy="${ny}" r="2.6" fill="${K.inkt}"/>` + t(x, y, s, { ...o, anker: a }); };
export const pijl = (x1, y1, x2, y2, k = K.zacht, dik = 3, buig = 0) => { const mx = (x1 + x2) / 2 - (y2 - y1) * buig, my = (y1 + y2) / 2 + (x2 - x1) * buig, h = Math.atan2(y2 - my, x2 - mx), l = 6 + dik * 2, p = d => `${x2 - l * Math.cos(h + d)} ${y2 - l * Math.sin(h + d)}`;
  return `<path d="M${x1} ${y1}Q${mx} ${my} ${x2 - l * .7 * Math.cos(h)} ${y2 - l * .7 * Math.sin(h)}" fill="none" stroke="${k}" stroke-width="${dik}" stroke-linecap="round"/><path d="M${x2} ${y2}L${p(.48)}L${p(-.48)}z" fill="${k}"/>`; };
export const rem = (x1, y1, x2, y2, k = K.rood, dik = 3) => { const h = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2; return lijn(`M${x1} ${y1}L${x2} ${y2}M${x2 - 9 * Math.cos(h)} ${y2 - 9 * Math.sin(h)}L${x2 + 9 * Math.cos(h)} ${y2 + 9 * Math.sin(h)}`, k, dik); };
export const ja = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.groen}"/>` + lijn(`M${x - r * .45} ${y}l${r * .35} ${r * .38}l${r * .6} ${-r * .75}`, "#fff", 2.6);
export const nee = (x, y, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${K.rood}"/>` + lijn(`M${x - r * .4} ${y - r * .4}l${r * .8} ${r * .8}m0 ${-r * .8}l${-r * .8} ${r * .8}`, "#fff", 2.6);

// ---------- DNA, RNA en genen ----------
/** Helix met diepte: de achterste streng valt weg achter de voorste. */
export const helix = (x, y, b, h = 11, k1 = K.blauw, k2 = K.oranje) => { const p = 34, n = Math.max(1, Math.round(b / p)), s = b / n; let uit = "";
  const boog = (i, o, k, dik) => lijn(`M${x + i * s} ${y + o * h}C${x + (i + .36) * s} ${y + o * h} ${x + (i + .64) * s} ${y - o * h} ${x + (i + 1) * s} ${y - o * h}`, k, dik);
  for (let i = 0; i < n; i++) uit += [.12, .28, .72, .88].map(f => { const d = Math.cos(f * Math.PI) * h * .92; return lijn(`M${x + (i + f) * s} ${y - d}V${y + d}`, "#b9c6d2", 2); }).join("");
  for (let i = 0; i < n; i++) { const o = i % 2 ? 1 : -1; uit += boog(i, -o, i % 2 ? k1 : k2, 4.5) + boog(i, o, "#fff", 8) + boog(i, o, i % 2 ? k2 : k1, 5); }
  return uit; };
/** Rechte streng met baseletters (of streepjes). kant: 1 = basen omlaag, -1 = omhoog. */
export const streng = (x, y, b, { k = "blauw", kant = 1, basen = "", stap = 13 } = {}) => { const n = basen ? basen.length : Math.floor(b / stap); let uit = `<rect x="${x}" y="${y - 4}" width="${b}" height="8" rx="4" fill="${vlakv(k)}" stroke="${rand(k)}" stroke-width="1"/>`;
  for (let i = 0; i < n; i++) { const cx = x + (i + .5) * (b / n); uit += basen ? `<rect x="${cx - 6}" y="${kant > 0 ? y + 4 : y - 20}" width="12" height="16" rx="2" fill="${{ A: "#7fc98a", T: "#ef9a94", U: "#ef9a94", G: "#f7cd62", C: "#8bb8ea" }[basen[i]] || "#e6ecf1"}"/>` + t(cx, kant > 0 ? y + 16.5 : y - 7.5, basen[i], { m: 11.5, vet: true }) : `<rect x="${cx - 2}" y="${kant > 0 ? y + 3 : y - 11}" width="4" height="8" rx="1" fill="${TOON[naam(k)][1]}"/>`; }
  return uit; };
/** Dubbele streng, recht getekend. */
export const dubbel = (x, y, b, k1 = "blauw", k2 = "oranje") => streng(x, y - 11, b, { k: k1 }) + streng(x, y + 11, b, { k: k2, kant: -1 });
export const rna = (x, y, b, h = 7) => { const n = Math.max(2, Math.round(b / 24)), s = b / n; let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += `q${s / 2} ${i % 2 ? h * 2 : -h * 2} ${s} 0`; return lijn(d, "#8a2521", 6) + lijn(d, "#dd5e58", 3.6); };
/** Gen als pijl op een DNA-lijn; tekst past zichzelf niet aan, dus houd hem kort. */
export const gen = (x, y, b, s, k = "groen", { h = 26, m = 13, links = false } = {}) => { const p = Math.min(12, b * .3), d = links ? `M${x + b} ${y - h / 2}H${x + p}L${x} ${y}L${x + p} ${y + h / 2}H${x + b}z` : `M${x} ${y - h / 2}H${x + b - p}L${x + b} ${y}L${x + b - p} ${y + h / 2}H${x}z`; return pad(d, vlakv(k), rand(k), 1.5) + t(x + b / 2 + (links ? p / 3 : -p / 3), y + m * .35, s, { m, vet: true }); };
export const blok = (x, y, b, s, k = "geel", { h = 26, m = 13 } = {}) => vak(x, y - h / 2, b, h, k, 4) + t(x + b / 2, y + m * .35, s, { m, vet: true });
/** Promotorteken: hoekpijl vanaf (x,y) omhoog en naar rechts. */
export const promotor = (x, y, k = K.groen, h = 26) => lijn(`M${x} ${y}v${-h}h16`, k, 3) + `<path d="M${x + 27} ${y - h}l-13-7v14z" fill="${k}"/>`;
export const terminator = (x, y, k = K.rood, h = 24) => lijn(`M${x} ${y}v${-h}M${x - 10} ${y - h}h20`, k, 3.5);
/** Boog met pijlpunt op een plasmide; hoeken in graden, 0 = boven, met de klok mee. */
export const boog = (cx, cy, r, van, tot, k = "groen", dik = 14, punt = true) => { const P = (h, q) => { const a = (h - 90) * Math.PI / 180; return `${cx + q * Math.cos(a)} ${cy + q * Math.sin(a)}`; }, l = punt ? Math.min(9, (tot - van) * .4) : 0, e = tot - l, gr = e - van > 180 ? 1 : 0, a = r - dik / 2, b = r + dik / 2;
  return pad(`M${P(van, b)}A${b} ${b} 0 ${gr} 1 ${P(e, b)}${punt ? `L${P(e, b + 4)}L${P(tot, r)}L${P(e, a - 4)}L` : "L"}${P(e, a)}A${a} ${a} 0 ${gr} 0 ${P(van, a)}z`, vol(k), rand(k), 1.3); };
export const ring = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#24568f" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#8dbaea" stroke-width="4"/>`;
/** Plasmide met delen [van, tot, kleur, naam]; de namen staan buiten de ring. */
export const plasmide = (cx, cy, r, delen = [], { dik = 14, m = 13, midden = "" } = {}) => ring(cx, cy, r) + delen.map(([van, tot, k, s, o = {}]) => boog(cx, cy, r, van, tot, k, dik, o.punt !== false) + (s ? (() => { const h = ((van + tot) / 2 - 90) * Math.PI / 180, q = r + dik / 2 + 11, x = cx + q * Math.cos(h), y = cy + q * Math.sin(h), c = Math.cos(h); return t(x, y + m * .35 + (Math.abs(c) < .35 ? Math.sin(h) * 6 : 0), s, { m, anker: c > .35 ? "l" : c < -.35 ? "r" : "m", vet: true }); })() : "")).join("") + (midden ? t(cx, cy + 5, midden, { m: m + 1, vet: true }) : "");

// ---------- eiwitten en enzymen ----------
export const klodder = (x, y, s = 1, k = "groen", rot = 0) => g(x, y, pad("M-24-6c-3-18 14-25 26-18 14-6 28 5 24 19 8 13-5 25-18 22-10 9-27 5-29-8-10-3-9-13-3-15z", vol(k), rand(k), 1.5) + `<ellipse cx="-7" cy="-12" rx="8" ry="4" fill="#fff" opacity=".45" transform="rotate(-24 -7 -12)"/>`, s, rot);
export const enzym = (x, y, s = "", k = "paars", sch = 1) => g(x, y, schaduw(pad("M-34 4c-4-26 18-36 36-32 20-6 38 10 35 30-2 7-9 9-15 6-8-5-18-5-25 1-4 14-28 14-31-5z", vol(k), rand(k), 1.5)) + `<ellipse cx="-10" cy="-17" rx="12" ry="5" fill="#fff" opacity=".45" transform="rotate(-16 -10 -17)"/>` + (s ? t(1, -4, s, { m: 13, vet: true }) : ""), sch);
export const ribosoom = (x, y, s = 1) => g(x, y, schaduw(pad("M-48 6q48 24 96 0q8 30-46 32t-50-32z", vol("blauw"), rand("blauw"), 1.5) + pad("M-58-6q-4-54 58-56t58 56q-58 12-116 0z", vol("blauw"), rand("blauw"), 1.5)) + `<ellipse cx="-16" cy="-42" rx="22" ry="8" fill="#fff" opacity=".4" transform="rotate(-12 -16 -42)"/>`, s);
export const aminos = (punten, r = 9) => lijn("M" + punten.map(p => p.join(" ")).join("L"), "#7a8794", 3) + punten.map(([x, y], i) => bol(x, y, r, ["geel", "groen", "roze", "blauw", "paars"][i % 5])).join("");
export const antistof = (x, y, k = "blauw", s = 1, rot = 0) => g(x, y, [[1, 0], [-1, 0]].map(([d]) => lijn(`M${4 * d} 30V2L${25 * d} -26`, rand(k), 9) + lijn(`M${4 * d} 30V2L${25 * d} -26`, TOON[naam(k)][1], 6) + lijn(`M${15 * d} 3L${33 * d} -20`, rand(k), 8) + lijn(`M${15 * d} 3L${33 * d} -20`, TOON[naam(k)][0], 5)).join(""), s, rot);

// ---------- cellen ----------
export const bacterie = (x, y, b = 130, h = 62, i = "", k = "teal") => g(x, y, schaduw(`<rect x="${-b / 2}" y="${-h / 2}" width="${b}" height="${h}" rx="${h / 2}" fill="${vlakv(k)}" stroke="${rand(k)}" stroke-width="2"/>`) + `<rect x="${-b / 2 + 6}" y="${-h / 2 + 6}" width="${b - 12}" height="${h - 12}" rx="${h / 2 - 6}" fill="#f7fcfb" stroke="${TOON[naam(k)][1]}" stroke-width="1.5"/>` + i);
export const chromosoom = (x, y, s = 1) => g(x, y, lijn("M-22 0c-6-18 14-24 18-8s14-14 22-2-4 22-16 12-20 14-24-2z", "#24568f", 5) + lijn("M-22 0c-6-18 14-24 18-8s14-14 22-2-4 22-16 12-20 14-24-2z", "#8dbaea", 2.5), s);
export const cel = (x, y, rx = 90, ry = 66, i = "") => g(x, y, schaduw(`<ellipse rx="${rx}" ry="${ry}" fill="${vol("cel")}" stroke="#c98a3d" stroke-width="3.5"/>`) + i);
export const celkern = (x, y, r = 30, i = "") => g(x, y, `<circle r="${r}" fill="${vol("paars")}" stroke="${rand("paars")}" stroke-width="2" opacity=".92"/>` + i);
export const membraan = (x, y, b, open = []) => { let uit = ""; for (let i = 6; i < b; i += 12) { if (open.some(([v, w]) => i > v && i < w)) continue; uit += lijn(`M${x + i - 2.5} ${y - 13}q-2 6 0 11M${x + i + 2.5} ${y - 13}q2 6 0 11M${x + i - 2.5} ${y + 13}q-2-6 0-11M${x + i + 2.5} ${y + 13}q2-6 0-11`, "#d7b06a", 1.8) + bol(x + i, y - 18, 5.5, "geel") + bol(x + i, y + 18, 5.5, "geel"); } return uit; };

// ---------- labspullen ----------
export const buis = (x, y, k = "blauw", vulling = .5, i = "", s = 1) => { const H = 78, v = Math.max(0, Math.min(1, vulling)) * 74, top = 34 - v; const breed = yy => yy < 0 ? 17 : 17 - (yy / 34) * 12;
  return g(x, y, schaduw(pad("M-19-44h38v44l-13 31q-6 8-12 0l-13-31z", "#f4f9fc", "#7d8f9f", 1.8)) + (v ? pad(`M${-breed(top)} ${top}H${breed(top)}${top < 0 ? "V0" : ""}L5 30q-5 6-10 0L-17 ${Math.max(0, top)}z`.replace("L-17", `L${-breed(Math.max(0, top))}`), vlakv(k), "none", 0) : "") + i + `<path d="M-19-44h38v44l-13 31q-6 8-12 0l-13-31z" fill="url(#glas)"/>` + vak(-23, -54, 46, 11, "grijs", 4), s); };
export const petri = (x, y, r = 56, kolonies = [], agar = "geel") => schaduw(`<ellipse cx="${x}" cy="${y + 6}" rx="${r}" ry="${r * .62}" fill="#c9d5df" stroke="#7d8f9f" stroke-width="1.8"/>`) + `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .62}" fill="#f4f9fc" stroke="#7d8f9f" stroke-width="1.8"/><ellipse cx="${x}" cy="${y}" rx="${r - 6}" ry="${(r - 6) * .62}" fill="${TOON[naam(agar)][0]}" stroke="${TOON[naam(agar)][1]}" stroke-width="1.2"/>` + kolonies.map(([a, b, k = "wit", q = 5]) => ov(x + a, y + b, q, q * .8, k)).join("");
/** Plaats op de gel (0..1) van een fragment, logaritmisch zoals op een echte gel. */
export const bp = (n, groot = 10000, klein = 250) => Math.log(groot / n) / Math.log(groot / klein);
/** Gel onder uv. lanen: [[naam, [[y, felheid]]]]; y in 0..1 van boven naar beneden. */
export const gel = (x, y, b, h, lanen, { eiwit = false } = {}) => { const s = b / lanen.length; return schaduw(`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="5" fill="${eiwit ? "#eaf0fa" : "#182238"}" stroke="${eiwit ? "#7d8f9f" : "#0c1322"}" stroke-width="1.8"/>`) + lanen.map(([n, banden], i) => { const cx = x + (i + .5) * s, w = s * .62; return `<rect x="${cx - w / 2}" y="${y + 7}" width="${w}" height="5" rx="1.5" fill="${eiwit ? "#c3d0e2" : "#05080f"}"/>` + banden.map(([p, f = 1]) => { const by = y + 18 + p * (h - 30); return (eiwit ? "" : `<rect x="${cx - w / 2}" y="${by - 2.5}" width="${w}" height="6" rx="3" fill="#ff9d3c" opacity="${f * .8}" filter="url(#gl)"/>`) + `<rect x="${cx - w / 2}" y="${by - 1.5}" width="${w}" height="4.5" rx="2" fill="${eiwit ? "#2c4f9e" : "#ffe0b0"}" opacity="${f}"/>`; }).join("") + t(cx, y - 7, n, { m: 12, vet: true }); }).join(""); };
export const thermometer = (x, y, deel, k = K.rood, s = 1) => g(x, y, `<rect x="-6" y="-44" width="12" height="70" rx="6" fill="#fff" stroke="#7d8f9f" stroke-width="1.8"/><rect x="-2.5" y="${22 - deel * 60}" width="5" height="${deel * 60 + 8}" fill="${k}"/><circle cy="33" r="11" fill="${k}" stroke="#7d8f9f" stroke-width="1.8"/>`, s);
export const schaar = (x, y, s = 1, rot = 0) => g(x, y, lijn("M-4 4L20-22M4 4L-20-22", "#5b6b7a", 5) + lijn("M-4 4L20-22M4 4L-20-22", "#dfe7ee", 2) + `<circle cx="-9" cy="12" r="8" fill="none" stroke="${K.rood}" stroke-width="4"/><circle cx="9" cy="12" r="8" fill="none" stroke="${K.rood}" stroke-width="4"/>`, s, rot);
export const ster = (x, y, r, k = "geel") => { let d = ""; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? r * .62 : r; d += `${i ? "L" : "M"}${x + q * Math.cos(a)} ${y + q * Math.sin(a)}`; } return pad(d + "z", vol(k), rand(k), 1.2); };
/** Assen met kromme(n): punten in 0..1, y naar boven. */
export const grafiek = (x, y, b, h, krommen, { xas = "", yas = "", drempel, m = 13 } = {}) => lijn(`M${x} ${y}V${y + h}H${x + b}`, K.inkt, 2) + (drempel != null ? lijn(`M${x} ${y + h * (1 - drempel)}h${b}`, K.rood, 1.8, stip) : "") + krommen.map(([pts, k = K.blauw, dik = 3.5, ex = ""]) => { const P = pts.map(([a, c]) => [x + a * b, y + h * (1 - c)]); let d = `M${P[0].join(" ")}`; for (let i = 0; i < P.length - 1; i++) { const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2; d += `C${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2.join(" ")}`; } return lijn(d, k, dik, ex); }).join("") + t(x + b / 2, y + h + m * 1.5, xas, { m }) + (yas ? `<g transform="translate(${x - 9} ${y + h / 2}) rotate(-90)">${t(0, 0, yas, { m })}</g>` : "");

// ---------- indelingen ----------
const FONT = `font-family="'Source Sans 3','Segoe UI',Roboto,Arial,sans-serif"`;
const breek = (s, n) => String(s).split(" ").reduce((r, w) => { const l = r[r.length - 1]; if ((l + " " + w).trim().length > n) r.push(w); else r[r.length - 1] = (l + " " + w).trim(); return r; }, [""]);
const kort = s => s.replace(/\n\s*/g, "").replace(/-?\d+\.\d+/g, m => String(+(+m).toFixed(1)));
export const blad = (b, h, i) => ({ b: Math.round(b), h: Math.round(h), svg: kort(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.round(b)} ${Math.round(h)}" width="${Math.round(b)}" height="${Math.round(h)}" ${FONT} fill="${K.inkt}">${DEFS}<rect width="${Math.round(b)}" height="${Math.round(h)}" fill="#fff"/>${i}</svg>`) });
const KAART = { blauw: "#245a8a", groen: "#22693a", rood: "#9a2f2a", paars: "#4b3388", teal: "#176266", geel: "#7a5600", oranje: "#8f3d1e", roze: "#8e2d57", grijs: "#4a5a69" };

/** Panelen van 300 × 190. panelen: [{ kop, tekst, kleur, beeld }]. stap: nummers en pijlen ertussen. */
function panelen({ panelen: P, stap }, kol) {
  const B = 300, H = 190, G = stap ? 30 : 18, M = 12, blokken = P.map(p => ({ ...p, kopr: breek(p.kop, stap ? 26 : 30), r: breek(p.tekst || "", 36) })); let y = M, uit = "", nr = 0;
  for (let i = 0; i < blokken.length; i += kol) { const rij = blokken.slice(i, i + kol), h = 36 + (Math.max(...rij.map(b => b.kopr.length)) - 1) * 20 + H + Math.max(...rij.map(b => b.r.length)) * 20 + 18;
    rij.forEach((b, k) => { const x = M + k * (B + G), kh = 36 + (Math.max(...rij.map(q => q.kopr.length)) - 1) * 20, kl = KAART[b.kleur] || KAART.blauw; nr++;
      uit += `<g transform="translate(${x} ${y})">${schaduw(`<rect width="${B}" height="${h}" rx="10" fill="#fff" stroke="#cbd6df"/>`)}<path d="M0 10a10 10 0 0 1 10-10h${B - 20}a10 10 0 0 1 10 10v${kh - 10}h${-B}z" fill="${kl}"/>${stap ? `<circle cx="20" cy="18" r="12" fill="#fff"/>${t(20, 23, nr, { m: 15, vet: true, k: kl })}` : ""}${b.kopr.map((r, q) => t(stap ? 40 : 14, 24 + q * 20, r, { m: 17, anker: "l", vet: true, k: "#fff" })).join("")}<g transform="translate(0 ${kh})">${b.beeld}</g>${b.r.map((r, q) => t(14, kh + H + 16 + q * 20, r, { m: 16, anker: "l", k: "#2b3a47" })).join("")}</g>`;
      if (stap && nr < blokken.length && k < kol - 1) uit += pijl(x + B + 4, y + h / 2, x + B + G - 3, y + h / 2, "#245a8a", 4); });
    if (stap && i + kol < blokken.length && kol === 1) uit += pijl(M + B / 2, y + h + 4, M + B / 2, y + h + G - 3, "#245a8a", 4);
    y += h + (kol === 1 || !stap ? G : 20); }
  return blad(M * 2 + kol * B + (kol - 1) * G, y - (kol === 1 || !stap ? G : 20) + M, uit); }

/** Maakt { breed, smal } van een figuur:
 *  { soort: "stappen" | "panelen", panelen, kolommen? }  of  { soort: "scene", breed: [b, h, svg], smal: [b, h, svg] }. */
export function maak(f) {
  if (f.soort === "scene") return { breed: blad(...f.breed), smal: blad(...(f.smal || f.breed)) };
  const p = { panelen: f.panelen, stap: f.soort === "stappen" }, n = f.panelen.length;
  return { breed: panelen(p, f.kolommen || (n === 4 ? 4 : n <= 3 ? n : 3)), smal: panelen(p, 1) };
}
