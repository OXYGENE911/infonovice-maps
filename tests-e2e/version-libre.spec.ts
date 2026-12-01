/* LA VERSION LIBRE SE DIT, ET MÈNE À MAPS PRO (ALLURE-PRO-2, 28/11/2026).
   Armelin : « sans outils ni fonction avancée [...] afficher des liens pour découvrir Maps Pro [...] un bandeau pour
   indiquer qu'il s'agit d'une version light et de démo [...] il faut que les gens comprennent de suite que Maps libre
   n'est pas Maps Pro ». Ce que le parcours MESURE : le bandeau est en tête de l'en-tête et se lit sur le plus étroit
   des téléphones visés ; ses liens et celui du menu mènent à Maps Pro ; le menu n'a plus d'outils. */
import { test, expect } from '@playwright/test';
import { simulerTuiles, simulerCommunes } from './tuiles-simulees';
import { ouvrirMenu } from './volets';

const PRO = 'https://maps-pro.infonovice.fr/?depuis=maps-libre';

test('LE BANDEAU DIT « VERSION LIBRE ET ALLÉGÉE » ET MÈNE À MAPS PRO ; LE MENU N’A PLUS D’OUTILS', async ({ page }) => {
  await simulerTuiles(page);
  await simulerCommunes(page);
  await page.goto('/');
  await expect(page.locator('#carte canvas.maplibregl-canvas')).toBeVisible({ timeout: 15_000 });
  const bandeau = page.locator('.entete .entete-libre');
  await expect(bandeau).toBeVisible();
  await expect(bandeau).toContainText('Version libre et allégée');
  await expect(bandeau).toContainText('une démonstration de Maps Pro');
  await expect(bandeau.getByRole('link', { name: 'Découvrir Maps Pro' })).toHaveAttribute('href', PRO);
  // Il se lit le premier : avant la marque et la recherche.
  const ordre = await page.locator('.entete').evaluate((e) => [...e.children].map((c) => c.className));
  expect(ordre[0]).toContain('entete-libre');

  await ouvrirMenu(page);
  await expect(page.locator('a.menu-pro')).toHaveAttribute('href', PRO);
  await expect(page.locator('a.menu-pro')).toContainText('Découvrir Maps Pro');
  await expect(page.locator('details.outils, .outils-tuile')).toHaveCount(0);
});

test('À 360 PX, LE BANDEAU SE LIT EN ENTIER ET LE LIEN VERS MAPS PRO RESTE DANS L’ÉCRAN', async ({ browser }) => {
  const contexte = await browser.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  const page = await contexte.newPage();
  await simulerTuiles(page);
  await simulerCommunes(page);
  await page.goto('/');
  await expect(page.locator('#carte canvas.maplibregl-canvas')).toBeVisible({ timeout: 15_000 });
  const lien = page.locator('.entete-libre a');
  await expect(page.locator('.entete-libre')).toContainText('Version libre et allégée');
  await expect(lien).toBeVisible();
  const b = (await lien.boundingBox())!;
  expect(b.x).toBeGreaterThanOrEqual(0);
  expect(b.x + b.width).toBeLessThanOrEqual(360);
  const entete = (await page.locator('.entete').boundingBox())!;
  const menu = (await page.locator('details.reglages > summary').boundingBox())!;
  expect(entete.x + entete.width).toBeLessThanOrEqual(menu.x - 4);
  // Les contrôles du haut se rangent sous l'en-tête, même grandi par le bandeau : rien ne passe dessous.
  const iti = (await page.locator('.maplibregl-ctrl-top-left summary').filter({ hasText: 'Itinéraire' }).boundingBox())!;
  expect(iti.y).toBeGreaterThanOrEqual(entete.y + entete.height);
  await contexte.close();
});
