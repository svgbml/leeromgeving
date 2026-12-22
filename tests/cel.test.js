// De celverkenner: gegevens en tekening moeten bij elkaar passen, en missies moeten te halen zijn.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { CELLEN, STRUCTUREN, MISSIES, GROEPEN, structurenVan, missie, kijkNa } from "../src/domain/cel.js";
import { getekend, celSvg, zoomSvg } from "../src/ui/cel-teken.js";

test("elke structuur staat precies één keer in de tekening van de cellen waar hij in voorkomt", () => {
  for (const c of CELLEN) assert.deepEqual([...getekend(c.id)].sort(), structurenVan(c.id).map(s => s.id).sort(), c.id);
});
test("structuren hebben een volledige uitleg, een bestaande kaart en een bestaande zoomtekening", () => {
  const map = "data/jaar-1", module = readdirSync(map, { recursive: true }).map(String).find(f => /de-cel\.json$/.test(f));
  const kaarten = readFileSync(`${map}/${module}`, "utf8");
  for (const s of STRUCTUREN) {
    for (const veld of ["naam", "maat", "wat", "doet", "valkuil"]) assert.ok(s[veld]?.trim(), `${s.id}: ${veld}`);
    assert.ok(GROEPEN[s.groep], `${s.id}: groep`);
    if (s.kaart) assert.ok(kaarten.includes(`"${s.kaart}"`), `${s.id}: kaart ${s.kaart}`);
    if (s.zoom) assert.match(zoomSvg(s.zoom), /<svg/, `${s.id}: zoom`);
  }
});
test("elke missiestap vraagt een structuur die in die cel zit", () => {
  for (const m of MISSIES) for (const s of m.stappen) assert.ok(structurenVan(m.cel).some(x => x.id === s.id), `${m.id}: ${s.id}`);
});
test("de insulinemissie keurt de goede route goed en legt een misser uit", () => {
  const m = missie("insuline");
  assert.equal(kijkNa(m, 0, "mito").goed, false);
  assert.match(kijkNa(m, 0, "mito").tekst, /Mitochondrion/);
  const route = ["kern", "ruwer", "vesikel", "golgi", "membraan"].map((id, i) => kijkNa(m, i, id));
  assert.ok(route.every(r => r.goed));
  assert.deepEqual(route.map(r => r.klaar), [false, false, false, false, true]);
});
test("zonder namen verklapt de tekening niets", () => {
  for (const c of CELLEN) for (const s of structurenVan(c.id)) assert.ok(!celSvg(c.id, { namen: false }).includes(s.naam), `${c.id}: ${s.naam}`);
});
test("elke eigen figuur in een verslag heeft ook een versie voor de telefoon", () => {
  const namen = readdirSync("data/verslagen").filter(f => f.endsWith(".md")).flatMap(f => [...readFileSync(`data/verslagen/${f}`, "utf8").matchAll(/\(img\/figuren\/([\w-]+)\.svg/g)].map(m => m[1]));
  assert.ok(namen.length >= 13);
  for (const n of namen) for (const p of [n, `${n}-smal`]) assert.ok(existsSync(`img/figuren/${p}.svg`), p);
});
