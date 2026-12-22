import { test } from "node:test";
import assert from "node:assert/strict";
import { markdown, slug } from "../src/domain/markdown.js";

test("koppen krijgen een id en komen in de inhoudsopgave", () => {
  const { html, koppen } = markdown("## **Les 3 – PCR en primer design**\n\n### Toets jezelf\n\n### Toets jezelf");
  assert.equal(koppen[0].tekst, "Les 3 – PCR en primer design");
  assert.equal(koppen[0].id, "les-3-pcr-en-primer-design");
  assert.equal(koppen[2].id, "toets-jezelf-2");
  assert.match(html, /<h2 id="les-3-pcr-en-primer-design">Les 3 – PCR en primer design<\/h2>/);
});

test("html in de bron wordt tekst, opmaak wordt omgezet", () => {
  const { html } = markdown("Een <script>x</script> en **vet**, *cursief* en `a*b*c`.");
  assert.ok(!html.includes("<script>"));
  assert.match(html, /<strong>vet<\/strong>/);
  assert.match(html, /<em>cursief<\/em>/);
  assert.match(html, /<code>a\*b\*c<\/code>/);
});

test("alleen http(s)-links", () => {
  assert.match(markdown("[NCBI](https://www.ncbi.nlm.nih.gov)").html, /<a href="https:\/\/www.ncbi.nlm.nih.gov" target="_blank" rel="noopener">NCBI<\/a>/);
  assert.ok(!markdown("[x](javascript:alert(1))").html.includes("<a "));
});

test("backslash-escapes uit Google Docs verdwijnen", () => {
  assert.match(markdown("DNA\\_208 en 5\\-10").html, /DNA_208 en 5-10/);
});

test("lijsten, ook genummerd en genest", () => {
  const { html } = markdown("1.  Eén\n2.  Twee\n    - a\n    - b\n3.  Drie");
  assert.equal(html, "<ol><li>Eén</li><li>Twee<ul><li>a</li><li>b</li></ul></li><li>Drie</li></ol>");
});

test("tabellen", () => {
  const { html } = markdown("| Enzym | Plek |\n| --- | --- |\n| NdeI | 484 |");
  assert.match(html, /<th scope="col">Enzym<\/th>/);
  assert.match(html, /<td>NdeI<\/td><td data-kop="Plek">484<\/td>/);
});

test("tabelcellen dragen hun kolomnaam als platte tekst, behalve de eerste kolom", () => {
  const { html } = markdown('| A | **Snel** "x" |\n|---|---|\n| r | 1 |');
  assert.match(html, /<td>r<\/td><td data-kop="Snel &quot;x&quot;">1<\/td>/);
});

test("tabel uit Google Docs: lege kop, :-: scheiding, kop in eerste rij", () => {
  const { html } = markdown("|  |  |\n| :-: | :-: |\n| \\*\\*Enzym\\*\\* | \\*\\*Banden\\*\\* |\n| NdeI | 1 |\n\nNa de tabel.");
  assert.match(html, /<th scope="col">Enzym<\/th><th scope="col">Banden<\/th>/);
  assert.match(html, /<td>NdeI<\/td><td data-kop="Banden">1<\/td>/);
  assert.match(html, /<p>Na de tabel.<\/p>/);
});

test("slug is stabiel", () => assert.equal(slug("Les 14 – Van SNP naar functioneel proteïnedomein"), "les-14-van-snp-naar-functioneel-proteinedomein"));

test("alleen ingesloten png en jpeg worden een afbeelding", () => {
  assert.equal(markdown('![Figuur "1"](data:image/png;base64,iVBORw0+/A==)').html,
    '<p><img src="data:image/png;base64,iVBORw0+/A==" alt="Figuur &quot;1&quot;"></p>');
  for (const src of ["https://elders.nl/pixel.png", "data:image/svg+xml;base64,PHN2Zz4=", 'data:image/png;base64,AA" onerror="x'])
    assert.ok(!markdown(`![x](${src})`).html.includes("<img"), src);
});

test("vet- en cursieftekens in een URL blijven in het adres staan", () => {
  const { html } = markdown("Zie [NCBI](https://x.nl/a__b__c*d*e) en **vet**.");
  assert.match(html, /href="https:\/\/x\.nl\/a__b__c\*d\*e"/);
  assert.match(html, /<strong>vet<\/strong>/);
});

test("codeblok tussen ``` blijft letterlijk staan, met spaties en zonder opmaak", () => {
  const { html } = markdown("Alignment:\n```\nAMELX  GAT---**TC** <b>\nAMELY  GATAAATC\n```\nNa het blok.");
  assert.equal(html, "<p>Alignment:</p>\n<pre tabindex=\"0\"><code>AMELX  GAT---**TC** &lt;b&gt;\nAMELY  GATAAATC</code></pre>\n<p>Na het blok.</p>");
});

test("eigen afbeelding onder img/: lazy, met maat en een link naar de volle grootte", () => {
  assert.equal(markdown("![Stap 1: klik op Search](img/bioinformatica/11-1-stap-1.webp =1400x800)").html,
    '<p><a class="vs-zoom" href="img/bioinformatica/11-1-stap-1.webp" target="_blank" rel="noopener"><img src="img/bioinformatica/11-1-stap-1.webp" alt="Stap 1: klik op Search" width="1400" height="800" loading="lazy" decoding="async"></a></p>');
  assert.match(markdown("![a](img/x.jpg)").html, /<img src="img\/x.jpg" alt="a" loading="lazy"/);
  assert.match(markdown("![a](img/x.png)").html, /<img src="img\/x.png"/);
  assert.match(markdown("![a](img/x.svg)").html, /<img src="img\/x.svg"/);
  // Cursief op de volgende regel is het bijschrift; de CSS (.vs-zoom+em) rekent op deze volgorde.
  assert.match(markdown("![a](img/x.svg)\n*Bijschrift. Foto: A, CC BY 4.0.*").html, /<\/a> <em>Bijschrift\. Foto: A, CC BY 4\.0\.<\/em><\/p>$/);
});

test("afbeeldingen buiten het veilige patroon worden geen <img>", () => {
  for (const src of ["img/../geheim.png", "img/../x.svg", "https://elders.nl/x.svg", "img/X.png", "img/a b.png", "/img/x.png", "img//x.png", "img/x.png?a=1",
    "https://elders.nl/img/x.png", "//elders.nl/img/x.png", "img/x.png\" onerror=\"x", "javascript:img/x.png", "img/x.webp.svg"])
    assert.ok(!markdown(`![x](${src})`).html.includes("<img"), src);
});

test("kaders: NUT, TIP en LET OP met icoon en titel; gewoon citaat blijft citaat", () => {
  const nut = markdown("> [!NUT]\n> Forensisch: **geslacht** bepalen.").html;
  assert.match(nut, /^<div class="vs-call vs-call-nut" role="note"><p class="vs-call-t"><svg class="vs-call-ic"[^>]*aria-hidden="true"/);
  assert.match(nut, /<span>Waar gebruik je het voor<\/span><\/p><p>Forensisch: <strong>geslacht<\/strong> bepalen.<\/p><\/div>$/);
  assert.match(markdown("> [!TIP]\n> x").html, /vs-call-tip.*<span>Tip<\/span>/);
  assert.match(markdown("> [!LET OP] Eigen <b>titel</b>\n> x").html, /vs-call-letop.*<span>Eigen &lt;b&gt;titel&lt;\/b&gt;<\/span>/);
  assert.match(markdown("> [!KERN]\n> x").html, /vs-call-kern.*<span>Kern<\/span>/);
  assert.match(markdown("> [!VOORBEELD] Rekenvoorbeeld\n> x").html, /vs-call-voorbeeld.*<span>Rekenvoorbeeld<\/span>/);
  assert.match(markdown("> [!VRAAG]\n> 1. x").html, /vs-call-vraag.*<span>Controlevragen<\/span><\/p><ol><li>x<\/li><\/ol>/);
  assert.equal(markdown("> [!ONBEKEND]\n> x").html, "<blockquote><p>[!ONBEKEND]</p>\n<p>x</p></blockquote>".replace("</p>\n<p>", " "));
  assert.equal(markdown("> gewoon citaat").html, "<blockquote><p>gewoon citaat</p></blockquote>");
});

test("kleur en grootte worden een vaste set klassen, geen vrije opmaak", () => {
  assert.equal(markdown("Product {groot:{groen:321 bp}} en {rood:fout}.").html,
    '<p>Product <span class="vs-k vs-k-groot"><span class="vs-k vs-k-groen">321 bp</span></span> en <span class="vs-k vs-k-rood">fout</span>.</p>');
  // Onbekende kleur, HTML erin of code: blijft tekst.
  assert.equal(markdown("{geel:x} {rood:<b>y</b>} `{rood:z}`").html,
    '<p>{geel:x} <span class="vs-k vs-k-rood">&lt;b&gt;y&lt;/b&gt;</span> <code>{rood:z}</code></p>');
  assert.ok(!markdown('{rood:" style="color:red}').html.includes('style="'));
});

test("codeblok ```kleur: markeringen werken, kolommen blijven gelijk; gewoon blok blijft letterlijk", () => {
  const { html } = markdown("```kleur\nAMELX  {groen:GAT}{rood:T}{grijs:---}C\nAMELY  GATAAAAC\n```");
  assert.equal(html, '<pre tabindex="0" class="vs-kleur"><code>AMELX  <span class="vs-k vs-k-groen">GAT</span><span class="vs-k vs-k-rood">T</span><span class="vs-k vs-k-grijs">---</span>C\nAMELY  GATAAAAC</code></pre>');
  const zichtbaar = html.replace(/<[^>]+>/g, "").split("\n");
  assert.equal(zichtbaar[0].length, zichtbaar[1].length);
  assert.match(markdown("```\n{groen:GAT}\n```").html, /<code>\{groen:GAT\}<\/code>/);
});

test("stappenplan: afbeelding als vervolgregel, lege regel ertussen, de lijst loopt door", () => {
  const { html } = markdown("1.  Klik op Search.\n    ![Zoekknop](img/b/x.webp =10x5)\n\n2.  Lees het resultaat.");
  assert.equal((html.match(/<ol/g) || []).length, 1);
  assert.match(html, /<li>Klik op Search\. <a class="vs-zoom"[^>]*><img src="img\/b\/x\.webp" alt="Zoekknop" width="10" height="5"[^>]*><\/a><\/li><li>Lees het resultaat\.<\/li><\/ol>/);
  // Zonder volgend item eindigt de lijst gewoon bij de lege regel.
  assert.match(markdown("1.  Stap.\n    vervolg\n\nAlinea.").html, /<\/ol>\n<p>Alinea\.<\/p>/);
});

test("[ANTWOORD] in een kader klapt de rest dicht", () => {
  const { html } = markdown("> [!VRAAG] Zelf doen\n> Hoeveel is 1 + 1?\n>\n> [ANTWOORD]\n> Twee.");
  assert.match(html, /Hoeveel is 1 \+ 1\?<\/p><details class="vs-antwoord"><summary>[^<]+<\/summary><p>Twee\.<\/p><\/details><\/div>/);
});
