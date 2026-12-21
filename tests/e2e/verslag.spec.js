// Verslagpagina: laden, inhoudsopgave, zoeken, toegankelijkheid en breedte op de telefoon.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

// Module vooraf kiezen en herladen: wisselen tijdens het scherm laadt data en tekent opnieuw.
async function kies(page, id) {
  await page.goto("/#/begrippen");
  // Eerst wachten tot de app klaar is met opstarten, anders schrijft die zijn eigen keuze er weer overheen.
  await expect(page.locator("#main .sub")).toBeVisible({ timeout: 20000 });
  await page.evaluate(m => localStorage.setItem("leeromgeving:module", JSON.stringify(m)), id);
  await page.reload();
  await expect(page.locator("#main .sub")).toContainText(/\S/, { timeout: 20000 });
}

test.beforeEach(async ({ page }) => kies(page, "dna-kraak-de-code"));

test("verslag opent vanuit Begrippen en springt naar een les", async ({ page }) => {
  await page.getByRole("link", { name: "Lees het verslag" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Verslag" })).toBeVisible();
  await expect(page.locator("#vtekst h2").first()).toBeVisible();
  await expect(page.locator("#vtekst table").first()).toBeVisible();
  await page.goto("/#/verslag?k=les-3-pcr-en-primer-design");
  await expect(page.locator("#les-3-pcr-en-primer-design")).toBeInViewport();
});

test("zoeken markeert treffers", async ({ page }) => {
  await page.goto("/#/verslag");
  await page.locator("#vq").fill("annealing");
  await expect(page.locator("#vtel")).toHaveText(/\d+ keer gevonden/);
  expect(await page.locator("#vtekst mark").count()).toBeGreaterThan(0);
});

test("verslag van een gegenereerde module toont lessen en knoppen", async ({ page }) => {
  await kies(page, "dna-ontrafeld");
  await page.goto("/#/verslag");
  await expect(page.locator("#vtekst h2").first()).toBeVisible();
  // De lesknoppen komen pas als de moduledata geladen is; toBeVisible wacht daarop.
  await expect(page.locator(".verslag-les-knoppen").first()).toBeVisible();
});

test("verslag: toegankelijk en niet breder dan het scherm", async ({ page }) => {
  await page.goto("/#/verslag");
  await expect(page.locator("#vtekst h2").first()).toBeVisible();
  const breed = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(breed).toBeLessThanOrEqual(1);
  const uitslag = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const ernstig = uitslag.violations.filter(v => ["serious", "critical"].includes(v.impact));
  expect(ernstig.map(v => `${v.id}: ${v.help} (${v.nodes.length}×) ${v.nodes[0]?.target}`)).toEqual([]);
});

for (const id of ["biomoleculen-labveiligheid", "de-cel", "dna-kraak-de-code", "dna-ontrafeld", "eiwitten-in-de-praktijk", "eiwitten-in-interactie"]) {
  test(`verslag ${id}: afbeeldingen, kleuren en kaders, toegankelijk en niet te breed`, async ({ page }) => {
    await kies(page, id);
    await page.goto("/#/verslag");
    await expect(page.locator("#vtekst .vs-call-kern").first()).toBeVisible();
    await expect(page.locator("#vtekst .vs-k-groen").first()).toBeVisible();
    const plaatje = page.locator(`#vtekst img[src^='img/toets/${id}/']`).first();
    await plaatje.scrollIntoViewIfNeeded();
    await expect.poll(() => plaatje.evaluate(i => i.complete && i.naturalWidth)).toBeGreaterThan(0);
    const breed = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(breed).toBeLessThanOrEqual(1);
    const uitslag = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const ernstig = uitslag.violations.filter(v => ["serious", "critical"].includes(v.impact));
    expect(ernstig.map(v => `${v.id}: ${v.help} (${v.nodes.length}×) ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

test("bioinformatica: eigen theorietab bij DNA kraak de code, met de lezer van het verslag", async ({ page }) => {
  await kies(page, "dna-kraak-de-code");
  await page.locator(".tabs [data-route=bioinformatica]").click();
  // exact: het document zelf begint ook met "Bioinformatica – les 11 t/m 14 …" als h1.
  await expect(page.getByRole("heading", { level: 1, name: "Bioinformatica", exact: true })).toBeVisible();
  await expect(page.locator("#vtekst h2#les-11-biologische-databases")).toBeVisible();
  // Oefenbalk per les (koppen sluiten aan op de lessen) en de alignments als codeblok.
  await expect(page.locator(".verslag-les-knoppen")).toHaveCount(4);
  await expect(page.locator("#vtekst pre").first()).toContainText("AMELY");
  // Kaders, gekleurde alignments en afbeeldingen uit img/ (de eerste laadt echt).
  await expect(page.locator("#vtekst .vs-call-nut").first()).toContainText("Waar");
  await expect(page.locator("#vtekst pre.vs-kleur .vs-k-grijs").first()).toHaveText("------");
  const plaatje = page.locator("#vtekst img[src^='img/bioinformatica/']").first();
  await plaatje.scrollIntoViewIfNeeded();
  await expect.poll(() => plaatje.evaluate(i => i.complete && i.naturalWidth)).toBeGreaterThan(0);
  // De inhoud linkt naar dit scherm, niet naar het verslag.
  await expect(page.locator('.vs-tl a[data-k="les-12-blast-de-details"]').first()).toHaveAttribute("href", "#/bioinformatica?k=les-12-blast-de-details");
  const breed = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(breed).toBeLessThanOrEqual(1);
  const uitslag = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  const ernstig = uitslag.violations.filter(v => ["serious", "critical"].includes(v.impact));
  expect(ernstig.map(v => `${v.id}: ${v.help} (${v.nodes.length}×) ${v.nodes[0]?.target}`)).toEqual([]);
  // Bij een andere module verdwijnt de tab.
  await kies(page, "dna-ontrafeld");
  await expect(page.locator(".tabs [data-route=bioinformatica]")).toBeHidden();
});
