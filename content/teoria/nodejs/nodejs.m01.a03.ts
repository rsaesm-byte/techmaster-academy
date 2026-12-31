import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'nodejs.m01.a03',
  resumo:
    'Servidor HTTP em Node e Express: módulo http, rotas, métodos, parâmetros de rota e query, corpo JSON, middlewares, ordem de execução, tratamento de erros, arquivos estáticos, routers e organização do projeto.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do módulo http ao Express',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Node tem um módulo **`http`** que abre um servidor, mas é de nível baixo: você analisa a URL, o método e o corpo manualmente. O **Express** é a biblioteca mais usada para simplificar isso: define **rotas** (método + caminho + função), lê parâmetros e JSON e organiza o processamento em **middlewares**, funções encadeadas que tratam a requisição antes de ela chegar à rota final.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O servidor é uma **portaria de prédio**: a requisição passa pelo registro (log), pela conferência de crachá (autenticação), pela triagem (validação) e só então chega ao andar certo (a rota). Cada etapa é um middleware.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// sem Express (nível baixo)\nimport http from 'node:http';\nhttp.createServer((req, res) => {\n  if (req.method === 'GET' && req.url === '/saude') {\n    res.writeHead(200, { 'Content-Type': 'application/json' });\n    res.end(JSON.stringify({ ok: true }));\n  } else {\n    res.writeHead(404).end();\n  }\n}).listen(3000);\n\n// com Express\nimport express from 'express';\nconst app = express();\napp.use(express.json());                       // lê o corpo JSON\n\napp.get('/saude', (req, res) => res.json({ ok: true }));\napp.listen(3000, () => console.log('http://localhost:3000'));",
              legenda: 'O Express reduz o código repetitivo de rotas, JSON e status.',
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
          titulo: 'Rotas e parâmetros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const chamados = [{ id: 1, titulo: 'Rede lenta', status: 'aberto' }];\n\napp.get('/chamados', (req, res) => {\n  const { status } = req.query;                          // /chamados?status=aberto\n  res.json(status ? chamados.filter(c => c.status === status) : chamados);\n});\n\napp.get('/chamados/:id', (req, res) => {\n  const id = Number(req.params.id);                      // /chamados/1\n  const chamado = chamados.find(c => c.id === id);\n  if (!chamado) return res.status(404).json({ erro: 'Chamado não encontrado' });\n  res.json(chamado);\n});\n\napp.post('/chamados', (req, res) => {\n  const { titulo } = req.body;                           // corpo JSON\n  const novo = { id: chamados.length + 1, titulo, status: 'aberto' };\n  chamados.push(novo);\n  res.status(201).location(`/chamados/${novo.id}`).json(novo);\n});",
              legenda:
                '`req.params` (caminho), `req.query` (após o `?`), `req.body` (corpo) e `req.headers` (cabeçalhos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Uso', 'Status de sucesso'],
              linhas: [
                ['`GET`', 'consultar', '200'],
                ['`POST`', 'criar', '201'],
                ['`PUT` / `PATCH`', 'substituir / alterar parcialmente', '200'],
                ['`DELETE`', 'remover', '204'],
              ],
            },
          ],
        },
        {
          titulo: 'Middlewares',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// middleware: (req, res, next)\nfunction log(req, res, next) {\n  const inicio = Date.now();\n  res.on('finish', () => console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - inicio}ms`));\n  next();                                   // passa para o próximo\n}\n\nfunction exigirToken(req, res, next) {\n  if (req.headers.authorization !== `Bearer ${process.env.API_TOKEN}`)\n    return res.status(401).json({ erro: 'Não autorizado' });\n  next();\n}\n\napp.use(log);                               // vale para todas as rotas abaixo\napp.use('/admin', exigirToken);             // só para /admin\napp.use(express.static('publico'));         // arquivos estáticos",
              legenda:
                '**A ordem importa:** middlewares e rotas são executados na ordem em que foram registrados.',
            },
          ],
        },
        {
          titulo: 'Routers e organização',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "// rotas/chamados.js\nimport { Router } from 'express';\nconst router = Router();\nrouter.get('/', listar);\nrouter.get('/:id', buscar);\nrouter.post('/', criar);\nexport default router;\n\n// app.js\nimport chamados from './rotas/chamados.js';\napp.use('/chamados', chamados);",
              legenda: 'Cada recurso ganha um arquivo de rotas, mantendo o `app.js` enxuto.',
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
          titulo: 'Estrutura de projeto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'api/\n ├── package.json\n ├── src/\n │    ├── servidor.js       ← sobe o servidor (listen)\n │    ├── app.js            ← monta o Express (middlewares e rotas)\n │    ├── rotas/            ← definição de rotas por recurso\n │    ├── controladores/    ← traduzem HTTP em chamadas ao serviço\n │    ├── servicos/         ← regras de negócio\n │    └── repositorios/     ← acesso a dados\n └── tests/',
              legenda:
                'Separar `app.js` de `servidor.js` permite testar a aplicação sem abrir uma porta.',
            },
          ],
        },
        {
          titulo: 'Tratamento centralizado de erros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "class ErroHttp extends Error {\n  constructor(status, mensagem) { super(mensagem); this.status = status; }\n}\n\n// rota assíncrona: repasse erros ao Express\nconst assincrono = fn => (req, res, next) => fn(req, res, next).catch(next);\n\napp.get('/chamados/:id', assincrono(async (req, res) => {\n  const chamado = await servico.buscar(Number(req.params.id));\n  if (!chamado) throw new ErroHttp(404, 'Chamado não encontrado');\n  res.json(chamado);\n}));\n\n// middleware de erro: 4 parâmetros, registrado POR ÚLTIMO\napp.use((erro, req, res, next) => {\n  const status = erro.status ?? 500;\n  if (status === 500) console.error(erro);\n  res.status(status).json({ erro: status === 500 ? 'Erro interno' : erro.message });\n});",
              legenda:
                'Um único ponto transforma exceções em respostas HTTP padronizadas, sem vazar detalhes internos.',
            },
          ],
        },
        {
          titulo: 'Testando a API sem abrir a porta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import test from 'node:test';\nimport assert from 'node:assert/strict';\nimport request from 'supertest';\nimport app from '../src/app.js';\n\ntest('GET /saude responde 200', async () => {\n  const r = await request(app).get('/saude');\n  assert.equal(r.status, 200);\n  assert.deepEqual(r.body, { ok: true });\n});",
              legenda: 'O `supertest` chama o app em memória, de forma rápida e estável.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Express é a base de inúmeros back-ends e ainda é a porta de entrada para outros frameworks (Fastify, NestJS). Os conceitos (rotas, middlewares, ordem de execução, tratamento de erros) são idênticos aos de ASP.NET Core, Spring ou FastAPI, o que torna fácil migrar entre ecossistemas depois de dominá-los em um.',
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
                '**Esquecer `next()`** (ou a resposta) no middleware: a requisição fica pendurada até o timeout.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Responder duas vezes** (`res.json` duas vezes): erro "Cannot set headers after they are sent". Use `return`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem errada:** `express.json()` registrado depois das rotas deixa `req.body` vazio; o middleware de erro precisa ser o último.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar em `req.body`, `params` e `query` sem validar:** são entrada do usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Erros de funções `async` sem tratamento** (no Express 4): a requisição trava ou o processo cai. Use um `try/catch` ou um envoltório.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Devolver o erro bruto ao cliente:** vaza caminhos e detalhes internos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`cors()` aberto para qualquer origem** em produção.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Cabeçalhos de segurança:** use o `helmet` e limite o tamanho do corpo (`express.json({ limit: "100kb" })`) e a taxa de requisições (`express-rate-limit`).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rota de listagem aceitava `?limite=` e usava o valor direto na consulta. Alguém enviou `limite=100000000` e a API ficou lenta e consumiu muita memória. A correção foi validar e limitar (`Math.min(Number(limite) || 20, 100)`) e adicionar paginação. Toda entrada que chega por HTTP precisa de **limites**, tanto de formato quanto de tamanho.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a cadeia de middlewares',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Express mantém uma **lista ordenada** de camadas (middlewares e rotas). Para cada requisição, ele percorre a lista procurando as que combinam com o método e o caminho, chamando cada uma com `(req, res, next)`. Chamar `next()` avança para a próxima; `next(erro)` salta para os middlewares de erro (os de **4 parâmetros**); enviar uma resposta (`res.send`, `res.json`) encerra a cadeia. Compreender esse modelo explica a maioria dos comportamentos "estranhos": por que a ordem importa, por que requisições pendem e como middlewares de autenticação protegem rotas.',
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
                ['Express', 'rotas + middlewares sobre o `http`'],
                ['Parâmetros', '`params`, `query`, `body`, `headers`'],
                ['Middleware', '`(req, res, next)`, ordem importa'],
                ['Erros', 'middleware de 4 parâmetros, por último'],
                ['Router', 'rotas por recurso'],
                ['Segurança', 'validar, limitar, `helmet`, CORS restrito'],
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
                ['Para que serve o `next()`?', 'passar o controle ao próximo middleware ou rota'],
                ['Onde fica o middleware de erro?', 'por último, com 4 parâmetros'],
                ['Qual status ao criar um recurso?', '201'],
                [
                  'Por que `express.json()` deve vir antes das rotas?',
                  'senão `req.body` fica vazio',
                ],
                ['Por que separar `app.js` de `servidor.js`?', 'para testar sem abrir uma porta'],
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
                'Próxima aula: **API REST em Node: validação, erros e integração com o banco**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
