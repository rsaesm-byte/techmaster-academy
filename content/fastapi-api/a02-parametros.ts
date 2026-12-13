import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ap02 = montar({
  id: 'fastapi-api.m01.a02',
  titulo: 'Parâmetros de caminho e de consulta',
  objetivo:
    'Ler dados do endereço: parâmetros de caminho (/itens/42) e de consulta (?limite=10), e extraí-los de um caminho.',
  pre: ['fastapi-api.m01.a01'],
  min: 35,
  diag: mc(
    'Em /itens/42, o que é o 42?',
    'Um parâmetro de caminho que identifica o item',
    [
      ['Um parâmetro de consulta', 'Parâmetros de consulta vêm depois do ?.'],
      ['O método HTTP', 'O método não aparece no caminho.'],
    ],
    'Identifica um recurso específico.',
  ),
  simples: {
    titulo: 'Dados dentro do endereço',
    texto:
      'Há duas formas de mandar dados no endereço. **Parâmetro de caminho**: faz parte da rota (`/itens/{item_id}`) e identifica **qual** recurso. **Parâmetro de consulta**: vem depois do `?` (`/itens?limite=10`) e **ajusta** o pedido (filtros, paginação).\n\nNo FastAPI, o nome na função liga ao parâmetro e o **tipo** converte e valida: `item_id: int`.',
    essencial: 'Caminho identifica o recurso; consulta ajusta o pedido; o tipo converte e valida.',
    guiado:
      'Para ler um parâmetro de caminho:\n1. Compare o padrão e o caminho parte por parte.\n2. Partes entre chaves viram parâmetros.\n3. As demais precisam ser iguais.\n4. Se algo não casar, a rota não serve.',
    tecnico:
      'O FastAPI extrai parâmetros de caminho do padrão (`{nome}`) e os converte pelo tipo anotado; valor inválido gera 422. Parâmetros de função que não estão no caminho viram parâmetros de consulta; com valor padrão tornam-se opcionais. `Query()` e `Path()` adicionam validações (mínimo, tamanho) e documentação. Segredos nunca devem ir na URL, pois ficam em logs.',
  },
  analogia: {
    titulo: 'Endereço e recado',
    texto:
      'O parâmetro de caminho é o número da casa: sem ele, você não chega ao lugar certo. O parâmetro de consulta é o recado na porta: "deixe só 10 itens".',
    limites: 'Dados sensíveis não devem ir no endereço.',
  },
  demo: {
    titulo: 'Casando padrão e caminho',
    instrucoes: 'Execute e troque o caminho.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const padrao = "/itens/{id}".split("/"), caminho = "/itens/42".split("/");\nconst out = {};\npadrao.forEach((p, i) => { if (p.startsWith("{")) out[p.slice(1, -1)] = caminho[i]; });\nconsole.log(out);',
    },
  },
  tecnica: {
    titulo: 'Tipar os parâmetros',
    texto:
      'Declare `item_id: int`. O FastAPI recusa "abc" com 422 e a documentação mostra o tipo certo.',
  },
  diagrama: {
    titulo: 'Padrão e caminho',
    nos: [
      { forma: 'inicio', texto: 'Padrão /itens/{id} e caminho /itens/42' },
      { forma: 'passo', texto: 'Dividir em partes por "/"' },
      { forma: 'passo', texto: 'Chaves viram parâmetros; o resto deve ser igual' },
      { forma: 'fim', texto: 'Dicionário {"id": "42"} ou sem casamento' },
    ],
    descricao: 'O roteador faz esse casamento para todas as rotas.',
  },
  exemplo: {
    titulo: 'Rota com parâmetros',
    codigo: {
      linguagem: 'python',
      fonte:
        '@app.get("/itens/{item_id}")\ndef ler(item_id: int, limite: int = 10):\n    return {"id": item_id, "limite": limite}',
    },
    comentarios: [
      { linha: 1, texto: 'item_id está no caminho.' },
      { linha: 2, texto: 'limite não está: é parâmetro de consulta opcional.' },
    ],
  },
  extra: {
    contexto:
      'Quase toda API tem rotas para um item e para coleções filtradas; dominar os dois tipos de parâmetro evita rotas duplicadas.',
    fundamentos:
      '**Parâmetro de caminho:** identifica o recurso.\n\n**Parâmetro de consulta:** filtra ou pagina.\n\n**Tipo anotado:** converte e valida.\n\n**422:** dados inválidos.',
    casos:
      '**Caso 1: id não numérico.** 422.\n\n**Caso 2: parâmetro opcional ausente.** Usa o padrão.\n\n**Caso 3: caminho com partes a mais.** Não casa com a rota.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'print("/itens/42".split("/"))',
      ["['', 'itens', '42']"],
      'A barra inicial gera um primeiro item vazio.',
      [
        {
          resposta: "['itens', '42']",
          feedback: 'O split mantém o vazio antes da primeira barra.',
        },
      ],
      [],
      'python',
    ),
    mc(
      'Em /itens?limite=5, o que é limite?',
      'Um parâmetro de consulta',
      [
        ['Um parâmetro de caminho', 'Esses ficam dentro da rota.'],
        ['Um cabeçalho', 'Cabeçalhos são outra parte do pedido.'],
      ],
      'Depois do ?.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'p = "{id}"\nprint(p.startswith("{") and p.endswith("}"))',
      ['True'],
      'Chaves marcam um parâmetro.',
      [{ resposta: 'False', feedback: 'O texto começa e termina com chaves.' }],
      [],
      'python',
    ),
    mc(
      'O que acontece se enviarmos "abc" para item_id: int?',
      'O FastAPI responde 422 (dados inválidos)',
      [
        ['Converte para zero', 'Não converte silenciosamente.'],
        ['Responde 200 com "abc"', 'A validação recusa.'],
      ],
      'Validação automática.',
    ),
  ],
  desafio: programaPy(
    'Escreva extrair_parametros(padrao, caminho): ambos começam com "/" e usam "/" como separador; partes do padrão no formato {nome} são parâmetros. Devolva um dicionário {nome: valor} com os valores (texto) do caminho, ou None se o número de partes for diferente ou alguma parte fixa não coincidir.',
    'def extrair_parametros(padrao, caminho):\n    # seu código aqui\n    pass\n',
    'def extrair_parametros(padrao, caminho):\n    a = padrao.split("/")\n    b = caminho.split("/")\n    if len(a) != len(b):\n        return None\n    saida = {}\n    for i in range(len(a)):\n        if a[i].startswith("{") and a[i].endswith("}"):\n            saida[a[i][1:-1]] = b[i]\n        elif a[i] != b[i]:\n            return None\n    return saida\n',
    'extrair_parametros',
    [
      { argumentos: ['/itens/{id}', '/itens/42'], esperado: { id: '42' } },
      { argumentos: ['/itens/{id}', '/itens'], esperado: null },
      {
        argumentos: ['/usuarios/{u}/pedidos/{p}', '/usuarios/ana/pedidos/7'],
        esperado: { u: 'ana', p: '7' },
      },
      { argumentos: ['/itens', '/itens'], esperado: {} },
      { argumentos: ['/itens/{id}', '/pedidos/42'], esperado: null },
    ],
    [
      'Divida os dois textos com split("/").',
      'Compare o tamanho das listas antes de percorrer.',
      'Chaves: a[i][1:-1] é o nome sem as chaves.',
    ],
    'É o casamento de padrão que todo roteador faz antes de chamar a sua função com os valores já extraídos.',
  ),
  rec: [
    associar(
      'Associe o parâmetro ao exemplo.',
      [
        ['Caminho', '/itens/42'],
        ['Consulta', '/itens?limite=10'],
        ['Tipo anotado', 'item_id: int'],
        ['422', 'Dados inválidos'],
      ],
      'Parâmetros em FastAPI.',
    ),
    completar(
      'Complete: parâmetro opcional com padrão 10.',
      'def listar(limite: int = ___):',
      [{ aceitas: ['10'], feedback: 'O valor padrão é 10.' }],
      'Valor padrão.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique a diferença entre parâmetro de caminho e de consulta e quando usar cada um.',
    modelo:
      'O parâmetro de caminho faz parte da rota e identifica um recurso específico (/itens/42). O de consulta vem depois do ? e serve para filtrar, ordenar ou paginar (/itens?limite=10). Usa-se caminho para identificar e consulta para ajustar.',
    rubrica: [
      'Definiu o parâmetro de caminho',
      'Definiu o parâmetro de consulta',
      'Associou identificar versus ajustar',
    ],
  },
  resumo: [
    'Caminho identifica; consulta ajusta.',
    'Chaves {x} marcam parâmetros.',
    'O tipo converte e valida.',
    'Valor inválido: 422.',
  ],
  cards: [
    ['Onde fica o parâmetro de consulta?', 'Depois do ?.'],
    ['O que o tipo faz?', 'Converte e valida.'],
    ['O que é 422?', 'Dados inválidos.'],
    ['Dados sensíveis na URL?', 'Evite: vão para logs.'],
  ],
  conexoes: {
    disciplinas: [
      'Web: URLs e navegação.',
      'JavaScript: fetch com parâmetros.',
      'Segurança: dados sensíveis em logs.',
    ],
    profissional:
      'APIs bem desenhadas usam caminhos estáveis para recursos e consultas para filtros.',
  },
});
