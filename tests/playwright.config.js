/* Deux largeurs de téléphone, dans le Chrome déjà installé (aucun navigateur à télécharger). */
"use strict";
const { defineConfig } = require("@playwright/test");
const tel = largeur => ({ name: `${largeur} px`, use: { viewport: { width: largeur, height: 780 } } });
module.exports = defineConfig({
  testDir: __dirname,
  fullyParallel: true,
  workers: 4,
  timeout: 60000,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:4173", channel: "chrome", isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
  projects: [tel(390), tel(340)],
  webServer: { command: "node serveur.js", cwd: __dirname, url: "http://127.0.0.1:4173/kh/", reuseExistingServer: false }
});
