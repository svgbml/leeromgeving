// Verslag: een uitgebreide samenvatting per module om na te lezen, in de site zelf (geen Google Drive).
// Bron: data/verslagen/<module>.md (Markdown), pad staat als "verslag" in data/modules.json.
// Dezelfde lezer toont ook het bioinformaticadeel (les 11 t/m 14 en de eindopdracht) van
// "DNA kraak de code" uit data/verslagen/<module>.bioinformatica.md, als eigen theorietab.
// Opbouw (ontwerp VS-01 "lezer"): links zoeken en een inklapbare inhoud per les, rechts het papier
// met een leesbare kolom. Per les een balk met het aantal vragen en knoppen naar flashcards en oefentoets.
import { esc } from "../domain/text.js";
import { markdown, slug } from "../domain/markdown.js";
import { app } from "../core/store.js";
import { $, acties, markeer, say } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";

const cache = new Map();
async function laad(pad) {
  if (!cache.has(pad)) cache.set(pad, fetch(pad).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); }).then(markdown));
  return cache.get(pad);
}

const CHEV = `<svg class="vs-chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
// "Les 3 – PCR en primer design" → nummer en titel apart, voor de inhoud.
const lesDelen = t => { const m = /^Les\s+(\d+)\s*[–-]\s*(.+)$/.exec(t); return m ? { nr: m[1], titel: m[2] } : { nr: "", titel: t }; };

// route: het scherm (voor de links in de inhoud), kop: de paginatitel, pad: welk bestand bij de module hoort,
// melding: optionele HTML die bovenaan de pagina staat, nog voordat het bestand geladen is.
const lezer = ({ route, kop, pad, melding }) => ({
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    const bron = pad(m);
    main.innerHTML = `<div class="vs-pagina">
      <div class="vs-head"><div>
        <h1 style="view-transition-name:titel">${esc(kop)}</h1>
        <p class="vs-mute vs-sub"><span style="view-transition-name:mod-${esc(m.id)}">${esc(m.titel)}</span> · ${esc(m.periode)}</p>
      </div></div>
      ${melding ? melding(m) : ""}
      <div id="verslag-vak"><p class="vs-melding" role="status">Verslag laden…</p></div></div>`;
    const vak = $("#verslag-vak", main);
    if (!bron) { vak.innerHTML = `<div class="vs-box vs-melding"><p>Voor deze module is nog geen verslag.</p></div>`; return; }
    let doc;
    try { doc = await laad(bron); }
    catch { vak.innerHTML = `<div class="vs-box vs-melding"><p role="alert">Het verslag kon niet geladen worden. Ben je offline en heb je het nog niet eerder geopend?</p></div>`; return; }
    if (signal.aborted) return;

    const lessen = doc.koppen.filter(k => k.niveau === 2);
    const onder = new Map(); let huidig = null;
    for (const k of doc.koppen) { if (k.niveau === 2) { huidig = k.id; onder.set(huidig, []); } else if (k.niveau === 3 && huidig) onder.get(huidig).push(k); }
    const aantalLessen = lessen.filter(l => lesDelen(l.tekst).nr).length;
    const naam = l => { const d = lesDelen(l.tekst); return `${d.nr ? `<span class="vs-ln">${esc(d.nr)}</span>` : ""}${esc(d.titel)}`; };
    const inhoud = lessen.map(l => {
      const subs = onder.get(l.id) || [];
      if (!subs.length) return `<li><a class="vs-flat" href="#/${route}?k=${esc(l.id)}" data-k="${esc(l.id)}"><span aria-hidden="true"></span><span>${naam(l)}</span></a></li>`;
      return `<li><details class="vs-les" data-les="${esc(l.id)}">
        <summary>${CHEV}<span>${naam(l)}</span></summary>
        <ul class="vs-par">
          <li><a href="#/${route}?k=${esc(l.id)}" data-k="${esc(l.id)}">Begin van de les</a></li>
          ${subs.map(s => `<li><a href="#/${route}?k=${esc(s.id)}" data-k="${esc(s.id)}">${esc(s.tekst)}</a></li>`).join("")}
        </ul></details></li>`;
    }).join("");
    const titel = doc.koppen.find(k => k.niveau === 1)?.tekst;
    const bijgewerkt = /Laatst bijgewerkt:\s*([^—<\n]+?)\s*(?:—|<|$)/m.exec(doc.html)?.[1];

    vak.innerHTML = `
      <div class="vs-rd">
        <aside class="vs-box vs-toc" aria-label="Zoeken en inhoud">
          <div role="search">
            <label class="vs-fld vs-srch">Zoeken in het verslag
              <input id="vq" type="search" autocomplete="off" placeholder="bijv. annealing" data-invoer="vzoek" aria-describedby="vtel">
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 11l4 4" stroke="currentColor" stroke-width="1.6"/></svg>
            </label>
          </div>
          <p class="vs-hits" id="vtel" role="status">Treffers worden geteld en in de tekst gemarkeerd.</p>
          <details class="vs-inh"${matchMedia("(min-width: 1040px)").matches ? " open" : ""}>
            <summary><span class="vs-inh-k">${CHEV}Inhoud</span><span class="vs-mute">${aantalLessen ? `${aantalLessen} lessen` : `${lessen.length} hoofdstukken`}</span></summary>
            <nav aria-label="Inhoud van het verslag"><ul class="vs-tl">${inhoud}</ul></nav>
          </details>
        </aside>
        <article class="vs-paper" aria-label="${esc(kop)}">
          ${titel || bijgewerkt ? `<div class="vs-runhead">${titel ? `<span><b>${esc(titel)}</b></span>` : ""}${bijgewerkt ? `<span>Laatst bijgewerkt: ${esc(bijgewerkt)}</span>` : ""}</div>` : ""}
          <div class="vs-txt" id="vtekst">${doc.html}</div>
        </article>
      </div>`;
    const tekst = $("#vtekst", main), q = $("#vq", main), tel = $("#vtel", main);
    const telStandaard = tel.textContent;

    // Per les een balk met het aantal vragen en knoppen naar flashcards en oefentoets (als de les
    // in de moduledata voorkomt). Dit scherm wacht niet op de moduledata: daarop wachten.
    const moduleData = async () => {
      for (let i = 0; i < 200 && !app.laden && !signal.aborted; i++) await new Promise(r => setTimeout(r, 25));
      return app.laden;
    };
    moduleData().then(() => {
      if (signal.aborted) return;
      const namen = new Map((app.data?.lessen || []).map(l => [slug(`Les ${l.nr} – ${l.titel}`), l]));
      const perLes = new Map();
      for (const b of app.data?.begrippen || []) perLes.set(b.les, (perLes.get(b.les) || 0) + 1);
      for (const h of tekst.querySelectorAll("h2")) {
        const l = namen.get(h.id);
        if (!l) continue;
        const les = `Les ${l.nr} – ${l.titel}`, n = perLes.get(les) || 0;
        h.insertAdjacentHTML("afterend", `<div class="vs-lbar verslag-les-knoppen">
          <p>Oefen met deze les: <b>${n}</b> ${n === 1 ? "vraag" : "vragen"}</p>
          <div class="vs-acts">
            <a class="vs-btn vs-btn-s" href="${link("flashcards", { les, modus: "les" })}">Flashcards van les ${l.nr}</a>
            <a class="vs-btn vs-btn-s" href="${link("toets", { les })}">Oefentoets over les ${l.nr}</a>
            <a class="vs-btn vs-btn-s vs-btn-q" href="${link("begrippen", { les })}">Kaarten</a>
          </div></div>`);
      }
    }).catch(() => {});

    // Inhoud volgt mee met wat je leest: de paragraaf wordt gemarkeerd en haar les klapt open.
    const markeerInhoud = id => {
      const a = main.querySelector(`.vs-tl a[data-k="${CSS.escape(id)}"]`);
      if (!a) return;
      main.querySelectorAll(".vs-tl a[aria-current]").forEach(x => x.removeAttribute("aria-current"));
      a.setAttribute("aria-current", "location");
      const les = a.closest(".vs-les");
      if (les && !les.open) {
        main.querySelectorAll(".vs-les[open]").forEach(d => { if (d !== les) d.open = false; });
        les.open = true;
      }
    };
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) markeerInhoud(e.target.id);
    }, { rootMargin: "-15% 0px -75% 0px" });
    tekst.querySelectorAll("h2,h3").forEach(h => io.observe(h));
    signal.addEventListener("abort", () => io.disconnect());

    const ga = id => {
      const el = id && document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ block: "start" });
      el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true });
      markeerInhoud(id);
    };
    const zoek = woord => {
      tekst.querySelectorAll("mark").forEach(mk => mk.replaceWith(mk.textContent));
      tekst.normalize();
      const w = woord.trim();
      if (w.length < 2) { tel.textContent = telStandaard; return; }
      markeer(tekst, w);
      const n = tekst.querySelectorAll("mark").length;
      tel.innerHTML = n ? `<b>${n}</b> keer gevonden` : "Niet gevonden";
      if (n) { tekst.querySelector("mark").scrollIntoView({ block: "center" }); say(`${n} keer gevonden`); }
    };
    let wacht = null;
    acties(main, {
      vzoek: el => { clearTimeout(wacht); wacht = setTimeout(() => { zoek(el.value); zetParams({ q: el.value || "" }); }, 250); }
    }, signal);
    main.addEventListener("click", e => {
      const a = e.target.closest(".vs-tl a[data-k]");
      if (!a) return;
      e.preventDefault(); zetParams({ k: a.dataset.k }); ga(a.dataset.k);
      if (matchMedia("(max-width: 1039px)").matches) a.closest(".vs-inh").open = false;
    }, { signal });

    const toepassen = p => { if (p.q) { q.value = p.q; zoek(p.q); } else if (p.k) requestAnimationFrame(() => ga(p.k)); };
    zetUpdate(p => { if (p.k) ga(p.k); if ((p.q || "") !== q.value) { q.value = p.q || ""; zoek(q.value); } });
    toepassen(params);
  }
});

export default lezer({ route: "verslag", kop: "Verslag", pad: m => m.verslag });
// Overgangstab: de opdrachten staan nu in het eigen kopje Bio-informatica links. Deze melding wijst daarheen.
export const bioinformatica = lezer({
  route: "bioinformatica", kop: "Bioinformatica", pad: m => m.verslag?.replace(/\.md$/, ".bioinformatica.md"),
  melding: () => `<div class="vs-verhuisd" role="note">
    <p><b>Verplaatst naar een eigen deel.</b> Bioinformatica heeft nu een eigen kopje links: <b>Bio-informatica</b>.
    Daar staan de nieuwste opdrachten (ook die van les 12 op Brightspace), de agenda, de lesstof en de oefeningen.
    Deze pagina blijft voorlopig staan, maar wordt niet meer als eerste bijgewerkt.</p>
    <p><a href="${esc(link("bio/opdrachten"))}">Naar Bio-informatica › Opdrachten</a></p>
  </div>`,
});
