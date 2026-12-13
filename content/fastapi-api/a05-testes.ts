import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ap05 = montar({
  id: 'fastapi-api.m01.a05',
  titulo: 'Testando a API',
  objetivo:
    'Escrever testes que comparam a resposta esperada com a obtida e entender TestClient, pytest e o papel dos testes automatizados.',
  pre: ['fastapi-api.m01.a04', 'engsoft.m01.a03'],
  min: 35,
  diag: mc(
    'Qual é o principal benefício de testes automatizados numa API?',
    'Detectar quebras rapidamente a cada mudança',
    [
      ['Deixar a API mais rápida', 'Teste não acelera o código.'],
      ['Substituir a documentação', 'Não substitui a documentação.'],
    ],
    'Repetíveis e baratos de rodar.',
  ),
  simples: {
    titulo: 'Um robô que confere o contrato',
    texto:
      'Teste automatizado é código que faz um pedido à API e **compara** a resposta com o esperado. Em FastAPI usamos o `TestClient` e o **pytest**: `r = client.get("/itens/1")` e `assert r.status_code == 200`.\n\nRodar os testes a cada mudança avisa na hora se algo quebrou, antes de chegar ao cliente.',
    essencial: 'Pedido + comparação com o esperado = teste. Rode sempre que mudar o código.',
    guiado:
      'Um bom teste:\n1. Prepare os dados.\n2. Faça o pedido.\n3. Compare status e corpo.\n4. Cubra o sucesso e os erros (404, 409, 422).',
    tecnico:
      'O `TestClient` (baseado no httpx) chama a aplicação sem subir um servidor. Fixtures do pytest preparam o estado (banco em memória, dependências substituídas via `app.dependency_overrides`). Teste caminhos felizes e de erro; evite depender de ordem entre testes. Na integração contínua, os testes rodam a cada push e bloqueiam a mesclagem em caso de falha.',
  },
  analogia: {
    titulo: 'Checklist do avião',
    texto:
      'Antes de cada voo, a equipe confere uma lista fixa. Se um item falha, o voo não sai. Os testes são a lista de conferência da API.',
    limites: 'Um teste só garante o que ele confere.',
  },
  demo: {
    titulo: 'Comparar respostas',
    instrucoes: 'Execute e altere o valor obtido.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const esperado = { status: 200, nome: "Caneta" };\nconst obtido = { status: 200, nome: "Lápis" };\nconst difs = Object.keys(esperado).filter((k) => esperado[k] !== obtido[k]);\nconsole.log(difs);',
    },
  },
  tecnica: {
    titulo: 'Testar o erro também',
    texto:
      'Para cada rota, escreva ao menos um teste de sucesso e um de falha (404, 409 ou 422). Bugs moram nos caminhos de erro.',
  },
  diagrama: {
    titulo: 'Ciclo do teste',
    nos: [
      { forma: 'inicio', texto: 'Preparar dados' },
      { forma: 'passo', texto: 'Fazer o pedido com o TestClient' },
      { forma: 'passo', texto: 'Comparar status e corpo com o esperado' },
      { forma: 'fim', texto: 'Passou ou falhou, com as diferenças' },
    ],
    descricao: 'Rodar o ciclo a cada mudança dá confiança para evoluir a API.',
  },
  exemplo: {
    titulo: 'Teste com TestClient',
    codigo: {
      linguagem: 'python',
      fonte:
        'from fastapi.testclient import TestClient\n\nclient = TestClient(app)\n\ndef test_item_inexistente():\n    r = client.get("/itens/999")\n    assert r.status_code == 404',
    },
    comentarios: [
      { linha: 3, texto: 'O cliente chama a aplicação direto, sem servidor.' },
      { linha: 7, texto: 'assert falha o teste se a condição for falsa.' },
    ],
  },
  extra: {
    contexto:
      'Em equipes, ninguém muda uma API com segurança sem testes: eles são a rede de proteção da evolução.',
    fundamentos:
      '**TestClient:** chama a API em memória.\n\n**assert:** afirma uma condição.\n\n**Fixture:** prepara o estado.\n\n**Cobertura:** parte do código exercida pelos testes.',
    casos:
      '**Caso 1: teste dependente de ordem.** Falha ao rodar isolado.\n\n**Caso 2: só caminho feliz.** Erros passam despercebidos.\n\n**Caso 3: banco real nos testes.** Lento e frágil.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'esperado = {"a": 1}\nobtido = {"a": 2}\nprint(esperado == obtido)',
      ['False'],
      'Os valores diferem.',
      [{ resposta: 'True', feedback: 'a vale 1 e 2.' }],
      [],
      'python',
    ),
    mc(
      'O que o assert faz num teste?',
      'Falha o teste se a condição for falsa',
      [
        ['Imprime a resposta', 'Imprimir não valida nada.'],
        ['Cria a rota', 'Rotas são criadas pelos decoradores.'],
      ],
      'Afirmação que precisa ser verdadeira.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'print(sorted(["b", "a"]))',
      ["['a', 'b']"],
      'sorted ordena.',
      [{ resposta: "['b', 'a']", feedback: 'sorted devolve em ordem.' }],
      [],
      'python',
    ),
    mc(
      'Por que testar também os caminhos de erro?',
      'Porque muitos bugs estão neles',
      [
        ['Porque erros não existem', 'Existem e precisam ser tratados.'],
        ['Para gastar tempo', 'O objetivo é reduzir risco.'],
      ],
      '404, 409 e 422 também são comportamento.',
    ),
  ],
  desafio: programaPy(
    'Escreva diferencas(esperado, obtido): recebe dois dicionários e devolve a lista, em ordem alfabética, dos nomes das chaves cujo valor difere entre os dois (considere diferente quando a chave existir só em um deles).',
    'def diferencas(esperado, obtido):\n    # seu código aqui\n    pass\n',
    'def diferencas(esperado, obtido):\n    chaves = set()\n    for k in esperado:\n        chaves.add(k)\n    for k in obtido:\n        chaves.add(k)\n    ausente = "<ausente>"\n    return sorted([k for k in chaves if esperado.get(k, ausente) != obtido.get(k, ausente)])\n',
    'diferencas',
    [
      {
        argumentos: [
          { status: 200, nome: 'a' },
          { status: 200, nome: 'b' },
        ],
        esperado: ['nome'],
      },
      { argumentos: [{ a: 1 }, { a: 1 }], esperado: [] },
      { argumentos: [{ a: 1 }, { a: 1, b: 2 }], esperado: ['b'] },
      { argumentos: [{}, {}], esperado: [] },
      { argumentos: [{ x: null }, {}], esperado: ['x'] },
      {
        argumentos: [
          { status: 201, id: 1 },
          { status: 409, id: 1 },
        ],
        esperado: ['status'],
      },
    ],
    [
      'Junte as chaves dos dois dicionários num conjunto.',
      'Use get com um valor "ausente" para distinguir chave ausente de None.',
      'Devolva sorted(...) de uma lista.',
    ],
    'Comparar resposta esperada e obtida chave a chave é o que as ferramentas de teste fazem para mostrar o que quebrou.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['TestClient', 'Chama a API em memória'],
        ['assert', 'Afirmação que precisa ser verdadeira'],
        ['Fixture', 'Prepara o estado do teste'],
        ['Cobertura', 'Parte do código exercida pelos testes'],
      ],
      'Testes de API.',
    ),
    completar(
      'Complete: o teste confere o status 200.',
      'assert r.status_code ___ 200',
      [{ aceitas: ['=='], feedback: 'Compara com ==.' }],
      'Igualdade.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que uma API deve ter testes automatizados para sucesso e para erros.',
    modelo:
      'Os testes rodam a cada mudança e avisam rápido se algo quebrou, dando segurança para evoluir. Cobrir erros (404, 409, 422) é essencial porque muitos bugs estão nesses caminhos e clientes dependem do comportamento previsível.',
    rubrica: [
      'Citou detectar quebras rapidamente',
      'Citou segurança para mudar',
      'Citou cobrir caminhos de erro',
    ],
  },
  resumo: [
    'Teste = pedido + comparação.',
    'TestClient roda a API em memória.',
    'Cubra sucesso e erros.',
    'Rode os testes a cada mudança.',
  ],
  cards: [
    ['O que é TestClient?', 'Cliente de teste em memória.'],
    ['O que é assert?', 'Afirmação que deve ser verdadeira.'],
    ['O que testar?', 'Sucesso e erros.'],
    ['Quando rodar?', 'A cada mudança.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes e integração contínua.',
      'Python: asserts e funções.',
      'Governança: qualidade e risco.',
    ],
    profissional: 'APIs sem testes quebram em produção; com testes, mudam com confiança.',
  },
});
