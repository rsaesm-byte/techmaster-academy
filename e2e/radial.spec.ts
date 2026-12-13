import { expect, test, type Page } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

const secao = (page: Page) => page.locator('section[aria-label="Seletor de matérias"]');
const titulo = (page: Page) => secao(page).getByRole('heading', { level: 2 });
const proxima = (page: Page) => page.getByRole('button', { name: 'Próxima matéria' });
const anterior = (page: Page) => page.getByRole('button', { name: 'Matéria anterior' });

async function total(page: Page): Promise<number> {
  const texto = await secao(page)
    .getByText(/^\d+ \/ \d+$/)
    .textContent();
  return Number(texto?.split('/')[1]);
}

/** Espera a transição acabar: só resta um bloco de texto e um fundo. */
async function estabilizar(page: Page) {
  await expect(secao(page).locator('[data-texto]')).toHaveCount(1, { timeout: 5000 });
  await expect(secao(page).locator('[data-fundo]')).toHaveCount(1);
}

async function aberto(page: Page) {
  await abrir(page, '/');
  await page.evaluate(() => sessionStorage.removeItem('tm:radial:ativo'));
  await page.reload();
  await expect(secao(page)).toBeVisible();
}

test('as matérias vêm do catálogo e o link do botão é a rota real', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await aberto(page);
  const n = await total(page);
  expect(n).toBeGreaterThan(20);
  const href = await secao(page)
    .getByRole('link', { name: /Acessar matéria/ })
    .getAttribute('href');
  expect(href).toMatch(/#\/trilha\/[a-z0-9-]+$/);
  await expect(titulo(page)).toHaveCount(1);
  expectSemErros();
});

test('com movimento: durante o giro existem dois fundos e dois textos, e ao fim só um', async ({
  page,
}) => {
  await aberto(page);
  const primeiro = await titulo(page).textContent();
  await proxima(page).click();
  await expect(secao(page).locator('[data-fundo]')).toHaveCount(2);
  await expect(secao(page).locator('[data-texto]')).toHaveCount(2);
  await estabilizar(page);
  expect(await titulo(page).textContent()).not.toBe(primeiro);
  await expect(secao(page).getByRole('status')).toContainText(/Matéria 2 de \d+:/);
});

test('infinito: da última para a primeira e de volta, sem sair da sequência', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  const n = await total(page);
  const primeiro = await titulo(page).textContent();
  await anterior(page).click(); // da primeira para a última
  await estabilizar(page);
  await expect(
    secao(page).getByText(`${String(n).padStart(2, '0')} / ${String(n).padStart(2, '0')}`),
  ).toBeVisible();
  const ultimo = await titulo(page).textContent();
  expect(ultimo).not.toBe(primeiro);
  await proxima(page).click(); // da última para a primeira
  await estabilizar(page);
  expect(await titulo(page).textContent()).toBe(primeiro);
  // uma volta completa devolve à mesma matéria
  for (let i = 0; i < n; i++) {
    await proxima(page).click();
    await estabilizar(page);
  }
  expect(await titulo(page).textContent()).toBe(primeiro);
});

test('cliques rápidos: no máximo um comando pendente e tudo permanece sincronizado', async ({
  page,
}) => {
  await aberto(page);
  for (let i = 0; i < 6; i++) await proxima(page).click({ noWaitAfter: true, force: true });
  await page.waitForTimeout(2600);
  await estabilizar(page);
  await expect(secao(page).getByText(/^0[1-9] \/ \d+$/)).toBeVisible();
  const contador = await secao(page)
    .getByText(/^\d+ \/ \d+$/)
    .textContent();
  const posicao = Number(contador?.split('/')[0]);
  expect(posicao).toBeLessThanOrEqual(3); // 1 + giro em andamento + 1 pendente
  const nome = await titulo(page).textContent();
  await expect(
    secao(page).getByRole('link', {
      name: new RegExp(
        `Acessar matéria\\s*:\\s*${(nome ?? '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`,
      ),
    }),
  ).toBeVisible();
  await expect(secao(page).getByRole('status')).toContainText(nome ?? '');
});

test('a rotação seleciona e o botão abre; ao voltar, a seleção é restaurada', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  await proxima(page).click();
  await estabilizar(page);
  const nome = (await titulo(page).textContent()) ?? '';
  expect(page.url()).not.toContain('/trilha/'); // girar não troca de rota
  await secao(page)
    .getByRole('link', { name: /Acessar matéria/ })
    .click();
  await expect(page).toHaveURL(/#\/trilha\//);
  await page.goBack();
  await expect(secao(page)).toBeVisible();
  await expect(titulo(page)).toHaveText(nome);
});

test('teclado: setas giram quando o foco está no seletor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  const primeiro = await titulo(page).textContent();
  await proxima(page).focus();
  await page.keyboard.press('ArrowRight');
  await estabilizar(page);
  expect(await titulo(page).textContent()).not.toBe(primeiro);
  await page.keyboard.press('ArrowLeft');
  await estabilizar(page);
  expect(await titulo(page).textContent()).toBe(primeiro);
});

test('reduzir movimento: sem rotação nem deslocamento amplo, mas com todas as funções', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  await proxima(page).click();
  const t0 = Date.now();
  await estabilizar(page);
  expect(Date.now() - t0).toBeLessThan(900);
  await expect(secao(page).getByRole('status')).toContainText(/Matéria 2 de/);
});

test('swipe horizontal troca a matéria e não captura a rolagem vertical', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  const primeiro = await titulo(page).textContent();
  const mover = (dx: number, dy: number) =>
    secao(page).evaluate(
      (el, [x, y]) => {
        const r = el.getBoundingClientRect();
        const base = { pointerType: 'touch', bubbles: true, isPrimary: true };
        el.dispatchEvent(
          new PointerEvent('pointerdown', { ...base, clientX: r.left + 200, clientY: r.top + 200 }),
        );
        el.dispatchEvent(
          new PointerEvent('pointermove', {
            ...base,
            clientX: r.left + 200 + (x ?? 0),
            clientY: r.top + 200 + (y ?? 0),
          }),
        );
        el.dispatchEvent(new PointerEvent('pointerup', { ...base }));
      },
      [dx, dy],
    );
  await mover(10, 150); // quase vertical: não conta
  await page.waitForTimeout(300);
  expect(await titulo(page).textContent()).toBe(primeiro);
  await mover(-120, 10);
  await estabilizar(page);
  expect(await titulo(page).textContent()).not.toBe(primeiro);
  await mover(120, 0);
  await estabilizar(page);
  expect(await titulo(page).textContent()).toBe(primeiro);
});

test('roda do mouse sobre o seletor troca a matéria sem rolar a página', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await aberto(page);
  const primeiro = await titulo(page).textContent();
  const caixa = await secao(page).boundingBox();
  if (!caixa) throw new Error('seletor sem caixa');
  await page.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2);
  const y0 = await page.evaluate(() => window.scrollY);
  await page.mouse.wheel(0, 120);
  await estabilizar(page);
  expect(await titulo(page).textContent()).not.toBe(primeiro);
  expect(await page.evaluate(() => window.scrollY)).toBe(y0);
  await page.waitForTimeout(1100); // fim da trava anti-inércia
  await page.mouse.wheel(0, -120);
  await estabilizar(page);
  expect(await titulo(page).textContent()).toBe(primeiro);
});

test('imagem ausente: usa a arte temática sem quebrar o layout', async ({ page }) => {
  await aberto(page);
  await expect(secao(page).locator('[data-fundo] svg')).toHaveCount(1);
  const caixa = await secao(page).boundingBox();
  expect(caixa?.width).toBeGreaterThan(300);
  expect(caixa?.height).toBeGreaterThan(300);
});

test.describe('capturas de evidência', () => {
  test.skip(
    !process.env.RADIAL_CAPTURAS,
    'defina RADIAL_CAPTURAS=1 para gerar as imagens em docs/evidencias/radial',
  );
  test('anterior, meio da rotação e seguinte', async ({ page }, info) => {
    await aberto(page);
    const nome = info.project.name;
    const pasta = 'docs/evidencias/radial';
    await page.waitForTimeout(400);
    await secao(page).screenshot({ path: `${pasta}/${nome}-1-anterior.png` });
    await proxima(page).click();
    await page.waitForTimeout(520);
    await secao(page).screenshot({ path: `${pasta}/${nome}-2-meio-da-rotacao.png` });
    await estabilizar(page);
    await secao(page).screenshot({ path: `${pasta}/${nome}-3-seguinte.png` });
  });
});
