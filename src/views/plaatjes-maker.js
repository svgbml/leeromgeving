// De maker voor eigen plaatjes: kies, plak of sleep een afbeelding, teken een vlak over elke naam en typ die
// naam erbij. Alles blijft in de browser.
import { esc } from "../domain/text.js";
import { klemVak, vakUitPunten, watOntbreekt, nieuwId } from "../domain/plaatjes.js";
import { app } from "../core/store.js";
import { eigenPlaatjes, bewaarPlaatje, verwijderPlaatje } from "../core/plaatjes.js";
import { $, $$, acties, say, toast } from "../core/dom.js";
import { ga } from "../core/router.js";

const MAX = 1600; // langste zijde in pixels
// Niet-bewaard werk per plaatje: { p, begin }. Blijft staan als je even naar een andere pagina gaat.
const concepten = new Map();

// Opnieuw tekenen maakt de afbeelding kleiner en laat de gegevens van de camera (plaats, tijd) weg.
async function verklein(bestand) {
  if (!/^image\//.test(bestand?.type || "")) throw new Error("Dit is geen afbeelding.");
  const url = URL.createObjectURL(bestand);
  try {
    const img = new Image(); img.src = url;
    await img.decode().catch(() => { throw new Error("Deze afbeelding kan de browser niet openen. Probeer een JPG of PNG."); });
    // Een SVG zonder eigen maat heeft geen natuurlijke breedte.
    const w = img.naturalWidth || 1200, h = img.naturalHeight || 900, s = Math.min(1, MAX / Math.max(w, h));
    const c = Object.assign(document.createElement("canvas"), { width: Math.max(1, Math.round(w * s)), height: Math.max(1, Math.round(h * s)) });
    const x = c.getContext("2d");
    x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    // Tekeningen blijven scherp als PNG; foto's worden dan te groot en gaan als JPEG.
    const png = bestand.type === "image/jpeg" ? null : c.toDataURL("image/png");
    return { src: png && png.length < 1.5e6 ? png : c.toDataURL("image/jpeg", 0.88), b: c.width, h: c.height };
  } finally { URL.revokeObjectURL(url); }
}

export default async function maker({ main, id, signal }) {
  if (!concepten.has(id)) {
    const p = id === "nieuw" ? { id: nieuwId(), mod: app.mod.id, titel: "", les: 0, src: "", b: 0, h: 0, vlakken: [], t: 0 }
      : (await eigenPlaatjes().catch(() => [])).find(x => x.id === id);
    if (signal.aborted) return;
    if (!p) return ga("plaatjes");
    concepten.set(id, { p, begin: JSON.stringify(p) });
  }
  const { p, begin } = concepten.get(id), weg = () => concepten.delete(id);
  const bestaand = p.t > 0, lessen = m => (m === app.mod.id ? app.data.lessen || [] : []).slice().sort((a, b) => a.nr - b.nr);
  let volg = Math.max(0, ...p.vlakken.map(v => +(v.id.match(/^v(\d+)$/)?.[1] || 0)));

  const lesOpties = () => `<option value="0">Geen les</option>${lessen(p.mod).map(l => `<option value="${+l.nr}"${l.nr === p.les ? " selected" : ""}>Les ${+l.nr} – ${esc(l.titel)}</option>`).join("")}${
    p.les && !lessen(p.mod).some(l => l.nr === p.les) ? `<option value="${+p.les}" selected>Les ${+p.les}</option>` : ""}`;
  main.innerHTML = `<div class="fc pm">
    <div class="fc-head"><div><h1 class="fc-h1" style="view-transition-name:titel">${bestaand ? "Plaatje bewerken" : "Eigen plaatje maken"}</h1>
      <p class="fc-mute fc-sub">Het plaatje blijft in deze browser en wordt nergens naartoe gestuurd.</p></div></div>
    <section class="fc-box pm-kies" aria-labelledby="pm-1"><h2 id="pm-1">1. Afbeelding</h2>
      <p>Kies een bestand, plak een schermafbeelding met Ctrl+V of sleep een afbeelding hierheen.</p>
      <label class="fc-btn pf-kies">Afbeelding kiezen<input type="file" class="visually-hidden" id="pm-bestand" accept="image/*" data-wijzig="bestand"></label></section>
    <div id="pm-werk" hidden>
      <section class="fc-box" aria-labelledby="pm-2"><div class="fc-box-h"><h2 id="pm-2">2. Namen afdekken</h2><button type="button" class="fc-btn fc-btn-s" data-actie="erbij">Vlak toevoegen</button></div>
        <p class="pm-uitleg">Teken met de muis of je vinger een vlak over elke naam. Versleep een vlak om het te verplaatsen; de hoek rechtsonder maakt het groter of kleiner. Met het toetsenbord: pijltjes verplaatsen, Shift met pijltjes verandert de maat, Delete verwijdert.</p>
        <div class="pm-raam"><div class="pf-fig pm-fig" id="pm-fig"></div></div>
        <ol class="pm-namen" id="pm-namen"></ol></section>
      <section class="fc-box pm-gegevens" aria-labelledby="pm-3"><h2 id="pm-3">3. Titel en module</h2>
        <label>Titel<input type="text" id="pm-titel" maxlength="120" autocomplete="off" value="${esc(p.titel)}" data-invoer="titel"></label>
        <label>Module<select id="pm-mod" data-wijzig="mod">${app.modules.map(m => `<option value="${esc(m.id)}"${m.id === p.mod ? " selected" : ""}>${esc(m.titel)}</option>`).join("")}</select></label>
        <label>Les<select id="pm-les" data-wijzig="les">${lesOpties()}</select></label></section>
    </div>
    <p id="pm-fout" role="alert"></p>
    <div class="pf-knoppen"><button type="button" class="fc-btn fc-btn-p" data-actie="bewaar">Bewaren</button>
      <button type="button" class="fc-btn" data-actie="annuleer">Annuleren</button>
      ${bestaand ? `<button type="button" class="fc-btn pm-weg" data-actie="verwijder">Plaatje verwijderen</button>` : ""}</div>
  </div>`;
  const fig = $("#pm-fig", main), fout = s => ($("#pm-fout", main).textContent = s);
  const gewijzigd = () => JSON.stringify(p) !== begin;

  const plaats = (el, [x, y, b, h]) => Object.assign(el.style, { left: `${x}%`, top: `${y}%`, width: `${b}%`, height: `${h}%` });
  const naamVlak = (v, i) => `Vlak ${i + 1}${v.label ? `: ${v.label}` : ", nog zonder naam"}`;
  function tekenVlakken() {
    $$(".pm-vlak", fig).forEach(e => e.remove());
    p.vlakken.forEach((v, i) => {
      const b = Object.assign(document.createElement("button"), { type: "button", className: "pm-vlak" });
      b.dataset.vlak = v.id; b.setAttribute("aria-label", naamVlak(v, i));
      b.innerHTML = `<span>${i + 1}</span><i class="pm-greep"></i>`;
      plaats(b, v.vak); fig.append(b);
    });
    $("#pm-namen", main).innerHTML = p.vlakken.map((v, i) => `<li><label><span class="fc-mono">${i + 1}</span><span class="visually-hidden">Naam onder vlak ${i + 1}</span>
      <input type="text" maxlength="120" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Welke naam staat hier?" value="${esc(v.label)}" data-invoer="naam" data-vlak="${esc(v.id)}"></label>
      <button type="button" class="fc-btn fc-btn-s fc-btn-q" data-actie="vlakWeg" data-vlak="${esc(v.id)}" aria-label="Vlak ${i + 1} verwijderen">Verwijderen</button></li>`).join("");
  }
  function tekenPlaat() {
    $("#pm-werk", main).hidden = !p.src;
    if (!p.src) return;
    fig.style.setProperty("--pf-b", `${p.b}px`); fig.style.setProperty("--pf-r", (p.b / p.h).toFixed(4));
    fig.innerHTML = `<img src="${esc(p.src)}" width="${+p.b}" height="${+p.h}" alt="Jouw afbeelding" draggable="false">`;
    tekenVlakken();
  }
  const veld = vid => $(`#pm-namen input[data-vlak="${vid}"]`, main);
  function nieuwVlak(vak) {
    const v = { id: `v${++volg}`, label: "", vak: klemVak(vak) };
    p.vlakken.push(v); tekenVlakken(); fout("");
    veld(v.id).focus({ preventScroll: true });
    say(`Vlak ${p.vlakken.length} toegevoegd. Typ de naam.`);
  }
  function vlakWeg(vid) {
    const i = p.vlakken.findIndex(v => v.id === vid); if (i < 0) return;
    p.vlakken.splice(i, 1); tekenVlakken(); say(`Vlak ${i + 1} verwijderd`);
    (veld(p.vlakken[Math.min(i, p.vlakken.length - 1)]?.id) || $("[data-actie=erbij]", main)).focus({ preventScroll: true });
  }

  async function neem(bestand) {
    fout("");
    try {
      // De vlakken horen bij de vorige afbeelding: vraag het eerst als er al namen op staan.
      if (p.vlakken.length && !confirm("De afbeelding vervangen? De vlakken blijven op dezelfde plek staan.")) return;
      const uit = await verklein(bestand);
      if (signal.aborted) return;
      Object.assign(p, uit); tekenPlaat();
      say("Afbeelding geladen. Teken nu een vlak over elke naam.");
    } catch (e) { fout(e.message); }
  }

  // Tekenen, verplaatsen en van maat veranderen met één set pointer-events.
  let greep = null;
  const punt = e => { const r = fig.getBoundingClientRect(); return { x: Math.min(100, Math.max(0, (e.clientX - r.left) / r.width * 100)), y: Math.min(100, Math.max(0, (e.clientY - r.top) / r.height * 100)) }; };
  fig.addEventListener("pointerdown", e => {
    if (e.button || greep) return;
    const el = e.target.closest(".pm-vlak"), v = el && p.vlakken.find(x => x.id === el.dataset.vlak);
    e.preventDefault();
    fig.setPointerCapture(e.pointerId);
    if (v) { el.focus({ preventScroll: true }); greep = { id: e.pointerId, soort: e.target.closest(".pm-greep") ? "maat" : "plek", start: punt(e), v, vak: v.vak, el }; }
    else { const s = Object.assign(document.createElement("span"), { className: "pm-schets" }); fig.append(s); greep = { id: e.pointerId, soort: "nieuw", start: punt(e), el: s }; }
  }, { signal });
  fig.addEventListener("pointermove", e => {
    if (greep?.id !== e.pointerId) return;
    const nu = punt(e), dx = nu.x - greep.start.x, dy = nu.y - greep.start.y;
    if (greep.soort === "nieuw") return plaats(greep.el, vakUitPunten(greep.start, nu));
    const [x, y, b, h] = greep.vak;
    greep.v.vak = greep.soort === "plek" ? klemVak([x + dx, y + dy, b, h]) : klemVak([x, y, Math.min(b + dx, 100 - x), Math.min(h + dy, 100 - y)]);
    plaats(greep.el, greep.v.vak);
  }, { signal });
  fig.addEventListener("pointerup", e => {
    if (greep?.id !== e.pointerId) return;
    const g = greep, nu = punt(e); greep = null;
    if (g.soort !== "nieuw") return;
    g.el.remove();
    // Een tik in plaats van een sleep: een vlak van een gewone maat rond die plek.
    const tik = Math.abs(nu.x - g.start.x) < 1.5 && Math.abs(nu.y - g.start.y) < 1.5;
    nieuwVlak(tik ? [nu.x - 8, nu.y - 3, 16, 6] : vakUitPunten(g.start, nu));
  }, { signal });
  fig.addEventListener("pointercancel", () => { if (greep?.soort === "nieuw") greep.el.remove(); greep = null; }, { signal });
  fig.addEventListener("keydown", e => {
    const el = e.target.closest(".pm-vlak"), v = el && p.vlakken.find(x => x.id === el.dataset.vlak);
    if (!v) return;
    if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); return vlakWeg(v.id); }
    if (e.key === "Enter") { e.preventDefault(); return veld(v.id).focus(); }
    const r = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!r) return;
    e.preventDefault();
    const [x, y, b, h] = v.vak;
    v.vak = e.shiftKey ? klemVak([x, y, Math.min(b + r[0], 100 - x), Math.min(h + r[1], 100 - y)]) : klemVak([x + r[0], y + r[1], b, h]);
    plaats(el, v.vak);
  }, { signal });

  document.addEventListener("paste", e => {
    const b = [...(e.clipboardData?.files || [])].find(x => x.type.startsWith("image/"));
    if (b) { e.preventDefault(); neem(b); }
  }, { signal });
  main.addEventListener("dragover", e => { if (e.dataTransfer?.types.includes("Files")) e.preventDefault(); }, { signal });
  main.addEventListener("drop", e => { const b = e.dataTransfer?.files[0]; if (b) { e.preventDefault(); neem(b); } }, { signal });
  addEventListener("beforeunload", e => { if (concepten.has(id) && gewijzigd()) e.preventDefault(); }, { signal });

  acties(main, {
    bestand: el => { const b = el.files[0]; el.value = ""; if (b) neem(b); },
    // Niet precies boven op een vorig vlak: dan lijkt er niets te gebeuren.
    erbij: () => { let y = 47; while (y < 90 && p.vlakken.some(v => Math.abs(v.vak[0] - 42) < 8 && Math.abs(v.vak[1] - y) < 6)) y += 8; nieuwVlak([42, y, 16, 6]); },
    vlakWeg: el => vlakWeg(el.dataset.vlak),
    naam: el => { const i = p.vlakken.findIndex(x => x.id === el.dataset.vlak), v = p.vlakken[i]; v.label = el.value; $(`.pm-vlak[data-vlak="${v.id}"]`, fig).setAttribute("aria-label", naamVlak(v, i)); },
    titel: el => (p.titel = el.value),
    mod: el => { p.mod = el.value; p.les = 0; $("#pm-les", main).innerHTML = lesOpties(); },
    les: el => (p.les = +el.value),
    bewaar: async el => {
      const mist = p.src ? watOntbreekt(p) : ["Kies eerst een afbeelding."];
      if (mist.length) return fout(mist.join(" "));
      el.disabled = true;
      const netjes = { ...p, titel: p.titel.trim(), vlakken: p.vlakken.map(v => ({ ...v, label: v.label.replace(/\s+/g, " ").trim() })), t: Date.now() };
      try { await bewaarPlaatje(netjes); }
      catch { el.disabled = false; return fout("Bewaren lukte niet. Is de opslag vol, of is dit een privévenster?"); }
      weg();
      const m = app.modules.find(x => x.id === netjes.mod);
      toast(`Bewaard${netjes.mod === app.mod.id ? "" : ` bij ${esc(m.titel)}`}.`);
      ga("plaatjes");
    },
    annuleer: () => { if (gewijzigd() && !confirm("Stoppen zonder te bewaren?")) return; weg(); ga("plaatjes"); },
    verwijder: async () => {
      if (!confirm("Dit plaatje en je voortgang erop verwijderen?")) return;
      const oud = (await eigenPlaatjes()).find(x => x.id === p.id);
      if (oud) await verwijderPlaatje(oud);
      weg(); toast("Plaatje verwijderd."); ga("plaatjes");
    }
  }, signal);
  tekenPlaat();
}
