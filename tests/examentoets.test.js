// De oefentoets uit de toetsbanken: elke vorm omzetten in een speelbaar item, een toets samenstellen
// (lessen, onderwerpen, vormen, casussen bij elkaar) en een bankbestand controleren.
//
// De eigen data staan in tests/fixtures (toetsbank.json = openbare bank, slides.json = de versleutelde
// eigen bank met foto's als data:-URI). De officiële bank staat buiten git; de tests die hem nodig
// hebben slaan zichzelf over als het bestand er niet is.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { bouwToets, bankVoorraad, bankLessen, bankOnderwerpen, bankVragen, heeftBank, verdeelPunten, itemsVan, vormVan,
  controleerToetsbank } from "../src/domain/examentoets.js";
import { nakijken, TYPEN } from "../src/domain/quiz.js";
import { seeded } from "./helpers.js";

const lees = pad => JSON.parse(readFileSync(new URL(`./fixtures/${pad}`, import.meta.url), "utf8"));
const eigen = lees("toetsbank.json"), slides = lees("slides.json");
const OFFICIEEL = "data/oefentoetsen/dna-kraak-de-code-toets-1.json";
const erBij = { skip: !existsSync(OFFICIEEL) };
const mix = a => a.slice();   // niet schudden: voorspelbaar
const vraag = id => eigen.vragen.find(v => v.id === id);
const ALLES = { mc: 1, open: 1, casus: 1, koppel: 1, volgorde: 1, rekenen: 1, aanwijs: 1 };

const officieel = {
  casussen: [{ id: "c1", titel: "Casus een", lessen: [2], gegeven: ["een plasmidekaart"] }],
  vragen: [
    { id: "o1", casus: "c1", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Vraag A?", sleutel: "Eerste", opties: ["Eerste", "Tweede"], correct: 0 },
    { id: "o2", casus: "c1", punten: 2, les_nr: 2, onderwerp: "Features", vraag: "Vraag B?", sleutel: "Zo", kern: ["een", "twee"] }
  ],
  varianten: [{ id: "v1", punten: 1, les_nr: 2, onderwerp: "Features", vraag: "Variant?", opties: ["Ja", "Nee"], correct: 0 }]
};

test("heeftBank herkent een lege of ontbrekende bank", () => {
  assert.equal(heeftBank(null), false);
  assert.equal(heeftBank({ vragen: [] }), false);
  assert.equal(heeftBank(eigen), true);
});

test("verdeelPunten verdeelt zonder punten kwijt te raken", () => {
  assert.deepEqual(verdeelPunten(6, 4), [2, 2, 1, 1]);
  assert.equal(verdeelPunten(7, 3).reduce((s, x) => s + x, 0), 7);
});

test("vormVan herkent elke vorm", () => {
  const verwacht = { "fx-q06": "opties", "fx-q12": "kern", "fx-q15": "paren", "fx-q17": "volgorde", "fx-q19": "matrix", "fx-q20": "reken", "fx-q22": "aanwijs" };
  for (const [id, vorm] of Object.entries(verwacht)) assert.equal(vormVan(vraag(id)), vorm, id);
  assert.equal(vormVan({ vraag: "zonder vorm" }), null);
});

test("meerkeuze: opties en het juiste antwoord, ook na schudden", () => {
  const [it] = itemsVan(vraag("fx-q06"), mix);
  assert.equal(it.kind, "mc"); assert.equal(it.opts.length, 3); assert.equal(it.bron, "eigen");
  for (const zaad of [1, 2, 3, 7]) {
    const r = seeded(zaad), schud = a => a.map(x => [r(), x]).sort((p, q) => p[0] - q[0]).map(([, x]) => x);
    const [x] = itemsVan(vraag("fx-q06"), schud);
    assert.equal(x.opts.find(o => o.id === x.correct).text, "Labjas en veiligheidsbril");
  }
  it.answer = it.correct; assert.equal(nakijken(it), it.punten);
});

test("open vraag: één punt per kernpunt, antwoordmodel uit de kernpunten en de uitleg", () => {
  const [it] = itemsVan(vraag("fx-q12"), mix);
  assert.equal(it.kind, "open"); assert.equal(it.punten, 2); assert.deepEqual(it.kern, vraag("fx-q12").kern);
  assert.match(it.model, /<li>bescherming/);
});

test("koppelen en volgorde worden goed nagekeken", () => {
  const [k] = itemsVan(vraag("fx-q15"), mix);
  assert.equal(k.kind, "koppel"); assert.equal(k.paren.length, 3);
  k.antwoord = Object.fromEntries(k.paren.map(p => [p.id, p.id])); assert.equal(nakijken(k), k.punten);
  const [v] = itemsVan(vraag("fx-q17"), mix);
  assert.equal(v.kind, "volgorde");
  assert.ok(v.antwoord.some((x, i) => x !== i), "begint niet al in de goede volgorde");
  v.antwoord = v.stappen.map((_, i) => i); assert.equal(nakijken(v), v.punten);
});

test("matrix: één meerkeuzevraag per rij, samen de punten van de vraag", () => {
  const rijen = itemsVan(vraag("fx-q19"), mix);
  assert.equal(rijen.length, 3);
  assert.equal(rijen.reduce((s, i) => s + i.punten, 0), 3);
  assert.ok(rijen.every(i => i.kind === "mc" && i.opts.length === 2 && i.vraag === "fx-q19"));
  assert.equal(rijen[0].opts.find(o => o.id === rijen[0].correct).text, "onjuist");
});

test("rekenen: getal, eenheid en relatieve marge", () => {
  const [it] = itemsVan(vraag("fx-q20"), mix);
  assert.equal(it.kind, "rekenen"); assert.equal(it.antwoordGetal, 0.5); assert.equal(it.eenheid, "ml"); assert.equal(it.marge, 0.02);
  it.invoer = "0,505"; assert.equal(nakijken(it), it.punten);
  it.invoer = "0,6"; assert.equal(nakijken(it), 0);
  const [zonder] = itemsVan(vraag("fx-q21"), mix);
  assert.equal(zonder.marge, 0.02, "zonder marge geldt 2 %");
});

test("aanwijzen: gebieden in procenten, het juiste gebied telt", () => {
  const [it] = itemsVan(vraag("fx-q22"), mix);
  assert.equal(it.kind, "aanwijs"); assert.equal(it.figuur.src, "img/gram-negatief.svg"); assert.equal(it.vlakken.length, 2);
  assert.equal(it.doel, "a");
  it.answer = "a"; assert.equal(nakijken(it), it.punten);
  it.answer = "b"; assert.equal(nakijken(it), 0);
});

test("een vraag die naar een kaart verwijst, houdt die verwijzing", () => {
  assert.equal(itemsVan(vraag("fx-q10"), mix)[0].kaart, "bio-066");
  assert.equal(itemsVan(vraag("fx-q06"), mix)[0].kaart, undefined);
});

test("voorraad per vraagtype en per les komt uit de bank", () => {
  const { voorraad, items } = bankVoorraad({ eigen }, {});
  assert.equal(items, 26);
  assert.equal(voorraad.casus, 6);
  assert.equal(voorraad.mc, 9, "zes meerkeuze plus drie matrixrijen");
  assert.equal(voorraad.aanwijs, 2);
  assert.deepEqual(bankLessen({ eigen }).map(l => l.nr), [1, 2, 3]);
  assert.ok(bankOnderwerpen({ eigen }).some(o => o.onderwerp === "Pipetteren" && o.les === 2));
});

test("samenstellen: precies n vragen, alleen uit de gekozen lessen", () => {
  for (const zaad of [1, 2, 3, 4, 5]) {
    const { items } = bouwToets({ eigen }, { n: 10, mix: ALLES, lessen: [2], random: seeded(zaad) });
    assert.equal(items.length, 10);
    assert.ok(items.every(i => i.lesNr === 2), "alleen les 2");
  }
});

test("samenstellen: alleen de gekozen onderwerpen", () => {
  const { items } = bouwToets({ eigen }, { n: 30, mix: ALLES, onderwerpen: ["Gel"], random: seeded(2) });
  assert.ok(items.length > 0);
  assert.ok(items.every(i => i.onderwerp === "Gel"));
});

test("samenstellen: de verdeling over vormen wordt gevolgd", () => {
  const { items, aanpassing } = bouwToets({ eigen }, { n: 6, mix: { rekenen: 100 }, random: seeded(3) });
  const reken = items.filter(i => i.kind === "rekenen" && !i.casus).length;
  assert.equal(reken, 2, "alle losse rekenvragen");
  assert.equal(items.length, 6, "de rest wordt aangevuld");
  assert.deepEqual(aanpassing, []);
});

test("samenstellen: een vorm zonder voorraad valt weg met een melding", () => {
  const { items, aanpassing } = bouwToets({ eigen }, { n: 5, mix: { aanwijs: 50, mc: 50 }, lessen: [3], random: seeded(1) });
  assert.ok(aanpassing.some(a => /geen aanwijs/.test(a)), aanpassing.join());
  assert.equal(items.length, 5);
});

test("samenstellen: deelvragen van een casus staan bij elkaar, op volgorde en met letters", () => {
  for (const zaad of [1, 2, 3, 4, 5, 6]) {
    const { items } = bouwToets({ eigen }, { n: 26, mix: ALLES, random: seeded(zaad) });
    const c1 = items.filter(i => i.casus?.titel === "Een verdunningsreeks maken");
    assert.equal(c1.length, 3);
    const plek = items.indexOf(c1[0]);
    assert.deepEqual(items.slice(plek, plek + 3), c1, "naast elkaar");
    assert.deepEqual(c1.map(i => i.id), ["fx-q01", "fx-q02", "fx-q03"], "in de volgorde van de bank");
    assert.deepEqual(c1.map(i => i.casus.letter), ["A", "B", "C"]);
    assert.equal(c1[0].casus.punten, c1.reduce((s, i) => s + i.punten, 0));
    assert.match(c1[0].casus.tekst, /<table>/);
    assert.equal(c1[0].casus.afbeeldingen.length, 1);
  }
});

test("samenstellen: met dezelfde seed dezelfde toets (gedeelde link)", () => {
  const a = bouwToets({ eigen }, { n: 12, mix: ALLES, random: seeded(42) }).items.map(i => i.id);
  const b = bouwToets({ eigen }, { n: 12, mix: ALLES, random: seeded(42) }).items.map(i => i.id);
  assert.deepEqual(a, b);
});

test("samenstellen: alleen vragen uit het foutenboek", () => {
  const { items } = bouwToets({ eigen }, { n: 10, mix: ALLES, ids: ["fx-q06", "fx-q19"], random: seeded(1) });
  assert.deepEqual([...new Set(items.map(i => i.vraag))].sort(), ["fx-q06", "fx-q19"]);
});

test("samenstellen: te weinig vragen geeft een melding", () => {
  const { items, aanpassing } = bouwToets({ eigen }, { n: 60, mix: ALLES, random: seeded(1) });
  assert.equal(items.length, 26);
  assert.ok(aanpassing.some(a => /minder vragen/.test(a)));
});

test("de versleutelde eigen bank telt als eigen, met data:-foto's en een eigen casus", () => {
  const banken = { eigen, slides };
  assert.equal(bankVoorraad(banken, {}).items, 29);
  const { items } = bouwToets(banken, { n: 29, mix: ALLES, random: seeded(1) });
  const uitSlides = items.filter(i => i.id.startsWith("fs-"));
  assert.equal(uitSlides.length, 3);
  assert.ok(uitSlides.every(i => i.bron === "eigen"));
  // Zelfde casus-id als in de openbare bank, maar een andere casus: niet samengevoegd.
  const sleutels = new Set(items.filter(i => i.casus).map(i => i.casus.id));
  assert.ok(sleutels.has("eigen:fx-c01") && sleutels.has("slides:fx-c01"));
  assert.match(items.find(i => i.id === "fs-q01").casus.afbeeldingen[0].src, /^data:image\/png;base64,/);
  assert.match(items.find(i => i.id === "fs-q03").figuur.src, /^data:image\/png;base64,/);
  // Zonder de versleutelde bank (kluis dicht) werkt het gewoon.
  assert.equal(bouwToets({ eigen, slides: null }, { n: 10, mix: ALLES, random: seeded(1) }).items.length, 10);
});

test("officiële bank: alleen de vragen tellen, de varianten niet; bron kiest wat meedoet", () => {
  const banken = { eigen, officieel };
  assert.equal(bankVragen(banken, { bron: "officieel" }).length, 2, "variant v1 telt niet");
  const alleen = bouwToets(banken, { n: 10, mix: ALLES, bron: "officieel", random: seeded(1) });
  assert.ok(alleen.items.length === 2 && alleen.items.every(i => i.bron === "officieel"));
  assert.equal(alleen.items[0].casus.achtergrond[0], "een plasmidekaart");
  const samen = bouwToets(banken, { n: 28, mix: ALLES, bron: "alles", random: seeded(1) });
  assert.ok(samen.items.some(i => i.bron === "officieel") && samen.items.some(i => i.bron === "eigen"));
  const zelf = bouwToets(banken, { n: 28, mix: ALLES, bron: "eigen", random: seeded(1) });
  assert.ok(zelf.items.every(i => i.bron === "eigen"));
});

test("elk type in TYPEN heeft voorraad in de fixture", () => {
  const { voorraad } = bankVoorraad({ eigen }, {});
  for (const t of TYPEN) assert.ok(voorraad[t] > 0, t);
});

test("controle: de fixtures zijn geldig", () => {
  const bestaat = p => existsSync(new URL(`../${p}`, import.meta.url));
  for (const bank of [eigen, slides]) {
    const r = controleerToetsbank(bank, { module: "biomoleculen-labveiligheid", bestaat, lessen: [1, 2, 3] });
    assert.deepEqual(r.fouten, []);
  }
});

test("controle: vangt de fouten uit het formaat", () => {
  const slecht = {
    module: "x",
    casussen: [{ id: "c1", titel: "Eén vraag" }, { id: "c2", titel: "Leeg" }],
    vragen: [
      { id: "a", les_nr: 1, onderwerp: "o", vraag: "v", opties: ["x", "y"], correct: 2, casus: "c1" },
      { id: "a", les_nr: 1, onderwerp: "o", vraag: "v", kern: ["k"], opties: ["x", "y"], correct: 0 },
      { id: "b", les_nr: 1, onderwerp: "o", vraag: "v", kern: ["k"], casus: "zz" },
      { id: "c", les_nr: 1, onderwerp: "o", vraag: "v", reken: { antwoord: 1, marge: 2 } },
      { id: "d", les_nr: 1, onderwerp: "o", vraag: "v", aanwijs: { afbeelding: { src: "img/bestaat-niet.png", alt: "x" }, gebieden: [{ id: "a", x: 0, y: 0, w: 50, h: 50 }, { id: "b", x: 60, y: 0, w: 50, h: 10 }], correct: "z" } },
      { id: "e", les_nr: 1, onderwerp: "o", vraag: "v", afbeeldingen: [{ src: "data:image/png;base64,AAAA", alt: "ok" }], kern: ["k"] }
    ]
  };
  const { fouten } = controleerToetsbank(slecht, { module: "y", bestaat: p => p !== "img/bestaat-niet.png" });
  const heeft = re => assert.ok(fouten.some(f => re.test(f)), `${re} in ${fouten.join(" | ")}`);
  heeft(/module/);
  heeft(/vraag a: correct wijst buiten de opties/);
  heeft(/dubbele id/);
  heeft(/meer dan één vorm/);
  heeft(/casus zz bestaat niet/);
  heeft(/casus c1: heeft 1 vraag/);
  heeft(/casus c2: heeft 0 vragen/);
  heeft(/marge is relatief/);
  heeft(/bestaat-niet\.png bestaat niet/);
  heeft(/valt buiten de afbeelding/);
  heeft(/correct is geen gebied/);
  assert.ok(!fouten.some(f => /vraag e/.test(f)), "een data:-foto is geen ontbrekend bestand");
});

test("de echte officiële bank levert alleen items op die de toets kan tekenen", erBij, () => {
  const bank = JSON.parse(readFileSync(OFFICIEEL, "utf8"));
  const { items } = bouwToets({ officieel: bank }, { n: 40, mix: ALLES, bron: "officieel", random: seeded(9) });
  assert.ok(items.length >= 30);
  for (const it of items) {
    assert.ok(["mc", "open", "koppel", "volgorde", "rekenen", "aanwijs"].includes(it.kind), `${it.id}: ${it.kind}`);
    assert.ok(it.punten > 0 && it.prompt && it.model, it.id);
    if (it.kind === "mc") assert.ok(it.opts.some(o => o.id === it.correct), it.id);
  }
});

test("de echte toetsbanken (als ze er zijn) zijn geldig en speelbaar", () => {
  const modules = JSON.parse(readFileSync(new URL("../data/modules.json", import.meta.url), "utf8")).modules;
  for (const m of modules) {
    const pad = m.bestand.replace(".json", ".toetsbank.json");
    if (!existsSync(pad)) continue;
    const bank = JSON.parse(readFileSync(pad, "utf8"));
    const { items } = bouwToets({ eigen: bank }, { n: 20, mix: ALLES, random: seeded(1) });
    assert.ok(items.length > 0, m.id);
  }
});
