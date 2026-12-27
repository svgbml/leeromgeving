// Plaatjes: figuren waarvan de namen zijn afgedekt. Je noemt de naam onder het gemarkeerde vlak, kijkt na en
// beoordeelt jezelf; elke naam is een eigen kaart op hetzelfde herhaalschema als de flashcards.
// #/plaatjes toont het overzicht, ?oefen=alles of ?oefen=<id> een sessie, ?maak=nieuw of ?maak=<id> de maker
// voor eigen plaatjes (src/views/plaatjes-maker.js). Opmaak: fc-* van de flashcards en pf-* (style.css).
import { esc, shuffle } from "../domain/text.js";
import { grade as srsGrade, preview, ivText, isLeech } from "../domain/srs.js";
import { bouwRij, kaartenVan, telling, verborgen, beoordeelGetypt, figuurHtml, naarBestand, uitBestand, NIEUW_PER_SESSIE } from "../domain/plaatjes.js";
import { app, prog, bewaar, instellingen, noteerDag } from "../core/store.js";
import { laadPlaatjes, eigenPlaatjes, bewaarPlaatje } from "../core/plaatjes.js";
import { $, $$, acties, say, toast, download } from "../core/dom.js";
import { link, ga } from "../core/router.js";
import { confetti } from "../ui/motion.js";

const KNOPPEN = ["Opnieuw", "Moeilijk", "Goed", "Makkelijk"];
const meer = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
const smalMq = matchMedia("(max-width: 640px)");
const wanneer = t => new Date(t).toLocaleString("nl-NL", { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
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
    const een = plaatjes.find(p => p.id === params.oefen);
    if (een || params.oefen === "alles" && plaatjes.length) return oefen({ main, signal, plaatjes: een ? [een] : plaatjes, een });
    overzicht({ main, signal, plaatjes });
  }
};

function overzicht({ main, signal, plaatjes }) {
  const cards = prog().cards, t = telling(plaatjes, cards);
  const nieuw = Math.min(t.nieuw, NIEUW_PER_SESSIE);
  const kaart = p => {
    const s = telling([p], cards);
    const pil = s.due ? `<span class="fc-pill fc-a">${s.due} herhalen</span>` : s.nieuw === s.n ? `<span class="fc-pill fc-b">nieuw</span>` : s.nieuw ? `<span class="fc-pill fc-b">${s.nieuw} nieuw</span>` : `<span class="fc-pill fc-g">bijgewerkt</span>`;
    return `<li class="fc-box pf-kaart" data-plaat="${esc(p.id)}">
      <div class="pf-mini" aria-hidden="true">${figuurHtml(p, { alt: "", lui: true, klasse: () => "pf-dicht" })}</div>
      <div class="pf-info">
        <h3>${esc(p.titel)}</h3>
        <p class="fc-mute fc-klein">${meer(s.n, "naam", "namen")}, ${s.beheerst} beheerst ${pil}</p>
        <div class="pf-knoppen"><a class="fc-btn fc-btn-s" href="${esc(link("plaatjes", { oefen: p.id }))}">Oefenen<span class="visually-hidden">: ${esc(p.titel)}</span></a>${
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
        ${t.due + nieuw ? `<a class="fc-btn fc-btn-p" id="pf-start" href="${link("plaatjes", { oefen: "alles" })}">Oefenen (${[t.due ? `${t.due} herhalen` : "", nieuw ? `${nieuw} nieuw` : ""].filter(Boolean).join(", ")})</a>` : ""}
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

let modus = "alles"; // blijft staan tot je de pagina herlaadt
function oefen({ main, signal, plaatjes, een }) {
  const p = prog(), modId = app.mod.id;
  const f = { rij: bouwRij(plaatjes, p.cards, { nieuw: een ? Infinity : NIEUW_PER_SESSIE }), klaar: 0, gehad: [], undo: [], open: false, extra: false };

  main.innerHTML = `<div class="fc pf-oefen">
    <div class="fc-head">
      <div><h1 class="fc-h1" style="view-transition-name:titel">Plaatjes</h1>
        <p class="fc-mute fc-sub">${een ? esc(een.titel) : `Alle plaatjes van ${esc(app.mod.titel)}`}. <a href="${link("plaatjes")}">Naar het overzicht</a></p></div>
      <div class="fc-tools"><div class="fc-seg" role="group" aria-label="Welke namen zijn afgedekt">
        <button type="button" data-actie="modus" data-m="alles" aria-pressed="${modus === "alles"}">Alles afdekken</button>
        <button type="button" data-actie="modus" data-m="een" aria-pressed="${modus === "een"}">Alleen de vraag</button></div></div>
    </div>
    <div class="pf-stand"><span id="pf-telling" class="fc-mono fc-klein"></span><div class="fc-bar" role="progressbar" aria-label="Voortgang sessie" aria-valuemin="0"><span></span></div></div>
    <div id="pf-vak"></div>
    <section class="fc-box fc-keys-box sneltoets-hint" aria-label="Sneltoetsen"><ul class="fc-keys">
      <li><kbd class="fc-kbd">spatie</kbd> antwoord tonen</li><li><kbd class="fc-kbd">1</kbd>–<kbd class="fc-kbd">4</kbd> beoordelen</li><li><kbd class="fc-kbd">z</kbd> ongedaan maken</li></ul></section>
  </div>`;
  const vak = $("#pf-vak", main);

  const figuur = () => {
    const { plaatje, vlak } = f.rij[0], dicht = verborgen(plaatje.vlakken, vlak, modus);
    return figuurHtml(plaatje, { smal: smalMq.matches, alt: `${plaatje.titel}, met afgedekte namen`,
      klasse: v => v.id === vlak.id ? (f.open ? "pf-goed" : "pf-vraag") : dicht.has(v.id) ? "pf-dicht" : "",
      inhoud: v => v.id === vlak.id && !f.open ? "?" : "" });
  };
  const tekenFiguur = () => { if (f.rij.length) $("#pf-figuur", vak).innerHTML = figuur(); };
  const terugKnop = () => f.undo.length ? `<button type="button" class="fc-btn fc-btn-q fc-btn-s" data-actie="undo" aria-keyshortcuts="z">↶ Terug <kbd class="fc-kbd">z</kbd></button>` : "";

  function stand() {
    const tot = f.rij.length + f.klaar, balk = $(".pf-stand .fc-bar", main);
    $("#pf-telling", main).textContent = `${f.klaar} van ${tot} gedaan`;
    balk.setAttribute("aria-valuemax", tot); balk.setAttribute("aria-valuenow", f.klaar);
    balk.firstElementChild.style.width = `${tot ? f.klaar / tot * 100 : 0}%`;
  }

  function teken() {
    stand(); f.open = false;
    if (!f.rij.length) return klaar();
    const { key, plaatje } = f.rij[0], c = prog(modId).cards[key], typen = instellingen().typen;
    vak.innerHTML = `<section class="fc-card" aria-label="Plaatjeskaart">
      <div class="fc-card-h"><div class="fc-tagrow">${plaatje.les ? `<span class="fc-tag">Les ${plaatje.les}</span>` : ""}<span class="fc-tag">${esc(plaatje.titel)}</span>
        <span class="fc-pill ${!c ? "fc-b" : isLeech(c) ? "fc-r" : "fc-a"}">${!c ? "nieuw" : isLeech(c) ? "moeilijk" : "herhalen"}</span></div><div class="fc-ctools">${terugKnop()}</div></div>
      <div class="pf-body">
        <h2 class="pf-q">Wat staat er onder het vraagteken?</h2>
        <div id="pf-figuur"></div>
        ${typen ? `<label class="fc-typ"><span class="visually-hidden">Jouw antwoord</span><input id="pf-typ" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Typ de naam en druk op Enter"></label>` : ""}
      </div>
      <div class="pf-onder">
        <div id="pf-antwoord" aria-live="polite"></div>
        <div id="pf-knoppen" class="fc-rate fc-rate-1"><button type="button" class="fc-rb fc-rb-p" data-actie="toon">${typen ? "Controleer" : "Toon antwoord"} <kbd class="fc-kbd" aria-hidden="true">spatie</kbd></button></div>
      </div>
    </section>`;
    tekenFiguur();
    const typ = $("#pf-typ", vak);
    typ?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); toonAntwoord(); } });
    (typ || $("[data-actie=toon]", vak)).focus({ preventScroll: true });
    naarVlak();
  }

  // Op de telefoon kan het gevraagde vlak onder de rand van het scherm vallen. Eerst de kaart bovenaan, en
  // alleen als het vlak dan nog niet te zien is verder naar beneden.
  function naarVlak() {
    const v = $(".pf-vraag", vak);
    if (!v) return;
    const zicht = () => { const r = v.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 190; };
    if (zicht()) return;
    vak.scrollIntoView({ block: "start" });
    if (!zicht()) v.scrollIntoView({ block: "center" });
  }

  function toonAntwoord() {
    if (f.open || !f.rij.length) return;
    const { key, plaatje, vlak } = f.rij[0], c = prog(modId).cards[key], typ = $("#pf-typ", vak);
    f.open = true;
    tekenFiguur();
    let voorstel = 2, uitslag = "";
    if (typ) {
      const g = beoordeelGetypt(typ.value, vlak, plaatje.vlakken);
      voorstel = g >= 0.85 ? 2 : g >= 0.6 ? 1 : 0;
      uitslag = `<span class="fc-pill ${["fc-r", "fc-a", "fc-g"][voorstel]}">${["Niet goed", "Bijna", "Goed"][voorstel]}</span> Jij: <em>${esc(typ.value.trim() || "–")}</em> · `;
      typ.closest("label").hidden = true;
    }
    $("#pf-antwoord", vak).innerHTML = `<p class="pf-ant">${uitslag}Antwoord: <strong>${esc(vlak.label)}</strong></p>`;
    const k = $("#pf-knoppen", vak);
    k.className = "fc-rate"; k.setAttribute("role", "group"); k.setAttribute("aria-label", "Hoe goed wist je het?");
    k.innerHTML = KNOPPEN.map((l, g) => `<button type="button" class="fc-rb fc-r${g + 1}${g === voorstel ? " fc-voorstel" : ""}" data-actie="beoordeel" data-g="${g}" aria-keyshortcuts="${g + 1}"><span class="fc-lb">${l}</span>${
      f.extra ? "" : `<span class="fc-iv">${ivText(preview(c, g, Date.now(), instellingen().retentie))}</span>`}</button>`).join("");
    $(`[data-g="${voorstel}"]`, vak).focus({ preventScroll: true });
  }

  function beoordeel(g) {
    if (!f.open || !f.rij.length) return;
    const item = f.rij.shift(), p = prog(modId), oud = p.cards[item.key];
    f.undo.push({ item, oud, was0: g === 0, extra: f.extra });
    if (!f.extra) {
      p.cards[item.key] = srsGrade(oud, g, Date.now(), instellingen().retentie);
      bewaar(modId);
      noteerDag({ n: 1, nieuw: oud ? 0 : 1 });
    }
    if (g === 0) f.rij.splice(Math.min(f.rij.length, 3), 0, item); else { f.klaar++; f.gehad.push(item); }
    teken();
  }

  function undo() {
    const u = f.undo.pop(); if (!u) return;
    if (!u.extra) {
      const p = prog(modId), k = u.item.key;
      if (u.oud) p.cards[k] = u.oud; else delete p.cards[k];
      (p.terug ||= {})[k] = Date.now();
      bewaar(modId);
      noteerDag({ n: -1, nieuw: u.oud ? 0 : -1 });
    }
    if (u.was0) { const i = f.rij.findIndex(x => x.key === u.item.key); if (i >= 0) f.rij.splice(i, 1); }
    else { f.klaar--; f.gehad.pop(); }
    f.rij.unshift(u.item);
    teken(); say("Laatste beoordeling ongedaan gemaakt");
  }

  function klaar() {
    const t = telling(plaatjes, prog(modId).cards), nog = t.due + t.nieuw;
    vak.innerHTML = `<section class="fc-card" aria-labelledby="pf-klaar"><div class="fc-card-b">
        <h2 class="fc-qtext" id="pf-klaar" tabindex="-1">Klaar voor nu</h2>
        <p class="fc-atext fc-klaar-p">${f.klaar ? `${meer(f.klaar, "naam", "namen")} geoefend.` : "Er staat niets klaar."}${t.nieuw ? ` Nog ${meer(t.nieuw, "nieuwe naam", "nieuwe namen")}.` : ""}${t.volgende ? ` Volgende herhaling: ${wanneer(t.volgende)}.` : ""}</p></div>
      <div class="fc-rate fc-rate-knoppen">
        ${nog ? `<button type="button" class="fc-btn fc-btn-p" data-actie="verder">Verder oefenen</button>` : ""}
        <button type="button" class="fc-btn${nog ? "" : " fc-btn-p"}" data-actie="nogmaals">Nog een keer, telt niet mee</button>
        ${f.undo.length ? `<button type="button" class="fc-btn" data-actie="undo">↶ Laatste terug</button>` : ""}
        <a class="fc-btn" href="${link("plaatjes")}">Naar het overzicht</a></div></section>`;
    $("#pf-klaar", vak).focus({ preventScroll: true });
    if (f.klaar) confetti($("h2", vak));
  }
  const opnieuw = (rij, extra) => { Object.assign(f, { rij, extra, klaar: 0, gehad: [], undo: [] }); teken(); };

  acties(main, {
    toon: toonAntwoord, beoordeel: el => beoordeel(+el.dataset.g), undo,
    modus: el => {
      modus = el.dataset.m;
      for (const k of $$("[data-actie=modus]", main)) k.setAttribute("aria-pressed", String(k === el));
      tekenFiguur();
    },
    verder: () => opnieuw(bouwRij(plaatjes, prog(modId).cards, { nieuw: een ? Infinity : NIEUW_PER_SESSIE }), false),
    nogmaals: () => opnieuw(shuffle(f.gehad.length ? f.gehad : kaartenVan(plaatjes)), true)
  }, signal);
  smalMq.addEventListener("change", tekenFiguur, { signal });
  document.addEventListener("keydown", e => {
    if (e.target.closest?.("input,select,textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
    if (!f.open && (e.key === " " || e.key === "Enter")) {
      if (e.target.closest?.("button,a,summary,label") || !f.rij.length) return;
      e.preventDefault(); toonAntwoord();
    }
    else if (f.open && ["1", "2", "3", "4"].includes(e.key)) { e.preventDefault(); beoordeel(+e.key - 1); }
    else if (e.key === "z") undo();
  }, { signal });
  teken();
}
