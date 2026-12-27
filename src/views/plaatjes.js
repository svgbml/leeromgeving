// Overzicht van de plaatjeskaarten: figuren waarvan de namen zijn afgedekt. Oefenen gebeurt in de flashcards
// (#/flashcards?plaat=<id>). ?maak=nieuw of ?maak=<id> opent de maker voor eigen plaatjes (plaatjes-maker.js). Opmaak: fc-* van de flashcards en pf-* (style.css).
import { esc } from "../domain/text.js";
import { telling, figuurHtml, naarBestand, uitBestand } from "../domain/plaatjes.js";
import { app, prog } from "../core/store.js";
import { laadPlaatjes, eigenPlaatjes, bewaarPlaatje } from "../core/plaatjes.js";
import { $, acties, toast, download } from "../core/dom.js";
import { link, ga } from "../core/router.js";

const meer = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
const lesNaam = nr => { const l = (app.data.lessen || []).find(x => x.nr === nr); return l ? `Les ${l.nr} – ${l.titel}` : ""; };

export default {
  async mount({ main, params, signal }) {
    if (params.maak) {
      const maker = (await import("./plaatjes-maker.js")).default;
      if (!signal.aborted) return maker({ main, id: params.maak, signal });
      return;
    }
    const plaatjes = await laadPlaatjes(app.mod.id);
    if (signal.aborted) return;
    overzicht({ main, signal, plaatjes });
  }
};

function overzicht({ main, signal, plaatjes }) {
  const cards = prog().cards, t = telling(plaatjes, cards);
  const kaart = p => {
    const s = telling([p], cards);
    const pil = s.due ? `<span class="fc-pill fc-a">${s.due} herhalen</span>` : s.nieuw === s.n ? `<span class="fc-pill fc-b">nieuw</span>` : s.nieuw ? `<span class="fc-pill fc-b">${s.nieuw} nieuw</span>` : `<span class="fc-pill fc-g">bijgewerkt</span>`;
    return `<li class="fc-box pf-kaart" data-plaat="${esc(p.id)}">
      <div class="pf-mini" aria-hidden="true">${figuurHtml(p, { alt: "", lui: true, klasse: () => "pf-dicht" })}</div>
      <div class="pf-info">
        <h3>${esc(p.titel)}</h3>
        <p class="fc-mute fc-klein">${meer(s.n, "naam", "namen")}, ${s.beheerst} beheerst ${pil}</p>
        <div class="pf-knoppen"><a class="fc-btn fc-btn-s" href="${esc(link("flashcards", { plaat: p.id }))}">Oefenen<span class="visually-hidden">: ${esc(p.titel)}</span></a>${
          p.eigen ? `<a class="fc-btn fc-btn-s fc-btn-q" href="${esc(link("plaatjes", { maak: p.id }))}">Bewerken<span class="visually-hidden">: ${esc(p.titel)}</span></a>` : ""}</div>
      </div></li>`;
  };
  const groep = (kop, l) => l.length ? `<section class="pf-groep"><h2>${esc(kop)}</h2><ul class="pf-lijst">${l.map(kaart).join("")}</ul></section>` : "";
  const site = plaatjes.filter(p => !p.eigen), eigen = plaatjes.filter(p => p.eigen);
  main.innerHTML = `<div class="fc">
    <div class="fc-head">
      <div><h1 class="fc-h1" style="view-transition-name:titel">Plaatjes</h1>
        <p class="fc-mute fc-sub">Figuren met afgedekte namen, ${esc(app.mod.titel)}. ${plaatjes.length ? `${meer(plaatjes.length, "plaatje", "plaatjes")} met ${meer(t.n, "naam", "namen")}, ${t.beheerst} beheerst.` : "Nog geen plaatjes."}</p></div>
      <div class="fc-tools">
        ${plaatjes.length ? `<a class="fc-btn fc-btn-p" href="${link("flashcards", { soort: "plaatjes" })}">Plaatjes oefenen${t.due ? ` (${t.due} herhalen)` : ""}</a>` : ""}
        <a class="fc-btn" href="#/flashcards">Naar Flashcards</a>
        <a class="fc-btn" href="${link("plaatjes", { maak: "nieuw" })}">Eigen plaatje maken</a>
      </div>
    </div>
    ${[...new Set(site.map(p => p.les))].map(nr => groep(lesNaam(nr) || "Hele module", site.filter(p => p.les === nr))).join("")}
    ${groep("Eigen plaatjes", eigen)}
    <section class="fc-box pf-bestand" aria-labelledby="pf-b-h">
      <h2 id="pf-b-h">Eigen plaatjes meenemen</h2>
      <p>Eigen plaatjes staan alleen in deze browser. Synchroniseren neemt wel je voortgang mee, maar niet het plaatje zelf: zet dat met een bestand over naar een ander apparaat, of bewaar het als reservekopie.</p>
      <div class="pf-knoppen"><button type="button" class="fc-btn fc-btn-s" data-actie="exporteer">Opslaan als bestand</button>
        <label class="fc-btn fc-btn-s pf-kies">Bestand openen<input type="file" class="visually-hidden" id="pf-import" accept=".json,application/json" data-wijzig="importeer"></label></div>
      <p id="pf-melding" role="status"></p>
    </section>
  </div>`;

  const meld = s => ($("#pf-melding", main).textContent = s);
  acties(main, {
    exporteer: async () => {
      const alle = await eigenPlaatjes().catch(() => []);
      if (!alle.length) return meld("Je hebt nog geen eigen plaatjes.");
      download("leeromgeving-plaatjes.json", naarBestand(alle));
      meld(`${meer(alle.length, "plaatje", "plaatjes")} uit alle modules opgeslagen.`);
    },
    importeer: async el => {
      const bestand = el.files[0]; el.value = "";
      if (!bestand) return;
      try {
        const { goed, fout } = uitBestand(await bestand.text(), [app.mod.id, ...app.modules.map(m => m.id)]);
        const hier = new Map((await eigenPlaatjes()).map(p => [p.id, p]));
        let erbij = 0, bijgewerkt = 0, gelijk = 0;
        for (const p of goed) {
          const oud = hier.get(p.id);
          // Een versie die hier later is bewerkt, wordt niet overschreven.
          if (oud && oud.t >= p.t) { gelijk++; continue; }
          await bewaarPlaatje(p); oud ? bijgewerkt++ : erbij++;
        }
        toast(esc([`${erbij} toegevoegd`, bijgewerkt ? `${bijgewerkt} bijgewerkt` : "", gelijk ? `${gelijk} had je al` : "", fout ? `${fout} onbruikbaar` : ""].filter(Boolean).join(", ") + "."), { ms: 5000 });
        ga("plaatjes");
      } catch (e) { meld(e.message || "Het bestand kon niet worden opgeslagen."); }
    }
  }, signal);
}
