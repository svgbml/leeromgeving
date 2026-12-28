// Trainers › Pipetteerspel (#172): zoek de fout in een getekende plaat.
import { esc, seeded } from "../domain/text.js";
import { pool, fouten, maakPlaat, htmlPlaat, PIPETTEN, GROEPEN } from "../domain/trainers/pipet.js";
import { $ } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Pipetteerspel", "Zoek de fout in de plaat, lees de pipet af en kies de juiste techniek. Alle platen zijn verzonnen.")}
      <p class="tr-mute">Je ziet elk putje van opzij: de hoogte is het volume, de kleur is de concentratie.</p>
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Naslag</h2>
        <details class="tr-meer" id="tr-platen"><summary>Alle ${fouten.length} fouten met plaat</summary><ul class="tr-beelden"></ul></details>
        <details class="tr-meer"><summary>Bereik en venster per pipet</summary><dl class="tr-dl">${PIPETTEN.map(p => `<div><dt>${p.naam}</dt><dd>${String(p.min).replace(".", ",")} tot ${p.max} µL. Het venster toont van boven naar beneden ${{ 10: "tientallen, eenheden en tienden", 1: "honderdtallen, tientallen en eenheden", .1: "duizendtallen, honderdtallen en tientallen" }[p.deel]}.</dd></div>`).join("")}</dl></details>
      </section>
      ${trBronnen([`Randeffect: Lundholt, B. K., Scudder, K. M., Pagliaro, L. (2003). A simple technique for reducing edge effect in cell-based assays. <i>Journal of Biomolecular Screening</i>, 8. <a href="https://doi.org/10.1177/1087057103256465" target="_blank" rel="noopener">doi.org/10.1177/1087057103256465</a>`,
        "Controle van pipetten: ISO 8655, <i>Piston-operated volumetric apparatus</i>.",
        "De platen en de fouten zijn voor deze app bedacht. Venster en bereik kunnen per merk verschillen; kijk in de handleiding van je eigen pipet."])}
    </div>`;
    const d = $("#tr-platen", main);
    d.addEventListener("toggle", () => {
      const ul = $("ul", d);
      if (!d.open || ul.firstChild) return;
      ul.innerHTML = fouten.map((x, i) => `<li>${htmlPlaat(maakPlaat(x.id, seeded(i * 97 + 5)).putjes, { titel: `Plaat bij: ${x.naam}` })}<h3>${esc(x.naam)}</h3><p>${esc(x.zie)}.</p><p><b>Oorzaak:</b> ${esc(x.oorzaak)}.</p><p><b>Voorkomen:</b> ${esc(x.voorkom)}.</p></li>`).join("");
    }, { signal });
    oefenblok($("#tr-vak", main), { id: "pipet", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Soort vraag", opties: [["", "Alles door elkaar"], ...GROEPEN], past: (p, w) => !w || p.groep === w }] });
  }
};
