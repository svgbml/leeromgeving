import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { herkenTechnieken, sessieTekst } from "../src/domain/analyse.js";

const BIB = JSON.parse(readFileSync("data/analyse-recepten.json", "utf8"));

test("recepten: elk recept heeft herkenning, stappen en formules", () => {
  assert.ok(BIB.recepten.length >= 5);
  const ids = new Set();
  for (const r of BIB.recepten) {
    assert.ok(r.id && r.naam, `id en naam: ${r.id}`);
    assert.ok(!ids.has(r.id), `dubbele id ${r.id}`);
    ids.add(r.id);
    assert.ok(r.herkenning?.length, `herkenning: ${r.id}`);
    assert.ok(r.stappen?.length >= 3, `stappen: ${r.id}`);
    for (const f of r.formules || []) assert.ok(f.naam && f.formule && f.uitleg, `formule in ${r.id}`);
  }
  for (const f of BIB.basis.formules) assert.ok(f.naam && f.formule && f.uitleg);
});

test("herkent een techniek uit de experimentnamen", () => {
  const sessie = { titel: "Lab 1: PCR", experimenten: [{ naam: "PCR voor beginners" }] };
  const gevonden = herkenTechnieken(BIB.recepten, sessieTekst(sessie));
  assert.equal(gevonden[0].recept.id, "pcr");
});

test("de best passende techniek staat vooraan", () => {
  const sessie = {
    titel: "Miniprep",
    experimenten: [{ naam: "Plasmide isolatie", apparatuur: ["nanodrop"] }]
  };
  const tekst = sessieTekst(sessie, "Meet de A260 en A280 en bepaal de zuiverheid van je DNA.");
  assert.equal(herkenTechnieken(BIB.recepten, tekst)[0].recept.id, "nucleinezuur-kwantificering");
});

test("geen techniek zonder treffer, en nooit meer dan het maximum", () => {
  assert.deepEqual(herkenTechnieken(BIB.recepten, "appels en peren"), []);
  const alles = BIB.recepten.flatMap(r => r.herkenning).join(" ");
  assert.equal(herkenTechnieken(BIB.recepten, alles, 3).length, 3);
});

test("lege invoer valt niet om", () => {
  assert.deepEqual(herkenTechnieken(undefined, undefined), []);
  assert.equal(typeof sessieTekst(null), "string");
});

test("afbeeldingen in het protocol tellen niet mee als tekst", () => {
  const tekst = sessieTekst({}, "Tabel ![Figuur 1](data:image/png;base64,AApcrAA=) eind");
  assert.ok(!/pcr/i.test(tekst));
  assert.match(tekst, /Figuur 1.* eind/);
});

test("herkenning kijkt naar woorden, niet naar lettergrepen midden in een woord", () => {
  // "experiment" bevat "ent", "programma" bevat "gram", "kleuring" bevat "rin": geen van drieën
  // zegt iets over de techniek. Vroeger leverde zo'n zin drie recepten op.
  const tekst = "Het experiment volgt het programma uit de handleiding; let op de concentratie.";
  assert.deepEqual(herkenTechnieken(BIB.recepten, tekst), []);
});

test("een stam herkent ook de langere vorm", () => {
  // De herkenningswoorden zijn deels stammen ("centrifug", "chromatograf").
  assert.equal(herkenTechnieken(BIB.recepten, "We centrifugeren het mengsel.")[0].recept.id, "scheiden");
  assert.equal(herkenTechnieken(BIB.recepten, "Een Gram-kleuring van het preparaat.")[0].recept.id, "microscopie");
});
