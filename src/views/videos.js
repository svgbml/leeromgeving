// Video's: alle uitgekozen video's van de gekozen module, als speler met afspeellijst (ontwerp V-02 Speler).
// Bron: data/videos.json ({ module: { "Les 1 – titel": [ {id,titel,kanaal,duur,taal} ] } }).
// Video's laden pas als je op afspelen klikt (youtube-nocookie), net als in de dialoog bij een kaart.
// Opmaak: klassen vd-* in style.css (sectie "Pagina: videos") en de leskiezer lk-* (src/ui/flashcards-leskeuze.js).
import { esc } from "../domain/text.js";
import { app, instellingen } from "../core/store.js";
import { $, $$, acties, say } from "../core/dom.js";
import { link } from "../core/router.js";
import { laadExtra, videosVoor, youtubeZoek, speelBijKlik } from "../ui/kaart-extra.js";
import { SEP, lijst } from "../ui/keuzeveld.js";
import { lesKiezer, toonLesKeuze, nieuweLesKeuze, lesNamenZin } from "../ui/flashcards-leskeuze.js";

// De zoekterm bij een les: de titel zonder het lesnummer ervoor.
const zoekterm = l => l.titel.replace(/^\s*(les|week)\s*[\d.]+\s*[–-]?\s*/i, "").trim() || l.titel;
const taal = v => v.taal ? (v.taal === "nl" ? "Nederlands" : "Engels") : "";
const aantalV = n => `${n} video${n === 1 ? "" : "'s"}`;
const zoekLinks = l => `<a href="${youtubeZoek(`${zoekterm(l)} uitleg`)}" target="_blank" rel="noopener">${esc(zoekterm(l))}</a> (Nederlands) ·
  <a href="${youtubeZoek(`${zoekterm(l)} explained`)}" target="_blank" rel="noopener">${esc(zoekterm(l))}</a> (Engels)`;
const MINI = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" stroke-width="1.4"></circle><path d="M7 5.5l5 3.5-5 3.5z" fill="currentColor"></path></svg>`;

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    main.innerHTML = `<div class="vd">
      <div class="vd-head"><div>
        <h1 class="vd-h1" style="view-transition-name:titel">Video's</h1>
        <p class="vd-mute vd-sub"><span style="view-transition-name:mod-${esc(m.id)}">${esc(m.titel)}</span> · ${esc(m.periode)}</p>
      </div></div>
      <div id="video-vak"><p class="vd-mute" role="status">Video's laden…</p></div>
    </div>`;
    const vak = $("#video-vak", main);

    if (!instellingen().videos) {
      vak.innerHTML = `<div class="vd-box vd-melding"><p>Video's staan uit. Zet ze aan bij <a href="${link("instellingen")}">Instellingen</a> om de uitgekozen video's per les te zien.</p></div>`;
      return;
    }

    await laadExtra();
    if (signal.aborted) return;

    const lessen = (app.data?.lessen || []).slice().sort((a, b) => a.nr - b.nr);
    const per = lessen.map(l => ({ l, naam: `Les ${l.nr} – ${l.titel}`, vs: videosVoor(m.id, `Les ${l.nr} – ${l.titel}`) }));
    const totaal = per.reduce((n, p) => n + p.vs.length, 0);
    const metVideo = per.filter(p => p.vs.length);
    const zonder = per.filter(p => !p.vs.length);

    if (!lessen.length) {
      vak.innerHTML = `<div class="vd-box vd-melding"><p>Voor deze module zijn nog geen lessen bekend.</p></div>`;
      return;
    }

    const intro = `<p class="vd-intro video-kop">${totaal
      ? `<b class="vd-mono">${totaal}</b> uitgekozen video${totaal === 1 ? "" : "'s"} bij ${metVideo.length} van de ${lessen.length} lessen.`
      : `Voor deze module zijn nog geen video's uitgekozen. Hieronder staan per les zoeklinks naar YouTube.`}
      ${m.verslag ? ` <span class="vd-mute">Meer achtergrond bij de stof staat in het <a href="${link("verslag")}">verslag</a>.</span>` : ""}</p>`;

    // Geen enkele video: alleen per les de zoeklinks.
    if (!totaal) {
      vak.innerHTML = `${intro}
        <section class="vd-box" aria-label="Zoeken per les"><ul class="vd-zoeklijst">
          ${per.map(p => `<li class="video-les" data-les="${esc(p.naam)}"><b>Les ${esc(p.l.nr)} ${esc(p.l.titel)}</b><span>Zelf zoeken op YouTube: ${zoekLinks(p.l)}</span>
            <span class="vd-zoekknoppen"><a class="vd-btn vd-btn-s" href="${link("flashcards", { les: p.naam })}">Leren</a> <a class="vd-btn vd-btn-s" href="${link("begrippen", { les: p.naam })}">Kaarten van deze les</a></span></li>`).join("")}
        </ul></section>`;
      return;
    }

    const items = metVideo.map(p => ({ l: p.l, naam: p.naam, n: p.vs.length }));
    let kies = lijst(params.les).filter(x => items.some(i => i.naam === x));
    const zichtbaar = () => metVideo.filter(p => !kies.length || kies.includes(p.naam));
    let cur = null; // { li, vi }

    vak.innerHTML = `${intro}
      <section class="vd-box" aria-label="Lessen kiezen">
        ${lesKiezer({ id: "vl", items, gekozen: kies, eenheid: aantalV })}
        ${zonder.length ? `<div class="vd-notes">${zonder.map(p => `<p class="vd-note">Les ${esc(p.l.nr)} ${esc(p.l.titel)}: voor deze les zijn nog geen video's uitgekozen. Zelf zoeken op YouTube: ${zoekLinks(p.l)}</p>`).join("")}</div>` : ""}
        <div class="vd-fmeta" role="status" id="vd-fmeta"></div>
      </section>
      <div class="vd-pl">
        <section class="vd-player" aria-labelledby="vd-vt" id="vd-speler"></section>
        <aside class="vd-box vd-lijst" aria-labelledby="vd-ah">
          <div class="vd-box-h"><h2 id="vd-ah">Afspeellijst</h2><span class="vd-mute vd-mono vd-pos" id="vd-pos"></span></div>
          <div class="vd-lst">
            ${metVideo.map((p, li) => `<section class="video-les" aria-labelledby="vl-${p.l.nr}" data-les="${esc(p.naam)}"${kies.length && !kies.includes(p.naam) ? " hidden" : ""}>
              <h3 class="vd-lh" id="vl-${p.l.nr}">Les ${esc(p.l.nr)} ${esc(p.l.titel)} <span>${aantalV(p.vs.length)}</span></h3>
              <ol>${p.vs.map((v, vi) => `<li><button type="button" class="video-speel vd-item" data-actie="kies" data-li="${li}" data-vi="${vi}" aria-label="${esc(`${v.titel}, ${v.kanaal || ""}, ${v.duur || ""}`)}">
                <span class="vd-thumb" aria-hidden="true">${MINI}<span class="vd-td">${esc(v.duur || "")}</span></span>
                <span class="vd-ltxt"><span class="vd-lt"><span class="vd-now-l">Nu: </span>${esc(v.titel)}</span><span class="vd-lc">${esc(v.kanaal || "")}</span></span>
              </button></li>`).join("")}</ol>
            </section>`).join("")}
          </div>
        </aside>
      </div>
      <p class="vd-foot">Video's spelen af via youtube-nocookie.com en laden pas als je op afspelen klikt.</p>`;

    const speler = $("#vd-speler", vak);
    function tekenSpeler() {
      const p = metVideo[cur.li], v = p.vs[cur.vi];
      speler.innerHTML = `
        <div class="vd-screen">
          <svg class="vd-grid" width="100%" height="100%" aria-hidden="true"><defs><pattern id="vd-gp" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="currentColor" stroke-width="1"></path></pattern></defs><rect width="100%" height="100%" fill="url(#vd-gp)"></rect></svg>
          <button type="button" class="video-speel vd-playbig" data-yt="${esc(v.id)}" aria-label="Speel ${esc(v.titel)} af"><svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true"><circle class="vd-disc" cx="38" cy="38" r="36" stroke-width="2"></circle><path d="M30 24l24 14-24 14z" fill="#fff"></path></svg><span>Afspelen</span></button>
          ${taal(v) ? `<span class="vd-lang">${taal(v)}</span>` : ""}
          ${v.duur ? `<span class="vd-dur">${esc(v.duur)}</span>` : ""}
        </div>
        <div class="vd-vinfo">
          <h2 class="vd-vtitle" id="vd-vt">${esc(v.titel)}</h2>
          <p class="vd-vmeta">${v.kanaal ? `<b>${esc(v.kanaal)}</b>` : ""}${v.duur ? `<span class="vd-mono">${esc(v.duur)}</span>` : ""}${taal(v) ? `<span>${taal(v)}</span>` : ""}<span class="vd-tag">Les ${esc(p.l.nr)}</span><span>${esc(p.l.titel)}</span></p>
        </div>
        <div class="vd-vact">
          <a class="vd-btn vd-btn-p" href="${link("flashcards", { les: p.naam })}">Leren</a>
          <a class="vd-btn" href="${link("begrippen", { les: p.naam })}">Kaarten van deze les</a>
        </div>
        <p class="vd-yt video-zoek">Zelf zoeken op YouTube: ${zoekLinks(p.l)}</p>`;
      for (const b of $$(".vd-item", vak)) {
        const nu = +b.dataset.li === cur.li && +b.dataset.vi === cur.vi;
        if (nu) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current");
      }
      const lijstZ = zichtbaar().flatMap(p2 => p2.vs.map((v2, i) => [metVideo.indexOf(p2), i]));
      const pos = lijstZ.findIndex(([a, b]) => a === cur.li && b === cur.vi);
      $("#vd-pos", vak).textContent = `${pos + 1} van ${lijstZ.length}`;
    }
    function zetFilter() {
      toonLesKeuze(vak, kies);
      $$(".video-les", vak).forEach(s => (s.hidden = !!kies.length && !kies.includes(s.dataset.les)));
      const n = zichtbaar().reduce((a, p) => a + p.vs.length, 0);
      $("#vd-fmeta", vak).innerHTML = `<span><b>${n}</b> video${n === 1 ? "" : "'s"} in ${kies.length ? `${kies.length} ${kies.length === 1 ? "les" : "lessen"} <span class="vd-mute">(${esc(lesNamenZin(kies, items))})</span>` : "alle lessen"}</span>`;
      // De speler houdt de video zolang die les nog gekozen is; anders de eerste zichtbare video.
      if (!cur || (kies.length && !kies.includes(metVideo[cur.li].naam))) { cur = { li: metVideo.indexOf(zichtbaar()[0]), vi: 0 }; tekenSpeler(); }
      else tekenSpeler();
    }
    zetFilter();

    speelBijKlik(vak, signal);
    const kiesLes = el => {
      const nw = nieuweLesKeuze(el, kies, items);
      location.hash = link("videos", nw.length ? { les: nw.join(SEP) } : {});
    };
    acties(vak, {
      lesChip: kiesLes, lesToets: kiesLes,
      kies: el => {
        cur = { li: +el.dataset.li, vi: +el.dataset.vi };
        tekenSpeler();
        // Een keuze in de afspeellijst is een klik op afspelen: de video laadt en speelt meteen.
        $(".vd-playbig", speler)?.click();
        speler.scrollIntoView?.({ block: "nearest" });
      }
    }, signal);

    // Filteren zonder het scherm opnieuw op te bouwen: alleen chips, afspeellijst en speler bijwerken.
    zetUpdate(p => {
      kies = lijst(p.les).filter(x => items.some(i => i.naam === x));
      zetFilter();
      say(kies.length ? `Video's van ${lesNamenZin(kies, items)}` : "Video's van alle lessen");
    });
  }
};
