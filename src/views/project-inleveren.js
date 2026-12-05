// Project > Inleveren: wat je inlevert en in welke vorm (OVERHAUL.md > B3, 3.4).
//
// Stap 3.4 vraagt om een aftelling naar de deadline. Die is er alleen waar de deadlinetabel van
// de module een echte datum noemt; een week of een les blijft een week of een les. Dit scherm
// verzint dus geen datums. Wat het wel kan: wat je inlevert, in welke vorm, wat nog open staat
// en welke herkansing ernaast hoort.
import { esc } from "../domain/text.js";
import {
  projectenVan, kiesProject, keuzeGeldig, keuzeId, opdrachtenVoor, splitsHerkansingen,
  STANDAARD_STATUS, statusGeldig, statusTelling
} from "../domain/project.js";
import { perLeeruitkomst, termijnTekst, tweedeKans, regelsVan, verplichtVan } from "../domain/deadlines.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, herkomst, luGroep, LU, STATUS_KLEUR, icoonInfo } from "../ui/projectdossier.js";
import { app, laadVleugelData, laadDeadlines, projectKeuze, zetProjectKeuze, opdrachtStatus } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { link } from "../core/router.js";

// Per vorm één regel uitleg, zodat "plan" of "labjournaal" niet alleen een label is.
const VORM_UITLEG = {
  verslag: "een verslag of rapportage volgens de rubric",
  presentatie: "een presentatie, meestal in de les",
  labjournaal: "je labjournaal als pdf",
  plan: "een onderzoeksplan, vaak formatief beoordeeld",
  certificaat: "een certificaat dat je elders haalt",
  opdracht: "een opdracht of set vragen"
};

const nu = (status, o) => (statusGeldig(status[o.id]) ? status[o.id] : STANDAARD_STATUS);
const regel = (o, status) => `<li><span>${esc(o.titel)}${o.vorm ? ` <span class="pr-tag">${esc(o.vorm)}</span>` : ""}</span>
  <span class="pr-pill ${STATUS_KLEUR[nu(status, o)] || "x"}">${esc(nu(status, o))}</span></li>`;

// Een termijn met aftelling: de datum zelf, en daaronder hoe ver het nog is.
const termijnCel = a => {
  const tekst = termijnTekst(a);
  const [voor, na] = tekst.split(" — ");
  // Het streepje is er alleen voor een schermlezer; anders leest die "23:59uover 3 dagen".
  return `${esc(voor)}${na ? `<span class="visually-hidden"> — </span><span class="pr-mute">${esc(na)}</span>` : ""}`;
};

export default {
  async mount({ main, signal }) {
    const m = app.mod;
    main.innerHTML = laden("Inleveren", m);

    let data = null, ddata = null;
    try { [data, ddata] = await Promise.all([laadVleugelData(m, "project"), laadDeadlines(m)]); }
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
      const eigen = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
      const status = opdrachtStatus(m?.id);
      const { gewoon, herkansingen } = splitsHerkansingen(opdrachtenVoor(data, keuzeId(projecten, gekozen)));
      const t = statusTelling(gewoon, status);
      const vormen = [...new Set(gewoon.map(o => o.vorm).filter(Boolean))];
      const zonderVorm = gewoon.filter(o => !o.vorm);
      const deadlines = perLeeruitkomst(ddata);
      const g = luGroep(ddata);
      const verplicht = verplichtVan(ddata);
      const regels = regelsVan(ddata);

      const kolom = `<article class="pr-paper" aria-labelledby="pr-pt">
        <div class="pr-runhead"><span><b>Inleveren</b> · <span class="pr-mono">${gewoon.length}</span> opdrachten · <span class="pr-mono">${herkansingen.length}</span> herkansingen</span>
          ${g ? `<span>${esc(LU)} ${esc(g.onderdeel)}</span>` : ""}</div>
        <div class="pr-txt lang">

        <section class="pr-part" aria-labelledby="pr-pt">
          <h2 id="pr-pt" class="pr-ph groot">Wat je inlevert</h2>
          ${!gewoon.length ? `<p class="pr-nomsg">${icoonInfo}<span>Er staan voor deze module geen inleverlinks in de opgehaalde data.${
            data?._ontbreekt ? ` ${esc(data._ontbreekt)}` : ""}</span></p>` : `
          <p class="pr-meta" role="status"><b>${t.af}</b> van de <b>${t.totaal}</b> staat bij jou op ingeleverd of beoordeeld${
            herkansingen.length ? `: <b>${gewoon.length}</b> te maken, <b>${herkansingen.length}</b> herkansingen` : ""}.</p>
          <ul class="pr-il">${gewoon.map(o => regel(o, status)).join("")}</ul>
          <p class="pr-src">De status verander je op <a href="${esc(link("project/opdrachten"))}">Opdrachten</a>. Hij staat alleen in
            deze browser; wat er in Brightspace is ingeleverd, blijft daar de waarheid.</p>`}
        </section>

        ${vormen.length ? `<section class="pr-part" aria-labelledby="pr-vo">
          <h2 id="pr-vo" class="pr-ph">In welke vorm</h2>
          <ul class="pr-fl">${vormen.map(v => `<li><strong>${esc(v)}</strong>${VORM_UITLEG[v] ? ` — ${esc(VORM_UITLEG[v])}` : ""}</li>`).join("")}</ul>
          <p class="pr-src">De vorm is uit de titel van de inleverlink afgeleid; de opdracht zelf is de eis.${zonderVorm.length
            ? ` Bij ${zonderVorm.map(o => esc(o.titel)).join(", ")} noemt de cursus geen vorm.` : ""}</p>
        </section>` : ""}

        ${herkansingen.length ? `<section class="pr-part" aria-labelledby="pr-hk">
          <h2 id="pr-hk" class="pr-ph">Herkansingen</h2>
          <ul class="pr-il">${herkansingen.map(o => regel(o, status)).join("")}</ul>
        </section>` : ""}

        ${!deadlines.length ? `<section class="pr-part" aria-labelledby="pr-wn">
          <h2 id="pr-wn" class="pr-ph">Wanneer — dat weet deze app niet</h2>
          <p>Voor deze module zijn de inlever- en toetsmomenten nog niet overgenomen, en ze
            worden niet geraden. De opleiding zet ze per module op de pagina <em>Activiteiten
            deadlines</em> in Brightspace; zolang die hier niet staat, is Brightspace de enige plek
            waar de deadline klopt.</p>
        </section>` : `<section class="pr-part" aria-labelledby="pr-wn">
          <h2 id="pr-wn" class="pr-ph">Wanneer</h2>
          ${deadlines.map(d => `<div class="pr-tw rand"><table>
            <caption>${esc(d.lu)}${d.onderdeel ? ` — ${esc(d.onderdeel)}` : ""}${d.ec ? ` · ${esc(d.ec)} EC` : ""}</caption>
            <thead><tr><th scope="col">Toets</th><th scope="col">Beoordeling</th><th scope="col">Termijn</th></tr></thead>
            <tbody>${d.rijen.map(a => `<tr>
              <td>${esc(a.toets)}${a.herkansing ? ` <span class="pr-tag">herkansing</span>` : ""}${
                a._onzeker ? `<span class="pr-mute"><em>${esc(a._onzeker)}</em></span>` : ""}</td>
              <td>${esc(a.beoordeling || "")}</td>
              <td class="t">${termijnCel(a)}${tweedeKans(a) ? `<span class="pr-mute">tweede kans: ${esc(tweedeKans(a))}</span>` : ""}</td>
            </tr>`).join("")}</tbody></table></div>`).join("")}
          <p class="pr-src">Overgenomen van de pagina <em>Activiteiten deadlines</em> van deze module.
            Waar de opleiding een week of een les noemt staat dat hier ook zo: daar wordt geen datum
            van gemaakt. Er wordt alleen afgeteld bij een echte datum.${ddata?._bron ? ` ${esc(ddata._bron)}` : ""}</p>
        </section>

        <section class="pr-part" aria-labelledby="pr-vd">
          <h2 id="pr-vd" class="pr-ph">Opdrachten die voldaan moeten zijn</h2>
          ${verplicht.length ? `<p>Deze horen niet bij een cijfer maar moeten wél af: zonder deze opdrachten
              krijg je de studiepunten van die leeruitkomst niet.</p>
            ${verplicht.map(v => `<p class="pr-meta"><b>${esc(v.lu)}</b>${v.onderdeel ? ` — ${esc(v.onderdeel)}` : ""}</p>
              <ul class="pr-fl">${(v.opdrachten || []).map(o => `<li>${esc(o)}</li>`).join("")}</ul>`).join("")}`
          : `<p class="pr-nomsg">${icoonInfo}<span>De deadlinepagina van deze module noemt geen opdrachten die los voldaan
              moeten zijn. Er staat hier dus niets, en er wordt niets bij geraden.</span></p>`}
        </section>

        <section class="pr-part" aria-labelledby="pr-lb">
          <h2 id="pr-lb" class="pr-ph">Wanneer is een leeruitkomst behaald?</h2>
          ${regels.length ? `<ul class="pr-fl">${regels.map(r => `<li>${esc(r)}</li>`).join("")}</ul>`
          : `<p class="pr-nomsg">${icoonInfo}<span>De deadlinepagina zet voor deze module geen regels bij de tabel. Wat er
              wel staat, is de beoordeling per toets in de tabel hierboven.</span></p>`}
        </section>`}
        </div>
      </article>
      ${herkomst(data)}`;

      main.innerHTML = `<div class="pr">
        ${kop("Inleveren", m, project, projecten, gekozen)}
        ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
        ${werk(kolom, zijpaneel({ project, eigen, ddata, huidig: "inleveren" }))}
      </div>`;
    };

    acties(main, keuzeActies({
      modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken
    }), signal);
    teken();
  }
};
