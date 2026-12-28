// Trainers › Immunologie (#174): cellen, cytokinen, antistoffen en testen.
import { esc } from "../domain/text.js";
import { pool, cellen, cytokinen, antistoffen, testen, svgElisa, GROEPEN } from "../domain/trainers/immunologie.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

const lijst = rijen => `<dl class="tr-dl">${rijen.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>`;
const meer = (t, inh) => `<details class="tr-meer"><summary>${t}</summary>${inh}</details>`;
export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Immunologie", `${cellen.length} cellen, ${cytokinen.length} cytokinen, ${antistoffen.length} antistofklassen en ${testen.length} testen. Alle uitslagen zijn verzonnen.`)}
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Naslag</h2>
        ${meer("Cellen van de aangeboren afweer", lijst(cellen.filter(c => c.deel === "aangeboren").map(c => [c.naam, `${c.doet}. Kenmerk: ${c.merk}.`])))}
        ${meer("Cellen van de verworven afweer", lijst(cellen.filter(c => c.deel === "verworven").map(c => [c.naam, `${c.doet}. Kenmerk: ${c.merk}.`])))}
        ${meer("Cytokinen", `<p class="tr-mute">Veel cytokinen hebben meer bronnen en effecten. Hier staan de bekendste.</p>${lijst(cytokinen.map(c => [c.naam, `${c.effect}. Bron: ${c.bron}.`]))}`)}
        ${meer("Antistoffen", lijst(antistoffen.map(a => [a.id, `${a.kenmerk}. Vorm: ${a.vorm}.`])))}
        ${meer("Testen", `<ul class="tr-beelden">${testen.slice(0, 4).map(t => `<li>${svgElisa(t.id, esc(t.naam))}<h3>${esc(t.naam)}</h3><p>${esc(t.principe)}.</p><p>${esc(t.waarvoor)}.</p></li>`).join("")}</ul>${lijst(testen.slice(4).map(t => [t.naam, `${t.principe}. Voor: ${t.waarvoor}.`]))}`)}
      </section>
      ${trBronnen([`Cellen, cytokinen en antistoffen: Parker, N., e.a. <i>Microbiology</i>, OpenStax, hoofdstuk 17 en 18. <a href="https://openstax.org/details/books/microbiology" target="_blank" rel="noopener">openstax.org</a>`,
        `Testen met antistoffen: hetzelfde boek, hoofdstuk 20.`,
        `T-celtypen en transcriptiefactoren: Murphy, K., Weaver, C. <i>Janeway's Immunobiology</i>, 9e druk, Garland Science.`,
        `ELISA: Engvall, E., Perlmann, P. (1971). Enzyme-linked immunosorbent assay (ELISA). <i>Immunochemistry</i>, 8. <a href="https://doi.org/10.1016/0019-2791(71)90454-X" target="_blank" rel="noopener">doi.org/10.1016/0019-2791(71)90454-X</a>`,
        `De tekeningen zijn voor deze app gemaakt en schematisch.`])}
    </div>`;
    oefenblok($("#tr-vak", main), { id: "immunologie", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Onderwerp", opties: [["", "Alles door elkaar"], ...GROEPEN], past: (p, w) => !w || p.groep === w }] });
  }
};
