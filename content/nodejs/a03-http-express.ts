import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const nd03 = montar({
  id: 'nodejs.m01.a03',
  titulo: 'Servidor HTTP e Express: rotas, parâmetros e middlewares',
  objetivo:
    'Entender como um servidor Node recebe requisições, como o Express organiza rotas e parâmetros e como os middlewares formam uma esteira.',
  pre: ['nodejs.m01.a02'],
  min: 45,
  diag: mc(
    'O que é uma rota em um servidor?',
    'A ligação entre um método e um caminho e a função que responde',
    [
      ['O cabo de rede', 'Rota aqui é um conceito de software.'],
      ['O nome do banco de dados', 'A rota liga a URL ao código.'],
    ],
    'Rota = método + caminho + função.',
    0,
  ),
  simples: {
    titulo: 'Um recepcionista que direciona cada pedido',
    texto:
      'O módulo `http` do Node abre um servidor, mas escrever tudo à mão é trabalhoso. O **Express** é a biblioteca mais usada para organizar isso: você declara **rotas** (`GET /clientes/:id`) e a função que responde.\n\nO pedaço `:id` é um **parâmetro de rota**; o Express o entrega em `req.params.id`. Dados após o `?` vêm em `req.query`, e o corpo do POST em `req.body`.\n\nOs **middlewares** são funções que rodam antes da rota, em sequência: registrar log, ler JSON, checar login. Cada um chama `next()` para passar adiante ou responde e encerra a esteira.',
    essencial:
      'Express liga método e caminho a uma função. Parâmetros em req.params; middlewares formam uma esteira com next().',
    guiado:
      'Para criar uma rota:\n1. Escolha o método (GET, POST…).\n2. Escreva o caminho, com :parametros.\n3. Valide a entrada.\n4. Responda com status e JSON.',
    tecnico:
      'O código de status importa: `200` ok, `201` criado, `400` pedido inválido, `401` sem login, `403` sem permissão, `404` não achado, `500` erro do servidor. A **ordem** dos middlewares é a ordem em que foram registrados: o que lê o JSON precisa vir antes das rotas que usam `req.body`. Um **middleware de erro** tem quatro argumentos `(erro, req, res, next)` e fica por último. Nunca devolva ao cliente a mensagem interna de um erro 500 (pode vazar detalhes); registre-a no log.',
  },
  analogia: {
    titulo: 'Recepção de um prédio',
    texto:
      'Na portaria, o recepcionista (rotas) lê o destino do visitante e o encaminha ao andar certo. Antes, o crachá é conferido e o nome registrado (middlewares). Se o crachá for inválido, ele nem passa do saguão.',
    limites:
      'No prédio uma regra vale para todos; no Express cada rota escolhe quais middlewares usa.',
  },
  demo: {
    titulo: 'Casando uma rota com parâmetro',
    instrucoes: 'Execute e mude o caminho.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const rota = "/clientes/:id";\nconst caminho = "/clientes/42";\nconst r = rota.split("/");\nconst c = caminho.split("/");\nconst params = {};\nr.forEach((parte, i) => { if (parte.startsWith(":")) params[parte.slice(1)] = c[i]; });\nconsole.log(params);',
    },
  },
  tecnica: {
    titulo: 'Valide cedo e responda com o status certo',
    texto:
      'Verifique a entrada no começo da rota e devolva 400 com uma mensagem clara; não deixe dados inválidos chegarem ao banco.',
  },
  diagrama: {
    titulo: 'Uma requisição no Express',
    nos: [
      { forma: 'inicio', texto: 'Requisição chega' },
      { forma: 'passo', texto: 'Middlewares: log, JSON, login' },
      { forma: 'decisao', texto: 'Algum rota casa?' },
      { forma: 'fim', texto: 'Sim: responde; não: 404' },
    ],
    descricao: 'A esteira roda em ordem.',
  },
  exemplo: {
    titulo: 'Rotas com Express',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const express = require("express");\nconst app = express();\napp.use(express.json());\n\napp.get("/clientes/:id", (req, res) => {\n  const cliente = buscar(Number(req.params.id));\n  if (!cliente) return res.status(404).json({ erro: "não encontrado" });\n  res.json(cliente);\n});\n\napp.listen(3000);',
    },
    comentarios: [
      { linha: 3, texto: 'Middleware que lê o corpo JSON.' },
      { linha: 5, texto: 'GET com parâmetro :id.' },
      { linha: 7, texto: 'Sem cliente: status 404.' },
      { linha: 8, texto: 'Resposta padrão em JSON.' },
      { linha: 11, texto: 'Escuta na porta 3000.' },
    ],
  },
  extra: {
    contexto:
      'Express (ou Fastify, Nest) é a base de muitos serviços Node. Os mesmos conceitos valem para qualquer framework web, inclusive o ASP.NET Web API.',
    fundamentos:
      '**Rota:** método + caminho + função.\n\n**Parâmetros:** params, query e body.\n\n**Middleware:** função em esteira.\n\n**Status HTTP:** o resultado do pedido.',
    casos:
      '**Caso 1: API de clientes.** GET e POST.\n\n**Caso 2: autenticação.** Middleware que checa o token.\n\n**Caso 3: log de acessos.** Middleware global.',
  },
  guiado: [
    mc(
      'Em /clientes/42 casado com /clientes/:id, onde fica o 42?',
      'Em req.params.id',
      [
        ['Em req.body', 'O body é o corpo da requisição.'],
        ['Em req.query', 'Query vem após o ?.'],
      ],
      'Parâmetro de rota.',
      0,
    ),
    mc(
      'O que o next() faz em um middleware?',
      'Passa o controle para o próximo da esteira',
      [
        ['Encerra o servidor', 'Não derruba o servidor.'],
        ['Envia a resposta ao cliente', 'Quem responde é res.send ou res.json.'],
      ],
      'next() segue a esteira.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const rota = "/pedidos/:id/itens/:item";\nconst caminho = "/pedidos/7/itens/3";\nconst r = rota.split("/");\nconst c = caminho.split("/");\nconst p = {};\nr.forEach((x, i) => { if (x.startsWith(":")) p[x.slice(1)] = c[i]; });\nconsole.log(p.id, p.item);',
      ['7 3'],
      'Cada :nome pega o trecho da mesma posição.',
      [{ resposta: '42 3', feedback: 'O id é 7, não 42.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual status indica que o recurso foi criado?',
      '201',
      [
        ['200', '200 é "ok" genérico.'],
        ['404', '404 é "não encontrado".'],
      ],
      '201 Created.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva rotear(rotas, metodo, caminho): rotas é uma lista de { metodo, caminho } em que o caminho pode ter :parametros (ex.: "/clientes/:id"). Devolva { status: 200, params } para a primeira rota que casa com o metodo e o caminho (mesma quantidade de partes; partes fixas iguais; partes :nome viram params[nome]). Se nenhuma casar o caminho, devolva { status: 404 }; se algum caminho casar mas só com outro método, devolva { status: 405 }.',
    'function rotear(rotas, metodo, caminho) {\n  // seu código aqui\n}\n',
    'function rotear(rotas, metodo, caminho) {\n  const c = caminho.split("/").filter(Boolean);\n  let casouCaminho = false;\n  for (const rota of rotas) {\n    const r = rota.caminho.split("/").filter(Boolean);\n    if (r.length !== c.length) continue;\n    const params = {};\n    let ok = true;\n    r.forEach((parte, i) => {\n      if (parte.startsWith(":")) params[parte.slice(1)] = c[i];\n      else if (parte !== c[i]) ok = false;\n    });\n    if (!ok) continue;\n    casouCaminho = true;\n    if (rota.metodo === metodo) return { status: 200, params };\n  }\n  return { status: casouCaminho ? 405 : 404 };\n}\n',
    'rotear',
    [
      {
        argumentos: [[{ metodo: 'GET', caminho: '/clientes/:id' }], 'GET', '/clientes/42'],
        esperado: { status: 200, params: { id: '42' } },
      },
      {
        argumentos: [
          [
            { metodo: 'GET', caminho: '/clientes' },
            { metodo: 'POST', caminho: '/clientes' },
          ],
          'POST',
          '/clientes',
        ],
        esperado: { status: 200, params: {} },
      },
      {
        argumentos: [[{ metodo: 'GET', caminho: '/clientes/:id' }], 'DELETE', '/clientes/42'],
        esperado: { status: 405 },
      },
      {
        argumentos: [[{ metodo: 'GET', caminho: '/clientes' }], 'GET', '/pedidos'],
        esperado: { status: 404 },
      },
      {
        argumentos: [
          [{ metodo: 'GET', caminho: '/pedidos/:id/itens/:item' }],
          'GET',
          '/pedidos/7/itens/3',
        ],
        esperado: { status: 200, params: { id: '7', item: '3' } },
      },
      {
        argumentos: [[{ metodo: 'GET', caminho: '/clientes' }], 'GET', '/clientes/1/extra'],
        esperado: { status: 404 },
      },
    ],
    [
      'Quebre o caminho com split("/").filter(Boolean).',
      'Compare as partes: as que começam com ":" viram parâmetros.',
      'Guarde se algum caminho casou, mesmo com outro método, para devolver 405.',
    ],
    'É o que o Express faz ao procurar a rota certa.',
  ),
  rec: [
    associar(
      'Associe o dado ao lugar onde chega no Express.',
      [
        ['Trecho :id da rota', 'req.params'],
        ['Valor após o ?', 'req.query'],
        ['Corpo do POST em JSON', 'req.body'],
        ['Resposta ao cliente', 'res.json'],
      ],
      'Onde ficam os dados.',
    ),
    completar(
      'Complete: iniciar o servidor na porta 3000.',
      'app.___(3000);',
      [{ aceitas: ['listen'] }],
      'listen abre a porta.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é um middleware e dê um exemplo.',
    modelo:
      'Um middleware é uma função que roda entre a requisição e a rota, com acesso a req, res e next. Ele pode registrar logs, ler o JSON do corpo, checar o login ou encerrar a requisição com um erro. Ao terminar, chama next() para passar adiante.',
    rubrica: [
      'Disse que roda antes da rota',
      'Citou req, res ou next',
      'Deu um exemplo como log, JSON ou autenticação',
    ],
  },
  resumo: [
    'Express liga método e caminho a funções.',
    'params, query e body trazem os dados.',
    'Middlewares rodam em esteira, na ordem registrada.',
    'Use o status HTTP certo.',
  ],
  cards: [
    ['O que é req.params?', 'Os valores dos :parametros da rota.'],
    ['O que é middleware?', 'Função que roda antes da rota.'],
    ['O que significa 404?', 'Recurso não encontrado.'],
    ['Qual a função do next()?', 'Passar para o próximo middleware.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: HTTP, métodos e status.',
      'FastAPI e APIs: os mesmos conceitos em Python.',
      'ASP.NET: Web API segue a mesma ideia.',
    ],
    profissional: 'Rotas e middlewares são a base de qualquer back-end web.',
  },
});
