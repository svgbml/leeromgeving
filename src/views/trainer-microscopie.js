// Trainers › Microscopie (#96): weefsels, cellen, bacteriën en kleuringen herkennen.
import { esc } from "../domain/text.js";
import { pool, beelden, fotos, kleuringen, GROEPEN } from "../domain/trainers/microscopie.js";
import { svgPreparaat } from "../domain/trainers/preparaten.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

// Vaste willekeur voor de naslag, zodat die er elke keer hetzelfde uitziet.
const vast = z => () => { z = (z * 1664525 + 1013904223) % 4294967296; return z / 4294967296; };

export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Microscopie", "Herken weefsels, cellen, bacteriën en kleuringen. De tekeningen zijn schematisch en elke keer anders; daarnaast zijn er echte foto's.")}
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Naslag</h2>
        ${GROEPEN.filter(([g]) => beelden.some(b => b.groep === g)).map(([g, t]) => `<details class="tr-meer" data-groep="${g}"><summary>${esc(t)}</summary><ul class="tr-beelden"></ul></details>`).join("")}
        <details class="tr-meer"><summary>Kleuringen</summary><dl class="tr-dl">${kleuringen.map(k => `<div><dt>${esc(k.naam)}</dt><dd>${esc(k.ziet)}. ${esc(k.voor)}. ${esc(k.hoe)}</dd></div>`).join("")}</dl></details>
      </section>
      ${trBronnen([`Kenmerken van weefsels en bloedcellen: Betts, J. G., e.a. <i>Anatomy and Physiology 2e</i>, OpenStax. <a href="https://openstax.org/details/books/anatomy-and-physiology-2e" target="_blank" rel="noopener">openstax.org</a>`,
        `Bacteriën en kleuringen: Parker, N., e.a. <i>Microbiology</i>, OpenStax. <a href="https://openstax.org/details/books/microbiology" target="_blank" rel="noopener">openstax.org</a>`,
        `Tekeningen: voor deze app gemaakt. Een echt preparaat ziet er rommeliger uit.`,
        `Foto's: Wikimedia Commons. ${fotos.map(p => `${esc(p.goed)}: ${esc(p.credit)}`).join("; ")}.`])}
    </div>`;
    // Pas tekenen als je een groep openklapt: dat scheelt veel SVG.
    for (const d of main.querySelectorAll("details[data-groep]")) d.addEventListener("toggle", () => {
      const ul = $("ul", d);
      if (!d.open || ul.firstChild) return;
      ul.innerHTML = beelden.filter(b => b.groep === d.dataset.groep).map((b, i) => `<li>${svgPreparaat(b.id, vast(i * 7919 + 17), esc(b.naam))}<h3>${esc(b.naam)}</h3><p>${esc(b.kenmerk)}.${b.kleuring ? ` ${esc(b.kleuring)}.` : ""}</p></li>`).join("");
    }, { signal });
    oefenblok($("#tr-vak", main), { id: "microscopie", pool: pool(), params, signal,
      filters: [{ naam: "groep", label: "Onderwerp", opties: [["", "Alles door elkaar"], ...GROEPEN], past: (p, w) => !w || p.groep === w },
        { naam: "beeld", label: "Beeld", opties: [["", "Tekeningen en foto's"], ["foto", "Alleen foto's"], ["tekening", "Alleen tekeningen"]], past: (p, w) => !w || p.soort === w }] });
  }
};
