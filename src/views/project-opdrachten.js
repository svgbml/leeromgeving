// Project > Opdrachten: wat je voor dit project maakt, wat elke opdracht inhoudt en hoe je hem
// maakt (OVERHAUL.md > B3, 3.6).
//
// De inleverlinks van de cursus geven alleen een titel en soms een vorm. Daarom staat bij elke
// opdracht de uitleg en het stappenplan van zijn soort, uit data/opdracht-recepten.json, of —
// waar die er is — de uitwerking van de opdracht zelf (versleuteld lesmateriaal, achter het slot).
// De status blijft, want PPO (B4) leest daaruit welk bewijs er is.
import { esc } from "../domain/text.js";
import {
  projectenVan, kiesProject, keuzeGeldig, keuzeId, opdrachtenVoor, splitsHerkansingen,
  STATUSSEN, STANDAARD_STATUS, statusGeldig, volgendeStatus, statusTelling
} from "../domain/project.js";
import { soortVan } from "../domain/opdrachtsoort.js";
import { wijzerVoor, metWijzer } from "../domain/opdrachtwijzer.js";
import { haalJson, laadManifest, open as kluisOpen } from "../core/kluis.js";
import { slotKaart, slotActies } from "../ui/slot.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, herkomst, STATUS_KLEUR, pijl, icoonInfo } from "../ui/projectdossier.js";
import { app, laadVleugelData, laadDeadlines, laadOpdrachtRecepten, projectKeuze, zetProjectKeuze, opdrachtStatus, zetOpdrachtStatus } from "../core/store.js";
import { $, acties, say } from "../core/dom.js";
import { link } from "../core/router.js";

const stand = t => `<b>${t.af}</b> van de <b>${t.totaal}</b> ${t.totaal === 1 ? "opdracht" : "opdrachten"} ingeleverd of beoordeeld`;
const na = s => (s === STATUSSEN.at(-1) ? STANDAARD_STATUS : volgendeStatus(s));
const knopInhoud = s => `<span class="pr-dot ${STATUS_KLEUR[s] || "x"}"></span>${esc(s)}`;

const statusKnop = (o, status) => {
  const nu = statusGeldig(status[o.id]) ? status[o.id] : STANDAARD_STATUS;
  return `<button type="button" class="btn btn-klein pr-stb" data-actie="status" data-id="${esc(o.id)}" data-titel="${esc(o.titel)}"
    aria-label="Status van ${esc(o.titel)}: ${esc(nu)}. Klik voor ${esc(na(nu))}.">${knopInhoud(nu)}</button>`;
};

const fold = (kop, binnen, open = false) => `<details class="pr-fold"${open ? " open" : ""}>
  <summary>${pijl}${kop}</summary><div class="pr-in">${binnen}</div></details>`;

// De uitwerking van déze opdracht: de vragen die erin staan en hoe je ze aanpakt.
const wijzerBlok = w => `
  <p class="pr-kind">Uitwerking bij deze opdracht${w.bron ? ` · uit <code>${esc(w.bron)}</code>` : ""}</p>
  ${w.wat ? `<p class="pr-wat">${esc(w.wat)}</p>` : ""}
  ${w.nodig?.length ? fold(`Wat je erbij nodig hebt (${w.nodig.length})`,
    `<ul>${w.nodig.map(n => `<li>${esc(n)}</li>`).join("")}</ul>`) : ""}
  ${w.stappen?.length ? fold(`Hoe je dit aanpakt (${w.stappen.length} stappen)`,
    `<ol>${w.stappen.map(st => `<li>${esc(st)}</li>`).join("")}</ol>`) : ""}
  ${w.vragen?.length ? fold(`De vragen in deze opdracht (${w.vragen.length})`,
    `<ol>${w.vragen.map(v => `<li><strong>${esc(v.vraag)}</strong>${v.aanpak ? `<br>${esc(v.aanpak)}` : ""}</li>`).join("")}</ol>
    ${w.let_op ? `<p class="pr-ln2"><strong>Let op:</strong> ${esc(w.let_op)}</p>` : ""}`) : ""}
  ${w.let_op && !w.vragen?.length ? `<p class="pr-kind"><strong>Let op:</strong> ${esc(w.let_op)}</p>` : ""}`;

// Eén opdracht: wat het is, hoe je het maakt, en de status.
function opdracht(o, i, status, recepten, wijzer) {
  const w = wijzerVoor(wijzer, o);
  const s = soortVan(recepten, o);
  return `<section class="pr-op" aria-labelledby="pr-o${i}">
    <div class="pr-op-h"><h3 id="pr-o${i}">${esc(o.titel)}${o.vorm ? ` <span class="pr-tag">${esc(o.vorm)}</span>` : ""}</h3>${statusKnop(o, status)}</div>
    ${w ? wijzerBlok(w) : s ? `
      <p class="pr-kind">${esc(s.recept.naam)} · ${o.vorm ? `vorm volgens de cursus: ${esc(o.vorm)}` : "de cursus noemt geen vorm"}</p>
      <p class="pr-wat">${esc(s.recept.wat)}</p>
      ${fold(`Algemene aanpak voor dit soort opdracht (${s.recept.stappen.length} stappen)`,
        `<ol>${s.recept.stappen.map(st => `<li>${esc(st)}</li>`).join("")}</ol>
        ${s.recept.let_op ? `<p class="pr-ln2"><strong>Let op:</strong> ${esc(s.recept.let_op)}</p>` : ""}
        <p class="pr-ln2">Dit gaat over het soort werkstuk, niet over deze opdracht: wat er precies
          gevraagd wordt, staat in de opdracht zelf in Brightspace.</p>`)}`
      : `<p class="pr-kind">${o.vorm ? `Vorm volgens de cursus: ${esc(o.vorm)}. ` : ""}Voor dit soort opdracht
        staat hier nog geen uitleg; wat er moet gebeuren staat in de opdracht zelf in Brightspace.</p>`}
  </section>`;
}

const slotIcoon = `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="6" width="10" height="7"/><path d="M4.5 6V4a2.5 2.5 0 0 1 5 0"/></svg>`;

export default {
  async mount({ main, signal }) {
    const m = app.mod;
    main.innerHTML = laden("Opdrachten", m);

    let data = null, recepten = [], ddata = null;
    try { [data, recepten, ddata] = await Promise.all([laadVleugelData(m, "project"), laadOpdrachtRecepten(), laadDeadlines(m)]); }
    catch {
      $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
        innerHTML: fout("De projectgegevens konden niet geladen worden.")
      }));
      return;
    }
    if (signal.aborted) return;

    // De uitwerking per opdracht is lesmateriaal en staat versleuteld; het manifest zegt of er
    // voor deze module een wijzer is, zodat het slot alleen verschijnt als er iets te openen valt.
    const wijzerPad = `data/opdrachtwijzer/${m?.id}.json`;
    const manifest = await laadManifest();
    if (signal.aborted) return;
    const heeftWijzer = Boolean(manifest?.bestanden?.[wijzerPad]);
    let wijzer = null, ontgrendeld = heeftWijzer && await kluisOpen();
    if (signal.aborted) return;
    if (ontgrendeld) wijzer = await haalJson(wijzerPad).catch(() => null);
    if (signal.aborted) return;

    const projecten = projectenVan(data);
    let open = false;

    const teken = () => {
      const gekozen = projectKeuze(m?.id);
      const project = kiesProject(projecten, gekozen);
      const eigen = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
      const status = opdrachtStatus(m?.id);
      const mijn = opdrachtenVoor(data, keuzeId(projecten, gekozen));
      const { gewoon, herkansingen } = splitsHerkansingen(mijn);
      const t = statusTelling(gewoon, status);

      const kolom = `<article class="pr-paper" aria-labelledby="pr-pt">
        <div class="pr-runhead"><span><b>Opdrachten</b> · <span class="pr-mono">${gewoon.length}</span> te maken · <span class="pr-mono">${herkansingen.length}</span> herkansingen</span>
          ${ontgrendeld ? `<span class="pr-unl">${slotIcoon}Ontgrendeld in deze browser</span>` : ""}</div>
        <div class="pr-txt lang">
        ${!mijn.length ? `<section class="pr-part" aria-labelledby="pr-pt">
          <h2 id="pr-pt" class="pr-ph groot">Te maken</h2>
          <p class="pr-nomsg">${icoonInfo}<span>De cursus heeft voor deze module geen inleverlinks in de opgehaalde data,
            dus hier staat nog geen opdracht.${data?._ontbreekt ? ` ${esc(data._ontbreekt)}` : ""}</span></p>
        </section>` : `
        <section class="pr-part" aria-labelledby="pr-pt">
          <h2 id="pr-pt" class="pr-ph groot">Te maken</h2>
          <p class="pr-meta" id="opdrachtstand" role="status">${stand(t)}</p>
          <p style="font-size:.96rem">${wijzer ? `Bij ${metWijzer(wijzer, gewoon)} van deze opdrachten staat de
            uitwerking uit de opdracht zelf: welke vragen erin staan en hoe je ze aanpakt. Bij de rest
            staat wat dat soort werkstuk inhoudt.` : `Bij elke opdracht staat wat dat soort werkstuk
            inhoudt en in welke volgorde je het maakt.`} Dat is hier zelf geschreven uitleg: de eis
            staat in de opdracht zelf en in het beoordelingsformulier. De status zet je zelf en staat
            in deze browser; wat er in Brightspace is ingeleverd, blijft daar de waarheid.</p>
          <p class="pr-legend"><span>Klik op de status om hem een stap verder te zetten:</span>${STATUSSEN.map(s =>
            `<span><span class="pr-dot ${STATUS_KLEUR[s]}"></span>${esc(s)}</span>`).join("")}</p>
          ${heeftWijzer && !ontgrendeld ? `<div id="wijzer-slot" class="pr-slotvak">${slotKaart("wat elke opdracht vraagt en hoe je hem aanpakt")}</div>` : ""}
          ${gewoon.map((o, i) => opdracht(o, i, status, recepten, wijzer)).join("")}
        </section>

        ${herkansingen.length ? `<section class="pr-part" aria-labelledby="pr-hk">
          <h2 id="pr-hk" class="pr-ph">Herkansingen</h2>
          <p style="font-size:.98rem">Deze staan apart: je komt er pas aan toe als het eerste niet gehaald is. De
            aanpak is dezelfde als bij de eerste kans — lees eerst de feedback op je eerste versie.</p>
          <ul class="pr-hrk">${herkansingen.map(o => `<li><span>${esc(o.titel)}${o.vorm ? ` <span class="pr-tag">${esc(o.vorm)}</span>` : ""}</span>${statusKnop(o, status)}</li>`).join("")}</ul>
        </section>` : ""}`}

        <nav class="pr-bot ruim" aria-label="Verder bij dit project">
          <a class="btn btn-klein" href="${esc(link("project/inleveren"))}">Wat en in welke vorm je inlevert</a>
          <a class="btn btn-klein" href="${esc(link("project/rubrics"))}">Waarop het beoordeeld wordt</a>
        </nav>
        </div>
      </article>
      ${herkomst(data)}`;

      main.innerHTML = `<div class="pr">
        ${kop("Opdrachten", m, project, projecten, gekozen)}
        ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
        ${werk(kolom, zijpaneel({ project, eigen, ddata, huidig: "opdrachten" }))}
      </div>`;

      const slot = $("#wijzer-slot", main);
      if (slot) {
        slotActies(slot, { signal, klaar: async () => {
          ontgrendeld = true;
          wijzer = await haalJson(wijzerPad).catch(() => null);
          if (!signal.aborted) teken();
        } });
      }
    };

    acties(main, {
      ...keuzeActies({ modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken }),
      // Alleen deze knop en de teller bijwerken, niet opnieuw tekenen: anders verliest de knop
      // die je net indrukte zijn focus, en klappen de stappenplannen die je open had weer dicht.
      status: el => {
        const status = opdrachtStatus(m?.id);
        const id = el.dataset.id;
        const nu = statusGeldig(status[id]) ? status[id] : STANDAARD_STATUS;
        // Na het laatste niveau terug naar het begin, anders zit je vast op "beoordeeld".
        const volgende = na(nu);
        zetOpdrachtStatus(m?.id, id, volgende);

        const titel = el.dataset.titel || "Opdracht";
        el.innerHTML = knopInhoud(volgende);
        el.setAttribute("aria-label", `Status van ${titel}: ${volgende}. Klik voor ${na(volgende)}.`);
        const { gewoon } = splitsHerkansingen(opdrachtenVoor(data, keuzeId(projecten, projectKeuze(m?.id))));
        const t = statusTelling(gewoon, opdrachtStatus(m?.id));
        const regelEl = $("#opdrachtstand", main);
        if (regelEl) regelEl.innerHTML = stand(t);
        // De teller in de dossierkop loopt mee.
        const pil = $(".pr-dos-b .pr-pill", main);
        if (pil) pil.textContent = `${t.af} van de ${t.totaal} opdrachten ingeleverd of beoordeeld`;
        say(`${titel}: ${volgende}`);
      }
    }, signal);

    teken();
  }
};
