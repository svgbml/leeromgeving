// Kopje Bio-informatica: verslag opknippen, agenda, HGVS-trainer, bomen en het vleugelbestand.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { deelVerslag, deelIn, metAanvullingen, agendaStand, deelOpdrachten } from "../src/domain/bio.js";
import { maakOpgave, kijkNa, schuif3 } from "../src/domain/hgvs.js";
import { maakBoom, maakBoomvraag, zelfdeTopologie, zustergroep, draai, wisselTips, clades, tips, svgBoom } from "../src/domain/boom.js";
import { VLEUGELS, vleugelBijModule, tabsVan } from "../src/domain/vleugels.js";
import { bioSjablonen, goedGerekend } from "../src/domain/rekenen.js";

const lees = p => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const cfg = JSON.parse(lees("data/jaar-2/periode-2/dna-kraak-de-code.bio.json"));
const md = lees("data/verslagen/dna-kraak-de-code.md");

// Vaste toevalsgenerator, zodat een fout altijd terug te halen is.
const zaad = s => () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);

test("vleugel bio hoort alleen bij DNA kraak de code en heeft Agenda als eerste tab", () => {
  assert.equal(vleugelBijModule("bio", "dna-kraak-de-code"), true);
  assert.equal(vleugelBijModule("bio", "de-cel"), false);
  assert.equal(vleugelBijModule("lab", "de-cel"), true, "vleugels zonder modules gelden overal");
  assert.equal(tabsVan("bio")[0].id, "agenda");
});

test("deelIn: soort en tag per kop", () => {
  assert.deepEqual(deelIn("Toets jezelf", cfg), { soort: "opdracht", tag: "zelf", noot: cfg.noten["Toets jezelf"] });
  assert.equal(deelIn("Veelgemaakte fouten in Les 12", cfg).tag, "zelf");
  assert.equal(deelIn("De E-value", cfg).tag, "verplicht");
  assert.equal(deelIn("Bronnen bij Les 13", cfg).soort, "bron");
  assert.equal(deelIn("De HGVS-opgaven uitgewerkt", cfg).soort, "opdracht");
});

test("deelVerslag: precies les 11 t/m 14, met lesstof, opdrachten en bronnen", () => {
  const lessen = deelVerslag(md, cfg);
  assert.deepEqual(lessen.map(l => l.nr), [11, 12, 13, 14]);
  for (const l of lessen) {
    assert.ok(l.secties.filter(s => s.soort === "les").length >= 5, `les ${l.nr} heeft te weinig lesstof`);
    assert.ok(l.secties.some(s => s.kop === "Toets jezelf" && s.soort === "opdracht"), `les ${l.nr} mist Toets jezelf`);
    assert.ok(l.secties.some(s => s.soort === "bron"), `les ${l.nr} mist bronnen`);
    for (const s of l.secties) assert.ok(s.md.length > 0, `les ${l.nr} › ${s.kop} is leeg`);
  }
  // Niets uit andere lessen erin, en geen tekst kwijt: het verslag blijft één bron.
  assert.ok(!lessen.some(l => l.secties.some(s => /Plasmide 101/.test(s.kop))));
});

test("elke aanvulling landt in een bestaande les, op de bedoelde plek", () => {
  const lessen = metAanvullingen(deelVerslag(md, cfg), cfg.aanvullingen);
  for (const a of cfg.aanvullingen) {
    const les = lessen.find(l => l.nr === a.les);
    assert.ok(les, `les ${a.les} bestaat niet`);
    const i = les.secties.findIndex(s => s.kop === a.kop);
    assert.ok(i > 0, `${a.kop} staat er niet in`);
    assert.equal(les.secties[i].tag, a.tag || "zelf");
    if (a.na) assert.ok(les.secties[i - 1].kop.startsWith(a.na), `${a.kop} staat niet na "${a.na}"`);
  }
});

test("agenda: vier lessen met datum, elk punt heeft een tag en een geldige knop", () => {
  const routes = new Set(["flashcards", "toets", "begrippen", "verslag", ...tabsVan("bio").map(t => `bio/${t.id}`)]);
  const lessen = cfg.agenda.lessen;
  assert.deepEqual(lessen.map(l => l.les), [11, 12, 13, 14]);
  for (const l of lessen) {
    assert.ok(!Number.isNaN(new Date(l.start).getTime()) && new Date(l.eind) > new Date(l.start), `les ${l.les}: datum`);
    for (const deel of ["voor", "tijdens", "na"]) {
      assert.ok(l[deel].length, `les ${l.les} mist ${deel}`);
      for (const p of l[deel]) {
        assert.ok(["verplicht", "zelf"].includes(p.tag), `les ${l.les} ${deel}: tag`);
        if (p.link) assert.ok(routes.has(p.link.route), `onbekende route ${p.link.route}`);
      }
    }
  }
});

test("agendaStand: geweest, vandaag en komend", () => {
  const l = [{ les: 2, start: "2026-12-18T09:00", eind: "2026-12-18T11:30" }, { les: 1, start: "2026-12-16T12:00", eind: "2026-12-16T14:30" }];
  const s = agendaStand(l, new Date("2026-12-16T13:00"));
  assert.deepEqual(s.lessen.map(x => [x.les, x.status, x.dagen]), [[1, "vandaag", 0], [2, "komend", 2]]);
  assert.equal(agendaStand(l, new Date("2026-12-16T15:00")).volgende.les, 2, "na afloop telt de les als geweest");
  assert.equal(agendaStand(l, new Date("2027-01-01T12:00")).volgende, null);
});

test("schuif3: deletie in een reeks gelijke basen gaat naar de meest 3' positie", () => {
  assert.deepEqual(schuif3("TGGGGCAT", 2, 2), [5, 5, 1]);
  assert.deepEqual(schuif3("ATGTGGTCCAGTTCCCACGAT", 10, 12), [10, 12, 3]);
  assert.deepEqual(schuif3("ATGCCCA", 4, 4), [6, 6, 1]);
});

// De notatie toepassen op de referentie moet de variant opleveren.
function pasToe(seq, antwoord) {
  let m;
  if ((m = /^c\.(\d+)([ACGT])>([ACGT])$/.exec(antwoord))) return seq.slice(0, m[1] - 1) + m[3] + seq.slice(m[1]);
  if ((m = /^c\.(\d+)(?:_(\d+))?del$/.exec(antwoord))) return seq.slice(0, m[1] - 1) + seq.slice(m[2] || m[1]);
  if ((m = /^c\.(\d+)(?:_(\d+))?dup$/.exec(antwoord))) { const e = Number(m[2] || m[1]); return seq.slice(0, e) + seq.slice(m[1] - 1, e) + seq.slice(e); }
  if ((m = /^c\.(\d+)_(\d+)ins([ACGT]+)$/.exec(antwoord))) return seq.slice(0, m[1]) + m[3] + seq.slice(m[1]);
  throw new Error(`onbekende notatie ${antwoord}`);
}

test("HGVS-trainer: het antwoord beschrijft de variant echt, volgens de 3'-regel", () => {
  const rng = zaad(7);
  for (let i = 0; i < 400; i++) {
    const o = maakOpgave(rng);
    assert.equal(pasToe(o.seq, o.antwoord), o.varSeq, `${o.seq} → ${o.varSeq}: ${o.antwoord}`);
    assert.ok(o.seq.startsWith("ATG"));
    if (o.soort === "del" || o.soort === "dup") {
      const [b, e] = o.antwoord.match(/\d+/g).map(Number).concat([]).length === 2 ? o.antwoord.match(/\d+/g).map(Number) : [Number(o.antwoord.match(/\d+/)[0]), Number(o.antwoord.match(/\d+/)[0])];
      assert.deepEqual(schuif3(o.seq, b, e).slice(0, 2), [b, e], `${o.antwoord} is niet de meest 3' positie`);
    }
    if (o.soort === "ins") {
      const [, p, x] = /^c\.(\d+)_\d+ins([ACGT]+)$/.exec(o.antwoord);
      assert.notEqual(o.seq.slice(p - x.length, Number(p)), x, "een kopie van de voorafgaande basen is een dup");
    }
  }
});

test("HGVS kijkNa: hoofdletters, ontbrekende c. en basen achter del", () => {
  const o = { soort: "del", antwoord: "c.5del" };
  assert.equal(kijkNa("C.5DEL", o).goed, true);
  assert.equal(kijkNa("5del", o).goed, true);
  assert.ok(kijkNa("5del", o).tip);
  assert.equal(kijkNa("c.5delG", o).goed, true);
  assert.equal(kijkNa("c.4del", o).goed, false);
  assert.equal(kijkNa("", o).goed, false);
  assert.equal(kijkNa("c.6_7insC", { soort: "dup", antwoord: "c.6dup" }).goed, false);
});

test("bomen: draaien houdt de topologie, de zustergroep klopt", () => {
  const rng = zaad(3);
  for (let i = 0; i < 100; i++) {
    const b = maakBoom(rng, ["A", "B", "C", "D", "E"]);
    assert.ok(zelfdeTopologie(b, draai(rng, b)));
    assert.deepEqual(tips(b).sort(), ["A", "B", "C", "D", "E"]);
  }
  const b = { kind: [{ kind: [{ naam: "A" }, { naam: "B" }] }, { naam: "C" }] };
  assert.deepEqual(zustergroep(b, ["A"]), ["B"]);
  assert.deepEqual(zustergroep(b, ["A", "B"]), ["C"]);
  assert.equal(zelfdeTopologie(b, wisselTips(b, "A", "C")), false);
  assert.ok(clades(b).includes("A,B"));
  assert.match(svgBoom(b), /^<svg[\s\S]*<\/svg>$/);
});

test("bomenvragen: het juiste antwoord staat tussen de opties en klopt met de boom", () => {
  const rng = zaad(11);
  for (let i = 0; i < 200; i++) {
    const q = maakBoomvraag(rng);
    assert.ok(q.correct >= 0 && q.correct < q.opties.length, q.vraag);
    assert.equal(new Set(q.opties).size, q.opties.length, "dubbele opties");
    if (q.soort === "topo") assert.equal(q.correct === 0, zelfdeTopologie(q.bomen[0], q.bomen[1]));
  }
});

test("rekensjablonen bio: eigen antwoord goed, 1,5 keer het antwoord fout", () => {
  const rng = zaad(5);
  for (const s of bioSjablonen()) for (let i = 0; i < 30; i++) {
    const v = s.maak(rng);
    assert.ok(Number.isFinite(v.antwoord), s.id);
    assert.ok(goedGerekend(String(v.antwoord), v.antwoord, v.marge), `${s.id} keurt eigen antwoord af`);
    assert.ok(!goedGerekend(String(v.antwoord * 1.5), v.antwoord, v.marge), `${s.id} keurt fout antwoord goed`);
  }
  assert.ok(bioSjablonen().every(s => s.modules.includes("dna-kraak-de-code") && [11, 12, 13, 14].includes(s.les)));
});

test("de vleugeltabel heeft bio, en geen andere vleugel is per module beperkt", () => {
  assert.ok(VLEUGELS.bio.modules?.length);
  for (const [id, v] of Object.entries(VLEUGELS)) if (id !== "bio") assert.equal(v.modules, undefined, id);
});

test("deelOpdrachten: elke opdracht van les 11 t/m 14 met stappenplan en uitwerking", () => {
  const op = deelOpdrachten(lees("data/verslagen/dna-kraak-de-code.bioinformatica.md"));
  assert.deepEqual(op.lessen.map(l => l.nr), [11, 12, 13, 14]);
  assert.deepEqual(op.lessen.map(l => l.opdrachten.length), [6, 15, 7, 9]);
  for (const l of op.lessen) for (const [i, o] of l.opdrachten.entries()) {
    assert.equal(o.nr, `${l.nr}.${i + 1}`, "opdrachten op volgorde");
    assert.ok(o.vraag.length > 20, `${o.nr} mist de vraag of inleiding`);
    assert.ok(o.delen.some(d => d.soort === "stappen"), `${o.nr} mist een stappenplan`);
    assert.ok(o.delen.some(d => d.soort === "uitwerking"), `${o.nr} mist een uitwerking`);
    assert.ok(o.delen.every(d => d.md), `${o.nr} heeft een leeg onderdeel`);
  }
  assert.ok(op.lessen[0].extra.some(x => /Inleverlijst/.test(x.kop)));
  assert.match(op.eind.md, /Waar je op beoordeeld wordt/);
  assert.ok(op.eind.stappen.some(s => /^Deel 7/.test(s.titel)));
  assert.ok(!/@/.test(op.open.md), "geen e-mailadressen op de openbare site");
});

test("deelOpdrachten: kleine invoer", () => {
  const op = deelOpdrachten(`## Les 1 – Iets
### Theorie
weg
### Opdracht 1.1: Doe
**Vraag:** x
#### Stappenplan
1. a
#### Uitwerking: deel A
y
#### Veelgemaakte fouten
- z
## Bronnen
weg`);
  assert.equal(op.lessen.length, 1);
  const o = op.lessen[0].opdrachten[0];
  assert.deepEqual(o.delen.map(d => [d.soort, d.md]), [["stappen", "1. a"], ["uitwerking", "y"], ["fouten", "- z"]]);
  assert.equal(o.vraag, "**Vraag:** x");
});

test("FASTA-bestanden: elk bestand bestaat, is geldige FASTA en hoort bij een echte opdracht", () => {
  const nrs = new Set(deelOpdrachten(lees("data/verslagen/dna-kraak-de-code.bioinformatica.md")).lessen.flatMap(l => l.opdrachten.map(o => o.nr)));
  assert.ok(cfg.bestanden.length >= 6);
  for (const b of cfg.bestanden) {
    const tekst = lees(`data/fasta/dna-kraak-de-code/${b.bestand}`);
    const recs = tekst.split(/^>/m).slice(1);
    assert.ok(tekst.startsWith(">") && recs.length, `${b.bestand} is geen FASTA`);
    for (const r of recs) assert.match(r.split("\n").slice(1).join(""), /^[A-Z*]+$/, `${b.bestand}: rare tekens in de sequentie`);
    for (const nr of b.opdrachten) assert.ok(nrs.has(nr), `${b.bestand} verwijst naar onbekende opdracht ${nr}`);
  }
});

test("FASTA-bestanden: de practicumprimers geven 321 en 327 bp, zoals in de uitwerking van 11.5", () => {
  const seq = f => lees(`data/fasta/dna-kraak-de-code/${f}`).split("\n").filter(r => !r.startsWith(">")).join("");
  const rc = s => [...s].reverse().map(c => ({ A: "T", C: "G", G: "C", T: "A" })[c]).join("");
  const rev = rc("CCAACCATCAGAGCTTAAACTG");
  // De forward primer is degeneratief en bindt in AMELX met één mismatch; daarom kijken we naar het
  // vaste stuk aan het 3'-uiteinde (AACAATTGCAT) en rekenen terug naar het begin van de primer.
  for (const [f, lengte] of [["AMELX.fasta", 321], ["AMELY.fasta", 327]]) {
    const s = seq(f), begin = s.indexOf("AACAATTGCAT") - 15, eind = s.indexOf(rev) + rev.length;
    assert.equal(eind - begin, lengte, f);
  }
});
