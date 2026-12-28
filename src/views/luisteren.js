// Luisteren (#106): flashcards als audio, voor in de trein. De browser leest de vraag voor, laat een
// pauze om zelf te antwoorden en leest dan het antwoord. Verandert niets aan het herhaalschema; alleen
// "Wist ik niet" zet een kaart in het foutenboek (de foutenronde van de flashcards).
import { esc, rich, plain, shuffle } from "../domain/text.js";
import { slideVolgorde, basisId } from "../domain/kaarten.js";
import { foutSleutels } from "../domain/fouten.js";
import { spreekTekst } from "../domain/spraak.js";
import { app, prog, bewaar, instellingen, zetInstelling } from "../core/store.js";
import { $, acties, say, toast } from "../core/dom.js";
import { zetParams } from "../core/router.js";
import { kanSpreken, laadStemmen, lees, stil } from "../ui/spreker.js";

const BRONNEN = [["klaar", "Klaarstaande en nieuwe kaarten"], ["fouten", "Alleen fouten"], ["ster", "Alleen gemarkeerd"], ["alles", "Alle kaarten"]];
const STD = { pauze: 5, tempo: 1, aantal: 20, stem: "", door: false };

// Stil geluidje in een lus: daardoor toont de telefoon bedieningsknoppen en werken de knoppen van een koptelefoon.
function stilGeluid() {
  const n = 8000 * 6, b = new DataView(new ArrayBuffer(44 + n)), s = (p, t) => [...t].forEach((c, i) => b.setUint8(p + i, c.charCodeAt(0)));
  s(0, "RIFF"); b.setUint32(4, 36 + n, true); s(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); s(36, "data"); b.setUint32(40, n, true);
  for (let i = 0; i < n; i++) b.setUint8(44 + i, 128);
  const url = URL.createObjectURL(new Blob([b], { type: "audio/wav" })), a = new Audio(url);
  a.loop = true;
  return { speel: () => a.play().catch(() => {}), pauze: () => a.pause(), weg: () => { a.pause(); URL.revokeObjectURL(url); } };
}

export default {
  async mount({ main, params, signal }) {
    const cfg = { ...STD, ...(instellingen().luisteren || {}) };
    const f = { bron: BRONNEN.some(([b]) => b === params.bron) ? params.bron : "klaar", les: params.les || "" };
    const lessen = [...new Set(app.gen.toetsbareKaarten.map(b => b.les).filter(Boolean))]
      .sort((a, b) => (+(a.match(/\d+/)?.[0] || 0)) - (+(b.match(/\d+/)?.[0] || 0)));
    if (!lessen.includes(f.les)) f.les = "";
    let rij = [], i = 0, speelt = false, fase = "", beurt = null, wakker = null, geluid = null, stemmen = [];

    main.innerHTML = `<div class="tr lu">
      <header class="tr-head"><h1 style="view-transition-name:titel">Luisteren</h1>
        <p class="tr-sub">${esc(app.mod.titel)} · vraag, pauze, antwoord. Je herhaalschema verandert niet.</p></header>
      ${kanSpreken() ? "" : `<p class="tr-let" role="alert">Deze browser kan geen tekst voorlezen. Probeer Chrome, Edge of Safari.</p>`}
      <p class="tr-let" id="lu-stemfout" role="status" hidden></p>
      <section class="tr-box lu-speler" aria-label="Speler">
        <p class="lu-nr" id="lu-nr"></p>
        <div class="lu-tekst" id="lu-tekst"></div>
        <div class="lu-balk" aria-hidden="true"><span id="lu-balk"></span></div>
        <div class="lu-knoppen">
          <button type="button" class="tr-btn" data-actie="vorige">Vorige</button>
          <button type="button" class="tr-btn tr-btn-p lu-speel" data-actie="speel" id="lu-speel">Start</button>
          <button type="button" class="tr-btn" data-actie="volgende">Volgende</button>
        </div>
        <div class="lu-knoppen"><button type="button" class="tr-btn" data-actie="fout">Wist ik niet</button>
          <button type="button" class="tr-btn" data-actie="donker">Zwart scherm</button></div>
      </section>
      <section class="tr-box" aria-labelledby="lu-inst"><h2 id="lu-inst">Wat en hoe</h2>
        <div class="tr-velden">
          <label>Kaarten<select data-wijzig="bron">${BRONNEN.map(([b, t]) => `<option value="${b}"${b === f.bron ? " selected" : ""}>${t}</option>`).join("")}</select></label>
          <label>Les<select data-wijzig="les"><option value="">Alle lessen</option>${lessen.map(l => `<option${l === f.les ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>
          <label>Aantal<select data-wijzig="aantal">${[10, 20, 40, 80].map(n => `<option${n === cfg.aantal ? " selected" : ""}>${n}</option>`).join("")}</select></label>
          <label>Pauze voor je antwoord<select data-wijzig="pauze">${[2, 5, 8, 12, 20].map(n => `<option value="${n}"${n === cfg.pauze ? " selected" : ""}>${n} seconden</option>`).join("")}</select></label>
          <label>Snelheid<select data-wijzig="tempo">${[[0.8, "Rustig"], [1, "Normaal"], [1.2, "Vlot"], [1.5, "Snel"]].map(([v, t]) => `<option value="${v}"${v === cfg.tempo ? " selected" : ""}>${t}</option>`).join("")}</select></label>
          <label>Stem<select data-wijzig="stem" id="lu-stem"><option value="">Automatisch</option></select></label>
        </div>
        <label class="tr-vink"><input type="checkbox" data-wijzig="door"${cfg.door ? " checked" : ""}> Blijf herhalen tot ik stop</label>
        <details class="tr-meer"><summary>Tips voor onderweg</summary><ul>
          <li>Laat het scherm aan: veel telefoons stoppen met voorlezen zodra het scherm op slot gaat. De app houdt het scherm zelf wakker tijdens het afspelen; met Zwart scherm kost dat minder stroom en kun je niet per ongeluk iets aantikken.</li>
          <li>Een stem met "op dit apparaat" werkt zonder internet. Andere stemmen hebben verbinding nodig en sturen de kaarttekst naar de maker van de browser.</li>
          <li>Open de module een keer met internet, dan staan de kaarten klaar voor onderweg.</li></ul></details>
      </section>
      <div class="lu-zwart" id="lu-zwart" role="dialog" aria-modal="true" aria-label="Zwart scherm" hidden><button type="button" data-actie="licht">Tik om terug te gaan</button></div>
    </div>`;

    const bouw = () => {
      const p = prog(), nu = Date.now();
      let ks = app.gen.toetsbareKaarten.filter(b => !f.les || b.les === f.les);
      if (f.bron === "ster") ks = ks.filter(b => p.sterren[b.id]);
      if (f.bron === "fouten") {
        const op = new Map(ks.map(b => [b.id, b]));
        ks = [...new Set(foutSleutels(p.fouten, k => op.has(basisId(k))).map(basisId))].map(id => op.get(id));
      } else if (f.bron === "klaar") {
        ks = [...shuffle(ks.filter(b => p.cards[b.id]?.due <= nu)), ...slideVolgorde(ks.filter(b => !p.cards[b.id]))];
      } else ks = shuffle(ks);
      rij = ks.slice(0, cfg.aantal); i = 0;
    };
    const kaart = () => rij[i];
    function teken() {
      const b = kaart();
      $("#lu-nr", main).textContent = rij.length ? `Kaart ${i + 1} van ${rij.length}${fase ? ` · ${fase}` : ""}` : "";
      $("#lu-tekst", main).innerHTML = !b ? `<p>${f.bron === "fouten" ? "Geen fouten in deze keuze." : f.bron === "ster" ? "Geen gemarkeerde kaarten in deze keuze." : "Er staan geen kaarten klaar. Kies Alle kaarten om toch te luisteren."}</p>`
        : `<h2>${rich(b.begrip)}</h2>${fase === "antwoord" ? `<div class="lu-antw">${rich(b.uitleg)}</div>` : ""}`;
      $("#lu-balk", main).style.width = `${rij.length ? (i + (fase === "antwoord" ? 1 : 0)) / rij.length * 100 : 0}%`;
      $("#lu-speel", main).textContent = speelt ? "Pauze" : i || fase ? "Verder" : "Start";
      for (const k of main.querySelectorAll(".lu-knoppen button:not([data-actie=donker])")) k.disabled = !b || !kanSpreken();
      if ("mediaSession" in navigator && b && typeof MediaMetadata === "function") {
        navigator.mediaSession.metadata = new MediaMetadata({ title: plain(b.begrip), artist: app.mod.titel, album: "Leeromgeving BML" });
        navigator.mediaSession.playbackState = speelt ? "playing" : "paused";
      }
    }
    const wacht = (ms, sig) => new Promise(r => { const t = setTimeout(() => r(true), ms); sig.addEventListener("abort", () => { clearTimeout(t); r(false); }, { once: true }); });
    async function houdWakker(aan) {
      try {
        if (aan && !wakker && document.visibilityState === "visible") {
          const w = await navigator.wakeLock?.request("screen");
          if (!speelt) return void w?.release();
          wakker = w || null; wakker?.addEventListener("release", () => (wakker = null));
        } else if (!aan) { const w = wakker; wakker = null; await w?.release(); }
      } catch { wakker = null; }
    }
    function stop() { speelt = false; beurt?.abort(); beurt = null; stil(); geluid?.pauze(); houdWakker(false); }
    async function speel() {
      if (!rij.length || !kanSpreken()) return;
      beurt?.abort(); stil();
      const c = beurt = new AbortController(), sig = c.signal;
      speelt = true; geluid ||= stilGeluid(); geluid.speel(); houdWakker(true);
      while (!sig.aborted) {
        const b = kaart(), opt = { tempo: cfg.tempo, signal: sig, stem: stemmen.find(s => s.voiceURI === cfg.stem) || null };
        fase = "vraag"; teken();
        if (!await lees(spreekTekst(b.begrip), opt)) break;
        fase = "denk na"; teken();
        if (!await wacht(cfg.pauze * 1000, sig)) return;
        fase = "antwoord"; teken();
        if (!await lees(spreekTekst(b.uitleg), opt) || !await wacht(1200, sig)) break;
        if (i + 1 >= rij.length) {
          if (cfg.door) { i = 0; continue; }
          i = 0; fase = ""; stop(); teken(); say("Klaar, alle kaarten zijn voorgelezen"); toast("Klaar. Alle kaarten zijn voorgelezen."); return;
        }
        i++;
      }
      // Niet door jou afgebroken maar door de browser: netjes op pauze.
      if (!sig.aborted) { stop(); fase = ""; teken(); toast("Voorlezen is gestopt. Druk op Verder."); }
    }
    const naar = d => { if (!rij.length) return; i = (i + d + rij.length) % rij.length; fase = ""; if (speelt) speel(); else teken(); };
    const wissel = () => { if (speelt) { stop(); fase = ""; teken(); } else speel(); };
    const zet = (k, v) => { cfg[k] = v; zetInstelling("luisteren", { ...cfg }); };
    const opnieuw = () => { stop(); fase = ""; bouw(); teken(); zetParams({ bron: f.bron === "klaar" ? "" : f.bron, les: f.les }); };
    const zwart = aan => { const z = $("#lu-zwart", main); z.hidden = !aan; if (aan) $("button", z).focus(); else $("[data-actie=donker]", main).focus(); };

    acties(main, {
      speel: wissel, vorige: () => naar(-1), volgende: () => naar(1),
      fout: () => { const b = kaart(); prog().fouten[b.id] = new Date().toISOString(); bewaar(); toast("Staat in de foutenronde van de flashcards."); say("In het foutenboek gezet"); },
      donker: () => zwart(true), licht: () => zwart(false),
      bron: el => { f.bron = el.value; opnieuw(); }, les: el => { f.les = el.value; opnieuw(); },
      aantal: el => { zet("aantal", +el.value); opnieuw(); }, pauze: el => zet("pauze", +el.value), tempo: el => zet("tempo", +el.value),
      stem: el => zet("stem", el.value), door: el => zet("door", el.checked)
    }, signal);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && !$("#lu-zwart", main).hidden) return zwart(false);
      if (e.target.closest?.("input,select,textarea,button,a,summary") || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === " ") { e.preventDefault(); wissel(); } else if (e.key === "ArrowRight") naar(1); else if (e.key === "ArrowLeft") naar(-1);
    }, { signal });
    // De schermvergrendeling vervalt als je even naar een andere app gaat.
    document.addEventListener("visibilitychange", () => { if (speelt && document.visibilityState === "visible") houdWakker(true); }, { signal });
    const media = { play: () => { if (!speelt) speel(); }, pause: () => { if (speelt) wissel(); }, nexttrack: () => naar(1), previoustrack: () => naar(-1) };
    if ("mediaSession" in navigator) for (const [k, fn] of Object.entries(media)) try { navigator.mediaSession.setActionHandler(k, fn); } catch {}
    signal.addEventListener("abort", () => {
      stop(); geluid?.weg();
      if ("mediaSession" in navigator) { for (const k of Object.keys(media)) try { navigator.mediaSession.setActionHandler(k, null); } catch {} navigator.mediaSession.metadata = null; }
    });
    bouw(); teken();

    stemmen = (await laadStemmen()).filter(s => /^nl/i.test(s.lang));
    if (signal.aborted) return;
    $("#lu-stem", main).insertAdjacentHTML("beforeend", stemmen.map(s => `<option value="${esc(s.voiceURI)}"${s.voiceURI === cfg.stem ? " selected" : ""}>${esc(s.name)}${s.localService ? " (op dit apparaat)" : " (via internet)"}</option>`).join(""));
    if (kanSpreken() && !stemmen.length) {
      const w = $("#lu-stemfout", main); w.hidden = false;
      w.textContent = "Er staat geen Nederlandse stem op dit apparaat, dus de uitspraak kan vreemd klinken. Installeer een Nederlandse stem bij de spraakinstellingen van je telefoon of computer.";
    }
  }
};
