import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { kiesOpgave, noteerAntwoord, leegStand, foutKeys, kijkNaTekst, voegTrainersSamen, normaliseTrainers } from "../src/domain/trainers/kern.js";
import * as mol from "../src/domain/trainers/moleculen.js";
import * as reken from "../src/domain/trainers/rekentrainer.js";
import * as micro from "../src/domain/trainers/microscopie.js";
import * as stat from "../src/domain/trainers/statistiek.js";
import * as term from "../src/domain/trainers/termen.js";
import * as pcr from "../src/domain/trainers/pcr.js";
import * as pipet from "../src/domain/trainers/pipet.js";
import * as immuun from "../src/domain/trainers/immunologie.js";
import * as T from "../src/domain/trainers/toetsen.js";
import { goedGerekend, SJABLONEN } from "../src/domain/rekenen.js";
import { samenvoegen, SYNC_VERSIE } from "../src/domain/progress.js";
import { foutSleutels } from "../src/domain/fouten.js";
import { spreekTekst, stukken, kiesStem } from "../src/domain/spraak.js";

const maakRng = z => () => { z = (z + 0x6d2b79f5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const bijna = (a, b, m = 1e-6) => assert.ok(Math.abs(a - b) <= m, `${a} is geen ${b}`);

const TRAINERS = { structuren: mol, rekenen: reken, microscopie: micro, statistiek: stat, termen: term, pcr, pipet, immunologie: immuun };
for (const [naam, m] of Object.entries(TRAINERS)) test(`trainer ${naam}: elke opgave is compleet en heeft precies één juist antwoord`, () => {
  const pool = m.pool(), rng = maakRng(7), keys = new Set();
  for (const p of pool) {
    assert.ok(!keys.has(p.key), `dubbele sleutel ${p.key}`); keys.add(p.key);
    for (let i = 0; i < 12; i++) {
      const v = p.maak(rng), alles = JSON.stringify(v);
      assert.doesNotMatch(alles, /undefined|NaN|Infinity/, p.key);
      assert.ok(v.vraag && v.uitleg, p.key);
      if (v.opties) {
        assert.ok(v.opties.length >= 3, `${p.key}: te weinig opties`);
        assert.equal(new Set(v.opties).size, v.opties.length, `${p.key}: dubbele optie`);
        assert.ok(v.juist >= 0 && v.juist < v.opties.length, p.key);
      } else if (v.wijs) {
        const putjes = [...v.beeld.matchAll(/data-w="([^"]+)"/g)].map(m => m[1]);
        assert.ok(v.wijs.goed.length && v.wijs.goed.every(w => putjes.includes(w)), p.key);
      } else if (v.invoer.soort === "getal") {
        assert.ok(Number.isFinite(v.invoer.getal), p.key);
        // Het antwoord dat de app zelf toont, moet ook goed gerekend worden.
        assert.ok(goedGerekend(v.invoer.antwoord.replace("−", "-"), v.invoer.getal, v.invoer.marge || 1e-6, v.invoer.eenheid), `${p.key}: ${v.invoer.antwoord} bij ${v.invoer.getal}`);
      } else assert.equal(kijkNaTekst(v.invoer.antwoord, [v.invoer.antwoord, ...(v.invoer.ook || [])]), "goed", p.key);
    }
  }
});

test("rekentrainer: elk sjabloon van de oefentoets doet mee", () => {
  const ids = new Set(reken.opgavesoorten.map(s => s.id));
  for (const s of SJABLONEN) assert.ok(ids.has(s.id), `${s.id} mist een groep en formule in rekentrainer.js`);
});

test("microscopie: elke tekening en elke foto bestaat", () => {
  assert.deepEqual(micro.zonderTekening(), []);
  for (const f of micro.fotos) { assert.ok(existsSync(new URL(`../${f.src}`, import.meta.url)), f.src); assert.match(f.credit, /CC BY|publiek domein/); }
});

test("moleculen: lading van zijketens en een peptide", () => {
  assert.equal(mol.heleLading("asp", 7), -1); assert.equal(mol.heleLading("asp", 1), 0);
  assert.equal(mol.heleLading("lys", 7), 1); assert.equal(mol.heleLading("lys", 13), 0);
  assert.equal(mol.heleLading("his", 8), 0); assert.equal(mol.heleLading("gly", 7), 0);
  assert.equal(mol.peptideLading(["lys", "arg", "asp"], 7), 1);
  assert.equal(mol.aminozuren.length, 20);
  bijna(mol.aminozuren.find(a => a.id === "trp").massa, 204.23, 0.02);
});

test("kern: fout komt terug, nooit twee keer dezelfde, alleen fouten", () => {
  const pool = ["a", "b", "c"].map(key => ({ key })), s = leegStand(), rng = maakRng(3);
  noteerAntwoord(s, "a", false, 1); noteerAntwoord(s, "b", true, 2);
  assert.deepEqual(foutKeys(s, pool), ["a"]);
  assert.equal(kiesOpgave(pool, s, rng, { alleenFouten: true }).key, "a");
  let v = null; for (let i = 0; i < 60; i++) { const p = kiesOpgave(pool, s, rng, { vorige: v }).key; assert.notEqual(p, v); v = p; }
  noteerAntwoord(s, "a", true, 3);
  assert.equal(kiesOpgave(pool, s, rng, { alleenFouten: true }), null);
});

test("kern: getypte antwoorden", () => {
  assert.equal(kijkNaTekst("  Dilute ", ["to dilute"]), "goed");
  assert.equal(kijkNaTekst("cysteine", ["Cysteïne"]), "goed");
  assert.equal(kijkNaTekst("supernatent", ["supernatant"]), "bijna");
  assert.equal(kijkNaTekst("gel", ["well"]), "fout");
  assert.equal(kijkNaTekst("Glu", ["Gln"], { code: true }), "fout");
  assert.equal(kijkNaTekst("", ["x"]), "fout");
});

test("trainers synchroniseren: laatste stand per opgave wint, wissen blijft gewist", () => {
  const i = (ok, t) => ({ ok, no: 0, f: 0, t });
  const a = { termen: { items: { x: i(1, 10), y: i(1, 5) } } }, b = { termen: { items: { x: i(2, 20) } }, rekenen: { items: { z: i(1, 1) } } };
  assert.deepEqual(voegTrainersSamen(a, b).termen.items, { x: i(2, 20), y: i(1, 5) });
  assert.deepEqual(voegTrainersSamen(a, { termen: { items: {}, gewist: 7 } }).termen, { items: { x: i(1, 10) }, gewist: 7 });
  assert.deepEqual(normaliseTrainers({ a: 3, b: { items: { c: null } } }), { b: { items: {} } });
  const basis = { versie: SYNC_VERSIE, modules: {}, t: 0 };
  const r = samenvoegen({ ...basis, trainers: a }, { ...basis, trainers: b });
  assert.equal(r.algemeen, true); assert.equal(r.resultaat.trainers.termen.items.x.ok, 2);
  // Een oudere momentopname zonder trainers verandert niets.
  assert.equal(samenvoegen({ ...basis, trainers: a }, basis).algemeen, false);
});

// Verwachte waarden uit SciPy 1.x (ttest_1samp, ttest_rel, ttest_ind, f_oneway, mannwhitneyu, wilcoxon, kruskal, chi2_contingency, fisher_exact, pearsonr, spearmanr).
test("statistiek: p-waarden komen overeen met SciPy", () => {
  const a = [5.1, 4.8, 6.2, 5.9, 5.5, 6.8], b = [6.3, 7.1, 6.9, 5.8, 7.4, 8.0], c = [4.1, 5.2, 4.9, 5.0, 4.4, 5.6];
  const V = { een: 0.0627586437, gepaard: 0.01833589872, welch: 0.02109428209, anova: 0.0004989636639, mwu: 0.02597402597, wil: 0.0625, kw: 0.004171280718, chi: 0.006169899321, fisher: 0.0197666111, pearson: 0.4695509726, spearman: 0.622787172 };
  bijna(T.tEen(a, 5).p, V.een); bijna(T.tGepaard(a, b).p, V.gepaard); bijna(T.welch(a, b).p, V.welch); bijna(T.anova([a, b, c]).p, V.anova);
  bijna(T.mannWhitney(a, b).p, V.mwu); bijna(T.wilcoxon(a, b).p, V.wil); bijna(T.kruskal([a, b, c]).p, V.kw);
  bijna(T.chiOnafhankelijk([[30, 10], [18, 22]]).p, V.chi); bijna(T.fisher([[1, 9], [6, 3]]).p, V.fisher);
  bijna(T.pearson(a, b).p, V.pearson); bijna(T.spearman(a, b).p, V.spearman); bijna(T.pChi(3.841458820694124, 1), 0.05);
});

test("statistiek: elk eind van de keuzeboom is een toets, en elke toets is te bereiken", () => {
  const bereikt = new Set(), gezien = new Set();
  const loop = k => { if (k[0] === "=") { assert.ok(stat.TOETSEN[k.slice(1)], k); bereikt.add(k.slice(1)); return; } assert.ok(stat.BOOM[k], k); gezien.add(k); stat.BOOM[k].a.forEach(([, n]) => loop(n)); };
  loop("start");
  assert.deepEqual([...bereikt].sort(), Object.keys(stat.TOETSEN).sort());
  assert.equal(gezien.size, Object.keys(stat.BOOM).length);
});

test("foutenronde: laatste fout eerst, alleen kaarten", () => {
  assert.deepEqual(foutSleutels({ a: "2026-01-01T00:00:00Z", b: "2026-02-01T00:00:00Z", vraag: "2026-03-01T00:00:00Z" }, k => k !== "vraag"), ["b", "a"]);
});

test("spraak: tekst wordt voorleesbaar en in stukken gehakt", () => {
  assert.doesNotMatch(spreekTekst("<b>DNA</b> → <i>RNA</i><br>klaar"), /[<>→]/);
  const lang = "Dit is een zin over eiwitten. ".repeat(30), s = stukken(lang);
  assert.ok(s.length > 1 && s.every(x => x.length <= 180));
  assert.equal(s.join(" ").replace(/\s+/g, " ").trim(), lang.trim());
  assert.equal(kiesStem([{ lang: "en-US", name: "a" }, { lang: "nl-NL", name: "b" }], "nl").name, "b");
  assert.ok(!kiesStem([{ lang: "en-US", name: "a" }], "nl"));
});

test("pipet: de aangewezen putjes wijken echt af en het venster klopt", () => {
  for (const x of pipet.fouten.filter(y => y.zoek)) for (let z = 0; z < 20; z++) {
    const p = pipet.maakPlaat(x.id, maakRng(z));
    assert.equal(new Set(p.goed).size, p.goed.length, x.id);
    assert.ok(p.goed.length < 96, x.id);
    if (["leeg", "dubbel", "schuif", "kanaal", "verzet", "rand"].includes(x.id)) p.putjes.forEach((w, i) => {
      const naam = pipet.putje(Math.floor(i / 12), i % 12);
      assert.equal(Math.abs(w.v - 1) > .1, p.goed.includes(naam), `${x.id} ${naam}`);
    });
  }
  const P = n => pipet.PIPETTEN.find(p => p.naam === n);
  assert.equal(pipet.venster(P("P20"), 12.5), "125"); assert.equal(pipet.venster(P("P200"), 75), "075"); assert.equal(pipet.venster(P("P1000"), 850), "085");
});

test("pcr en immunologie: elk geval verwijst naar bestaande, andere gevallen", () => {
  for (const lijst of [pcr.gevallen, pipet.fouten, immuun.cellen, immuun.cytokinen, immuun.testen]) {
    const ids = new Set(lijst.map(x => x.id));
    for (const x of lijst) { assert.ok(x.lijkt.length >= 3, x.id); for (const l of x.lijkt) assert.ok(ids.has(l) && l !== x.id, `${x.id} > ${l}`); }
  }
});
