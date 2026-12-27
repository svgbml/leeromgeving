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

test("oefenen: afdekken, antwoord tonen, beoordelen en ongedaan maken", async ({ page }) => {
  await kies(page, "de-cel");
  await page.goto("/#/plaatjes");
  await expect(page.locator(".pf-kaart").first()).toBeVisible();
  await page.goto("/#/plaatjes?oefen=cel-les01-celwand");
  await expect(page.locator("#pf-telling")).toHaveText("0 van 15 gedaan");
  await expect(page.locator(".pf-vraag")).toHaveText("?");
  await expect(page.locator(".pf-vraag")).toBeInViewport();
  await expect(page.locator(".pf-dicht")).toHaveCount(14);
  expect(await axe(page)).toEqual([]);
  // Het gevraagde vlak ligt over de naam heen, ook in de telefoonversie.
  await page.keyboard.press("Tab"); await page.locator("[data-actie=toon]").click();
  await expect(page.locator(".pf-ant")).toHaveText(/Antwoord: \S/);
  await expect(page.locator(".pf-goed")).toHaveCount(1);
  await expect(page.getByRole("button", { name: /^Goed/ })).toBeInViewport();
  expect(await axe(page)).toEqual([]);
  await page.keyboard.press("3");
  await expect(page.locator("#pf-telling")).toHaveText("1 van 15 gedaan");
  expect(await kaarten(page)).toEqual([expect.stringMatching(/^plaat:cel-les01-celwand~v/)]);
  await page.keyboard.press("z");
  await expect(page.locator("#pf-telling")).toHaveText("0 van 15 gedaan");
  expect(await kaarten(page)).toEqual([]);
  await page.getByRole("button", { name: "Alleen de vraag" }).click();
  await expect(page.locator(".pf-dicht")).not.toHaveCount(14);
});

test("Vandaag toont wat er van de plaatjes klaarstaat, de flashcards niet", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("leeromgeving:module", '"de-cel"');
    const c = { s: 3, d: 5, reps: 1, lapses: 0, last: Date.now() - 4 * 864e5, due: Date.now() - 864e5, iv: 3 };
    localStorage.setItem("leeromgeving:de-cel", JSON.stringify({ t: 1, cards: { "plaat:gramkleuring~vlugol": c, "plaat:eigen-elders~vv1": c } }));
  });
  await page.goto("/#/vandaag");
  const rij = page.locator("#td-stappen tr", { hasText: "Plaatjes" });
  await expect(rij).toContainText("Plaatjes herhalen (1)");
  await rij.getByRole("link").click();
  // Eén herhaling plus tien nieuwe namen.
  await expect(page.locator("#pf-telling")).toHaveText("0 van 11 gedaan");
});

test("typen: het getypte antwoord wordt nagekeken", async ({ page }) => {
  await kies(page, "biomoleculen-labveiligheid");
  await page.addInitScript(() => localStorage.setItem("leeromgeving:instellingen", '{"typen":true}'));
  await page.goto("/#/plaatjes?oefen=biomoleculen");
  await page.locator("#pf-typ").fill("koolhydratn"); await page.keyboard.press("Enter");
  await expect(page.locator(".pf-ant")).toContainText("Goed");
  await expect(page.locator(".pf-ant")).toContainText("Koolhydraten");
  await page.keyboard.press("3");
  await page.locator("#pf-typ").fill("eiwitten"); await page.keyboard.press("Enter");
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
  const kaart = page.locator(".pf-kaart", { hasText: "Mijn <b>celwand" });
  await expect(kaart).toContainText("2 namen");

  await kaart.getByRole("link", { name: /Oefenen/ }).click();
  await page.keyboard.press("Tab"); await page.locator("[data-actie=toon]").click();
  await expect(page.locator(".pf-ant")).toContainText("eerste naam");
  await page.keyboard.press("4");
  await expect(page.locator("#pf-telling")).toHaveText("1 van 2 gedaan");
  expect(await kaarten(page)).toHaveLength(1);

  await page.goto("/#/plaatjes");
  const [d] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Opslaan als bestand" }).click()]);
  const bestand = await d.path();
  expect(JSON.parse(readFileSync(bestand, "utf8")).plaatjes[0].src).toMatch(/^data:image\/(png|jpeg);base64,/);
  await kaart.getByRole("link", { name: /Bewerken/ }).click();
  await page.getByRole("button", { name: "Plaatje verwijderen" }).click();
  await expect(page.locator("#pf-b-h")).toBeVisible();
  await expect(kaart).toHaveCount(0);
  expect(await kaarten(page)).toHaveLength(0);
  await page.locator("#pf-import").setInputFiles({ name: "p.json", mimeType: "application/json", buffer: readFileSync(bestand) });
  await expect(kaart).toHaveCount(1);
  await page.locator("#pf-import").setInputFiles({ name: "p.json", mimeType: "application/json", buffer: Buffer.from("{}") });
  await expect(page.locator("#pf-melding")).toContainText("geen bestand met plaatjes");
});
