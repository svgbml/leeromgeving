// Project > Verhaal: waar het project over gaat en waarom (OVERHAUL.md > B3, 3.2).
//
// Dit is ook het scherm waar je je project kiest: het is de eerste tab van de vleugel, dus hier
// hoort die keuze. De andere schermen tonen in de dossierkop welk project het is, met een knop om
// te wisselen. De tekst komt uit de projectpagina's van de cursus; heeft een project die niet,
// dan zegt dit scherm dat in plaats van een inleiding te verzinnen.
import { esc } from "../domain/text.js";
import { projectenVan, kiesProject, keuzeGeldig, paginasVan, algemeenVan } from "../domain/project.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, herkomst, blok, geenProjecten, telling } from "../ui/projectdossier.js";
import { projectSuggestie } from "../domain/doelen.js";
import { app, laadVleugelData, laadDeadlines, laadDoelen, projectKeuze, zetProjectKeuze, opdrachtStatus } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { link } from "../core/router.js";

// Alinea's van een projectpagina. De eerste alinea is in deze bron vaak de titel nog een keer;
// die valt weg, want hij staat al als kop boven de tekst. Alleen bij een exacte match.
const alineas = pagina => {
  const lijst = (pagina?.alineas || []).slice();
  const titel = (pagina?.titel || "").trim().toLowerCase();
  if (lijst.length > 1 && lijst[0].trim().toLowerCase() === titel) lijst.shift();
  return lijst.map(a => `<p>${esc(a)}</p>`).join("") || `<p class="pr-src">Deze pagina heeft geen tekst.</p>`;
};

export default {
  async mount({ main, signal }) {
    const m = app.mod;
    main.innerHTML = laden("Verhaal", m);

    let data = null, ddata = null, doelen = null;
    try { [data, ddata, doelen] = await Promise.all([laadVleugelData(m, "project"), laadDeadlines(m), laadDoelen(m)]); }
    catch {
      $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
        innerHTML: fout("De projectgegevens konden niet geladen worden.")
      }));
      return;
    }
    if (signal.aborted) return;

    const projecten = projectenVan(data);
    // Nog geen keuze gemaakt? Dan staat de lijst open; na het kiezen klapt hij dicht.
    let open = !keuzeGeldig(projecten, projectKeuze(m?.id));

    const teken = () => {
      const gekozen = projectKeuze(m?.id);
      const project = kiesProject(projecten, gekozen);
      const eigen = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
      const paginas = paginasVan(project);
      const algemeen = algemeenVan(data);
      const t = telling(data, projecten, gekozen, opdrachtStatus(m?.id));

      const kolom = `
        ${paginas.length ? paginas.map((p, i) => `<article class="pr-paper" aria-labelledby="pr-pt${i}">
          <div class="pr-runhead"><span><b>Verhaal</b> · uit de cursusmap van het project</span></div>
          <div class="pr-txt">
            <h2 id="pr-pt${i}">${esc(p.titel)}</h2>
            ${p.map ? `<p class="pr-meta">Uit de cursusmap <span class="pr-bron">${esc(p.map)}</span>.</p>` : ""}
            ${alineas(p)}
            ${i === paginas.length - 1 && data?._ontbreekt ? `<p class="pr-endnote">${esc(data._ontbreekt)}</p>` : ""}
          </div>
        </article>`).join("") : `<article class="pr-paper" aria-labelledby="pr-pt">
          <div class="pr-runhead"><span><b>Verhaal</b> · uit de cursusmap van het project</span></div>
          <div class="pr-txt">
            <h2 id="pr-pt">Nog geen tekst</h2>
            <p>De cursus heeft voor ${esc(project?.naam || "dit project")} geen pagina met
              tekst${project?.aantal_bronnen ? ` (wel ${project.aantal_bronnen}
              ${project.aantal_bronnen === 1 ? "bron" : "bronnen"} zonder leestekst, zoals links en
              bestanden)` : ""}. Hier komt de achtergrond zodra die in de data staat; de
              projecthandleiding is tot dan de bron.</p>
          </div>
        </article>`}

        ${blok("pr-hp", "Voor het hele project", algemeen.length ? "" : `<span class="pr-pill x">leeg</span>`,
          algemeen.length ? `<p class="pr-msg">Deze pagina's horen niet bij één keuze maar bij de hele leeruitkomst.</p>
            <div class="pr-txt">${algemeen.map(p => `<h3>${esc(p.titel)}</h3>${p.map
              ? `<p class="pr-meta">Uit de cursusmap <span class="pr-bron">${esc(p.map)}</span>.</p>` : ""}${alineas(p)}`).join("")}</div>`
          : `<p class="pr-msg">Deze pagina's horen niet bij één keuze maar bij de hele leeruitkomst. Voor deze module staan er geen.</p>`)}

        ${blok("pr-dh", "Doel en hypothese", projectSuggestie(doelen, project?.id) ? `<span class="pr-pill b">suggestie klaar</span>` : "",
          `<p class="pr-msg">Er staat een suggestie klaar voor het doel en de hypothese bij deze casus,
            die je naar je eigen onderzoeksvraag toe schrijft.</p>
          <div class="pr-bot in"><a class="btn btn-primary btn-klein" href="${esc(link("project/doel"))}">Open Doel &amp; hypothese</a></div>`)}

        ${herkomst(data, !paginas.length)}`;

      main.innerHTML = `<div class="pr">
        ${kop("Verhaal", m, project, projecten, gekozen)}
        ${!projecten.length ? geenProjecten("het verhaal achter het project", data) : `
          ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
          ${werk(kolom, zijpaneel({ project, eigen, ddata, huidig: "verhaal" }))}`}
      </div>`;
    };

    // Eén keer registreren, niet in teken(): main zelf wordt niet vervangen, dus listeners
    // zouden zich bij elke hertekening opstapelen en de actie dubbel afvuren.
    acties(main, keuzeActies({
      modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken
    }), signal);
    teken();
  }
};
