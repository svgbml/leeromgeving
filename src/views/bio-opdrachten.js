// Bio-informatica › Opdrachten: per les elke opdracht apart, met de vraag, het stappenplan, een
// uitklapbare uitwerking en de veelgemaakte fouten. Bron is hetzelfde bestand als de theorietab
// Bioinformatica (data/verslagen/<module>.bioinformatica.md). Bovenaan de eindopdracht met de rubric
// en de aanpak in zeven delen; onderaan wat hier zelf gemaakt is (checklist, oefenopdrachten, tools).
// Tags: les 11 zijn de echte Brightspace-opdrachten (verplicht); les 12 t/m 14 zijn oefenopdrachten op
// basis van de slides (optioneel), zolang de officiële opdrachten nog niet online staan.
import { esc } from "../domain/text.js";
import { markdown, slug } from "../domain/markdown.js";
import { activiteitenVan, termijnTekst } from "../domain/deadlines.js";
import { vleugelBijModule } from "../domain/vleugels.js";
import { app, laadDeadlines } from "../core/store.js";
import { $ } from "../core/dom.js";
import { zetParams, link } from "../core/router.js";
import { laadBio, laadOpdrachten, kop, filterBalk, zetFilter, sectieHtml, tagPil, foutmelding } from "../ui/bio.js";

// De checklist is een eigen lijstje op dit apparaat; het gaat niet mee in de synchronisatie.
const SLEUTEL = "leeromgeving:bio-checklist";
const leesVinkjes = () => { try { return JSON.parse(localStorage.getItem(SLEUTEL)) || {}; } catch { return {}; } };
const schrijfVinkjes = v => { try { localStorage.setItem(SLEUTEL, JSON.stringify(v)); } catch {} };

// Welke opdrachten officieel zijn staat in <module>.bio.json: "11" is de hele les, "12.1" één opdracht.
const NOOT_ZELF = nr => `De officiële opdracht van les ${nr} stond op 18 december nog niet online (alleen de inlevermap). Dit zijn oefenopdrachten op basis van de slides. Kijk in Brightspace wat er echt ingeleverd moet worden.`;

const opId = nr => `op-${String(nr).replace(/\W+/g, "-")}`;

// FASTA-bestanden uit <module>.bio.json staan in data/fasta/<module-id>/ en zijn te downloaden.
const bestandenHtml = (lijst, m, titel, metOpdrachten = false) => lijst.length ? `<div class="bi-files">
    <p class="bi-files-t">${esc(titel)}</p>
    <ul>${lijst.map(b => `<li><a href="${esc(`data/fasta/${m.id}/${b.bestand}`)}" download="${esc(b.bestand)}">${esc(b.bestand)}</a>
      <span class="bi-mute">${esc(b.titel)} · ${esc(b.uitleg)}${metOpdrachten ? ` · opdracht ${esc(b.opdrachten.join(", "))}` : ""}</span></li>`).join("")}</ul>
  </div>` : "";

// Eén opdracht als uitklapkaart. Opeenvolgende uitwerkingsdelen komen samen achter één knop,
// zodat je eerst zelf kunt proberen.
function opdrachtHtml(o, { tag, id, bron, bestanden = "" }) {
  const blokken = [];
  for (const d of o.delen) {
    if (d.soort === "uitwerking") {
      const vorige = blokken[blokken.length - 1];
      if (vorige?.soort === "uitwerking") vorige.delen.push(d); else blokken.push({ soort: "uitwerking", delen: [d] });
    } else blokken.push(d);
  }
  const body = blokken.map(b => {
    if (b.soort !== "uitwerking") return `<h4 class="bi-deel bi-deel-${b.soort}">${esc(b.kop)}</h4>${markdown(b.md).html}`;
    const een = b.delen.length === 1 && /^uitwerking$/i.test(b.delen[0].kop);
    return `<details class="bi-uitw"><summary>${esc(een ? "Uitwerking tonen" : `${b.delen.length > 1 ? "Uitwerkingen" : b.delen[0].kop} tonen`)}</summary>
      ${b.delen.map(d => `${een ? "" : `<h4 class="bi-deel">${esc(d.kop)}</h4>`}${markdown(d.md).html}`).join("")}
    </details>`;
  }).join("");
  const titel = o.nr ? `Opdracht ${o.nr}: ${o.titel}` : o.titel;
  return `<details class="bi-sec bi-uitklap bi-opdr" data-tag="${tag}" id="${id}">
    <summary><div class="bi-sec-h">${o.nr ? `<span class="bi-opnr">${esc(o.nr)}</span>` : ""}<h3 class="bi-sec-t">${esc(o.titel)}</h3>${tagPil(tag, false)}</div></summary>
    <div class="vs-txt bi-txt">${markdown(o.vraag).html}${bestanden}${body}
      ${bron ? `<p class="bi-noot"><a href="${esc(link(bron, { k: slug(titel) }))}">Deze opdracht in Theorie › Bioinformatica</a></p>` : ""}
    </div>
  </details>`;
}

export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    // Hoort het kopje niet bij deze module, dan stuurt app.js al door naar Vandaag.
    if (!vleugelBijModule("bio", m?.id)) return;
    main.innerHTML = `<div class="bi">${kop("Opdrachten", m)}<p class="loading" role="status">Opdrachten laden…</p></div>`;
    let bio, op, deadlines = null;
    try { [bio, op, deadlines] = await Promise.all([laadBio(m), laadOpdrachten(m), laadDeadlines(m).catch(() => null)]); }
    catch { main.innerHTML = `<div class="bi">${kop("Opdrachten", m)}${foutmelding("De opdrachten konden niet geladen worden. Ben je offline en heb je ze nog niet eerder geopend?")}</div>`; return; }
    if (signal.aborted) return;
    const { cfg, lessen } = bio;

    const eind = cfg.eindopdracht || {};
    const deadline = activiteitenVan(deadlines).filter(a => a.toets === eind.deadline_toets).find(a => !a.herkansing);
    const uitVerslag = lessen.flatMap(l => l.secties.filter(s => s.soort === "opdracht").map(s => ({ ...s, les: l.nr })));
    let filterLes = Number(params.les) || null;
    const bijLes = x => !filterLes || x.nr === filterLes;
    const nrs = op.lessen.map(l => l.nr);
    const tagVan = nr => (cfg.officieel || []).some(x => nr === x || nr.startsWith(`${x}.`)) ? "verplicht" : "zelf";
    const fasta = cfg.bestanden || [];
    const fastaBij = nr => fasta.filter(b => b.opdrachten.includes(nr));
    const fastaIn = nr => fasta.filter(b => b.opdrachten.some(o => o.startsWith(`${nr}.`)));

    const lesBlok = l => {
      const tags = new Set(l.opdrachten.map(o => tagVan(o.nr)));
      const tag = tags.size === 1 ? [...tags][0] : null; // null: les met officiële én zelf gemaakte opdrachten
      const noot = cfg.lesnoot?.[l.nr] || NOOT_ZELF(l.nr);
      const verslag = uitVerslag.filter(s => s.les === l.nr);
      const oefen = (cfg.oefenopdrachten || []).filter(o => o.les === l.nr);
      return `<section class="bi-lesgroep" aria-labelledby="bi-op-${l.nr}">
        <h2 class="bi-groep" id="bi-op-${l.nr}">Les ${l.nr} – ${esc(l.titel)} <span class="bi-mute">· ${l.opdrachten.length} opdrachten</span></h2>
        <p class="bi-noot"${tag ? ` data-tag="${tag}"` : ""}>${tag ? tagPil(tag) : `${tagPil("verplicht")} ${tagPil("zelf")}`} ${esc(noot)}</p>
        ${l.opdrachten.map(o => opdrachtHtml(o, { tag: tagVan(o.nr), id: opId(o.nr), bron: "bioinformatica", bestanden: bestandenHtml(fastaBij(o.nr), m, "Bestanden bij deze opdracht") })).join("")}
        ${l.extra.map(x => `<section class="bi-box" data-tag="${tag || "verplicht"}"><div class="bi-box-h"><h3>${esc(x.kop)}</h3>${tagPil(tag || "verplicht", false)}</div>
          <div class="bi-box-b vs-txt bi-txt">${markdown(x.md).html}</div></section>`).join("")}
        ${verslag.map(s => sectieHtml({ ...s, kop: `Uit het lesverslag · ${s.kop}` }, { open: false })).join("")}
        ${oefen.map(o => sectieHtml({ kop: `Extra oefenopdracht · ${o.titel}`, md: o.md, tag: "zelf" }, { open: false })).join("")}
      </section>`;
    };

    // ?op=11.4 opent die opdracht en scrolt ernaartoe (de knoppen in de Agenda gebruiken dit).
    const openOpdracht = () => {
      const el = params.op && document.getElementById(opId(params.op));
      if (!el) return;
      el.open = true;
      requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
    };

    const teken = () => {
      const vink = leesVinkjes();
      const lijst = cfg.checklist || [];
      const klaar = lijst.filter((_, i) => vink[i]).length;
      const aanpak = op.eind.aanpak;
      main.innerHTML = `<div class="bi">
        ${kop("Opdrachten", m, "Per les elke opdracht met de vraag, een stappenplan, een uitwerking om je antwoord te controleren en de veelgemaakte fouten. Klik een opdracht open. De lesstof staat onder <a href=\"" + esc(link("bio/lessen")) + "\">Lessen</a>.")}
        ${filterBalk(params.toon)}
        <nav class="bi-lessen" aria-label="Kies een les">
          <a href="${esc(link("bio/opdrachten", { toon: params.toon }))}"${!filterLes ? ' aria-current="page"' : ""}><span>Alles</span></a>
          ${op.lessen.map(l => `<a href="${esc(link("bio/opdrachten", { les: l.nr, toon: params.toon }))}"${filterLes === l.nr ? ' aria-current="page"' : ""}><span class="bi-ln">Les ${l.nr}</span><span>${esc(l.titel)}</span></a>`).join("")}
        </nav>

        ${(filterLes ? fastaIn(filterLes) : fasta).length ? `<section class="bi-box" data-tag="zelf" aria-labelledby="bi-fasta-t" id="bestanden">
          <div class="bi-box-h"><h2 id="bi-fasta-t">FASTA-bestanden om te downloaden</h2>${tagPil("zelf")}</div>
          <div class="bi-box-b"><p class="bi-mute">${esc(cfg.bestanden_noot || "")}</p>
            ${bestandenHtml(filterLes ? fastaIn(filterLes) : fasta, m, filterLes ? `Gebruikt in les ${filterLes}` : "Alle bestanden", true)}</div>
        </section>` : ""}

        ${!filterLes ? `<section class="bi-box bi-eind" data-tag="verplicht" aria-labelledby="bi-eind-t" id="eindopdracht">
          <div class="bi-box-h"><h2 id="bi-eind-t">${esc(eind.titel || "Eindopdracht")}</h2>${tagPil("verplicht")}</div>
          <div class="bi-box-b">
            ${deadline ? `<p class="bi-deadline"><b>Inleveren:</b> ${esc(termijnTekst(deadline))}${deadline.beoordeling ? ` · beoordeling ${esc(deadline.beoordeling)}` : ""}. De eindopdrachtpagina en de inlevermap noemen dinsdag 19 januari; lever uiterlijk 18 januari in, dan zit je altijd goed.</p>` : ""}
            <div class="vs-txt bi-txt">${markdown(op.eind.md || eind.md || "").html}</div>
          </div>
        </section>
        ${aanpak ? `<section class="bi-lesgroep" aria-labelledby="bi-aanpak-t">
          <h2 class="bi-groep" id="bi-aanpak-t">Aanpak eindopdracht <span class="bi-mute">· voorbereiding, deel 1 t/m 7 en eindcontrole</span></h2>
          <div class="bi-box" data-tag="zelf"><div class="bi-box-h"><h3>Zo pak je het aan</h3>${tagPil("zelf")}</div><div class="bi-box-b vs-txt bi-txt">${markdown(aanpak.md).html}</div></div>
          ${op.eind.stappen.map((o, i) => opdrachtHtml(o, { tag: "zelf", id: `eind-${i}`, bron: "bioinformatica" })).join("")}
        </section>` : ""}` : ""}

        ${op.lessen.filter(bijLes).map(lesBlok).join("") || `<p class="bi-mute">Geen opdrachten gevonden.</p>`}

        ${!filterLes ? `<h2 class="bi-groep" data-tag="zelf">Zelf gemaakt om te oefenen</h2>
        <section class="bi-box" data-tag="zelf" aria-labelledby="bi-chk-t">
          <div class="bi-box-h"><h3 id="bi-chk-t">Checklist: klaar voor de eindopdracht?</h3>${tagPil("zelf")}</div>
          <div class="bi-box-b">
            <p class="bi-mute" id="bi-chk-stand" role="status">${klaar} van de ${lijst.length} afgevinkt. Bewaard op dit apparaat.</p>
            <ul class="bi-check">${lijst.map((t, i) => `<li><label><input type="checkbox" data-vink="${i}"${vink[i] ? " checked" : ""}> <span>${esc(t)}</span></label></li>`).join("")}</ul>
          </div>
        </section>
        ${(cfg.oefenopdrachten || []).filter(o => !nrs.includes(o.les)).map(o => sectieHtml({ kop: `Les ${o.les} · ${o.titel}`, md: o.md, tag: "zelf" }, { open: false })).join("")}
        <section class="bi-box" data-tag="zelf" aria-labelledby="bi-tools-t">
          <div class="bi-box-h"><h3 id="bi-tools-t">Gereedschap: de databases en tools uit de lessen</h3>${tagPil("zelf")}</div>
          <div class="bi-box-b"><ul class="bi-tools">${(cfg.gereedschap || []).map(g =>
            `<li><a href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.naam)}</a> <span class="bi-mute">· les ${esc(String(g.les))} · ${esc(g.waarvoor)}</span></li>`).join("")}</ul>
            <p class="bi-noot">Een zelf samengestelde lijst. De tools zelf zijn openbaar en gratis; noteer bij gebruik de naam en de datum.</p></div>
        </section>
        ${op.open?.md ? `<section class="bi-box" aria-labelledby="bi-open-t"><div class="bi-box-h"><h3 id="bi-open-t">Open vragen voor de docent</h3></div>
          <div class="bi-box-b vs-txt bi-txt">${markdown(op.open.md).html}</div></section>` : ""}` : ""}
      </div>`;
      zetFilter($(".bi", main), params.toon);
      openOpdracht();
    };

    main.addEventListener("click", e => {
      const chip = e.target.closest(".bi-chip");
      if (!chip) return;
      params = { ...params, toon: chip.dataset.toon === "alles" ? "" : chip.dataset.toon };
      zetParams(params); zetFilter($(".bi", main), params.toon);
    }, { signal });
    main.addEventListener("change", e => {
      const box = e.target.closest("[data-vink]");
      if (!box) return;
      const v = leesVinkjes();
      if (box.checked) v[box.dataset.vink] = true; else delete v[box.dataset.vink];
      schrijfVinkjes(v);
      const n = (cfg.checklist || []).filter((_, i) => v[i]).length;
      const stand = $("#bi-chk-stand", main);
      if (stand) stand.textContent = `${n} van de ${(cfg.checklist || []).length} afgevinkt. Bewaard op dit apparaat.`;
    }, { signal });

    zetUpdate(p => {
      const opnieuw = (p.les || "") !== (params.les || "");
      params = p;
      if (opnieuw) { filterLes = Number(p.les) || null; teken(); }
      else { zetFilter($(".bi", main), p.toon); openOpdracht(); }
    });
    teken();
  }
};
