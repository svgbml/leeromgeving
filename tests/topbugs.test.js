// Regressietests bij de fouten uit de scan van december 2026.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { verdeelPunten } from "../src/domain/examentoets.js";
import { leesGetal, goedGerekend } from "../src/domain/rekenen.js";
import { clozes, richCloze, sessieSleutels } from "../src/domain/kaarten.js";
import { samenvoegen, voegProgSamen, emptyProg, normaliseProg, SYNC_VERSIE } from "../src/domain/progress.js";
import { moduleSummary } from "../src/domain/stats.js";

const kaart = (last, extra = {}) => ({ iv: 1, reps: 1, lapses: 0, due: last + 1, s: 2, d: 5, last, ...extra });
const prog = x => ({ ...emptyProg(), ...x });
const foto = (modules, x = {}) => ({ versie: SYNC_VERSIE, t: 0, modules, dagboek: {}, mijlpalen: {}, toetsdata: {}, toetsdataT: 0, ...x });

test("matrix: elke rij is minstens één punt waard", () => {
  assert.deepEqual(verdeelPunten(2, 4), [1, 1, 1, 1]);
  assert.deepEqual(verdeelPunten(6, 4), [2, 2, 1, 1]);
});

test("getallen: duizendpunten, macht van tien, minteken en eenheid", () => {
  assert.equal(leesGetal("64.000.000"), 64e6);
  assert.equal(leesGetal("3,8 · 10⁻³"), 0.0038);
  assert.equal(leesGetal("1,5×10³"), 1500);
  assert.equal(leesGetal("1,5·10^3"), 1500);
  assert.equal(leesGetal("10^6"), 1e6);
  assert.equal(leesGetal("−3"), -3);
  assert.ok(goedGerekend("240.000", 240000, 0));
  assert.ok(goedGerekend("1.500", 1.5, 0));
  assert.ok(goedGerekend("12 mL", 12, 0, "ml"));
  assert.ok(goedGerekend("12 ul", 12, 0, "µL"), "µ staat niet op elk toetsenbord");
  assert.ok(goedGerekend("50%", 50, 0, "%"));
  assert.ok(goedGerekend("0,35 h⁻¹", 0.35, 0, "h⁻¹"));
  assert.ok(!goedGerekend("12 L", 12, 0, "mL"), "een andere eenheid is fout");
  assert.ok(!goedGerekend("240", 240000, 0));
  assert.ok(Number.isNaN(leesGetal("")));
});

test("invulkaart: gat en markering zijn opmaak, andere HTML blijft tekst", () => {
  const [c] = clozes({ uitleg: 'De <b>ligase</b> plakt <img src=x onerror="a()">' });
  assert.match(richCloze(c.vraag), /<span class="gat">\[…\]<\/span>/);
  assert.match(richCloze(c.vol), /<mark><b>ligase<\/b><\/mark>/);
  assert.ok(!richCloze(c.vraag).includes("<img"));
});

test("sessie: richting 'achter' geeft nieuwe kaarten, broers pas later", () => {
  const b = { id: "x", uitleg: "De <b>ligase</b> plakt" }, o = { richting: "achter", cloze: true };
  assert.deepEqual(sessieSleutels([b], {}, o, { now: 100, ruimte: 5 }), { due: [], nieuw: ["x~r"] });
  assert.deepEqual(sessieSleutels([b], { "x~r": kaart(10) }, o, { now: 100, ruimte: 5 }), { due: ["x~r"], nieuw: ["x~c1"] });
  assert.deepEqual(sessieSleutels([b], {}, { richting: "beide" }, { now: 100, ruimte: 5 }).nieuw, ["x"]);
  const s = moduleSummary([{ id: "x", begrip: "a", uitleg: "b", les: "Les 1" }], prog({ cards: { "x~r": kaart(10) } }));
  assert.equal(s.gezien, 1);
});

test("sync: herhalingen van twee apparaten blijven allebei staan", () => {
  const pc = foto({ m: prog({ t: 900, cards: { a: kaart(900), b: kaart(100) }, sterren: { a: 1 } }) });
  const tel = foto({ m: prog({ t: 800, cards: { b: kaart(800), c: kaart(700) } }) });
  const m = samenvoegen(pc, tel).resultaat.modules.m;
  assert.deepEqual(Object.keys(m.cards).sort(), ["a", "b", "c"]);
  assert.equal(m.cards.b.last, 800);
  assert.deepEqual(m.sterren, { a: 1 });
});

test("sync: na één ronde zijn beide kanten gelijk en is er niets meer gewijzigd", () => {
  const pc = foto({ m: prog({ t: 900, cards: { a: kaart(900) }, quiz: { q: { ok: 2, no: 0 } } }) });
  const tel = foto({ m: prog({ t: 800, cards: { c: kaart(700) }, history: [{ date: "2026-12-01T10:00:00.000Z", per: {}, ok: 1, n: 2 }] }) });
  const een = samenvoegen(pc, tel).resultaat, twee = samenvoegen(tel, een);
  assert.deepEqual(twee.gewijzigd, ["m"]);
  assert.deepEqual(samenvoegen(twee.resultaat, een).gewijzigd, []);
  assert.deepEqual(samenvoegen(een, twee.resultaat).gewijzigd, []);
});

test("sync: gewiste voortgang komt niet terug, wat je daarna leert wel", () => {
  const gewist = normaliseProg(prog({ t: 1000, gewist: 1000 }));
  const oud = prog({ t: 900, cards: { a: kaart(900) }, quiz: { q: { ok: 1, no: 0 } }, notities: { a: "x" },
    history: [{ date: new Date(900).toISOString(), per: {}, ok: 1, n: 1 }] });
  for (const m of [voegProgSamen(gewist, oud), voegProgSamen(oud, gewist)]) {
    assert.deepEqual([m.cards, m.quiz, m.notities, m.history], [{}, {}, {}, []]);
  }
  const later = voegProgSamen(gewist, prog({ t: 1100, cards: { a: kaart(900), b: kaart(1100) } }));
  assert.deepEqual(Object.keys(later.cards), ["b"]);
});

test("sync: een teruggedraaide beoordeling komt niet terug, een nieuwe wel", () => {
  const extern = prog({ t: 500, cards: { a: kaart(500), b: kaart(500) } });
  const lokaal = prog({ t: 600, cards: { b: kaart(100) }, terug: { a: 600, b: 600 } });
  for (const m of [voegProgSamen(lokaal, extern), voegProgSamen(extern, lokaal)]) {
    assert.equal(m.cards.a, undefined); assert.equal(m.cards.b.last, 100);
    assert.equal(voegProgSamen(m, prog({ t: 700, cards: { a: kaart(700) } })).cards.a.last, 700);
  }
});

test("sync: alleen een nieuwe toetsdatum of dagboekdag telt ook als wijziging", () => {
  const r = samenvoegen(foto({}), foto({}, { toetsdata: { m: "2027-01-20" }, toetsdataT: 5 }));
  assert.equal(r.algemeen, true);
  assert.equal(samenvoegen(r.resultaat, r.resultaat).algemeen, false);
});

test("meldingen: tekst die op een formule lijkt wordt als tekst opgeslagen", () => {
  const ctx = vm.createContext({});
  vm.runInContext(readFileSync("tools/meldingen-appsscript.gs", "utf8"), ctx);
  for (const s of ["=IMPORTXML(1)", "+1", "-1", "@x", " =1"]) assert.equal(ctx.kort_(s, 99), `'${s}`);
  assert.equal(ctx.kort_("gewoon = tekst", 99), "gewoon = tekst");
});
