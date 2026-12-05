// Gedeelde stukjes van de PPO-vleugel (Eisen, Bewijsstukken, Deadlines): het pijlerbord en de
// statuslabels. Alleen opmaak; de cijfers komen uit src/domain/ppo.js.
import { esc } from "../domain/text.js";
import { pijlersVan, alleOpdrachten, bewijsPerPijler } from "../domain/ppo.js";
import { app, laadAlleProjectData, ppoBewijs, opdrachtStatussen } from "../core/store.js";

// Getallen in een zin mono en vet, zoals in het ontwerp ("<b>2</b> bewijsstukken binnen.").
export const metGetallen = tekst => esc(tekst).replace(/\d+/g, "<b>$&</b>");

// De regel onder een pijlerkop.
export const pijlerRegel = ({ binnen, onderweg }) => binnen.length
  ? `${binnen.length} ${binnen.length === 1 ? "bewijsstuk" : "bewijsstukken"} binnen${
      onderweg.length ? `, ${onderweg.length} nog onderweg` : ""}.`
  : onderweg.length
    ? `Nog niets binnen; ${onderweg.length} ${onderweg.length === 1 ? "stuk" : "stukken"} onderweg.`
    : "Nog niets aan deze pijler gehangen.";

export const pil = (soort, tekst) => `<span class="ppo-pill ppo-pill-${soort}">${esc(tekst)}</span>`;

// Label naast de pijlernaam: tekst en kleur zeggen hetzelfde, kleur is nooit het enige signaal.
export const pijlerPil = vak => !vak ? ""
  : vak.binnen.length ? pil("g", "bewijs binnen")
  : vak.onderweg.length ? pil("a", "nog onderweg")
  : pil("r", "nog geen bewijs");

// Status van een opdracht uit de projectvleugel.
export const statusPil = status => pil(
  status === "beoordeeld" ? "g" : status === "ingeleverd" ? "b" : status === "bezig" ? "a" : "x", status);

/** Eén vak van het pijlerbord. `vak` is null zolang het werk nog laadt of niet te laden was. */
export const pijlerVak = (pijler, vak, { vraag = true, extra = "" } = {}) => `
  <div class="ppo-pj${vak && !vak.gekoppeld.length ? " ppo-pj-leeg" : ""}">
    <div class="ppo-pj-h"><h3>${esc(pijler.naam)}</h3>${pijlerPil(vak)}</div>
    ${vraag && pijler.vraag ? `<p class="ppo-q">${esc(pijler.vraag)}</p>` : ""}
    ${vak ? `<p class="ppo-st">${metGetallen(pijlerRegel(vak))}</p>` : ""}
    ${extra}
  </div>`;

// Het bewijs per pijler uit het werk van alle modules. Lukt laden niet, dan null: het bord
// toont dan alleen de pijlers zonder stand, in plaats van een verzonnen stand.
export async function laadPijlerBewijs(ppo) {
  try {
    const perModule = await laadAlleProjectData();
    return bewijsPerPijler(pijlersVan(ppo), ppoBewijs(),
      alleOpdrachten(perModule, opdrachtStatussen(), app.modules));
  } catch { return null; }
}

// Kleine pictogrammen uit het ontwerp.
export const IC = {
  info: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7 6v4M7 4v.5" stroke="currentColor" stroke-width="1.4"/></svg>`,
  bron: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="10" height="12" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4.5 4.5h5M4.5 7h5M4.5 9.5h3" stroke="currentColor" stroke-width="1.3"/></svg>`,
  let: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 1.5l6 11H1z" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M7 5.5v3.5M7 10.3v.6" stroke="currentColor" stroke-width="1.4"/></svg>`,
  link: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M5.5 8.5l3-3M4 6.5L2.8 7.7a2.1 2.1 0 0 0 3 3L7 9.5M10 7.5l1.2-1.2a2.1 2.1 0 0 0-3-3L7 4.5" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  geenDatum: `<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="1.5" y="2.5" width="11" height="10" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M1.5 5.5h11M4.5 1v3M9.5 1v3M5 8l4 3M9 8l-4 3" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`,
  vink: `<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5l2.5 2.5L10 3" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`
};
