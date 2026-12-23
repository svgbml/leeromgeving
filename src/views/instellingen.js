// Instellingen: leren, toetsen, weergave, synchroniseren en app.
//
// Opmaak: ontwerp IN-A "Configuratiescherm". Links een inhoudsopgave, rechts per sectie een vlak
// met regels van drie kolommen: naam, uitleg, bediening. Keuzes met weinig opties zijn
// keuzerondjes (zichtbaar in één oogopslag), lange lijsten blijven een keuzelijst.
import { esc } from "../domain/text.js";
import { app, instellingen, zetInstelling, fetchData, laadToetsbank } from "../core/store.js";
import { $, $$, acties, toast, say, download, datumTijd } from "../core/dom.js";
import { mapMogelijk, kiesMap, ontkoppelMap, syncMap, zetGist, syncGist, syncStatus } from "../core/sync.js";
import { installeerbaar, installeer } from "../core/pwa.js";
import { open as kluisOpen, sluit as kluisSluit } from "../core/kluis.js";
import { meldingen, wisMelding, wisMeldingen, alsTekst, openstaand, verstuurOpenstaand, verzendenMogelijk } from "../domain/meldingen.js";
import { SNELTOETSEN } from "../ui/sneltoetsen.js";
import { zetBeweging, bewegingKeuze } from "../ui/motion.js";

// Thema en animaties staan los van de andere instellingen in localStorage: index.html leest ze vóór het tekenen.
const THEMA = "leeromgeving:thema";
const lees = k => { try { return localStorage.getItem(k) || ""; } catch { return ""; } };
const zetThema = v => {
  try { v ? localStorage.setItem(THEMA, v) : localStorage.removeItem(THEMA); } catch {}
  const t = v === "systeem" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : v === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", t);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", t === "dark" ? "#0f1620" : "#17212b");
};

const tijd = t => t ? new Date(t).toLocaleString("nl-NL", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }) : "nog niet";

// Eén regel: naam, uitleg, bediening.
const regel = (lb, ux, ctl) => `<div class="ins-rw"><p class="ins-lb">${lb}</p><p class="ins-ux">${ux}</p>${ctl}</div>`;

// Keuzelijst bij een instelling.
const lijst = (k, id, opties) => `<div class="ins-ctl"><select id="${id}" data-wijzig="zet" data-k="${k}">${opties.map(([v, l]) =>
  `<option value="${v}"${String(instellingen()[k]) === String(v) ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></div>`;

// Keuzerondjes. `soort` is "seg" (knoppenbalk) of "opts" (lijst). `wijzig`/`nu` voor keuzes die
// niet in de gewone instellingen staan (thema, animaties).
const rondjes = (soort, naam, labelId, opties, { k, wijzig = "zet", nu = String(instellingen()[k]) } = {}) =>
  `<fieldset class="ins-${soort} ins-ctl" aria-labelledby="${labelId}">${opties.map(([v, l, klein]) =>
    `<label><input type="radio" name="${naam}" value="${v}" data-wijzig="${wijzig}"${k ? ` data-k="${k}"` : ""}${
      nu === String(v) ? " checked" : ""}>${klein ? `<span>${esc(l)}<small>${esc(klein)}</small></span>` : esc(l)}</label>`).join("")}</fieldset>`;

// Vinkje met naam en uitleg.
const vink = (k, id, naam, uitleg = "") => regel(
  `<label for="${id}">${naam}</label>`,
  uitleg ? `<span id="${id}-u">${uitleg}</span>` : "",
  `<div class="ins-ctl"><span class="ins-ck"><input type="checkbox" id="${id}" data-wijzig="zet" data-k="${k}"${
    instellingen()[k] ? " checked" : ""}${uitleg ? ` aria-describedby="${id}-u"` : ""}></span></div>`);

const SECTIES = [
  ["ins-leren", "Leren"], ["ins-oefentoets", "Oefentoets"], ["ins-weergave", "Weergave"],
  ["ins-sync", "Synchroniseren"], ["ins-meldingen", "Meldingen"], ["ins-lesmateriaal", "Lesmateriaal"],
  ["ins-app", "App en offline"], ["ins-sneltoetsen", "Sneltoetsen"]
];

const IC = {
  info: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7 6v4M7 4v.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  map: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 3.5h5l1.5 2h6.5v7.5h-13z" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  open: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="7" width="11" height="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 7V4.5a3 3 0 0 1 5.8-1" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`,
  dicht: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2.5" y="7" width="11" height="7.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 7V4.5a3 3 0 0 1 6 0V7" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`
};

export default {
  async mount({ main, signal }) {
    let kluis = await kluisOpen();
    if (signal.aborted) return;
    let huidig = SECTIES[0][0], eerste = true;

    const teken = () => {
      const s = syncStatus(), meld = meldingen(), wacht = openstaand();
      const scrollY = window.scrollY;
      main.innerHTML = `<div class="ins">
        <div class="ins-head"><div>
          <h1 style="view-transition-name:titel">Instellingen</h1>
          <p class="ins-sub">Alles wordt in deze browser bewaard.</p>
        </div></div>

        <div class="ins-lay">
          <nav class="ins-toc" aria-label="Secties van Instellingen"><ul>${SECTIES.map(([id, naam]) =>
            `<li><button type="button" data-actie="naar" data-doel="${id}"${id === huidig ? ` aria-current="true"` : ""}>${naam}</button></li>`).join("")}</ul></nav>

          <div>
            <section class="ins-box" id="ins-leren" aria-labelledby="ins-h-leren">
              <div class="ins-box-h"><h2 id="ins-h-leren" tabindex="-1">Leren</h2></div>
              ${regel(`<label for="ins-doel">Dagdoel</label>`, "Herhalingen per dag",
                lijst("doel", "ins-doel", [[10, "10"], [20, "20"], [30, "30"], [50, "50"], [80, "80"], [120, "120"]]))}
              ${regel(`<span id="ins-l-ret">Hoe goed wil je het onthouden?</span>`, "",
                rondjes("opts", "ins-retentie", "ins-l-ret", [[0.85, "85% (minder herhalingen)"], [0.9, "90% (aanbevolen)"], [0.95, "95% (meer herhalingen)"]], { k: "retentie" }))}
              ${regel(`<span id="ins-l-richting">Kaartrichting</span>`, "",
                rondjes("opts", "ins-richting", "ins-l-richting", [["voor", "Begrip → uitleg"], ["achter", "Uitleg → begrip"], ["beide", "Beide richtingen"]], { k: "richting" }))}
              ${regel(`<span id="ins-l-volg">Volgorde van nieuwe kaarten</span>`, "",
                rondjes("seg", "ins-volgorde", "ins-l-volg", [["slides", "Zoals in de lessen en slides"], ["willekeurig", "Willekeurig"]], { k: "volgorde" }))}
              ${vink("cloze", "ins-cloze", "Invulkaarten", "Vetgedrukte woorden in de uitleg worden een gat om in te vullen")}
              ${vink("typen", "ins-typen", "Antwoord typen", "Bij omgekeerde kaarten en invulkaarten (typfouten mogen)")}
              ${vink("autolinks", "ins-autolinks", "Begrippen in een uitleg linken naar hun eigen kaart")}
              ${vink("videos", "ins-videos", "Knop voor video-uitleg tonen")}
              <p class="ins-nt">${IC.info}<span>Herhalen gebeurt met FSRS, het schema dat ook Anki gebruikt. Bestaande voortgang is overgenomen.</span></p>
            </section>

            <section class="ins-box" id="ins-oefentoets" aria-labelledby="ins-h-toets">
              <div class="ins-box-h"><h2 id="ins-h-toets" tabindex="-1">Oefentoets</h2></div>
              ${regel(`<span id="ins-l-norm">Normering</span>`, "",
                rondjes("opts", "ins-norm", "ins-l-norm", [["lineair", "Lineair: 1 + 9 × score"], ["cesuur", "Met cesuur (5,5 bij de cesuur)"]], { k: "norm" }))}
              ${regel(`<label for="ins-cesuur">Cesuur</label>`, "",
                lijst("cesuur", "ins-cesuur", [[50, "50%"], [55, "55%"], [60, "60%"], [65, "65%"], [70, "70%"]]))}
              ${vink("gokcorrectie", "ins-gok", "Gokcorrectie bij meerkeuze", "Verwachte gokpunten tellen niet mee")}
              ${vink("examen", "ins-examen", "Examensimulatie standaard aan")}
            </section>

            <section class="ins-box" id="ins-weergave" aria-labelledby="ins-h-weer">
              <div class="ins-box-h"><h2 id="ins-h-weer" tabindex="-1">Weergave</h2></div>
              ${regel(`<span id="ins-l-thema">Thema</span>`, "",
                rondjes("seg", "ins-thema", "ins-l-thema", [["", "Licht"], ["dark", "Donker"], ["systeem", "Zoals het systeem"]], { wijzig: "thema", nu: lees(THEMA) }))}
              ${regel(`<span id="ins-l-anim">Animaties</span>`, "",
                rondjes("seg", "ins-beweging", "ins-l-anim", [["", "Zoals het systeem"], ["aan", "Aan"], ["uit", "Uit"]], { wijzig: "beweging", nu: bewegingKeuze() }))}
              ${regel(`<span id="ins-l-grootte">Lettergrootte</span>`, "",
                rondjes("seg", "ins-grootte", "ins-l-grootte", [[90, "Klein"], [100, "Normaal"], [115, "Groot"], [130, "Extra groot"]], { k: "lettergrootte" }))}
              ${regel(`<span id="ins-l-font">Lettertype</span>`, "",
                rondjes("opts", "ins-font", "ins-l-font", [["plex", "Source Sans 3", "standaard"], ["atkinson", "Atkinson Hyperlegible", "extra duidelijke letters"], ["lexend", "Lexend", "rustig leesbaar, bij dyslexie"]], { k: "lettertype" }))}
              ${vink("contrast", "ins-contrast", "Hoog contrast")}
            </section>

            <section class="ins-box" id="ins-sync" aria-labelledby="ins-h-sync">
              <div class="ins-box-h"><h2 id="ins-h-sync" tabindex="-1">Synchroniseren tussen apparaten</h2></div>
              ${mapMogelijk() ? regel("Via een map",
                `Kies een map die al gesynchroniseerd wordt (OneDrive, Google Drive, Dropbox). De voortgang komt daar in <span class="ins-mono">leeromgeving-voortgang.json</span> en wordt vanzelf bijgewerkt. Werkt in Chrome en Edge op de computer.
                 <span class="ins-stat">${s.map ? `Gekoppeld aan map <strong>${esc(s.map)}</strong> · laatst ${tijd(s.mapTijd)}` : "Geen map gekoppeld."}</span>`,
                `<div class="ins-ctl"><div class="ins-acts">${s.map
                  ? `<button type="button" class="ins-btn" data-actie="syncMap">Nu synchroniseren</button><button type="button" class="ins-btn" data-actie="ontkoppel">Ontkoppelen</button>`
                  : `<button type="button" class="ins-btn" data-actie="kiesMap">${IC.map}Kies een map</button>`}</div></div>`)
              : regel("Via een map", "Deze browser kan geen map koppelen (dat kan in Chrome en Edge op de computer). Gebruik hieronder een GitHub Gist.", `<div class="ins-ctl"></div>`)}
              ${regel("Via GitHub Gist",
                `Maak op GitHub een <a href="https://github.com/settings/tokens/new?scopes=gist&description=Leeromgeving%20BML" target="_blank" rel="noopener">token met alleen de rechten “gist”</a> en plak die hier. De voortgang komt in een privé-gist. Het token blijft in deze browser; vul het op elk apparaat in.
                 <span class="ins-stat">${s.gistToken ? `Gekoppeld${s.gistId ? ` aan gist <span class="ins-mono">${esc(s.gistId)}</span>` : ""} · laatst ${tijd(s.gistTijd)}` : "Geen gist gekoppeld."}</span>`,
                `<div class="ins-ctl" data-form="gist">
                  <div class="ins-fld"><label for="gtoken">Token</label><input type="password" id="gtoken" autocomplete="off" placeholder="${s.gistToken ? "opgeslagen" : "ghp_… of github_pat_…"}"></div>
                  <div class="ins-fld"><label for="gid">Gist-id (leeg = nieuwe gist)</label><input type="text" id="gid" autocomplete="off" value="${esc(s.gistId || "")}"></div>
                  <div class="ins-acts"><button type="button" class="ins-btn ins-btn-p" data-actie="gist">Opslaan en synchroniseren</button>${
                    s.gistToken ? `<button type="button" class="ins-btn ins-btn-d ins-btn-s" data-actie="gistWeg">Token verwijderen</button>` : ""}</div>
                </div>`)}
              <p class="ins-msg" id="syncmsg" role="status"></p>
            </section>

            <section class="ins-box" id="ins-meldingen" aria-labelledby="ins-h-meld">
              <div class="ins-box-h"><h2 id="ins-h-meld" tabindex="-1">Meldingen</h2>${meld.length ? `<span class="ins-pill">${meld.length}</span>` : ""}</div>
              <p class="ins-intro">Wat je met “Meld een fout” opschrijft bij een kaart of een toetsvraag, komt
                hier te staan.${verzendenMogelijk()
                  ? " Een melding gaat ook naar degene die de kaarten onderhoudt; deze lijst is jouw eigen kopie."
                  : " Het blijft in deze browser: er gaat niets naar buiten."}</p>
              ${verzendenMogelijk() && wacht.length ? `<div class="ins-bar-acts"><p class="ins-wacht">${wacht.length === 1
                ? "Eén melding is nog niet verstuurd" : `${wacht.length} meldingen zijn nog niet verstuurd`} —
                dat gebeurt vanzelf zodra het weer lukt.</p>
                <button type="button" class="ins-btn ins-btn-s" data-actie="meldVerstuur">Nu opnieuw proberen</button></div>` : ""}
              ${meld.length ? `<ul class="ins-ml">${meld.map(m => `<li>
                  <div class="ins-when">${esc(datumTijd(m.tijd))}${m.module ? `<span>${esc(m.module)}</span>` : ""}${
                    verzendenMogelijk() ? `<span>${m.verstuurd ? "verstuurd" : "nog niet verstuurd"}</span>` : ""}</div>
                  <div class="ins-mt">
                    ${m.titel ? `<p><strong>${esc(m.titel)}</strong></p>` : ""}
                    <p>${esc(m.tekst)}</p>
                    ${m.context ? `<details><summary>Context</summary><pre class="ins-pre">${esc(m.context)}</pre></details>` : ""}
                  </div>
                  <button type="button" class="ins-btn ins-btn-s" data-actie="meldWeg" data-id="${esc(m.id)}">Verwijderen</button>
                </li>`).join("")}</ul>
                <div class="ins-bar-acts">
                  <div class="ins-acts"><button type="button" class="ins-btn ins-btn-s" data-actie="meldKopieer">Alles kopiëren</button>
                    <button type="button" class="ins-btn ins-btn-s" data-actie="meldDownload">Downloaden als tekst</button></div>
                  <button type="button" class="ins-btn ins-btn-d ins-btn-s" data-actie="meldAllesWeg">Alles verwijderen</button>
                </div>`
                : `<p class="ins-msg">Nog geen meldingen.</p>`}
              <p class="ins-msg" id="meldmsg" role="status"></p>
            </section>

            <section class="ins-box" id="ins-lesmateriaal" aria-labelledby="ins-h-les">
              <div class="ins-box-h"><h2 id="ins-h-les" tabindex="-1">Lesmateriaal</h2></div>
              <p class="ins-intro">De practicumhandleidingen en de beoordelingsformulieren staan versleuteld in
                de site. Je typt het wachtwoord één keer op dit apparaat; daarna blijft het open.</p>
              ${regel(kluis
                  ? `<span class="ins-unlock ins-open">${IC.open}<span>Het lesmateriaal is op dit apparaat ontgrendeld.</span></span>`
                  : `<span class="ins-unlock">${IC.dicht}<span>Nog niet ontgrendeld: de eerste handleiding die je opent, vraagt om het wachtwoord.</span></span>`,
                `Vergrendelen wist de sleutel uit deze browser. Doe dat op een computer die je met anderen deelt;
                  op je eigen laptop hoeft het niet. De sleutel gaat nooit mee in de synchronisatie.`,
                `<div class="ins-ctl">${kluis ? `<button type="button" class="ins-btn" data-actie="vergrendel">Vergrendelen</button>` : ""}</div>`)}
            </section>

            <section class="ins-box" id="ins-app" aria-labelledby="ins-h-app">
              <div class="ins-box-h"><h2 id="ins-h-app" tabindex="-1">App en offline</h2></div>
              ${installeerbaar()
                ? regel("App", "Zet de leeromgeving als app op je beginscherm of bureaublad.",
                    `<div class="ins-ctl"><button type="button" class="ins-btn ins-btn-p" data-actie="installeer">Installeren</button></div>`)
                : regel("App", "Installeren als app: in Chrome of Edge via het installatie-icoon in de adresbalk; op iPhone via Delen › Zet op beginscherm.", `<div class="ins-ctl"></div>`)}
              ${regel("Offline", "Modules worden offline bewaard zodra je ze opent.",
                `<div class="ins-ctl"><button type="button" class="ins-btn ins-btn-w" data-actie="offline">Alle modules nu offline beschikbaar maken</button>
                  <p class="ins-stat" id="offmsg" role="status"></p></div>`)}
            </section>

            <section class="ins-box" id="ins-sneltoetsen" aria-labelledby="ins-h-keys">
              <div class="ins-box-h"><h2 id="ins-h-keys" tabindex="-1">Sneltoetsen</h2></div>
              <table class="ins-keys">
                <thead><tr><th scope="col">Toets</th><th scope="col">Wat het doet</th></tr></thead>
                <tbody>${SNELTOETSEN.map(([t, w]) => `<tr><td><kbd>${t}</kbd></td><td>${w}</td></tr>`).join("")}</tbody>
              </table>
            </section>
          </div>
        </div>
      </div>`;
      if (!eerste) window.scrollTo(0, scrollY);
      eerste = false;
    };
    teken();

    // De inhoudsopgave volgt mee met de sectie die bovenaan in beeld is.
    const zetHuidig = id => {
      huidig = id;
      for (const b of $$(".ins-toc button", main)) {
        if (b.dataset.doel === id) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      }
    };
    if ("IntersectionObserver" in window) {
      const zicht = new Map();
      const io = new IntersectionObserver(items => {
        for (const it of items) zicht.set(it.target.id, it.isIntersecting);
        const eerste = SECTIES.find(([id]) => zicht.get(id));
        if (eerste) zetHuidig(eerste[0]);
      }, { rootMargin: "-10% 0px -60% 0px" });
      const kijk = () => { io.disconnect(); for (const [id] of SECTIES) { const el = $(`#${id}`, main); if (el) io.observe(el); } };
      kijk();
      const mo = new MutationObserver(kijk);
      mo.observe(main, { childList: true });
      signal.addEventListener("abort", () => { io.disconnect(); mo.disconnect(); });
    }

    const msg = (id, t) => { const el = $(id, main); if (el) el.textContent = t; say(t); };
    acties(main, {
      naar: el => {
        const doel = $(`#${el.dataset.doel}`, main);
        if (!doel) return;
        zetHuidig(el.dataset.doel);
        doel.scrollIntoView({ block: "start", behavior: document.documentElement.dataset.beweging === "aan" ? "smooth" : "auto" });
        $("h2", doel)?.focus({ preventScroll: true });
      },
      thema: el => { zetThema(el.value); say("Thema opgeslagen"); },
      beweging: el => { zetBeweging(el.value); say(el.value === "uit" ? "Animaties uit" : "Animaties opgeslagen"); },
      zet: el => {
        const k = el.dataset.k, v = el.type === "checkbox" ? el.checked : (isNaN(+el.value) ? el.value : +el.value);
        zetInstelling(k, v); app.flash = null; say("Opgeslagen");
      },
      kiesMap: async () => { try { const n = await kiesMap(); toast(`Gekoppeld aan ${esc(n)}`); teken(); } catch (e) { if (e.name !== "AbortError") msg("#syncmsg", `Koppelen mislukt: ${e.message}`); } },
      syncMap: async () => { const r = await syncMap({ vraag: true }).catch(e => ({ ok: false, reden: e.message })); msg("#syncmsg", r.ok ? `Gesynchroniseerd${r.gewijzigd.length ? `; bijgewerkt: ${r.gewijzigd.length} module(s)` : ""}.` : `Mislukt: ${r.reden}`); },
      ontkoppel: async () => { await ontkoppelMap(); teken(); },
      gist: async () => {
        const t = $("#gtoken", main).value.trim(), id = $("#gid", main).value.trim();
        if (t || id !== (syncStatus().gistId || "")) zetGist({ token: t || syncStatus().gistToken, id });
        msg("#syncmsg", "Bezig…");
        const r = await syncGist().catch(e => ({ ok: false, reden: e.message }));
        teken(); msg("#syncmsg", r.ok ? `Gesynchroniseerd${r.gewijzigd.length ? `; bijgewerkt: ${r.gewijzigd.length} module(s)` : ""}.` : `Mislukt: ${r.reden}`);
      },
      gistWeg: () => { zetGist({}); teken(); },
      vergrendel: () => { kluisSluit(); kluis = false; teken(); say("Het lesmateriaal is vergrendeld"); },
      meldWeg: el => { wisMelding(el.dataset.id); teken(); say("Melding verwijderd"); },
      meldVerstuur: async el => {
        el.disabled = true;
        msg("#meldmsg", "Bezig met versturen…");
        const { gelukt, mislukt } = await verstuurOpenstaand();
        teken();
        msg("#meldmsg", mislukt
          ? `${gelukt} verstuurd, ${mislukt} nog niet; het verzamelpunt is nu niet bereikbaar.`
          : `${gelukt === 1 ? "De melding is" : `Alle ${gelukt} meldingen zijn`} verstuurd.`);
      },
      meldAllesWeg: () => { wisMeldingen(); teken(); say("Alle meldingen verwijderd"); },
      meldDownload: () => download("meldingen.md", alsTekst(), "text/markdown"),
      meldKopieer: async () => {
        try { await navigator.clipboard.writeText(alsTekst()); msg("#meldmsg", "Gekopieerd naar het klembord."); }
        catch { msg("#meldmsg", "Kopiëren lukte niet; gebruik Downloaden als tekst."); }
      },
      installeer: async () => { await installeer(); teken(); },
      // Niet alleen de begrippen: het verslag en de oefenvragen zijn eigen bestanden, en die
      // heb je offline net zo hard nodig. Mislukt er iets, dan zeggen we dat ook.
      offline: async el => {
        el.disabled = true; let n = 0; const mislukt = [];
        const binnen = pad => fetch(pad).then(r => { if (!r.ok) throw new Error(String(r.status)); });
        for (const m of app.modules) {
          const verslagen = [m.verslag, m.id === "dna-kraak-de-code" ? m.verslag?.replace(/\.md$/, ".bioinformatica.md") : null];
          await Promise.all([fetchData(m), laadToetsbank(m), ...verslagen.filter(Boolean).map(binnen)])
            .catch(() => mislukt.push(m.titel));
          n++;
          msg("#offmsg", `${n} van de ${app.modules.length} modules opgehaald…`);
        }
        msg("#offmsg", mislukt.length
          ? `Niet gelukt voor ${mislukt.join(", ")}. Probeer het opnieuw als je weer internet hebt.`
          : "Alle modules staan offline klaar: begrippen, verslag en oefenvragen.");
        el.disabled = false;
      }
    }, signal);
  }
};
