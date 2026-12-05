// Project > Doel & hypothese (OVERHAUL.md > B3, 3.2).
//
// De cursusdata heeft geen doel en geen hypothese (zie _ontbreekt in het databestand). Daarom
// staat hier eerst een suggestie uit data/doelen/<module>.json — zelf geschreven bij de casus van
// dit project — en daaronder je eigen tekst. De suggestie is nadrukkelijk niet het antwoord: de
// hypothese is een beoordeeld onderdeel van de rubric, dus je moet hem naar je eigen
// onderzoeksvraag toe schrijven. Je eigen tekst blijft in deze browser; die gaat niet mee in de
// synchronisatie van kaarten en toetsen.
import { esc } from "../domain/text.js";
import { projectenVan, kiesProject, keuzeGeldig } from "../domain/project.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, blok, geenProjecten, telling, icoonInfo } from "../ui/projectdossier.js";
import { projectSuggestie } from "../domain/doelen.js";
import { app, laadVleugelData, laadDoelen, laadDeadlines, projectKeuze, zetProjectKeuze, projectDoel, zetProjectDoel, opdrachtStatus } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { link } from "../core/router.js";

// Een hypothese is een uitspraak die fout kan zijn; dit zijn de vragen die daarbij helpen.
const HULP = [
  "Wat onderzoek je precies, en met welke techniek?",
  "Welke uitkomst verwacht je, en waarom verwacht je die?",
  "Welke uitkomst zou je hypothese onderuit halen?"
];

const browser = `<span class="pr-mute" style="font-size:.84rem">alleen in deze browser</span>`;

export default {
  async mount({ main, signal }) {
    const m = app.mod;
    main.innerHTML = laden("Doel &amp; hypothese", m);

    let data = null, doelen = null, ddata = null;
    try { [data, doelen, ddata] = await Promise.all([laadVleugelData(m, "project"), laadDoelen(m), laadDeadlines(m)]); }
    catch {
      $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
        innerHTML: fout("De projectgegevens konden niet geladen worden.")
      }));
      return;
    }
    if (signal.aborted) return;

    const projecten = projectenVan(data);
    let open = false;

    const teken = () => {
      const gekozen = projectKeuze(m?.id);
      const project = kiesProject(projecten, gekozen);
      const eigenKeuze = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
      const eigen = projectDoel(m?.id, project?.id || "");
      const sug = projectSuggestie(doelen, project?.id);
      const t = telling(data, projecten, gekozen, opdrachtStatus(m?.id));

      const kolom = `
        ${sug ? `<article class="pr-paper" aria-labelledby="pr-pt">
          <div class="pr-runhead"><span><b>Suggestie</b> · doel, hypothese en onderbouwing</span><span class="pr-pill b">voorbeeldtekst</span></div>
          <div class="pr-txt">
            <h2 id="pr-pt">Suggestie voor dit project</h2>
            <p class="pr-meta">Bij ${esc(project?.naam || "dit project")}. Een startpunt, geen antwoord.</p>
            <dl class="pr-dh">
              <div class="on"><dt>Doel</dt><dd>${esc(sug.doel)}</dd></div>
              <div><dt>Hypothese</dt><dd>${esc(sug.hypothese)}</dd></div>
              <div><dt>Waarom je dat verwacht</dt><dd>${esc(sug.onderbouwing)}</dd></div>
            </dl>
            <p class="pr-endnote">Hier zelf geschreven bij de casus van dit project, als startpunt. Schrijf je
              eigen doel en hypothese naar je eigen onderzoeksvraag toe: de beoordeling kijkt naar of
              je ze kunt onderbouwen, niet naar of ze mooi geformuleerd zijn.</p>
          </div>
        </article>` : ""}

        ${blok("pr-jd", "Je doel", browser, `<label class="pr-field">Wat wil je met dit onderzoek te weten komen?
          <textarea data-invoer="doel" rows="3" placeholder="Bijvoorbeeld: bepalen of…">${esc(eigen.doel)}</textarea>
        </label>`)}

        ${blok("pr-jh", "Je hypothese", browser, `<label class="pr-field">Wat verwacht je, en waarom?
          <textarea data-invoer="hypothese" rows="4" placeholder="Ik verwacht dat… omdat…">${esc(eigen.hypothese)}</textarea>
        </label>
        <p class="pr-stand">${icoonInfo}<span id="doelstand" role="status">${eigen.doel.trim() || eigen.hypothese.trim()
          ? "Opgeslagen in deze browser." : "Nog niets opgeschreven."}</span></p>`)}

        ${blok("pr-hv", "Hulpvragen", "", `<ul class="pr-hv">${HULP.map(v => `<li>${esc(v)}</li>`).join("")}</ul>
          <p class="pr-note">Deze vragen zijn algemeen. De eisen die de opleiding aan je onderzoeksplan stelt staan in de rubric.</p>
          <div class="pr-bot in"><a class="btn btn-klein" href="${esc(link("project/rubrics"))}">Open Rubrics</a></div>`)}

        <p class="pr-herk">Je tekst staat in deze browser, per module en per project. Kies je een ander
          project, dan blijft dit staan en krijg je een leeg vel voor dat project.</p>`;

      main.innerHTML = `<div class="pr">
        ${kop("Doel &amp; hypothese", m, project, projecten, gekozen)}
        ${!projecten.length ? geenProjecten("je doel en hypothese", data) : `
          ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
          ${werk(kolom, zijpaneel({ project, eigen: eigenKeuze, ddata, huidig: "doel" }))}`}
      </div>`;
    };

    const bewaar = velden => {
      const project = kiesProject(projecten, projectKeuze(m?.id));
      zetProjectDoel(m?.id, project?.id || "", velden);
      const regel = $("#doelstand", main);
      // Geen say(): dat zou bij elke toetsaanslag door de schermlezer worden voorgelezen. De
      // statusregel heeft role="status" en meldt zichzelf rustig.
      if (regel) regel.textContent = "Opgeslagen in deze browser.";
    };

    acties(main, {
      ...keuzeActies({ modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken }),
      // Niet hertekenen tijdens het typen: dan springt de cursor uit het tekstvak.
      doel: el => bewaar({ doel: el.value }),
      hypothese: el => bewaar({ hypothese: el.value })
    }, signal);

    teken();
  }
};
