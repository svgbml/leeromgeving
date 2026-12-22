// Oefentoets uit de toetsbanken van een module.
//
// De oefentoets maakt geen vragen meer uit de begrippenkaarten. Hij put uit twee banken:
//   - de eigen toetsbank: data/<jaar>/<periode>/<module>.toetsbank.json, openbaar, alle vormen;
//   - de versleutelde eigen bank: data/oefentoetsen/<module>-slides.json, zelfde formaat, maar met
//     foto's uit de slides van de opleiding (als data:-URI). Alleen als de kluis open is; telt als "eigen".
//   - de officiële bank: data/oefentoetsen/<module>-toets-1.json, versleuteld (lesmateriaal van de
//     opleiding) en alleen te gebruiken als de kluis open is. Daarvan tellen alleen de `vragen`;
//     `varianten` worden genegeerd.
// Dit bestand zet een bankvraag om in de items die de toetsweergave al kan tekenen en stelt er een
// toets van samen: op lessen, onderwerpen, bron en de verdeling over vraagtypes. Pure logica.
//
// Vormen in de bank → vraagtype van de toets:
//   opties + correct → mc        kern → open           paren → koppel     volgorde → volgorde
//   matrix           → mc (één meerkeuzevraag per rij, zoals Remindo per rij nakijkt)
//   reken            → rekenen   aanwijs → aanwijs
// Een vraag die bij een casus hoort telt als type "casus"; de deelvragen van een casus blijven bij
// elkaar en op volgorde, als één pagina in de toetsweergave (zie toets-casus.js).
import { TYPEN } from "./quiz.js";

const mixMet = rnd => lijst => {
  const a = lijst.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Gewogen schudden (Efraimidis–Spirakis): vragen die je vaak fout had komen eerder aan de beurt.
function gewogen(lijst, gewicht, rnd) {
  return lijst.map(x => [Math.pow(rnd(), 1 / Math.max(0.01, gewicht(x))), x]).sort((a, b) => b[0] - a[0]).map(([, x]) => x);
}

export const heeftBank = bank => Array.isArray(bank?.vragen) && bank.vragen.length > 0;

/** De vorm van een bankvraag: matrix, paren, volgorde, opties, kern, reken of aanwijs (null = geen). */
export function vormVan(v) {
  if (!v) return null;
  if (v.matrix && Array.isArray(v.matrix.rijen) && v.matrix.rijen.length) return "matrix";
  if (Array.isArray(v.paren) && v.paren.length) return "paren";
  if (Array.isArray(v.volgorde) && v.volgorde.length) return "volgorde";
  if (Array.isArray(v.opties) && v.opties.length) return "opties";
  if (Array.isArray(v.kern) && v.kern.length) return "kern";
  if (v.reken && Number.isFinite(v.reken.antwoord)) return "reken";
  if (v.aanwijs && v.aanwijs.afbeelding && Array.isArray(v.aanwijs.gebieden) && v.aanwijs.gebieden.length) return "aanwijs";
  return null;
}
const TYPE_VAN_VORM = { matrix: "mc", opties: "mc", kern: "open", paren: "koppel", volgorde: "volgorde", reken: "rekenen", aanwijs: "aanwijs" };
/** Het vraagtype (zie TYPEN in quiz.js) waaronder een losse bankvraag valt. */
export const typeVanVorm = vorm => TYPE_VAN_VORM[vorm] || null;
/** Hoeveel toetsitems een bankvraag oplevert (een matrix één per rij). */
export const itemsPerVraag = v => vormVan(v) === "matrix" ? v.matrix.rijen.length : vormVan(v) ? 1 : 0;

// Het antwoordmodel: de sleutel (officiële bank) of de kernpunten, met de uitleg eronder.
function modelVan(v) {
  const kern = v.kern?.length ? `<ul>${v.kern.map(x => `<li>${x}</li>`).join("")}</ul>` : "";
  return [v.sleutel || kern, v.waarom].filter(Boolean).join("<br><br>");
}

// Punten eerlijk verdelen over de rijen van een matrixvraag: de rest gaat naar de eerste rijen.
// Elke rij is een eigen meerkeuzevraag en dus minstens 1 punt waard, anders telt een fout als "Goed. 0 van 0".
export function verdeelPunten(totaal, n) {
  const heel = Math.floor(totaal / n), rest = Math.round(totaal - heel * n);
  return Array.from({ length: n }, (_, i) => Math.max(1, heel + (i < rest ? 1 : 0)));
}

function basis(v, bron, extra) {
  return {
    id: v.id, vraag: v.vraagId || v.id, punten: v.punten ?? 1, behaald: null, answer: null,
    groep: `Les ${v.les_nr} · ${v.onderwerp || "overig"}`, lesNr: v.les_nr ?? null, onderwerp: v.onderwerp || "",
    bron, model: modelVan(v), valkuil: v.valkuil || "",
    ...(v.kaart ? { kaart: v.kaart } : {}),
    ...(v.afbeelding ? { afbeelding: v.afbeelding } : {}), ...(Array.isArray(v.afbeeldingen) ? { afbeeldingen: v.afbeeldingen } : {}),
    ...extra
  };
}

/**
 * Eén bankvraag naar één of meer toetsitems.
 * @param {object} v       De bankvraag.
 * @param {(a: any[]) => any[]} mix  Schudfunctie.
 * @param {"eigen"|"officieel"} bron
 */
export function itemsVan(v, mix, bron = "eigen") {
  const vorm = vormVan(v);
  if (vorm === "matrix") {
    const { kolommen, rijen } = v.matrix;
    const punten = v.matrix.punten || verdeelPunten(v.punten ?? rijen.length, rijen.length);
    return rijen.map(([label, goed], i) => {
      const opts = mix(kolommen.map((text, k) => ({ id: `k${k}`, text })));
      return basis({ ...v, vraagId: v.id, id: `${v.id}-r${i}`, punten: punten[i] }, bron, {
        kind: "mc", variant: "antwoord", opts, correct: `k${goed}`, prompt: v.vraag, intro: `<b>${label}</b>`
      });
    });
  }
  if (vorm === "paren") {
    const paren = v.paren.map((p, i) => ({ id: `p${i}`, term: p.term, oms: p.oms }));
    return [basis(v, bron, { kind: "koppel", prompt: v.vraag, paren, opties: mix(paren.map(p => ({ id: p.id, text: p.oms }))), antwoord: {} })];
  }
  if (vorm === "volgorde") {
    let start = mix(v.volgorde.map((_, i) => i));
    if (start.every((k, i) => k === i)) start = start.slice().reverse();
    return [basis(v, bron, { kind: "volgorde", prompt: v.vraag, stappen: v.volgorde, antwoord: start })];
  }
  if (vorm === "opties") {
    const opts = mix(v.opties.map((text, i) => ({ id: `o${i}`, text })));
    return [basis(v, bron, { kind: "mc", variant: "antwoord", prompt: v.vraag, opts, correct: `o${v.correct}` })];
  }
  if (vorm === "kern") {
    // Bij een open vraag is elk kernpunt één punt waard; dat is hoe het puntenmodel in de app werkt.
    return [basis({ ...v, punten: v.kern.length }, bron, { kind: "open", variant: "open", prompt: v.vraag, kern: v.kern, tekst: "", gemist: [] })];
  }
  if (vorm === "reken") {
    const r = v.reken;
    return [basis(v, bron, { kind: "rekenen", prompt: v.vraag, antwoordGetal: r.antwoord, eenheid: r.eenheid || "",
      marge: Number.isFinite(r.marge) ? r.marge : 0.02, uitwerking: r.uitwerking || "", invoer: "" })];
  }
  if (vorm === "aanwijs") {
    const a = v.aanwijs;
    return [basis(v, bron, { kind: "aanwijs", prompt: v.vraag,
      figuur: { src: a.afbeelding.src, alt: a.afbeelding.alt || "", titel: "", bron: a.afbeelding.bijschrift || "" },
      vlakken: a.gebieden.map(g => ({ id: String(g.id), x: g.x, y: g.y, w: g.w, h: g.h, label: g.label || String(g.id) })),
      doel: String(a.correct), uitleg: "" })];
  }
  return [];
}

// De casus boven de deelvragen. `gegeven` is wat je op de echte toets aan figuren en tabellen krijgt.
const casusBlok = (c, sleutel, punten, letter, n) => ({
  id: sleutel, titel: c.titel,
  tekst: c.tekst || `Lessen ${(c.lessen || []).join(" en ")}. Je krijgt bij deze casus de gegevens hieronder.`,
  achtergrond: c.gegeven || [], afbeelding: c.afbeelding || null, afbeeldingen: c.afbeeldingen || [], bron: "",
  punten, letter, n
});

/**
 * Alle bruikbare vragen uit de banken, na filteren.
 * @param {{eigen?: object|null, slides?: object|null, officieel?: object|null}} banken
 * @param {{lessen?: number[], onderwerpen?: string[], bron?: "alles"|"officieel"|"eigen", ids?: string[]|null}} filter
 * @returns {{v: object, bron: string, casus: object|null, sleutel: string|null, n: number, type: string}[]}
 */
export function bankVragen(banken = {}, { lessen = [], onderwerpen = [], bron = "alles", ids = null } = {}) {
  const uit = [];
  // [sleutel, bron, bank]: de sleutel houdt casussen uit verschillende banken uit elkaar.
  const bronnen = [["eigen", "eigen", banken.eigen], ["slides", "eigen", banken.slides], ["officieel", "officieel", banken.officieel]]
    .filter(([, b, bank]) => bank && (bron === "alles" || bron === b));
  const lesSet = new Set(lessen.map(Number)), ondSet = new Set(onderwerpen), idSet = ids ? new Set(ids) : null;
  for (const [sl, b, bank] of bronnen) {
    const casussen = new Map((bank.casussen || []).map(c => [c.id, c]));
    for (const v of bank.vragen || []) {
      const n = itemsPerVraag(v);
      if (!n) continue;
      if (lesSet.size && !lesSet.has(Number(v.les_nr))) continue;
      if (ondSet.size && !ondSet.has(v.onderwerp)) continue;
      if (idSet && !idSet.has(v.id)) continue;
      const c = v.casus != null ? casussen.get(v.casus) || null : null;
      uit.push({ v, bron: b, casus: c, sleutel: c ? `${sl}:${c.id}` : null, n, type: c ? "casus" : typeVanVorm(vormVan(v)) });
    }
  }
  return uit;
}

/** Hoeveel toetsitems er per vraagtype in deze selectie zitten, en samen. */
export function bankVoorraad(banken, filter) {
  const voorraad = Object.fromEntries(TYPEN.map(t => [t, 0]));
  const lijst = bankVragen(banken, filter);
  for (const x of lijst) voorraad[x.type] += x.n;
  return { voorraad, items: lijst.reduce((s, x) => s + x.n, 0), vragen: lijst.length };
}

/** Lesnummers met vragen erin, met het aantal toetsitems per les. */
export function bankLessen(banken, bron = "alles") {
  const per = new Map();
  for (const x of bankVragen(banken, { bron })) per.set(Number(x.v.les_nr), (per.get(Number(x.v.les_nr)) || 0) + x.n);
  return [...per.entries()].filter(([nr]) => Number.isFinite(nr)).sort((a, b) => a[0] - b[0]).map(([nr, n]) => ({ nr, n }));
}

/** Onderwerpen per les, in de volgorde van de bank. */
export function bankOnderwerpen(banken, bron = "alles") {
  const gezien = new Map();
  for (const x of bankVragen(banken, { bron })) if (x.v.onderwerp && !gezien.has(x.v.onderwerp)) gezien.set(x.v.onderwerp, Number(x.v.les_nr));
  return [...gezien.entries()].map(([onderwerp, les]) => ({ onderwerp, les })).sort((a, b) => (a.les || 0) - (b.les || 0));
}

const NAAM = { casus: "casus", koppel: "koppel", volgorde: "volgorde", rekenen: "reken", aanwijs: "aanwijs", mc: "meerkeuze", open: "open " };

/**
 * Stelt een toets samen.
 * @param {{eigen?: object|null, officieel?: object|null}} banken
 * @param {{n?: number, mix?: object, lessen?: number[], onderwerpen?: string[], bron?: string, ids?: string[]|null,
 *          random?: () => number, weightOf?: (id: string) => number}} opts
 *   `n` telt toetsitems (een matrixvraag telt per rij). `mix` = gewichten per vraagtype (zie MIX_STD).
 * @returns {{items: object[], aanpassing: string[]}}
 */
export function bouwToets(banken, { n = 20, mix: mIn = {}, lessen = [], onderwerpen = [], bron = "alles", ids = null,
  random = Math.random, weightOf = () => 1 } = {}) {
  const aanpassing = [];
  const mix = mixMet(random);
  const pool = bankVragen(banken, { lessen, onderwerpen, bron, ids });
  if (!pool.length) return { items: [], aanpassing };

  // Eenheden: een casus (zijn deelvragen in de volgorde van de bank) of een losse vraag.
  const casusEenheden = new Map(), los = Object.fromEntries(TYPEN.map(t => [t, []]));
  for (const x of pool) {
    if (x.sleutel) { if (!casusEenheden.has(x.sleutel)) casusEenheden.set(x.sleutel, { casus: x.casus, bron: x.bron, vragen: [] }); casusEenheden.get(x.sleutel).vragen.push(x); }
    else los[x.type].push(x);
  }
  const voorraad = Object.fromEntries(TYPEN.map(t => [t, 0]));
  for (const x of pool) voorraad[x.type] += x.n;
  const totaal = pool.reduce((s, x) => s + x.n, 0);

  // Typen zonder voorraad vallen af; hun deel gaat naar meerkeuze en open.
  const m = Object.fromEntries(TYPEN.map(t => [t, Math.max(0, +mIn[t] || 0)]));
  for (const t of TYPEN) {
    if (m[t] > 0 && !voorraad[t]) {
      if (m[t] >= 10) aanpassing.push(`geen ${NAAM[t]}vragen in deze selectie`);
      if (t !== "mc" && t !== "open") { m.mc += m[t] * 0.6; m.open += m[t] * 0.4; }
      m[t] = 0;
    }
  }
  if (!TYPEN.some(t => m[t] > 0)) for (const t of TYPEN) if (voorraad[t]) m[t] = 1;

  if (n > totaal) { aanpassing.push(`minder vragen dan gevraagd: deze selectie heeft er ${totaal}`); n = totaal; }
  // Verdeling met de grootste-restmethode, zodat de aantallen precies optellen tot n.
  const tot = TYPEN.reduce((s, t) => s + m[t], 0) || 1;
  const ruw = TYPEN.map(t => [t, n * m[t] / tot]);
  const doel = Object.fromEntries(ruw.map(([t, x]) => [t, Math.floor(x)]));
  let over = n - Object.values(doel).reduce((s, x) => s + x, 0);
  for (const [t] of ruw.slice().sort((a, b) => (b[1] % 1) - (a[1] % 1))) { if (over <= 0) break; if (m[t] > 0) { doel[t]++; over--; } }
  doel.mc += over;

  const gewicht = x => weightOf(x.v.id);
  const gekozen = [];   // { eenheid: [x, …], casus? }
  const gebruikt = new Set();
  let gezet = 0;

  // Een casus past (eventueel ingekort tot de eerste deelvragen) in het budget dat over is.
  const neemCasus = (e, budget) => {
    const vrij = e.vragen.filter(x => !gebruikt.has(x));
    const neem = [];
    let som = 0;
    for (const x of vrij) { if (som + x.n > budget) break; neem.push(x); som += x.n; }
    if (!neem.length) return 0;
    neem.forEach(x => gebruikt.add(x));
    // Al eerder een deel van deze casus gekozen (ingekort)? Dan erbij, zodat de casus één blok blijft.
    if (e.blok) e.blok.vragen.push(...neem);
    else gekozen.push(e.blok = { vragen: neem, casus: e.casus, sleutel: neem[0].sleutel });
    return som;
  };
  const neemLos = (x, budget) => {
    if (gebruikt.has(x) || x.n > budget) return 0;
    gebruikt.add(x); gekozen.push({ vragen: [x], casus: null });
    return x.n;
  };

  const eenheden = gewogen([...casusEenheden.values()], e => e.vragen.reduce((s, x) => s + gewicht(x), 0) / e.vragen.length, random);
  let budget = doel.casus;
  for (const e of eenheden) { if (budget <= 0) break; budget -= neemCasus(e, budget); }
  gezet += doel.casus - budget;
  for (const t of TYPEN) {
    if (t === "casus" || !doel[t]) continue;
    let b = doel[t];
    for (const x of gewogen(los[t], gewicht, random)) { if (b <= 0) break; b -= neemLos(x, b); }
    gezet += doel[t] - b;
  }
  // Tekort (te weinig van een type): aanvullen met wat er nog over is, eerst losse vragen.
  if (gezet < n) {
    for (const x of gewogen(TYPEN.flatMap(t => los[t]), gewicht, random)) { if (gezet >= n) break; gezet += neemLos(x, n - gezet); }
    for (const e of eenheden) { if (gezet >= n) break; gezet += neemCasus(e, n - gezet); }
  }

  // Items maken. Deelvragen van een casus blijven bij elkaar en op volgorde; de blokken worden geschud.
  const blokken = gekozen.map(g => {
    const its = g.vragen.flatMap(x => itemsVan(x.v, mix, x.bron));
    if (g.casus) {
      const punten = its.reduce((s, i) => s + i.punten, 0);
      its.forEach((it, i) => { it.casus = casusBlok(g.casus, g.sleutel, punten, "ABCDEFGHIJKLMNOP"[i] || "?", its.length); });
    }
    return its;
  });
  return { items: mix(blokken).flat(), aanpassing };
}

const VORM_SLEUTELS = ["opties", "kern", "paren", "volgorde", "matrix", "reken", "aanwijs"];
const RICH_TAGS = new Set(["b", "i", "u", "em", "strong", "br", "sup", "sub", "ul", "ol", "li", "p", "table", "thead", "tbody", "tr", "th", "td", "caption"]);

/**
 * Controleert een toetsbankbestand (zie het formaat bovenaan). Gebruikt door tools/validate-data.js.
 * @param {object} bank
 * @param {{module?: string, bestaat?: (pad: string) => boolean, lessen?: number[]}} opts
 * @returns {{fouten: string[], waarschuwingen: string[]}}
 */
export function controleerToetsbank(bank, { module, bestaat = () => true, lessen = [] } = {}) {
  const fouten = [], waarschuwingen = [];
  const fout = (waar, m) => fouten.push(`${waar}: ${m}`), let_op = (waar, m) => waarschuwingen.push(`${waar}: ${m}`);
  const isStr = x => typeof x === "string" && x.trim().length > 0;
  const tags = (waar, tekst) => { for (const [, t] of String(tekst ?? "").matchAll(/<\/?([a-zA-Z][a-zA-Z0-9]*)([^>]*)>/g)) if (!RICH_TAGS.has(t.toLowerCase())) { let_op(waar, `<${t}> wordt als tekst getoond`); return; } };
  const kaleTags = (waar, tekst) => { if (/<(table|thead|tbody|tr|th|td|caption|p|b|i|ul|ol|li)\s+[^>]*>/i.test(String(tekst ?? ""))) let_op(waar, "tags met attributen worden als tekst getoond; gebruik kale tags"); };
  const afb = (waar, a) => {
    if (!a || !isStr(a.src)) { fout(waar, "afbeelding zonder src"); return; }
    if (!a.src.startsWith("data:image/") && !bestaat(a.src)) fout(waar, `afbeelding ${a.src} bestaat niet`);
    if (!isStr(a.alt)) fout(waar, `afbeelding ${a.src} mist een alt-tekst`);
  };
  if (!bank || typeof bank !== "object") return { fouten: ["geen object"], waarschuwingen };
  if (module && bank.module !== module) fout("module", `"${bank.module}" ≠ "${module}"`);
  if (!Array.isArray(bank.vragen) || !bank.vragen.length) fout("vragen", "ontbreekt of is leeg");

  const casussen = new Map();
  for (const c of bank.casussen || []) {
    const w = `casus ${c?.id ?? "?"}`;
    if (!isStr(c?.id)) { fout(w, "id ontbreekt"); continue; }
    if (casussen.has(c.id)) fout(w, "dubbele casus-id");
    casussen.set(c.id, 0);
    if (!isStr(c.titel)) fout(w, "titel ontbreekt");
    if (c.gegeven !== undefined && !Array.isArray(c.gegeven)) fout(w, "gegeven moet een lijst zijn");
    for (const a of c.afbeeldingen || []) afb(w, a);
    if (c.afbeelding) afb(w, c.afbeelding);
    for (const x of [c.tekst, ...(c.gegeven || [])]) { tags(w, x); kaleTags(w, x); }
  }

  const ids = new Set(), lesSet = new Set(lessen.map(Number));
  for (const [i, v] of (bank.vragen || []).entries()) {
    const w = `vraag ${v?.id ?? `#${i}`}`;
    if (!v || typeof v !== "object") { fout(w, "geen object"); continue; }
    if (!isStr(v.id)) fout(w, "id ontbreekt");
    else if (ids.has(v.id)) fout(w, "dubbele id");
    else ids.add(v.id);
    if (!Number.isInteger(v.les_nr)) fout(w, "les_nr moet een geheel getal zijn");
    else if (lesSet.size && !lesSet.has(v.les_nr)) let_op(w, `les ${v.les_nr} staat niet in de lessen van de module`);
    if (!isStr(v.onderwerp)) fout(w, "onderwerp ontbreekt");
    if (!isStr(v.vraag)) fout(w, "vraagtekst ontbreekt");
    if (v.punten !== undefined && !(typeof v.punten === "number" && v.punten > 0)) fout(w, "punten moet een positief getal zijn");
    const vormen = VORM_SLEUTELS.filter(k => v[k] !== undefined);
    if (vormen.length !== 1) fout(w, vormen.length ? `meer dan één vorm (${vormen.join(", ")})` : "geen vorm (opties, kern, paren, volgorde, matrix, reken of aanwijs)");
    if (v.opties !== undefined) {
      if (!Array.isArray(v.opties) || v.opties.length < 2) fout(w, "opties: minstens twee");
      else if (!Number.isInteger(v.correct) || v.correct < 0 || v.correct >= v.opties.length) fout(w, "correct wijst buiten de opties");
    }
    if (v.kern !== undefined && !(Array.isArray(v.kern) && v.kern.length && v.kern.every(isStr))) fout(w, "kern: een lijst kernpunten");
    if (v.paren !== undefined && !(Array.isArray(v.paren) && v.paren.length >= 2 && v.paren.every(p => isStr(p?.term) && isStr(p?.oms)))) fout(w, "paren: minstens twee {term, oms}");
    if (v.volgorde !== undefined && !(Array.isArray(v.volgorde) && v.volgorde.length >= 2 && v.volgorde.every(isStr))) fout(w, "volgorde: minstens twee stappen");
    if (v.matrix !== undefined) {
      const k = v.matrix?.kolommen, r = v.matrix?.rijen;
      if (!Array.isArray(k) || k.length < 2 || !Array.isArray(r) || !r.length) fout(w, "matrix: kolommen (≥ 2) en rijen nodig");
      else for (const rij of r) if (!Array.isArray(rij) || !isStr(rij[0]) || !Number.isInteger(rij[1]) || rij[1] < 0 || rij[1] >= k.length) { fout(w, `matrix: rij ${JSON.stringify(rij).slice(0, 60)} klopt niet`); break; }
    }
    if (v.reken !== undefined) {
      if (!Number.isFinite(v.reken?.antwoord)) fout(w, "reken: antwoord moet een getal zijn");
      if (v.reken?.marge !== undefined && !(v.reken.marge >= 0 && v.reken.marge < 1)) fout(w, "reken: marge is relatief (0 = exact, kleiner dan 1)");
    }
    if (v.aanwijs !== undefined) {
      const a = v.aanwijs || {};
      afb(w, a.afbeelding);
      const g = Array.isArray(a.gebieden) ? a.gebieden : [];
      if (g.length < 2) fout(w, "aanwijs: minstens twee gebieden");
      const gids = new Set();
      for (const x of g) {
        if (gids.has(String(x.id))) fout(w, `aanwijs: dubbel gebied ${x.id}`); gids.add(String(x.id));
        for (const k of ["x", "y", "w", "h"]) if (typeof x[k] !== "number" || x[k] < 0 || x[k] > 100) fout(w, `aanwijs: gebied ${x.id}: ${k} moet 0–100 zijn`);
        if (x.x + x.w > 100.01 || x.y + x.h > 100.01) fout(w, `aanwijs: gebied ${x.id} valt buiten de afbeelding`);
      }
      if (!gids.has(String(a.correct))) fout(w, "aanwijs: correct is geen gebied");
    }
    if (v.casus !== undefined) {
      if (!casussen.has(v.casus)) fout(w, `casus ${v.casus} bestaat niet`);
      else casussen.set(v.casus, casussen.get(v.casus) + 1);
    }
    for (const a of v.afbeeldingen || []) afb(w, a);
    for (const x of [v.vraag, v.waarom, v.valkuil, ...(Array.isArray(v.opties) ? v.opties : [])]) { tags(w, x); kaleTags(w, x); }
  }
  for (const [id, n] of casussen) if (n < 2) fout(`casus ${id}`, `heeft ${n} ${n === 1 ? "vraag" : "vragen"}; minstens 2`);
  return { fouten, waarschuwingen };
}
