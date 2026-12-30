import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const nd04 = montar({
  id: 'nodejs.m01.a04',
  titulo: 'API REST em Node: validação, erros e integração com o banco',
  objetivo:
    'Projetar uma API REST em Node com recursos e verbos claros, validar a entrada, tratar erros e acessar o banco de forma segura.',
  pre: ['nodejs.m01.a03'],
  min: 45,
  diag: mc(
    'Qual verbo HTTP costuma criar um recurso novo?',
    'POST',
    [
      ['GET', 'GET só lê dados.'],
      ['DELETE', 'DELETE remove.'],
    ],
    'POST cria.',
    0,
  ),
  simples: {
    titulo: 'Um contrato claro entre quem pede e quem responde',
    texto:
      'Uma **API REST** expõe **recursos** (clientes, pedidos) em URLs no plural e usa os verbos HTTP para as ações: `GET /clientes` lista, `GET /clientes/5` lê um, `POST /clientes` cria, `PUT/PATCH /clientes/5` altera, `DELETE /clientes/5` remove. Os dados viajam em **JSON**.\n\nUma API de verdade nunca confia no que chega: **valida** o corpo (tipos, obrigatórios, tamanhos), devolve **400** com a lista de problemas, trata falhas inesperadas com um **middleware de erro** e acessa o banco com **consultas parametrizadas**.\n\nCom bibliotecas como o **pg** (PostgreSQL), **mssql** (SQL Server) ou um ORM (Prisma, Sequelize) o Node conversa com o banco. O contrato (rotas e formatos) pode ser descrito em **OpenAPI** para o front-end, o mobile e os testes usarem.',
    essencial:
      'REST: recursos + verbos + JSON. Valide a entrada, trate os erros e use consultas parametrizadas.',
    guiado:
      'Para uma rota POST segura:\n1. Valide o corpo.\n2. Devolva 400 se estiver inválido.\n3. Grave com consulta parametrizada.\n4. Responda 201 com o recurso criado.',
    tecnico:
      'Use códigos consistentes: `409` para conflito (e-mail duplicado), `422` quando o formato é válido mas a regra de negócio não. Padronize o formato do erro (`{ erro, detalhes }`). Pagine listas (`?pagina=2&limite=20`) para não devolver milhares de linhas. Nunca monte SQL com texto concatenado: use `$1`/`@param` com valores separados, como no ADO.NET. Autenticação costuma ser por **JWT** ou sessão, checada em um middleware. O pool de conexões do banco deve ser reaproveitado, não aberto a cada requisição.',
  },
  analogia: {
    titulo: 'Formulário de balcão',
    texto:
      'Um balcão de atendimento recebe um formulário: confere se todos os campos obrigatórios estão preenchidos e legíveis antes de aceitar. Se faltar algo, devolve o papel marcando o que corrigir; só então encaminha ao setor.',
    limites:
      'No balcão o atendente pode relevar um campo vazio; a API precisa ser rígida e sempre conferir tudo.',
  },
  demo: {
    titulo: 'Validando um corpo',
    instrucoes: 'Execute e remova um campo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const esquema = { nome: "string", idade: "number" };\nconst corpo = { nome: "Ana", idade: "20" };\nconst erros = Object.entries(esquema)\n  .filter(([campo, tipo]) => typeof corpo[campo] !== tipo)\n  .map(([campo, tipo]) => campo + " deve ser " + tipo);\nconsole.log(erros);',
    },
  },
  tecnica: {
    titulo: 'Um formato de erro único',
    texto:
      'Padronize todas as respostas de erro com o mesmo formato. Quem consome a API (front-end e mobile) escreve um tratamento só.',
  },
  diagrama: {
    titulo: 'Rota POST segura',
    nos: [
      { forma: 'inicio', texto: 'POST /clientes' },
      { forma: 'decisao', texto: 'Corpo válido?' },
      { forma: 'passo', texto: 'Não: 400 com os problemas' },
      { forma: 'fim', texto: 'Sim: grava no banco e devolve 201' },
    ],
    descricao: 'A validação vem antes do banco.',
  },
  exemplo: {
    titulo: 'POST com validação e SQL parametrizado',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'app.post("/clientes", async (req, res, next) => {\n  const { nome, email } = req.body;\n  if (!nome || !email) {\n    return res.status(400).json({ erro: "nome e email são obrigatórios" });\n  }\n  try {\n    const r = await pool.query(\n      "INSERT INTO clientes (nome, email) VALUES ($1, $2) RETURNING id",\n      [nome, email]\n    );\n    res.status(201).json({ id: r.rows[0].id, nome, email });\n  } catch (e) {\n    next(e);\n  }\n});',
    },
    comentarios: [
      { linha: 3, texto: 'Valida antes de tocar no banco.' },
      { linha: 4, texto: '400 explica o que está errado.' },
      { linha: 8, texto: '$1 e $2 são parâmetros: o valor vai separado.' },
      { linha: 11, texto: '201 Created com o recurso.' },
      { linha: 13, texto: 'Erros inesperados vão ao middleware de erro.' },
    ],
  },
  extra: {
    contexto:
      'Back-ends de empresas expõem APIs que alimentam sites Vue.js e aplicativos Flutter. Um contrato bem feito evita retrabalho nas duas pontas.',
    fundamentos:
      '**Recurso:** a coisa (cliente, pedido).\n\n**Verbo:** a ação.\n\n**JSON:** o formato.\n\n**Validação:** conferir a entrada.\n\n**OpenAPI:** descrição do contrato.',
    casos:
      '**Caso 1: cadastro.** POST com validação.\n\n**Caso 2: listagem paginada.** GET com limite.\n\n**Caso 3: conflito.** E-mail duplicado: 409.',
  },
  guiado: [
    mc(
      'Qual URL representa melhor "listar os pedidos"?',
      'GET /pedidos',
      [
        ['GET /listarPedidos', 'O verbo já diz a ação.'],
        ['POST /pedidos/listar', 'POST é para criar.'],
      ],
      'Recurso no plural.',
      0,
    ),
    mc(
      'Por que paginar uma listagem?',
      'Para não devolver milhares de linhas de uma vez',
      [
        ['Para embaralhar os dados', 'Não é a função.'],
        ['Para esconder o banco', 'Não esconde.'],
      ],
      'Limite de itens por resposta.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const esquema = { nome: "string", idade: "number" };\nconst corpo = { nome: "Ana", idade: 20 };\nconst erros = Object.entries(esquema).filter(([c, t]) => typeof corpo[c] !== t);\nconsole.log(erros.length);',
      ['0'],
      'Os dois campos têm o tipo certo.',
      [{ resposta: '1', feedback: 'Nenhum campo tem o tipo errado.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual status indica conflito, como e-mail já cadastrado?',
      '409',
      [
        ['201', '201 é recurso criado.'],
        ['204', '204 é sem conteúdo.'],
      ],
      '409 Conflict.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva validarCorpo(corpo, esquema): esquema é um objeto { campo: { tipo, obrigatorio } } (tipo "string" ou "number"). Devolva a lista de mensagens de erro, na ordem dos campos do esquema: se um campo obrigatório estiver ausente (undefined ou null), "<campo> é obrigatório"; se estiver presente com tipo errado, "<campo> deve ser <tipo>". Campo opcional ausente não gera erro.',
    'function validarCorpo(corpo, esquema) {\n  // seu código aqui\n}\n',
    'function validarCorpo(corpo, esquema) {\n  const erros = [];\n  for (const campo of Object.keys(esquema)) {\n    const { tipo, obrigatorio } = esquema[campo];\n    const v = corpo[campo];\n    if (v === undefined || v === null) {\n      if (obrigatorio) erros.push(campo + " é obrigatório");\n    } else if (typeof v !== tipo) {\n      erros.push(campo + " deve ser " + tipo);\n    }\n  }\n  return erros;\n}\n',
    'validarCorpo',
    [
      {
        argumentos: [
          { nome: 'Ana', idade: 20 },
          {
            nome: { tipo: 'string', obrigatorio: true },
            idade: { tipo: 'number', obrigatorio: true },
          },
        ],
        esperado: [],
      },
      {
        argumentos: [
          {},
          {
            nome: { tipo: 'string', obrigatorio: true },
            idade: { tipo: 'number', obrigatorio: false },
          },
        ],
        esperado: ['nome é obrigatório'],
      },
      {
        argumentos: [
          { nome: 5, idade: '20' },
          {
            nome: { tipo: 'string', obrigatorio: true },
            idade: { tipo: 'number', obrigatorio: true },
          },
        ],
        esperado: ['nome deve ser string', 'idade deve ser number'],
      },
      {
        argumentos: [
          { nome: 'Ana' },
          {
            nome: { tipo: 'string', obrigatorio: true },
            idade: { tipo: 'number', obrigatorio: false },
          },
        ],
        esperado: [],
      },
      {
        argumentos: [{ nome: null }, { nome: { tipo: 'string', obrigatorio: true } }],
        esperado: ['nome é obrigatório'],
      },
    ],
    [
      'Percorra as chaves do esquema com Object.keys.',
      'Ausente é undefined ou null.',
      'Compare typeof valor com o tipo do esquema.',
    ],
    'É a validação que bibliotecas como Zod e Joi fazem por você.',
  ),
  rec: [
    associar(
      'Associe a ação ao verbo HTTP.',
      [
        ['Listar ou ler', 'GET'],
        ['Criar', 'POST'],
        ['Alterar parcialmente', 'PATCH'],
        ['Remover', 'DELETE'],
      ],
      'Verbos REST.',
    ),
    completar(
      'Complete: responder com o status de criado.',
      'res.status(___).json(cliente);',
      [{ aceitas: ['201'] }],
      '201 Created.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar consultas parametrizadas em uma API Node.',
    modelo:
      'Porque separam o SQL dos valores: o banco trata o que o usuário enviou sempre como dado, nunca como código. Isso impede SQL injection, que aconteceria se o texto recebido fosse concatenado ao comando.',
    rubrica: [
      'Citou SQL injection',
      'Disse que valor e SQL ficam separados',
      'Mencionou a entrada do usuário',
    ],
  },
  resumo: [
    'REST: recursos, verbos e JSON.',
    'Valide a entrada e devolva 400.',
    'Trate erros em um middleware central.',
    'Consultas parametrizadas sempre.',
  ],
  cards: [
    ['O que é REST?', 'Estilo de API com recursos e verbos HTTP.'],
    ['O que é 409?', 'Conflito, como um dado duplicado.'],
    ['Para que paginar?', 'Limitar o tamanho das respostas.'],
    ['O que é OpenAPI?', 'Descrição do contrato da API.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL Server: o banco da empresa.',
      'Cibersegurança: validação e injeção.',
      'Vue.js e Flutter: consomem essa API.',
    ],
    profissional: 'A API é o ponto de encontro entre back-end, web e mobile.',
  },
});
