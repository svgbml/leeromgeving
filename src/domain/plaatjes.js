// Plaatjeskaarten: een figuur met afgedekte namen, waarbij elke naam een eigen kaart op het
// herhaalschema is. Pure functies: geen opslag, geen DOM.
//
// Een plaatje is { id, titel, les, src, b, h, vlakken: [{ id, label, vak }] }; `vak` is [links, boven, breedte,
// hoogte] in procenten van de figuur. Figuren van de site zelf hebben daarnaast een telefoonversie: `smal`
// op het plaatje { src, b, h } en op elk vlak. Zie tools/plaatjes.js.
import { esc, normaliseer, besteGelijkenis, shuffle } from "./text.js";
import { isDue, isKnown } from "./srs.js";

// De sleutel van een kaart in de voortgang. De "~" houdt hem buiten de tellingen van gewone kaarten
// (mijlpalen, samenvatting), het voorvoegsel buiten de flashcards.
const VOOR = "plaat:";
export const sleutel = (plaatjeId, vlakId) => `${VOOR}${plaatjeId}~v${vlakId}`;
export const isPlaatSleutel = k => k.startsWith(VOOR);
export const kaartenVan = plaatjes => plaatjes.flatMap(p => p.vlakken.map(v => ({ key: sleutel(p.id, v.id), plaatje: p, vlak: v })));

export function telling(plaatjes, cards, now = Date.now()) {
  const t = { n: 0, due: 0, nieuw: 0, beheerst: 0, volgende: 0 };
  for (const { key } of kaartenVan(plaatjes)) {
    const c = cards[key];
    t.n++;
    if (!c) { t.nieuw++; continue; }
    if (isKnown(c)) t.beheerst++;
    if (isDue(c, now)) t.due++;
    else if (!t.volgende || c.due < t.volgende) t.volgende = c.due;
  }
  return t;
}

// Nieuwe kaarten per sessie over de hele module; van één gekozen plaatje komen ze allemaal.
export const NIEUW_PER_SESSIE = 10;
// Wat klaarstaat door elkaar, daarna nieuwe kaarten per plaatje bij elkaar.
export function bouwRij(plaatjes, cards, { now = Date.now(), nieuw = Infinity, random = Math.random } = {}) {
  const alle = kaartenVan(plaatjes);
  return [...shuffle(alle.filter(k => isDue(cards[k.key], now)), random), ...alle.filter(k => !cards[k.key]).slice(0, nieuw)];
}

// Welke vlakken dicht blijven. "alles": alle namen. "een": alleen de gevraagde, plus namen die hem
// zouden verklappen (dezelfde naam elders in de figuur, of "insert" naast "insert in de MCS").
export function verborgen(vlakken, gevraagd, modus = "alles") {
  if (modus !== "een") return new Set(vlakken.map(v => v.id));
  const a = normaliseer(gevraagd.label);
  const erin = (kort, lang) => kort.length >= 4 ? lang.includes(kort) : ` ${lang} `.includes(` ${kort} `);
  return new Set(vlakken.filter(v => {
    if (v.id === gevraagd.id) return true;
    const b = normaliseer(v.label);
    return !!a && !!b && (erin(a, b) || erin(b, a));
  }).map(v => v.id));
}

// 0–1: hoe goed een getypte naam is. H2O telt als H₂O. Een getal dat niet klopt (3'-overhang bij
// 5'-overhang) of een naam die beter bij een ander vlak past, is geen typfout maar een fout antwoord.
export function beoordeelGetypt(getypt, gevraagd, vlakken = []) {
  const vlak = s => String(s).normalize("NFKC").replace(/[−–]/g, "-");
  const lijkt = (a, label) => a.trim().toLowerCase() === label.trim().toLowerCase() ? 1 : besteGelijkenis(a, label);
  const t = vlak(getypt), juist = vlak(gevraagd.label), g = lijkt(t, juist);
  if (g === 1) return 1;
  if (vlakken.some(v => normaliseer(v.label) !== normaliseer(gevraagd.label) && lijkt(t, vlak(v.label)) > g)) return 0;
  const cijfers = s => (s.match(/\d+/g) || []).join(" ");
  return cijfers(t) && cijfers(t) !== cijfers(juist) ? Math.min(g, 0.5) : g;
}

// ---------- eigen plaatjes ----------
export const MIN_VAK = 1.5;
const rond = x => Math.round(x * 100) / 100;
const klem = (x, a, b) => Math.min(b, Math.max(a, x));
// Een vlak binnen de figuur houden, en nooit zo klein dat je het niet meer kunt pakken.
export function klemVak([x, y, b, h]) {
  b = klem(b, MIN_VAK, 100); h = klem(h, MIN_VAK, 100);
  return [klem(x, 0, 100 - b), klem(y, 0, 100 - h), b, h].map(rond);
}
export const vakUitPunten = (p, q) => klemVak([Math.min(p.x, q.x), Math.min(p.y, q.y), Math.abs(p.x - q.x), Math.abs(p.y - q.y)]);

const ID = /^[a-z0-9-]{1,60}$/;
const PLAAT = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
const tekst = (s, n) => (typeof s === "string" ? s : "").replace(/\s+/g, " ").trim().slice(0, n);
export const nieuwId = (nu = Date.now(), random = Math.random) => `eigen-${nu.toString(36)}${Math.floor(random() * 36 ** 4).toString(36).padStart(4, "0")}`;

// Wat er nog ontbreekt voordat een eigen plaatje bewaard kan worden (leeg = klaar).
export function watOntbreekt(p) {
  const uit = [], leeg = p.vlakken.filter(v => !tekst(v.label, 120)).length;
  if (!tekst(p.titel, 120)) uit.push("Geef het plaatje een titel.");
  if (!p.vlakken.length) uit.push("Dek minstens één naam af.");
  if (leeg) uit.push(leeg === 1 ? "Eén vlak heeft nog geen naam." : `${leeg} vlakken hebben nog geen naam.`);
  return uit;
}

// Een plaatje uit een bestand of de opslag: alleen bekende velden in een vorm die we vertrouwen, anders null.
// Het id blijft staan: zo hoort gesynchroniseerde voortgang ook op een ander apparaat bij het plaatje.
export function normaliseerPlaatje(raw, modules) {
  if (!raw || typeof raw !== "object" || typeof raw.id !== "string" || !raw.id.startsWith("eigen-") || !ID.test(raw.id)) return null;
  if (typeof raw.src !== "string" || !PLAAT.test(raw.src) || !(raw.b > 0 && raw.h > 0) || !Array.isArray(raw.vlakken)) return null;
  const gezien = new Set();
  const vlakken = raw.vlakken.filter(v => v && typeof v.id === "string" && ID.test(v.id) && !gezien.has(v.id) && tekst(v.label, 120) &&
    Array.isArray(v.vak) && v.vak.length === 4 && v.vak.every(Number.isFinite) && gezien.add(v.id))
    .map(v => ({ id: v.id, label: tekst(v.label, 120), vak: klemVak(v.vak) }));
  const titel = tekst(raw.titel, 120);
  if (!vlakken.length || !titel) return null;
  return { id: raw.id, mod: modules.includes(raw.mod) ? raw.mod : modules[0], titel, les: Number.isInteger(raw.les) && raw.les > 0 ? raw.les : 0,
    src: raw.src, b: Math.round(raw.b), h: Math.round(raw.h), vlakken, t: Number.isFinite(raw.t) ? raw.t : 0 };
}

const SOORT = "leeromgeving-plaatjes";
export const naarBestand = plaatjes => JSON.stringify({ soort: SOORT, versie: 1, plaatjes });
// `modules`: bekende module-id's, de gekozen module voorop (daar komt een plaatje van een onbekende module).
export function uitBestand(inhoud, modules) {
  let j; try { j = JSON.parse(inhoud); } catch { j = null; }
  if (j?.soort !== SOORT || !Array.isArray(j.plaatjes)) throw new Error("Dit is geen bestand met plaatjes uit de Leeromgeving.");
  const goed = j.plaatjes.map(p => normaliseerPlaatje(p, modules)).filter(Boolean);
  return { goed, fout: j.plaatjes.length - goed.length };
}

// ---------- opmaak ----------
// De figuur met zijn vlakken erop. `klasse(v)` geeft de klasse van een vlak, of "" om het niet te tekenen;
// `inhoud(v)` wat erin staat.
export function figuurHtml(p, { smal = false, alt, klasse, inhoud = () => "", lui = false }) {
  const f = smal && p.smal ? p.smal : p;
  return `<div class="pf-fig" style="--pf-b:${+f.b}px;--pf-r:${(f.b / f.h).toFixed(4)}"><img src="${esc(f.src)}" width="${+f.b}" height="${+f.h}" alt="${esc(alt)}"${lui ? ` loading="lazy"` : ""} draggable="false">${
    p.vlakken.map(v => { const k = klasse(v); if (!k) return "";
      const [x, y, b, h] = smal && v.smal ? v.smal : v.vak;
      return `<span class="pf-vlak ${k}" data-vlak="${esc(v.id)}" aria-hidden="true" style="left:${+x}%;top:${+y}%;width:${+b}%;height:${+h}%">${inhoud(v)}</span>`; }).join("")}</div>`;
}
