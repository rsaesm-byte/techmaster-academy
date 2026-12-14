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

test('clicar na marca do cabeçalho toca a abertura de novo', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => sessionStorage.setItem('tm-intro-visto', '1'));
  await page.goto('./');
  await page.evaluate(() => localStorage.setItem('tm:boasVindas', 'feita'));
  await page.reload();
  await expect(page.getByTestId('abertura')).toHaveCount(0);
  await page.getByRole('link', { name: /TechMaster Academy — ir para o painel/ }).click();
  await expect(page.getByTestId('abertura')).toBeVisible({ timeout: 10_000 });
  if (process.env['CAPTURAR_3D'] === '1') {
    await page.waitForTimeout(5400);
    await page.screenshot({ path: 'docs/evidencias/webgl/abertura-final.png' });
  }
  if (process.env['CAPTURAR_3D'] !== '1') {
    await page.getByRole('button', { name: 'Pular abertura' }).click();
  }
  await expect(page.getByTestId('abertura')).toHaveCount(0, { timeout: 5_000 });
  expectSemErros();
});

test('Ctrl+K abre a busca rápida, acha uma aula e navega com o teclado', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile === true, 'atalho de teclado');
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./');
  await page.keyboard.press('Control+k');
  const painel = page.getByRole('dialog', { name: 'Busca rápida' });
  await expect(painel).toBeVisible({ timeout: 10_000 });
  const caixa = page.getByRole('combobox', { name: /Buscar aulas/ });
  await expect(caixa).toBeFocused();
  // sem texto, mostra atalhos para as abas
  await expect(page.getByRole('option', { name: /Laboratórios/ })).toBeVisible();
  await caixa.fill('equilíbrio');
  await expect(page.getByRole('option').first()).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(painel).toHaveCount(0);
  await expect(page).toHaveURL(/#\/(aula|glossario)/);
  // Esc fecha
  await page.keyboard.press('Control+k');
  await expect(painel).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(painel).toHaveCount(0);
  expectSemErros();
});

test('setas do cubo: direita, cima e baixo levam às abas e às faces certas', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./#/escolas');
  await page.getByRole('button', { name: /^Próxima aba: Revisão/ }).click();
  await expect(page).toHaveURL(/#\/revisao$/);
  await page.getByRole('button', { name: /^Face de cima: Configurações/ }).click();
  await expect(page).toHaveURL(/#\/configuracoes$/);
  await expect(page.getByRole('button', { name: /^Face de cima/ })).toBeDisabled();
  await page.getByRole('button', { name: /^Face de baixo: Revisão/ }).click();
  await expect(page).toHaveURL(/#\/revisao$/);
  await page.getByRole('button', { name: /^Face de baixo: Onde parei/ }).click();
  await expect(page).toHaveURL(/#\/onde-parei$/);
  await expect(page.getByRole('button', { name: /^Face de baixo/ })).toBeDisabled();
  expectSemErros();
});

test('deslizar sobre as setas para a esquerda volta uma aba', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./#/revisao');
  const pad = await page.getByTestId('pad-navegacao').boundingBox();
  if (!pad) throw new Error('sem pad');
  const cx = pad.x + pad.width / 2;
  const cy = pad.y + pad.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx - 50, cy, { steps: 5 });
  await page.mouse.up();
  await expect(page).toHaveURL(/#\/escolas$/);
  expectSemErros();
});

test('celular: dois dedos deslizando para cima abrem a busca', async ({ page, isMobile }) => {
  test.skip(isMobile !== true, 'gesto de toque');
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./');
  await page.evaluate(() => {
    const toque = (id: number, x: number, y: number) =>
      new Touch({ identifier: id, target: document.body, clientX: x, clientY: y });
    const enviar = (tipo: string, ts: Touch[]) =>
      window.dispatchEvent(new TouchEvent(tipo, { touches: ts, bubbles: true }));
    enviar('touchstart', [toque(1, 120, 600), toque(2, 220, 600)]);
    enviar('touchmove', [toque(1, 120, 540), toque(2, 220, 540)]);
    enviar('touchmove', [toque(1, 122, 450), toque(2, 222, 450)]);
  });
  await expect(page.getByRole('dialog', { name: 'Busca rápida' })).toBeVisible({ timeout: 10_000 });
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Busca rápida' })).toHaveCount(0);
  expectSemErros();
});
