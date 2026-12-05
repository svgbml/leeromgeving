// PPO > Eisen: wat PPO van je vraagt, per studiejaar (OVERHAUL.md > B4, 4.1).
//
// PPO is modulevrij, dus dit scherm kent geen module: het gaat over je hele opleiding. De vier
// pijlers staan er altijd; de fase hangt af van het jaar dat je kiest.
//
// Alles komt uit het informatiedocument van de opleiding. Waar dat document zelf twijfelt — het
// zet een vraagteken achter de studiepunten van jaar 4 — staat die twijfel hier op het scherm.
// En waar materiaal ontbreekt (jaar 1 is leeg op SharePoint) zegt het dat, want een lege lijst
// kan er anders uitzien als "er is niets nodig".
//
// Opmaak: ontwerp PPO-B1 "Pijlerbord". Het bord toont per pijler de echte stand uit je eigen
// koppelingen (Bewijsstukken); die laadt na de rest, zodat de eisen niet op het werk wachten.
import { esc } from "../domain/text.js";
import { pijlersVan, fasesVan, portfoliovormenVan, faseVanJaar, beoordelingVan } from "../domain/ppo.js";
import { app, laadPPO } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";
import { pijlerVak, laadPijlerBewijs, pil, IC } from "../ui/ppo-bord.js";

// Het jaar uit de URL, teruggebracht tot een jaar dat de bron kent.
// Jaar uit de URL; zonder jaar in de URL het studiejaar van de actieve module; anders het eerste jaar.
const kiesJaar = (ppo, param) => faseVanJaar(ppo, param) ? Number(param)
  : param == null && faseVanJaar(ppo, app.mod?.jaar) ? Number(app.mod.jaar)
  : fasesVan(ppo)[0]?.jaar ?? null;

const kop = sub => `<div class="ppo-head"><div><h1>Eisen</h1><p class="ppo-sub">${sub}</p></div></div>`;

// Wat er in de PPO-map staat voor een periode, uit de data (geen aantallen verzinnen).
const inDeMap = (ppo, periode) => {
  const tags = [];
  if ((ppo.voorbereidende_vragen || []).some(v => v.periode === periode)) tags.push("voorbereidende vragen");
  for (const o of (ppo.opdrachten || []).filter(o => o.periode === periode))
    tags.push(o.aantal ? `${o.aantal} opdrachten` : "opdrachten");
  if ((ppo.beoordelingsformulieren || []).some(b => b.periode === periode)) tags.push("beoordelingsformulier");
  return tags;
};

const studiepunten = f => f.studiepunten === null || f.studiepunten === undefined
  ? `<span class="ppo-mute">niet genoemd</span>`
  : `<b>${esc(String(f.studiepunten))}</b>${f._onzeker ? ` ${pil("a", "onzeker")}` : ""}`;

export default {
  async mount({ main, params, signal, zetUpdate }) {
    main.innerHTML = `<div class="ppo">${kop("PPO")}
      <p class="ppo-msg" role="status">PPO laden…</p></div>`;

    let ppo = null;
    try { ppo = await laadPPO(); }
    catch {
      main.innerHTML = `<div class="ppo">${kop("PPO")}<section class="ppo-box"><p class="ppo-msg" role="alert">De PPO-gegevens konden niet geladen worden.</p></section></div>`;
      return;
    }
    if (signal.aborted) return;

    const pijlers = pijlersVan(ppo);
    const fases = fasesVan(ppo);
    let perPijler = null;

    const bord = () => pijlers.map((p, i) => pijlerVak(p, perPijler?.[i] || null)).join("");

    const teken = () => {
      const jaar = kiesJaar(ppo, params.jaar);
      const fase = faseVanJaar(ppo, jaar);
      const formulier = fase && (ppo.beoordelingsformulieren || []).find(b => b.jaar === fase.jaar);
      const perModule = fase?.per_module || [];

      main.innerHTML = `<div class="ppo">
        ${kop(`PPO${fase ? ` · jaar ${fase.jaar}: ${esc(fase.titel || "")}` : ""}`)}

        ${pijlers.length ? `<section class="ppo-box ppo-dos" aria-labelledby="ppo-bh">
          <div class="ppo-box-h"><h2 id="ppo-bh">De vier pijlers</h2></div>
          <p class="ppo-msg">Deze vier vragen lopen door je hele opleiding; je ontwikkeling binnen elk
            ervan maak je zichtbaar in je portfolio.</p>
          <div class="ppo-pb" id="ppo-bord">${bord()}</div>
          <div class="ppo-pb-f"><span>Welk werk bij welke pijler hoort, kies je zelf op Bewijsstukken.</span>
            <a class="ppo-btn ppo-btn-q ppo-btn-s" href="${esc(link("ppo/bewijs"))}">${IC.link}Hang je werk aan een pijler</a></div>
        </section>` : ""}

        ${!fases.length ? `<section class="ppo-box"><p class="ppo-msg">De PPO-data heeft nog geen fases.</p></section>` : `
        <section class="ppo-box ppo-dos" aria-labelledby="ppo-ft">
          <div class="ppo-dos-h">
            <label class="ppo-sel">Studiejaar
              <select data-invoer="jaar" aria-label="Studiejaar kiezen">${fases.map(f =>
                `<option value="${f.jaar}"${f.jaar === jaar ? " selected" : ""}>Jaar ${f.jaar} — ${esc(f.titel || "")}</option>`
              ).join("")}</select></label>
          </div>
          <div class="ppo-dos-b"><h2 id="ppo-ft"><span class="ppo-did">Jaar ${fase.jaar}</span>${esc(fase.titel || "")}</h2></div>
          <div class="ppo-fz">
            ${fase.centrale_vraag ? `<p class="ppo-cv">${esc(fase.centrale_vraag)}</p>` : ""}
            ${fase.nieuw ? `<p>${esc(fase.nieuw)}</p>` : ""}
            <h3>Hoe het beoordeeld wordt</h3>
            <p>${esc(beoordelingVan(fase)) || "Dat zegt de bron voor dit jaar niet."}</p>
            <p class="ppo-src">${fase.studiepunten === null
              ? "De bron noemt voor dit jaar geen studiepunten; dat is niet hetzelfde als nul."
              : `${fase.studiepunten} studiepunten.`}</p>
          </div>
          ${fase._onzeker ? `<p class="ppo-warn ppo-warn-top" role="alert">${IC.let}<span>${esc(fase._onzeker)}</span></p>` : ""}
          <dl class="ppo-kv">
            <div><dt>Studiejaar</dt><dd><b>${fase.jaar}</b></dd></div>
            <div><dt>Studiepunten</dt><dd>${studiepunten(fase)}</dd></div>
            <div><dt>Per periode</dt><dd>${perModule.length
              ? `<b>${perModule.map(m => esc(m.periode)).join(" · ")}</b>` : `<span class="ppo-mute">niet beschreven</span>`}</dd></div>
            <div><dt>Beoordelingsformulier</dt><dd>${formulier
              ? `<span class="ppo-mono ppo-klein">${esc(formulier.bron.replace(/\.docx?$/i, "").replace(/^Beoordelingsformulier_/i, ""))}</span>`
              : `<span class="ppo-mute">niet in de map</span>`}</dd></div>
          </dl>
          ${perModule.length ? `
          <div class="ppo-box-h ppo-box-h-tussen"><h2 class="ppo-h3">Per periode</h2><span class="ppo-mute ppo-klein">Wat PPO in dit jaar per periode van je vraagt.</span></div>
          <div class="ppo-tw">
            <table>
              <thead><tr><th scope="col">Periode</th><th scope="col">Wat PPO van je vraagt</th><th scope="col">In de PPO-map</th></tr></thead>
              <tbody>${perModule.map(m => {
                const tags = inDeMap(ppo, m.periode);
                return `<tr><th scope="row" class="ppo-jr">${esc(m.periode)}</th><td>${esc(m.wat)}</td>
                  <td>${tags.length ? `<span class="ppo-stuk">${tags.map(t => `<span class="ppo-tag">${esc(t)}</span>`).join("")}</span>` : `<span class="ppo-mute">niets</span>`}</td></tr>`;
              }).join("")}</tbody>
            </table>
          </div>
          ${fase._bron_module ? `<p class="ppo-prov">${IC.bron}<span>${esc(fase._bron_module)}</span></p>` : ""}` : ""}
        </section>

        <section class="ppo-box" aria-labelledby="ppo-jh">
          <div class="ppo-box-h"><h2 id="ppo-jh">Alle jaren</h2><span class="ppo-mute ppo-klein">Jaar ${fase.jaar} is gekozen</span></div>
          <div class="ppo-tw">
            <table>
              <thead><tr><th scope="col">Jaar</th><th scope="col">Fase</th><th scope="col">Hoe het beoordeeld wordt</th><th scope="col">Studiepunten</th><th scope="col">Per periode</th></tr></thead>
              <tbody>${fases.map(f => `<tr${f.jaar === fase.jaar ? ` class="ppo-cur" aria-current="true"` : ""}>
                <th scope="row" class="ppo-jr">Jaar ${f.jaar}</th>
                <td class="ppo-fase">${esc(f.titel || "")}</td>
                <td>${esc(beoordelingVan(f)) || `<span class="ppo-mute">niet in de bron</span>`}</td>
                <td class="ppo-n">${studiepunten(f)}</td>
                <td class="ppo-n">${(f.per_module || []).length
                  ? esc(f.per_module.map(m => m.periode).join(" · ")) : `<span class="ppo-mute">niet beschreven</span>`}</td>
              </tr>`).join("")}</tbody>
            </table>
          </div>
          ${fases.filter(f => f._onzeker).map(f =>
            `<p class="ppo-warn" role="note">${IC.let}<span>Jaar ${f.jaar}: ${esc(f._onzeker)}</span></p>`).join("")}
          <p class="ppo-prov">${IC.info}<span>Waar de bron geen studiepunten noemt, staat <em>niet genoemd</em>; dat is niet hetzelfde als nul.</span></p>
        </section>`}

        <div class="ppo-twin">
          <section class="ppo-box" aria-labelledby="ppo-ph">
            <div class="ppo-box-h"><h2 id="ppo-ph">Het portfolio</h2></div>
            <p class="ppo-msg">${esc(ppo.portfolio?._wat || "")}</p>
            ${portfoliovormenVan(ppo).length ? `<h3 class="ppo-h3-in">In welke vorm</h3>
              <ul class="ppo-vl">${portfoliovormenVan(ppo).map(v => `<li>${esc(v)}</li>`).join("")}</ul>` : ""}
          </section>
          ${ppo._ontbreekt ? `<section class="ppo-box" aria-labelledby="ppo-nh">
            <div class="ppo-box-h"><h2 id="ppo-nh">Wat er niet in staat</h2></div>
            <div class="ppo-pad"><p class="ppo-nomsg">${IC.info}<span>${esc(ppo._ontbreekt)}</span></p></div>
          </section>` : ""}
        </div>

        <p class="ppo-herk">Samengevat uit ${ppo._bron
            // _bron eindigt zelf al op een punt; anders staan er twee.
            ? `<span class="ppo-mono">${esc(ppo._bron.replace(/\.\s*$/, ""))}</span>`
            : "het informatiedocument van de opleiding"}.
          De studiegids is de eis; dit is een samenvatting.</p>
      </div>`;
    };

    acties(main, {
      jaar: el => { params = { ...params, jaar: el.value }; zetParams(params); teken(); $("select[data-invoer=jaar]", main)?.focus(); }
    }, signal);

    zetUpdate(p => { params = p; teken(); });
    teken();

    // De stand per pijler komt uit het werk van alle modules; die laadt na de eisen.
    perPijler = await laadPijlerBewijs(ppo);
    if (signal.aborted || !perPijler) return;
    const el = $("#ppo-bord", main);
    if (el) el.innerHTML = bord();
  }
};
