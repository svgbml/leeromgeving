// Regressietests bij de fouten uit de scan van december 2026: toetsklok, modulewissel, tabbladen, sessies.
import { test, expect } from "@playwright/test";

const zet = (page, waarden) => page.addInitScript(w => { for (const [k, v] of Object.entries(w)) if (localStorage.getItem(k) === null) localStorage.setItem(k, JSON.stringify(v)); }, waarden);
const mc = id => ({ id, vraag: id, punten: 1, behaald: null, answer: "o0", correct: "o0", kind: "mc", variant: "antwoord", prompt: `Vraag ${id}`, groep: "Les 1", lesNr: 1, bron: "eigen", model: "", valkuil: "", opts: [{ id: "o0", text: "ja" }, { id: "o1", text: "nee" }] });
const examen = x => ({ items: [mc("q1"), mc("q2")], i: 0, limit: 60, verstreken: 0, tStart: 0, klaar: false, examen: true, fase: "vragen", instel: {}, begin: new Date().toISOString(), ...x });
const kies = async (page, id) => { await page.click("#modulekiezer summary"); await page.click(`#module [data-module="${id}"]`); };

test("toetsklok staat stil zolang je in een andere module bent", async ({ page }) => {
  await zet(page, { "leeromgeving:module": "de-cel", "leeromgeving:toets:de-cel": examen() });
  await page.goto("/#/toets");
  await expect(page.locator("#timer")).toBeVisible();
  // Een antwoord bewaart de toets terwijl de klok loopt; juist die stand moet bij de wissel stilgezet worden.
  await page.locator('[data-id="o1"]').first().click();
  await kies(page, "dna-ontrafeld");
  await expect(page.locator("#run-naam")).toHaveText("DNA ontrafeld");
  await expect(page.locator("#qs")).toBeVisible();
  const q = await page.evaluate(() => JSON.parse(localStorage.getItem("leeromgeving:toets:de-cel")));
  expect(q.tStart).toBe(0);
  await page.waitForTimeout(3000);
  await kies(page, "de-cel");
  await expect(page.locator("#timer")).toBeVisible();
  const [m, s] = (await page.textContent("#timer")).split(":").map(Number);
  expect(m * 60 + s).toBeGreaterThanOrEqual(Math.floor(60 - q.verstreken) - 1);
});

test("examen waarvan de tijd om is telt de gegeven antwoorden", async ({ page }) => {
  await zet(page, { "leeromgeving:module": "de-cel", "leeromgeving:toets:de-cel": examen({ verstreken: 61 }) });
  await page.goto("/#/toets");
  await expect(page.locator(".tt-pts")).toContainText("2 van 2 punten");
});

test("mislukte modulewissel: melding, en de vorige module blijft werken", async ({ page }) => {
  await zet(page, { "leeromgeving:module": "de-cel" });
  await page.goto("/#/begrippen");
  await expect(page.locator("#q")).toBeVisible();
  await page.route("**/dna-ontrafeld.json", r => r.abort());
  await kies(page, "dna-ontrafeld");
  await expect(page.locator(".toast")).toContainText("kon niet laden");
  await page.goto("/#/toets");
  await expect(page.locator("#qs")).toBeVisible();
});

test("twee tabbladen overschrijven elkaars voortgang niet", async ({ page, context }) => {
  await page.goto("/#/flashcards");
  const twee = await context.newPage();
  await twee.goto("/#/flashcards");
  const beoordeel = async p => { await p.locator("[data-actie=omdraaien]").first().click(); await p.locator("[data-actie=beoordeel][data-g='2']").click(); };
  const aantal = () => page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("leeromgeving:biomoleculen-labveiligheid") || '{"cards":{}}').cards).length);
  await beoordeel(twee); await beoordeel(twee);
  await expect.poll(aantal).toBe(2);
  // Dit tabblad begint nog bij de eerste kaart; de tweede van het andere tabblad moet blijven staan.
  await page.bringToFront();
  await beoordeel(page);
  await page.waitForTimeout(1300);
  expect(await aantal()).toBe(2);
});

test("flashcards: een sessie van een eerdere dag wordt ververst", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-21T10:00:00") });
  await zet(page, { "leeromgeving:module": "de-cel" });
  await page.goto("/#/vandaag");
  await expect(page.locator("#run-naam")).toHaveText(/cel/i);
  await page.evaluate(async () => {
    const { app } = await import(new URL("src/core/store.js", location.href).href);
    app.flash = { topic: [], les: [], ster: false, modus: "", queue: [], done: 2, shown: false, undo: [], cram: false, dag: "2026-12-20" };
  });
  await page.evaluate(() => { location.hash = "#/flashcards"; });
  await page.clock.runFor(1000);
  await expect(page.locator("[data-actie=omdraaien]").first()).toBeVisible();
});

test("invulkaart toont een gat in plaats van HTML-code", async ({ page }) => {
  await zet(page, { "leeromgeving:module": "dna-kraak-de-code" });
  await page.goto("/#/vandaag");
  const id = await page.evaluate(async () => {
    const k = await import(new URL("src/domain/kaarten.js", location.href).href);
    const d = await (await fetch("data/jaar-2/periode-2/dna-kraak-de-code.json")).json();
    const b = d.begrippen.find(x => !x.lesinfo && k.clozes(x).length);
    const c = { iv: 1, reps: 1, lapses: 0, due: 1, s: 1, d: 5, last: 1 };
    localStorage.setItem("leeromgeving:dna-kraak-de-code", JSON.stringify({ limiet: 1, newDay: { day: "", n: 0 }, cards: { [b.id]: { ...c, due: 9e15 }, [`${b.id}~c1`]: c } }));
    return b.id;
  });
  expect(id).toBeTruthy();
  await page.reload(); await page.goto("/#/flashcards");
  await expect(page.locator("#main .gat").first()).toBeVisible();
  await expect(page.locator("#main")).not.toContainText("<span");
});
