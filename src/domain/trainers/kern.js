// Gedeelde logica van de trainers (94 t/m 98): welke opgave komt nu, en de stand per opgave.
// Een trainer levert een pool: [{ key, maak(rng) }]. De stand per trainer is
// { items: { key: { ok, no, f, t } }, gewist }: f = 1 zolang de laatste keer fout ging.
import { shuffle } from "../text.js";

export const leegStand = () => ({ items: {} });
export function noteerAntwoord(stand, key, goed, nu = Date.now()) {
  const i = (stand.items[key] ||= { ok: 0, no: 0, f: 0, t: 0 });
  goed ? i.ok++ : i.no++;
  i.f = goed ? 0 : 1; i.t = nu;
  return stand;
}
export const foutKeys = (stand, pool) => pool.filter(p => stand?.items?.[p.key]?.f).map(p => p.key);

// Nieuw en fout komen vaker langs dan wat je al kent; nooit twee keer dezelfde achter elkaar.
export function kiesOpgave(pool, stand, rng, { alleenFouten = false, vorige = null } = {}) {
  let lijst = alleenFouten ? pool.filter(p => stand?.items?.[p.key]?.f) : pool;
  if (lijst.length > 1) lijst = lijst.filter(p => p.key !== vorige);
  if (!lijst.length) return null;
  const gewicht = p => { const s = stand?.items?.[p.key]; return !s ? 3 : s.f ? 5 : 1 + 2 / (1 + s.ok); };
  let r = rng() * lijst.reduce((s, p) => s + gewicht(p), 0);
  for (const p of lijst) { r -= gewicht(p); if (r <= 0) return p; }
  return lijst.at(-1);
}

export const kies = (rng, lijst) => lijst[Math.floor(rng() * lijst.length)];
export const heel = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
// Meerkeuze: het juiste antwoord plus n-1 unieke afleiders, door elkaar.
export function opties(rng, juist, afleiders, n = 4) {
  const rest = shuffle([...new Set(afleiders)].filter(x => x !== juist), rng).slice(0, n - 1);
  const lijst = shuffle([juist, ...rest], rng);
  return { lijst, juist: lijst.indexOf(juist) };
}

// Synchroniseren: per opgave de laatst gemaakte stand; wat voor het wissen is gemaakt, blijft weg.
const num = x => (Number.isFinite(x) ? x : 0);
const isObj = x => x !== null && typeof x === "object" && !Array.isArray(x);
export function normaliseTrainers(ruw) {
  const uit = {};
  if (isObj(ruw)) for (const [id, s] of Object.entries(ruw)) {
    if (!isObj(s) || !isObj(s.items)) continue;
    uit[id] = { items: {}, ...(num(s.gewist) ? { gewist: s.gewist } : {}) };
    for (const [k, i] of Object.entries(s.items)) if (isObj(i)) uit[id].items[k] = { ok: num(i.ok), no: num(i.no), f: i.f ? 1 : 0, t: num(i.t) };
  }
  return uit;
}
export function voegTrainersSamen(ruwA, ruwB) {
  const a = normaliseTrainers(ruwA), b = normaliseTrainers(ruwB), uit = {};
  for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const gewist = Math.max(num(a[id]?.gewist), num(b[id]?.gewist)), items = {};
    for (const kant of [a[id], b[id]]) for (const [k, i] of Object.entries(kant?.items || {})) {
      if (i.t > gewist && (!items[k] || i.t > items[k].t)) items[k] = i;
    }
    uit[id] = { items, ...(gewist ? { gewist } : {}) };
  }
  return uit;
}

// Getypte antwoorden: hoofdletters, accenten, streepjes en haakjes tellen niet mee. Een code (Ala, W) moet precies kloppen.
export const vormAntwoord = s => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/^(the|a|an|to|de|het|een)\s+/, "").replace(/[^a-z0-9αβγµ]+/g, "");
function afstand(a, b) {
  let rij = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nu = [i];
    for (let j = 1; j <= b.length; j++) nu[j] = Math.min(rij[j] + 1, nu[j - 1] + 1, rij[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    rij = nu;
  }
  return rij[b.length];
}
// "goed", "bijna" (één letter verschil in een langer woord; telt als goed, de spelling wordt getoond) of "fout".
export function kijkNaTekst(invoer, antwoorden, { code = false } = {}) {
  const v = vormAntwoord(invoer), juist = antwoorden.map(vormAntwoord);
  if (!v) return "fout";
  if (juist.includes(v)) return "goed";
  return !code && juist.some(j => j.length >= 7 && afstand(v, j) === 1) ? "bijna" : "fout";
}
