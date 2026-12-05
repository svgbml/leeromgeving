// Gedeelde stukken van de drie labschermen in de huisstijl (ontwerpen L-B1, L-C1, L-B3): de kop,
// de dossierkop van de sessie (keuzelijst, vorige/volgende, kerngegevens, herkomst) en het
// zijpaneel "Deze sessie". Alles komt uit de echte data; wat er niet is, wordt weggelaten.
import { esc, kort } from "../domain/text.js";
import { experimentenVan, apparatuurVan, stappen } from "../domain/lab.js";
import { sessieSub } from "./labsessie.js";
import { link } from "../core/router.js";

export const ICOON = {
  doc: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="10" height="12" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4.5 4.5h5M4.5 7h5M4.5 9.5h3" stroke="currentColor" stroke-width="1.3"/></svg>`,
  info: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7 6v4M7 4v.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  prep: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 3h10M2 7h10M2 11h6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  analyse: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 12V2M2 12h10M4.5 9l2.5-3 2 2 3-4" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  slot: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="6" width="10" height="7" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.5 6V4a2.5 2.5 0 0 1 5 0" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  vorige: `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M8 2L4 6l4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  volgende: `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  vergroot: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9 9l3.5 3.5M4 6h4M6 4v4" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
};

// Zoals in het ontwerp: "Week 3 · Lab 6: Insert check"; zonder week het volgnummer.
const optieLabel = (s, n) => `${Number.isFinite(s?.week) ? `Week ${s.week}` : `Sessie ${n + 1}`} · ${kort(s?.titel || "zonder titel", 70)}`;

// Herkomstregel van de dossierkop (zelfde tekst als labsessie.js > herkomst, bron achteraan).
export const herkomstLb = sessie => `<span>Uit de practicumhandleiding, automatisch ontleed. Aantallen zijn een ondergrens:
  waar een handleiding geen kopje Uitvoering gebruikt, zijn stappen gemist. De handleiding zelf is de
  bron in het lab.${sessie?.bron ? ` Bron: ${esc(sessie.bron)}.` : ""}</span>`;

export const labCode = i => `LAB-${String(i + 1).padStart(2, "0")}`;

// Kop van de pagina: h1, sub-regel (.sub blijft, tests lezen hem) en rechts iets optioneels.
export const labKop = (titel, mod, sessie, i, rechts = "") => `<div class="lb-head">
  <div><h1>${esc(titel)}</h1><p class="sub">${sessie ? sessieSub(mod, sessie, i) : `Lab · ${esc(mod?.titel || "")}`}</p></div>
  ${rechts}</div>`;

export const gedaanPil = gedaan => gedaan
  ? `<span class="lb-pill lb-g">uitgewerkt</span>`
  : `<span class="lb-pill lb-a">nog niet uitgewerkt</span>`;

// De dossierkop van de sessie.
export function dossier({ route, mod, sessies, i, gedaan, herkomstHtml }) {
  const sessie = sessies[i];
  const exps = experimentenVan(sessie);
  const st = stappen(sessie);
  const buur = (n, richting) => {
    const s = sessies[n];
    if (!s) return "";
    const naam = esc(kort(s.titel || `Sessie ${n + 1}`, 34));
    return `<a class="lb-btn lb-btn-q lb-btn-s" href="${esc(link(route, { sessie: n }))}"
      aria-label="${richting === "vorige" ? "Vorige" : "Volgende"} sessie: ${esc(s.titel || "")}">${
      richting === "vorige" ? `${ICOON.vorige}${naam}` : `${naam}${ICOON.volgende}`}</a>`;
  };
  const kiezer = sessies.length > 1 ? `<label class="lb-sel">Labsessie
    <select data-invoer="sessie" aria-label="Labsessie kiezen">${sessies.map((s, n) =>
      `<option value="${n}"${n === i ? " selected" : ""}>${esc(optieLabel(s, n))}</option>`).join("")}</select></label>` : "<span></span>";
  const nav = sessies.length > 1
    ? `<nav class="lb-step" aria-label="Vorige en volgende sessie">${buur(i - 1, "vorige")}${buur(i + 1, "volgende")}</nav>` : "";
  return `<section class="lb-box lb-dos" aria-labelledby="lb-dt">
    <div class="lb-dos-h">${kiezer}${nav}</div>
    <div class="lb-dos-b">
      <h2 id="lb-dt"><span class="lb-did">${labCode(i)}</span>${esc(sessie?.titel || "Zonder titel")}</h2>
      ${gedaanPil(gedaan)}
    </div>
    <dl class="lb-kv">
      <div><dt>Module</dt><dd>${esc(mod?.titel || "")}</dd></div>
      ${Number.isFinite(sessie?.week) ? `<div><dt>Week</dt><dd><b>${sessie.week}</b></dd></div>` : ""}
      <div><dt>Sessie</dt><dd><b>${i + 1}</b> van <b>${sessies.length}</b></dd></div>
      <div><dt>Experimenten</dt><dd><b>${exps.length}</b></dd></div>
      <div><dt>Stappen</dt><dd>${st.totaal ? `minstens <b>${st.totaal}</b>` : "onbekend"}</dd></div>
    </dl>
    <div class="lb-prov">${ICOON.doc}${herkomstHtml}</div>
  </section>`;
}

// Praktijktoets en herkansing uit het deadlinesbestand van de module, als dat er is.
export function praktijktoets(deadlines) {
  const rijen = (Array.isArray(deadlines?.activiteiten) ? deadlines.activiteiten : [])
    .filter(a => /praktijktoets/i.test(a?.toets || ""));
  if (!rijen.length) return null;
  return { toets: rijen.find(a => !a.herkansing) || null, herkansing: rijen.find(a => a.herkansing) || null };
}

const hoofdletter = s => String(s || "").replace(/^./, c => c.toUpperCase());

// Zijpaneel "Deze sessie". `expRegel` bepaalt wat er achter een experiment staat.
export function zijpaneel({ sessie, i, toets, links, expRegel = e => esc(e.naam || "Zonder naam"), naExps = "" }) {
  const exps = experimentenVan(sessie);
  const appar = apparatuurVan(sessie);
  const t = toets?.toets, h = toets?.herkansing;
  return `<aside class="lb-box lb-sess" aria-labelledby="lb-sh">
    <div class="lb-box-h"><h2 id="lb-sh">Deze sessie</h2><span class="lb-mono lb-mute" style="font-size:.8rem">${labCode(i)}</span></div>
    <div class="lb-blk"><h3>Experimenten</h3>
      ${exps.length ? `<ul>${exps.map(e => `<li>${expRegel(e)}</li>`).join("")}</ul>`
        : `<p class="lb-mute">Deze sessie noemt nog geen experimenten.</p>`}${naExps}</div>
    <div class="lb-blk"><h3>Apparatuur</h3>
      ${appar.length ? `<p>${appar.map(esc).join(" · ")}</p>` : `<p class="lb-mute">nog niet uitgelezen; zie het protocol</p>`}</div>
    ${t || h ? `<div class="lb-blk"><h3>Praktijktoets</h3>
      ${t ? `<p>${esc(hoofdletter(t.termijn) || "Termijn niet genoemd")}${t.beoordeling ? ` (${esc(t.beoordeling)})` : ""}</p>` : ""}
      ${h ? `<p class="lb-klein">Herkansing ${esc(h.termijn || "")}</p>` : ""}</div>` : ""}
    <div class="lb-lnk">${links.map(l => `<a class="lb-btn lb-btn-q" href="${esc(l.href)}">${l.icoon}${esc(l.tekst)}</a>`).join("")}</div>
  </aside>`;
}

export const leeg = html => `<div class="lb-leeg">${html}</div>`;

// Geen labsessies in het databestand van deze module (zelfde tekst als labsessie.js > geenSessies).
export const geenSessiesLb = wat => leeg(`<p>Deze module heeft nog geen labsessies.
  Zodra ze in het <code>.lab.json</code>-bestand staan, staat hier ${esc(wat)}.</p>
  <p class="lb-mute" style="font-size:.88rem;margin:0">De sessies van Biomoleculen en labveiligheid komen uit de practicumhandleidingen
  van de opleiding; de andere modules zijn nog niet omgezet.</p>`);
export const fout = tekst => `<div class="lb-leeg"><p role="alert">${esc(tekst)}</p></div>`;
