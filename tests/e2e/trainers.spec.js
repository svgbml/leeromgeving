// Trainers (94 t/m 98), de foutenronde (105) en luisteren (106).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const fouten = [];
test.beforeEach(async ({ page }) => { fouten.length = 0; page.on("pageerror", e => fouten.push(String(e))); });
test.afterEach(() => expect(fouten, fouten.join("\n")).toEqual([]));
const axe = async page => (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations.map(v => `${v.id}: ${v.nodes[0]?.target}`);
const breed = page => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const stand = page => page.evaluate(() => JSON.parse(localStorage.getItem("leeromgeving:trainers") || "{}"));

for (const r of ["structuren", "rekenen", "microscopie", "statistiek", "pcr", "pipet", "immunologie", "termen"]) for (const thema of ["light", "dark"]) test(`trainer ${r} (${thema}): vraag, antwoord en naslag zijn toegankelijk en passen`, async ({ page }) => {
  await page.addInitScript(t => localStorage.setItem("leeromgeving:thema", t), thema);
  await page.goto(`/#/trainers/${r}`);
  await expect(page.locator(".tr-oef .tr-vraag")).toBeVisible();
  await expect(page.locator('#vleugelkiezer [data-vleugel="trainers"]')).toHaveAttribute("aria-current", "true");
  const optie = page.locator(".tr-oef .tr-opt").first();
  if (await optie.count()) await optie.click(); else await page.locator("[data-actie=trweet]").click();
  await expect(page.locator(".tr-res")).toBeVisible();
  for (const s of await page.locator(".tr-meer > summary").all()) await s.click();
  await page.waitForTimeout(100);
  expect(await breed(page)).toBeLessThanOrEqual(0);
  expect(await axe(page)).toEqual([]);
  expect(Object.keys((await stand(page))[r].items)).toHaveLength(1);
});

test("structuren: een goed antwoord telt, een fout antwoord komt in de foutenronde en gaat er weer uit", async ({ page }) => {
  await page.goto("/#/trainers/structuren?soort=letters");
  await page.locator(".tr-invoer input").fill("zzz");
  await page.keyboard.press("Enter");
  await expect(page.locator(".tr-res")).toHaveClass(/no/);
  await expect(page.locator(".tr-foutn")).toHaveText("Alleen wat fout ging (1)");
  await page.locator("[data-wijzig=trfouten]").check();
  await expect(page).toHaveURL(/fouten=1/);
  // In de foutenronde: net zo lang tot het antwoord dat de app zelf geeft goed is.
  for (let i = 0; i < 12 && !(await page.locator(".tr-leeg").count()); i++) {
    await page.locator("[data-actie=trweet]").click();
    const juist = (await page.locator(".tr-oordeel").textContent()).split("juist is ")[1].trim();
    const vraag = await page.locator(".tr-vraag").textContent();
    await page.locator("[data-actie=trvolgende]").click();
    if (await page.locator(".tr-vraag").textContent() !== vraag) continue;
    await page.locator(".tr-invoer input").fill(juist);
    await page.keyboard.press("Enter");
    await expect(page.locator(".tr-res")).toHaveClass(/ok/);
    await page.locator("[data-actie=trvolgende]").click();
  }
  await expect(page.locator(".tr-leeg")).toBeVisible();
  await page.locator("[data-actie=tralles]").click();
  await expect(page.locator(".tr-vraag")).toBeVisible();
});

test("rekenen: het getal wordt nagekeken en de uitwerking verschijnt; de stand is te wissen", async ({ page }) => {
  await page.goto("/#/trainers/rekenen?soort=massaprocent");
  const [, p, v] = [...(await page.locator(".tr-vraag").textContent()).matchAll(/([\d,]+)(?= mL|% \(w)/g)].reduce((a, m) => { a.push(m[1]); return a; }, [0]);
  await page.locator(".tr-invoer input").fill(String(p.replace(",", ".") * v.replace(",", ".") / 100).replace(".", ","));
  await page.keyboard.press("Enter");
  await expect(page.locator(".tr-res")).toHaveClass(/ok/);
  await expect(page.locator(".tr-stappen li")).toHaveCount(2);
  await page.locator("[data-actie=trwis]").click();
  await page.locator("#tr-wisja").click();
  await expect(page.locator("[data-actie=trwis]")).toBeHidden();
  expect((await stand(page)).rekenen.items).toEqual({});
});

test("microscopie: toetsen 1 t/m 4 en Enter werken, een foto toont de maker", async ({ page }) => {
  await page.goto("/#/trainers/microscopie?beeld=foto");
  await expect(page.locator(".tr-foto")).toBeVisible();
  await page.keyboard.press("2");
  await expect(page.locator(".tr-bron")).toContainText("Wikimedia Commons");
  await page.keyboard.press("Enter");
  await expect(page.locator(".tr-res")).toHaveCount(0);
});

test("statistiek: de keuzehulp leidt naar een toets en onthoudt het pad", async ({ page }) => {
  await page.goto("/#/trainers/statistiek");
  for (const t of ["Een getal per monster", "Twee", "Nee, losse groepen", "Nee, scheef"]) await page.locator("#tr-boom .tr-opt", { hasText: t }).first().click();
  await expect(page.locator(".tr-uitkomst h3")).toHaveText("Mann-Whitney U-toets");
  await page.reload();
  await expect(page.locator(".tr-uitkomst h3")).toHaveText("Mann-Whitney U-toets");
  await page.locator("[data-actie=terug]").last().click();
  await page.locator("#tr-boom .tr-opt", { hasText: "Ja" }).click();
  await expect(page.locator(".tr-uitkomst h3")).toHaveText("Ongepaarde t-toets");
});

test("termen: zoeken in de lijst", async ({ page }) => {
  await page.goto("/#/trainers/termen");
  await page.locator("[data-invoer=zoek]").fill("supernatant");
  await expect(page.locator("#tr-aantal")).toHaveText("1 term gevonden");
  await expect(page.locator(".tr-woorden [data-z]:visible")).toHaveCount(1);
});

test("foutenronde: Opnieuw zet een kaart erin, Goed haalt hem eruit en het schema blijft gelijk", async ({ page }) => {
  const prog = () => page.evaluate(() => JSON.parse(localStorage.getItem("leeromgeving:biomoleculen-labveiligheid")) || { fouten: {}, cards: {} });
  await page.goto("/#/flashcards?soort=tekst");
  await page.getByRole("button", { name: /Toon antwoord/ }).click();
  await page.getByRole("button", { name: /^Opnieuw/ }).click();
  await expect.poll(async () => Object.keys((await prog()).fouten).length).toBe(1);
  const voor = (await prog()).cards;
  await page.goto("/#/flashcards?modus=fouten&soort=tekst");
  await expect(page.locator("#telling")).toHaveText(/0 van 1 gedaan/);
  await page.getByRole("button", { name: /Toon antwoord/ }).click();
  await page.getByRole("button", { name: /^Goed/ }).click();
  await expect.poll(async () => Object.keys((await prog()).fouten).length).toBe(0);
  expect((await prog()).cards).toEqual(voor);
  await expect(page.locator("#fc-klaar-h")).toBeVisible();
  await page.keyboard.press("z");
  await expect.poll(async () => Object.keys((await prog()).fouten).length).toBe(1);
});

test("luisteren: vraag, pauze, antwoord, volgende kaart; Wist ik niet gaat naar de foutenronde", async ({ page }) => {
  // Een nagebootste stem: elke zin duurt 30 ms en komt in window.gezegd.
  await page.addInitScript(() => {
    window.gezegd = [];
    let t = null;
    class U { constructor(x) { this.text = x; } }
    const s = { getVoices: () => [{ name: "Test", lang: "nl-NL", voiceURI: "test", localService: true }], speak: u => { window.gezegd.push(u.text); t = setTimeout(() => u.onend?.(), 30); }, cancel: () => clearTimeout(t), addEventListener() {}, removeEventListener() {}, pause() {}, resume() {} };
    Object.defineProperty(window, "speechSynthesis", { value: s, configurable: true });
    window.SpeechSynthesisUtterance = U;
    localStorage.setItem("leeromgeving:instellingen", JSON.stringify({ luisteren: { pauze: 2, aantal: 10 } }));
  });
  await page.goto("/#/luisteren?bron=alles");
  await expect(page.locator("#lu-nr")).toContainText("Kaart 1 van 10");
  await page.locator("#lu-speel").click();
  await expect(page.locator("#lu-nr")).toContainText("denk na");
  await expect(page.locator(".lu-antw")).toBeVisible();
  await expect(page.locator("#lu-nr")).toContainText("Kaart 2 van 10", { timeout: 8000 });
  await page.locator("#lu-speel").click();
  await expect(page.locator("#lu-speel")).toHaveText("Verder");
  const n = await page.evaluate(() => window.gezegd.length);
  expect(n).toBeGreaterThan(1);
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => window.gezegd.length)).toBe(n);
  await page.locator('[data-actie="fout"]').click();
  await page.locator('[data-actie="donker"]').click();
  await expect(page.locator("#lu-zwart")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#lu-zwart")).toBeHidden();
  await page.locator("[data-wijzig=bron]").selectOption("fouten");
  await expect(page.locator("#lu-nr")).toContainText("Kaart 1 van 1");
});

test("pipetteerspel: een putje aanwijzen met de muis en met de pijltjes", async ({ page }) => {
  await page.goto("/#/trainers/pipet?soort=zoek");
  await expect(page.locator(".pp-g button")).toHaveCount(96);
  await page.locator('[data-w="A1"]').focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await expect(page.locator('[data-w="B2"]')).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator(".tr-res")).toBeVisible();
  expect(await page.locator(".pp-g .ok").count()).toBeGreaterThan(0);
  await page.locator("[data-actie=trvolgende]").click();
  await page.locator("[data-actie=trweet]").click();
  await expect(page.locator(".tr-res")).toHaveClass(/no/);
  expect(await page.locator(".pp-g .ok").count()).toBeGreaterThan(0);
});

for (const [r, soort] of [["pcr", "gel"], ["pcr", "oorzaak"], ["immunologie", "uitslag"], ["immunologie", "test"], ["pipet", "aflezen"]]) test(`trainer ${r} (${soort}): tien opgaven achter elkaar passen op het scherm`, async ({ page }) => {
  await page.goto(`/#/trainers/${r}?soort=${soort}`);
  await expect(page.locator(".tr-vraag")).toBeVisible();
  for (let i = 0; i < 10; i++) {
    const optie = page.locator(".tr-oef .tr-opt").first();
    if (await optie.count()) await optie.click(); else await page.locator("[data-actie=trweet]").click();
    expect(await breed(page)).toBeLessThanOrEqual(0);
    await page.locator("[data-actie=trvolgende]").click();
  }
});
