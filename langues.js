// Textes de l'app en français, anglais et espagnol.
// - TEXTES : l'interface (chargé avant le script principal de index.html)
// - TRADUCTIONS : les textes qui viennent des données (statuts, catégories,
//   infractions). La clé est le texte français exact de restos.js : si une
//   traduction manque après une mise à jour des données, l'app affiche le français.
// Les traductions des infractions ne sont pas officielles.

const TEXTES = {
  fr: {
    locale: "fr-CA",
    recherche: "Nom ou adresse",
    rechercheAide: "Rechercher un nom ou une adresse",
    compteur: "Établissements affichés",
    resultats: "Résultats",
    aucunResultat: "Aucun établissement condamné trouvé",
    classement: "Pires établissements",
    critereClassement: "Par total des amendes",
    partager: "Partager",
    lienCopie: "Lien copié",
    lienErreur: "Copie impossible. Le lien est dans la barre d'adresse.",
    filtresAjustes: "Filtres ajustés pour afficher cet établissement.",
    statut: "Statut",
    ouverts: "Ouverts",
    tous: "Tous",
    periode: "Période",
    an1: "1 an", an2: "2 ans", an5: "5 ans", tout: "Tout",
    // Clé = nombre de mois; affiché dans le popup quand des condamnations sont cachées
    libellesPeriode: { 12: "12 derniers mois", 24: "2 dernières années", 60: "5 dernières années", 0: "tout l'historique" },
    autourDeMoi: "Autour de moi",
    langue: "Langue",
    fermer: "Fermer",
    legende: "Condamnations dans la période",
    pale: "pâle : fermé",
    aPropos: "À propos des données",
    avertissement: "Seulement les établissements <strong>condamnés</strong> en vertu de la Loi sur les produits alimentaires. Ce n'est pas une note de salubrité&nbsp;: un établissement absent n'est pas forcément sans reproche.",
    traduction: "", // rien à préciser : les données sont en français
    aJour: "Données à jour au {date}",
    source: "Source&nbsp;: <a href='https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants' target='_blank' rel='noopener'>Ville de Montréal</a> (<a href='https://creativecommons.org/licenses/by/4.0/deed.fr' target='_blank' rel='noopener'>CC BY 4.0</a>), données adaptées",
    cleTitre: "Fond de carte indisponible",
    cleTexte: "La clé CARTO est introuvable. Copiez <code>config.example.js</code> en <code>config.js</code> et inscrivez-y votre clé, puis rechargez la page.",
    zoomAvant: "Zoom avant",
    zoomArriere: "Zoom arrière",
    condamnation: "condamnation",
    condamnations: "condamnations",
    ici: "Vous êtes ici · cercle de 500 m",
    geoAbsente: "Votre navigateur ne permet pas la géolocalisation.",
    geoRefusee: "Localisation refusée. Autorisez l'accès à votre position dans les réglages du navigateur, puis réessayez.",
    geoIntrouvable: "Position introuvable. Vérifiez que la localisation est activée sur votre appareil.",
    geoDelai: "La localisation a pris trop de temps. Réessayez dans un endroit avec un meilleur signal.",
    geoErreur: "Impossible d'obtenir votre position."
  },
  en: {
    locale: "en-CA",
    recherche: "Name or address",
    rechercheAide: "Search for a name or address",
    compteur: "Establishments shown",
    resultats: "Results",
    aucunResultat: "No convicted establishment found",
    classement: "Worst offenders",
    critereClassement: "By total fines",
    partager: "Share",
    lienCopie: "Link copied",
    lienErreur: "Couldn't copy. The link is in the address bar.",
    filtresAjustes: "Filters adjusted to show this establishment.",
    statut: "Status",
    ouverts: "Open",
    tous: "All",
    periode: "Period",
    an1: "1 yr", an2: "2 yrs", an5: "5 yrs", tout: "All time",
    libellesPeriode: { 12: "last 12 months", 24: "last 2 years", 60: "last 5 years", 0: "all time" },
    autourDeMoi: "Near me",
    langue: "Language",
    fermer: "Close",
    legende: "Convictions in the period",
    pale: "faded: closed",
    aPropos: "About the data",
    avertissement: "Only establishments <strong>convicted</strong> under Québec's Food Products Act. This is not a cleanliness rating: an establishment that isn't shown doesn't necessarily have a clean record.",
    traduction: "Offence descriptions are unofficial translations from French.",
    aJour: "Data current to {date}",
    source: "Source: <a href='https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants' target='_blank' rel='noopener'>Ville de Montréal</a> (<a href='https://creativecommons.org/licenses/by/4.0/deed.en' target='_blank' rel='noopener'>CC BY 4.0</a>), adapted data",
    cleTitre: "Base map unavailable",
    cleTexte: "The CARTO key is missing. Copy <code>config.example.js</code> to <code>config.js</code>, add your key, then reload the page.",
    zoomAvant: "Zoom in",
    zoomArriere: "Zoom out",
    condamnation: "conviction",
    condamnations: "convictions",
    ici: "You are here · 500 m circle",
    geoAbsente: "Your browser doesn't support geolocation.",
    geoRefusee: "Location access denied. Allow access to your location in your browser settings, then try again.",
    geoIntrouvable: "Location not found. Check that location services are turned on for your device.",
    geoDelai: "Finding your location took too long. Try again somewhere with a better signal.",
    geoErreur: "Unable to get your location."
  },
  es: {
    locale: "es-MX",
    recherche: "Nombre o dirección",
    rechercheAide: "Buscar un nombre o una dirección",
    compteur: "Establecimientos mostrados",
    resultats: "Resultados",
    aucunResultat: "No se encontró ningún establecimiento condenado",
    classement: "Peores establecimientos",
    critereClassement: "Por total de multas",
    partager: "Compartir",
    lienCopie: "Enlace copiado",
    lienErreur: "No se pudo copiar. El enlace está en la barra de direcciones.",
    filtresAjustes: "Filtros ajustados para mostrar este establecimiento.",
    statut: "Estado",
    ouverts: "Abiertos",
    tous: "Todos",
    periode: "Período",
    an1: "1 año", an2: "2 años", an5: "5 años", tout: "Todo",
    libellesPeriode: { 12: "últimos 12 meses", 24: "últimos 2 años", 60: "últimos 5 años", 0: "todo el historial" },
    autourDeMoi: "Cerca de mí",
    langue: "Idioma",
    fermer: "Cerrar",
    legende: "Condenas en el período",
    pale: "pálido: cerrado",
    aPropos: "Acerca de los datos",
    avertissement: "Solo los establecimientos <strong>condenados</strong> en virtud de la Ley de productos alimentarios de Quebec. No es una calificación de salubridad: que un establecimiento no aparezca no significa que no tenga faltas.",
    traduction: "Las descripciones de las infracciones son traducciones no oficiales del francés.",
    aJour: "Datos actualizados al {date}",
    source: "Fuente: <a href='https://donnees.montreal.ca/dataset/inspection-aliments-contrevenants' target='_blank' rel='noopener'>Ville de Montréal</a> (<a href='https://creativecommons.org/licenses/by/4.0/deed.es' target='_blank' rel='noopener'>CC BY 4.0</a>), datos adaptados",
    cleTitre: "Mapa base no disponible",
    cleTexte: "No se encontró la clave de CARTO. Copie <code>config.example.js</code> como <code>config.js</code>, escriba su clave y vuelva a cargar la página.",
    zoomAvant: "Acercar",
    zoomArriere: "Alejar",
    condamnation: "condena",
    condamnations: "condenas",
    ici: "Usted está aquí · círculo de 500 m",
    geoAbsente: "Su navegador no permite la geolocalización.",
    geoRefusee: "Ubicación denegada. Autorice el acceso a su ubicación en los ajustes del navegador y vuelva a intentarlo.",
    geoIntrouvable: "No se encontró su ubicación. Verifique que la localización esté activada en su dispositivo.",
    geoDelai: "La localización tardó demasiado. Vuelva a intentarlo en un lugar con mejor señal.",
    geoErreur: "No se pudo obtener su ubicación."
  }
};

const TRADUCTIONS = {
  "Ouvert": {
    en: "Open",
    es: "Abierto"
  },
  "Fermé": {
    en: "Closed",
    es: "Cerrado"
  },
  "Fermé changement d'exploitant": {
    en: "Closed, change of operator",
    es: "Cerrado por cambio de operador"
  },
  "Sous inspection fédérale": {
    en: "Under federal inspection",
    es: "Bajo inspección federal"
  },
  "Restaurant": {
    en: "Restaurant",
    es: "Restaurante"
  },
  "Hôpital": {
    en: "Hospital",
    es: "Hospital"
  },
  "Boucherie": {
    en: "Butcher shop",
    es: "Carnicería"
  },
  "Épicerie avec préparation": {
    en: "Grocery store with food preparation",
    es: "Tienda de comestibles con preparación"
  },
  "Supermarché": {
    en: "Supermarket",
    es: "Supermercado"
  },
  "Boucherie-épicerie": {
    en: "Butcher shop and grocery store",
    es: "Carnicería y tienda de comestibles"
  },
  "Poissonnerie": {
    en: "Fish shop",
    es: "Pescadería"
  },
  "Boulangerie": {
    en: "Bakery",
    es: "Panadería"
  },
  "Garderie": {
    en: "Daycare",
    es: "Guardería"
  },
  "Casse-croûte": {
    en: "Snack bar",
    es: "Cafetería de comida rápida"
  },
  "Restaurant mets pour emporter": {
    en: "Takeout restaurant",
    es: "Restaurante de comida para llevar"
  },
  "Restaurant service rapide": {
    en: "Fast-food restaurant",
    es: "Restaurante de servicio rápido"
  },
  "Cafétéria institution d'enseignement": {
    en: "School cafeteria",
    es: "Cafetería de institución educativa"
  },
  "Épicerie": {
    en: "Grocery store",
    es: "Tienda de comestibles"
  },
  "Traiteur": {
    en: "Caterer",
    es: "Servicio de banquetes"
  },
  "Cafétéria": {
    en: "Cafeteria",
    es: "Cafetería"
  },
  "Pâtisserie/Boulangerie": {
    en: "Pastry shop/Bakery",
    es: "Pastelería/Panadería"
  },
  "Brasserie": {
    en: "Brasserie",
    es: "Cervecería"
  },
  "Usine de produits marins": {
    en: "Seafood plant",
    es: "Planta de productos marinos"
  },
  "Résidence de personnes âgées": {
    en: "Seniors' residence",
    es: "Residencia para personas mayores"
  },
  "Charcuterie": {
    en: "Delicatessen",
    es: "Charcutería"
  },
  "Local de préparation": {
    en: "Food preparation premises",
    es: "Local de preparación"
  },
  "Centre d'accueil": {
    en: "Residential care centre",
    es: "Centro de acogida"
  },
  "Charcuterie/fromage": {
    en: "Delicatessen/Cheese shop",
    es: "Charcutería/Quesería"
  },
  "Magasin à rayons": {
    en: "Department store",
    es: "Tienda departamental"
  },
  "Pâtisserie-dépôt": {
    en: "Pastry outlet",
    es: "Punto de venta de pastelería"
  },
  "Organisme d'aide alimentaire": {
    en: "Food assistance organization",
    es: "Organización de ayuda alimentaria"
  },
  "Bar salon, taverne": {
    en: "Bar, tavern",
    es: "Bar, taberna"
  },
  "Aliments naturels": {
    en: "Natural foods",
    es: "Alimentos naturales"
  },
  "Bar laitier saisonnier": {
    en: "Seasonal ice cream shop",
    es: "Heladería de temporada"
  },
  "Produits à base de protéines végétales": {
    en: "Plant-based protein products",
    es: "Productos a base de proteínas vegetales"
  },
  "Distributeur en gros de produits mixtes": {
    en: "Wholesale distributor, mixed products",
    es: "Distribuidor mayorista de productos mixtos"
  },
  "Usine produit autre": {
    en: "Plant, other products",
    es: "Planta de otros productos"
  },
  "Événements spéciaux": {
    en: "Special events",
    es: "Eventos especiales"
  },
  "Usine de produits laitiers": {
    en: "Dairy plant",
    es: "Planta de productos lácteos"
  },
  "Distributeur en gros de produits carnés": {
    en: "Wholesale distributor, meat products",
    es: "Distribuidor mayorista de productos cárnicos"
  },
  "Noix et arachides": {
    en: "Nuts and peanuts",
    es: "Nueces y cacahuates"
  },
  "Kiosque": {
    en: "Kiosk",
    es: "Quiosco"
  },
  "Bar laitier": {
    en: "Ice cream shop",
    es: "Heladería"
  },
  "Camion-cuisine": {
    en: "Food truck",
    es: "Camión de comida"
  },
  "Entrepôt de produits mixtes": {
    en: "Warehouse, mixed products",
    es: "Almacén de productos mixtos"
  },
  "Confiserie/chocolaterie": {
    en: "Candy/Chocolate shop",
    es: "Confitería/Chocolatería"
  },
  "Marché public": {
    en: "Public market",
    es: "Mercado público"
  },
  "Dans le cas d'un produit congelé, la température interne et ambiante doit être d'au plus -18C. Dans le cas d'un produit non congelé, la température doit être supérieure au point de congélation du produit.": {
    en: "Frozen products must be kept at an internal and ambient temperature of -18°C or lower. Products that are not frozen must be kept above their freezing point.",
    es: "Los productos congelados deben mantenerse a una temperatura interna y ambiente de -18 °C como máximo. Los productos no congelados deben mantenerse por encima de su punto de congelación."
  },
  "Dans les locaux où s'effectue la découpe, le désossement, le hachage, le saumurage et la préparation des viandes, la température doit être d'au plus 10ºC.": {
    en: "In rooms where meat is cut, deboned, ground, brined or prepared, the temperature must be 10°C or lower.",
    es: "En los locales donde se corta, deshuesa, pica, sala en salmuera o prepara carne, la temperatura debe ser de 10 °C como máximo."
  },
  "Dans un lieu ou un véhicule, les produits non emballés doivent être placés dans des récipients ou contenants à l'exception des fruits et légumes frais lors de leur récolte. Le lieu doit être muni de supports de rangement sur lesquels les récipients ou contenants de produits doivent être entreposés de façon à ne pas entrer en contact avec le plancher. Les supports de rangement doivent être à une hauteur minimale du plancher de 10 cm dans le cas de supports fixes et de 8 cm dans le cas de supports amovibles.": {
    en: "In premises or a vehicle, unpackaged products must be placed in receptacles or containers, except fresh fruits and vegetables at the time of harvest. The premises must have storage supports on which product receptacles or containers are stored so that they do not touch the floor. Storage supports must be at least 10 cm above the floor if fixed and 8 cm if removable.",
    es: "En un lugar o vehículo, los productos sin envasar deben colocarse en recipientes o contenedores, excepto las frutas y verduras frescas en el momento de su cosecha. El lugar debe tener soportes de almacenamiento sobre los cuales se coloquen los recipientes o contenedores de productos de modo que no toquen el piso. Los soportes deben estar a una altura mínima del piso de 10 cm si son fijos y de 8 cm si son removibles."
  },
  "Dans un local ou véhicule utilisé pour la préparation de produits; les planchers doivent être non absorbants, lavables, sans fissures et exempts de bran de scie, de carton, de sel ou de toute matière sèche ou humide.": {
    en: "In premises or a vehicle used to prepare products, floors must be non-absorbent, washable, free of cracks and free of sawdust, cardboard, salt or any dry or wet matter.",
    es: "En un local o vehículo utilizado para preparar productos, los pisos deben ser no absorbentes, lavables, sin grietas y estar libres de aserrín, cartón, sal o cualquier materia seca o húmeda."
  },
  "Dans un local ou véhicule utilisé pour la préparation de produits; les portes, fenêtres, moustiquaires et bouches d'aération doivent être ajustées de façon à empêcher l'entrée de toute espèce d'animaux y compris les insectes et rongeurs.": {
    en: "In premises or a vehicle used to prepare products, doors, windows, screens and air vents must be fitted so as to keep out all animals, including insects and rodents.",
    es: "En un local o vehículo utilizado para preparar productos, las puertas, ventanas, mosquiteros y bocas de ventilación deben estar ajustados de modo que impidan la entrada de todo tipo de animales, incluidos insectos y roedores."
  },
  "Dans un local ou véhicule utilisé pour la préparation de produits; les portes, murs et plafonds doivent être lavables, lisses, non en état ou en voie de putréfaction et exempts d'aspérités ou d'écailles.": {
    en: "In premises or a vehicle used to prepare products, doors, walls and ceilings must be washable, smooth, not decayed or decaying, and free of rough spots or flaking.",
    es: "En un local o vehículo utilizado para preparar productos, las puertas, paredes y techos deben ser lavables, lisos, no estar en estado o en proceso de putrefacción y no presentar asperezas ni descamaciones."
  },
  "Dans un local, une aire ou un véhicule utilisé pour la préparation des produits personne ne peut y faire usage de tabac.": {
    en: "No one may use tobacco in premises, an area or a vehicle used to prepare products.",
    es: "Nadie puede consumir tabaco en un local, un área o un vehículo utilizado para preparar productos."
  },
  "Est passible de l'amende prévue au premier alinéa quiconque entrave ou tente d'entraver de quelque façon que ce soit le travail d'une personne autorisée ou d'un enquêteur dans l'exercice de ses fonctions notamment en l'induisant en erreur ou en tentant de le faire, en le molestant, l'intimidant, le gênant ou en l'injuriant ou, dans le cas d'une personne autorisée, en refusant ou en négligeant d'obéir à un ordre qu'elle est autorisée à émettre en vertu de la présente loi ou de ses règlements.": {
    en: "Anyone who hinders or attempts to hinder in any way the work of an authorized person or an investigator in the performance of their duties is liable to the fine set out in the first paragraph, in particular by misleading or attempting to mislead them, by molesting, intimidating, obstructing or insulting them or, in the case of an authorized person, by refusing or neglecting to obey an order that person is authorized to give under this Act or its regulations.",
    es: "Se expone a la multa prevista en el primer párrafo quien obstaculice o intente obstaculizar de cualquier manera el trabajo de una persona autorizada o de un investigador en el ejercicio de sus funciones, en particular induciéndolo o intentando inducirlo a error, agrediéndolo, intimidándolo, estorbándolo o insultándolo o, en el caso de una persona autorizada, negándose a obedecer u omitiendo obedecer una orden que esté autorizada a dar en virtud de esta ley o de sus reglamentos."
  },
  "Est prohibée toute falsification du produit, toute modification frauduleuse de la composition, de la qualité ou de la quantité du produit, toute opération tendant à masquer la mauvaise qualité du produit, à le présenter sous une apparence trompeuse ou à fausser le résultat du pesage, mesurage ou de l'analyse du produit, toute indication frauduleuse tendant à faire croire à un contrôle officiel qui n'a pas eu lieu": {
    en: "The following are prohibited: any adulteration of the product; any fraudulent change to its composition, quality or quantity; any operation intended to mask the product's poor quality, give it a deceptive appearance or distort the results of its weighing, measurement or analysis; and any fraudulent indication suggesting an official inspection that did not take place.",
    es: "Se prohíbe toda adulteración del producto, toda modificación fraudulenta de su composición, calidad o cantidad, toda operación destinada a ocultar la mala calidad del producto, a presentarlo con una apariencia engañosa o a falsear el resultado de su pesaje, medición o análisis, y toda indicación fraudulenta que haga creer en un control oficial que no tuvo lugar."
  },
  "Est prohibée toute tromperie ou tentative de tromperie, toute déclaration ou indication fausse, inexacte ou trompeuse, sous quelque forme et par quelque moyen que ce soit: a) sur la nature, l'état, la composition, l'identité, la provenance, l'origine, l'utilisation, la destination, la qualité, la quantité, la valeur, le prix ou une particularité du produit;  b) sur le lieu, la date ou les procédés de préparation, fabrication, conservation ou conditionnement du produit; c) sur le mode d'emploi ou de conservation du produit; d)  sur l'identité, les qualités ou aptitudes du producteur, préparateur, fabricant, conserveur, conditionneur, distributeur ou de l'agent de vente ou de livraison du produit.": {
    en: "Any deception or attempted deception and any false, inaccurate or misleading statement or indication, in any form and by any means, is prohibited: a) on the nature, state, composition, identity, source, origin, use, destination, quality, quantity, value, price or a particular feature of the product; b) on the place, date or methods of preparation, manufacture, preservation or packaging of the product; c) on the directions for using or preserving the product; d) on the identity, qualities or abilities of the product's producer, preparer, manufacturer, preserver, packer, distributor, or sales or delivery agent.",
    es: "Se prohíbe todo engaño o intento de engaño y toda declaración o indicación falsa, inexacta o engañosa, en cualquier forma y por cualquier medio: a) sobre la naturaleza, el estado, la composición, la identidad, la procedencia, el origen, la utilización, el destino, la calidad, la cantidad, el valor, el precio o una particularidad del producto; b) sobre el lugar, la fecha o los procedimientos de preparación, fabricación, conservación o acondicionamiento del producto; c) sobre el modo de empleo o de conservación del producto; d) sobre la identidad, las cualidades o las aptitudes del productor, preparador, fabricante, conservador, acondicionador, distribuidor o agente de venta o de entrega del producto."
  },
  "Hygiène du manipulateur": {
    en: "Food handler hygiene",
    es: "Higiene del manipulador de alimentos"
  },
  "Il est interdit d'entraver le travail d'une personne autorisée dans l'exercice de ses fonctions, de l'induire en erreur ou de tenter de le faire, de négliger ou de refuser de lui obéir. Cette personne doit, sur demande, s'identifier et exhiber un certificat, signé par le ministre, attestant sa qualité.": {
    en: "It is prohibited to hinder an authorized person in the performance of their duties, to mislead or attempt to mislead them, or to neglect or refuse to obey them. On request, that person must identify themselves and show a certificate of authority signed by the Minister.",
    es: "Se prohíbe obstaculizar el trabajo de una persona autorizada en el ejercicio de sus funciones, inducirla o intentar inducirla a error, u omitir obedecerla o negarse a ello. Esa persona debe, si se le solicita, identificarse y mostrar un certificado firmado por el ministro que acredite su calidad."
  },
  "Il est interdit dans un établissement de distribuer sur place, pour emporter ou par livraison, les articles à usage unique suivants: barquette #6, Assiette #6, Contenant et couvercle #6, Couvercle de tasse ou verre #6, Tasse ou verre, Bâtonnet, Paille, Ustensile #1, #2, ,3, #4, #5, #6, #7.": {
    en: "Establishments may not distribute the following single-use items for eating in, takeout or delivery: #6 tray, #6 plate, #6 container and lid, #6 cup or glass lid, cup or glass, stir stick, straw, utensil #1, #2, #3, #4, #5, #6, #7.",
    es: "Se prohíbe en un establecimiento distribuir, para consumo en el lugar, para llevar o para entrega, los siguientes artículos de un solo uso: bandeja n.º 6, plato n.º 6, recipiente y tapa n.º 6, tapa de taza o vaso n.º 6, taza o vaso, palito para revolver, popote, utensilio n.º 1, 2, 3, 4, 5, 6 y 7."
  },
  "Il est interdit dans un établissement de distribuer sur place, pour emporter ou par livraison, un article à usage unique fabriqué à partir de plastique dégradable (code d'identification #7).": {
    en: "Establishments may not distribute, for eating in, takeout or delivery, a single-use item made from degradable plastic (identification code #7).",
    es: "Se prohíbe en un establecimiento distribuir, para consumo en el lugar, para llevar o para entrega, un artículo de un solo uso fabricado con plástico degradable (código de identificación n.º 7)."
  },
  "Il est prohibé à l'exploitant d'un atelier de préparation, de conditionnement ou de transformation, pour fins de vente en gros, de viandes ou aliments carnés destinés à la consommation humaine, de détenir ou d'utiliser des viandes ou aliments carnés à moins que lors de leur entrée à son établissement, ces produits ne portent l'estampille prévue et apposée conformément à l'article 6.5.2.6 ou qu'ils ne soient placés dans un emballage portant la reproduction de l'estampille ou une étiquette ou vignette.": {
    en: "The operator of a plant that prepares, packages or processes meat or meat-based food for human consumption, for wholesale, may not possess or use meat or meat-based food unless, on arrival at the establishment, the products bear the required stamp applied in accordance with section 6.5.2.6 or are in packaging bearing a reproduction of the stamp, or a label or sticker.",
    es: "Se prohíbe al operador de un taller de preparación, acondicionamiento o transformación, para la venta al por mayor, de carnes o alimentos cárnicos destinados al consumo humano, poseer o utilizar carnes o alimentos cárnicos a menos que, al entrar en su establecimiento, lleven el sello previsto y colocado conforme al artículo 6.5.2.6 o estén en un envase que lleve la reproducción del sello o una etiqueta o viñeta."
  },
  "Il est prohibé à un détaillant qui fait, même occasionnellement, de la vente en gros à un restaurateur de détenir ou d'utiliser, pour quelque destination que ce soit, des viandes ou aliments carnés à moins que, lors de leur entrée à son établissement, ils ne portent l'estampille prévue et apposée conformément à l'article 6.5.2.6 ou qu'ils ne soient placés dans un emballage portant la reproduction de l'estampille ou une étiquette ou vignette reproduisant l'estampille.": {
    en: "A retailer who sells wholesale to a restaurant operator, even occasionally, may not possess or use meat or meat-based food for any purpose unless, on arrival at the establishment, it bears the required stamp applied in accordance with section 6.5.2.6 or is in packaging bearing a reproduction of the stamp, or a label or sticker reproducing the stamp.",
    es: "Se prohíbe a un minorista que venda al por mayor a un restaurador, aunque sea ocasionalmente, poseer o utilizar, para cualquier destino, carnes o alimentos cárnicos a menos que, al entrar en su establecimiento, lleven el sello previsto y colocado conforme al artículo 6.5.2.6 o estén en un envase que lleve la reproducción del sello o una etiqueta o viñeta que lo reproduzca."
  },
  "L'eau utilisée pour la préparation et la conservation des aliments ainsi que pour le lavage des équipements entrant en contact direct avec les produits doit être de l'eau potable.": {
    en: "Water used to prepare and preserve food and to wash equipment that comes into direct contact with products must be potable.",
    es: "El agua utilizada para preparar y conservar los alimentos y para lavar los equipos que entran en contacto directo con los productos debe ser potable."
  },
  "L'exploitant  d'un lieu ou d'un véhicule où se fait la préparation de produits destinés à la consommation humaine en vue de la vente ou où est exercée l'activité de restaurateur doit tenir un registre dans lequel il inscrit le nombre de membres de son personnel affectés à la préparation des produits ou au lavage ou au nettoyage du matériel et des équipements en contact avec les produits, y compris la personne chargée du contrôle de l'hygiène et de la salubrité alimentaires dans ce lieu ou véhicule, ainsi que le nom de ceux qui sont titulaires d'une attestation de formation de manipulateur d'aliments ou de gestionnaire d'établissement alimentaire. Il doit conserver ce registre dans le lieu de l'exploitation tant que ces personnes sont membres de son personnel et 12 mois après qu'elles ont cessé de l'être.": {
    en: "The operator of premises or a vehicle where products for human consumption are prepared for sale, or where a restaurant business is carried on, must keep a register showing the number of staff members assigned to preparing products or to washing or cleaning material and equipment that comes into contact with products, including the person in charge of food hygiene and safety in the premises or vehicle, and the names of those who hold a food handler or food establishment manager training certificate. The operator must keep the register on site for as long as these people are staff members and for 12 months after they leave.",
    es: "El operador de un lugar o vehículo donde se preparan productos destinados al consumo humano para su venta, o donde se ejerce la actividad de restaurador, debe llevar un registro en el que anote el número de miembros de su personal asignados a la preparación de los productos o al lavado o la limpieza del material y los equipos en contacto con los productos, incluida la persona encargada del control de la higiene y la salubridad de los alimentos en ese lugar o vehículo, así como el nombre de quienes tienen un certificado de formación de manipulador de alimentos o de gestor de establecimiento alimentario. Debe conservar este registro en el lugar de explotación mientras esas personas sean miembros de su personal y durante 12 meses después de que dejen de serlo."
  },
  "L'exploitant d'une conserverie ou d'un établissement, d'un lieu ou d'un véhicule où l'on prépare, conditionne, transforme, emballe, entrepose, débarque, reçoit, donne à des fins promotionnelles, met en vente ou vend des produits ou détient des produits en vue de la vente ou de la fourniture de services moyennant rémunération ou du don à des fins promotionnelles, doit maintenir la conserverie, l'établissement, le lieu, les locaux, le véhicule et le matériel propres. Cet exploitant doit empêcher que l'aménagement des installations, l'exécution des opérations de préparation, de conditionnement ou de transformation des produits, leur entreposage ou l'exécution de toute autre opération ou l'utilisation du matériel soient susceptibles d'affecter la salubrité des produits ou les conditions sanitaires de l'exploitation.": {
    en: "The operator of a cannery, or of an establishment, premises or vehicle where products are prepared, packaged, processed, wrapped, stored, unloaded, received, given away for promotional purposes, offered for sale or sold, or where products are held for sale, for the provision of services for remuneration or to be given away for promotional purposes, must keep the cannery, establishment, premises, rooms, vehicle and material clean. The operator must ensure that the layout of the facilities, the preparation, packaging, processing or storage of products, any other operation, or the use of the material is not likely to affect the safety of the products or the sanitary conditions of the operation.",
    es: "El operador de una fábrica de conservas, o de un establecimiento, lugar o vehículo donde se preparan, acondicionan, transforman, envasan, almacenan, desembarcan, reciben, regalan con fines promocionales, ponen a la venta o venden productos, o donde se tienen productos para la venta, para la prestación de servicios remunerados o para regalarlos con fines promocionales, debe mantener limpios la fábrica, el establecimiento, el lugar, los locales, el vehículo y el material. Debe impedir que la disposición de las instalaciones, las operaciones de preparación, acondicionamiento o transformación de los productos, su almacenamiento, cualquier otra operación o el uso del material puedan afectar la salubridad de los productos o las condiciones sanitarias de la explotación."
  },
  "L'exploitant doit empêcher que l'aménagement des installations, l'exécution des opérations de préparation, de conditionnement ou de transformation des produits, leur entreposage ou l'exécution de toute autre opération ou l'utilisation du matériel soient susceptiibles d'affecter la salubrité des produits ou les conditions sanitaires de l'exploitation.": {
    en: "The operator must ensure that the layout of the facilities, the preparation, packaging, processing or storage of products, any other operation, or the use of the material is not likely to affect the safety of the products or the sanitary conditions of the operation.",
    es: "El operador debe impedir que la disposición de las instalaciones, las operaciones de preparación, acondicionamiento o transformación de los productos, su almacenamiento, cualquier otra operación o el uso del material puedan afectar la salubridad de los productos o las condiciones sanitarias de la explotación."
  },
  "L'exploitant doit utiliser des lieux, locaux ou véhicules conçus, construits et entretenus de manière à permettre l'exécution des opérations d'une façon hygiénique, à permettre le nettoyage et la désinfection de toutes les surfaces et de manière à ne pas contaminer les produits.": {
    en: "The operator must use premises, rooms or vehicles designed, built and maintained so that operations can be carried out hygienically, all surfaces can be cleaned and disinfected, and products are not contaminated.",
    es: "El operador debe utilizar lugares, locales o vehículos diseñados, construidos y mantenidos de modo que permitan realizar las operaciones de forma higiénica, limpiar y desinfectar todas las superficies y no contaminar los productos."
  },
  "L'exploitant visé doit utiliser du matériel ou des installations en bon état de fonctionnement conçus, construits, fabriqués, entretenus et disposés de manière à fonctionner selon l'usage prévu, à permettre le nettoyage et la désinfection de toutes les surfaces et de manière à ne pas contaminer les produits.": {
    en: "The operator concerned must use material or facilities in good working order that are designed, built, manufactured, maintained and arranged so that they work as intended, all surfaces can be cleaned and disinfected, and products are not contaminated.",
    es: "El operador en cuestión debe utilizar material o instalaciones en buen estado de funcionamiento, diseñados, construidos, fabricados, mantenidos y dispuestos de modo que funcionen según el uso previsto, permitan limpiar y desinfectar todas las superficies y no contaminen los productos."
  },
  "La composition et les particularités du produit doivent être conformes à celles alors prévues pour ce produit sous le régime d'une loi du Québec ou, en l'absence de telle prévision, à celles alors prévues pour ce produit sous le régime de la Loi des aliments et drogues (L.R.C. (1985), c. F-27), de la Loi sur l'inspection des viandes (L.R.C. (1985), 1 er suppl., c. 25) ou de la Loi relative aux aliments du bétail (L.R.C. (1985), c. F-9). Il en est de même de la dénomination et de toute mention qui l'accompagne.": {
    en: "The composition and particular features of the product must comply with those prescribed for it under a Québec statute or, failing that, under the Food and Drugs Act (R.S.C. 1985, c. F-27), the Meat Inspection Act (R.S.C. 1985, 1st Supp., c. 25) or the Feeds Act (R.S.C. 1985, c. F-9). The same applies to the product's name and any accompanying statement.",
    es: "La composición y las particularidades del producto deben ajustarse a las previstas para ese producto en una ley de Quebec o, a falta de ellas, a las previstas en la Ley de alimentos y medicamentos (L.R.C. (1985), c. F-27), la Ley de inspección de carnes (L.R.C. (1985), 1.er supl., c. 25) o la Ley relativa a los alimentos para el ganado (L.R.C. (1985), c. F-9). Lo mismo se aplica a la denominación y a toda mención que la acompañe."
  },
  "La viande hachée doit être exempte de toute trace d'additifs. Le boeuf ou le veau haché doit être exempt de viande de porc.": {
    en: "Ground meat must be free of any trace of additives. Ground beef or veal must be free of pork.",
    es: "La carne picada debe estar libre de todo rastro de aditivos. La carne picada de res o de ternera debe estar libre de carne de cerdo."
  },
  "Le lieu ou le véhicule doit être aéré, ventilé et disposer: d'eau potable courante chaude et froide;  d'un appareil distributeur de savon liquide ou en poudre. La température de l'eau chaude doit être d'au moins 60ºC. Le local, l'aire ou le véhicule utilisé pour la préparation des produits doit, en plus, disposer d'un évier, de serviettes individuelles jetables et être muni d'un système de récupération ou d'évacuation des eaux usées.": {
    en: "The premises or vehicle must be aired and ventilated and have hot and cold running potable water and a liquid or powdered soap dispenser. Hot water must be at least 60°C. The premises, area or vehicle used to prepare products must also have a sink, individual disposable towels and a system to collect or drain waste water.",
    es: "El lugar o vehículo debe estar aireado y ventilado y disponer de agua potable corriente caliente y fría y de un dispensador de jabón líquido o en polvo. La temperatura del agua caliente debe ser de al menos 60 °C. El local, área o vehículo utilizado para preparar los productos debe disponer además de un fregadero, de toallas individuales desechables y de un sistema de recuperación o evacuación de aguas residuales."
  },
  "Le lieu ou le véhicule doit être exempt de contaminants, de polluants, de toute espèce d'animaux y compris les insectes et les rongeurs ou de leurs excréments.": {
    en: "The premises or vehicle must be free of contaminants, pollutants and all animals, including insects and rodents, and their droppings.",
    es: "El lugar o vehículo debe estar libre de contaminantes, sustancias contaminantes del ambiente y todo tipo de animales, incluidos insectos y roedores, así como de sus excrementos."
  },
  "Le lieu ou le véhicule doit être exempt de contaminants, de polluants, de toute espèce d'animaux y compris les insectes et les rongeurs ou de leurs excréments. Malgré le premier alinéa, toute personne qui accède à l'aire de service au public peut être accompagnée d'un chien lui permettant de pallier un handicap. De plus, une personne peur, avec l'autorisation de l'exploitant, être accompagnée d'un chien dans une aire extérieure de service au public.": {
    en: "The premises or vehicle must be free of contaminants, pollutants and all animals, including insects and rodents, and their droppings. Despite the first paragraph, anyone entering the public service area may be accompanied by a dog that helps them compensate for a disability. A person may also, with the operator's permission, be accompanied by a dog in an outdoor public service area.",
    es: "El lugar o vehículo debe estar libre de contaminantes, sustancias contaminantes del ambiente y todo tipo de animales, incluidos insectos y roedores, así como de sus excrementos. No obstante lo dispuesto en el primer párrafo, toda persona que acceda al área de servicio al público puede ir acompañada de un perro que le permita compensar una discapacidad. Además, una persona puede, con la autorización del operador, ir acompañada de un perro en un área exterior de servicio al público."
  },
  "Le permis de catégorie «préparation générale» autorise son titulaire à exploiter un lieu ou un véhicule où se font les opérations de préparation d'aliments en vue de leur vente au détail ou la fourniture de services moyennant rémunération.": {
    en: "A \"general preparation\" permit authorizes its holder to operate premises or a vehicle where food is prepared for retail sale or for the provision of services for remuneration.",
    es: "El permiso de categoría «preparación general» autoriza a su titular a explotar un lugar o vehículo donde se preparan alimentos para su venta al por menor o para la prestación de servicios remunerados."
  },
  "Le produit altérable à la chaleur à l'exception des fruits et légumes frais entiers doit être refroidi sans retard et maintenu constamment à une température interne et ambiante ne dépassant pas 4C jusqu'à sa livraison au consommateur, sauf pendant le temps requis pour l'application d'un procédé de fabrication ou d'un traitement reconnu en industrie alimentaire et qui exige une plus haute température.": {
    en: "Products that can spoil in heat, except fresh whole fruits and vegetables, must be cooled without delay and kept constantly at an internal and ambient temperature of 4°C or lower until delivered to the consumer, except for the time needed for a manufacturing process or treatment recognized in the food industry that requires a higher temperature.",
    es: "Los productos que se alteran con el calor, excepto las frutas y verduras frescas enteras, deben enfriarse sin demora y mantenerse constantemente a una temperatura interna y ambiente que no supere los 4 °C hasta su entrega al consumidor, salvo durante el tiempo necesario para aplicar un procedimiento de fabricación o un tratamiento reconocido en la industria alimentaria que exija una temperatura más alta."
  },
  "Le produit altérable à la chaleur à l'exception des fruits et légumes frais entiers doit être refroidi sans retard et maintenu constamment à une température interne et ambiante ne dépassant pas 4C jusqu'à sa livraison au consommateur, sauf pendant le temps requis pour l'application d'un procédé de fabrication ou d'un traitement reconnu en industrie alimentaire et qui exige une plus haute température. Le produit périssable vendu chaud ou servi chaud au consommateur doit être gardé à une température interne d'au moins 60C jusqu'à sa livraison.\r\n": {
    en: "Products that can spoil in heat, except fresh whole fruits and vegetables, must be cooled without delay and kept constantly at an internal and ambient temperature of 4°C or lower until delivered to the consumer, except for the time needed for a manufacturing process or treatment recognized in the food industry that requires a higher temperature. Perishable products sold or served hot to the consumer must be kept at an internal temperature of at least 60°C until delivered.",
    es: "Los productos que se alteran con el calor, excepto las frutas y verduras frescas enteras, deben enfriarse sin demora y mantenerse constantemente a una temperatura interna y ambiente que no supere los 4 °C hasta su entrega al consumidor, salvo durante el tiempo necesario para aplicar un procedimiento de fabricación o un tratamiento reconocido en la industria alimentaria que exija una temperatura más alta. Los productos perecederos vendidos o servidos calientes al consumidor deben mantenerse a una temperatura interna de al menos 60 °C hasta su entrega."
  },
  "Le produit périssable vendu chaud ou servi chaud au consommateur doit être gardé à une température interne d'au moins 60C jusqu'à sa livraison.": {
    en: "Perishable products sold or served hot to the consumer must be kept at an internal temperature of at least 60°C until delivered.",
    es: "Los productos perecederos vendidos o servidos calientes al consumidor deben mantenerse a una temperatura interna de al menos 60 °C hasta su entrega."
  },
  "Le propriétaire ou l'exploitant d'un restaurant ou d'une entreprise effectuant la préparation d'aliments doit s'assurer que toutes les eaux provenant du restaurant ou de l'entreprise susceptibles d'entrer en contact avec des matières grasses sont, avant d'être déversées dans un ouvrage d'assainissement, traitées par un piège à matières grasses bien entretenu, installé et utilisé.": {
    en: "The owner or operator of a restaurant or food preparation business must ensure that all water from the restaurant or business that is likely to come into contact with grease is treated by a properly maintained, installed and used grease trap before being discharged into a wastewater system.",
    es: "El propietario u operador de un restaurante o de una empresa que prepara alimentos debe asegurarse de que todas las aguas del restaurante o de la empresa que puedan entrar en contacto con grasas sean tratadas, antes de verterse en una obra de saneamiento, mediante una trampa de grasa bien mantenida, instalada y utilizada."
  },
  "Le récurage des surfaces du matériel, de l'équipement, des ustensiles et des contenants qui entrent en contact direct avec les produits doit se faire au moyen d'un instrument ou tampon non métallique.": {
    en: "Surfaces of material, equipment, utensils and containers that come into direct contact with products must be scoured with a non-metallic tool or pad.",
    es: "Las superficies del material, los equipos, los utensilios y los recipientes que entran en contacto directo con los productos deben fregarse con un instrumento o una esponja no metálicos."
  },
  "Le sirop d'érable en petits contenants doit être conforme aux conditions suivantes: a) provenir exclusivement de la sève d'érable ou d'un autre produit de l'érable; b) être propre, sain et comestible; c) être exempt d'odeur ou de goût désagréable ou étranger à l'érable; d) être exempt de goût de bourgeon relié à la présence d'acides aminés; e) être exempt de fermentation et de moisi; f) être exempt de substances organiques visqueuses ou filantes résultant d'une transformation microbiologique; g) avoir une teneur minimale en extraits secs solubles de 66 pourcent à 20ºC mesurée au moyen d'un réfractomètre; h) être d'une catégorie déterminée selon l'annexe 8.A; et i) être de l'une des classes de couleur prescrite au tableau A de l'annexe 8.B.": {
    en: "Maple syrup in small containers must: a) come exclusively from maple sap or another maple product; b) be clean, wholesome and edible; c) be free of any unpleasant odour or taste or any odour or taste foreign to maple; d) be free of any buddy taste related to the presence of amino acids; e) be free of fermentation and mould; f) be free of viscous or ropy organic substances resulting from microbiological change; g) have a minimum soluble solids content of 66 percent at 20°C measured with a refractometer; h) be of a category determined under Schedule 8.A; and i) be of one of the colour classes prescribed in Table A of Schedule 8.B.",
    es: "El jarabe de arce en envases pequeños debe cumplir las siguientes condiciones: a) provenir exclusivamente de la savia de arce o de otro producto del arce; b) ser limpio, sano y comestible; c) no tener olor ni sabor desagradable o ajeno al arce; d) no tener sabor a brote relacionado con la presencia de aminoácidos; e) no presentar fermentación ni moho; f) no contener sustancias orgánicas viscosas o filantes resultantes de una transformación microbiológica; g) tener un contenido mínimo de extractos secos solubles del 66 por ciento a 20 °C, medido con un refractómetro; h) ser de una categoría determinada según el anexo 8.A; e i) ser de una de las clases de color prescritas en el cuadro A del anexo 8.B."
  },
  "Le système d'éclairage doit être pourvu, dans les locaux, aires ou véhicules de préparation et dans les locaux ou aires d'entreposage de produits non emballés et d'entreposage du matériel d'emballage, d'un dispositif protecteur empêchant la contamination des produits ou du matériel d'emballage, en cas de bris des éléments du système.": {
    en: "In premises, areas or vehicles used for preparation, and in rooms or areas used to store unpackaged products or packaging material, the lighting system must have a protective device that prevents contamination of products or packaging material if parts of the system break.",
    es: "En los locales, áreas o vehículos de preparación y en los locales o áreas donde se almacenan productos sin envasar o material de envasado, el sistema de iluminación debe tener un dispositivo protector que impida la contaminación de los productos o del material de envasado si se rompen elementos del sistema."
  },
  "Les aliments décongelés doivent, dans le cas de vente ou détention en vue de vente en cet état, porter directement ou sur leur emballage une indication à l'effet qu'il s'agit d'aliments décongelés.": {
    en: "Thawed food that is sold or held for sale in that state must be marked, directly or on its packaging, as thawed food.",
    es: "Los alimentos descongelados que se vendan o se tengan para la venta en ese estado deben llevar, directamente o en su envase, una indicación de que se trata de alimentos descongelados."
  },
  "Les aliments non emballés et détenus pour fins de vente au détail, sauf les fruits et légumes frais et entiers et les aliments en vrac, doivent être maintenus à l'abri des manipulations du public.": {
    en: "Unpackaged food held for retail sale, except fresh whole fruits and vegetables and bulk food, must be kept out of reach of handling by the public.",
    es: "Los alimentos sin envasar destinados a la venta al por menor, excepto las frutas y verduras frescas enteras y los alimentos a granel, deben mantenerse fuera del alcance de la manipulación del público."
  },
  "Les appareils utilisés à la préparation de la viande hachée sont démontés et nettoyés après chaque jour d'utilisation. Le hachage des viandes doit se faire uniquement dans la chambre froide.": {
    en: "Equipment used to prepare ground meat must be taken apart and cleaned after each day of use. Meat must be ground only in the cold room.",
    es: "Los aparatos utilizados para preparar carne picada deben desmontarse y limpiarse después de cada día de uso. La carne debe picarse únicamente en la cámara fría."
  },
  "Les lieux, véhicules, équipements, matériaux et ustensiles servant à la préparation au conditionnement, à l'entreposage, au transport, à l'étiquetage et au service des produits, ainsi que les autres installations et locaux sanitaires, doivent être propres.": {
    en: "Premises, vehicles, equipment, materials and utensils used to prepare, package, store, transport, label and serve products, as well as other sanitary facilities and rooms, must be clean.",
    es: "Los lugares, vehículos, equipos, materiales y utensilios utilizados para la preparación, el acondicionamiento, el almacenamiento, el transporte, el etiquetado y el servicio de los productos, así como las demás instalaciones y locales sanitarios, deben estar limpios."
  },
  "Les oeufs doivent être classés, emballés et leurs contenants marqués conformément aux dispositions de la présente section et des sections 5.2 à 5.4. Les oeufs doivent être classés dans l'une des catégories de la classification établie à l'annexe 5.A, et ce d'après les normes prescrites à cette annexe pour chacune de ces catégories. Un producteur peut toutefois vendre en détail des oeufs non classés à son établissement pourvu que ces oeufs soient propres et qu'ils ne coulent pas.": {
    en: "Eggs must be graded and packed, and their containers marked, in accordance with this division and Divisions 5.2 to 5.4. Eggs must be graded into one of the categories set out in Schedule 5.A, according to the standards prescribed there for each category. A producer may, however, sell ungraded eggs at retail at their own establishment provided the eggs are clean and not leaking.",
    es: "Los huevos deben clasificarse y envasarse, y sus envases marcarse, conforme a las disposiciones de esta sección y de las secciones 5.2 a 5.4. Los huevos deben clasificarse en una de las categorías establecidas en el anexo 5.A, según las normas prescritas en ese anexo para cada categoría. No obstante, un productor puede vender al por menor huevos sin clasificar en su establecimiento, siempre que estén limpios y no goteen."
  },
  "Les personnes affectées à la préparation des produits, au lavage ou au nettoyage du matériel et de l'équipement doivent ne porter aucun vernis à ongles, ni montres, bagues, boucles d'oreilles ou autres bijoux.": {
    en: "People assigned to preparing products or to washing or cleaning material and equipment must not wear nail polish, watches, rings, earrings or other jewellery.",
    es: "Las personas asignadas a la preparación de los productos o al lavado o la limpieza del material y los equipos no deben llevar esmalte de uñas, relojes, anillos, aretes ni otras joyas."
  },
  "Les personnes affectées à la préparation des produits, au lavage ou au nettoyage du matériel et de l'équipement doivent porter des vêtements propres utilisés exclusivement pour ce travail.": {
    en: "People assigned to preparing products or to washing or cleaning material and equipment must wear clean clothing used only for that work.",
    es: "Las personas asignadas a la preparación de los productos o al lavado o la limpieza del material y los equipos deben usar ropa limpia destinada exclusivamente a ese trabajo."
  },
  "Les personnes affectées à la préparation des produits, au lavage ou au nettoyage du matériel et de l'équipement doivent: porter un bonnet ou une résille propre qui recouvre entièrement les cheveux; porter un couvre-barbe propre qui recouvre entièrement la barbe.": {
    en: "People assigned to preparing products or to washing or cleaning material and equipment must wear a clean cap or hairnet that fully covers the hair, and a clean beard cover that fully covers the beard.",
    es: "Las personas asignadas a la preparación de los productos o al lavado o la limpieza del material y los equipos deben usar un gorro o una redecilla limpios que cubran por completo el cabello y un cubrebarba limpio que cubra por completo la barba."
  },
  "Les personnes qui sont en contact avec les produits ou avec le matériel et les équipements eux-mêmes en contact avec les produits, doivent se laver les mains et avant-bras avec de l'eau chaude et du savon liquide ou en poudre dispensé par un distributeur, après avoir fait usage de tabac, s'être rendues aux salles de toilette, avoir manipulé des aliments crus, avant de commencer le travail et chaque fois qu'il y a risque de contamination pour les produits. Dans un local, une aire ou un véhicule utilisé pour la préparation des produits, les mains doivent être asséchées par des serviettes individuelles qui doivent être jetées après usage et en outre, personne ne peut y faire usage de tabac.": {
    en: "People in contact with products, or with material and equipment that comes into contact with products, must wash their hands and forearms with hot water and liquid or powdered soap from a dispenser after using tobacco, going to the washroom or handling raw food, before starting work, and whenever there is a risk of contaminating products. In premises, an area or a vehicle used to prepare products, hands must be dried with individual towels that are thrown away after use, and no one may use tobacco there.",
    es: "Las personas que están en contacto con los productos, o con el material y los equipos que entran en contacto con ellos, deben lavarse las manos y los antebrazos con agua caliente y jabón líquido o en polvo de un dispensador después de consumir tabaco, de ir al baño o de manipular alimentos crudos, antes de comenzar el trabajo y cada vez que exista un riesgo de contaminación de los productos. En un local, área o vehículo utilizado para preparar los productos, las manos deben secarse con toallas individuales que se desechen después de usarlas y, además, nadie puede consumir tabaco allí."
  },
  "Les prix du lait vendu à un consommateur ne peuvent être inférieurs ni supérieurs à ceux indiqués dans le règlement sur le prix du lait.": {
    en: "The price of milk sold to a consumer may not be lower or higher than the prices set out in the regulation respecting milk prices.",
    es: "El precio de la leche vendida a un consumidor no puede ser inferior ni superior a los indicados en el reglamento sobre el precio de la leche."
  },
  "Les produits marins ne doivent être exposés en dehors de l'installation frigorifique que le temps nécessaire aux opérations de préparation et de coupe. Les produits marins offerts à la vente en détail doivent être placés dans un comptoir réfrigéré à une température qui n'excède pas 4ºC et les produits marins congelés doivent être placés dans un comptoir réfrigéré à une température qui n'excède pas - 18ºC. Les semi-conserves peuvent être placées dans un comptoir réfrigéré à une température qui n'excède pas 10ºC. Les produits marins non emballés et conservés dans un comptoir réfrigéré doivent être à l'abri des manipulations du public. Le comptoir réfrigéré doit également être aménagé de manière à être exempt de toute accumulation d'eau ou d'exsudats.": {
    en: "Marine products may be kept out of refrigeration only for the time needed to prepare and cut them. Marine products offered for retail sale must be placed in a refrigerated counter at 4°C or lower, and frozen marine products in a refrigerated counter at -18°C or lower. Semi-preserves may be placed in a refrigerated counter at 10°C or lower. Unpackaged marine products kept in a refrigerated counter must be out of reach of handling by the public. The refrigerated counter must also be set up so that no water or exudate builds up.",
    es: "Los productos marinos solo pueden estar fuera de la instalación frigorífica el tiempo necesario para su preparación y corte. Los productos marinos ofrecidos para la venta al por menor deben colocarse en un mostrador refrigerado a una temperatura que no supere los 4 °C, y los productos marinos congelados, en un mostrador refrigerado a una temperatura que no supere los -18 °C. Las semiconservas pueden colocarse en un mostrador refrigerado a una temperatura que no supere los 10 °C. Los productos marinos sin envasar conservados en un mostrador refrigerado deben estar fuera del alcance de la manipulación del público. El mostrador refrigerado también debe estar dispuesto de modo que no se acumulen agua ni exudados."
  },
  "Les produits marins non emballés doivent être maintenus à l'abri des manipulations du public.": {
    en: "Unpackaged marine products must be kept out of reach of handling by the public.",
    es: "Los productos marinos sin envasar deben mantenerse fuera del alcance de la manipulación del público."
  },
  "Les surfaces du matériel, de l'équipement, des ustensiles et des contenants qui entrent en contact direct avec les produits, à l'exception des fruits et légumes frais entiers qui ne font pas l'objet de préparation, doivent être faites d'un matériau:  1° qui ne peut être corrodé; résistant aux opérations de lavage, de nettoyage ou de désinfection; 3° non toxique et non en état ou en voie de putréfaction; 4° non absorbant et imperméable; 5° inaltérable par les produits et fabriqué de façon à ne pas altérer les produits. Ces surfaces doivent être exemptes de particules détachables, d'aspérités ou de fissures.": {
    en: "Surfaces of material, equipment, utensils and containers that come into direct contact with products, except fresh whole fruits and vegetables that are not being prepared, must be made of a material that: 1° cannot be corroded; 2° withstands washing, cleaning or disinfection; 3° is non-toxic and not decayed or decaying; 4° is non-absorbent and impermeable; 5° is not altered by products and is made so as not to alter them. These surfaces must be free of loose particles, rough spots or cracks.",
    es: "Las superficies del material, los equipos, los utensilios y los recipientes que entran en contacto directo con los productos, excepto las frutas y verduras frescas enteras que no se preparan, deben ser de un material: 1° que no pueda corroerse; 2° resistente a las operaciones de lavado, limpieza o desinfección; 3° no tóxico y que no esté en estado o en proceso de putrefacción; 4° no absorbente e impermeable; 5° inalterable por los productos y fabricado de modo que no los altere. Estas superficies no deben tener partículas desprendibles, asperezas ni grietas."
  },
  "Les viandes ou aliments carnés congelés soumis à un traitement de décongélation doivent porter directement ou sur leur emballage une indication à l'effet qu'il s'agit de produits décongelés.": {
    en: "Frozen meat or meat-based food that has been thawed must be marked, directly or on its packaging, as thawed.",
    es: "Las carnes o alimentos cárnicos congelados que se sometan a descongelación deben llevar, directamente o en su envase, una indicación de que se trata de productos descongelados."
  },
  "Les viandes ou aliments carnés détenus ou utilisés par un détaillant ne peuvent provenir de l'exploitant d'un atelier de charcuterie pour fins de vente en gros qui ne détient pas le permis visé au paragraphe b du premier alinéa de l'article 9 de la Loi (permis de transformation de produits carnés).": {
    en: "Meat or meat-based food held or used by a retailer may not come from the operator of a wholesale delicatessen meat plant that does not hold the permit referred to in subparagraph b of the first paragraph of section 9 of the Act (meat product processing permit).",
    es: "Las carnes o alimentos cárnicos que un minorista posea o utilice no pueden provenir del operador de un taller de charcutería para la venta al por mayor que no tenga el permiso mencionado en el apartado b del primer párrafo del artículo 9 de la Ley (permiso de transformación de productos cárnicos)."
  },
  "Les viandes ou aliments carnés détenus ou utilisés par un détaillant qui fait, même occasionnellement, de la vente en gros à un restaurateur doivent, quelle que soit leur destination, provenir exclusivement de viandes ou parties d'un animal, à l'état naturel ou transformé, traitées, préparées ou conditionnées dans un abattoir ou un atelier dont l'exploitant est un exploitant autorisé ou dans un atelier enregistré en vertu de la Loi sur l'inspection des viandes.": {
    en: "Meat or meat-based food held or used by a retailer who sells wholesale to a restaurant operator, even occasionally, must, whatever its destination, come exclusively from meat or parts of an animal, natural or processed, that were treated, prepared or packaged in a slaughterhouse or plant whose operator is authorized, or in a plant registered under the Meat Inspection Act.",
    es: "Las carnes o alimentos cárnicos que posea o utilice un minorista que venda al por mayor a un restaurador, aunque sea ocasionalmente, deben, sea cual sea su destino, provenir exclusivamente de carnes o partes de un animal, en estado natural o transformadas, tratadas, preparadas o acondicionadas en un matadero o taller cuyo operador esté autorizado o en un taller registrado en virtud de la Ley de inspección de carnes."
  },
  "Nul ne peut faire emploi sur un produit, son récipient, son étiquette, son emballage, sur un écriteau afférent ou dans un document concernant la publicité, la détention, la manutention ou la mise en circulation d'un produit pour la vente, d'une indication inexacte, fausse, trompeuse ou susceptible de créer chez l'acheteur une confusion sur l'origine, la nature, la catégorie, la classe, la qualité, l'état, la quantité, la composition, la conservation ou l'utilisation sécuritaire du produit. Est assimilée à une indication inexacte, fausse ou trompeuse, l'absence d'indication ou une indication incompréhensible ou illisible sur l'un des éléments mentionnés ci-haut.": {
    en: "No one may use, on a product, its container, label or packaging, on a related sign, or in a document concerning the advertising, possession, handling or circulation of a product for sale, an indication that is inaccurate, false, misleading or likely to confuse the buyer about the origin, nature, category, class, quality, state, quantity, composition, preservation or safe use of the product. The absence of an indication, or an indication that is incomprehensible or illegible, on any of these points is treated as an inaccurate, false or misleading indication.",
    es: "Nadie puede utilizar en un producto, su recipiente, su etiqueta, su envase, en un letrero relacionado o en un documento sobre la publicidad, la tenencia, la manipulación o la puesta en circulación de un producto para la venta, una indicación inexacta, falsa, engañosa o que pueda crear en el comprador una confusión sobre el origen, la naturaleza, la categoría, la clase, la calidad, el estado, la cantidad, la composición, la conservación o el uso seguro del producto. Se considera indicación inexacta, falsa o engañosa la ausencia de indicación, o una indicación incomprensible o ilegible, sobre cualquiera de esos elementos."
  },
  "Nul ne peut préparer, détenir en vue de la vente ou de la fourniture de services moyennant rémunération, recevoir, acheter pour fins de revente, mettre en vente ou en dépôt, vendre, donner à des fins promotionnelles, transporter, faire transporter ou accepter pour transport, tout produit destiné à la consommation humaine qui est impropre à cette consommation, qui est altéré de manière à le rendre impropre à cette consommation, dont l'innocuité n'est pas assurée pour cette consommation ou qui n'est pas conforme aux exigences de la présente loi et des règlements.": {
    en: "No one may prepare, hold for sale or for the provision of services for remuneration, receive, buy for resale, offer for sale or place on consignment, sell, give away for promotional purposes, transport, have transported or accept for transport any product intended for human consumption that is unfit for that purpose, that has deteriorated so as to be unfit for that purpose, whose safety for consumption is not assured, or that does not comply with this Act and the regulations.",
    es: "Nadie puede preparar, tener para la venta o para la prestación de servicios remunerados, recibir, comprar para reventa, poner a la venta o en depósito, vender, regalar con fines promocionales, transportar, hacer transportar o aceptar para transporte ningún producto destinado al consumo humano que no sea apto para ese consumo, que esté alterado de modo que no sea apto para ese consumo, cuya inocuidad para ese consumo no esté garantizada o que no cumpla las exigencias de esta ley y de los reglamentos."
  },
  "Nul ne peut, sans l'assentiment d'une personne autorisée, vendre ou offrir en vente un produit saisi ou confisqué ni enlever ou permettre d'enlever ce produit, son contenant, le bulletin de saisie ou de confiscation, ni enlever ou briser un scellé apposé par une personne autorisée.": {
    en: "No one may, without the consent of an authorized person, sell or offer for sale a seized or confiscated product, remove or allow the removal of the product, its container or the seizure or confiscation notice, or remove or break a seal affixed by an authorized person.",
    es: "Nadie puede, sin el consentimiento de una persona autorizada, vender u ofrecer en venta un producto incautado o confiscado, retirar o permitir que se retire ese producto, su recipiente o el aviso de incautación o de confiscación, ni retirar o romper un sello colocado por una persona autorizada."
  },
  "Nul ne peut, sans être titulaire d'un permis en vigueur, exploiter un atelier de préparation, de conditionnement ou de transformation, pour fins de vente en gros, de viandes ou d'aliments carnés destinés à la consommation humaine.\n": {
    en: "No one may operate a plant that prepares, packages or processes meat or meat-based food for human consumption, for wholesale, without holding a valid permit.",
    es: "Nadie puede, sin ser titular de un permiso vigente, explotar un taller de preparación, acondicionamiento o transformación, para la venta al por mayor, de carnes o alimentos cárnicos destinados al consumo humano."
  },
  "Nul ne peut, sans être titulaire d'un permis en vigueur, exploiter un lieu ou un véhicule où est exercée l'activité de restaurateur.\n": {
    en: "No one may operate premises or a vehicle where a restaurant business is carried on without holding a valid permit.",
    es: "Nadie puede, sin ser titular de un permiso vigente, explotar un lugar o vehículo donde se ejerza la actividad de restaurador."
  },
  "Nul ne peut, sans être titulaire d'un permis en vigueur, exploiter un lieu ou un véhicule où se fait la préparation d'aliments en vue de leur vente au détail ou la fourniture de services moyennant rémunération relatifs à des aliments destinés à la consommation humaine.\n": {
    en: "No one may, without holding a valid permit, operate premises or a vehicle where food is prepared for retail sale or for the provision of services for remuneration relating to food for human consumption.",
    es: "Nadie puede, sin ser titular de un permiso vigente, explotar un lugar o vehículo donde se preparen alimentos para su venta al por menor o para la prestación de servicios remunerados relativos a alimentos destinados al consumo humano."
  },
  "Nul ne peut, sans être titulaire d'un permis en vigueur, exploiter un établissement de préparation ou une conserverie, aux fins de vente en gros, par l'exploitant ou par la personne requérant ses services moyennant rémunération, de produits marins destinés à la consommation humaine.\n": {
    en: "No one may, without holding a valid permit, operate a preparation establishment or cannery for the wholesale, by the operator or by a person using the operator's services for remuneration, of marine products for human consumption.",
    es: "Nadie puede, sin ser titular de un permiso vigente, explotar un establecimiento de preparación o una fábrica de conservas para la venta al por mayor, por el operador o por la persona que contrate sus servicios remunerados, de productos marinos destinados al consumo humano."
  },
  "Obligation de se conformer à un rappel.": {
    en: "Obligation to comply with a recall.",
    es: "Obligación de cumplir con un retiro de productos."
  },
  "Quiconque enfreint une ordonnance prise en vertu d'une disposition de la présente loi ou exerce une activité visée par l'article 9 tout en étant sous le coup d'une suspension ou d'une annulation de son permis en vertu de l'article 15 est passible d'une amende de 10 000$ à 100 000$.": {
    en: "Anyone who violates an order made under a provision of this Act, or who carries on an activity referred to in section 9 while their permit is suspended or cancelled under section 15, is liable to a fine of $10,000 to $100,000.",
    es: "Quien infrinja una orden dictada en virtud de una disposición de esta ley, o ejerza una actividad prevista en el artículo 9 mientras su permiso esté suspendido o anulado en virtud del artículo 15, se expone a una multa de 10 000 $ a 100 000 $."
  },
  "Sous réserve de la section 11.6 et de l'article 11.7.4, il est interdit de détenir, de préparer, d'acheter en vue de la vente, de mettre ou d'offrir en vente ou en dépôt ou de vendre, de servir dans un lieu de consommation, de transporter, de faire transporter ou d'accepter pour une destination quelconque au Québec, un produit laitier cru ou un aliment contenant du lait ou de la crème cru destiné à la consommation humaine, sauf pour lui faire subir l'un des traitements thermiques conformément aux normes prévues à la présente section.": {
    en: "Subject to Division 11.6 and section 11.7.4, it is prohibited to possess, prepare, buy for sale, put or offer for sale or on consignment, sell, serve in a place of consumption, transport, have transported or accept for any destination in Québec a raw dairy product, or a food containing raw milk or cream, intended for human consumption, except to put it through one of the heat treatments that meet the standards in this division.",
    es: "Sin perjuicio de la sección 11.6 y del artículo 11.7.4, se prohíbe poseer, preparar, comprar para la venta, poner u ofrecer en venta o en depósito, vender, servir en un lugar de consumo, transportar, hacer transportar o aceptar para cualquier destino en Quebec un producto lácteo crudo o un alimento que contenga leche o crema crudas destinado al consumo humano, salvo para someterlo a uno de los tratamientos térmicos conforme a las normas previstas en esta sección."
  },
  "Tout produit conditionné en vue de la vente doit porter, en caractères indélébiles, très lisibles et apparents, sur le récipient, l'emballage ou l'enveloppe qui le contient les inscriptions nécessaires pour révéler la nature, l'état, la composition, l'utilisation, la quantité exacte, l'origine et toute particularité du produit; les nom et adresse du fabricant, préparateur, conditionneur, emballeur, fournisseur ou distributeur; le lieu de fabrication, préparation ou conditionnement du produit. L'énumération des composants doit figurer par ordre d'importance décroissant. L'indication de poids doit tenir compte de la perte que peut normalement subir le produit après son conditionnement et être exprimée en poids net.": {
    en: "Every product packaged for sale must bear, in indelible, clearly legible and conspicuous characters on its container, packaging or wrapping, the information needed to show the product's nature, state, composition, use, exact quantity, origin and any particular feature; the name and address of the manufacturer, preparer, packer, packager, supplier or distributor; and the place where the product was manufactured, prepared or packaged. Ingredients must be listed in descending order of importance. The stated weight must account for the loss the product may normally undergo after packaging and be given as net weight.",
    es: "Todo producto acondicionado para la venta debe llevar, en caracteres indelebles, muy legibles y visibles, en el recipiente, el envase o la envoltura que lo contiene, las inscripciones necesarias para revelar la naturaleza, el estado, la composición, la utilización, la cantidad exacta, el origen y toda particularidad del producto; el nombre y la dirección del fabricante, preparador, acondicionador, envasador, proveedor o distribuidor; y el lugar de fabricación, preparación o acondicionamiento del producto. Los componentes deben enumerarse por orden decreciente de importancia. La indicación del peso debe tener en cuenta la pérdida que el producto pueda sufrir normalmente después de su acondicionamiento y expresarse en peso neto."
  },
  "Toute personne qui sollicite un permis doit transmettre sa demande au ministre.\nLe ministre délivre le permis si le requérant remplit les conditions déterminées et verse les droits fixés par règlement.\nAucun permis ne peut être délivré à moins que, de l¿avis du ministre, l¿opération projetée par la personne qui sollicite le permis ne soit désirable dans l¿intérêt public. Le ministre impose, à cette fin, toute condition ou restriction nécessaires qu¿il détermine et les indique au permis.": {
    en: "Anyone applying for a permit must send their application to the Minister. The Minister issues the permit if the applicant meets the conditions and pays the fees set by regulation. No permit may be issued unless, in the Minister's opinion, the operation planned by the applicant is desirable in the public interest. For this purpose, the Minister imposes any necessary condition or restriction the Minister determines and indicates it on the permit.",
    es: "Toda persona que solicite un permiso debe enviar su solicitud al ministro. El ministro expide el permiso si el solicitante cumple las condiciones establecidas y paga los derechos fijados por reglamento. No se puede expedir ningún permiso a menos que, en opinión del ministro, la operación proyectada por el solicitante sea deseable para el interés público. Para ello, el ministro impone toda condición o restricción necesaria que determine y la indica en el permiso."
  },
  "Toute personne tenue de se munir d'un permis ou de s'enregistrer en vertu de la Loi doit tenir des registres et pièces justificatives de ses opérations et les garder à la disposition des inspecteurs. Ces registres et pièces justificatives doivent indiquer: la nature et la quantité des produits achetés ou reçus; la date de leur achat ou réception et, dans le cas des mollusques bivalves marins vivants et pour chaque lot, l'espèce, la date de cueillette ou de récolte et la zone ou le secteur de zone d'où provient ce lot; les nom et adresse du fournisseur et, dans le cas de l'entreposeur, les nom et adresse de l'entrepositaire ainsi que le numéro correspondant à un même lot de produits entreposés avec mention du numéro de l'estampille dans le cas des viandes et aliments carnés en provenance d'un exploitant autorisé.": {
    en: "Anyone required to hold a permit or to register under the Act must keep registers and supporting documents for their operations and make them available to inspectors. These must show: the nature and quantity of products bought or received; the date of purchase or receipt and, for live marine bivalve molluscs and for each lot, the species, the date of gathering or harvest and the zone or zone sector the lot came from; the supplier's name and address and, for a warehouse operator, the name and address of the depositor and the number for each lot of stored products, with the stamp number in the case of meat and meat-based food from an authorized operator.",
    es: "Toda persona obligada a tener un permiso o a registrarse en virtud de la Ley debe llevar registros y comprobantes de sus operaciones y mantenerlos a disposición de los inspectores. Estos deben indicar: la naturaleza y la cantidad de los productos comprados o recibidos; la fecha de su compra o recepción y, en el caso de los moluscos bivalvos marinos vivos y para cada lote, la especie, la fecha de recolección o cosecha y la zona o el sector de zona de donde proviene el lote; el nombre y la dirección del proveedor y, en el caso del almacenista, el nombre y la dirección del depositante, así como el número correspondiente a un mismo lote de productos almacenados, con mención del número del sello en el caso de las carnes y alimentos cárnicos provenientes de un operador autorizado."
  },
  "À compter du 1er janvier 1981, le petit contenant de sirop d'érable d'une capacité supérieure à 60 millilitres, doit porter, sur sa principale surface, en caractères indélébiles, lisibles et apparents conformes à l'annexe 8.C, les inscriptions suivantes: a) la dénomination «sirop d'érable»; b) la désignation de la catégorie précédant, sur la même surface que la dénomination du produit, la désignation de la classe de couleur; c) la désignation de la classe de couleur adjacente à la désignation de la catégorie; d) l'indication exacte de la quantité nette en litres ou, si elle est inférieure à 1 litre, en millilitres; e) l'indication de l'origine; et f) les nom et adresse de l'exploitant d'érablière, du fabricant, préparateur, conditionneur, emballeur, fournisseur ou distributeur. Dans le cas des paragraphes e et f du premier alinéa, les inscriptions requises conformément à cet alinéa peuvent apparaître sur une autre surface que la principale surface.": {
    en: "As of January 1, 1981, small containers of maple syrup with a capacity of more than 60 millilitres must bear on their main surface, in indelible, legible and conspicuous characters complying with Schedule 8.C: a) the name \"sirop d'érable\" (maple syrup); b) the category, placed before the colour class on the same surface as the product name; c) the colour class, next to the category; d) the exact net quantity in litres or, if less than 1 litre, in millilitres; e) the origin; and f) the name and address of the sugar bush operator, manufacturer, preparer, packer, packager, supplier or distributor. The information required under e and f may appear on a surface other than the main one.",
    es: "A partir del 1 de enero de 1981, los envases pequeños de jarabe de arce con una capacidad superior a 60 mililitros deben llevar en su superficie principal, en caracteres indelebles, legibles y visibles conformes al anexo 8.C, las siguientes inscripciones: a) la denominación «sirop d'érable» (jarabe de arce); b) la designación de la categoría, antes de la clase de color y en la misma superficie que la denominación del producto; c) la designación de la clase de color, junto a la de la categoría; d) la indicación exacta de la cantidad neta en litros o, si es inferior a 1 litro, en mililitros; e) la indicación del origen; y f) el nombre y la dirección del operador del arcedal, fabricante, preparador, acondicionador, envasador, proveedor o distribuidor. Las inscripciones exigidas en los apartados e y f pueden figurar en una superficie distinta de la principal."
  },
  "À l'établissement du détaillant, la température de l'étalage des oeufs ne doit pas excéder 13ºC.": {
    en: "In a retailer's establishment, the temperature of the egg display must not exceed 13°C.",
    es: "En el establecimiento del minorista, la temperatura del exhibidor de huevos no debe superar los 13 °C."
  }
};
