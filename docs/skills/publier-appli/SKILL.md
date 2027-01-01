---
name: publier-appli
description: Étapes toujours identiques pour publier une modification de l'appli Mon Quotidien (contrôle, build.sh, GitHub Pages, repli Netlify), et ce qu'on dit à Hanan ensuite.
---

# Publier l'appli

Toujours les mêmes étapes, dans cet ordre. Ne jamais publier si le contrôle (étape 2) échoue.

## Où est l'appli

- Adresse principale : **GitHub Pages**, https://cecilehanan-prog.github.io/Vie-quotidienne/ (servie depuis la branche `gh-pages`).
- Secours : **Netlify**, https://mon-quotidien-scintillant.netlify.app/ (dépôt manuel d'un zip ; crédits gratuits limités chaque mois, ne **jamais** payer).
- Fichier source : `app-body.html`. `index.html` est **fabriqué** par `build.sh` : ne jamais le modifier à la main.
- Synchro : Firebase (projet `mon-quotidien-d86c1`). Toute nouvelle adresse d'hébergement doit être ajoutée dans Firebase, sinon la connexion échoue.

## 1. Faire la modification

- Modifier `app-body.html` (et seulement les fichiers utiles).
- Augmenter le numéro de cache dans `sw.js` : `const CACHE = "mon-quotidien-vNNN";` → NNN + 1. Sans ça, les téléphones gardent l'ancienne version.
- Lancer `sh build.sh` pour regénérer `index.html`.

## 2. Contrôler avant publication

Depuis la racine du dépôt :

```sh
node docs/skills/publier-appli/controle.js
```

Il vérifie :

- `index.html` à jour par rapport à `app-body.html` ;
- pas d'erreur de syntaxe JavaScript ;
- **compatibilité iPad iOS 14.7** (Safari 14) : pas de `structuredClone`, `Object.hasOwn`, `findLast`, `toSorted`, blocs `static {}`, CSS `:has()`, `@container`, `dvh`, CSS imbriqué, `aspect-ratio` ;
- l'appli s'ouvre, **les 13 rubriques s'affichent**, aucune erreur dans la console.

Règles iPad à garder en tête en écrivant du code :

- `.at()` : autorisé seulement grâce au polyfill en tête du script (ne pas le retirer).
- `color-mix()` : toujours précédé d'une valeur simple pour la même propriété (`border: 2px solid transparent; border: 2px solid color-mix(…)`). Le script signale les lignes sans repli (⚠️).
- `?.`, `??`, `replaceAll`, `gap` en flex : OK sur iOS 14.7.

Résultat attendu : « 🟢 Tout est bon ». Sinon, corriger puis relancer seulement le contrôle.

Les refus de réseau (`[agent-proxy] … 403`) pendant le contrôle sont normaux dans l'environnement de Claude : les API externes (météo, transports…) ne sont pas joignables, l'appli doit rester sans erreur malgré tout.

## 3. Publier sur GitHub Pages

```sh
git add -A
git commit -m "Rubrique : ce qui change, en français"
git push origin HEAD:main
git push origin HEAD:gh-pages
```

- Si Claude travaille sur une branche `claude/…` et n'a pas le droit de pousser sur `main` : pousser la branche, ouvrir une PR, et ne publier sur `gh-pages` qu'avec l'accord de Hanan.
- Les branches `agenda` et `data` sont écrites par les robots (Relais Agenda, Relais TCL) : **ne jamais y toucher**.
- Attendre 1 à 2 minutes, puis vérifier que l'adresse principale répond et montre la modification.

## 4. Repli Netlify (seulement si GitHub Pages ne marche pas)

1. Fabriquer le zip à déposer (fichiers du site, sans `app-body.html` ni dossiers `docs`, `.github`) :

```sh
zip -r site-a-deposer.zip index.html sw.js manifest.webmanifest icon.svg icon-192.png icon-512.png \
  icon-maskable-192.png icon-maskable-512.png apple-touch-icon.png jsbarcode.min.js zxing-reader.js zxing_reader.wasm dhikr.json airports.json netlify.toml netlify/functions
```

2. Le copier dans `/mnt/project-files/appli-vie-quotidienne/sauvegarde/site-a-deposer.zip`.
3. Donner à Hanan les étapes (toutes, numérotées, à chaque fois) :
   1. Ouvre **app.netlify.com** sur l'iMac et connecte-toi.
   2. Touche le site **mon-quotidien-scintillant**.
   3. Va dans « **Deploys** ».
   4. Fais glisser le fichier **site-a-deposer.zip** dans le cadre « Drag and drop ».
   5. Attends « **Published** », puis **recharge l'appli**.
- Si Netlify dit que les crédits du mois sont épuisés : ne rien payer, le dire à Hanan et attendre le mois suivant.

## 5. Domaines autorisés Firebase

À faire **une seule fois par nouvelle adresse** (déjà fait pour github.io et netlify.app). Si la synchro dit « domaine non autorisé », donner à Hanan :

1. Ouvre **console.firebase.google.com** et choisis le projet **mon-quotidien-d86c1**.
2. Menu « **Authentication** », puis onglet « **Settings** ».
3. « **Authorized domains** » → « **Add domain** ».
4. Colle l'adresse sans `https://` (ex. `cecilehanan-prog.github.io`) et valide.

## 6. Dire à Hanan (fiche **mise-en-page-messages**)

> **✅ C'est en ligne**
>
> - Ce qui change : **…**
>
> **👉 Recharge l'appli** (iMac, iPhone, iPad)

- Jamais de numéro de version, jamais de détail technique.
- Si une étape lui revient (Netlify, Firebase), redonner **toutes** les étapes numérotées.

## Interdits

- Ne jamais écrire de données personnelles, de liens iCal ou de secrets dans un fichier, un commit ou un message.
- Ne jamais forcer (`--force`) une poussée sur `main` ou `gh-pages`.
