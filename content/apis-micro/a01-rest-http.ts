import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const api1 = montar({
  id: 'apis-micro.m01.a01',
  titulo: 'REST, HTTP e JSON',
  objetivo:
    'Entender recursos, verbos e códigos de status HTTP e desenhar requisições e respostas JSON de uma API REST.',
  pre: ['javascript.m03.a05'],
  min: 30,
  simples: {
    titulo: 'Conversando com o servidor por recursos',
    texto:
      'Uma **API** é uma porta combinada para programas conversarem. Em uma API **REST**, tudo é um **recurso** com um endereço (URL), por exemplo `/clientes/42`. O programa pede uma ação com um **verbo HTTP**:\n- **GET** lê.\n- **POST** cria.\n- **PUT** e **PATCH** alteram.\n- **DELETE** remove.\n\nA resposta traz um **código de status**:\n- **2xx** sucesso (200 OK, 201 Criado, 204 Sem conteúdo).\n- **4xx** erro de quem pediu (400 pedido inválido, 401 sem login, 403 sem permissão, 404 não achou).\n- **5xx** erro do servidor (500).\n\nOs dados viajam geralmente em **JSON**: `{"id": 42, "nome": "Ana"}`.',
    essencial: 'Recurso = URL. Verbo = ação. Status = resultado. JSON = dados.',
    guiado:
      'Ao projetar: 1) nomeie o recurso no plural (/clientes); 2) escolha o verbo; 3) defina o status de sucesso e de erro; 4) desenhe o JSON de entrada e saída.',
    tecnico:
      'REST usa o protocolo HTTP de forma **sem estado** (cada requisição traz tudo o que o servidor precisa), com **cabeçalhos** como `Content-Type: application/json` e `Authorization`. **GET, PUT e DELETE são idempotentes** (repetir dá o mesmo efeito); **POST não é**. Respostas devem ser **consistentes**, inclusive as de erro.',
  },
  analogia: {
    titulo: 'O cardápio e o garçom',
    texto:
      'O cardápio lista os **recursos** (pratos). O cliente faz um **pedido** (verbo) ao garçom (API). O garçom volta com o prato e um aviso: "Aqui está" (200), "Anotei seu pedido" (201) ou "Acabou esse prato" (404).',
    limites:
      'Uma API real também cobra identificação e limita abusos, coisas que o cardápio não mostra.',
  },
  demo: {
    titulo: 'Lendo um status',
    instrucoes: 'Execute e troque o método e a situação para ver outros códigos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function status(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  if (metodo === "DELETE") return 204;\n  return 200;\n}\nconsole.log("GET existente:", status("GET", true));\nconsole.log("GET inexistente:", status("GET", false));\nconsole.log("POST:", status("POST", true));\nconsole.log("DELETE:", status("DELETE", true));',
    },
  },
  tecnica: {
    titulo: 'Roteiro de um endpoint',
    texto:
      '1. **Caminho** no plural: `/pedidos`.\n2. **Verbo** conforme a ação.\n3. **Corpo** em JSON (apenas para POST, PUT e PATCH).\n4. **Status** de sucesso e de erro.\n5. **Exemplo** de resposta documentado.',
  },
  diagrama: {
    titulo: 'Vida de uma requisição',
    nos: [
      { forma: 'inicio', texto: 'O cliente envia verbo, URL e cabeçalhos' },
      { forma: 'passo', texto: 'O servidor valida e executa a ação' },
      { forma: 'decisao', texto: 'Deu certo?' },
      { forma: 'fim', texto: 'Responde com status e JSON (sucesso ou erro)' },
    ],
    descricao: 'A resposta de erro também deve ser previsível.',
  },
  exemplo: {
    titulo: 'Requisição e resposta',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'POST /clientes  (FICTÍCIO)\nContent-Type: application/json\n{ "nome": "Ana", "email": "ana@exemplo.com" }\n\n-> 201 Created\n{ "id": 42, "nome": "Ana", "email": "ana@exemplo.com" }',
    },
    comentarios: [
      { linha: 1, texto: 'Verbo e recurso.' },
      { linha: 2, texto: 'Formato do corpo.' },
      { linha: 3, texto: 'Corpo em JSON.' },
      { linha: 5, texto: 'Status 201 indica criação.' },
      { linha: 6, texto: 'O servidor devolve o recurso criado com o id.' },
    ],
  },
  explique: {
    enunciado: 'Explique o que são recurso, verbo e status em uma API REST, com um exemplo.',
    modelo:
      'Recurso é aquilo que a API expõe e tem uma URL, como /clientes/42. Verbo é a ação pedida (GET, POST, PUT, DELETE). Status resume o resultado: por exemplo, POST /clientes devolve 201 quando cria o cliente.',
    rubrica: ['Definiu recurso', 'Definiu verbo', 'Explicou status com exemplo'],
  },
  resumo: [
    'REST: recursos com URL e verbos HTTP.',
    'Status: 2xx sucesso, 4xx erro do cliente, 5xx erro do servidor.',
    'JSON é o formato comum de dados.',
    'GET, PUT e DELETE são idempotentes; POST não.',
  ],
  cards: [
    ['POST cria ou altera?', 'Cria.'],
    ['401 x 403?', 'Sem login x sem permissão.'],
    ['O que é idempotente?', 'Repetir dá o mesmo efeito.'],
    ['Formato de dados comum?', 'JSON.'],
  ],
  conexoes: {
    disciplinas: [
      'Web: HTTP, cabeçalhos e navegador.',
      'APIs com FastAPI: implementar endpoints.',
      'Bancos de Dados: recursos costumam virar tabelas.',
    ],
    profissional:
      'Toda integração entre sistemas hoje passa por APIs, e analistas precisam ler requisições e respostas.',
  },
  diag: mc(
    'Qual verbo HTTP costuma ser usado para criar um novo recurso em uma API REST?',
    'POST',
    [
      ['GET, que devolve dados sem alterar nada no servidor', 'GET só consulta.'],
      ['DELETE, que remove um recurso existente', 'DELETE remove.'],
    ],
    'POST cria; GET lê; PUT/PATCH alteram; DELETE remove.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const r = JSON.parse(\'{"id": 7, "nome": "Bia"}\');\nconsole.log(r.nome + " " + r.id);',
      ['Bia 7'],
      'JSON.parse transforma o texto em objeto.',
      [{ resposta: '7 Bia', feedback: 'A ordem impressa é nome e depois id.' }],
      [],
      'javascript',
    ),
    mc(
      'Uma requisição sem login chega a um recurso protegido. Que status é o mais adequado?',
      '401, não autenticado',
      [
        ['404, porque o recurso não foi encontrado', 'O recurso existe; falta identificação.'],
        ['500, porque o servidor falhou', 'Não houve falha do servidor.'],
      ],
      '401: falta autenticação; 403: autenticado, mas sem permissão.',
      2,
    ),
  ],
  indep: [
    mc(
      'Qual verbo é idempotente?',
      'PUT: repetir a mesma alteração dá o mesmo resultado',
      [
        ['POST: repetir cria vários recursos iguais', 'POST não é idempotente.'],
        ['Nenhum verbo HTTP é idempotente', 'GET, PUT e DELETE são.'],
      ],
      'Idempotência permite repetir com segurança.',
      1,
    ),
    mc(
      'Qual URL segue bem o estilo REST para listar pedidos?',
      'GET /pedidos',
      [
        ['GET /listarPedidos', 'Verbos na URL fogem do estilo REST.'],
        ['POST /pedidos/listar', 'O verbo POST não é para consultar.'],
      ],
      'Use substantivos no plural e deixe a ação para o verbo.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva codigoStatus(metodo, existe). POST devolve 201. Se o recurso não existe, devolva 404. Para DELETE existente, 204. Nos demais casos, 200.',
    'function codigoStatus(metodo, existe) {\n  // seu código aqui\n}',
    'function codigoStatus(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  if (metodo === "DELETE") return 204;\n  return 200;\n}',
    'codigoStatus',
    [
      { argumentos: ['GET', true], esperado: 200 },
      { argumentos: ['GET', false], esperado: 404 },
      { argumentos: ['POST', false], esperado: 201 },
      { argumentos: ['DELETE', true], esperado: 204 },
      { argumentos: ['DELETE', false], esperado: 404 },
    ],
    ['Trate o POST primeiro.', 'Depois veja se o recurso existe.'],
    'A ordem das verificações define o resultado.',
  ),
  rec: [
    associar(
      'Associe o status ao significado.',
      [
        ['200', 'Sucesso'],
        ['201', 'Recurso criado'],
        ['404', 'Recurso não encontrado'],
        ['500', 'Erro do servidor'],
      ],
      'Famílias de status: 2xx, 4xx, 5xx.',
    ),
    ordenar(
      'Ordene o caminho de uma requisição.',
      [
        'Cliente envia a requisição',
        'Servidor valida',
        'Servidor executa a ação',
        'Servidor responde com status e JSON',
      ],
      'Do pedido à resposta.',
    ),
  ],
});
