// Flashcards met FSRS. Het scherm wordt één keer opgebouwd; daarna worden alleen de kaart en het
// sessiepaneel vervangen (#69), zodat filters en focus blijven staan.
// Opmaak volgens ontwerp F-01 Werkstation: kaart groot links, sessiepaneel rechts, filters in een
// inklapbare witte balk. Klassen fc-* (style.css (sectie "Pagina: flashcards")) en lk-* (src/ui/flashcards-leskeuze.js).
import { esc, rich, plain, shuffle, besteGelijkenis, gelijkenis } from "../domain/text.js";
import { grade as srsGrade, preview, ivText, isLeech, localDay } from "../domain/srs.js";
import { mask, createQuizGenerator } from "../domain/quiz.js";
import { isPlaatSleutel, kaartenVan, meng, verborgen, beoordeelGetypt, figuurHtml } from "../domain/plaatjes.js";
import { laadPlaatjes } from "../core/plaatjes.js";
import { sessieSleutels, richCloze, basisId, soortVan, clozeNr, clozes, slideVolgorde } from "../domain/kaarten.js";
import { foutSleutels } from "../domain/fouten.js";
import { STD_LIMIET } from "../domain/stats.js";
import { app, prog, bewaar, instellingen, zetInstelling, noteerDag, fetchData, weightOf, gekozenModule } from "../core/store.js";
import { $, $$, acties, say } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";
import { confetti } from "../ui/motion.js";
import { veegbaar } from "../ui/swipe.js";
import { laadExtra, engels, sterKnop, wisselSter, notitieHtml, notitieBewerker, bewaarNotitie, kaartVoet, linkTermen, verwantHtml, videosVoor, toonVideos } from "../ui/kaart-extra.js";
import { SEP, lijst, keuzeZin, leesKeuze, toonKeuze, wisKeuze, keuzeLabel } from "../ui/keuzeveld.js";
import { lesKiezer, toonLesKeuze, nieuweLesKeuze, lesNamenZin } from "../ui/flashcards-leskeuze.js";

const KNOPPEN = ["Opnieuw", "Moeilijk", "Goed", "Makkelijk"];
const LIMIETEN = [5, 10, 15, 25, 40, 60];
const MODI = [["", "Normaal", "Klaarstaande en nieuwe kaarten"], ["les", "Les", "Alle nieuwe kaarten van de gekozen lessen"], ["moeilijk", "Moeilijk", "Alleen moeilijke kaarten"], ["fouten", "Fouten", "Alleen kaarten die fout gingen, in de flashcards of in een toets"], ["alle", "Alle", "Klaarstaande kaarten uit alle modules"]];
const SOORTEN = [["tekst", "Tekst"], ["plaatjes", "Plaatjes"], ["beide", "Beide"]];
const lesLabel = l => `Les ${l.nr} – ${l.titel}`;
const smalMq = matchMedia("(max-width: 640px)");
let plaatEen = false; // andere namen in een plaatje tonen; blijft staan tot je de pagina herlaadt
const lesKort = les => String(les || "").split(/\s+[–-]\s+/)[0];

const ICOON = {
  focus: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M1 5V1h4M11 1h4v4M15 11v4h-4M5 15H1v-4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>`,
  luister: `<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 11V8a6 6 0 0 1 12 0v3M2 9.5h2.5v5H2zM11.5 9.5H14v5h-2.5z" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>`,
  chev: `<svg class="fc-chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>`,
  neer: `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>`,
  video: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="3" width="9" height="8" fill="none" stroke="currentColor" stroke-width="1.4"></rect><path d="M10 6l3-2v6l-3-2" fill="none" stroke="currentColor" stroke-width="1.4"></path></svg>`
};

// Context per module (voor "alle modules", #8): data, generator en voortgang.
const ctxCache = new Map();
async function modCtx(id) {
  if (!ctxCache.has(id)) {
    const mod = app.modules.find(m => m.id === id), data = await fetchData(mod);
    ctxCache.set(id, { mod, data, gen: createQuizGenerator({ data, weightOf: x => weightOf(x, prog(id)) }) });
  }
  return ctxCache.get(id);
}

// Plaatjeskaarten per module: sleutel -> { plaatje, vlak }. Bij elk bezoek opnieuw, want eigen plaatjes veranderen.
const platen = new Map();
const laadPlaten = async id => platen.set(id, new Map((await laadPlaatjes(id).catch(e => { console.error(e); return []; })).flatMap(p => kaartenVan([p])).map(k => [k.key, k])));
const plaatVan = item => platen.get(item.mod)?.get(item.key);
// Welke plaatjeskaarten bij de filters horen. Een plaatje heeft wel een les, maar geen onderwerp.
function gekozenPlaten(f, p = prog()) {
  if (f.soort === "tekst" || f.soort === "beide" && lijst(f.topic).length) return [];
  const les = lijst(f.les).map(l => +(l.match(/^Les (\d+)/)?.[1] || 0));
  return [...(platen.get(app.mod.id)?.values() || [])].filter(k => (!f.plaat || k.plaatje.id === f.plaat) && (!les.length || les.includes(k.plaatje.les)) &&
    (!f.ster || p.sterren[k.key]) && (f.modus !== "moeilijk" || isLeech(p.cards[k.key]))).map(k => k.key);
}

function bouwSessie(f) {
  const inst = instellingen(), now = Date.now();
  if (f.modus === "alle") return f; // wordt asynchroon gevuld
  const p = prog();
  const topics = lijst(f.topic), les = lijst(f.les);
  const kaarten = f.soort === "plaatjes" ? [] : app.gen.toetsbareKaarten.filter(b =>
    (!topics.length || topics.includes(b.onderwerp)) && (!les.length || les.includes(b.les)) && (!f.ster || p.sterren[b.id]) &&
    (f.modus !== "moeilijk" || isLeech(p.cards[b.id])));
  const opties = { richting: inst.richting, cloze: inst.cloze, kaarttype: app.data.kaarttype };
  if (p.newDay.day !== localDay()) p.newDay = { day: localDay(), n: 0 };
  if (f.modus === "fouten") {
    const ids = new Set(kaarten.map(b => b.id)), plaatjes = new Set(gekozenPlaten(f, p));
    const keys = foutSleutels(p.fouten, k => isPlaatSleutel(k) ? plaatjes.has(k) : ids.has(basisId(k)));
    return Object.assign(f, { queue: shuffle(keys).map(key => ({ key, mod: app.mod.id })), done: 0, shown: false, undo: [], cram: true, dag: localDay() });
  }
  const ruimte = f.modus === "les" || f.plaat ? Infinity : f.modus === "moeilijk" ? 0 : Math.max(0, (p.limiet ?? STD_LIMIET) - p.newDay.n);
  const volgorde = inst.volgorde === "slides" ? slideVolgorde(kaarten) : shuffle(kaarten);
  const { due, nieuw } = sessieSleutels(volgorde, p.cards, opties, { now, ruimte, alles: f.modus === "moeilijk" });
  const plaat = gekozenPlaten(f, p), alles = f.modus === "moeilijk";
  due.push(...plaat.filter(k => p.cards[k] && (alles || p.cards[k].due <= now)));
  const allesNieuw = meng(nieuw, plaat.filter(k => !p.cards[k])).slice(0, ruimte);
  return Object.assign(f, { queue: [...shuffle(due), ...allesNieuw].map(key => ({ key, mod: app.mod.id })), done: 0, shown: false, undo: [], cram: f.modus === "moeilijk", dag: localDay() });
}

async function bouwAlle(f) {
  const now = Date.now(), items = [];
  for (const m of app.modules) {
    const c = await modCtx(m.id), p = prog(m.id), ids = new Set(c.gen.toetsbareKaarten.map(b => b.id));
    for (const [k, s] of Object.entries(p.cards)) if (f.soort !== "plaatjes" && ids.has(basisId(k)) && s.due <= now) items.push({ key: k, mod: m.id });
    if (f.soort === "tekst") continue;
    await laadPlaten(m.id);
    for (const k of platen.get(m.id).keys()) if (p.cards[k]?.due <= now) items.push({ key: k, mod: m.id });
  }
  return Object.assign(f, { queue: shuffle(items), done: 0, shown: false, undo: [], cram: false, dag: localDay() });
}

export default {
  async mount({ main, params, signal }) {
    await Promise.all([laadExtra(), laadPlaten(app.mod.id)]);
    if (signal.aborted) return;
    // In "alle modules" wisselt app.mod per kaart; zet bij het verlaten de gekozen module terug.
    const origineel = { mod: app.mod, data: app.data, gen: app.gen };
    // Koos je intussen een andere module, dan is die al geladen en mag de oude niet terugkomen.
    signal.addEventListener("abort", () => { if (params.modus === "alle" && gekozenModule() === origineel.mod) Object.assign(app, origineel); document.body.classList.remove("focus"); });
    const f0 = { topic: lijst(params.t), les: lijst(params.les), ster: !!params.ster, modus: params.modus || "",
      plaat: params.plaat || "", soort: params.plaat ? "plaatjes" : SOORTEN.some(([s]) => s === params.soort) ? params.soort : instellingen().kaartsoort };
    const gelijk = (a, b) => Array.isArray(a) || Array.isArray(b) ? lijst(a).join(SEP) === lijst(b).join(SEP) : a === b;
    const zelfde = app.flash && ["topic", "les", "ster", "modus", "soort", "plaat"].every(k => gelijk(app.flash[k], f0[k])) && (f0.modus !== "alle" || app.flash.modus === "alle");
    // Een afgeronde sessie, een sessie van gisteren of een restje "nog een keer" oefenen niet hergebruiken.
    const bruikbaar = zelfde && app.flash.queue?.length && app.flash.dag === localDay() && f0.modus !== "fouten" && app.flash.cram === (f0.modus === "moeilijk");
    if (!bruikbaar) app.flash = f0.modus === "alle" ? await bouwAlle(f0) : bouwSessie(f0);
    const f = app.flash;
    const p0 = prog();
    const isVraag = app.data.kaarttype === "vraag", woord = isVraag ? "vragen" : "kaarten";
    const kaarten = app.gen.toetsbareKaarten;
    const lesItems = (app.data.lessen || []).slice().sort((a, b) => a.nr - b.nr)
      .map(l => ({ l, naam: lesLabel(l), n: kaarten.filter(b => b.les === lesLabel(l)).length })).filter(i => i.n > 0);
    let gekozenLes = lijst(f.les).filter(x => lesItems.some(i => i.naam === x));

    // Onderwerpen gegroepeerd per les, zoals in het ontwerp (een onderwerp staat bij de eerste les waarin het voorkomt).
    const onderwerpGroepen = () => {
      const gezien = new Set(), groepen = [];
      for (const it of [...lesItems, { naam: "", l: null }]) {
        const ow = [...new Set(kaarten.filter(b => it.naam ? b.les === it.naam : !lesItems.some(i => i.naam === b.les)).map(b => b.onderwerp))].filter(o => o && !gezien.has(o));
        ow.forEach(o => gezien.add(o));
        if (ow.length) groepen.push({ kop: it.l ? `Les ${it.l.nr}` : "Overig", ow });
      }
      return groepen;
    };
    const topicsAlle = onderwerpGroepen();
    const aantalTopics = topicsAlle.reduce((n, g) => n + g.ow.length, 0);
    const modusNu = f.modus || "";
    const subTekst = () => f.modus === "alle" ? "Alle modules · alleen kaarten die klaarstaan"
      : `<span style="view-transition-name:mod-${esc(app.mod.id)}">${esc(app.mod.titel)}</span>, ${esc(app.mod.periode || "")}.${
        f.modus === "les" ? ` Alle nieuwe kaarten van ${esc(keuzeZin(f.les, "lessen"))}.` : f.modus === "moeilijk" ? " Alleen moeilijke kaarten." : f.modus === "fouten" ? " Alleen kaarten die fout gingen. Weet je er een, dan gaat hij uit het foutenboek; het herhaalschema verandert niet." :
        gekozenLes.length ? ` ${isVraag ? "Vragen" : "Kaarten"} uit ${esc(lesNamenZin(gekozenLes, lesItems).replace(/(les \d+) [^,]+/g, "$1"))}.` : ""}`;

    main.innerHTML = `<div class="fc">
      <div class="fc-head">
        <div>
          <h1 class="fc-h1" style="view-transition-name:titel">Flashcards</h1>
          <p class="fc-mute fc-sub" id="fc-sub">${subTekst()}</p>
        </div>
        <div class="fc-tools">
          <div class="fc-seg fc-soort" role="group" aria-label="Soort kaarten">${SOORTEN.map(([s, t]) => `<button type="button" data-actie="soort" data-soort="${s}" aria-pressed="${s === f.soort}">${t}</button>`).join("")}</div>
          <div class="fc-seg fc-modus" role="group" aria-label="Modus">${MODI.map(([m, t, uitleg]) => `<button type="button" data-actie="modus" data-modus="${m}" aria-pressed="${m === modusNu}" title="${esc(uitleg)}">${t}</button>`).join("")}</div>
          <a class="fc-btn" href="${esc(link("luisteren", { bron: modusNu === "fouten" ? "fouten" : "", les: gekozenLes.length === 1 ? gekozenLes[0] : "" }))}">${ICOON.luister}Luisteren</a>
          <button type="button" class="fc-btn" data-actie="focus" aria-pressed="false" aria-keyshortcuts="f" title="Focusmodus (f)">${ICOON.focus}Focus <kbd class="fc-kbd">f</kbd></button>
        </div>
      </div>

      ${f.modus === "alle" ? "" : `<details class="fc-box fc-filt"${matchMedia("(min-width: 760px)").matches ? " open" : ""}>
        <summary>${ICOON.chev}<h2>Filters</h2><span class="fc-sum" id="fc-sum"></span></summary>
        ${lesItems.length ? lesKiezer({ id: "fl", items: lesItems, gekozen: gekozenLes, eenheid: n => `${n} ${woord}` }) : ""}
        <div class="fc-frow">
          <div class="fc-fld" id="ft-vak"><span id="ft-lab">Onderwerpen</span>
            <details class="fc-menu keuzemenu" data-veld="ft" data-alles="Alle onderwerpen" data-meer="onderwerpen">
              <summary class="fc-btn fc-btn-s" aria-describedby="ft-lab"><span id="ft-uit">${esc(keuzeLabel(lijst(f.topic), "Alle onderwerpen", "onderwerpen"))}</span> ${ICOON.neer}</summary>
              <div class="fc-pop" role="group" aria-label="Onderwerpen, meerdere tegelijk">
                <div class="fc-pop-kop"><button type="button" class="fc-btn fc-btn-q fc-btn-s" data-actie="keuzeAlles" data-veld="ft">Alle onderwerpen</button><span class="fc-mute" data-telling="ft">${lijst(f.topic).length ? `${lijst(f.topic).length} van ${aantalTopics}` : `alle ${aantalTopics}`}</span></div>
                ${topicsAlle.map(g => `<p>${esc(g.kop)}</p>${g.ow.map(o => `<label><input type="checkbox" data-keuze="ft" value="${esc(o)}" ${lijst(f.topic).includes(o) ? "checked" : ""}> ${esc(o)}</label>`).join("")}`).join("")}
              </div>
            </details>
          </div>
          <div class="fc-fld"><span id="fc-npd">Nieuw per dag</span>
            <div class="fc-seg fc-num" role="group" aria-labelledby="fc-npd">${LIMIETEN.map(v => `<button type="button" data-actie="limiet" data-v="${v}" aria-pressed="${v === (p0.limiet ?? STD_LIMIET)}">${v}</button>`).join("")}</div>
          </div>
          <label class="fc-chk"><input type="checkbox" id="fs" data-wijzig="filter"> Alleen gemarkeerd</label>
          <a class="fc-btn fc-btn-s" href="#/plaatjes">Plaatjes bekijken of maken</a>
        </div>
        <div class="fc-fmeta" role="status" id="fc-fmeta"></div>
      </details>`}

      <div class="fc-work">
        <div id="kaartvak" class="fc-vak"></div>
        <aside class="fc-box fc-sess" aria-labelledby="fc-sh">
          <div class="fc-box-h"><h2 id="fc-sh">Sessie</h2><span class="fc-pill fc-b">${modusNu === "alle" ? "alle modules" : (MODI.find(m => m[0] === modusNu) || MODI[0])[1].toLowerCase()}</span></div>
          <div class="fc-blk">
            <p class="fc-m0" id="fc-teller"></p>
            <div class="fc-bar" data-meter="flash" role="progressbar" aria-label="Voortgang sessie" aria-valuemin="0"><span></span></div>
            <p class="visually-hidden" id="telling"></p>
          </div>
          <div class="fc-cnt"><div><span>Herhalen</span><b id="fc-n-herh">0</b></div><div><span>Nieuw</span><b id="fc-n-nieuw">0</b></div><div><span>Nog</span><b id="fc-n-nog">0</b></div></div>
          ${f.modus === "alle" || f.cram ? "" : `<div class="fc-blk fc-mute fc-klein">Daglimiet nieuw: <b class="fc-mono fc-ink" id="fc-limiet">${p0.limiet ?? STD_LIMIET}</b></div>`}
          <div class="fc-qh"><span>Wachtrij</span><span class="fc-mono fc-norm" id="fc-qbereik"></span></div>
          <ol class="fc-ql" id="fc-wachtrij"></ol>
          <p class="fc-qmore" id="fc-qmeer" hidden></p>
        </aside>
      </div>

      <section class="fc-box fc-keys-box sneltoets-hint" aria-label="Sneltoetsen">
        <ul class="fc-keys">
          <li><kbd class="fc-kbd">spatie</kbd> omdraaien</li>
          <li><kbd class="fc-kbd">1</kbd>–<kbd class="fc-kbd">4</kbd> beoordelen</li>
          <li><kbd class="fc-kbd">z</kbd> ongedaan maken</li>
          <li><kbd class="fc-kbd">s</kbd> ster</li>
          <li><kbd class="fc-kbd">n</kbd> notitie</li>
          <li><kbd class="fc-kbd">f</kbd> focus</li>
          <li><kbd class="fc-kbd">?</kbd> alle toetsen</li>
        </ul>
      </section>
    </div>`;
    if ($("#fs", main)) $("#fs", main).checked = f.ster;
    const vak = $("#kaartvak", main);

    // Samenvatting in de filterbalk en de telling eronder.
    function filterInfo() {
      if (!$("#fc-sum", main)) return;
      const topics = lijst(f.topic), lim = prog().limiet ?? STD_LIMIET;
      $("#fc-sum", main).innerHTML = `${gekozenLes.length ? `<b>${gekozenLes.length}</b> ${gekozenLes.length === 1 ? "les" : "lessen"}` : "alle lessen"}, ${topics.length ? `<b>${topics.length}</b> onderwerp${topics.length === 1 ? "" : "en"}` : "alle onderwerpen"}, <b>${lim}</b> nieuw per dag${f.ster ? ", alleen gemarkeerd" : ""}`;
      const p = prog();
      const n = kaarten.filter(b => (!gekozenLes.length || gekozenLes.includes(b.les)) && (!topics.length || topics.includes(b.onderwerp)) && (!f.ster || p.sterren[b.id])).length;
      $("#ft-vak", main).hidden = f.soort === "plaatjes";
      const np = gekozenPlaten(f).length, aantal = [f.soort === "plaatjes" ? "" : `<b>${n}</b> ${woord}`, f.soort === "tekst" ? "" : `<b>${np}</b> ${np === 1 ? "naam" : "namen"} in plaatjes`].filter(Boolean).join(" en ");
      $("#fc-fmeta", main).innerHTML = `<span>${aantal} in ${gekozenLes.length ? `${gekozenLes.length} ${gekozenLes.length === 1 ? "les" : "lessen"} <span class="fc-mute">(${esc(lesNamenZin(gekozenLes, lesItems))})</span>` : "alle lessen"}${f.soort === "beide" && topics.length ? `. Plaatjes hebben geen onderwerp en doen nu niet mee.` : ""}</span>`;
      $("#fc-sub", main).innerHTML = subTekst();
    }

    function genVan(item) { return item.mod === app.mod.id ? app.gen : ctxCache.get(item.mod)?.gen || app.gen; }
    function status(item) {
      const c = prog(item.mod).cards[item.key];
      return !c ? ["nieuw", "fc-b"] : isLeech(c) ? ["moeilijk", "fc-r"] : ["herhalen", "fc-a"];
    }
    function vraagTekst(item) {
      if (isPlaatSleutel(item.key)) return `Plaatje · ${plaatVan(item)?.plaatje.titel || ""}`;
      const b = genVan(item).byId(basisId(item.key)); if (!b) return "";
      // Bij een omgekeerde kaart is het begrip het antwoord: dat hoort niet in de wachtrij te staan.
      return soortVan(item.key) === "omgekeerd" ? `Omgekeerde kaart · ${plain(b.onderwerp || "")}` : plain(b.begrip);
    }

    // Sessiepaneel: teller, meter, aantallen en de eerstvolgende kaarten.
    function kop() {
      const total = f.queue.length + f.done;
      $("#telling", main).textContent = `${f.done} van ${total} gedaan`;
      $("#fc-teller", main).innerHTML = f.queue.length
        ? `<span class="fc-big">${f.done + 1}</span> <span class="fc-mute">van</span> <span class="fc-mono">${total}</span> <span class="fc-mute">kaarten</span>`
        : `<span class="fc-big">${f.done}</span> <span class="fc-mute">van</span> <span class="fc-mono">${total}</span> <span class="fc-mute">kaarten gedaan</span>`;
      const m = $(".fc-bar", main);
      m.setAttribute("aria-valuemax", total); m.setAttribute("aria-valuenow", f.done);
      m.firstElementChild.style.width = `${total ? f.done / total * 100 : 0}%`;
      let herh = 0, nieuw = 0;
      for (const it of f.queue) prog(it.mod).cards[it.key] ? herh++ : nieuw++;
      $("#fc-n-herh", main).textContent = herh; $("#fc-n-nieuw", main).textContent = nieuw; $("#fc-n-nog", main).textContent = f.queue.length;
      if ($("#fc-limiet", main)) $("#fc-limiet", main).textContent = prog().limiet ?? STD_LIMIET;
      const toon = f.queue.slice(0, 7);
      $("#fc-qbereik", main).textContent = toon.length ? `${f.done + 1}–${f.done + toon.length}` : "leeg";
      $("#fc-wachtrij", main).innerHTML = toon.map((it, i) => {
        const b = genVan(it).byId(basisId(it.key)), [st, kl] = status(it);
        return `<li${i ? "" : ` class="fc-now"`}><span class="fc-ln">${esc((isPlaatSleutel(it.key) ? plaatVan(it)?.plaatje.les && `Les ${plaatVan(it).plaatje.les}` : lesKort(b?.les)) || (f.modus === "alle" ? "" : "–"))}</span><span class="fc-qt">${i ? "" : "<b>Nu:</b> "}${esc(vraagTekst(it))}</span><span class="fc-st"><span class="fc-pill ${kl}">${st}</span></span></li>`;
      }).join("") || `<li><span class="fc-ln"></span><span class="fc-qt fc-mute">Geen kaarten meer in de wachtrij.</span></li>`;
      const rest = f.queue.length - toon.length, meer = $("#fc-qmeer", main);
      meer.hidden = rest <= 0;
      meer.innerHTML = `Daarna nog <span class="fc-mono">${rest}</span> kaart${rest === 1 ? "" : "en"}.`;
    }

    const terugKnop = () => f.undo.length ? `<button type="button" class="fc-btn fc-btn-q fc-btn-s" data-actie="undo" aria-keyshortcuts="z" title="Ongedaan maken (z)">↶ Terug <kbd class="fc-kbd">z</kbd></button>` : "";

    async function teken() {
      kop();
      if (!f.queue.length) return klaar();
      const item = f.queue[0];
      if (f.modus === "alle") { const c = await modCtx(item.mod); if (signal.aborted) return; Object.assign(app, { mod: c.mod, data: c.data, gen: c.gen }); }
      if (isPlaatSleutel(item.key)) { if (plaatVan(item)) return tekenPlaat(item); f.queue.shift(); return teken(); }
      const b = app.gen.byId(basisId(item.key));
      if (!b) { f.queue.shift(); return teken(); }
      const soort = soortVan(item.key), p = prog(item.mod), c = p.cards[item.key];
      const inst = instellingen(), typen = inst.typen && soort !== "normaal";
      const cz = soort === "cloze" ? clozes(b)[clozeNr(item.key) - 1] : null;
      if (soort === "cloze" && !cz) { f.queue.shift(); return teken(); }
      const isV = app.data.kaarttype === "vraag";
      const voor = soort === "omgekeerd"
        ? `<p class="fc-label">Welk begrip hoort hierbij?</p><div class="fc-atext tekst0">${rich(mask(b))}</div>`
        : soort === "cloze"
          ? `<p class="fc-label">${isV ? rich(b.begrip) : `${esc(plain(b.begrip))} — vul in`}</p><div class="fc-atext tekst0">${richCloze(cz.vraag)}</div>`
          : `<h2 class="fc-qtext" id="fc-q">${rich(b.begrip)}</h2>`;
      const achter = soort === "cloze"
        ? `<p class="fc-label">${isV ? rich(b.begrip) : esc(plain(b.begrip))}</p><div class="fc-atext tekst0">${richCloze(cz.vol)}</div>`
        : `<h2 class="fc-qtext${soort === "omgekeerd" ? " fc-qklein" : ""}">${rich(b.begrip)}</h2><hr class="fc-sep" aria-hidden="true"><div class="fc-atext tekst0">${rich(b.uitleg)}</div>`;
      const tags = `<div class="fc-tagrow">${b.les ? `<span class="fc-tag">${esc(lesKort(b.les))}</span>` : ""}<span class="fc-tag">${esc(b.onderwerp)}</span>
        ${f.modus === "alle" ? `<span class="fc-tag">${esc(app.mod.titel)}</span>` : ""}
        ${soort !== "normaal" ? `<span class="fc-pill fc-a">${soort === "omgekeerd" ? "omgekeerd" : "invullen"}</span>` : ""}
        ${isLeech(c) ? `<span class="fc-pill fc-r">moeilijke kaart</span>` : ""}${engels(b)}</div>`;
      const total = f.queue.length + f.done;
      vak.innerHTML = `
        <section class="fc-card flip-kaart" aria-label="Flashcard" aria-live="polite">
          <div class="fc-card-h">${tags}<div class="fc-ctools" id="fc-ctools">${sterKnop(b.id)}${terugKnop()}</div></div>
          <div class="fc-card-b">
            <p class="fc-mute fc-mono fc-nr">Kaart ${f.done + 1} van ${total}</p>
            <div class="flip-voor">
              ${voor}
              ${typen ? `<label class="fc-typ"><span class="visually-hidden">Jouw antwoord</span><input id="typ" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Typ je antwoord en druk op Enter"></label>` : ""}
            </div>
            <div class="flip-achter" hidden>
              <div id="typ-uitslag"></div>
              ${achter}
              ${b.aanvulling ? `<p class="fc-extra"><span class="fc-pill fc-a">aanvulling</span> ${rich(b.aanvulling)}</p>` : ""}
              ${notitieHtml(b.id)}
              ${isLeech(c) ? `<div class="fc-leech"><strong>Deze kaart ging ${c.lapses}× fout.</strong> Probeer hem kleiner te maken: schrijf in je eigen woorden één kernzin of een ezelsbruggetje op.
                <button type="button" class="fc-btn fc-btn-s" data-actie="notitie">Notitie toevoegen</button></div>` : ""}
              <div id="notitievak"></div>
              ${verwantHtml(b)}
              <div class="fc-srcrow">${kaartVoet(b)}</div>
            </div>
          </div>
          <div id="knoppen" class="fc-rate fc-rate-1">
            <button type="button" class="fc-rb fc-rb-p" id="show" data-actie="omdraaien">${typen ? "Controleer" : "Toon antwoord"} <kbd class="fc-kbd" aria-hidden="true">spatie</kbd></button>
          </div>
          <p class="fc-hint" hidden>Op de telefoon: veeg naar links (opnieuw), rechts (goed) of omhoog (makkelijk).</p>
        </section>`;
      if (typen) { const i = $("#typ", vak); i.focus(); i.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); omdraaien(); } }); }
      else $("#show", vak)?.focus();
      f.shown = false;
    }

    // ---------- plaatjeskaart ----------
    const figuur = item => {
      const { plaatje, vlak } = plaatVan(item), dicht = verborgen(plaatje.vlakken, vlak, plaatEen ? "een" : "alles");
      return figuurHtml(plaatje, { smal: smalMq.matches, alt: `${plaatje.titel}, met afgedekte namen`,
        klasse: v => v.id === vlak.id ? (f.shown ? "pf-goed" : "pf-vraag") : dicht.has(v.id) ? "pf-dicht" : "",
        inhoud: v => v.id === vlak.id && !f.shown ? "?" : "" });
    };
    const tekenFiguur = () => { const el = $("#pf-figuur", vak); if (el && f.queue.length) el.innerHTML = figuur(f.queue[0]); };
    function tekenPlaat(item) {
      const { plaatje } = plaatVan(item), c = prog(item.mod).cards[item.key], typen = instellingen().typen;
      f.shown = false;
      vak.innerHTML = `<section class="fc-card pf-oefen" aria-label="Plaatjeskaart">
        <div class="fc-card-h"><div class="fc-tagrow">${plaatje.les ? `<span class="fc-tag">Les ${+plaatje.les}</span>` : ""}<span class="fc-tag">${esc(plaatje.titel)}</span>
          ${f.modus === "alle" ? `<span class="fc-tag">${esc(app.mod.titel)}</span>` : ""}${isLeech(c) ? `<span class="fc-pill fc-r">moeilijke kaart</span>` : ""}</div>
          <div class="fc-ctools">${plaatje.vlakken.length > 1 ? `<button type="button" class="fc-btn fc-btn-q fc-btn-s" data-actie="andere" aria-pressed="${plaatEen}">Andere namen tonen</button>` : ""}${sterKnop(item.key)}${terugKnop()}</div></div>
        <div class="pf-body">
          <h2 class="pf-q">Wat staat er onder het vraagteken?</h2>
          <div id="pf-figuur"></div>
          ${typen ? `<label class="fc-typ"><span class="visually-hidden">Jouw antwoord</span><input id="typ" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Typ de naam en druk op Enter"></label>` : ""}
        </div>
        <div class="pf-onder"><div id="pf-antwoord" aria-live="polite"></div>
          <div id="knoppen" class="fc-rate fc-rate-1"><button type="button" class="fc-rb fc-rb-p" id="show" data-actie="omdraaien">${typen ? "Controleer" : "Toon antwoord"} <kbd class="fc-kbd" aria-hidden="true">spatie</kbd></button></div></div>
      </section>`;
      tekenFiguur();
      const typ = $("#typ", vak);
      typ?.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); omdraaien(); } });
      (typ || $("#show", vak)).focus({ preventScroll: true });
      if (f.done || f.undo.length || f.plaat) requestAnimationFrame(() => { if (vak.contains($(".pf-vraag", vak))) naarVlak(); });
    }
    // Zorgen dat de hele figuur in beeld is. Past die niet boven de vaste knoppenbalk, dan in elk geval het vlak.
    function naarVlak() {
      const v = $(".pf-vraag", vak), zicht = el => { const r = el.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 160; };
      if (zicht($("#pf-figuur", vak))) return;
      vak.scrollIntoView({ block: "start" });
      if (!zicht(v)) v.scrollIntoView({ block: "center" });
    }
    function toonNaam(item) {
      const { plaatje, vlak } = plaatVan(item), typ = $("#typ", vak);
      f.shown = true; tekenFiguur();
      let voorstel = 2, uitslag = "";
      if (typ) {
        const g = beoordeelGetypt(typ.value, vlak, plaatje.vlakken);
        voorstel = g >= 0.85 ? 2 : g >= 0.6 ? 1 : 0;
        uitslag = `<span class="fc-pill ${["fc-r", "fc-a", "fc-g"][voorstel]}">${["Niet goed", "Bijna", "Goed"][voorstel]}</span> Jij: <em>${esc(typ.value.trim() || "–")}</em> · `;
        typ.closest("label").hidden = true;
      }
      $("#pf-antwoord", vak).innerHTML = `<p class="pf-ant">${uitslag}Antwoord: <strong>${esc(vlak.label)}</strong></p>`;
      knoppen(item, voorstel);
    }
    // De vier beoordelingsknoppen, voor beide soorten kaarten.
    function knoppen(item, voorstel) {
      const r = instellingen().retentie, c = prog(item.mod).cards[item.key], k = $("#knoppen", vak);
      k.className = "fc-rate";
      k.setAttribute("role", "group"); k.setAttribute("aria-label", "Hoe goed wist je het?");
      k.innerHTML = KNOPPEN.map((l, g) => `<button type="button" class="fc-rb fc-r${g + 1}${g === voorstel ? " fc-voorstel" : ""}" data-actie="beoordeel" data-g="${g}" aria-keyshortcuts="${g + 1}"><span class="fc-lb">${l}</span>${f.cram ? "" : `<span class="fc-iv">${ivText(preview(c, g, Date.now(), r))}</span>`}<kbd class="fc-kbd" aria-hidden="true">${g + 1}</kbd><span class="visually-hidden"> (toets ${g + 1})</span></button>`).join("");
      $(`[data-g="${voorstel}"]`, vak)?.focus({ preventScroll: isPlaatSleutel(item.key) });
    }

    function omdraaien() {
      if (f.shown || !f.queue.length) return;
      if (isPlaatSleutel(f.queue[0].key)) return toonNaam(f.queue[0]);
      const item = f.queue[0], b = app.gen.byId(basisId(item.key));
      f.shown = true;
      const kaart = $(".flip-kaart", vak);
      $(".flip-achter", vak).hidden = false;
      $(".flip-voor", vak).hidden = true;
      kaart.classList.add("omgedraaid");
      // Getypt antwoord vergelijken (#3).
      let voorstel = 2;
      const typ = $("#typ", vak);
      if (typ) {
        const soort = soortVan(item.key);
        const juist = soort === "cloze" ? clozes(b)[clozeNr(item.key) - 1].antwoord : plain(b.begrip);
        const g = soort === "cloze" ? gelijkenis(typ.value, juist) : besteGelijkenis(typ.value, b.begrip);
        voorstel = g >= 0.85 ? 2 : g >= 0.6 ? 1 : 0;
        $("#typ-uitslag", vak).innerHTML = `<p class="fc-feedback"><span class="fc-pill ${voorstel === 2 ? "fc-g" : voorstel === 1 ? "fc-a" : "fc-r"}">${voorstel === 2 ? "Goed" : voorstel === 1 ? "Bijna" : "Niet goed"}</span>
          Jij: <em>${esc(typ.value || "–")}</em>${voorstel === 2 && g === 1 ? "" : ` · juist: <strong>${esc(juist)}</strong>`}</p>`;
      }
      // Notitie en video komen in de kop van de kaart erbij zodra het antwoord te zien is.
      const videoAan = instellingen().videos, nv = videoAan ? videosVoor(app.mod.id, b.les).length : 0;
      $("#fc-ctools", vak).innerHTML = `${sterKnop(b.id)}
        <button type="button" class="fc-btn fc-btn-q fc-btn-s" data-actie="notitie" aria-keyshortcuts="n">Notitie <kbd class="fc-kbd">n</kbd></button>
        ${videoAan ? `<button type="button" class="fc-btn fc-btn-q fc-btn-s btn-video" data-actie="videos" data-id="${esc(b.id)}" aria-haspopup="dialog">${ICOON.video}Video${nv ? ` (${nv})` : ""}</button>` : ""}
        ${terugKnop()}`;
      knoppen(item, voorstel);
      $(".fc-hint", vak).hidden = false;
      linkTermen($(".flip-achter", vak), b.id);
      say(`Antwoord: ${plain(b.uitleg).slice(0, 160)}`);
      veegbaar(kaart, g => beoordeel(g), signal);
    }

    function beoordeel(g) {
      if (!f.shown || !f.queue.length) return;
      const item = f.queue.shift(), p = prog(item.mod), oud = p.cards[item.key];
      const dag = localDay();
      if (p.newDay.day !== dag) p.newDay = { day: dag, n: 0 };
      f.undo.push({ item, oud: oud ? { ...oud } : undefined, newDay: { ...p.newDay }, was0: g === 0, cram: f.cram, fout: p.fouten[item.key] });
      if (f.undo.length > 20) f.undo.shift();
      if (!f.cram) {
        // Eén gekozen plaatje oefenen gaat niet van de nieuwe kaarten van vandaag af.
        if (!oud && !f.plaat) p.newDay.n++;
        p.cards[item.key] = srsGrade(oud, g, Date.now(), instellingen().retentie);
        bewaar(item.mod);
        noteerDag({ n: 1, nieuw: oud ? 0 : 1 });
      }
      // Foutenboek: "Opnieuw" zet de kaart erin; alleen een foutenronde (of een goede toetsvraag) haalt hem eruit.
      // Direct na de fout goed antwoorden zegt nog niet dat je hem kent.
      if (g === 0) { p.fouten[item.key] = new Date().toISOString(); bewaar(item.mod); }
      else if (g >= 2 && f.modus === "fouten") { delete p.fouten[item.key]; bewaar(item.mod); }
      // Afgeronde kaarten onthouden: "nog een keer" oefent precies deze selectie opnieuw.
      if (g === 0) f.queue.splice(Math.min(f.queue.length, 3), 0, item); else { f.done++; (f.gehad ||= []).push(item); }
      teken();
    }

    function undo() {
      const u = f.undo.pop(); if (!u) return;
      const p = prog(u.item.mod);
      if (!u.cram) {
        if (u.oud) p.cards[u.item.key] = u.oud; else delete p.cards[u.item.key];
        (p.terug ||= {})[u.item.key] = Date.now();
        p.newDay = u.newDay; bewaar(u.item.mod);
        noteerDag({ n: -1, nieuw: u.oud ? 0 : -1 });
      }
      if (u.fout) p.fouten[u.item.key] = u.fout; else delete p.fouten[u.item.key];
      bewaar(u.item.mod);
      if (u.was0) { const i = f.queue.findIndex(x => x.key === u.item.key && x.mod === u.item.mod); if (i >= 0) f.queue.splice(i, 1); }
      else { f.done--; f.gehad?.pop(); }
      f.queue.unshift(u.item);
      teken(); say("Laatste beoordeling ongedaan gemaakt");
    }

    function klaar() {
      const p = prog();
      const next = Object.entries(p.cards).filter(([k]) => isPlaatSleutel(k) ? f.soort !== "tekst" : f.soort !== "plaatjes").map(([, c]) => c.due).filter(d => d > Date.now()).sort((a, b) => a - b)[0];
      const hard = f.modus === "alle" ? 0 : app.gen.toetsbareKaarten.filter(b => isLeech(p.cards[b.id])).length;
      const nFout = f.modus === "alle" ? 0 : foutSleutels(p.fouten, k => isPlaatSleutel(k) ? platen.get(app.mod.id)?.has(k) : app.gen.toetsbareKaarten.some(b => b.id === basisId(k))).length;
      vak.innerHTML = `<section class="fc-card fc-klaar" aria-labelledby="fc-klaar-h">
        <div class="fc-card-b">
          <h2 class="fc-qtext" id="fc-klaar-h">${f.modus === "fouten" && !f.done ? "Geen fouten" : "Klaar voor nu"}</h2>
          <p class="fc-atext fc-klaar-p">${f.modus === "fouten" ? (nFout ? `Er ${nFout === 1 ? "staat nog 1 kaart" : `staan nog ${nFout} kaarten`} in het foutenboek van deze module.` : "Je foutenboek voor deze module is leeg. Een kaart komt erin als je Opnieuw kiest of een toetsvraag fout hebt.") : "Er staan geen kaarten meer klaar."}${next && f.modus !== "alle" && f.modus !== "fouten" ? ` Volgende herhaling: ${new Date(next).toLocaleString("nl-NL", { weekday: "long", hour: "2-digit", minute: "2-digit" })}.` : ""}</p>
        </div>
        <div class="fc-rate fc-rate-knoppen">
          ${f.modus !== "alle" && (f.modus !== "fouten" || f.done) ? `<button type="button" class="fc-btn fc-btn-p" data-actie="nogmaals">Oefen deze selectie nog een keer</button>` : ""}
          ${hard ? `<a class="fc-btn" href="${link("flashcards", { modus: "moeilijk" })}">Alleen moeilijke kaarten (${hard})</a>` : ""}
          ${nFout ? (f.modus === "fouten" ? `<button type="button" class="fc-btn" data-actie="foutenOpnieuw">Nieuwe foutenronde (${nFout})</button>` : `<a class="fc-btn" href="${link("flashcards", { modus: "fouten" })}">Alleen fouten (${nFout})</a>`) : ""}
          ${f.undo.length ? `<button type="button" class="fc-btn" data-actie="undo">↶ Laatste terug</button>` : ""}
          <a class="fc-btn" href="#/vandaag">Naar Vandaag</a>
        </div></section>`;
      if (f.done && !f.gevierd) { f.gevierd = true; confetti($("h2", vak)); }
    }

    const filters = () => {
      const modus = ["les", "moeilijk", "fouten"].includes(f.modus) ? f.modus : "";
      const nf = { topic: leesKeuze("ft", main), les: gekozenLes.slice(), ster: $("#fs", main)?.checked || false, modus, soort: f.soort, plaat: f.plaat };
      // Hetzelfde object houden: anders telt app.flash niet mee met done/cram en begint de teller opnieuw.
      Object.assign(f, bouwSessie(nf), { gehad: [] }); app.flash = f;
      zetParams({ t: nf.topic.join(SEP), les: nf.les.join(SEP), ster: nf.ster ? 1 : "", modus, plaat: nf.plaat, soort: urlSoort() });
      filterInfo();
      teken();
      say(`${f.queue.length} kaart${f.queue.length === 1 ? "" : "en"} in deze sessie`);
    };
    const urlSoort = () => f.soort === instellingen().kaartsoort ? "" : f.soort;
    const notitie = () => {
      const item = f.queue[0]; if (!item || !f.shown || isPlaatSleutel(item.key)) return;
      const id = basisId(item.key), nv = $("#notitievak", vak);
      if (nv.innerHTML) { nv.querySelector("textarea")?.focus(); return; }
      nv.innerHTML = notitieBewerker(id);
      const ta = nv.querySelector("textarea"); ta.focus();
      ta.addEventListener("input", () => bewaarNotitie(id, ta.value));
    };
    const focus = knop => {
      const aan = document.body.classList.toggle("focus");
      (knop || $("[data-actie=focus]", main))?.setAttribute("aria-pressed", String(aan));
      say(aan ? "Focusmodus aan. Esc om te stoppen." : "Focusmodus uit");
    };
    const lesKlik = el => {
      gekozenLes = nieuweLesKeuze(el, gekozenLes, lesItems);
      toonLesKeuze(main, gekozenLes);
      filters();
    };
    acties(main, {
      filter: filters,
      lesChip: lesKlik, lesToets: lesKlik,
      keuzeAlles: el => { say(wisKeuze(el.dataset.veld, main)); filters(); },
      limiet: el => {
        prog().limiet = +el.dataset.v; bewaar();
        for (const k of $$("[data-actie=limiet]", main)) k.setAttribute("aria-pressed", String(k === el));
        filters();
      },
      modus: el => {
        const m = el.dataset.modus;
        location.hash = m === "alle" ? link("flashcards", { modus: "alle", soort: urlSoort() })
          : link("flashcards", { modus: m, soort: urlSoort(), les: gekozenLes.join(SEP), t: lijst(f.topic).join(SEP), ster: f.ster ? 1 : "" });
      },
      soort: async el => {
        f.soort = el.dataset.soort; f.plaat = "";
        zetInstelling("kaartsoort", f.soort);
        for (const k of $$("[data-actie=soort]", main)) k.setAttribute("aria-pressed", String(k === el));
        if (f.modus !== "alle") return filters();
        await bouwAlle(f); f.gehad = [];
        if (signal.aborted) return;
        zetParams({ modus: "alle" }); teken();
      },
      andere: el => { plaatEen = !plaatEen; el.setAttribute("aria-pressed", String(plaatEen)); tekenFiguur(); },
      foutenOpnieuw: () => filters(),
      omdraaien, beoordeel: el => beoordeel(+el.dataset.g), undo, notitie,
      ster: el => wisselSter(el.dataset.id, el),
      videos: el => toonVideos(app.gen.byId(el.dataset.id)),
      focus: el => focus(el),
      // Wat je deze sessie afrondde; was dat niets, dan de hele selectie (met ster- en moeilijk-filter).
      nogmaals: () => {
        const p = prog(), t = lijst(f.topic), l = lijst(f.les);
        f.queue = shuffle(f.gehad?.length ? f.gehad : [...gekozenPlaten(f).map(key => ({ key, mod: app.mod.id })), ...(f.soort === "plaatjes" ? [] : app.gen.toetsbareKaarten).filter(b => (!t.length || t.includes(b.onderwerp)) && (!l.length || l.includes(b.les)) &&
          (!f.ster || p.sterren[b.id]) && (f.modus !== "moeilijk" || isLeech(p.cards[b.id]))).map(b => ({ key: b.id, mod: app.mod.id }))]);
        f.gehad = []; f.undo = []; f.done = 0; f.cram = true; f.gevierd = false; teken();
      }
    }, signal);
    main.addEventListener("change", e => { const v = e.target.dataset?.keuze; if (v) { toonKeuze(v, main); filters(); } }, { signal });
    smalMq.addEventListener("change", tekenFiguur, { signal });
    document.addEventListener("keydown", e => {
      if (e.target.closest?.("input,select,textarea") || e.ctrlKey || e.metaKey || e.altKey) return;
      // Spatie/Enter op een knop, link of samenvatting doet wat dat element doet, niet omdraaien.
      if (!f.shown && (e.key === " " || e.key === "Enter")) {
        if (e.target.closest?.("button,a,summary,label,[role=button]") || !f.queue.length) return;
        e.preventDefault(); omdraaien();
      }
      else if (f.shown && ["1", "2", "3", "4"].includes(e.key)) { e.preventDefault(); beoordeel(+e.key - 1); }
      else if (e.key === "z") undo();
      else if (e.key === "s" && f.queue[0]) wisselSter(isPlaatSleutel(f.queue[0].key) ? f.queue[0].key : basisId(f.queue[0].key), $(".fc-ctools .ster", vak));
      else if (e.key === "n") { e.preventDefault(); notitie(); }
      else if (e.key === "f") focus();
      else if (e.key === "Escape" && document.body.classList.contains("focus")) focus();
    }, { signal });
    filterInfo();
    teken();
  }
};
