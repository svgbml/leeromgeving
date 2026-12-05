// Het kopje "Gebaseerd op de officiële oefentoets" op het toetsscherm.
//
// De vragen komen uit een bank die versleuteld in de repo staat, dus het kopje begint met een
// slot. Zonder .wachtwoord (zoals in CI) toetsen we alleen dat het slot er staat; lokaal lopen we
// de hele weg af. Dat laatste is waar het om gaat: deze vragen horen bij geen begrippenkaart, en
// het antwoordmodel moest daarvoor uit het item zelf komen in plaats van uit de kaart.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { existsSync, readFileSync } from "node:fs";

const WACHTWOORD = existsSync(".wachtwoord") ? readFileSync(".wachtwoord", "utf8").trim() : null;
const MODULE = "dna-kraak-de-code";

const fouten = [];
test.beforeEach(async ({ page }) => {
  fouten.length = 0;
  page.on("pageerror", e => fouten.push(String(e)));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) fouten.push(m.text()); });
});
test.afterEach(() => expect(fouten, fouten.join("\n")).toEqual([]));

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

test("het kopje staat er alleen bij de module die een examenbank heeft", async ({ page }) => {
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Gebaseerd op de officiële oefentoets" })).toBeVisible({ timeout: 15000 });

  await kiesModule(page, "de-cel");
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Oefentoets uit de begrippen" })).toBeVisible({ timeout: 15000 });
  await expect(page.locator("#examenbank")).toHaveCount(0);
});

test("zonder wachtwoord zit de bank achter het slot", async ({ page }) => {
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  const bank = page.locator("#examenbank");
  await expect(bank.locator(".slot")).toBeVisible({ timeout: 15000 });
  await bank.locator("[data-slot=wachtwoord]").fill("dit-is-het-niet");
  await bank.getByRole("button", { name: "Openen" }).click();
  await expect(bank.getByText("Dat wachtwoord klopt niet.")).toBeVisible({ timeout: 20000 });
  await expect(bank.getByRole("button", { name: "Start examenvragen" })).toHaveCount(0);
});

test("een examentoets spelen, inclusief het puntenmodel van een open vraag", async ({ page }) => {
  test.skip(!WACHTWOORD, "zonder .wachtwoord is de kluis niet te openen");
  test.slow();
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await ontgrendel(page);

  const bank = page.locator("#examenbank");
  await expect(bank.getByText(/vragen uit de officiële oefentoets/)).toBeVisible();
  await bank.locator("#xn button", { hasText: /^10$/ }).click();
  await bank.getByRole("button", { name: "Start examenvragen" }).click();

  await expect(page.locator("#vraag .tt-q").first()).toBeVisible({ timeout: 15000 });
  // Tien opgaven, maar een matrixvraag valt uiteen in een vraag per rij: minstens tien items.
  const aantal = +(await page.locator("#qnr").textContent()).match(/van (\d+)/)[1];
  expect(aantal).toBeGreaterThanOrEqual(10);

  // Door de toets lopen tot we een open vraag tegenkomen: daar hangt het antwoordmodel niet aan
  // een kaart, en juist dat moest werken.
  let modelGezien = false;
  for (let i = 0; i < aantal; i++) {
    const model = page.getByRole("button", { name: "Toon antwoordmodel" });
    if (await model.count()) {
      await model.first().locator("xpath=ancestor::*[@data-qi]").locator("textarea").fill("Een eigen antwoord om na te kijken.");
      await model.first().click();
      await expect(page.getByRole("group", { name: /Puntenmodel/ }).first()).toBeVisible();
      await expect(page.getByText("Antwoordmodel", { exact: true }).first()).toBeVisible();
      await page.getByRole("button", { name: "Punten vastleggen" }).first().click();
      modelGezien = true;
    } else {
      const optie = page.locator("#vraag .tt-opt:not([disabled])").first();
      if (await optie.count()) await optie.click();
      else {
        const controleer = page.locator("[data-actie=controleer]").first();
        if (await controleer.count()) await controleer.click();
      }
    }
    const volgende = page.locator("#next, [data-actie=volgende]").first();
    if (!await volgende.count()) break;
    await volgende.click();
  }
  expect(modelGezien, "geen open vraag tegengekomen in de hele toets").toBe(true);
});

test("het toetsscherm met het kopje erbij blijft toegankelijk", async ({ page }) => {
  await kiesModule(page, MODULE);
  await page.goto("/#/toets");
  await expect(page.getByRole("heading", { name: "Gebaseerd op de officiële oefentoets" })).toBeVisible({ timeout: 15000 });
  const r = await new AxeBuilder({ page }).analyze();
  expect(r.violations.map(v => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
