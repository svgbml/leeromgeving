// Casussen op één pagina: deelvragen groeperen, afbeeldingen en de toets-snelkeuzes.
import { test } from "node:test";
import assert from "node:assert/strict";
import { groepeerPerCasus, blokVan, nummers, afbeeldingenVan, casusSleutel, toetsSnelkeuzes } from "../src/domain/toets-casus.js";

const los = id => ({ id, kind: "mc" });
const deel = (id, casus) => ({ id, kind: "open", casus });

test("losse vragen zijn elk één pagina", () => {
  const b = groepeerPerCasus([los("a"), los("b")]);
  assert.deepEqual(b.map(x => x.idx), [[0], [1]]);
  assert.equal(b[0].casus, null);
});

test("opeenvolgende deelvragen van dezelfde casus vormen één pagina", () => {
  const c = { gid: 1, titel: "Casus" };
  const items = [los("a"), deel("b", { ...c, letter: "A" }), deel("c", { ...c, letter: "B" }), deel("d", { ...c, letter: "C" }), los("e")];
  const b = groepeerPerCasus(items);
  assert.deepEqual(b.map(x => x.idx), [[0], [1, 2, 3], [4]]);
  assert.equal(b[1].start, 1);
  assert.equal(b[1].eind, 3);
  assert.equal(nummers(b[1]), "2–4");
  assert.equal(nummers(b[0]), "1");
  assert.equal(blokVan(b, 2), b[1]);
});

test("twee casussen na elkaar blijven gescheiden, ook zonder gid (examenbank: id)", () => {
  const items = [deel("a", { id: "c1", titel: "X" }), deel("b", { id: "c1", titel: "X" }), deel("c", { id: "c2", titel: "X" })];
  assert.deepEqual(groepeerPerCasus(items).map(x => x.idx), [[0, 1], [2]]);
});

test("oude casusdata zonder id of gid groepeert op titel", () => {
  const items = [deel("a", { titel: "T" }), deel("b", { titel: "T" })];
  assert.deepEqual(groepeerPerCasus(items).map(x => x.idx), [[0, 1]]);
  assert.equal(casusSleutel(null), null);
});

test("lege toets geeft geen pagina's", () => {
  assert.deepEqual(groepeerPerCasus([]), []);
  assert.equal(blokVan([], 0), null);
});

test("afbeeldingen: oud veld en nieuwe lijst samen, zonder dubbele of lege", () => {
  const c = { afbeelding: { src: "a.svg", alt: "A" }, afbeeldingen: [{ src: "b.svg", bijschrift: "B" }, { src: "a.svg" }, { src: "" }, null] };
  assert.deepEqual(afbeeldingenVan(c), [
    { src: "b.svg", alt: "", bijschrift: "B" },
    { src: "a.svg", alt: "", bijschrift: "" }
  ]);
  assert.deepEqual(afbeeldingenVan({}), []);
  assert.deepEqual(afbeeldingenVan(null), []);
});

test("snelkeuzes per toets komen uit de deadlines en alleen bestaande lessen tellen", () => {
  const deadlines = { activiteiten: [
    { toets: "Reminqo Toets 1 (les 1 t/m 5)", termijn: "week 4" },
    { toets: "Reminqo Toets 2 (les 6 t/m 9)", termijn: "week 8" },
    { toets: "Gemiddelde van beide toetsen" },
    { toets: "Herkansing Toets 1 (les 1 t/m 5)", herkansing: true }
  ] };
  const lessen = [1, 2, 3, 4, 5, 6, 8].map(nr => ({ nr }));
  assert.deepEqual(toetsSnelkeuzes(deadlines, lessen), [
    { label: "Toets 1: les 1–5", termijn: "week 4", nrs: [1, 2, 3, 4, 5] },
    { label: "Toets 2: les 6–9", termijn: "week 8", nrs: [6, 8] }
  ]);
  assert.deepEqual(toetsSnelkeuzes(null, lessen), []);
});
