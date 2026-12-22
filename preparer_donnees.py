"""
Je mange-tu là? - préparation des données
Joint les condamnations (violations.csv) aux établissements (businesses.csv)
via business_id, regroupe par resto et écrit restos.js pour la carte.

Usage : python3 preparer_donnees.py businesses.csv violations.csv
"""
import json
import sys

import pandas as pd

fichier_restos = sys.argv[1] if len(sys.argv) > 1 else "businesses.csv"
fichier_violations = sys.argv[2] if len(sys.argv) > 2 else "violations.csv"

restos = pd.read_csv(fichier_restos)
violations = pd.read_csv(fichier_violations)

# On garde seulement ce qui sert à la carte
restos = restos[["business_id", "name", "address", "city", "type", "statut", "latitude", "longitude"]]

# Jointure : chaque condamnation reçoit les coordonnées de son resto
joint = violations.merge(restos, on="business_id", how="left")

sans_coords = joint["latitude"].isna()
print(f"Condamnations : {len(violations)}")
print(f"Restos distincts : {violations['business_id'].nunique()}")
print(f"Condamnations sans coordonnées (ignorées) : {sans_coords.sum()}")
joint = joint[~sans_coords]


def date_iso(d):
    s = str(int(d))
    return f"{s[:4]}-{s[4:6]}-{s[6:]}"


# Les descriptions se répètent beaucoup (67 textes différents) :
# on les stocke une seule fois et on garde juste leur numéro.
descriptions = sorted(joint["description"].dropna().unique())
index_desc = {d: i for i, d in enumerate(descriptions)}

resultat = []
for bid, groupe in joint.groupby("business_id"):
    r = groupe.iloc[0]
    groupe = groupe.sort_values("date", ascending=False)
    resultat.append({
        "id": int(bid),
        "nom": r["etablissement"],
        "adresse": r["adresse"],
        "categorie": r["categorie"],
        "statut": r["statut_x"],  # statut du fichier des condamnations
        "lat": round(float(r["latitude"]), 6),
        "lng": round(float(r["longitude"]), 6),
        "total": int(groupe["montant"].sum()),
        "condamnations": [
            {
                "date": date_iso(c["date"]),
                "jugement": date_iso(c["date_jugement"]),
                "montant": int(c["montant"]),
                "desc": index_desc[c["description"]],
            }
            for _, c in groupe.iterrows()
        ],
    })

with open("restos.js", "w", encoding="utf-8") as f:
    f.write("// Généré par preparer_donnees.py\n")
    f.write("const DESCRIPTIONS = ")
    json.dump(descriptions, f, ensure_ascii=False)
    f.write(";\nconst RESTOS = ")
    json.dump(resultat, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

print(f"Restos sur la carte : {len(resultat)} -> restos.js")
