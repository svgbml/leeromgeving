// Het toetsscherm met zijn bronnen: de openbare toetsbank van de module, en achter de kluis de
// officiële vragen (en eventueel eigen vragen met foto's uit de slides).
//
// De openbare bank wordt in deze tests vervangen door een vaste kleine fixture. De officiële bank
// staat versleuteld in de repo: zonder .wachtwoord (zoals in CI) toetsen we alleen dat het slot er
// staat; lokaal lopen we de hele weg af met alleen de officiële vragen.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { existsSync, readFileSync } from "node:fs";

const WACHTWOORD = existsSync(".wachtwoord") ? readFileSync(".wachtwoord", "utf8").trim() : null;
const MODULE = "dna-kraak-de-code";
const TOETSBANK = readFileSync("tests/fixtures/toetsbank.json", "utf8");
// De versleutelde bank met slidefoto's heeft hetzelfde formaat; als openbare bank aangeboden toetsen
// we hiermee dat foto's als data:-URI getoond worden en een herstart overleven.
const SLIDES = readFileSync("tests/fixtures/slides.json", "utf8");

const fouten = [];
test.beforeEach(async ({ page }) => {
  fouten.length = 0;
  page.on("pageerror", e => fouten.push(String(e)));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) fouten.push(m.text()); });
});
test.afterEach(() => expect(fouten, fouten.join("\n")).toEqual([]));

const metBank = (page, body) => page.route("**/*.toetsbank.json", r => body
  ? r.fulfill({ status: 200, contentType: "application/json", body })
  : r.fulfill({ status: 404, body: "" }));

const kiesModule = async (page, id) => {
  await page.goto("/#/vandaag");
  { await page.locator("#modulekiezer summary").click(); await page.locator(`#module [data-module="${id}"]`).click(); }
  await expect(page.locator(`#module [data-module="${id}"]`)).toHaveAttribute("aria-current", "true");
};

async function ontgrendel(page) {
  const slot = page.locator("#examenbank [data-slot=wachtwoord]");
  try { await slot.waitFor({ state: "visible", timeout: 15000 }); } catch { return; }
  await slot.fill(WACHTWOORD);
  await page.locator("#examenbank").getByRole("button", { name: "Openen" }).click();
  await expect(page.locator("#examenbank .slot")).toHaveCount(0, { timeout: 20000 });
}

test("het kopje over de officiële vragen staat er alleen bij de module die ze heeft", async ({ page }) => {
  await metBank(page, TOETSBANK);
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Gebaseerd op de officiële oefentoets" })).toBeVisible({ timeout: 15000 });

  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Oefentoets samenstellen" })).toBeVisible({ timeout: 15000 });
  // De cel heeft geen officiële oefentoets (wel een versleutelde bank met slidefoto's).
  await expect(page.getByRole("heading", { name: "Gebaseerd op de officiële oefentoets" })).toHaveCount(0);
  // De tellingen komen uit de bank, niet uit de kaarten.
  await expect(page.locator("#qselinfo")).toContainText("26 vragen in deze selectie");
});

test("een module zonder toetsbank geeft een nette lege staat", async ({ page }) => {
  await metBank(page, null);
  // Ook geen versleutelde banken (officieel, slidefoto's): dan is er echt niets.
  await page.route("**/data/beveiligd/**", r => r.fulfill({ status: 404, body: "" }));
  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  await expect(page.getByText("Voor deze module staan nog geen oefenvragen klaar.")).toBeVisible({ timeout: 15000 });
  await expect(page.getByRole("button", { name: "Start toets" })).toHaveCount(0);
});

test("met de kluis dicht werkt de toets met de eigen vragen", async ({ page }) => {
  await metBank(page, TOETSBANK);
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  const bank = page.locator("#examenbank");
  await expect(bank.locator(".slot")).toBeVisible({ timeout: 15000 });
  await expect(page.locator("#qbron")).toHaveCount(0);
  await expect(page.locator("#tt-samen")).toContainText("op slot");
  await bank.locator("[data-slot=wachtwoord]").fill("dit-is-het-niet");
  await bank.getByRole("button", { name: "Openen" }).click();
  await expect(bank.getByText("Dat wachtwoord klopt niet.")).toBeVisible({ timeout: 20000 });
  await page.locator("#qn button", { hasText: /^10$/ }).click();
  await page.getByRole("button", { name: "Start toets" }).click();
  await expect(page.locator("#qnr")).toHaveText(/van 10/);
  await expect(page.locator("#vraag .tt-pill", { hasText: "officieel" })).toHaveCount(0);
});

test("lessen kiezen en de verdeling volgen de bank", async ({ page }) => {
  await metBank(page, TOETSBANK);
  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  await page.locator("[data-actie=les][data-les='2']").click();
  await expect(page.locator("#qselinfo")).toContainText("10 vragen in deze selectie");
  // Alleen rekenen: de losse rekenvraag van les 2 bestaat niet, dus die valt weg met een melding.
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("[id^=mix-][type=range]")) el.value = el.id === "mix-rekenen" ? "100" : "0";
    document.querySelector("#mix-rekenen").dispatchEvent(new Event("input", { bubbles: true }));
  });
  await expect(page.locator("#mixinfo")).toContainText("rekenen");
  await expect(page.locator("#mixvr-rekenen")).toContainText("niet in deze selectie");
});

test("foto's als data:-URI worden getoond en blijven na herladen", async ({ page }) => {
  await metBank(page, SLIDES);
  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  await page.locator("#qn button", { hasText: /^10$/ }).click();
  await page.getByRole("button", { name: "Start toets" }).click();
  const img = page.locator("#vraag img[src^='data:image/']").first();
  // Twee pagina's: de casus met de foto en de aanwijsvraag; de eerste pagina heeft er een.
  await expect(img).toBeVisible();
  expect(await img.evaluate(el => el.naturalWidth)).toBeGreaterThan(0);
  const opgeslagen = await page.evaluate(() => Object.entries(localStorage).find(([k]) => /toets/.test(k))?.[1] || "");
  expect(opgeslagen).not.toContain("data:image/");
  await page.reload();
  await expect(page.locator("#vraag img[src^='data:image/']").first()).toBeVisible();
});

test("een toets met alleen de officiële vragen, inclusief het puntenmodel van een open vraag", async ({ page }) => {
  test.skip(!WACHTWOORD, "zonder .wachtwoord is de kluis niet te openen");
  test.slow();
  await metBank(page, TOETSBANK);
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await ontgrendel(page);

  await expect(page.locator("#examenbank").getByText(/vragen uit de officiële oefentoets/)).toBeVisible();
  await page.locator("#qbron button", { hasText: "Alleen officiële vragen" }).click();
  await page.locator("#qn button", { hasText: /^10$/ }).click();
  await page.getByRole("button", { name: "Start toets" }).click();

  await expect(page.locator("#vraag .tt-q").first()).toBeVisible({ timeout: 15000 });
  const aantal = +(await page.locator("#qnr").textContent()).match(/van (\d+)/)[1];
  expect(aantal).toBe(10);

  let modelGezien = false;
  for (let i = 0; i < aantal; i++) {
    const kaarten = page.locator("#vraag [data-qi]:not(.tt-klaar)");
    for (let k = 0; k < 8 && await kaarten.count(); k++) {
      const kaart = kaarten.first();
      await expect(kaart.locator(".tt-pill", { hasText: "officieel" })).toBeVisible();
      if (await kaart.locator("[data-actie=toonModel]").count()) {
        await kaart.locator("textarea").fill("Een eigen antwoord om na te kijken.");
        await kaart.locator("[data-actie=toonModel]").click();
        await expect(page.getByRole("group", { name: /Puntenmodel/ }).first()).toBeVisible();
        await expect(page.getByText("Antwoordmodel", { exact: true }).first()).toBeVisible();
        await page.getByRole("button", { name: "Punten vastleggen" }).first().click();
        modelGezien = true;
      } else if (await kaart.locator(".tt-opt:not([disabled])").count()) await kaart.locator(".tt-opt:not([disabled])").first().click();
      else if (await kaart.locator("[data-actie=controleer]").count()) await kaart.locator("[data-actie=controleer]").click();
      else break;
    }
    const volgende = page.locator("#next");
    if (!await volgende.count()) break;
    await volgende.click();
    if (await page.getByRole("heading", { level: 1, name: "Resultaat" }).count()) break;
  }
  expect(modelGezien, "geen open vraag tegengekomen in de hele toets").toBe(true);
});

test("een klaargezette toets met meerdere antwoorden, keuzelijsten en een matrix", async ({ page }) => {
  const bank = JSON.parse(TOETSBANK);
  bank.toetsmatrijzen = [{ id: "t", titel: "Proeftoets", delen: [
    { naam: "Deel A", n: 1, onderwerpen: ["Labveiligheid"], mix: { meer: 1 } },
    { naam: "Deel B", n: 1, onderwerpen: ["Pipetteren"], mix: { invul: 1 } },
    { naam: "Deel C", n: 1, onderwerpen: ["Celwand"], lessen: [2], mix: { matrix: 1 } }] }];
  bank.vragen = bank.vragen.filter(v => !v.matrix || v.id === "fx-q26");
  await metBank(page, JSON.stringify(bank));
  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  const breed = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const axe = async () => expect((await new AxeBuilder({ page }).analyze()).violations.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  await page.locator(".tt-matrijs").getByRole("button", { name: "Start als examen" }).click({ timeout: 15000 });
  for (let i = 0; i < 3; i++) {
    if (i) await page.getByRole("button", { name: "Volgende →" }).click();
    await expect(page.locator(".tt-vink, .tt-gat select, .tt-mx").first()).toBeVisible();
    await axe();
    expect(await breed()).toBeLessThanOrEqual(0);
    if (await page.locator(".tt-vink").count()) {
      for (const naam of ["Labjas", "Veiligheidsbril"]) await page.getByRole("checkbox", { name: naam }).check();
    } else if (await page.locator(".tt-mx").count()) {
      const rijen = page.locator(".tt-mxr");
      for (const k of [0, 1, 2]) await rijen.nth(0).locator("input").nth(k).check();
      await rijen.nth(1).locator("input").nth(0).check();   // fout: alleen lipide is goed
    } else {
      await page.getByLabel("Keuzelijst 1").selectOption({ label: "eerste" });
      await page.getByLabel("Keuzelijst 2").selectOption({ label: "tweede" });
    }
  }
  await page.getByRole("button", { name: "Inleveren" }).click();
  // Matrix: 1 van de 2 punten. Samen 2 + 1 + 1 = 4 van de 5.
  await expect(page.getByRole("heading", { name: "Terugkoppeling per onderdeel" })).toBeVisible();
  await expect(page.locator("main")).toContainText("4 van 5 punten");
  await axe();
  expect(await breed()).toBeLessThanOrEqual(0);
});

test("het toetsscherm met het kopje erbij blijft toegankelijk", async ({ page }) => {
  await metBank(page, TOETSBANK);
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Gebaseerd op de officiële oefentoets" })).toBeVisible({ timeout: 15000 });
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
