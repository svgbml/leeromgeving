// Screenshots voor de theorietab Bioinformatica (data/verslagen/dna-kraak-de-code.bioinformatica.md).
// Per stap: element zoeken, een rode ring erom en een muispijl op het midden tekenen, dan de schermafbeelding.
// Alleen sites die een gewone (headless) Chromium zonder controle toelaten; NCBI Gene/Nucleotide/BLAST en het
// Ensembl-archief vragen hier om een reCAPTCHA en worden daarom als schematische weergave gemaakt
// (tools/bioinformatica-schetsen.cjs). Niets wordt omzeild.
//
// Gebruik: node tools/bioinformatica-screenshots.cjs [naamfilter]
// Uitvoer: img/bioinformatica/<naam>.webp (breedte 1400 px), via ImageMagick (convert). Zonder convert: .png.
const { chromium } = require("playwright");
const { join } = require("node:path");

const { TMP, wijs, wis, bewaar } = require("./bioinformatica-gemeen.cjs");
const filter = process.argv[2] || "";

// Schermafbeelding van een band rond het element (of het hele venster), daarna naar webp.
async function foto(page, naam, box, { hoogte = 560, boven = 200, x = 0, breed } = {}) {
  const vp = page.viewportSize();
  const y = box ? Math.max(0, box.y - boven) : 0;
  const h = Math.min(hoogte, vp.height - y);
  const png = join(TMP, naam + ".png");
  await page.screenshot({ path: png, clip: { x, y, width: breed || vp.width - x, height: h } });
  await wis(page);
  bewaar(png, naam);
}

const HBB_EIWIT = "MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH";

const reeksen = {
  // ---------- NCBI-startpagina (zoeken over alle databases) ----------
  async ncbi(page) {
    await page.goto("https://www.ncbi.nlm.nih.gov/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2500);
    // Logo's komen van een host die hier niet bereikbaar is: lege plaatjes verbergen.
    await page.evaluate(() => document.querySelectorAll("img").forEach(i => { if (!i.naturalWidth) i.style.visibility = "hidden"; }));
    await foto(page, "11-1-stap-1", await wijs(page, page.locator("select#database"), 1), { hoogte: 330, boven: 70 });
    await page.locator("input#term").fill("AmelX");
    await foto(page, "11-1-stap-2", await wijs(page, page.locator("#search"), 2), { hoogte: 330, boven: 70 });
  },

  // ---------- Ensembl (nieuwe site, release 2026-07): HBB ----------
  async ensembl(page) {
    await page.goto("https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=ENSG00000244734", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(8000);
    const ok = page.getByText("I agree", { exact: true }); if (await ok.count()) await ok.first().click();
    await page.waitForTimeout(400);
    await page.mouse.click(1241, 140); // venster "Messages" sluiten (rondje met kruis rechtsboven)
    await page.waitForTimeout(800);
    await page.mouse.click(915, 240); // zijpaneel inklappen, dan is er meer ruimte voor de tabellen
    await page.waitForTimeout(800);
    // De site scrolt binnen eigen panelen; het venster zelf niet laten scrollen.
    const w = (loc, nr) => wijs(page, loc, nr, { scroll: false });
    // 1. Genbalk: naam, ID, streng en positie
    await foto(page, "e-1-stap-1", await w(page.locator("text=11:5,225,464-5,229,395").first(), 1), { hoogte: 380, boven: 160 });
    // 2. MANE Select-transcript in het overzicht
    await foto(page, "e-1-stap-2", await w(page.getByText("MANE Select", { exact: true }).first(), 2), { hoogte: 420, boven: 140 });
    // 3. Transcripts table
    const tabel = page.getByRole("button", { name: "Transcripts table", exact: true });
    await foto(page, "e-1-stap-3", await w(tabel, 3), { hoogte: 300, boven: 110 });
    await tabel.click(); await page.waitForTimeout(3000);
    await foto(page, "e-1-stap-4", await w(page.getByText("ENST00000335295.4", { exact: true }).first(), 4), { hoogte: 360, boven: 180 });
    // 4. Gene function: eiwitsequentie downloaden
    await page.getByRole("button", { name: "Gene function", exact: true }).click(); await page.waitForTimeout(3500);
    await foto(page, "e-1-stap-5", await w(page.getByText("Protein sequence", { exact: true }).first(), 5), { hoogte: 520, boven: 330 });
    // 5. Gene relationships: homologen
    const rel = page.getByRole("button", { name: "Gene relationships", exact: true });
    await rel.click(); await page.waitForTimeout(3500);
    await foto(page, "e-2-stap-1", await w(rel, 1), { hoogte: 560, boven: 60 });
  },

  // ---------- InterPro: HBB-eiwit, domeinen ----------
  async interpro(page) {
    await page.goto("https://www.ebi.ac.uk/interpro/search/sequence/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(6000);
    const ok = page.getByText(/I agree/).first(); if (await ok.count()) await ok.click();
    await page.waitForTimeout(500);
    await foto(page, "14-8-stap-1", await wijs(page, page.getByText("by sequence", { exact: true }).first(), 1), { hoogte: 420, boven: 140 });
    const veld = page.locator("textarea, [contenteditable=true]").first();
    await veld.click(); await page.keyboard.type(">HBB_mens\n" + HBB_EIWIT, { delay: 0 });
    await page.waitForTimeout(800);
    await page.evaluate(() => window.scrollBy(0, 320)); await page.waitForTimeout(400);
    const zoek = page.getByRole("button", { name: /^Search$/ }).first();
    await foto(page, "14-8-stap-2", await wijs(page, zoek, 2, { scroll: false }), { hoogte: 520, boven: 360 });
    await page.goto("https://www.ebi.ac.uk/interpro/protein/UniProt/P68871/", { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(9000);
    await foto(page, "14-8-stap-3", await wijs(page, page.getByText("Domains", { exact: true }).first(), 3), { hoogte: 520, boven: 260 });
  },
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 1000 }, deviceScaleFactor: 1.5, locale: "en-GB" });
  for (const [naam, f] of Object.entries(reeksen)) {
    if (filter && !naam.includes(filter)) continue;
    const page = await ctx.newPage();
    try { await f(page); } catch (e) { console.error("✗", naam, e.message); }
    await page.close();
  }
  await b.close();
})();
