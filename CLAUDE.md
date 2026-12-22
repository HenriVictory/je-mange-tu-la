# Je mange-tu là?

Carte web des établissements alimentaires de Montréal condamnés pour infraction à la Loi sur les produits alimentaires. Projet de hackathon solo, à finir en une soirée.

## Objectif

Un utilisateur ouvre la carte, cherche un resto ou regarde autour de lui, clique sur un point et voit l'historique des condamnations de cet établissement (date, montant de l'amende, description de l'infraction).

## Contraintes techniques

- HTML, CSS et JavaScript vanilla seulement. Pas de framework, pas de build, pas de npm, pas de serveur.
- Ne jamais ouvrir `index.html` en double-cliquant (`file://`). Toujours servir le dossier avec `python3 -m http.server 8000` puis ouvrir http://localhost:8000.
- Les données se chargent avec `<script src="restos.js">`.
- Carte : Leaflet 1.9.4 avec le fond **CARTO Dark Matter** : `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png?key=<CARTO_KEY>` (sous-domaines `abcd`). Attribution visible obligatoire, avec liens : « © OpenStreetMap contributors, © CARTO ». Charger les librairies depuis cdnjs.cloudflare.com.
- Clé CARTO : elle est dans `config.js`, qui définit `const CARTO_KEY` et est chargé avec `<script src="config.js">` avant le script principal. `config.js` est ignoré par git. Ne jamais afficher, copier ni écrire la clé en dur ailleurs (code, commits, messages, journaux). `config.example.js` sert de modèle. Si la clé manque, l'app affiche un message clair au lieu d'une carte vide.
- Interface en thème sombre (noir et gris foncé, texte clair), épurée : seulement l'essentiel. Tout nouvel élément (panneaux, champs, popups, contrôles Leaflet) doit suivre ce thème. Texte : 14px minimum (13px pour les descriptions des popups), gris secondaire `#a3a3a3` ou plus clair.
- Téléphone : tout est dans un seul bloc `@media` sous 640px. Zones cliquables d'au moins 44px de haut.
- Il y a environ 3 500 points : utiliser un regroupement (Leaflet.markercluster) pour garder la carte fluide.
- Interface en français (Québec, par défaut), anglais et espagnol. Tous les textes sont dans `langues.js` : tout nouveau texte doit y être ajouté dans les trois langues. Au démarrage : dernier choix mémorisé (`localStorage`, clé `langue`), sinon `navigator.language`, sinon français. Elle se change avec le sélecteur FR / EN / ES de la barre du haut.

## Données

Source : portail de données ouvertes de la Ville de Montréal (« Inspections des aliments et contrevenants » joint à « Établissements alimentaires » par `business_id`). Les données sont déjà préparées dans `restos.js` par `preparer_donnees.py`. Ne pas modifier `restos.js` à la main : relancer le script.

`restos.js` définit deux constantes globales :

```js
const DESCRIPTIONS = ["texte de l'infraction", ...]; // 67 textes uniques
const RESTOS = [
  {
    id: 532,                    // business_id de la Ville
    nom: "MARCHE MADHUBON",
    adresse: "530 Av. Ogilvy, Montréal, Québec",
    categorie: "Boucherie-épicerie",
    statut: "Ouvert",           // Ouvert | Fermé | Fermé changement d'exploitant | Sous inspection fédérale
    lat: 45.52, lng: -73.62,
    total: 2000,                // total des amendes en $
    condamnations: [            // triées de la plus récente à la plus ancienne
      { date: "2024-09-25", jugement: "2025-09-17", montant: 2000, desc: 12 } // desc = index dans DESCRIPTIONS
    ]
  }
];
```

Chiffres : 3 509 établissements sur la carte, dont environ 1 366 ouverts. Les condamnations vont de 2011 à 2026.

Lien partageable : `#resto=ID` (`id` = business_id) ouvre ce resto au chargement et ajuste les filtres au besoin.

## Mise en garde à respecter dans l'interface

Ces données listent seulement les établissements **condamnés**, pas toutes les inspections. Un resto absent de la carte n'est pas forcément propre. L'app ne doit jamais présenter ça comme une « note de salubrité ». Afficher une courte mention à cet effet (sur téléphone, elle est repliée derrière le bouton (i)).

Le crédit « Source : Ville de Montréal (CC BY 4.0) » du panneau info est exigé par la licence des données : ne pas le retirer.

## Fichiers

- `index.html` : l'app
- `favicon.svg` : icône de l'onglet
- `README.md` : présentation publique du projet
- `config.js` : clé CARTO locale, ignorée par git (ne jamais afficher ni recopier son contenu)
- `config.example.js` : modèle de `config.js` (`const CARTO_KEY = "ta-cle-ici";`)
- `.gitignore` : contient `config.js`
- `langues.js` : textes de l'interface (`TEXTES`) et traductions des données (`TRADUCTIONS`, clé = texte français exact de `restos.js`, repli sur le français)
- `restos.js` : données générées, ne pas éditer
- `preparer_donnees.py` : `python3 preparer_donnees.py businesses.csv violations.csv` regénère `restos.js`

## Façon de travailler

- Avancer par petites étapes qui marchent. Après chaque étape, me dire quoi tester dans le navigateur (via http://localhost:8000).
- Garder le code simple et lisible, commenté en français.
- Échapper le texte des données avant de l'injecter dans du HTML.
