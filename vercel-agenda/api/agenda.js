/* Relais Agenda sur Vercel (accord de CéHa, 29/12) : même lecture que netlify/functions/agenda.js, copiée au moment de l'installation.
   L'appli envoie ses liens en POST (jamais dans l'adresse). Rien n'est gardé ni écrit, pas même dans les journaux. */
const { handler } = require("../lecture.js");
const OK = ["https://cecilehanan-prog.github.io"];
module.exports = async (req, res) => {
  const o = req.headers.origin || "";
  res.setHeader("Vary", "Origin"); res.setHeader("Cache-Control", "no-store");
  if (!OK.includes(o)) { res.statusCode = 403; return res.end('{"error":"origine refusée"}'); }
  res.setHeader("Access-Control-Allow-Origin", o); res.setHeader("Access-Control-Allow-Methods", "POST"); res.setHeader("Access-Control-Allow-Headers", "Content-Type"); res.setHeader("Access-Control-Max-Age", "86400");
  if (req.method === "OPTIONS") { res.statusCode = 204; return res.end(); }
  let body; try { body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {}); } catch { body = "x"; }
  const r = await handler({ httpMethod: req.method, body });
  res.statusCode = r.statusCode; for (const k in r.headers) res.setHeader(k, r.headers[k]); res.end(r.body);
};
