import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'nodejs.m01.a05',
  resumo:
    'Node em produção: configuração por ambiente, variáveis e segredos, testes com node:test, logs estruturados, health checks, encerramento gracioso, cluster e PM2, Dockerfile, CI/CD, observabilidade e segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do "funciona aqui" ao "funciona sempre"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Colocar uma API em produção exige mais do que o código: **configuração** separada por ambiente, **testes** automáticos, **logs** que permitam investigar, **monitoramento**, **empacotamento** reproduzível (contêiner), **encerramento seguro** e **segurança**. É o conjunto que transforma um projeto em um **serviço operável**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **cozinhar em casa** e **abrir um restaurante**: além da comida (código), há higiene (segurança), padronização (contêiner), registros (logs), inspeções (monitoramento) e plano para quando falta luz (resiliência).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Preocupação', 'Prática'],
              linhas: [
                ['Configuração', 'variáveis de ambiente, validadas na partida'],
                ['Qualidade', 'testes automatizados, lint, CI'],
                ['Diagnóstico', 'logs estruturados (JSON), IDs de correlação'],
                ['Disponibilidade', 'health checks, reinício automático, encerramento gracioso'],
                ['Empacotamento', 'imagem Docker pequena e reproduzível'],
                ['Segurança', 'dependências auditadas, segredos em cofre, usuário sem privilégios'],
                ['Escala', 'várias instâncias sem estado atrás de um balanceador'],
              ],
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
          titulo: 'Configuração validada',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import { z } from 'zod';\n\nconst esquema = z.object({\n  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),\n  PORT: z.coerce.number().default(3000),\n  DATABASE_URL: z.string().url(),\n  JWT_SEGREDO: z.string().min(32),\n});\n\nexport const config = esquema.parse(process.env);   // falha na PARTIDA se algo estiver errado",
              legenda:
                'Falhar cedo, com mensagem clara, é melhor que falhar na primeira requisição.',
            },
          ],
        },
        {
          titulo: 'Logs estruturados e health check',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import pino from 'pino';\nexport const log = pino({ level: process.env.LOG_LEVEL ?? 'info' });\n\napp.use((req, res, next) => {\n  const id = req.headers['x-request-id'] ?? crypto.randomUUID();\n  req.log = log.child({ requisicao: id });\n  res.setHeader('x-request-id', id);\n  next();\n});\n\nreq.log.info({ chamadoId: 42, usuario: 7 }, 'chamado fechado');\n// {\"level\":30,\"requisicao\":\"...\",\"chamadoId\":42,\"usuario\":7,\"msg\":\"chamado fechado\"}\n\napp.get('/saude/viva', (req, res) => res.json({ ok: true }));           // o processo responde\napp.get('/saude/pronta', async (req, res) => {                          // dependências OK\n  try { await pool.query('SELECT 1'); res.json({ ok: true }); }\n  catch { res.status(503).json({ ok: false }); }\n});",
              legenda:
                'Logs em **JSON** podem ser pesquisados e agregados; **nunca** registre senhas, tokens ou dados pessoais.',
            },
          ],
        },
        {
          titulo: 'Encerramento gracioso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const servidor = app.listen(config.PORT);\n\nasync function encerrar(sinal) {\n  log.info({ sinal }, 'encerrando');\n  servidor.close(async () => {                 // para de aceitar; termina as em andamento\n    await pool.end();                           // fecha o banco\n    process.exit(0);\n  });\n  setTimeout(() => process.exit(1), 10_000).unref();    // limite de segurança\n}\nprocess.on('SIGTERM', () => encerrar('SIGTERM'));\nprocess.on('SIGINT', () => encerrar('SIGINT'));",
              legenda:
                'Em implantações, o orquestrador envia `SIGTERM`: terminar as requisições em andamento evita erros aos usuários.',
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
          titulo: 'Dockerfile de produção',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'FROM node:22-alpine AS dependencias\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\n\nFROM node:22-alpine\nENV NODE_ENV=production\nWORKDIR /app\nCOPY --from=dependencias /app/node_modules ./node_modules\nCOPY src ./src\nCOPY package.json ./\nUSER node                                  # não rodar como root\nEXPOSE 3000\nCMD ["node", "src/servidor.js"]',
              legenda:
                'Build em dois estágios deixa a imagem final pequena; `npm ci --omit=dev` instala só o necessário.',
            },
          ],
        },
        {
          titulo: 'Pipeline de integração contínua',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                "name: CI\non: [push, pull_request]\njobs:\n  testar:\n    runs-on: ubuntu-latest\n    services:\n      postgres:\n        image: postgres:16\n        env: { POSTGRES_PASSWORD: teste }\n        ports: ['5432:5432']\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22, cache: npm }\n      - run: npm ci\n      - run: npm run lint\n      - run: npm test\n      - run: npm audit --audit-level=high",
              legenda: 'Cada PR roda lint, testes e auditoria antes de ser aceito.',
            },
          ],
        },
        {
          titulo: 'Roteiro de "pronto para produção"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Configuração validada', texto: 'Falha na partida se faltar algo.' },
                { titulo: 'Testes e CI verdes', texto: 'Unidade, integração e casos de erro.' },
                {
                  titulo: 'Logs, métricas e alertas',
                  texto: 'Latência, taxa de erros, uso de memória.',
                },
                {
                  titulo: 'Imagem reproduzível',
                  texto: 'Dockerfile, usuário sem privilégios, sem segredos.',
                },
                {
                  titulo: 'Health checks e reinício',
                  texto: 'Probes de viva e pronta; encerramento gracioso.',
                },
                {
                  titulo: 'Segurança',
                  texto: '`helmet`, limites, CORS, `npm audit`, segredos em cofre.',
                },
                { titulo: 'Plano de reversão', texto: 'Implantar a versão anterior em minutos.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes reais, a maioria dos incidentes não vem de "bugs de lógica", mas de **operação**: uma variável faltando, memória estourando, uma dependência fora do ar, uma implantação que derruba conexões. Quem entende logs estruturados, health checks, contêineres e CI reduz o tempo de diagnóstico de horas para minutos, e é exatamente o que se espera de uma pessoa que cuida de serviços e de suporte de TI com visão de desenvolvimento.',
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
                '**Segredos na imagem ou no repositório:** use variáveis do orquestrador ou cofres.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`console.log` por todo lado:** sem níveis, sem estrutura e sem contexto; use um logger.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estado em memória (sessões, uploads, caches locais)** em uma aplicação com várias instâncias: use banco, Redis ou armazenamento externo.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Rodar como root no contêiner.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem tratamento de `uncaughtException`/`unhandledRejection`:** processo morre sem log útil (registre e encerre).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vazamento de memória** (caches sem limite, listeners acumulados) descoberto só em produção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Health check que sempre devolve "ok"** mesmo com o banco fora.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`npm audit fix --force`** pode atualizar para versões incompatíveis: revise e teste antes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Após uma implantação, usuários viam erros 502 por cerca de 30 segundos. O contêiner antigo era encerrado de imediato, cortando requisições em andamento, e o novo ainda não estava pronto. A equipe adicionou o **encerramento gracioso** (tratando `SIGTERM`), um **probe de prontidão** (`/saude/pronta`) e a regra de só enviar tráfego após a aprovação. A implantação passou a ser invisível aos usuários.',
            },
          ],
        },
        {
          titulo: 'Por dentro: uma instância, vários núcleos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada processo Node usa **um núcleo** para o JavaScript. Para aproveitar a máquina inteira há duas abordagens: o módulo **`cluster`** (ou gerenciadores como o PM2), que cria vários processos que compartilham a mesma porta, e, mais comum hoje, **várias instâncias** em contêineres atrás de um balanceador de carga (Kubernetes, ECS, etc.). Em ambos, a aplicação deve ser **sem estado** (*stateless*): qualquer instância pode atender qualquer requisição, e o que precisa persistir fica no banco, em cache distribuído ou em armazenamento de objetos. A memória é limitada por processo (`--max-old-space-size`), e o monitoramento do uso de memória e do *event loop lag* alerta sobre problemas antes que o serviço pare.',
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
                ['Configuração', 'por ambiente, validada na partida'],
                ['Logs', 'estruturados, com ID de correlação'],
                ['Health checks', 'viva e pronta'],
                ['Encerramento', 'tratar `SIGTERM` e terminar o que está em andamento'],
                ['Contêiner', 'build em estágios, usuário sem privilégios'],
                ['CI', 'lint, testes e auditoria a cada PR'],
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
                  'Por que validar a configuração na partida?',
                  'para falhar cedo, com mensagem clara',
                ],
                ['Por que usar logs em JSON?', 'facilitam busca e agregação'],
                [
                  'O que é um encerramento gracioso?',
                  'terminar as requisições em andamento antes de sair',
                ],
                [
                  'Por que a aplicação deve ser stateless?',
                  'para qualquer instância atender qualquer requisição',
                ],
                ['Por que não rodar como root no contêiner?', 'reduz o impacto de uma invasão'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Node.js**.',
                'Pratique criando uma API com validação, banco, testes e um Dockerfile, e publicando no GitHub com CI.',
                'Próximo passo natural: **Flutter**, para levar suas APIs a aplicativos móveis.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
