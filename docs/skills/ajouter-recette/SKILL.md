---
name: ajouter-recette
description: Quand Hanan colle le texte d'une recette (ou une photo de recette), l'ajouter à l'onglet Recettes de l'appli, sans poser de questions, au format des fiches existantes.
---

# Ajouter une recette à l'appli

Hanan colle une recette dans le chat. Le but : elle **recharge l'appli** et la recette est là, bien rangée. Elle ne doit pas avoir à répondre à des questions.

## 1. Vérifier le contenu (avant tout)

- **Aucune viande ni animal** : pas de bœuf, agneau, veau, porc, poulet, dinde, canard, lardons, jambon, merguez, gélatine animale, bouillon de viande ou de volaille.
- **Pas de poisson ni fruits de mer**, sauf sushis ou plat asiatique qu'elle a elle-même demandé.
- **Aucun alcool** (vin, bière, rhum, kirsch, Grand Marnier, vanille à l'alcool…).
- Œufs, lait, beurre, fromage, miel : **autorisés**.
- Si la recette contient un interdit :
  - l'**adapter en végétarien** quand c'est simple (bouillon de légumes, pois chiches, tofu, champignons, légumes rôtis, eau ou jus à la place de l'alcool) ;
  - le **dire clairement** dans la réponse (« J'ai remplacé le poulet par des pois chiches ») ;
  - si l'adaptation dénature la recette, **ne pas l'ajouter** et le lui dire en une ligne.

## 2. Ne rien inventer

- Reprendre **exactement** les quantités, les étapes et les temps du texte.
- Si une info manque (temps, nombre de personnes), mettre une valeur prudente et l'écrire dans la note : « Temps estimé ».
- Une coquille évidente du livre (ex. « 12 h » de cuisson pour un couscous) : corriger seulement si c'est sûr, et le signaler.
- Texte lu sur une photo ou un manuscrit : relire, et dire si un passage était illisible.

## 3. Où sont les recettes dans le code

Fichier source : `app-body.html` (jamais `index.html` à la main, il est regénéré).

- Tableau `const RECIPES = [ … ];` (chercher « idées repas végé »). Ajouter la nouvelle recette **à la fin**, juste avant `];`.
- Son numéro N (index, compté à partir de 0) = nombre de recettes déjà présentes. Le calculer **avant** l'ajout, ne pas le deviner :

```sh
node -e '
const s=require("fs").readFileSync("app-body.html","utf8");
const a=s.indexOf("const tofuKoreanIng"), b=s.indexOf("\n];",s.indexOf("const RECIPES = ["))+3;
const R=new Function(s.slice(a,b)+";return RECIPES;")();
console.log("Prochain numéro :",R.length,"— dernière :",R[R.length-1][1]);'
```

  Après l'ajout, relancer : la « dernière » doit être la nouvelle recette.
- Format d'une recette (une seule ligne) :

```
["🍪", "Nom de la recette (18 biscuits)", 30, [["Ingrédient", 180, "g"], ["Œuf", 1, ""], ["Sel", null, ""]], ["Étape 1.", "Étape 2."], 4, "Facile", "Repos : 20 min · cuisson : 15 min."],
```

  - 1 : un emoji qui représente le plat.
  - 2 : le nom, en français ; ajouter la quantité produite entre parenthèses si c'est des biscuits, bouchées, pains…
  - 3 : durée totale **réelle** en minutes (préparation + cuisson + repos).
  - 4 : ingrédients `[nom, quantité, unité]` ; quantité `null` si « à volonté » ; une ligne `["Pour la sauce", null, "__section__"]` fait un sous-titre.
  - 5 : étapes, une phrase complète par étape, vouvoiement ou tutoiement comme le texte d'origine.
  - 6 : nombre de personnes de la recette d'origine (l'appli recalcule de 2 à 8).
  - 7 : difficulté (« Facile », « Moyen »…).
  - 8 : note courte facultative (temps de repos, astuce, « Temps estimé »).

## 4. La ranger dans la bonne rubrique

Juste sous le tableau :

- `setCat("dessert", …, N)` : ajouter le numéro N dans la bonne ligne. Rubriques possibles : `entree`, `plat`, `soupe`, `dessert`, `boisson`, `healthy`, `pain`, `monde`, `fete`, `ramadan`. Sans `setCat`, la recette va dans « Plats ».
- Une recette d'un autre pays peut aussi aller dans `monde` (une recette peut être dans deux lignes, la dernière gagne pour la rubrique principale : vérifier dans l'appli).
- `SEASON_TAGS` : ajouter `N: "aut hiv"` (ou `pri`, `ete`) si c'est un plat de saison ; rien = toute l'année.
- `RAPPL` : ajouter les appareils utilisés, `N: "fo pl"`. Codes : `mp` machine à pain, `af` air fryer, `fo` four, `pl` plaque, `ro` robot mélangeur (**ne cuit pas**), `ba` batteur électrique.

## 5. Publier

- Lancer `sh build.sh`, augmenter le numéro de cache dans `sw.js`, puis suivre la fiche **publier-appli**.
- Message de commit : `Recette : nom de la recette`.

## 6. Contrôler

- Ouvrir l'appli (Playwright), aller dans Recettes, rubrique choisie : la fiche s'ouvre en page plein écran, ingrédients et étapes complets, bons appareils.
- Aucune erreur dans la console.

## 7. Répondre à Hanan (fiche **mise-en-page-messages**)

Exemple :

> **🍪 Craquelés à la framboise ajoutés**
>
> - Rubrique : **Desserts**
> - Temps : **30 min**
> - Appareil : four
>
> **Recharge l'appli** pour la voir.

Si quelque chose a été adapté ou estimé, une ligne de plus le dit. Jamais de numéro de version.
