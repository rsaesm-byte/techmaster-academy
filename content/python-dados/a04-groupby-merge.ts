import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const pd04 = montar({
  id: 'python-dados.m01.a04',
  titulo: 'pandas: groupby e merge',
  objetivo:
    'Agrupar e juntar tabelas no pandas (groupby e merge), entendendo cada operação como um laço com dicionário em Python puro.',
  pre: ['python-dados.m01.a03', 'analise-dados.m01.a04'],
  min: 35,
  diag: mc(
    'Qual operação do pandas é equivalente ao JOIN do SQL?',
    'merge',
    [
      ['groupby', 'groupby agrupa, equivale ao GROUP BY.'],
      ['filter', 'filtrar é como o WHERE.'],
    ],
    'Juntar tabelas por chave.',
  ),
  simples: {
    titulo: 'Agrupar e juntar',
    texto:
      '`df.groupby("setor")["min"].mean()` divide a tabela por setor e calcula a média de cada grupo, como o GROUP BY do SQL. `pd.merge(pedidos, clientes, on="id_cliente")` junta duas tabelas pela chave, como o JOIN.\n\nOs dois seguem o roteiro: **separar → calcular → combinar**.',
    essencial: 'groupby = resumo por grupo; merge = juntar tabelas pela chave.',
    guiado:
      'Para agrupar:\n1. Escolha a coluna de grupo.\n2. Escolha a coluna e a medida.\n3. Confira a contagem de cada grupo.\n\nPara juntar:\n1. Escolha a chave comum.\n2. Escolha o tipo (inner, left).\n3. Confira linhas sem par.',
    tecnico:
      'groupby usa o padrão split-apply-combine; agg aceita várias medidas por coluna e size() conta linhas por grupo. merge aceita how="inner", "left", "right" ou "outer"; em left, linhas sem par recebem NaN. Chaves duplicadas multiplicam linhas (relação muitos-para-muitos); valide com validate="one_to_one" ou "many_to_one".',
  },
  analogia: {
    titulo: 'Caixas e etiquetas',
    texto:
      'O groupby coloca cada linha na caixa do seu grupo e conta cada caixa. O merge cola a etiqueta certa em cada linha, procurando a chave em outra lista.',
    limites: 'Se a chave não existir na outra lista, a etiqueta fica em branco (NaN ou None).',
  },
  demo: {
    titulo: 'Left join à mão',
    instrucoes: 'Execute e remova um cliente para ver o valor ausente.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const clientes = { 1: "SP", 2: "RJ" };\nconst pedidos = [{ id: 1, v: 10 }, { id: 3, v: 5 }];\nconst junto = pedidos.map((p) => [p.id, clientes[p.id] ?? null]);\nconsole.log(junto);',
    },
  },
  tecnica: {
    titulo: 'Validar a junção',
    texto:
      'Depois de um merge, compare o número de linhas antes e depois. Se cresceu sem motivo, há chaves duplicadas; se há muitos vazios, as chaves não casam (maiúsculas, espaços, tipos).',
  },
  diagrama: {
    titulo: 'groupby e merge',
    nos: [
      { forma: 'inicio', texto: 'Tabelas de entrada' },
      { forma: 'passo', texto: 'groupby: separar por grupo e resumir' },
      { forma: 'passo', texto: 'merge: casar linhas pela chave' },
      { forma: 'fim', texto: 'Tabela resumo ou tabela combinada' },
    ],
    descricao: 'Duas operações-base de análise tabular.',
  },
  exemplo: {
    titulo: 'Soma por grupo e left join',
    codigo: {
      linguagem: 'python',
      fonte:
        'v = [["a", 1], ["b", 2], ["a", 3]]\nt = {}\nfor g, x in v:\n    t[g] = t.get(g, 0) + x\nprint(t["a"])\ncid = {1: "SP"}\nprint(cid.get(2))',
    },
    comentarios: [
      { linha: 3, texto: 'Acumula a soma por grupo, como groupby.sum().' },
      { linha: 5, texto: 'Imprime 4.' },
      { linha: 7, texto: 'Sem par, o get devolve None, como o NaN do left join.' },
    ],
  },
  extra: {
    contexto:
      'Dados reais vêm em várias tabelas: pedidos, clientes, produtos. Agrupar e juntar é o que transforma tabelas separadas em respostas.',
    fundamentos:
      '**groupby:** divide em grupos e aplica uma medida.\n\n**agg:** várias medidas de uma vez.\n\n**merge:** junção por chave.\n\n**inner / left:** só casados / todos da esquerda.\n\n**Chave:** coluna que identifica a linha.',
    casos:
      '**Caso 1: inner descartando linhas.** Pedidos sem cliente somem sem aviso.\n\n**Caso 2: chave duplicada.** O total de vendas dobra.\n\n**Caso 3: tipos diferentes.** Chave 1 e "1" não casam.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      't = {}\nfor g, x in [["a", 2], ["b", 5], ["a", 4]]:\n    t[g] = t.get(g, 0) + x\nprint(t["a"])',
      ['6'],
      '2 + 4 = 6.',
      [{ resposta: '2', feedback: 'Falta somar o segundo "a".' }],
      [],
      'python',
    ),
    mc(
      'No merge com how="left", o que acontece com linhas sem par?',
      'Ficam, com valores ausentes (NaN)',
      [
        ['São descartadas', 'Isso é o comportamento do inner.'],
        ['Geram erro', 'Não geram erro, só ausentes.'],
      ],
      'Left mantém todas da esquerda.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'c = {1: "SP", 2: "RJ"}\nprint(c.get(3, "?"))',
      ['?'],
      'A chave 3 não existe, vale o padrão.',
      [{ resposta: 'None', feedback: 'Foi dado o padrão "?".' }],
      [],
      'python',
    ),
    mc(
      'Se o número de linhas cresce depois do merge, qual a causa provável?',
      'Chaves duplicadas em uma das tabelas',
      [
        ['O pandas adiciona linhas aleatórias', 'Nunca faz isso.'],
        ['Erro de memória', 'Não é o que acontece.'],
      ],
      'Muitos-para-muitos multiplica linhas.',
    ),
  ],
  desafio: programaPy(
    'Escreva juntar(pedidos, clientes): pedidos é uma lista de [id_cliente, valor] e clientes é um dicionário {id_cliente: cidade}. Devolva uma lista de [id_cliente, valor, cidade], na ordem dos pedidos; se o cliente não existir, a cidade é None (um left join).',
    'def juntar(pedidos, clientes):\n    # seu código aqui\n    pass\n',
    'def juntar(pedidos, clientes):\n    saida = []\n    for id_cliente, valor in pedidos:\n        saida.append([id_cliente, valor, clientes.get(id_cliente)])\n    return saida\n',
    'juntar',
    [
      {
        argumentos: [
          [
            ['c1', 10],
            ['c3', 5],
          ],
          { c1: 'SP' },
        ],
        esperado: [
          ['c1', 10, 'SP'],
          ['c3', 5, null],
        ],
      },
      { argumentos: [[], {}], esperado: [] },
      {
        argumentos: [
          [
            ['a', 7],
            ['b', 1],
            ['a', 2],
          ],
          { a: 'RJ', b: 'SP' },
        ],
        esperado: [
          ['a', 7, 'RJ'],
          ['b', 1, 'SP'],
          ['a', 2, 'RJ'],
        ],
      },
    ],
    [
      'Percorra os pedidos desempacotando id e valor.',
      'clientes.get(chave) devolve None se a chave não existir.',
      'Acrescente [id, valor, cidade] a uma lista de saída.',
    ],
    'É o left join em três linhas: percorrer a tabela da esquerda e buscar a chave na da direita, aceitando None quando não há par.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['groupby', 'Divide em grupos e resume cada um'],
        ['merge', 'Junta tabelas pela chave'],
        ['left', 'Mantém todas as linhas da esquerda'],
        ['inner', 'Mantém só as linhas com par'],
      ],
      'Vocabulário de agrupar e juntar.',
    ),
    completar(
      'Complete: média de "min" por setor.',
      'df.___("setor")["min"].mean()',
      [{ aceitas: ['groupby'], feedback: 'O método é groupby.' }],
      'Agrupar por coluna.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre um merge do tipo inner e do tipo left no pandas.',
    modelo:
      'O inner devolve só as linhas cuja chave existe nas duas tabelas. O left mantém todas as linhas da tabela da esquerda e preenche com ausentes (NaN) os dados da direita quando não há par. O left evita perder registros sem aviso.',
    rubrica: [
      'Disse que inner mantém só quem tem par',
      'Disse que left mantém toda a esquerda',
      'Citou os ausentes (NaN) nas linhas sem par',
    ],
  },
  resumo: [
    'groupby: separar, calcular, combinar.',
    'merge: juntar pela chave.',
    'left mantém toda a esquerda.',
    'Confira o número de linhas depois.',
  ],
  cards: [
    ['groupby equivale a que no SQL?', 'GROUP BY.'],
    ['merge equivale a que no SQL?', 'JOIN.'],
    ['Linha sem par no left?', 'Recebe NaN.'],
    ['Como validar um merge?', 'Comparar o número de linhas antes e depois.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: GROUP BY e JOIN.',
      'Bancos de Dados: chaves e relacionamentos.',
      'Análise de Dados: agregação.',
    ],
    profissional:
      'Relatórios que cruzam vendas, clientes e produtos dependem de groupby e merge bem validados.',
  },
});
