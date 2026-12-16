// Bio-informatica › Lessen: de lesstof van les 11 t/m 14, per les, zonder de opdrachten (die staan
// onder Opdrachten). Elk stuk heeft een tag: verplicht (uit de officiële les) of optioneel (zelf
// gemaakt). Bron: het verslag van de module, dat ook nog onder Theorie › Verslag staat.
import { esc } from "../domain/text.js";
import { telTags } from "../domain/bio.js";
import { slug } from "../domain/markdown.js";
import { vleugelBijModule } from "../domain/vleugels.js";
import { app } from "../core/store.js";
import { $ } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";
import { laadBio, moduleData, lesNaam, kop, filterBalk, zetFilter, sectieHtml, sectieId, foutmelding } from "../ui/bio.js";

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    // Hoort het kopje niet bij deze module, dan stuurt app.js al door naar Vandaag.
    if (!vleugelBijModule("bio", m?.id)) return;
    main.innerHTML = `<div class="bi">${kop("Lessen", m)}<p class="loading" role="status">Lessen laden…</p></div>`;
    let bio;
    try { bio = await laadBio(m); }
    catch { main.innerHTML = `<div class="bi">${kop("Lessen", m)}${foutmelding("De lessen konden niet geladen worden. Ben je offline en heb je ze nog niet eerder geopend?")}</div>`; return; }
    if (signal.aborted) return;
    const { cfg, lessen } = bio;
    if (!lessen.length) { main.innerHTML = `<div class="bi">${kop("Lessen", m)}${foutmelding("In het verslag staan de lessen 11 t/m 14 nog niet.")}</div>`; return; }
    const info = nr => (cfg.lessen || []).find(l => l.nr === nr) || {};

    const teken = () => {
      const nr = Number(params.les) || lessen[0].nr;
      const les = lessen.find(l => l.nr === nr) || lessen[0];
      const stof = les.secties.filter(s => s.soort === "les");
      const opdr = les.secties.filter(s => s.soort === "opdracht");
      const bronnen = les.secties.filter(s => s.soort === "bron");
      const t = telTags(stof), li = info(les.nr);

      main.innerHTML = `<div class="bi">
        ${kop("Lessen", m, "De lesstof van het bio-informaticadeel, per les. De opdrachten van elke les staan los onder <a href=\"" + esc(link("bio/opdrachten")) + "\">Opdrachten</a>.")}
        ${filterBalk(params.toon)}
        <nav class="bi-lessen" aria-label="Kies een les">
          ${lessen.map(l => `<a href="${esc(link("bio/lessen", { les: l.nr, toon: params.toon }))}" data-les="${l.nr}"${l.nr === les.nr ? ' aria-current="page"' : ""}>
            <span class="bi-ln">Les ${l.nr}</span><span>${esc(info(l.nr).titel || l.titel)}</span></a>`).join("")}
        </nav>
        <div class="bi-rd">
          <aside class="bi-box bi-toc" aria-label="Inhoud van les ${les.nr}">
            <p class="bi-toc-k">Les ${les.nr}</p>
            <ul>${stof.map(s => `<li data-tag="${esc(s.tag)}"><a href="#${esc(sectieId(les.nr, s.kop))}" data-naar="${esc(sectieId(les.nr, s.kop))}">${esc(s.kop)}</a>${s.tag === "zelf" ? ` <span class="bi-tag bi-tag-zelf bi-tag-mini" aria-label="optioneel, zelf gemaakt">opt.</span>` : ""}</li>`).join("")}</ul>
          </aside>
          <article class="bi-les" aria-labelledby="bi-les-t">
            <div class="bi-box bi-lesinfo">
              <h2 id="bi-les-t">Les ${les.nr} – ${esc(les.titel)}</h2>
              ${li.kort ? `<p>${esc(li.kort)}</p>` : ""}
              <p class="bi-mute">${t.verplicht} ${t.verplicht === 1 ? "onderdeel" : "onderdelen"} uit de les · ${t.zelf} zelf gemaakt${li.slides ? ` · slides: <code>${esc(li.slides)}</code>` : ""}</p>
              <div class="bi-acts" id="bi-knoppen">
                <a class="lb-btn lb-btn-s" href="${esc(link("bio/opdrachten", { les: les.nr }))}">Opdrachten van les ${les.nr}${opdr.length ? ` (${opdr.length})` : ""}</a>
                <a class="lb-btn lb-btn-s" href="${esc(link("verslag", { k: slug(`Les ${les.nr} – ${les.titel}`) }))}">Zelfde les in Theorie › Verslag</a>
              </div>
            </div>
            ${les.intro ? sectieHtml({ kop: "Inleiding", md: les.intro, tag: "verplicht" }) : ""}
            ${stof.map(s => sectieHtml(s, { id: sectieId(les.nr, s.kop) })).join("")}
            ${bronnen.map(s => sectieHtml(s, { open: false, niveau: 3 })).join("")}
            <nav class="bi-volgende" aria-label="Andere lessen">
              ${lessen.filter(l => l.nr === les.nr - 1 || l.nr === les.nr + 1).map(l =>
                `<a class="lb-btn" href="${esc(link("bio/lessen", { les: l.nr, toon: params.toon }))}">${l.nr < les.nr ? "← " : ""}Les ${l.nr}${l.nr > les.nr ? " →" : ""}</a>`).join("")}
            </nav>
          </article>
        </div>
      </div>`;
      const root = $(".bi", main);
      zetFilter(root, params.toon);
      // Knoppen naar flashcards en oefentoets zodra de kaarten er zijn.
      moduleData(signal).then(data => {
        if (signal.aborted) return;
        const naam = lesNaam(data, les.nr), vak = $("#bi-knoppen", main);
        if (!naam || !vak) return;
        vak.insertAdjacentHTML("afterbegin", `<a class="lb-btn lb-btn-s" href="${esc(link("flashcards", { les: naam, modus: "les" }))}">Flashcards van les ${les.nr}</a>
          <a class="lb-btn lb-btn-s" href="${esc(link("toets", { les: naam }))}">Oefentoets over les ${les.nr}</a>`);
      });
    };

    main.addEventListener("click", e => {
      const chip = e.target.closest(".bi-chip");
      if (chip) {
        params = { ...params, toon: chip.dataset.toon === "alles" ? "" : chip.dataset.toon };
        zetParams(params); zetFilter($(".bi", main), params.toon);
        return;
      }
      const a = e.target.closest("a[data-naar]");
      if (a) {
        e.preventDefault();
        const el = document.getElementById(a.dataset.naar);
        if (el) { el.scrollIntoView({ block: "start" }); el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
      }
    }, { signal });

    zetUpdate(p => { const andereLes = (p.les || "") !== (params.les || ""); params = p; if (andereLes) { teken(); window.scrollTo(0, 0); } else zetFilter($(".bi", main), p.toon); });
    teken();
  }
};
