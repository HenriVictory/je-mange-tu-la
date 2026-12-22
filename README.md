# Je mange-tu là?

Carte web des établissements alimentaires de Montréal condamnés pour infraction à la Loi sur les produits alimentaires. On cherche un resto ou on regarde autour de soi, on clique sur un point, et on voit ses condamnations : date, montant de l'amende et description de l'infraction.

## Mise en garde

La carte montre seulement les établissements **condamnés**, pas toutes les inspections.

- **Ce n'est pas une note de salubrité.** Un établissement absent de la carte n'est pas forcément sans reproche.
- Une condamnation décrit une infraction passée, pas l'état actuel de l'établissement.
- Les données ont une date de mise à jour, affichée dans l'app. En cas de doute, la source officielle est celle de la Ville.

## Fonctions

- Recherche par nom ou par adresse
- Filtres : établissements ouverts ou tous, et période (1 an, 2 ans, 5 ans ou tout)
- Couleur selon le nombre de condamnations dans la période : jaune (1), orange (2 à 4), rouge (5 et plus)
- Classement des 10 plus gros totaux d'amendes
- « Autour de moi », avec la géolocalisation du navigateur
- Lien partageable pour chaque établissement (`#resto=ID`)
- Interface en français, en anglais et en espagnol (les traductions des infractions ne sont pas officielles)

## Lancer en local

L'app est en HTML, CSS et JavaScript, sans installation ni compilation. Le fond de carte demande une clé [CARTO](https://carto.com/).

1. Copier le modèle de configuration, puis inscrire sa clé dans `config.js` :

   ```sh
   cp config.example.js config.js
   ```

2. Lancer un serveur dans le dossier du projet :

   ```sh
   python3 -m http.server 8000
   ```

3. Ouvrir <http://localhost:8000>.

Il faut passer par le serveur : ouvrir `index.html` en double-cliquant n'est pas pris en charge.

## Regénérer les données

`restos.js` est généré par `preparer_donnees.py` et ne se modifie pas à la main. Le script demande Python 3 et [pandas](https://pandas.pydata.org/) (`python3 -m pip install pandas`).

1. Télécharger les deux fichiers CSV de la Ville :
   - `businesses.csv`, dans [Établissements alimentaires](https://donnees.montreal.ca/dataset/etablissements-alimentaires)
   - `violations.csv` (« Contrevenants »), dans [Inspections des aliments et contrevenants](https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants)
2. Les placer dans le dossier du projet et lancer :

   ```sh
   python3 preparer_donnees.py businesses.csv violations.csv
   ```

Le script joint les deux fichiers par `business_id`, regroupe les condamnations par établissement et remplace `restos.js`. Les condamnations dont l'établissement n'a pas de coordonnées sont ignorées.

Une nouvelle description d'infraction s'affiche en français dans toutes les langues tant qu'elle n'est pas traduite dans `langues.js`.

## Sources et licences

- **Données :** [Inspections des aliments et contrevenants](https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants) et [Établissements alimentaires](https://donnees.montreal.ca/dataset/etablissements-alimentaires), Ville de Montréal, sous licence [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fr). Les données ont été jointes, regroupées et en partie traduites pour ce projet, qui n'est ni produit ni approuvé par la Ville.
- **Fond de carte :** © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), © [CARTO](https://carto.com/attributions)
- **Librairies :** [Leaflet](https://leafletjs.com/) et [Leaflet.markercluster](https://github.com/Leaflet/Leaflet.markercluster)
