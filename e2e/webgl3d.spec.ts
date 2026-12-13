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
  const caixa = await faixa.boundingBox();
  if (!caixa) throw new Error('faixa sem caixa');
  const cx = caixa.x + caixa.width / 2;
  const cy = caixa.y + caixa.height / 2;
  if (isMobile) {
    // arrastar para a esquerda leva o anel à aba seguinte
    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx - 60, cy, { steps: 4 });
    await page.mouse.move(cx - 130, cy, { steps: 4 });
    await page.mouse.up();
  } else {
    await faixa.hover();
    await page.mouse.wheel(0, 120);
  }
  await expect(page).toHaveURL(/#\/escolas$/);
  await page.waitForTimeout(500);
  if (CAPTURAR) await page.screenshot({ path: 'docs/evidencias/webgl/carrossel-2.png' });
  // o menu lateral continua funcionando e a faixa acompanha
  if (!isMobile) {
    await page.getByRole('link', { name: 'Laboratórios' }).click();
    await expect(page).toHaveURL(/#\/labs$/);
  }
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

test('carrossel: a aba sob o mouse ganha holofote', async ({ page, isMobile }) => {
  test.skip(isMobile === true || process.env['CAPTURAR_3D'] !== '1', 'só captura em desktop');
  await page.addInitScript(() => {
    localStorage.setItem('tm-nav3d', '1');
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./#/escolas');
  const faixa = page.getByTestId('nav3d');
  await expect(faixa).toBeVisible({ timeout: 15_000 });
  const c = await faixa.boundingBox();
  if (!c) throw new Error('sem caixa');
  await page.mouse.move(c.x + c.width / 2 + 330, c.y + c.height / 2);
  await page.waitForTimeout(1200);
  await faixa.screenshot({ path: 'docs/evidencias/webgl/holofote.png' });
});

test('celular: dois dedos deslizando para cima abrem a busca e o arrastar do carrossel ganha vinheta', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile !== true, 'gesto de toque');
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    localStorage.setItem('tm-nav3d', '1');
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./');
  const faixa = page.getByTestId('nav3d');
  await expect(faixa).toBeVisible({ timeout: 15_000 });
  // arrastar: a vinheta liga enquanto o dedo desliza e desliga ao soltar
  const c = await faixa.boundingBox();
  if (!c) throw new Error('sem caixa');
  const cx = c.x + c.width / 2;
  const cy = c.y + c.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx - 40, cy, { steps: 4 });
  await expect(page.locator('[data-nav3d]')).toHaveAttribute('data-arrastando', '1');
  await page.waitForTimeout(500);
  if (process.env['CAPTURAR_3D'] === '1') {
    await page.screenshot({
      path: 'docs/evidencias/webgl/vinheta-celular.png',
      clip: { x: 0, y: 0, width: c.width, height: c.y + c.height + 20 },
    });
  }
  await page.mouse.up();
  await expect(page.locator('[data-nav3d]')).not.toHaveAttribute('data-arrastando', '1');
  // dois dedos deslizando de baixo para cima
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

test('a faixa do carrossel cresce sobre o conteúdo ao passar o mouse e recolhe depois', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile === true, 'o mouse não existe no celular');
  const { expectSemErros } = vigiarErros(page);
  await page.addInitScript(() => {
    localStorage.setItem('tm-nav3d', '1');
    sessionStorage.setItem('tm-intro-visto', '1');
    localStorage.setItem('tm:boasVindas', 'feita');
  });
  await page.goto('./#/escolas');
  const faixa = page.getByTestId('nav3d');
  await expect(faixa).toBeVisible({ timeout: 15_000 });
  const titulo = page.getByRole('heading', { name: 'Escolas' });
  const yTitulo = (await titulo.boundingBox())?.y ?? 0;
  const antes = (await faixa.boundingBox())?.height ?? 0;
  if (process.env['CAPTURAR_3D'] === '1') {
    await page.screenshot({
      path: 'docs/evidencias/webgl/faixa-recolhida.png',
      clip: { x: 0, y: 0, width: 1280, height: 260 },
    });
  }
  const c = await faixa.boundingBox();
  if (!c) throw new Error('sem caixa');
  await page.mouse.move(c.x + c.width / 2 + 200, c.y + c.height / 2);
  await expect
    .poll(async () => (await faixa.boundingBox())?.height ?? 0, { timeout: 5_000 })
    .toBeGreaterThan(antes + 60);
  // o conteúdo não se mexe: a faixa cresce por cima
  expect((await titulo.boundingBox())?.y ?? 0).toBe(yTitulo);
  await page.waitForTimeout(600);
  if (process.env['CAPTURAR_3D'] === '1') {
    await page.screenshot({
      path: 'docs/evidencias/webgl/faixa-aberta.png',
      clip: { x: 0, y: 0, width: 1280, height: 260 },
    });
  }
  await page.mouse.move(640, 600);
  await expect
    .poll(async () => (await faixa.boundingBox())?.height ?? 0, { timeout: 5_000 })
    .toBeLessThan(antes + 10);
  expectSemErros();
});
