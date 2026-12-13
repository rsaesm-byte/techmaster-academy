import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ap01 = montar({
  id: 'fastapi-api.m01.a01',
  titulo: 'Rotas e métodos HTTP',
  objetivo:
    'Entender uma API como um conjunto de rotas (método + caminho), declará-las em FastAPI e prever a resposta 200, 404 ou 405.',
  pre: ['python.m04.a04', 'fundamentos.m02.a04'],
  min: 35,
  diag: mc(
    'O que identifica uma rota numa API?',
    'O método HTTP e o caminho',
    [
      ['Só a cor da página', 'Rotas não têm cor.'],
      ['Só o nome do servidor', 'O servidor é o mesmo para todas as rotas.'],
    ],
    'GET /itens e POST /itens são rotas diferentes.',
  ),
  simples: {
    titulo: 'Cada pedido tem um endereço e um verbo',
    texto:
      'Uma API recebe pedidos por **rotas**. Cada rota combina um **método** (o verbo: GET lê, POST cria, PUT altera, DELETE remove) com um **caminho** (`/itens`). Em FastAPI você escreve uma função e a liga à rota com um decorador: `@app.get("/itens")`.\n\nSe o caminho não existe, a resposta é **404**. Se o caminho existe mas não aceita aquele método, é **405**.',
    essencial:
      'Rota = método + caminho. 200 achou; 404 caminho inexistente; 405 método não permitido.',
    guiado:
      'Para prever a resposta:\n1. Procure uma rota com o mesmo método e caminho.\n2. Se achar, 200 e a função roda.\n3. Se o caminho existir só com outro método, 405.\n4. Se o caminho não existir, 404.',
    tecnico:
      'FastAPI constrói a tabela de rotas dos decoradores (`@app.get`, `@app.post`...) e usa o Starlette para o roteamento. A documentação interativa fica em /docs (OpenAPI/Swagger). Funções podem ser `def` ou `async def`. Métodos seguros (GET, HEAD) não alteram estado; PUT e DELETE devem ser idempotentes, e POST não é.',
  },
  analogia: {
    titulo: 'Balcão de atendimento',
    texto:
      'Cada guichê atende um tipo de pedido: "retirar", "entregar", "cancelar". Chegar ao guichê certo com o pedido errado dá recusa (405); procurar um guichê que não existe dá 404.',
    limites: 'Na API, o "guichê" é decidido automaticamente pelo método e pelo caminho.',
  },
  demo: {
    titulo: 'Tabela de rotas',
    instrucoes: 'Execute e mude o método ou o caminho.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const rotas = [["GET", "/itens", "listar"], ["POST", "/itens", "criar"]];\nfunction rotear(m, c) {\n  const ok = rotas.find((r) => r[0] === m && r[1] === c);\n  if (ok) return [200, ok[2]];\n  return rotas.some((r) => r[1] === c) ? [405, null] : [404, null];\n}\nconsole.log(rotear("GET", "/itens"), rotear("DELETE", "/itens"), rotear("GET", "/x"));',
    },
  },
  tecnica: {
    titulo: 'Substantivos nos caminhos, verbos nos métodos',
    texto:
      'Prefira `GET /itens` a `/listarItens`: o caminho nomeia o recurso e o método diz a ação.',
  },
  diagrama: {
    titulo: 'Pedido até a resposta',
    nos: [
      { forma: 'inicio', texto: 'Pedido: método + caminho' },
      { forma: 'passo', texto: 'Procurar na tabela de rotas' },
      { forma: 'passo', texto: 'Rodar a função da rota' },
      { forma: 'fim', texto: 'Resposta com código de status e JSON' },
    ],
    descricao: 'O framework faz o roteamento por você.',
  },
  exemplo: {
    titulo: 'Rota em FastAPI (leitura)',
    codigo: {
      linguagem: 'python',
      fonte:
        'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/itens")\ndef listar():\n    return [{"id": 1}]',
    },
    comentarios: [
      { linha: 5, texto: 'O decorador liga o método GET e o caminho /itens à função.' },
      { linha: 6, texto: 'A função devolve dados; o FastAPI converte em JSON.' },
    ],
  },
  extra: {
    contexto:
      'APIs são a ponte entre sistemas: aplicativos móveis, sites e automações conversam com o servidor por rotas.',
    fundamentos:
      '**Rota:** método + caminho.\n\n**GET / POST / PUT / DELETE:** ler, criar, alterar, remover.\n\n**200 / 404 / 405:** sucesso, não achou, método não permitido.\n\n**Decorador:** liga a função à rota.',
    casos:
      '**Caso 1: barra final.** /itens e /itens/ podem ser rotas diferentes.\n\n**Caso 2: método errado.** Navegador faz GET; formulário de criação precisa de POST.\n\n**Caso 3: caminho com erro de digitação.** 404.',
  },
  guiado: [
    prever(
      'Com rotas [["GET", "/a"]], o que devolve um POST em /a?',
      'rotas = [["GET", "/a"]]\nmetodo, caminho = "POST", "/a"\nachou = [r for r in rotas if r[0] == metodo and r[1] == caminho]\nexiste = [r for r in rotas if r[1] == caminho]\nprint(405 if (not achou and existe) else 200)',
      ['405'],
      'O caminho existe, o método não.',
      [{ resposta: '404', feedback: 'O caminho existe; falta só o método.' }],
      [],
      'python',
    ),
    mc(
      'Qual método HTTP usamos para criar um recurso?',
      'POST',
      [
        ['GET', 'GET só lê.'],
        ['DELETE', 'DELETE remove.'],
      ],
      'Criar = POST.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'rotas = ["/a", "/b"]\nprint("/c" in rotas)',
      ['False'],
      '/c não existe: seria 404.',
      [{ resposta: 'True', feedback: '/c não está na lista.' }],
      [],
      'python',
    ),
    mc(
      'Qual código indica que o caminho existe, mas o método não é aceito?',
      '405',
      [
        ['404', '404 é caminho inexistente.'],
        ['200', '200 é sucesso.'],
      ],
      '405 Method Not Allowed.',
    ),
  ],
  desafio: programaPy(
    'Escreva rotear(rotas, metodo, caminho): rotas é uma lista de [metodo, caminho, nome_da_funcao]. Devolva [200, nome] se houver rota com o mesmo método e caminho; [405, None] se o caminho existir só com outros métodos; [404, None] se o caminho não existir.',
    'def rotear(rotas, metodo, caminho):\n    # seu código aqui\n    pass\n',
    'def rotear(rotas, metodo, caminho):\n    existe = False\n    for m, c, nome in rotas:\n        if c == caminho:\n            existe = True\n            if m == metodo:\n                return [200, nome]\n    if existe:\n        return [405, None]\n    return [404, None]\n',
    'rotear',
    [
      {
        argumentos: [
          [
            ['GET', '/itens', 'listar'],
            ['POST', '/itens', 'criar'],
          ],
          'GET',
          '/itens',
        ],
        esperado: [200, 'listar'],
      },
      {
        argumentos: [
          [
            ['GET', '/itens', 'listar'],
            ['POST', '/itens', 'criar'],
          ],
          'POST',
          '/itens',
        ],
        esperado: [200, 'criar'],
      },
      { argumentos: [[['GET', '/itens', 'listar']], 'DELETE', '/itens'], esperado: [405, null] },
      { argumentos: [[['GET', '/itens', 'listar']], 'GET', '/x'], esperado: [404, null] },
      { argumentos: [[], 'GET', '/'], esperado: [404, null] },
    ],
    [
      'Percorra as rotas desempacotando método, caminho e nome.',
      'Anote se o caminho apareceu, mesmo com outro método.',
      'Só depois do laço decida entre 405 e 404.',
    ],
    'É o que o roteador do framework faz: casar método e caminho e distinguir "não existe" de "não é permitido".',
  ),
  rec: [
    associar(
      'Associe o método à ação típica.',
      [
        ['GET', 'Ler um recurso'],
        ['POST', 'Criar um recurso'],
        ['PUT', 'Substituir um recurso'],
        ['DELETE', 'Remover um recurso'],
      ],
      'Verbos HTTP.',
    ),
    completar(
      'Complete o decorador da rota de leitura.',
      '@app.___("/itens")',
      [{ aceitas: ['get'], feedback: 'GET lê.' }],
      'Método de leitura.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre os códigos 404 e 405 numa API.',
    modelo:
      'O 404 significa que o caminho não existe. O 405 significa que o caminho existe, mas não aceita aquele método HTTP, por exemplo um DELETE numa rota que só tem GET.',
    rubrica: [
      'Disse que 404 é caminho inexistente',
      'Disse que 405 é método não permitido',
      'Deu exemplo de método e caminho',
    ],
  },
  resumo: [
    'Rota = método + caminho.',
    'O decorador liga função e rota.',
    '404: não existe. 405: método não permitido.',
    'Caminhos nomeiam recursos.',
  ],
  cards: [
    ['O que é uma rota?', 'Método + caminho.'],
    ['GET faz o quê?', 'Lê, sem alterar.'],
    ['O que é 405?', 'Método não permitido.'],
    ['Como o FastAPI liga função e rota?', 'Com um decorador.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: HTTP e portas.',
      'JavaScript: fetch consome APIs.',
      'Python: decoradores.',
    ],
    profissional: 'Toda integração entre sistemas começa por entender as rotas da API.',
  },
});
