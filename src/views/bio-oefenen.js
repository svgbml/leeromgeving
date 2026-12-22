// Bio-informatica › Oefenen: zelf gemaakte oefeningen bij les 11 t/m 14, allemaal optioneel.
// Rekenen (E-value, identiteit, productlengte …), een HGVS-trainer en bomen lezen. Elke opgave is
// per poging anders; er wordt niets bewaard. Daarnaast knoppen naar de flashcards en oefentoets
// van deze lessen, die onder Theorie staan.
import { esc } from "../domain/text.js";
import { bioSjablonen, goedGerekend, fmt } from "../domain/rekenen.js";
import { maakOpgave, kijkNa } from "../domain/hgvs.js";
import { maakBoomvraag, svgBoom } from "../domain/boom.js";
import { vleugelBijModule } from "../domain/vleugels.js";
import { app } from "../core/store.js";
import { $, say } from "../core/dom.js";
import { link } from "../core/router.js";
import { moduleData, lesNaam, kop, tagPil } from "../ui/bio.js";

const rng = Math.random;
const codons = (seq, nummers) => (seq.match(/.{1,3}/g) || []).map((c, i) =>
  `<span class="bi-cod">${nummers ? `<small>${i * 3 + 1}</small>` : ""}${esc(c)}</span>`).join("");

export default {
  async mount({ main, params, signal }) {
    const m = app.mod;
    // Hoort het kopje niet bij deze module, dan stuurt app.js al door naar Vandaag.
    if (!vleugelBijModule("bio", m?.id)) return;
    const sjablonen = bioSjablonen();
    const stand = { rekenen: [0, 0], hgvs: [0, 0], bomen: [0, 0] };
    const telling = k => `${stand[k][0]} van ${stand[k][1]} goed`;

    main.innerHTML = `<div class="bi" data-toon="alles">
      ${kop("Oefenen", m, `Zelf gemaakte oefeningen bij de lessen 11 t/m 14. ${tagPil("zelf")} Alles hier is optioneel en niet van de opleiding; elke opgave is per poging anders.`)}
      <section class="bi-box" aria-labelledby="bi-o-k">
        <div class="bi-box-h"><h2 id="bi-o-k">Kaarten en oefentoets per les</h2>${tagPil("zelf")}</div>
        <div class="bi-box-b"><p class="bi-mute">De flashcards en oefentoetsen van deze lessen staan onder Theorie. De kaarten zijn gemaakt uit de slides, de toetsvragen zijn zelf geschreven.</p>
          <div class="bi-acts" id="bi-o-knoppen"><span class="bi-mute">Kaarten laden…</span></div></div>
      </section>

      <section class="bi-box" id="rekenen" aria-labelledby="bi-o-r">
        <div class="bi-box-h"><h2 id="bi-o-r">Rekenen</h2><span><span class="bi-mute" id="bi-r-stand"></span> ${tagPil("zelf")}</span></div>
        <div class="bi-box-b">
          <label class="bi-veld">Soort opgave
            <select id="bi-r-soort"><option value="">Alles door elkaar</option>${sjablonen.map(s => `<option value="${esc(s.id)}">Les ${s.les} · ${esc(s.titel)}</option>`).join("")}</select></label>
          <form id="bi-r-form" class="bi-oef" autocomplete="off">
            <p id="bi-r-vraag" class="bi-vraag"></p>
            <div class="bi-invoer"><label>Antwoord <input id="bi-r-in" inputmode="decimal" required></label><span id="bi-r-eenheid" class="bi-mute"></span>
              <button class="lb-btn lb-btn-s" type="submit">Nakijken</button><button class="lb-btn lb-btn-s lb-btn-q" type="button" id="bi-r-nieuw">Nieuwe opgave</button></div>
            <div id="bi-r-uit" class="bi-uit" role="status"></div>
          </form>
          <p class="bi-noot">Machten van tien mag je schrijven als 1,5e-12 of 1,5 × 10^-12.</p>
        </div>
      </section>

      <section class="bi-box" id="hgvs" aria-labelledby="bi-o-h">
        <div class="bi-box-h"><h2 id="bi-o-h">HGVS-trainer</h2><span><span class="bi-mute" id="bi-h-stand"></span> ${tagPil("zelf")}</span></div>
        <div class="bi-box-b">
          <label class="bi-veld">Soort variant
            <select id="bi-h-soort"><option value="">Willekeurig</option><option value="sub">Substitutie</option><option value="del">Deletie</option><option value="dup">Duplicatie</option><option value="ins">Insertie</option></select></label>
          <form id="bi-h-form" class="bi-oef" autocomplete="off">
            <p class="bi-vraag">Schrijf de variant in HGVS-notatie op cDNA-niveau. Positie c.1 is de A van het startcodon.</p>
            <div class="bi-seq"><span class="bi-seq-k">Referentie</span><span class="bi-seq-s" id="bi-h-ref"></span>
              <span class="bi-seq-k">Variant</span><span class="bi-seq-s" id="bi-h-var"></span></div>
            <div class="bi-invoer"><label>Notatie <input id="bi-h-in" placeholder="bijv. c.12A>G" spellcheck="false" required></label>
              <button class="lb-btn lb-btn-s" type="submit">Nakijken</button><button class="lb-btn lb-btn-s lb-btn-q" type="button" id="bi-h-nieuw">Nieuwe opgave</button></div>
            <div id="bi-h-uit" class="bi-uit" role="status"></div>
          </form>
          <p class="bi-noot">De regels staan in de <a href="${esc(link("bio/lessen", { les: 14 }))}">HGVS-spiekbrief bij les 14</a>.</p>
        </div>
      </section>

      <section class="bi-box" id="bomen" aria-labelledby="bi-o-b">
        <div class="bi-box-h"><h2 id="bi-o-b">Bomen lezen</h2><span><span class="bi-mute" id="bi-b-stand"></span> ${tagPil("zelf")}</span></div>
        <div class="bi-box-b">
          <label class="bi-veld">Soort vraag
            <select id="bi-b-soort"><option value="">Door elkaar</option><option value="zus">Zustergroep</option><option value="clade">Clade of niet</option><option value="topo">Zelfde topologie</option></select></label>
          <div class="bi-oef">
            <p id="bi-b-vraag" class="bi-vraag"></p>
            <div id="bi-b-bomen" class="bi-bomen"></div>
            <div id="bi-b-opties" class="bi-opties" role="group" aria-labelledby="bi-b-vraag"></div>
            <div id="bi-b-uit" class="bi-uit" role="status"></div>
            <button class="lb-btn lb-btn-s lb-btn-q" type="button" id="bi-b-nieuw">Nieuwe vraag</button>
          </div>
        </div>
      </section>
    </div>`;

    // ---------- rekenen ----------
    let rek = null;
    const nieuwReken = () => {
      const keuze = $("#bi-r-soort", main).value;
      const pool = keuze ? sjablonen.filter(s => s.id === keuze) : sjablonen;
      const tpl = pool[Math.floor(rng() * pool.length)];
      rek = { tpl, ...tpl.maak(rng), klaar: false };
      $("#bi-r-vraag", main).innerHTML = `<span class="bi-mute">Les ${tpl.les} · ${esc(tpl.titel)}</span><br>${rek.vraag}`;
      $("#bi-r-eenheid", main).textContent = rek.eenheid || "";
      $("#bi-r-in", main).value = ""; $("#bi-r-uit", main).innerHTML = "";
      $("#bi-r-stand", main).textContent = telling("rekenen");
    };
    $("#bi-r-form", main).addEventListener("submit", e => {
      e.preventDefault();
      const goed = goedGerekend($("#bi-r-in", main).value, rek.antwoord, rek.marge, rek.eenheid);
      if (!rek.klaar) { stand.rekenen[1]++; if (goed) stand.rekenen[0]++; rek.klaar = true; }
      $("#bi-r-uit", main).innerHTML = `<p class="${goed ? "bi-goed" : "bi-fout"}"><b>${goed ? "Goed." : "Niet goed."}</b> Het antwoord is ${esc(fmt(rek.antwoord, 3))} ${esc(rek.eenheid || "")}.</p><p>${esc(rek.uitwerking)}</p>`;
      $("#bi-r-stand", main).textContent = telling("rekenen");
      say(goed ? "Goed" : "Niet goed");
    }, { signal });
    $("#bi-r-nieuw", main).addEventListener("click", nieuwReken, { signal });
    $("#bi-r-soort", main).addEventListener("change", nieuwReken, { signal });

    // ---------- HGVS ----------
    let hg = null;
    const nieuwHgvs = () => {
      hg = { ...maakOpgave(rng, $("#bi-h-soort", main).value), klaar: false };
      $("#bi-h-ref", main).innerHTML = codons(hg.seq, true);
      $("#bi-h-var", main).innerHTML = codons(hg.varSeq, false);
      $("#bi-h-in", main).value = ""; $("#bi-h-uit", main).innerHTML = "";
      $("#bi-h-stand", main).textContent = telling("hgvs");
    };
    $("#bi-h-form", main).addEventListener("submit", e => {
      e.preventDefault();
      const r = kijkNa($("#bi-h-in", main).value, hg);
      if (!hg.klaar) { stand.hgvs[1]++; if (r.goed) stand.hgvs[0]++; hg.klaar = true; }
      $("#bi-h-uit", main).innerHTML = `<p class="${r.goed ? "bi-goed" : "bi-fout"}"><b>${r.goed ? "Goed." : "Niet goed."}</b> ${r.goed ? "" : `Het antwoord is <code>${esc(hg.antwoord)}</code>.`}${r.tip ? ` ${esc(r.tip)}` : ""}</p><p>${esc(hg.uitleg)}</p>`;
      $("#bi-h-stand", main).textContent = telling("hgvs");
      say(r.goed ? "Goed" : "Niet goed");
    }, { signal });
    $("#bi-h-nieuw", main).addEventListener("click", nieuwHgvs, { signal });
    $("#bi-h-soort", main).addEventListener("change", nieuwHgvs, { signal });

    // ---------- bomen ----------
    let bv = null;
    const nieuwBoom = () => {
      bv = { ...maakBoomvraag(rng, $("#bi-b-soort", main).value), klaar: false };
      $("#bi-b-vraag", main).innerHTML = bv.vraag;
      $("#bi-b-bomen", main).innerHTML = bv.bomen.map((b, i) => `<figure>${svgBoom(b, { titel: bv.bomen.length > 1 ? `Boom ${i + 1}` : "Boom" })}${bv.bomen.length > 1 ? `<figcaption>Boom ${i + 1}</figcaption>` : ""}</figure>`).join("");
      $("#bi-b-opties", main).innerHTML = bv.opties.map((o, i) => `<button type="button" class="lb-btn lb-btn-s bi-optie" data-optie="${i}">${esc(o)}</button>`).join("");
      $("#bi-b-uit", main).innerHTML = "";
      $("#bi-b-stand", main).textContent = telling("bomen");
    };
    $("#bi-b-opties", main).addEventListener("click", e => {
      const b = e.target.closest("[data-optie]");
      if (!b || bv.klaar) return;
      const goed = Number(b.dataset.optie) === bv.correct;
      bv.klaar = true; stand.bomen[1]++; if (goed) stand.bomen[0]++;
      main.querySelectorAll(".bi-optie").forEach(x => { x.disabled = true; if (Number(x.dataset.optie) === bv.correct) x.classList.add("bi-optie-goed"); });
      if (!goed) b.classList.add("bi-optie-fout");
      $("#bi-b-uit", main).innerHTML = `<p class="${goed ? "bi-goed" : "bi-fout"}"><b>${goed ? "Goed." : "Niet goed."}</b> ${esc(bv.uitleg)}</p>`;
      $("#bi-b-stand", main).textContent = telling("bomen");
      say(goed ? "Goed" : "Niet goed");
    }, { signal });
    $("#bi-b-nieuw", main).addEventListener("click", nieuwBoom, { signal });
    $("#bi-b-soort", main).addEventListener("change", nieuwBoom, { signal });

    nieuwReken(); nieuwHgvs(); nieuwBoom();
    if (params.oef) requestAnimationFrame(() => document.getElementById(params.oef)?.scrollIntoView({ block: "start" }));

    // Knoppen naar flashcards en oefentoets van les 11 t/m 14.
    moduleData(signal).then(data => {
      if (signal.aborted) return;
      const vak = $("#bi-o-knoppen", main);
      const knoppen = [11, 12, 13, 14].map(nr => ({ nr, naam: lesNaam(data, nr) })).filter(x => x.naam);
      vak.innerHTML = knoppen.length ? knoppen.map(x => `<span class="bi-lesknoppen"><b>Les ${x.nr}</b>
        <a class="lb-btn lb-btn-s" href="${esc(link("flashcards", { les: x.naam, modus: "les" }))}">Flashcards</a>
        <a class="lb-btn lb-btn-s" href="${esc(link("toets", { les: x.naam }))}">Oefentoets</a></span>`).join("")
        : `<span class="bi-mute">De kaarten van deze lessen konden niet geladen worden.</span>`;
    });
  }
};
