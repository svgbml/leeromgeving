// Vandaag: de werklijst van de gekozen module, met een wachtrij per les (ontwerp R5-01
// "Werkbank met wachtrij"). Een student leert voor één module tegelijk; wisselen gaat via de
// modulekeuze in de zijbalk. Andere modules komen hier alleen terug als melding wanneer daar
// herhalingen klaarstaan.
import { esc, cijferTekst } from "../domain/text.js";
import { moduleSummary } from "../domain/stats.js";
import { localDay, isDue, isKnown, isLeech } from "../domain/srs.js";
import { toetsbaar } from "../domain/quiz.js";
import { plan, prognose, reeks, langsteReeks, heatmap, week, dagenTot } from "../domain/planner.js";
import { openWerk, ppoOpen } from "../domain/samenhang.js";
import { eerstvolgende, termijnTekst, samenvatting as deadlineRegel } from "../domain/deadlines.js";
import { pijlersVan, alleOpdrachten, bewijsPerPijler } from "../domain/ppo.js";
import { app, prog, bewaar, instellingen, dagboek, toetsdata, zetToetsdatum, samenvattingKaarten, kiesModule,
  laadAlleVleugelData, laadPPO, laadDeadlines, labVinkjes, opdrachtStatussen, ppoBewijs } from "../core/store.js";
import { $, acties, toast } from "../core/dom.js";
import { ga, link } from "../core/router.js";
import { heatmapSvg } from "../ui/grafiek.js";

const code = m => `J${m.jaar}P${m.periode_nr}`;
const meer = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;
const basis = k => k.split("~")[0];

const IC = {
  herhaal: `<path d="M11 4A5 5 0 1 0 12 8M11 1v3H8" fill="none" stroke="currentColor" stroke-width="1.5"></path>`,
  nieuw: `<path d="M7 2v10M2 7h10" fill="none" stroke="currentColor" stroke-width="1.5"></path>`,
  toets: `<path d="M3 1h8v12H3zM5 5h4M5 8h4" fill="none" stroke="currentColor" stroke-width="1.5"></path>`,
  lab: `<path d="M5 1h4M6 1v4l-3 7h8L8 5V1" fill="none" stroke="currentColor" stroke-width="1.5"></path>`,
  project: `<rect x="2" y="3" width="10" height="8" fill="none" stroke="currentColor" stroke-width="1.5"></rect><path d="M2 6h10" stroke="currentColor" stroke-width="1.5"></path>`
};
const ic = n => `<span class="td-ic" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 14 14">${IC[n]}</svg></span>`;
const pijl = `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"></path></svg>`;

export default {
  async mount({ main, signal }) {
    const m = app.mod;
    const inst = instellingen(), boek = dagboek(), vandaag = boek[localDay()] || { n: 0 };
    const datum = new Date().toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
    const wk = week(boek), rk = reeks(boek);
    const td = toetsdata(), datumT = td[m.id] || "";
    const alleCards = app.modules.flatMap(x => Object.values(prog(x.id).cards));
    const prog7 = prognose(alleCards, 7), max7 = Math.max(1, ...prog7.map(d => d.n));

    main.innerHTML = `
      <div class="td-head">
        <div>
          <h1 style="view-transition-name:titel"><span class="visually-hidden">Vandaag: </span>Werklijst <span style="view-transition-name:mod-${esc(m.id)}">${esc(m.titel)}</span></h1>
          <p class="td-mute td-sub" id="td-sub">${esc(datum[0].toUpperCase() + datum.slice(1))}.</p>
        </div>
        <div class="td-knoppen" id="td-kopknoppen"><a class="td-btn td-btn-p" href="#/flashcards">Flashcards</a><a class="td-btn" href="#/toets">Oefentoets maken</a></div>
      </div>

      <div id="td-andere"></div>

      <section class="td-box" aria-labelledby="td-wl">
        <div class="td-box-h"><h2 id="td-wl">Werklijst vandaag</h2><span class="td-mute td-klein">Module <span class="td-id">${esc(code(m))}</span>, in volgorde van uitvoeren</span></div>
        <div class="td-tw"><table class="td-tabel td-werk">
          <thead><tr><th scope="col">Stap</th><th scope="col">Taak</th><th scope="col">Inhoud</th><th scope="col" class="td-n">Aantal</th><th scope="col">Status</th><th scope="col">Actie</th></tr></thead>
          <tbody id="td-stappen"><tr><td colspan="6" class="td-mute" role="status">Kaarten laden…</td></tr></tbody>
        </table></div>
      </section>

      <div class="td-grid2">
        <div>
          <section class="td-box" aria-labelledby="td-det" id="td-dossier">
            <div class="td-box-h"><h2 id="td-det">Dossier <span class="td-id">${esc(code(m))}</span> ${esc(m.titel)}</h2><span class="td-pill td-b">actieve module</span></div>
            <div class="td-dl" id="td-dl"><div><span>Kaarten</span><b>…</b></div></div>
            <div class="td-datum">
              <label class="td-fld">Datum van de toets<input type="date" value="${esc(datumT)}" data-wijzig="datum" data-id="${esc(m.id)}"></label>
              <p class="td-mute td-klein" id="td-plan"></p>
            </div>
            <div id="td-flag"></div>
          </section>

          <section class="td-box" id="dash-vleugels" aria-labelledby="td-tk">
            <div class="td-box-h"><h2 id="td-tk">Buiten de theorie</h2></div>
            <p class="td-pad" role="status">Lab, project en PPO laden…</p>
          </section>
        </div>

        <div>
          <section class="td-box" aria-labelledby="td-qc">
            <div class="td-box-h"><h2 id="td-qc">Afgelopen 7 dagen</h2></div>
            <table class="td-tabel td-kv"><tbody>
              <tr><td>Herhalingen</td><td class="td-n">${wk.n}</td></tr>
              <tr><td>Nieuwe kaarten</td><td class="td-n">${wk.nieuw}</td></tr>
              <tr><td>Dagen gestudeerd</td><td class="td-n">${wk.dagen}/7</td></tr>
              ${wk.m ? `<tr><td>Toetsen gemiddeld</td><td class="td-n">${Math.round(wk.p / wk.m * 100)}%</td></tr>` : ""}
              <tr><td>Dagdoel vandaag${vandaag.n >= inst.doel ? " (gehaald)" : ""}</td><td class="td-n">${vandaag.n}/${inst.doel}</td></tr>
              <tr><td>Reeks${rk ? "" : " (begin vandaag)"}</td><td class="td-n">${rk} ${rk === 1 ? "dag" : "dagen"} · langste ${langsteReeks(boek)}</td></tr>
            </tbody></table>
            <p class="td-pad td-mute td-klein" id="week-zwak" hidden></p>
          </section>
          <section class="td-box" aria-labelledby="td-fc">
            <div class="td-box-h"><h2 id="td-fc">Wachtrij komende 7 dagen</h2><span class="td-mute td-klein">alle modules</span></div>
            <table class="td-tabel td-kv td-prog"><tbody>
              ${prog7.map((d, i) => `<tr><td>${i === 0 ? "vandaag" : esc(new Date(d.dag + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "short", day: "numeric" }))}</td><td class="td-n">${d.n}</td><td class="td-hbc"><span class="td-hb" style="width:${Math.round(d.n / max7 * 100)}%"></span></td></tr>`).join("")}
            </tbody></table>
          </section>
          <section class="td-box" aria-labelledby="td-sd">
            <div class="td-box-h"><h2 id="td-sd">Studiedagen</h2><span class="td-mute td-klein">20 weken</span></div>
            <div class="td-pad td-heat">${heatmapSvg(heatmap(boek, 20))}
              <p class="td-mute td-klein td-heat-leg heat-leg">minder <span class="heat-0"></span><span class="heat-1"></span><span class="heat-2"></span><span class="heat-3"></span><span class="heat-4"></span> meer</p></div>
          </section>
        </div>
      </div>`;

    let lab = null; // stappen voor lab en project, zodra die geladen zijn
    let stappenBasis = null;
    let plaatjes = 0; // hoeveel plaatjeskaarten er klaarstaan

    // De gekozen module: samenvatting, wachtrij per les en dossier.
    samenvattingKaarten(m).then(kaarten => {
      if (signal.aborted) return;
      const p = prog(m.id), s = moduleSummary(kaarten, p);
      const begonnen = s.gezien > 0;
      const pl = plan({ ongezien: s.ongezien, toetsdatum: datumT });
      const limiet = p.limiet ?? 15;
      const pct = s.totaal ? Math.round(s.beheerst / s.totaal * 100) : 0;
      const werk = s.due + s.nieuw;

      // Kop
      let zin = pl && !pl.voorbij ? `Toets over ${meer(pl.dagen, "dag", "dagen")}` : "";
      if (s.laatsteToets) zin = zin ? `${zin}, laatste cijfer ${cijferTekst(s.laatsteToets.cijfer)}` : `Laatste cijfer ${cijferTekst(s.laatsteToets.cijfer)}`;
      $("#td-sub", main).textContent = `${datum[0].toUpperCase() + datum.slice(1)}.${pl?.voorbij ? " Toets geweest." : ""}${zin ? ` ${zin}.` : ""}`;
      $("#td-kopknoppen", main).innerHTML = `<a class="td-btn td-btn-p" href="#/flashcards">${!begonnen ? "Beginnen" : s.due ? `Herhalen (${s.due})` : werk ? `Nieuwe kaarten leren (${s.nieuw})` : "Flashcards"}</a><a class="td-btn" href="#/toets">Oefentoets maken</a>`;

      // Wachtrij per les
      const kaartLijst = kaarten.filter(toetsbaar);
      const perLes = new Map();
      const now = Date.now();
      for (const b of kaartLijst) {
        if (!b.les) continue;
        const r = perLes.get(b.les) || perLes.set(b.les, { les: b.les, n: 0, due: 0, moeilijk: 0, nieuw: 0, beheerst: 0 }).get(b.les);
        r.n++;
        const c = p.cards[b.id];
        if (!c) { r.nieuw++; continue; }
        if (isLeech(c)) r.moeilijk++;
        if (isKnown(c)) r.beheerst++;
      }
      const lesVan = new Map(kaartLijst.map(b => [b.id, b.les]));
      for (const [k, c] of Object.entries(p.cards)) { const l = lesVan.get(basis(k)); if (l && isDue(c, now)) perLes.get(l).due++; }
      const lessen = [...perLes.values()];

      const pill = (k, t) => `<span class="td-pill td-${k}">${t}</span>`;
      const lesRij = r => {
        const nr = (r.les.match(/^Les\s*(\d+)/) || [])[1];
        const kort = nr ? `Les ${nr}` : r.les;
        const later = r.nieuw === r.n;
        const pills = later ? pill("x", "nog niet begonnen") : [
          r.due ? pill("a", `${r.due} herhalen`) : "",
          r.moeilijk ? pill("r", `${r.moeilijk} moeilijk`) : "",
          r.nieuw ? pill("b", `${r.nieuw} nieuw`) : "",
          !r.due && !r.moeilijk && !r.nieuw ? pill("g", "bijgewerkt") : ""
        ].join(" ");
        const w = x => `${Math.round(x / r.n * 1000) / 10}%`;
        const rest = r.n - r.beheerst - r.nieuw;
        const actie = r.due ? `<a class="td-btn td-btn-s" href="${link("flashcards", { les: r.les })}">${esc(kort)} herhalen</a>`
          : r.nieuw ? `<a class="td-btn td-btn-s" href="${link("flashcards", { les: r.les, modus: "les" })}">${esc(kort)} starten</a>`
          : `<a class="td-btn td-btn-s" href="${link("toets", { les: r.les })}">${esc(kort)} toetsen</a>`;
        return `<tr${later ? ` class="td-later"` : ""}>
          <td><span class="td-les">${esc(r.les.replace(" – ", " "))}</span> <span class="td-id">· ${r.n} kaarten</span></td>
          <td>${pills}</td>
          <td><div class="td-mix" role="img" aria-label="${r.beheerst} beheerst, ${rest} bezig, ${r.nieuw} nieuw van ${r.n}"><span class="td-k-k" style="width:${w(r.beheerst)}"></span><span class="td-k-b" style="width:${w(rest)}"></span><span class="td-k-n" style="width:${w(r.nieuw)}"></span></div></td>
          <td>${actie}</td></tr>`;
      };

      stappenBasis = [
        { ic: "herhaal", taak: "Herhalen", go: true,
          inhoud: s.due ? `Kaarten die vandaag terugkomen${s.moeilijk ? `, waarvan ${s.moeilijk} moeilijk` : ""}` : "Er komen vandaag geen kaarten terug",
          n: s.due, status: s.due ? pill("a", "Klaar om te starten") : pill("g", "Bijgewerkt"),
          actie: s.due ? `<a class="td-btn td-btn-s td-btn-p" href="#/flashcards">Herhalen (${s.due})</a>` : "",
          sub: lessen.length ? `<div class="td-subwrap">
            <div class="td-subhead">
              <h3>Wachtrij per les <span class="td-mute td-dun">${meer(s.totaal, "kaart", "kaarten")} in ${meer(lessen.length, "les", "lessen")}</span></h3>
              <div class="td-leg"><span><i class="td-k-k" aria-hidden="true"></i>beheerst</span><span><i class="td-k-b" aria-hidden="true"></i>bezig</span><span><i class="td-k-n" aria-hidden="true"></i>nieuw</span></div>
            </div>
            <table class="td-tabel td-q"><thead><tr><th scope="col">Les</th><th scope="col">Status in wachtrij</th><th scope="col">Verdeling</th><th scope="col">Actie</th></tr></thead>
            <tbody>${lessen.map(lesRij).join("")}</tbody></table>
          </div>` : "" },
        { ic: "nieuw", taak: "Nieuwe kaarten",
          inhoud: `Daglimiet ${limiet}${pl && !pl.voorbij && s.ongezien ? `; nodig voor de toets: ${pl.perDag} per dag` : ""}${s.ongezien ? ` · ${s.ongezien} nog niet gezien` : ""}`,
          n: s.nieuw,
          status: !s.ongezien ? pill("g", "Alles gezien") : pl && !pl.voorbij && pl.perDag > limiet ? pill("r", "Achter op schema") : s.nieuw ? pill("b", "Klaar om te starten") : pill("x", "Daglimiet bereikt"),
          actie: s.nieuw ? `<a class="td-btn td-btn-s" href="#/flashcards">Nieuwe kaarten leren</a>` : "" },
        { ic: "toets", taak: "Oefentoets",
          inhoud: [s.laatsteToets ? `Laatste toets ${cijferTekst(s.laatsteToets.cijfer)}` : "Nog geen oefentoets gemaakt", s.zwakste ? `zwakste onderdeel ${esc(s.zwakste.groep)} ${s.zwakste.pct}%` : ""].filter(Boolean).join("; "),
          n: "", status: pill("b", "Aanbevolen"), actie: `<a class="td-btn td-btn-s" href="#/toets">Oefentoets maken</a>` }
      ];
      tekenStappen();

      // Dossier
      $("#td-dl", main).innerHTML = `
        <div><span>Herhalen</span><b>${s.due}</b></div>
        <div><span>Nieuw</span><b>${s.nieuw}</b></div>
        <div><span>Moeilijk</span><b>${s.moeilijk}</b></div>
        <div><span>Beheerst</span><b>${s.beheerst}/${s.totaal}</b><div class="td-bar" role="progressbar" aria-label="Beheerst in ${esc(m.titel)}" aria-valuemin="0" aria-valuemax="${s.totaal}" aria-valuenow="${s.beheerst}"><span style="width:${pct}%"></span></div></div>
        <div><span>Laatste toets</span><b>${s.laatsteToets ? cijferTekst(s.laatsteToets.cijfer) : "–"}</b></div>
        <div><span>Toets</span><b>${datumT ? esc(new Date(datumT + "T12:00:00").toLocaleDateString("nl-NL", { weekday: "short", day: "2-digit", month: "2-digit" }).replace("/", "-")) : "geen datum"}</b></div>
        <div><span>Lessen</span><b>${lessen.length || "–"}</b></div>
        <div><span>Periode</span><b>J${m.jaar} P${m.periode_nr}</b></div>`;
      $("#td-plan", main).textContent = !datumT ? "Vul de toetsdatum in, dan rekent de app uit hoeveel nieuwe kaarten per dag nodig zijn."
        : pl.voorbij ? "De toets is geweest." : s.ongezien ? `Om alle ${s.ongezien} nieuwe kaarten twee dagen voor de toets gezien te hebben: ${pl.perDag} per dag (nu ${limiet}).` : "Je hebt alle kaarten al gezien.";
      if (pl && !pl.voorbij && s.ongezien && pl.perDag !== limiet) {
        $("#td-flag", main).innerHTML = `<div class="td-flag" role="note"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2l8 14H1z" fill="none" stroke="currentColor" stroke-width="1.6"></path><path d="M9 7v4M9 13v1" stroke="currentColor" stroke-width="1.6"></path></svg><div><b>${pl.perDag > limiet ? "Daglimiet te laag voor de toets." : "Daglimiet hoger dan nodig."}</b> Om alle nieuwe kaarten op tijd te zien heb je ${pl.perDag} per dag nodig; de daglimiet staat op ${limiet}.<div class="td-mt"><button type="button" class="td-btn td-btn-s" data-actie="plan" data-id="${esc(m.id)}" data-n="${pl.perDag}">Zet daglimiet op ${pl.perDag}</button></div></div></div>`;
      }
      if (s.zwakste) { const z = $("#week-zwak", main); z.hidden = false; z.textContent = `Zwakste onderdeel: ${s.zwakste.groep} (${s.zwakste.pct}%).`; }
    }).catch(() => {
      const el = $("#td-stappen", main);
      if (el) el.innerHTML = `<tr><td colspan="6" role="alert">Kon de kaarten van deze module niet laden.</td></tr>`;
    });

    // Andere modules: alleen een melding als daar herhalingen klaarstaan.
    Promise.all(app.modules.filter(x => x.id !== m.id).map(x => samenvattingKaarten(x)
      .then(k => ({ mod: x, due: moduleSummary(k, prog(x.id)).due })).catch(() => ({ mod: x, due: 0 }))))
      .then(rijen => {
        if (signal.aborted) return;
        const met = rijen.filter(r => r.due);
        const n = met.reduce((t, r) => t + r.due, 0);
        if (!n) return;
        $("#td-andere", main).innerHTML = `<div class="td-note" role="note"><span><b>${meer(n, "kaart", "kaarten")} van ${met.length === 1 ? "een andere module" : "andere modules"} ${n === 1 ? "staat" : "staan"} klaar</b> <span class="td-mute">(${met.map(r => esc(r.mod.titel)).join(", ")})</span></span><button type="button" class="td-btn td-btn-s" data-actie="alle">Herhaal alles</button></div>`;
      });

    function tekenStappen() {
      const el = $("#td-stappen", main);
      if (!el || signal.aborted || !stappenBasis) return;
      const stappen = [...stappenBasis, ...(lab || [])];
      if (plaatjes) {
        const n = stappen[0].n + plaatjes, naar = link("flashcards", { soort: "beide" });
        stappen[0] = { ...stappen[0], n, inhoud: stappen[0].n ? `${stappen[0].inhoud}, en ${meer(plaatjes, "naam", "namen")} in plaatjes` : `${meer(plaatjes, "naam", "namen")} in plaatjes ${plaatjes === 1 ? "komt" : "komen"} vandaag terug`,
          status: `<span class="td-pill td-a">Klaar om te starten</span>`, actie: `<a class="td-btn td-btn-s td-btn-p" href="${naar}">Herhalen (${n})</a>` };
        const kop = $("#td-kopknoppen a", main); kop.href = naar; kop.textContent = `Herhalen (${n})`;
      }
      el.innerHTML = stappen.map((st, i) => `
        <tr class="${st.go ? "td-go" : ""}">
          <td class="td-id">${st.sub ? `<button class="td-btn td-btn-q td-stap" type="button" data-actie="klap" aria-expanded="true" aria-controls="td-sub-${i}">${pijl}<span class="visually-hidden">Wachtrij per les inklappen, stap </span>${i + 1}</button>` : `<span class="td-stapnr">${i + 1}</span>`}</td>
          <td>${ic(st.ic)}<b>${st.taak}</b></td>
          <td class="td-w">${st.inhoud}</td>
          <td class="td-n">${st.n}</td>
          <td>${st.status}</td>
          <td>${st.actie}</td>
        </tr>
        ${st.sub ? `<tr class="td-subrij" id="td-sub-${i}"><td colspan="6">${st.sub}</td></tr>` : ""}`).join("");
    }

    // Plaatjeskaarten tellen mee bij Herhalen, tenzij je alleen tekst oefent. Pas laden als er zulke kaarten
    // zijn, want het eerste scherm moet klein blijven.
    if (inst.kaartsoort !== "tekst" && Object.keys(prog(m.id).cards).some(k => k.startsWith("plaat:"))) import("../core/plaatjes.js").then(x => x.aantalKlaar(m.id)).then(n => {
      plaatjes = n; tekenStappen();
    }).catch(e => console.error(e));

    // Lab, project en PPO (B5, 5.1). Dit laadt los; de werklijst wacht er niet op.
    vleugelsKaart(main, signal, w => {
      const uit = [];
      if (w?.labOpen) uit.push({ ic: "lab", taak: "Labsessie uitwerken", inhoud: w.deadline ? `Eerstvolgende deadline: ${esc(w.deadline)}` : `${meer(w.labSessies, "labsessie", "labsessies")} in deze module`,
        n: w.labOpen, status: `<span class="td-pill td-a">${w.labOpen} open</span>`,
        actie: `<button type="button" class="td-btn td-btn-s" data-actie="open" data-id="${esc(w.modId)}" data-naar="lab/voorbereiding">Labsessie openen</button>` });
      if (w?.projectOpen) uit.push({ ic: "project", taak: "Projectopdrachten", inhoud: `${w.projectOpen} van ${w.projectTotaal} opdrachten open`,
        n: w.projectOpen, status: `<span class="td-pill td-a">${w.projectOpen} open</span>`,
        actie: `<button type="button" class="td-btn td-btn-s" data-actie="open" data-id="${esc(w.modId)}" data-naar="project/opdrachten">Opdrachten openen</button>` });
      lab = uit; tekenStappen();
    }).catch(() => {
      const el = $("#dash-vleugels", main);
      if (el) el.innerHTML = `<div class="td-box-h"><h2 id="td-tk">Buiten de theorie</h2></div>
        <p class="td-pad" role="alert">Lab, project en PPO konden niet geladen worden.</p>`;
    });

    acties(main, {
      open: async el => { await kiesModule(el.dataset.id); document.getElementById("module").value = el.dataset.id; ga(el.dataset.naar); },
      alle: () => { app.flash = null; ga("flashcards", { modus: "alle" }); },
      // Een datumveld meldt elke tussenstand die een geldige datum vormt: typ je 10-02-2026, dan
      // is 10-02-0002 onderweg ook even "af". Opnieuw tekenen haalt het veld dan onder je vingers
      // vandaan. Dus: wel meteen bewaren, pas opnieuw tekenen als je het veld verlaat.
      datum: el => {
        zetToetsdatum(el.dataset.id, el.value);
        const af = () => { toast(el.value ? "Toetsdatum opgeslagen" : "Toetsdatum verwijderd"); ga("vandaag"); };
        if (document.activeElement !== el) return af();
        if (el.dataset.wacht) return;
        el.dataset.wacht = "1";
        el.addEventListener("blur", af, { once: true });
      },
      plan: el => { const p = prog(el.dataset.id); p.limiet = +el.dataset.n; bewaar(el.dataset.id); if (el.dataset.id === app.mod.id) app.flash = null; toast(`Daglimiet op ${el.dataset.n} gezet`); ga("vandaag"); },
      klap: el => {
        const open = el.getAttribute("aria-expanded") !== "true";
        el.setAttribute("aria-expanded", String(open));
        $(".visually-hidden", el).textContent = `Wachtrij per les ${open ? "inklappen" : "uitklappen"}, stap `;
        const rij = document.getElementById(el.getAttribute("aria-controls"));
        if (rij) rij.hidden = !open;
      }
    }, signal);
  }
};

export const dagenTotToets = id => dagenTot(toetsdata()[id]);

// Wat er in lab, project en PPO open staat voor de gekozen module (B5, 5.1), als takenlijst per
// vleugel. `opActief` krijgt dezelfde stand voor de werklijst bovenaan.
async function vleugelsKaart(main, signal, opActief) {
  const m = app.mod;
  const [lab, project, ppo, deadlines] = await Promise.all([
    laadAlleVleugelData("lab"), laadAlleVleugelData("project"),
    laadPPO().catch(() => null),
    // De deadlinetabel bestaat lang niet voor elke module; zonder tabel geen datum.
    laadDeadlines(m).catch(() => null)
  ]);
  if (signal.aborted) return;
  const el = $("#dash-vleugels", main);
  if (!el) return;

  const vinkjes = labVinkjes(), status = opdrachtStatussen();
  const w = openWerk({ modId: m.id, titel: m.titel, lab: lab[m.id], project: project[m.id], vinkjes, status });
  // PPO is modulevrij: bewijs kan uit de projecten van elke module komen.
  const pijlers = ppo
    ? ppoOpen(bewijsPerPijler(pijlersVan(ppo), ppoBewijs(), alleOpdrachten(project, status, app.modules)))
    : { leeg: [], totaal: 0 };
  // Alleen een echte datum telt; een week of les omrekenen zou een deadline verzinnen.
  const a = deadlines ? eerstvolgende(deadlines) : null;
  // De deadlinetabel zegt niet welke deadline bij een labsessie hoort, dus die koppelen we niet.
  const deadline = "";
  opActief({ ...w, deadline });

  const pill = (k, t) => `<span class="td-pill td-${k}">${t}</span>`;
  const rijen = [];
  if (w.labSessies) rijen.push(`<tr><td>Lab</td><td><button type="button" class="td-link" data-actie="open" data-id="${esc(m.id)}" data-naar="lab/voorbereiding">${meer(w.labSessies, "labsessie", "labsessies")}</button></td>

    <td>${w.labOpen ? pill("a", `${meer(w.labOpen, "labsessie", "labsessies")} nog uit te werken`) : pill("g", "alles uitgewerkt")}</td></tr>`);
  if (w.projectTotaal) rijen.push(`<tr><td>Project</td><td><button type="button" class="td-link" data-actie="open" data-id="${esc(m.id)}" data-naar="project/opdrachten">Projectopdrachten</button></td>
    <td>${w.projectOpen ? pill("a", `${w.projectOpen} van ${w.projectTotaal} opdrachten open`) : pill("g", "alles gedaan")}</td></tr>`);
  if (pijlers.totaal) rijen.push(...(pijlers.leeg.length
    ? pijlers.leeg.map(naam => `<tr><td>PPO</td><td><a href="${esc(link("ppo/bewijs"))}">Pijler ${esc(naam)}</a></td><td>${pill("r", "geen bewijs")}</td></tr>`)
    : [`<tr><td>PPO</td><td><a href="${esc(link("ppo/bewijs"))}">Bewijsstukken</a></td><td>${pill("g", "elke pijler heeft bewijs")}</td></tr>`]));

  el.innerHTML = `
    <div class="td-box-h"><h2 id="td-tk">Buiten de theorie</h2><span class="td-mute td-klein">${esc(m.titel)}</span></div>
    ${a ? `<p class="td-pad td-lijn"><b>Eerstvolgende deadline:</b> ${esc(deadlineRegel(a))} — ${esc(termijnTekst(a))}</p>` : ""}
    ${!w.labSessies && !w.projectTotaal ? `<p class="td-pad td-lijn">Van deze module staan er geen labsessies of projectopdrachten
      in de data, dus hier is nog niets te zien.</p>` : ""}
    ${rijen.length ? `<div class="td-tw"><table class="td-tabel td-vleugel">
      <thead><tr><th scope="col">Vleugel</th><th scope="col">Taak</th><th scope="col">Status</th></tr></thead>
      <tbody>${rijen.join("")}</tbody></table></div>` : ""}
    <p class="td-pad td-mute td-klein">Dit staat op volgorde van je opleiding, niet op datum: alleen
      waar de deadlinetabel van een module is overgenomen zijn er datums. Brightspace blijft de
      plek waar de deadline klopt.</p>`;
}
