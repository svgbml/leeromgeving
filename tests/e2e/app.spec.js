// Klikt door de belangrijkste schermen zoals een student dat doet.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { readFileSync } from "node:fs";

// De oefentoets put uit <module>.toetsbank.json. De tests krijgen een vaste kleine bank (alle vormen,
// casussen, een tabel en een afbeelding), zodat ze niet afhangen van wat er in de echte banken staat.
const TOETSBANK = readFileSync("tests/fixtures/toetsbank.json", "utf8");

// De plasmidebouwer hoort bij één module; die moet dus gekozen zijn voordat het scherm bestaat.
const PER_MODULE = { plasmide: "dna-kraak-de-code", cel: "de-cel" };
async function ga(page, route) {
  if (PER_MODULE[route]) {
    await page.goto("/#/vandaag");
    { await page.locator("#modulekiezer summary").click(); await page.locator(`#module [data-module="${PER_MODULE[route]}"]`).click(); }
  }
  await page.goto(`/#/${route}`);
}

const fouten = [];
test.beforeEach(async ({ page }) => {
  fouten.length = 0;
  await page.route("**/*.toetsbank.json", r => r.fulfill({ status: 200, contentType: "application/json", body: TOETSBANK }));
  page.on("pageerror", e => fouten.push(String(e)));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) fouten.push(m.text()); });
});
test.afterEach(() => expect(fouten, fouten.join("\n")).toEqual([]));

test("Vandaag toont de gekozen module en het dagdoel", async ({ page }) => {
  // Vandaag draait om één module tegelijk (de gekozen module); andere modules komen alleen
  // terug als melding. Bij een wissel van module wisselt de werklijst mee.
  await page.goto("/#/vandaag");
  await expect(page.getByRole("heading", { level: 1, name: "Vandaag" })).toBeVisible();
  const modules = page.locator("#module [data-module]");
  expect(await modules.count()).toBeGreaterThan(1);
  // De knop is "<titel> <span>code</span>"; alleen de titel staat in de kop.
  const titel = el => el.evaluate(b => b.firstChild.textContent.trim());
  const actief = page.locator('#module [data-module][aria-current="true"]');
  await expect(page.getByRole("heading", { level: 1 })).toContainText(await titel(actief));
  // De werklijst heeft stappen met een knop om te beginnen.
  await expect(page.locator("#td-stappen tr").first()).toBeVisible();
  await expect(page.locator("#td-stappen a.td-btn").first()).toBeVisible();
  await expect(page.getByText("Dagdoel")).toBeVisible();

  const ander = page.locator('#module [data-module]:not([aria-current="true"])').first();
  const id = await ander.getAttribute("data-module");
  const naam = await titel(ander);
  { await page.locator("#modulekiezer summary").click(); await page.locator(`#module [data-module="${id}"]`).click(); }
  await expect(page.getByRole("heading", { level: 1 })).toContainText(naam);
});

test("flashcards: omdraaien, beoordelen en ongedaan maken", async ({ page }) => {
  await page.goto("/#/flashcards");
  await expect(page.locator("#telling")).toHaveText(/0 van \d+ gedaan/);
  await page.getByRole("button", { name: /Toon antwoord/ }).click();
  await expect(page.locator(".flip-kaart")).toHaveClass(/omgedraaid/);
  await page.getByRole("button", { name: /^Goed/ }).click();
  await expect(page.locator("#telling")).toHaveText(/1 van \d+ gedaan/);
  await page.keyboard.press("z");
  await expect(page.locator("#telling")).toHaveText(/0 van \d+ gedaan/);
  const opgeslagen = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("leeromgeving:biomoleculen-labveiligheid") || '{"cards":{}}').cards).length);
  expect(opgeslagen).toBe(0);
});

// Een pagina is een losse vraag of een hele casus met deelvragen onder elkaar; beantwoord elke
// kaart op de pagina die nog open staat.
async function beantwoordPagina(page) {
  const kaarten = page.locator("#vraag [data-qi]:not(.tt-klaar)");
  for (let k = 0; k < 8 && await kaarten.count(); k++) {
    const kaart = kaarten.first();
    const opt = kaart.locator("button.tt-opt:not([disabled])").first();
    if (await opt.count()) await opt.click();
    else if (await kaart.locator("[data-actie=toonModel]").count()) {
      await kaart.locator("textarea").fill("Een kort antwoord");
      await kaart.locator("[data-actie=toonModel]").click();
      await page.locator("[data-qi] [data-actie=vastleggen]").first().click();
    } else if (await kaart.locator("[data-actie=controleer]").count()) {
      if (await kaart.locator("[data-invoer=reken]").count()) await kaart.locator("[data-invoer=reken]").fill("1");
      if (await kaart.locator(".tt-vink, .tt-mxc input").count()) await kaart.locator(".tt-vink, .tt-mxc input").first().check();
      await kaart.locator("[data-actie=controleer]").click();
    } else if (await kaart.locator(".tt-hit:not([disabled])").count()) await kaart.locator(".tt-hit").first().click();
    else break;
  }
}

test("oefentoets: vragen beantwoorden en uitslag met cijfer", async ({ page }) => {
  await page.goto("/#/toets");
  await page.locator("#qn button", { hasText: /^10$/ }).click();
  await page.getByRole("button", { name: "Start toets" }).click();
  for (let i = 0; i < 10 && !(await page.getByRole("heading", { level: 1, name: "Resultaat" }).count()); i++) {
    await expect(page.locator("#qnr")).toBeVisible();
    await beantwoordPagina(page);
    await page.locator("#next").click();
  }
  await expect(page.getByRole("heading", { level: 1, name: "Resultaat" })).toBeVisible();
  await expect(page.locator(".tt-cf")).toHaveText(/^\d+,\d$/);
});

test("examensimulatie: navigeren, markeren en inleveren", async ({ page }) => {
  await page.goto("/#/toets");
  await page.locator("#qn button", { hasText: /^10$/ }).click();
  await page.locator("#qexam").click();
  await page.getByRole("button", { name: "Start toets" }).click();
  // Eén knop per vraag; deelvragen van een casus staan samen in een groep.
  await expect(page.locator(".tt-qn")).toHaveCount(10);
  await page.getByRole("button", { name: "Markeer voor later" }).click();
  await expect(page.locator(".tt-qn").first()).toHaveClass(/vlag/);
  await page.locator(".tt-qn").nth(9).click();
  await expect(page.locator("#qnr")).toHaveText(/Vraag (\d+–)?10 van 10/);
  await page.getByRole("button", { name: "Inleveren" }).click();
  await page.getByRole("button", { name: /Toch inleveren/ }).click();
  // Open vragen kijk je daarna zelf na; anders direct de uitslag.
  for (let i = 0; i < 10 && !(await page.getByRole("heading", { name: "Resultaat" }).count()); i++) {
    await page.locator("[data-actie=vastleggen]").click();
    await page.locator("#next").click();
  }
  await expect(page.getByRole("heading", { level: 1, name: "Resultaat" })).toBeVisible();
});

test("lopende toets blijft bewaard na herladen", async ({ page }) => {
  await page.goto("/#/toets");
  await page.getByRole("button", { name: "Start toets" }).click();
  await expect(page.locator("#qnr")).toHaveText(/Vraag 1(–\d+)? van/);
  await page.reload();
  await expect(page.locator("#qnr")).toHaveText(/Vraag 1(–\d+)? van/);
});

test("toets: tabellen en afbeeldingen passen op 320 px zonder zijwaarts scrollen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/#/toets");
  await page.locator("#qn button", { hasText: /^30$/ }).click();
  await page.getByRole("button", { name: "Start toets" }).click();
  // Door de toets tot de casus met de tabel en de foto; elke pagina wordt gemeten.
  let gezien = false;
  for (let i = 0; i < 30 && !(await page.getByRole("heading", { level: 1, name: "Resultaat" }).count()); i++) {
    await expect(page.locator("#qnr")).toBeVisible();
    if (await page.locator("#vraag table").count()) gezien = true;
    const breed = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(breed, `pagina ${i + 1}`).toBeLessThanOrEqual(1);
    await beantwoordPagina(page);
    await page.locator("#next").click();
  }
  expect(gezien, "geen tabel gezien").toBe(true);
});

test("begrippen: zoeken staat in de URL, lesinfo verborgen, deeplink werkt", async ({ page }) => {
  await page.goto("/#/begrippen");
  // Module vooraf kiezen: wisselen tijdens het scherm laadt data en tekent opnieuw, wat met typen botst.
  // Eerst wachten tot de app klaar is met opstarten, anders schrijft die zijn eigen keuze er weer overheen.
  await expect(page.locator("#main .sub")).toBeVisible();
  await page.evaluate(() => localStorage.setItem("leeromgeving:module", JSON.stringify("dna-kraak-de-code")));
  await page.reload();
  await expect(page.locator("#main .sub")).toContainText("DNA kraak de code");
  await page.locator("#q").fill("bijeenkomsten");
  await expect(page).toHaveURL(/q=bijeenkomsten/);
  await expect(page.locator("#count")).toHaveText("0 kaarten gevonden");
  await page.getByLabel(/Ook lesinfo tonen/).check();
  await expect(page.locator("#count")).toHaveText("1 kaart gevonden");
  await expect(page.locator("mark").first()).toHaveText(/bijeenkomsten/i);
  await page.goto("/#/begrippen?id=dna-010");
  await expect(page.locator("#k-dna-010")).toHaveClass(/uitgelicht/);
});

test("video-uitleg opent een dialoog met video's", async ({ page }) => {
  await page.goto("/#/begrippen?les=" + encodeURIComponent("Les 3 – DNA-replicatie"));
  { await page.locator("#modulekiezer summary").click(); await page.locator(`#module [data-module="dna-ontrafeld"]`).click(); }
  await page.goto("/#/begrippen?les=" + encodeURIComponent("Les 3 – DNA-replicatie"));
  await page.locator(".lesblok .btn-video").click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator(".video").first()).toBeVisible();
});

test("slides openen in de app, afgeschermd en zonder Drive-pagina", async ({ page }) => {
  await page.route(/drive\.google\.com/, r => r.fulfill({ status: 200, contentType: "text/html", body: "<p>slides</p>" }));
  await page.goto("/#/begrippen");
  await page.locator(".begrip .link-knop").first().click();
  const frame = page.locator("dialog .slides-frame");
  await expect(frame).toBeVisible();
  await expect(frame).toHaveAttribute("src", /^https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/preview$/);
  const sandbox = await frame.getAttribute("sandbox");
  expect(sandbox).not.toContain("allow-popups");
  await expect(frame).toHaveAttribute("referrerpolicy", "no-referrer");
  // Nergens in de pagina een gewone link naar Drive.
  expect(await page.locator('a[href*="drive.google.com"]').count()).toBe(0);
});

test("instellingen: lettergrootte wordt direct toegepast", async ({ page }) => {
  await page.goto("/#/instellingen");
  await page.getByRole("group", { name: "Lettergrootte" }).getByRole("radio", { name: "Extra groot" }).check();
  await expect(page.locator("html")).toHaveAttribute("style", /font-size: 130%/);
});

test("plasmidebouwer: controleert de constructie en hoort bij één module", async ({ page }) => {
  await ga(page, "plasmide");
  await expect(page.getByRole("heading", { level: 1, name: "Plasmidebouwer" })).toBeVisible();
  // Opdracht met een C-terminale HIS-tag; de klassieke fout is een stopcodon vóór de tag.
  await page.locator('[data-actie=kiesOpdracht][data-id="his-c"]').click();
  for (const id of ["prom-pro", "rbs", "atg", "gen", "stop", "his", "stop", "term", "ori", "marker"]) {
    await page.locator(`[data-actie=voegToe][data-id="${id}"]`).click();
  }
  await expect(page.locator(".pl-chip")).toHaveCount(10);
  await page.locator("[data-actie=controleer]").click();
  await expect(page.locator(".pl-b-fout").first()).toContainText("Stopcodon vóór HIS");
  // Het voorbeeldantwoord van dezelfde opdracht moet wél kloppen.
  await page.locator("[data-actie=voorbeeld]").click();
  await expect(page.locator("#pl-u-kop")).toHaveText("Dit plasmide klopt");
  await expect(page.locator(".pl-b-fout")).toHaveCount(0);
  // Bij een andere module verdwijnt de tab en blijf je niet op het scherm staan.
  { await page.locator("#modulekiezer summary").click(); await page.locator(`#module [data-module="dna-ontrafeld"]`).click(); }
  await expect(page.locator(".tabs [data-route=plasmide]")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1, name: "Vandaag" })).toBeVisible();
});

test("telefoon: geen horizontaal scrollen", async ({ page }) => {
  await page.goto("/#/vandaag");
  for (const r of ["vandaag", "begrippen", "flashcards", "plaatjes", "luisteren", "toets", "plasmide", "cel", "videos", "verslag", "voortgang", "instellingen"]) {
    await ga(page, r);
    // De plasmidebouwer met de langste constructie erin: die moet binnen zijn eigen schuifbalk blijven.
    if (r === "plasmide") {
      await page.goto("/#/plasmide?opdracht=transcriptioneel");
      await page.locator("[data-actie=voorbeeld]").click();
      await expect(page.locator(".pl-chip")).toHaveCount(12);
    }
    await page.waitForTimeout(300);
    const breed = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(breed, r).toBeLessThanOrEqual(1);
  }
});

// Toegankelijkheid (#81): geen ernstige of kritieke overtredingen van WCAG 2.1 AA.
for (const r of ["vandaag", "begrippen", "flashcards", "plaatjes", "luisteren", "toets", "plasmide", "cel", "videos", "verslag", "voortgang", "instellingen"]) {
  test(`toegankelijkheid: ${r}`, async ({ page }) => {
    await ga(page, r);
    await page.waitForTimeout(500);
    const uitslag = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    const ernstig = uitslag.violations.filter(v => ["serious", "critical"].includes(v.impact));
    expect(ernstig.map(v => `${v.id}: ${v.help} (${v.nodes.length}×) ${v.nodes[0]?.target}`)).toEqual([]);
  });
}

test("elke toetsvraag is te melden, ook een rekenvraag zonder kaart", async ({ page }) => {
  // Melden gebeurt in de site zelf: de melding gaat naar het verzamelpunt en blijft als eigen
  // kopie bij Instellingen staan. Het verzamelpunt wordt hier onderschept — een testrun hoort
  // geen regels te schrijven in de Google Sheet van de beheerder. Bij een rekenvraag hoort het
  // antwoord dat de app juist vindt in de context te staan, anders valt niet na te rekenen wat
  // er precies mis is.
  let verstuurd = 0;
  await page.route("https://script.google.com/**", route => {
    verstuurd++;
    return route.fulfill({ status: 200, contentType: "application/json", body: '{"ok":true}' });
  });

  await page.goto("/#/toets");
  await page.getByRole("button", { name: /Start|Begin/ }).first().click();
  const meld = page.locator(".vraag-meld button.meld").first();
  await expect(meld).toBeVisible();
  await meld.click();
  const dlg = page.locator("dialog.dlg-meld");
  await expect(dlg).toBeVisible();
  await dlg.getByRole("group").click();                 // <details> met de context openklappen
  await expect(dlg.locator(".meld-pre")).toContainText("**Module:**");
  await expect(dlg.locator(".meld-pre")).toContainText("**Vraag:**");
  await dlg.locator("#meld-tekst").fill("Het juiste antwoord klopt niet met mijn berekening.");
  await dlg.getByRole("button", { name: /Melding (versturen|bewaren)/ }).click();
  await expect(dlg).toBeHidden();

  await page.goto("/#/instellingen");
  const kaart = page.locator("#ins-meldingen");
  await expect(kaart).toContainText("Het juiste antwoord klopt niet met mijn berekening.");
  // Is er een verzamelpunt ingesteld, dan hoort de melding daar te zijn aangekomen.
  if (verstuurd) await expect(kaart).toContainText("verstuurd");
});
