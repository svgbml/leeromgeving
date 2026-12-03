// De examentoets: de bank met officiële vragen omzetten in speelbare toetsitems.
//
// De bank zelf staat buiten git (lesmateriaal van de opleiding), dus de tests die hem nodig hebben
// slaan zichzelf over als het bestand er niet is. De omzetting testen we met een eigen minibank;
// die draait altijd.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { bouwExamenToets, bankTelling, heeftBank, verdeelPunten } from "../src/domain/examentoets.js";
import { nakijken } from "../src/domain/quiz.js";
import { seeded } from "./helpers.js";

const BANK = "data/oefentoetsen/dna-kraak-de-code-toets-1.json";
const erBij = { skip: !existsSync(BANK) };
const lees = () => JSON.parse(readFileSync(BANK, "utf8"));

const mini = {
  casussen: [{ id: "c1", titel: "Casus een", lessen: [2], gegeven: ["een plasmidekaart"] }],
  vragen: [
    { id: "a1", casus: "c1", vorm: "mc", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Vraag A?",
      sleutel: "Eerste", opties: ["Eerste", "Tweede", "Derde"], correct: 0 },
    { id: "a2", casus: "c1", vorm: "open-kort", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Vraag B?",
      sleutel: "Zo zit het", kern: ["punt een", "punt twee", "punt drie"] },
    { id: "a3", vorm: "matrix", punten: 6, les_nr: 4, onderwerp: "Restrictie", vraag: "Beoordeel per rij.",
      sleutel: "Zie model", matrix: { kolommen: ["Laag", "Goed", "Hoog"], rijen: [["rij een", 2], ["rij twee", 1], ["rij drie", 1], ["rij vier", 0]] } },
    { id: "a4", vorm: "koppel", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Koppel ze.",
      sleutel: "Zie model", paren: [{ term: "ori", oms: "replicatie" }, { term: "AmpR", oms: "resistentie" }] },
    { id: "a5", vorm: "volgorde", punten: 3, les_nr: 4, onderwerp: "Fusies", vraag: "Zet op volgorde.",
      sleutel: "Zie model", volgorde: ["promotor", "RBS", "START", "CDS", "STOP"] }
  ],
  varianten: [
    { id: "v1", van: "a1", vorm: "mc", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Variant A?",
      sleutel: "Ja", opties: ["Ja", "Nee"], correct: 0, gegenereerd: true },
    { id: "v2", van: "a2", vorm: "open-kort", punten: 2, les_nr: 4, onderwerp: "Restrictie", vraag: "Variant B?",
      sleutel: "Zo", kern: ["een", "twee"], gegenereerd: true }
  ]
};

test("heeftBank herkent een lege of ontbrekende bank", () => {
  assert.equal(heeftBank(null), false);
  assert.equal(heeftBank({ vragen: [] }), false);
  assert.equal(heeftBank(mini), true);
});

test("verdeelPunten verdeelt zonder punten kwijt te raken", () => {
  assert.deepEqual(verdeelPunten(6, 4), [2, 2, 1, 1]);
  assert.deepEqual(verdeelPunten(4, 4), [1, 1, 1, 1]);
  assert.equal(verdeelPunten(7, 3).reduce((s, x) => s + x, 0), 7);
});

test("elke vorm uit de bank levert een item op dat de toets kan tekenen", () => {
  const { items } = bouwExamenToets(mini, { n: 7, aandeel: 1, random: seeded(1) });
  const perId = Object.fromEntries(items.map(i => [i.id, i]));
  assert.equal(perId["a1"].kind, "mc");
  assert.equal(perId["a1"].opts.length, 3);
  assert.equal(perId["a2"].kind, "open");
  assert.equal(perId["a2"].punten, 3, "open vraag: één punt per kernpunt");
  assert.equal(perId["a4"].kind, "koppel");
  assert.equal(perId["a5"].kind, "volgorde");
  // De matrixvraag valt uiteen in één meerkeuzevraag per rij.
  const rijen = items.filter(i => i.id.startsWith("a3-r"));
  assert.equal(rijen.length, 4);
  assert.equal(rijen.reduce((s, i) => s + i.punten, 0), 6, "samen evenveel punten als de matrixvraag");
  assert.ok(rijen.every(i => i.kind === "mc" && i.opts.length === 3));
});

test("het juiste antwoord overleeft het schudden van de opties", () => {
  for (const zaad of [1, 2, 3, 7, 11]) {
    const { items } = bouwExamenToets(mini, { n: 7, aandeel: 1, random: seeded(zaad) });
    const mc = items.find(i => i.id === "a1");
    assert.equal(mc.opts.find(o => o.id === mc.correct).text, "Eerste");
    const rij = items.find(i => i.id === "a3-r0");
    assert.equal(rij.opts.find(o => o.id === rij.correct).text, "Hoog");
  }
});

test("een volledig goed ingevuld item levert alle punten op", () => {
  const { items } = bouwExamenToets(mini, { n: 7, aandeel: 1, random: seeded(5) });
  const mc = items.find(i => i.id === "a1");
  mc.answer = mc.correct;
  assert.equal(nakijken(mc), mc.punten);
  const kop = items.find(i => i.id === "a4");
  kop.antwoord = Object.fromEntries(kop.paren.map(p => [p.id, p.id]));
  assert.equal(nakijken(kop), kop.punten);
  const vol = items.find(i => i.id === "a5");
  vol.antwoord = vol.stappen.map((_, i) => i);
  assert.equal(nakijken(vol), vol.punten);
});

test("volgorde begint nooit al in de goede volgorde", () => {
  for (const zaad of [1, 2, 3, 4, 5, 6, 7, 8]) {
    const { items } = bouwExamenToets(mini, { n: 7, aandeel: 1, random: seeded(zaad) });
    const vol = items.find(i => i.id === "a5");
    assert.ok(vol.antwoord.some((k, i) => k !== i), "de startvolgorde is al goed");
  }
});

test("het mengsel bepaalt hoeveel officiële vragen je krijgt", () => {
  const alleen = bouwExamenToets(mini, { n: 2, aandeel: 1, random: seeded(3) });
  assert.ok(alleen.items.every(i => i.bron === "officieel"));
  const nieuw = bouwExamenToets(mini, { n: 2, aandeel: 0, random: seeded(3) });
  assert.ok(nieuw.items.every(i => i.bron === "variant"));
});

test("te weinig varianten wordt aangevuld met officiële vragen, met een melding", () => {
  const { items, aanpassing } = bouwExamenToets(mini, { n: 5, aandeel: 0, random: seeded(3) });
  assert.equal(new Set(items.map(i => i.id.split("-r")[0])).size, 5);
  assert.deepEqual(aanpassing, []);
  const op = bouwExamenToets(mini, { n: 50, aandeel: 0.5, random: seeded(3) });
  assert.ok(op.aanpassing.includes("minder vragen dan gevraagd: de bank is op"));
});

test("vragen uit dezelfde casus staan bij elkaar en krijgen een letter", () => {
  const { items } = bouwExamenToets(mini, { n: 7, aandeel: 1, random: seeded(4) });
  const casus = items.filter(i => i.casus);
  assert.equal(casus.length, 2, "a1 en a2 horen bij casus c1");
  const [i1, i2] = casus;
  assert.equal(items.indexOf(i2) - items.indexOf(i1), 1, "ze staan naast elkaar");
  assert.deepEqual(casus.map(i => i.casus.letter), ["A", "B"]);
  assert.equal(i1.casus.n, 2);
  assert.deepEqual(i1.casus.achtergrond, ["een plasmidekaart"]);
});

test("op lesnummer filteren laat alleen die lessen over", () => {
  const { items } = bouwExamenToets(mini, { n: 10, aandeel: 0.5, lessen: [4], random: seeded(2) });
  assert.ok(items.length > 0);
  assert.ok(items.every(i => i.groep.startsWith("Les 4")));
});

test("de echte bank levert alleen items op die de toets kan tekenen", erBij, () => {
  const bank = lees();
  const telling = bankTelling(bank);
  assert.ok(telling.officieel >= 30, "de officiële vragen staan erin");
  assert.ok(telling.varianten >= 10, "er zijn varianten");
  const { items } = bouwExamenToets(bank, { n: 40, aandeel: 0.5, random: seeded(9) });
  const soorten = new Set(["mc", "open", "koppel", "volgorde"]);
  for (const it of items) {
    assert.ok(soorten.has(it.kind), `onbekend vraagtype ${it.kind} bij ${it.id}`);
    assert.ok(it.punten > 0, `${it.id} is 0 punten waard`);
    assert.ok(it.prompt, `${it.id} heeft geen vraagtekst`);
    assert.ok(it.model, `${it.id} heeft geen antwoordmodel`);
    if (it.kind === "mc") assert.ok(it.opts.some(o => o.id === it.correct), `${it.id}: juiste antwoord ontbreekt`);
    if (it.kind === "open") assert.equal(it.punten, it.kern.length);
  }
});

test("elke vraag in de echte bank heeft een vorm die te spelen is", erBij, () => {
  const bank = lees();
  for (const v of [...bank.vragen, ...bank.varianten]) {
    const speelbaar = v.opties || v.matrix || v.paren || v.volgorde || v.kern;
    assert.ok(speelbaar, `${v.id} heeft geen opties, matrix, paren, volgorde of kern`);
    if (v.opties) assert.ok(v.correct >= 0 && v.correct < v.opties.length, `${v.id}: correct wijst buiten de opties`);
    if (v.matrix) for (const [, k] of v.matrix.rijen) assert.ok(k >= 0 && k < v.matrix.kolommen.length, `${v.id}: rij wijst buiten de kolommen`);
    assert.ok(v.sleutel || v.kern?.length, `${v.id} heeft geen sleutel en geen kernpunten`);
  }
});
