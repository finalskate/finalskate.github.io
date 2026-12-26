/* serveur.js — sert le dépôt comme GitHub Pages, sans rien installer.
   Lancé par Playwright (port 4173), ou par les tests hors ligne sur un port libre. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const RACINE = path.join(__dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json", ".md": "text/plain; charset=utf-8" };

function demarre(port) {
  const s = http.createServer((q, r) => {
    let f = path.join(RACINE, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (f !== RACINE && !f.startsWith(RACINE + path.sep)) { r.writeHead(403).end(); return; }
    if (f.endsWith(path.sep)) f += "index.html";
    fs.readFile(f, (e, d) => { r.writeHead(e ? 404 : 200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); r.end(e ? "" : d); });
  });
  return new Promise(ok => s.listen(port, "127.0.0.1", () => ok(s)));
}
module.exports = { demarre };
if (require.main === module) demarre(4173);
