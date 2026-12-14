import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const en04 = montar({
  id: 'engenharia-dados.m01.a04',
  titulo: 'Carga incremental e idempotência',
  objetivo:
    'Atualizar um destino com registros novos sem duplicar, de forma que rodar de novo dê o mesmo resultado.',
  pre: ['engenharia-dados.m01.a03'],
  min: 40,
  diag: mc(
    'O que significa um pipeline ser idempotente?',
    'Rodar de novo com os mesmos dados dá o mesmo resultado',
    [
      ['Rodar de novo duplica tudo', 'Isso é o oposto.'],
      ['Só pode rodar uma vez', 'Idempotente é seguro para repetir.'],
    ],
    'Repetir é seguro.',
  ),
  simples: {
    titulo: 'Rodar duas vezes sem bagunçar',
    texto:
      'Recarregar tudo todo dia é caro. Na **carga incremental** só os registros novos ou alterados entram. O cuidado é a repetição: pipelines falham e são reexecutados, e não podem duplicar linhas.\n\nA solução é o **upsert**: se o id já existe, atualiza; se não existe, insere. Assim o pipeline é **idempotente**.',
    essencial:
      'Incremental = só o novo. Upsert por id = sem duplicar. Idempotente = repetir é seguro.',
    guiado:
      'Para fazer upsert:\n1. Indexe o destino por id.\n2. Para cada registro novo, grave sobre o id.\n3. Devolva os registros em ordem de id.',
    tecnico:
      "Pipelines costumam guardar uma marca d'água (como a maior data já carregada) para saber de onde continuar. Combinar upsert com transações evita estados parciais. Registros apagados exigem uma estratégia à parte, como marcar a exclusão.",
  },
  analogia: {
    titulo: 'Lista de presença',
    texto: 'Se alguém assina duas vezes, você corrige a linha dessa pessoa em vez de criar outra.',
    limites: 'Na lista de papel você nota a repetição; no pipeline é preciso programar a regra.',
  },
  demo: {
    titulo: 'Upsert em objeto',
    instrucoes: 'Execute e mude os ids.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const d = {1: "a", 2: "b"};\nfor (const [id, v] of [[2, "B"], [3, "c"]]) d[id] = v;\nconsole.log(d);',
    },
  },
  tecnica: {
    titulo: 'Use uma chave natural',
    texto:
      'Escolha um id estável (não o número da linha). O upsert depende disso para reconhecer o mesmo registro entre execuções.',
  },
  diagrama: {
    titulo: 'Upsert',
    nos: [
      { forma: 'inicio', texto: 'Registro novo' },
      { forma: 'decisao', texto: 'O id já existe no destino?' },
      { forma: 'passo', texto: 'Atualizar ou inserir' },
      { forma: 'fim', texto: 'Destino sem duplicatas' },
    ],
    descricao: 'Mesmo id, mesma linha.',
  },
  exemplo: {
    titulo: 'Dicionário como destino',
    codigo: {
      linguagem: 'python',
      fonte: 'destino = {1: "a"}\ndestino[1] = "A"\ndestino[2] = "b"\nprint(destino)',
    },
    comentarios: [
      { linha: 1, texto: 'Destino com um registro.' },
      { linha: 2, texto: 'Mesmo id: atualiza.' },
      { linha: 3, texto: 'Id novo: insere.' },
      { linha: 4, texto: 'Imprime {1: "A", 2: "b"}.' },
    ],
  },
  extra: {
    contexto:
      'Cargas incrementais idempotentes são a diferença entre um pipeline confiável e um que precisa de correção manual toda vez que falha.',
    fundamentos:
      "**Upsert:** atualizar ou inserir por chave.\n\n**Idempotência:** repetir não muda o resultado.\n\n**Marca d'água:** ponto onde a última carga parou.\n\n**Carga completa:** recarregar tudo.",
    casos:
      '**Caso 1: falha no meio.** Reexecutar duplica linhas sem upsert.\n\n**Caso 2: registro corrigido na origem.** Precisa atualizar.\n\n**Caso 3: exclusão.** Exige marcação própria.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'd = {1: "a"}\nd[1] = "b"\nprint(len(d))',
      ['1'],
      'Mesmo id: sobrescreve.',
      [{ resposta: '2', feedback: 'A chave 1 já existia.' }],
      [],
      'python',
    ),
    mc(
      'O que é upsert?',
      'Atualizar se existe, inserir se não existe',
      [
        ['Apagar tudo e recarregar', 'Isso é carga completa.'],
        ['Só inserir sempre', 'Duplicaria registros.'],
      ],
      'Update + insert.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'd = {}\nfor i in [1, 1, 2]:\n    d[i] = i\nprint(len(d))',
      ['2'],
      'A chave 1 aparece duas vezes.',
      [{ resposta: '3', feedback: 'A repetição sobrescreve.' }],
      [],
      'python',
    ),
    mc(
      'Por que o pipeline precisa ser idempotente?',
      'Porque execuções são repetidas após falhas',
      [
        ['Porque é mais bonito', 'Há um motivo prático.'],
        ['Porque o banco exige', 'A necessidade vem da repetição.'],
      ],
      'Falhas acontecem.',
    ),
  ],
  desafio: programaPy(
    'Escreva carga_incremental(destino, novos): destino e novos são listas de dicionários com "id" e "valor". Faça upsert por id: se o id já está no destino, o valor é substituído pelo do registro novo; se não está, o registro é inserido. Devolva a lista de registros ordenada por id.',
    'def carga_incremental(destino, novos):\n    # seu código aqui\n    pass\n',
    'def carga_incremental(destino, novos):\n    mapa = {}\n    for r in destino:\n        mapa[r["id"]] = r["valor"]\n    for r in novos:\n        mapa[r["id"]] = r["valor"]\n    saida = []\n    for i in sorted(mapa.keys()):\n        saida.append({"id": i, "valor": mapa[i]})\n    return saida\n',
    'carga_incremental',
    [
      {
        argumentos: [
          [
            { id: 1, valor: 'a' },
            { id: 2, valor: 'b' },
          ],
          [
            { id: 2, valor: 'B' },
            { id: 3, valor: 'c' },
          ],
        ],
        esperado: [
          { id: 1, valor: 'a' },
          { id: 2, valor: 'B' },
          { id: 3, valor: 'c' },
        ],
      },
      { argumentos: [[], [{ id: 1, valor: 'x' }]], esperado: [{ id: 1, valor: 'x' }] },
      { argumentos: [[{ id: 1, valor: 'a' }], []], esperado: [{ id: 1, valor: 'a' }] },
      {
        argumentos: [
          [
            { id: 5, valor: 'e' },
            { id: 4, valor: 'd' },
          ],
          [{ id: 4, valor: 'D' }],
        ],
        esperado: [
          { id: 4, valor: 'D' },
          { id: 5, valor: 'e' },
        ],
      },
      {
        argumentos: [
          [{ id: 1, valor: 'a' }],
          [
            { id: 1, valor: 'b' },
            { id: 1, valor: 'c' },
          ],
        ],
        esperado: [{ id: 1, valor: 'c' }],
      },
    ],
    [
      'Monte um dicionário id -> valor com o destino.',
      'Grave os novos por cima.',
      'Percorra sorted(mapa.keys()) para montar a saída.',
    ],
    'Bancos analíticos oferecem MERGE e INSERT ... ON CONFLICT que fazem este upsert.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Upsert', 'Atualizar ou inserir por chave'],
        ['Idempotência', 'Repetir não muda o resultado'],
        ["Marca d'água", 'Onde a última carga parou'],
        ['Carga completa', 'Recarregar todos os dados'],
      ],
      'Carga incremental.',
    ),
    completar(
      'Complete: ordenar as chaves de um dicionário.',
      'for k in ___(d.keys()):',
      [{ aceitas: ['sorted'], feedback: 'sorted devolve uma lista ordenada.' }],
      'Ordenar.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique como o upsert torna um pipeline seguro para reexecução.',
    modelo:
      'Com upsert cada registro é identificado pelo id. Se o pipeline falha e roda de novo, os registros já carregados são apenas atualizados com o mesmo valor, em vez de duplicados. O resultado final é igual ao de uma execução bem-sucedida única.',
    rubrica: [
      'Disse que o id identifica o registro',
      'Disse que a reexecução atualiza em vez de duplicar',
      'Ligou ao mesmo resultado final',
    ],
  },
  resumo: [
    'Incremental carrega só o novo.',
    'Upsert evita duplicar.',
    'Idempotente: repetir é seguro.',
    "A marca d'água guarda o ponto da carga.",
  ],
  cards: [
    ['O que é upsert?', 'Atualizar se existe, inserir se não.'],
    ['O que é idempotência?', 'Repetir não muda o resultado.'],
    ["O que é marca d'água?", 'Ponto onde a última carga parou.'],
    ['Por que não só inserir?', 'Reexecuções duplicariam linhas.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: MERGE e ON CONFLICT.',
      'Banco de dados: chaves primárias.',
      'Python: dicionários.',
    ],
    profissional: 'Idempotência é requisito básico de pipelines de produção.',
  },
});
