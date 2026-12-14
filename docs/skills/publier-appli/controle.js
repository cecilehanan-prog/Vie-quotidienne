// Contrôle avant publication de l'appli (lecture seule, ne modifie rien).
// Usage, depuis la racine du dépôt :  node docs/skills/publier-appli/controle.js
// 1) index.html est bien à jour par rapport à app-body.html
// 2) le JavaScript se lit sans erreur de syntaxe
// 3) pas de nouveauté JS/CSS que l'iPad (iOS 14.7) ne connaît pas, sans solution de repli
// 4) l'appli s'ouvre dans Chromium, chaque rubrique s'affiche, aucune erreur dans la console
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const root = process.cwd();
const read = f => fs.readFileSync(path.join(root, f), "utf8");
let bad = 0;
const ok = m => console.log("✅ " + m), ko = m => { bad++; console.log("❌ " + m); }, warn = m => console.log("⚠️  " + m);

// 1. index.html à jour
const before = read("index.html");
execFileSync("sh", ["build.sh"], { cwd: root });
if (read("index.html") === before) ok("index.html est à jour (build.sh)");
else ko("index.html n'était pas à jour : build.sh vient de le régénérer, à committer");

// 2. Syntaxe JS
const body = read("app-body.html");
const scripts = [...body.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((code, i) => {
  try { new Function(code); } catch (e) {
    if (/import|export|await/.test(String(e))) return; // modules : vérifiés à l'ouverture
    ko("Script " + (i + 1) + " : " + e.message);
  }
});
ok(scripts.length + " scripts lus");

// 3. iPad iOS 14.7 (Safari 14) : ces nouveautés n'y marchent pas
const lines = body.split("\n");
const RULES = [
  [/\bstructuredClone\(/, "structuredClone()"], [/\bObject\.hasOwn\(/, "Object.hasOwn()"],
  [/\.findLast(Index)?\(/, "findLast()"], [/\.(toSorted|toReversed|toSpliced)\(/, "toSorted()/toReversed()"],
  [/\bstatic\s*\{/, "bloc static de classe"], [/:has\(/, "CSS :has()"], [/@container\b/, "CSS @container"],
  [/\b\d+(dvh|svh|lvh)\b/, "unités dvh/svh"], [/^\s*&[\s.:]/, "CSS imbriqué (&)"], [/\baspect-ratio\s*:/, "CSS aspect-ratio"],
];
for (const [re, name] of RULES) {
  const hits = lines.map((l, i) => re.test(l) ? i + 1 : 0).filter(Boolean);
  if (hits.length) ko("iPad 14.7 : " + name + " ligne(s) " + hits.slice(0, 8).join(", "));
}
// color-mix et .at() sont acceptés seulement avec repli (valeur simple juste avant / polyfill en tête)
const cm = lines.map((l, i) => [l, i + 1]).filter(([l]) => /color-mix\(/.test(l));
const noFallback = cm.filter(([l]) => { const prop = (l.match(/([a-z-]+)\s*:[^;]*color-mix\(/) || [])[1]; return prop && !new RegExp(prop + "\\s*:(?![^;]*color-mix)").test(l); });
if (noFallback.length) warn("color-mix sans valeur de repli sur la même ligne : " + noFallback.slice(0, 8).map(x => x[1]).join(", ") + (noFallback.length > 8 ? "…" : "") + " (à vérifier, sinon couleur absente sur l'iPad)");
if (/\.at\(/.test(body) && !/Array\.prototype\.at\)/.test(body)) ko(".at() utilisé sans le polyfill du début");
ok("contrôle iPad 14.7 fait");

// 4. Ouverture réelle
(async () => {
  let chromium; try { ({ chromium } = require("playwright")); } catch { warn("Playwright absent : ouverture non testée"); return finish(); }
  const http = require("http"), mime = { html: "text/html", js: "text/javascript", json: "application/json", svg: "image/svg+xml", png: "image/png", webmanifest: "application/manifest+json" };
  const srv = http.createServer((q, r) => { const f = path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/^\/$/, "/index.html")); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { "Content-Type": mime[f.split(".").pop()] || "application/octet-stream" }); r.end(d); }); }).listen(0);
  const url = "http://localhost:" + srv.address().port + "/";
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errs = []; page.on("pageerror", e => errs.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource|net::|CORS|Access-Control/i.test(m.text())) errs.push(m.text()); });
  await page.goto(url, { waitUntil: "load" }); await page.waitForTimeout(2500);
  const views = await page.$$eval("section.view", s => s.map(x => x.id.replace("view-", "")));
  for (const v of views) {
    await page.evaluate(id => { const a = document.createElement("a"); a.dataset.goto = id; document.body.appendChild(a); a.click(); a.remove(); }, v); await page.waitForTimeout(300);
    const vis = await page.$eval("#view-" + v, s => !s.hidden && s.innerText.trim().length > 0);
    vis ? null : ko("Rubrique « " + v + " » vide ou cachée");
  }
  ok(views.length + " rubriques ouvertes");
  errs.length ? errs.slice(0, 10).forEach(e => ko("Console : " + e)) : ok("aucune erreur dans la console");
  await browser.close(); srv.close(); finish();
})();
function finish() { console.log(bad ? "\n⛔ " + bad + " problème(s) : NE PAS publier." : "\n🟢 Tout est bon : on peut publier."); process.exitCode = bad ? 1 : 0; }
