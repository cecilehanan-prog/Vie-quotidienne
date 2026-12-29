# Mon Quotidien : plan de l'appli

Une appli web installable sur le téléphone (PWA : on l'ajoute à l'écran d'accueil depuis le navigateur, pas besoin de store). Gratuite, sans pub, tes données restent sur ton téléphone.

## Ce qui marche déjà dans le prototype

| Rubrique | Contenu | Source | Compte nécessaire |
|---|---|---|---|
| Aujourd'hui | Météo, prochains rendez-vous, rappels urgents, bonne nouvelle du jour | tout ce qui suit | non |
| Météo | Tarare, Lyon, Paris : maintenant, heure par heure, 5 jours ; qualité de l'air et pollens ; lien vigilance Rhône | Open-Meteo (gratuit, sans clé) | non |
| Infos | Monde, France, Lyon, Tarare et alentours (Ouest rhodanien, Amplepuis, Beaujolais), Bonnes nouvelles | flux RSS : France 24, franceinfo, Lyon Capitale, Google Actualités, Positivr | non |
| Agenda | Rendez-vous, rappels (1 h avant, la veille, 2 jours avant), import d'un export Google Agenda (.ics) | stocké sur le téléphone | non |
| Voiture | Itinéraire en un geste vers Waze, Google Maps ou Plans ; trafic Bison Futé et Onlymoov ; prix des carburants à Tarare | prix-carburants (data.gouv) | non |
| Transports | Réseau TCL ou RATP affiché automatiquement quand tu es près de Lyon ou Paris ; perturbations, itinéraires, tarifs ; TER Tarare–Lyon | localisation du téléphone + sites officiels | non |
| Voyage | Météo à destination sur 7 jours, liens prêts pour trains (SNCF Connect, Trainline), avions (Google Vols), BlaBlaCar, hôtels, conseils aux voyageurs ; liste de valise | Open-Meteo + liens | non |
| Démarches | Rappels impôts (déclaration, zone 3 pour le Rhône, taxe foncière), CAF trimestrielle, espace famille de Tarare, contrôle technique ; accès rapides impots.gouv, CAF, ville de Tarare, Ameli, ANTS | dates indicatives modifiables | non |
| Maison : courses | Liste de courses rangée par rayon, « J'ai fini mes courses » garde l'historique ; produits habituels (brioche, Nutella, café viennois, salade, fromages) avec alerte « à racheter » et budget du mois | stocké sur le téléphone | non |
| Maison : énergie | Relevés des compteurs électricité et eau, conso par jour et par mois, coût estimé, évolution ; liens Enedis (Linky) et eaufrance | stocké sur le téléphone | non |
| Maison : tâches | Tâches qui reviennent (poubelles, draps, plantes, cafetière…) avec retard affiché | stocké sur le téléphone | non |
| Papiers | Liste des papiers avec dates d'expiration et alerte 3 mois avant | stocké sur le téléphone | non |

## Ce qui demande ton accord ou un compte

1. **Google Agenda en direct.** Il faut créer une petite autorisation Google (gratuit, 15 min) puis tu te connectes une fois. En attendant : export .ics depuis Google, importé dans l'appli.
2. **Vraies notifications, appli fermée.** Les rappels marchent quand l'appli est ouverte ou installée. Pour être prévenue même téléphone verrouillé, il faut un petit serveur d'envoi (gratuit sur Cloudflare ou Netlify). Alternative simple : garder les rappels dans Google Agenda, qui notifie déjà.
3. **Mettre l'appli en ligne** pour l'installer sur ton téléphone : un hébergement gratuit (GitHub Pages ou Netlify). Il me faut ton feu vert pour créer le dépôt.
4. **Coffre à papiers.** Je ne recommande pas de stocker les scans dans une appli maison. Mieux : un coffre-fort numérique sérieux et chiffré (Digiposte est gratuit, lié à La Poste) ou un dossier chiffré ; l'appli garde les dates et te prévient.

## Ce qui n'est pas réaliste à refaire

Un GPS type Waze avec trafic en temps réel demande des millions d'utilisateurs qui remontent des données. L'appli t'envoie directement dans Waze avec la destination déjà remplie, c'est le meilleur des deux.

## Idées pour la suite

- Conso électricité automatique depuis ton compteur Linky (compte Enedis, avec ton accord)
- Partager la liste de courses avec quelqu'un de la maison
- Menus de la semaine qui remplissent la liste de courses tout seuls

- Pharmacie de garde (3237), numéros utiles, collecte des déchets à Tarare
- Alerte départ : "pars maintenant pour ton rendez-vous" selon le trafic
- Suivi budget simple (factures, échéances, abonnements à résilier)
- Résumé du matin : météo + rendez-vous + une bonne nouvelle, en une notification
- Vigilance météo et alertes pollution en notification

## Fichiers

- `index.html` : l'appli complète (s'ouvre dans un navigateur)
- `app-body.html` : la source ; `sh build.sh` régénère `index.html`
- `manifest.webmanifest`, `sw.js`, `icon.svg` : installation sur le téléphone et mode hors ligne


## Onglet Recettes : règles (22/11)
- Goûts de CéHa : végétarien, sans alcool (ni vin dans les recettes), pas de viande ni de poisson.
- Rubriques : Préférées, Entrées, Plats, Desserts, Boissons (sans alcool), Fête, Ramadan, Pains. Chaque recette a une rubrique (choisie à l'ajout, proposée par l'import photo).
- Suggestions de saison : elles changent avec le mois (étiquettes aut / hiv / pri / ete dans SEASON_TAGS) ; produits frais du moment (brocoli, potiron, potimarron en automne…).
- Cuisine rapide : les suggestions mettent d'abord les recettes courtes. Matériel : machine à pain, air fryer, four, plaque, batteur électrique, robot mélangeur simple (ne cuit pas). Chaque fiche indique les appareils.
- Une même fiche pour toutes les recettes : titre, temps, difficulté (libre), personnes (2 à 8, quantités recalculées), ingrédients, préparation, minuteur, bouton Partager, bouton vers la liste de courses.
- Les favoris restent. Seules les recettes cochées « à cuisiner » (☐/✅) envoient leurs ingrédients à la liste de courses ; les cases se décochent après l'envoi.
- Import par photo ou capture : OCR gratuit (Tesseract, dans le navigateur), puis relecture avant de ranger.

Livre de recettes (22/11) : toutes les recettes de CéHa (myRecipes, mealFav) sont son livre personnel. Jamais écrasées ni vidées : stockage local + Firebase, sauvegarde auto locale (mq:_bkRecipes, restaurée si la liste devient vide), export/restauration par fichier (mon-livre-de-recettes.json, la restauration ajoute sans rien effacer).
Recettes (22/11, v126) : cœur ❤️ favori + case « à cuisiner » sur chaque ligne repliée (grosses zones tactiles). Bouton « Retrouver mes recettes perdues » : cherche dans la sauvegarde locale, les anciens repas choisis (mealPick) et le compte (Firestore), et fusionne sans rien effacer.
Recettes (22/11, v127-128) : modifier n'importe quelle idée (« ✏️ Modifier » → ta version remplace l'idée, pas de doublon) ; ✕ écarte une idée pour toujours (confirmation ; liste « 🙈 Idées écartées » avec « Remettre », clé recipeHidden, exportée). Rubrique « 🌿 Healthy » (sans gluten, léger). RÈGLES DE CONTENU : végétarienne, AUCUN alcool (ni vin, bière, rhum, liqueur dans les recettes), pas de viande ; poisson toléré uniquement pour sushis et recettes asiatiques. Idées existantes vérifiées : aucune ne contient alcool, viande ou poisson. Sauce soja = tamari (sans gluten).
Import photo : brouillon avec « 🔄 Recommencer avec une autre photo », « 🗑️ Tout effacer » (avec confirmation) et « 👁️ Texte lu sur la photo ». OCR gratuit : bon sur texte imprimé/écran/livre, mauvais sur manuscrit (ne rien promettre). Une recette rangée se supprime avec 🗑️ dans sa fiche.
Préférées : regroupées par rubrique (titres Entrées, Plats…). Fiche repliée : temps/appareils sur leur propre ligne, plus rien coupé sur petit écran.
Carnet de recettes (22/11) : « 📒 Mon carnet » = toutes les recettes de CéHa (rubriques), distinct de ❤️ Préférées. Bouton « ➕ Ajouter à mes recettes » : ajoute au carnet SANS favori ; le cœur 🤍 (sur la ligne de chaque recette) décide. Migration unique : les anciennes recettes perso restent préférées (bookV2). Soupe miso ajoutée une fois au carnet (seedMiso). Fonctionnement : très simple, très visuel, peu de texte.
Ajout de recette : rubrique choisie par gros boutons juste avant « Ajouter à mes recettes » (présélection automatique, modifiable ; aussi dans ✏️ Modifier).
Rubrique « 🌍 Du monde » (Inde, Japon, Asie, etc.) : soupe miso, naans, curry, sushis, samoussas + 7 idées. Mêmes règles (végétarien, sans alcool, poisson seulement sushis/asiatique).
Onglets de rubriques : grille régulière (Préférées + Mon carnet en grand, puis 3 colonnes égales, icône au-dessus du libellé) ; mêmes gros boutons à l'ajout.
Recettes : vocabulaire « panier » = liste de courses. Aide en 2 étapes (1 coche ☐, 2 « Ajouter à mon panier »).
Ordre des rubriques : Entrées, Plats, Desserts / Boissons, Healthy, Pains / Monde, Fête, Ramadan (grille, boutons d'ajout, groupes Préférées/Carnet).
Picto pain : 🥖 (jamais 🥐, réservé aux brioches/croissants). Anciennes recettes perso corrigées une fois (painEmo).
Liste de recettes (22/11) : cartes carrées, 2 par ligne (case ☐, cœur ❤️, picto, titre, temps/appareils, ✕) ; la fiche ouverte prend toute la largeur. Import photo : plusieurs pages pour une même recette (« ➕ Ajouter une page », texte des pages lu dans l'ordre puis une seule fiche).
Import photo (v2) : « 📷 Photographier ma recette » → vignettes + compteur + « ➕ Page suivante » / « ✅ C'est tout, lire la recette » ; UNE lecture de toutes les pages, UNE fiche. Choix de plusieurs photos en bibliothèque possible.

## Principe d'affichage (CéHa, 6/12) : des PAGES, pas de longs volets
- Toucher une information ouvre une page plein écran avec ⬅️ Retour (même style partout), jamais un contenu qui rallonge la carte.
- Déjà fait : volets « details » (page automatique, voir le bloc « .sheet » du script), recettes (page de recette), résultats de trajet (cartes + page pas à pas avec progression, `openTripPage`).
- Toute future fonction suit ce principe. Messages du chat : listes, titres courts en gras, une idée par ligne.

## Page par page (CéHa, 25/12)
- Chaque rubrique a de petites tuiles en haut et n'affiche qu'UNE page à la fois (Shopping : Courses d'abord, puis Pharmacie, Cartes, Envies…). Tout est décrit dans `PAGES` (script) : une nouvelle carte doit y être ajoutée.
- Les longues listes se lisent avec « ⬅️ Avant / Après ➡️ » (fonction `pager`) ; l'agenda avance mois par mois. La liste de courses reste entière, pour cocher en magasin.

## RÈGLE n° 1 : ergonomie (CéHa, 29/12)
- Tout doit être intuitif, rapide, pratique et élégant : on ne cherche jamais un bouton, on fait le moins de gestes possible, et ce qui sert souvent est en haut ou reste à l'écran.
- Navigation : `navBar` (Précédent / Suivant, petit rond de couleur) reste affichée en haut de l'écran ; « Retour » aussi dans les pages ouvertes. Pas de flèches emoji grises.
- Recettes : le style (entrée, plat, du monde, fête…) se choisit en haut, dans la fiche comme dans le formulaire d'ajout.

## Météo et agenda (CéHa, 29/12)
- Météo : une seule vue. Aujourd'hui en détail, 6 heures visibles (on glisse pour la suite), puis 6 petits pictos à partir de DEMAIN, alignés dessous. Pas de calendrier ni d'onglets.
- Agenda : une page par semaine, du lundi au dimanche (`agendaWeek`) avec Précédent / Suivant. Après un ajout, on montre la semaine du rendez-vous.
- Agenda : formulaire groupé comme Apple : objet, jour, lieu à gauche et horaire à droite, rappel. Une heure vide affiche toujours un mot (« Choisir », « Horaire »).

## Une seule validation (CéHa, 29/12)
- Ajout rapide (courses, pharmacie, envies, à faire) : on écrit, on valide UNE fois. « Ajouter » marche au 1er appui, clavier ouvert, et le ✓ du clavier ajoute aussi.

## Boutiques (CéHa, 26/12)
- Shopping → Boutiques : UNE seule page, avec les types en boutons (`BT_CATS`), une recherche par nom et par ville, et « Mes favoris » (clé synchronisée `boutiques`).
- Données OpenStreetMap (Overpass, serveur français overpass.openstreetmap.fr en plus des autres ; kumi = private.coffee). Horaires lus par `btHours` ; s'ils sont absents ou illisibles, c'est écrit, avec un lien Google et une note personnelle possible. Jamais d'horaire inventé.
- Boutiques en ligne (29/12) : liste `BT_WEB` ; une enseigne reconnue (`btBrand`) a le bouton « Visiter la boutique en ligne » sur la fiche de ses magasins. Favoris en ligne et en ville dans la même liste. « 🗑️ Retirer des boutiques » partout, avec Annuler et « Boutiques retirées » (clé `btHide`).

## Règle de fiabilité (CéHa, 6/12)
- Tout ce que l'appli affiche vient de sources réelles (TCL, TER/SNCF, Transitous, OpenStreetMap, sites des compagnies). Rien d'inventé.
- Ce qui est estimé est marqué « estimé » ou « ≈ ». Ce qui est introuvable est écrit « non disponible ». Ne jamais afficher un prix ou un horaire qu'on ne peut pas sourcer.
- Les trajets, comme les voyages : l'appli va chercher, synthétise, propose le choix, puis guide pas à pas, sans renvoyer vers un site pour l'essentiel (liens externes seulement pour acheter ou réserver).

## Style épuré et photos des recettes (CéHa, 25/12)
- Un fond pastel neutre par rubrique (`:root[data-view=…]`), une seule surface claire, pas de cadre dans un cadre : des filets fins séparent les lignes. Les couleurs vives sont réservées aux tuiles, grandes et serrées.
- Page recette comme sur Marmiton : photo du plat fini, titre, ingrédients, marche à suivre ; panier, minuteur et réglages en dessous.
- Photos : `REC_PHOTOS` (Wikimedia Commons, crédit sous la photo). Nouvelle recette = y ajouter une photo vérifiée ; sinon le picto reste.
