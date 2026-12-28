// Voortgang van de gekozen module, als voortgangsrapport (ontwerp VG-01): kerncijfers bovenaan,
// per vleugel, per les gegroepeerd op toetsonderdeel, per vraagtype, cijfers, moeilijke kaarten,
// foutenboek, mijn antwoorden en opslag.
import { esc, rich, plain, cijfer, cijferTekst } from "../domain/text.js";
import { isKnown, isLeech, localDay } from "../domain/srs.js";
import { TYPEN, TYPENAAM } from "../domain/quiz.js";
import { bankVoorraad, bankVragen } from "../domain/examentoets.js";
import { leesExport } from "../domain/progress.js";
import { labStand, projectStand, moduleStand } from "../domain/samenhang.js";
import { app, prog, bewaar, vervangProg, wisProg, flush, bewaarToets,
  laadVleugelData, labVinkjes, opdrachtStatus, laadToetsbank } from "../core/store.js";
import { $, acties, say, download } from "../core/dom.js";
import { link } from "../core/router.js";
import { laadExtra } from "../ui/kaart-extra.js";

const CHEV = `<svg class="vg-chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const datum = d => new Date(d).toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "long" });
const datumKort = d => new Date(d).toLocaleDateString("nl-NL", { weekday: "short", day: "numeric", month: "short" }).replace(".", "");
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const niveau = p => p < 40 ? "lo" : p < 75 ? "md" : "hi";
const balk = (p, label = "") => `<div class="vg-bar vg-${niveau(p)}"${label ? ` role="img" aria-label="${esc(label)}"` : ` aria-hidden="true"`}><span style="width:${Math.min(100, Math.max(0, p))}%"></span></div>`;
// Voortgangsbalk met waarden, voor de vleugels (de test telt de som van de maxima na).
const pbalk = (gedaan, totaal, label) => `<div class="vg-bar vg-${niveau(pct(gedaan, totaal))}" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${totaal}" aria-valuenow="${gedaan}"><span style="width:${pct(gedaan, totaal)}%"></span></div>`;
// Cel met aantal, balk en percentage; null = nog geen gegevens.
const pcCel = (c, p, leeg = "–") => p === null
  ? `<td class="vg-pc"><span class="vg-mute">${leeg}</span></td>`
  : `<td class="vg-pc"><div class="vg-pcw">${c === null ? "" : `<span class="vg-c">${c}</span>`}${balk(p)}<span class="vg-v">${p}%</span></div></td>`;
const lesNr = t => /^Les\s+(\d+)\s*[–-]\s*(.+)$/.exec(t || "");

export default {
  async mount({ main, signal }) {
    await laadExtra();
    // De oefentoets put uit de toetsbank; de voorraad per vraagtype en de toetsresultaten per les komen daaruit.
    toetsbank = await laadToetsbank(app.mod);
    if (signal.aborted) return;
    const teken = () => {
      render(main);
      // Lab en project erbij (B5, 5.2). Los geladen, zodat de theoriekant niet wacht; render()
      // zet er een plek voor klaar.
      vleugelKaart(main, signal).catch(() => {
        const el = $("#vg-vleugels", main);
        if (el) el.innerHTML = `<div class="vg-tbar"><h3>Per vleugel</h3></div>
          <p class="vg-note" role="alert">Lab en project konden niet geladen worden.</p>`;
      });
    };
    teken();
    acties(main, {
      meerantw: el => { $("#antwlijst", main).innerHTML = antwTabel(antwoorden()); el.remove(); },
      wisantw: el => bevestig(el, () => { prog().antwoorden = {}; bewaar(); say("Bewaarde antwoorden gewist"); teken(); }),
      wisfouten: el => bevestig(el, () => { prog().fouten = {}; bewaar(); say("Foutenboek leeg"); teken(); }),
      exp: () => { flush(); download(`voortgang-${app.mod.id}-${localDay()}.json`, JSON.stringify({ module: app.mod.id, prog: prog() }, null, 1)); },
      reset: el => bevestig(el, () => { wisProg(app.mod.id); bewaarToets(app.mod.id, null); app.flash = null; app.quiz = null; say("Voortgang gewist"); teken(); }),
      imp: async (el, e) => {
        const file = e.target.files?.[0]; if (!file) return;
        let res;
        try { res = leesExport(JSON.parse(await file.text()), app.mod.id); } catch { res = { ok: false, fout: "Dit bestand is geen geldige JSON." }; }
        if (!res.ok) { $("#impmsg", main).textContent = `Importeren mislukt: ${res.fout}`; e.target.value = ""; return; }
        vervangProg(app.mod.id, res.prog); bewaarToets(app.mod.id, null); app.flash = null; app.quiz = null;
        teken(); $("#impmsg", main).textContent = "Voortgang geïmporteerd."; say("Voortgang geïmporteerd");
      }
    }, signal);
  }
};

// De stand van de drie vleugels van deze module naast elkaar, plus één getal over het geheel
// (B5, 5.2). Dat getal telt de onderdelen op en gemiddelt geen percentages: anders zou een
// module met 400 kaarten en 6 opdrachten voor de helft op die 6 opdrachten leunen.
async function vleugelKaart(main, signal) {
  const m = app.mod;
  const [lab, project] = await Promise.all([
    laadVleugelData(m, "lab"), laadVleugelData(m, "project")
  ]);
  if (signal.aborted) return;
  const el = $("#vg-vleugels", main);
  if (!el) return;

  const p = prog(), kaarten = app.gen.toetsbareKaarten;
  const theorie = {
    gedaan: kaarten.filter(b => isKnown(p.cards[b.id])).length,
    totaal: kaarten.length
  };
  theorie.pct = theorie.totaal ? Math.round(theorie.gedaan / theorie.totaal * 100) : null;

  const stand = moduleStand({
    theorie,
    lab: labStand(lab, labVinkjes()[m.id] || {}),
    project: projectStand(project, opdrachtStatus(m.id))
  });

  const RIJEN = [
    ["theorie", "Theorie", "kaarten beheerst", link("begrippen")],
    ["lab", "Lab", "sessies uitgewerkt", link("lab/analyse")],
    ["project", "Project", "opdrachten ingeleverd of beoordeeld", link("project/opdrachten")]
  ];
  const s = stand.samen;
  const overal = s.pct === null ? "" : `<b>${s.gedaan}</b> van <b>${s.totaal}</b> onderdelen klaar (<b>${s.pct}%</b>), over ${s.vleugels.length === 1 ? "één vleugel" : `${s.vleugels.length} vleugels`}.`;

  // Vierde kerncijfer in de strook bovenaan.
  const kc = $("#vg-kc-vleugel", main);
  if (kc) kc.innerHTML = s.pct === null ? `<p class="vg-lb">Per vleugel</p><span class="vg-big">–</span><p class="vg-sub">nog geen werk in de data</p>`
    : `<p class="vg-lb">Per vleugel</p><span class="vg-big">${s.gedaan} <small>van ${s.totaal}</small></span>
      ${balk(s.pct, `${s.gedaan} van ${s.totaal} onderdelen klaar, ${s.pct} procent`)}
      <p class="vg-sub">onderdelen klaar <span class="vg-mono">(${s.pct}%)</span></p>`;

  el.innerHTML = `<div class="vg-tbar"><h3 id="vg-vh">Per vleugel</h3>${overal ? `<span class="vg-mute vg-k86">${overal}</span>` : ""}</div>
    ${s.pct === null ? `<p class="vg-note">Deze module heeft nog geen werk waar een stand van te maken is.</p>` : `
    <ul class="vg-vl" aria-labelledby="vg-vh"><li class="vg-tot"><span class="vg-wn">Samen<span class="visually-hidden"> — </span></span>
        <span class="vg-tx"><b>${s.gedaan}</b> van <b>${s.totaal}</b> onderdelen klaar (<b>${s.pct}%</b>)</span>
        ${pbalk(s.gedaan, s.totaal, `Klaar in ${m.titel}, alle vleugels samen`)}<span></span></li>${RIJEN.map(([id, naam, wat, href]) => {
      const d = stand[id];
      if (!d || !d.totaal) {
        return `<li><span class="vg-wn">${naam}</span><span class="vg-tx vg-mute">niets in de data${
          id === "lab" ? " — de handleidingen van deze module zijn nog niet omgezet" : ""}</span></li>`;
      }
      return `<li><span class="vg-wn">${naam}<span class="visually-hidden"> — </span></span>
        <span class="vg-tx"><b>${d.gedaan}</b> van <b>${d.totaal}</b> ${wat} (<b>${d.pct}%</b>)${
          id === "lab" && d.sessies ? ` <span class="vg-mute">· ${d.sessies} ${d.sessies === 1 ? "sessie" : "sessies"}</span>` : ""}${
          id === "project" && d.herkansingen ? ` <span class="vg-mute">· ${d.herkansingen} herkansing${d.herkansingen === 1 ? "" : "en"} niet meegeteld</span>` : ""}</span>
        ${pbalk(d.gedaan, d.totaal, `${naam} in ${m.titel}`)}
        <a class="vg-btn vg-btn-q vg-btn-s vg-ln" href="${esc(href)}">Open ${naam.toLowerCase()}</a></li>`;
    }).join("")}</ul>
    <p class="vg-note">Het totaal telt onderdelen op, geen percentages: zo weegt elk stuk werk gelijk. Een vleugel zonder werk doet niet mee in plaats van als 0% te tellen.</p>`}`;
}

function bevestig(el, doe) {
  if (el.dataset.confirm) doe();
  else { el.dataset.confirm = "1"; el.textContent = "Klik nogmaals om te wissen"; el.focus(); }
}
const isVraag = () => app.data.kaarttype === "vraag";
const groep = b => (isVraag() && b.les) ? b.les : b.onderwerp;
function antwoorden() {
  return Object.entries(prog().antwoorden || {}).map(([id, lijst]) => ({ b: app.gen.byId(id), lijst }))
    .filter(x => x.b && x.lijst.length).sort((x, y) => new Date(y.lijst.at(-1).d) - new Date(x.lijst.at(-1).d));
}
const puntenPill = (p, m) => `<span class="vg-pill vg-${p >= m ? "g" : p > 0 ? "a" : "r"}">${p}/${m}</span>`;
const antwTabel = lijst => `<div class="tabelwrap vg-tw"><table class="vg-reg">
  <colgroup><col style="width:18%"><col style="width:10%"><col style="width:72%"></colgroup>
  <thead><tr><th scope="col">Datum</th><th scope="col">Punten</th><th scope="col">Jouw antwoord</th></tr></thead>
  ${lijst.map(x => `<tbody>
    <tr class="vg-gh"><th colspan="3" scope="colgroup"><div class="vg-ghin"><span>${rich(plain(x.b.begrip))}</span>${x.b.les ? `<span><span class="vg-tag">${esc(lesNr(x.b.les) ? `Les ${lesNr(x.b.les)[1]}` : x.b.les)}</span>${x.b.onderwerp ? ` <span class="vg-tag">${esc(x.b.onderwerp)}</span>` : ""}</span>` : ""}</div></th></tr>
    ${x.lijst.slice().reverse().map(p => `<tr><td>${datum(p.d)}</td><td>${puntenPill(p.p, p.max)}</td><td class="vg-yours tekst pre">${esc(p.t) || "<em>leeg gelaten</em>"}</td></tr>`).join("")}
    <tr class="vg-am-rij"><td colspan="3"><details class="vg-am"><summary>${CHEV}Antwoordmodel</summary><div class="vg-model tekst">${rich(x.b.uitleg)}</div></details></td></tr>
  </tbody>`).join("")}</table></div>`;

// Cijferlijn: punten met waarde en datum, stippellijn op de 5,5.
function cijferSvg(hist) {
  if (hist.length < 2) return "";
  const c = hist.map(h => cijfer(h.punten ?? h.ok, h.maxPunten ?? h.n));
  const x = i => 40 + i * 280 / (c.length - 1), y = v => 128 - (v - 1) / 9 * 104;
  const datums = c.length <= 6;
  return `<svg class="vg-spark" viewBox="0 0 360 152" role="img" aria-label="Cijfers van de laatste ${c.length} oefentoetsen: ${c.map(cijferTekst).join(", ")}. De stippellijn is de grens van 5,5.">
    <line x1="20" y1="${y(5.5).toFixed(1)}" x2="350" y2="${y(5.5).toFixed(1)}" class="vg-sp-norm"/>
    <text x="2" y="${(y(5.5) + 4).toFixed(1)}" class="vg-sp-normt">5,5</text>
    <polyline points="${c.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")}" class="vg-sp-lijn"/>
    ${c.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" class="${v >= 5.5 ? "vg-sp-goed" : "vg-sp-fout"}"/>
      <text x="${x(i).toFixed(1)}" y="${(y(v) - 10).toFixed(1)}" text-anchor="middle" class="vg-sp-w">${cijferTekst(v)}</text>
      ${datums || i === 0 || i === c.length - 1 ? `<text x="${x(i).toFixed(1)}" y="147" text-anchor="middle" class="vg-sp-d">${esc(datumKort(hist[i].date))}</text>` : ""}`).join("")}
  </svg>`;
}

let toetsbank = null;
function render(main) {
  const p = prog(), kaarten = app.gen.toetsbareKaarten;
  const bankVragenModule = bankVragen({ eigen: toetsbank }).map(x => x.v);
  const groepen = [...new Set(kaarten.map(groep))];
  const rows = groepen.map(t => {
    const items = kaarten.filter(b => groep(b) === t);
    const seen = items.filter(b => p.cards[b.id]).length, known = items.filter(b => isKnown(p.cards[b.id])).length;
    let ok = 0, no = 0, pp = 0, m = 0, gehad = 0;
    items.forEach(b => { const q = p.quiz[b.id]; if (q) { gehad++; ok += q.ok; no += q.no; pp += q.p || 0; m += q.m || 0; } });
    // Toetsvragen uit de toetsbank tellen mee bij hun les (of, zonder lesnummer in de rij, bij hun onderwerp).
    const l = lesNr(t);
    for (const v of bankVragenModule.filter(v => l ? Number(v.les_nr) === +l[1] : v.onderwerp === t)) {
      const q = p.quiz[v.id]; if (q) { gehad++; ok += q.ok; no += q.no; pp += q.p || 0; m += q.m || 0; }
    }
    const goed = m ? Math.round(pp / m * 100) : (ok + no ? Math.round(ok / (ok + no) * 100) : null);
    return { t, n: items.length, seen, known, gehad, ok, goed, toets: items[0]?.toets || "" };
  });
  const { voorraad } = bankVoorraad({ eigen: toetsbank }, {});
  const typeRows = TYPEN.filter(k => voorraad[k] || p.types[k]).map(k => {
    const t = p.types[k] || { n: 0, p: 0, m: 0 };
    return { k, naam: k === "casus" ? "Casusdeelvraag" : TYPENAAM[k], voorraad: voorraad[k], n: t.n, pct: t.m ? Math.round(t.p / t.m * 100) : null, p: t.p, m: t.m };
  });
  const tot = rows.reduce((a, r) => ({ n: a.n + r.n, known: a.known + r.known, seen: a.seen + r.seen, gehad: a.gehad + r.gehad }), { n: 0, known: 0, seen: 0, gehad: 0 });
  const ids = new Set(kaarten.map(b => b.id));
  const due = Object.entries(p.cards).filter(([k, c]) => ids.has(k.split("~")[0]) && c.due <= Date.now()).length;
  const hard = kaarten.filter(b => isLeech(p.cards[b.id])).sort((a, b) => (p.cards[b.id].lapses || 0) - (p.cards[a.id].lapses || 0));
  const hist = p.history.slice(-10).reverse();
  const laatste = p.history.at(-1);
  const antw = antwoorden(), fouten = [...new Set(Object.keys(p.fouten).map(id => id.split("~")[0]))].filter(id => ids.has(id));
  const sterren = Object.keys(p.sterren).filter(id => ids.has(id)).length, notities = Object.keys(p.notities).length;
  const kp = pct(tot.known, tot.n);
  const typeTot = typeRows.reduce((a, r) => ({ n: a.n + r.n, p: a.p + r.p, m: a.m + r.m }), { n: 0, p: 0, m: 0 });

  // Per les, gegroepeerd op toetsonderdeel (uit de moduledata); bij onderwerpen één groep.
  const lesInfo = new Map((app.data.lessen || []).map(l => [`Les ${l.nr} – ${l.titel}`, l]));
  const blokken = [];
  for (const r of rows) {
    const naam = isVraag() ? (lesInfo.get(r.t)?.toets || r.toets || "") : "";
    if (!blokken.length || blokken.at(-1).naam !== naam) blokken.push({ naam, rijen: [] });
    blokken.at(-1).rijen.push(r);
  }
  const lesCel = r => {
    const l = isVraag() && lesNr(r.t);
    return `<td class="vg-les"><a href="${link("begrippen", isVraag() ? { les: r.t } : { t: r.t })}">${l ? `<span class="vg-lnr">Les ${l[1]}</span>${esc(l[2])}` : esc(r.t)}</a></td>`;
  };
  const lesRij = r => `<tr${r.seen ? "" : ` class="vg-zero"`}>${lesCel(r)}<td class="vg-n">${r.n}</td><td class="vg-n">${r.seen}</td>${pcCel(r.known, pct(r.known, r.n))}<td class="vg-n">${r.gehad}</td>${pcCel(null, r.gehad ? r.goed : null, "nog niet getoetst")}</tr>`;
  const zonderKaarten = (app.data.lessen || []).filter(l => isVraag() && !rows.some(r => r.t === `Les ${l.nr} – ${l.titel}`));
  const groepKop = b => {
    const n = b.rijen.reduce((a, r) => a + r.n, 0), k = b.rijen.reduce((a, r) => a + r.known, 0), g = b.rijen.reduce((a, r) => a + r.gehad, 0);
    const nrs = b.rijen.map(r => lesNr(r.t)?.[1]).filter(Boolean);
    const bereik = nrs.length ? ` · les ${nrs[0]}${nrs.length > 1 ? `–${nrs.at(-1)}` : ""}` : "";
    return `<tr class="vg-gh"><th colspan="6" scope="colgroup"><div class="vg-ghin"><span>${esc(b.naam)}<span class="vg-mute">${bereik}</span></span><span class="vg-mute"><b>${k}</b> van <b>${n}</b> beheerst (${pct(k, n)}%)${g ? ` · <b>${g}</b> getoetst` : ""}</span></div></th></tr>`;
  };

  const foutPerLes = new Map();
  for (const id of fouten) { const b = app.gen.byId(id); const g = b ? groep(b) : "?"; foutPerLes.set(g, (foutPerLes.get(g) || 0) + 1); }

  main.innerHTML = `<div class="vg-pagina">
    <div class="vg-head"><div>
      <h1 style="view-transition-name:titel">Voortgang</h1>
      <p class="vg-mute vg-subk"><span style="view-transition-name:mod-${esc(app.mod.id)}">${esc(app.mod.titel)}</span> · “beheerst” = kaart komt pas over 7 dagen of later terug.</p>
    </div></div>

    <section class="vg-box vg-rep" aria-labelledby="vg-rh">
      <div class="vg-box-h"><h2 id="vg-rh">Voortgangsrapport</h2><span class="vg-mute vg-k84">${datum(new Date())}</span></div>
      <div class="vg-strip">
        <div class="vg-kc"><p class="vg-lb">Beheerst</p><span class="vg-big">${tot.known} <small>van ${tot.n}</small></span>
          ${balk(kp, `${tot.known} van ${tot.n} kaarten beheerst, ${kp} procent`)}<p class="vg-sub"><span class="vg-mono">${kp}%</span> van de kaarten</p></div>
        <div class="vg-kc"><p class="vg-lb">Klaar om te herhalen</p><span class="vg-big">${due}</span><p class="vg-sub">${due === 1 ? "kaart" : "kaarten"}</p></div>
        ${laatste ? (() => { const pp = laatste.punten ?? laatste.ok, mm = laatste.maxPunten ?? laatste.n, c = cijfer(pp, mm); return `<div class="vg-kc${c >= 5.5 ? " vg-ok" : " vg-laag"}"><p class="vg-lb">Laatste cijfer</p><span class="vg-big">${cijferTekst(c)}</span><p class="vg-sub"><span class="vg-mono">${pp}</span> van <span class="vg-mono">${mm}</span> punten · ${datum(laatste.date)}</p></div>`; })()
          : `<div class="vg-kc"><p class="vg-lb">Laatste cijfer</p><span class="vg-big">–</span><p class="vg-sub">nog geen toets gemaakt</p></div>`}
        <div class="vg-kc" id="vg-kc-vleugel"><p class="vg-lb">Per vleugel</p><span class="vg-big">…</span><p class="vg-sub">wordt geladen</p></div>
      </div>
      <div id="vg-vleugels"><div class="vg-tbar"><h3>Per vleugel</h3></div><p class="vg-note" role="status">Lab en project laden…</p></div>
      <div class="vg-krow">
        <p><b>${tot.known}</b> van <b>${tot.n}</b> kaarten beheerst · <b>${tot.seen}</b> gezien · <b>${due}</b> klaar om te herhalen · <b>${sterren}</b> gemarkeerd · <b>${notities}</b> notities</p>
        <div class="vg-bar vg-dubbel" role="img" aria-label="${tot.seen} kaarten gezien, waarvan ${tot.known} beheerst"><span class="vg-gezien" style="width:${pct(tot.seen, tot.n)}%"></span><span style="width:${kp}%"></span></div>
      </div>
    </section>

    <section class="vg-box" aria-labelledby="vg-ph">
      <div class="vg-box-h"><h2 id="vg-ph">Per ${isVraag() ? "les" : "onderwerp"}</h2><span class="vg-mute vg-k84">Klik op een ${isVraag() ? "les om haar vragen" : "onderwerp om de kaarten"} te openen in Begrippen</span></div>
      <div class="tabelwrap vg-tw"><table class="vg-lt">
        <thead><tr><th scope="col">${isVraag() ? "Les" : "Onderwerp"}</th><th scope="col" class="vg-n">Kaarten</th><th scope="col" class="vg-n">Gezien</th><th scope="col">Beheerst</th><th scope="col" class="vg-n">Getoetst</th><th scope="col">Goed</th></tr></thead>
        ${blokken.map(b => `<tbody>${b.naam && blokken.length > 1 ? groepKop(b) : ""}${b.rijen.map(lesRij).join("")}</tbody>`).join("")}
        <tfoot><tr><td>Totaal</td><td class="vg-n">${tot.n}</td><td class="vg-n">${tot.seen}</td>${pcCel(tot.known, kp)}<td class="vg-n">${tot.gehad}</td><td></td></tr></tfoot>
      </table></div>
      <div class="vg-fmeta"><span><b>${rows.length}</b> ${isVraag() ? "lessen" : "onderwerpen"}, <b>${tot.n}</b> kaarten.${zonderKaarten.length ? ` ${zonderKaarten.map(l => `Les ${l.nr} (${esc(l.titel)})`).join(", ")} ${zonderKaarten.length === 1 ? "heeft" : "hebben"} geen kaarten.` : ""}</span><span class="vg-mute">Getoetst = hoeveel kaarten uit deze ${isVraag() ? "les" : "groep"} al in een oefentoets kwamen.</span></div>
    </section>

    <div class="vg-grid2">
      <section class="vg-box" aria-labelledby="vg-th">
        <div class="vg-box-h"><h2 id="vg-th">Per vraagtype</h2>${typeTot.n ? `<span class="vg-mute vg-k84"><span class="vg-mono">${typeTot.n}</span> vragen gehad</span>` : ""}</div>
        <div class="tabelwrap vg-tw"><table>
          <thead><tr><th scope="col">Vraagtype</th><th scope="col" class="vg-n">In database</th><th scope="col" class="vg-n">Gehad</th><th scope="col">Goed</th></tr></thead>
          <tbody>${typeRows.map(r => `<tr><th scope="row">${esc(r.naam)}</th><td class="vg-n">${r.voorraad}</td><td class="vg-n">${r.n}</td>${pcCel(null, r.pct)}</tr>`).join("")}</tbody>
          <tfoot><tr><td>Totaal</td><td></td><td class="vg-n">${typeTot.n}</td>${pcCel(null, typeTot.m ? pct(typeTot.p, typeTot.m) : null)}</tr></tfoot>
        </table></div>
        <p class="vg-note vg-note-laatst">“In database” = hoeveel vragen van dit type de module kan maken.</p>
      </section>

      <section class="vg-box" aria-labelledby="vg-ch">
        <div class="vg-box-h"><h2 id="vg-ch">Cijfers</h2>${hist.length ? `<span class="vg-mute vg-k84">laatste <span class="vg-mono">${hist.length}</span> ${hist.length === 1 ? "oefentoets" : "oefentoetsen"}</span>` : ""}</div>
        ${hist.length >= 2 ? `<div class="vg-sparkw">${cijferSvg(p.history.slice(-12))}</div>` : ""}
        ${hist.length ? `<div class="tabelwrap vg-tw"><table>
          <thead><tr><th scope="col">Datum</th><th scope="col" class="vg-n">Punten</th><th scope="col" class="vg-n">Cijfer</th><th scope="col">Zwakste</th></tr></thead>
          <tbody>${hist.map(h => {
            const weak = Object.entries(h.per).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n)[0];
            const pp = h.punten ?? h.ok, m = h.maxPunten ?? h.n, c = cijfer(pp, m);
            return `<tr><td>${datum(h.date)}${h.examen ? ` <span class="vg-tag">examen</span>` : ""}</td><td class="vg-n">${String(pp).replace(".", ",")}/${String(m).replace(".", ",")}</td><td class="vg-n"><span class="vg-pill vg-${c >= 5.5 ? "g" : "r"}">${cijferTekst(c)}</span></td><td>${weak ? esc(weak[0]) : "–"}</td></tr>`; }).join("")}</tbody>
        </table></div>` : `<p class="vg-msg vg-msg-laatst">Nog geen toetsen gemaakt.</p>`}
      </section>
    </div>

    ${hard.length || fouten.length ? `<div class="vg-grid2">
      ${hard.length ? `<section class="vg-box" aria-labelledby="vg-mh">
        <div class="vg-box-h"><h2 id="vg-mh">Moeilijke kaarten</h2><span class="vg-pill vg-r">${hard.length}</span></div>
        <p class="vg-msg"><b>${hard.length}</b> moeilijke ${hard.length === 1 ? "kaart" : "kaarten"} — vier keer of vaker fout gegaan.</p>
        <div class="tabelwrap vg-tw vg-mt8"><table>
          <thead><tr><th scope="col">${isVraag() ? "Vraag" : "Begrip"}</th><th scope="col">${isVraag() ? "Les" : "Onderwerp"}</th><th scope="col" class="vg-n">Fout</th></tr></thead>
          <tbody>${hard.slice(0, 3).map(b => `<tr><td class="vg-wrap">${rich(plain(b.begrip))}</td><td><span class="vg-tag">${esc(isVraag() && lesNr(b.les) ? `Les ${lesNr(b.les)[1]}` : groep(b) || "–")}</span></td><td class="vg-n">${p.cards[b.id].lapses}×</td></tr>`).join("")}
          ${hard.length > 3 ? `<tr class="vg-more"><td colspan="3">en nog <span class="vg-mono">${hard.length - 3}</span> ${hard.length - 3 === 1 ? "kaart" : "kaarten"}</td></tr>` : ""}</tbody>
        </table></div>
        <div class="vg-acts"><a class="vg-btn vg-btn-p" href="${link("flashcards", { modus: "moeilijk" })}">Oefen alleen die kaarten</a></div>
      </section>` : ""}
      ${fouten.length ? `<section class="vg-box" aria-labelledby="vg-fh">
        <div class="vg-box-h"><h2 id="vg-fh">Foutenboek</h2><span class="vg-pill vg-a">${fouten.length}</span></div>
        <p class="vg-msg">Foutenboek: <b>${fouten.length}</b> ${fouten.length === 1 ? "kaart" : "kaarten"} die in een toets of bij de flashcards fout gingen.</p>
        <ul class="vg-vl vg-vl-twee">${[...foutPerLes].map(([g, n]) => `<li><span class="vg-tx">${esc(g)}</span><span class="vg-mono">${n}</span></li>`).join("")}</ul>
        <div class="vg-acts"><a class="vg-btn vg-btn-p" href="#/flashcards?modus=fouten">Oefen alleen je fouten</a><a class="vg-btn" href="#/toets">Naar de oefentoets</a><button type="button" class="vg-btn vg-btn-d" data-actie="wisfouten">Foutenboek leegmaken</button></div>
      </section>` : ""}
    </div>` : ""}

    ${antw.length ? `<section class="vg-box" aria-labelledby="vg-ah">
      <div class="vg-box-h"><h2 id="vg-ah">Mijn antwoorden</h2><span class="vg-mute vg-k84">${antw.length} ${antw.length === 1 ? "vraag" : "vragen"} met een bewaard antwoord, per vraag de laatste drie pogingen</span></div>
      <div id="antwlijst">${antwTabel(antw.slice(0, 5))}</div>
      <div class="vg-acts vg-acts-tussen">${antw.length > 5 ? `<button type="button" class="vg-btn vg-btn-q vg-btn-s" data-actie="meerantw">Toon alle ${antw.length}</button>` : "<span></span>"}<button type="button" class="vg-btn vg-btn-d vg-btn-s" data-actie="wisantw">Wis bewaarde antwoorden</button></div>
    </section>` : ""}

    <section class="vg-box" aria-labelledby="vg-oh">
      <div class="vg-box-h"><h2 id="vg-oh">Opslag</h2></div>
      <p class="vg-msg">Voortgang staat in deze browser. Automatisch synchroniseren tussen apparaten stel je in onder <a href="#/instellingen">Instellingen</a>.</p>
      <div class="vg-acts">
        <button type="button" class="vg-btn" data-actie="exp">Exporteer voortgang</button>
        <label class="vg-btn" for="imp">Importeer voortgang</label><input id="imp" type="file" accept="application/json,.json" class="visually-hidden" data-wijzig="imp">
        <button type="button" class="vg-btn vg-btn-d" data-actie="reset">Wis voortgang</button>
      </div>
      <p id="impmsg" class="vg-msg vg-msg-laatst vg-mute" role="status"></p>
    </section>
  </div>`;
}
