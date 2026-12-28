// Trainers › Engels en Nederlands (#98): labtermen, verslagzinnen en valse vrienden.
import { esc } from "../domain/text.js";
import { pool, termen, THEMA } from "../domain/trainers/termen.js";
import { $, acties, toast } from "../core/dom.js";
import { oefenblok, trKop, trBronnen } from "../ui/trainer.js";
import { kanSpreken, lees, stil, laadStemmen } from "../ui/spreker.js";

export default {
  mount({ main, params, signal }) {
    main.innerHTML = `<div class="tr">${trKop("Engels en Nederlands", `${termen.length} labtermen en verslagzinnen, beide kanten op.`)}
      <div id="tr-vak"></div>
      <section class="tr-box" aria-labelledby="tr-n"><h2 id="tr-n">Woordenlijst</h2>
        <label class="tr-zoek">Zoek een term<input type="search" data-invoer="zoek" autocomplete="off"></label>
        <p class="tr-mute" id="tr-aantal" role="status"></p>
        <div id="tr-lijst">${THEMA.map(([t, n]) => `<details class="tr-meer"><summary>${esc(n)}</summary><dl class="tr-dl tr-woorden">${termen.filter(x => x.thema === t).map(x => `<div data-z="${esc([...x.nl, ...x.en].join(" ").toLowerCase())}"><dt>${esc(x.nl.join(" / "))}</dt><dd><button type="button" class="tr-link" data-actie="spreek" data-t="${esc(x.en[0])}" aria-label="Luister: ${esc(x.en[0])}"><span lang="en">${esc(x.en[0])}</span></button>${x.uitleg ? `<span class="tr-mute">${esc(x.uitleg)}</span>` : ""}</dd></div>`).join("")}</dl></details>`).join("")}</div>
      </section>
      ${trBronnen([`De lijst is voor deze app samengesteld. Twijfel je over een term, kijk dan in <a href="https://iate.europa.eu/" target="_blank" rel="noopener">IATE</a>, de termenbank van de EU.`,
        `Juistheid en precisie: ISO 5725-1, <i>Accuracy (trueness and precision) of measurement methods and results</i>.`,
        `De uitspraak komt van de stem van je eigen apparaat.`])}
    </div>`;
    if (kanSpreken()) laadStemmen();
    const spreek = el => {
      if (!kanSpreken()) return toast("Deze browser kan geen tekst voorlezen.");
      stil(); lees(el.dataset.t, { taal: "en-GB", tempo: 0.9, signal });
    };
    signal.addEventListener("abort", stil);
    acties(main, { spreek, zoek: el => {
      const z = el.value.trim().toLowerCase(); let n = 0;
      for (const d of main.querySelectorAll("#tr-lijst details")) {
        let hier = 0;
        for (const r of d.querySelectorAll("[data-z]")) { r.hidden = !!z && !r.dataset.z.includes(z); if (!r.hidden) hier++; }
        d.hidden = !hier; d.open = !!z && hier > 0; n += hier;
      }
      $("#tr-aantal", main).textContent = z ? `${n} ${n === 1 ? "term" : "termen"} gevonden` : "";
    } }, signal);
    oefenblok($("#tr-vak", main), { id: "termen", pool: pool(), params, signal,
      filters: [{ naam: "thema", label: "Onderwerp", opties: [["", "Alles door elkaar"], ...THEMA], past: (p, w) => !w || p.thema === w },
        { naam: "vorm", label: "Antwoorden", opties: [["", "Kiezen en typen"], ["kies", "Kiezen"], ["typ", "Typen"]], past: (p, w) => !w || p.vorm === w },
        { naam: "naar", label: "Richting", opties: [["", "Beide kanten op"], ["en", "Naar het Engels"], ["nl", "Naar het Nederlands"]], past: (p, w) => !w || p.richting === w }] });
  }
};
