// De opbouw die de zes projectschermen delen (ontwerp "Projectdossier"): de kop, de dossierkop met
// de projectkeuze, de werkruimte met leeskolom en het zijpaneel "Dit project". Alles komt uit de
// echte data; wat er niet is, wordt weggelaten in plaats van ingevuld.
import { esc } from "../domain/text.js";
import { keuzeGeldig, protocollenVan, keuzeId, opdrachtenVoor, splitsHerkansingen, statusTelling } from "../domain/project.js";
import { perLeeruitkomst } from "../domain/deadlines.js";
import { VLEUGELS, tabsVan, routeVan } from "../domain/vleugels.js";
import { projectSub } from "./projectkeuze.js";
import { link } from "../core/router.js";

export const LU = VLEUGELS.project.lu;

const ICOON = {
  verhaal: '<path d="M2 3h10M2 7h10M2 11h6"/>',
  doel: '<circle cx="7" cy="7" r="5.5"/><circle cx="7" cy="7" r="2"/>',
  protocollen: '<rect x="2" y="1" width="10" height="12"/><path d="M4.5 4.5h5M4.5 7h5M4.5 9.5h3"/>',
  inleveren: '<path d="M7 10V2M4 5l3-3 3 3M2 12h10"/>',
  rubrics: '<path d="M2 2h10v10H2zM2 6h10M6 6v6"/>',
  opdrachten: '<path d="M2 3.5l1.5 1.5 3-3M2 9.5l1.5 1.5 3-3M8.5 4h4M8.5 10h4"/>'
};
const svg = (pad, w = 14) => `<svg width="${w}" height="${w}" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4">${pad}</svg>`;
export const icoonDoc = svg(ICOON.protocollen);
export const icoonInfo = svg('<circle cx="7" cy="7" r="5.5"/><path d="M7 6v4M7 4v.5"/>');
export const pijl = `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;

// De LU3-groep uit de deadlinetabel: onderdeel, studiepunten en de regels.
export const luGroep = ddata => perLeeruitkomst(ddata).find(g => g.lu === LU) || null;

// Hoeveel opdrachten van dit project bij jou op ingeleverd of beoordeeld staan.
export function telling(data, projecten, gekozen, status) {
  const { gewoon } = splitsHerkansingen(opdrachtenVoor(data, keuzeId(projecten, gekozen)));
  return statusTelling(gewoon, status);
}

// Kop van de pagina: titel en de regel met vleugel, module en project. De klasse "sub" blijft
// staan omdat de e2e-tests de regel daarop vinden; pr-sub zet de opmaak.
export const kop = (titel, m, project, projecten, gekozen) => `<div class="pr-head"><div>
  <h1>${titel}</h1>
  <p class="sub pr-sub">${projectSub(m, project, projecten, gekozen)}</p></div></div>`;

// Laadtoestand en fout, in dezelfde kop.
export const laden = (titel, m, wat = "Projectgegevens laden…") => `<div class="pr">
  <div class="pr-head"><div><h1>${titel}</h1><p class="sub pr-sub">Project · ${esc(m?.titel || "")}</p></div></div>
  <p class="pr-msg loading" role="status">${esc(wat)}</p></div>`;
export const fout = wat => `<section class="pr-box"><p class="pr-msg" role="alert">${esc(wat)}</p></section>`;

// De eerste zin van de betrouwbaarheidsnotitie: wat letterlijk is overgenomen.
const eersteZin = t => { const z = String(t || "").match(/^.*?\.(\s|$)/); return z ? `${esc(z[0].trim())} ` : ""; };

// De dossierkop: wie je bent in dit project, de keuze, en de kerngegevens.
export function dossier({ m, data, ddata, projecten, project, gekozen, open, t }) {
  if (!projecten.length) return "";
  const eigen = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
  const kiezen = projecten.length > 1 && (!keuzeGeldig(projecten, gekozen) || open);
  const g = luGroep(ddata);
  const prot = eigen ? protocollenVan(project) : [];
  const labs = eigen && Array.isArray(project?.labs) ? project.labs : [];
  const cijfer = (g?.rijen || []).find(a => /^cijfer/i.test(a.beoordeling || "") && !a.herkansing);
  const kv = [
    ["Module", esc(m?.titel || "")],
    g?.onderdeel ? ["Leeruitkomst", esc(g.onderdeel)] : null,
    g?.ec ? ["Studiepunten", `<b>${esc(g.ec)}</b> EC`] : null,
    prot.length ? ["Protocollen", `<b>${prot.length}</b>${labs.length ? `, bij <b>${labs.length}</b> ${labs.length === 1 ? "labsessie" : "labsessies"}` : ""}`] : null,
    cijfer ? ["Eindbeoordeling", `${esc(cijfer.toets)}, ${esc(cijfer.termijn || "")}`] : null
  ].filter(Boolean);

  return `<section class="pr-box pr-dos" aria-labelledby="pr-dt">
    <div class="pr-dos-h">
      <p class="pr-sel">${projecten.length === 1 ? `Deze module heeft één project: <strong>${esc(projecten[0].naam)}</strong>`
        : eigen ? `Je doet <strong>${esc(project.naam)}</strong>` : "Je hebt nog geen project gekozen"}</p>
      ${projecten.length > 1 && !kiezen ? `<button type="button" class="btn btn-klein" data-actie="anderProject">Ander project</button>` : ""}
      ${kiezen ? `<div class="pr-kies-p">
        <h2>${keuzeGeldig(projecten, gekozen) ? "Ander project kiezen" : "Welk project doe je?"}</h2>
        ${!keuzeGeldig(projecten, gekozen) && gekozen ? `<p role="status">Je eerdere keuze
          (<code>${esc(gekozen)}</code>) bestaat niet meer in de data; hieronder staat wat er nu is.</p>` : ""}
        <p>Je kiest dit één keer. Daarna onthoudt de app het per module en vraagt het niet opnieuw; met <em>Ander project</em> wissel je altijd nog.</p>
        <div class="pr-rij">${projecten.map(p => `<button type="button" class="btn btn-klein pr-kies" data-actie="kiesProject"
          data-id="${esc(p.id)}" aria-pressed="${eigen && p.id === project?.id}">${esc(p.naam)}</button>`).join("")}</div>
      </div>` : ""}
    </div>
    <div class="pr-dos-b">
      <h2 id="pr-dt"><span class="pr-did">${esc(LU)}</span>${eigen ? esc(project.naam) : "Project"}</h2>
      ${t?.totaal ? `<span class="pr-pill a">${t.af} van de ${t.totaal} opdrachten ingeleverd of beoordeeld</span>` : ""}
    </div>
    <dl class="pr-kv" style="--n:${kv.length}">${kv.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
    ${data?._bron ? `<p class="pr-prov">${icoonDoc}<span>${eersteZin(data._betrouwbaarheid)}Bron: ${esc(data._bron)}</span></p>` : ""}
  </section>`;
}

// Het zijpaneel "Dit project": onderdelen, eventueel een eigen blok, de deadlines en de andere tabs.
export function zijpaneel({ project, eigen, ddata, huidig, extra = "" }) {
  const onderdelen = eigen && Array.isArray(project?.onderdelen) ? project.onderdelen : [];
  const n = eigen ? protocollenVan(project).length : 0;
  const g = luGroep(ddata);
  return `<aside class="pr-box pr-sess" aria-labelledby="pr-sh">
    <div class="pr-box-h"><h2 id="pr-sh">Dit project</h2><span class="pr-mono pr-mute pr-klein">${esc(LU)}</span></div>
    ${onderdelen.length ? `<div class="pr-blk"><h3>Onderdelen</h3><ul>${onderdelen.map(o =>
      `<li>${esc(o)}${o === "Protocollen" && n ? ` <span class="pr-ln">${n}</span>` : ""}</li>`).join("")}</ul></div>` : ""}
    ${extra}
    ${g ? `<div class="pr-blk"><h3>Deadlines ${esc(LU)}</h3><ul class="pr-dl">${g.rijen.map(a => `<li>
      <span>${esc(a.toets)}</span><span class="pr-w">${esc(a.termijn || "geen termijn")}</span>
      <span class="pr-h">${esc(a.beoordeling || "")}${a.herkansing ? " · herkansing" : ""}</span></li>`).join("")}</ul></div>` : ""}
    <nav class="pr-lnk" aria-label="Andere onderdelen van het project">${tabsVan("project").filter(t => t.id !== huidig).map(t =>
      `<a class="pr-q" href="${esc(link(routeVan("project", t.id)))}">${svg(ICOON[t.id] || "")}${esc(t.t)}</a>`).join("")}</nav>
  </aside>`;
}

export const werk = (kolom, paneel) => `<div class="pr-work"><div class="pr-kol">${kolom}</div>${paneel}</div>`;

// Waar de projectgegevens vandaan komen, en wat de bron niet weet.
export const herkomst = (data, metOntbreekt = true) => `<p class="pr-herk">Afgeleid uit de cursusmappen in Brightspace
  (<span class="pr-mono">tools/project.py</span>). De projecten volgen uit mappen die <em>Project &lt;naam&gt;</em>
  heten; staat een project daar niet in, dan staat het hier niet.${metOntbreekt && data?._ontbreekt ? ` ${esc(data._ontbreekt)}` : ""}</p>`;

// Een blok met kopbalk.
export const blok = (id, titel, rechts, binnen) => `<section class="pr-box" aria-labelledby="${id}">
  <div class="pr-box-h"><h2 id="${id}">${titel}</h2>${rechts || ""}</div>${binnen}</section>`;

// Lege toestand zonder projectkeuzes (zelfde tekst als voorheen).
export const geenProjecten = (wat, data) => `<section class="pr-box"><p class="pr-msg">${data?._bron_leeg
  ? `Van deze module is nog geen projectinhoud opgehaald, dus ${esc(wat)} is hier leeg.`
  : `Deze module verdeelt zijn project niet in keuzes — de cursus heeft geen mappen die
     <em>Project &lt;naam&gt;</em> heten — dus ${esc(wat)} is hier leeg.`}</p>
  ${data?._bron_leeg && data?._ontbreekt ? `<p class="pr-note">${esc(data._ontbreekt)}</p>` : ""}</section>`;

// De pil per opdrachtstatus; kleur is nooit het enige signaal, de tekst staat erin.
export const STATUS_KLEUR = { "te doen": "x", bezig: "a", ingeleverd: "b", beoordeeld: "g" };
