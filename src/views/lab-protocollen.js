// Lab > Protocollen: het protocol van de sessie om te lezen, als één rustig document met
// genummerde stappen; tabellen en afbeeldingen uit de handleiding staan er gewoon tussen.
// Opmaak: ontwerp L-C1 ("Protocol als document"). Niets is af te vinken of te selecteren.
//
// De protocoltekst stond eerst buiten de repo, omdat het lesmateriaal van de opleiding is. Hij
// staat er nu wél in, maar versleuteld: deze repo is openbaar, dus achter een wachtwoord (zie
// tools/versleutel.js en src/core/kluis.js). Het is opmaak van de bron, geen herschrijving: de
// stappen zijn die van de handleiding, want een protocol dat "mooier" gemaakt is kun je niet
// meer op varen.
import { esc } from "../domain/text.js";
import { markdown } from "../domain/markdown.js";
import { haal, open as kluisOpen } from "../core/kluis.js";
import { slotKaart, slotActies } from "../ui/slot.js";
import { laadKort, protocolBlok } from "../ui/protocol-kort.js";
import { sessiesVan, kiesSessie, experimentenVan, stappen, protocolVan, sessieSleutel } from "../domain/lab.js";
import { sessieGedaan } from "../domain/samenhang.js";
import { labKop, dossier, herkomstLb, zijpaneel, praktijktoets, geenSessiesLb, fout, leeg, ICOON } from "../ui/lab-dossier.js";
import { app, laadVleugelData, laadDeadlines, labVinkjes } from "../core/store.js";
import { $, $$, acties } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";

// Eén niveau opschuiven: de protocoltekst heeft zijn eigen koppen vanaf h2, maar staat hier onder
// de h2 van het document. Zonder dit springt de koppenvolgorde terug.
const eenNiveauLager = html => html.replace(/<(\/?)h([1-5])/g, (_, slash, n) => `<${slash}h${+n + 1}`);

const cache = new Map();
function laadProtocol(pad) {
  if (!cache.has(pad)) cache.set(pad, haal(pad).then(markdown)
    .catch(e => { cache.delete(pad); throw e; }));
  return cache.get(pad);
}

// Achter een experiment in het zijpaneel: het aantal stappen (een ondergrens) en of er een
// opruimstap in zit.
const experimentRegel = exp => `${esc(exp.naam || "Zonder naam")} <span class="lb-ln">${
  exp.aantal_stappen ? `${exp.aantal_stappen} stappen` : "geen stappen gevonden"}</span>${
  exp.heeft_opruimen ? ` <span class="lb-tag">opruimstap</span>` : ""}`;

// Elke afbeelding uit de handleiding wordt een figuur met bijschrift en een knop om te vergroten.
export function maakFiguren(root) {
  $$("img", root).forEach((img, n) => {
    const fig = document.createElement("figure");
    fig.className = "lb-fig";
    const alt = img.getAttribute("alt") || "";
    const bijschrift = alt && !/^afbeelding( uit de handleiding)?$/i.test(alt.trim()) ? alt : `Afbeelding ${n + 1} uit de handleiding`;
    if (!alt) img.setAttribute("alt", bijschrift);
    const p = img.parentElement;
    const alleen = p?.tagName === "P" && p.childNodes.length === 1;
    (alleen ? p : img).replaceWith(fig);
    fig.append(img);
    const cap = document.createElement("figcaption");
    cap.innerHTML = `<span>${esc(bijschrift)}</span><button class="lb-btn lb-btn-q lb-btn-s" type="button"
      data-actie="vergroot" data-fig="${n}" aria-label="Vergroot: ${esc(bijschrift)}">${ICOON.vergroot}Vergroot</button>`;
    fig.append(cap);
  });
}

function vergroot(btn) {
  const fig = btn.closest("figure");
  const img = fig?.querySelector("img");
  if (!img) return;
  const tekst = fig.querySelector("figcaption span")?.textContent || "";
  const dlg = document.createElement("dialog");
  dlg.className = "lb-zoom";
  dlg.setAttribute("aria-label", tekst || "Vergrote afbeelding");
  dlg.innerHTML = `<div class="lb-zoom-h"><span>${esc(tekst)}</span>
    <button class="lb-btn lb-btn-s" type="button" data-sluit>Sluiten</button></div>`;
  const groot = img.cloneNode();
  dlg.append(groot);
  document.body.append(dlg);
  const weg = () => { dlg.close(); };
  dlg.addEventListener("close", () => { dlg.remove(); btn.focus(); });
  dlg.querySelector("[data-sluit]").addEventListener("click", weg);
  dlg.addEventListener("click", e => { if (e.target === dlg) weg(); });
  dlg.showModal();
}

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    main.innerHTML = `<div class="lb">${labKop("Protocollen", m)}
      <p class="loading" role="status">Labsessies laden…</p></div>`;

    let lab = null, deadlines = null;
    try { [lab, deadlines] = await Promise.all([laadVleugelData(m, "lab"), laadDeadlines(m)]); }
    catch {
      main.innerHTML = `<div class="lb">${labKop("Protocollen", m)}${fout("De labsessies konden niet geladen worden.")}</div>`;
      return;
    }
    if (signal.aborted) return;

    const sessies = sessiesVan(lab);
    const toets = praktijktoets(deadlines);
    // De kluis onthoudt de sleutel per apparaat; dit onthoudt alleen of hij al open is.
    let ontgrendeld = await kluisOpen();
    if (signal.aborted) return;

    const teken = () => {
      const i = kiesSessie(sessies, params.sessie);
      const sessie = sessies[i];
      if (!sessie) {
        main.innerHTML = `<div class="lb">${labKop("Protocollen", m)}${geenSessiesLb("per sessie welke experimenten je doet en wat je ervoor nodig hebt")}</div>`;
        return;
      }
      const exps = experimentenVan(sessie);
      const st = stappen(sessie);
      const prot = protocolVan(lab, i);
      const gedaan = sessieGedaan(sessie, (labVinkjes()[m?.id] || {})[sessieSleutel(sessie)] || {});
      const unl = prot && ontgrendeld
        ? `<p class="lb-unl">${ICOON.slot}Ontgrendeld in deze browser</p>` : "";

      main.innerHTML = `<div class="lb">
        ${labKop("Protocollen", m, sessie, i, unl)}
        ${dossier({ route: "lab/protocollen", mod: m, sessies, i, gedaan, herkomstHtml: herkomstLb(sessie) })}
        <div class="lb-work">
          <div id="protocol-vak">${prot
            ? `<p class="loading" role="status">Protocol laden…</p>`
            : leeg(`<p class="lb-nomsg" style="margin:0">${ICOON.doc}<span>Van deze sessie staat de protocoltekst nog niet in de site;
                het zijpaneel toont wat er wel uit de handleiding te halen is. De stappen lees je in
                ${sessie?.bron ? `<code>${esc(sessie.bron)}</code>` : "de handleiding"} van de opleiding.</span></p>`)}</div>
          ${zijpaneel({ sessie, i, toets, expRegel: experimentRegel,
            naExps: st.totaal ? `<p class="lb-klein" style="margin-top:6px">Samen minstens <span class="lb-mono">${st.totaal}</span> stappen</p>` : "",
            links: [
              { href: link("lab/voorbereiding", { sessie: i }), icoon: ICOON.prep, tekst: "Voorbereiding van deze sessie" },
              { href: link("lab/analyse", { sessie: i }), icoon: ICOON.analyse, tekst: "Analyse van deze sessie" }
            ] })}
        </div>
      </div>`;

      if (prot && !ontgrendeld) {
        const vak = $("#protocol-vak", main);
        if (vak) {
          vak.innerHTML = slotKaart("het protocol van deze sessie");
          slotActies(vak, { signal, klaar: () => { ontgrendeld = true; teken(); } });
        }
        return;
      }
      if (prot) Promise.all([laadProtocol(prot.bestand), laadKort(prot.bestand)]).then(([doc, kort]) => {
        if (signal.aborted) return;
        const vak = $("#protocol-vak", main);
        if (!vak) return;
        vak.innerHTML = `<article class="lb-paper" aria-labelledby="lb-pt">
          <div class="lb-runhead"><div><h2 id="lb-pt">Protocol</h2> · ${exps.length} ${exps.length === 1 ? "experiment" : "experimenten"}${
            st.totaal ? ` · minstens <span class="lb-mono">${st.totaal}</span> stappen` : ""}</div><span>${esc(sessie.titel || "")}</span></div>
          ${protocolBlok(kort, `${eenNiveauLager(doc.html)}
            <p class="lb-endnote">Einde van het protocol van deze sessie. De handleiding zelf is de bron in het lab.</p>`, "lb-txt verslag-tekst")}
        </article>`;
        maakFiguren(vak);
      }).catch(() => {
        const vak = $("#protocol-vak", main);
        if (vak) vak.innerHTML = fout("Het protocol kon niet geladen worden. Ben je offline en heb je deze sessie nog niet eerder geopend?");
      });
    };

    acties(main, {
      sessie: el => { params = { ...params, sessie: el.value }; zetParams(params); teken(); },
      vergroot: el => vergroot(el)
    }, signal);

    zetUpdate(p => { params = p; teken(); });
    teken();
  }
};
