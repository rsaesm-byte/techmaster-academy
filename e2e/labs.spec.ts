import { expect, test } from '@playwright/test';
import { abrir, vigiarErros } from './apoio';

test('Visualizador executa um programa passo a passo', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/algoritmos');
  await page.getByRole('button', { name: 'Soma de 1 a 5 com para' }).click();
  const avancar = page.getByRole('button', { name: 'Avançar' });
  for (let i = 0; i < 30 && (await avancar.isEnabled()); i++) await avancar.click();
  await expect(page.getByText('Soma: 15').first()).toBeVisible();
  expectSemErros();
});

test('laboratório de ordenação ordena o vetor', async ({ page }) => {
  await abrir(page, '/lab/ordenacao');
  await expect(page.getByText('Comparações').first()).toBeVisible();
});

test('editor web roda o código isolado do app', async ({ page }) => {
  await abrir(page, '/lab/web');
  const quadro = page.frameLocator('iframe');
  await expect(quadro.locator('body')).toBeVisible();
  // O iframe não tem a mesma origem: não pode ler o armazenamento do app.
  const isolado = await page.evaluate(() => {
    const f = document.querySelector('iframe');
    try {
      return f?.contentWindow?.localStorage === undefined;
    } catch {
      return true;
    }
  });
  expect(isolado).toBe(true);
});

test('laboratório de portas: AND só acende com as duas entradas', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/portas');
  await expect(page.getByRole('img', { name: 'Saída: 0' })).toBeVisible();
  await page.getByRole('button', { name: 'Entrada A: 0' }).click();
  await page.getByRole('button', { name: 'Entrada B: 0' }).click();
  await expect(page.getByRole('img', { name: 'Saída: 1' })).toBeVisible();
  expectSemErros();
});

test('laboratório de CPU executa o programa até o fim', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/cpu');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Memória 0: 15')).toBeVisible();
  expectSemErros();
});

test('terminal simulado: criar pasta e arquivo', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/terminal');
  const campo = page.getByLabel(/aluno@techmaster/);
  await campo.fill('mkdir fotos');
  await campo.press('Enter');
  await campo.fill('ls');
  await campo.press('Enter');
  await expect(page.getByRole('log')).toContainText('fotos/');
  expectSemErros();
});

test('laboratório de sistemas: sub-rede e senha', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/sistemas');
  await page.getByRole('button', { name: 'IP e sub-redes' }).click();
  await expect(page.getByText('192.168.1.255')).toBeVisible();
  await page.getByRole('button', { name: 'Senhas' }).click();
  await expect(page.getByRole('status')).toContainText('fraca');
  expectSemErros();
});

test('laboratório de dados: RAID e cifra de César', async ({ page }) => {
  const { expectSemErros } = vigiarErros(page);
  await abrir(page, '/lab/dados');
  await page.getByRole('button', { name: 'RAID', exact: true }).click();
  await page.getByRole('button', { name: 'Disco 1: funcionando' }).click();
  await expect(page.getByRole('status')).toContainText('continuam acessíveis');
  await page.getByRole('button', { name: 'Cifra de César' }).click();
  await page.getByRole('button', { name: /Quebrar a cifra/ }).click();
  await expect(page.getByText(/^chave 25:/)).toBeVisible();
  expectSemErros();
});

test('laboratório 3D de variáveis: passo a passo, desafio e alternativa 2D', async ({ page }) => {
  await abrir(page, '/lab/memoria');
  await expect(page.getByText('não é uma JVM').first()).toBeVisible();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('26');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/mostrou 26/)).toBeVisible();
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'int idade = 30;\nint proximaIdade = idade + 1;\nSystem.out.println(proximaIdade);',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  // a alternativa 2D mostra os mesmos compartimentos
  const alternar = page.getByRole('button', { name: /Ver em (2D|3D)/ });
  if ((await alternar.textContent())?.includes('2D')) await alternar.click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText('proximaIdade').first()).toBeVisible();
});

test('laboratório de condicionais: desafio do limite 75', async ({ page }) => {
  await abrir(page, '/lab/condicionais');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'int nota = 70;\nif (nota >= 75) {\n    System.out.println("Aprovado");\n} else {\n    System.out.println("Reprovado");\n}',
  );
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('Reprovado');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de objetos: b = a compartilha o objeto', async ({ page }) => {
  await abrir(page, '/lab/objetos');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('21');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/ainda apontam para o mesmo objeto/)).toBeVisible();
});

test('laboratório de CSS: box model e flexbox', async ({ page }) => {
  await abrir(page, '/lab/box-model');
  await expect(page.locator('iframe[title="Prévia do CSS"]')).toBeVisible();
  await page.getByLabel('width').fill('250');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await abrir(page, '/lab/flexbox');
  await page.getByLabel('justify-content').selectOption('center');
  await page.getByLabel('align-items').selectOption('center');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de arrays: erro de índice e desafio do maior valor', async ({ page }) => {
  await abrir(page, '/lab/arrays');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'int[] notas = {7, 4, 9};\nint soma = 0;\nfor (int i = 0; i <= notas.length; i++) {\n    soma += notas[i];\n}\nSystem.out.println(soma);',
  );
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText(/ArrayIndexOutOfBoundsException/).first()).toBeVisible();
  await editor.fill(
    'int[] notas = {7, 4, 9};\nint maior = notas[0];\nfor (int i = 1; i < notas.length; i++) {\n    if (notas[i] > maior) {\n        maior = notas[i];\n    }\n}\nSystem.out.println(maior);',
  );
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de recursão: pilha e desafio da soma', async ({ page }) => {
  await abrir(page, '/lab/recursao');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('24');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'static int soma(int n) {\n    if (n <= 0) {\n        return 0;\n    }\n    return n + soma(n - 1);\n}\nSystem.out.println(soma(4));',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de exceções: captura e desafio', async ({ page }) => {
  await abrir(page, '/lab/excecoes');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('/ by zero');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'static int dividir(int a, int b) {\n    return a / b;\n}\ntry {\n    int r = dividir(10, 0);\n    System.out.println(r);\n} catch (ArithmeticException e) {\n    System.out.println(-1);\n}',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de herança: polimorfismo e desafio', async ({ page }) => {
  await abrir(page, '/lab/heranca');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('Au au');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'class Animal {\n    String nome;\n    void falar() {\n        System.out.println("...");\n    }\n}\nclass Gato extends Animal {\n    void falar() {\n        System.out.println("Miau");\n    }\n}\nAnimal g = new Gato();\ng.falar();',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de interfaces: contrato e desafio', async ({ page }) => {
  await abrir(page, '/lab/interfaces');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('Au au');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'interface Falante {\n    void falar();\n}\nclass Pato implements Falante {\n    void falar() {\n        System.out.println("Quack");\n    }\n}\nFalante p = new Pato();\np.falar();',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de event loop: ordem e desafio', async ({ page }) => {
  await abrir(page, '/lab/event-loop');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('A');
  await expect(page.getByLabel('Console')).toContainText('B');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'setTimeout(() => console.log("timer"), 0);\nPromise.resolve().then(() => console.log("promessa"));\nconsole.log("fim");',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de HTTP: status e desafio do POST', async ({ page }) => {
  await abrir(page, '/lab/http');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Resposta')).toContainText('404 Not Found');
  await page.getByRole('button', { name: /POST criar/ }).click();
  await expect(page.getByLabel('Exemplos')).toContainText('vistos');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await expect(page.getByLabel('Produtos no servidor')).toContainText('Lápis');
});

test('laboratório de GC: elegibilidade e desafio', async ({ page }) => {
  await abrir(page, '/lab/gc');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'class Pessoa {\n    String nome;\n}\nPessoa a = new Pessoa();\nPessoa b = new Pessoa();\nPessoa c = new Pessoa();\na = c;\nb = null;',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de pilhas e filas: LIFO e desafio', async ({ page }) => {
  await abrir(page, '/lab/pilhas-filas');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Console')).toContainText('3');
  const editor = page.getByRole('textbox', { name: /Código/ });
  await editor.fill(
    'Stack<Integer> p = new Stack<>();\np.push(1);\np.push(2);\np.push(3);\nSystem.out.println(p.pop());\nSystem.out.println(p.pop());\nSystem.out.println(p.pop());',
  );
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('painel de passos: trilha, o que mudou e reprodução automática', async ({ page }) => {
  await abrir(page, '/lab/pilhas-filas');
  await page.getByRole('button', { name: /Próximo passo/ }).click();
  await expect(page.getByText('PASSO 1/')).toBeVisible();
  await page.getByRole('button', { name: 'Ir ao passo 3', exact: true }).click();
  await expect(page.getByText('PASSO 3/')).toBeVisible();
  await expect(page.getByText('O que mudou')).toBeVisible();
  await page.getByRole('button', { name: 'Reiniciar' }).click();
  await page.getByLabel('Velocidade').selectOption({ label: 'Rápido' });
  await page.getByRole('button', { name: /Reproduzir/ }).click();
  await expect(page.getByRole('button', { name: /Reproduzir de novo/ })).toBeVisible({
    timeout: 20000,
  });
  await expect(page.getByLabel('Console')).toContainText('3');
});

test('exemplos selecionáveis e pacote animado no HTTP', async ({ page }) => {
  await abrir(page, '/lab/http');
  await page.getByRole('button', { name: /DELETE/ }).click();
  await expect(page.getByRole('textbox', { name: /Requisição/ })).toHaveValue(/DELETE/);
  await page.getByRole('button', { name: 'Próximo passo', exact: false }).click();
  await expect(page.getByTestId('http-trilha').locator('[data-fase]')).toBeVisible();
});

test('exemplos selecionáveis no laboratório de variáveis', async ({ page }) => {
  await abrir(page, '/lab/memoria');
  await page.getByRole('button', { name: /Trocar dois valores/ }).click();
  await expect(page.getByRole('textbox', { name: /Código/ })).toHaveValue(/int t = a;/);
});

test('laboratório de Git: grafo, merge e desafio', async ({ page }) => {
  await abrir(page, '/lab/git');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('img', { name: /Histórico: 2 commits/ })).toBeVisible();
  await page.getByRole('button', { name: /Merge com divergência/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('img', { name: /Histórico: 4 commits/ })).toBeVisible();
});

test('desafio concluído fica salvo e aparece na lista de laboratórios', async ({ page }) => {
  await abrir(page, '/lab/git');
  await page.getByRole('button', { name: /Merge com divergência/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await page.reload();
  await expect(page.getByText('✓ concluído')).toBeVisible();
  await abrir(page, '/labs');
  await expect(page.getByLabel('desafio concluído')).toHaveCount(1);
});

test('Meu progresso mostra os desafios de laboratório concluídos', async ({ page }) => {
  await abrir(page, '/lab/git');
  await page.getByRole('button', { name: /Merge com divergência/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await abrir(page, '/progresso');
  await expect(
    page.getByRole('heading', { name: /Desafios dos laboratórios · 1\/42/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /Nível 2 · 100 XP/ })).toBeVisible();
});

test('laboratório de injeção de SQL: ataque, defesa e desafio', async ({ page }) => {
  await abrir(page, '/lab/injecao-sql');
  await page.getByRole('button', { name: /Truque do/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText(/Isso NÃO deveria acontecer/)).toBeVisible();
  await page.getByLabel('Parametrizada (segura)').check();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText('Acesso negado.')).toBeVisible();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de hash: avalanche, sal e desafio', async ({ page }) => {
  await abrir(page, '/lab/hash-senhas');
  await expect(page.getByText(/Hashes diferentes em/)).toBeVisible();
  await page.getByRole('button', { name: /Vazamento sem sal/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Tabela vazada')).toContainText('qwerty');
  await page.getByRole('button', { name: /Senha forte com sal/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de phishing: marcar sinais, revelar e vencer o desafio', async ({ page }) => {
  await abrir(page, '/lab/phishing');
  const analisarEmail = async (nome: RegExp, marcas: string[], golpe: boolean) => {
    await page.getByRole('button', { name: nome }).first().click();
    for (const m of marcas)
      await page.getByRole('button', { name: m, exact: false }).first().click();
    await page.getByLabel(golpe ? /Golpe/ : /Legítimo/).check();
    await page.getByRole('button', { name: 'Analisar' }).click();
  };
  await analisarEmail(
    /Conta bloqueada/,
    [
      'Suporte <suporte@banc0',
      'URGENTE',
      'Prezado cliente',
      'www.meubanco.com.br/verificar',
      'informe sua senha',
    ],
    true,
  );
  await expect(page.getByText('✓ Análise perfeita')).toBeVisible();
  await analisarEmail(/Extrato mensal/, [], false);
  await expect(page.getByText('✓ Análise perfeita')).toBeVisible();
  await analisarEmail(
    /Folha de pagamento/,
    ['RH Empresa <rh@empresa-beneficios.net>', 'Anexo: folha_pagamento.pdf.exe', 'Abra hoje'],
    true,
  );
  await expect(page.getByText('✓ Análise perfeita')).toBeVisible();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de ponteiros: memória, erro de nullptr e desafio', async ({ page }) => {
  await abrir(page, '/lab/ponteiros');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByLabel('Memória')).toContainText('0x1000');
  await expect(page.getByLabel('Console')).toContainText('20');
  await page.getByRole('button', { name: /Erro: nullptr/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('Falha de segmentação');
  await page
    .getByRole('textbox', { name: /Código/ })
    .fill('int x = 1;\nint* p = &x;\n*p = 42;\nstd::cout << x;');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de memória dinâmica: vazamento, erro e desafio', async ({ page }) => {
  await abrir(page, '/lab/heap-cpp');
  await page.getByRole('button', { name: /Esqueceu o delete/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('list', { name: 'Heap' })).toContainText('0x5000');
  await expect(page.getByText(/vazamento de memória/).first()).toBeVisible();
  await page.getByRole('button', { name: /Erro: ponteiro pendurado/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('Uso após liberação');
  await page.getByRole('button', { name: /new e delete certinhos/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('laboratório de RAII: unique_ptr libera sozinho e desafio', async ({ page }) => {
  await abrir(page, '/lab/raii');
  await page.getByRole('button', { name: /Ponteiro comum vaza/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText(/vazamento de memória/).first()).toBeVisible();
  await page.getByRole('button', { name: /Erro: usar depois do move/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('nullptr');
  await page.getByRole('button', { name: /unique_ptr libera sozinho/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
});

test('o editor destaca a linha do passo atual', async ({ page }) => {
  await abrir(page, '/lab/memoria');
  await expect(page.getByTestId('linha-destacada')).toHaveCount(0);
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByTestId('linha-destacada')).toHaveCount(1);
  await expect(page.getByTestId('linha-destacada')).toBeVisible();
});

test('laboratório de sub-redes: dividir, ver a tabela e vencer o desafio', async ({ page }) => {
  await abrir(page, '/lab/sub-redes');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('table', { name: 'Sub-redes geradas' })).toContainText(
    '192.168.10.64/26',
  );
  await page.getByRole('button', { name: /Dividir em 8/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/menos que os 50/)).toBeVisible();
  await page.getByRole('button', { name: /Dividir em 4/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await page.getByRole('button', { name: /Erro: prefixo menor/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('MAIOR');
});

test('laboratório de Active Directory: processo, erro de papel e desafio', async ({ page }) => {
  await abrir(page, '/lab/active-directory');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('list', { name: 'Máquinas em SP' })).toContainText('PC-0231');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto/)).toBeVisible();
  await page.getByRole('button', { name: /Erro: papel errado/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('TI da unidade');
});

test('atalhos de teclado nos passos: setas, R e P', async ({ page }) => {
  await abrir(page, '/lab/git');
  await expect(page.getByRole('button', { name: 'Próximo passo' })).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('button', { name: 'Ir ao passo 1', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  );
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('button', { name: 'Ir ao passo 2', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  );
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('button', { name: 'Ir ao passo 1', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  );
  await page.keyboard.press('r');
  await expect(page.getByRole('button', { name: 'Ir ao passo 0', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  );
  // Digitando no editor, as setas não trocam de passo.
  await page.getByRole('textbox', { name: /Comandos/ }).click();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('button', { name: 'Ir ao passo 0', exact: true })).toHaveAttribute(
    'aria-current',
    'step',
  );
});

test('simulação DNS/TCP/HTTPS: cenas, previsão, inspector e incidente', async ({ page }) => {
  await abrir(page, '/lab/dns-https');
  await expect(page.getByRole('heading', { name: /DNS, TCP e HTTPS/ })).toBeVisible();
  // Avança até o TCP com o teclado e confere as 3 mensagens em texto.
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  const eventos = page.getByRole('region', { name: 'Eventos desta cena' });
  await expect(eventos).toContainText('SYN-ACK');
  // Previsão: a opção correta mostra o feedback.
  await page.getByRole('radio', { name: '3', exact: true }).check();
  await expect(page.getByText(/aperto de mão de 3 vias/).first()).toBeVisible();
  // Inspector mostra os campos do pacote.
  await eventos.getByRole('button', { name: /SYN-ACK/ }).click();
  await expect(page.getByRole('complementary', { name: 'Inspector' })).toContainText('ack');
  // Cenário de falha e incidente.
  await page.getByRole('button', { name: 'Quando o DNS falha' }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/reúna evidência/)).toBeVisible();
  await page.getByRole('button', { name: 'Executar comando' }).click();
  await expect(page.getByRole('log', { name: 'Saída do terminal' })).toContainText('timed out');
  await page.getByRole('radio', { name: /DNS configurado não responde/ }).check();
  await page.getByLabel('Servidor DNS configurado na máquina').selectOption('192.0.2.53');
  await page.getByRole('button', { name: 'Testar o site' }).click();
  await expect(page.getByText(/Página aberta/)).toBeVisible();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto: evidência/)).toBeVisible();
  await expect(page.getByRole('list', { name: 'Etapas do incidente' })).toContainText(
    '✓ 4. Validação',
  );
});

test('simulação em 360 px: sem rolagem horizontal da página', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await abrir(page, '/lab/dns-https');
  await expect(page.getByRole('heading', { name: /DNS, TCP e HTTPS/ })).toBeVisible();
  const estoura = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
  );
  expect(estoura).toBe(false);
});

test('simulação tela → banco: tabelas mudam por etapa e previsões concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/app-banco');
  await expect(page.getByRole('heading', { name: /Da tela ao banco/ })).toBeVisible();
  const prever = async (opcao: RegExp) => {
    await page.getByRole('radio', { name: opcao }).check();
  };
  await prever(/A API controla/);
  await page.getByRole('button', { name: /Próximo passo/ }).click();
  await expect(page.getByText('Trecho em execução (sublinhado): $1')).toBeVisible();
  await page.getByRole('button', { name: /Próximo passo/ }).click();
  await expect(
    page.getByRole('table', { name: /Tabela depois do LEFT JOIN \(5 linhas\)/ }),
  ).toBeVisible();
  await prever(/Fica na lista, com NULL/);
  await page.getByRole('button', { name: /Próximo passo/ }).click();
  await expect(
    page.getByRole('table', { name: /Tabela depois do WHERE \(4 linhas\)/ }),
  ).toBeVisible();
  await prever(/^4$/);
  await page.getByRole('button', { name: /Próximo passo/ }).click();
  const grupo = page.getByRole('table', { name: /Resultado do GROUP BY/ });
  await expect(grupo).toContainText('Carla');
  await prever(/^NULL$/);
  await expect(page.getByText('✓ desafio concluído')).toBeVisible();
  await expect(page.getByText(/Previsões certas: 4 de 4/)).toBeVisible();
});

test('busca linear: previsão, alvo ausente, vetor vazio e desafio do pior caso', async ({
  page,
}) => {
  await abrir(page, '/lab/busca-linear');
  await page.getByLabel('Previsão', { exact: false }).fill('3');
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText('Sua previsão estava certa.')).toBeVisible();
  await expect(
    page.getByRole('listitem', { name: /Posição 3, valor 20, encontrado/ }),
  ).toBeVisible();
  await page.getByRole('button', { name: /Alvo ausente/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText(/foram 4 comparações/).first()).toBeVisible();
  await page.getByRole('button', { name: /Vetor vazio/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByText(/vetor está vazio/).first()).toBeVisible();
  await page.getByRole('button', { name: /Erro: texto no vetor/ }).click();
  await page.getByRole('button', { name: 'Executar tudo' }).click();
  await expect(page.getByRole('alert')).toContainText('sete');
  await page.getByRole('button', { name: /Pior caso: só no fim/ }).click();
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/Correto: o alvo só aparece/)).toBeVisible();
});

test('quadro do Padrão 2.0 mostra critérios por disciplina', async ({ page }) => {
  await abrir(page, '/escolas');
  await page.getByRole('link', { name: /Ver quais disciplinas já estão no Padrão 2.0/ }).click();
  await expect(page.getByRole('heading', { name: 'Padrão TechMaster 2.0' })).toBeVisible();
  await expect(
    page.getByRole('status').filter({ hasText: /disciplinas atendem aos 5 critérios/ }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Estruturas de Dados e Algoritmos' })).toBeVisible();
  await expect(page.getByText('Aulas completas de 14 etapas').first()).toBeVisible();
});

test('lab de temperatura: duas configurações concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/temperatura');
  await page.getByLabel(/Temperatura:/).fill('0.3');
  await page.getByRole('button', { name: 'Guardar como previsível' }).click();
  await expect(page.getByText(/Previsível salva/)).toBeVisible();
  await page.getByLabel(/Temperatura:/).fill('2');
  await page.getByRole('button', { name: 'Guardar como criativa' }).click();
  await expect(page.getByText(/Criativa salva/)).toBeVisible();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de contraste: razão em tempo real e desafio AAA sem preto', async ({ page }) => {
  await abrir(page, '/lab/contraste');
  await page.getByLabel('Cor do texto (hex)').fill('#000000');
  await page.getByLabel('Cor do fundo (hex)').fill('#ffffff');
  await expect(page.getByText('Razão de contraste: 21,00:1')).toBeVisible();
  await page.getByRole('button', { name: 'Usar o fundo do desafio' }).click();
  await page.getByLabel('Cor do texto (hex)').fill('#000000');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/preto puro não vale/)).toBeVisible();
  await page.getByLabel('Cor do texto (hex)').fill('#3b2f00');
  await page.getByRole('button', { name: 'Verificar desafio' }).click();
  await expect(page.getByText(/atinge o AAA/)).toBeVisible();
});

test('lab de cosseno: três configurações concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/cosseno');
  const ajustar = async (nome: string, v: string) => await page.getByLabel(nome).fill(v);
  await ajustar('Ângulo da seta A (graus)', '30');
  await ajustar('Comprimento da seta A', '4');
  await ajustar('Comprimento da seta B', '2');
  await ajustar('Ângulo da seta B (graus)', '30');
  await page.getByRole('button', { name: 'Guardar como mesma direção' }).click();
  await ajustar('Ângulo da seta B (graus)', '120');
  await page.getByRole('button', { name: 'Guardar como ângulo reto' }).click();
  await ajustar('Ângulo da seta B (graus)', '210');
  await page.getByRole('button', { name: 'Guardar como direções opostas' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de riscos: baixo, alto e crítico concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/riscos');
  await page.getByRole('button', { name: /Probabilidade 1, impacto 2/ }).click();
  await page.getByRole('button', { name: 'Guardar como risco baixo' }).click();
  await page.getByRole('button', { name: /Probabilidade 3, impacto 4/ }).click();
  await page.getByRole('button', { name: 'Guardar como risco alto' }).click();
  await page.getByRole('button', { name: /Probabilidade 5, impacto 4/ }).click();
  await page.getByRole('button', { name: 'Guardar como risco crítico' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de outliers: sem atípicos, um atípico e média que engana concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/outliers');
  const campo = page.getByLabel(/Valores \(separe/);
  await campo.fill('10, 12, 11, 13, 12, 14');
  await page.getByRole('button', { name: 'Guardar como sem atípicos' }).click();
  await campo.fill('10, 12, 11, 13, 12, 95');
  await expect(page.getByText('Atípicos: 95.')).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como um atípico' }).click();
  await page.getByRole('button', { name: 'Guardar como média engana' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de fatias: inversa, posições pares e três últimos concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/fatias');
  await page.getByLabel('Passo').fill('-1');
  await expect(page.getByText(/Resultado: \['F', 'E', 'D', 'C', 'B', 'A'\]/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como inversa' }).click();
  await page.getByLabel('Passo').fill('2');
  await page.getByRole('button', { name: 'Guardar como posições pares' }).click();
  await page.getByLabel('Passo').fill('');
  await page.getByLabel('Início').fill('-3');
  await page.getByRole('button', { name: 'Guardar como três últimos' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de marcos: 50%, 60% com poucos marcos e 100% concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/marcos');
  await page.getByLabel(/Tela principal completa/).check();
  await page.getByLabel(/Estrutura mínima/).check();
  await expect(page.getByText(/Ponderado: 50%/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como 50%' }).click();
  await page.getByLabel(/Estrutura mínima/).uncheck();
  await page.getByLabel(/Cadastro de clientes/).check();
  await page.getByRole('button', { name: 'Guardar como 60% com poucos marcos' }).click();
  for (const n of [/Estrutura mínima/, /Relatório mensal/, /Testes automáticos/, /Publicação/])
    await page.getByLabel(n).check();
  await page.getByRole('button', { name: 'Guardar como 100%' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de caminho crítico: prazo curto, B crítica e prazo longo concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/caminho');
  await expect(page.getByText(/Prazo total: 11 dias/)).toBeVisible();
  const dias = async (id: string, v: string) => page.getByLabel(`Duração de ${id} em dias`).fill(v);
  await dias('A', '1');
  await dias('C', '2');
  await dias('E', '2');
  await expect(page.getByText(/Prazo total: 6 dias/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como prazo até 9 dias' }).click();
  await dias('B', '6');
  await page.getByRole('button', { name: 'Guardar como B crítica' }).click();
  await dias('C', '9');
  await dias('A', '4');
  await page.getByRole('button', { name: 'Guardar como prazo de 14 dias ou mais' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de equilíbrio: 50 unidades, lucro e negócio inviável concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/equilibrio');
  await expect(page.getByText(/Ponto de equilíbrio: 180 unidades/)).toBeVisible();
  const campo = (n: RegExp) => page.getByLabel(n);
  await campo(/Custo fixo/).fill('250');
  await expect(page.getByText(/Ponto de equilíbrio: 50 unidades/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como equilíbrio em 50' }).click();
  await campo(/Preço de venda/).fill('20');
  await campo(/Custo fixo/).fill('400');
  await page.getByRole('button', { name: 'Guardar como lucro de 500' }).click();
  await campo(/Preço de venda/).fill('9');
  await expect(page.getByText(/Sem ponto de equilíbrio/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como negócio inviável' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de integração: reposição, recusa e divergência concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/integracao');
  const qtd = page.getByLabel(/Unidades vendidas/);
  await qtd.fill('45');
  await expect(page.getByText(/Alerta: estoque no mínimo/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como alerta de reposição' }).click();
  await qtd.fill('60');
  await expect(page.getByText(/Venda recusada: estoque insuficiente/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como venda recusada' }).click();
  await page.getByLabel(/Sistema integrado/).uncheck();
  await qtd.fill('30');
  await expect(page.getByText(/Divergência de 30 unidades/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como divergência' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de divisão: exata, quociente negativo e divisão por zero concluem o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/divisao');
  const a = page.getByLabel(/a \(dividendo\)/);
  const b = page.getByLabel(/b \(divisor\)/);
  await a.fill('12');
  await b.fill('4');
  await page.getByRole('button', { name: 'Guardar como divisão exata' }).click();
  await a.fill('-5');
  await b.fill('2');
  await expect(page.getByText(/int r = -5 % 2;/)).toContainText('-1');
  await page.getByRole('button', { name: 'Guardar como quociente negativo' }).click();
  await b.fill('0');
  await expect(page.getByText(/DivideByZeroException/).first()).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como divisão por zero' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de conflito: resolver mantendo a nossa e aceitando a deles conclui o desafio', async ({
  page,
}) => {
  await abrir(page, '/lab/conflito');
  await expect(page.getByText('<<<<<<< main').first()).toBeVisible();
  await page.getByRole('button', { name: 'Manter as duas' }).click();
  await page.getByRole('button', { name: 'Guardar como manteve a nossa' }).click();
  await expect(page.getByText(/não mantém a versão/)).toBeVisible();
  await page.getByRole('button', { name: 'Manter a nossa' }).click();
  await page.getByRole('button', { name: 'Guardar como manteve a nossa' }).click();
  await page.getByRole('button', { name: 'Aceitar a deles' }).click();
  await page.getByRole('button', { name: 'Guardar como aceitou a deles' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de pipeline: sem duplicar e duplicou concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/pipeline');
  const rodar = page.getByRole('button', { name: 'Rodar carga' });
  await rodar.click();
  await rodar.click();
  await expect(page.getByTestId('total-destino')).toHaveText('3');
  await page.getByRole('button', { name: 'Guardar como sem duplicar' }).click();
  await page.getByRole('button', { name: 'Limpar destino' }).click();
  await page.getByLabel('Upsert por id').uncheck();
  await rodar.click();
  await rodar.click();
  await expect(page.getByTestId('total-destino')).toHaveText('6');
  await page.getByRole('button', { name: 'Guardar como duplicou' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de chunking: fato inteiro e fato cortado concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/chunking');
  await page.getByLabel('Tamanho do pedaço (palavras)').selectOption('6');
  await page.getByRole('button', { name: 'Guardar como fato cortado' }).click();
  await page.getByLabel('Tamanho do pedaço (palavras)').selectOption('14');
  await page.getByLabel('Sobreposição (palavras)').selectOption('2');
  await page.getByRole('button', { name: 'Guardar como fato inteiro' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de RAG: trecho certo recuperado e de fora concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/rag');
  await page
    .getByLabel('Pergunta')
    .selectOption({ label: 'O que fazer em caso de problema urgente na rede?' });
  await page.getByLabel('Trechos enviados (k)').selectOption('1');
  await page.getByRole('button', { name: 'Guardar como trecho certo recuperado' }).click();
  await expect(page.getByText(/ainda ficou de fora/)).toBeVisible();
  await page.getByRole('button', { name: 'Guardar como trecho certo de fora' }).click();
  await page.getByLabel('Trechos enviados (k)').selectOption('3');
  await page.getByRole('button', { name: 'Guardar como trecho certo recuperado' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});

test('lab de regressão: convergir e divergir concluem o desafio', async ({ page }) => {
  await abrir(page, '/lab/regressao');
  await page.getByLabel('Taxa de aprendizagem').selectOption({ label: '0,05' });
  await page.getByRole('button', { name: 'Dar 100 passos' }).click();
  await expect(page.getByText(/perda \(erro quadrático médio\)/)).toContainText('0.02');
  await page.getByRole('button', { name: 'Guardar como treino convergiu' }).click();
  await page.getByRole('button', { name: 'Reiniciar' }).click();
  await page.getByLabel('Taxa de aprendizagem').selectOption({ label: '0,1' });
  await page.getByRole('button', { name: 'Dar 10 passos' }).click();
  await page.getByRole('button', { name: 'Guardar como treino divergiu' }).click();
  await expect(page.getByText('✓ concluído')).toBeVisible();
});
