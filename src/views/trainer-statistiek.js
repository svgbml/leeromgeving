// Trainers › Statistiek (#97): keuzehulp voor een toets, en oefenen met verzonnen data.
import { esc } from "../domain/text.js";
import { BOOM, TOETSEN, pool, tabelCsv } from "../domain/trainers/statistiek.js";
import { $, acties, download } from "../core/dom.js";
import { zetParams } from "../core/router.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";

const kaart = (T, kop = "h3") => `<${kop}>${esc(T.naam)}</${kop}><p>${esc(T.wat)}</p><dl class="tr-dl"><div><dt>H₀</dt><dd>${esc(T.h0)}</dd></div><div><dt>Voorwaarden</dt><dd>${esc(T.vw)}</dd></div><div><dt>Excel</dt><dd class="tr-formule">${esc(T.excel)}</dd></div><div><dt>R</dt><dd class="tr-formule">${esc(T.r)}</dd></div></dl>`;

export default {
  mount({ main, params, signal }) {
    // Het pad door de boom staat in de adresbalk (?pad=0-1-0), zodat terug en delen werken.
    let pad = (params.pad || "").split("-").filter(x => /^\d$/.test(x)).map(Number), huidig = null;
    main.innerHTML = `<div class="tr">${trKop("Statistiek", "Kies de toets bij je data en oefen met verzonnen metingen.")}
      <section class="tr-box" aria-labelledby="tr-k"><h2 id="tr-k">Welke toets?</h2><div id="tr-boom"></div></section>
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Alle toetsen</h2>${Object.values(TOETSEN).map(t => `<details class="tr-meer"><summary>${esc(t.naam)}</summary><div class="tr-toets">${kaart(t, "h3").replace(/^<h3>.*?<\/h3>/, "")}</div></details>`).join("")}</section>
      ${trBronnen([`Keuze van de toets: McDonald, J. H. (2014). <i>Handbook of Biological Statistics</i> (3e druk). <a href="https://www.biostathandbook.com/" target="_blank" rel="noopener">biostathandbook.com</a>`,
        `Betekenis van de p-waarde: Wasserstein, R. L., &amp; Lazar, N. A. (2016). <i>The American Statistician, 70</i>(2), 129–133. <a href="https://doi.org/10.1080/00031305.2016.1154108" target="_blank" rel="noopener">doi.org/10.1080/00031305.2016.1154108</a>`,
        `De berekeningen in deze app zijn vergeleken met <a href="https://scipy.org/" target="_blank" rel="noopener">SciPy</a>.`])}
    </div>`;
    const boom = $("#tr-boom", main);
    function teken(focus) {
      let k = "start", stappen = [], i = 0;
      for (; i < pad.length && BOOM[k]?.a[pad[i]]; i++) { stappen.push([BOOM[k].v, BOOM[k].a[pad[i]][0], i]); k = BOOM[k].a[pad[i]][1]; }
      pad = pad.slice(0, i);
      const T = k[0] === "=" ? TOETSEN[k.slice(1)] : null, n = BOOM[k];
      boom.innerHTML = `${stappen.length ? `<ol class="tr-pad">${stappen.map(([v, a, j]) => `<li><span>${esc(v)}</span><button type="button" class="tr-link" data-actie="terug" data-i="${j}" aria-label="Wijzig: ${esc(a)}">${esc(a)}</button></li>`).join("")}</ol>` : ""}
        ${T ? `<div class="tr-uitkomst" tabindex="-1">${kaart(T)}</div>` : `<h3 class="tr-vraag" tabindex="-1">${esc(n.v)}</h3>${n.hulp ? `<p class="tr-mute">${esc(n.hulp)}</p>` : ""}<div class="tr-opts">${n.a.map(([t], j) => `<button type="button" class="tr-opt" data-actie="kies" data-i="${j}"><span class="tr-optt">${esc(t)}</span></button>`).join("")}</div>`}
        ${stappen.length ? `<button type="button" class="tr-btn" data-actie="opnieuw">Begin opnieuw</button>` : ""}`;
      if (focus) { zetParams({ ...params, pad: pad.join("-") }); $(".tr-uitkomst,.tr-vraag", boom).focus({ preventScroll: true }); }
    }
    acties(boom, { kies: el => { pad.push(+el.dataset.i); teken(true); }, terug: el => { pad = pad.slice(0, +el.dataset.i); teken(true); }, opnieuw: () => { pad = []; teken(true); } }, signal);
    teken(false);
    oefenblok($("#tr-vak", main), { id: "statistiek", pool: pool(), params, signal,
      filters: [{ naam: "soort", label: "Soort vraag", opties: [["", "Alles door elkaar"], ["kies", "Welke toets past?"], ["conclusie", "Wat concludeer je?"], ["h0", "Nulhypothese"]], past: (p, w) => !w || p.soort === w }],
      extra: { params: () => ({ pad: pad.join("-") }), acties: { csv: () => download("oefendata.csv", `\ufeff${tabelCsv(huidig.tabel)}`, "text/csv") } },
      naTekenen: (op, v, na) => { huidig = v; if (v.tabel && !na) $(".tr-beeld", op).insertAdjacentHTML("beforeend", `<button type="button" class="tr-link" data-actie="csv">Download deze data (csv voor Excel)</button>`); } });
  }
};
