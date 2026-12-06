// Begrippenlijst (of vragenlijst bij vraagmodules), opgebouwd als register (ontwerp B-09 "Overhoren"):
// zoeken en filteren bovenaan, lessen als meervoudige keuze, en een register per les waarin je de
// antwoorden kunt verbergen om jezelf te overhoren.
import { esc, rich, plain } from "../domain/text.js";
import { toetsbaar } from "../domain/quiz.js";
import { isDue, isKnown, isLeech } from "../domain/srs.js";
import { zoekBuitenTheorie } from "../domain/samenhang.js";
import { app, prog, laadAlleVleugelData, laadPPO, kiesModule } from "../core/store.js";
import { $, $$, acties, markeer, download, say } from "../core/dom.js";
import { zetParams, link, ga } from "../core/router.js";
import { laadExtra, engels, woordenlijst, sterKnop, wisselSter, notitieHtml, kaartVoet, linkTermen, videoKnop, toonVideos, youtubeZoek } from "../ui/kaart-extra.js";
import { vertaling } from "../domain/kaarten.js";
import { mindmap } from "../ui/mindmap.js";
import { slug } from "../domain/markdown.js";
import { lijst, SEP, keuzeZin } from "../ui/keuzeveld.js";

const isVraag = () => app.data.kaarttype === "vraag";
const lesLabel = l => `Les ${l.nr} – ${l.titel}`;
const groep = b => (isVraag() && b.les) ? b.les : b.onderwerp;
const code = m => `J${m.jaar}P${m.periode_nr}`;

// Zoekindex (#67): platte tekst per kaart, één keer per module berekend.
const zoekIndex = new WeakMap();
function zoektekst(b) {
  let m = zoekIndex.get(app.data);
  if (!m) { m = new Map(); zoekIndex.set(app.data, m); }
  if (!m.has(b.id)) {
    const v = vertaling(woordenlijst(), b);
    m.set(b.id, plain(`${b.begrip} ${b.uitleg} ${b.aanvulling || ""} ${v ? v[1] : ""}`).toLowerCase());
  }
  return m.get(b.id) + " " + (prog().notities[b.id] || "").toLowerCase();
}

// Stand van één kaart, als woord (kleur is nooit het enige signaal).
function stand(b) {
  const c = prog().cards[b.id];
  if (!c) return ["nieuw", "b"];
  if (isLeech(c)) return ["moeilijk", "r"];
  if (isDue(c, Date.now())) return ["herhalen", "a"];
  if (isKnown(c)) return ["beheerst", "g"];
  return ["bezig", "x"];
}

// [2,3,4,5,8] → "2–5, 8"
function reeksen(nrs) {
  const uit = [];
  for (let i = 0; i < nrs.length; i++) {
    let j = i;
    while (j + 1 < nrs.length && nrs[j + 1] === nrs[j] + 1) j++;
    uit.push(j > i ? `${nrs[i]}–${nrs[j]}` : `${nrs[i]}`);
    i = j;
  }
  return uit.join(", ");
}

const VINK = `<svg class="bg-cb" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke-width="1.4"></rect><path d="M4.5 8.2l2.4 2.3 4.6-5" fill="none" stroke-width="1.8"></path></svg>`;

export default {
  async mount({ main, params, signal, zetUpdate }) {
    await laadExtra();
    let f = lees(params);
    const lessen = (app.data.lessen || []).filter(l => l.aantal > 0);
    const labels = lessen.map(lesLabel);
    const onderwerpen = [...new Set(app.data.begrippen.map(b => b.onderwerp))];
    const nInfo = app.data.begrippen.filter(b => !toetsbaar(b)).length;
    const woord = isVraag() ? ["vraag", "vragen"] : ["begrip", "begrippen"];
    const open = new Set();

    // Snelkeuze per toets, alleen als de data een toetsindeling per les heeft (lessen[].toets).
    const perToets = new Map();
    for (const l of lessen) if (l.toets) (perToets.get(l.toets) || perToets.set(l.toets, []).get(l.toets)).push(l);
    // Zelfde regel als bij Flashcards en Video's: groepen van minstens twee lessen, niet alle lessen.
    const toetsen = [...perToets].filter(([, ls]) => ls.length >= 2 && ls.length < lessen.length)
      .map(([naam, ls]) => ({ naam, les: ls.map(lesLabel), nrs: reeksen(ls.map(l => l.nr)) }));

    main.innerHTML = `
      <div class="bg-head">
        <div>
          <h1 style="view-transition-name:titel">${isVraag() ? "Vragen en antwoorden" : "Begrippenlijst"}</h1>
          <p class="sub bg-sub"><span style="view-transition-name:mod-${esc(app.mod.id)}">${esc(app.mod.titel)}</span>, ${esc(app.mod.periode)}. <span class="bg-mono">${app.data.begrippen.length}</span> ${isVraag() ? "kaarten" : "begrippen"}${lessen.length ? ` in ${lessen.length} lessen` : ""}, gegroepeerd per ${isVraag() ? "les" : "onderwerp"}.</p>
        </div>
        <div class="bg-tools">
          <div class="bg-seg" role="group" aria-label="Weergave">
            <button type="button" data-actie="weergave" data-w="lijst">Lijst</button><button type="button" data-actie="weergave" data-w="compact">Compact</button><button type="button" data-actie="weergave" data-w="kaart">Mindmap</button>
          </div>
          <details class="bg-menu"><summary class="bg-btn" aria-label="Meer: afdrukken en exporteren">Meer <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg></summary>
            <ul>
              <li><button type="button" data-actie="print">Afdrukken of pdf</button></li>
              <li><button type="button" data-actie="csv">Exporteer CSV (Excel)</button></li>
              <li><button type="button" data-actie="anki">Exporteer voor Anki</button></li>
            </ul>
          </details>
          ${app.mod.verslag ? `<a class="bg-btn bg-btn-q" href="#/verslag">Lees het verslag</a>` : ""}
        </div>
      </div>

      <section class="bg-box" aria-label="Zoeken en filteren">
        <div class="bg-fbar" role="search">
          <label class="bg-fld bg-srch">Zoeken
            <input id="q" type="search" placeholder="${isVraag() ? "Woord in vraag of antwoord" : "Zoek een begrip, ook in het Engels"}" autocomplete="off" data-invoer="zoek">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"></circle><path d="M11 11l4 4" stroke="currentColor" stroke-width="1.6"></path></svg>
          </label>
          <label class="bg-fld bg-ond">Onderwerp
            <select id="t" data-wijzig="filter"><option value="">Alle onderwerpen</option>${onderwerpen.map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join("")}</select>
          </label>
          <label class="bg-chk"><input type="checkbox" id="ster" data-wijzig="filter"> Alleen gemarkeerd</label>
          ${nInfo ? `<label class="bg-chk"><input type="checkbox" id="info" data-wijzig="filter"> Ook lesinfo tonen (${nInfo})</label>` : ""}
        </div>
        ${lessen.length ? `<div class="bg-lpick">
          <div class="bg-lpick-h">
            <h2 id="bg-lk">Lessen kiezen, meerdere tegelijk</h2>
            ${toetsen.length ? `<div class="bg-quick" role="group" aria-label="Snelkeuze per toets">
              ${toetsen.map((t, i) => `<button type="button" class="bg-chip bg-tq" data-actie="toetsChip" data-i="${i}" aria-pressed="false">${esc(t.naam)}: les ${esc(t.nrs)}</button>`).join("")}
            </div>` : ""}
          </div>
          <div class="bg-chips" role="group" aria-labelledby="bg-lk">
            <button type="button" class="bg-chip" data-actie="lesChip" data-les="" aria-pressed="false">${VINK}Alle lessen</button>
            ${lessen.map(l => `<button type="button" class="bg-chip" data-actie="lesChip" data-les="${esc(lesLabel(l))}" aria-pressed="false" title="${esc(lesLabel(l))}">${VINK}Les ${esc(l.nr)}<span class="visually-hidden"> – ${esc(l.titel)},</span> <span class="bg-id" data-n="${esc(lesLabel(l))}"></span></button>`).join("")}
          </div>
        </div>` : ""}
        <div class="bg-fmeta">
          <span><span class="count bg-count" id="count" aria-live="polite"></span> <span class="bg-mute" id="bg-lessen"></span></span>
          ${isVraag() ? `<span class="bg-mute">Bron per les; slidenummers staan erbij als ze bekend zijn.</span>` : ""}
        </div>
      </section>

      <div id="lesblok"></div>

      <section class="bg-box" aria-labelledby="bg-reg-h">
        <div class="bg-box-h"><h2 id="bg-reg-h">Register ${esc(app.mod.titel)} <span class="bg-mono bg-mute bg-klein">${esc(code(app.mod))}</span></h2><span class="bg-mute bg-klein">${isVraag() ? "Gegroepeerd per les, onderwerp als tag" : "Gegroepeerd per onderwerp"}</span></div>
        <div class="bg-qbar" id="bg-qbar">
          <button class="bg-sw" type="button" role="switch" aria-checked="false" data-actie="verberg"><span class="bg-trk" aria-hidden="true"><span class="bg-knob"></span></span>Antwoorden verbergen <span class="bg-st" aria-hidden="true">uit</span></button>
          <p id="bg-qtekst"></p>
        </div>
        <div id="list"></div>
      </section>

      <div id="anderevleugels"></div>`;
    const q = $("#q", main); q.value = f.q;
    $("#t", main).value = f.t; $("#ster", main).checked = f.ster; if ($("#info", main)) $("#info", main).checked = f.info;

    // Begriplinks alleen voor kaarten die in beeld komen (#66, #67): scheelt honderden zoekacties.
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { linkTermen(e.target, e.target.dataset.id); io.unobserve(e.target); } }), { rootMargin: "200px" });
    signal.addEventListener("abort", () => io.disconnect());

    const filterZonderLes = () => {
      const zoek = f.q.trim().toLowerCase();
      return app.data.begrippen.filter(b =>
        (f.info || toetsbaar(b)) && (!f.t || b.onderwerp === f.t) &&
        (!f.ster || prog().sterren[b.id]) && (!zoek || zoektekst(b).includes(zoek)));
    };
    const pool = () => filterZonderLes().filter(b => !f.les.length || f.les.includes(b.les));

    function antwoordCel(b) {
      const dicht = f.verberg && !open.has(b.id);
      const knop = f.verberg ? `<button class="bg-btn bg-btn-s${dicht ? "" : " bg-btn-q"}" type="button" data-actie="toonAntw" data-id="${esc(b.id)}" aria-expanded="${!dicht}" aria-controls="a-${esc(b.id)}">${dicht ? "Toon antwoord" : "Verberg antwoord"}</button>` : "";
      return `${dicht ? `<div class="bg-hid"><span class="bg-ph" aria-hidden="true"></span>${knop}</div>` : ""}
        <div class="bg-antw${f.verberg ? " bg-shown" : ""}" id="a-${esc(b.id)}"${dicht ? " hidden" : ""}>
          <div class="tekst">${rich(b.uitleg)}</div>
          ${b.aanvulling ? `<p class="extra"><span class="tag tag-extra">aanvulling</span> ${rich(b.aanvulling)}</p>` : ""}
          ${notitieHtml(b.id)}
          ${dicht ? "" : knop ? `<div class="bg-row">${knop}</div>` : ""}
        </div>
        ${kaartVoet(b)}`;
    }
    function rijHtml(b) {
      const [st, kl] = stand(b);
      const tagTekst = isVraag() ? b.onderwerp : (b.les ? b.les.replace(/\s*[–-].*$/, "") : "");
      return `<tr class="begrip bg-rij" id="k-${esc(b.id)}" data-id="${esc(b.id)}">
        <td class="bg-vq"><h3 class="bg-term" id="t-${esc(b.id)}">${rich(b.begrip)}</h3>
          ${f.w === "compact" ? `<button type="button" class="bg-uitklap" data-actie="uitklap" aria-expanded="false" aria-controls="k-${esc(b.id)}">Volledig tonen</button>` : ""}
          <div class="bg-meta">${engels(b)}${toetsbaar(b) ? "" : `<span class="tag tag-info">lesinfo</span>`}</div></td>
        <td class="bg-va">${antwoordCel(b)}</td>
        <td class="bg-mid">${tagTekst ? `<span class="bg-tag">${esc(tagTekst)}</span>` : ""}</td>
        <td class="bg-mid"><span class="bg-pill bg-${kl}">${st}</span></td>
        <td class="bg-sterc">${sterKnop(b.id)}</td>
      </tr>`;
    }
    function qbar(items) {
      const sw = $(".bg-sw", main);
      sw.setAttribute("aria-checked", String(f.verberg));
      $(".bg-st", sw).textContent = f.verberg ? "aan" : "uit";
      const n = items.filter(b => open.has(b.id)).length;
      $("#bg-qtekst", main).innerHTML = f.verberg
        ? `Lees de vraag, bedenk je antwoord en klik dan op Toon antwoord. <b>${n}</b> van <b>${items.length}</b> antwoorden open.`
        : `Zet dit aan om jezelf te overhoren: dan zie je eerst alleen de ${woord[1] === "vragen" ? "vraag" : "term"}.`;
      $("#bg-qbar", main).hidden = f.w === "kaart";
    }

    // Zoeken over alle vleugels heen (B5, 5.3). De data van lab, project en PPO wordt pas
    // opgehaald zodra je echt zoekt, en maar één keer: tot dan kost dit niets.
    let bron = null, bronBezig = null;
    function andereVleugels() {
      const el = $("#anderevleugels", main);
      if (!el) return;
      const term = f.q.trim();
      if (term.length < 2) { el.innerHTML = ""; return; }
      const toon = () => {
        if (signal.aborted || f.q.trim() !== term) return;
        const treffers = zoekBuitenTheorie(term, bron);
        el.innerHTML = !treffers.length ? "" : `<section class="bg-box bg-outside" aria-labelledby="bg-ob">
          <div class="bg-box-h"><h2 id="bg-ob">Ook buiten de theorie</h2><span class="bg-mute bg-klein">${treffers.length}
            ${treffers.length === 1 ? "treffer" : "treffers"} voor “${esc(term)}”</span></div>
          <ul class="bg-treffers">${treffers.map(r => {
            // Een treffer in een andere module moet eerst van module wisselen.
            const anders = r.modId && r.modId !== app.mod.id;
            return `<li>${anders
              ? `<button type="button" class="link-knop" data-actie="naarTreffer"
                  data-id="${esc(r.modId)}" data-naar="${esc(r.route)}"
                  data-params="${esc(JSON.stringify(r.params || {}))}">${esc(r.titel)}</button>`
              : `<a href="${esc(link(r.route, r.params))}">${esc(r.titel)}</a>`}
              <span class="bg-mute">${esc(r.wat)} · ${esc(r.module)}${anders ? " — andere module" : ""}</span></li>`;
          }).join("")}</ul>
        </section>`;
      };
      if (bron) { toon(); return; }
      bronBezig ||= Promise.all([
        laadAlleVleugelData("lab"), laadAlleVleugelData("project"), laadPPO().catch(() => null)
      ]).then(([lab, project, ppo]) => { bron = { modules: app.modules, lab, project, ppo }; });
      bronBezig.then(toon).catch(() => { el.innerHTML = ""; });
    }

    function lesBlok() {
      const el = $("#lesblok", main);
      if (!f.les.length) { el.innerHTML = ""; return; }
      const een = f.les.length === 1 ? f.les[0] : "";
      const voorbeeld = een && app.data.begrippen.find(b => b.les === een);
      const les = f.les.join(SEP);
      const nieuw = app.gen.toetsbareKaarten.filter(b => f.les.includes(b.les) && !prog().cards[b.id]).length;
      el.innerHTML = `<div class="lesblok bg-lesblok">
        <p class="bg-m0"><b>${esc(keuzeZin(f.les, "lessen"))}</b></p>
        <div class="bg-row">
          ${nieuw ? `<a class="bg-btn bg-btn-p" href="${link("flashcards", { les, modus: "les" })}">Leer ${een ? "deze les" : "deze lessen"} (${nieuw} nieuw)</a>` : ""}
          <a class="bg-btn" href="${link("toets", { les })}">Oefentoets over ${een ? "deze les" : "deze lessen"}</a>
          ${een && app.mod.verslag ? `<a class="bg-btn" href="${link("verslag", { k: slug(een) })}">Lees in het verslag</a>` : ""}
          ${voorbeeld ? videoKnop(voorbeeld, { klein: false }) : ""}
        </div></div>`;
    }
    function chips(zonderLes) {
      const tel = {};
      for (const b of zonderLes) if (b.les) tel[b.les] = (tel[b.les] || 0) + 1;
      for (const s of $$("[data-n]", main)) s.textContent = tel[s.dataset.n] || 0;
      for (const b of $$("[data-actie=lesChip]", main)) b.setAttribute("aria-pressed", String(b.dataset.les ? f.les.includes(b.dataset.les) : !f.les.length));
      for (const b of $$("[data-actie=toetsChip]", main)) {
        const t = toetsen[+b.dataset.i];
        b.setAttribute("aria-pressed", String(t.les.length === f.les.length && t.les.every(l => f.les.includes(l))));
      }
    }
    function draw() {
      const zonderLes = filterZonderLes();
      const items = zonderLes.filter(b => !f.les.length || f.les.includes(b.les));
      $("#count", main).textContent = `${items.length} ${items.length === 1 ? "kaart" : "kaarten"} gevonden`;
      const inLessen = [...new Set(items.map(b => b.les).filter(Boolean))];
      $("#bg-lessen", main).textContent = f.les.length && inLessen.length ? `in ${inLessen.length} ${inLessen.length === 1 ? "les" : "lessen"} (${inLessen.map(l => l.replace(" – ", " ")).join(", ")})` : "";
      for (const b of $$("[data-actie=weergave]", main)) b.setAttribute("aria-pressed", String(b.dataset.w === f.w));
      chips(zonderLes);
      lesBlok();
      andereVleugels();
      qbar(items);
      const lijstEl = $("#list", main);
      lijstEl.className = f.w === "compact" ? "bg-compact" : "";
      if (f.w === "kaart") { lijstEl.innerHTML = mindmap(app.data, items); return; }
      // Groepen in volgorde van verschijnen, één tbody per groep.
      const groepen = new Map();
      for (const b of items) { const g = groep(b); (groepen.get(g) || groepen.set(g, []).get(g)).push(b); }
      const kop = isVraag() ? ["Vraag", "Antwoord", "Onderwerp"] : ["Begrip", "Uitleg", "Les"];
      lijstEl.innerHTML = !items.length ? `<p class="bg-leeg">Niets gevonden.</p>` : `<table class="bg-reg">
        <colgroup><col class="bg-c1"><col class="bg-c2"><col class="bg-c3"><col class="bg-c4"><col class="bg-c5"></colgroup>
        <thead><tr><th scope="col">${kop[0]}</th><th scope="col">${kop[1]}</th><th scope="col">${kop[2]}</th><th scope="col">Status</th><th scope="col"><span class="bg-mute">Ster</span></th></tr></thead>
        ${[...groepen].map(([g, bs]) => {
          const zoekterm = plain(g).replace(/^Les\s*\d+\s*[–-]\s*/, "");
          const lesData = lessen.find(l => lesLabel(l) === g);
          const bronF = lesData?.bronnen?.[0];
          return `<tbody>
            <tr class="bg-gh"><th colspan="5" scope="colgroup"><div class="bg-ghin">
              <span>${esc(g.replace(" – ", " "))} <a class="bg-yt" href="${youtubeZoek(`${zoekterm} uitleg`)}" target="_blank" rel="noopener" title="Zoek video's over ${esc(zoekterm)} op YouTube"><span aria-hidden="true">▶</span><span class="visually-hidden">Video's over ${esc(zoekterm)} op YouTube</span></a></span>
              <span class="bg-mute"><span class="bg-mono">${bs.length}</span> ${bs.length === 1 ? woord[0] : woord[1]}${bronF ? ` <span class="bg-src">${esc(bronF)}</span>` : ""}</span>
            </div></th></tr>
            ${bs.map(rijHtml).join("")}
          </tbody>`;
        }).join("")}
      </table>`;
      if (f.q) markeer(lijstEl, f.q);
      for (const k of lijstEl.querySelectorAll(".begrip")) io.observe(k);
      if (f.id) {
        const el = document.getElementById(`k-${f.id}`);
        if (el) { el.classList.add("uitgelicht"); requestAnimationFrame(() => el.scrollIntoView({ block: "center" })); }
      }
    }
    const naarUrl = () => zetParams({ q: f.q, les: f.les.join(SEP), t: f.t, ster: f.ster ? 1 : "", info: f.info ? 1 : "", w: f.w === "lijst" ? "" : f.w, verberg: f.verberg ? 1 : "" });
    const zetLessen = nieuw => { f.les = labels.filter(l => nieuw.includes(l)); f.id = ""; draw(); naarUrl(); };
    let wacht = null;
    acties(main, {
      zoek: el => { f.q = el.value; f.id = ""; clearTimeout(wacht); wacht = setTimeout(() => { draw(); naarUrl(); }, 150); },
      naarTreffer: async el => {
        await kiesModule(el.dataset.id);
        const kiezer = document.getElementById("module");
        if (kiezer) kiezer.value = el.dataset.id;
        let params = {};
        try { params = JSON.parse(el.dataset.params || "{}"); } catch { params = {}; }
        ga(el.dataset.naar, params);
      },
      filter: () => {
        f.t = $("#t", main).value; f.ster = $("#ster", main).checked; f.info = $("#info", main)?.checked || false; f.id = "";
        draw(); naarUrl();
      },
      weergave: el => { f.w = el.dataset.w; draw(); naarUrl(); },
      // Meervoudige keuze: een les aan- of uitzetten; "Alle lessen" wist de keuze.
      lesChip: el => {
        const l = el.dataset.les;
        zetLessen(!l ? [] : f.les.includes(l) ? f.les.filter(x => x !== l) : [...f.les, l]);
        say(f.les.length ? `${keuzeZin(f.les, "lessen")} gekozen` : "Alle lessen");
      },
      toetsChip: el => {
        const t = toetsen[+el.dataset.i], aan = el.getAttribute("aria-pressed") === "true";
        zetLessen(aan ? [] : t.les);
        say(aan ? "Alle lessen" : `${t.naam} gekozen: les ${t.nrs}`);
      },
      verberg: () => { f.verberg = !f.verberg; open.clear(); draw(); naarUrl(); say(f.verberg ? "Antwoorden verborgen" : "Antwoorden zichtbaar"); },
      // Compacte weergave: één rij uitklappen naar de volledige vraag en het volledige antwoord.
      uitklap: el => {
        const rij = el.closest("tr"), open = rij.classList.toggle("bg-uit");
        el.setAttribute("aria-expanded", String(open));
        el.textContent = open ? "Inklappen" : "Volledig tonen";
      },
      toonAntw: el => {
        const id = el.dataset.id;
        if (open.has(id)) open.delete(id); else open.add(id);
        const rij = document.getElementById(`k-${id}`);
        const b = app.gen.byId(id) || app.data.begrippen.find(x => x.id === id);
        if (rij && b) {
          $(".bg-va", rij).innerHTML = antwoordCel(b);
          if (f.q) markeer(rij, f.q);
          linkTermen(rij, id);
          $(`[data-actie=toonAntw]`, rij)?.focus();
        }
        qbar(pool());
      },
      ster: el => { wisselSter(el.dataset.id, el); if (f.ster) draw(); },
      videos: el => toonVideos(app.gen.byId(el.dataset.id)),
      print: () => { main.querySelectorAll("details").forEach(d => d.open = false); print(); },
      csv: () => exporteer(pool(), "csv"),
      anki: () => exporteer(pool(), "anki")
    }, signal);
    zetUpdate(p => { f = lees(p); q.value = f.q; $("#t", main).value = f.t; draw(); });
    draw();
  }
};

function lees(p) {
  return { q: p.q || "", les: lijst(p.les), t: p.t || "", ster: !!p.ster, info: !!p.info || !!(p.id && !toetsbaar(app.gen.byId(p.id) || {})), id: p.id || "", w: p.w || "lijst", verberg: !!p.verberg };
}

// Export (#36): CSV met puntkomma's voor Nederlandse Excel, of tab-gescheiden voor Anki (HTML blijft staan).
function exporteer(kaarten, soort) {
  const naam = `${app.mod.id}-${new Date().toISOString().slice(0, 10)}`;
  if (soort === "csv") {
    const cel = s => `"${String(s ?? "").replace(/"/g, '""')}"`;
    const rijen = [["Begrip", "Uitleg", "Aanvulling", "Onderwerp", "Les", "Bron", "Slides", "Notitie"].map(cel).join(";"),
      ...kaarten.map(b => [plain(b.begrip), plain(b.uitleg), plain(b.aanvulling || ""), b.onderwerp, b.les || "", b.bron_bestand || "", (b.bron_slides || []).join(" "), prog().notities[b.id] || ""].map(cel).join(";"))];
    // Met BOM, anders leest Excel het bestand als Windows-1252 en worden é, ë en µ onleesbaar.
    download(`${naam}.csv`, "﻿" + rijen.join("\r\n"), "text/csv;charset=utf-8");
  } else {
    const veld = s => String(s ?? "").replace(/[\t\r\n]+/g, " ");
    const kop = "#separator:tab\n#html:true\n#tags column:4\n";
    const rijen = kaarten.map(b => [veld(b.begrip), veld(b.uitleg + (b.aanvulling ? `<br><i>${b.aanvulling}</i>` : "")), veld(b.bron_bestand || ""),
      veld([app.mod.id, (b.onderwerp || "").replace(/\s+/g, "_"), (b.les || "").replace(/\s+/g, "_")].filter(Boolean).join(" "))].join("\t"));
    download(`${naam}-anki.txt`, kop + rijen.join("\n"), "text/plain;charset=utf-8");
  }
  say(`${kaarten.length} kaarten geëxporteerd`);
}
