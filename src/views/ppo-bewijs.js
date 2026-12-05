// PPO > Bewijsstukken: welk werk je aan welke pijler hangt (OVERHAUL.md > B4, 4.2 en 4.3).
//
// Stap 4.2 vraagt "per eis welke opdracht of verslag telt". Die koppeling staat niet in de bron:
// de opleiding zegt wélke sóórten bewijs meetellen (verslagen, presentaties, feedback,
// reflecties), niet welk bewijsstuk bij welke pijler hoort. Dat is ook logisch — hetzelfde
// verslag kan bij Ik of bij Wij horen, afhankelijk van wat je eruit haalt. Dit scherm legt die
// keuze dus bij jou en bewaart hem lokaal, in plaats van een koppeling te verzinnen.
//
// Stap 4.3 is wat er daarna automatisch gebeurt: een opdracht die in de projectvleugel op
// "ingeleverd" of "beoordeeld" staat, telt hier als binnen. Je vinkt hier dus nooit "klaar" aan;
// dat volgt uit de status die je in Opdrachten zet. "bezig" is geen bewijs — dan heb je nog
// niets om te laten zien — en zulk werk staat apart als onderweg.
//
// Opmaak: ontwerp PPO-B2 "Pijlerbord". Bovenaan het bord met per pijler wat eraan hangt, daaronder
// het werk één keer, per regel vier koppelknoppen (zestig stuks maal vier pijlers als
// vinkjeslijsten zou ruim tweehonderd vakjes zijn).
import { esc } from "../domain/text.js";
import {
  pijlersVan, bewijssoortenVan, alleOpdrachten, bewijsPerPijler, pijlerStand
} from "../domain/ppo.js";
import {
  app, laadPPO, laadAlleProjectData, ppoBewijs, zetPpoBewijs, opdrachtStatussen
} from "../core/store.js";
import { $, acties, say } from "../core/dom.js";
import { link } from "../core/router.js";
import { pijlerVak, statusPil, IC } from "../ui/ppo-bord.js";

const kop = sub => `<div class="ppo-head"><div><h1>Bewijsstukken</h1><p class="ppo-sub">${sub}</p></div></div>`;

const stand = s => `<b class="ppo-mono">${s.gevuld}</b> van de <b class="ppo-mono">${s.totaal}</b> pijlers heeft bewijs dat binnen is`;

// Wat je aan een pijler hing, met de status eruit. Binnen eerst: dat is wat je kunt laten zien.
const gehangenLijst = ({ binnen, onderweg }) => {
  const alles = [...binnen, ...onderweg];
  if (!alles.length) return "";
  return `<ul class="ppo-gl">${alles.map(o => `<li>${esc(o.titel)}
    <small${o.telt ? "" : ` class="ppo-ow"`}>${esc(o.moduleTitel)} · ${o.telt ? "binnen" : `nog ${esc(o.status)}`}</small></li>`).join("")}</ul>`;
};

const verdwenen = vak => vak.verdwenen.length ? `<p class="ppo-warn ppo-warn-vak" role="alert">${IC.let}<span>${vak.verdwenen.length}
  ${vak.verdwenen.length === 1 ? "koppeling wijst" : "koppelingen wijzen"} naar werk dat niet meer
  in de data staat (${esc(vak.verdwenen.join(", "))}). De projectdata is opnieuw gegenereerd;
  hang het opnieuw aan.</span></p>` : "";

// Het bord. Een klik op een koppelknop bouwt alleen dit opnieuw op: de knop staat eronder, dus
// de focus blijft waar hij was en het bord loopt wél mee.
const bord = perPijler => perPijler.map(vak =>
  pijlerVak(vak.pijler, vak, { extra: gehangenLijst(vak) + verdwenen(vak) })).join("");

export default {
  async mount({ main, signal }) {
    main.innerHTML = `<div class="ppo">${kop("PPO")}
      <p class="ppo-msg" role="status">Je werk uit alle modules laden…</p></div>`;

    let ppo = null, perModule = {};
    try { [ppo, perModule] = await Promise.all([laadPPO(), laadAlleProjectData()]); }
    catch {
      main.innerHTML = `<div class="ppo">${kop("PPO")}<section class="ppo-box"><p class="ppo-msg" role="alert">De PPO-gegevens konden niet geladen worden.</p></section></div>`;
      return;
    }
    if (signal.aborted) return;

    const pijlers = pijlersVan(ppo);
    // Standaard alleen het werk dat al de deur uit is: dát kan bewijs zijn. De rest staat achter
    // een knop, want vooruit plannen mag ook.
    let alles = false;

    const teken = () => {
      const opdrachten = alleOpdrachten(perModule, opdrachtStatussen(), app.modules);
      const perPijler = bewijsPerPijler(pijlers, ppoBewijs(), opdrachten);
      const s = pijlerStand(perPijler);
      const gehangenOveral = new Set(perPijler.flatMap(p => p.gekoppeld.map(o => o.sleutel)));
      // Wat je al ergens hebt gehangen blijft staan, ook als het nog niet binnen is: anders
      // verdwijnt een koppeling uit het zicht zodra je hem hebt gemaakt.
      const zichtbaar = opdrachten.filter(o => alles || o.telt || gehangenOveral.has(o.sleutel));

      // Per module groeperen; zestig regels op één hoop is niet te lezen.
      const perMod = new Map();
      for (const o of zichtbaar) {
        if (!perMod.has(o.moduleTitel)) perMod.set(o.moduleTitel, []);
        perMod.get(o.moduleTitel).push(o);
      }
      const mod = id => app.modules.find(m => m.id === id);

      main.innerHTML = `<div class="ppo">
        ${kop("PPO · over alle modules heen")}

        ${!opdrachten.length ? `<section class="ppo-box"><p class="ppo-msg">Er is nog geen werk om aan een pijler te hangen: de projectvleugel heeft voor
            geen enkele module opdrachten in de data.</p>
          <p class="ppo-msg"><a href="${esc(link("project/opdrachten"))}">Open Opdrachten</a></p></section>` : `
        <section class="ppo-box ppo-dos" aria-labelledby="ppo-bh">
          <div class="ppo-box-h"><h2 id="ppo-bh">Je portfolio per pijler</h2><span id="ppostand" class="ppo-klein" role="status">${stand(s)}</span></div>
          <div class="ppo-pb ppo-pb-gl" id="ppoportfolio">${bord(perPijler)}</div>
          <p class="ppo-prov">${IC.info}<span>Wat hier hangt, kies je zelf hieronder bij Je werk. Een stuk telt als binnen zodra het in de projectvleugel op ingeleverd of beoordeeld staat.</span></p>
        </section>

        <section class="ppo-box" aria-labelledby="ppo-hw">
          <div class="ppo-box-h"><h2 id="ppo-hw">Hoe dit werkt</h2>${s.leeg.length
            ? `<span class="ppo-mute ppo-klein" id="ppoleeg">Nog zonder bewijs: ${esc(s.leeg.join(", "))}.</span>` : ""}</div>
          <p class="ppo-msg">Je hangt zelf je werk aan een pijler: hetzelfde verslag kan bij <em>Ik</em>
            of bij <em>Wij</em> horen, afhankelijk van wat je eruit haalt. De opleiding zegt wélke
            soorten bewijs meetellen, niet welk stuk bij welke pijler hoort.</p>
          <p class="ppo-msg">Afvinken dat iets <em>klaar</em> is hoeft hier niet: een opdracht telt als
            binnen zodra hij in de projectvleugel op ingeleverd of beoordeeld staat.</p>
        </section>

        <section class="ppo-box ppo-dos" aria-labelledby="ppo-jw">
          <div class="ppo-box-h"><h2 id="ppo-jw">Je werk</h2></div>
          <p class="ppo-msg">Klik een pijler aan om dit werk eraan te hangen. Eén stuk mag bij meer dan
            één pijler horen.</p>
          <div class="ppo-ctl">
            <p><b class="ppo-mono">${zichtbaar.length}</b> van de <b class="ppo-mono">${opdrachten.length}</b> stuks${
              alles ? "" : " — alleen wat al is ingeleverd of beoordeeld"}</p>
            <button type="button" class="ppo-btn ppo-btn-s" data-actie="toggleAlles" aria-pressed="${alles}">${
              alles ? "Alleen ingeleverd werk" : "Toon al mijn werk"}</button>
          </div>
          ${!zichtbaar.length ? `<p class="ppo-msg ppo-leeg">Er staat nog niets op ingeleverd of beoordeeld.
            Zet de status in <a href="${esc(link("project/opdrachten"))}">Opdrachten</a>, of toon
            al je werk om vooruit te plannen.</p>` : `
          <div class="ppo-tw ppo-werk">
            <table>
              <thead><tr><th scope="col">Werk</th><th scope="col">Status</th>${pijlers.map(p =>
                `<th scope="col" class="ppo-k">${esc(p.naam)}</th>`).join("")}</tr></thead>
              ${[...perMod].map(([titel, lijst]) => {
                const m = mod(lijst[0].modId);
                return `<tbody>
                <tr class="ppo-modrij"><th class="ppo-mod" colspan="${2 + pijlers.length}" scope="rowgroup">${esc(titel)}${
                  m?.jaar && m?.periode_nr ? `<span class="ppo-mono">J${esc(String(m.jaar))}P${esc(String(m.periode_nr))}</span>` : ""}</th></tr>
                ${lijst.map(o => `<tr>
                  <th scope="row"><span class="ppo-wt">${esc(o.titel)}${o.vorm ? ` <span class="ppo-tag">${esc(o.vorm)}</span>` : ""}${
                    o.herkansing ? ` <span class="ppo-tag">herkansing</span>` : ""}</span></th>
                  <td>${statusPil(o.status)}</td>
                  ${pijlers.map(p => {
                    const aan = ppoBewijs()[p.id]?.[o.sleutel] === true;
                    return `<td class="ppo-k"><button type="button" class="ppo-kk" data-actie="hang" data-pijler="${esc(p.id)}"
                      data-sleutel="${esc(o.sleutel)}" aria-pressed="${aan}"
                      aria-label="${esc(o.titel)} aan pijler ${esc(p.naam)} hangen">${IC.vink}${esc(p.naam)}</button></td>`;
                  }).join("")}
                </tr>`).join("")}
              </tbody>`;
              }).join("")}
            </table>
          </div>`}
          <p class="ppo-prov">${IC.info}<span>Wat je ergens hebt gehangen blijft zichtbaar, ook als het nog niet is ingeleverd. De status zet je in <a href="${esc(link("project/opdrachten"))}">Opdrachten</a>.</span></p>
        </section>`}

        ${bewijssoortenVan(ppo).length ? `<section class="ppo-box" aria-labelledby="ppo-ob">
          <div class="ppo-box-h"><h2 id="ppo-ob">Wat de opleiding als bewijs ziet</h2></div>
          <p class="ppo-msg">Niet alles hiervan staat in deze app. Feedback, reflecties en ervaringen uit
            stage of werkveld horen er net zo goed bij; die houd je in je eigen portfolio bij.</p>
          <ul class="ppo-sl">${bewijssoortenVan(ppo).map(b => `<li>${esc(b)}</li>`).join("")}</ul>
        </section>` : ""}

        <p class="ppo-herk">Wat je hier aanhangt staat in deze browser, niet in Brightspace en niet in de
          synchronisatie. <a href="${esc(link("ppo/eisen"))}">De eisen per jaar</a> ·
          <a href="${esc(link("project/opdrachten"))}">De status van je opdrachten</a></p>
      </div>`;
    };

    acties(main, {
      // Alleen deze knop, het bord en de teller bijwerken: hertekenen zou de focus uit de knop
      // halen die je net indrukte, en er staan hier tientallen regels onder elkaar.
      hang: el => {
        const aan = el.getAttribute("aria-pressed") !== "true";
        zetPpoBewijs(el.dataset.pijler, el.dataset.sleutel, aan);
        el.setAttribute("aria-pressed", String(aan));

        const opdrachten = alleOpdrachten(perModule, opdrachtStatussen(), app.modules);
        const perPijler = bewijsPerPijler(pijlers, ppoBewijs(), opdrachten);
        const s = pijlerStand(perPijler);
        const regelEl = $("#ppostand", main);
        if (regelEl) regelEl.innerHTML = stand(s);
        const leegEl = $("#ppoleeg", main);
        if (leegEl) leegEl.textContent = s.leeg.length ? `Nog zonder bewijs: ${s.leeg.join(", ")}.` : "";
        const kaart = $("#ppoportfolio", main);
        if (kaart) kaart.innerHTML = bord(perPijler);
        say(aan ? "Aan deze pijler gehangen" : "Niet meer aan deze pijler");
      },
      toggleAlles: () => { alles = !alles; teken(); $("[data-actie=toggleAlles]", main)?.focus(); }
    }, signal);

    teken();
  }
};
