// Waar de plaatjeskaarten vandaan komen: de figuren van de site (data/plaatjes.json) en de eigen plaatjes.
// Eigen plaatjes staan in IndexedDB, want localStorage is te klein voor foto's. Ze blijven op dit apparaat: de
// synchronisatie neemt alleen de voortgang mee, het plaatje zelf gaat met exporteren en importeren.
import { prog, bewaar } from "./store.js";
import { isPlaatSleutel, sleutel } from "../domain/plaatjes.js";
import { isDue } from "../domain/srs.js";

let vast = null;
const laadVast = () => (vast ||= fetch("data/plaatjes.json").then(r => { if (!r.ok) throw new Error(`${r.status}`); return r.json(); })
  .catch(e => { vast = null; throw e; }));

let dbP = null;
const db = () => (dbP ||= new Promise((res, rej) => {
  const r = indexedDB.open("leeromgeving-plaatjes", 1);
  r.onupgradeneeded = () => r.result.createObjectStore("plaatjes", { keyPath: "id" });
  r.onsuccess = () => res(r.result);
  r.onerror = () => rej(r.error);
}).catch(e => { dbP = null; throw e; }));
async function doe(modus, f) {
  const d = await db();
  return new Promise((res, rej) => {
    const tx = d.transaction("plaatjes", modus), q = f(tx.objectStore("plaatjes"));
    // Pas klaar als de transactie klaar is: een volle schijf meldt zich pas daar.
    tx.oncomplete = () => res(q.result);
    tx.onerror = tx.onabort = () => rej(tx.error || q.error);
  });
}
export const eigenPlaatjes = () => doe("readonly", s => s.getAll());

// Alle plaatjes van een module. Zonder IndexedDB (privévenster) blijven de figuren van de site werken.
export async function laadPlaatjes(modId) {
  const [v, eigen] = await Promise.all([laadVast(), eigenPlaatjes().catch(() => [])]);
  return [...(v[modId] || []), ...eigen.filter(p => p.mod === modId).sort((a, b) => a.t - b.t).map(p => ({ ...p, eigen: true }))];
}

// Hoeveel plaatjeskaarten er klaarstaan. Laadt de plaatjes alleen als er iets kan klaarstaan, en telt geen
// voortgang van een eigen plaatje dat alleen op een ander apparaat staat.
export async function aantalKlaar(modId, now = Date.now()) {
  const cards = prog(modId).cards;
  const klaar = Object.keys(cards).filter(k => isPlaatSleutel(k) && isDue(cards[k], now));
  if (!klaar.length) return 0;
  const er = new Set((await laadPlaatjes(modId)).flatMap(p => p.vlakken.map(v => sleutel(p.id, v.id))));
  return klaar.filter(k => er.has(k)).length;
}

// Voortgang van verdwenen kaarten weghalen, ook bij de volgende synchronisatie.
function wisKaarten(modId, sleutels) {
  const p = prog(modId), weg = sleutels.filter(k => p.cards[k]);
  if (!weg.length) return;
  for (const k of weg) { delete p.cards[k]; (p.terug ||= {})[k] = Date.now(); }
  bewaar(modId);
}

export async function bewaarPlaatje(p) {
  const oud = await doe("readonly", s => s.get(p.id));
  await doe("readwrite", s => s.put(p));
  // Vraag de browser om deze opslag niet op te ruimen bij ruimtegebrek; weigeren mag.
  navigator.storage?.persist?.().catch(() => {});
  if (!oud) return;
  const blijft = new Set(p.vlakken.map(v => v.id));
  if (oud.mod !== p.mod) {
    const van = prog(oud.mod).cards, naar = prog(p.mod);
    for (const id of blijft) { const k = sleutel(p.id, id); if (van[k]) { naar.cards[k] = van[k]; if (naar.terug) delete naar.terug[k]; } }
    bewaar(p.mod);
  }
  wisKaarten(oud.mod, oud.vlakken.filter(v => oud.mod !== p.mod || !blijft.has(v.id)).map(v => sleutel(p.id, v.id)));
}
export async function verwijderPlaatje(p) {
  await doe("readwrite", s => s.delete(p.id));
  wisKaarten(p.mod, p.vlakken.map(v => sleutel(p.id, v.id)));
}
