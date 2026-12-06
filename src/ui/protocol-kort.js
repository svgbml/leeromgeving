// Kort protocol bovenaan, volledige handleiding eronder (Lab › Protocollen en Project › Protocollen).
// Het korte protocol is een lijst stappen met "Tip:"-regels ertussen, naast de handleiding in de kluis:
// data/protocollen/<module>-NN.kort.md. Geen afvinkvakjes en niets selecteerbaars: gewone opsomming.
// Ontbreekt het korte bestand, dan staat alleen de handleiding er, zoals vroeger.
import { haal } from "../core/kluis.js";
import { markdown } from "../domain/markdown.js";

const cache = new Map();
export function laadKort(pad) {
  const kort = pad.replace(/\.md$/, ".kort.md");
  // Mislukt het (offline, of geen kort protocol), dan de volgende keer opnieuw proberen.
  if (!cache.has(kort)) cache.set(kort, haal(kort).then(markdown).then(d => d.html).catch(() => { cache.delete(kort); return null; }));
  return cache.get(kort);
}

// Tips herkenbaar maken: een opsommingsregel die met "Tip:" of "Let op:" begint krijgt een eigen klasse.
const metTips = html => html.replace(/<li>(\s*<strong>(?:Tip|Let op):?<\/strong>)/g, '<li class="pk-tip">$1');

/**
 * @param {string|null} kortHtml  Het korte protocol (of null).
 * @param {string} volHtml        De volledige handleiding.
 * @param {string} volKlasse      Klassen voor de handleidingtekst (opmaak en e2e-hooks van de view).
 */
export function protocolBlok(kortHtml, volHtml, volKlasse) {
  if (!kortHtml) return `<div class="${volKlasse}">${volHtml}</div>`;
  return `<div class="pk-kort">${metTips(kortHtml)}</div>
    <details class="pk-vol"><summary>Volledige handleiding: achtergrond, tabellen en afbeeldingen</summary>
      <div class="${volKlasse}">${volHtml}</div></details>`;
}
