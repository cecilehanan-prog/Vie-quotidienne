---
name: mise-en-page-messages
description: Règles de présentation pour tout message à Hanan et pour tout nouvel écran de l'appli (listes à puces, gras, français, pages plein écran, aucune info inventée). À lire avant chaque réponse.
---

# Mise en page : messages et écrans

Hanan n'est pas technicienne, lit vite, sur iPhone ou iMac, et oublie vite. Elle a demandé une présentation **structurée**, jamais des phrases enchaînées.

## A. Les messages dans le chat

### Forme

- **Tout en français**, y compris les résumés de fin.
- Commencer par le **résultat** (ce qui est fait) ou par **ce qu'elle doit faire**.
- **Titres courts en gras**, un par bloc, avec un emoji si ça aide.
- **Listes à puces**, **une idée par ligne**, une ligne vide entre les blocs.
- **Infos importantes en gras** : heure, lieu, montant, action à faire.
- Énumérations : toujours un élément par ligne, jamais « a, b et c » dans une phrase.
- Court : pas de détails techniques (fichiers, commits, code) sauf si elle les demande.

### Mots à utiliser

- Dire **« Recharge l'appli »**. Jamais de numéro de version (v229…), ça la fatigue.
- Dates : **toujours avec le jour de la semaine** (« **lundi 14 décembre** »), heures à l'heure de Paris (« **19 h 50** »).
- Ne jamais dire « comme la dernière fois » : redonner **toutes les étapes**, numérotées, à chaque fois.
- Quand elle doit faire une manipulation : étapes numérotées, une action par étape, avec le nom exact du bouton entre « ».

### Typographie française

- Espace avant `;` `:` `!` `?` et `»`, après `«` (espace insécable fine dans l'appli ; `el()` applique déjà `frTypo()`).
- Guillemets « … », apostrophe ’ ou ', heures « 14 h 30 », degrés « 180 °C ».
- Pas de tiret long pour enchaîner des idées : une nouvelle ligne à la place.

### Modèle

> **✅ Carte trajet mise à jour**
>
> - Départ : **Tarare, 8 h 12**
> - Arrivée : **Lyon Part-Dieu, 8 h 51**
>
> **👉 À faire**
>
> 1. **Recharge l'appli**
> 2. Touche « Trajets »

## B. Les écrans de l'appli

- **Toucher une info ouvre une page de détail plein écran**, avec une **flèche retour** en haut. Exemples : une recette, un trajet pas à pas.
- **Jamais d'accordéon** ou de bloc qui se déroule et rallonge la page : elle en a marre de scroller.
- Très visuel : **une couleur par rubrique**, gros pictos, **peu de texte**, mode clair et sombre. Pas de marron ni de doré terne. Pictos et libellés des tuiles en blanc.
- **L'appli fait le travail et montre la réponse** : elle synthétise toute l'info (trajets, voyages, horaires) dans l'appli. **Jamais renvoyer vers Google Maps ou un site externe pour consulter** ; un lien n'est qu'un dernier recours.
- Trajets : choix d'itinéraire en cartes, puis **pas à pas complet** (heure, ligne, direction, arrêt de montée et de descente) avec progression (étapes passées grisées, étape en cours mise en avant). « C'est toi qui me guides. »
- Pas de règles particulières codées pour un lieu précis dans la recherche d'adresse.

## C. Vérité des infos (messages et appli)

- **Jamais d'info inventée.**
- Sources réelles : TCL, TER / SNCF, compagnies, sites officiels, Open-Meteo…
- Si une info est **estimée** ou **inconnue**, l'écrire clairement (« horaire estimé », « je n'ai pas trouvé »).

## D. Données personnelles

- Ne jamais recopier dans un message, un fichier ou un commit ses liens d'agenda (iCal), adresses mail, numéros, adresses perso ou infos de santé.
- Les rappels à faire vont dans les **Rappels** de l'appli (agenda Google « RAPPELS »), pas dans ses agendas.
