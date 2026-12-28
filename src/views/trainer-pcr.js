// Trainers › PCR-fouten (#171): lees een verzonnen gel, vind de oorzaak en kies de volgende stap.
import { esc } from "../domain/text.js";
import { pool, gevallen, maakGel, BANEN, GROEPEN } from "../domain/trainers/pcr.js";
import { seeded } from "../domain/text.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

const link = (doi, t) => `${t} <a href="https://doi.org/${doi}" target="_blank" rel="noopener">doi.org/${doi}</a>`;
export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("PCR-fouten", "Lees de gel, vind de oorzaak en kies de volgende stap. Alle gels zijn verzonnen en elke keer anders.")}
      <p class="tr-mute">${esc(BANEN)}</p>
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Naslag</h2>
        <details class="tr-meer" id="tr-gels"><summary>Alle ${gevallen.length} gevallen met gel</summary><ul class="tr-beelden"></ul></details>
        <details class="tr-meer"><summary>Zo lees je een gel</summary><ol class="tr-stappen">
          <li><b>De ladder.</b> Is die er niet, dan ligt het aan de gel, de stroom of de kleuring.</li>
          <li><b>De positieve controle.</b> Is die leeg, dan is de PCR mislukt en zeggen lege monsters niets.</li>
          <li><b>De negatieve controle.</b> Heeft die een band op de hoogte van het product, dan is er besmetting.</li>
          <li><b>De monsters.</b> Kijk naar de hoogte, het aantal banden, de scherpte en de sterkte.</li></ol></details>
      </section>
      ${trBronnen([link("10.3791/3998", "PCR en foutzoeken: Lorenz, T. C. (2012). Polymerase chain reaction: basic protocol plus troubleshooting and optimization strategies. <i>JoVE</i>."),
        link("10.3791/3923", "Agarosegel: Lee, P. Y., e.a. (2012). Agarose gel electrophoresis for the separation of DNA fragments. <i>JoVE</i>."),
        link("10.1520/JFS2003043", "Afgebroken DNA: Butler, J. M., Shen, Y., McCord, B. R. (2003). The development of reduced size STR amplicons as tools for analysis of degraded DNA. <i>Journal of Forensic Sciences</i>, 48."),
        "De gels zijn voor deze app getekend. In het lab kan één beeld meer oorzaken hebben; de extra informatie bij de vraag wijst er hier één aan."])}
    </div>`;
    const d = $("#tr-gels", main);
    d.addEventListener("toggle", () => {
      const ul = $("ul", d);
      if (!d.open || ul.firstChild) return;
      ul.innerHTML = gevallen.map((g, i) => { const x = maakGel(g.id, seeded(i * 97 + 5), esc(`Gel bij: ${g.naam}`)); return `<li>${x.svg}<h3>${esc(g.naam)}</h3><p>Verwacht: ${esc(x.verwacht)}. ${esc(g.zie)}.</p><p><b>Oorzaak:</b> ${esc(g.oorzaak)}.</p><p><b>Volgende stap:</b> ${esc(g.actie)}.</p></li>`; }).join("");
    }, { signal });
    oefenblok($("#tr-vak", main), { id: "pcr", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Soort vraag", opties: [["", "Alles door elkaar"], ...GROEPEN], past: (p, w) => !w || p.groep === w }] });
  }
};
