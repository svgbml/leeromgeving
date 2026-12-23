// Lab > Analyse: hoe je de resultaten van deze sessie uitwerkt — een stappenplan en de formules
// die erbij horen (OVERHAUL.md > B2, 2.6). Opmaak: ontwerp L-B3 (recept per techniek).
//
// Dit scherm vraagt niets en houdt niets bij: het vertelt. Welke technieken in de sessie zitten
// komt uit de experimentnamen, de apparatuur en de protocoltekst; het stappenplan en de formules
// komen uit data/analyse-recepten.json. Dat is zelf geschreven uitleg, geen tekst van de
// opleiding: de eis blijft wat de handleiding en de rubric zeggen.
import { esc } from "../domain/text.js";
import { markdown } from "../domain/markdown.js";
import { sessiesVan, kiesSessie, experimentenVan, protocolVan, sessieSleutel } from "../domain/lab.js";
import { labStand, sessieGedaan, SESSIE_VINK } from "../domain/samenhang.js";
import { herkenTechnieken, sessieTekst } from "../domain/analyse.js";
import { labKop, dossier, herkomstLb, zijpaneel, praktijktoets, geenSessiesLb, fout, gedaanPil, ICOON } from "../ui/lab-dossier.js";
import { app, laadVleugelData, laadAnalyseRecepten, laadDeadlines, labVinkjes, zetLabVinkje } from "../core/store.js";
import { haal } from "../core/kluis.js";
import { $, acties, say } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";

// De handleidingen staan versleuteld in de kluis, niet als los bestand: ophalen gaat via haal().
// Lukt het niet (kluis dicht of offline), dan vindt de herkenning het met de experimentnamen.
const laadTekst = pad => haal(pad).catch(() => "");

const standRegel = stand =>
  `${stand.gedaan} van de ${stand.sessies} ${stand.sessies === 1 ? "sessie" : "sessies"} uitgewerkt.`;
const pct = stand => (stand.sessies ? Math.round(100 * stand.gedaan / stand.sessies) : 0);

const zonderP = s => markdown(s).html.replace(/^<p>|<\/p>$/g, "");
const stappenplan = stappen => `<ol class="lb-rs">${
  (stappen || []).map(s => `<li><span>${zonderP(s)}</span></li>`).join("")}</ol>`;

const formule = f => `<div class="formule">
  <h3>${esc(f.naam)}</h3>
  <p class="formule-regel"><code>${esc(f.formule)}</code></p>
  ${f.uitleg ? `<p class="formule-uitleg">${esc(f.uitleg)}</p>` : ""}
  ${f.symbolen?.length ? `<ul class="formule-symbolen">${f.symbolen.map(s => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
</div>`;

const formules = lijst => lijst?.length ? `<p class="lb-fh">Formules</p>${lijst.map(formule).join("")}` : "";

const telling = recept => [
  recept.stappen?.length ? `<span class="lb-mono">${recept.stappen.length}</span> stappen` : "",
  recept.formules?.length ? `<span class="lb-mono">${recept.formules.length}</span> ${recept.formules.length === 1 ? "formule" : "formules"}` : ""
].filter(Boolean).join(" · ");

const techniekKaart = ({ recept, treffers }, n) => `<section class="lb-box lb-rec" aria-labelledby="lb-rec-${n}">
  <div class="lb-box-h"><h2 id="lb-rec-${n}">Recept: ${esc(recept.naam)}</h2><span class="lb-mute" style="font-size:.84rem">${telling(recept)}</span></div>
  <p class="lb-note" style="border-bottom:1px solid var(--line-zacht)">${ICOON.info}<span>Herkend aan: ${treffers.slice(0, 6).map(t => `<code>${esc(t)}</code>`).join(" · ")}.</span></p>
  ${stappenplan(recept.stappen)}
  ${formules(recept.formules)}
</section>`;

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    main.innerHTML = `<div class="lb">${labKop("Analyse", m)}
      <p class="loading" role="status">Uitwerking laden…</p></div>`;

    let lab = null, bib = { basis: {}, recepten: [] }, deadlines = null;
    try { [lab, bib, deadlines] = await Promise.all([laadVleugelData(m, "lab"), laadAnalyseRecepten(), laadDeadlines(m)]); }
    catch {
      main.innerHTML = `<div class="lb">${labKop("Analyse", m)}${fout("De uitwerking kon niet geladen worden.")}</div>`;
      return;
    }
    if (signal.aborted) return;

    const sessies = sessiesVan(lab);
    const toets = praktijktoets(deadlines);
    let sessie = null, beurt = 0;

    // Snel wisselen: alleen de laatste aanroep tekent, anders wint de traagste protocoltekst.
    const teken = async () => {
      const mijn = ++beurt;
      const i = kiesSessie(sessies, params.sessie);
      sessie = null;
      if (!sessies[i]) {
        main.innerHTML = `<div class="lb">${labKop("Analyse", m)}${geenSessiesLb("per sessie hoe je je resultaten uitwerkt")}</div>`;
        return;
      }
      const exps = experimentenVan(sessies[i]);
      const prot = protocolVan(lab, i);
      // De protocoltekst maakt de herkenning een stuk scherper (een gelfoto staat zelden in de
      // titel van een experiment), maar is niet nodig om iets te kunnen laten zien.
      const tekst = sessieTekst(sessies[i], prot ? await laadTekst(prot.bestand) : "");
      if (signal.aborted || mijn !== beurt) return;
      sessie = sessies[i];
      const technieken = herkenTechnieken(bib.recepten, tekst);
      const vinkjes = labVinkjes()[m?.id] || {};
      const gedaan = sessieGedaan(sessie, vinkjes[sessieSleutel(sessie)] || {});
      const stand = labStand(lab, vinkjes);

      main.innerHTML = `<div class="lb">
        ${labKop("Analyse", m, sessie, i)}
        ${dossier({ route: "lab/analyse", mod: m, sessies, i, gedaan, herkomstHtml: herkomstLb(sessie) })}
        <div class="lb-work">
          <div>
            <section class="lb-box" aria-labelledby="lb-wu">
              <div class="lb-box-h"><h2 id="lb-wu">Wat je uitwerkt</h2>${technieken.length
                ? `<span class="lb-mute" style="font-size:.84rem">Herkende ${technieken.length === 1 ? "techniek" : "technieken"}: ${
                  technieken.map(t => `<span class="lb-tag">${esc(t.recept.naam)}</span>`).join(" ")}</span>` : ""}</div>
              ${exps.length ? `<div class="lb-tw"><table>
                <thead><tr><th scope="col">Nr</th><th scope="col">Experiment</th></tr></thead>
                <tbody>${exps.map((e, n) => `<tr><td class="lb-nr">${n + 1}</td><td>${esc(e.naam || "Zonder naam")}</td></tr>`).join("")}</tbody>
              </table></div>` : `<p class="lb-msg">Deze sessie noemt nog geen experimenten.</p>`}
              <p class="lb-note" style="border-top:1px solid var(--line-zacht)">${ICOON.info}<span>Hieronder staat per techniek hoe je die resultaten verwerkt. Het is uitleg
                die hier zelf bij geschreven is; wat je móet inleveren staat in de handleiding${
                sessie?.bron ? ` <code>${esc(sessie.bron)}</code>` : ""} en in de rubric.</span></p>
            </section>

            ${technieken.length ? technieken.map(techniekKaart).join("") : `<section class="lb-box">
              <p class="lb-msg">Voor deze sessie is geen techniek herkend in de experimentnamen en de
              protocoltekst. Het stappenplan hieronder geldt voor elke uitwerking.</p></section>`}

            <section class="lb-box" aria-labelledby="lb-eu">
              <div class="lb-box-h"><h2 id="lb-eu">${esc(bib.basis?.naam || "Elke uitwerking")}</h2><span class="lb-mute" style="font-size:.84rem">geldt voor alle sessies</span></div>
              <ul class="lb-ew">${(bib.basis?.stappen || []).map(s => `<li>${zonderP(s)}</li>`).join("")}</ul>
              ${formules(bib.basis?.formules)}
            </section>

            <section class="lb-box" aria-labelledby="lb-vh">
              <div class="lb-box-h"><h2 id="lb-vh">Voortgang</h2><span id="lb-pil">${gedaanPil(gedaan)}</span></div>
              <div class="lb-vg">
                <label class="lb-chk"><input type="checkbox" data-wijzig="klaar"${gedaan ? " checked" : ""}> Deze sessie heb ik uitgewerkt</label>
                <div class="lb-cnt"><span id="labstand" role="status">${standRegel(stand)}</span>
                  <div class="lb-bar" id="lb-bar" role="img" aria-label="${esc(standRegel(stand))}"><span style="width:${pct(stand)}%"></span></div></div>
              </div>
              <p class="lb-note" style="border-top:1px solid var(--line-zacht)">${ICOON.info}<span>Dit is alleen een markering voor je voortgang
                en staat in deze browser, niet in de synchronisatie.</span></p>
            </section>

            <nav class="lb-bot" aria-label="Verder met deze sessie">
              <a class="lb-btn lb-btn-s" href="${esc(link("lab/protocollen", { sessie: i }))}">Protocol van deze sessie</a>
              <a class="lb-btn lb-btn-s" href="${esc(link("lab/voorbereiding", { sessie: i }))}">Voorbereiding</a>
              <a class="lb-btn lb-btn-s" href="${esc(link("verslag"))}">Verslag van de module</a>
            </nav>
          </div>
          ${zijpaneel({ sessie, i, toets, links: [
            { href: link("lab/voorbereiding", { sessie: i }), icoon: ICOON.prep, tekst: "Voorbereiding van deze sessie" },
            { href: link("lab/protocollen", { sessie: i }), icoon: ICOON.doc, tekst: "Protocollen van deze sessie" }
          ] })}
        </div>
      </div>`;
    };

    acties(main, {
      sessie: el => { params = { ...params, sessie: el.value }; zetParams(params); teken(); },
      klaar: el => {
        if (!sessie) return;
        zetLabVinkje(m?.id, sessieSleutel(sessie), SESSIE_VINK, el.checked);
        const nu = labStand(lab, labVinkjes()[m?.id] || {});
        const regel = $("#labstand", main);
        if (regel) regel.textContent = standRegel(nu);
        const bar = $("#lb-bar", main);
        if (bar) { bar.setAttribute("aria-label", standRegel(nu)); bar.firstElementChild.style.width = `${pct(nu)}%`; }
        const pil = $("#lb-pil", main);
        if (pil) pil.innerHTML = gedaanPil(el.checked);
        // De pil in de dossierkop loopt mee.
        const kopPil = $(".lb-dos-b .lb-pill", main);
        if (kopPil) kopPil.outerHTML = gedaanPil(el.checked);
        say(el.checked ? "Uitgewerkt" : "Markering weg");
      }
    }, signal);

    zetUpdate(p => { params = p; teken(); });
    teken();
  }
};
