/* L'ALLURE DE MAPS PRO (ALLURE-PRO-1, 28/11/2026) : l'apparence seule, src/styles/allure.css.
   Ce que le parcours MESURE : Bélia est dans la marque ; « Itinéraire » est le bouton bleu plein ; sur le plus étroit
   des téléphones visés (360 px), la marque et la recherche tiennent sur une rangée sans recouvrir le Menu, et le champ
   de recherche garde une largeur utile. Contre-épreuve : retirer l'import d'allure.css de main.ts rougit les deux
   parcours.
   ALLURE-PRO-2 (28/11/2026) : le bandeau « Version libre et allégée » coiffe désormais l'en-tête, qui compte donc deux
   rangées. La mesure porte sur la rangée de la marque et de la recherche, plus sur toute la hauteur de l'en-tête. */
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

test('À 360 PX, LA MARQUE ET LA RECHERCHE TIENNENT SUR UNE RANGÉE SANS RECOUVRIR LE MENU', async ({ browser }) => {
  const contexte = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  const page = await contexte.newPage();
  await simulerTuiles(page);
  await simulerCommunes(page);
  await page.goto('/');
  await expect(page.locator('#carte canvas.maplibregl-canvas')).toBeVisible({ timeout: 15_000 });
  const boite = async (s: string) => (await page.locator(s).first().boundingBox())!;
  const entete = await boite('.entete');
  const champ = await boite('.entete input');
  const marque = await boite('.entete-marque');
  const menu = await boite('details.reglages > summary');
  // 4 px d'écart au moins : la largeur du Menu varie de quelques pixels selon la police du système (CI sous Linux).
  expect(entete.x + entete.width).toBeLessThanOrEqual(menu.x - 4);
  expect(champ.x + champ.width).toBeLessThanOrEqual(entete.x + entete.width);
  // Le champ garde de quoi lire ce qu'on tape, quelle que soit la police (75 px sous Linux le 28/11, quand le nom
  // s'affichait encore à côté) ; le nom reste celui du lien, pour les lecteurs d'écran.
  expect(champ.width).toBeGreaterThanOrEqual(140);
  await expect(page.getByRole('link', { name: 'Infonovice Maps' })).toBeVisible();
  // Une seule rangée pour la marque et le champ : leurs milieux à moins de 8 px, et 56 px de haut au plus à eux deux.
  expect(Math.abs((marque.y + marque.height / 2) - (champ.y + champ.height / 2))).toBeLessThanOrEqual(8);
  expect(Math.max(marque.y + marque.height, champ.y + champ.height) - Math.min(marque.y, champ.y)).toBeLessThanOrEqual(56);
  await contexte.close();
});
