import { expect, test } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

test('Biblioteca de teoria: lista por disciplina e abre a teoria', async ({ page }) => {
  const erros = vigiarErros(page);
  await abrir(page, '/teoria');
  await expect(page.getByRole('heading', { name: 'Biblioteca de teoria', level: 1 })).toBeVisible();
  await page.locator('a[href$="/teoria"][href*="/aula/"]').first().click();
  await expect(page).toHaveURL(/\/aula\/.+\/teoria/);
  expect(erros).toEqual([]);
});
