"""Maakt src/domain/trainers/moleculen-data.js: 2D-tekeningen (atomen en bindingen) voor de aminozuur- en structuurtrainer.

Gebruik:  pip install rdkit && python tools/moleculen.py [--controle]
--controle zoekt van elk molecuul de InChIKey op in ChEBI (EBI) en vergelijkt de naam; dat kost een minuut.
De tekeningen zijn berekend uit de SMILES hieronder, niet overgetekend uit een boek of slide.
"""
import json, sys, urllib.request
from rdkit import Chem
from rdkit.Chem import AllChem, Descriptors, rdMolDescriptors, rdDepictor

# id: (naam, Engels, drieletter, eenletter, neutrale SMILES, SMILES bij pH 7,4)
AMINOZUREN = {
 "ala": ("Alanine","Alanine","Ala","A","C[C@H](N)C(=O)O","C[C@H]([NH3+])C(=O)[O-]"),
 "arg": ("Arginine","Arginine","Arg","R","N[C@@H](CCCNC(=N)N)C(=O)O","[NH3+][C@@H](CCCNC(=[NH2+])N)C(=O)[O-]"),
 "asn": ("Asparagine","Asparagine","Asn","N","N[C@@H](CC(N)=O)C(=O)O","[NH3+][C@@H](CC(N)=O)C(=O)[O-]"),
 "asp": ("Asparaginezuur","Aspartic acid","Asp","D","N[C@@H](CC(=O)O)C(=O)O","[NH3+][C@@H](CC(=O)[O-])C(=O)[O-]"),
 "cys": ("Cysteïne","Cysteine","Cys","C","N[C@@H](CS)C(=O)O","[NH3+][C@@H](CS)C(=O)[O-]"),
 "gln": ("Glutamine","Glutamine","Gln","Q","N[C@@H](CCC(N)=O)C(=O)O","[NH3+][C@@H](CCC(N)=O)C(=O)[O-]"),
 "glu": ("Glutaminezuur","Glutamic acid","Glu","E","N[C@@H](CCC(=O)O)C(=O)O","[NH3+][C@@H](CCC(=O)[O-])C(=O)[O-]"),
 "gly": ("Glycine","Glycine","Gly","G","NCC(=O)O","[NH3+]CC(=O)[O-]"),
 "his": ("Histidine","Histidine","His","H","N[C@@H](Cc1c[nH]cn1)C(=O)O","[NH3+][C@@H](Cc1c[nH]cn1)C(=O)[O-]"),
 "ile": ("Isoleucine","Isoleucine","Ile","I","CC[C@H](C)[C@H](N)C(=O)O","CC[C@H](C)[C@H]([NH3+])C(=O)[O-]"),
 "leu": ("Leucine","Leucine","Leu","L","CC(C)C[C@H](N)C(=O)O","CC(C)C[C@H]([NH3+])C(=O)[O-]"),
 "lys": ("Lysine","Lysine","Lys","K","NCCCC[C@H](N)C(=O)O","[NH3+]CCCC[C@H]([NH3+])C(=O)[O-]"),
 "met": ("Methionine","Methionine","Met","M","CSCC[C@H](N)C(=O)O","CSCC[C@H]([NH3+])C(=O)[O-]"),
 "phe": ("Fenylalanine","Phenylalanine","Phe","F","N[C@@H](Cc1ccccc1)C(=O)O","[NH3+][C@@H](Cc1ccccc1)C(=O)[O-]"),
 "pro": ("Proline","Proline","Pro","P","O=C(O)[C@@H]1CCCN1","O=C([O-])[C@@H]1CCC[NH2+]1"),
 "ser": ("Serine","Serine","Ser","S","N[C@@H](CO)C(=O)O","[NH3+][C@@H](CO)C(=O)[O-]"),
 "thr": ("Threonine","Threonine","Thr","T","C[C@@H](O)[C@H](N)C(=O)O","C[C@@H](O)[C@H]([NH3+])C(=O)[O-]"),
 "trp": ("Tryptofaan","Tryptophan","Trp","W","N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O","[NH3+][C@@H](Cc1c[nH]c2ccccc12)C(=O)[O-]"),
 "tyr": ("Tyrosine","Tyrosine","Tyr","Y","N[C@@H](Cc1ccc(O)cc1)C(=O)O","[NH3+][C@@H](Cc1ccc(O)cc1)C(=O)[O-]"),
 "val": ("Valine","Valine","Val","V","CC(C)[C@H](N)C(=O)O","CC(C)[C@H]([NH3+])C(=O)[O-]"),
}
# id: (groep, naam, Engels, SMILES, herkenningspunt)
OVERIG = {
 "adenine": ("base","Adenine","adenine","Nc1ncnc2[nH]cnc12","Purine (twee ringen) met een aminogroep en geen dubbelgebonden zuurstof."),
 "guanine": ("base","Guanine","guanine","Nc1nc2[nH]cnc2c(=O)[nH]1","Purine (twee ringen) met een aminogroep én een C=O."),
 "cytosine": ("base","Cytosine","cytosine","Nc1cc[nH]c(=O)n1","Pyrimidine (één ring) met een aminogroep en één C=O."),
 "thymine": ("base","Thymine","thymine","Cc1c[nH]c(=O)[nH]c1=O","Pyrimidine (één ring) met twee C=O en een methylgroep."),
 "uracil": ("base","Uracil","uracil","O=c1cc[nH]c(=O)[nH]1","Pyrimidine (één ring) met twee C=O, zonder methylgroep. Komt in RNA voor in plaats van thymine."),
 "ribose": ("suiker","Ribose","ribose","OC[C@H]1OC(O)[C@H](O)[C@@H]1O","Vijfring met een OH op C2. De suiker van RNA."),
 "deoxyribose": ("suiker","Deoxyribose","deoxyribose","OC[C@H]1OC(O)C[C@@H]1O","Vijfring zonder OH op C2. De suiker van DNA."),
 "glucose": ("suiker","α-D-glucose","glucose","OC[C@H]1O[C@H](O)[C@H](O)[C@@H](O)[C@@H]1O","Zesring. Van galactose verschilt alleen de stand van de OH op C4."),
 "galactose": ("suiker","α-D-galactose","galactose","OC[C@H]1O[C@H](O)[C@H](O)[C@@H](O)[C@H]1O","Zesring. Van glucose verschilt alleen de stand van de OH op C4."),
 "fructose": ("suiker","β-D-fructose","fructose","OC[C@H]1O[C@](O)(CO)[C@@H](O)[C@@H]1O","Vijfring met twee CH₂OH-groepen: een ketose."),
 "sucrose": ("suiker","Sucrose (sacharose)","sucrose","OC[C@H]1O[C@H](O[C@]2(CO)O[C@H](CO)[C@@H](O)[C@@H]2O)[C@H](O)[C@@H](O)[C@@H]1O","Een zesring (glucose) en een vijfring (fructose) via een zuurstofbrug."),
 "lactose": ("suiker","Lactose","lactose","OC[C@H]1O[C@@H](O[C@H]2[C@H](O)[C@@H](O)C(O)O[C@@H]2CO)[C@H](O)[C@@H](O)[C@H]1O","Twee zesringen: galactose met een β-1,4-binding aan glucose."),
 "palmitinezuur": ("vet","Palmitinezuur","palmitic acid","CCCCCCCCCCCCCCCC(=O)O","Verzadigd vetzuur met 16 koolstofatomen: geen dubbele binding in de staart."),
 "oliezuur": ("vet","Oliezuur","oleic acid","CCCCCCCC/C=C\\CCCCCCCC(=O)O","Enkelvoudig onverzadigd: één cis-dubbele binding geeft een knik in de staart."),
 "linolzuur": ("vet","Linolzuur","linoleic acid","CCCCC/C=C\\C/C=C\\CCCCCCCC(=O)O","Meervoudig onverzadigd: twee cis-dubbele bindingen."),
 "glycerol": ("vet","Glycerol","glycerol","OCC(O)CO","Drie koolstofatomen met elk een OH: de ruggengraat van triglyceriden en fosfolipiden."),
 "cholesterol": ("vet","Cholesterol","cholesterol","C[C@H](CCCC(C)C)[C@H]1CC[C@@H]2[C@@]1(CC[C@H]3[C@H]2CC=C4[C@@]3(CC[C@@H](C4)O)C)C","Vier gekoppelde ringen (sterol) met één OH-groep."),
 "atp": ("nucleotide","ATP","ATP","Nc1ncnc2c1ncn2[C@@H]1O[C@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)[C@@H](O)[C@H]1O","Adenine, ribose en drie fosfaatgroepen."),
 "amp": ("nucleotide","AMP","AMP","Nc1ncnc2c1ncn2[C@@H]1O[C@H](COP(=O)(O)O)[C@@H](O)[C@H]1O","Adenine, ribose en één fosfaatgroep."),
 "adenosine": ("nucleotide","Adenosine","adenosine","Nc1ncnc2c1ncn2[C@@H]1O[C@H](CO)[C@@H](O)[C@H]1O","Adenine en ribose zonder fosfaat: een nucleoside."),
 "datp": ("nucleotide","dATP","dATP","Nc1ncnc2c1ncn2[C@H]1C[C@H](O)[C@@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)O1","Als ATP, maar zonder OH op C2 van de suiker: bouwsteen van DNA."),
}
# Functionele groepen: (naam, uitleg, [(SMILES, atomen van de groep)])
GROEPEN = {
 "hydroxyl": ("Hydroxylgroep (–OH)","Een OH aan een koolstofketen; polair en vormt waterstofbruggen.",[("CCCO",[3]),("C[C@@H](O)CC",[2]),("OC1CCCCC1",[0])]),
 "carbonzuur": ("Carboxylgroep (–COOH)","Een C met =O en –OH; geeft bij neutrale pH zijn H⁺ af.",[("CCCC(=O)O",[3,4,5]),("OC(=O)c1ccccc1",[0,1,2])]),
 "amine": ("Aminogroep (–NH₂)","Een N met twee H's aan een koolstof; neemt bij neutrale pH meestal een H⁺ op.",[("CCCN",[3]),("NCCc1ccccc1",[0])]),
 "aldehyde": ("Aldehyde (–CHO)","Een C=O aan het eind van de keten, met een H aan dezelfde C.",[("CCCC=O",[3,4]),("O=Cc1ccccc1",[0,1])]),
 "keton": ("Keton (C=O in de keten)","Een C=O tussen twee koolstofatomen.",[("CCC(=O)CC",[2,3]),("CC(=O)c1ccccc1",[1,2])]),
 "ester": ("Ester (–COO–)","Een C=O met een O die verder loopt naar een volgende C; zo zitten vetzuren aan glycerol.",[("CCC(=O)OCC",[2,3,4]),("COC(=O)c1ccccc1",[1,2,3])]),
 "amide": ("Amide of peptidebinding (–CONH–)","Een C=O direct aan een N; in eiwitten heet dit de peptidebinding.",[("CCC(=O)NCC",[2,3,4]),("CNC(=O)c1ccccc1",[1,2,3])]),
 "ether": ("Ether (C–O–C)","Een O tussen twee koolstofatomen, zonder C=O ernaast.",[("CCOCC",[2]),("COc1ccccc1",[1])]),
 "thiol": ("Thiolgroep of sulfhydrylgroep (–SH)","Een SH; twee ervan vormen samen een disulfidebrug.",[("CCCS",[3]),("SCc1ccccc1",[0])]),
 "disulfide": ("Disulfidebrug (–S–S–)","Twee zwavelatomen aan elkaar; ontstaat uit twee thiolgroepen.",[("CCSSCC",[2,3])]),
 "fosfaat": ("Fosfaatgroep","Een P met vier O's; negatief geladen bij neutrale pH.",[("CCOP(=O)([O-])[O-]",[2,3,4,5,6]),("[O-]P(=O)([O-])OCC(O)CO",[0,1,2,3,4])]),
 "fenyl": ("Fenylgroep (aromatische ring)","Een zesring van koolstof met afwisselend dubbele bindingen; apolair en absorbeert uv.",[("CCc1ccccc1",[2,3,4,5,6,7]),("OCCc1ccccc1",[3,4,5,6,7,8])]),
}

rdDepictor.SetPreferCoordGen(True)
RUG = Chem.MolFromSmarts("[NX4,NX3;!$(N-C=[N,O])][CX4;H1,H2]C(=O)[O-]")
A = 1.5
# Vaste stand van de hoofdketen: N links, C-alfa midden, carboxylaat rechts, zijketen omhoog.
import math
def ruggengraat():
    m = Chem.MolFromSmiles("NCC(=O)[O-]")
    c = Chem.Conformer(5)
    s, k = math.sin(math.radians(60))*A, math.cos(math.radians(60))*A
    for i, p in enumerate([(-s, -k), (0, 0), (s, -k), (s, -k-A), (2*s, 0)]):
        c.SetAtomPosition(i, (p[0], p[1], 0))
    m.AddConformer(c); return m

def teken(smiles, rug=False):
    m = Chem.MolFromSmiles(smiles); assert m, smiles
    rest = []
    if rug:
        patroon = RUG; hit = m.GetSubstructMatch(patroon); assert len(hit) == 5, (smiles, hit)
        s = ruggengraat(); cp = {hit[i]: s.GetConformer().GetAtomPosition(i) for i in range(5)}
        from rdkit.Geometry import Point2D
        rdDepictor.SetPreferCoordGen(False)
        rdDepictor.Compute2DCoords(m, coordMap={k: Point2D(v.x, v.y) for k, v in cp.items()}, canonOrient=False)
        rdDepictor.SetPreferCoordGen(True)
        rest = [a.GetIdx() for a in m.GetAtoms() if a.GetIdx() not in hit]
    else:
        rdDepictor.Compute2DCoords(m)
    Chem.Kekulize(m, clearAromaticFlags=True)
    Chem.WedgeMolBonds(m, m.GetConformer())
    pos = m.GetConformer().GetPositions()
    atomen = [[a.GetSymbol(), round(float(pos[a.GetIdx()][0]), 2), round(-float(pos[a.GetIdx()][1]), 2), a.GetTotalNumHs(), a.GetFormalCharge()] for a in m.GetAtoms()]
    ring = m.GetRingInfo()
    bind = []
    for b in m.GetBonds():
        i, j, o = b.GetBeginAtomIdx(), b.GetEndAtomIdx(), int(b.GetBondTypeAsDouble())
        st = {Chem.BondDir.BEGINWEDGE: 1, Chem.BondDir.BEGINDASH: 2}.get(b.GetBondDir(), 0)
        rij = [i, j, o]
        if st: rij.append(st)
        elif o == 2 and b.IsInRing():
            r = min((r for r in ring.AtomRings() if i in r and j in r), key=len)
            rij += [0, round(sum(float(pos[x][0]) for x in r)/len(r), 2), round(-sum(float(pos[x][1]) for x in r)/len(r), 2)]
        bind.append(rij)
    return m, {"a": atomen, "b": bind, **({"r": rest} if rug else {})}

FORM = str.maketrans("0123456789", "₀₁₂₃₄₅₆₇₈₉")
def chebi(sm):
    key = Chem.MolToInchiKey(Chem.MolFromSmiles(sm))
    try:
        r = json.load(urllib.request.urlopen(f"https://www.ebi.ac.uk/chebi/backend/api/public/es_search/?term={key}&page=1&size=5", timeout=40))
        return key, [x["_source"]["name"] for x in r["results"] if x["_source"].get("inchikey") == key]
    except Exception as e: return key, [f"FOUT {e}"]

uit = {"aminozuren": {}, "overig": {}, "groepen": {}}
for k, (nl, en, d, e, neutraal, geladen) in AMINOZUREN.items():
    n = Chem.MolFromSmiles(neutraal)
    _, t = teken(geladen, rug=True)
    uit["aminozuren"][k] = {"nl": nl, "en": en, "drie": d, "een": e, "formule": rdMolDescriptors.CalcMolFormula(n).translate(FORM), "massa": round(Descriptors.MolWt(n), 2), "t": t}
    if "--controle" in sys.argv: print(en, *chebi(neutraal))
for k, (g, nl, en, sm, uitleg) in OVERIG.items():
    m, t = teken(sm)
    uit["overig"][k] = {"groep": g, "nl": nl, "en": en, "formule": rdMolDescriptors.CalcMolFormula(m).translate(FORM), "massa": round(Descriptors.MolWt(m), 2), "uitleg": uitleg, "t": t}
    if "--controle" in sys.argv: print(en, *chebi(sm))
for k, (nl, uitleg, vb) in GROEPEN.items():
    uit["groepen"][k] = {"nl": nl, "uitleg": uitleg, "vb": [{**teken(sm)[1], "r": r} for sm, r in vb]}
open("src/domain/trainers/moleculen-data.js", "w", encoding="utf8").write(
    "// GEGENEREERD door tools/moleculen.py uit SMILES; niet met de hand aanpassen.\n"
    "// t.a = atomen [element, x, y, aantal H, lading]; t.b = bindingen [van, naar, orde, stereo (1 wig, 2 streep), ringmidden x, y]; t.r = zijketen of groep.\n"
    + "".join(f"export const {n} = {json.dumps(uit[x], ensure_ascii=False, separators=(',', ':'))};\n" for n, x in (("AMINOZUREN", "aminozuren"), ("STRUCTUREN", "overig"), ("GROEPEN", "groepen"))))
print("klaar", {k: len(v) for k, v in uit.items()})
