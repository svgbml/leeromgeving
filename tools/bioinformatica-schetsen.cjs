// Schematische weergaven en figuren voor de theorietab Bioinformatica.
// NCBI Gene/Nucleotide/BLAST, het Ensembl-archief (release 116), EMBL-EBI Job Dispatcher en MEGA kunnen hier
// niet als echte screenshot (reCAPTCHA, geblokkeerde opmaakbestanden, desktopprogramma). Daarom zijn ze
// nagebouwd in HTML, met de echte gegevens (NCBI E-utilities, Ensembl REST en lokaal BLAST+ 2.12 en
// Clustal Omega 1.2.4, opgehaald op 16 december 2026). Elke weergave draagt het label "Schematische
// weergave – geen echte screenshot". Ring, muispijl en stapnummer komen uit bioinformatica-gemeen.cjs.
//
// Gebruik: node tools/bioinformatica-schetsen.cjs [naamfilter]
const { chromium } = require("playwright");
const { join } = require("node:path");
const { TMP, wijs, wis, bewaar } = require("./bioinformatica-gemeen.cjs");
const filter = process.argv[2] || "";
const DATUM = "16-12-2026";

const CSS = `
*{box-sizing:border-box} body{margin:0;background:#fff;font:14px/1.4 Arial,Helvetica,sans-serif;color:#222}
.frame{width:var(--w);border:1px solid #9aa4ae;border-radius:8px;overflow:hidden;background:#fff;margin:6px}
.bar{display:flex;align-items:center;gap:10px;background:#e8ebee;border-bottom:1px solid #c5ccd3;padding:7px 10px}
.dots{color:#b8bfc6;letter-spacing:3px;font-size:13px}
.url{flex:1;background:#fff;border:1px solid #c5ccd3;border-radius:14px;padding:3px 12px;font-size:12.5px;color:#333;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{background:#5b3c00;color:#fff;font:700 11px/1 Arial;padding:5px 8px;border-radius:4px;white-space:nowrap}
.page{padding:14px 18px 18px}
.label{background:#fff6e0;border-top:1px solid #e3c98a;color:#5b3c00;font-size:12px;padding:6px 12px}
a,.a{color:#0b5aa8;text-decoration:underline;cursor:pointer}
.mono{font-family:"DejaVu Sans Mono",Consolas,monospace}
pre{font:12.5px/1.45 "DejaVu Sans Mono",Consolas,monospace;margin:0;white-space:pre}
.btn{display:inline-block;border:1px solid #2b5f8f;background:#336eaa;color:#fff;border-radius:4px;padding:5px 14px;font-weight:700}
.btn.grijs{background:#f1f3f5;color:#222;border-color:#aab3bc;font-weight:400}
.inp{display:inline-block;border:1px solid #9aa4ae;border-radius:3px;padding:4px 8px;background:#fff;min-width:120px}
.sel::after{content:" ▾";color:#555}
h1{font-size:20px;margin:4px 0 6px} h2{font-size:16px;margin:16px 0 6px;color:#985735} h3{font-size:14px;margin:10px 0 4px}
table{border-collapse:collapse;font-size:13px} td,th{border:1px solid #d3d9df;padding:4px 8px;text-align:left;vertical-align:top} th{background:#eef1f4}
.grey{color:#666} .k{font-weight:700} .radio::before{content:"◯ ";color:#555} .radio.aan::before{content:"◉ ";color:#0b5aa8}
.check::before{content:"☐ ";font-size:15px} .check.aan::before{content:"☑ ";color:#0b5aa8;font-size:15px}
.hl{background:#fff3a8} table.ruim td{padding:9px 8px} .ok{color:#14653a;font-weight:700} .fout{color:#b3261e;font-weight:700} .gap{color:#777;font-weight:700}
`;

const frame = ({ url, site, html, breed }) => `<!doctype html><meta charset="utf-8"><style>${CSS}</style>
<div class="frame" style="--w:${breed}px"><div class="bar"><span class="dots">●●●</span><span class="url">${url}</span><span class="tag">SCHEMATISCH – geen screenshot</span></div>
<div class="page">${html}</div>
<div class="label">Schematische weergave van ${site}, nagebouwd op ${DATUM} met de echte gegevens. De echte pagina ziet er anders uit; zoek dezelfde knoppen en teksten.</div></div>`;

const fig = ({ html, breed }) => `<!doctype html><meta charset="utf-8"><style>${CSS} .frame{border:0;margin:0}</style><div class="frame" style="--w:${breed}px">${html}</div>`;

async function maak(page, naam, { url, site, html, doel = [], breed = 960, figuur = false }) {
  await page.setViewportSize({ width: breed + 40, height: 2400 });
  await page.setContent(figuur ? fig({ html, breed }) : frame({ url, site, html, breed }));
  await page.waitForTimeout(150);
  for (const [sel, nr, opt = {}] of doel) await wijs(page, page.locator(sel).first(), nr, { scroll: false, ...opt });
  const box = await page.locator(".frame").boundingBox();
  const png = join(TMP, naam + ".png");
  await page.screenshot({ path: png, clip: { x: Math.max(0, box.x - 4), y: Math.max(0, box.y - 4), width: box.width + 8, height: box.height + 8 } });
  await wis(page);
  bewaar(png, naam);
}

const S = {};
module.exports = { S, CSS };

// ======================= Les 11: NCBI =======================
const NCBI_KOP = zoek => `<div style="background:#20558a;color:#fff;margin:-14px -18px 12px;padding:10px 18px;display:flex;gap:12px;align-items:center">
  <b style="font-size:17px">NCBI</b><span class="inp sel" style="min-width:0;color:#222">${zoek.db}</span><span class="inp" style="flex:1;color:#222">${zoek.term}</span><span class="btn">Search</span></div>`;

S["11-1-stap-3"] = {
  url: "https://www.ncbi.nlm.nih.gov/search/all/?term=AmelX", site: "NCBI Search (alle databases)", breed: 900,
  html: NCBI_KOP({ db: "All Databases", term: "AmelX" }) + `<h1>Search results for <i>AmelX</i></h1>
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px">
   <div><h3>Literature</h3><table><tr><td>PubMed</td><td>584</td></tr><tr><td>Bookshelf</td><td>7</td></tr></table></div>
   <div><h3>Genes</h3><table><tr><td><span id="gene" class="a k">Gene</span></td><td class="k">387</td></tr><tr><td>GEO DataSets</td><td>4</td></tr></table></div>
   <div><h3>Proteins / Sequences</h3><table><tr><td>Nucleotide</td><td>1527</td></tr><tr><td>Protein</td><td>869</td></tr></table></div>
   <div><h3>Genetics</h3><table><tr><td>ClinVar</td><td>269</td></tr><tr><td>dbSNP</td><td>5281</td></tr><tr><td>OMIM</td><td>14</td></tr></table></div>
  </div><p class="grey">Aantallen: NCBI E-utilities, zoekterm AmelX, ${DATUM}.</p>`,
  doel: [["#gene", 3, { pos: "l" }]]
};

S["11-1-stap-4"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/?term=AmelX", site: "NCBI Gene (zoekresultaten)", breed: 960,
  html: NCBI_KOP({ db: "Gene", term: "AmelX" }) + `<div style="display:grid;grid-template-columns:1fr 270px;gap:18px">
  <div><h1>Gene</h1><p class="grey">Search results · Items: 1 to 20 of 387</p>
   <table style="width:100%"><tr><th>Name/Gene ID</th><th>Description</th><th>Location</th></tr>
   <tr><td><span class="a k">Runx2</span><br>ID: 12393</td><td>runt related transcription factor 2 [<i>Mus musculus</i>]</td><td>Chr 17</td></tr>
   <tr><td><span class="a k">ABCC1</span><br>ID: 4363</td><td>ATP binding cassette subfamily C member 1 [<i>Homo sapiens</i>]</td><td>Chr 16</td></tr>
   <tr><td><span class="a k">Amelx</span><br>ID: 11704</td><td>amelogenin, X-linked [<i>Mus musculus</i>]</td><td>Chr X</td></tr>
   <tr><td><span class="a k">Amelx</span><br>ID: 29160</td><td>amelogenin, X-linked [<i>Rattus norvegicus</i>]</td><td>Chr X</td></tr>
   <tr><td><span id="mens" class="a k">AMELX</span><br>ID: 265</td><td>amelogenin X-linked [<i>Homo sapiens</i> (human)]</td><td>Chr X</td></tr></table>
   <p class="grey" style="margin-top:8px">Let op: Runx2 en ABCC1 staan erbij omdat "AmelX" in hun tekst voorkomt.</p></div>
  <div style="border:1px solid #d3d9df;border-radius:4px;padding:8px 10px"><h3 style="margin-top:0">Results by taxon</h3>
   <p class="grey" style="margin:0 0 4px">Top Organisms <span id="tree" class="a">[Tree]</span></p>
   <table style="width:100%"><tr><td>Homo sapiens</td><td>12</td></tr><tr><td>Mus musculus</td><td>8</td></tr><tr><td>Bos taurus</td><td>5</td></tr><tr><td>Pan troglodytes</td><td>4</td></tr><tr><td>Equus caballus</td><td>4</td></tr><tr><td>All other taxa</td><td>354</td></tr></table>
   <p style="margin:6px 0 0"><span id="more" class="a">More...</span></p></div></div>`,
  doel: [["#tree", 4, { pos: "r" }]]
};

S["11-1-stap-5"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/?term=AmelX%5Bsym%5D+AND+alive%5Bprop%5D", site: "NCBI Gene (zoekresultaten met filter)", breed: 900,
  html: NCBI_KOP({ db: "Gene", term: '<span id="term">AmelX[sym] AND alive[prop]</span>' }) + `<h1>Gene</h1><p class="grey">Search results · Items: 1 to 20 of <b style="color:#222">343</b></p>
   <table style="width:100%"><tr><th>Name/Gene ID</th><th>Description</th><th>Location</th></tr>
   <tr><td><span class="a k">AMELX</span><br>ID: 265</td><td>amelogenin X-linked [<i>Homo sapiens</i> (human)]</td><td>Chr X</td></tr>
   <tr><td><span class="a k">Amelx</span><br>ID: 11704</td><td>amelogenin, X-linked [<i>Mus musculus</i>]</td><td>Chr X</td></tr>
   <tr><td><span class="a k">Amelx</span><br>ID: 29160</td><td>amelogenin, X-linked [<i>Rattus norvegicus</i>]</td><td>Chr X</td></tr></table>
   <p class="grey" style="margin-top:8px">[sym] = alleen het gensymbool · alive[prop] = alleen actuele records. 343 records verdeeld over 341 soorten (E-utilities, ${DATUM}).</p>`,
  doel: [["#term", 5]]
};

const GENE_KOP = `<h1>AMELX amelogenin X-linked [ <i>Homo sapiens</i> (human) ]</h1><p class="grey" style="margin:0 0 10px">Gene ID: 265</p>`;
S["11-2-stap-1"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/265", site: "NCBI Gene, AMELX", breed: 980,
  html: GENE_KOP + `<h2>Summary</h2><table><tr><th>Official Symbol</th><td>AMELX provided by HGNC</td></tr><tr><th>Official Full Name</th><td>amelogenin X-linked provided by HGNC</td></tr>
  <tr><th>Primary source</th><td>HGNC:HGNC:461</td></tr><tr><th>Gene type</th><td>protein coding</td></tr><tr><th>Also known as</th><td>AI1E; AIH1; ALGN; AMG; AMGL; AMGX</td></tr></table>
  <h2>Genomic context</h2><p><b>Location:</b> <span id="loc" class="hl">Xp22.2</span> &nbsp;&nbsp; <b>Exon count:</b> <span id="exon">8</span></p>
  <table><tr><th>Annotation release</th><th>Status</th><th>Assembly</th><th>Chr</th><th>Location</th></tr>
  <tr><td>RS_2026_11</td><td>current</td><td>GRCh38.p14 (GCF_000001405.40)</td><td>X</td><td id="pos">NC_000023.11 (11293413..11309588)</td></tr>
  <tr><td>RS_2026_11</td><td>current</td><td>T2T-CHM13v2.0 (GCF_009914755.1)</td><td>X</td><td>NC_060947.1 (10875912..10892087)</td></tr></table>`,
  doel: [["#loc", 1, { pos: "r" }], ["#pos", 2, { pos: "rb" }]]
};

const tr = (y, exons, naam) => `<div style="position:relative;height:26px;margin:2px 0"><div style="position:absolute;left:0;right:150px;top:11px;border-top:2px solid #6c7a89"></div>${exons.map(([a, b]) => `<div style="position:absolute;left:${a}%;width:${b}%;top:5px;height:14px;background:#7a3fa0"></div>`).join("")}<span class="a" style="position:absolute;right:0;top:3px">${naam}</span></div>`;
S["11-2-stap-2"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/265#genomic-regions-transcripts-products", site: "NCBI Gene, AMELX (Genomic regions, transcripts, and products)", breed: 980,
  html: `<h2>Genomic regions, transcripts, and products</h2><p class="grey">Go to reference sequence details &nbsp;·&nbsp; Genomic Sequence: NC_000023.11 Chromosome X Reference GRCh38.p14 Primary Assembly</p>
  <div style="border:1px solid #d3d9df;padding:10px 12px;position:relative;width:800px"><div class="grey" style="font-size:12px;margin-bottom:6px">11,293 K &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 11,297 K &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 11,301 K &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 11,305 K &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 11,309 K</div>
   <div style="color:#14653a;font-weight:700;margin-bottom:2px">AMELX →</div>
   ${tr(0, [[2, 1], [11, 1], [22, 1], [31, 1], [33, 4], [45, 1.5]], '<span id="nm">NM_001142.2</span>')}
   ${tr(0, [[2, 1], [11, 1], [17, 1], [22, 1], [31, 1], [33, 4], [45, 1.5]], "NM_182680.1")}
   ${tr(0, [[2, 1], [11, 1], [31, 1], [33, 4], [45, 1.5]], "NM_182681.1")}
   <div style="position:absolute;left:470px;top:66px;width:300px;background:#fff;border:1px solid #6c7a89;box-shadow:0 3px 10px rgba(0,0,0,.25);padding:8px 10px;font-size:13px">
    <b>NM_001142.2</b>: amelogenin X-linked, transcript variant 1<br><span class="grey">Links &amp; Tools:</span> <span id="gb" class="a k">GenBank</span> · <span class="a">FASTA</span> · <span class="a">Graphics</span></div></div>
  <p class="grey">Paarse blokken = exonen, lijn = intron. Ga met de muis op de transcriptnaam staan; dan verschijnt het venstertje.</p>`,
  doel: [["#gb", 2]]
};

S["11-2-stap-3"] = {
  url: "https://www.ncbi.nlm.nih.gov/nuccore/NM_001142.2", site: "NCBI Nucleotide, GenBank-weergave van NM_001142.2", breed: 900,
  html: `<h1>Homo sapiens amelogenin X-linked (AMELX), transcript variant 1, mRNA</h1><p class="grey">NCBI Reference Sequence: NM_001142.2 &nbsp;·&nbsp; GenBank &nbsp;·&nbsp; FASTA &nbsp;·&nbsp; Graphics</p>
<pre style="line-height:1.95">LOCUS       NM_001142                793 bp    mRNA    linear   PRI
FEATURES             Location/Qualifiers
     source          1..793
     gene            1..793
                     /gene="AMELX"
<span id="e1" class="hl">     exon            1..56</span>
<span class="hl">     exon            57..122</span>
<span id="cds" style="background:#dbeafe">     CDS             69..644</span>
                     /product="amelogenin, X isoform isoform 1 precursor"
                     /protein_id="NP_001133.1"
                     /db_xref="CCDS:CCDS14144.1"
     sig_peptide     69..116
<span id="e3" class="hl">     exon            123..170</span>
<span class="hl">     exon            171..212</span>
<span class="hl">     exon            213..638</span>
<span class="hl">     exon            639..793</span></pre>
<p class="grey" style="margin-top:8px">Ingekort: alleen de regels die je nodig hebt. Geel = exon, blauw = CDS (coderend deel). Bron: GenBank-record NM_001142.2, ${DATUM}.</p>`,
  doel: [["#e3", 3, { pijl: false, pos: "r" }], ["#cds", 4, { pijl: false, pos: "r" }]]
};

S["11-2-stap-4"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/265#reference-sequences", site: "NCBI Gene, AMELX (NCBI Reference Sequences)", breed: 960,
  html: `<h2>NCBI Reference Sequences (RefSeq)</h2><h3>RefSeqs maintained independently of Annotated Genomes</h3>
  <p style="margin:2px 0"><b>Genomic</b></p><ol style="margin:0 0 8px"><li><b>NG_012040.2</b> RefSeqGene<br>Range <span id="range" class="hl">5002..12350</span><br>
  <span class="a">Download</span> · <span class="a">GenBank</span>, <span id="fasta" class="a k">FASTA</span>, <span class="a">Sequence Viewer (Graphics)</span></li></ol>
  <p style="margin:2px 0"><b>mRNA and Protein(s)</b></p><ol style="margin:0"><li>NM_001142.2 → NP_001133.1 amelogenin, X isoform isoform 1 precursor</li><li>NM_182680.1 → NP_872621.1 amelogenin, X isoform isoform 3</li><li>NM_182681.1 → NP_872622.1 amelogenin, X isoform isoform 2</li></ol>
  <p class="grey">De link FASTA naast Range opent alleen het genbereik (7.349 bp), niet het hele NG-record (23.176 bp).</p>`,
  doel: [["#fasta", 1, { pos: "r" }]]
};

S["11-2-stap-5"] = {
  url: "https://www.ncbi.nlm.nih.gov/nuccore/NG_012040.2?report=fasta&from=5002&to=12350", site: "NCBI Nucleotide, FASTA-weergave met het menu Send to", breed: 960,
  html: `<div style="display:flex;justify-content:space-between;align-items:flex-start"><div><h1>Homo sapiens amelogenin X-linked (AMELX), RefSeqGene on chromosome X</h1><p class="grey">NCBI Reference Sequence: NG_012040.2 · FASTA</p></div>
  <span id="send" class="btn grijs sel">Send to:</span></div>
  <div style="display:flex;gap:16px"><pre style="flex:1"><span id="kop" class="hl">&gt;NG_012040.2:5002-12350 Homo sapiens amelogenin X-linked (AMELX),</span>
RefSeqGene on chromosome X
AAAGGATCAAGCATCCCTGAGTTTCAAACAGAAACTTGCACTGAATACATTCAAAGGTAT
...</pre>
  <div style="width:270px;border:1px solid #6c7a89;padding:10px;box-shadow:0 3px 10px rgba(0,0,0,.2)"><p class="k" style="margin:0 0 6px">Choose Destination</p>
   <div class="radio aan" id="file">File</div><div class="radio">Clipboard</div><div class="radio">Collections</div><div class="radio">Analysis Tool</div><hr>
   <p style="margin:4px 0">Download 1 item.</p><p style="margin:4px 0">Format <span class="inp sel" id="fmt" style="min-width:90px">FASTA</span></p><p style="margin:8px 0 0"><span id="create" class="btn">Create File</span></p></div></div>
  <p class="grey">Controleer de kopregel: ":5002-12350" betekent dat je het genbereik hebt. Sla op als AMELX.fasta.</p>`,
  doel: [["#send", 1], ["#create", 2]]
};

S["11-3-stap-1"] = {
  url: "https://www.ncbi.nlm.nih.gov/gene/265#reference-sequences", site: "NCBI Gene, AMELX (mRNA and Protein(s))", breed: 980,
  html: `<h3>mRNA and Protein(s)</h3>
  <ol style="margin:0;padding-left:22px"><li style="margin-bottom:10px"><b>NM_001142.2</b> → NP_001133.1 amelogenin, X isoform isoform 1 precursor<br>
   <span class="grey">Description:</span> Transcript Variant: This variant (1) lacks an in-frame exon in the coding region, compared to variant 3. Isoform 1 is shorter than isoform 3 and is the most abundant isoform of this protein.<br>
   <span class="grey">Consensus CDS:</span> <span id="c1" class="a k">CCDS14144.1</span></li>
  <li style="margin-bottom:10px"><b>NM_182680.1</b> → NP_872621.1 amelogenin, X isoform isoform 3<br><span class="grey">Description:</span> Transcript Variant: This variant (3) encodes the longest isoform (3).<br>
   <span class="grey">Consensus CDS:</span> <span class="a k">CCDS14145.1</span></li>
  <li><b>NM_182681.1</b> → NP_872622.1 amelogenin, X isoform isoform 2<br><span class="grey">Description:</span> Transcript Variant: This variant (2) lacks two in-frame exons in the coding region, compared to variant 3. Isoform 2 is shorter than isoform 3.<br>
   <span class="grey">Consensus CDS:</span> <span class="a k">CCDS14146.1</span></li></ol>`,
  doel: [["#c1", 1, { pos: "r" }]]
};

// ======================= Les 11 en 12: BLAST =======================
const BLAST_KOP = `<div style="display:flex;align-items:center;gap:14px;border-bottom:3px solid #20558a;margin:-14px -18px 12px;padding:10px 18px;background:#f4f7fa"><b style="font-size:18px;color:#20558a">BLAST<sup>®</sup></b><span class="grey">Home · Recent Results · Saved Strategies · Help</span></div>`;
const tegel = (id, titel, sub) => `<div ${id ? `id="${id}"` : ""} style="border:1px solid #b9c6d3;border-radius:6px;padding:12px;width:190px;background:#fff"><b style="font-size:15px;color:#0b5aa8">${titel}</b><br><span class="grey">${sub}</span></div>`;
S["11-4-stap-1"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi", site: "NCBI BLAST (startpagina)", breed: 900,
  html: BLAST_KOP + `<h1>Basic Local Alignment Search Tool</h1><h3>Web BLAST</h3><div style="display:flex;gap:12px;flex-wrap:wrap">
  ${tegel("nblast", "Nucleotide BLAST", "nucleotide ▸ nucleotide")}${tegel("", "blastx", "translated nucleotide ▸ protein")}${tegel("", "tblastn", "protein ▸ translated nucleotide")}${tegel("pblast", "Protein BLAST", "protein ▸ protein")}</div>`,
  doel: [["#nblast", 1]]
};
S["12-6-stap-1"] = { ...S["11-4-stap-1"], doel: [["#pblast", 1]] };

const tabs = actief => `<div style="display:flex;gap:2px;margin-bottom:10px">${["blastn", "blastp", "blastx", "tblastn", "tblastx"].map(t => `<span style="padding:5px 12px;border:1px solid #b9c6d3;border-bottom:0;border-radius:4px 4px 0 0;${t === actief ? "background:#20558a;color:#fff;font-weight:700" : "background:#eef1f4"}">${t}</span>`).join("")}</div>`;
const blastnForm = ({ subject = false } = {}) => BLAST_KOP + tabs("blastn") + `<h1 style="font-size:18px">Standard Nucleotide BLAST</h1>
  <fieldset style="border:1px solid #c5ccd3;border-radius:4px"><legend class="k">Enter Query Sequence</legend>
  <p style="margin:2px 0">Enter accession number(s), gi(s), or FASTA sequence(s) <span class="a">Clear</span></p><div class="inp" style="width:520px;height:46px;color:#666">${subject ? "" : ""}</div>
  <p style="margin:6px 0">Or, upload file <span id="qfile" class="btn grijs">Choose File</span> <span class="mono">${subject ? "AMELX.fasta" : "No file chosen"}</span></p>
  <p style="margin:6px 0"><span id="twee" class="check ${subject ? "aan" : ""}">Align two or more sequences</span></p></fieldset>
  ${subject ? `<fieldset style="border:1px solid #c5ccd3;border-radius:4px;margin-top:8px"><legend class="k">Enter Subject Sequence</legend><p style="margin:2px 0">Enter accession number(s), gi(s), or FASTA sequence(s)</p><div class="inp" style="width:520px;height:36px"></div>
  <p style="margin:6px 0">Or, upload file <span id="sfile" class="btn grijs">Choose File</span> <span class="mono">AMELY.fasta</span></p></fieldset>` : `<fieldset style="border:1px solid #c5ccd3;border-radius:4px;margin-top:8px"><legend class="k">Choose Search Set</legend><p class="grey" style="margin:2px 0">Database: Standard databases (nr etc.) · Nucleotide collection (nr/nt)</p></fieldset>`}`;
S["11-4-stap-2"] = { url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastn", site: "NCBI BLAST, Standard Nucleotide BLAST", breed: 900, html: blastnForm(), doel: [["#twee", 2]] };
S["11-4-stap-3"] = { url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastn", site: "NCBI BLAST, Align two or more sequences", breed: 900, html: blastnForm({ subject: true }), doel: [["#qfile", 3, { pos: "l" }], ["#sfile", 4, { pos: "l" }]] };
S["11-4-stap-4"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastn", site: "NCBI BLAST, Program Selection", breed: 900,
  html: BLAST_KOP + `<fieldset style="border:1px solid #c5ccd3;border-radius:4px"><legend class="k">Program Selection</legend><p style="margin:2px 0">Optimize for</p>
  <div class="radio" style="margin:6px 0">Highly similar sequences (megablast)</div><div class="radio" style="margin:6px 0">More dissimilar sequences (discontiguous megablast)</div><div id="prog" class="radio aan" style="display:inline-block;margin:10px 0 6px"><b>Somewhat similar sequences (blastn)</b></div>
  <p class="grey" style="margin:4px 0 0">Choose a BLAST algorithm</p></fieldset>
  <div style="display:flex;align-items:center;gap:12px;margin:12px 0 0 30px"><span id="go" class="btn" style="font-size:16px;padding:7px 22px">BLAST</span><span class="grey">Align sequences using Blastn (Optimize for somewhat similar sequences)</span></div>
  <p style="margin-top:12px" class="grey">▸ Algorithm parameters</p>`,
  doel: [["#prog", 5, { pos: "r" }], ["#go", 6, { pos: "lb" }]]
};

// Graphic Summary: HSP's van AMELX (query, 7.349 bp) tegen AMELY, lokaal berekend met blastn 2.12 (task blastn).
const HSP = [[3952, 6647, 42111, 44797, 3534], [1729, 3759, 40076, 42103, 2449], [6637, 7349, 45120, 45835, 867], [446, 1571, 38189, 39337, 434], [3, 258, 37728, 37983, 162], [1597, 1744, 39597, 39742, 157], [4979, 5024, 43179, 43134, 34.6], [5452, 5477, 39850, 39875, 30.1]];
const kleurScore = s => s >= 200 ? "#e8312f" : s >= 80 ? "#c45ac4" : s >= 50 ? "#4bad3f" : s >= 40 ? "#3e62d6" : "#111";
S["11-4-stap-5"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=…", site: "NCBI BLAST, resultaat: Graphic Summary", breed: 900,
  html: BLAST_KOP + `<div style="display:flex;gap:2px;margin-bottom:10px">${["Descriptions", "Graphic Summary", "Alignments", "Dot Plot"].map(t => `<span ${t === "Graphic Summary" ? 'id="tgs"' : t === "Dot Plot" ? 'id="tdp"' : ""} style="padding:5px 12px;border:1px solid #b9c6d3;border-radius:4px 4px 0 0;${t === "Graphic Summary" ? "background:#20558a;color:#fff;font-weight:700" : "background:#eef1f4"}">${t}</span>`).join("")}</div>
  <p style="margin:2px 0"><b>Distribution of the top 8 Blast Hits on 1 subject sequence</b></p>
  <div style="display:flex;gap:0;margin:6px 0 2px;width:720px">${[["<40", "#111"], ["40-50", "#3e62d6"], ["50-80", "#4bad3f"], ["80-200", "#c45ac4"], [">=200", "#e8312f"]].map(([t, c]) => `<div style="flex:1;background:${c};color:#fff;text-align:center;font-size:12px;padding:2px">${t}</div>`).join("")}</div>
  <p class="grey" style="margin:0 0 4px;font-size:12px">Color key for alignment scores (bits)</p>
  <div style="position:relative;width:720px;height:${30 + HSP.length * 12}px;border-top:2px solid #20558a">
   <div style="position:absolute;left:0;top:2px;font-size:11px" class="grey">1</div><div style="position:absolute;right:0;top:2px;font-size:11px" class="grey">7349</div><div style="position:absolute;left:0;right:0;top:18px;height:6px;background:#ccd6e0" title="Query"></div>
   ${HSP.map(([a, b, , , s], i) => `<div ${i === 1 ? 'id="hsp2"' : ""} style="position:absolute;left:${(a / 7349) * 100}%;width:${((b - a) / 7349) * 100}%;top:${30 + i * 12}px;height:8px;background:${kleurScore(s)}"></div>`).join("")}
  </div><p class="grey">Query: AMELX (NG_012040.2:5002-12350). Elke balk is een gebied dat op AMELY lijkt; rood = hoge score. Opening tussen balken = weinig overeenkomst.</p>`,
  doel: [["#hsp2", 7]]
};

// Dot plot: zelfde HSP's, AMELX op x, AMELY op y.
const dot = () => {
  const W = 420, H = 420, x = v => 50 + (v / 7349) * W, y = v => 20 + H - ((v - 36000) / (46000 - 36000)) * H;
  return `<svg width="${W + 80}" height="${H + 70}" style="background:#fff"><rect x="50" y="20" width="${W}" height="${H}" fill="none" stroke="#888"/>
  ${HSP.filter(h => h[3] >= 36000 && h[2] >= 36000).map(([a, b, c, d, s], i) => `<line ${i === 1 ? 'id="dl"' : ""} x1="${x(a)}" y1="${y(c)}" x2="${x(b)}" y2="${y(d)}" stroke="${kleurScore(s)}" stroke-width="3"/>`).join("")}
  <text x="${50 + W / 2}" y="${H + 55}" text-anchor="middle" font-size="13">AMELX (query), 1 – 7.349</text>
  <text x="14" y="${20 + H / 2}" font-size="13" transform="rotate(-90 14 ${20 + H / 2})" text-anchor="middle">AMELY (subject), 36.000 – 46.000</text>
  ${[0, 2000, 4000, 6000].map(v => `<text x="${x(v)}" y="${H + 36}" font-size="11" text-anchor="middle" fill="#555">${v}</text>`).join("")}</svg>`;
};
S["11-4-stap-6"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=…", site: "NCBI BLAST, resultaat: Dot Plot", breed: 900,
  html: BLAST_KOP + `<div style="display:flex;gap:24px"><div>${dot()}</div><div style="flex:1"><h3>Zo lees je de dot plot</h3>
  <p>Een <b>schuine lijn van linksonder naar rechtsboven</b> = AMELX en AMELY lijken daar op elkaar, in dezelfde richting.</p>
  <p>Een <b>verspringing</b> tussen twee lijnstukken = een insertie of deletie (één sequentie heeft daar extra basen).</p>
  <p>Een <b>lijn die daalt</b> = het stuk ligt omgekeerd (andere streng).</p><p class="grey">Ingezoomd op AMELY 36.000–46.000; daar ligt het deel dat op AMELX lijkt.</p></div></div>`,
  doel: [["#dl", 8]]
};

S["11-4-stap-7"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=…", site: "NCBI BLAST, resultaat: Alignments", breed: 900,
  html: BLAST_KOP + `<pre style="line-height:1.9">NG_008011.2:5000-50834 AMELY
 Score = 2449 bits (2715),  Expect = 0.0
 Identities = 1781/2051 (87%), Gaps = 43/2051 (2%)
 Strand=Plus/Plus

Query  3460   TGCCCTGGGCTCTGTAAAGAATAGTGTGTTGATTCTTTATCCCAGAT<span id="gat" class="gap">------</span>GTTTCTC  3513
              | |||||||||||||||||||||||| || ||||||| |||||| ||      |||||||
Sbjct  41793  TCCCCTGGGCTCTGTAAAGAATAGTGGGTGGATTCTTCATCCCAAAT<span class="ok">AAAGTG</span>GTTTCTC  41852

Query  3514   AAGTGGTCCTGATTTTACAGTTCCTACCACCAGCTTCCCAGTTTAAGCTCTGATGGTTGG  3573
              |||||||||  |||||||||||||||||| ||||||||||||||||||||||||||||||
Sbjct  41853  AAGTGGTCCCAATTTTACAGTTCCTACCATCAGCTTCCCAGTTTAAGCTCTGATGGTTGG  41912</pre>
<p class="grey" style="margin-top:8px">Echte uitvoer van blastn 2.12 (lokaal, zelfde algoritme als "Somewhat similar sequences"), ${DATUM}. Streepjes in Query = AMELX mist die basen; AMELY heeft daar AAAGTG extra.</p>`,
  doel: [["#gat", 9, { pijl: false, pos: "rb" }]]
};

S["11-5-stap-1"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=…", site: "NCBI BLAST, primer tegen AMELX", breed: 900,
  html: BLAST_KOP + `<h3>Forward primer (subject) tegen AMELX.fasta (query)</h3><pre style="line-height:1.9;padding-left:40px"> Score = 35.6 bits (38),  Expect = 2e-06
 Identities = 22/26 (85%), Gaps = 0/26 (0%)
 Strand=<span id="pp">Plus/Plus</span>

Query  <span id="f1" class="hl">3253</span>  GTCTCCTTTAATGTGAACAATTGCAT  <span id="f2" class="hl">3278</span>
             |||||   |||||| |||||||||||
Sbjct  1     GTCTCTYYTAATGTKAACAATTGCAT  26</pre>
<h3 style="margin-top:14px">Reverse primer tegen AMELX.fasta</h3><pre style="line-height:1.9;padding-left:40px"> Score = 41.0 bits (44),  Expect = 4e-08
 Identities = 22/22 (100%), Gaps = 0/22 (0%)
 Strand=<span id="pm">Plus/Minus</span>

Query  <span class="hl">3552</span>  CAGTTTAAGCTCTGATGGTTGG  <span id="r2" class="hl">3573</span>
             ||||||||||||||||||||||
Sbjct  22    CAGTTTAAGCTCTGATGGTTGG  1</pre>
<p class="grey" style="margin-top:8px">Echte uitvoer van blastn 2.12 (task blastn), ${DATUM}. Geel = de posities die je noteert.</p>`,
  doel: [["#f1", 1, { pijl: false, pos: "l" }], ["#pm", 2, { pijl: false, pos: "r" }]]
};

S["11-5-figuur"] = {
  figuur: true, breed: 900,
  html: `<svg width="900" height="250" font-family="Arial" font-size="14">
  <text x="20" y="24" font-weight="700" font-size="16">PCR-product op AMELX: van het begin van de forward tot het eind van de reverse primer</text>
  <line x1="40" y1="120" x2="860" y2="120" stroke="#555" stroke-width="3"/><text x="40" y="146" fill="#555">AMELX (genbereik, positie 1 – 7.349)</text>
  <rect x="200" y="104" width="70" height="14" fill="#1f5a94"/><text x="200" y="96" fill="#1f5a94" font-weight="700">forward →</text><text x="196" y="170" fill="#1f5a94">3253</text>
  <rect x="610" y="122" width="60" height="14" fill="#6b3fa0"/><text x="606" y="96" fill="#6b3fa0" font-weight="700">← reverse</text><text x="640" y="170" fill="#6b3fa0">3573</text>
  <line x1="200" y1="196" x2="670" y2="196" stroke="#14653a" stroke-width="2"/><line x1="200" y1="188" x2="200" y2="204" stroke="#14653a" stroke-width="2"/><line x1="670" y1="188" x2="670" y2="204" stroke="#14653a" stroke-width="2"/>
  <text x="435" y="226" text-anchor="middle" fill="#14653a" font-weight="700" font-size="17">3573 − 3253 + 1 = 321 bp</text>
  <text x="700" y="60" fill="#333">+1: beide eindposities</text><text x="700" y="78" fill="#333">horen bij het product</text></svg>`
};

// ======================= Les 12: BLASTp =======================
S["12-6-stap-2"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastp", site: "NCBI BLAST, Standard Protein BLAST", breed: 900,
  html: BLAST_KOP + tabs("blastp") + `<h1 style="font-size:18px">Standard Protein BLAST</h1>
  <fieldset style="border:1px solid #c5ccd3;border-radius:4px"><legend class="k">Enter Query Sequence</legend><p style="margin:2px 0">Enter accession number(s), gi(s), or FASTA sequence(s)</p>
  <div id="q" class="inp mono" style="width:420px;height:40px;margin:6px 0 10px">NP_000509.1</div></fieldset>
  <fieldset style="border:1px solid #c5ccd3;border-radius:4px;margin-top:8px"><legend class="k">Choose Search Set</legend>
  <p style="margin:14px 0 22px">Database <span id="db" class="inp sel" style="min-width:300px">Reference Select proteins (refseq_select)</span></p>
  <p style="margin:4px 0 12px">Organism <span class="grey">Optional</span> <span id="org" class="inp" style="min-width:260px">Homo sapiens (taxid:9606)</span> <span class="check">exclude</span></p></fieldset>
  <p class="grey" style="margin:8px 0 0">Andere keuze in de lijst: UniProtKB/Swiss-Prot (swissprot). Laat Organism leeg om orthologen in andere soorten te vinden.</p>`,
  doel: [["#q", 2, { pos: "r" }], ["#db", 3, { pos: "r" }], ["#org", 4, { pos: "r" }]]
};
S["12-6-stap-3"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?PROGRAM=blastp", site: "NCBI BLAST, Algorithm parameters", breed: 900,
  html: BLAST_KOP + `<p class="k" style="margin:0 0 6px">▾ Algorithm parameters</p><table><tr><th colspan="2">General Parameters</th></tr><tr><td>Max target sequences</td><td><span class="inp sel" style="min-width:70px">100</span></td></tr><tr><td>Expect threshold</td><td><span class="inp" style="min-width:70px">0.05</span></td></tr><tr><td>Word size</td><td><span class="inp sel" style="min-width:70px">5</span></td></tr>
  <tr><th colspan="2">Scoring Parameters</th></tr><tr><td>Matrix</td><td><span id="mat" class="inp sel" style="min-width:110px">BLOSUM62</span></td></tr><tr><td>Gap Costs</td><td><span class="inp sel" style="min-width:170px">Existence: 11 Extension: 1</span></td></tr><tr><td>Compositional adjustments</td><td><span class="inp sel" style="min-width:260px">Conditional compositional score matrix adjustment</span></td></tr></table>
  <div style="margin-top:12px"><span id="go" class="btn" style="font-size:16px;padding:7px 22px">BLAST</span></div>`,
  doel: [["#mat", 5], ["#go", 6]]
};
S["12-6-stap-4"] = {
  url: "https://blast.ncbi.nlm.nih.gov/Blast.cgi?CMD=Get&RID=…", site: "NCBI BLAST, resultaat blastp: Alignments", breed: 900,
  html: BLAST_KOP + `<pre style="line-height:1.8">hemoglobin subunit alpha [Homo sapiens]   (HBA1, NP_000549.1)
 Score = 114 bits (286),  Method: Compositional matrix adjust.
 <span id="ip" class="hl">Identities = 63/145 (43%), Positives = 88/145 (61%), Gaps = 8/145 (6%)</span>

Query  4    LTPEEKSAVTALWGKV--NVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKV  61
            L+P +K+ V A WGKV  +  E G EAL R+ + +P T+ +F  F DLS      G+ +V
Sbjct  3    LSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHF-DLS-----HGSAQV  56

Query  62   KAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGK  121
            K HGKKV  A ++ +AH+D++    + LS+LH  KL VDP NF+LL + L+  LA H   
Sbjct  57   KGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPA  116</pre>
<p class="grey" style="margin-top:8px">Echte uitvoer van blastp 2.12 (HBB tegen HBA1, twee sequenties), ${DATUM}. Middelste regel: letter = identiek, + = chemisch vergelijkbaar (positive), spatie = verschillend. De E-value hangt af van de database en staat daarom niet in deze schets.</p>`,
  doel: [["#ip", 7, { pijl: false, pos: "rb" }]]
};

S["12-7-figuur"] = {
  figuur: true, breed: 900,
  html: `<svg width="900" height="300" font-family="Arial" font-size="14">
  <text x="20" y="26" font-weight="700" font-size="16" fill="#1f5a94">Globaal (Needleman-Wunsch, EMBOSS Needle)</text>
  <text x="20" y="46" fill="#333">hele lengte tegen hele lengte; gaps aan de uiteinden tellen mee</text>
  <rect x="40" y="62" width="760" height="18" fill="#a3c3e6"/><text x="810" y="76">HBB, 147 aa</text>
  <rect x="40" y="88" width="760" height="18" fill="#a3c3e6"/><text x="810" y="102">HBD, 147 aa</text>
  ${Array.from({ length: 38 }, (_, i) => `<line x1="${50 + i * 20}" y1="80" x2="${50 + i * 20}" y2="88" stroke="#1f5a94"/>`).join("")}
  <text x="20" y="160" font-weight="700" font-size="16" fill="#14653a">Lokaal (Smith-Waterman, BLAST, EMBOSS Water)</text>
  <text x="20" y="180" fill="#333">alleen het best passende stuk; de rest wordt genegeerd</text>
  <rect x="40" y="196" width="760" height="18" fill="#ccc"/><text x="810" y="210">gen, 7.349 bp</text>
  <rect x="330" y="196" width="60" height="18" fill="#7cc79a"/><rect x="330" y="232" width="60" height="18" fill="#7cc79a"/><text x="400" y="246">primer, 26 nt</text>
  ${Array.from({ length: 6 }, (_, i) => `<line x1="${335 + i * 10}" y1="214" x2="${335 + i * 10}" y2="232" stroke="#14653a"/>`).join("")}
  <text x="20" y="285" fill="#555">Vuistregel: even lang en over de hele lengte verwant → globaal. Kort stuk in een lang geheel, of één gedeeld domein → lokaal.</text></svg>`
};

// ======================= Les 12: Clustal Omega =======================
const EBI_KOP = titel => `<div style="background:#0a5f6e;color:#fff;margin:-14px -18px 0;padding:8px 18px;font-size:13px">EMBL-EBI · Services · Research · Training · About us</div>
 <div style="background:#e6f2f4;margin:0 -18px 12px;padding:10px 18px"><b style="font-size:18px;color:#0a5f6e">${titel}</b><div class="grey" style="font-size:12px">Job Dispatcher · Multiple Sequence Alignment</div></div>`;
const GLOB_FASTA = `>HBB_mens
MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAF…
>HBD_mens
MVHLTPEEKTAVNALWGKVNVDAVGGEALGRLLVVYPWTQRFFESFGDLSSPDAVMGNPKVKAHGKKVLGAF…
>HBA1_mens
MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVA…`;
S["12-8-stap-1"] = {
  url: "https://www.ebi.ac.uk/jdispatcher/msa/clustalo", site: "EMBL-EBI Job Dispatcher, Clustal Omega", breed: 900,
  html: EBI_KOP("Clustal Omega") + `<h3>Input form</h3><p class="k" style="margin:6px 0 2px">Sequences</p>
  <p style="margin:2px 0 22px">Sequence type <span id="type" class="inp sel" style="min-width:110px">PROTEIN</span></p>
  <pre id="in" class="inp" style="display:block;width:600px;height:118px;overflow:hidden;font-size:12px">${GLOB_FASTA}</pre><p style="margin:4px 0" class="grey">Or upload a file: <span class="btn grijs">Choose file</span></p>
  <p class="k" style="margin:12px 0 2px">Parameters</p><p style="margin:2px 0">Output format <span class="inp sel" style="min-width:240px">ClustalW with character counts</span></p>
  <p class="k" style="margin:12px 0 2px">Submit</p><p style="margin:2px 0"><span class="check">Be notified by email</span> &nbsp; <span id="sub" class="btn">Submit</span></p>`,
  doel: [["#type", 1, { pos: "r" }], ["#in", 2, { pos: "r" }], ["#sub", 3, { pos: "r" }]]
};
const ALN = `HBB_mens         MVHLTPEEKSAVTALWGKVNV--DEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGN
HBD_mens         MVHLTPEEKTAVNALWGKVNV--DAVGGEALGRLLVVYPWTQRFFESFGDLSSPDAVMGN
HBE1_mens        MVHFTAEEKAAVTSLWSKMNV--EEAGGEALGRLLVVYPWTQRFFDSFGNLSSPSAILGN
HBG1_mens        MGHFTEEDKATITSLWGKVNV--EDAGGETLGRLLVVYPWTQRFFDSFGNLSSASAIMGN
HBG2_mens        MGHFTEEDKATITSLWGKVNV--EDAGGETLGRLLVVYPWTQRFFDSFGNLSSASAIMGN
HBA1_mens        -MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDL------SHGS
MB_mens          -MGLSDGEWQLVLNVWGKVEADIPGHGQEVLIRLFKGHPETLEKFDKFKHLKSEDEMKAS
Hbb-bt_muis      MVHLTDAEKAAVSGLWGKVNA--DEVGGEALGRLLVVYPWTQRYFDSFGDLSSASAIMGN
                    ::  :   :   *.*: .     * *.* *::  .* *   *  *          ..`;
S["12-8-stap-2"] = {
  url: "https://www.ebi.ac.uk/jdispatcher/msa/clustalo?jobId=…", site: "EMBL-EBI Job Dispatcher, Clustal Omega: resultaat", breed: 900,
  html: EBI_KOP("Clustal Omega · Results") + `<div style="display:flex;gap:2px;margin-bottom:8px">${["Alignments", "Result Summary", "Guide Tree", "Phylogenetic Tree", "Results Viewers", "Submission Details"].map((t, i) => `<span ${t === "Phylogenetic Tree" ? 'id="ptree"' : ""} style="padding:5px 10px;border:1px solid #9cc;border-radius:4px 4px 0 0;${i === 0 ? "background:#0a5f6e;color:#fff;font-weight:700" : "background:#eef6f7"}">${t}</span>`).join("")}</div>
  <p style="margin:2px 0"><span id="dl" class="btn grijs">Download Alignment File</span> &nbsp; <span class="grey">CLUSTAL O(1.2.4) multiple sequence alignment</span></p>
  <pre style="margin-top:8px">${ALN.replace("HBA1_mens        -MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDL------SHGS", 'HBA1_mens        -MVLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDL<span id="hgap" class="gap">------</span>SHGS')}</pre>
  <p class="grey" style="margin-top:8px">Echte uitvoer van Clustal Omega 1.2.4 (lokaal), eiwitten van NCBI RefSeq, ${DATUM}. Onderste regel: * identiek in alle sequenties, : sterk vergelijkbaar, . zwak vergelijkbaar.</p>`,
  doel: [["#dl", 4, { pos: "r" }], ["#hgap", 5, { pijl: false, pos: "rb" }]]
};
S["13-6-alt"] = { ...S["12-8-stap-2"], site: "EMBL-EBI Job Dispatcher, Clustal Omega: tabblad Phylogenetic Tree", doel: [["#ptree", 1]] };

// ======================= Les 13: bomen (eigen figuren) =======================
// Boom als geneste lijst: ["A", ["B", "C"]]. Knoop-objecten: { k: [...], id, bs, merk: "dup"|"spec" }.
function boom(t, { breed = 620, stap = 34, links = 30, boven = 20, kleur = {}, label = {}, tipX } = {}) {
  let rij = 0; const lijnen = [], teksten = [];
  const diepte = n => typeof n === "string" ? 0 : 1 + Math.max(...kids(n).map(diepte));
  const kids = n => Array.isArray(n) ? n : n.k;
  const D = diepte(t), dx = (tipX || breed - 200) / D;
  const teken = (n, d) => {
    if (typeof n === "string") { const y = boven + rij++ * stap; return { x: links + (tipX || breed - 200), y, naam: n }; }
    const ks = kids(n).map(k => teken(k, d + 1)), x = links + d * dx;
    const y = (ks[0].y + ks[ks.length - 1].y) / 2;
    lijnen.push(`<line x1="${x}" y1="${ks[0].y}" x2="${x}" y2="${ks[ks.length - 1].y}" stroke="#333" stroke-width="2"/>`);
    for (const k of ks) lijnen.push(`<line x1="${x}" y1="${k.y}" x2="${k.x}" y2="${k.y}" stroke="${k.kleur || "#333"}" stroke-width="2"/>`);
    if (n.bs) teksten.push(`<text x="${x - 6}" y="${y - 7}" font-size="13" text-anchor="end" fill="#1f5a94" font-weight="700">${n.bs}</text>`);
    if (n.merk) teksten.push(n.merk === "dup" ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#c0392b" stroke="#fff"/>` : `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" fill="#1f5a94" stroke="#fff"/>`);
    if (n.id) teksten.push(`<circle id="${n.id}" cx="${x}" cy="${y}" r="6" fill="#fff" stroke="#333" stroke-width="2"/>`);
    return { x, y };
  };
  const wortel = teken(t, 0);
  lijnen.push(`<line x1="${links - 18}" y1="${wortel.y}" x2="${links}" y2="${wortel.y}" stroke="#333" stroke-width="2"/>`);
  // tips
  rij = 0;
  const tips = []; const verzamel = n => typeof n === "string" ? tips.push(n) : kids(n).forEach(verzamel); verzamel(t);
  tips.forEach((n, i) => teksten.push(`<text x="${links + (tipX || breed - 200) + 8}" y="${boven + i * stap + 5}" font-size="14" ${kleur[n] ? `fill="${kleur[n]}" font-weight="700"` : ""}>${n}${label[n] ? ` <tspan fill="#555" font-weight="400">${label[n]}</tspan>` : ""}</text>`));
  return { svg: lijnen.join("") + teksten.join(""), hoogte: boven + tips.length * stap };
}
const GLOBINE = [[[["HBB (mens)", "HBD (mens)"], "Hbb (muis)"], ["HBE1 (mens)", ["HBG1 (mens)", "HBG2 (mens)"]]], "HBA1 (mens)"];
const svgBoom = (titel, b, extra = "", breed = 900) => `<svg width="${breed}" height="${b.hoogte + 85}" font-family="Arial"><text x="10" y="20" font-size="16" font-weight="700">${titel}</text><g transform="translate(20,40)">${b.svg}</g>${extra}</svg>`;

S["13-1-figuur"] = { figuur: true, breed: 900, html: (() => {
  const b = boom([[[{ k: ["HBB (mens)", "HBD (mens)"], id: "n1" }, "Hbb (muis)"], ["HBE1 (mens)", ["HBG1 (mens)", "HBG2 (mens)"]]], "HBA1 (mens)"], { breed: 620 });
  return svgBoom("Opdracht 13.1 – globinefamilie (cladogram: alleen de vertakking telt, taklengte niet)", b,
    `<text x="560" y="80" font-size="13" fill="#555">○ = laatste gemeenschappelijke</text><text x="560" y="96" font-size="13" fill="#555">voorouder van HBB en HBD</text><text x="20" y="${b.hoogte + 60}" font-size="13" fill="#555">Links = root (oudst), rechts = tips (nu). Boven/onder op papier zegt niets over verwantschap.</text>`);
})() };

S["13-2-figuur"] = { figuur: true, breed: 900, html: (() => {
  const kl = { "HBE1 (mens)": "#14653a", "HBG1 (mens)": "#14653a", "HBG2 (mens)": "#14653a" };
  const b = boom(GLOBINE, { breed: 620, kleur: kl });
  return svgBoom("Opdracht 13.2 – groen = monofyletisch (een volledige clade)", b,
    `<rect x="300" y="${60 + 3 * 34 - 18}" width="330" height="${3 * 34 + 2}" fill="none" stroke="#14653a" stroke-width="2" stroke-dasharray="5 4" rx="6"/><text x="645" y="${60 + 4 * 34 - 4}" font-size="13" fill="#14653a" font-weight="700">clade: voorouder +</text><text x="645" y="${60 + 4 * 34 + 12}" font-size="13" fill="#14653a" font-weight="700">álle nakomelingen</text>`);
})() };

S["13-3-figuur"] = { figuur: true, breed: 900, html: (() => {
  const b = boom([[[["HBB", "HBD"], ["HBG1", "HBG2"]], ["HBA1", "HBA2"]], "MB (outgroup)"], { breed: 560, kleur: { "MB (outgroup)": "#8a4b00" } });
  b.hoogte += 10;
  return svgBoom("Opdracht 13.3 – de outgroup splitst als eerste af en bepaalt waar de root ligt", b,
    `<text x="20" y="${b.hoogte + 52}" font-size="13" fill="#8a4b00">MB (myoglobine): homoloog, maar buiten de hemoglobines; 21–27% identiek met de groepsleden (Clustal Omega).</text><text x="20" y="${b.hoogte + 70}" font-size="13" fill="#555">Studiegroep: alfa- en bèta-globines. Root = punt waar de outgroup aftakt.</text>`);
})() };

S["13-4-figuur"] = { figuur: true, breed: 900, html: `<svg width="900" height="270" font-family="Arial" font-size="14">
  <text x="10" y="22" font-weight="700" font-size="16">Opdracht 13.4 – één bootstrapreplicaat: kolommen trekken mét teruglegging</text>
  <text x="10" y="56">Origineel:</text>${Array.from({ length: 12 }, (_, i) => `<rect x="${110 + i * 56}" y="38" width="48" height="28" fill="#e5effa" stroke="#1f5a94"/><text x="${134 + i * 56}" y="58" text-anchor="middle">${i + 1}</text>`).join("")}
  <text x="10" y="126">Trekking:</text>${[6, 7, 2, 1, 7, 11, 11, 9, 4, 12, 1, 9].map((v, i) => { const dub = [1, 7, 9, 11].includes(v); return `<rect x="${110 + i * 56}" y="108" width="48" height="28" fill="${dub ? "#fcefdc" : "#e5effa"}" stroke="${dub ? "#8a4b00" : "#1f5a94"}" stroke-width="${dub ? 2 : 1}"/><text x="${134 + i * 56}" y="128" text-anchor="middle" ${dub ? 'font-weight="700" fill="#8a4b00"' : ""}>${v}</text>`; }).join("")}
  <text x="10" y="186" fill="#8a4b00" font-weight="700">Dubbel: 1, 7, 9, 11</text><text x="300" y="186" fill="#555" font-weight="700">Ontbreekt: 3, 5, 8, 10</text>
  <text x="10" y="222">Van elk replicaat maak je een boom. Komt een clade in 840 van de 1.000 bomen terug, dan is de bootstrapwaarde 84.</text>
  <text x="10" y="248" fill="#555">Oranje rand = dubbel getrokken. Een bootstrapwaarde is géén kans dat de clade waar is.</text></svg>` };

S["13-5-figuur"] = { figuur: true, breed: 900, html: (() => {
  const t = { k: [{ k: [{ k: [{ k: ["HBB (mens)", "HBD (mens)"], merk: "dup" }, "Hbb (muis)"], merk: "spec" }, { k: ["HBE1 (mens)", { k: ["HBG1 (mens)", "HBG2 (mens)"], merk: "dup" }], merk: "dup" }], merk: "dup" }, "HBA1 (mens)"], merk: "dup" };
  const b = boom(t, { breed: 620 });
  return svgBoom("Opdracht 13.5 – genboom: soort knoop bepaalt ortholoog of paraloog", b,
    `<rect x="640" y="60" width="14" height="14" fill="#c0392b"/><text x="662" y="72" font-size="14">duplicatie → paralogen</text><rect x="640" y="86" width="14" height="14" fill="#1f5a94"/><text x="662" y="98" font-size="14">soortvorming → orthologen</text>
    <text x="20" y="${b.hoogte + 62}" font-size="13" fill="#555">Rood en blauw zijn gekozen zoals in de Gene tree van Ensembl; het vierkantje heeft ook een vorm, dus de legenda werkt zonder kleur.</text>`);
})() };

S["13-7-figuur"] = { figuur: true, breed: 900, html: (() => {
  const b = boom([[["Haïti 2010 (isolaat 1)", "Haïti 2010 (isolaat 2)"], "Nepal 2010"], [["Bangladesh", "India"], "Kameroen"]], { breed: 620, kleur: { "Haïti 2010 (isolaat 1)": "#a8322a", "Haïti 2010 (isolaat 2)": "#a8322a", "Nepal 2010": "#1f5a94" } });
  return svgBoom("Opdracht 13.7 – vereenvoudigde opbouw van de cholera-boom (geen echte data)", b,
    `<text x="20" y="${b.hoogte + 62}" font-size="13" fill="#555">Haïti-isolaten (rood) delen hun laatste voorouder met Nepal (blauw). De boom toont verwantschap, niet wie de bacterie meebracht.</text>`);
})() };

// ======================= Les 13: MEGA (desktopprogramma, schematisch) =======================
const MEGA = (titel, html) => `<div style="background:#dfe6ee;margin:-14px -18px 10px;padding:6px 18px;font-size:13px;border-bottom:1px solid #b8c4d0"><b>${titel}</b></div>${html}`;
const MEGA_MENU = ["ALIGN", "DATA", "MODELS", "DISTANCE", "DIVERSITY", "PHYLOGENY", "USER TREE", "ANCESTORS", "SELECTION", "RATES", "CLOCKS", "DIAGNOSE"];
const megaBalk = (open, items, doelItem) => `<div style="display:flex;gap:4px;flex-wrap:wrap">${MEGA_MENU.map(m => `<div style="position:relative"><div ${m === open ? 'id="menu"' : ""} style="width:62px;height:54px;border:1px solid #b8c4d0;border-radius:4px;background:${m === open ? "#cfe0f2" : "#f6f8fa"};display:flex;align-items:flex-end;justify-content:center;font-size:10.5px;font-weight:700;padding-bottom:4px">${m}</div>
  ${m === open ? `<div style="position:absolute;top:58px;left:0;z-index:2;background:#fff;border:1px solid #7a8794;box-shadow:0 3px 10px rgba(0,0,0,.25);min-width:300px">${items.map(i => `<div ${i === doelItem ? 'id="item"' : ""} style="padding:5px 10px;white-space:nowrap">${i}</div>`).join("")}</div>` : ""}</div>`).join("")}</div><div style="height:${items.length * 28 + 20}px"></div>`;
const MEGA_SITE = "MEGA (desktopprogramma; menunamen volgens MEGA 11/12)";
S["13-6-stap-1"] = { url: "MEGA – programma op je eigen computer", site: MEGA_SITE, breed: 900,
  html: MEGA("MEGA", megaBalk("ALIGN", ["Edit/Build Alignment", "Align by ClustalW", "Align by MUSCLE", "Browse Alignment Sessions"], "Edit/Build Alignment")) + `<p class="grey">Daarna: "Retrieve a sequence from a file" en kies je FASTA-bestand.</p>`,
  doel: [["#menu", 1], ["#item", 2, { pos: "r" }]] };
S["13-6-stap-2"] = { url: "MEGA – Alignment Explorer", site: MEGA_SITE, breed: 900,
  html: MEGA("Alignment Explorer", `<div style="display:flex;gap:14px;font-size:13px;border-bottom:1px solid #ccc;padding-bottom:4px">${["Data", "Edit", "Search", "Alignment", "Web", "Sequencer", "Display", "Help"].map(m => `<span ${m === "Alignment" ? 'id="am"' : ""} style="${m === "Alignment" ? "background:#cfe0f2;padding:0 6px" : ""}">${m}</span>`).join("")}</div>
  <div style="display:flex;gap:16px"><div style="background:#fff;border:1px solid #7a8794;box-shadow:0 3px 10px rgba(0,0,0,.25);margin:4px 0 0 140px;min-width:260px">${["Align by ClustalW", "Align by ClustalW (Codons)", "Align by MUSCLE", "Align by MUSCLE (Codons)"].map(i => `<div ${i === "Align by MUSCLE (Codons)" ? 'id="mc"' : ""} style="padding:5px 10px">${i}</div>`).join("")}</div></div>
  <pre style="margin-top:10px;font-size:12px">                1         11        21
HBB_mens        ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCC
Hbb-bt_muis     ATGGTGCACCTGACTGATGCTGAGAAGGCTGCT
HBA1_mens       ATGGTGCTGTCTCCTGCCGACAAGACCAACGTC</pre>`) + `<p class="grey">Kies bij coderend DNA de optie met (Codons): MUSCLE aligneert dan per drie nucleotiden en het leesraam blijft heel.</p>`,
  doel: [["#am", 3], ["#mc", 4]] };
S["13-6-stap-3"] = { url: "MEGA – Models", site: MEGA_SITE, breed: 900,
  html: MEGA("MEGA", megaBalk("MODELS", ["Find Best DNA/Protein Models (ML)...", "Compute Pattern Disparity Index", "Estimate Substitution Matrix (ML)"], "Find Best DNA/Protein Models (ML)...")) + `<table style="margin-top:8px"><tr><th>Model</th><th>Parameters</th><th id="bic">BIC</th><th>AICc</th><th>lnL</th></tr><tr><td class="k">bovenste regel</td><td>…</td><td class="k">laagste</td><td>…</td><td>…</td></tr><tr><td>volgende</td><td>…</td><td>hoger</td><td>…</td><td>…</td></tr></table><p class="grey">De uitvoer is gesorteerd op BIC: het model in de bovenste regel past het best. De getallen hangen af van jouw alignment.</p>`,
  doel: [["#menu", 5], ["#bic", 6]] };
S["13-6-stap-4"] = { url: "MEGA – Analysis Preferences", site: MEGA_SITE, breed: 900,
  html: MEGA("Analysis Preferences – Phylogeny Reconstruction (Maximum Likelihood)", `<table style="width:640px" class="ruim">
  <tr><th colspan="2">Phylogeny Test</th></tr><tr><td>Test of Phylogeny</td><td><span id="bt" class="inp sel" style="min-width:220px">Bootstrap method</span></td></tr><tr><td>No. of Bootstrap Replications</td><td><span id="nr" class="inp" style="min-width:80px">1000</span></td></tr>
  <tr><th colspan="2">Substitution Model</th></tr><tr><td>Substitutions Type</td><td><span class="inp sel">Nucleotide</span></td></tr><tr><td>Model/Method</td><td><span id="mod" class="inp sel" style="min-width:220px">(beste model uit MODELS)</span></td></tr>
  <tr><th colspan="2">Rates and Patterns</th></tr><tr><td>Rates among Sites</td><td><span class="inp sel" style="min-width:220px">Gamma Distributed (G)</span></td></tr>
  <tr><th colspan="2">Data Subset to Use</th></tr><tr><td>Gaps/Missing Data Treatment</td><td><span class="inp sel" style="min-width:220px">Partial deletion</span></td></tr></table>
  <p style="margin:10px 0 0"><span id="ok" class="btn">OK</span> <span class="btn grijs">Cancel</span></p>`) + `<p class="grey">Kies "Gamma Distributed (G)" alleen als het beste model +G heeft (bijv. T92+G).</p>`,
  doel: [["#bt", 7, { pos: "r" }], ["#nr", 8, { pos: "r" }], ["#ok", 9, { pos: "r" }]] };
S["13-6-stap-5"] = { url: "MEGA – Tree Explorer", site: MEGA_SITE, breed: 900,
  html: MEGA("Tree Explorer", `<div style="display:flex;gap:6px;margin-bottom:8px">${["Root on Branch", "Flip Subtree", "Swap", "Compress", "Image"].map(t => `<span ${t === "Root on Branch" ? 'id="root"' : t === "Image" ? 'id="img"' : ""} class="btn grijs" style="font-size:12px">${t}</span>`).join("")}</div>` + (() => {
    const b = boom([{ k: [{ k: ["HBB_mens", "HBD_mens"], bs: 100 }, "Hbb-bt_muis"], bs: 84 }, { k: ["HBG1_mens", "HBG2_mens"], bs: 100 }, "MB_mens"], { breed: 520 });
    return `<svg width="700" height="${b.hoogte + 20}" font-family="Arial">${b.svg}<line id="mbtak" x1="30" y1="${20 + 5 * 34}" x2="350" y2="${20 + 5 * 34}" stroke="transparent" stroke-width="10"/></svg>`;
  })()) + `<p class="grey">Klik op de knop en daarna op de tak van de outgroup (MB_mens). Blauwe getallen = bootstrapwaarden.</p>`,
  doel: [["#root", 10], ["#mbtak", 11]] };

// ======================= Les 14: figuren =======================
S["14-2-figuur"] = { figuur: true, breed: 900, html: `<div style="padding:10px 14px;font-size:15px"><p style="font-size:16px;font-weight:700;margin:0 0 10px">Opbouw van een HGVS-code</p>
  <div style="font:700 30px/1.3 'DejaVu Sans Mono',monospace;letter-spacing:1px"><span style="color:#1f5a94;background:#e5effa">NM_000518.5</span><span style="color:#555">:</span><span style="color:#6b3fa0;background:#f1eafa">c.</span><span style="color:#8a4b00;background:#fcefdc">20</span><span style="color:#a8322a;background:#fbe9e7">A&gt;T</span></div>
  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px;font-size:14px">
   <div style="border-top:4px solid #1f5a94;padding-top:4px"><b style="color:#1f5a94">referentie</b><br>accessiecode mét versie (HBB-mRNA)</div>
   <div style="border-top:4px solid #6b3fa0;padding-top:4px"><b style="color:#6b3fa0">prefix</b><br>c. = coderend DNA (A van ATG = 1)</div>
   <div style="border-top:4px solid #8a4b00;padding-top:4px"><b style="color:#8a4b00">positie</b><br>nucleotide 20 vanaf de A van ATG</div>
   <div style="border-top:4px solid #a8322a;padding-top:4px"><b style="color:#a8322a">verandering</b><br>A wordt T (substitutie)</div></div>
  <p style="margin:12px 0 0;color:#555">Dit is de sikkelcelvariant: op eiwitniveau p.(Glu7Val).</p></div>` };

S["14-4-figuur"] = { figuur: true, breed: 900, html: `<svg width="900" height="230" font-family="Arial" font-size="14">
  <text x="10" y="22" font-weight="700" font-size="16">Opdracht 14.4 – plus telt het intron in na een exon, min telt terug vóór een exon</text>
  <rect x="40" y="90" width="230" height="34" fill="#1f5a94"/><text x="155" y="112" text-anchor="middle" fill="#fff" font-weight="700">exon 2 (c.371 – c.701)</text>
  <line x1="270" y1="107" x2="630" y2="107" stroke="#555" stroke-width="3"/><text x="450" y="140" text-anchor="middle" fill="#555">intron 2</text>
  <rect x="630" y="90" width="230" height="34" fill="#1f5a94"/><text x="745" y="112" text-anchor="middle" fill="#fff" font-weight="700">exon 3 (c.702 – c.867)</text>
  <line x1="360" y1="107" x2="360" y2="64" stroke="#8a4b00" stroke-width="2"/><text x="360" y="58" text-anchor="middle" fill="#8a4b00" font-weight="700">c.701+76A&gt;G</text>
  <line x1="545" y1="107" x2="545" y2="64" stroke="#a8322a" stroke-width="2"/><text x="545" y="58" text-anchor="middle" fill="#a8322a" font-weight="700">c.702-55T&gt;C</text>
  <text x="274" y="176" fill="#8a4b00">→ 76 nt na het einde van exon 2</text><text x="420" y="200" fill="#a8322a">55 nt vóór het begin van exon 3 ←</text>
  <text x="270" y="84" font-size="12" fill="#555">+1 +2</text><text x="598" y="84" font-size="12" fill="#555">-2 -1</text><text x="10" y="226" fill="#555" font-size="13">+1/+2 (donor, GT) en -1/-2 (acceptor, AG) zijn de splice sites: varianten daar zijn vaak schadelijk.</text></svg>` };

S["14-9-figuur"] = { figuur: true, breed: 900, html: `<svg width="900" height="250" font-family="Arial" font-size="14">
  <text x="10" y="22" font-weight="700" font-size="16">Opdracht 14.9 – LAMB3 c.1977-1G&gt;A raakt de acceptor splice site</text>
  <line x1="40" y1="100" x2="420" y2="100" stroke="#555" stroke-width="3"/><text x="230" y="130" text-anchor="middle" fill="#555">intron</text>
  <rect x="420" y="83" width="300" height="34" fill="#1f5a94"/><text x="570" y="105" text-anchor="middle" fill="#fff" font-weight="700">exon (begint bij c.1977)</text>
  <text x="372" y="72" font-family="DejaVu Sans Mono" font-size="18" font-weight="700" fill="#555">A<tspan fill="#a8322a">G</tspan></text><text x="382" y="52" fill="#a8322a" font-weight="700">-1</text>
  <text x="40" y="170" font-weight="700">Normaal:</text><text x="130" y="170">AG voor het exon → spliceosoom knipt hier → exon blijft in het mRNA</text>
  <text x="40" y="198" font-weight="700" fill="#a8322a">Variant:</text><text x="130" y="198">AA → grens niet herkend → exon overgeslagen of intron blijft staan</text>
  <text x="40" y="232" fill="#555">Gevolg: verkort of geen laminine-β3 → junctionele epidermolysis bullosa (blaren bij lichte wrijving).</text></svg>` };

// ======================= Eindopdracht: Ensembl-archief release 116 (schematisch) =======================
const ENS_KOP = `<div style="background:#33444f;color:#fff;margin:-14px -18px 0;padding:8px 18px;display:flex;gap:16px;align-items:center"><b style="font-size:17px">e!Ensembl</b><span style="font-size:13px">Release 116 (Jun 2026) · BLAST/BLAT · VEP · Tools · BioMart</span></div>
 <div style="background:#e9eef1;margin:0 -18px 12px;padding:8px 18px;font-size:13px"><b>Gene: HBB</b> ENSG00000244734 &nbsp;·&nbsp; Chromosome 11: 5,225,464-5,229,395 reverse strand.</div>`;
const ensMenu = actief => `<div style="width:220px;font-size:13px;border-right:1px solid #ccd;padding-right:10px">
  <p class="k" style="margin:0 0 4px">Gene-based displays</p><div>Summary</div><div>Splice variants</div><div>Transcript comparison</div><div>Sequence</div>
  <p class="k" style="margin:8px 0 4px">Comparative Genomics</p>${["Genomic alignments", "Gene tree", "Gene gain/loss tree", "Orthologues", "Paralogues", "Ensembl protein families"].map(m => `<div ${m === actief ? `id="m-${m.replace(/\W/g, "")}" style="background:#cfe0f2;font-weight:700;padding:5px 6px;margin:3px 0"` : 'style="padding:3px 6px"'}>${m}</div>`).join("")}</div>`;
const PARA = [["Within species paralogues (same species)", "Simiiformes", "HBD", "ENSG00000223609", "11:5232678-5243698:-1", 93.2, 93.2],
  ["Other paralogues", "Bilateria", "HBE1", "ENSG00000213931", "11:5268345-5505652:-1", 75.5, 75.5], ["Other paralogues", "Bilateria", "HBG2", "ENSG00000196565", "11:5253188-5505605:-1", 73.5, 73.5],
  ["Other paralogues", "Bilateria", "HBG1", "ENSG00000213934", "11:5248204-5249859:-1", 72.8, 72.8], ["Other paralogues", "Bilateria", "HBA1", "ENSG00000206172", "16:176660-177527:1", 45.1, 43.5],
  ["Other paralogues", "Bilateria", "HBA2", "ENSG00000188536", "16:172021-173910:1", 45.1, 43.5], ["Other paralogues", "Bilateria", "HBQ1", "ENSG00000086506", "16:180437-181181:1", 39.4, 38.1],
  ["Other paralogues", "Bilateria", "HBZ", "ENSG00000130656", "16:142728-154503:1", 37.3, 36.1], ["Other paralogues", "Bilateria", "HBM", "ENSG00000206177", "16:153892-166770:1", 34.0, 32.7],
  ["Other paralogues", "Bilateria", "MB", "ENSG00000198125", "22:35606764-35637951:-1", 23.4, 24.5], ["Other paralogues", "Bilateria", "CYGB", "ENSG00000161544", "17:76527356-76551175:-1", 23.2, 29.9]];
S["e-2-stap-2"] = { url: "https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Paralog?g=ENSG00000244734", site: "Ensembl release 116 (archief), Paralogues", breed: 1000,
  html: ENS_KOP + `<div style="display:flex;gap:14px">${ensMenu("Paralogues")}<div style="flex:1;font-size:13px"><h3 style="margin-top:0">Paralogues</h3>
  <p style="margin:2px 0 6px"><span id="dlp" class="btn grijs" style="font-size:12px">Download paralogues</span></p>
  <table><tr><th>Type</th><th>Ancestral taxonomy</th><th>Ensembl identifier &amp; gene name</th><th>Location</th><th id="tid">Target %id</th><th>Query %id</th></tr>
  ${PARA.map(([t, a, g, id, loc, ti, qi], i) => `<tr><td style="font-size:12px">${t}</td><td>${a}</td><td><span class="a">${id}</span><br><b>${g}</b></td><td style="font-size:12px">${loc}</td><td ${i === 0 ? 'id="t0"' : ""}>${ti.toFixed(1)}</td><td>${qi.toFixed(1)}</td></tr>`).join("")}</table>
  <p class="grey">Gegevens: Ensembl REST (release 116), ${DATUM}. 11 paralogen.</p></div></div>`,
  doel: [["#m-Paralogues", 1], ["#tid", 2], ["#dlp", 3]] };

S["e-2-stap-3"] = { url: "https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Ortholog?g=ENSG00000244734", site: "Ensembl release 116 (archief), Orthologues", breed: 1000,
  html: ENS_KOP + `<div style="display:flex;gap:14px">${ensMenu("Orthologues")}<div style="flex:1;font-size:13px"><h3 style="margin-top:0">Orthologues</h3>
  <p style="margin:2px 0 18px">Summary: <b>542</b> orthologues · <span id="typ">1-to-1: 12 · 1-to-many: 26 · many-to-many: 504</span></p>
  <p style="margin:6px 0 14px">Show species: <span id="filt" class="inp sel" style="min-width:220px">Filter: e.g. Pan troglodytes</span> <span class="btn grijs" style="font-size:12px">Download orthologues</span></p>
  <table><tr><th>Species</th><th>Type</th><th>Orthologue</th><th>Target %id</th><th>Query %id</th></tr>
  <tr><td><i>Pan troglodytes</i> (chimpansee)</td><td>1-to-1</td><td><span class="a">ENSPTRG00000040047</span></td><td>100.0</td><td>100.0</td></tr>
  <tr><td><i>Gallus gallus</i> (kip)</td><td>Many-to-many</td><td><span class="a">ENSGALG00010019253</span></td><td>33.5</td><td>41.5</td></tr>
  <tr><td><i>Danio rerio</i> (zebravis)</td><td>Many-to-many</td><td><span class="a">ENSDARG00000097011</span></td><td>42.0</td><td>40.8</td></tr></table>
  <p class="grey">Gegevens: Ensembl REST (release 116), ${DATUM}. Selectie van drie soorten.</p></div></div>`,
  doel: [["#m-Orthologues", 4], ["#typ", 5, { pos: "r" }], ["#filt", 6, { pos: "r" }]] };

S["e-2-stap-4"] = { url: "https://jun2026.archive.ensembl.org/Homo_sapiens/Gene/Compara_Tree?g=ENSG00000244734", site: "Ensembl release 116 (archief), Gene tree", breed: 1000,
  html: ENS_KOP + `<div style="display:flex;gap:14px">${ensMenu("Gene tree")}<div style="flex:1;font-size:13px"><h3 style="margin-top:0">Gene tree</h3>
  <p class="grey" style="margin:2px 0 6px">Sterk vereenvoudigd: in Ensembl zijn de meeste takken ingeklapt tot gekleurde driehoeken.</p>` + (() => {
    const t = { k: [{ k: [{ k: [{ k: ["HBB (mens)", "HBD (mens)"], merk: "dup" }, "Hbb-bt (muis)"], merk: "spec" }, { k: ["HBE1 (mens)", { k: ["HBG1 (mens)", "HBG2 (mens)"], merk: "dup" }], merk: "dup" }], merk: "dup" }, "HBA1 (mens)"], merk: "dup" };
    const b = boom(t, { breed: 480, kleur: { "HBB (mens)": "#a8322a" } });
    return `<svg width="660" height="${b.hoogte + 10}" font-family="Arial">${b.svg}</svg>`;
  })() + `<p><span style="display:inline-block;width:12px;height:12px;background:#c0392b"></span> Duplication node &nbsp; <span style="display:inline-block;width:12px;height:12px;background:#1f5a94"></span> Speciation node &nbsp; <b style="color:#a8322a">rood</b> = jouw gen</p></div></div>`,
  doel: [["#m-Genetree", 7]] };

// ======================= uitvoeren =======================
(async () => {
  const b = await chromium.launch();
  const page = await b.newPage({ deviceScaleFactor: 1.5 });
  for (const [naam, def] of Object.entries(S)) {
    if (filter && !naam.includes(filter)) continue;
    try { await maak(page, naam, def); } catch (e) { console.error("✗", naam, e.message); }
  }
  await b.close();
})();
