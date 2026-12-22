import { test, expect } from "@playwright/test";
const open = async (page, hash = "#/cel") => {
  await page.goto("/"); await page.locator("#modulekiezer summary").click(); await page.locator('#module [data-module="de-cel"]').click();
  await page.goto("/" + hash); await expect(page.locator(".ce-svg")).toBeVisible();
};
const knop = (page, id) => page.locator(`#ce-knoppen [data-id="${id}"]`);

test("celverkenner: klikken in de tekening geeft uitleg, wisselen van cel houdt de structuur vast", async ({ page }) => {
  await open(page);
  await page.locator('.ce-s[data-id="nucleolus"]').click({ force: true });
  await expect(page.locator("#ce-detail h2")).toContainText("Kernlichaampje");
  await knop(page, "mito").click();
  await expect(page.locator("#ce-detail figure svg")).toBeVisible();
  await page.locator('#ce-cellen [data-id="plant"]').click();
  await expect(page.locator("#ce-detail h2")).toHaveText("Mitochondrion");
  await expect(page).toHaveURL(/cel=plant.*deel=mito/);
  await page.locator('#ce-cellen [data-id="bacterie"]').click();
  await expect(page.locator("#ce-detail h2")).toHaveText("Bacterie");
});
test("celverkenner: een missie nakijken, hint tonen en onthouden", async ({ page }) => {
  await open(page);
  await page.locator('[data-actie=start][data-id=insuline]').click();
  await expect(page.locator(".ce-l")).toHaveCount(0);
  await knop(page, "mito").click();
  await expect(page.locator(".ce-terug")).toContainText("Niet deze.");
  await page.locator("[data-actie=hint]").click();
  await expect(page.locator(".ce-terug")).toContainText("Het antwoord is: Celkern");
  await expect(page.locator(".ce-terug")).not.toContainText("Niet deze");
  for (const id of ["kern", "ruwer", "vesikel", "golgi", "membraan"]) await knop(page, id).click();
  await expect(page.locator("#ce-missie")).toContainText("Missie gelukt.");
  await page.reload();
  await expect(page.locator("#ce-mstand")).toHaveText("1 van 6 gelukt");
});
test("verslag: figuur past bij het scherm en de tekst gebruikt een breed scherm", async ({ page }, info) => {
  await open(page);
  const breed = info.project.name === "desktop";
  if (breed) await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto("/#/verslag?k=het-endomembraansysteem");
  const fig = page.locator('.vs-txt img[src="img/figuren/secretieroute.svg"]');
  await fig.scrollIntoViewIfNeeded();
  await expect.poll(() => fig.evaluate(i => i.naturalWidth > 0 && i.currentSrc)).toContain(breed ? "secretieroute.svg" : "secretieroute-smal.svg");
  if (breed) expect(await page.locator(".vs-txt p").first().evaluate(p => p.clientWidth)).toBeGreaterThan(1000);
});
