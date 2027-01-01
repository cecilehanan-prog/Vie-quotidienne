/* Fabriqué par build.sh à partir de app-body.html : ne pas modifier à la main. */
(function () {
"use strict";
const CSS = `
.lecvg { position: fixed; left: 0; right: 0; top: 0; bottom: 0; z-index: 60; background: var(--bg); color: var(--fg); overflow: auto; hyphens: none; -webkit-hyphens: none;
  padding: calc(14px + env(safe-area-inset-top, 0px)) 16px calc(20px + env(safe-area-inset-bottom, 0px)); }
.lecvg .lec-in { max-width: 520px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
.lecvg .lec-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; } #lec h2 { font-size: 1.15rem; }
.lecvg .lec-bar { height: 8px; border-radius: 99px; background: var(--surface-2); overflow: hidden; } .lecvg .lec-bar span { display: block; height: 100%; background: #0066b3; }
.lecvg .lec-card { background: var(--surface); border: 3px solid #0066b3; border-radius: 20px; padding: 20px 14px; text-align: center; display: grid; gap: 6px; }
.lecvg .lec-card .emo { font-size: 2.8rem; } .lecvg .lec-name { font-family: var(--font-display); font-weight: 700; font-size: 1.7rem; line-height: 1.2; }
.lecvg .lec-go { width: 100%; justify-content: center; font-size: 1.1rem; padding: 15px 12px; background: #0066b3; border-color: #0066b3; color: #fff; font-weight: 700; }
.lecvg .lec-go.ok { background: #1f7a43; border-color: #1f7a43; }
.lecvg .lec-alt { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; } .lecvg .lec-alt .btn { justify-content: center; text-align: center; }
.lecvg .lec-prod { display: flex; gap: 6px; } .lecvg .lec-prod input { flex: 1; min-width: 0; font-size: 16px; }
/* Scanner végétarien / vegan */
.vg-btn { width: 100%; margin: 0 0 10px; background: #1f7a43 !important; border-color: #1f7a43 !important; color: #fff !important; font-weight: 700; }
#vg h2 { font-size: 1.15rem; } #vg .vg-go { background: #1f7a43; border-color: #1f7a43; }
#vg .vg-cam { position: relative; height: 46vh; border-radius: 20px; overflow: hidden; background: #000; } #vg .vg-cam video { width: 100%; height: 100%; object-fit: cover; display: block; }
#vg .vg-aim { position: absolute; left: 10%; right: 10%; top: 28%; bottom: 28%; border: 4px solid #fff; border-radius: 16px; box-shadow: 0 0 0 999px rgba(0,0,0,.35); }
#vg .vg-hint { text-align: center; font-weight: 700; margin: 0; } #vg .vg-hand .lec-prod { margin: 10px 0; } #vg .vg-photo { width: 100%; justify-content: center; } #vg .vg-msg { min-height: 1.4em; }
#vg .vg-prod { display: flex; align-items: center; gap: 12px; } #vg .vg-prod img { width: 72px; height: 72px; object-fit: contain; background: #fff; border-radius: 12px; flex: none; } #vg .vg-prod b { font-size: 1.15rem; }
#vg .vg-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
#vg .vg-tile { border-radius: 18px; padding: 14px 12px; color: #fff; } #vg .vg-tile.ok { background: #1f7a43; } #vg .vg-tile.no { background: #c62828; } #vg .vg-tile.hm { background: #a84c00; }
#vg .vg-q { font-weight: 700; } #vg .vg-a { font-family: var(--font-display); font-weight: 700; font-size: 1.45rem; line-height: 1.3; margin: 4px 0; } #vg .vg-n { font-size: .92rem; }
#vg .vg-tile ul { margin: 6px 0 0; padding: 0 0 0 1.1em; font-weight: 700; overflow-wrap: break-word; }
`;
document.head.append(Object.assign(document.createElement("style"), { textContent: CSS }));
const $ = (s, r = document) => r.querySelector(s);
const frTypo = t => typeof t === "string" ? t.replace(/[ \u00a0]+([;:!?»])/g, "\u202f$1").replace(/«[ \u00a0]+/g, "«\u202f")
  .replace(/ ·(?= )/g, "\u00a0·").replace(/(\d) (?=€|%|(?:km|min|h|kWh|kg|g|cl|ml|L|m)(?![A-Za-zÀ-ÿ]))/g, "$1\u00a0").replace(/([A-Za-zÀ-ÿ])'(?=[A-Za-zÀ-ÿ«])/g, "$1’") : t;
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = tag === "option" ? v : frTypo(v);
    else if (k === "html") n.innerHTML = v;
    else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat()) if (c != null) n.append(c.nodeType ? c : document.createTextNode(frTypo(c)));
  return n;
};
const fold = t => (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
/* ---------- Scanner végétarien / vegan (Hanan, 01/01/2027) ----------
   Code-barres lu par la caméra (zxing-reader.js, chargé seulement ici : Safari ne sait pas le faire seul), produit cherché dans Open Food Facts puis Open Beauty Facts.
   Règle absolue : « oui » seulement si la base l’affirme ET que rien ne le contredit. Données absentes ou douteuses = « incertain », jamais « oui ». */
const VG_FIELDS = "code,lang,product_name,product_name_fr,brands,quantity,image_front_small_url,ingredients_text,ingredients_text_fr,ingredients,ingredients_analysis_tags,labels_tags,allergens_tags,traces_tags,categories_tags";
// [mots cherchés (texte sans accents), nom affiché, végétarien ?, origine incertaine (parfois non animale)]
const VG_ANIMAL = [
  [/\b(gelatine?s?|e ?441)\b/, "gélatine", "no"], [/\b(viandes?|boeuf|veau|porc|agneau|mouton|poulet|volailles?|dinde|canard|lapin|jambon|lard|lardons?|bacon|saucisses?|saucisson|chorizo|foie gras)\b/, "viande", "no"],
  [/\b(saindoux|suif|tallow|sodium tallowate|graisses? animales?|graisses? d oie)\b/, "graisse animale", "no"], [/\b(poissons?|thon|saumon|anchois|cabillaud|colin|sardines?|maquereau|surimi|nuoc mam)\b/, "poisson", "no"],
  [/\b(crevettes?|crustaces?|crabe|homard|mollusques?|moules|huitres?|calamars?|seiche)\b/, "fruits de mer", "no"], [/\b(collagene?|hydrolyzed collagen|elastine?)\b/, "collagène", "no"],
  [/\b(cochenille|carmin|carmine|acide carminique|e ?120|ci 75470)\b/, "carmin (cochenille, un insecte)", "no"], [/\bkeratine?\b/, "kératine", "no"],
  [/\b(shellac|gomme laque|e ?904)\b/, "gomme-laque (insecte)", "maybe"], [/\bpresure\b/, "présure (peut venir de l’estomac de veau)", "maybe", true],
  [/\b(lait|lactose|petit lait|babeurre|lactis proteinum|lac|milk)\b/, "lait", "yes"], [/\b(lactoserum|whey)\b/, "lactosérum (petit-lait)", "yes"], [/\b(caseine|caseinates?|casein)\b/, "caséine (lait)", "yes"],
  [/\b(beurre|creme fraiche|creme de lait|yaourts?|yogourt)\b/, "beurre, crème ou yaourt", "yes"], [/\b(fromages?|emmental|mozzarella|parmesan|cheddar|gruyere|comte|ricotta|mascarpone)\b/, "fromage (présure parfois animale)", "maybe"],
  [/\b(oeufs?|ovalbumine|lysozyme|e ?1105|albumen)\b/, "œuf", "yes"], [/\b(miel|mel|honey)\b/, "miel", "yes"], [/\b(cire d abeilles?|cera alba|beeswax|e ?901|propolis|gelee royale)\b/, "cire d’abeille ou produit de la ruche", "yes"],
  [/\b(lanoline?|lanolin alcohol)\b/, "lanoline (laine)", "yes"]];
// fiches écrites dans une autre langue : nom français d’après l’identifiant de la base
const VG_ID = [[/e428|e441|gelatin/, "gélatine"], [/rennet|coagulat/, "présure ou coagulant"], [/lactic.*ferment/, "ferments lactiques"], [/whey/, "lactosérum (petit-lait)"], [/butter|milkfat|milk-fat/, "beurre (lait)"], [/cheese/, "fromage"], [/cream/, "crème"],
  [/milk|lactose|casein/, "lait"], [/egg/, "œuf"], [/honey/, "miel"], [/e901|beeswax/, "cire d’abeille"], [/beef|pork|chicken|turkey|meat|ham\b|bacon|veal/, "viande"], [/fish|salmon|tuna|anchov/, "poisson"], [/e120|carmin|cochineal/, "carmin (insecte)"],
  [/natural-.*flavour|flavour/, "arômes"], [/e322|lecithin/, "lécithines"], [/e471|mono-and-di/, "E471 (graisses)"], [/vitamin-d|cholecalciferol/, "vitamine D"], [/enzyme/, "enzymes"]];
const vgSugar = i => /^en:([a-z-]+-)?sugar$/.test(i.id || "");
const VG_ALLERG = { "en:milk": ["lait", "yes"], "en:eggs": ["œuf", "yes"], "en:fish": ["poisson", "no"], "en:crustaceans": ["crustacés", "no"], "en:molluscs": ["mollusques", "no"] };
// même façon d’écrire partout, sans les phrases « peut contenir… », « sans lait », ni les faux amis végétaux (beurre de cacao, lait de coco…)
function vgClean(t) {
  return (t || "").replace(/œ/gi, "oe").split(/[.;:,()\[\]•*\n]+/).map(fold).filter(s => s && !/\b(traces?|peut contenir|peuvent contenir|may contain|fabrique dans|atelier|usine)\b/.test(s))
    .map(s => s.replace(/\b(sans|ne contient pas de|ni) .*$/, " ").replace(/\b(beurre|lait|creme|boisson|yaourt|fromage) (de |d |au |a la |a l )?(cacao|karite|cacahuetes?|coco|soja|amandes?|avoine|riz|noisettes?|cajou|noix|chanvre|epeautre|vegetale?)\b/g, " ")
      .replace(/\b(coconut|soy|oat|almond|rice|cashew) milk\b/g, " ").replace(/\b(aromes?|gout|saveur|facon|style) (naturels? )?(de |d )?[a-z]+/g, " ").replace(/\b[a-z]+ (vegetale?s?|vegane?s?)\b/g, " ")).filter(s => s.trim()).join(" | ");
}
const vgTags = (p, k) => Array.isArray(p[k]) ? p[k] : [];
/* Renvoie { vege, vegan } : chacun { v: "yes" | "no" | "maybe", why: [noms] }, plus known (y a-t-il des ingrédients ?) */
function vgVerdict(p, beauty) {
  const an = vgTags(p, "ingredients_analysis_tags"), lab = vgTags(p, "labels_tags"), text = p.ingredients_text_fr || p.ingredients_text || "", has = text.trim().length > 2;
  const flat = []; (function walk(l, d) { if (Array.isArray(l) && d < 8) for (const i of l) { flat.push(i); walk(i.ingredients, d + 1); } })(p.ingredients, 0);
  const clean = vgClean([p.ingredients_text_fr, p.ingredients_text].filter(Boolean).join(". "));
  const words = VG_ANIMAL.filter(([re]) => re.test(clean)).map(([, n, vg, unsure]) => ({ n, vg, unsure }));
  const all = vgTags(p, "allergens_tags").map(t => VG_ALLERG[t]).filter(Boolean).map(([n, vg]) => ({ n: n + " (allergène indiqué)", vg }));
  // la présure d’un fromage est rarement écrite en clair : sans étiquette « végétarien », on ne dit pas oui
  if (vgTags(p, "categories_tags").includes("en:cheeses") && !vgTags(p, "categories_tags").some(c => /vegan|plant-based|substitute/.test(c)) && !words.some(x => /présure/.test(x.n))) words.push({ n: "présure (souvent non précisée sur un fromage)", vg: "maybe", unsure: true });
  const fr = !p.lang || p.lang === "fr", leaf = flat.filter(i => !(Array.isArray(i.ingredients) && i.ingredients.length));
  // sucre : la base le dit « peut-être » (filtres au charbon d’os à l’étranger) ; compté ici comme végétal, et c’est écrit
  const names = (k, val) => (val === "maybe" ? leaf.filter(i => !vgSugar(i)) : flat).filter(i => i[k] === val).map(i => (!fr && (VG_ID.find(([re]) => re.test(i.id || "")) || [])[1]) || (i.text || (i.id || "").replace(/^\w\w:/, "").replace(/-/g, " ")).replace(/_/g, "").trim());
  const uniq = a => [...new Map(a.filter(Boolean).map(x => [fold(x), x])).values()];
  const one = (k, tag, label) => {
    const said = lab.some(l => label.test(l)), no = names(k, "no"), doubt = names(k, "maybe"), isNo = x => k === "vegan" ? !x.unsure : x.vg === "no";
    const mine = words.filter(isNo).map(x => x.n), alg = all.filter(isNo).map(x => x.n), soft = words.filter(x => k === "vegan" ? x.unsure : x.vg === "maybe").map(x => x.n);
    const against = uniq(no.length ? no : mine.length ? mine : alg), bad = against.length > 0 || an.includes("en:non-" + tag);
    if (bad) return said || an.includes("en:" + tag) ? { v: "maybe", why: against, clash: true } : { v: "no", why: against };
    if (has && said) return { v: "yes", why: [], label: true };
    if (has && !beauty && !soft.length && an.includes("en:" + tag)) return { v: "yes", why: [] };
    if (has && !beauty && k === "vegan" && !soft.length && an.includes("en:maybe-vegan") && leaf.length && leaf.every(i => i.vegan === "yes" || vgSugar(i))) return { v: "yes", why: [], sugar: true };
    return { v: "maybe", why: uniq([...doubt, ...soft]), said };
  };
  const vegan = one("vegan", "vegan", /^en:(vegan|european-vegetarian-union-vegan|the-vegan-society|certified-vegan)$/);
  const vege = one("vegetarian", "vegetarian", /^en:(vegetarian|vegan|european-vegetarian-union(-vegan|-vegetarian)?|the-vegan-society|certified-vegan)$/);
  if (vege.v === "no" && vegan.v === "yes") { vegan.v = "maybe"; vegan.why = vege.why; vegan.clash = true; }
  if (vegan.v === "yes" && vege.v === "maybe") { vege.v = "yes"; vege.why = []; }
  return { vege, vegan, has, text };
}
// Clé de contrôle : un chiffre mal tapé est repéré avant de chercher le mauvais produit
function vgCode(s) {
  let c = String(s).replace(/\D/g, ""); if (![8, 12, 13].includes(c.length)) return null;
  const sum = [...c].reverse().reduce((a, d, i) => a + d * (i % 2 ? 3 : 1), 0); if (sum % 10) return null;
  return c.length === 12 ? "0" + c : c;
}
async function vgFetch(host, code) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(`https://world.${host}.org/api/v2/product/${code}?fields=${VG_FIELDS}`, { signal: ctl.signal, credentials: "omit" });
    if (r.status === 404) return null; if (!r.ok) throw Error("http " + r.status);
    const j = await r.json(); return j && j.status === 1 && j.product ? j.product : null;
  } finally { clearTimeout(t); }
}
let vg = null; // écran ouvert : { box, stream, timer, run }
const vgBtn = (text, onclick, cls = "btn") => el("button", { class: cls, type: "button", text, onclick });
const vgStop = () => { if (!vg) return; vg.run++; clearTimeout(vg.timer); if (vg.stream) vg.stream.getTracks().forEach(t => t.stop()); vg.stream = null; };
function vgClose() { vgStop(); if (vg) vg.box.remove(); vg = null; }
const vgPut = (...k) => vg.box.replaceChildren(el("div", { class: "lec-in" }, el("div", { class: "lec-top" }, el("h2", { text: "🌱 Végétarien ou vegan ?" }), vgBtn("✕ Fermer", vgClose)), ...k.filter(Boolean)));
let vgLibP = null;
const vgLib = () => vgLibP || (vgLibP = new Promise((ok, ko) => {
  const s = el("script", { src: "zxing-reader.js" }); s.onload = ok; s.onerror = () => ko(Error("lib")); document.head.append(s);
}).then(() => ZXingWASM.prepareZXingModule({ overrides: { locateFile: f => new URL(f, document.baseURI).href }, fireImmediately: true })).catch(e => { vgLibP = null; throw e; }));
async function vgRead(img) {
  const r = await ZXingWASM.readBarcodes(img, { formats: ["EAN13", "EAN8", "UPCA"], tryHarder: true, maxNumberOfSymbols: 1 });
  return r.length && r[0].isValid !== false ? vgCode(r[0].text) : null;
}
function vgManual() {
  const msg = el("p", { class: "small vg-msg", role: "status" });
  const inp = el("input", { type: "text", inputmode: "numeric", autocomplete: "off", enterkeyhint: "search", placeholder: "Chiffres sous le code-barres", "aria-label": "Chiffres sous le code-barres" });
  const file = el("input", { type: "file", accept: "image/*", capture: "environment", hidden: true, onchange: async () => {
    const f = file.files[0]; file.value = ""; if (!f) return; msg.textContent = frTypo("🔎 Je lis la photo…"); const url = URL.createObjectURL(f);
    try {
      await vgLib(); const im = new Image(); await new Promise((ok, ko) => { im.onload = ok; im.onerror = ko; im.src = url; });
      const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = el("canvas"); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext("2d"); x.drawImage(im, 0, 0, c.width, c.height); const code = await vgRead(x.getImageData(0, 0, c.width, c.height));
      if (!vg) return; if (code) vgLook(code); else msg.textContent = frTypo("😕 Pas de code-barres lisible sur cette photo. Essaie de plus près, ou tape les chiffres.");
    } catch { msg.textContent = frTypo("😕 La photo n’a pas pu être lue. Tape les chiffres."); } finally { URL.revokeObjectURL(url); }
  } });
  return el("details", { class: "inline-open vg-hand" }, el("summary", { text: "⌨️ Ça ne scanne pas ?" }),
    el("form", { class: "lec-prod", onsubmit: e => { e.preventDefault(); const c = vgCode(inp.value); if (c) { inp.blur(); vgLook(c); } else msg.textContent = frTypo("🔢 Vérifie les chiffres : il en faut 8 ou 13, et l’un d’eux semble faux."); } }, inp, el("button", { class: "btn primary", type: "submit", text: "Chercher" })),
    el("label", { class: "btn vg-photo" }, "📷 Prendre le code-barres en photo", file), msg);
}
async function vgScan() {
  vgStop(); const run = vg.run, live = () => vg && vg.run === run;
  const video = el("video", { playsinline: true, muted: true, autoplay: true }); video.muted = true;
  const hint = el("p", { class: "vg-hint", role: "status", text: "📷 J’ouvre la caméra…" }), hand = vgManual(), view = el("div", { class: "vg-cam" }, video, el("div", { class: "vg-aim" }));
  vgPut(view, hint, hand);
  const fail = t => { if (!live()) return; vgStop(); view.hidden = true; hint.textContent = frTypo(t); hand.open = true; hand.before(vgBtn("🔄 Réessayer la caméra", vgScan)); };
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail("😕 La caméra n’est pas disponible ici. Utilise la photo ou les chiffres.");
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: "environment" }, width: { ideal: 1920 }, height: { ideal: 1080 } } });
    if (!live()) { st.getTracks().forEach(t => t.stop()); return; }
    vg.stream = st; video.srcObject = st; await video.play().catch(() => {});
  } catch (e) { return fail(e && e.name === "NotAllowedError" ? "🔒 La caméra est bloquée. Touche « Réessayer » puis « Autoriser », ou tape les chiffres." : "😕 La caméra ne s’ouvre pas. Utilise la photo ou les chiffres."); }
  try { await vgLib(); } catch { return fail("😕 Le lecteur n’a pas pu se charger. Vérifie le réseau, ou tape les chiffres."); }
  if (!live()) return;
  hint.textContent = frTypo("Place le code-barres dans le cadre. Si c’est flou, recule un peu.");
  const c = el("canvas"), x = c.getContext("2d", { willReadFrequently: true }); let last = null, turn = 0;
  const tick = async () => {
    if (!live()) return; let code = null;
    try {
      const w = video.videoWidth, h = video.videoHeight;
      if (w && h) {
        // une fois sur deux : toute l’image, puis seulement le centre, en plus net
        const z = turn++ % 2 ? 1 : 0.6, sw = w * z, sh = h * z, k = Math.min(1, 1000 / Math.max(sw, sh)); c.width = Math.round(sw * k); c.height = Math.round(sh * k);
        x.drawImage(video, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, c.width, c.height); code = await vgRead(x.getImageData(0, 0, c.width, c.height));
      }
    } catch {}
    if (!live()) return;
    if (code && code === last) { if (navigator.vibrate) navigator.vibrate(60); return vgLook(code); } // lu deux fois pareil : pas d’erreur de lecture
    if (code) last = code; vg.timer = setTimeout(tick, 120);
  };
  tick();
}
const VG_LOOK = { yes: ["ok", "✅", "Oui"], no: ["no", "❌", "Non"], maybe: ["hm", "❓", "Incertain"] };
function vgTile(name, r, yes) {
  const [cls, ico, word] = VG_LOOK[r.v], more = r.why.length - 6;
  const note = r.clash ? "La base se contredit : vérifie l’étiquette." : r.v === "no" ? (r.why.length ? "À cause de :" : "D’après la base, sans préciser l’ingrédient.")
    : r.v === "maybe" ? (r.why.length ? "L’origine peut être animale :" : r.said ? "Annoncé sur l’emballage, mais ingrédients non vérifiables." : "Pas assez d’informations.") : r.label ? "Annoncé sur l’emballage." : r.sugar ? yes + " Sucre compté comme végétal." : yes;
  return el("div", { class: "vg-tile " + cls }, el("div", { class: "vg-q", text: name }), el("div", { class: "vg-a" }, el("span", { text: ico, "aria-hidden": "true" }), " " + word), el("div", { class: "vg-n", text: note }),
    r.why.length ? el("ul", {}, ...r.why.slice(0, 6).map(t => el("li", { text: t })), more > 0 ? el("li", { text: `et ${more} autre${more > 1 ? "s" : ""}` }) : null) : null);
}
async function vgLook(code) {
  vgStop(); const run = vg.run, live = () => vg && vg.run === run;
  vgPut(el("div", { class: "lec-card" }, el("span", { class: "emo", text: "🔎" }), el("div", { text: "Je cherche ce produit…" }), el("div", { class: "small muted", text: code })));
  const again = vgBtn("📷 Scanner un autre produit", vgScan, "btn lec-go vg-go");
  let p = null, beauty = false;
  try { p = await vgFetch("openfoodfacts", code); if (!p) { p = await vgFetch("openbeautyfacts", code); beauty = !!p; } }
  catch (e) {
    if (!live()) return; const busy = /http 429/.test(e.message);
    return vgPut(el("div", { class: "lec-card" }, el("span", { class: "emo", text: busy ? "⏳" : "📡" }), el("div", { class: "lec-name", text: busy ? "Trop de scans d’un coup" : "Pas de réponse" }), el("div", { text: busy ? "Attends une minute, puis réessaie." : "Le réseau passe peut-être mal dans le magasin. Je ne peux rien dire sur ce produit." })), vgBtn("🔄 Réessayer", () => vgLook(code), "btn lec-go vg-go"), again);
  }
  if (!live()) return;
  if (!p) return vgPut(el("div", { class: "lec-card vg-unk" }, el("span", { class: "emo", text: "🤷‍♀️" }), el("div", { class: "lec-name", text: "Produit inconnu" }), el("div", { text: "Il n’est pas dans la base. Lis les ingrédients sur l’emballage." }), el("div", { class: "small muted", text: code })), again, vgManual());
  const r = vgVerdict(p, beauty), img = /^https:\/\/images\.open(food|beauty)facts\.org\//.test(p.image_front_small_url || "") ? p.image_front_small_url : null;
  const tr = vgTags(p, "traces_tags").map(t => VG_ALLERG[t]).filter(Boolean).map(t => t[0]);
  vgPut(el("div", { class: "vg-prod" }, img ? el("img", { src: img, alt: "", onerror: e => e.target.remove() }) : null, el("div", {}, el("b", { text: p.product_name_fr || p.product_name || "Produit sans nom" }), el("div", { class: "small muted", text: [p.brands, p.quantity].filter(Boolean).join(" · ") }))),
    el("div", { class: "vg-two" }, vgTile("🥚 Végétarien", r.vege, "Ni viande, ni poisson, ni gélatine trouvés."), vgTile("🌱 Vegan", r.vegan, "Aucun ingrédient animal trouvé.")),
    tr.length ? el("p", { class: "small", text: "⚠️ Traces possibles : " + tr.join(", ") }) : null, again,
    r.has ? el("details", { class: "inline-open" }, el("summary", { text: "📋 Ingrédients" }), el("p", { class: "small", text: r.text.replace(/_/g, "") })) : null,
    el("p", { class: "small muted" }, "Données " + (beauty ? "Open Beauty Facts" : "Open Food Facts") + ", remplies par des bénévoles. En cas de doute, l’étiquette a raison."));
  vg.box.scrollTop = 0;
}
$("#vg-open").addEventListener("click", () => { if (vg) return; vg = { box: el("div", { id: "vg", class: "lecvg", role: "dialog", "aria-modal": "true", "aria-label": "Scanner végétarien ou vegan" }), stream: null, timer: 0, run: 0 }; document.body.append(vg.box); vgScan(); });
// téléphone verrouillé ou autre appli : la caméra s’éteint, et se rallume au retour
document.addEventListener("visibilitychange", () => { if (!vg) return; if (document.hidden) { if (vg.stream) { vgStop(); vg.back = true; } } else if (vg.back) { vg.back = false; vgScan(); } });
})();
