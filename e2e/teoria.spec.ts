import { expect, test } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

test('Teoria completa: abas, navegação entre partes e link da aula', async ({ page }) => {
  const erros = vigiarErros(page);
  await abrir(page, '/aula/fundamentos.m01.a01');

  // A aula oferece a teoria completa.
  await page.getByRole('link', { name: /Teoria completa/ }).click();
  await expect(page.getByRole('heading', { name: /Bits e binário/ }).first()).toBeVisible();
  await expect(page.getByText('TEORIA COMPLETA')).toBeVisible();

  // Cinco partes em abas; a primeira está aberta.
  await expect(page.getByText('parte 1 de 5')).toBeVisible();

  // Troca de aba pelo carrossel.
  await page.getByRole('tab', { name: /Conceitos/ }).click();
  await expect(page.getByRole('heading', { name: /Conceitos/ }).first()).toBeVisible();
  await expect(page).toHaveURL(/aba=conceitos/);

  // Botão de próxima parte leva à aba seguinte.
  await page.getByRole('button', { name: /Próxima parte/ }).click();
  await expect(page).toHaveURL(/aba=pratica/);

  // Volta à aula com exercícios.
  await page
    .getByRole('link', { name: /Ir para a aula e os exercícios/ })
    .first()
    .click();
  await expect(page).toHaveURL(/aula\/fundamentos\.m01\.a01$/);

  erros.expectSemErros();
});
