// PPO > Deadlines (OVERHAUL.md > B4).
//
// Er zijn geen datums. Het informatiedocument van de opleiding zegt wannéér er beoordeeld wordt
// in termen van fases en periodes ("aan het eind van jaar 2", "tijdens het assessment van
// leeruitkomst 3 in periode 1.4"), maar geen enkele datum. Dit scherm geeft dus de momenten die
// de bron noemt, in de volgorde van je opleiding, en zegt waar de echte datums staan.
//
// Een datum verzinnen of afleiden uit een periodenummer zou hier het gevaarlijkst zijn van alle
// schermen: je zou een assessment mislopen. Daarom staat er niets dat op een deadline lijkt.
//
// Opmaak: ontwerp PPO-B3 "Pijlerbord", met bovenaan de stand per pijler (compact).
import { esc } from "../domain/text.js";
import { pijlersVan, fasesVan, beoordelingVan, heeftDatums } from "../domain/ppo.js";
import { laadPPO } from "../core/store.js";
import { $, acties } from "../core/dom.js";
import { link } from "../core/router.js";
import { pijlerVak, laadPijlerBewijs, pil, IC } from "../ui/ppo-bord.js";

const kop = sub => `<div class="ppo-head"><div><h1>Deadlines</h1><p class="ppo-sub">${sub}</p></div></div>`;

export default {
  async mount({ main, signal }) {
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
    const fases = fasesVan(ppo).slice().sort((a, b) => a.jaar - b.jaar);
    let perPijler = null;
    const bord = () => pijlers.map((p, i) => pijlerVak(p, perPijler?.[i] || null, { vraag: false })).join("");

    main.innerHTML = `<div class="ppo">
      ${kop("PPO · over alle jaren heen")}

      ${pijlers.length ? `<section class="ppo-box ppo-dos" aria-labelledby="ppo-bh">
        <div class="ppo-box-h"><h2 id="ppo-bh">De vier pijlers</h2></div>
        <div class="ppo-pb ppo-pb-compact" id="ppo-bord">${bord()}</div>
        <div class="ppo-pb-f"><span>In je assessments onderbouw je je ontwikkeling binnen deze pijlers.</span>
          <a class="ppo-btn ppo-btn-q ppo-btn-s" href="${esc(link("ppo/bewijs"))}">Je bewijsstukken</a></div>
      </section>` : ""}

      <section class="ppo-box" aria-labelledby="ppo-dn">
        <div class="ppo-box-h"><h2 id="ppo-dn">Deze app weet de datums niet</h2></div>
        <div class="ppo-pad"><div class="ppo-nomsg">${IC.geenDatum}<div>
          <p>Het informatiedocument van de opleiding zegt in welke fase en periode er
            beoordeeld wordt, maar noemt geen enkele datum. Die staan in Brightspace bij de opdracht
            zelf en in de cursusagenda. Hier wordt er geen datum geraden of uit een periodenummer
            afgeleid: een gemist assessment is een te hoge prijs voor een gokje.</p>
          <p class="ppo-mute ppo-klein">Zie OVERHAUL.md, batch B4.</p>
        </div></div></div>
      </section>

      ${!fases.length ? `<section class="ppo-box"><p class="ppo-msg">De PPO-data heeft nog geen fases.</p></section>` : `
      <section class="ppo-box ppo-dos" aria-labelledby="ppo-wb">
        <div class="ppo-box-h"><h2 id="ppo-wb">Wanneer er beoordeeld wordt</h2><span class="ppo-mute ppo-klein">De momenten die de bron noemt, in de volgorde van je opleiding.</span></div>
        <div class="ppo-tw">
          <table>
            <thead><tr><th scope="col">Jaar</th><th scope="col">Fase</th><th scope="col">Hoe het beoordeeld wordt</th><th scope="col">Studiepunten</th><th scope="col">Datum</th></tr></thead>
            <tbody>${fases.map(f => `<tr>
              <th scope="row" class="ppo-jr">Jaar ${f.jaar}</th>
              <td class="ppo-fase">${esc(f.titel || "")}</td>
              <td>${esc(beoordelingVan(f)) || `<span class="ppo-mute">De bron zegt hier niets over.</span>`}</td>
              <td class="ppo-n">${f.studiepunten === null || f.studiepunten === undefined
                ? `<span class="ppo-mute">niet genoemd</span>`
                : `${esc(String(f.studiepunten))}${f._onzeker ? ` ${pil("a", "onzeker")}` : ""}`}</td>
              <td><span class="ppo-geen">niet in de bron</span></td>
            </tr>`).join("")}</tbody>
          </table>
        </div>
        ${fases.filter(f => f._onzeker).map(f =>
          `<p class="ppo-warn" role="note">${IC.let}<span>Jaar ${f.jaar}: ${esc(f._onzeker)}</span></p>`).join("")}
        <p class="ppo-prov">${IC.info}<span>Er is geen week of datum van de beoordelingstekst gemaakt. Waar <em>niet genoemd</em> staat, noemt de bron geen studiepunten; dat is niet hetzelfde als nul.</span></p>
      </section>`}

      ${heeftDatums(ppo) ? `<section class="ppo-box">
        <p class="ppo-msg" role="alert">De data heeft nu wél datumvelden. Dit scherm gebruikt ze nog niet;
          werk het bij zodat het met die datums kan aftellen.</p>
      </section>` : ""}

      <p class="ppo-herk"><a href="${esc(link("ppo/eisen"))}">De eisen per jaar</a> ·
        <a href="${esc(link("ppo/bewijs"))}">Je bewijsstukken</a></p>
    </div>`;

    acties(main, {}, signal);

    perPijler = await laadPijlerBewijs(ppo);
    if (signal.aborted || !perPijler) return;
    const el = $("#ppo-bord", main);
    if (el) el.innerHTML = bord();
  }
};
