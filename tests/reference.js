/* reference.js — enregistre l'état publié d'un guide, auquel les tests comparent.
     npm run reference -- kh2           après une modification VOULUE de kh2
     npm run reference -- kh2 --force   accepte aussi qu'un id déjà publié change (des coches seront perdues)
   Il faut nommer les guides : on ne valide jamais par accident un guide qu'on ne voulait pas toucher. */
"use strict";
const fs = require("fs"), path = require("path"), { chromium } = require("@playwright/test");
const { GUIDES, fichierRef, lireRef, sansReseau, ouvre, releveIds, parcours } = require("./outils.js");
const { demarre } = require("./serveur.js");
(async () => {
  const force = process.argv.includes("--force"), voulus = process.argv.slice(2).filter(a => a !== "--force");
  if (!voulus.length || voulus.some(v => !GUIDES.some(g => g.id === v))) { console.error("Nomme le ou les guides : " + GUIDES.map(g => g.id).join(", ")); process.exit(1); }
  const s = await demarre(0), nav = await chromium.launch({ channel: "chrome" });
  for (const id of voulus) {
    const ctx = await nav.newContext({ baseURL: `http://127.0.0.1:${s.address().port}`, serviceWorkers: "block", viewport: { width: 390, height: 780 }, isMobile: true, hasTouch: true });
    await sansReseau(ctx); const page = await ctx.newPage(); await ouvre(page, id);
    const ids = await page.evaluate(releveIds), avant = lireRef(id)?.ids || {};
    const cle = GUIDES.find(g => g.id === id).cle, ancienne = lireRef(id)?.cle;
    if (ancienne && ancienne !== cle) { console.error(`${id} : la clé ${ancienne} est devenue ${cle}. Refusé : remets l'ancienne.`); process.exitCode = 1; await ctx.close(); continue; }
    const casse = Object.keys(avant).filter(i => ids[i] !== avant[i]);
    casse.forEach(i => console.log(`  ${i} : « ${avant[i]} » → ${i in ids ? `« ${ids[i]} »` : "disparu"}`));
    if (casse.length && !force) { console.error(`${id} : ${casse.length} id publiés modifiés, rien n'est enregistré. Simple titre corrigé ? Relance avec --force. Sinon, rends-leur leur id.`); process.exitCode = 1; await ctx.close(); continue; }
    const ecrans = {}; for (const v of ["switch", "ps"]) ecrans[v] = (await page.evaluate(parcours, v)).ecrans;
    fs.mkdirSync(path.dirname(fichierRef(id)), { recursive: true });
    fs.writeFileSync(fichierRef(id), JSON.stringify({ cle, ids, ecrans }, null, 1) + "\n");
    console.log(`${id} : ${Object.keys(ids).length} id, ${Object.keys(ecrans.switch).length} écrans enregistrés`);
    await ctx.close();
  }
  await nav.close(); s.close();
})();
