import { expect, test, type Locator, type Page } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

/** Responde uma questão de texto e espera o retorno aparecer. */
async function responder(resposta: Locator, texto: string, retorno: Locator) {
  // A aula carrega o progresso salvo logo depois de aparecer; se a resposta for
  // digitada nesse instante, a tela é redesenhada. Por isso tentamos até o retorno aparecer.
  await expect(async () => {
    if (await retorno.isVisible()) return;
    await resposta.fill(texto);
    await resposta.press('Enter');
    await expect(retorno).toBeVisible({ timeout: 1500 });
  }).toPass({ timeout: 10_000 });
}

const contarTentativas = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<number>((ok) => {
        const req = indexedDB.open('techmaster');
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('tentativas')) return ok(0);
          const c = db.transaction('tentativas', 'readonly').objectStore('tentativas').count();
          c.onsuccess = () => ok(c.result);
        };
        req.onerror = () => ok(0);
      }),
  );

test('primeira visita leva às boas-vindas', async ({ page }) => {
  await page.goto('');
  await expect(page).toHaveURL(/#\/boas-vindas/);
});

test('aula: responder, errar, tentar de novo e acertar', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/logica.m02.a01?etapa=ex-guiado');
  await expect(page.getByRole('heading', { name: 'Exercício guiado' })).toBeVisible({
    timeout: 15_000,
  });

  const resposta = page.getByRole('textbox', { name: 'O que aparece na tela?' });
  await responder(resposta, '8', page.getByText('v[2] vale 8, mas v[3]'));

  await page.getByRole('button', { name: 'Tentar de novo' }).first().click();
  await responder(resposta, '12', page.getByText('v[1] = 4; v[2] = 4 * 2 = 8'));
  expectSemErros();
});

test('o progresso sobrevive a recarregar a página', async ({ page }) => {
  await abrir(page, '/aula/logica.m01.a01?etapa=diag');
  await page.locator('input[type=radio]').first().check();
  await page.getByRole('button', { name: 'Verificar' }).first().click();
  await expect.poll(() => contarTentativas(page)).toBeGreaterThan(0);

  await page.reload();
  await page.goto('#/progresso');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await contarTentativas(page)).toBeGreaterThan(0);
});

test('busca encontra aulas e termos', async ({ page }) => {
  await abrir(page, '/busca?q=recursão');
  await expect(page.getByRole('link', { name: /Recursividade/ }).first()).toBeVisible();
});

test('trilha mostra os dois módulos de Lógica', async ({ page }) => {
  await abrir(page, '/trilha/logica');
  await expect(page.getByText('Do problema ao algoritmo').first()).toBeVisible();
  await page.getByRole('tab', { name: /Módulo 2/ }).click();
  await expect(page.getByText('Organizando dados e código').first()).toBeVisible();
});

test('aula de Fundamentos abre com a simulação de binário', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/fundamentos.m01.a01?etapa=demo');
  await expect(page.getByRole('heading', { name: 'Ligue e desligue os bits' })).toBeVisible();
  await expect(page.getByRole('region', { name: /binário/i }).first()).toBeVisible();
  expectSemErros();
});

test('trilha de Fundamentos mostra os dois módulos', async ({ page }) => {
  await abrir(page, '/trilha/fundamentos');
  await expect(page.getByText('Como o computador pensa').first()).toBeVisible();
  await page.getByRole('tab', { name: /Módulo 2/ }).click();
  await expect(page.getByText('Sistemas, redes e segurança').first()).toBeVisible();
});

test('aula de JavaScript executa o código no console', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/javascript.m01.a01?etapa=demo');
  await page.getByRole('button', { name: /executar/i }).click();
  await expect(page.getByRole('log')).toContainText('Ana tem 21 anos', { timeout: 15_000 });
  expectSemErros();
});

test('aula de SQL executa a consulta e mostra a tabela', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/sql.m01.a01?etapa=demo');
  await expect(page.getByRole('cell', { name: 'Sorocaba' }).first()).toBeVisible({
    timeout: 15_000,
  });
  await page.getByRole('button', { name: 'Executar' }).click();
  await expect(page.getByRole('columnheader', { name: 'cidade' })).toBeVisible();
  expectSemErros();
});

test('aula de Web mostra o editor com prévia isolada', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/web.m01.a01?etapa=demo');
  await expect(page.getByLabel('Código HTML')).toBeVisible({ timeout: 15_000 });
  await expect(page.getByTitle('Prévia da página')).toBeVisible();
  await page.getByRole('tab', { name: 'CSS' }).click();
  await expect(page.getByLabel('Código CSS')).toContainText('font-family');
  expectSemErros();
});

test('exercício de SQL: escrever a consulta e ser corrigido pelo resultado', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/sql.m01.a01?etapa=desafio');
  const campo = page.getByLabel('Sua consulta (SQL)');
  await campo.fill('SELECT nome FROM clientes;');
  await page.getByRole('button', { name: 'Verificar' }).first().click();
  await expect(page.getByText(/devolveu 1 coluna/)).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Tentar de novo' }).click();
  await campo.fill('SELECT nome, idade FROM clientes;');
  await page.getByRole('button', { name: 'Verificar' }).first().click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('desafio de Python: o código roda no interpretador isolado e é corrigido', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/python.m01.a03?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill('def somar_pares(numeros):\n    return sum(numeros)\n');
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Ainda não', { exact: true }).first()).toBeVisible({
    timeout: 15_000,
  });
  await page.getByRole('button', { name: 'Tentar de novo' }).click();
  await campo.fill(
    'def somar_pares(numeros):\n    total = 0\n    for n in numeros:\n        if n % 2 == 0:\n            total += n\n    return total\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Python para Dados: desafio de normalização corrigido pelo interpretador', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/python-dados.m01.a02?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def normalizar(valores):\n    if len(valores) == 0:\n        return []\n    menor = min(valores)\n    maior = max(valores)\n    if maior == menor:\n        return [0 for v in valores]\n    return [round((v - menor) / (maior - menor), 2) for v in valores]\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Machine Learning com Python: desafio de divisão treino/teste', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/ml-python.m01.a03?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def dividir(dados, proporcao):\n    n = int(len(dados) * proporcao)\n    return [dados[:n], dados[n:]]\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('APIs com FastAPI: desafio de roteamento corrigido pelo interpretador', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/fastapi-api.m01.a01?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def rotear(rotas, metodo, caminho):\n    existe = False\n    for m, c, nome in rotas:\n        if c == caminho:\n            existe = True\n            if m == metodo:\n                return [200, nome]\n    if existe:\n        return [405, None]\n    return [404, None]\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('GitHub: desafio de versionamento semântico corrigido pelo interpretador', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/github.m02.a03?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def proxima_versao(versao, mudanca):\n    partes = versao.split(".")\n    a = int(partes[0])\n    b = int(partes[1])\n    c = int(partes[2])\n    if mudanca == "major":\n        return f"{a + 1}.0.0"\n    if mudanca == "minor":\n        return f"{a}.{b + 1}.0"\n    return f"{a}.{b}.{c + 1}"\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Onde parei: lista a aula começada e permite continuar', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/logica.m01.a01');
  await page
    .getByRole('button', { name: /Próxima|Continuar|Avançar/ })
    .first()
    .click();
  await abrir(page, '/onde-parei');
  await expect(page.getByRole('heading', { name: 'Onde parei' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Continuar' }).first()).toBeVisible();
  expectSemErros();
});

test('LLMs e RAG: desafio de recuperação corrigido pelo interpretador', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/llm-rag.m01.a04?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def recuperar(pergunta, docs, k):\n    q = set(pergunta.lower().split())\n    notas = []\n    for i in range(len(docs)):\n        palavras = set(docs[i].lower().split())\n        n = 0\n        for w in q:\n            if w in palavras:\n                n = n + 1\n        if n > 0:\n            notas.append([-n, i])\n    notas = sorted(notas)\n    saida = []\n    for par in notas[:k]:\n        saida.append(par[1])\n    return saida\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Engenharia de Dados: desafio de carga incremental corrigido pelo interpretador', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/engenharia-dados.m01.a04?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*Python\s*\)/);
  await campo.fill(
    'def carga_incremental(destino, novos):\n    mapa = {}\n    for r in destino:\n        mapa[r["id"]] = r["valor"]\n    for r in novos:\n        mapa[r["id"]] = r["valor"]\n    saida = []\n    for i in sorted(mapa.keys()):\n        saida.append({"id": i, "valor": mapa[i]})\n    return saida\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Service Desk: pergunta de resposta curta não pede código', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/suporte.m01.a01?etapa=ex-guiado');
  await expect(page.getByRole('heading', { name: 'Exercício guiado' })).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByText('Situação', { exact: true })).toBeVisible();
  await expect(page.getByText(/Leia o código/)).toHaveCount(0);
  const resposta = page.getByRole('textbox', { name: 'Sua resposta' });
  await resposta.fill('requisição');
  await page.getByRole('button', { name: 'Verificar' }).first().click();
  await expect(page.getByText(/Correto|Certo|Acertou/i).first()).toBeVisible();
  expectSemErros();
});

test('Atualizar app fica na barra de cima, ao lado da busca', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/');
  const botao = page.getByRole('banner').getByRole('button', { name: 'Atualizar app' });
  await expect(botao).toBeVisible();
  await botao.click();
  await expect(page.getByText(/versão mais recente|Atualizando|Sem conexão/)).toBeVisible();
  expectSemErros();
});

test('Grupo de estudo: stack da empresa reúne as disciplinas, todas já publicadas', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/escolas');
  await page.getByRole('tab', { name: /Grupos de estudo/ }).click();
  await page.getByRole('link', { name: /Stack de desenvolvimento da empresa/ }).click();
  await expect(
    page.getByRole('heading', { name: 'Stack de desenvolvimento da empresa' }),
  ).toBeVisible();
  const lista = page.getByRole('list', { name: 'Disciplinas do grupo' });
  await expect(lista.getByText('C#', { exact: true })).toBeVisible();
  await expect(lista.getByText('Em construção')).toHaveCount(0);
  await expect(lista.getByRole('link', { name: /Abrir Flutter/ })).toBeVisible();
  await lista.getByRole('link', { name: /Abrir C#/ }).click();
  await expect(page).toHaveURL(/#\/trilha\/csharp$/);
  expectSemErros();
});

test('Vue.js: desafio de interpolação corrigido pelo interpretador', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/vue.m01.a01?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*JavaScript\s*\)/);
  await campo.fill(
    'function renderizar(template, dados) {\n  return template.replace(/\\{\\{\\s*(\\w+)\\s*\\}\\}/g, (_, k) => (k in dados ? String(dados[k]) : ""));\n}\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Versão nova: cartão animado aparece e "Lembrar em 1 h" o esconde', async ({ page }) => {
  await page.route('**/versao.json*', (rota) =>
    rota.fulfill({ contentType: 'application/json', body: '{"versao":"29991231.2359"}' }),
  );
  await abrir(page, '/');
  const cartao = page.getByRole('alertdialog', { name: 'Nova versão disponível' });
  await expect(cartao).toBeVisible({ timeout: 10_000 });
  await expect(cartao.getByRole('button', { name: 'Atualizar agora' })).toBeVisible();
  await expect(page.getByRole('banner').getByRole('button', { name: 'Atualizar app' })).toHaveClass(
    /tem-versao-nova/,
  );
  await cartao.getByRole('button', { name: '1 h' }).click();
  await expect(cartao).toBeHidden();
});

test('Versão nova: ao atualizar, o cartão mostra a porcentagem', async ({ page }) => {
  await page.route('**/versao.json*', (rota) =>
    rota.fulfill({ contentType: 'application/json', body: '{"versao":"29991231.2359"}' }),
  );
  await abrir(page, '/');
  const cartao = page.getByRole('alertdialog', { name: 'Nova versão disponível' });
  await cartao.getByRole('button', { name: 'Atualizar agora' }).click();
  await expect(cartao.getByRole('progressbar')).toBeVisible();
  await expect(cartao.getByText(/^\d+%$/)).toBeVisible();
});

test('Configurações: seção Aplicativo mostra a versão e o botão de atualizar', async ({ page }) => {
  await abrir(page, '/configuracoes');
  const secao = page.getByRole('region', { name: 'Aplicativo' });
  await expect(secao.getByText(/Versão instalada/)).toBeVisible();
  await expect(secao.getByRole('button', { name: 'Atualizar app' })).toBeVisible();
});

test('Celular: o conteúdo não fica sob a aba escondida do menu', async ({ page }) => {
  for (const rota of [
    '/escolas',
    '/',
    '/configuracoes',
    '/grupo/stack-dev-empresa',
    '/trilha/csharp',
  ]) {
    await abrir(page, rota);
    const caixa = await page.locator('#conteudo h1').first().boundingBox();
    // A aba escondida do menu ocupa os 18 px da esquerda: o texto precisa começar depois dela.
    expect(caixa?.x ?? 0, rota).toBeGreaterThanOrEqual(20);
  }
});

test('Escolas: abas em carrossel trocam de seção, por teclado e pelo endereço', async ({
  page,
}) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/escolas');
  const iniciante = page.getByRole('tab', { name: /Iniciante/ });
  await iniciante.click();
  await expect(iniciante).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('link', { name: /Fundamentos/ }).first()).toBeVisible();
  await iniciante.press('ArrowRight');
  await expect(page.getByRole('tab', { name: /Intermediário/ })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await abrir(page, '/escolas?aba=escolas');
  await expect(page.getByRole('tab', { name: /Por escola/ })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  await expect(page.getByText('ESCOLA A').first()).toBeVisible();
  expectSemErros();
});

test('Onde parei: abas separam aulas em andamento e disciplinas', async ({ page }) => {
  await abrir(page, '/aula/logica.m01.a01');
  await page
    .getByRole('button', { name: /Próxima|Continuar|Avançar/ })
    .first()
    .click();
  await abrir(page, '/onde-parei');
  await page.getByRole('tab', { name: /Disciplinas em curso/ }).click();
  await expect(page.getByRole('heading', { name: /Disciplinas em curso/ })).toBeVisible();
  await page.getByRole('tab', { name: /Concluídas/ }).click();
  await expect(page.getByText(/Nenhuma disciplina concluída/)).toBeVisible();
});

test('Node.js: desafio do event loop corrigido pelo interpretador', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/nodejs.m01.a02?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*JavaScript\s*\)/);
  await campo.fill(
    'function ordemExecucao(tarefas) {\n  const saida = [];\n  for (const tipo of ["sync", "micro", "macro"]) {\n    for (const t of tarefas) if (t.tipo === tipo) saida.push(t.nome);\n  }\n  return saida;\n}\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Flutter: desafio de layout corrigido e grupo sem itens em construção', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/flutter.m01.a03?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*JavaScript\s*\)/);
  await campo.fill(
    'function dividirEspaco(total, filhos) {\n  const fixos = filhos.reduce((s, f) => s + (f.largura ?? 0), 0);\n  const sobra = Math.max(0, total - fixos);\n  const soma = filhos.reduce((s, f) => s + (f.flex ?? 0), 0);\n  return filhos.map((f) => (f.largura !== undefined ? f.largura : soma === 0 ? 0 : (sobra * f.flex) / soma));\n}\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Claude: trilha tem a aba Atualizações com filtro e fonte oficial', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/trilha/claude');
  await page.getByRole('tab', { name: /Atualizações/ }).click();
  await expect(page.getByRole('heading', { name: 'O que mudou e como usar' })).toBeVisible();
  const lista = page.getByRole('list', { name: 'Novidades' });
  await expect(lista.getByText('Claude Opus 5.6 e Claude Sonnet 5.6')).toBeVisible();
  await page.getByRole('button', { name: 'Claude Code', exact: true }).click();
  await expect(lista.getByText('Claude Opus 5.6 e Claude Sonnet 5.6')).toHaveCount(0);
  await expect(lista.getByRole('link', { name: /CHANGELOG do Claude Code/ }).first()).toBeVisible();
  expectSemErros();
});

test('Claude: desafio de custo da API corrigido pelo interpretador', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/aula/claude.m02.a01?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*JavaScript\s*\)/);
  await campo.fill(
    'function custoRequisicao(uso, preco) {\n  const total = (uso.entrada * preco.entrada + uso.saida * preco.saida) / 1_000_000;\n  return Math.round(total * 1e6) / 1e6;\n}\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Claude: módulo 3 aparece na trilha e o desafio de curvas é corrigido', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/trilha/claude?modulo=claude.m03');
  await expect(
    page.getByText('Direção visual: como pedir um design com identidade própria ao Claude'),
  ).toBeVisible();
  await abrir(page, '/aula/claude.m03.a02?etapa=desafio');
  const campo = page.getByLabel(/Seu código \(\s*JavaScript\s*\)/);
  await campo.fill(
    'function interpolar(de, para, t, curva) {\n  const x = Math.min(1, Math.max(0, t));\n  let p = x;\n  if (curva === "entrada") p = x * x;\n  else if (curva === "saida") p = 1 - (1 - x) * (1 - x);\n  else if (curva === "suave") p = x * x * (3 - 2 * x);\n  return Math.round((de + (para - de) * p) * 1000) / 1000;\n}\n',
  );
  await page.getByRole('button', { name: 'Rodar testes' }).click();
  await expect(page.getByText('Correto!')).toBeVisible({ timeout: 15_000 });
  expectSemErros();
});

test('Grupo de estudo: Claude reúne curso, módulo visual e bases', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/escolas');
  await page.getByRole('tab', { name: /Grupos de estudo/ }).click();
  await page.getByRole('link', { name: /Claude: do primeiro uso ao visual único/ }).click();
  const lista = page.getByRole('list', { name: 'Disciplinas do grupo' });
  await expect(lista.getByRole('link', { name: /Abrir Claude/ })).toBeVisible();
  await expect(lista.getByText('Em construção')).toHaveCount(0);
  await lista.getByRole('link', { name: /Abrir Claude/ }).click();
  await expect(page).toHaveURL(/#\/trilha\/claude$/);
  expectSemErros();
});

test('Botão Menu no topo abre o menu lateral e navega', async ({ page }) => {
  await abrir(page, '/');
  const botao = page.getByRole('button', { name: 'Menu' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-expanded', 'true');
  await page
    .getByRole('navigation', { name: 'Principal' })
    .getByRole('link', { name: 'Glossário' })
    .click();
  await expect(page).toHaveURL(/\/glossario/);
  await expect(botao).toHaveAttribute('aria-expanded', 'false');
});

test('Tamanho da letra: A+, A− e modo Auto ajustam a tela', async ({ page }) => {
  await abrir(page, '/');
  await page.getByRole('button', { name: 'Menu' }).click();
  const html = page.locator('html');
  const aumentar = page.getByRole('button', { name: 'Aumentar letra' }).locator('visible=true');
  await aumentar.click();
  await expect(html).toHaveClass(/texto-grande/);
  await page.getByRole('button', { name: 'Diminuir letra' }).locator('visible=true').click();
  await page.getByRole('button', { name: 'Diminuir letra' }).locator('visible=true').click();
  await expect(html).toHaveClass(/texto-pequeno/);
  await page.getByRole('button', { name: 'Auto' }).locator('visible=true').click();
  await expect(html).toHaveClass(/texto-auto/);
  await page.reload();
  await expect(html).toHaveClass(/texto-auto/);
});

test('Configurações: desligar o botão Menu, o cubo e os botões de letra', async ({ page }) => {
  await abrir(page, '/configuracoes');
  const menu = page.getByRole('button', { name: 'Menu', exact: true });
  await expect(menu).toBeVisible();
  await page.getByRole('switch', { name: /Botão Menu no topo/ }).uncheck();
  await expect(menu).toHaveCount(0);
  // última forma de navegação: o cubo não pode ser desligado junto
  await expect(page.getByRole('switch', { name: /Cubo de navegação/ })).toBeDisabled();
  await page.getByRole('switch', { name: /Botões de tamanho da letra/ }).uncheck();
  await expect(page.getByRole('button', { name: 'Aumentar letra' })).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toHaveCount(0);
  await page.getByRole('switch', { name: /Botão Menu no topo/ }).check();
  await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeVisible();
});
