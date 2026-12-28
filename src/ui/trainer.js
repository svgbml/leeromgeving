// Gedeeld scherm van de trainers (94, 95, 96, 98 en het oefendeel van 97): één opgave tegelijk, meteen
// nagekeken met uitleg. Fout beantwoorde opgaven komen vaker terug en zijn apart te oefenen.
// Een opgave: { vraag (html), beeld?, beeldNa?, opties|invoer|wijs, juist, uitleg, bron? }. Alle html komt uit eigen code.
// Bij `wijs` tik je iets aan in het beeld: knoppen met data-actie="trwijs" en data-w; `wijs.goed` is de lijst met juiste waarden.
import { esc } from "../domain/text.js";
import { goedGerekend } from "../domain/rekenen.js";
import { kiesOpgave, kijkNaTekst, foutKeys } from "../domain/trainers/kern.js";
import { trainerStand, noteerTrainer, wisTrainer } from "../core/store.js";
import { $, acties, say } from "../core/dom.js";
import { zetParams } from "../core/router.js";
import { dialoog } from "./kaart-extra.js";

const LETTERS = "ABCDEFGH";

// Zet een oefenblok in `vak`. `filters`: [{ naam, label, opties: [[waarde, tekst]], past(p, waarde) }].
export function oefenblok(vak, { id, pool, filters = [], params = {}, signal, naTekenen, extra = {}, onthoud = true }) {
  const kies = Object.fromEntries(filters.map(f => [f.naam, f.opties.some(([v]) => v === params[f.naam]) ? params[f.naam] : f.opties[0][0]]));
  let alleenFouten = params.fouten === "1", p = null, v = null, klaar = false, vorige = null, goed = 0, totaal = 0, rij = 0;
  const stand = () => trainerStand(id);
  const gefilterd = () => pool.filter(x => filters.every(f => f.past(x, kies[f.naam])));

  vak.innerHTML = `<section class="tr-box tr-oef" aria-label="Oefenen">
    <div class="tr-balk"><div class="tr-velden">${filters.map(f => `<label>${esc(f.label)}<select data-wijzig="trfilter" data-naam="${f.naam}">${f.opties.map(([w, t]) => `<option value="${esc(w)}"${w === kies[f.naam] ? " selected" : ""}>${esc(t)}</option>`).join("")}</select></label>`).join("")}</div>
      <label class="tr-vink"><input type="checkbox" data-wijzig="trfouten"${alleenFouten ? " checked" : ""}> <span class="tr-foutn"></span></label></div>
    <div class="tr-opgave" aria-live="off"></div>
    <div class="tr-voet"><span class="tr-stand" role="status"></span><button type="button" class="tr-link" data-actie="trwis">Stand wissen</button></div>
  </section>`;
  const op = $(".tr-opgave", vak);

  function telling() {
    const lijst = gefilterd(), s = stand().items, gedaan = lijst.filter(x => s[x.key]).length, fout = foutKeys(stand(), lijst).length;
    $(".tr-foutn", vak).textContent = `Alleen wat fout ging (${fout})`;
    $(".tr-stand", vak).textContent = `Deze keer ${goed} van ${totaal} goed${rij > 1 ? `, ${rij} op rij` : ""} · ${gedaan} van ${lijst.length} soorten opgaven gezien`;
    $("[data-actie=trwis]", vak).hidden = !Object.keys(s).length;
  }
  function nieuw(focus = true) {
    if (!vak.isConnected) return;
    p = kiesOpgave(gefilterd(), stand(), Math.random, { alleenFouten, vorige });
    klaar = false; telling();
    if (!p) {
      op.innerHTML = `<p class="tr-leeg">${gefilterd().length ? "Geen fouten meer in deze keuze." : "Deze combinatie heeft geen opgaven."}</p><button type="button" class="tr-btn tr-btn-p" data-actie="tralles">Oefen alles</button>`;
      if (focus) $("button", op).focus();
      return;
    }
    v = p.maak(Math.random); vorige = p.key;
    op.innerHTML = `<h2 class="tr-vraag" tabindex="-1">${v.vraag}</h2>
      ${v.beeld ? `<div class="tr-beeld">${v.beeld}</div>` : ""}
      ${v.opties ? `<div class="tr-opts${v.beeldOpties ? " tr-opts-beeld" : ""}" role="group" aria-label="Antwoorden">${v.opties.map((o, i) =>
        `<button type="button" class="tr-opt" data-actie="trkies" data-i="${i}"><span class="tr-letter" aria-hidden="true">${LETTERS[i]}</span><span class="tr-optt">${o}</span></button>`).join("")}</div>`
        : v.wijs ? `<button type="button" class="tr-btn" data-actie="trweet">Weet ik niet</button>`
        : `<form class="tr-invoer" autocomplete="off"><label>${esc(v.invoer.label || "Antwoord")}<span class="tr-inrij"><input name="a" ${v.invoer.soort === "getal" ? 'inputmode="text"' : ""} autocapitalize="off" autocorrect="off" spellcheck="false">${v.invoer.eenheid ? `<span class="tr-eenheid">${esc(v.invoer.eenheid)}</span>` : ""}</span></label>
          <button class="tr-btn tr-btn-p">Nakijken</button><button type="button" class="tr-btn" data-actie="trweet">Weet ik niet</button></form>`}
      <div class="tr-uit" role="status"></div>`;
    naTekenen?.(op, v, false);
    if (focus) (v.invoer ? $("input", op) : $(".tr-vraag", op)).focus({ preventScroll: true });
  }
  function uitslag(ok, extraTekst = "") {
    klaar = true; totaal++; if (ok) { goed++; rij++; } else rij = 0;
    if (onthoud) noteerTrainer(id, p.key, ok);
    if (v.beeldNa) { const b = $(".tr-beeld", op); if (b) b.innerHTML = v.beeldNa; else $(".tr-vraag", op).insertAdjacentHTML("afterend", `<div class="tr-beeld">${v.beeldNa}</div>`); }
    const juist = v.invoer && `${esc(v.invoer.antwoord).replace(/\^(-?\d+)/, (_, m) => `<sup>${m.replace("-", "−")}</sup>`)}${v.invoer.eenheid ? ` ${esc(v.invoer.eenheid)}` : ""}`;
    $(".tr-uit", op).innerHTML = `<div class="tr-res ${ok ? "ok" : "no"}"><p class="tr-oordeel"><b>${ok ? "Goed" : "Fout"}</b>${ok && !extraTekst ? "" : extraTekst ? ` · ${extraTekst}` : v.invoer ? ` · juist is ${juist}` : ""}</p>
      ${v.uitleg ? `<div class="tr-uitleg">${v.uitleg}</div>` : ""}${v.bron ? `<p class="tr-bron">${v.bron}</p>` : ""}</div>
      <button type="button" class="tr-btn tr-btn-p" data-actie="trvolgende">Volgende</button>`;
    telling(); naTekenen?.(op, v, true);
    $("[data-actie=trvolgende]", op).focus({ preventScroll: true });
    $(".tr-uit", op).scrollIntoView({ block: "nearest" });
  }
  function kiesOptie(i) {
    if (klaar || !v?.opties || i >= v.opties.length) return;
    [...op.querySelectorAll(".tr-opt")].forEach((b, j) => {
      b.disabled = true;
      if (j === v.juist) b.classList.add("ok"); else if (j === i) b.classList.add("no");
      const merk = j === v.juist ? "juist" : j === i ? "jouw antwoord" : "";
      if (merk) b.insertAdjacentHTML("beforeend", `<span class="tr-merk">${merk}</span>`);
      if (v.optieNamen) $(".tr-optt", b).insertAdjacentHTML("beforeend", `<span class="tr-optnaam">${esc(v.optieNamen[j])}</span>`);
    });
    uitslag(i === v.juist);
  }
  function kijkNa(tekst) {
    const inv = v.invoer;
    if (inv.soort === "getal") return uitslag(goedGerekend(tekst.replace(/^\+/, ""), inv.getal, inv.marge ?? 0.02, inv.eenheid));
    const o = kijkNaTekst(tekst, [inv.antwoord, ...(inv.ook || [])], { code: inv.soort === "code" });
    uitslag(o !== "fout", o === "bijna" ? `let op de spelling: ${esc(inv.antwoord)}` : "");
  }
  function wijsAan(w) {
    if (klaar || !v?.wijs) return;
    for (const b of op.querySelectorAll("[data-w]")) {
      const juist = v.wijs.goed.includes(b.dataset.w);
      b.setAttribute("aria-disabled", "true");
      if (juist) b.classList.add("ok"); else if (b.dataset.w === w) b.classList.add("no");
      if (juist || b.dataset.w === w) b.setAttribute("aria-label", `${b.getAttribute("aria-label")}, ${juist ? "hier ging het mis" : "jouw antwoord"}`);
    }
    const t = $("[data-actie=trweet]", op); if (t) t.hidden = true;
    uitslag(v.wijs.goed.includes(w), w && !v.wijs.goed.includes(w) ? `je koos ${esc(w)}, het is ${esc(v.wijs.tekst)}` : esc(v.wijs.tekst));
  }
  const params_ = () => zetParams({ ...extra.params?.(), ...Object.fromEntries(filters.map(f => [f.naam, kies[f.naam] === f.opties[0][0] ? "" : kies[f.naam]])), fouten: alleenFouten ? "1" : "" });

  op.addEventListener("submit", e => {
    e.preventDefault();
    if (klaar) return;
    const inp = $("input", op), t = inp.value.trim();
    if (!t) return inp.focus();
    inp.readOnly = true; for (const b of op.querySelectorAll(".tr-invoer button")) b.disabled = true;
    kijkNa(t);
  }, { signal });
  acties(vak, {
    trkies: el => kiesOptie(+el.dataset.i), trvolgende: () => nieuw(),
    trwijs: el => wijsAan(el.dataset.w),
    trweet: () => { if (v.wijs) return wijsAan(""); $("input", op).readOnly = true; for (const b of op.querySelectorAll(".tr-invoer button")) b.disabled = true; uitslag(false); },
    tralles: () => { alleenFouten = false; if (!gefilterd().length) for (const s of vak.querySelectorAll("[data-wijzig=trfilter]")) { s.selectedIndex = 0; kies[s.dataset.naam] = s.value; } $("[data-wijzig=trfouten]", vak).checked = false; params_(); nieuw(); },
    trfilter: el => { kies[el.dataset.naam] = el.value; vorige = null; params_(); nieuw(false); },
    trfouten: el => { alleenFouten = el.checked; vorige = null; params_(); nieuw(false); },
    trwis: () => {
      const d = dialoog(`<h2 class="kop0">Stand wissen</h2><p>De stand van deze trainer verdwijnt, ook op je andere apparaten zodra die synchroniseren. Je flashcards en toetsen blijven staan.</p><button type="button" class="tr-btn tr-btn-p" id="tr-wisja">Wis de stand</button>`);
      $("#tr-wisja", d).addEventListener("click", () => { wisTrainer(id); goed = totaal = rij = 0; d.close(); nieuw(false); say("Stand gewist"); });
    },
    ...extra.acties
  }, signal);
  // Pijltjestoetsen in een raster van aanwijsbare vakjes; er zit steeds één vakje in de tabvolgorde.
  op.addEventListener("keydown", e => {
    const nu = e.target.closest?.("[data-w]"), n = +nu?.parentElement.dataset.kolommen, stap = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -n, ArrowDown: n }[e.key];
    if (!nu || !n || !stap) return;
    e.preventDefault();
    const alle = [...op.querySelectorAll("[data-w]")], i = alle.indexOf(nu), doel = alle[i + stap];
    if (!doel || (Math.abs(stap) === 1 && Math.floor(i / n) !== Math.floor((i + stap) / n))) return;
    nu.tabIndex = -1; doel.tabIndex = 0; doel.focus();
  }, { signal });
  document.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.("input,select,textarea,dialog") || document.querySelector("dialog[open]")) return;
    const i = "12345678".indexOf(e.key);
    if (i >= 0 && v?.opties && !klaar) { e.preventDefault(); kiesOptie(i); }
    else if (e.key === "Enter" && klaar && !e.target.closest?.("button,a,summary")) { e.preventDefault(); nieuw(); }
  }, { signal });
  nieuw(false);
  return { nieuw };
}

export const trKop = (titel, sub) => `<header class="tr-head"><h1 style="view-transition-name:titel">${esc(titel)}</h1><p class="tr-sub">${sub}</p></header>`;
export const trBronnen = lijst => `<section class="tr-box tr-bronnen" aria-labelledby="tr-bronkop"><h2 id="tr-bronkop">Bronnen</h2><ul>${lijst.map(b => `<li>${b}</li>`).join("")}</ul></section>`;
