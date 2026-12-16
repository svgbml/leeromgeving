// Bio-informatica › Agenda: de vier bio-informaticalessen met datum, tijd en lokaal uit het rooster,
// en per les wat er vóór de les, tijdens de les en daarna (huiswerk) moet. Elk punt heeft een tag
// (verplicht of zelf gemaakt) en een knop naar de plek in de leeromgeving waar het staat.
// Daaronder de deadlines en toetsmomenten die er in dezelfde weken bij komen.
import { esc } from "../domain/text.js";
import { agendaStand } from "../domain/bio.js";
import { vleugelBijModule } from "../domain/vleugels.js";
import { app } from "../core/store.js";
import { $ } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";
import { laadBio, moduleData, lesNaam, kop, filterBalk, zetFilter, tagPil, foutmelding } from "../ui/bio.js";

const datum = d => new Date(d).toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
const tijd = d => new Date(d).toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
const wanneer = l => l.status === "vandaag" ? "vandaag" : l.status === "geweest" ? "geweest"
  : l.dagen === 1 ? "morgen" : `over ${l.dagen} dagen`;

// Een knop naar een plek in de app. Flashcards en oefentoets filteren op de lesnaam van de kaarten.
function hrefVan(spec, data) {
  const { lesnr, ...rest } = spec.params || {};
  const p = { ...rest };
  if (lesnr) { const naam = lesNaam(data, lesnr); if (naam) p.les = naam; }
  return link(spec.route, p);
}

function punt(x, data) {
  const knop = x.link ? `<a class="lb-btn lb-btn-s bi-knop" href="${esc(hrefVan(x.link, data))}">${esc(x.link.knop || "Openen")}</a>`
    : x.extern ? `<span class="bi-extern" title="Staat buiten deze leeromgeving">${esc(x.extern)}</span>` : "";
  return `<li class="bi-punt" data-tag="${esc(x.tag)}">${tagPil(x.tag, false)}<p>${esc(x.tekst)}</p>${knop}</li>`;
}

const kolom = (titel, lijst, data) => `<div class="bi-kol">
  <h4>${esc(titel)}</h4>
  ${lijst?.length ? `<ul class="bi-punten">${lijst.map(x => punt(x, data)).join("")}</ul>` : `<p class="bi-mute">Niets.</p>`}
</div>`;

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    // Hoort het kopje niet bij deze module, dan stuurt app.js al door naar Vandaag.
    if (!vleugelBijModule("bio", m?.id)) return;
    main.innerHTML = `<div class="bi">${kop("Agenda", m)}<p class="loading" role="status">Agenda laden…</p></div>`;
    let bio, data;
    try { [bio, data] = await Promise.all([laadBio(m), moduleData(signal)]); }
    catch { main.innerHTML = `<div class="bi">${kop("Agenda", m)}${foutmelding("De agenda kon niet geladen worden. Ben je offline en heb je hem nog niet eerder geopend?")}</div>`; return; }
    if (signal.aborted) return;
    const { cfg, lessen: verslag } = bio;
    const agenda = cfg.agenda || {};
    const { lessen, volgende } = agendaStand(agenda.lessen || []);
    const titelVan = nr => (cfg.lessen || []).find(l => l.nr === nr)?.titel || verslag.find(l => l.nr === nr)?.titel || "";
    const momenten = [...(agenda.momenten || [])].sort((a, b) => new Date(a.datum) - new Date(b.datum));

    const lesKaart = l => {
      const open = l.status !== "geweest";
      return `<details class="bi-box bi-dag" data-status="${l.status}"${open ? " open" : ""} id="bi-les-${l.les}">
        <summary class="bi-dag-h">
          <span class="bi-datum"><b>${esc(new Date(l.start).getDate())}</b>${esc(new Date(l.start).toLocaleDateString("nl-NL", { month: "short" }))}</span>
          <span class="bi-dag-t"><span class="bi-dag-titel">Les ${l.les} – ${esc(titelVan(l.les))}</span>
            <span class="bi-mute">${esc(datum(l.start))} · ${esc(tijd(l.start))}–${esc(tijd(l.eind))}${l.lokaal ? ` · ${esc(l.lokaal)}` : ""}</span></span>
          <span class="bi-status bi-status-${l.status}">${esc(wanneer(l))}</span>
        </summary>
        <div class="bi-kols">
          ${kolom("Vóór de les", l.voor, data)}
          ${kolom("Tijdens de les", l.tijdens, data)}
          ${kolom("Huiswerk, na de les", l.na, data)}
        </div>
        <p class="bi-dag-voet"><a href="${esc(link("bio/lessen", { les: l.les }))}">Lesstof van les ${l.les}</a> · <a href="${esc(link("bio/opdrachten", { les: l.les }))}">Opdrachten van les ${l.les}</a></p>
      </details>`;
    };

    main.innerHTML = `<div class="bi">
      ${kop("Agenda", m, "Per les wat er vóór de les, tijdens de les en daarna moet, met een knop naar de plek waar het in de leeromgeving staat. Verplicht is wat bij de officiële les hoort; optioneel is zelf gemaakt om te oefenen.")}
      ${filterBalk(params.toon)}
      ${volgende ? `<p class="bi-volgend" role="status"><b>Eerstvolgende les:</b> les ${volgende.les} – ${esc(titelVan(volgende.les))}, ${esc(datum(volgende.start))} om ${esc(tijd(volgende.start))}${volgende.lokaal ? ` in ${esc(volgende.lokaal)}` : ""} (${esc(wanneer(volgende))}). <a href="#bi-les-${volgende.les}" data-naar="bi-les-${volgende.les}">Wat moet ervoor af?</a></p>`
        : `<p class="bi-volgend" role="status">Alle vier de bio-informaticalessen zijn geweest. Kijk hieronder naar de deadlines.</p>`}
      <div class="bi-agenda">
        <section aria-labelledby="bi-ag-l"><h2 id="bi-ag-l" class="bi-groep">Lessen</h2>${lessen.map(lesKaart).join("")}</section>
        <section aria-labelledby="bi-ag-d" class="bi-box bi-momenten">
          <div class="bi-box-h"><h2 id="bi-ag-d">Deadlines en toetsen</h2></div>
          <ol class="bi-box-b">${momenten.map(x => {
            const voorbij = new Date(x.datum) < new Date();
            return `<li data-tag="${esc(x.tag)}"${voorbij ? ' class="bi-voorbij"' : ""}>
              <span class="bi-mute">${esc(datum(x.datum))}${/T23:59/.test(x.datum) ? ", 23:59" : `, ${esc(tijd(x.datum))}`}</span>
              <b>${esc(x.titel)}</b> ${tagPil(x.tag, false)}
              ${x.noot ? `<span class="bi-mute">${esc(x.noot)}</span>` : ""}
              ${x.link ? `<a class="lb-btn lb-btn-s bi-knop" href="${esc(hrefVan(x.link, data))}">${esc(x.link.knop)}</a>` : ""}
            </li>`; }).join("")}</ol>
        </section>
      </div>
      ${agenda._bron ? `<p class="bi-noot">Bron: ${esc(agenda._bron)} Brightspace en het rooster gaan altijd voor.</p>` : ""}
    </div>`;
    const root = $(".bi", main);
    zetFilter(root, params.toon);

    main.addEventListener("click", e => {
      const chip = e.target.closest(".bi-chip");
      if (chip) { params = { ...params, toon: chip.dataset.toon === "alles" ? "" : chip.dataset.toon }; zetParams(params); zetFilter(root, params.toon); return; }
      const a = e.target.closest("a[data-naar]");
      if (a) { e.preventDefault(); const el = document.getElementById(a.dataset.naar); if (el) { el.open = true; el.scrollIntoView({ block: "start" }); } }
    }, { signal });
    zetUpdate(p => { params = p; zetFilter(root, p.toon); });
  }
};
