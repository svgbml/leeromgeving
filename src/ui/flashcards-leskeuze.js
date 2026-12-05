// Les-chips met meervoudige keuze plus snelkeuzes per toets, voor de flashcards en de video's.
// Opmaak: klassen lk-* in style.css (sectie "Pagina: flashcards"). Leeg = alle lessen. De snelkeuzes komen uit het
// veld `toets` van de lessen in de moduledata: een groep met minstens twee lessen (en niet alle
// lessen) krijgt een eigen knop.
import { esc } from "../domain/text.js";
import { $$ } from "../core/dom.js";
import { SEP } from "./keuzeveld.js";

const VINK = `<svg class="lk-cb" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke-width="1.4"></rect><path d="M4.5 8.2l2.4 2.3 4.6-5" fill="none" stroke-width="1.8"></path></svg>`;

// "les 2–5" bij aaneengesloten nummers, anders "les 2, 3 en 7".
function nummers(ns) {
  const s = [...ns].sort((a, b) => a - b);
  if (s.every((n, i) => !i || n === s[i - 1] + 1)) return `les ${s[0]}–${s.at(-1)}`;
  return `les ${s.slice(0, -1).join(", ")} en ${s.at(-1)}`;
}

function toetsGroepen(items) {
  const per = new Map();
  for (const it of items) if (it.l.toets) (per.get(it.l.toets) || per.set(it.l.toets, []).get(it.l.toets)).push(it);
  return [...per].filter(([, g]) => g.length >= 2 && g.length < items.length)
    .map(([toets, g]) => ({ namen: g.map(x => x.naam), label: `${toets}: ${nummers(g.map(x => x.l.nr))}` }));
}

const zelfde = (a, b) => a.length === b.length && a.every(x => b.includes(x));

/**
 * items: [{ l, naam, n }] in lesvolgorde; gekozen: namen; eenheid: n => "4 video's".
 * De hele kiezer draagt ook de klasse les-chips (hook voor de e2e-tests).
 */
export function lesKiezer({ id, items, gekozen, eenheid }) {
  const groepen = toetsGroepen(items);
  return `<div class="lk-pick les-chips">
    <div class="lk-pick-h">
      <h3 id="${esc(id)}-kop">Lessen, meerdere tegelijk</h3>
      <div class="lk-quick" role="group" aria-label="Snelkeuze per toets">
        ${groepen.map(g => `<button type="button" class="chip lk-chip lk-tq" data-actie="lesToets" data-lessen="${esc(g.namen.join(SEP))}" aria-pressed="${zelfde(g.namen, gekozen)}">${esc(g.label)}</button>`).join("")}
        <button type="button" class="chip lk-btn-q" data-actie="lesChip" data-les="">Alle lessen</button>
      </div>
    </div>
    <div class="lk-chips" role="group" aria-labelledby="${esc(id)}-kop">
      ${items.map(it => `<button type="button" class="chip lk-chip" data-actie="lesChip" data-les="${esc(it.naam)}" title="${esc(it.l.titel)}" aria-label="${esc(`Les ${it.l.nr} ${it.l.titel}, ${eenheid(it.n)}`)}" aria-pressed="${gekozen.includes(it.naam)}">${VINK}Les ${esc(it.l.nr)} <span class="lk-id">${it.n}</span></button>`).join("")}
    </div>
  </div>`;
}

// Chips en snelkeuzes bijwerken na een nieuwe keuze.
export function toonLesKeuze(root, gekozen) {
  for (const b of $$(".lk-chips .lk-chip", root)) b.setAttribute("aria-pressed", String(gekozen.includes(b.dataset.les)));
  for (const b of $$(".lk-tq", root)) b.setAttribute("aria-pressed", String(zelfde(b.dataset.lessen.split(SEP), gekozen)));
}

// Nieuwe keuze na een klik op een les-chip of snelkeuze; houdt de lesvolgorde aan.
export function nieuweLesKeuze(el, gekozen, items) {
  let nw;
  if (el.dataset.actie === "lesToets") { const g = el.dataset.lessen.split(SEP); nw = zelfde(g, gekozen) ? [] : g; }
  else if (!el.dataset.les) nw = [];
  else nw = gekozen.includes(el.dataset.les) ? gekozen.filter(x => x !== el.dataset.les) : [...gekozen, el.dataset.les];
  const volg = items.map(i => i.naam);
  return nw.filter(x => volg.includes(x)).sort((a, b) => volg.indexOf(a) - volg.indexOf(b));
}

// "les 2 Plasmiden, les 3 PCR en primer design"
export const lesNamenZin = (gekozen, items) => items.filter(i => gekozen.includes(i.naam)).map(i => `les ${i.l.nr} ${i.l.titel}`).join(", ");
