// Plaatjes: oefenen met afgedekte namen, en een eigen plaatje maken, bewaren en overzetten.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

const fouten = [];
test.beforeEach(async ({ page }) => {
  fouten.length = 0;
  page.on("pageerror", e => fouten.push(String(e)));
  page.on("console", m => { if (m.type() === "error") fouten.push(m.text()); });
});
test.afterEach(() => expect(fouten, fouten.join("\n")).toEqual([]));

const kies = (page, id) => page.addInitScript(m => localStorage.getItem("leeromgeving:module") ?? localStorage.setItem("leeromgeving:module", JSON.stringify(m)), id);
const kaarten = page => page.evaluate(async () => {
  dispatchEvent(new Event("pagehide"));
  return Object.keys(JSON.parse(localStorage.getItem("leeromgeving:de-cel") || '{"cards":{}}').cards);
});
const axe = async page => (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations.map(v => `${v.id}: ${v.nodes[0]?.target}`);

const zet = (page, sleutel, waarde) => page.addInitScript(([k, w]) => localStorage.getItem(k) ?? localStorage.setItem(k, JSON.stringify(w)), [`leeromgeving:${sleutel}`, waarde]);
const kaart = dagen => ({ s: 3, d: 5, reps: 1, lapses: 0, last: Date.now() - 4 * 864e5, due: Date.now() - dagen * 864e5, iv: 3 });

test("één plaatje oefenen: afdekken, antwoord tonen, beoordelen en ongedaan maken", async ({ page }) => {
  await kies(page, "de-cel");
  await page.goto("/#/plaatjes");
  await expect(page.locator(".pf-kaart").first()).toBeVisible();
  await page.locator(".pf-kaart[data-plaat=t-dierlijke-cel]").getByRole("link", { name: /Oefenen/ }).click();
  await expect(page.locator(".pf-vraag")).toHaveText("?");
  await expect(page.locator(".pf-dicht")).toHaveCount(13);
  expect(await axe(page)).toEqual([]);
  await page.locator("#show").click();
  await expect(page.locator(".pf-ant")).toHaveText(/Antwoord: \S/);
  await expect(page.locator(".pf-goed")).toHaveCount(1);
  await page.locator("[data-g='2']").scrollIntoViewIfNeeded();
  expect(await axe(page)).toEqual([]);
  await page.keyboard.press("3");
  await expect(page.locator(".pf-vraag")).toBeInViewport();
  expect(await kaarten(page)).toEqual([expect.stringMatching(/^plaat:t-dierlijke-cel~v/)]);
  await page.keyboard.press("z");
  await expect(page.locator(".pf-vraag")).toBeVisible();
  expect(await kaarten(page)).toEqual([]);
  await page.getByRole("button", { name: "Andere namen tonen" }).click();
  await expect(page.locator(".pf-dicht")).toHaveCount(0);
  await page.keyboard.press("n"); // geen notitie bij een plaatje, en geen fout
});

test("de schakelaar: alleen tekst, alleen plaatjes of beide, en hij blijft staan", async ({ page }) => {
  await kies(page, "de-cel");
  await page.goto("/#/flashcards");
  const knop = s => page.locator(`[data-soort=${s}]`);
  await expect(knop("beide")).toHaveAttribute("aria-pressed", "true");
  expect(await axe(page)).toEqual([]);
  // Bij "beide" komt na twee tekstkaarten een plaatje.
  for (let i = 0; i < 2; i++) { await expect(page.locator(".pf-oefen")).toHaveCount(0); await page.locator("#show").click(); await page.keyboard.press("3"); }
  await expect(page.locator(".pf-oefen")).toHaveCount(1);
  await knop("tekst").click();
  await expect(page.locator(".fc-card")).toBeVisible();
  await expect(page.locator(".pf-oefen")).toHaveCount(0);
  await knop("plaatjes").click();
  await expect(page.locator(".pf-oefen")).toHaveCount(1);
  await page.reload();
  await expect(knop("plaatjes")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".pf-oefen")).toHaveCount(1);
  // Een link kan de keuze tijdelijk anders zetten.
  await page.goto("/#/flashcards?soort=tekst");
  await expect(knop("tekst")).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#/flashcards");
  await expect(knop("plaatjes")).toHaveAttribute("aria-pressed", "true");
});

test("tekst en plaatjes delen de nieuwe kaarten van vandaag", async ({ page }) => {
  await kies(page, "de-cel");
  await zet(page, "de-cel", { t: 1, limiet: 5, cards: {} });
  await page.goto("/#/flashcards?soort=plaatjes");
  for (let i = 0; i < 5; i++) { await page.locator(".pf-oefen #show").click(); await page.keyboard.press("4"); }
  await expect(page.locator("#show")).toHaveCount(0);
  expect(await kaarten(page)).toHaveLength(5);
  await page.locator("[data-soort=tekst]").click();
  await expect(page.locator("#show")).toHaveCount(0);
});

test("Vandaag telt plaatjes mee bij Herhalen, tenzij je alleen tekst oefent", async ({ page }) => {
  await kies(page, "de-cel");
  await zet(page, "de-cel", { t: 1, cards: { "plaat:gramkleuring~vlugol": kaart(1), "plaat:eigen-elders~vv1": kaart(1) } });
  await page.goto("/#/vandaag");
  const rij = page.locator("#td-stappen tr").first();
  await expect(rij).toContainText("1 naam in plaatjes");
  await rij.getByRole("link", { name: "Herhalen (1)" }).click();
  await expect(page.locator(".pf-oefen")).toHaveCount(1);
  await page.locator("[data-soort=tekst]").click();
  await page.goto("/#/vandaag");
  await expect(rij).toBeVisible();
  await expect(page.locator("#td-stappen")).not.toContainText("in plaatjes");
});

test("alle modules: herhalingen met plaatjes van andere modules", async ({ page }) => {
  await kies(page, "de-cel");
  await zet(page, "dna-ontrafeld", { t: 1, cards: { "plaat:t-trna~vanticodon": kaart(1) } });
  await page.goto("/#/flashcards?modus=alle");
  await expect(page.locator(".pf-oefen")).toContainText("tRNA");
  await page.locator("#show").click();
  await expect(page.locator(".pf-ant")).toContainText("anticodon");
});

test("typen: het getypte antwoord wordt nagekeken", async ({ page }) => {
  await kies(page, "biomoleculen-labveiligheid");
  await zet(page, "instellingen", { typen: true });
  await page.goto("/#/flashcards?plaat=t-glaswerk");
  await page.locator("#typ").fill("bekergls"); await page.keyboard.press("Enter");
  await expect(page.locator(".pf-ant")).toContainText("Goed");
  await expect(page.locator(".pf-ant")).toContainText("bekerglas");
  await page.keyboard.press("3");
  await page.locator("#typ").fill("trechter"); await page.keyboard.press("Enter");
  await expect(page.locator(".pf-ant")).toContainText("Niet goed");
});

test("eigen plaatje: tekenen, bewaren, oefenen, overzetten en verwijderen", async ({ page }) => {
  page.on("dialog", d => d.accept());
  await kies(page, "de-cel");
  await page.goto("/#/plaatjes?maak=nieuw");
  await page.locator("[data-actie=bewaar]").click();
  await expect(page.getByRole("alert")).toContainText("Kies eerst een afbeelding");
  await page.locator("#pm-bestand").setInputFiles("img/figuren/cel-les01-celwand-smal.svg");
  const fig = page.locator("#pm-fig");
  await expect(fig.locator("img")).toBeVisible();
  await fig.scrollIntoViewIfNeeded();
  const r = await fig.boundingBox();
  await page.mouse.move(r.x + r.width * 0.2, r.y + 20); await page.mouse.down();
  await page.mouse.move(r.x + r.width * 0.5, r.y + 60, { steps: 4 }); await page.mouse.up();
  await expect(page.locator(".pm-vlak")).toHaveCount(1);
  await page.keyboard.type("eerste naam");
  await page.getByRole("button", { name: "Vlak toevoegen" }).click();
  await page.keyboard.type("tweede naam");
  // Met het toetsenbord verplaatsen en groter maken.
  const tweede = page.locator(".pm-vlak").nth(1);
  await tweede.focus(); await page.keyboard.press("ArrowRight"); await page.keyboard.press("Shift+ArrowDown");
  await expect(tweede).toHaveAttribute("style", /left: 43%; top: 47%; width: 16%; height: 7%/);
  expect(await axe(page)).toEqual([]);
  // Even weg en terug: het werk staat er nog.
  await page.evaluate(() => { location.hash = "#/begrippen"; });
  await expect(page.locator("#q")).toBeVisible();
  await page.evaluate(() => { location.hash = "#/plaatjes?maak=nieuw"; });
  await expect(page.locator(".pm-vlak")).toHaveCount(2);
  await page.locator("#pm-titel").fill("Mijn <b>celwand");
  await page.locator("#pm-les").selectOption("1");
  await page.locator("[data-actie=bewaar]").click();
  const eigen = page.locator(".pf-kaart", { hasText: "Mijn <b>celwand" });
  await expect(eigen).toContainText("2 namen");

  await eigen.getByRole("link", { name: /Oefenen/ }).click();
  await page.locator("#show").click();
  await expect(page.locator(".pf-ant")).toContainText("eerste naam");
  await page.keyboard.press("4");
  await expect(page.locator(".pf-vraag")).toBeVisible();
  expect(await kaarten(page)).toHaveLength(1);

  await page.goto("/#/plaatjes");
  const [d] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Opslaan als bestand" }).click()]);
  const bestand = await d.path();
  expect(JSON.parse(readFileSync(bestand, "utf8")).plaatjes[0].src).toMatch(/^data:image\/(png|jpeg);base64,/);
  await eigen.getByRole("link", { name: /Bewerken/ }).click();
  await page.getByRole("button", { name: "Plaatje verwijderen" }).click();
  await expect(page.locator("#pf-b-h")).toBeVisible();
  await expect(eigen).toHaveCount(0);
  expect(await kaarten(page)).toHaveLength(0);
  await page.locator("#pf-import").setInputFiles({ name: "p.json", mimeType: "application/json", buffer: readFileSync(bestand) });
  await expect(eigen).toHaveCount(1);
  await page.locator("#pf-import").setInputFiles({ name: "p.json", mimeType: "application/json", buffer: Buffer.from("{}") });
  await expect(page.locator("#pf-melding")).toContainText("geen bestand met plaatjes");
});
