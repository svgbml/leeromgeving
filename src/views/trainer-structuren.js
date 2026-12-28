// Trainers › Structuren (#94): aminozuren, functionele groepen en andere bouwstenen herkennen.
import { esc } from "../domain/text.js";
import { pool, SOORTEN, aminozuren, structuren, groepen, KLASSEN, TWIJFEL } from "../domain/trainers/moleculen.js";
import { svgMolecuul } from "../domain/trainers/molecuul.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

const g = x => String(x.toFixed(2)).replace(".", ",");
const kaart = (s, onder) => `<li class="tr-mol">${svgMolecuul(s.t, { titel: s.nl, merk: s.klasse ? s.t.r : null, rand: true, smal: true, schaal: s.t.a.length > 22 ? 36 : 30 })}<div><h4>${esc(s.nl)}</h4><p>${onder}</p></div></li>`;
const azKaart = a => kaart(a, `<b class="tr-code">${a.drie} · ${a.een}</b> ${g(a.massa)} g/mol${a.pka !== null ? ` · pKa zijketen ${g(a.pka)}` : ""}<br>${esc(a.kenmerk)}${TWIJFEL[a.id] ? ` ${esc(TWIJFEL[a.id])}` : ""}`);
const GROEP = { base: "Basen", nucleotide: "Nucleotiden", suiker: "Suikers", vet: "Vetten" };

export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Structuren", "Aminozuren, functionele groepen en bouwstenen van DNA, suikers en vetten.")}
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Naslag</h2>
        <p class="tr-mute">De aminozuren staan bij pH 7,4 getekend: NH₃⁺ en COO⁻ geladen. De zijketen is gekleurd. De massa is die van het neutrale molecuul.</p>
        ${Object.entries(KLASSEN).map(([k, t]) => `<details class="tr-meer"><summary>${esc(t)}</summary><ul class="tr-mols">${aminozuren.filter(a => a.klasse === k).map(azKaart).join("")}</ul></details>`).join("")}
        <details class="tr-meer"><summary>Functionele groepen</summary><ul class="tr-mols">${groepen.map(x => `<li class="tr-mol">${svgMolecuul(x.vb[0], { titel: x.nl, merk: x.vb[0].r, smal: true })}<div><h4>${esc(x.nl)}</h4><p>${esc(x.uitleg)}</p></div></li>`).join("")}</ul></details>
        ${Object.entries(GROEP).map(([k, t]) => `<details class="tr-meer"><summary>${t}</summary><ul class="tr-mols">${structuren.filter(s => s.groep === k).map(s => kaart(s, `${esc(s.formule)} · ${g(s.massa)} g/mol<br>${esc(s.uitleg)}`)).join("")}</ul></details>`).join("")}
      </section>
      ${trBronnen([`Structuren gecontroleerd tegen <a href="https://www.ebi.ac.uk/chebi/" target="_blank" rel="noopener">ChEBI</a> (EMBL-EBI) en getekend met <a href="https://www.rdkit.org/" target="_blank" rel="noopener">RDKit</a>.`,
        `pKa-waarden van de zijketens: Nelson, D. L., &amp; Cox, M. M. <i>Lehninger Principles of Biochemistry</i>, tabel 3-1. In een eiwit kan de pKa verschuiven door de omgeving.`])}
    </div>`;
    oefenblok($("#tr-vak", main), { id: "structuren", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Soort vraag", opties: [["", "Alles door elkaar"], ["az", "Alle aminozuurvragen"], ...SOORTEN.map(s => [s.id, s.t])], past: (p, w) => !w || (w === "az" ? !["groep", "overig"].includes(p.soort) : p.soort === w) }] });
  }
};
