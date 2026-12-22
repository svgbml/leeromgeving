// Toetswijzer: per officiële toets wat je mag gebruiken, wat erin zit en hoe je de rekenvragen
// aanpakt. Data uit <module>.toetswijzer.json; een module zonder dat bestand toont niets.
// Elke toets is een inklapbaar blok; tabellen staan als rijen die op smalle schermen onder elkaar
// vallen (nooit zijwaarts scrollen).
import { esc, rich } from "../domain/text.js";
import { activiteitenVan, termijnTekst } from "../domain/deadlines.js";

const lijst = (tag, items) => items?.length ? `<${tag} class="tw-lijst">${items.map(x => `<li>${rich(x)}</li>`).join("")}</${tag}>` : "";

const tabel = t => !t?.rijen?.length ? "" : `<div class="tw-tabel" role="table">
  <div class="tw-rij tw-kop" role="row">${t.kolommen.map(k => `<span role="columnheader">${esc(k)}</span>`).join("")}</div>
  ${t.rijen.map(r => `<div class="tw-rij" role="row">${r.map((c, i) => `<span role="cell" data-kol="${esc(t.kolommen[i] || "")}">${rich(c)}</span>`).join("")}</div>`).join("")}
</div>`;

const formules = fs => !fs?.length ? "" : `<div class="tw-formules">${fs.map(f => `<div class="tw-formule">
  <h4>${esc(f.naam)}</h4>
  <p class="tw-f">${rich(f.formule)}</p>
  ${f.uitleg ? `<p>${rich(f.uitleg)}</p>` : ""}
  ${f.let_op ? `<p class="tw-letop"><b>Let op:</b> ${rich(f.let_op)}</p>` : ""}
</div>`).join("")}</div>`;

const functies = fs => tabel(fs?.length ? { kolommen: ["Nederlandse Excel", "Engelse Excel", "Wat het doet"], rijen: fs.map(([nl, en, wat]) => [`<b>${nl}</b>`, en, wat]) } : null);

const blok = b => `<section class="tw-blok">
  <h3>${esc(b.kop)}</h3>
  ${b.tekst ? `<p>${rich(b.tekst)}</p>` : ""}
  ${lijst("ul", b.punten)}${lijst("ol", b.genummerd)}
  ${tabel(b.tabel)}${formules(b.formules)}${functies(b.functies)}
  ${b.voorbeeld ? `<p class="tw-vb">${rich(b.voorbeeld)}</p>` : ""}
</section>`;

/** De HTML van de toetswijzer, of "" als er geen is. `deadlines` vult per toets de datum in. */
export function toetswijzerHtml(wijzer, deadlines) {
  const toetsen = Array.isArray(wijzer?.toetsen) ? wijzer.toetsen : [];
  if (!toetsen.length) return "";
  const act = activiteitenVan(deadlines);
  return `<section id="toetswijzer" class="tt-box tw" aria-labelledby="tw-h">
    <div class="tt-box-h"><h2 id="tw-h">Toetswijzer</h2><span class="tt-sub">uit de aankondigingen en bestanden op Brightspace</span></div>
    ${toetsen.map((t, i) => {
      const a = act.find(x => x.toets === t.deadline_toets);
      return `<details class="tw-toets"${i === 0 ? " open" : ""}>
        <summary><svg class="tt-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>
          <span class="tw-titel">${esc(t.titel)}</span>${a ? `<span class="tt-tag">${esc(termijnTekst(a))}</span>` : ""}</summary>
        ${t.kort ? `<p class="tw-kort">${rich(t.kort)}</p>` : ""}
        ${(t.blokken || []).map(blok).join("")}
      </details>`;
    }).join("")}
    ${wijzer._bron ? `<p class="tt-uitleg tt-uitleg-v">Bron: ${esc(wijzer._bron)} Brightspace en Remindo blijven leidend.</p>` : ""}
  </section>`;
}
