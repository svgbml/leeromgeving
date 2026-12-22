import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { toetswijzerHtml } from "../src/ui/toetswijzer.js";

const lees = p => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), "utf8"));
const wijzer = lees("data/jaar-1/periode-2/de-cel.toetswijzer.json");
const deadlines = lees("data/jaar-1/periode-2/de-cel.deadlines.json");

test("toetswijzer De cel: bron staat erbij en elke toets hoort bij een regel uit de deadlines", () => {
  for (const veld of ["_wat", "_bron", "_betrouwbaarheid"]) assert.ok(wijzer[veld], `${veld} ontbreekt`);
  assert.equal(wijzer.id, "de-cel");
  const namen = new Set(deadlines.activiteiten.map(a => a.toets));
  for (const t of wijzer.toetsen) {
    assert.ok(namen.has(t.deadline_toets), `${t.titel}: ${t.deadline_toets} staat niet in de deadlines`);
    assert.ok(t.blokken.length, `${t.titel}: geen blokken`);
  }
});

test("toetswijzer: tekent elke toets met datum en laat geen ruwe tags door", () => {
  const html = toetswijzerHtml(wijzer, deadlines);
  assert.equal((html.match(/<details class="tw-toets"/g) || []).length, wijzer.toetsen.length);
  assert.match(html, /6 januari 2027/);
  assert.match(html, /pK<sub>a<\/sub> \+ pK<sub>b<\/sub> = 14,00/);
  assert.doesNotMatch(html, /<script|&lt;sub&gt;/);
});

test("toetswijzer: zonder bestand geen vak", () => {
  assert.equal(toetswijzerHtml(null, null), "");
  assert.equal(toetswijzerHtml({ toetsen: [] }, null), "");
});
