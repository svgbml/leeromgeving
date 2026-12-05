// Onderwerpenkaart (Begrippen › Mindmap): hoe de onderwerpen van de gekozen lessen samenhangen.
// Geen losse vragen: in het midden de selectie, daaromheen de lessen, daaromheen hun onderwerpen.
// Gebogen lijnen door het midden verbinden onderwerpen uit verschillende lessen waarvan de kaarten
// naar elkaar verwijzen of sterk overlappen. Elk onderwerp is een link naar dat onderwerp in de lijst.
import { esc, kort } from "../domain/text.js";
import { index, verwant } from "../domain/kaarten.js";
import { link } from "../core/router.js";

const graden = a => a * 180 / Math.PI;
const punt = (r, a) => [r * Math.cos(a - Math.PI / 2), r * Math.sin(a - Math.PI / 2)];
const f = v => v.toFixed(1);

export function mindmap(data, kaarten, titel = "") {
  // Lessen in volgorde van verschijnen, met hun onderwerpen en het aantal kaarten per onderwerp.
  const lessen = new Map();
  for (const b of kaarten) {
    const les = b.les || "Zonder les", ow = b.onderwerp || "Overig";
    const l = lessen.get(les) || lessen.set(les, new Map()).get(les);
    l.set(ow, (l.get(ow) || 0) + 1);
  }
  const onderwerpen = [...lessen].flatMap(([les, ows]) => [...ows].map(([ow, n]) => ({ les, ow, n })));
  if (onderwerpen.length < 3) return `<p class="bg-leeg">Te weinig onderwerpen in deze selectie voor een onderwerpenkaart.</p>`;

  // Verbanden tussen onderwerpen in verschillende lessen, geteld via verwante kaarten.
  const idx = index(data), sleutel = b => `${b.les || "Zonder les"}|${b.onderwerp || "Overig"}`;
  const inSel = new Map(kaarten.map(b => [b.id, b])), tel = new Map();
  for (const b of kaarten.slice(0, 600)) for (const x of verwant(idx, b.id, 3)) {
    const y = inSel.get(x.id);
    if (!y || y.les === b.les) continue;
    const s = [sleutel(b), sleutel(y)].sort().join("¦");
    tel.set(s, (tel.get(s) || 0) + 1);
  }
  const randen = [...tel].sort((a, b) => b[1] - a[1]).slice(0, 60).map(([s, n]) => [...s.split("¦"), n]);

  // Opmaak: één les → de onderwerpen in één ring rond die les; meer lessen → twee ringen.
  const eenLes = lessen.size === 1, n = onderwerpen.length + (eenLes ? 0 : lessen.size);
  // Straal groeit met het aantal onderwerpen, zodat de labels niet overlappen maar een kleine kaart niet verdwaalt.
  const R2 = Math.max(eenLes ? 150 : 190, Math.min(340, n * 4.2)), R1 = eenLes ? 0 : Math.round(R2 * 0.5), RL = R2 + 12;
  const stap = (Math.PI * 2) / (onderwerpen.length + (eenLes ? 0 : lessen.size));
  const pos = new Map(), lesPos = new Map();
  let a = stap / 2;
  for (const [les, ows] of lessen) {
    const start = a;
    for (const [ow] of ows) { pos.set(`${les}|${ow}`, a); a += stap; }
    lesPos.set(les, (start + a - stap) / 2);
    if (!eenLes) a += stap;   // lege plek tussen de lessen
  }
  const lesNr = les => (les.match(/^Les\s*(\d+)/) || [])[1];
  const lesKleur = new Map([...lessen.keys()].map((les, i) => [les, i % 6]));
  const midden = titel || (eenLes ? [...lessen.keys()][0] : `${lessen.size} lessen`);

  const lijnen = [...pos].map(([k, hoek]) => {
    const les = k.split("|")[0], [x1, y1] = punt(R1, eenLes ? hoek : lesPos.get(les)), [x2, y2] = punt(R2, hoek);
    return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" class="mm-tak mm-k${lesKleur.get(les)}"/>`;
  }).join("");
  const bogen = randen.map(([p, q, n]) => {
    const [x1, y1] = punt(R2 - 6, pos.get(p)), [x2, y2] = punt(R2 - 6, pos.get(q));
    return `<path d="M${f(x1)} ${f(y1)}Q0 0 ${f(x2)} ${f(y2)}" class="mm-band" style="stroke-width:${Math.min(4, 0.8 + n * 0.5)}"><title>${esc(p.split("|")[1])} ↔ ${esc(q.split("|")[1])}</title></path>`;
  }).join("");
  const knopen = onderwerpen.map(({ les, ow, n }) => {
    const hoek = pos.get(`${les}|${ow}`), [x, y] = punt(R2, hoek), [tx, ty] = punt(RL, hoek);
    const rechts = hoek <= Math.PI, rot = graden(hoek) - 90 + (rechts ? 0 : 180);
    return `<a href="${link("begrippen", { les, t: ow })}" class="mm-ow mm-k${lesKleur.get(les)}" aria-label="${esc(`${ow} (${lesNr(les) ? `les ${lesNr(les)}, ` : ""}${n} kaarten)`)}">
      <circle cx="${f(x)}" cy="${f(y)}" r="${Math.min(9, 3 + Math.sqrt(n))}"/>
      <text transform="translate(${f(tx)} ${f(ty)}) rotate(${f(rot)})" text-anchor="${rechts ? "start" : "end"}" dy="4">${esc(kort(ow, 30))}</text></a>`;
  }).join("");
  const lesKnopen = eenLes ? "" : [...lesPos].map(([les, hoek]) => {
    const [x, y] = punt(R1, hoek);
    return `<a href="${link("begrippen", { les })}" class="mm-les mm-k${lesKleur.get(les)}" aria-label="${esc(les)}">
      <circle cx="${f(x)}" cy="${f(y)}" r="20"/><text x="${f(x)}" y="${f(y)}" dy="4" text-anchor="middle">${esc(lesNr(les) || "•")}</text><title>${esc(les)}</title></a>`;
  }).join("");
  const lesLijnen = eenLes ? "" : [...lesPos].map(([les, hoek]) => {
    const [x, y] = punt(R1, hoek);
    return `<line x1="0" y1="0" x2="${f(x)}" y2="${f(y)}" class="mm-tak mm-k${lesKleur.get(les)}"/>`;
  }).join("");
  const W = RL + 175;
  return `<figure class="mindmap"><svg viewBox="${-W} ${-W} ${W * 2} ${W * 2}" role="group" aria-label="Onderwerpenkaart: ${onderwerpen.length} onderwerpen in ${lessen.size} ${lessen.size === 1 ? "les" : "lessen"}">
    ${bogen}${lijnen}${lesLijnen}
    <circle r="${eenLes ? 46 : 52}" class="mm-midden"/><text class="mm-midtekst" text-anchor="middle" dy="4">${esc(kort(midden.replace(/^Les\s*\d+\s*[–-]\s*/, ""), 22))}</text>
    ${lesKnopen}${knopen}
  </svg><figcaption class="src">Klik op een onderwerp om de kaarten ervan te zien${eenLes ? "" : "; de nummers zijn de lessen"}. Gebogen lijnen: onderwerpen uit verschillende lessen die over hetzelfde gaan.</figcaption></figure>`;
}
