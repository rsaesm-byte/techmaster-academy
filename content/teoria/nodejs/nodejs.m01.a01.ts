import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'nodejs.m01.a01',
  resumo:
    'Node.js: JavaScript fora do navegador, motor V8, módulos ES e CommonJS, npm, package.json, dependências e scripts, versionamento semântico, node_modules, lockfile e segurança da cadeia de suprimentos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'JavaScript no servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Node.js** é um ambiente que executa **JavaScript fora do navegador**. Ele usa o motor **V8** (o mesmo do Chrome) e acrescenta o que o servidor precisa: ler arquivos, abrir portas de rede, acessar o sistema operacional. Com ele, uma pessoa que domina JavaScript consegue construir o **front-end e o back-end** na mesma linguagem. O **npm** é o gerenciador de pacotes que acompanha o Node e dá acesso a milhões de bibliotecas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O navegador é um **palco com regras próprias** (DOM, janela, cliques). O Node é o **estúdio de bastidores**: o mesmo ator (JavaScript), mas sem plateia visual e com acesso à sala de máquinas (arquivos, rede, processos).',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'node --version                 # confira a versão (use uma LTS)\nnode -e "console.log(2 + 3)"   # executa uma linha\nnode app.js                    # executa um arquivo\nnpm init -y                    # cria o package.json\nnpm install express            # adiciona uma dependência',
              legenda: 'O `node` roda arquivos; o `npm` gerencia pacotes e scripts.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// ola.js\nimport { readFile } from 'node:fs/promises';\nimport os from 'node:os';\n\nconst texto = await readFile('./nota.txt', 'utf8');\nconsole.log(`Linhas: ${texto.split('\\n').length}`);\nconsole.log(`Sistema: ${os.platform()}, CPUs: ${os.cpus().length}`);\nconsole.log(process.argv.slice(2));       // argumentos da linha de comando",
              legenda: 'Módulos nativos como `node:fs` e `node:os` não existem no navegador.',
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Módulos: ES e CommonJS',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'ES Modules (moderno)', 'CommonJS (clássico)'],
              linhas: [
                ['Importar', '`import x from "./x.js"`', '`const x = require("./x")`'],
                ['Exportar', '`export default` / `export const`', '`module.exports = ...`'],
                [
                  'Ativação',
                  '`"type": "module"` no `package.json` ou extensão `.mjs`',
                  'padrão em `.js` (ou `.cjs`)',
                ],
                ['`await` no topo', 'sim', 'não'],
                ['Carregamento', 'estático e assíncrono', 'síncrono'],
              ],
              legenda:
                'Projetos novos usam **ES Modules**; muito código antigo ainda usa CommonJS, e é comum encontrar os dois.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// matematica.js\nexport const somar = (a, b) => a + b;\nexport default function media(lista) {\n  return lista.reduce((s, n) => s + n, 0) / lista.length;\n}\n\n// principal.js\nimport media, { somar } from './matematica.js';   // extensão obrigatória em ESM\nconsole.log(somar(2, 3), media([4, 6, 8]));",
              legenda: 'Em ES Modules do Node, a **extensão** `.js` no caminho é obrigatória.',
            },
          ],
        },
        {
          titulo: 'package.json e dependências',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '{\n  "name": "api-chamados",\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "start": "node src/servidor.js",\n    "dev": "node --watch src/servidor.js",\n    "test": "node --test"\n  },\n  "dependencies": { "express": "^4.19.2" },\n  "devDependencies": { "eslint": "^9.0.0" },\n  "engines": { "node": ">=20" }\n}',
              legenda:
                '`dependencies` vão para produção; `devDependencies` só para desenvolvimento (testes, lint).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'O que faz'],
              linhas: [
                ['`npm install`', 'instala tudo conforme o `package.json` e o lockfile'],
                ['`npm ci`', 'instalação **exata** do lockfile (ideal para CI)'],
                ['`npm install pacote`', 'adiciona dependência'],
                ['`npm install -D pacote`', 'adiciona como dependência de desenvolvimento'],
                ['`npm run script`', 'executa um script do `package.json`'],
                ['`npm audit`', 'procura vulnerabilidades conhecidas'],
                ['`npm outdated`', 'lista pacotes desatualizados'],
              ],
            },
          ],
        },
        {
          titulo: 'Versionamento semântico (SemVer)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Versão', 'Parte', 'Quando muda'],
              linhas: [
                ['`MAIOR`.menor.patch', '`MAIOR`', 'mudança que **quebra** compatibilidade'],
                ['maior.`MENOR`.patch', '`MENOR`', 'novidade compatível'],
                ['maior.menor.`PATCH`', '`PATCH`', 'correção de bug'],
              ],
              legenda:
                '`^4.19.2` aceita `4.x.y` ≥ 4.19.2; `~4.19.2` aceita só `4.19.x`; sem símbolo, a versão exata.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Criando um projeto do zero',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie a pasta e o `package.json`',
                  texto: '`mkdir api && cd api && npm init -y`; acrescente `"type": "module"`.',
                },
                {
                  titulo: 'Instale as dependências',
                  texto: '`npm install express` e `npm install -D eslint`.',
                },
                {
                  titulo: 'Escreva o primeiro arquivo',
                  texto: '`src/servidor.js` com um servidor simples.',
                },
                { titulo: 'Crie scripts', texto: '`start`, `dev` e `test`.' },
                {
                  titulo: 'Ignore o que não vai ao Git',
                  texto: '`.gitignore` com `node_modules/` e `.env`.',
                },
                {
                  titulo: 'Versione o lockfile',
                  texto: '`package-lock.json` garante as mesmas versões para todos.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Um utilitário de linha de comando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "#!/usr/bin/env node\nimport { readdir, stat } from 'node:fs/promises';\nimport path from 'node:path';\n\nconst pasta = process.argv[2] ?? '.';\nlet total = 0;\nfor (const nome of await readdir(pasta)) {\n  const info = await stat(path.join(pasta, nome));\n  if (info.isFile()) total += info.size;\n}\nconsole.log(`${pasta}: ${(total / 1024).toFixed(1)} KB em arquivos`);",
              legenda:
                'Scripts de automação em Node são comuns em equipes de TI: relatórios, renomeação em lote, chamadas a APIs.',
            },
          ],
        },
        {
          titulo: 'Variáveis de ambiente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const porta = Number(process.env.PORT ?? 3000);\nconst banco = process.env.DATABASE_URL;\nif (!banco) {\n  console.error('DATABASE_URL não definida');\n  process.exit(1);\n}\n// executar com arquivo .env (Node 20.6+):  node --env-file=.env src/servidor.js",
              legenda: 'Configuração e segredos vêm do **ambiente**, não do código.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Node.js está na base de APIs, ferramentas de build (Vite, Webpack), automações e servidores em tempo real. Mesmo quem trabalha só com front-end usa o Node e o npm todos os dias: o projeto React ou Vue que você roda é, na prática, uma aplicação Node. Entender `package.json`, scripts, lockfile e versões resolve boa parte dos problemas do tipo "não instala" ou "funciona na minha máquina".',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versionar `node_modules`:** pesado e desnecessário; o `package.json` e o lockfile já descrevem tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apagar o `package-lock.json`** para "resolver" problemas: cada máquina passa a instalar versões diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar `require` e `import`** sem configurar o `type`: erros como "Cannot use import statement outside a module".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer a extensão** nos imports relativos de ES Modules.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar pacotes globais** (`-g`) para o projeto: some a reprodutibilidade; use `npx` ou dependências locais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos no código ou no Git:** tokens e senhas em `.env` ignorado e em cofres de segredos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Versão do Node diferente entre máquinas:** declare `engines` e use uma LTS (`.nvmrc`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cadeia de suprimentos:** pacotes maliciosos e dependências abandonadas existem. Verifique popularidade, manutenção e use `npm audit`; desconfie de nomes parecidos (*typosquatting*).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um projeto "quebrou" depois de reinstalar as dependências: uma biblioteca com `^2.1.0` lançou a `2.5.0` com um bug. Sem lockfile versionado, cada pessoa e o servidor de CI instalaram versões diferentes. A equipe passou a versionar o `package-lock.json`, a usar `npm ci` no pipeline e a atualizar dependências de forma planejada (um PR por atualização), de modo que um bug externo nunca mais derrubou a entrega sem aviso.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o Node resolve pacotes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao importar `express`, o Node procura a pasta `node_modules/express` no diretório atual e, se não achar, **sobe** as pastas até a raiz. Cada pacote tem o próprio `package.json` com o campo `main`/`exports` que indica o arquivo de entrada. O npm instala as dependências em uma **árvore** em `node_modules`, achatando o máximo possível; é por isso que a pasta fica enorme. O motor **V8** compila o JavaScript para código de máquina em execução (JIT), e a biblioteca **libuv** cuida das operações de entrada e saída assíncronas, tema da próxima aula.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Node', 'JavaScript fora do navegador (V8 + APIs do sistema)'],
                ['npm', 'gerenciador de pacotes e scripts'],
                ['`package.json`', 'metadados, scripts e dependências'],
                ['Lockfile', 'versões exatas; versione e use `npm ci`'],
                ['ESM x CJS', '`import` x `require`'],
                ['SemVer', 'maior.menor.patch'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'O que o Node acrescenta ao JavaScript?',
                  'acesso a arquivos, rede e sistema operacional',
                ],
                [
                  'Qual a diferença entre `dependencies` e `devDependencies`?',
                  'as primeiras vão à produção; as segundas só ao desenvolvimento',
                ],
                [
                  'Por que versionar o `package-lock.json`?',
                  'para todos instalarem exatamente as mesmas versões',
                ],
                [
                  'O que significa `^4.19.2`?',
                  'aceita atualizações compatíveis da versão 4, a partir da 4.19.2',
                ],
                ['Para que serve `npm ci`?', 'instalação exata e limpa a partir do lockfile'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Assíncrono no Node: event loop, callbacks, Promises e async/await**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
