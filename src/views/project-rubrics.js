// Project > Rubrics: waarop je werk beoordeeld wordt, met zelfbeoordeling (OVERHAUL.md > B3, 3.5).
//
// De formulieren van de opleiding hebben elk een andere vorm (zie tools/rubrics.py), en dat
// is hier zichtbaar in plaats van weggepoetst:
//   rubric            criteria met per niveau een beschrijving. Hier kun je jezelf inschalen en
//                     zien wat er mist voor het niveau erboven.
//   afvinkformulier   de niveaukolommen zijn in het origineel leeg; de assessor kruist aan. Er
//                     staat dus geen beschrijving per niveau, en die verzinnen we niet.
//   vaardigheden      een monitoringsformulier met omschrijvingen, geen niveaus.
//   scoreformulier    het officiele toetsformulier: punten per onderdeel, geen niveaus.
//   checklist         een VLD/NVD-lijst voor een praktijktoets: alles moet voldaan zijn.
//   schaalformulier   criteria met een schaal (1 t/m 5, of NEE/JA) die de beoordelaar aankruist.
//                     Wat elk cijfer betekent staat niet in het origineel, dus ook niet hier.
// De rapportage-rubric draagt _onzeker: samengevoegde cellen verschuiven de kolommen, dus de
// koppeling tekst → niveau is niet betrouwbaar. Dat staat met zoveel woorden op het scherm.
import { esc } from "../domain/text.js";
import { projectenVan, kiesProject, keuzeGeldig, rubricsVan, niveauBoven, kanInschalen, rangVan } from "../domain/project.js";
import { keuzeActies } from "../ui/projectkeuze.js";
import { kop, laden, fout, dossier, zijpaneel, werk, herkomst, luGroep, LU, telling, icoonDoc } from "../ui/projectdossier.js";
import { app, laadVleugelData, laadDeadlines, laadRubric, projectKeuze, zetProjectKeuze, opdrachtStatus } from "../core/store.js";
import { open as kluisOpen } from "../core/kluis.js";
import { slotKaart, slotActies } from "../ui/slot.js";
import { $, acties } from "../core/dom.js";

const SOORT_UITLEG = {
  rubric: "Een rubric: per criterium staat beschreven wat elk niveau betekent.",
  afvinkformulier: "Een afvinkformulier: de assessor kruist een niveau aan. Het origineel heeft geen "
    + "beschrijving per niveau, dus die staat hier ook niet.",
  vaardigheden: "Een monitoringsformulier: vaardigheden met een omschrijving, zonder niveaus.",
  scoreformulier: "Het officiële toetsformulier: per onderdeel hoeveel punten er te halen zijn en "
    + "wanneer het voldoende is. Geen niveaus, dus ook geen zelfinschaling.",
  checklist: "Een VLD/NVD-lijst: elk onderdeel moet voldaan zijn, er wordt niets gewogen.",
  schaalformulier: "Per criterium kruist de beoordelaar een cijfer op een schaal aan. Wat elk "
    + "cijfer betekent staat niet in het formulier, dus hier ook niet."
};

// Groepeert criteria op een sleutel, met een kopregel per groep.
function perGroep(lijst, sleutel, rij) {
  const groepen = new Map();
  for (const c of lijst) {
    const k = c[sleutel] || "Overig";
    if (!groepen.has(k)) groepen.set(k, []);
    groepen.get(k).push(c);
  }
  return [...groepen].map(([k, cs]) => `<p class="pr-crit-kop">${esc(k)}</p>
    <ol class="pr-crit">${cs.map(rij).join("")}</ol>`).join("");
}

// Criteria met een schaal, gegroepeerd per hoofdstuk.
const schaallijst = r => perGroep(r.criteria || [], "hoofdstuk", c => `<li>
  <h4>${esc(c.criterium)}</h4>
  <ul class="pr-schaal" aria-label="Schaal">${(c.schaal || []).map(s => `<li>${esc(s)}</li>`).join("")}</ul></li>`);

// Het toetsformulier: de puntenverdeling is hier de informatie.
const scoretabel = r => perGroep(r.criteria || [], "onderdeel", c => `<li>
  <h4>${esc(c.criterium)}${c.vorm ? ` <span class="pr-gew">${esc(c.vorm)}</span>` : ""}</h4>
  <p class="pr-src" style="margin:0">${c.score_min === c.score_max ? esc(c.score_min) : `${esc(c.score_min)}–${esc(c.score_max)} punten`}</p></li>`);

const checklijst = r => (r.groepen || []).map(g => `<p class="pr-crit-kop">${esc(g.groep)}</p>
  <ol class="pr-crit">${(g.handelingen || []).map(h => `<li><h4>${esc(h)}</h4></li>`).join("")}</ol>`).join("");

// Eén criterium van een echte rubric: de niveaus om jezelf in te schalen, plus wat erboven mist.
function criterium(rubric, c, i) {
  // Alleen inschalen waar de niveaus een volgorde hebben.
  const niveaus = kanInschalen(rubric) ? rubric.niveaus : [];
  const kopTekst = [c.hoofdstuk, c.criterium].filter(Boolean).join(" · ") || `Criterium ${i + 1}`;
  const teksten = c.teksten || [];
  return `<li>
    <h4>${esc(kopTekst)}${c.gewicht ? ` <span class="pr-gew">weegt ${esc(c.gewicht)}</span>` : ""}</h4>
    ${teksten.length ? `<ul class="pr-lv" style="--n:${Math.min(teksten.length, 4)}">${teksten.map(t =>
      `<li data-niveau="${esc(t.niveau || "")}">${t.niveau ? `<b>${esc(t.niveau)}</b>` : ""}${esc(t.tekst)}${
        Number.isFinite(t.kolom) ? ` <span class="pr-mute">kolom ${t.kolom}</span>` : ""}</li>`).join("")}</ul>` : ""}
    ${niveaus.length ? `<label class="pr-fld">Waar sta je?
      <select data-wijzig="niveau" data-k="${i}">
        <option value="">— nog niet ingeschaald —</option>
        ${niveaus.map(n => `<option value="${esc(n)}">${esc(n)}</option>`).join("")}
      </select></label>
      <p class="pr-up" data-boven="${i}" aria-live="polite"></p>` : ""}
  </li>`;
}

function formulier(id, r) {
  if (!r) return `<p class="pr-nomsg" role="alert">${icoonDoc}<span>De data noemt rubric <code>${esc(id)}</code>, maar dat
    bestand bestaat niet.</span></p>`;
  const lijst = !["scoreformulier", "schaalformulier"].includes(r.soort) && (r.criteria || []).length;
  return `<section class="pr-form" aria-labelledby="pr-f-${esc(id)}">
    <div class="pr-form-h">
      <h3 id="pr-f-${esc(id)}">${esc(r.titel || id)}</h3>
      ${r.soort ? `<span class="pr-tag">${esc(r.soort)}</span>` : ""}
      <p>${esc(SOORT_UITLEG[r.soort] || r.soort || "")}</p>
    </div>
    ${r._onzeker || r._vorm || r.leeruitkomst || (r.bewijslast || []).length || r.inleiding
      || ((r.niveaus || []).length && !kanInschalen(r)) ? `<div class="pr-form-b">
      ${r._onzeker ? `<p class="waarschuwing pr-waar" role="alert">${esc(r._onzeker)}</p>` : ""}
      ${r._vorm ? `<p class="pr-src" style="margin-top:0">${esc(r._vorm)}</p>` : ""}
      ${(r.niveaus || []).length && !kanInschalen(r) ? `<p class="pr-src">Niveaus op dit formulier:
        ${r.niveaus.map(esc).join(" · ")}. Ze staan hier zonder volgorde, omdat het origineel niet zegt
        hoe ze zich tot elkaar verhouden.</p>` : ""}
      ${r.leeruitkomst ? `<p><strong>Wat je moet kunnen.</strong> ${esc(r.leeruitkomst)}</p>` : ""}
      ${(r.bewijslast || []).length ? `<p><strong>Wat je oplevert</strong></p>
        <ul>${r.bewijslast.map(b => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
      ${r.soort === "checklist" && r.inleiding ? `<p>${esc(r.inleiding)}</p>` : ""}
    </div>` : ""}
    ${r.soort === "scoreformulier" ? scoretabel(r) : ""}
    ${r.soort === "schaalformulier" ? schaallijst(r) : ""}
    ${r.soort === "checklist" ? `${checklijst(r)}${r.afronding ? `<p class="pr-src" style="padding:0 14px 10px">${esc(r.afronding)}</p>` : ""}` : ""}
    ${lijst ? `<ol class="pr-crit" data-rubric="${esc(id)}">${r.criteria.map((c, i) => criterium(r, c, i)).join("")}</ol>` : ""}
    ${(r.vaardigheden || []).length ? `<ol class="pr-crit">${r.vaardigheden.map(v =>
      `<li><h4>${esc(v.vaardigheid)}</h4><p style="margin:0;font-size:.94rem">${esc(v.uitleg)}</p></li>`).join("")}</ol>` : ""}
    ${r.bron ? `<p class="pr-src" style="padding:0 14px 10px">Uit <code>${esc(r.bron)}</code> van de opleiding.</p>` : ""}
  </section>`;
}

export default {
  async mount(ctx) {
    return toon(ctx);
  }
};

async function toon({ main, signal }) {
  const m = app.mod;
  main.innerHTML = laden("Rubrics", m, "Rubrics laden…");

  let data = null, ddata = null, rubrics = [];
  try { [data, ddata] = await Promise.all([laadVleugelData(m, "project"), laadDeadlines(m)]); }
  catch {
    $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
      innerHTML: fout("De rubrics konden niet geladen worden.")
    }));
    return;
  }
  if (signal.aborted) return;

  const ids = rubricsVan(data);
  const projecten = projectenVan(data);
  const inBrightspace = Array.isArray(data?._rubrics_in_brightspace) ? data._rubrics_in_brightspace : [];
  let open = false;
  // De formulieren zelf staan versleuteld in de repo: openbaar lesmateriaal is niet de
  // bedoeling. Zonder wachtwoord laat dit scherm het slot zien.
  let dicht = ids.length && !await kluisOpen();
  if (signal.aborted) return;
  const laadAlle = () => Promise.all(ids.map(id => laadRubric(id).then(r => ({ id, r }))));
  if (!dicht) {
    try {
      rubrics = await laadAlle();
    } catch {
      $(".loading", main)?.replaceWith(Object.assign(document.createElement("div"), {
        innerHTML: fout("De rubrics konden niet geladen worden.")
      }));
      return;
    }
    if (signal.aborted) return;
  }

  // Je inschaling per rubric en criterium. Alleen voor dit bezoek.
  const ingeschaald = new Map();

  const teken = () => {
    const gekozen = projectKeuze(m?.id);
    const project = kiesProject(projecten, gekozen);
    const eigen = keuzeGeldig(projecten, gekozen) || projecten.length === 1;
    const t = telling(data, projecten, gekozen, opdrachtStatus(m?.id));
    const g = luGroep(ddata);

    const kolom = `<article class="pr-paper" aria-labelledby="pr-pt">
      <div class="pr-runhead"><span><b>Rubrics</b> · <span class="pr-mono">${ids.length}</span> ${ids.length === 1 ? "beoordelingsformulier" : "beoordelingsformulieren"} in de site${
        inBrightspace.length ? ` · <span class="pr-mono">${inBrightspace.length}</span> in Brightspace` : ""}</span>
        ${g ? `<span>${esc(LU)} ${esc(g.onderdeel)}</span>` : ""}</div>
      <div class="pr-txt lang">
        <section class="pr-part" aria-labelledby="pr-pt">
          <h2 id="pr-pt" class="pr-ph groot">Waarop je beoordeeld wordt</h2>
          <p class="pr-meta">De formulieren waarmee ${esc(LU)} beoordeeld wordt. Ze gelden voor elk project van deze module.</p>
          ${inBrightspace.length ? `<div class="pr-tw rand"><table>
            <thead><tr><th scope="col">Formulier in Brightspace</th><th scope="col">Hoort bij</th></tr></thead>
            <tbody>${inBrightspace.map(r => { const [naam, bij] = String(r).split(" — ");
              return `<tr><td><b>${esc(naam)}</b></td><td>${esc(bij || "")}</td></tr>`; }).join("")}</tbody></table></div>
            <p class="pr-src">Zo heten ze in Brightspace. Open het formulier daar voordat je inlevert; wat hieronder staat is
              de omgezette versie, voor zover die er is.</p>` : ""}
          ${!ids.length ? `<p class="pr-nomsg">${icoonDoc}<span>Voor deze module staan er nog geen beoordelingsformulieren in de
            data. De formulieren van Eiwitten in interactie zijn omgezet (zie <code>data/rubrics/</code>); de andere modules nog niet.</span></p>` : ""}
        </section>

        ${ids.length ? `<section class="pr-part" aria-labelledby="pr-om">
          <h2 id="pr-om" class="pr-ph">Omgezet in de site</h2>
          ${dicht ? `<div id="slot-vak" class="pr-slotvak">${slotKaart(
            `${ids.length} beoordelingsformulier${ids.length === 1 ? "" : "en"} van deze module`)}</div>`
          : `<p class="pr-meta">Per criterium staat wat het formulier zegt. Waar de niveaus een volgorde hebben, kies je
              bij <em>Waar sta je?</em> je niveau en zie je wat er voor het niveau erboven nodig is.</p>
            ${rubrics.map(({ id, r }) => formulier(id, r)).join("")}
            <p class="pr-src">Je inschaling geldt alleen voor dit bezoek. Het is een hulpmiddel om te zien wat er mist, geen beoordeling.</p>`}
        </section>` : ""}
      </div>
    </article>
    ${herkomst(data)}`;

    main.innerHTML = `<div class="pr">
      ${kop("Rubrics", m, project, projecten, gekozen)}
      ${dossier({ m, data, ddata, projecten, project, gekozen, open, t })}
      ${werk(kolom, zijpaneel({ project, eigen, ddata, huidig: "rubrics" }))}
    </div>`;

    const slot = $("#slot-vak", main);
    if (slot) slotActies(slot, { signal, klaar: async () => {
      try { rubrics = await laadAlle(); } catch { rubrics = ids.map(id => ({ id, r: null })); }
      if (signal.aborted) return;
      dicht = false;
      teken();
    } });

    // De inschaling van dit bezoek terugzetten na een hertekening.
    for (const [k, waarde] of ingeschaald) {
      const [rid, ci] = k.split("|");
      const sel = main.querySelector(`[data-rubric="${CSS.escape(rid)}"] select[data-k="${ci}"]`);
      if (sel) { sel.value = waarde; meldBoven(sel); }
    }
  };

  // Wat mist er voor het niveau erboven? Alleen te zeggen als de rubric dat per niveau beschrijft.
  const meldBoven = sel => {
    const lijst = sel.closest("[data-rubric]");
    const rubric = rubrics.find(x => x.id === lijst?.dataset.rubric)?.r;
    const i = Number(sel.dataset.k);
    const li = sel.closest("li");
    const doel = li?.querySelector(`[data-boven="${i}"]`);
    li?.querySelectorAll(".pr-lv li").forEach(n => n.classList.toggle("on", Boolean(sel.value) && n.dataset.niveau === sel.value));
    if (!doel || !rubric) return;
    if (!sel.value) { doel.textContent = ""; return; }
    if (rangVan(rubric, sel.value) === undefined) {
      doel.textContent = "Dit formulier zegt niet hoe dit niveau zich tot de andere verhoudt.";
      return;
    }
    const boven = niveauBoven(rubric, rubric.criteria?.[i], sel.value);
    if (!boven) { doel.textContent = "Dit is het hoogste niveau."; return; }
    doel.textContent = boven.tekst
      ? `Voor ${boven.niveau}: ${boven.tekst}`
      : `Voor ${boven.niveau} staat in dit formulier geen beschrijving; de assessor kruist aan.`;
  };

  acties(main, {
    ...keuzeActies({ modId: m?.id, zetKeuze: zetProjectKeuze, zetOpen: v => { open = v; }, hertekenen: teken }),
    niveau: el => {
      const lijst = el.closest("[data-rubric]");
      ingeschaald.set(`${lijst?.dataset.rubric}|${el.dataset.k}`, el.value);
      meldBoven(el);
    }
  }, signal);

  teken();
}
