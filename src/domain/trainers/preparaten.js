// Zelf getekende microscoopbeelden (#96): schematisch, per poging een andere variant (via rng).
// Elke tekenaar geeft de inhoud van een beeldveld van 480 × 360. Kleuren volgen de kleuring, niet het thema.
const B = 480, H = 360;
const f = n => (+n).toFixed(1);
const HE = { roze: "#f0a9c0", licht: "#f9dbe4", donker: "#d9688f", kern: "#5a3d8f", wit: "#fdf8f9", kraak: "#cfc4e6" };
const tussen = (r, a, b) => a + r() * (b - a);
const el = (x, y, rx, ry, vul, extra = "") => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${vul}" ${extra}/>`;
const draai = (g, x, y) => `transform="rotate(${f(g)} ${f(x)} ${f(y)})"`;
const vlak = kleur => `<rect width="${B}" height="${H}" fill="${kleur}"/>`;
const lijn = (d, kleur, dik = 2, extra = "") => `<path d="${d}" fill="none" stroke="${kleur}" stroke-width="${dik}" stroke-linecap="round" ${extra}/>`;
const kern = (r, x, y, a = 7, b = 7, g = 0) => el(x, y, a * tussen(r, .9, 1.1), b * tussen(r, .9, 1.1), HE.kern, `opacity=".92" ${draai(g, x, y)}`) + el(x - a * .25, y - b * .2, a * .22, b * .2, "#8f76bd");

// Punten met een minimale afstand (dart throwing).
function strooi(r, n, min, rand = 10, bezet = []) {
  const p = [];
  for (let t = 0; t < n * 60 && p.length < n; t++) {
    const x = tussen(r, rand, B - rand), y = tussen(r, rand, H - rand);
    if (![...p, ...bezet].every(q => Math.hypot(q[0] - x, q[1] - y) > (q[2] || min))) continue;
    p.push([x, y]);
  }
  return p;
}
// Een onregelmatige gesloten vorm rond (x, y).
function klodder(r, x, y, rx, ry, ruw = .12, n = 10) {
  const p = Array.from({ length: n }, (_, i) => { const h = i / n * 2 * Math.PI, s = 1 + (r() - .5) * 2 * ruw; return [x + Math.cos(h) * rx * s, y + Math.sin(h) * ry * s]; });
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M${m(p[n - 1], p[0]).map(f).join(" ")}`;
  for (let i = 0; i < n; i++) d += `Q${p[i].map(f).join(" ")} ${m(p[i], p[(i + 1) % n]).map(f).join(" ")}`;
  return `${d}Z`;
}
// Bindweefsel onder een epitheel: golvende vezels met platte kernen.
function bindweefsel(r, boven, onder = H) {
  let s = `<rect y="${boven}" width="${B}" height="${onder - boven}" fill="${HE.licht}"/>`;
  for (let y = boven + 12; y < onder; y += 13) { const a = tussen(r, 3, 7); s += lijn(`M0 ${f(y)}q60 ${f(a)} 120 0t120 0t120 0t120 0`, HE.roze, tussen(r, 2, 5), 'opacity=".75"'); }
  for (let i = 0; i < (onder - boven) / 9; i++) { const x = tussen(r, 10, B - 10), y = tussen(r, boven + 12, onder - 6); s += el(x, y, 10, 2.6, HE.kern, draai(tussen(r, -14, 14), x, y)); }
  return s;
}
const basaal = y => lijn(`M0 ${y}H${B}`, HE.donker, 2.5);

function plaveisel(r, lagen) {
  const bodem = 230;
  let s = vlak(HE.wit) + bindweefsel(r, bodem);
  if (lagen === 1) {
    s += `<rect y="${bodem - 9}" width="${B}" height="9" fill="${HE.roze}"/>`;
    for (let x = tussen(r, 20, 50); x < B; x += tussen(r, 62, 84)) s += el(x, bodem - 8, 17, 4.6, HE.kern) + lijn(`M${f(x + 35)} ${bodem - 9}v9`, HE.donker, 1);
    return s + basaal(bodem);
  }
  const n = 9, top = 50, h = (bodem - top) / n;
  s += `<rect y="${top}" width="${B}" height="${bodem - top}" fill="${HE.roze}"/>`;
  for (let l = 0; l < n; l++) {
    // Onder kubisch, naar boven steeds platter.
    const plat = 1 - l / (n - 1), y = top + h * (l + .5), br = 24 + 50 * plat;
    for (let x = -tussen(r, 0, br); x < B + br; x += br) {
      s += el(x, y, br / 2, h / 2, l < 2 ? "#eb9ab5" : l > 6 ? "#e08fb4" : HE.roze, `stroke="${HE.donker}" stroke-width="1"`);
      s += el(x, y, l > 6 ? 7.5 : 6 + 6 * plat, l > 6 ? 7.5 : 7 - 5 * plat, HE.kern);
    }
  }
  return s + basaal(bodem);
}
function kubisch(r) {
  const cx = [130, 335], cy = [170, 190], R = [82, 88];
  let s = vlak(HE.licht) + bindweefsel(r, 0);
  cx.forEach((x, i) => {
    s += el(x, cy[i], R[i], R[i], HE.roze, `stroke="${HE.donker}" stroke-width="2.5"`);
    const n = 15;
    for (let k = 0; k < n; k++) { const h = k / n * 2 * Math.PI, c = Math.cos(h), z = Math.sin(h), q = h + Math.PI / n;
      s += lijn(`M${f(x + Math.cos(q) * (R[i] - 34))} ${f(cy[i] + Math.sin(q) * (R[i] - 34))}L${f(x + Math.cos(q) * R[i])} ${f(cy[i] + Math.sin(q) * R[i])}`, HE.donker, 1.3) + kern(r, x + c * (R[i] - 17), cy[i] + z * (R[i] - 17), 8, 8); }
    s += el(x, cy[i], R[i] - 34, R[i] - 34, HE.wit, `stroke="${HE.donker}" stroke-width="1.5"`);
  });
  return s;
}
function cilinder(r, { trilhaar = false, slijm = false, pas = false } = {}) {
  const bodem = 250, top = 115, br = 27, cel = pas ? "#ecdfe6" : HE.roze;
  let s = vlak(HE.wit) + (pas ? `<rect y="${bodem}" width="${B}" height="${H - bodem}" fill="#f2e6ec"/>` + strooi(r, 12, 34, 14).filter(p => p[1] > bodem + 12).map(([x, y]) => el(x, y, 9, 3, "#5577aa")).join("") : bindweefsel(r, bodem));
  for (let i = -1; i * br < B; i++) {
    const x = i * br + 4, beker = slijm && (i + 9) % 4 === 1;
    s += `<rect x="${f(x)}" y="${top}" width="${br}" height="${bodem - top}" fill="${cel}" stroke="${pas ? "#b9a5b3" : HE.donker}" stroke-width="1.1"/>`;
    // Meerrijig (luchtweg): kernen op verschillende hoogten. Eenlagig: allemaal onderin.
    const y = trilhaar ? [bodem - 26, bodem - 58, bodem - 88][(i + 9) % 3] + tussen(r, -7, 7) : bodem - 34 + tussen(r, -5, 5);
    if (beker) s += `<path d="M${f(x + 1)} ${top - 2}C${f(x - 5)} ${top + 42} ${f(x + 7)} ${top + 66} ${f(x + br / 2)} ${top + 76}C${f(x + br - 7)} ${top + 66} ${f(x + br + 5)} ${top + 42} ${f(x + br - 1)} ${top - 2}Z" fill="${pas ? "#c2187a" : "#f4eef8"}" stroke="${pas ? "#8f0f58" : "#c7b3d6"}" stroke-width="1.2"/>`;
    s += pas ? el(x + br / 2, y, 6.5, 11, "#5577aa") : kern(r, x + br / 2, y, 6.5, 11);
    if (trilhaar && !beker) for (let k = 0; k < 7; k++) s += lijn(`M${f(x + 3 + k * 3.5)} ${top}q${f(tussen(r, 1, 5))} -9 ${f(tussen(r, 0, 5))} -19`, HE.donker, 1.1);
  }
  if (!trilhaar) s += lijn(`M0 ${top - 2}H${B}`, pas ? "#a02468" : HE.donker, 5, 'opacity=".55" stroke-dasharray="1.6 1.6"');
  return s + (pas ? lijn(`M0 ${bodem}H${B}`, "#c2187a", 3) : basaal(bodem));
}
function overgang(r) {
  const bodem = 240;
  let s = vlak(HE.wit) + bindweefsel(r, bodem) + `<rect y="88" width="${B}" height="${bodem - 88}" fill="${HE.roze}"/>`;
  for (let l = 0; l < 4; l++) for (let x = (l % 2) * 14; x < B + 20; x += 29) { const y = bodem - 14 - l * 27; s += el(x, y, 14, 14, "#eda3bb", `stroke="${HE.donker}"`) + kern(r, x, y, 6.5, 7); }
  for (let x = tussen(r, 10, 30); x < B + 30; x += 56) s += `<path d="M${f(x - 28)} 128V104Q${f(x)} 62 ${f(x + 28)} 104V128Z" fill="#f3b3c7" stroke="${HE.donker}" stroke-width="1.4"/>` + kern(r, x - (r() < .4 ? 8 : 0), 106, 8, 8) + (r() < .5 ? kern(r, x + 10, 107, 7.5, 7.5) : "");
  return s + basaal(bodem);
}
function skeletspier(r) {
  let s = vlak(HE.wit);
  const h = 62;
  for (let i = 0; i < 6; i++) { const y = i * (h + 5) - 14;
    s += `<rect y="${y}" width="${B}" height="${h}" fill="#e58aa6"/>`;
    for (let x = 0; x < B; x += 9) s += `<rect x="${x}" y="${y}" width="4.2" height="${h}" fill="#c9587f" opacity=".75"/>`;
    for (let x = tussen(r, 10, 70); x < B; x += tussen(r, 80, 130)) s += el(x, y + (r() < .5 ? 3 : h - 3), 13, 3.4, HE.kern);
  }
  return s;
}
function hartspier(r) {
  let s = vlak(HE.wit);
  const h = 48;
  for (let i = 0; i < 7; i++) { const y = i * 58 - 12;
    s += `<path d="M-5 ${y}q120 8 240 0t250 0v${h}q-120 -8 -240 0t-250 0Z" fill="#e994ad"/>`;
    for (let x = tussen(r, -40, 0); x < B; x += tussen(r, 100, 150)) { const x2 = x + tussen(r, 30, 60); s += `<path d="M${f(x)} ${y + h - 3}L${f(x2)} ${y + 62}h30L${f(x + 34)} ${y + h - 3}Z" fill="#e994ad"/>`; }
    for (let x = 2; x < B; x += 8) s += `<path d="M${x} ${y + 5}v${h - 9}" stroke="#d56f92" stroke-width="2.4" opacity=".4"/>`;
    for (let x = tussen(r, 30, 80); x < B; x += tussen(r, 95, 125)) s += kern(r, x, y + h / 2, 12, 7) + `<path d="M${f(x + 48)} ${y + 3}v${h / 3}h5v${h / 3}h-5v${h / 3 - 4}" fill="none" stroke="#8e1f52" stroke-width="3.4"/>`;
  }
  return s;
}
function gladspier(r) {
  let s = vlak("#f2b6c8");
  for (let i = 0; i < 21; i++) { const y = i * 18, a = tussen(r, 4, 8);
    for (let x = -((i * 57) % 130); x < B; x += 130) s += `<path d="M${f(x)} ${y}q65 ${f(-a - 5)} 130 0q-65 ${f(a + 5)} -130 0Z" fill="#e78fac" stroke="#d2688f" stroke-width=".9"/>` + el(x + 65 + tussen(r, -8, 8), y, 15, 3.4, HE.kern);
  }
  return s;
}
function kraakbeen(r) {
  let s = vlak(HE.kraak);
  for (const [x, y] of strooi(r, 17, 82, 26)) {
    const n = r() < .55 ? 2 : r() < .5 ? 1 : 4;
    s += `<path d="${klodder(r, x, y, 32, 27, .08)}" fill="#a996d2" opacity=".6"/>`;
    for (let k = 0; k < n; k++) { const dx = n === 1 ? 0 : (k % 2 ? 11 : -11), dy = n === 4 ? (k < 2 ? -9 : 9) : 0; s += el(x + dx, y + dy, 10, n === 4 ? 7.5 : 11, HE.wit, 'stroke="#8f7bbd"') + el(x + dx, y + dy, 6.5, 5.5, "#dcb2d2") + el(x + dx, y + dy, 3.4, 3.4, HE.kern); }
  }
  return s;
}
function bot(r) {
  let s = vlak("#ecd9c0");
  for (const [cx, cy] of [[125, 120], [350, 235], [385, 30], [70, 330]]) {
    s += `<circle cx="${cx}" cy="${cy}" r="104" fill="#e6cfae" stroke="#b08e5f" stroke-width="2"/>`;
    for (let q = 1; q <= 5; q++) { const R = 18 + q * 16; s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#c6a476" stroke-width="1.3"/>`;
      for (let k = 0, n = 5 + q * 3, o = r() * 6; k < n; k++) { const h = o + k / n * 2 * Math.PI, x = cx + Math.cos(h) * R, y = cy + Math.sin(h) * R;
        for (const d of [-.5, 0, .5]) s += lijn(`M${f(x + Math.cos(h + d) * 9)} ${f(y + Math.sin(h + d) * 9)}L${f(x - Math.cos(h - d) * 9)} ${f(y - Math.sin(h - d) * 9)}`, "#7a5a33", .7);
        s += el(x, y, 5.5, 2.4, "#4b3216", draai(h * 180 / Math.PI + 90, x, y)); } }
    s += `<circle cx="${cx}" cy="${cy}" r="16" fill="#3f2a13"/>`;
  }
  return s;
}
function vet(r) {
  let s = vlak(HE.donker);
  const R = 34;
  for (let j = -1; j < 8; j++) for (let i = -1; i < 9; i++) { const x = i * 59 + (j % 2 ? 29 : 0) + tussen(r, -4, 4), y = j * 51 + tussen(r, -4, 4);
    s += `<path d="${klodder(r, x, y, R - 2, R - 5, .06, 7)}" fill="${HE.wit}" stroke="#e7a1b8" stroke-width="2"/>`;
    if (r() < .5) s += el(x + R - 6, y + 4, 2.6, 8, HE.kern); }
  return s;
}
function neuron(r) {
  let s = vlak("#eef1f7"); const x = 210 + tussen(r, -20, 20), y = 175, k = "#4a4f9b";
  const tak = (x0, y0, h, L, dik, n) => { if (!n) return ""; const x1 = x0 + Math.cos(h) * L, y1 = y0 + Math.sin(h) * L, b = tussen(r, -10, 10);
    return lijn(`M${f(x0)} ${f(y0)}Q${f((x0 + x1) / 2 + b)} ${f((y0 + y1) / 2 - b)} ${f(x1)} ${f(y1)}`, k, dik) + tak(x1, y1, h + tussen(r, .25, .6), L * .72, dik * .62, n - 1) + tak(x1, y1, h - tussen(r, .25, .6), L * .72, dik * .62, n - 1); };
  for (const h of [2.4, 3.3, 4.1, 4.9, 5.6]) s += tak(x + Math.cos(h) * 24, y + Math.sin(h) * 22, h, 62, 7, 4);
  s += lijn(`M${f(x + 20)} ${y + 18}C${f(x + 90)} ${y + 70} ${f(x + 160)} ${y + 40} ${B + 5} ${y + 120}`, k, 4.5);
  s += `<path d="${klodder(r, x, y, 38, 34, .14, 8)}" fill="${k}"/>` + el(x, y, 14, 14, "#c9cdec") + el(x, y, 5, 5, "#23276b");
  for (const [a, b] of strooi(r, 12, 60, 14).filter(p => Math.hypot(p[0] - x, p[1] - y) > 70)) s += el(a, b, 4.5, 4.5, "#8b90c4");
  return s;
}

// ---------- bloed (Giemsa of May-Grünwald) ----------
const RBC = "#e39a8d";
const rood = (x, y, a = 21) => el(x, y, a, a * .96, RBC) + el(x, y, a * .42, a * .4, "#f0c3b8");
function bloed(r, soort) {
  const mid = soort ? [240 + tussen(r, -30, 30), 180 + tussen(r, -20, 20), 74] : null;
  let s = vlak("#fbf3ea");
  for (const [x, y] of strooi(r, 48, 45, 6, mid ? [mid] : [])) s += rood(x, y);
  if (!soort) { for (const [x, y] of strooi(r, 8, 60)) s += el(x, y, 4, 3.4, "#9a6cb4"); return s; }
  const [x, y] = mid, k = "#5b2f91";
  const korrel = (n, R, kleur, groot) => Array.from({ length: n }, () => { const h = r() * 6.28, q = Math.sqrt(r()) * R; return el(x + Math.cos(h) * q, y + Math.sin(h) * q, groot, groot, kleur); }).join("");
  const lob = ps => ps.map(([a, b, R]) => el(x + a, y + b, R, R * .88, k)).join("") + lijn(`M${ps.map(([a, b]) => `${f(x + a)} ${f(y + b)}`).join("L")}`, k, 4);
  if (soort === "neutrofiel") s += el(x, y, 43, 42, "#f5dfe3", 'stroke="#d9b3bd"') + korrel(90, 38, "#d3a3bd", 1.1) + lob([[-20, -8, 13], [-4, -21, 11], [16, -12, 12], [18, 12, 12]]);
  if (soort === "eosinofiel") s += el(x, y, 44, 43, "#f7ddd0", 'stroke="#d99a80"') + korrel(150, 38, "#e8603c", 3) + lob([[-15, -5, 15], [16, 3, 15]]);
  if (soort === "basofiel") s += el(x, y, 42, 41, "#e9dcef", 'stroke="#b79fc9"') + lob([[-13, -6, 15], [13, 6, 15]]) + korrel(75, 38, "#2b1650", 3.6);
  if (soort === "lymfocyt") s += el(x, y, 29, 28, "#b9cbee", 'stroke="#8fa5d1"') + el(x - 1, y, 25, 24.5, k) + el(x - 8, y - 6, 7, 5, "#7450a8");
  if (soort === "monocyt") s += `<path d="${klodder(r, x, y, 55, 50, .07)}" fill="#ccd3e6" stroke="#a5afcb"/>` + `<path d="M${f(x - 32)} ${f(y - 8)}C${f(x - 34)} ${f(y - 40)} ${f(x + 34)} ${f(y - 40)} ${f(x + 34)} ${f(y - 4)}C${f(x + 34)} ${f(y + 26)} ${f(x + 12)} ${f(y + 26)} ${f(x + 8)} ${f(y + 6)}C${f(x + 2)} ${f(y - 8)} ${f(x - 8)} ${f(y - 4)} ${f(x - 12)} ${f(y + 10)}C${f(x - 20)} ${f(y + 24)} ${f(x - 32)} ${f(y + 14)} ${f(x - 32)} ${f(y - 8)}Z" fill="#7a59a8"/>`;
  return s;
}

// ---------- bacteriën ----------
const PAARS = "#4b2a8c", ROZE = "#e0486f";
const staaf = (x, y, l, b, g, kleur) => `<rect x="${f(x - l / 2)}" y="${f(y - b / 2)}" width="${f(l)}" height="${f(b)}" rx="${f(b / 2)}" fill="${kleur}" ${draai(g, x, y)}/>`;
function kokken(r, vorm, kleur) {
  let s = vlak("#fbf7f4");
  if (vorm === "trosjes") for (const [x, y] of strooi(r, 13, 84, 40)) { const n = Math.round(tussen(r, 8, 16)); for (let i = 0; i < n; i++) { const h = i * 2.4, R = 6.6 * Math.sqrt(i); s += el(x + Math.cos(h) * R * 1.35, y + Math.sin(h) * R * 1.35, 6.6, 6.6, kleur, 'stroke="#fbf7f4" stroke-width=".8"'); } }
  if (vorm === "ketens") for (const [x, y] of strooi(r, 11, 88, 40)) { let a = x, b = y, h = r() * 6.28; for (let i = 0, n = tussen(r, 7, 13); i < n; i++) { s += el(a, b, 6.4, 6.4, kleur, 'stroke="#fbf7f4" stroke-width=".8"'); h += tussen(r, -.45, .45); a += Math.cos(h) * 12; b += Math.sin(h) * 12; } }
  if (vorm === "paren") for (const [x, y] of strooi(r, 34, 48, 16)) { const h = r() * 180, c = Math.cos(h * Math.PI / 180) * 6, z = Math.sin(h * Math.PI / 180) * 6; s += el(x - c, y - z, 5, 7.4, kleur, draai(h, x - c, y - z)) + el(x + c, y + z, 5, 7.4, kleur, draai(h, x + c, y + z)); }
  return s;
}
const staven = (r, kleur, { spoor = false } = {}) => vlak("#fbf7f4") + strooi(r, 40, 42, 16).map(([x, y]) => { const g = r() * 180, l = tussen(r, 26, 38), b = spoor ? 11 : 10; return staaf(x, y, l + (spoor ? 12 : 0), b, g, kleur) + (spoor && r() < .7 ? el(x, y, 7, 4.2, "#f7f1fb", draai(g, x, y)) : ""); }).join("");
function spirillen(r) { return vlak("#fbf7f4") + strooi(r, 16, 80, 40).map(([x, y]) => `<g ${draai(r() * 180, x, y)}>${lijn(`M${f(x - 34)} ${f(y)}q8.5 -13 17 0t17 0t17 0t17 0`, ROZE, 4)}</g>`).join(""); }
function zuurvast(r) {
  let s = vlak("#e6eef7");
  for (const [x, y] of strooi(r, 20, 72, 24)) s += `<path d="${klodder(r, x, y, 25, 21, .16)}" fill="#a9c6e4"/>` + el(x, y, 9, 8, "#3a6ea8");
  for (const [x, y] of strooi(r, 28, 40, 16)) s += lijn(`M${f(x - 12)} ${f(y)}q12 -5 24 0`, "#d0103f", 3.6, draai(r() * 180, x, y));
  return s;
}

// ---------- planten, gist en wangslijmvlies ----------
function plantcellen(r, { soort }) {
  const w = 118, h = 62;
  let s = vlak(soort === "blad" ? "#f3f8ea" : "#faf6fb");
  for (let j = -1; j < 7; j++) for (let i = -1; i < 6; i++) { const x = i * w + (j % 2 ? 50 : 0) - 10, y = j * h;
    s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${soort === "blad" ? "#eaf4d8" : soort === "plasmolyse" ? "#fdfbfd" : "#f3ecf4"}" stroke="${soort === "blad" ? "#7e9c57" : "#8b7a92"}" stroke-width="4"/>`;
    if (soort === "blad") for (let k = 0; k < 17; k++) { const o = k / 17 * 2 * (w + h - 34), a = w - 24, b = h - 22; const [px, py] = o < a ? [o, 0] : o < a + b ? [a, o - a] : o < 2 * a + b ? [2 * a + b - o, b] : [0, Math.max(0, 2 * (a + b) - o)]; s += el(x + 12 + px, y + 11 + py, 6, 4.6, "#4e9a2b", 'stroke="#35731b"'); }
    if (soort === "ui") s += el(x + (r() < .5 ? 15 : w - 16), y + tussen(r, 18, h - 18), 8.5, 9.5, "#c79352", 'stroke="#946628"');
    if (soort === "plasmolyse") s += `<path d="${klodder(r, x + w / 2 + tussen(r, -10, 10), y + h / 2, 38, 19, .12)}" fill="#c36bb8" stroke="#8a3d81" stroke-width="1.6"/>`;
  }
  return s;
}
function wangcellen(r) {
  return vlak("#eef5fa") + strooi(r, 6, 135, 65).map(([x, y]) => `<path d="${klodder(r, x, y, 66, 54, .13, 9)}" fill="#b9d8ee" stroke="#6ba2c8" stroke-width="1.6"/>` + Array.from({ length: 14 }, () => el(x + tussen(r, -42, 42), y + tussen(r, -33, 33), 1.3, 1.3, "#6ba2c8")).join("") + el(x, y, 10, 9, "#1d4f8a")).join("");
}
function gist(r) {
  return vlak("#eef0ea") + strooi(r, 17, 80, 34).map(([x, y]) => { const g = r() * 360; return `<g ${draai(g, x, y)}>${r() < .55 ? el(x + 27, y, 9, 8, "#d9d2b2", 'stroke="#8a7f52" stroke-width="2"') : ""}${el(x, y, 20, 16, "#d9d2b2", 'stroke="#8a7f52" stroke-width="2"')}${el(x - 4, y, 9, 8, "#f1eedd", 'stroke="#b7ad83"')}</g>`; }).join("");
}

export const TEKEN = {
  "plaveisel-1": r => plaveisel(r, 1), "plaveisel-n": r => plaveisel(r, 9), kubisch, "cilinder": r => cilinder(r), trilhaar: r => cilinder(r, { trilhaar: true, slijm: true }), overgang,
  skeletspier, hartspier, gladspier, kraakbeen, bot, vet, bindweefsel: r => bindweefsel(r, 0), neuron,
  erytrocyten: r => bloed(r), neutrofiel: r => bloed(r, "neutrofiel"), eosinofiel: r => bloed(r, "eosinofiel"), basofiel: r => bloed(r, "basofiel"), lymfocyt: r => bloed(r, "lymfocyt"), monocyt: r => bloed(r, "monocyt"),
  stafylokokken: r => kokken(r, "trosjes", PAARS), streptokokken: r => kokken(r, "ketens", PAARS), diplokokken: r => kokken(r, "paren", ROZE), "staven-neg": r => staven(r, ROZE), "staven-spoor": r => staven(r, PAARS, { spoor: true }), spirillen,
  zuurvast, pas: r => cilinder(r, { slijm: true, pas: true }), blad: r => plantcellen(r, { soort: "blad" }), ui: r => plantcellen(r, { soort: "ui" }), plasmolyse: r => plantcellen(r, { soort: "plasmolyse" }), wang: wangcellen, gist
};
let nr = 0;
export function svgPreparaat(id, rng, titel = "Getekend microscoopbeeld") {
  const c = `mb${++nr}`;
  return `<svg class="mb" viewBox="0 0 ${B} ${H}" role="img" aria-label="${titel}"><defs><clipPath id="${c}"><rect width="${B}" height="${H}" rx="4"/></clipPath></defs><g clip-path="url(#${c})">${TEKEN[id](rng)}</g></svg>`;
}
