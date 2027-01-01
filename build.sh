#!/bin/sh
# Construit index.html (version installable) à partir de app-body.html.
cd "$(dirname "$0")"
{
  printf '<!doctype html>\n<html lang="fr"><head><meta charset="utf-8">\n'
  printf '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
  printf '<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)"><meta name="theme-color" content="#0c0c0d" media="(prefers-color-scheme: dark)"><link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg">\n'
  printf '<link rel="apple-touch-icon" href="data:image/png;base64,%s">' "$(python3 -c 'import base64; print(base64.b64encode(open("apple-touch-icon.png", "rb").read()).decode())')"; printf '<script src="jsbarcode.min.js" defer></script>\n'
  printf '<style>:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}[hidden]{display:none!important}img{max-width:100%%}</style>\n'
  printf '</head><body>\n'
  cat app-body.html
  printf '\n</body></html>\n'
} > index.html
# Scanner végétarien / vegan de la page des enfants (courses.html) : copié d'ici, pour que les deux applis répondent toujours pareil.
# Ne pas modifier scan-vege.js à la main : tout se change dans app-body.html.
{
  printf '/* Fabriqué par build.sh à partir de app-body.html : ne pas modifier à la main. */\n(function () {\n"use strict";\n'
  printf 'const CSS = `\n'
  sed -n '/^\.lecvg {/,/^#vg \.vg-tile ul/p' app-body.html
  printf '`;\ndocument.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));\n'
  sed -n '/^const \$ = (s, r/p; /^const frTypo = /,/: t;$/p; /^const el = (tag/,/^};/p; /^const fold = /p' app-body.html
  sed -n '/^\/\* -* Scanner végétarien/,/^document\.addEventListener("visibilitychange", () => { if (!vg)/p' app-body.html
  printf '})();\n'
} > scan-vege.js
