// Zelf getekende agarosegels (#171). Een baan: { t (label boven het slot), b: [[bp, sterkte, dikte?]], smeer?: [van, tot, sterkte] }.
// De looplengte volgt de logaritme van de lengte, zoals op een echte gel. Alles is verzonnen.
const B = 480, H = 330, L = 62;
const f = n => (+n).toFixed(1);
export const LADDERS = {
  "100": { naam: "100 bp-ladder", bp: [1000, 900, 800, 700, 600, 500, 400, 300, 200, 100], sterk: [1000, 500], label: [1000, 800, 600, 500, 400, 300, 200, 100], y: bp => 66 + (3 - Math.log10(bp)) * 200 },
  "1kb": { naam: "1 kb-ladder", bp: [10000, 8000, 6000, 5000, 4000, 3000, 2000, 1500, 1000, 500], sterk: [3000, 1000], label: [10000, 6000, 4000, 3000, 2000, 1500, 1000, 500], y: bp => 62 + (4 - Math.log10(bp)) * 180 }
};
export const ladderBanen = (l, s = 1) => LADDERS[l].bp.map(bp => [bp, (LADDERS[l].sterk.includes(bp) ? .95 : .6) * s]);

// opties: ladder, lachen (banden in het midden verder), weg (alles korter dan dit is van de gel gelopen), titel
export function svgGel(banen, { ladder = "100", lachen = 0, weg = 0, titel = "Getekende agarosegel" } = {}) {
  const lad = LADDERS[ladder], n = banen.length, w = (B - L - 12) / n, bw = Math.min(46, w * .72), uit = [];
  const buig = x => lachen * (1 - ((x - (L + (B - L) / 2)) / ((B - L) / 2)) ** 2);
  const band = (cx, y, s, dik) => {
    const a = cx - bw / 2, b = cx + bw / 2, d = `M${f(a)} ${f(y + buig(a))}Q${f(cx)} ${f(y + 2 * buig(cx) - (buig(a) + buig(b)) / 2)} ${f(b)} ${f(y + buig(b))}`;
    return `<path d="${d}" stroke="#ffe9c4" stroke-opacity="${f(s * .3)}" stroke-width="${f(dik + 5)}"/><path d="${d}" stroke="#fff6e6" stroke-opacity="${s.toFixed(2)}" stroke-width="${f(dik)}"/>`;
  };
  banen.forEach((baan, i) => {
    const cx = L + w * (i + .5);
    uit.push(`<rect x="${f(cx - bw / 2)}" y="34" width="${f(bw)}" height="7" fill="#05070a" stroke="#6b7480"/><text x="${f(cx)}" y="22" text-anchor="middle" class="gl-t">${baan.t}</text>`);
    if (baan.smeer) {
      const [van, tot, s] = baan.smeer, y0 = lad.y(van), y1 = Math.min(H - 6, lad.y(tot)), stap = (y1 - y0) / 24;
      for (let k = 0; k < 24; k++) uit.push(`<rect x="${f(cx - bw / 2)}" y="${f(y0 + k * stap)}" width="${f(bw)}" height="${f(stap + .4)}" fill="#ffeccb" opacity="${(s * Math.sin(Math.PI * (k + 1.5) / 26)).toFixed(2)}"/>`);
    }
    for (const [bp, s, dik = 4] of baan.b || []) if (bp >= weg && lad.y(bp) < H - 4) uit.push(band(cx, lad.y(bp), s, dik));
  });
  const labels = lad.label.filter(bp => bp >= weg && banen[0]?.b?.length).map(bp => { const y = lad.y(bp) + buig(L + w / 2); return `<text x="${L - 14}" y="${f(y + 4.5)}" text-anchor="end" class="gl-t gl-bp">${bp}</text><path d="M${L - 10} ${f(y)}h8" stroke="#aeb8c2" stroke-width="1"/>`; });
  return `<svg class="gl" viewBox="0 0 ${B} ${H}" role="img" aria-label="${titel}"><rect width="${B}" height="${H}" rx="3" fill="#0c1015"/><rect x="${L - 4}" y="28" width="${B - L - 4}" height="${H - 32}" fill="#1a2028"/><g fill="none">${uit.filter(x => x.startsWith("<path")).join("")}</g>${uit.filter(x => !x.startsWith("<path")).join("")}<text x="6" y="22" class="gl-t gl-bp">bp</text>${labels.join("")}</svg>`;
}
