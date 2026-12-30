import { expect, test } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

test('trilhas mostram a jornada do iniciante ao avançado em ordem', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/escolas');
  await expect(page.getByRole('heading', { name: 'Sua jornada de estudo' })).toBeVisible();
  const etapas = page.getByRole('heading', { level: 3 });
  await expect(etapas.nth(0)).toContainText('Iniciante');
  await expect(etapas.nth(1)).toContainText('Intermediário');
  await expect(etapas.nth(2)).toContainText('Avançado');
  await expect(page.getByText('PRÓXIMA PARADA')).toHaveCount(1);
  const geral = page.getByRole('progressbar', { name: 'Progresso na jornada completa' });
  await expect(geral).toHaveAttribute('aria-valuetext', '0% concluído, 0% dominado');
  // Cada etapa tem a sua aba, com as matérias e o progresso de cada uma.
  await page.getByRole('tab', { name: /Intermediário/ }).click();
  await expect(page.getByText('PRÓXIMA PARADA')).toHaveCount(0);
  await expect(page.getByRole('progressbar', { name: /^Progresso em / }).first()).toBeVisible();
  expectSemErros();
});

test('exercício oferece onde rever a base, com links para as aulas', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/sio.m01.a02?etapa=desafio');
  const resumo = page.getByText('Não lembro ou ainda não aprendi isto').first();
  await expect(resumo).toBeVisible({ timeout: 15_000 });
  await resumo.click();
  const base = page.getByRole('link', {
    name: 'Tipos de sistemas de informação e níveis da empresa',
  });
  await expect(base.first()).toHaveAttribute('href', '#/aula/sio.m01.a01');
  await base.first().click();
  await expect(page).toHaveURL(/#\/aula\/sio\.m01\.a01/);
  expectSemErros();
});

test('a trilha de uma matéria mostra o percentual concluído e dominado', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/trilha/sio');
  const barra = page.getByRole('progressbar', { name: /^Progresso em Sistemas de Informação/ });
  await expect(barra).toHaveAttribute('aria-valuetext', '0% concluído, 0% dominado');
  await expect(page.getByText('0/5 aulas').first()).toBeVisible();
  expectSemErros();
});
