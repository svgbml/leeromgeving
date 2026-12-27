import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { sleutel, isPlaatSleutel, kaartenVan, bouwRij, telling, verborgen, beoordeelGetypt, klemVak, vakUitPunten, nieuwId,
  watOntbreekt, normaliseerPlaatje, naarBestand, uitBestand, figuurHtml } from "../src/domain/plaatjes.js";
import { deEnt } from "../src/domain/text.js";
import { normaliseProg } from "../src/domain/progress.js";
import { modules, metOverrides, lees } from "../tools/lib.js";

const DATA = lees("data/plaatjes.json");
const alle = Object.entries(DATA).flatMap(([mod, l]) => l.map(p => ({ mod, p })));
const v = (id, label) => ({ id, label, vak: [10, 10, 20, 5] });
const plaat = { id: "p", titel: "P", les: 0, src: "x", b: 100, h: 50, vlakken: [v("a", "ori"), v("b", "insert"), v("c", "insert in de MCS")] };

test("data/plaatjes.json: elke module heeft plaatjes en alles verwijst naar iets dat bestaat", () => {
  assert.deepEqual(new Set(Object.keys(DATA)), new Set(modules().map(m => m.id)));
  for (const m of modules()) {
    const lessen = new Set(metOverrides(m.bestand).data.lessen.map(l => l.nr));
    for (const p of DATA[m.id]) assert.ok(!p.les || lessen.has(p.les), `${m.id}/${p.id}: les ${p.les}`);
    const keys = kaartenVan(DATA[m.id]).map(k => k.key);
    assert.equal(new Set(keys).size, keys.length, `${m.id}: dubbele sleutel`);
  }
  for (const { p } of alle) for (const f of [p.src, p.smal.src]) assert.ok(existsSync(f), f);
});

// Wie een figuur wijzigt zonder tools/plaatjes.js te draaien, laat de vlakken op de oude plek staan.
test("data/plaatjes.json: de figuur heeft nog dezelfde maat, de vlakken vallen erbinnen en elke naam staat er nog in", () => {
  const norm = s => deEnt(s).toLowerCase().replace(/[^\p{L}\p{N}+]/gu, "");
  for (const { mod, p } of alle) for (const [f, veld] of [[p, "vak"], [p.smal, "smal"]]) {
    const svg = readFileSync(f.src, "utf8"), [, b, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
    assert.deepEqual([f.b, f.h], [+b, +h], `${mod}/${f.src}: draai node tools/plaatjes.js`);
    const tekst = norm([...svg.matchAll(/<text[\s\S]*?<\/text>/g)].map(t => t[0].replace(/<[^>]+>/g, "")).join(""));
    for (const x of p.vlakken) {
      const [l, t, w, d] = x[veld];
      assert.ok(l >= 0 && t >= 0 && w > 0 && d > 0 && l + w <= 100.05 && t + d <= 100.05, `${f.src}: ${x.id}`);
      // Van deze twee staat in de figuur een kortere tekst ("keten", "organisch:").
      if (!/^(elektronentransportketen|organische fase)/.test(x.label)) assert.ok(tekst.includes(norm(x.label.replace(/\s*\(.*\)$/, ""))), `${f.src}: "${x.label}" staat er niet meer in`);
    }
  }
});

test("sleutels blijven buiten de gewone kaarten en overleven de opslag", () => {
  const k = sleutel("dna-les02", "ori");
  assert.ok(isPlaatSleutel(k) && k.includes("~") && !isPlaatSleutel("dna-1~r"));
  assert.ok(normaliseProg({ cards: { [k]: { due: 1, s: 1, d: 5, last: 0 } } }).cards[k]);
});

test("een sessie: eerst wat klaarstaat, dan nieuwe namen tot het maximum", () => {
  const cards = { [sleutel("p", "b")]: { due: 5, iv: 1 }, [sleutel("p", "c")]: { due: 500, iv: 9 } };
  assert.deepEqual(bouwRij([plaat], cards, { now: 10 }).map(k => k.vlak.id), ["b", "a"]);
  assert.deepEqual(bouwRij([plaat], {}, { now: 10, nieuw: 2 }).map(k => k.vlak.id), ["a", "b"]);
  assert.deepEqual(telling([plaat], cards, 10), { n: 3, due: 1, nieuw: 1, beheerst: 1, volgende: 500 });
});

test("alleen de vraag afdekken: namen die het antwoord verklappen blijven ook dicht", () => {
  assert.deepEqual([...verborgen(plaat.vlakken, plaat.vlakken[1], "een")], ["b", "c"]);
  assert.deepEqual([...verborgen(plaat.vlakken, plaat.vlakken[0], "een")], ["a"]);
  assert.equal(verborgen(plaat.vlakken, plaat.vlakken[0]).size, 3);
});

test("getypte namen: typfout mag, een ander getal of een andere naam uit de figuur niet", () => {
  const vl = [v("a", "obligaat aeroob"), v("b", "obligaat anaeroob"), v("c", "5'-overhang: GATC"), v("d", "NADP⁺ → NADPH"), v("e", "lipide A (endotoxine)")];
  assert.equal(beoordeelGetypt("Obligaat aeroob", vl[0], vl), 1);
  assert.ok(beoordeelGetypt("obligat aeroob", vl[0], vl) >= 0.85);
  assert.equal(beoordeelGetypt("obligaat anaeroob", vl[0], vl), 0);
  assert.ok(beoordeelGetypt("3'-overhang: GATC", vl[2], vl) < 0.6);
  assert.ok(beoordeelGetypt("NADP+ -> NADPH", vl[3], vl) >= 0.85);
  assert.equal(beoordeelGetypt("endotoxine", vl[4], vl), 1);
  assert.equal(beoordeelGetypt("", vl[0], vl), 0);
  assert.equal(beoordeelGetypt("2 H2O", v("x", "2 H₂O"), []), 1);
  // Elke naam in de data is met zichzelf goed, ook korte en omgekeerde.
  for (const { p } of alle) for (const x of p.vlakken) assert.equal(beoordeelGetypt(x.label, x, p.vlakken), 1, `${p.id}: ${x.label}`);
});

test("vlakken blijven binnen de figuur", () => {
  assert.deepEqual(klemVak([95, -4, 20, 0.2]), [80, 0, 20, 1.5]);
  assert.deepEqual(vakUitPunten({ x: 50, y: 40 }, { x: 20, y: 60 }), [20, 40, 30, 20]);
});

const eigen = () => ({ id: nieuwId(), mod: "m2", titel: "Mijn cel", les: 2, src: "data:image/png;base64,iVBORw0KGgo=", b: 10, h: 10, vlakken: [v("v1", "kern")], t: 5 });

test("eigen plaatjes: bewaren als bestand en weer openen", () => {
  const p = eigen(), { goed, fout } = uitBestand(naarBestand([p]), ["m1", "m2"]);
  assert.deepEqual(goed, [p]); assert.equal(fout, 0);
  assert.equal(uitBestand(naarBestand([p]), ["m1"]).goed[0].mod, "m1");
  assert.throws(() => uitBestand("{}", ["m1"]), /geen bestand/);
  assert.throws(() => uitBestand("geen json", ["m1"]), /geen bestand/);
  assert.deepEqual(watOntbreekt({ titel: " ", vlakken: [] }).length, 2);
  assert.deepEqual(watOntbreekt(p), []);
});

test("eigen plaatjes: onveilige of kapotte invoer wordt geweigerd, en tekst komt ontsnapt in de pagina", () => {
  const ok = x => normaliseerPlaatje({ ...eigen(), ...x }, ["m1", "m2"]);
  for (const x of [{ src: "https://elders.nl/x.png" }, { src: "data:image/svg+xml;base64,PHN2Zz4=" }, { src: `data:image/png;base64,AA" onerror="x` },
    { id: "../x" }, { id: "eigen-\"><b" }, { id: "gramkleuring" }, { vlakken: [] }, { titel: "" }, { b: 0 }]) assert.equal(ok(x), null, JSON.stringify(x));
  assert.equal(ok({ vlakken: [v("v1", "a"), v("v1", "dubbel"), v("x\"", "b"), { id: "v3", label: "c", vak: [1, 2, 3, "4"] }] }).vlakken.length, 1);
  const html = figuurHtml(ok({ titel: "<img onerror=1>" }), { alt: `"><script>`, klasse: () => "k" });
  assert.ok(!html.includes("<script>"));
});
