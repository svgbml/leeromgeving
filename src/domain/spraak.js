// Kaarttekst geschikt maken om voor te lezen (#106). Pure functies, zonder de spraak zelf.
import { deEnt } from "./text.js";

const SUB = { "₀": 0, "₁": 1, "₂": 2, "₃": 3, "₄": 4, "₅": 5, "₆": 6, "₇": 7, "₈": 8, "₉": 9 };
const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
const EENHEID = { "µL": "microliter", "µl": "microliter", "µg": "microgram", "µM": "micromolair", "µm": "micrometer", "µmol": "micromol",
  mL: "milliliter", ml: "milliliter", mg: "milligram", mM: "millimolair", mm: "millimeter", mmol: "millimol", ng: "nanogram", nm: "nanometer", nM: "nanomolair",
  kDa: "kilodalton", Da: "dalton", bp: "baseparen", kb: "kilobasen", kg: "kilogram", cm: "centimeter", rpm: "toeren per minuut" };
const EENHEDEN = new RegExp(`(\\d)\\s*(${Object.keys(EENHEID).sort((a, b) => b.length - a.length).join("|")})(?![\\p{L}\\p{N}])`, "gu");
const GRIEKS = { "α": "alfa", "β": "bèta", "γ": "gamma", "δ": "delta", "Δ": "delta", "ε": "epsilon", "κ": "kappa", "λ": "lambda", "μ": "mu", "π": "pi", "σ": "sigma", "χ": "chi", "ω": "omega" };

export function spreekTekst(html) {
  let t = String(html ?? "")
    .replace(/\{\{c\d+::(.+?)(?:::.+?)?\}\}/g, "$1")
    // Een lijst of regeleinde is een pauze, geen aan elkaar geplakt woord.
    .replace(/<\/(li|p|tr|h\d)>|<br\s*\/?>/gi, ". ").replace(/<\/t[dh]>/gi, ", ")
    .replace(/<sup>\s*[-−–]\s*(\d+)\s*<\/sup>/gi, " tot de macht min $1 ").replace(/<sup>\s*([+−-])\s*<\/sup>/gi, (_, s) => (s === "+" ? " plus " : " min "))
    .replace(/<[^>]+>/g, "");
  t = deEnt(t).replace(/μ(?=[A-Za-z])/g, "µ")
    .replace(/[₀-₉]/g, c => SUB[c])
    .replace(/⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m) => ` tot de macht min ${[...m].map(c => SUP[c]).join("")}`)
    .replace(/10([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, m) => `10 tot de macht ${[...m].map(c => SUP[c]).join("")}`)
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => ` ${[...m].map(c => SUP[c]).join("")}`).replace(/⁺/g, " plus").replace(/⁻/g, " min")
    .replace(/_{3,}/g, " puntje puntje ")
    .replace(/([35])\s*['’′]\s*(?:→|->|naar|-|–)\s*([35])\s*['’′]/g, "$1 accent naar $2 accent").replace(/\b([35])\s*['’′]/g, "$1 accent")
    .replace(EENHEDEN, (_, n, e) => `${n} ${EENHEID[e]}`)
    .replace(/°\s*C\b/g, " graden Celsius").replace(/%/g, " procent")
    .replace(/[→⇒]|->/g, ", geeft ").replace(/[↔⇌]/g, ", in evenwicht met ").replace(/[≥]/g, " groter dan of gelijk aan ").replace(/[≤]/g, " kleiner dan of gelijk aan ")
    .replace(/≈/g, " ongeveer ").replace(/≠/g, " is niet ").replace(/×/g, " keer ").replace(/±/g, " plus of min ")
    .replace(/\s>\s/g, " groter dan ").replace(/\s<\s/g, " kleiner dan ").replace(/\s=\s/g, " is ")
    .replace(/[αβγδΔεκλμπσχω]/g, c => GRIEKS[c]).replace(/\|/g, ", ").replace(/[•·]/g, ". ")
    .replace(/\s\/\s/g, " of ").replace(/\s[–—]\s/g, ", ");
  return t.replace(/\s+/g, " ").replace(/\s+([.,;:?!])/g, "$1").replace(/([.;:,?!])(?:\s*[.,])+/g, "$1").replace(/^[\s.,]+/, "").trim();
}

// In korte stukken: sommige browsers breken een lange zin na ongeveer 15 seconden af.
export function stukken(tekst, max = 180) {
  const uit = [];
  for (const zin of String(tekst || "").match(/[^.!?;]+(?:[.!?;]+(?!\s)[^.!?;]+)*[.!?;]*/g) || []) {
    let rest = zin.trim();
    while (rest.length > max) {
      let i = rest.lastIndexOf(", ", max);
      if (i < max / 3) i = rest.lastIndexOf(" ", max);
      if (i <= 0) i = max;
      uit.push(rest.slice(0, i + 1).trim()); rest = rest.slice(i + 1).trim();
    }
    if (rest) uit.push(rest);
  }
  return uit;
}

// Beste stem voor een taal: eerst een stem die op het apparaat staat (werkt zonder internet).
export function kiesStem(stemmen, taal, voorkeur = "") {
  const past = (stemmen || []).filter(s => String(s.lang).replace("_", "-").toLowerCase().startsWith(taal.toLowerCase()));
  return past.find(s => s.voiceURI === voorkeur) || past.find(s => s.localService) || past[0] || null;
}
