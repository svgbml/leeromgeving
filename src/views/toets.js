// Oefentoets. Twee standen: oefenen (direct feedback per vraag) en examensimulatie (#15: pas aan
// het eind nakijken, vrij navigeren, vragen markeren). Een lopende toets wordt bewaard (#16).
//
// Casussen staan op één pagina: bovenaan de casus (tekst en een of meer afbeeldingen), daaronder
// alle deelvragen onder elkaar. Het datamodel daarvan (optionele velden `casus.id`,
// `afbeeldingen`, `afbeelding` op een vraag) staat beschreven in src/domain/toets-casus.js.
// De vragen komen uit de toetsbank van de module (en de officiële bank als de kluis open is), niet
// meer uit de begrippenkaarten; zie src/domain/examentoets.js.
// Elke vraag heeft een knop "Meld deze vraag" (zelfde meldsysteem als de flashcards:
// src/domain/meldingen.js via meldVraagLink).
//
// Opmaak: ontwerp T-01 t/m T-09 (huisstijl LIMS), klassen met prefix tt- in style.css (sectie "Pagina: toets").
import { esc, rich, plain, kort, cijferMetNorm, gokScore, cijferTekst, seeded } from "../domain/text.js";
import { MIX_STD, TYPEN, TYPENAAM, LETTERS, nakijken, kernHints } from "../domain/quiz.js";
import { fmt } from "../domain/rekenen.js";
import { nuHerhalen } from "../domain/srs.js";
import { app, prog, bewaar, instellingen, noteerDag, bewaarToets, weightOf, laadDeadlines, laadToetsbank, laadToetswijzer } from "../core/store.js";
import { $, $$, acties, say, toast } from "../core/dom.js";
import { link, zetParams } from "../core/router.js";
import { telOp, confetti } from "../ui/motion.js";
import { laadExtra, sterKnop, wisselSter, kaartVoet, linkTermen, videoKnop, toonVideos, slideLink, meldVraagLink, dialoog } from "../ui/kaart-extra.js";
import { SEP, lijst, leesKeuze } from "../ui/keuzeveld.js";
import { bouwToets, bouwMatrijs, bankVoorraad, bankLessen, bankOnderwerpen, bankVragen, heeftBank } from "../domain/examentoets.js";
import { haalJson, laadManifest, open as kluisOpen } from "../core/kluis.js";
import { slotKaart, slotActies } from "../ui/slot.js";
import { toetswijzerHtml } from "../ui/toetswijzer.js";
import { groepeerPerCasus, blokVan, nummers, afbeeldingenVan, toetsSnelkeuzes } from "../domain/toets-casus.js";

const isVraag = () => app.data.kaarttype === "vraag";
// Halve punten met een komma: 2,5.
const pf = n => String(n).replace(".", ",");
const pt = n => `${pf(n)} ${n === 1 ? "punt" : "punten"}`;
// De kaart bij een toetsitem: alleen als een bankvraag ernaar verwijst (`kaart`). Een item zonder
// `bron` komt uit een oudere, bewaarde toets die nog uit de kaarten was gemaakt.
const kaartVan = it => it.kaart ? app.gen.byId(it.kaart) : it.bron ? null : app.gen.byId(it.id);
const groepVan = it => it.groep || (k => k ? ((isVraag() && k.les) ? k.les : k.onderwerp) : "Overig")(kaartVan(it));
// "Les 3" bij een item: uit de bank (lesNr) of van de kaart.
const lesTag = it => it.lesNr != null ? `Les ${it.lesNr}` : it.deel ? it.deel : kaartVan(it)?.les ? lesKort(kaartVan(it).les) : "";
const ondVan = it => it.onderwerp || kaartVan(it)?.onderwerp || "";
const labelVan = it => it.casus ? "Casus" : TYPENAAM[it.kind] || it.kind;
const typeKlein = it => (TYPENAAM[it.kind] || it.kind || "").toLowerCase();
const lesKort = s => (/^Les\s*\d+/i.exec(s || "") || [kort(s || "", 24)])[0];
const HELP = {
  mc: "één antwoord kiezen", open: "zelf nakijken, 1 punt per kernpunt",
  casus: "gegevens met deelvragen, op één pagina", koppel: "begrippen aan omschrijvingen koppelen",
  volgorde: "stappen van een procedure ordenen", rekenen: "uitkomst met eenheid, kleine marge",
  aanwijs: "een gebied in een afbeelding aanklikken",
  matrix: "tabel met een keuze per rij, punten per rij", meer: "alle juiste antwoorden aanvinken; een fout vinkje kost punten",
  invul: "keuzelijsten in een zin, punten per lijst"
};
const TIJDEN = [[0, "Geen tijdslimiet"], [30, "30 s"], [60, "60 s"], [90, "90 s"], [120, "2 min"]];
const AANTALLEN = [10, 20, 30, 40, 60];

// Kleine pictogrammen (lijnstijl van het ontwerp).
const IC = {
  cb: `<svg class="tt-cb" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x=".5" y=".5" width="15" height="15" rx="2"/><path d="M4 8.3l2.6 2.6L12 5.6" fill="none" stroke-width="2"/></svg>`,
  chev: `<svg class="tt-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
  klok: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 3h6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  vlag: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4h11l-2 4 2 4H5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  zoom: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  info: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  slot: `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 018 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
  link: `<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
};
const pill = (soort, tekst) => `<span class="tt-pill tt-${soort}">${tekst}</span>`;
const seg = (id, label, opties, gekozen, actie, num) => `<div class="tt-fld"><span id="${id}-l">${esc(label)}</span>
  <div class="tt-seg${num ? " tt-seg-num" : ""}" role="group" aria-labelledby="${id}-l" id="${id}">${opties.map(([v, l]) =>
    `<button type="button" data-actie="${actie}" data-v="${v}" aria-pressed="${String(v) === String(gekozen)}">${esc(l)}</button>`).join("")}</div></div>`;
const zetSeg = (root, id, v) => $$(`#${id} button`, root).forEach(b => b.setAttribute("aria-pressed", String(b.dataset.v === String(v))));

// Elk scherm (instellen, vragen, uitslag) krijgt een eigen signaal, zodat de klikacties van het
// vorige scherm niet blijven hangen als je binnen de toets van scherm wisselt.
let wortel = null, schermCtl = null;
function nieuwScherm() {
  schermCtl?.abort();
  schermCtl = new AbortController();
  const ctl = schermCtl;
  wortel?.addEventListener("abort", () => ctl.abort(), { once: true });
  return ctl.signal;
}

let timerId = null;
const stopTimer = () => { clearInterval(timerId); timerId = null; };

// De officiële bank staat versleuteld in de repo, want het is lesmateriaal van de opleiding. Hij hoort
// maar bij één module; is er geen bestand voor deze module, dan is er alleen de eigen toetsbank.
const EXAMENPAD = id => `data/oefentoetsen/${id}-toets-1.json`;
// Eigen vragen met foto's uit de slides van de opleiding: ook lesmateriaal, dus ook versleuteld.
const SLIDESPAD = id => `data/oefentoetsen/${id}-slides.json`;
const BRONNEN = [["alles", "Eigen + officieel"], ["officieel", "Alleen officiële vragen"]];

export default {
  async mount({ main, params, signal }) {
    await laadExtra();
    wortel = signal;
    signal.addEventListener("abort", () => { pauzeer(); actief = null; stopTimer(); });
    const q0 = app.quiz;
    if (q0) await herstelBeelden(q0);
    if (signal.aborted) return;
    // Een gedeelde link terwijl er een toets openstaat: die link stilletjes negeren is het
    // vervelendst van alles, want je ziet gewoon je eigen vragen en denkt dat je meedoet.
    if (q0 && !q0.klaar && params.seed && +params.seed !== q0.seed) return deelKeuze(main, signal, params, q0);
    if (q0 && !q0.klaar) return vraagScherm(main, signal);
    if (q0 && q0.klaar) return uitslag(main, signal);
    await startScherm(main, signal, params);
  }
};

const opslaan = () => { const q = app.quiz; if (q) bewaarToets(app.mod.id, q.klaar ? null : zonderBeelden(q)); };

// Je kunt maar één toets tegelijk open hebben. Komt er een gedeelde link binnen terwijl er een
// toets loopt, dan kies jij wat er met de lopende toets gebeurt — niet de link.
// Dezelfde regel als in het vragenscherm: een volgordevraag staat al door elkaar in `antwoord`,
// dus die telt pas mee als je hem hebt aangeraakt.
const ingevuld = it => it.kind === "volgorde" ? !!it.aangeraakt
  : it.kind === "open" ? !!(it.tekst || "").trim()
  : it.kind === "rekenen" ? !!(it.invoer || "").trim()
  : ["koppel", "matrix", "meer", "invul"].includes(it.kind) ? Object.values(it.antwoord || {}).some(x => Array.isArray(x) ? x.length : x)
  : it.answer !== null && it.answer !== undefined;

function deelKeuze(main, signal, params, q) {
  const bezig = q.items.filter(ingevuld).length;
  main.innerHTML = `<div class="tt">
    <section class="tt-box" role="region" aria-labelledby="tt-dk">
      <div class="tt-box-h"><h1 id="tt-dk">Je hebt een gedeelde toets geopend</h1></div>
      <p>Er staat al een toets van jezelf open: <b>${bezig}</b> van de <b>${q.items.length}</b>
        ${q.items.length === 1 ? "vraag" : "vragen"} ingevuld. Er kan er maar één tegelijk open staan.</p>
      <p class="tt-mute">Start je de gedeelde toets, dan vervalt de toets die nu openstaat en komt hij niet in je overzicht.</p>
      <p class="row">
        <button type="button" class="btn" data-actie="verder">Verder met mijn eigen toets</button>
        <button type="button" class="btn tt-btn-w" data-actie="gedeeld">De gedeelde toets starten</button>
      </p>
    </section></div>`;
  acties(main, {
    verder: () => { zetParams({}); vraagScherm(main, signal); },
    gedeeld: () => { bewaarToets(app.mod.id, null); app.quiz = null; startScherm(main, signal, params); }
  }, signal);
}

// Foto's uit de versleutelde bank staan als data:-URI in de items. Die zijn te groot voor de opslag
// van een lopende toets en horen daar ook niet onversleuteld: bewaard wordt een verwijzing, en bij
// het herstellen komt de foto terug uit de bank (als de kluis dan open is; anders zonder foto).
const BEELDREF = "kluisbeeld:", beelden = new Map();
const beeldSleutel = v => { let h = 5381; for (let i = 0; i < v.length; i++) h = ((h * 33) ^ v.charCodeAt(i)) >>> 0; return `${h.toString(36)}-${v.length.toString(36)}`; };
const isBeeld = v => typeof v === "string" && v.startsWith("data:image/");
function onthoudBeelden(x) { JSON.stringify(x, (k, v) => { if (isBeeld(v)) beelden.set(beeldSleutel(v), v); return v; }); }
const zonderBeelden = q => JSON.parse(JSON.stringify(q, (k, v) => {
  if (!isBeeld(v)) return v;
  const s = beeldSleutel(v); beelden.set(s, v); return BEELDREF + s;
}));
function zetBeelden(x) {
  if (Array.isArray(x)) x.forEach((v, i) => { if (typeof v === "string" && v.startsWith(BEELDREF)) x[i] = beelden.get(v.slice(BEELDREF.length)) || ""; else if (v && typeof v === "object") zetBeelden(v); });
  else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) { if (typeof v === "string" && v.startsWith(BEELDREF)) x[k] = beelden.get(v.slice(BEELDREF.length)) || ""; else if (v && typeof v === "object") zetBeelden(v); }
}
async function herstelBeelden(q) {
  const tekst = JSON.stringify(q.items);
  if (!tekst.includes(BEELDREF)) return;
  const nodig = [...tekst.matchAll(/kluisbeeld:([\w-]+)/g)].map(m => m[1]);
  if (nodig.some(s => !beelden.has(s))) {
    onthoudBeelden(await laadToetsbank(app.mod));
    try { if (await kluisOpen()) onthoudBeelden(await haalJson(SLIDESPAD(app.mod.id))); } catch {}
  }
  zetBeelden(q.items);
}
// De toets op het scherm, met zijn eigen module: bij een modulewissel is app.quiz al die van de andere
// module voordat dit scherm wordt opgeruimd, en dan zou de verkeerde toets worden gepauzeerd.
let actief = null;
function pauzeer() {
  const q = actief?.q;
  if (q && !q.klaar && q.tStart) { q.verstreken = (q.verstreken || 0) + (Date.now() - q.tStart) / 1000; q.tStart = 0; bewaarToets(actief.mod, zonderBeelden(q)); }
}
const resterend = q => q.limit ? Math.max(0, Math.round(q.limit - (q.verstreken || 0) - (q.tStart ? (Date.now() - q.tStart) / 1000 : 0))) : null;
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

// Lesnummers uit een lijst met getallen of labels als "Les 3 – Titel" (oude links en bewaarde toetsen).
const lesNrs = l => [...new Set((l || []).map(x => typeof x === "number" ? x : +(/\d+/.exec(String(x))?.[0] ?? NaN)).filter(Number.isFinite))];
const lesTitel = nr => (app.data.lessen || []).find(l => +l.nr === +nr)?.titel || "";

// "les 1–5", "les 2, 3 en 8" of "alle lessen", voor in zinnen.
function lessenZin(lessen) {
  const nrs = lesNrs(lessen).sort((a, b) => a - b);
  if (!nrs.length) return "alle lessen";
  if (nrs.length > 2 && nrs.every((n, i) => !i || n === nrs[i - 1] + 1)) return `les ${nrs[0]}–${nrs[nrs.length - 1]}`;
  return `les ${nrs.length > 1 ? `${nrs.slice(0, -1).join(", ")} en ${nrs[nrs.length - 1]}` : nrs[0]}`;
}
// Waar een toets over gaat: een hele toetsopbouw, de officiële bank of de gekozen lessen.
const watZin = st => st.matrijs ? `toetsopbouw ${st.matrijs}` : st.examenbank ? "officiële oefentoets" : lessenZin(st.les || []);
const bronZin = b => b === "officieel" ? "alleen officiële vragen" : b === "alles" ? "eigen en officiële vragen" : "eigen oefenvragen";

// ---------- startscherm (T-01) ----------
// De vragen komen uit de toetsbank van de module en, als de kluis open is, uit de versleutelde
// eigen bank (foto's uit de slides) en de officiële bank. Ontbreekt een bestand, dan gewoon zonder.
async function startScherm(main, signal, params) {
  signal = nieuwScherm();
  const pad = EXAMENPAD(app.mod.id), sPad = SLIDESPAD(app.mod.id);
  const [eigenRuw, manifest] = await Promise.all([laadToetsbank(app.mod), laadManifest().catch(() => null)]);
  const metOfficieel = !!manifest?.bestanden?.[pad], metSlides = !!manifest?.bestanden?.[sPad];
  let officieel = null, slidesRuw = null, kluisDicht = false, officieelFout = false;
  if (metOfficieel || metSlides) {
    if (await kluisOpen()) {
      [officieel, slidesRuw] = await Promise.all([
        metOfficieel ? haalJson(pad).catch(() => { officieelFout = true; return null; }) : null,
        metSlides ? haalJson(sPad).catch(() => null) : null]);
    } else kluisDicht = true;
  }
  if (signal.aborted) return;
  const eigen = heeftBank(eigenRuw) ? eigenRuw : null, slides = heeftBank(slidesRuw) ? slidesRuw : null;
  if (!heeftBank(officieel)) officieel = null;
  if (slides) onthoudBeelden(slides);
  const banken = { eigen, slides, officieel };
  // Een toetsopbouw kan vragen uit de bank van een andere module nodig hebben.
  const matrijzen = eigen?.toetsmatrijzen || [], elders = {};
  await Promise.all([...new Set(matrijzen.flatMap(m => m.delen.map(d => d.module)).filter(Boolean))].map(async id => {
    const b = await laadToetsbank(app.modules.find(m => m.id === id)).catch(() => null);
    if (heeftBank(b)) elders[id] = b;
  }));
  if (signal.aborted) return;
  // Voor het foutenboek tellen die vragen mee, zonder lesnummer (dat hoort bij de andere module).
  const foutBanken = { ...banken, extra: { casussen: Object.values(elders).flatMap(b => b.casussen || []),
    vragen: Object.values(elders).flatMap(b => b.vragen.map(v => ({ ...v, les_nr: null }))) } };
  const eigenAl = !!(eigen || slides);

  const kop = `<div class="tt-head"><div>
      <h1 style="view-transition-name:titel">Oefentoets</h1>
      <p class="tt-mute tt-ondert"><span style="view-transition-name:mod-${esc(app.mod.id)}">${esc(app.mod.titel)}</span>. Opgezet als de officiële toets: punten per vraag, casussen en open vragen met een puntenschaal.</p>
    </div></div>`;
  if (!eigen && !metOfficieel && !metSlides) {
    main.innerHTML = `<div class="tt">${kop}
      <section class="tt-box" aria-labelledby="tt-gbh"><div class="tt-box-h"><h2 id="tt-gbh">Nog geen oefenvragen</h2></div>
        <div class="tt-blk"><p class="tt-m0">Voor deze module staan nog geen oefenvragen klaar.</p>
          <p class="tt-mute tt-klein0">Oefen intussen met de <a href="#/flashcards">flashcards</a> of kies een andere module.</p></div>
      </section></div>`;
    return;
  }

  const p = prog(), inst = instellingen();
  const gedeeld = params.seed ? { seed: +params.seed, n: +params.n || 20, les: lesNrs(lijst(params.les)), t: lijst(params.t), tijd: +params.tijd || 0,
    mix: Object.fromEntries((params.mix || "").split(".").map((v, i) => [TYPEN[i], +v || 0])), examen: !!params.examen,
    bron: params.bron === "o" ? "officieel" : "alles" } : null;
  const m = gedeeld?.mix && Object.values(gedeeld.mix).some(Boolean) ? gedeeld.mix : Object.assign({}, MIX_STD, p.mix || {});
  const instel = gedeeld || { n: +params.n || 20, les: lesNrs(lijst(params.les)), t: lijst(params.t), tijd: 0, examen: inst.examen, bron: params.bron === "o" ? "officieel" : "alles" };
  const s = { n: AANTALLEN.includes(instel.n) ? instel.n : 20, les: new Set(instel.les), tijd: instel.tijd, examen: !!instel.examen, bron: instel.bron };
  const bronNu = () => !officieel ? "eigen" : !eigenAl ? "officieel" : s.bron;

  const lessen = bankLessen(banken).map(l => ({ nr: l.nr, titel: lesTitel(l.nr) }));
  const onderwerpen = bankOnderwerpen(banken);
  const alleVoorraad = bankVoorraad(banken, {}).voorraad;
  // Foutenboek: bankvragen die je fout had, en kaarten (uit oudere toetsen, of een bankvraag die naar een kaart verwijst).
  const alleVragen = new Map(bankVragen(foutBanken).map(x => [String(x.v.id), x.v]));
  const foutVragen = Object.keys(p.fouten).filter(id => alleVragen.has(id));
  const foutKaarten = Object.keys(p.fouten).filter(id => !alleVragen.has(id) && app.gen.byId(id));
  const nFout = foutVragen.length + foutKaarten.length;
  const telW = (n, een, meer) => `${n} ${n === 1 ? een : meer}`;
  let snel = [];

  // Onderwerpen per les gegroepeerd, zoals in het ontwerp.
  const groepen = {};
  for (const o of onderwerpen) (groepen[Number.isFinite(o.les) ? `Les ${o.les}` : ""] ||= []).push(o.onderwerp);

  main.innerHTML = `<div class="tt">${kop}
    ${gedeeld ? `<div class="tt-notice tt-notice-info" role="region" aria-label="Gedeelde toets"><p><b>Gedeelde toets.</b> <span class="tt-mute">Iedereen met deze link krijgt dezelfde vragen in dezelfde volgorde.</span></p></div>` : ""}
    ${nFout ? `<div class="tt-notice" role="region" aria-label="Foutenboek">
      <p><b>Foutenboek: ${[foutVragen.length && telW(foutVragen.length, "vraag", "vragen"), foutKaarten.length && telW(foutKaarten.length, "kaart", "kaarten")].filter(Boolean).join(" en ")}.</b> <span class="tt-mute">Wat je in een toets of bij de flashcards fout had en nog niet goed hebt beantwoord.</span></p>
      <div class="tt-acts0">
        ${foutVragen.length ? `<button type="button" class="btn btn-klein" data-actie="toetsFouten">Toets alleen het foutenboek</button>` : ""}
        ${foutKaarten.length ? `<a class="btn btn-klein" href="${link("flashcards", { modus: "fouten" })}">Oefen alleen de ${foutKaarten.length === 1 ? "foute kaart" : "foute kaarten"}</a>
        <button type="button" class="btn btn-klein tt-btn-q" data-actie="foutenNaarFlash">Zet de ${foutKaarten.length === 1 ? "kaart" : "kaarten"} in de flashcards van vandaag</button>` : ""}
        <details class="tt-menu"><summary class="btn btn-klein tt-btn-q">Bekijk ${IC.chev}</summary>
          <div class="tt-pop tt-pop-r"><ul class="tt-poplijst">${foutVragen.slice(0, 40).map(id => `<li>${esc(kort(plain(alleVragen.get(id).vraag || id), 70))}</li>`).join("")}${foutKaarten.slice(0, 40).map(id => `<li><a href="${link("begrippen", { id })}">${esc(kort(plain(app.gen.byId(id).begrip), 70))}</a></li>`).join("")}</ul></div></details>
      </div></div>` : ""}
    ${matrijzen.map((m, i) => `<section class="tt-box tt-matrijs" aria-labelledby="tt-mah${i}">
      <div class="tt-box-h"><h2 id="tt-mah${i}">${esc(m.titel)}</h2><span class="tt-sub">Hele toets, opgebouwd als de oefentoets in Remindo</span></div>
      <div class="tt-blk">${m.toelichting ? `<p class="tt-m0">${rich(m.toelichting)}</p>` : ""}
        <ul class="tt-delen">${m.delen.map(d => `<li><b>${esc(d.naam)}</b> <span class="tt-mono">${d.n}</span> vragen${d.uitleg ? `<span class="tt-mute">${esc(d.uitleg)}</span>` : ""}</li>`).join("")}</ul></div>
      <div class="tt-acts"><button type="button" class="btn btn-primary" data-actie="matrijs" data-k="${i}" data-examen="1">Start als examen</button>
        <button type="button" class="btn" data-actie="matrijs" data-k="${i}">Oefen met directe feedback</button></div>
    </section>`).join("")}
    <form id="qs" class="tt-work">
      <section class="tt-box tt-m0" aria-labelledby="tt-fbh">
        <div class="tt-box-h"><h2 id="tt-fbh">Oefentoets samenstellen</h2><span class="tt-sub">Kies lessen, onderwerpen en vraagtypes; rechts zie je wat je krijgt.</span></div>
        ${lessen.length ? `<div class="tt-lpick">
          <div class="tt-lpick-h"><h3 id="tt-lk">Lessen, meerdere tegelijk</h3>
            <div class="tt-quick" role="group" aria-label="Snelkeuze per toets"><span id="tt-snel" class="tt-quick"></span>
              <button type="button" class="btn btn-klein tt-btn-q" data-actie="lesAlles">Alles kiezen</button>
              <button type="button" class="btn btn-klein tt-btn-q" data-actie="lesWis">Wis selectie</button></div></div>
          <div class="tt-chips" role="group" aria-labelledby="tt-lk">${lessen.map(l => `<button type="button" class="tt-chip" data-actie="les" data-les="${l.nr}" aria-pressed="${s.les.has(l.nr)}"${l.titel ? ` title="${esc(l.titel)}"` : ""}>${IC.cb}Les ${l.nr} <span class="tt-id" data-n="${l.nr}">0</span></button>`).join("")}</div>
        </div>` : ""}
        <div class="tt-fmeta" role="status"><span id="qselinfo"></span></div>
        <div class="tt-frow">
          <div class="tt-fld"><span id="qt-l">Onderwerpen</span>
            <details class="tt-menu" id="tt-ondmenu"><summary class="btn btn-klein" aria-describedby="qt-l"><span id="qt-uit">Alle onderwerpen</span> ${IC.chev}</summary>
              <div class="tt-pop" role="group" aria-label="Onderwerpen, meerdere tegelijk">
                <button type="button" class="btn btn-klein tt-btn-q" data-actie="ondAlles">Alle onderwerpen</button>
                ${Object.entries(groepen).map(([les, os]) => `${les ? `<p>${esc(les)}</p>` : ""}${os.map(o => `<label><input type="checkbox" data-keuze="qt" value="${esc(o)}" ${instel.t.includes(o) ? "checked" : ""}> ${esc(o)}</label>`).join("")}`).join("")}
              </div></details></div>
          ${seg("qn", "Aantal vragen", AANTALLEN.map(n => [n, n]), s.n, "aantal", true)}
        </div>
        ${eigenAl && officieel ? `<div class="tt-frow">${seg("qbron", "Vragen", BRONNEN, s.bron, "bron")}</div>` : ""}
        <div class="tt-frow">${seg("qtime", "Tijd per vraag", TIJDEN, s.tijd, "tijd")}</div>
        <div class="tt-frow tt-exam">
          <button type="button" class="tt-sw" role="switch" id="qexam" data-actie="examen" aria-checked="${s.examen}" aria-describedby="tt-exu"><span class="tt-trk" aria-hidden="true"><span class="tt-knob"></span></span>Examensimulatie <span class="tt-st" aria-hidden="true">${s.examen ? "aan" : "uit"}</span></button>
          <ul id="tt-exu"><li>Geen feedback tot je inlevert</li><li>Vrij heen en terug</li><li>Vragen markeren</li><li>Eén totale tijd</li></ul>
        </div>
        <details class="tt-mixd" open>
          <summary>${IC.chev}<h3>Verdeling vraagtypes</h3><span class="tt-sum" id="tt-mixsum"></span></summary>
          <ul class="tt-mix">${TYPEN.map(k => `<li class="${alleVoorraad[k] ? "" : "tt-leeg"}" id="mixli-${k}"><label for="mix-${k}">${TYPENAAM[k]}<small>${HELP[k]}<span id="mixvr-${k}">${alleVoorraad[k] ? "" : " · niet in de vragenbank van deze module"}</span></small></label>
            <input type="range" id="mix-${k}" data-invoer="mix" min="0" max="100" step="5" value="${alleVoorraad[k] ? (m[k] || 0) : 0}" ${alleVoorraad[k] ? "" : "disabled"}>
            <output id="mixout-${k}" for="mix-${k}">0%</output></li>`).join("")}</ul>
          <div class="tt-mixf"><span id="mixinfo" aria-live="polite"></span><button type="button" class="btn btn-klein tt-btn-q" data-actie="mixreset">Terug naar standaard</button></div>
        </details>
      </section>
      <aside class="tt-box tt-sess tt-m0" aria-labelledby="tt-sumh">
        <div class="tt-box-h"><h2 id="tt-sumh">Deze toets</h2><span id="tt-moduspil"></span></div>
        <div id="tt-samen"></div>
        <div class="tt-go">
          <button class="btn btn-primary tt-btn-w" type="submit">Start toets</button>
          <button type="button" class="btn tt-btn-w" data-actie="deel">${IC.link}Kopieer link naar deze toets</button>
          <p>De link opent deze toets met dezelfde instellingen en dezelfde vragen.</p>
        </div>
      </aside>
    </form>
    ${metOfficieel || metSlides ? `<section id="examenbank" class="tt-box tt-quiet" aria-labelledby="tt-exh">
      <div class="tt-box-h"><h2 id="tt-exh">${metOfficieel ? "Gebaseerd op de officiële oefentoets" : "Vragen met foto's uit de slides"}</h2><span class="tt-lock tt-mute">${IC.slot}lesmateriaal, versleuteld</span></div>
      ${kluisDicht ? `<div class="tt-blk">${slotKaart([metOfficieel && "de vragen uit de officiële oefentoets", metSlides && "oefenvragen met foto's uit de slides"].filter(Boolean).join(" en "))}</div>`
        : `${metOfficieel ? (officieelFout || !officieel ? `<p class="tt-blk m0" role="alert">De officiële vragen konden niet geladen worden.</p>`
          : `<p class="tt-uitleg">${officieel.toets ? `${esc(officieel.toets)}: ` : ""}${officieel.vragen.length} vragen uit de officiële oefentoets doen mee in de toets hierboven.
            ${eigenAl ? "Kies bij <b>Vragen</b> of je ze mengt met de eigen oefenvragen of alleen deze maakt." : ""}</p>`) : ""}
          ${slides ? `<p class="tt-uitleg">${slides.vragen.length} oefenvragen met foto's uit de slides doen mee als eigen oefenvragen.</p>` : ""}
          <p class="tt-uitleg tt-uitleg-v">Open vragen kijk je zelf na met het puntenmodel. Een matrixvraag krijgt punten per rij, zoals op de echte toets.</p>`}
    </section>` : ""}
    <div id="tt-wijzer"></div>
  </div>`;

  const leesMix = () => Object.fromEntries(TYPEN.map(k => [k, +$(`#mix-${k}`, main).value]));
  const instellingenNu = () => ({ n: s.n, les: [...s.les], t: leesKeuze("qt", main), tijd: s.tijd, examen: s.examen, bron: bronNu(), mix: leesMix() });

  function werkBij() {
    const st = instellingenNu(), w = st.mix, somAlles = Object.values(w).reduce((a, x) => a + x, 0);
    const sel = bankVoorraad(banken, { lessen: st.les, onderwerpen: st.t, bron: st.bron });
    // Lessen, snelkeuzes en het aantal vragen per les (bij de gekozen bron).
    const perLes = Object.fromEntries(bankLessen(banken, st.bron).map(l => [l.nr, l.n]));
    $$("[data-actie=les]", main).forEach(b => b.setAttribute("aria-pressed", String(s.les.has(+b.dataset.les))));
    $$("[data-n]", main).forEach(el => { el.textContent = perLes[el.dataset.n] || 0; });
    $$("[data-actie=snel]", main).forEach(b => {
      const want = snel[+b.dataset.k].nrs;
      b.setAttribute("aria-pressed", String(want.length === s.les.size && want.every(l => s.les.has(l))));
    });
    const lesTitels = lessen.filter(l => s.les.has(l.nr) && l.titel).map(l => `les ${l.nr} ${l.titel}`);
    $("#qselinfo", main).innerHTML = `<b>${sel.items}</b> ${sel.items === 1 ? "vraag" : "vragen"} in deze selectie, uit ${st.les.length ? `${st.les.length} ${st.les.length === 1 ? "les" : "lessen"}` : "alle lessen"}${lesTitels.length ? ` <span class="tt-mute">(${esc(lesTitels.join(", "))})</span>` : ""}`;
    $("#qt-uit", main).textContent = !st.t.length ? "Alle onderwerpen" : st.t.length === 1 ? kort(st.t[0], 34) : `${st.t.length} onderwerpen`;
    // Verdeling: alleen typen met vragen in deze selectie tellen mee; de rest valt weg.
    const n = Math.min(s.n, sel.items);
    const beschikbaar = TYPEN.filter(k => sel.voorraad[k] && w[k]);
    const som = beschikbaar.reduce((a, k) => a + w[k], 0);
    const aantal = Object.fromEntries(beschikbaar.map(k => [k, som ? Math.round(n * w[k] / som) : 0]));
    for (const k of TYPEN) {
      $(`#mixout-${k}`, main).textContent = somAlles ? `${Math.round(w[k] / somAlles * 100)}%` : "0%";
      if (alleVoorraad[k]) {
        $(`#mixvr-${k}`, main).textContent = sel.voorraad[k] ? ` · ${sel.voorraad[k]} in deze selectie` : " · niet in deze selectie";
        $(`#mixli-${k}`, main).classList.toggle("tt-leeg", !sel.voorraad[k]);
      }
    }
    const types = beschikbaar.map(k => `${aantal[k]} ${TYPENAAM[k].toLowerCase()}`);
    const weg = TYPEN.filter(k => w[k] && !sel.voorraad[k]).map(k => TYPENAAM[k].toLowerCase());
    $("#mixinfo", main).textContent = !somAlles ? "Zet minstens één type op meer dan 0."
      : `${types.length ? `Ongeveer ${types.join(", ")}.` : "Geen van deze types zit in de selectie; je krijgt wat er is."}${weg.length ? ` Geen vragen voor ${weg.join(", ")} in deze selectie; die vallen weg.` : ""}`;
    $("#tt-mixsum", main).innerHTML = `${TYPEN.filter(k => w[k]).length} types, samen <b>${n}</b> vragen`;
    $("#qs button[type=submit]", main).disabled = !somAlles || !sel.items;
    // Samenvatting rechts
    const totaal = s.tijd ? Math.round(s.tijd * n / 60) : 0;
    const snelNaam = snel.find((x, i) => $(`[data-actie=snel][data-k="${i}"]`, main)?.getAttribute("aria-pressed") === "true");
    $("#tt-moduspil", main).innerHTML = pill("b", s.examen ? "examensimulatie" : "oefenen");
    $("#tt-samen", main).innerHTML = `
      <div class="tt-blk"><p class="tt-line">${n} vragen uit ${esc(lessenZin(st.les))}${totaal ? `, ~${totaal} min` : ""}, ${s.examen ? "examensimulatie" : "oefenmodus"}</p>
        ${snelNaam ? `<p class="tt-mute tt-klein0">Zelfde lessen als ${esc(snelNaam.label.replace(/:.*/, ""))}${snelNaam.termijn ? `, ${esc(snelNaam.termijn)}` : ""}.</p>` : ""}
        ${n < s.n ? `<p class="tt-mute tt-klein0">Je koos ${s.n}, maar deze selectie heeft er ${sel.items}.</p>` : ""}</div>
      <div class="tt-cnt"><div><span>Vragen</span><b>${n}</b></div><div><span>Per vraag</span><b>${s.tijd ? (s.tijd < 120 ? `${s.tijd} s` : "2 min") : "–"}</b></div><div><span>Totaal</span><b>${totaal ? `~${totaal} min` : "vrij"}</b></div></div>
      <dl class="tt-dl">
        <div><dt>Lessen</dt><dd>${st.les.length ? esc(st.les.slice().sort((a, b) => a - b).join(", ")) : "Alle"} <span class="tt-mute">(<span class="tt-mono">${sel.items}</span> vragen)</span></dd></div>
        <div><dt>Onderwerpen</dt><dd>${st.t.length ? esc(st.t.join(", ")) : "Alle"}</dd></div>
        <div><dt>Vraagtypes</dt><dd>${types.length ? esc(types.join(", ")) : "–"}</dd></div>
        ${metOfficieel || metSlides ? `<div><dt>Bron</dt><dd>${esc(bronZin(st.bron))}${kluisDicht ? ` <span class="tt-mute">(versleutelde vragen op slot)</span>` : ""}</dd></div>` : ""}
        <div><dt>Feedback</dt><dd>${s.examen ? "Pas na het inleveren" : "Na elke vraag"}</dd></div>
        <div><dt>Normering</dt><dd>${inst.norm === "cesuur" ? `cesuur ${inst.cesuur}%` : "lineair, 1 + 9 × score"}${inst.gokcorrectie ? ", gokcorrectie" : ""}. <a href="#/instellingen">Aanpassen</a></dd></div>
      </dl>`;
  }
  werkBij();

  // Toetswijzer (formuleblad, regels, aanpak) onder de instellingen; zonder bestand blijft het vak leeg.
  Promise.all([laadToetswijzer(app.mod).catch(() => null), laadDeadlines(app.mod).catch(() => null)]).then(([w, d]) => {
    const vak = $("#tt-wijzer", main);
    if (!signal.aborted && vak) vak.innerHTML = toetswijzerHtml(w, d);
  });

  // Snelkeuzes per officiële toets komen uit de deadlines van de module; zonder bestand blijven ze weg.
  laadDeadlines(app.mod).then(d => {
    if (signal.aborted) return;
    snel = toetsSnelkeuzes(d, lessen);
    const vak = $("#tt-snel", main); if (!vak) return;
    vak.innerHTML = snel.map((x, i) => `<button type="button" class="tt-chip tt-tq" data-actie="snel" data-k="${i}" aria-pressed="false">${esc(x.label)}${x.termijn ? ` <span class="tt-id">${esc(x.termijn)}</span>` : ""}</button>`).join("");
    werkBij();
  }).catch(() => {});

  // Het slot van de officiële vragen: na het openen tekent het scherm zichzelf opnieuw, met dezelfde keuzes.
  const slotVak = $("#examenbank", main);
  if (kluisDicht && slotVak) slotActies(slotVak, { signal, klaar: () => {
    const st = instellingenNu();
    startScherm(main, wortel, { les: st.les.join(SEP), t: st.t.join(SEP), n: st.n });
  } });

  acties(main, {
    les: el => { const l = +el.dataset.les; s.les.has(l) ? s.les.delete(l) : s.les.add(l); werkBij(); },
    snel: el => { const x = snel[+el.dataset.k]; s.les = new Set(x.nrs); werkBij(); say(`${x.label} gekozen`); },
    lesAlles: () => { s.les = new Set(lessen.map(l => l.nr)); werkBij(); say("Alle lessen gekozen"); },
    lesWis: () => { s.les.clear(); werkBij(); say("Selectie gewist, alle lessen tellen mee"); },
    ondAlles: () => { $$("input[data-keuze=qt]", main).forEach(i => (i.checked = false)); werkBij(); say("Alle onderwerpen geselecteerd"); },
    aantal: el => { s.n = +el.dataset.v; zetSeg(main, "qn", s.n); werkBij(); },
    tijd: el => { s.tijd = +el.dataset.v; zetSeg(main, "qtime", s.tijd); werkBij(); },
    bron: el => { s.bron = el.dataset.v; zetSeg(main, "qbron", s.bron); werkBij(); },
    examen: el => { s.examen = !s.examen; el.setAttribute("aria-checked", String(s.examen)); $(".tt-st", el).textContent = s.examen ? "aan" : "uit"; werkBij(); },
    mix: () => { p.mix = leesMix(); bewaar(); werkBij(); },
    mixreset: () => { for (const k of TYPEN) { const i = $(`#mix-${k}`, main); if (!i.disabled) i.value = MIX_STD[k]; } p.mix = leesMix(); bewaar(); werkBij(); say("Verdeling terug op standaard"); },
    deel: async () => {
      const st = instellingenNu(), seed = gedeeld?.seed || Math.floor(Math.random() * 1e9);
      const url = `${location.origin}${location.pathname}${link("toets", { seed, n: st.n, les: st.les.join(SEP), t: st.t.join(SEP), tijd: st.tijd, examen: st.examen ? 1 : "", bron: st.bron === "officieel" ? "o" : "", mix: TYPEN.map(k => st.mix[k]).join(".") })}`;
      try { await navigator.clipboard.writeText(url); toast("Link gekopieerd. Wie hem opent, krijgt dezelfde vragen."); }
      catch { prompt("Kopieer deze link:", url); }
    },
    matrijs: el => {
      const m = matrijzen[+el.dataset.k];
      begin(bouwMatrijs(m, id => id ? { eigen: elders[id] } : { eigen, slides }, { weightOf }),
        { matrijs: m.titel, les: [], t: [], tijd: 0, examen: !!el.dataset.examen, bron: "eigen" });
    },
    toetsFouten: () => {
      const n = bankVoorraad(foutBanken, { ids: foutVragen, bron: bronNu() }).items;
      start({ ...instellingenNu(), ids: foutVragen, n: Math.min(n || foutVragen.length, 40), les: [], t: [] }, foutBanken);
    },
    foutenNaarFlash: () => {
      const now = Date.now();
      for (const id of foutKaarten) p.cards[id] = nuHerhalen(p.cards[id], now);
      bewaar(); app.flash = null; toast(`${foutKaarten.length} ${foutKaarten.length === 1 ? "kaart staat" : "kaarten staan"} klaar in de flashcards.`);
    }
  }, signal);
  main.addEventListener("change", e => { if (e.target.dataset?.keuze) werkBij(); }, { signal });
  $("#qs", main).addEventListener("submit", e => { e.preventDefault(); start({ ...instellingenNu(), seed: gedeeld?.seed }); }, { signal });

  function start(st, uit = banken) {
    const toets = bouwToets(uit, { n: Math.min(st.n, 200), mix: st.mix, lessen: st.les, onderwerpen: st.t, bron: st.bron,
      ids: st.ids || null, random: st.seed ? seeded(st.seed) : Math.random, weightOf: st.seed ? () => 1 : id => weightOf(id) });
    if (st.seed && toets.items.length) zetParams({});
    begin(toets, st);
  }
  function begin({ items, aanpassing }, st) {
    if (!items.length) { say("Geen vragen beschikbaar voor deze selectie"); toast("Geen vragen in deze selectie."); return; }
    app.quiz = { items, i: 0, limit: st.tijd ? st.tijd * items.length : 0, verstreken: 0, tStart: 0, klaar: false, aanpassing,
      examen: st.examen, seed: st.seed || null, instel: { ...st, ids: undefined }, fase: "vragen", begin: new Date().toISOString() };
    opslaan();
    vraagScherm(main, signal);
    main.focus({ preventScroll: true });
  }
}


// Afbeeldingen bij een casus of vraag, met een knop om te vergroten.
function figuren(lijstA, nrVan = 1) {
  if (!lijstA.length) return "";
  return `<div class="tt-figs">${lijstA.map((a, j) => `<figure class="tt-fig">
    <div class="tt-fig-img"><img src="${esc(a.src)}" alt="${esc(a.alt)}" loading="lazy"></div>
    <figcaption><span><b>Afbeelding ${j + nrVan}.</b> ${a.bijschrift ? rich(a.bijschrift) : esc(a.alt)}</span>
      <button type="button" class="btn btn-klein tt-btn-q" data-actie="vergroot" data-src="${esc(a.src)}" data-alt="${esc(a.alt)}" data-bij="${esc(a.bijschrift || a.alt)}" data-nr="${j + nrVan}" aria-label="Vergroot afbeelding ${j + nrVan}${a.alt ? `, ${esc(a.alt)}` : ""}">${IC.zoom}Vergroot</button></figcaption>
  </figure>`).join("")}</div>`;
}

// De ingeklapte balk met de instellingen van de lopende of afgelopen toets (T-03, T-04).
function instelBox(q) {
  const st = q.instel || {};
  const gekozen = lesNrs(st.les).sort((a, b) => a - b);
  const sum = `<b>${q.items.length}</b> vragen, ${esc(watZin(st))}${st.bron && st.bron !== "eigen" ? `, ${bronZin(st.bron)}` : ""}${st.tijd ? `, <b>${st.tijd} s</b> per vraag` : ", geen tijdslimiet"}, ${q.examen ? "examensimulatie" : "oefenmodus (geen examensimulatie)"}`;
  return `<details class="tt-box tt-filt">
    <summary>${IC.chev}<h2>Toetsinstellingen</h2><span class="tt-sum">${sum}</span></summary>
    ${gekozen.length ? `<div class="tt-lpick"><div class="tt-lpick-h"><h3>Lessen in deze toets</h3></div>
      <div class="tt-chips">${gekozen.map(nr => `<span class="tt-chip tt-chip-vast" data-aan="true"${lesTitel(nr) ? ` title="${esc(lesTitel(nr))}"` : ""}>${IC.cb}Les ${nr}</span>`).join("")}</div></div>` : ""}
    ${st.t?.length ? `<div class="tt-fmeta"><span>Onderwerpen: ${esc(st.t.join(", "))}</span></div>` : ""}
    <div class="tt-fmeta"><span class="tt-mute">Lessen en instellingen liggen vast zolang de toets loopt. Kies <b>Nieuwe toets</b> op de uitslag om ze te wijzigen.</span></div>
  </details>`;
}

// ---------- vraagscherm (T-02, T-03, T-06, T-07, T-09) ----------
function vraagScherm(main, signal) {
  signal = nieuwScherm();
  const q = app.quiz;
  actief = { q, mod: app.mod.id };
  q.tStart = Date.now();
  const tijdOp = q.limit && resterend(q) <= 0;
  if (tijdOp && !q.examen) return einde(main, signal, true);
  const blokken = groepeerPerCasus(q.items);

  main.innerHTML = `<div class="tt">
    <div class="tt-head"><div>
      <h1 style="view-transition-name:titel">Oefentoets</h1>
      <p class="tt-mute tt-ondert">${esc(app.mod.titel)}. ${q.examen ? "Examensimulatie" : "Oefenen"}${q.instel?.examenbank || q.instel?.bron === "officieel" ? " met de officiële oefentoets" : q.instel?.matrijs ? `, ${esc(watZin(q.instel))}` : ` over ${esc(lessenZin(q.instel?.les || []))}`}, ${q.items.length} vragen.</p>
    </div>
      <div class="tt-tools">${q.limit ? `<div class="tt-timer" role="timer" aria-live="off">${IC.klok}${q.examen ? "Nog" : "Resterende tijd"} <b id="timer">${mmss(resterend(q))}</b>${q.examen ? ` <span class="tt-mono">van ${mmss(q.limit)}</span>` : ""}</div>` : ""}
        <button type="button" class="btn" data-actie="focus" aria-pressed="${document.body.classList.contains("focus")}" aria-keyshortcuts="f">Focus <kbd class="tt-kbd">f</kbd></button></div>
    </div>
    ${instelBox(q)}
    <div class="tt-work tt-work-vraag" id="tt-work">
      <div id="vraag" class="tt-vraag"></div>
      <aside class="tt-box tt-sess tt-m0" id="tt-paneel" aria-labelledby="tt-ph"></aside>
    </div>
  </div>`;
  const vak = $("#vraag", main), werk = $("#tt-work", main);

  // De pagina die nu getoond wordt: een losse vraag of een hele casus. Tijdens het nakijken van
  // open vragen in de examensimulatie is het één deelvraag tegelijk, met de casus erboven.
  const pagina = () => q.fase === "nakijken"
    ? { start: q.i, eind: q.i, idx: [q.i], casus: q.items[q.i].casus || null }
    : blokVan(blokken, q.i);
  const uitslagZichtbaar = it => (it.behaald !== null && !q.examen) || (q.examen && q.fase === "nakijken" && it.kind === "open");
  const itVan = el => q.items[+el.closest("[data-qi]").dataset.qi];
  const kaartVanIdx = i => q.items[i];

  function tekenVraag(focus) {
    const b = pagina(), meer = b.idx.length > 1 || !!b.casus;
    werk.classList.toggle("tt-work-casus", !!b.casus);
    q.i = b.start;
    vak.innerHTML = b.casus ? `<div class="tt-cwork">
        ${casusBlok(b)}
        <div class="tt-qs">${b.idx.map(i => kaart(i, b)).join("")}<div class="tt-qact tt-qact-los" id="qknoppen"></div></div>
      </div>` : kaart(b.start, b);
    knoppen(b);
    paneel(b);
    for (const i of b.idx) { if (uitslagZichtbaar(q.items[i])) linkTermen($(`[data-qi="${i}"]`, vak), q.items[i].id); koppelVolgorde(i); }
    if (focus) { $(focus, vak)?.focus({ preventScroll: true }); return; }
    const alles = b.idx.every(i => q.items[i].behaald !== null);
    if (alles && !q.examen || q.fase === "nakijken" && q.items[b.start].behaald !== null) { $("#next", main)?.focus({ preventScroll: true }); return; }
    if (!meer) vak.querySelector(".tt-opt:not([disabled]), textarea:not([readonly]), input, select, [data-actie=controleer]")?.focus({ preventScroll: true });
  }

  function casusBlok(b) {
    const c = b.casus, n = b.idx.length, letters = b.idx.map(i => (q.items[i].casus?.letter || "").toLowerCase());
    const punten = c.punten ?? b.idx.reduce((s, i) => s + q.items[i].punten, 0);
    const lesTags = [...new Set(b.idx.map(i => lesTag(q.items[i])).filter(Boolean))];
    const afb = afbeeldingenVan(c);
    return `<section class="tt-casus" aria-labelledby="tt-ch">
      <div class="tt-card-h"><div class="tt-tagrow">${lesTags.map(l => `<span class="tt-tag">${esc(l)}</span>`).join("")}${pill("x", "casus")}<span class="tt-mono tt-mute tt-klein">vraag ${nummers(blokVan(blokken, b.start))} van ${q.items.length}</span></div>${pill("b", pt(punten))}</div>
      <div class="tt-cs-b">
        <h2 class="tt-ctitle" id="tt-ch">${esc(c.titel)}</h2>
        <div class="tt-ctext">${rich(c.tekst || "")}</div>
        ${q.fase === "nakijken" ? "" : `<p class="tt-hint">${IC.info}<span>${n} deelvragen${letters.every(Boolean) && n > 1 ? `, ${letters[0]} tot en met ${letters[n - 1]}` : ""}. Lees eerst alle deelvragen: ze bouwen op elkaar voort.</span></p>`}
        ${figuren(afb)}
        ${c.achtergrond?.length ? `<details class="tt-bgl" open><summary>${IC.chev}Gegeven</summary><ul>${c.achtergrond.map(x => `<li>${rich(x)}</li>`).join("")}</ul></details>` : ""}
        ${c.bron ? `<p class="tt-hint tt-hint-z">${IC.info}<span>Hulpmiddel: de figuren en schema's bij deze stof staan in ${slideLink(c.bron)}.</span></p>` : ""}
      </div>
    </section>`;
  }

  // Eén vraagkaart. Binnen een casus is het een deelvraag ("5a"), anders de hele vraag.
  function kaart(i, b) {
    const it = q.items[i], k = kaartVan(it), uit = uitslagZichtbaar(it), inC = !!b.casus;
    const suf = inC ? `-${i}` : "";
    const nr = inC ? `${blokVan(blokken, i).start + 1}${(it.casus?.letter || LETTERS[i - b.start] || "").toLowerCase()}` : "";
    const afb = afbeeldingenVan(it).length ? afbeeldingenVan(it) : afbeeldingenVan(k);
    const kopTags = inC ? `<span class="tt-dvn">${esc(nr)}</span>${pill("x", typeKlein(it))}${it.bron === "officieel" ? pill("x", "officieel") : ""}`
      : `${lesTag(it) ? `<span class="tt-tag">${esc(lesTag(it))}</span>` : it.groep ? `<span class="tt-tag">${esc(kort(it.groep, 40))}</span>` : ""}${ondVan(it) ? `<span class="tt-tag">${esc(kort(ondVan(it), 40))}</span>` : ""}${pill("x", typeKlein(it))}${it.bron === "officieel" ? pill("x", "officieel") : ""}`;
    const titel = inC ? `<h3 id="qtext${suf}" class="tt-q tt-dq">${rich(it.prompt)}</h3>` : `<h2 id="qtext" class="tt-q">${rich(it.prompt)}</h2>`;
    return `<section class="tt-card${uit ? " tt-klaar" : ""}" data-qi="${i}" aria-labelledby="qtext${suf}">
      <div class="tt-card-h"><div class="tt-tagrow">${kopTags}</div>
        <div class="tt-ctools">${k ? sterKnop(k.id) : ""}${puntPil(it, uit)}</div></div>
      <div class="tt-card-b">
        ${inC ? "" : `<p class="tt-qnr">${q.fase === "nakijken" ? `Nakijken: vraag ${i + 1} van ${q.items.length}` : `Vraag ${i + 1} van ${q.items.length}`}</p>`}
        ${titel}
        ${it.intro ? `<div class="tt-intro">${rich(it.intro)}</div>` : ""}
        ${figuren(afb)}
        ${body(it, uit, suf)}
      </div>
      ${it.kind === "open" && uit && it.behaald === null ? rubriek(it, suf) : ""}
      <p class="tt-meld vraag-meld">${meldVraagLink(it, k)}</p>
      ${inC ? "" : `<div class="tt-qact" id="qknoppen"></div>`}
    </section>`;
  }

  function puntPil(it, uit) {
    if (!uit || it.behaald === null) return pill("b", pt(it.punten));
    return pill(it.behaald === it.punten ? "g" : it.behaald > 0 ? "a" : "r", `${pf(it.behaald)}/${pf(it.punten)}`);
  }

  function body(it, uit, suf) {
    const dis = uit ? "disabled" : "";
    switch (it.kind) {
      case "mc": {
        const gekozen = it.opts.findIndex(o => o.id === it.answer);
        return `<fieldset class="tt-opts"><legend class="tt-opleg">Kies één antwoord.</legend>${it.opts.map((o, j) => {
          const st = uit ? (o.id === it.correct ? "ok" : o.id === it.answer ? "no" : "dim") : (o.id === it.answer ? "sel" : "");
          const why = uit ? (o.id === it.correct ? `juist, ${pt(it.punten)}` : o.id === it.answer ? "jouw keuze" : "") : "";
          return `<button type="button" class="tt-opt ${st}" data-actie="mc" data-id="${esc(o.id)}" ${dis} aria-pressed="${o.id === it.answer}"><span class="tt-lt" aria-hidden="true">${LETTERS[j]}</span><span class="tt-tx">${optieHtml(o)}</span>${why ? `<span class="tt-why">${why}</span>` : ""}</button>`;
        }).join("")}</fieldset>
        ${uit ? feedback(it) : q.examen && gekozen >= 0 ? `<p class="tt-chosen" role="status"><span>Gekozen: <b>${LETTERS[gekozen]}</b>.</span><span>Je ziet pas na het inleveren of het goed is.</span></p>` : ""}`;
      }
      case "meer": return `<fieldset class="tt-opts"><legend class="tt-opleg">Vink alle juiste antwoorden aan. Een fout vinkje gaat van een goed vinkje af.</legend>${it.opts.map(o => {
          const aan = !!it.antwoord?.[o.id], juist = it.goed.includes(o.id);
          const why = uit ? (juist ? (aan ? "juist" : "juist, niet aangevinkt") : aan ? "hoort er niet bij" : "") : "";
          return `<label class="tt-opt ${uit ? (juist ? "ok" : aan ? "no" : "dim") : aan ? "sel" : ""}"><input type="checkbox" class="tt-vink" data-wijzig="meer" data-id="${esc(o.id)}" ${aan ? "checked" : ""} ${dis}><span class="tt-tx">${optieHtml(o)}</span>${why ? `<span class="tt-why">${why}</span>` : ""}</label>`;
        }).join("")}</fieldset>${naControle(it, uit)}`;
      case "matrix": return `<div class="tt-mxw"><div class="tt-mx" style="--k:${it.kolommen.length}">
          <div class="tt-mxh" aria-hidden="true"><span></span>${it.kolommen.map(k => `<span>${rich(k)}</span>`).join("")}</div>
          ${it.rijen.map(rij => { const mijn = it.antwoord?.[rij.id] || [];
            return `<div class="tt-mxr" role="${it.meer ? "group" : "radiogroup"}" aria-label="${esc(plain(rij.label) || rij.beeld?.alt || "")}">
              <div class="tt-mxl">${optieHtml({ text: rij.label, beeld: rij.beeld })}</div>
              ${it.kolommen.map((k, j) => { const aan = mijn.includes(j), juist = rij.goed.includes(j);
                return `<label class="tt-mxc ${uit ? (juist ? "ok" : aan ? "no" : "") : ""}"><input type="${it.meer ? "checkbox" : "radio"}" name="mx-${q.items.indexOf(it)}-${rij.id}" data-wijzig="matrix" data-rij="${rij.id}" data-k="${j}" ${aan ? "checked" : ""} ${dis}><span class="tt-mxk">${rich(k)}</span>${uit && (juist || aan) ? `<span class="tt-mxm"><span aria-hidden="true">${juist ? "✓" : "✕"}</span><span class="visually-hidden">${juist ? "juist" : "fout gekozen"}</span></span>` : ""}</label>`; }).join("")}
            </div>`; }).join("")}
        </div></div>
        ${uit ? "" : `<p class="tt-howto">${it.meer ? "Per rij kunnen meer vakjes juist zijn. Een fout vinkje gaat van een goed vinkje af." : "Kies één vakje per rij."}</p>`}${naControle(it, uit)}`;
      case "invul": return `<div class="tt-invul">${rich(it.zin).replace(/\{(\d+)\}/g, (_, n) => {
          const l = it.lijsten[+n], mijn = it.antwoord?.[l.id] || "", goed = mijn === l.goed;
          return `<span class="tt-gat ${uit ? (goed ? "ok" : "no") : ""}"><select class="tt-sel" data-wijzig="koppel" data-id="${l.id}" aria-label="Keuzelijst ${+n + 1}" ${dis}><option value="">kies…</option>${l.opts.map(o => `<option value="${o.id}" ${o.id === mijn ? "selected" : ""}>${esc(plain(o.text))}</option>`).join("")}</select>${uit ? `<span class="tt-kjuist">${goed ? "goed" : `juist: ${esc(plain(l.opts.find(o => o.id === l.goed).text))}`}</span>` : ""}</span>`;
        })}</div>${naControle(it, uit)}`;
      case "open": {
        if (uit && it.behaald !== null) return feedback(it);
        if (uit) return `<label class="tt-lbl" for="antwoord${suf}"><span>Jouw antwoord</span><span class="tt-mute tt-n">Ingeleverd, alleen-lezen tijdens het nakijken</span></label>
          <textarea class="tt-ans" id="antwoord${suf}" readonly>${esc(it.tekst || "")}</textarea>${it.tekst ? "" : `<p class="tt-mute tt-klein0">Je liet deze vraag leeg.</p>`}
          ${modelBlok(it)}`;
        const eerder = (prog().antwoorden[it.id] || []).slice(-1)[0];
        return `<label class="tt-lbl" for="antwoord${suf}"><span>Jouw antwoord</span><span class="tt-mute tt-n" id="telling${suf}">${telling(it.tekst || "")}</span></label>
          <textarea class="tt-ans" id="antwoord${suf}" rows="5" data-invoer="tekst" placeholder="Typ hier je antwoord.">${esc(it.tekst || "")}</textarea>
          ${eerder ? `<details class="tt-eerder"><summary>${IC.chev}Je vorige antwoord (${new Date(eerder.d).toLocaleDateString("nl-NL", { day: "numeric", month: "short" })}, ${eerder.p}/${eerder.max})</summary><p>${esc(eerder.t) || "<em>leeg gelaten</em>"}</p></details>` : ""}
          ${q.examen ? "" : `<div class="tt-acts0 tt-mt"><button type="button" class="btn btn-primary" data-actie="toonModel">Toon antwoordmodel</button></div>`}`;
      }
      case "koppel": return `<ol class="tt-kop-oms" type="A">${it.opties.map(o => `<li>${rich(o.text)}</li>`).join("")}</ol>
        <div class="tt-koppel">${it.paren.map(pa => {
          const gekozen = it.antwoord?.[pa.id] || "", goed = uit && gekozen === pa.id;
          return `<label class="tt-kpaar ${uit ? (goed ? "ok" : "no") : ""}"><span class="tt-kterm">${esc(pa.term)}</span>
            <select class="tt-sel" data-wijzig="koppel" data-id="${esc(pa.id)}" ${dis}><option value="">kies…</option>${it.opties.map((o, j) => `<option value="${esc(o.id)}" ${o.id === gekozen ? "selected" : ""}>${LETTERS[j]}</option>`).join("")}</select>
            ${uit ? `<span class="tt-kjuist">${goed ? "goed" : `juist: ${LETTERS[it.opties.findIndex(o => o.id === pa.id)]}`}</span>` : ""}</label>`;
        }).join("")}</div>
        ${uit ? feedback(it) : q.examen ? "" : `<div class="tt-acts0 tt-mt"><button type="button" class="btn btn-primary" data-actie="controleer">Controleer</button></div>`}`;
      case "volgorde": return `<ol class="tt-volg" id="volgorde${suf}">${it.antwoord.map((kk, pos) => `
          <li class="${uit ? (kk === pos ? "ok" : "no") : ""}" draggable="${!uit}" data-k="${kk}">
            <span class="tt-grip" aria-hidden="true">⋮⋮</span><span class="tt-vt">${esc(it.stappen[kk])}</span>
            ${uit ? (kk === pos ? `<span class="tt-kjuist">goed</span>` : `<span class="tt-kjuist">hoort op plek ${kk + 1}</span>`) : `<span class="tt-vknop">
              <button type="button" class="btn btn-klein" data-actie="op" data-pos="${pos}" ${pos === 0 ? "disabled" : ""} aria-label="Stap omhoog">↑</button>
              <button type="button" class="btn btn-klein" data-actie="neer" data-pos="${pos}" ${pos === it.antwoord.length - 1 ? "disabled" : ""} aria-label="Stap omlaag">↓</button></span>`}
          </li>`).join("")}</ol>
        ${uit ? feedback(it) : `<p class="tt-howto">Sleep de stappen of gebruik de pijltjes.</p>${q.examen ? "" : `<div class="tt-acts0"><button type="button" class="btn btn-primary" data-actie="controleer">Controleer</button></div>`}`}`;
      case "rekenen": return `<label class="tt-lbl" for="reken${suf}"><span>Jouw antwoord</span><span class="tt-mute tt-n">Komma of punt mag; ook 1,5e3 of 1,5 × 10^3. Marge ${Math.round(it.marge * 100)}%.</span></label>
          <div class="tt-num"><input id="reken${suf}" type="text" inputmode="decimal" autocomplete="off" data-invoer="reken" value="${esc(it.invoer || "")}" ${dis}><span>${esc(it.eenheid)}</span></div>
        ${uit ? feedback(it) : q.examen ? "" : `<div class="tt-acts0 tt-mt"><button type="button" class="btn btn-primary" data-actie="controleer">Controleer</button></div>`}`;
      case "aanwijs": return `<figure class="tt-pickfig">
          <div class="tt-pick"><img src="${esc(it.figuur.src)}" alt="${esc(it.figuur.alt)}">
            ${it.vlakken.map((v, j) => `<button type="button" class="tt-hit ${uit ? (v.id === it.doel ? "ok" : v.id === it.answer ? "no" : "") : ""}" style="left:${v.x}%;top:${v.y}%;width:${v.w}%;height:${v.h}%"
              data-actie="aanwijs" data-id="${esc(v.id)}" ${dis} aria-pressed="${v.id === it.answer}" aria-label="${uit ? esc(v.label) : `Gebied ${j + 1}`}">${uit ? `<span class="tt-gk">${esc(v.label)}</span>` : `<span class="tt-gk">gekozen</span>`}</button>`).join("")}
          </div>${it.figuur.bron ? `<figcaption>${rich(it.figuur.bron)}</figcaption>` : ""}</figure>
        ${uit ? feedback(it) : `<p class="tt-howto">Klik het gebied in de afbeelding aan. ${q.examen ? "Klik een ander gebied om je keuze te wijzigen." : ""}</p>`}`;
    }
    return "";
  }

  const naControle = (it, uit) => uit ? feedback(it) : q.examen ? "" : `<div class="tt-acts0 tt-mt"><button type="button" class="btn btn-primary" data-actie="controleer">Controleer</button></div>`;

  function feedback(it) {
    const k = kaartVan(it), vol = it.behaald === it.punten;
    const kop = `<div class="tt-fb" role="status">${pill(vol ? "g" : it.behaald > 0 ? "a" : "r", vol ? "Goed." : it.behaald > 0 ? "Deels goed." : "Fout.")} <span><b class="tt-mono">${pf(it.behaald)}</b> van ${pt(it.punten)}.`;
    let uit = "";
    if (it.kind === "mc") { const j = it.opts.find(o => o.id === it.correct); uit = `${kop} ${vol ? "" : `${j?.text ? `Het juiste antwoord is: ${rich(kort(j.text, 160))}` : "Het juiste antwoord is gemarkeerd."}`}</span></div>`; }
    else if (it.kind === "open") {
      const gemist = (it.gemist || []).map(i => it.kern[i]).filter(Boolean);
      uit = `${kop}</span></div>${it.tekst ? `<div class="tt-jouw"><p class="tt-kop3">Jouw antwoord</p><p class="tt-pre">${esc(it.tekst)}</p></div>` : ""}
        ${gemist.length ? `<p class="tt-kop3 tt-mt">Niet genoemd</p><ul class="tt-gemist">${gemist.map(x => `<li>${rich(x)}</li>`).join("")}</ul>` : ""}`;
    }
    else if (it.kind === "rekenen") uit = `${kop} Jij: <span class="tt-mono">${esc(it.invoer || "–")}</span> · juist: <b class="tt-mono">${fmt(it.antwoordGetal, 3)} ${esc(it.eenheid)}</b></span></div>${it.uitwerking ? `<div class="tt-model"><h3>Uitwerking</h3><p>${rich(it.uitwerking)}</p></div>` : ""}`;
    else if (it.kind === "aanwijs") uit = `${kop} ${vol ? "" : "Het juiste gebied is gemarkeerd."}</span></div>${it.uitleg ? `<p class="tt-tekst">${rich(it.uitleg)}</p>` : ""}`;
    else uit = `${kop}</span></div>`;
    // Bankvragen hebben hun antwoordmodel in het item zelf; alleen oude kaartvragen tonen de kaart.
    if (it.bron) { if (it.model || it.valkuil || k) uit += model(it); }
    else if (k && it.kind !== "koppel" && it.variant !== "behalve") uit += `<div class="tt-model"><h3>${it.kind === "open" ? "Antwoordmodel" : "Uitleg"}</h3>
      ${it.kind === "open" ? "" : `<p class="tt-m0"><strong>${rich(plain(k.begrip))}</strong></p>`}<div class="tt-tekst">${rich(k.uitleg)}</div>
      ${k.aanvulling ? `<p class="tt-extra"><span class="tt-tag">aanvulling</span> ${rich(k.aanvulling)}</p>` : ""}
      <div class="tt-acts0">${videoKnop(k)}</div>${kaartVoet(k)}</div>`;
    else if (it.model) uit += model(it);
    return uit;
  }

  // Het antwoordmodel van een bankvraag, met de valkuil eronder en de kaart als de vraag ernaar verwijst.
  const model = it => { const k = kaartVan(it); return `<div class="tt-model"><h3>${it.kind === "open" ? "Antwoordmodel" : "Uitleg"}</h3>
    ${it.model ? `<div class="tt-tekst">${rich(it.model)}</div>` : ""}
    ${it.valkuil ? `<p class="tt-extra"><span class="tt-tag">valkuil</span> ${rich(it.valkuil)}</p>` : ""}
    ${k ? `<p class="tt-extra"><span class="tt-tag">kaart</span> <a href="${link("begrippen", { id: k.id })}">${esc(kort(plain(k.begrip), 80))}</a></p>` : ""}</div>`; };
  const modelBlok = it => { const k = kaartVan(it); return !it.bron && k ? `<div class="tt-model"><h3>Antwoordmodel</h3><div class="tt-tekst">${rich(k.uitleg)}</div>${k.aanvulling ? `<p class="tt-extra"><span class="tt-tag">aanvulling</span> ${rich(k.aanvulling)}</p>` : ""}${kaartVoet(k)}</div>` : model(it); };

  function rubriek(it, suf) {
    const hints = kernHints(it.kern, it.tekst || ""), n = it.punten, aan = hints.filter(h => h.voorstel).length;
    return `<div class="tt-pm" role="group" aria-labelledby="pmh${suf}">
      <div class="tt-pm-h"><h3 id="pmh${suf}">Puntenmodel</h3><p>Vink aan wat in jouw antwoord staat. 1 punt per kernpunt, maximaal ${n}.${it.tekst ? " Vooraf aangevinkt: kernpunten waarvan minstens de helft van de sleutelwoorden in je antwoord staat." : ""}</p></div>
      <ul class="tt-pml">${it.kern.map((x, j) => `<li class="${hints[j].voorstel ? "on" : ""}"><label class="tt-kp"><input type="checkbox" data-wijzig="kern" data-k="${j}" ${hints[j].voorstel ? "checked" : ""}><span class="tt-kt">${rich(x)}</span><span class="tt-pt">1 pt</span>${hints[j].gevonden.length ? `<span class="tt-fd">gevonden: ${hints[j].gevonden.map(g => `<q>${esc(g)}</q>`).join(", ")}</span>` : `<span class="tt-nf">niet gevonden in je antwoord</span>`}</label></li>`).join("")}</ul>
      <div class="tt-tally"><p><span data-status>${statusPil(aan, n)}</span> <output class="tt-sc" id="rscore${suf}">${aan}</output> van <span class="tt-mono">${n}</span> punten</p>
        <div class="tt-acts0"><button type="button" class="btn btn-primary" data-actie="vastleggen">Punten vastleggen</button></div></div>
    </div>`;
  }
  const statusPil = (a, n) => pill(a >= n ? "g" : a > 0 ? "a" : "r", a >= n ? "Goed." : a > 0 ? "Deels goed." : "Fout.");

  function knoppen(b) {
    const el = $("#qknoppen", vak); if (!el) return;
    const its = b.idx.map(kaartVanIdx), laatste = blokken[blokken.length - 1];
    if (q.fase === "nakijken") {
      el.innerHTML = its[0].behaald !== null ? `<span></span><button type="button" class="btn btn-primary" id="next" data-actie="volgendeNk">${q.nk + 1 < q.openIdx.length ? "Volgende open vraag" : "Bekijk resultaat"}</button>`
        : `<p>Vink de kernpunten aan en kies <b>Punten vastleggen</b>.</p>`;
      return;
    }
    const nBeantw = its.filter(beantwoord).length;
    const status = b.casus ? `<p role="status"><b>${nBeantw}</b> van <b>${its.length}</b> deelvragen beantwoord${nBeantw ? ` (${b.idx.filter(i => beantwoord(q.items[i])).map(i => `${b.start + 1}${(q.items[i].casus?.letter || "").toLowerCase()}`).join(", ")})` : ""}.${q.examen ? " Je ziet pas na het inleveren of het goed is." : ""}</p>` : "";
    if (q.examen) {
      const vlag = its.every(it => it.gemarkeerd);
      el.innerHTML = `${status}<div class="tt-grp">
          <button type="button" class="btn" data-actie="vorige" ${b.start === 0 ? "disabled" : ""}>← Vorige</button>
          <button type="button" class="btn" data-actie="markeer" aria-pressed="${vlag}">${IC.vlag}${vlag ? "Markering weg" : "Markeer voor later"}</button>
          ${b !== laatste ? `<button type="button" class="btn btn-primary" data-actie="volgende">Volgende →</button>` : ""}</div>
        <button type="button" class="btn tt-btn-d ${b === laatste ? "btn-primary" : ""}" data-actie="inleveren">Inleveren</button>`;
      return;
    }
    const klaar = its.every(it => it.behaald !== null);
    const st = b.casus ? `<p role="status"><b>${its.filter(it => it.behaald !== null).length}</b> van <b>${its.length}</b> deelvragen nagekeken.</p>` : "";
    el.innerHTML = `${st}<div class="tt-grp">${klaar ? `<button type="button" class="btn btn-primary" id="next" data-actie="volgende">${b !== laatste ? "Volgende vraag" : "Bekijk resultaat"}</button>` : ""}</div>
      <button type="button" class="btn tt-btn-q" data-actie="stop">Stop toets</button>`;
  }

  // Het paneel naast de vragen: voortgang, tijd, tellers en (examen) de vragennavigatie.
  function paneel(b) {
    const el = $("#tt-paneel", main), n = q.items.length;
    const tijdBlok = q.limit ? `<div class="tt-blk"><p class="tt-m0 tt-k"><span class="tt-mute">Totale tijd</span> <b class="tt-mono">${mmss(q.limit)}</b><span class="tt-mute">, nog</span> <b class="tt-mono" id="tt-nog">${mmss(resterend(q))}</b></p>
      <div class="tt-bar" role="img" aria-label="Tijd over" id="tt-tijdbar"><span style="width:${Math.round(resterend(q) / q.limit * 100)}%"></span></div></div>` : "";
    if (q.fase === "nakijken") {
      const open = q.openIdx.map(i => q.items[i]);
      el.innerHTML = `<div class="tt-box-h"><h2 id="tt-ph">Nakijken</h2>${pill("b", "open vragen")}</div>
        <div class="tt-blk"><p class="tt-m0" id="qnr">Nakijken: open vraag ${q.nk + 1} van ${q.openIdx.length}</p>
          <div class="tt-bar" role="img" aria-label="${q.nk} van ${q.openIdx.length} nagekeken"><span style="width:${q.nk / q.openIdx.length * 100}%"></span></div></div>
        <ol class="tt-ql">${q.openIdx.map((i, j) => { const it = q.items[i]; return `<li class="${j === q.nk ? "now" : ""}"><span class="tt-ln">${i + 1}</span><span class="tt-qt">${j === q.nk ? "<b>Nu:</b> " : ""}${esc(kort(plain(it.prompt), 60))}</span><span class="tt-ps">${it.behaald !== null ? `${pf(it.behaald)}/${pf(it.punten)}` : pill("a", "nakijken")}</span></li>`; }).join("")}</ol>
        <p class="tt-qmore">De andere vragen zijn al nagekeken. ${open.length} open ${open.length === 1 ? "vraag" : "vragen"} kijk je zelf na met het puntenmodel.</p>`;
      return;
    }
    const nrTekst = `<span class="tt-mute">Vraag</span> <span class="tt-big">${nummers(b)}</span> <span class="tt-mute">van</span> <span class="tt-mono">${n}</span>`;
    const voortgang = `<div class="tt-bar" role="img" aria-label="Vraag ${nummers(b)} van ${n}"><span style="width:${(b.eind + 1) / n * 100}%"></span></div>`;
    if (q.examen) {
      const beantw = q.items.filter(beantwoord).length, vlag = q.items.filter(it => it.gemarkeerd).length;
      const knop = (i, label, extra = "") => { const it = q.items[i], nu = b.idx.includes(i);
        return `<button type="button" class="tt-qn ${nu ? "now" : ""} ${beantwoord(it) ? "done" : ""} ${it.gemarkeerd ? "vlag" : ""} ${extra}" data-actie="ga" data-i="${i}" ${nu ? `aria-current="step"` : ""} aria-label="Vraag ${label}${nu ? ", huidige pagina" : ""}${beantwoord(it) ? ", beantwoord" : ", open"}${it.gemarkeerd ? ", gemarkeerd" : ""}">${label}</button>`; };
      el.innerHTML = `<div class="tt-box-h"><h2 id="tt-ph">Vragen</h2>${pill("b", "examensimulatie")}</div>
        <div class="tt-sess-in"><div class="tt-sess-l">
          <div class="tt-blk"><p class="tt-m0" id="qnr">${nrTekst}</p>${voortgang}</div>
          ${tijdBlok}
          <div class="tt-cnt"><div><span>Beantwoord</span><b>${beantw}</b></div><div><span>Gemarkeerd</span><b>${vlag}</b></div><div><span>Open</span><b>${n - beantw}</b></div></div>
        </div><div class="tt-sess-r">
          <div class="tt-qh"><span id="tt-navh">Ga naar vraag</span></div>
          <ol class="tt-qnav" id="qnav" aria-labelledby="tt-navh">${blokken.map(bl => bl.casus && bl.idx.length > 1
            ? `<li class="tt-qg${bl === b ? " nu" : ""}"><div class="tt-qg-h">Casus ${nummers(bl)}<span>${pt(bl.casus.punten ?? bl.idx.reduce((s, i) => s + q.items[i].punten, 0))}</span></div>
                <ol>${bl.idx.map(i => `<li>${knop(i, `${bl.start + 1}${(q.items[i].casus?.letter || "").toLowerCase()}`)}</li>`).join("")}</ol></li>`
            : bl.idx.map(i => `<li>${knop(i, `${i + 1}`)}</li>`).join("")).join("")}</ol>
          <ul class="tt-legend" aria-label="Uitleg van de vakjes"><li><span class="tt-sq done" aria-hidden="true"></span>beantwoord</li><li><span class="tt-sq now" aria-hidden="true"></span>huidig</li><li><span class="tt-sq vlag" aria-hidden="true"></span>gemarkeerd</li><li><span class="tt-sq" aria-hidden="true"></span>open</li>${blokken.some(bl => bl.casus && bl.idx.length > 1) ? `<li><span class="tt-sq cg" aria-hidden="true"></span>casus: één pagina, vakje per deelvraag</li>` : ""}</ul>
          <p class="tt-qmore">Tot je inlevert kun je elk antwoord nog wijzigen.</p>
        </div></div>`;
      return;
    }
    const gedaan = q.items.filter(it => it.behaald !== null);
    const pnt = gedaan.reduce((s, it) => s + it.behaald, 0), max = gedaan.reduce((s, it) => s + it.punten, 0);
    const goed = gedaan.filter(it => it.behaald === it.punten).length, fout = gedaan.filter(it => it.behaald === 0).length;
    const lijstNu = q.items.map((it, i) => [it, i]).filter(([it, i]) => it.behaald !== null || b.idx.includes(i));
    el.innerHTML = `<div class="tt-box-h"><h2 id="tt-ph">Toets</h2>${pill("b", "oefenen")}</div>
      <div class="tt-blk"><p class="tt-m0" id="qnr">${nrTekst}</p>${voortgang}</div>
      <div class="tt-blk"><p class="tt-m0"><span class="tt-mute">Punten tot nu toe</span></p><p class="tt-m0"><span class="tt-big">${pf(pnt)}</span> <span class="tt-mute">van</span> <span class="tt-mono">${pf(max)}</span>${max ? ` <span class="tt-mute">(${Math.round(pnt / max * 100)}%)</span>` : ""}</p></div>
      <div class="tt-cnt"><div><span>Goed</span><b>${goed}</b></div><div><span>Deels</span><b>${gedaan.length - goed - fout}</b></div><div><span>Fout</span><b>${fout}</b></div></div>
      <div class="tt-blk tt-mute tt-k">${q.instel?.tijd ? `Tijd per vraag: <b class="tt-mono tt-ink">${q.instel.tijd} s</b>. ` : ""}Oefenmodus: feedback na elke vraag.</div>
      <div class="tt-qh"><span>Gemaakt</span><span class="tt-mono tt-n">${gedaan.length ? `${gedaan.length} van ${n}` : "nog niets"}</span></div>
      <ol class="tt-ql">${lijstNu.slice(-12).map(([it, i]) => { const nu = it.behaald === null; return `<li class="${b.idx.includes(i) ? "now" : ""}"><span class="tt-ln">${i + 1}</span><span class="tt-qt">${nu ? "<b>Nu:</b> " : ""}${esc(labelVan(it))}${lesTag(it) ? `, ${esc(lesTag(it).toLowerCase())}` : ""}</span><span class="tt-ps">${nu ? pill("x", "bezig") : `${pf(it.behaald)}/${pf(it.punten)}`}</span></li>`; }).join("")}</ol>
      <p class="tt-qmore">${n - b.eind - 1 > 0 ? `Daarna nog <span class="tt-mono">${n - b.eind - 1}</span> ${n - b.eind - 1 === 1 ? "vraag" : "vragen"}.` : "Dit is de laatste vraag."}</p>`;
  }

  const beantwoord = it => it.kind === "mc" || it.kind === "aanwijs" ? it.answer !== null && it.answer !== undefined : it.kind === "open" ? !!(it.tekst || "").trim() :
    ["koppel", "matrix", "meer", "invul"].includes(it.kind) ? Object.values(it.antwoord || {}).some(x => Array.isArray(x) ? x.length : x) : it.kind === "rekenen" ? !!(it.invoer || "").trim() : it.kind === "volgorde" ? !!it.aangeraakt : false;
  const telling = t => `${t.trim() ? t.trim().split(/\s+/).length : 0} woorden, ${t.length} tekens`;

  // Slepen bij volgordevragen.
  function koppelVolgorde(i) {
    const it = q.items[i];
    if (it.kind !== "volgorde" || uitslagZichtbaar(it)) return;
    const ol = $(`[data-qi="${i}"] .tt-volg`, vak); if (!ol) return;
    let sleep = null;
    ol.addEventListener("dragstart", e => { sleep = e.target.closest("li"); sleep?.classList.add("sleept"); });
    ol.addEventListener("dragend", () => sleep?.classList.remove("sleept"));
    ol.addEventListener("dragover", e => {
      e.preventDefault();
      const na = [...ol.children].find(li => li !== sleep && e.clientY < li.getBoundingClientRect().top + li.offsetHeight / 2);
      if (sleep) ol.insertBefore(sleep, na || null);
    });
    ol.addEventListener("drop", e => { e.preventDefault(); it.antwoord = [...ol.children].map(li => +li.dataset.k); it.aangeraakt = true; opslaan(); tekenVraag(); });
  }

  // ---------- antwoorden ----------
  function scoor(it, punten, gemist) {
    it.behaald = punten ?? nakijken(it);
    if (it.kind === "open") it.gemist = gemist || [];
    registreer(it);
  }
  function registreer(it) {
    const p = prog(), k = kaartVan(it), nu = new Date().toISOString();
    // Per bankvraag (een matrixvraag telt als één vraag, ook al staat hij per rij in de toets).
    const vid = it.vraag || it.id;
    const rec = p.quiz[vid] ||= { ok: 0, no: 0 };
    it.behaald >= it.punten ? rec.ok++ : rec.no++;
    rec.p = (rec.p || 0) + it.behaald; rec.m = (rec.m || 0) + it.punten;
    const soort = it.casus ? "casus" : it.kind;
    const t = p.types[soort] ||= { n: 0, p: 0, m: 0 }; t.n++; t.p += it.behaald; t.m += it.punten;
    // Foutenboek (#17): per bankvraag, en per kaart als de vraag naar een kaart verwijst. Een
    // matrixvraag gaat er pas uit als alle rijen goed zijn. Oude kaartvragen: per kaart, koppel per paar.
    if (it.bron) {
      const goed = q.items.filter(x => (x.vraag || x.id) === vid).every(x => x.behaald !== null && x.behaald >= x.punten);
      if (it.behaald < it.punten) p.fouten[vid] = nu; else if (goed) delete p.fouten[vid];
      if (k) { if (it.behaald < it.punten) p.fouten[k.id] = nu; else if (goed) delete p.fouten[k.id]; }
    }
    else if (it.kind === "koppel") for (const pr of it.paren) { if (it.antwoord?.[pr.id] === pr.id) delete p.fouten[pr.id]; else p.fouten[pr.id] = nu; }
    else if (k) { if (it.behaald >= it.punten) delete p.fouten[k.id]; else p.fouten[k.id] = nu; }
    if (it.kind === "open") {
      const l = p.antwoorden[it.id] ||= [];
      l.push({ d: nu, t: it.tekst || "", p: it.behaald, max: it.punten });
      if (l.length > 3) l.splice(0, l.length - 3);
    }
    bewaar(); noteerDag({ p: it.behaald, m: it.punten });
    opslaan();
  }
  const sel = (it, extra = "") => `[data-qi="${q.items.indexOf(it)}"] ${extra}`;
  function naarPagina(i) { q.i = Math.max(0, Math.min(q.items.length - 1, i)); opslaan(); tekenVraag(); scrollTo({ top: 0 }); }
  const huidigBlok = () => blokVan(blokken, q.i);

  acties(main, {
    mc: el => {
      const it = itVan(el); it.answer = el.dataset.id;
      if (q.examen) { opslaan(); tekenVraag(sel(it, `[data-id="${CSS.escape(el.dataset.id)}"]`)); return; }
      scoor(it); tekenVraag(huidigBlok().idx.length > 1 ? sel(it, ".tt-fb") : null); say(it.behaald ? `Goed, ${pt(it.punten)}` : "Fout, 0 punten");
    },
    aanwijs: el => {
      const it = itVan(el); it.answer = el.dataset.id;
      if (q.examen) { opslaan(); tekenVraag(sel(it, `[data-id="${CSS.escape(el.dataset.id)}"]`)); return; }
      scoor(it); tekenVraag(huidigBlok().idx.length > 1 ? sel(it, ".tt-fb") : null); say(it.behaald ? "Goed" : "Fout");
    },
    tekst: el => { const it = itVan(el); it.tekst = el.value; const t = el.closest("[data-qi]").querySelector("[id^=telling]"); if (t) t.textContent = telling(el.value); if (q.examen) { opslaan(); paneel(huidigBlok()); knoppen(huidigBlok()); } },
    reken: el => { itVan(el).invoer = el.value; if (q.examen) { opslaan(); paneel(huidigBlok()); knoppen(huidigBlok()); } },
    koppel: el => { const it = itVan(el); (it.antwoord ||= {})[el.dataset.id] = el.value; opslaan(); if (q.examen) { paneel(huidigBlok()); knoppen(huidigBlok()); } },
    meer: el => { const it = itVan(el); (it.antwoord ||= {})[el.dataset.id] = el.checked; el.closest(".tt-opt").classList.toggle("sel", el.checked); opslaan(); if (q.examen) { paneel(huidigBlok()); knoppen(huidigBlok()); } },
    matrix: el => {
      const it = itVan(el), k = +el.dataset.k, a = (it.antwoord ||= {}), was = a[el.dataset.rij] || [];
      a[el.dataset.rij] = !it.meer ? [k] : el.checked ? [...was, k] : was.filter(x => x !== k);
      opslaan(); if (q.examen) { paneel(huidigBlok()); knoppen(huidigBlok()); }
    },
    op: el => verplaats(itVan(el), +el.dataset.pos, -1), neer: el => verplaats(itVan(el), +el.dataset.pos, 1),
    controleer: el => {
      const it = itVan(el);
      if (it.kind === "rekenen") it.invoer = el.closest("[data-qi]").querySelector("[data-invoer=reken]")?.value || "";
      scoor(it); tekenVraag(huidigBlok().idx.length > 1 ? sel(it, ".tt-fb") : null); say(`${pf(it.behaald)} van ${pt(it.punten)}`);
    },
    toonModel: el => {
      const kaartEl = el.closest("[data-qi]"), it = itVan(el), i = +kaartEl.dataset.qi, b = huidigBlok();
      it.tekst = kaartEl.querySelector("textarea")?.value || "";
      const suf = b.casus ? `-${i}` : "";
      kaartEl.querySelector(".tt-card-b").innerHTML = `${kaartEl.querySelector(".tt-card-b > .tt-qnr")?.outerHTML || ""}${kaartEl.querySelector(".tt-q").outerHTML}
        ${it.intro ? `<div class="tt-intro">${rich(it.intro)}</div>` : ""}
        <label class="tt-lbl" for="antwoord${suf}"><span>Jouw antwoord</span></label><textarea class="tt-ans" id="antwoord${suf}" readonly>${esc(it.tekst)}</textarea>${modelBlok(it)}`;
      kaartEl.querySelector(".tt-card-b").insertAdjacentHTML("afterend", rubriek(it, suf));
      kaartEl.querySelector(".tt-pml input")?.focus();
      linkTermen(kaartEl, it.id);
    },
    kern: el => {
      const pm = el.closest(".tt-pm"), n = $$(".tt-pml input", pm).length, a = $$(".tt-pml input:checked", pm).length;
      el.closest("li").classList.toggle("on", el.checked);
      pm.querySelector("output").textContent = a; pm.querySelector("[data-status]").innerHTML = statusPil(a, n);
    },
    vastleggen: el => {
      const kaartEl = el.closest("[data-qi]"), it = itVan(el), vakjes = $$(".tt-pml input", kaartEl);
      scoor(it, vakjes.filter(v => v.checked).length, vakjes.map((v, j) => v.checked ? -1 : j).filter(j => j >= 0));
      tekenVraag(q.fase !== "nakijken" && huidigBlok().idx.length > 1 ? sel(it, ".tt-fb") : null); say(`${it.behaald} van ${pt(it.punten)} toegekend`);
    },
    volgende: () => { const b = huidigBlok(); if (b.eind + 1 < q.items.length) naarPagina(b.eind + 1); else einde(main, signal, false); },
    vorige: () => { const b = huidigBlok(); if (b.start > 0) naarPagina(blokVan(blokken, b.start - 1).start); },
    ga: el => { const i = +el.dataset.i, b = blokVan(blokken, i); naarPagina(b.start); if (b.idx.length > 1) $(`[data-qi="${i}"]`, vak)?.scrollIntoView({ block: "start" }); },
    markeer: () => { const its = huidigBlok().idx.map(kaartVanIdx), aan = !its.every(it => it.gemarkeerd); its.forEach(it => (it.gemarkeerd = aan)); opslaan(); knoppen(huidigBlok()); paneel(huidigBlok()); $("[data-actie=markeer]", vak)?.focus(); say(aan ? "Gemarkeerd voor later" : "Markering weg"); },
    inleveren: el => {
      const open = q.items.filter(it => !beantwoord(it)).length, vlag = q.items.filter(it => it.gemarkeerd).length;
      if ((open || vlag) && !el.dataset.zeker) { el.dataset.zeker = "1"; el.textContent = `Toch inleveren? (${open} open, ${vlag} gemarkeerd)`; return; }
      inleveren();
    },
    volgendeNk: () => { if (q.nk + 1 < q.openIdx.length) { q.nk++; q.i = q.openIdx[q.nk]; opslaan(); tekenVraag(); scrollTo({ top: 0 }); } else einde(main, signal, false); },
    stop: () => einde(main, signal, false, true),
    ster: el => wisselSter(el.dataset.id, el),
    videos: el => toonVideos(app.gen.byId(el.dataset.id)),
    vergroot: el => dialoog(`<figure class="tt-zoom"><img src="${esc(el.dataset.src)}" alt="${esc(el.dataset.alt)}"><figcaption><b>Afbeelding ${esc(el.dataset.nr)}.</b> ${esc(el.dataset.bij)}</figcaption></figure>`, { klasse: "tt-dlg" }),
    focus: el => { const aan = document.body.classList.toggle("focus"); el.setAttribute("aria-pressed", String(aan)); }
  }, signal);
  // Sneltoets f: focusmodus (zoals bij de flashcards); Esc zet hem uit.
  document.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    if (e.key === "f" || (e.key === "Escape" && document.body.classList.contains("focus") && !document.querySelector("dialog[open]"))) {
      const aan = e.key === "f" ? document.body.classList.toggle("focus") : (document.body.classList.remove("focus"), false);
      $("[data-actie=focus]", main)?.setAttribute("aria-pressed", String(aan));
    }
  }, { signal });
  function verplaats(it, pos, d) {
    const a = it.antwoord, n = pos + d;
    [a[pos], a[n]] = [a[n], a[pos]]; it.aangeraakt = true; opslaan(); tekenVraag();
    $$(`${sel(it)} [data-actie=${d < 0 ? "op" : "neer"}]`, vak)[n]?.focus();
  }
  function inleveren() {
    // Alles behalve open vragen wordt nu nagekeken; open vragen kijk je daarna zelf na met het puntenmodel.
    for (const it of q.items) if (it.kind !== "open") { if (it.kind === "rekenen") it.invoer ||= ""; scoor(it); }
    q.openIdx = q.items.map((it, i) => it.kind === "open" ? i : -1).filter(i => i >= 0);
    if (!q.openIdx.length) return einde(main, signal, false);
    q.fase = "nakijken"; q.nk = 0; q.i = q.openIdx[0];
    stopTimer(); pauzeer(); q.limit = 0; opslaan();
    $(".tt-timer", main)?.remove();
    tekenVraag(); scrollTo({ top: 0 });
  }

  stopTimer();
  if (q.limit) timerId = setInterval(() => {
    if (!app.quiz || app.quiz.klaar || app.route !== "toets") return stopTimer();
    const r = resterend(q), el = $("#timer", main);
    if (el) { el.textContent = mmss(r); el.closest(".tt-timer")?.classList.toggle("bijna", r <= 10); }
    const nog = $("#tt-nog", main); if (nog) nog.textContent = mmss(r);
    const bar = $("#tt-tijdbar span", main); if (bar) bar.style.width = `${Math.round(r / q.limit * 100)}%`;
    if (r === 60 || r === 10) say(`Nog ${r} seconden`);
    if (r % 10 === 0) { pauzeer(); q.tStart = Date.now(); }
    if (r <= 0) { if (q.examen) inleveren(); else einde(main, signal, true); }
  }, 1000);
  // Een examen waarvan de tijd om is, wordt nog nagekeken; anders tellen gegeven antwoorden als 0.
  if (tijdOp) return inleveren();
  tekenVraag();
}

// ---------- einde en uitslag (T-04) ----------
function einde(main, signal, tijdOm, gestopt) {
  stopTimer(); pauzeer();
  const q = app.quiz; q.klaar = true; q.tijdOm = tijdOm;
  for (const it of q.items) if (it.behaald === null) it.behaald = 0;
  if (q.items.some(i => i.answer !== null || i.tekst || i.invoer || i.aangeraakt || Object.keys(i.antwoord || {}).length)) {
    const per = {};
    for (const it of q.items) { const g = groepVan(it); per[g] ||= { ok: 0, n: 0 }; per[g].n += it.punten; per[g].ok += it.behaald; }
    const behaald = q.items.reduce((s, i) => s + i.behaald, 0), max = q.items.reduce((s, i) => s + i.punten, 0);
    prog().history.push({ date: new Date().toISOString(), n: q.items.length, ok: q.items.filter(i => i.behaald === i.punten).length, punten: behaald, maxPunten: max, per, timeUp: !!tijdOm, stopped: !!gestopt, examen: !!q.examen });
    bewaar();
  }
  bewaarToets(app.mod.id, null);
  if (app.route === "toets") { uitslag(main, signal); scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

// Tekst en/of afbeelding van een antwoordoptie of matrixrij.
const optieHtml = o => `${o.beeld ? `<img class="tt-optb" src="${esc(o.beeld.src)}" alt="${esc(o.beeld.alt)}">` : ""}${o.text ? rich(o.text) : ""}`;
const optieNaam = o => plain(o.text) || o.beeld?.alt || "";
const rijNaam = r => plain(r.label) || r.beeld?.alt || "";

// Wat er in de tabel "Nog eens bekijken" staat als jouw antwoord en als het juiste.
function jouwAntwoord(it) {
  switch (it.kind) {
    case "mc": { const j = it.opts.findIndex(o => o.id === it.answer); return j < 0 ? "niet beantwoord" : `${LETTERS[j]}. ${rich(kort(optieNaam(it.opts[j]), 140))}`; }
    case "open": return it.tekst ? `${it.behaald} van ${it.punten} kernpunten aangevinkt` : "leeg gelaten";
    case "rekenen": return it.invoer ? `<span class="tt-mono">${esc(it.invoer)}</span> ${esc(it.eenheid || "")}` : "niet ingevuld";
    case "koppel": return `${it.paren.filter(p => it.antwoord?.[p.id] === p.id).length} van ${it.paren.length} goed gekoppeld`;
    case "volgorde": return `${it.antwoord.filter((k, pos) => k === pos).length} van ${it.antwoord.length} stappen op de goede plek`;
    case "aanwijs": return esc(it.vlakken.find(v => v.id === it.answer)?.label || "niets aangeklikt");
    case "meer": return esc(kort(it.opts.filter(o => it.antwoord?.[o.id]).map(optieNaam).join("; "), 220)) || "niets aangevinkt";
    case "matrix": { const l = it.rijen.filter(r => it.antwoord?.[r.id]?.length);
      return l.length ? esc(kort(l.map(r => `${rijNaam(r)}: ${it.antwoord[r.id].map(k => plain(it.kolommen[k])).join(", ")}`).join("; "), 320)) : "niet ingevuld"; }
    case "invul": return esc(it.lijsten.map(l => plain(l.opts.find(o => o.id === it.antwoord?.[l.id])?.text || "–")).join(" / "));
  }
  return "–";
}
function juistAntwoord(it) {
  const k = kaartVan(it);
  switch (it.kind) {
    case "mc": { const j = it.opts.findIndex(o => o.id === it.correct); return j < 0 ? "–" : `${LETTERS[j]}. ${rich(kort(optieNaam(it.opts[j]), 160))}`; }
    case "open": return !it.bron && k ? esc(kort(plain(k.uitleg), 220)) : esc(kort(plain((it.kern || []).join("; ")), 220));
    case "rekenen": return `<b class="tt-mono">${fmt(it.antwoordGetal, 3)} ${esc(it.eenheid || "")}</b>`;
    case "koppel": return esc(kort(it.paren.map(p => `${p.term}: ${plain(it.opties.find(o => o.id === p.id)?.text || "")}`).join("; "), 220));
    case "volgorde": return esc(kort(it.stappen.join(" → "), 220));
    case "aanwijs": return esc(it.vlakken.find(v => v.id === it.doel)?.label || "–");
    case "meer": return esc(kort(it.opts.filter(o => it.goed.includes(o.id)).map(optieNaam).join("; "), 220));
    case "matrix": return esc(kort(it.rijen.map(r => `${rijNaam(r)}: ${r.goed.map(k => plain(it.kolommen[k])).join(", ")}`).join("; "), 320));
    case "invul": return esc(it.lijsten.map(l => plain(l.opts.find(o => o.id === l.goed).text)).join(" / "));
  }
  return "–";
}

function uitslag(main, signal) {
  signal = nieuwScherm();
  const q = app.quiz, inst = instellingen();
  const behaald = q.items.reduce((s, i) => s + (i.behaald || 0), 0), max = q.items.reduce((s, i) => s + i.punten, 0);
  // Verwachte gokpunten: een MC-vraag van 2 punten levert bij gokken ook 2/opties op.
  const gok = q.items.filter(i => i.kind === "mc").reduce((s, i) => s + i.punten / i.opts.length, 0);
  const pEff = inst.gokcorrectie ? gokScore(behaald, max, gok) : behaald;
  const c = cijferMetNorm(pEff, max, { soort: inst.norm, cesuur: inst.cesuur });
  // Oordeel op het getoonde (afgeronde) cijfer, anders staat er "5,5 Onvoldoende".
  const vold = +c.toFixed(1) >= 5.5, pct = Math.round(behaald / (max || 1) * 100);
  const perOnderdeel = {}, perType = {}, perDeel = {};
  for (const it of q.items) {
    const g = groepVan(it); (perOnderdeel[g] ||= { p: 0, m: 0, n: 0 }); perOnderdeel[g].p += it.behaald || 0; perOnderdeel[g].m += it.punten; perOnderdeel[g].n++;
    if (it.deel) { const d = (perDeel[it.deel] ||= { p: 0, m: 0, n: 0 }); d.p += it.behaald || 0; d.m += it.punten; d.n++; }
    const t = labelVan(it); (perType[t] ||= { p: 0, m: 0, n: 0 }); perType[t].p += it.behaald || 0; perType[t].m += it.punten; perType[t].n++;
  }
  const goed = q.items.filter(i => i.behaald === i.punten).length, nul = q.items.filter(i => !i.behaald).length;
  const balk = v => { const x = Math.round(v.p / (v.m || 1) * 100); return `<td class="tt-pc"><div class="tt-pcw"><div class="tt-bar ${x >= 70 ? "hi" : x >= 55 ? "md" : "lo"}" aria-hidden="true"><span style="width:${x}%"></span></div><span class="tt-v">${x}%</span></div></td>`; };
  const cijferCel = (p, m) => cijferTekst(cijferMetNorm(p, m, { soort: inst.norm, cesuur: inst.cesuur }));
  const tabel = (id, titel, sub, kop, obj, metN, metC) => `<section class="tt-box tt-m0" aria-labelledby="${id}">
    <div class="tt-box-h"><h2 id="${id}">${titel}</h2><span class="tt-mute tt-k">${sub}</span></div>
    <div class="tabelwrap tt-tw"><table class="tt-tabel"><thead><tr><th scope="col">${kop}</th>${metN ? `<th scope="col" class="tt-rr">Vragen</th>` : ""}<th scope="col" class="tt-rr">Punten</th><th scope="col" class="tt-rr">Max</th><th scope="col">%</th>${metC ? `<th scope="col" class="tt-rr">Cijfer</th>` : ""}</tr></thead>
    <tbody>${Object.entries(obj).sort((a, b) => a[1].p / a[1].m - b[1].p / b[1].m).map(([t, v]) => `<tr><td>${esc(t)}</td>${metN ? `<td class="tt-rr" data-l="Vragen">${v.n}</td>` : ""}<td class="tt-rr" data-l="Punten">${pf(v.p)}</td><td class="tt-rr" data-l="Max">${pf(v.m)}</td>${balk(v)}${metC ? `<td class="tt-rr" data-l="Cijfer">${cijferCel(v.p, v.m)}</td>` : ""}</tr>`).join("")}</tbody>
    <tfoot><tr><td>Totaal</td>${metN ? `<td class="tt-rr" data-l="Vragen">${q.items.length}</td>` : ""}<td class="tt-rr" data-l="Punten">${pf(behaald)}</td><td class="tt-rr" data-l="Max">${pf(max)}</td><td class="tt-pc"><span class="tt-v tt-mono">${pct}%</span></td>${metC ? `<td class="tt-rr" data-l="Cijfer">${cijferCel(behaald, max)}</td>` : ""}</tr></tfoot></table></div></section>`;
  // Fouten naar flashcards: alleen de kaarten waar een foute vraag naar verwijst (elk één keer).
  const fout = [...new Map(q.items.filter(i => i.behaald < i.punten && kaartVan(i)).map(i => [kaartVan(i).id, kaartVan(i)])).values()];
  const nogEens = q.items.filter(i => i.behaald < i.punten);
  const zwakkeLes = Object.entries(perOnderdeel).filter(([, v]) => v.p / v.m < 0.55).map(([g]) => g);
  // Video's bij de zwakste lessen: een kaart van die les wijst de video's aan.
  const perLesNr = {};
  for (const it of q.items) if (it.lesNr != null) { const r = (perLesNr[it.lesNr] ||= { p: 0, m: 0 }); r.p += it.behaald || 0; r.m += it.punten; }
  const zwakNr = Object.entries(perLesNr).filter(([, v]) => v.p / v.m < 0.55).map(([nr]) => +nr);
  const lesKaart = [...new Set([...zwakNr.map(nr => app.gen.toetsbareKaarten.find(b => lesNrs([b.les || ""])[0] === nr)),
    ...zwakkeLes.map(g => app.gen.toetsbareKaarten.find(b => b.les === g || b.onderwerp === g))].filter(Boolean))].slice(0, 3);
  const uitBank = q.items.some(i => i.bron);
  const st = q.instel || {};
  const datum = new Date(q.begin || Date.now()).toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "long" });
  const rij = (it, verborgen) => { const k = kaartVan(it), pP = it.behaald === 0 ? "r" : "a";
    return `<tr${verborgen ? ` class="tt-meer" hidden` : ""}>
      <td class="tt-vq">${rich(kort(plain(it.prompt), 160))}<span class="tt-kk">${esc(labelVan(it))}${it.casus ? `, ${esc(it.casus.titel)}` : ""}</span></td>
      <td data-l="Jouw antwoord" class="tt-yours${it.behaald > 0 ? " part" : ""}">${jouwAntwoord(it)}</td>
      <td data-l="Juist antwoord" class="tt-right">${juistAntwoord(it)}</td>
      <td>${lesTag(it) ? `<span class="tt-tag">${esc(lesTag(it))}</span> ` : ""}${ondVan(it) ? `<span class="tt-tag">${esc(kort(ondVan(it), 30))}</span>` : it.groep ? `<span class="tt-tag">${esc(kort(it.groep, 30))}</span>` : ""}</td>
      <td data-l="Punten">${pill(pP, `${pf(it.behaald)}/${pf(it.punten)}`)}</td>
      <td>${k ? sterKnop(k.id) : ""}</td></tr>`; };

  main.innerHTML = `<div class="tt">
    <div class="tt-head"><div>
      <h1 style="view-transition-name:titel">Resultaat</h1>
      <p class="tt-mute tt-ondert">Oefentoets ${esc(app.mod.titel)}. Opgezet als de officiële toets: punten per vraag, casussen en open vragen met een puntenschaal.</p>
    </div></div>
    ${q.tijdOm ? `<div class="tt-notice" role="alert"><p><b>De tijd is om.</b> <span class="tt-mute">Onbeantwoorde vragen tellen als 0 punten.</span></p></div>` : ""}
    ${q.aanpassing?.length ? `<p class="tt-mute tt-k">De verdeling is aangepast: ${q.aanpassing.map(esc).join(" en ")}.</p>` : ""}
    ${instelBox(q)}
    <section class="tt-box tt-rep" aria-labelledby="tt-rh">
      <div class="tt-box-h"><h2 id="tt-rh">Uitslag oefentoets</h2>${pill(q.tijdOm ? "a" : "g", q.tijdOm ? "tijd om" : "ingeleverd")}</div>
      <dl class="tt-meta">
        <div><dt>Module</dt><dd>${esc(app.mod.titel)}</dd></div>
        <div><dt>Toets</dt><dd>${esc(watZin(st))}${st.bron && st.bron !== "eigen" ? `, ${esc(bronZin(st.bron))}` : ""}</dd></div>
        <div><dt>Vragen</dt><dd class="tt-mono">${q.items.length}</dd></div>
        <div><dt>Modus</dt><dd>${q.examen ? "Examensimulatie" : "Oefenen"}</dd></div>
        <div><dt>Tijd</dt><dd class="tt-mono">${st.tijd ? `${st.tijd} s per vraag` : "geen limiet"}</dd></div>
        <div><dt>Datum</dt><dd>${esc(datum)}</dd></div>
      </dl>
      <div class="tt-res">
        <div class="tt-grade${vold ? "" : " onv"}"><p class="tt-lb">Cijfer</p><span class="tt-cf">${cijferTekst(c)}</span><span class="tt-vd">${vold ? "Voldoende" : "Onvoldoende"}</span></div>
        <div class="tt-score">
          <p class="tt-pts"><b>${pf(behaald)}</b> <span class="tt-mute">van</span> <span class="tt-mono">${pf(max)}</span> punten <span class="tt-mute">(${pct}%${inst.gokcorrectie ? `, na gokcorrectie ${Math.round(pEff / (max || 1) * 100)}%` : ""})</span></p>
          <div class="tt-bar tt-bar-big${vold ? "" : " lo"}" role="img" aria-label="${pf(behaald)} van ${pf(max)} punten, ${pct} procent"><span style="width:${pct}%"></span></div>
          <div class="tt-cnt tt-cnt-r"><div><span>Goed</span><b>${goed}</b></div><div><span>Deels goed</span><b>${q.items.length - goed - nul}</b></div><div><span>Fout</span><b>${nul}</b></div></div>
          <p class="tt-norm">${inst.norm === "cesuur" ? `Cesuur ${inst.cesuur}%: bij ${inst.cesuur}% van de punten een 5,5.` : "Cijfer = 1 + 9 × (punten / maximum)."} De officiële toets kan een andere norm gebruiken.</p>
        </div>
      </div>
      <div class="tt-acts">
        <button type="button" class="btn btn-primary" data-actie="nieuw">Nieuwe toets</button>
        <button type="button" class="btn" data-actie="opnieuw">Zelfde vragen opnieuw</button>
        ${fout.length ? `<button type="button" class="btn" data-actie="foutFlash">Fouten naar flashcards (${fout.length})</button>` : ""}
        <a class="btn tt-btn-q" href="#/voortgang">Naar voortgang</a>
      </div>
    </section>
    ${lesKaart.length ? `<section class="tt-box" aria-label="Video's"><div class="tt-box-h"><h2>Nog eens uitleg nodig?</h2><span class="tt-mute tt-k">Video's bij je zwakste onderdelen</span></div><div class="tt-acts">${lesKaart.map(b => videoKnop(b, { klein: false }).replace("Video-uitleg", `Video's: ${esc(kort(b.les || b.onderwerp, 40))}`)).join("")}</div></section>` : ""}
    ${Object.keys(perDeel).length ? tabel("tt-dh", "Terugkoppeling per onderdeel", "zoals in Remindo", "Onderdeel", perDeel, true, true) : ""}
    <div class="tt-grid2">
      ${tabel("tt-lh", uitBank ? "Per les en onderwerp" : isVraag() ? "Per les" : "Per onderdeel", esc(watZin(st)), uitBank ? "Les, onderwerp" : isVraag() ? "Les" : "Onderdeel", perOnderdeel)}
      ${tabel("tt-th", "Per vraagtype", `<span class="tt-mono">${q.items.length}</span> vragen`, "Vraagtype", perType, true)}
    </div>
    ${nogEens.length ? `<section class="tt-box" aria-labelledby="tt-nh">
      <div class="tt-box-h"><h2 id="tt-nh">Nog eens bekijken</h2><span class="tt-mute tt-k"><span class="tt-mono">${nogEens.length}</span> ${nogEens.length === 1 ? "vraag" : "vragen"} niet helemaal goed: <span class="tt-mono">${nogEens.filter(i => !i.behaald).length}</span> fout, <span class="tt-mono">${nogEens.filter(i => i.behaald > 0).length}</span> deels</span></div>
      <div class="tabelwrap tt-tw"><table class="tt-tabel tt-reg">
        <thead><tr><th scope="col">Vraag</th><th scope="col">Jouw antwoord</th><th scope="col">Juist antwoord</th><th scope="col">Les, onderwerp</th><th scope="col">Punten</th><th scope="col"><span class="tt-mute">Ster</span></th></tr></thead>
        <tbody>${nogEens.map((it, j) => rij(it, j >= 6)).join("")}
        ${nogEens.length > 6 ? `<tr class="tt-more"><td colspan="6"><button type="button" class="btn btn-klein tt-btn-q" data-actie="toonAlle">Toon alle ${nogEens.length} vragen</button></td></tr>` : ""}</tbody>
      </table></div></section>` : ""}
  </div>`;
  telOp($(".tt-cf", main), 1, c, 900, cijferTekst);
  telOp($(".tt-pts b", main), 0, behaald, 700);
  if (c >= 8 && !q.tijdOm && !q.gevierd) { q.gevierd = true; setTimeout(() => confetti($(".tt-grade", main)), 350); }
  linkTermen(main);
  acties(main, {
    nieuw: () => { app.quiz = null; startScherm(main, signal, {}); main.focus({ preventScroll: true }); },
    opnieuw: () => {
      for (const it of q.items) {
        Object.assign(it, { behaald: null, answer: null, tekst: "", invoer: "", gemist: [], gemarkeerd: false, aangeraakt: false });
        if (it.kind !== "volgorde") it.antwoord = {};
        if (it.kind === "volgorde") it.antwoord = it.antwoord.slice().sort(() => Math.random() - 0.5);
        if (it.opts) it.opts = it.opts.slice().sort(() => Math.random() - 0.5);
      }
      Object.assign(q, { i: 0, klaar: false, tijdOm: false, verstreken: 0, fase: "vragen", gevierd: false, limit: q.instel?.tijd ? q.instel.tijd * q.items.length : 0 });
      opslaan(); vraagScherm(main, signal);
    },
    toonAlle: el => { $$(".tt-meer", main).forEach(r => (r.hidden = false)); el.closest("tr").remove(); say(`Alle ${nogEens.length} vragen getoond`); },
    foutFlash: () => { const p = prog(), now = Date.now(); for (const b of fout) p.cards[b.id] = nuHerhalen(p.cards[b.id], now); bewaar(); app.flash = null; toast(`${fout.length} ${fout.length === 1 ? "kaart staat" : "kaarten staan"} klaar in de flashcards.`); },
    ster: el => wisselSter(el.dataset.id, el),
    videos: el => toonVideos(app.gen.byId(el.dataset.id))
  }, signal);
}
