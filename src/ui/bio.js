// Gedeelde onderdelen van het kopje Bio-informatica: laden, de kop, de tags en het filter
// verplicht/optioneel. De drie schermen (Lessen, Opdrachten, Oefenen) bouwen hierop.
import { esc } from "../domain/text.js";
import { markdown, slug } from "../domain/markdown.js";
import { deelVerslag, metAanvullingen, deelOpdrachten, TAGS } from "../domain/bio.js";
import { app, laadVleugelData } from "../core/store.js";

const tekstCache = new Map();
const laadTekst = pad => {
  if (!tekstCache.has(pad)) tekstCache.set(pad, fetch(pad).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })
    .catch(e => { tekstCache.delete(pad); throw e; }));
  return tekstCache.get(pad);
};

// Het vleugelbestand plus het opgeknipte verslag van de lessen uit dat bestand.
export async function laadBio(m) {
  const cfg = await laadVleugelData(m, "bio");
  const md = m.verslag ? await laadTekst(m.verslag) : "";
  return { cfg, lessen: metAanvullingen(deelVerslag(md, cfg), cfg.aanvullingen) };
}

// De opdrachten met stappenplan en uitwerking: hetzelfde bestand als de theorietab Bioinformatica.
export const bioinformaticaPad = m => m?.verslag ? m.verslag.replace(/\.md$/, ".bioinformatica.md") : "";
export async function laadOpdrachten(m) {
  const pad = bioinformaticaPad(m);
  return deelOpdrachten(pad ? await laadTekst(pad) : "");
}

// De moduledata (kaarten, lessen) is voor deze schermen niet nodig om te tekenen, wel voor de
// knoppen naar flashcards en oefentoets. Wachten tot de app hem heeft, zoals Verslag doet.
export async function moduleData(signal) {
  for (let i = 0; i < 200 && !app.laden && !signal?.aborted; i++) await new Promise(r => setTimeout(r, 25));
  try { await app.laden; } catch {}
  return app.data;
}

// "Les 11 – Biologische databases" zoals de kaarten hem noemen (de filters op flashcards en toets).
export const lesNaam = (data, nr) => {
  const l = (data?.lessen || []).find(x => x.nr === nr);
  return l ? `Les ${l.nr} – ${l.titel}` : "";
};

export const tagPil = (tag, lang = true) => tag && TAGS[tag]
  ? `<span class="bi-tag bi-tag-${tag}" title="${esc(TAGS[tag].uitleg)}">${esc(lang ? TAGS[tag].lang : TAGS[tag].kort)}</span>` : "";

export const kop = (titel, m, uitleg) => `<header class="bi-head">
  <h1 style="view-transition-name:titel">${esc(titel)}</h1>
  <p class="bi-sub">Bio-informatica · ${esc(m?.titel || "")} · lessen 11 t/m 14 en de eindopdracht</p>
  ${uitleg ? `<p class="bi-intro">${uitleg}</p>` : ""}
</header>`;

// Uitleg van de twee tags, met het filter erbij. `toon`: alles | verplicht | zelf.
export function filterBalk(toon = "alles") {
  const knop = (w, t) => `<button type="button" class="bi-chip" data-toon="${w}" aria-pressed="${toon === w}">${t}</button>`;
  return `<div class="bi-filter" role="group" aria-label="Wat wil je zien">
    <span class="bi-filter-k">Toon</span>
    ${knop("alles", "Alles")}${knop("verplicht", "Alleen verplicht")}${knop("zelf", "Alleen optioneel")}
    <span class="bi-filter-uitleg">${tagPil("verplicht")} uit de officiële les · ${tagPil("zelf")} zelf gemaakt, niet van de opleiding</span>
  </div>`;
}

// Zet het filter op de pagina en houdt de knoppen bij. De CSS verbergt wat niet getoond wordt.
export function zetFilter(root, toon) {
  const w = ["verplicht", "zelf"].includes(toon) ? toon : "alles";
  root.dataset.toon = w;
  root.querySelectorAll(".bi-chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.toon === w)));
  return w;
}

// Eén stuk tekst (sectie, aanvulling of opdracht) met kop, tag en eventueel een noot.
export function sectieHtml({ kop: titel, md, tag, noot }, { id, niveau = 2, open = null } = {}) {
  const lijf = markdown(md || "").html;
  const kopHtml = `<h${niveau} class="bi-sec-t">${esc(titel)}</h${niveau}>${tagPil(tag)}`;
  if (open !== null) {
    return `<details class="bi-sec bi-uitklap" data-tag="${esc(tag || "")}"${id ? ` id="${esc(id)}"` : ""}${open ? " open" : ""}>
      <summary><span class="bi-sec-h">${kopHtml}</span></summary>
      ${noot ? `<p class="bi-noot">${esc(noot)}</p>` : ""}<div class="vs-txt bi-txt">${lijf}</div></details>`;
  }
  return `<section class="bi-sec" data-tag="${esc(tag || "")}"${id ? ` id="${esc(id)}"` : ""}>
    <div class="bi-sec-h">${kopHtml}</div>
    ${noot ? `<p class="bi-noot">${esc(noot)}</p>` : ""}<div class="vs-txt bi-txt">${lijf}</div></section>`;
}

export const sectieId = (les, kopTekst) => `bi-${les}-${slug(kopTekst)}`;

export const foutmelding = tekst => `<div class="bi-box"><p role="alert" class="bi-leeg">${esc(tekst)}</p></div>`;
