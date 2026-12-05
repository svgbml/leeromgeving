// Lab > Voorbereiding: wat je vóór de labsessie weet moet hebben — wat je gaat doen, welke
// apparatuur klaarstaat en een suggestie voor doel en hypothese (OVERHAUL.md > B2, 2.5).
// Opmaak: ontwerp L-B1 (labdossier met zijpaneel).
//
// Een eigen samenvatting en een labdeck (flashcards en toets op de labstof) horen hier ook, maar
// die inhoud bestaat nog niet per sessie. Dit scherm vult dat niet zelf in: het zegt wat er mist.
import { esc } from "../domain/text.js";
import { sessiesVan, kiesSessie, experimentenVan, apparatuurVan, stappen, heeftOpruimen, sessieSleutel } from "../domain/lab.js";
import { sessieDoel } from "../domain/doelen.js";
import { sessieGedaan } from "../domain/samenhang.js";
import { labKop, dossier, herkomstLb, zijpaneel, praktijktoets, geenSessiesLb, fout, ICOON } from "../ui/lab-dossier.js";
import { app, laadVleugelData, laadDoelen, laadDeadlines, labVinkjes } from "../core/store.js";
import { acties } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    main.innerHTML = `<div class="lb">${labKop("Voorbereiding", m)}
      <p class="loading" role="status">Labsessies laden…</p></div>`;

    let lab = null, doelen = null, deadlines = null;
    try { [lab, doelen, deadlines] = await Promise.all([laadVleugelData(m, "lab"), laadDoelen(m), laadDeadlines(m)]); }
    catch {
      main.innerHTML = `<div class="lb">${labKop("Voorbereiding", m)}${fout("De labsessies konden niet geladen worden.")}</div>`;
      return;
    }
    if (signal.aborted) return;

    const sessies = sessiesVan(lab);
    const toets = praktijktoets(deadlines);
    const teken = () => {
      const i = kiesSessie(sessies, params.sessie);
      const sessie = sessies[i];
      if (!sessie) {
        main.innerHTML = `<div class="lb">${labKop("Voorbereiding", m)}${geenSessiesLb("per sessie wat je vooraf moet weten en meenemen")}</div>`;
        return;
      }
      const exps = experimentenVan(sessie);
      const st = stappen(sessie);
      const appar = apparatuurVan(sessie);
      const protocolUrl = link("lab/protocollen", { sessie: i });
      const doel = sessieDoel(doelen, i);
      const gedaan = sessieGedaan(sessie, (labVinkjes()[m?.id] || {})[sessieSleutel(sessie)] || {});

      const rijen = exps.map((e, n) => `<tr><td class="lb-nr">${n + 1}</td><td>${esc(e.naam || "Zonder naam")}</td>
        <td class="lb-n">${e.aantal_stappen ? `≥ ${e.aantal_stappen}` : `<span class="lb-pill lb-x" style="font-family:inherit">0, niets gevonden</span>`}</td></tr>`).join("");

      main.innerHTML = `<div class="lb">
        ${labKop("Voorbereiding", m, sessie, i)}
        ${dossier({ route: "lab/voorbereiding", mod: m, sessies, i, gedaan, herkomstHtml: herkomstLb(sessie) })}
        <div class="lb-work">
          <div>
            <section class="lb-box" aria-labelledby="lb-wg">
              <div class="lb-box-h"><h2 id="lb-wg">Wat ga je doen</h2>${st.totaal
                ? `<span class="lb-mute" style="font-size:.84rem">Samen minstens <span class="lb-mono">${st.totaal}</span> stappen</span>` : ""}</div>
              ${exps.length ? `<div class="lb-tw"><table>
                <thead><tr><th scope="col">Nr</th><th scope="col">Experiment</th><th scope="col" class="lb-n">Stappen</th></tr></thead>
                <tbody>${rijen}</tbody>
                ${st.totaal ? `<tfoot><tr><td></td><td>Samen</td><td class="lb-n">≥ ${st.totaal}</td></tr></tfoot>` : ""}
              </table></div>` : `<p class="lb-msg">Deze sessie noemt nog geen experimenten.</p>`}
              ${st.zonder && st.totaal || heeftOpruimen(sessie) ? `<p class="lb-note">${ICOON.info}<span>${st.zonder && st.totaal
                ? `Bij ${st.zonder} ${st.zonder === 1 ? "experiment" : "experimenten"} is het aantal stappen onbekend. ` : ""}${
                heeftOpruimen(sessie) ? "Reken op tijd om op te ruimen." : ""}</span></p>` : ""}
              <div class="lb-acts"><a class="lb-btn lb-btn-s" href="${esc(protocolUrl)}">Bekijk de opbouw per experiment</a><span class="lb-mute" style="font-size:.86rem">opent Protocollen</span></div>
            </section>

            <section class="lb-box" aria-labelledby="lb-ap">
              <div class="lb-box-h"><h2 id="lb-ap">Apparatuur</h2>${appar.length ? "" : `<span class="lb-pill lb-x">niet uitgelezen</span>`}</div>
              <p class="lb-msg">${appar.length ? appar.map(esc).join(" · ") : "De apparatuur is nog niet uit de practicumhandleiding gehaald. Kijk in het protocol van deze sessie wat je nodig hebt."}</p>
              <p class="lb-note">${ICOON.info}<span>Wat je aantrekt en hoe je met de stoffen omgaat, staat in de
                practicumhandleiding en in de veiligheidsanalyse van de opleiding.</span></p>
            </section>

            <section class="lb-box" aria-labelledby="lb-dg">
              <div class="lb-box-h"><h2 id="lb-dg">Doel en hypothese</h2>${doel ? `<span class="lb-pill lb-b">suggestie</span>` : ""}</div>
              ${doel ? `<dl class="lb-dh">
                <div class="lb-on"><dt>Doel</dt><dd>${esc(doel.doel)}</dd></div>
                ${doel.hypothese
                  ? `<div><dt>Hypothese</dt><dd>${esc(doel.hypothese)}</dd></div>
                     <div><dt>Onderbouwing</dt><dd>${esc(doel.onderbouwing)}</dd></div>`
                  : `<div><dt>Waaraan je je werk afmeet</dt><dd>${esc(doel.onderbouwing)}</dd></div>`}
              </dl>
              <p class="lb-note">${ICOON.info}<span>Een suggestie, hier zelf geschreven bij deze sessie. Kijk of het klopt met
                jouw opdracht voor je het overneemt: in de rubric is de hypothese een beoordeeld onderdeel.</span></p>`
              : `<p class="lb-msg">Voor deze sessie staat nog geen doel en hypothese in
                <code>data/doelen/</code>. Lees het doel in de handleiding${sessie?.bron ? ` <code>${esc(sessie.bron)}</code>` : ""}.</p>`}
            </section>
          </div>
          ${zijpaneel({ sessie, i, toets, links: [
            { href: protocolUrl, icoon: ICOON.doc, tekst: "Protocollen van deze sessie" },
            { href: link("lab/analyse", { sessie: i }), icoon: ICOON.analyse, tekst: "Analyse van deze sessie" }
          ] })}
        </div>
      </div>`;
    };

    // Eén keer aanhangen: de luisteraar zit op main en overleeft het opnieuw tekenen.
    acties(main, {
      sessie: el => { params = { ...params, sessie: el.value }; zetParams(params); teken(); }
    }, signal);

    zetUpdate(p => { params = p; teken(); });
    teken();
  }
};
