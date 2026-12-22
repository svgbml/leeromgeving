// Celverkenner (module "De cel"): drie cellen verkennen, inzoomen op een structuur, missies doen
// en de cellen vergelijken. Gegevens en nakijken: src/domain/cel.js; tekeningen: src/ui/cel-teken.js.
import { esc } from "../domain/text.js";
import { app } from "../core/store.js";
import { $, acties, say } from "../core/dom.js";
import { link, zetParams } from "../core/router.js";
import { confetti } from "../ui/motion.js";
import { CELLEN, GROEPEN, STRUCTUREN, MISSIES, structuur, structurenVan, missie, kijkNa } from "../domain/cel.js";
import { celSvg, zoomSvg } from "../ui/cel-teken.js";

const SLEUTEL = "leeromgeving:cel:missies";
const lees = () => { try { const l = JSON.parse(localStorage.getItem(SLEUTEL) || "[]"); return new Set(Array.isArray(l) ? l.filter(id => missie(id)) : []); } catch { return new Set(); } };
const bewaar = s => { try { localStorage.setItem(SLEUTEL, JSON.stringify([...s])); } catch {} };

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod, gedaan = lees();
    let cel = CELLEN.some(c => c.id === params.cel) ? params.cel : "dier";
    let sel = structurenVan(cel).some(s => s.id === params.deel) ? params.deel : "";
    let bezig = null, stap = 0, terug = null; // lopende missie, stap, laatste reactie
    let namen = !matchMedia("(max-width: 700px)").matches;

    main.innerHTML = `<div class="ce">
      <div class="ce-head"><div><h1 style="view-transition-name:titel">Celverkenner</h1>
        <p class="ce-mute"><span style="view-transition-name:mod-${esc(m.id)}">${esc(m.titel)}</span> · les 1, 3, 4 en 7 · klik op een structuur om te zien wat die doet</p></div></div>
      <div class="ce-seg" role="group" aria-label="Kies een cel" id="ce-cellen"></div>
      <section class="ce-box ce-mis" aria-labelledby="ce-mh"><div class="ce-box-h"><h2 id="ce-mh">Missies</h2><span class="ce-mute" id="ce-mstand"></span></div><div id="ce-missie"></div></section>
      <div class="ce-werk">
        <section class="ce-box" aria-labelledby="ce-th"><div class="ce-box-h"><h2 id="ce-th"></h2>
          <label class="ce-vink"><input type="checkbox" data-invoer="namen"> Namen tonen</label></div>
          <div id="ce-doek" class="ce-doek"></div><div id="ce-knoppen" class="ce-knoppen"></div></section>
        <section class="ce-box ce-detail" id="ce-detail" aria-label="Uitleg"></section>
      </div>
      <section class="ce-box" aria-labelledby="ce-vh"><div class="ce-box-h"><h2 id="ce-vh">Vergelijk de drie cellen</h2></div>
        <ul class="ce-verg">${STRUCTUREN.map(s => `<li><button type="button" class="ce-link" data-actie="naar" data-id="${s.id}">${esc(s.naam)}</button><span class="ce-in">${CELLEN.map(c => {
          const ja = s.cellen.includes(c.id); return `<span class="${ja ? "ja" : "nee"}">${ja ? "✓" : "–"} ${{ dier: "Dier", plant: "Plant", bacterie: "Bacterie" }[c.id]}<span class="visually-hidden">: ${ja ? "ja" : "nee"}</span></span>`; }).join("")}</span></li>`).join("")}</ul></section>
    </div>`;

    const detail = () => {
      const s = structuur(sel), c = CELLEN.find(x => x.id === cel);
      // Tijdens een missie verklapt de uitleg het antwoord: dan staat hier alleen de reactie.
      if (bezig) return `<div class="ce-box-h"><h2>Zoek en wijs aan</h2></div><div class="ce-blk">${terug
        ? `<p class="ce-terug ${terug.goed ? "goed" : "fout"}"><b>${terug.goed ? "Goed." : terug.hint ? "Het antwoord." : "Niet deze."}</b> ${esc(terug.tekst)}</p>` : `<p>Wijs de structuur aan in de tekening, of kies hem met de knoppen eronder.</p>`}</div>`;
      if (!s) return `<div class="ce-box-h"><h2>${esc(c.naam)}</h2></div><div class="ce-blk"><p>${esc(c.kort)}. Grootte: ${esc(c.maat)}.</p><p>Klik op een structuur voor de uitleg. Bij de grote organellen zie je ook hoe ze er van binnen uitzien.</p></div>`;
      return `<div class="ce-box-h"><h2>${esc(s.naam)}</h2><span class="ce-tag">${esc(GROEPEN[s.groep])}</span></div>
        ${zoomSvg(s.zoom)}
        <div class="ce-blk"><h3>Wat het is</h3><p>${esc(s.wat)}</p></div>
        <div class="ce-blk"><h3>Wat het doet</h3><p>${esc(s.doet)}</p></div>
        <div class="ce-blk ce-let"><h3>Let op</h3><p>${esc(s.valkuil)}</p></div>
        <div class="ce-blk ce-mute"><p>${esc(s.maat[0].toUpperCase() + s.maat.slice(1))}. Komt voor in: ${s.cellen.map(id => esc(CELLEN.find(x => x.id === id).naam.toLowerCase())).join(", ")}.</p>
          ${s.kaart ? `<p><a href="${link("begrippen", { id: s.kaart })}">Bekijk de kaart over ${esc(s.naam.toLowerCase())}</a></p>` : ""}</div>`;
    };
    const missieHtml = () => {
      if (!bezig) return `<div class="ce-mlijst">${MISSIES.map(x => `<button type="button" class="ce-mk" data-actie="start" data-id="${x.id}"><b>${gedaan.has(x.id) ? "✓ " : ""}${esc(x.titel)}</b>
        <span>${esc(CELLEN.find(c => c.id === x.cel).naam)} · ${x.stappen.length} stappen${gedaan.has(x.id) ? " · gelukt" : ""}</span></button>`).join("")}</div>`;
      const af = stap >= bezig.stappen.length;
      return `<div class="ce-blk"><p><b>${esc(bezig.titel)}.</b> ${esc(bezig.intro)}</p>
        <ol class="ce-stap">${bezig.stappen.slice(0, stap + 1).map((s, i) => `<li${i === stap ? ' class="nu"' : ""}>${esc(s.vraag)}${i < stap ? ` <b>${esc(structuur(s.id).naam)}.</b> <span class="ce-mute">${esc(s.uitleg)}</span>` : ""}</li>`).join("")}</ol>
        ${af ? `<p class="ce-terug goed"><b>Missie gelukt.</b> Je hebt alle stappen gevonden.</p>` : ""}
        <p class="ce-rij">${af ? "" : `<button type="button" class="btn btn-klein" data-actie="hint">Laat het antwoord zien</button>`}<button type="button" class="btn btn-klein" data-actie="stop">${af ? "Kies een andere missie" : "Stop met deze missie"}</button></p></div>`;
    };
    function teken() {
      const c = CELLEN.find(x => x.id === cel), toonNamen = namen && !bezig;
      $("#ce-cellen", main).innerHTML = CELLEN.map(x => `<button type="button" data-actie="cel" data-id="${x.id}" aria-pressed="${x.id === cel}"${bezig && x.id !== cel ? " disabled" : ""}>${esc(x.naam)}</button>`).join("");
      $("#ce-mstand", main).textContent = `${gedaan.size} van ${MISSIES.length} gelukt`;
      $("#ce-missie", main).innerHTML = missieHtml();
      $("#ce-th", main).textContent = c.naam;
      const vink = $("[data-invoer=namen]", main); vink.checked = toonNamen; vink.disabled = !!bezig;
      $("#ce-doek", main).innerHTML = celSvg(cel, { sel: bezig ? "" : sel, namen: toonNamen, goed: terug?.goed ? terug.id : "", fout: terug && !terug.goed ? terug.id : "" });
      $("#ce-knoppen", main).innerHTML = structurenVan(cel).map(s => `<button type="button" data-actie="kies" data-id="${s.id}" aria-pressed="${!bezig && s.id === sel}">${esc(s.naam)}</button>`).join("");
      $("#ce-detail", main).innerHTML = detail();
    }
    // Na opnieuw tekenen staat de focus weer op dezelfde knop, anders raakt het toetsenbord zijn plek kwijt.
    const hertekenen = (vak, kiezer) => { const had = vak && $(vak, main)?.contains(document.activeElement); teken(); if (had) (main.querySelector(`${vak} ${kiezer}`) || main).focus({ preventScroll: true }); };
    const kies = id => {
      if (!bezig) { sel = id; zetParams({ cel, deel: id }); hertekenen("#ce-knoppen", `[data-id="${id}"]`); say(`${structuur(id).naam}. ${structuur(id).doet}`); return; }
      if (stap >= bezig.stappen.length) return;
      const r = kijkNa(bezig, stap, id); terug = { ...r, id };
      if (r.goed) stap++;
      if (r.klaar) { gedaan.add(bezig.id); bewaar(gedaan); }
      hertekenen("#ce-knoppen", `[data-id="${id}"]`); say(`${r.goed ? "Goed." : "Niet deze."} ${r.tekst}`);
      if (r.klaar) confetti($("#ce-mh", main));
    };
    acties(main, {
      cel: el => { cel = el.dataset.id; if (!structuur(sel)?.cellen.includes(cel)) sel = ""; zetParams({ cel, deel: sel }); hertekenen("#ce-cellen", `[data-id="${cel}"]`); },
      kies: el => kies(el.dataset.id),
      namen: el => { namen = el.checked; teken(); },
      naar: el => { const s = structuur(el.dataset.id); bezig = null; terug = null; if (!s.cellen.includes(cel)) cel = s.cellen[0]; sel = s.id; zetParams({ cel, deel: sel }); teken(); $("#ce-th", main).scrollIntoView({ block: "start" }); say(`${s.naam}. ${s.doet}`); },
      start: el => { bezig = missie(el.dataset.id); cel = bezig.cel; stap = 0; terug = null; sel = ""; zetParams({ cel }); hertekenen("#ce-missie", "button"); say(bezig.stappen[0].vraag); },
      hint: () => { const s = bezig.stappen[stap]; terug = { goed: false, hint: true, id: "", tekst: `Het antwoord is: ${structuur(s.id).naam}. ${s.uitleg}` }; teken(); $("[data-actie=hint]", main)?.focus({ preventScroll: true }); say(terug.tekst); },
      stop: () => { bezig = null; terug = null; hertekenen("#ce-missie", "button"); }
    }, signal);
    zetUpdate(p => { if (bezig) return; if (CELLEN.some(c => c.id === p.cel)) cel = p.cel; sel = structurenVan(cel).some(s => s.id === p.deel) ? p.deel : ""; teken(); });
    teken();
  }
};
