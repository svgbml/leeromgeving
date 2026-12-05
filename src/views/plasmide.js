// Plasmidebouwer (module "DNA kraak de code"): zelf een plasmide in elkaar zetten, de app controleert
// het en legt per bevinding uit waarom het klopt of niet. De regels staan in src/domain/plasmide.js.
// Opbouw (ontwerp P-08 "constructie bovenaan"): opdracht kiezen · opdrachtkaart · constructie in
// leesrichting over de volle breedte · plasmidekaart naast de uitslag · palet naast het detail · naslag.
// Foutmarkeringen (open leesraam, ontbrekend stopcodon) verschijnen pas na "Controleer plasmide".
import { esc } from "../domain/text.js";
import { app } from "../core/store.js";
import { $, acties, say, toast } from "../core/dom.js";
import { link, zetParams } from "../core/router.js";
import { confetti } from "../ui/motion.js";
import { ONDERDELEN, SOORTEN, OPDRACHTEN, onderdeel, opdracht, controleer, GASTHEERNAAM } from "../domain/plasmide.js";

const SLEUTEL = id => `leeromgeving:plasmide:${id}`;
const GASTHEERKORT = { pro: "pro", euk: "euk", beide: "pro + euk" };
const GASTHEERPILL = { pro: "E. coli", euk: "humane cel" };
const BEVINDING = { fout: "Fout", letop: "Let op", goed: "Goed", info: "Ter info" };
const PILL = { fout: "r", letop: "a", goed: "g", info: "x" };
const SOORTNOTE = {
  basis: "Waar op de cirkel maakt niet uit.",
  transcriptie: "Waar RNA-polymerase begint en loslaat.",
  translatie: "Waar het ribosoom instapt; ligt bínnen de transcriptie-elementen.",
  codering: "In hetzelfde leesraam."
};
const CHEV = `<svg class="pl-chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
const somBp = delen => delen.reduce((n, d) => n + d.bp, 0);
const meervoud = (n, een, veel) => `${n} ${n === 1 ? een : veel}`;

// ---------- opslag per module en per opdracht ----------
function laadStaat(modId) {
  try {
    const raw = JSON.parse(localStorage.getItem(SLEUTEL(modId)) || "{}");
    const uit = {};
    for (const o of OPDRACHTEN) {
      const v = raw[o.id];
      if (Array.isArray(v)) uit[o.id] = v.filter(x => onderdeel(x)).slice(0, 40);
    }
    return uit;
  } catch { return {}; }
}
const bewaarStaat = (modId, alles) => { try { localStorage.setItem(SLEUTEL(modId), JSON.stringify(alles)); } catch {} };

// ---------- leesramen en de plek van een ontbrekend stopcodon ----------
// Een leesraam loopt van een ATG tot het eerstvolgende stopcodon. Zonder stop eindigt het na het
// laatste coderende onderdeel erachter; daar hoort dan het stopcodon (de "open plek").
function leesramen(delen) {
  const uit = [];
  delen.forEach((d, i) => {
    if (d.rol !== "start" || uit.some(r => i <= r.tot)) return;
    let stop = -1;
    for (let j = i + 1; j < delen.length; j++) if (delen[j].rol === "stop") { stop = j; break; }
    if (stop >= 0) { uit.push({ van: i, tot: stop, open: false }); return; }
    let laatst = i;
    for (let j = i + 1; j < delen.length; j++) if (delen[j].codeert) laatst = j;
    uit.push({ van: i, tot: laatst, open: true });
  });
  return uit;
}
function transcriptie(delen) {
  const prom = delen.findIndex(d => d.rol === "promotor");
  let term = -1;
  for (let i = delen.length - 1; i >= 0; i--) if (delen[i].rol === "terminator") { term = i; break; }
  return prom >= 0 && term > prom ? { van: prom, tot: term } : null;
}

// ---------- constructie in leesrichting (lineaire SVG) ----------
const LX = 60, LB = 1110, MINW = 30;
function lineairSvg(delen, sel, gat) {
  // Blokken: de onderdelen, plus na controleren een gestippeld vak op de open plek.
  const blokken = delen.map((d, i) => ({ d, i }));
  if (gat) blokken.splice(gat.na + 1, 0, { gat: true });
  const n = blokken.length, totaal = somBp(delen) || 1;
  const extra = Math.max(0, LB - n * MINW);
  let x = LX;
  for (const b of blokken) {
    b.w = n * MINW > LB ? LB / n : MINW + (b.gat ? 0 : extra * (b.d.bp / totaal));
    b.x = x; x += b.w;
  }
  const xVan = i => blokken.find(b => b.i === i)?.x ?? LX;
  const xTot = i => { const b = blokken.find(b => b.i === i); return b ? b.x + b.w : LX; };

  const tx = transcriptie(delen);
  let svg = "";
  if (tx) {
    const x1 = xVan(tx.van), x2 = xTot(tx.tot), mrna = somBp(delen.slice(tx.van, tx.tot + 1));
    svg += `<text class="pl-svl pl-t-tx" x="${x1 + 4}" y="18">Transcriptie-eenheid: van ${esc(delen[tx.van].naam)} tot ${esc(delen[tx.tot].naam)}, ${mrna} bp mRNA</text>
      <rect x="${x1}" y="24" width="${x2 - x1}" height="13" class="pl-tx-vlak"/>
      <path d="M${x1 + 4} 30.5H${x2 - 9}" class="pl-tx-lijn"/>
      <path d="M${x2 - 9} 30.5l-7-3.5v7z" class="pl-tx-pijl"/>
      <path d="M${x1 + 2} 24v13" class="pl-tx-start"/>`;
  }

  for (const b of blokken) {
    const mx = b.x + b.w / 2;
    if (b.gat) {
      svg += `<g class="pl-l-gat"><rect x="${b.x}" y="50" width="${b.w}" height="56"/>
        <text x="${mx}" y="75" text-anchor="middle" class="pl-l-gat-n">stop?</text>
        <text x="${mx}" y="92" text-anchor="middle" class="pl-l-gat-s">ontbreekt</text></g>`;
      continue;
    }
    const breed = b.w >= 50;
    svg += `<g class="pl-l-blok pl-s-${b.d.soort}${b.i === sel ? " aan" : ""}" data-actie="kiesDeel" data-i="${b.i}">
      <title>${esc(b.d.lang)}, ${b.d.bp} bp</title>
      <rect x="${b.x}" y="50" width="${b.w}" height="56" class="pl-l-vlak"/>
      <rect x="${b.x}" y="50" width="${b.w}" height="6" class="pl-l-kop"/>
      <text x="${mx}" y="${breed ? 78 : 80}" text-anchor="middle" class="pl-l-naam${breed ? "" : " klein"}">${esc(b.d.naam)}</text>
      ${breed ? `<text x="${mx}" y="95" text-anchor="middle" class="pl-svm">${b.d.bp} bp${b.d.rol === "marker" && b.w > 200 ? " · selectiemarker" : ""}</text>` : ""}
    </g>`;
  }

  // Invoegpunt: na het geselecteerde onderdeel, anders aan het eind.
  if (delen.length) {
    const ix = sel >= 0 ? xTot(sel) : xTot(delen.length - 1);
    const tekst = sel >= 0 ? `invoegpunt na ${delen[sel].naam}` : "invoegpunt aan het eind";
    const rechts = ix > 600;
    svg += `<path d="M${ix} 40v120" class="pl-ip-lijn"/><path d="M${ix - 7} 36h14l-7 9z" class="pl-ip-pijl"/>
      <text class="pl-svl pl-t-ink" x="${rechts ? ix - 14 : ix + 14}" y="45" text-anchor="${rechts ? "end" : "start"}">${esc(tekst)}</text>`;
  }

  // bp-as: streepjes op elke grens, getallen alleen waar ze niet botsen.
  const grenzen = [{ x: LX, bp: 0 }];
  let bp = 0;
  for (const b of blokken) { if (!b.gat) bp += b.d.bp; grenzen.push({ x: b.x + b.w, bp }); }
  svg += `<path d="${grenzen.map(g => `M${g.x.toFixed(1)} 106v9`).join("")}M${LX} 115H${LX + LB}" class="pl-as"/>`;
  let vorige = -999;
  grenzen.forEach((g, k) => {
    const laatste = k === grenzen.length - 1;
    if (g.x - vorige < 46 && !laatste) return;
    if (laatste && g.x - vorige < 46 && k > 0) svg = svg.replace(/<text class="pl-svm pl-as-t"[^>]*>[^<]*<\/text>$/, "");
    svg += `<text class="pl-svm pl-as-t" x="${g.x.toFixed(1)}" y="130" text-anchor="middle">${g.bp}</text>`;
    vorige = g.x;
  });
  svg += `<text class="pl-svm" x="${LX}" y="146" font-size="9">bp vanaf het begin van de constructie · korte onderdelen staan breder dan de schaal</text>`;

  // Leesramen onder de blokken.
  const ramen = leesramen(delen);
  ramen.forEach((r, k) => {
    const x1 = xVan(r.van), x2 = r.open && gat && gat.na === r.tot ? xTot(r.tot) : xTot(r.tot);
    const namen = delen.slice(r.van, r.tot + 1).filter(d => d.codeert || d.rol === "start").map(d => d.naam);
    const fout = r.open && gat && gat.na === r.tot;
    svg += `<rect x="${x1}" y="158" width="${Math.max(4, x2 - x1)}" height="13" class="pl-lr-vlak"/>
      <path d="M${x1 + 4} 164.5H${x2 - 4}" class="pl-lr-lijn"/>
      ${fout ? `<path d="M${x2} 158v13" class="pl-lr-open"/><text class="pl-svl pl-t-fout" x="${x2 + 8}" y="169">open: geen stop</text>` : ""}
      <text class="pl-svl pl-t-cod" x="${x1 + 4}" y="188">${ramen.length > 1 ? `Eiwit ${k + 1}: ` : "Leesraam van het eiwit: "}${esc(namen.join(" · "))}${ramen.length === 1 && namen.length > 2 ? " in één raam" : ""}</text>`;
  });

  const beschrijving = `De constructie van links naar rechts: ${delen.map(d => `${d.naam} ${d.bp} bp`).join(", ")}. Samen ${somBp(delen)} bp.`
    + (tx ? ` Boven de blokken loopt de transcriptie-eenheid van ${delen[tx.van].naam} tot ${delen[tx.tot].naam}.` : "")
    + (ramen.length ? ` Onder de blokken ${ramen.length === 1 ? "loopt het leesraam" : `lopen ${ramen.length} leesramen`}.` : "")
    + (gat ? ` Na ${delen[gat.na].naam} staat een rood gestippeld vak: daar hoort het stopcodon, en dat ontbreekt.` : "");
  return `<svg class="pl-con-svg" viewBox="0 0 1200 196" role="img" aria-label="${esc(beschrijving)}">${svg}</svg>`;
}

// ---------- circulaire plasmidekaart ----------
const CX = 130, CY = 130, R = 78, GAT = 1.2, MINHOEK = 2.6;
const rad = g => (g - 90) * Math.PI / 180;
const punt = (r, g) => [CX + r * Math.cos(rad(g)), CY + r * Math.sin(rad(g))];
const nr = n => n.toFixed(1);
function boog(g1, g2) {
  const [x1, y1] = punt(R, g1), [x2, y2] = punt(R, g2);
  return `M${nr(x1)} ${nr(y1)}A${R} ${R} 0 ${g2 - g1 > 180 ? 1 : 0} 1 ${nr(x2)} ${nr(y2)}`;
}
function kaartSvg(delen, sel, gat) {
  const items = delen.map((d, i) => ({ d, i, bp: d.bp }));
  if (gat) items.splice(gat.na + 1, 0, { gat: true, bp: 0 });
  const vrij = 360 - items.length * GAT, tot = somBp(delen) || 1;
  const rest = Math.max(0, vrij - items.length * MINHOEK);
  let g = GAT / 2;
  for (const it of items) {
    it.hoek = items.length * MINHOEK > vrij ? vrij / items.length : MINHOEK + rest * (it.bp / tot);
    it.g1 = g; it.g2 = g + it.hoek; it.mid = g + it.hoek / 2; g += it.hoek + GAT;
  }
  let bogen = "", labels = "", klein = 0;
  for (const it of items) {
    if (it.gat) {
      bogen += `<path d="${boog(it.g1, it.g2)}" class="pl-k-gat-z"/><path d="${boog(it.g1, it.g2)}" class="pl-k-gat"/>`;
      const [x1, y1] = punt(R + 6, it.mid), [x2, y2] = punt(R + 30, it.mid);
      const rechts = Math.cos(rad(it.mid)) >= 0;
      labels += `<path d="M${nr(x1)} ${nr(y1)}L${nr(x2)} ${nr(y2)}" class="pl-k-gatlijn"/>
        <circle cx="${nr(x2)}" cy="${nr(y2 - 6)}" r="8" class="pl-k-gatbol"/>
        <path d="M${nr(x2)} ${nr(y2 - 11)}v5M${nr(x2)} ${nr(y2 - 3)}v1" class="pl-k-gatuit"/>
        <text class="pl-svl pl-t-fout" x="${nr(x2 + (rechts ? 12 : -12))}" y="${nr(y2 - 2)}" text-anchor="${rechts ? "start" : "end"}">stop hoort hier</text>`;
      continue;
    }
    const s = `pl-s-${it.d.soort}`;
    bogen += `<g class="pl-k-seg ${s}${it.i === sel ? " aan" : ""}" data-actie="kiesDeel" data-i="${it.i}"><title>${esc(it.d.lang)}, ${it.d.bp} bp</title>
      ${it.i === sel ? `<path d="${boog(it.g1, it.g2)}" class="pl-k-halo"/>` : ""}<path d="${boog(it.g1, it.g2)}" class="pl-k-boog"/></g>`;
    const rechts = Math.cos(rad(it.mid)) >= 0, onder = Math.sin(rad(it.mid)) > 0.3;
    const anker = Math.abs(Math.cos(rad(it.mid))) < 0.35 ? "middle" : rechts ? "start" : "end";
    if (it.hoek >= 24) {
      const [lx, ly] = punt(R + 22, it.mid);
      labels += `<g class="${s}" data-actie="kiesDeel" data-i="${it.i}"><text class="pl-svl pl-k-naam" x="${nr(lx)}" y="${nr(ly + (onder ? 6 : -2))}" text-anchor="${anker}">${esc(it.d.naam)}</text>
        <text class="pl-svm" x="${nr(lx)}" y="${nr(ly + (onder ? 18 : 10))}" text-anchor="${anker}">${it.d.bp} bp</text></g>`;
    } else {
      const ver = R + 22 + (klein++ % 2) * 12;
      const [x1, y1] = punt(R + 6, it.mid), [x2, y2] = punt(ver, it.mid);
      labels += `<g class="${s}" data-actie="kiesDeel" data-i="${it.i}"><path d="M${nr(x1)} ${nr(y1)}L${nr(x2)} ${nr(y2)}" class="pl-k-leider"/>
        <text class="pl-svl pl-k-naam" x="${nr(x2 + (rechts ? 2 : -2))}" y="${nr(y2 + 4)}" text-anchor="${rechts ? "start" : "end"}">${esc(it.d.naam)}</text></g>`;
    }
  }
  const beschrijving = delen.length
    ? `Circulaire plasmidekaart van ${somBp(delen)} basenparen met ${delen.length} onderdelen, met de klok mee: ${delen.map(d => `${d.lang} ${d.bp} bp`).join(", ")}.${gat ? ` Na ${delen[gat.na].naam} staat een rode markering: daar hoort het stopcodon, en dat ontbreekt.` : ""}`
    : "Lege plasmidekaart: nog geen onderdelen geplaatst.";
  return `<svg viewBox="-30 -4 320 268" role="img" aria-label="${esc(beschrijving)}">
    <circle cx="${CX}" cy="${CY}" r="${R}" class="pl-k-ring"/>
    ${bogen}
    <path d="M130 36l0-10M126 30l4-5 4 5" class="pl-k-start"/>
    ${labels}
    <text x="${CX}" y="126" text-anchor="middle" class="pl-k-mid">${delen.length ? `${somBp(delen)} bp` : "nog leeg"}</text>
    <text class="pl-svm" x="${CX}" y="142" text-anchor="middle" font-size="11">${meervoud(delen.length, "onderdeel", "onderdelen")}</text>
    ${leesPijlen()}
  </svg>`;
}

// Twee kleine gebogen pijlen binnen de ring: de leesrichting (met de klok mee), zonder tekst die de ring raakt.
function leesPijlen() {
  const r = 58, punt = a => [CX + r * Math.sin(a * Math.PI / 180), CY - r * Math.cos(a * Math.PI / 180)].map(v => v.toFixed(1));
  const boog = (van, tot) => { const [x1, y1] = punt(van), [x2, y2] = punt(tot); return `<path d="M${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}" class="pl-k-pijl" marker-end="url(#pl-pijlkop)"/>`; };
  return `<defs><marker id="pl-pijlkop" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="pl-k-pijlkop"/></marker></defs>
    <g aria-hidden="true">${boog(30, 80)}${boog(210, 260)}</g>`;
}

// ---------- palet ----------
const icoon = d => ({
  rbs: `<path d="M3 14a6 6 0 0 1 12 0z" fill="currentColor"/>`,
  kozak: `<path d="M3 14a6 6 0 0 1 12 0z" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
  ires: `<path d="M2 9c3-5 5 5 8 0s3-3 6-1" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
  start: `<path d="M4 4v10M4 4l9 5-9 5" fill="none" stroke="currentColor" stroke-width="1.8"/>`,
  stop: `<rect x="4" y="4" width="10" height="10" fill="currentColor"/>`
}[d.rol]);
function paletHtml() {
  return SOORTEN.map((s, k) => {
    const lijst = ONDERDELEN.filter(o => o.soort === s.id);
    return `<details class="pl-pgrp pl-s-${s.id}" data-soort="${s.id}" open>
      <summary>${CHEV}<span>${esc(s.naam)}</span><span class="pl-mono pl-mute pl-klein">${lijst.length}</span></summary>
      <p class="pl-pnote">${esc(SOORTNOTE[s.id] || s.uitleg)}</p>
      <div class="pl-pbody"><div class="pl-parts" role="group" aria-label="${esc(s.naam)} toevoegen">
        ${lijst.map(o => `<button type="button" class="pl-part pl-s-${o.soort}" data-actie="voegToe" data-id="${o.id}"
            aria-label="Voeg ${esc(o.naam)} toe, ${esc(o.lang)}, ${o.bp} bp, ${GASTHEERKORT[o.gastheer]}">${icoon(o) ? `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">${icoon(o)}</svg>` : ""}${esc(o.naam)}
          <span class="pl-bp">${o.bp} bp</span><span class="pl-hl" data-hl="${o.id}">${GASTHEERKORT[o.gastheer]}</span></button>`).join("")}
      </div></div>
    </details>`;
  }).join("") + `<p class="pl-phint">Een onderdeel komt achter het geselecteerde onderdeel te staan, of anders aan het eind.</p>`;
}

// ---------- detail van één onderdeel ----------
function detailHtml(d, gatBevinding) {
  if (!d) {
    return `<div class="pl-box-h"><h2 id="pl-dh">Detail</h2></div>
      <div class="pl-blk"><p>Klik op een onderdeel in de constructie, op de kaart of in het palet om te lezen wat het doet, waarom je het nodig hebt en welke fout er vaak mee gemaakt wordt.</p></div>`;
  }
  return `<div class="pl-box-h${gatBevinding ? " pl-det-h" : ""}"><h2 id="pl-dh">${esc(d.naam)}</h2>${gatBevinding
      ? `<span class="pl-pill pl-r">ontbreekt</span>` : `<span class="pl-pill pl-x">${GASTHEERKORT[d.gastheer]}</span>`}</div>
    <div class="pl-blk"><span class="pl-lab">Lange naam</span><p class="pl-big">${esc(d.lang)}</p></div>
    <div class="pl-blk"><span class="pl-lab">Wat het is</span><p>${esc(d.uitleg)}</p></div>
    <div class="pl-blk pl-why"><span class="pl-lab">Waarom</span><p>${esc(d.waarom)}</p></div>
    ${gatBevinding ? `<div class="pl-blk pl-fix"><span class="pl-lab">Bevinding</span>
      <p><b>Fout — ${esc(gatBevinding.kop.toLowerCase())}.</b> ${esc(gatBevinding.tekst)}</p>
      <p class="pl-mt8"><button type="button" class="pl-btn pl-btn-f pl-btn-s" data-actie="zetStop">${esc(gatBevinding.knop)}</button></p></div>` : ""}
    <div class="pl-blk pl-warn"><span class="pl-lab">Valkuil</span><p>${esc(d.valkuil)}</p></div>
    <div class="pl-blk"><p class="pl-mute pl-klein2">Hoort bij <a href="${link("begrippen", { id: d.bron })}">de kaart over ${esc(d.naam)}</a> · indicatief <span class="pl-mono">${d.bp} bp</span></p></div>`;
}

// ---------- uitslag ----------
function uitslagKop(r) {
  if (r.klaar) return "Dit plasmide klopt";
  const n = r.aantal;
  const delen = [n.fout && meervoud(n.fout, "fout", "fouten"), n.letop && `${n.letop} let op`, n.goed && `${n.goed} goed`, n.info && `${n.info} ter info`].filter(Boolean);
  return `Uitslag: ${delen.join(", ") || "niets te melden"}`;
}
function uitslagHtml(delen, opdId, r, gat) {
  const o = opdracht(opdId), n = r.aantal, tot = r.bevindingen.length || 1;
  return `<div class="pl-res-h">
      <div><h2 id="pl-u-kop" tabindex="-1">${esc(uitslagKop(r))}</h2>
      <p class="pl-mute pl-res-sub">Gecontroleerd tegen de opdracht ${esc(o.titel)}${o.gastheer ? `, gastheer ${esc(GASTHEERNAAM[o.gastheer])}` : ""}.</p></div>
      <div class="pl-tagrow">
        ${gat ? `<button type="button" class="pl-btn pl-btn-f" data-actie="naarFout">Ga naar de fout in de constructie</button>` : ""}
        <button type="button" class="pl-btn pl-btn-s" data-actie="controleer">Opnieuw controleren</button>
      </div>
    </div>
    <div class="pl-vdl">
      <div class="pl-vb" role="img" aria-label="Verdeling van de bevindingen: ${n.fout} fout, ${n.letop} let op, ${n.goed} goed, ${n.info} ter info">
        ${["fout", "letop", "goed", "info"].filter(s => n[s]).map(s => `<span class="pl-v-${s}" style="width:${n[s] / tot * 100}%">${n[s]}</span>`).join("")}
      </div>
      <ul class="pl-vkey">${["fout", "letop", "goed", "info"].map(s => `<li><span class="pl-vk pl-v-${s}" aria-hidden="true"></span>${BEVINDING[s]} <span class="pl-mono">${n[s]}</span></li>`).join("")}</ul>
    </div>
    <div class="tabelwrap pl-tw"><table class="pl-reg">
      <caption class="pl-mute">${meervoud(r.bevindingen.length, "bevinding", "bevindingen")}${n.fout ? ", de fouten eerst" : ""}.</caption>
      <thead><tr><th scope="col">Status</th><th scope="col">Bevinding</th><th scope="col">Wat het betekent</th><th scope="col">Lesstof</th></tr></thead>
      <tbody>${r.bevindingen.map(b => `<tr class="pl-b-${b.soort}${b.soort === "fout" ? " pl-bad" : ""}">
        <td class="pl-stc"><span class="pl-pill pl-${PILL[b.soort]}">${BEVINDING[b.soort]}</span></td>
        <td class="pl-ttl">${esc(b.kop)}</td>
        <td class="pl-txt">${esc(b.tekst)}${gat && b.kop === gat.kop ? ` <button type="button" class="pl-btn pl-btn-q pl-btn-s" data-actie="zetStop">${esc(gat.knop)}</button>` : ""}</td>
        <td class="pl-lnk">${b.bron ? `<a href="${link("begrippen", { id: b.bron })}">kaart<span class="visually-hidden"> over ${esc(b.kop)}</span></a>` : ""}</td>
      </tr>`).join("")}</tbody>
    </table></div>
    <p class="pl-rfoot"><span>Constructie: <b>${esc(delen.map(d => d.naam).join(" · ") || "leeg")}</b></span><span>Totale lengte <b>${somBp(delen)} bp</b></span></p>`;
}
const uitslagLeeg = `<div class="pl-res-h"><div><h2>Uitslag</h2>
  <p class="pl-mute pl-res-sub">Nog niet gecontroleerd. Klik op Controleer plasmide; de bevindingen en eventuele fouten verschijnen dan hier, in de constructie en op de kaart.</p></div></div>`;

// ---------- naslag ----------
const naslagHtml = () => `<summary>${CHEV}Naslag: alle onderdelen<span class="pl-sum">${ONDERDELEN.length} onderdelen in ${SOORTEN.length} soorten, met valkuil en kaart</span></summary>
  <div class="tabelwrap pl-tw"><table class="pl-reg">
    <caption class="pl-mute">Per soort, met uitleg, valkuil en de kaart waar het bij hoort.</caption>
    <thead><tr><th scope="col">Onderdeel</th><th scope="col">bp</th><th scope="col">Gastheer</th><th scope="col">Uitleg</th><th scope="col">Valkuil</th><th scope="col">Kaart</th></tr></thead>
    <tbody>${SOORTEN.map(s => `<tr class="pl-gh"><th colspan="6" scope="colgroup">${esc(s.naam)} — ${esc(SOORTNOTE[s.id].replace(/\.$/, "").toLowerCase())}</th></tr>
      ${ONDERDELEN.filter(o => o.soort === s.id).map(o => `<tr><td class="pl-nmc">${esc(o.naam)}</td><td class="pl-bpc">${o.bp}</td>
        <td><span class="pl-tag">${GASTHEERKORT[o.gastheer]}</span></td><td>${esc(o.uitleg)}</td><td>${esc(o.valkuil)}</td>
        <td><a href="${link("begrippen", { id: o.bron })}">kaart<span class="visually-hidden"> over ${esc(o.naam)}</span></a></td></tr>`).join("")}`).join("")}
    </tbody></table></div>`;

// ---------- scherm ----------
export default {
  async mount({ main, params, signal, zetUpdate }) {
    const m = app.mod;
    const alles = laadStaat(m.id);
    let opdId = OPDRACHTEN.some(o => o.id === params.opdracht) ? params.opdracht : "ecoli";
    let ids = alles[opdId] ? [...alles[opdId]] : [];
    let sel = -1, uitslag = false, gatGekozen = false;

    main.innerHTML = `<div class="pl-pagina">
      <div class="pl-head">
        <div>
          <h1 style="view-transition-name:titel">Plasmidebouwer</h1>
          <p class="pl-mute pl-sub"><span style="view-transition-name:mod-${esc(m.id)}">${esc(m.titel)}</span> · les 2, 4 en 5 · zet zelf een plasmide in elkaar en laat het nakijken</p>
        </div>
        <div class="pl-tools"><span id="pl-status" class="pl-tagrow"></span>
          <button type="button" class="pl-btn" data-actie="naslag">Naslag onderdelen</button></div>
      </div>

      <section class="pl-box" aria-labelledby="pl-oh">
        <div class="pl-box-h"><h2 id="pl-oh">Opdracht</h2><span class="pl-mute pl-klein2">Eén opdracht tegelijk. De bouw blijft bewaard per opdracht.</span></div>
        <div class="pl-asg" role="group" aria-labelledby="pl-oh">
          ${OPDRACHTEN.map(o => `<button type="button" class="pl-ab" data-actie="kiesOpdracht" data-id="${o.id}" aria-pressed="false">${esc(o.kort)}</button>`).join("")}
        </div>
      </section>

      <section class="pl-task" aria-labelledby="pl-th" id="pl-opdracht"></section>

      <section class="pl-con" aria-labelledby="pl-c-kop">
        <div class="pl-con-h">
          <div class="pl-tagrow"><h2 id="pl-c-kop">Constructie in leesrichting</h2><span id="pl-con-pills" class="pl-tagrow"></span></div>
          <span class="pl-mute pl-klein2">Totale lengte <span class="pl-bpt" id="pl-con-bp"></span></span>
        </div>
        <div class="pl-scroll" id="pl-lineair"></div>
        <ul class="pl-con-leg" aria-label="Kleuren van de soorten">
          ${SOORTEN.map(s => `<li><span class="pl-sw pl-s-${s.id}" aria-hidden="true"></span>${esc(s.naam)}</li>`).join("")}
        </ul>
        <div class="pl-con-w"><p class="pl-hint"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M7 6v4M7 3.6v.8" stroke="currentColor" stroke-width="1.6"/></svg><span>De ORI en de selectiemarker mogen overal op de cirkel staan; bij de rest telt de volgorde.</span></p></div>
        <div class="pl-con-w">
          <h3 id="pl-kies-h" class="pl-kies-h">Kies een onderdeel om te verplaatsen of te verwijderen</h3>
          <div class="pl-parts" role="group" aria-labelledby="pl-kies-h" id="pl-strip"></div>
        </div>
        <div class="pl-con-act">
          <div class="pl-grp">
            <button type="button" class="pl-btn pl-btn-s" data-actie="links" id="pl-links">← Naar links</button>
            <button type="button" class="pl-btn pl-btn-s" data-actie="rechts" id="pl-rechts">Naar rechts →</button>
            <button type="button" class="pl-btn pl-btn-s pl-btn-w" data-actie="weg" id="pl-weg">Verwijderen</button>
          </div>
          <div class="pl-grp">
            <span id="pl-fixplek"></span>
            <button type="button" class="pl-btn pl-btn-p" data-actie="controleer">Controleer plasmide</button>
            <button type="button" class="pl-btn pl-btn-s" data-actie="voorbeeld">Toon een goed antwoord</button>
            <button type="button" class="pl-btn pl-btn-s pl-btn-q" data-actie="leeg">Leeg maken</button>
          </div>
        </div>
      </section>

      <div class="pl-duo">
        <section class="pl-box" aria-labelledby="pl-kh">
          <div class="pl-box-h"><h2 id="pl-kh">Plasmidekaart</h2><span class="pl-mono pl-mute pl-klein" id="pl-kaart-meta"></span></div>
          <div class="pl-map-w">
            <div id="pl-kaart"></div>
            <ul class="pl-legend" aria-label="Kleuren op de kaart">
              ${SOORTEN.map(s => `<li><span class="pl-sw pl-s-${s.id}" aria-hidden="true"></span>${esc(s.naam.toLowerCase())}</li>`).join("")}
              <li id="pl-leg-gat" hidden><span class="pl-sw pl-sw-gat" aria-hidden="true"></span>hier mist iets</li>
            </ul>
          </div>
          <div class="pl-mstat" id="pl-mstat" hidden></div>
        </section>
        <section class="pl-res" id="pl-uitslag" aria-labelledby="pl-u-kop"></section>
      </div>

      <div class="pl-pair">
        <section class="pl-box" aria-labelledby="pl-ph">
          <div class="pl-box-h"><h2 id="pl-ph">Onderdelen</h2><span class="pl-pill pl-b">${SOORTEN.length} soorten</span></div>
          ${paletHtml()}
        </section>
        <aside class="pl-box pl-det" id="pl-detail" aria-labelledby="pl-dh"></aside>
      </div>

      <details class="pl-box pl-ref" id="pl-naslag">${naslagHtml()}</details>
    </div>`;

    const opdrachtKaart = $("#pl-opdracht", main), lineairVak = $("#pl-lineair", main), stripVak = $("#pl-strip", main);
    const kaartVak = $("#pl-kaart", main), detailVak = $("#pl-detail", main), uitslagVak = $("#pl-uitslag", main);
    const delenNu = () => ids.map(onderdeel).filter(Boolean);
    const bewaar = () => { alles[opdId] = [...ids]; bewaarStaat(m.id, alles); };

    // Na controleren: waar hoort het ontbrekende stopcodon? (alleen bij een open leesraam én een fout)
    function zoekGat(delen, r) {
      if (!uitslag || !r || !r.aantal.fout) return null;
      const open = leesramen(delen).find(x => x.open);
      if (!open) return null;
      const bev = r.bevindingen.find(b => b.soort === "fout" && /stopcodon/i.test(b.kop)) || r.bevindingen.find(b => b.soort === "fout");
      return { na: open.tot, kop: bev.kop, tekst: bev.tekst, knop: `Zet stop na ${delen[open.tot].naam}` };
    }

    function tekenOpdracht() {
      const o = opdracht(opdId);
      for (const b of main.querySelectorAll("[data-actie=kiesOpdracht]")) b.setAttribute("aria-pressed", String(b.dataset.id === opdId));
      opdrachtKaart.innerHTML = `
        <div class="pl-card-h"><div class="pl-tagrow"><span class="pl-pill pl-x">opdrachtkaart</span></div>
          <span class="pl-pill pl-b">${o.gastheer ? GASTHEERPILL[o.gastheer] : "vrij"}</span></div>
        <div class="pl-task-b">
          <h2 class="pl-ttitle" id="pl-th">${esc(o.titel)}</h2>
          <p class="pl-ttext">${esc(o.vraag)}</p>
          <p class="pl-tmeta">${o.gastheer ? `<span>Gastheer: <b>${esc(GASTHEERNAAM[o.gastheer])}</b></span>` : ""}<span>Doel: <b>${o.doel === "klonering" ? "klonering" : o.doel === "expressie" ? "eiwitexpressie" : "vrij"}</b></span></p>
        </div>`;
    }

    function teken() {
      const delen = delenNu();
      const r = uitslag ? controleer(ids, opdId) : null;
      const gat = zoekGat(delen, r);
      if (!gat) gatGekozen = false;
      const bp = somBp(delen);

      // kop: status-pillen pas na controleren
      $("#pl-status", main).innerHTML = r ? `${r.klaar ? `<span class="pl-pill pl-g">klopt</span>` : r.aantal.fout ? `<span class="pl-pill pl-r">${meervoud(r.aantal.fout, "fout", "fouten")}</span>` : ""}<span class="pl-pill pl-x">gecontroleerd</span>` : "";
      $("#pl-con-pills", main).innerHTML = `<span class="pl-pill pl-x">${meervoud(delen.length, "onderdeel", "onderdelen")}</span>${gat ? `<span class="pl-pill pl-r">stopcodon ontbreekt</span>` : ""}`;
      $("#pl-con-bp", main).textContent = `${bp} bp`;

      lineairVak.innerHTML = delen.length ? lineairSvg(delen, sel, gat)
        : `<p class="pl-leeg">Nog niets geplaatst. Kies hieronder een onderdeel in het palet; het komt achter het onderdeel dat je geselecteerd hebt, of anders aan het eind.</p>`;

      const knoppen = delen.map((d, i) => `<button type="button" class="pl-part pl-chip pl-s-${d.soort}" data-actie="kiesDeel" data-i="${i}" aria-pressed="${i === sel && !gatGekozen}" title="${esc(d.lang)}">${esc(d.naam)} <span class="pl-bp">${d.bp}</span><span class="visually-hidden">, ${esc(d.lang)}, plek ${i + 1} van ${delen.length}</span></button>`);
      if (gat) knoppen.splice(gat.na + 1, 0, `<button type="button" class="pl-part pl-miss" id="pl-gat" data-actie="kiesGat" aria-pressed="${gatGekozen}" aria-label="Open plek na ${esc(delen[gat.na].naam)}: hier hoort het stopcodon">stop? <span class="pl-bp">hier</span></button>`);
      stripVak.innerHTML = knoppen.join("") || `<p class="pl-leeg">Nog geen onderdelen.</p>`;

      $("#pl-fixplek", main).innerHTML = gat ? `<button type="button" class="pl-btn pl-btn-f" data-actie="zetStop">${esc(gat.knop)}</button>` : "";
      for (const [knop, uit] of [["#pl-links", sel <= 0], ["#pl-rechts", sel < 0 || sel >= delen.length - 1], ["#pl-weg", sel < 0 || gatGekozen]]) $(knop, main).disabled = uit;

      kaartVak.innerHTML = kaartSvg(delen, gatGekozen ? -1 : sel, gat);
      $("#pl-kaart-meta", main).textContent = `${bp} bp · ${meervoud(delen.length, "onderdeel", "onderdelen")}`;
      $("#pl-leg-gat", main).hidden = !gat;
      const mstat = $("#pl-mstat", main);
      mstat.hidden = !r;
      mstat.classList.toggle("pl-mstat-fout", !!(r && r.aantal.fout));
      mstat.innerHTML = r ? `<span>Totale lengte <b>${bp} bp</b></span>${r.aantal.fout
        ? `<span>${meervoud(r.aantal.fout, "fout", "fouten")}: <b>${esc(r.bevindingen.filter(b => b.soort === "fout").map(b => b.kop.toLowerCase()).join(", "))}</b></span>${gat ? `<button type="button" class="pl-btn pl-btn-s pl-btn-w" data-actie="zetStop">${esc(gat.knop)}</button>` : ""}`
        : `<span>geen fouten</span>`}` : "";

      uitslagVak.classList.toggle("pl-res-fout", !!(r && r.aantal.fout));
      uitslagVak.classList.toggle("pl-res-goed", !!(r && r.klaar));
      uitslagVak.innerHTML = r ? uitslagHtml(delen, opdId, r, gat) : uitslagLeeg;

      for (const el of main.querySelectorAll("[data-hl]")) {
        const mis = gat && el.dataset.hl === "stop";
        el.textContent = mis ? "ontbreekt" : GASTHEERKORT[onderdeel(el.dataset.hl).gastheer];
        el.classList.toggle("pl-hl-mis", !!mis);
        el.closest(".pl-part").classList.toggle("pl-miss", !!mis);
      }
      detailVak.innerHTML = gatGekozen ? detailHtml(onderdeel("stop"), gat) : detailHtml(delen[sel], null);
    }

    // Kies je een onderdeel, dan klapt zijn soort in het palet open (als je hem had dichtgeklapt).
    const openGroep = soort => { const d = main.querySelector(`.pl-pgrp[data-soort="${soort}"]`); if (d) d.open = true; };

    function wijzig(nieuw, nieuweSel = sel) {
      ids = nieuw;
      sel = Math.min(nieuweSel, ids.length - 1);
      gatGekozen = false;
      bewaar();
      teken();
    }
    function verwissel(stap) {
      if (sel < 0) return;
      const j = sel + stap;
      if (j < 0 || j >= ids.length) return;
      const kopie = [...ids];
      [kopie[sel], kopie[j]] = [kopie[j], kopie[sel]];
      wijzig(kopie, j);
      say(`${onderdeel(ids[j]).lang} staat nu op plek ${j + 1} van ${ids.length}`);
    }
    function wisselOpdracht(nieuw) {
      opdId = nieuw;
      ids = alles[opdId] ? [...alles[opdId]] : [];
      sel = -1; uitslag = false; gatGekozen = false;
      tekenOpdracht(); teken();
    }

    acties(main, {
      kiesOpdracht: el => {
        if (el.dataset.id === opdId) return;
        wisselOpdracht(el.dataset.id);
        zetParams({ opdracht: opdId });
        say(`Opdracht: ${opdracht(opdId).titel}`);
      },
      voegToe: el => {
        if (ids.length >= 40) { toast("Veertig onderdelen is wel genoeg."); return; }
        const plek = sel < 0 ? ids.length : sel + 1;
        const kopie = [...ids];
        kopie.splice(plek, 0, el.dataset.id);
        wijzig(kopie, plek);
        say(`${onderdeel(el.dataset.id).lang} toegevoegd op plek ${plek + 1}`);
      },
      kiesDeel: el => {
        sel = +el.dataset.i; gatGekozen = false;
        openGroep(onderdeel(ids[sel]).soort);
        teken();
        say(`${onderdeel(ids[sel]).lang} gekozen, plek ${sel + 1} van ${ids.length}. De uitleg staat naast het palet.`);
      },
      kiesGat: () => {
        const r = controleer(ids, opdId), gat = zoekGat(delenNu(), r);
        if (!gat) return;
        sel = gat.na; gatGekozen = true;
        openGroep("translatie");
        teken();
        $("#pl-gat", main)?.focus();
        say(`Open plek na ${onderdeel(ids[gat.na]).naam}: hier hoort het stopcodon. Een onderdeel uit het palet komt nu op deze plek.`);
      },
      zetStop: () => {
        const gat = zoekGat(delenNu(), controleer(ids, opdId));
        if (!gat) return;
        const kopie = [...ids];
        kopie.splice(gat.na + 1, 0, "stop");
        wijzig(kopie, gat.na + 1);
        say(`Stopcodon toegevoegd op plek ${gat.na + 2}. Controleer opnieuw om te zien of het nu klopt.`);
      },
      naarFout: () => { const g = $("#pl-gat", main); if (g) { g.scrollIntoView({ block: "center" }); g.focus({ preventScroll: true }); } },
      naslag: () => { const d = $("#pl-naslag", main); d.open = true; d.scrollIntoView({ block: "start" }); d.querySelector("summary").focus({ preventScroll: true }); },
      links: () => verwissel(-1),
      rechts: () => verwissel(1),
      weg: () => {
        if (sel < 0) return;
        const naam = onderdeel(ids[sel]).lang;
        const kopie = ids.filter((_, i) => i !== sel);
        wijzig(kopie, Math.min(sel, kopie.length - 1));
        say(`${naam} verwijderd`);
      },
      leeg: () => { if (ids.length) { uitslag = false; wijzig([], -1); say("Plasmide leeggemaakt"); } },
      voorbeeld: () => {
        uitslag = true;
        wijzig([...opdracht(opdId).voorbeeld], -1);
        toast("Dit is één goede oplossing; vaak kan het ook anders.");
      },
      controleer: () => {
        uitslag = true;
        teken();
        const r = controleer(ids, opdId);
        const kop = $("#pl-u-kop", main);
        kop?.focus();
        if (r.klaar) confetti(kop);
      }
    }, signal);

    tekenOpdracht();
    teken();

    // Een link met ?opdracht=… wisselt zonder het scherm opnieuw op te bouwen.
    zetUpdate(p => {
      const nieuw = OPDRACHTEN.some(o => o.id === p.opdracht) ? p.opdracht : opdId;
      if (nieuw !== opdId) wisselOpdracht(nieuw);
    });
  }
};
