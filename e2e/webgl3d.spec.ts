import { expect, test } from '@playwright/test';
import { vigiarErros } from './apoio';

const CAPTURAR = process.env['CAPTURAR_3D'] === '1';

test('abertura 3D toca, pode ser pulada e não volta na mesma sessão', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => sessionStorage.setItem('tm-intro-forcar', '1'));
  await page.goto('./');
  const abertura = page.getByTestId('abertura');
  await expect(abertura).toBeVisible({ timeout: 15_000 });
  await expect(page.locator('canvas.tm-abertura-canvas')).toBeVisible();
  if (CAPTURAR) {
    await page.waitForTimeout(1200);
    await page.screenshot({ path: 'docs/evidencias/webgl/abertura-1.png' });
    await page.waitForTimeout(900);
    await page.screenshot({ path: 'docs/evidencias/webgl/abertura-2.png' });
  }
  if (!CAPTURAR) await page.getByRole('button', { name: 'Pular abertura' }).click();
  await expect(abertura).toHaveCount(0, { timeout: 5_000 });
  await page.reload();
  await expect(page.getByTestId('abertura')).toHaveCount(0);
  expectSemErros();
});

test('carrossel 3D das abas navega ao tocar num cartão e acompanha o menu', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile === true, 'a faixa 3D aparece só em telas largas');
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    localStorage.setItem('tm-nav3d', '1');
    sessionStorage.setItem('tm-intro-visto', '1');
  });
  await page.goto('./');
  const faixa = page.getByTestId('nav3d');
  await expect(faixa).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(600);
  if (CAPTURAR) await page.screenshot({ path: 'docs/evidencias/webgl/carrossel-1.png' });
  // roda do mouse sobre a faixa: avança para a próxima aba (Painel → Trilhas)
  await faixa.hover();
  await page.mouse.wheel(0, 120);
  await expect(page).toHaveURL(/#\/escolas$/);
  await page.waitForTimeout(500);
  if (CAPTURAR) await page.screenshot({ path: 'docs/evidencias/webgl/carrossel-2.png' });
  // o menu lateral continua funcionando e a faixa acompanha
  await page.getByRole('link', { name: 'Laboratórios' }).click();
  await expect(page).toHaveURL(/#\/labs$/);
  if (CAPTURAR) {
    const nomes = [
      'Painel',
      'Trilhas',
      'Revisão',
      'Meu progresso',
      'Laboratórios',
      'Glossário',
      'Configurações',
    ];
    for (const [i, nome] of nomes.entries()) {
      await page.getByRole('link', { name: nome, exact: true }).click();
      await page.waitForTimeout(1100);
      await faixa.screenshot({ path: `docs/evidencias/webgl/aba-${i + 1}.png` });
    }
  }
  expectSemErros();
});
