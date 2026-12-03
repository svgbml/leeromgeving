"""Een .docx rechtstreeks naar Markdown, met kopjes, lijsten, tabellen en afbeeldingen.

tools/docx-tekst.py maakt platte tekst; daarin zijn kopstijlen, automatische nummering en
afbeeldingen weg, en die zijn uit de tekst niet terug te raden. Hier komen ze uit de opmaak zelf.

Afbeeldingen gaan als data-URI mee in de Markdown: zo blijft het één bestand, dat in zijn geheel
versleuteld de kluis in gaat (tools/versleutel.js).
"""
import base64
import pathlib
import re
import xml.etree.ElementTree as ET
import zipfile

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
A = "{http://schemas.openxmlformats.org/drawingml/2006/main}"
MC = "{http://schemas.openxmlformats.org/markup-compatibility/2006}"
MIME = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg"}
HOOG = str.maketrans("0123456789+-−n", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻ⁿ")
LAAG = str.maketrans("0123456789+-−", "₀₁₂₃₄₅₆₇₈₉₊₋₋")


def afbeelding(alt, naam, data):
    mime = MIME.get(pathlib.Path(naam).suffix.lower())
    if not mime:
        raise ValueError(f"{naam}: dit beeldformaat kan de site niet tonen")
    alt = re.sub(r"[\[\]\s]+", " ", alt).strip() or "Afbeelding uit de handleiding"
    return f"![{alt}](data:{mime};base64,{base64.b64encode(data).decode()})"


def naar_markdown(pad):
    with zipfile.ZipFile(pad) as z:
        lees = lambda n: ET.fromstring(z.read(n)) if n in z.namelist() else ET.Element("leeg")
        body = lees("word/document.xml").find(f"{W}body")
        rels = {r.get("Id"): r.get("Target") for r in lees("word/_rels/document.xml.rels")}
        nummering = lees("word/numbering.xml")
        media = {n: z.read(n) for n in z.namelist() if n.startswith("word/media/")}

    # Fallback is dezelfde tekening nog eens, voor oude versies van Word.
    for ouder in list(body.iter()):
        for kind in ouder.findall(f"{MC}Fallback"):
            ouder.remove(kind)

    abstract = {a.get(f"{W}abstractNumId"): a for a in nummering.findall(f"{W}abstractNum")}
    niveaus = {}     # (lijst, niveau) -> (opsomming?, eerste nummer, inspringing)
    for n in nummering.findall(f"{W}num"):
        for lvl in abstract[n.find(f"{W}abstractNumId").get(f"{W}val")].findall(f"{W}lvl"):
            waarde = lambda pad, veld="val", anders="0": \
                (e.get(W + veld) or anders) if (e := lvl.find(pad)) is not None else anders
            niveaus[n.get(f"{W}numId"), int(lvl.get(f"{W}ilvl"))] = (
                waarde(f"{W}numFmt") == "bullet", int(waarde(f"{W}start", anders="1")),
                int(waarde(f"{W}pPr/{W}ind", "left")))
    teller = {}

    def tekst(el, kaal=False):
        """De tekst van een alinea; opmaak per run, zonder wat er in een tekstvak staat."""
        stukken = []

        def voeg(s, merk):
            if stukken and stukken[-1][1] == merk:
                stukken[-1][0] += s
            else:
                stukken.append([s, merk])

        def loop(k, url=""):
            for c in k:
                if c.tag == f"{W}hyperlink":
                    doel = rels.get(c.get(f"{R}id"), "")
                    loop(c, doel if re.match(r"https?://", doel) else "")
                elif c.tag == f"{W}r":
                    pr = c.find(f"{W}rPr")
                    aan = lambda t: pr is not None and (e := pr.find(W + t)) is not None \
                        and e.get(f"{W}val") not in ("0", "false")
                    s = "".join(t.text or "" if t.tag == f"{W}t" else " " if t.tag in (f"{W}tab", f"{W}br")
                                else "-" if t.tag == f"{W}noBreakHyphen" else "" for t in c)
                    va = pr.find(f"{W}vertAlign") if pr is not None else None
                    if va is not None:
                        s = s.translate({"superscript": HOOG, "subscript": LAAG}.get(va.get(f"{W}val"), {}))
                    voeg(s, ("" if kaal else "**" if aan("b") else "*" if aan("i") else "", url))
                elif c.tag in (f"{W}ins", f"{W}smartTag", f"{W}sdt", f"{W}sdtContent"):
                    loop(c, url)
        loop(el)
        # Cursief midden in een woord ("*lac*Z", "*Taq-*polymerase") kent de site niet: de rest van
        # het woord gaat mee, en een streepje aan het eind blijft erbuiten.
        for a, b in zip(stukken, stukken[1:]):
            if a[1][0] == "*" and a[0].endswith("-"):
                a[0], b[0] = a[0][:-1], "-" + b[0]
            elif a[1][0] == "*" and re.search(r"\w$", a[0]) and (m := re.match(r"\w+", b[0])):
                a[0], b[0] = a[0] + m.group(), b[0][m.end():]
        uit = ""
        for s, (merk, url) in stukken:
            kern = s.strip()
            if not kern:
                uit += s
                continue
            voor, na = s[:len(s) - len(s.lstrip())], s[len(s.rstrip()):]
            kern = f"{merk}{kern}{merk}"
            uit += voor + (f"[{kern}]({url})" if url else kern) + na
        return re.sub(r"\s+", " ", uit).strip()

    def beelden(p):
        """Afbeeldingen van een alinea, met het bijschrift uit het tekstvak eronder."""
        bijschrift = " ".join(filter(None, (tekst(q, True) for t in p.iter(f"{W}txbxContent")
                                            for q in t.iter(f"{W}p"))))
        uit = []
        for b in p.iter(f"{A}blip"):
            naam = rels[b.get(f"{R}embed")]
            # Het hele bijschrift staat er al onder; als alt volstaat waar het over gaat.
            uit += ["", afbeelding(bijschrift.split(":")[0], naam, media[f"word/{naam}"]), ""]
        return uit + ([f"*{bijschrift}*", ""] if bijschrift else [])

    def tabel(t):
        rijen = []
        for tr in t.findall(f"{W}tr"):
            rij = []
            for tc in tr.findall(f"{W}tc"):
                span = tc.find(f"{W}tcPr/{W}gridSpan")
                rij.append(" ".join(filter(None, (tekst(p) for p in tc.iter(f"{W}p")))).replace("|", "\\|"))
                rij += [""] * (int(span.get(f"{W}val")) - 1 if span is not None else 0)
            rijen.append(rij)
        breed = max(map(len, rijen))
        rijen = [r + [""] * (breed - len(r)) for r in rijen]
        houden = [k for k in range(breed) if any(r[k] for r in rijen)]   # witkolommen zijn opmaak
        regels = ["| " + " | ".join(r[k] for k in houden) + " |" for r in rijen]
        return ["", regels[0], "|" + " --- |" * len(houden), *regels[1:], ""]

    uit = []
    vorige = None    # (lijst, inspringing, diepte, niveau) van het lijstitem direct hierboven
    for el in body:
        if el.tag == f"{W}tbl":
            vorige = None
            uit += tabel(el)
        if el.tag != f"{W}p":
            continue
        stijl = el.find(f"{W}pPr/{W}pStyle")
        kop = re.match(r"(?:Kop|Heading)(\d)$", stijl.get(f"{W}val") if stijl is not None else "")
        s = tekst(el, kaal=bool(kop))
        num = el.find(f"{W}pPr/{W}numPr")
        if s and kop:
            uit += ["", "#" * min(4, 2 + int(kop.group(1))) + f" {s.rstrip(':')}", ""]
            vorige = None
        elif s and num is not None and num.find(f"{W}numId") is not None:
            nid = num.find(f"{W}numId").get(f"{W}val")
            lvl = int(num.find(f"{W}ilvl").get(f"{W}val")) if num.find(f"{W}ilvl") is not None else 0
            opsomming, start, inspringing = niveaus.get((nid, lvl), (True, 1, 0))
            teller[nid, lvl] = teller.get((nid, lvl), start - 1) + 1
            for sleutel in [k for k in teller if k[0] == nid and k[1] > lvl]:
                del teller[sleutel]
            # Een andere lijst die verder inspringt dan het item erboven, hoort eronder.
            basis = 0
            if vorige and vorige[0] == nid:
                basis = vorige[2] - vorige[3]
            elif vorige and inspringing > vorige[1] + 200:     # twips; minder is geen niveau
                basis = vorige[2] + 1
            vorige = (nid, inspringing, basis + lvl, lvl)
            nr = teller[nid, lvl]
            s = re.sub(rf"^{nr}\)\s*", "", s)      # ook met de hand genummerd
            uit.append("   " * (basis + lvl) + ("-" if opsomming else f"{nr}.") + f" {s}")
        elif s and vorige and re.match(r"[a-z\d]", s) and re.search(r"\w$", uit[-1]):
            uit[-1] += f" {s}"     # een zin die na een pdf-omzetting over twee alinea's liep
        elif s:
            uit += ["", s, ""]
            vorige = None
        uit += beelden(el)
    return uit
