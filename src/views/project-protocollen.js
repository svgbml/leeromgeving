// Project > Protocollen (OVERHAUL.md > B3, 3.3).
//
// Stap 3.3 zegt: hergebruik wat B2 al heeft. Dat gebeurt hier letterlijk — de protocollen van een
// module staan in <module>.lab.json en worden niet gekopieerd naar de projectdata. Een project
// gebruikt dezelfde practicumhandleidingen als het lab; een eigen lijst zou een tweede waarheid
// zijn die kan gaan afwijken.
//
// Wat dit scherm toevoegt boven Lab > Protocollen: het staat in de projectvleugel, naast je
// projectkeuze, en het toont de protocoltekst van de sessies die bij jouw project horen als
// gewone tekst om te lezen: genummerde stappen, tabellen en afbeeldingen op hun plek, zonder
// afvinkvakjes. De tekst is lesmateriaal en blijft achter het slot van de kluis.
import { esc } from "../domain/text.js";
import { markdown } from "../domain/markdown.js";
import { projectenVan, kiesProject, keuzeGeldig, protocollenVan, labsVoorProject } from "../domain/project.js";
import { sessiesVan, stappen, protocolVan, kiesSessie } from "../domain/lab.js";
import { haal, open as kluisOpen } from "../core/kluis.js";
import { slotKaart, slotActies } from "../ui/slot.js";
import { laadKort, protocolBlok } from "../ui/protocol-kort.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, herkomst, blok, telling, icoonDoc, icoonInfo } from "../ui/projectdossier.js";
import { app, laadVleugelData, laadDeadlines, projectKeuze, zetProjectKeuze, opdrachtStatus } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { link, zetParams } from "../core/router.js";

const cache = new Map();
function laadProtocol(pad) {
  if (!cache.has(pad)) cache.set(pad, haal(pad).then(markdown)
    .catch(e => { cache.delete(pad); throw e; }));
  return cache.get(pad);
}

const weekNr = s => (Number.isFinite(s?.week) ? String(s.week) : "–");

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    main.innerHTML = laden("Protocollen", m, "Protocollen laden…");

    let data = null, lab = null, ddata = null;
    try { [data, lab, ddata] = await Promise.all([laadVleugelData(m, "project"), laadVleugelData(m, "lab"), laadDeadlines(m)]); }
    catch {
      $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
        innerHTML: fout("De protocollen konden niet geladen worden.")
      }));
      return;
    }
    if (signal.aborted) return;

    const projecten = projectenVan(data);
    const sessies = sessiesVan(lab);
    let open = false;
    let ontgrendeld = await kluisOpen();
    if (signal.aborted) return;

    // Welke sessie je leest: de URL-parameter, anders de eerste sessie van je project.
    const leesKeuze = eigenLabs => {
      const keuzes = eigenLabs.length ? eigenLabs.map(l => l.plek) : sessies.map((_, i) => i);
      const i = Number.parseInt(params.sessie, 10);
      return keuzes.includes(i) ? i : keuzes[0] ?? kiesSessie(sessies, null);
    };

    const teken = () => {
      const gekozen = projectKeuze(m?.id);
      const project = kiesProject(projecten, gekozen);
      const eigenKeuze = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
      const eigen = eigenKeuze ? labsVoorProject(project, sessies) : [];
      const eigenLabs = eigen.filter(l => l.sessie);
      const mijnPlekken = new Set(eigenLabs.map(l => l.plek));
      const protocollen = eigenKeuze ? protocollenVan(project) : [];
      const t = telling(data, projecten, gekozen, opdrachtStatus(m?.id));
      const lees = sessies.length ? leesKeuze(eigenLabs) : -1;
      const keuzes = eigenLabs.length ? eigenLabs.map(l => ({ plek: l.plek, s: l.sessie })) : sessies.map((s, plek) => ({ plek, s }));
      const prot = lees >= 0 ? protocolVan(lab, lees) : null;
      const kort = eigenKeuze ? (project?.naam || "").replace(/\s*\(.*\)$/, "") : "";

      const kolom = !sessies.length ? `${blok("pr-pm", "Protocollen van deze module", "",
          `<p class="pr-msg">Van deze module zijn nog geen practicumhandleidingen omgezet, dus er staat hier
            geen protocol.</p>
          <p class="pr-note">De protocollen komen uit <code>.lab.json</code>, hetzelfde bestand dat de labvleugel gebruikt.</p>`)}` : `
        ${protocollen.length ? `<article class="pr-paper" aria-labelledby="pr-pt">
          <div class="pr-runhead"><span><b>Protocollen</b> · <span class="pr-mono">${protocollen.length}</span> genoemd door het project</span><span>${esc(project.naam)}</span></div>
          <div class="pr-txt">
            <h2 id="pr-pt">Wat ${esc(project.naam)} gebruikt</h2>
            <p class="pr-meta">Dit project noemt zelf deze protocollen; hieronder staat bij welke labsessie ze horen.</p>
            <h3>Zoals het project ze noemt</h3>
            <ul class="pr-pn">${protocollen.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
            <p class="pr-endnote">Een project gebruikt dezelfde practicumhandleidingen als het lab. De tekst van de
              labsessies staat hieronder bij <em>Protocol lezen</em>.</p>
          </div>
        </article>` : ""}

        ${eigen.length ? blok("pr-wh", "Welk protocol hoort bij jouw project?", `<span class="pr-pill a">afgeleid</span>`,
          `<div class="pr-tw"><table>
            <thead><tr><th scope="col">Week</th><th scope="col">Labsessie</th><th scope="col">Waarom</th><th scope="col" class="n">Stappen</th></tr></thead>
            <tbody>${eigen.map(l => {
              const st = l.sessie ? stappen(l.sessie) : null;
              return `<tr><td class="nr">${l.sessie ? esc(weekNr(l.sessie)) : "–"}</td>
                <td>${l.sessie ? `<a href="${esc(link("project/protocollen", { sessie: l.plek }))}" data-actie="lees" data-plek="${l.plek}">${esc(l.sessie.titel)}</a>`
                  : `Lab ${esc(l.nr)} <span class="pr-mute">staat niet in de labdata</span>`}</td>
                <td class="pr-wy">${esc(l.waarom || "")}</td>
                <td class="n">${st?.totaal ? `≥ ${st.totaal}` : "–"}</td></tr>`;
            }).join("")}</tbody></table></div>
          <p class="pr-note lijn">${icoonInfo}<span>De koppeling protocol → labsessie is afgeleid uit de namen, niet door de
            opleiding gelegd. De projecthandleiding blijft leidend.</span></p>`)
        : blok("pr-wh", "Welk protocol hoort bij jouw project?", "",
          `<p class="pr-msg">${eigenKeuze ? `Dat zegt de opgehaalde data voor deze module niet: de cursus koppelt de
            handleidingen hier niet aan een projectkeuze. Hieronder staan ze daarom allemaal, en de
            projecthandleiding zegt welke je nodig hebt.` : `Kies eerst je project; dan staat hier welke labsessies erbij horen.`}</p>`)}

        <article class="pr-paper" aria-labelledby="pr-lt">
          <div class="pr-runhead"><span><b>Protocol lezen</b> · ${eigenLabs.length ? "de labsessies van dit project" : "alle labsessies van deze module"}</span>
            <span>stappen genummerd, zonder afvinken</span></div>
          ${keuzes.length > 1 ? `<div class="pr-runhead"><div class="pr-step" role="group" aria-label="Welke labsessie lees je?">${keuzes.map(k =>
            `<button type="button" class="btn btn-klein" data-actie="lees" data-plek="${k.plek}" aria-pressed="${k.plek === lees}">${esc(k.s?.titel || `Sessie ${k.plek + 1}`)}</button>`).join("")}</div></div>` : ""}
          <div class="pr-txt">
            <h2 id="pr-lt" class="pr-ph groot">${esc(sessies[lees]?.titel || "Protocol")}</h2>
            <p class="pr-meta">${Number.isFinite(sessies[lees]?.week) ? `Week <b>${esc(sessies[lees].week)}</b> · ` : ""}De practicumhandleiding van de opleiding, als tekst.
              Het lab heeft dezelfde tekst; <a href="${esc(link("lab/protocollen", { sessie: lees }))}">open in Lab › Protocollen</a>.</p>
            <div id="protocol-vak">${prot ? `<p class="pr-meta loading" role="status">Protocol laden…</p>`
              : `<p class="pr-nomsg">${icoonInfo}<span>Van deze sessie staat de protocoltekst nog niet in de site. De stappen lees je in
                ${sessies[lees]?.bron ? `<code>${esc(sessies[lees].bron)}</code>` : "de handleiding"} van de opleiding.</span></p>`}</div>
          </div>
        </article>

        ${blok("pr-pm", "Protocollen van deze module", `<span class="pr-mute" style="font-size:.84rem"><span class="pr-mono">${sessies.length}</span> labsessies</span>`,
          `<p class="pr-msg">Een project gebruikt dezelfde practicumhandleidingen als het lab. Ze staan
            daarom op één plek; dit is geen aparte projectlijst die kan gaan afwijken.</p>
          <div class="pr-tw"><table>
            <thead><tr><th scope="col">Week</th><th scope="col">Labsessie</th><th scope="col" class="n">Stappen</th></tr></thead>
            <tbody>${sessies.map((s, i) => {
              const st = stappen(s);
              return `<tr${mijnPlekken.has(i) ? ' class="mine"' : ""}><td class="nr">${esc(weekNr(s))}</td>
                <td><a href="${esc(link("lab/protocollen", { sessie: i }))}">${esc(s.titel || `Sessie ${i + 1}`)}</a>${
                  mijnPlekken.has(i) ? ` <span class="pr-tag">${esc(kort)}</span>` : ""}</td>
                <td class="n">${st.totaal ? `minstens ${st.totaal}` : "onbekend"}</td></tr>`;
            }).join("")}</tbody></table></div>
          <p class="pr-prov">${icoonDoc}<span>Uit de practicumhandleidingen, automatisch ontleed; stappentellingen zijn een
            ondergrens. Een sessie opent in Lab › Protocollen.</span></p>`)}`;

      const extra = eigenLabs.length ? `<div class="pr-blk"><h3>Labsessies van dit project</h3><ul>${eigenLabs.map(l =>
        `<li>${esc(l.sessie.titel)}${Number.isFinite(l.sessie.week) ? ` <span class="pr-ln">week ${esc(l.sessie.week)}</span>` : ""}</li>`).join("")}</ul></div>` : "";

      main.innerHTML = `<div class="pr">
        ${kop("Protocollen", m, project, projecten, gekozen)}
        ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
        ${werk(`${kolom}
          <nav class="pr-bot" aria-label="Verder met dit project"><a class="btn btn-klein" href="${esc(link("project/doel"))}">Doel &amp; hypothese</a></nav>
          ${herkomst(data)}`, zijpaneel({ project, eigen: eigenKeuze, ddata, huidig: "protocollen", extra }))}
      </div>`;

      if (!prot) return;
      const vak = $("#protocol-vak", main);
      if (!ontgrendeld) {
        if (vak) {
          vak.innerHTML = `<div class="pr-slotvak">${slotKaart("het protocol van deze sessie")}</div>`;
          slotActies(vak, { signal, klaar: () => { ontgrendeld = true; teken(); } });
        }
        return;
      }
      Promise.all([laadProtocol(prot.bestand), laadKort(prot.bestand)]).then(([doc, kort]) => {
        if (signal.aborted) return;
        const v = $("#protocol-vak", main);
        // De eigen kop van het document staat al als kop van de leeskolom.
        if (v) v.innerHTML = protocolBlok(kort, doc.html.replace(/^\s*<h[12][^>]*>.*?<\/h[12]>/, ""), "pr-doc");
      }).catch(() => {
        const v = $("#protocol-vak", main);
        if (v) v.innerHTML = `<p class="pr-nomsg" role="alert">${icoonInfo}<span>Het protocol kon niet geladen worden. Ben je
          offline en heb je deze sessie nog niet eerder geopend?</span></p>`;
      });
    };

    acties(main, {
      ...keuzeActies({ modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken }),
      lees: (el, e) => {
        e?.preventDefault();
        params = { ...params, sessie: el.dataset.plek };
        zetParams(params);
        teken();
        $("#pr-lt", main)?.scrollIntoView({ block: "start" });
      }
    }, signal);
    zetUpdate?.(p => { params = p; teken(); });
    teken();
  }
};
