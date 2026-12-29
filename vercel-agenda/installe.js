/* À l'installation : copie la lecture d'agenda du dépôt (version figée, empreinte vérifiée). */
const URL_ = "https://raw.githubusercontent.com/cecilehanan-prog/Vie-quotidienne/6c7f6d3e4d67b722cc54002df08dff6a8f0b8730/netlify/functions/agenda.js";
const SHA = "6237dacd919bb8b07bafddcca34894650acf7051b954812c67eaa2e177ba3f2f";
fetch(URL_).then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); }).then(t => {
  if (require("crypto").createHash("sha256").update(t).digest("hex") !== SHA) throw new Error("empreinte différente");
  require("fs").writeFileSync(__dirname + "/lecture.js", t); console.log("lecture.js prêt");
}).catch(e => { console.error(e.message); process.exit(1); });
