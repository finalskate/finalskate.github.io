/* guides.spec.js — tous les guides, à chaque largeur : affichage, coches, sauvegarde, hors ligne. */
"use strict";
const { test, expect } = require("@playwright/test");
const { GUIDES, lireRef, sansReseau, ecoute, ouvre, idsEnDur, releveIds, parcours } = require("./outils.js");
const { demarre } = require("./serveur.js");
const ids = o => Object.keys(o).filter(i => !i.startsWith("étape n° "));

for (const { id, cle } of GUIDES) test.describe(id, () => {
  for (const version of ["switch", "ps"]) test(`affichage ${version} : ni débordement, ni erreur, rien n'a changé`, async ({ browser }, info) => {
    const ctx = await browser.newContext({ ...info.project.use, serviceWorkers: "block" });
    await sansReseau(ctx);
    const page = await ctx.newPage(), erreurs = ecoute(page);
    await ouvre(page, id);
    const { ecrans, defauts } = await page.evaluate(parcours, version);
    expect(Object.keys(ecrans).length).toBeGreaterThan(9);
    expect.soft(defauts, "défauts d'affichage").toEqual([]);
    expect.soft(erreurs, "erreurs de la page").toEqual([]);
    const ref = lireRef(id);
    expect(ref, `pas de référence : npm run reference -- ${id}`).not.toBeNull();
    expect(ecrans, `Le contenu de ${id} a changé. Si c'est voulu : npm run reference -- ${id}`).toEqual(ref.ecrans[version]);
    await ctx.close();
  });

  test("coches publiées : clé, id et titres inchangés", async ({ page, context }) => {
    expect(cle, "clé de sauvegarde renommée : toute la progression serait perdue").toBe(lireRef(id).cle);
    await sansReseau(context); await ouvre(page, id);
    const avant = lireRef(id).ids, neuf = await page.evaluate(releveIds);
    const casse = Object.keys(avant).filter(i => neuf[i] !== avant[i]).map(i => `${i} : « ${avant[i]} » → ${i in neuf ? `« ${neuf[i]} »` : "disparu"}`);
    expect(casse, "id publiés modifiés").toEqual([]);
    /* Une sauvegarde complète d'un joueur doit revenir entière */
    const perdus = await page.evaluate(l => { load({ ...structuredClone(DEFAULTS), done: Object.fromEntries(l.map(i => [i, 1])) }); return l.filter(i => !done(i)); }, ids(avant));
    expect(perdus).toEqual([]);
  });

  test("id écrits en dur dans data.js, sans doublon", () => {
    const l = idsEnDur(id), vus = new Set();
    expect(l.filter(([, i]) => typeof i !== "string" || !i).map(x => x[0]), "sans id").toEqual([]);
    expect(l.filter(([, i]) => vus.has(i) || !vus.add(i)).map(x => x.join(" : ")), "id en double").toEqual([]);
  });

  test("coche d'un id inconnu : gardée, sans fausser le total", async ({ page, context }) => {
    await sansReseau(context); await ouvre(page, id);
    const r = await page.evaluate(() => {
      const total = () => JSON.stringify(JEU.total()), avant = total();
      load({ ...structuredClone(DEFAULTS), done: { "id-perdu": 1 } }); save(); render();
      const garde = !!lire(GUIDE.cle).done["id-perdu"], copie = JEU.exporter();
      const apres = total(); JEU.effacer(); JEU.importer(copie);
      return { garde, importe: !!lire(GUIDE.cle).done["id-perdu"], egal: apres === avant };
    });
    expect(r).toEqual({ garde: true, importe: true, egal: true });
  });

  test("sauvegarde illisible : mise de côté", async ({ page, context }) => {
    await sansReseau(context); await ouvre(page, id);
    await page.evaluate(c => { load = () => { throw 0; }; localStorage.setItem(c, '{"done":{"x":1}}'); demarrer(); }, cle);
    expect(await page.evaluate(c => lire(c + "-secours"), cle)).toEqual({ done: { x: 1 } });
  });

  for (const deja of [false, true]) test(`stockage protégé : ${deja ? "déjà accordé, rien n'est demandé" : "demandé une fois, dès la première coche"}`, async ({ page, context }) => {
    await sansReseau(context);
    await page.addInitScript(oui => { window.demandes = 0; Object.defineProperty(navigator, "storage", { value: { persisted: async () => oui, persist: async () => { window.demandes++; return false; } } }); }, deja);
    await ouvre(page, id);
    const nav = page.locator("nav [data-tab=story]"); await nav.click();
    expect(await page.evaluate(() => demandes), "sans coche").toBe(0);
    await page.evaluate(async l => { for (const i of l) { setDone(i, true); save(); await 0; } await new Promise(ok => setTimeout(ok, 50)); }, Object.keys(lireRef(id).ids).slice(0, 3));
    expect(await page.evaluate(() => demandes)).toBe(deja ? 0 : 1);
  });

  test("sauvegarde : cocher, recharger, copier, effacer, importer", async ({ page, context }) => {
    await sansReseau(context); const erreurs = ecoute(page);
    await ouvre(page, id);
    await page.locator("nav [data-tab=story]").click();
    const coche = page.locator("#app [data-tick]:visible").first(), quoi = await coche.getAttribute("data-tick");
    await coche.click();
    const garde = () => page.evaluate(([c, q]) => !!JSON.parse(localStorage.getItem(c) || "{}").done?.[q], [cle, quoi]);
    expect(await garde(), `rangé sous ${cle}`).toBe(true);
    await page.reload(); await page.locator("#app > *").first().waitFor();
    expect(await page.evaluate(q => done(q), quoi), "après rechargement").toBe(true);
    await page.locator("#gear").click(); await page.locator("#exp").click();
    await expect(page.locator("#imp")).not.toHaveValue("");
    const copie = await page.locator("#imp").inputValue();
    await page.locator("#rst").click();
    await expect.poll(garde, "effacé").toBe(false);
    await page.locator("#gear").click(); await page.locator("#imp").fill(copie); await page.locator("#doimp").click();
    await expect.poll(garde, "importé").toBe(true);
    expect(erreurs).toEqual([]);
  });

  test("hors ligne : le guide et ses captures gardées s'ouvrent sans réseau", async ({ page, context }) => {
    /* Un serveur rien que pour ce test, qu'on coupe pour de vrai */
    const s = await demarre(0), base = `http://127.0.0.1:${s.address().port}/kh/`;
    try {
      await sansReseau(context);
      await page.goto(base); await page.waitForFunction(() => navigator.serviceWorker.controller);
      const capture = await page.evaluate(async () => { const u = "https://www.gamerguides.com/essai.png"; await (await caches.open("kh-img")).put(u, await fetch("icon-192.png")); return u; });
      s.closeAllConnections(); await new Promise(ok => s.close(ok));
      await context.unrouteAll(); await context.setOffline(true);
      await page.goto(base + "?jeu=" + id);                                // jamais ouvert en ligne : tout vient du cache
      /* Ce titre n'est posé qu'une fois le guide dessiné : le message « n'a pas pu se charger » ne suffit pas */
      await expect(page.locator("#title a"), "guide dessiné sans réseau").toBeVisible();
      expect(await page.evaluate(() => GUIDE.id)).toBe(id);
      expect(await page.evaluate(u => new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = u; }), capture), "capture gardée").toBe(true);
    } finally { s.closeAllConnections(); s.close(); }
  });
});

test("accueil : tous les jeux, sans débordement ni erreur", async ({ page, context }) => {
  await sansReseau(context); const erreurs = ecoute(page);
  await ouvre(page);
  await expect(page.locator("a.jeu")).toHaveCount(GUIDES.length);
  const trop = await page.evaluate(() => {
    document.querySelectorAll("details").forEach(d => { d.open = true; });
    return [...document.querySelectorAll("#app *")].filter(e => { const r = e.getBoundingClientRect(); return r.width && !e.ownerSVGElement && (r.right > document.documentElement.clientWidth + 1 || r.left < -1); }).map(e => `${e.tagName} : ${e.textContent.trim().slice(0, 50)}`);
  });
  expect(trop).toEqual([]); expect(erreurs).toEqual([]);
});

for (const [ancien, jeu] of [["kh15", "kh1"], ["khcom", "com"]]) test(`ancienne adresse ${ancien}/ : mène à ${jeu}`, async ({ page, context }) => {
  await sansReseau(context);
  await page.goto(`/${ancien}/`);
  await page.waitForURL(`**/kh/?jeu=${jeu}`);
});
