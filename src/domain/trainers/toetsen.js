// Statistische toetsen (#97) in gewone JavaScript. Alle p-waarden zijn tweezijdig, behalve bij F en chi-kwadraat
// (die zijn van zichzelf eenzijdig). Vergeleken met SciPy in tests/trainers.test.js.

// ---------- verdelingen (Numerical Recipes, hoofdstuk 6) ----------
export function lnGamma(x) {
  if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lnGamma(1 - x);
  const g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  x -= 1;
  const t = x + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(g.slice(1).reduce((s, c, i) => s + c / (x + i + 1), g[0]));
}
// Bovenste staart van de gammaverdeling, Q(a, x).
export function gammaQ(a, x) {
  if (x <= 0) return 1;
  const voor = Math.exp(-x + a * Math.log(x) - lnGamma(a));
  if (x < a + 1) { let s = 1 / a, d = s; for (let n = a + 1; n < a + 2000; n++) { d *= x / n; s += d; if (d < s * 1e-16) break; } return 1 - s * voor; }
  let b = x + 1 - a, c = 1e300, d = 1 / b, h = d;
  for (let i = 1; i < 2000; i++) { const an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < 1e-300) d = 1e-300; c = b + an / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; }
  return voor * h;
}
// Geregulariseerde onvolledige bètafunctie I_x(a, b).
export function betaI(a, b, x) {
  if (x <= 0) return 0; if (x >= 1) return 1;
  if (x > (a + 1) / (a + b + 2)) return 1 - betaI(b, a, 1 - x);
  const voor = Math.exp(lnGamma(a + b) - lnGamma(a) - lnGamma(b) + a * Math.log(x) + b * Math.log(1 - x)), klein = v => (Math.abs(v) < 1e-300 ? 1e-300 : v);
  let c = 1, d = 1 / klein(1 - (a + b) * x / (a + 1)), h = d;
  for (let m = 1; m < 2000; m++) {
    let q = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m));
    d = 1 / klein(1 + q * d); c = klein(1 + q / c); h *= d * c;
    q = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 / klein(1 + q * d); c = klein(1 + q / c); const e = d * c; h *= e;
    if (Math.abs(e - 1) < 1e-15) break;
  }
  return voor * h / a;
}
export const pT = (t, v) => betaI(v / 2, 0.5, v / (v + t * t));
export const pF = (F, v1, v2) => (F <= 0 ? 1 : betaI(v2 / 2, v1 / 2, v2 / (v2 + v1 * F)));
export const pChi = (x, v) => gammaQ(v / 2, x / 2);
export const pZ = z => gammaQ(0.5, z * z / 2);

// ---------- hulpjes ----------
export const som = xs => xs.reduce((a, b) => a + b, 0);
export const gem = xs => som(xs) / xs.length;
export const variantie = xs => { const m = gem(xs); return som(xs.map(x => (x - m) ** 2)) / (xs.length - 1); };
export const sd = xs => Math.sqrt(variantie(xs));
export const mediaan = xs => { const s = [...xs].sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
// Rangnummers met het gemiddelde bij gelijke waarden; `knopen` = som van t³ − t.
export function rangen(xs) {
  const ix = xs.map((x, i) => [x, i]).sort((a, b) => a[0] - b[0]), r = Array(xs.length); let knopen = 0;
  for (let i = 0; i < ix.length;) { let j = i; while (j + 1 < ix.length && ix[j + 1][0] === ix[i][0]) j++; const t = j - i + 1; knopen += t ** 3 - t; for (let k = i; k <= j; k++) r[ix[k][1]] = (i + j) / 2 + 1; i = j + 1; }
  return { r, knopen };
}

// ---------- toetsen: { naam, waarde, df, p } ----------
export function tEen(xs, mu) { const t = (gem(xs) - mu) / Math.sqrt(variantie(xs) / xs.length), df = xs.length - 1; return { naam: "t", waarde: t, df, p: pT(t, df) }; }
export const tGepaard = (a, b) => tEen(a.map((x, i) => x - b[i]), 0);
export function tGelijk(a, b) { const n = a.length, m = b.length, df = n + m - 2, s2 = ((n - 1) * variantie(a) + (m - 1) * variantie(b)) / df, t = (gem(a) - gem(b)) / Math.sqrt(s2 * (1 / n + 1 / m)); return { naam: "t", waarde: t, df, p: pT(t, df) }; }
export function welch(a, b) { const u = variantie(a) / a.length, v = variantie(b) / b.length, t = (gem(a) - gem(b)) / Math.sqrt(u + v), df = (u + v) ** 2 / (u * u / (a.length - 1) + v * v / (b.length - 1)); return { naam: "t", waarde: t, df, p: pT(t, df) }; }
export function anova(gs) {
  const alle = gs.flat(), m = gem(alle), d1 = gs.length - 1, d2 = alle.length - gs.length;
  const F = som(gs.map(g => g.length * (gem(g) - m) ** 2)) / d1 / (som(gs.map(g => (g.length - 1) * variantie(g))) / d2);
  return { naam: "F", waarde: F, df: [d1, d2], p: pF(F, d1, d2) };
}
export function mannWhitney(a, b) {
  const n = a.length, m = b.length, { r, knopen } = rangen([...a, ...b]), U1 = som(r.slice(0, n)) - n * (n + 1) / 2, U = Math.min(U1, n * m - U1);
  if (!knopen && n <= 20 && m <= 20) {
    // Exact: aantal manieren per U-waarde.
    let tel = Array.from({ length: n + 1 }, (_, i) => (i ? [] : [1]));
    for (let k = 1; k <= n + m; k++) { for (let i = Math.min(k, n); i >= 1; i--) { const j = k - i, uit = [...(k - 1 >= i ? tel[i] : [])]; if (j <= m) (tel[i - 1] || []).forEach((v, u) => { if (v) uit[u + j] = (uit[u + j] || 0) + v; }); tel[i] = uit; } }
    const v = Array.from(tel[n], x => x || 0), tot = som(v);
    return { naam: "U", waarde: U, df: null, p: Math.min(1, 2 * som(v.slice(0, U + 1)) / tot), exact: true };
  }
  const N = n + m, s = Math.sqrt(n * m / 12 * (N + 1 - knopen / (N * (N - 1))));
  return { naam: "U", waarde: U, df: null, p: Math.min(1, pZ(Math.max(0, n * m / 2 - U - 0.5) / s)) };
}
export function wilcoxon(a, b) {
  const d = a.map((x, i) => +(x - b[i]).toFixed(9)).filter(Boolean), n = d.length, { r, knopen } = rangen(d.map(Math.abs));
  const plus = som(r.filter((_, i) => d[i] > 0)), W = Math.min(plus, n * (n + 1) / 2 - plus);
  if (n <= 30) {
    // Exact, ook met gelijke waarden: rangen maal 2, zodat halve rangen hele getallen worden.
    let c = [1];
    for (const k of r.map(x => 2 * x)) { const u = Array(c.length + k).fill(0); c.forEach((v, i) => { u[i] += v; u[i + k] += v; }); c = u; }
    return { naam: "W", waarde: W, df: null, p: Math.min(1, 2 * som(c.slice(0, 2 * W + 1)) / 2 ** n), exact: true };
  }
  const s = Math.sqrt((n * (n + 1) * (2 * n + 1) - knopen / 2) / 24);
  return { naam: "W", waarde: W, df: null, p: pZ((W - n * (n + 1) / 4) / s) };
}
export function kruskal(gs) {
  const { r, knopen } = rangen(gs.flat()), N = r.length; let i = 0, s = 0;
  for (const g of gs) { s += som(r.slice(i, i + g.length)) ** 2 / g.length; i += g.length; }
  const H = (12 / (N * (N + 1)) * s - 3 * (N + 1)) / (1 - knopen / (N ** 3 - N));
  return { naam: "H", waarde: H, df: gs.length - 1, p: pChi(H, gs.length - 1) };
}
export function chiPassing(O, E) { const x = som(O.map((o, i) => (o - E[i]) ** 2 / E[i])); return { naam: "χ²", waarde: x, df: O.length - 1, p: pChi(x, O.length - 1), verwacht: E }; }
export function chiOnafhankelijk(t) {
  const rij = t.map(som), kol = t[0].map((_, j) => som(t.map(r => r[j]))), N = som(rij), E = t.map((r, i) => r.map((_, j) => rij[i] * kol[j] / N)), df = (t.length - 1) * (t[0].length - 1);
  const x = som(t.map((r, i) => som(r.map((o, j) => (o - E[i][j]) ** 2 / E[i][j]))));
  return { naam: "χ²", waarde: x, df, p: pChi(x, df), verwacht: E };
}
export function fisher([[a, b], [c, d]]) {
  const lf = n => lnGamma(n + 1), r1 = a + b, r2 = c + d, k1 = a + c, k2 = b + d, N = r1 + r2, vast = lf(r1) + lf(r2) + lf(k1) + lf(k2) - lf(N);
  const p = x => Math.exp(vast - lf(x) - lf(r1 - x) - lf(k1 - x) - lf(r2 - k1 + x)), hier = p(a); let s = 0;
  for (let x = Math.max(0, k1 - r2); x <= Math.min(r1, k1); x++) if (p(x) <= hier * (1 + 1e-7)) s += p(x);
  return { naam: "", waarde: null, df: null, p: Math.min(1, s) };
}
export function pearson(x, y) {
  const mx = gem(x), my = gem(y), sxy = som(x.map((v, i) => (v - mx) * (y[i] - my))), sxx = som(x.map(v => (v - mx) ** 2)), syy = som(y.map(v => (v - my) ** 2)), r = sxy / Math.sqrt(sxx * syy), df = x.length - 2;
  return { naam: "r", waarde: r, df, p: pT(r * Math.sqrt(df / (1 - r * r)), df), helling: sxy / sxx, snijpunt: my - sxy / sxx * mx, r2: r * r };
}
export const spearman = (x, y) => { const u = pearson(rangen(x).r, rangen(y).r); return { naam: "ρ", waarde: u.waarde, df: u.df, p: u.p }; };
export function fToets(a, b) { const u = variantie(a), v = variantie(b), F = u / v, d1 = a.length - 1, d2 = b.length - 1, p = pF(F, d1, d2); return { naam: "F", waarde: F, df: [d1, d2], p: Math.min(1, 2 * Math.min(p, 1 - p)) }; }
