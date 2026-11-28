/* L'ALLURE DE MAPS PRO (ALLURE-PRO-1, 28/11/2026) : l'apparence seule, src/styles/allure.css.
   Ce que le parcours MESURE : Bélia est dans la marque ; « Itinéraire » est le bouton bleu plein ; sur le plus étroit
   des téléphones visés (360 px), l'en-tête tient sur une rangée sans recouvrir le Menu, et le champ de recherche
   garde une largeur utile. Contre-épreuve : retirer l'import d'allure.css de main.ts rougit les deux parcours. */
import { test, expect } from '@playwright/test';
import { simulerTuiles, simulerCommunes } from './tuiles-simulees';

test('LA MARQUE PORTE BÉLIA, ET « ITINÉRAIRE » EST LE BOUTON BLEU PLEIN', async ({ page }) => {
  await simulerTuiles(page);
  await simulerCommunes(page);
  await page.goto('/');
  await expect(page.locator('#carte canvas.maplibregl-canvas')).toBeVisible({ timeout: 15_000 });
  const logo = page.locator('.entete-marque .entete-logo');
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  const iti = page.locator('.maplibregl-ctrl-top-left summary').filter({ hasText: 'Itinéraire' });
  const style = await iti.evaluate((e) => {
    const s = getComputedStyle(e);
    return { fond: s.backgroundColor, texte: s.color, rayon: parseFloat(s.borderTopLeftRadius) };
  });
  expect(style.fond).toBe('rgb(34, 114, 196)');
  expect(style.texte).toBe('rgb(255, 255, 255)');
  expect(style.rayon).toBeGreaterThanOrEqual(20);
});

test('À 360 PX, L’EN-TÊTE TIENT SUR UNE RANGÉE SANS RECOUVRIR LE MENU', async ({ browser }) => {
  const contexte = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  const page = await contexte.newPage();
  await simulerTuiles(page);
  await simulerCommunes(page);
  await page.goto('/');
  await expect(page.locator('#carte canvas.maplibregl-canvas')).toBeVisible({ timeout: 15_000 });
  const boite = async (s: string) => (await page.locator(s).first().boundingBox())!;
  const entete = await boite('.entete');
  const champ = await boite('.entete input');
  const menu = await boite('.reglages summary');
  // 4 px d'écart au moins : la largeur du Menu varie de quelques pixels selon la police du système (CI sous Linux).
  expect(entete.x + entete.width).toBeLessThanOrEqual(menu.x - 4);
  expect(champ.x + champ.width).toBeLessThanOrEqual(entete.x + entete.width);
  expect(champ.width).toBeGreaterThanOrEqual(80);
  expect(entete.height).toBeLessThanOrEqual(56);
  await contexte.close();
});
