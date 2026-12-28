// Vleugelkiezer boven de tabbalk, en de tabbalk die per vleugel wisselt (OVERHAUL.md › B0).
// De theorietabs blijven de statische <nav> uit index.html: die staat er bij het eerste beeld al,
// houdt zijn iconen en hoeft nooit opnieuw getekend te worden. De andere vleugels krijgen een
// tweede <nav> die JS vult. Zo staat elke tabbalk precies één keer in de code.
import { VLEUGELS, tabsVan, routeVan, STANDAARD_VLEUGEL, vleugelBijModule } from "../domain/vleugels.js";
import { esc } from "../domain/text.js";
import { $ } from "../core/dom.js";

// Iconen voor de lab-, project- en PPO-tabs; de theorietabs hebben de hunne in index.html.
const ICOON = {
  voorbereiding: '<path d="M6 3h12v5l-4 4 4 4v5H6v-5l4-4-4-4z"/>',
  protocollen: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5"/>',
  analyse: '<path d="M4 19V9M10 19V5M16 19v-6M21 19H3"/>',
  verhaal: '<path d="M5 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H5zM19 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  doel: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  inleveren: '<path d="M12 3v12M8 11l4 4 4-4M4 19h16"/>',
  rubrics: '<path d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14"/>',
  opdrachten: '<path d="M5 6h14M5 12h14M5 18h14M3 6h.01M3 12h.01M3 18h.01"/>',
  eisen: '<path d="M6 3h8l5 5v13H6zM14 3v5h5M9 12l2 2 4-4"/>',
  bewijs: '<path d="M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  deadlines: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 11h16"/>',
  agenda: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4M16 3v4M4 11h16M8 15h3M8 18h6"/>',
  lessen: '<path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-7a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h7z"/>',
  structuren: '<path d="M8 4l5 3v6l-5 3-5-3V7zM13 7l5-3M13 13l5 3M18 16v4"/>',
  rekenen: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  microscopie: '<path d="M6 20h13M9 17h6M10 4l4 1-2 8-4-1zM14 8a6 6 0 0 1 1 11"/>',
  statistiek: '<path d="M3 19h18M4 17c4 0 4-12 8-12s4 12 8 12"/>',
  termen: '<path d="M4 5h9M8 3v2M11 5c-1 5-4 8-7 9M6 8c1 3 4 5 6 6M12 21l4-10 4 10M13.5 18h5"/>',
  oefenen: '<path d="M4 20l4-1 11-11-3-3L5 16zM14 6l3 3"/>'
};

// Iconen in de zijbalk, per vleugel (ontwerp 41).
const VLEUGEL_ICOON = {
  theorie: '<path d="M2 3h12M2 8h12M2 13h8" stroke="currentColor" stroke-width="1.6"/>',
  lab: '<path d="M6 1h4M7 1v5l-4 8h10l-4-8V1" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  project: '<rect x="2" y="3" width="12" height="10" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 7h12" stroke="currentColor" stroke-width="1.6"/>',
  bio: '<path d="M4 1c0 4 8 4 8 7s-8 3-8 7M12 1c0 4-8 4-8 7s8 3 8 7M5 4h6M5 12h6" fill="none" stroke="currentColor" stroke-width="1.4"/>',
  trainers: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="8" cy="8" r="2" fill="currentColor"/>',
  ppo: '<path d="M3 2h10v12H3z M6 6h4M6 9h4" fill="none" stroke="currentColor" stroke-width="1.6"/>'
};

// `moduleId`: kopjes die maar bij één module horen (bio-informatica) alleen bij die module tonen.
export function tekenVleugelkiezer(huidige, moduleId) {
  const vak = $("#vleugelkiezer");
  if (!vak) return;
  vak.innerHTML = Object.entries(VLEUGELS).filter(([id]) => vleugelBijModule(id, moduleId)).map(([id, v]) =>
    `<a class="vleugel" href="#/${esc(routeVan(id, tabsVan(id)[0].id))}" data-vleugel="${esc(id)}"${
      id === huidige ? ' aria-current="true"' : ""}>${VLEUGEL_ICOON[id] ? `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">${VLEUGEL_ICOON[id]}</svg>` : ""}${esc(v.naam)}<span class="vleugel-lu">${esc(v.lu)}</span></a>`).join("");
}

let getekend = null;
export function tekenTabs(vleugel) {
  const vast = $("#tabs-theorie"), eigen = $("#tabs-vleugel");
  if (!vast || !eigen) return;
  const theorie = vleugel === STANDAARD_VLEUGEL;
  vast.hidden = !theorie;
  eigen.hidden = theorie;
  if (theorie || vleugel === getekend) return;
  eigen.innerHTML = tabsVan(vleugel).map(t => {
    const route = routeVan(vleugel, t.id);
    return `<a href="#/${esc(route)}" data-route="${esc(route)}">${
      ICOON[t.id] ? `<svg aria-hidden="true" viewBox="0 0 24 24">${ICOON[t.id]}</svg>` : ""
      }<span class="tab-t">${esc(t.t)}</span>${t.kort ? `<span class="tab-k">${esc(t.kort)}</span>` : ""}</a>`;
  }).join("");
  getekend = vleugel;
}
