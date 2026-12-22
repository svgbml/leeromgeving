// Elke module heeft een verslag, en de leskoppen daarin komen overeen met de lessen van de module.
// Dat laatste is wat de knoppen "Flashcards van deze les" en "Oefentoets over deze les" laat werken:
// die koppelen op het id van de kop (slug van "Les <nr> – <titel>").
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { markdown, slug } from "../src/domain/markdown.js";

const modules = JSON.parse(readFileSync("data/modules.json", "utf8")).modules;

test("elke module heeft een verslagbestand", () => {
  for (const m of modules) {
    assert.ok(m.verslag, `${m.id}: geen "verslag" in modules.json`);
    assert.ok(existsSync(m.verslag), `${m.id}: ${m.verslag} bestaat niet`);
    assert.ok(readFileSync(m.verslag, "utf8").length > 1000, `${m.id}: verslag is vrijwel leeg`);
  }
});

test("de leskoppen in het verslag horen bij lessen van de module", () => {
  for (const m of modules) {
    const data = JSON.parse(readFileSync(m.bestand, "utf8"));
    const labels = new Set((data.lessen || []).map(l => slug(`Les ${l.nr} – ${l.titel}`)));
    const koppen = markdown(readFileSync(m.verslag, "utf8")).koppen.filter(k => k.niveau === 2 && /^Les\s*\d/.test(k.tekst));
    assert.ok(koppen.length, `${m.id}: geen enkele leskop in het verslag`);
    const raak = koppen.filter(k => labels.has(k.id));
    assert.ok(raak.length >= Math.ceil(koppen.length * 0.7),
      `${m.id}: ${raak.length} van ${koppen.length} leskoppen sluiten aan op de lessen van de module`);
  }
});

test("geen persoonsgegevens in de verslagen", () => {
  for (const m of modules) {
    const t = readFileSync(m.verslag, "utf8");
    assert.ok(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(t), `${m.id}: verslag bevat een e-mailadres`);
  }
});

// De theorietab Bioinformatica van "DNA kraak de code" leest <module>.bioinformatica.md met dezelfde lezer.
test("bioinformatica: bestand bestaat, leskoppen 11 t/m 14 sluiten aan, geen e-mailadres", () => {
  const m = modules.find(x => x.id === "dna-kraak-de-code");
  const pad = m.verslag.replace(/\.md$/, ".bioinformatica.md");
  assert.ok(existsSync(pad), `${pad} bestaat niet`);
  const t = readFileSync(pad, "utf8");
  const lessen = JSON.parse(readFileSync(m.bestand, "utf8")).lessen;
  const ids = new Set(markdown(t).koppen.filter(k => k.niveau === 2).map(k => k.id));
  for (const nr of [11, 12, 13, 14]) {
    const l = lessen.find(x => x.nr === nr);
    assert.ok(ids.has(slug(`Les ${l.nr} – ${l.titel}`)), `geen kop "Les ${l.nr} – ${l.titel}"`);
  }
  assert.ok(!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(t), "bevat een e-mailadres");
});

// Afbeeldingen, kleuren en kaders werken in elk verslag, niet alleen bij bioinformatica.
const opgemaakt = modules.flatMap(m => m.id === "dna-kraak-de-code" ? [m.verslag, m.verslag.replace(/\.md$/, ".bioinformatica.md")] : [m.verslag]);

test("elk verslag gebruikt afbeeldingen, kleuren en kaders", () => {
  for (const pad of opgemaakt) {
    const { html } = markdown(readFileSync(pad, "utf8"));
    assert.match(html, /<img /, `${pad}: geen afbeelding`);
    assert.match(html, /class="vs-k vs-k-/, `${pad}: geen kleur`);
    assert.match(html, /class="vs-call /, `${pad}: geen kader`);
  }
});

test("afbeeldingen in verslagen bestaan en hebben een alt-tekst en een bijschrift", () => {
  for (const pad of opgemaakt) {
    const regels = readFileSync(pad, "utf8").split(/\r?\n/);
    regels.forEach((r, i) => {
      const m = /^!\[(.*)\]\((\S+?)(?:\s+=\d+x\d+)?\)$/.exec(r.trim());
      if (!m) return;
      assert.ok(m[1].trim().length > 10, `${pad}:${i + 1}: alt-tekst ontbreekt of is te kort`);
      assert.ok(existsSync(m[2]), `${pad}:${i + 1}: ${m[2]} bestaat niet`);
      if (m[2].startsWith("img/toets/")) assert.match(regels[i + 1] || "", /^\*.+\*$/, `${pad}:${i + 1}: geen bijschrift onder de afbeelding`);
    });
  }
});

test("geen onvertaalde opmaakcodes in de verslagen", () => {
  for (const pad of opgemaakt) {
    const { html } = markdown(readFileSync(pad, "utf8"));
    const rest = html.match(/.{0,40}(?:\{(?:groen|rood|blauw|paars|oranje|grijs):|\[![A-Z ]+\]|!\[).{0,40}/);
    assert.equal(rest?.[0], undefined, `${pad}: opmaakcode staat letterlijk in de tekst`);
  }
});
