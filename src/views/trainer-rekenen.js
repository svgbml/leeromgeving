// Trainers › Rekenen (#95): eindeloos nieuwe labopgaven met de uitwerking in stappen.
import { esc } from "../domain/text.js";
import { pool, opgavesoorten, GROEPEN } from "../domain/trainers/rekentrainer.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Labrekenen", `${opgavesoorten.length} soorten opgaven, elke keer met andere getallen. Alle getallen zijn verzonnen.`)}
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Formules</h2>
        <p class="tr-mute">Afronden mag: een antwoord binnen 2% telt meestal als goed. Machten van tien schrijf je als 1,5e6 of 1,5 × 10^6.</p>
        ${GROEPEN.map(([g, t]) => `<details class="tr-meer"><summary>${esc(t)}</summary><dl class="tr-dl">${opgavesoorten.filter(s => s.groep === g).map(s => `<div><dt>${esc(s.titel)}</dt><dd class="tr-formule">${s.formule}</dd></div>`).join("")}</dl></details>`).join("")}
      </section>
      ${trBronnen([`Molecuulmassa's: <a href="https://pubchem.ncbi.nlm.nih.gov/" target="_blank" rel="noopener">PubChem</a>. De 650 g/mol per basenpaar en 6,022·10²³ per mol zijn de gebruikelijke rekenwaarden.`,
        `A260-factoren (50, 40 en 33 µg/mL) en de 2+4-regel: Green, M. R., &amp; Sambrook, J. <i>Molecular Cloning: A Laboratory Manual</i>.`,
        `2^−ΔΔCt: Livak, K. J., &amp; Schmittgen, T. D. (2001). <i>Methods, 25</i>(4), 402–408. <a href="https://doi.org/10.1006/meth.2001.1262" target="_blank" rel="noopener">doi.org/10.1006/meth.2001.1262</a>`])}
    </div>`;
    oefenblok($("#tr-vak", main), { id: "rekenen", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Soort opgave", opties: [["", "Alles door elkaar"], ...GROEPEN.map(([g, t]) => [g, t]), ...opgavesoorten.map(s => [s.id, `· ${s.titel}`])], past: (p, w) => !w || p.groep === w || p.key === w }] });
  }
};
