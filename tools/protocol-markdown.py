"""Schrijft de practicumhandleidingen als Markdown naar data/protocollen/.

Tot nu toe bleef de protocoltekst in bronnen/ (buiten git) en stond er in data/ alleen de
structuur: hoeveel stappen, welke stoffen. Op uitdrukkelijk verzoek staat de tekst nu wél in de
site, zodat je het protocol kunt lezen zonder Brightspace erbij. Het blijft lesmateriaal van de
opleiding; BIJDRAGEN.md zegt wat dat betekent voor verspreiding.

Wat deze tool doet is opmaak, geen herschrijving: dezelfde regels, met kopjes als kop, stappen
als genummerde lijst en materialen als opsomming. De brontekst zelf wordt niet veranderd, want
een protocol dat ik "mooier" maak is een protocol waarop je niet meer kunt varen.

Tabellen (pipetteerschema's, PCR-programma's) komen uit de docx-lezer met tabs ertussen. Die
worden hier een Markdown-tabel, want als platte regels zijn ze onleesbaar.

Modules met hun practicum in Brightspace (DNA kraak de code) gaan een andere weg: daar komt de
opmaak rechtstreeks uit de Word-bestanden (tools/docxmd.py), met de afbeeldingen erbij, en de
tekst van de labpagina zelf gaat mee.

Gebruik: python tools/protocol-markdown.py [module-id]
"""
import importlib
import json
import pathlib
import re
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from paden import BRONNEN
import docxmd

bslab = importlib.import_module("brightspace-lab")

DOEL = pathlib.Path("data/protocollen")
BESTANDEN = BRONNEN / "bestanden"

# Een kopregel: kort, geen eindpunt, en een van de woorden die de handleidingen gebruiken.
KOP = re.compile(r"^\s*(materia(?:len|al)|materials?|appa?ratuur|instrumentarium|uitvoering|"
                 r"methoden?|method|procedure|werkwijze|inleiding|voorbereiding|doel|"
                 r"uitwerkende opdrachten|opdracht|vaardigheid)\b[^.]{0,60}$", re.I)
GENUMMERD = re.compile(r"^\s*(\d+[\].\)]|\d+\s)")


# Word plakt de positie van een tekening vóór de alinea waar hij aan hangt: "304801589525Vorige
# week...", "00Figuur 1A", "right3355975Figuur 3". Die cijferreeks is opmaak, geen tekst. Alleen
# weghalen als er direct een hoofdletter op volgt, zodat "10 ml" of "25 °C" niets overkomt.
ANKER = re.compile(r"^(?:right|left|centre|center)?\d{2,}(?=[A-Z])")

# Wat in de bron zelf stuk is, omdat het document ooit uit een pdf kwam: een woord met een spatie
# erin en een formule waarvan teller en noemer over drie regels uit elkaar vielen.
HERSTEL = [
    (r"\bVolu me\b|\bVolum e\b", "Volume"),
    (r"3 X Ng \( vector \)\s+Bp \( vector \) X 660 .*\s+Bp \( vector \) =Ng\(insert\)?",
     "Ng(insert) = 3 x Ng(vector) x Bp(insert) / Bp(vector)"),
]


def tabelrij(regel, in_tabel=False):
    """Een regel met een tab ertussen komt uit een tabel; de cellen eruit halen.

    Twee gevulde cellen beginnen een tabel. Loopt er al een, dan hoort een regel met een tab
    erbij ook als er maar één cel in staat: dat is een rij onder een samengevoegde eerste
    kolom, zoals het PCR-programma waar alleen de eerste stap "Één cyclus" in de rij heeft.
    """
    if "\t" not in regel:
        return None
    cellen = [c.strip() for c in regel.split("\t")]
    gevuld = len([c for c in cellen if c])
    if gevuld >= 2 or (in_tabel and gevuld >= 1):
        return [c.replace("|", "\\|") for c in cellen]
    return None


def naar_markdown(titel, regels, bron):
    uit = [f"## {titel}", ""]
    if bron:
        uit += [f"*Uit de practicumhandleiding `{bron}` van de opleiding.*", ""]
    tabel = []

    def sluit_tabel():
        if not tabel:
            return
        breed = max(len(r) for r in tabel)
        rijen = [r + [""] * (breed - len(r)) for r in tabel]
        # Een kolom die in elke rij leeg is, is opmaak uit Word en geen gegeven.
        houden = [k for k in range(breed) if any(r[k] for r in rijen)]
        rijen = [[r[k] for k in houden] for r in rijen]
        breed = len(houden)
        if breed < 2:                      # zonder tweede kolom is het geen tabel meer
            uit.extend(f"- {r[0]}" for r in rijen if r and r[0])
            uit.append("")
            tabel.clear()
            return
        uit.append("")
        uit.append("| " + " | ".join(rijen[0]) + " |")
        uit.append("|" + "|".join([" --- "] * breed) + "|")
        for r in rijen[1:]:
            uit.append("| " + " | ".join(r) + " |")
        uit.append("")
        tabel.clear()

    for regel in regels:
        kaal = ANKER.sub("", regel.strip())
        rij = tabelrij(regel, bool(tabel))
        if rij:
            tabel.append(rij)
            continue
        sluit_tabel()
        if not kaal:
            continue
        if KOP.match(kaal):
            uit += ["", f"### {kaal.rstrip(':')}", ""]
        elif GENUMMERD.match(kaal):
            # De bron nummert zelf met 1], 2] of 1.; als Markdown-lijst blijft dat nummer staan.
            uit.append(f"{GENUMMERD.match(kaal).group(1).rstrip('].) ')}. "
                       f"{GENUMMERD.sub('', kaal).strip()}")
        elif len(kaal) < 70 and not kaal.endswith((".", "?", "!")):
            uit.append(f"- {kaal}")
        else:
            uit += ["", kaal]
    sluit_tabel()

    return netjes(uit)


def netjes(regels):
    """Dubbele lege regels opruimen; Markdown heeft er maar één nodig."""
    return re.sub(r"\n{3,}", "\n\n", "\n".join(regels)).strip() + "\n"


def uit_brightspace(titel, lab, bron):
    """Eén lab uit Brightspace: de paginatekst, de Word-bestanden uit de map en de links erbij."""
    uit = [f"## {titel}", "", f"*Uit de practicumhandleiding `{bron}` van de opleiding.*", ""]
    if lab.get("losse_tekst"):
        tekst = lab["losse_tekst"].read_text(encoding="utf-8")
        uit += [re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", lambda m: docxmd.afbeelding(
            m[1], m[2], (BESTANDEN / m[2]).read_bytes()), tekst), ""]
    for i in lab["items"]:
        txt = bslab.tekstbestand(i) if i["soort"] == "docx" else None
        if txt:
            md = docxmd.naar_markdown(txt.with_suffix(".docx"))
            # Zonder eigen kop loopt het document over in wat erboven staat.
            uit += ["", *([] if any(r.startswith("### ") for r in md[:3]) else [f"### {i['titel']}", ""]), *md]
    links = [f"- [{i['titel']}]({i['url']})" for i in lab["items"] if i["soort"] == "externe-link"]
    uit += ["", "### Handleidingen bij dit lab", "", *links] if links else []
    md = netjes(uit)
    for fout, goed in HERSTEL:
        md = re.sub(fout, goed, md)
    return md if len(uit) > 4 else ""


def main():
    mods = json.loads(pathlib.Path("data/modules.json").read_text(encoding="utf-8"))["modules"]
    DOEL.mkdir(parents=True, exist_ok=True)
    totaal = 0
    for m in mods:
        if sys.argv[1:] and m["id"] not in sys.argv[1:]:
            continue
        brightspace = bslab.labs(m["id"]) if m["id"] in bslab.MODULES else {}
        labpad = pathlib.Path(m["bestand"].replace(".json", ".lab.json"))
        if not labpad.exists():
            continue
        lab = json.loads(labpad.read_text(encoding="utf-8"))
        index = []
        for i, sessie in enumerate(lab.get("sessies", [])):
            # De bestandsnaam van de handleiding staat in "bron"; die zoeken we terug in bronnen/.
            bron = sessie.get("bron") or ""
            if brightspace:
                md = uit_brightspace(sessie["titel"], brightspace[sessie["nr"]], bron)
            else:
                kandidaten = list(BRONNEN.rglob(pathlib.Path(bron).stem + ".txt")) if bron else []
                delen = []
                for k in kandidaten:
                    delen += k.read_text(encoding="utf-8").replace(chr(65279), "").splitlines() + [""]
                md = naar_markdown(sessie.get("titel") or f"Sessie {i + 1}", delen, bron) if delen else ""
            if not md:
                continue
            naam = f"{m['id']}-{i:02d}.md"
            (DOEL / naam).write_text(md, encoding="utf-8")
            index.append({"sessie": i, "titel": sessie.get("titel"), "bestand": f"data/protocollen/{naam}"})
            totaal += 1
        if index:
            lab["protocollen"] = index
            labpad.write_text(json.dumps(lab, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
            print(f"{len(index):>3} protocollen -> {m['titel']}")
    print(f"\n{totaal} markdownbestanden in {DOEL}")


if __name__ == "__main__":
    main()
