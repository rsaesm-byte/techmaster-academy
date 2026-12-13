import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const pd01 = montar({
  id: 'python-dados.m01.a01',
  titulo: 'Dados em Python: listas, dicionários e a ideia de tabela',
  objetivo:
    'Representar uma tabela com listas de dicionários, percorrer colunas e calcular resumos simples em Python puro, preparando o terreno para NumPy e pandas.',
  pre: ['python.m01.a05', 'analise-dados.m01.a01'],
  min: 35,
  diag: mc(
    'Qual estrutura Python representa melhor uma tabela com várias linhas e colunas nomeadas?',
    'Uma lista de dicionários, um por linha',
    [
      ['Uma única string com tudo junto', 'Uma string não separa linhas e colunas.'],
      ['Um único número', 'Um número guarda um só valor.'],
    ],
    'Cada dicionário é uma linha; as chaves são os nomes das colunas.',
  ),
  simples: {
    titulo: 'A tabela é uma lista de linhas',
    texto:
      'Antes de usar bibliotecas, vale entender o que elas escondem. Uma **tabela** é uma lista de **linhas**; cada linha é um dicionário cujas chaves são os nomes das **colunas**. Para olhar uma coluna, percorremos todas as linhas e pegamos a mesma chave.\n\nCom isso já dá para somar, contar e tirar a média. O NumPy e o pandas fazem o mesmo, só que mais rápido e com menos código.',
    essencial: 'Tabela = lista de dicionários. Coluna = mesma chave em todas as linhas.',
    guiado:
      'Para resumir uma coluna:\n1. Percorra as linhas.\n2. Pegue o valor da chave desejada.\n3. Ignore os ausentes (None).\n4. Acumule e calcule o resumo.',
    tecnico:
      'Uma lista de dicionários é um armazenamento por linhas (row-oriented). O NumPy e o pandas guardam por colunas, em blocos contíguos de memória, o que acelera operações sobre uma coluna inteira. Valores ausentes aparecem como None em Python puro e como NaN em pandas; ignorá-los exige um teste explícito.',
  },
  analogia: {
    titulo: 'Ficha de cadastro',
    texto:
      'Cada linha é uma ficha de cadastro preenchida; cada coluna é um campo que aparece em todas as fichas. Calcular a média de idade é olhar o campo "idade" de todas as fichas.',
    limites:
      'Uma ficha pode ter campos em branco (None), e a conta precisa decidir o que fazer com eles.',
  },
  demo: {
    titulo: 'Média de uma coluna',
    instrucoes: 'Execute e troque um valor para None para ver o efeito.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tabela = [\n  { nome: "Ana", idade: 30 },\n  { nome: "Rui", idade: null },\n  { nome: "Eva", idade: 20 },\n];\nconst valores = tabela.map((l) => l.idade).filter((v) => v !== null);\nconst media = valores.reduce((a, b) => a + b, 0) / valores.length;\nconsole.log(media);',
    },
  },
  tecnica: {
    titulo: 'Conferir antes de calcular',
    texto:
      'Olhe sempre o tamanho da tabela e se há valores ausentes **antes** de qualquer média. Uma coluna com muitos None muda o que a média significa.',
  },
  diagrama: {
    titulo: 'Da lista de dicionários ao resumo',
    nos: [
      { forma: 'inicio', texto: 'Lista de dicionários (linhas)' },
      { forma: 'passo', texto: 'Pegar a chave da coluna em cada linha' },
      { forma: 'passo', texto: 'Descartar ausentes (None)' },
      { forma: 'fim', texto: 'Calcular soma, média ou contagem' },
    ],
    descricao: 'A mesma lógica vale em pandas, com menos código.',
  },
  exemplo: {
    titulo: 'Média ignorando ausentes',
    codigo: {
      linguagem: 'python',
      fonte:
        'vendas = [{"v": 10}, {"v": None}, {"v": 20}]\nvalores = [l["v"] for l in vendas if l["v"] is not None]\nprint(sum(valores) / len(valores))',
    },
    comentarios: [
      { linha: 2, texto: 'Compreensão com filtro: só entram valores diferentes de None.' },
      { linha: 3, texto: 'Imprime 15.0.' },
    ],
  },
  extra: {
    contexto:
      'Toda biblioteca de dados parte da mesma ideia: linhas, colunas e operações sobre colunas. Entender isso em Python puro evita tratar o pandas como mágica.',
    fundamentos:
      '**Linha:** um registro.\n\n**Coluna:** um atributo presente em todos os registros.\n\n**None:** valor ausente em Python.\n\n**Compreensão de lista:** forma curta de criar uma lista filtrando e transformando.',
    casos:
      '**Caso 1: divisão por zero.** Média de uma lista vazia.\n\n**Caso 2: None na soma.** Somar None causa erro.\n\n**Caso 3: chave com erro de digitação.** "idade" e "Idade" são colunas diferentes.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      't = [{"x": 4}, {"x": 6}]\nprint(sum(l["x"] for l in t))',
      ['10'],
      '4 + 6 = 10.',
      [{ resposta: '46', feedback: 'sum soma números; não junta textos.' }],
      [],
      'python',
    ),
    mc(
      'O que representa cada dicionário em uma lista de dicionários?',
      'Uma linha da tabela',
      [
        ['Uma coluna inteira', 'A coluna é a mesma chave em todos os dicionários.'],
        ['O nome da tabela', 'O nome fica fora da lista.'],
      ],
      'Cada dicionário é um registro.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      't = [{"a": 1}, {"a": None}, {"a": 3}]\nv = [l["a"] for l in t if l["a"] is not None]\nprint(len(v))',
      ['2'],
      'Só 1 e 3 sobram.',
      [{ resposta: '3', feedback: 'O None foi filtrado.' }],
      [],
      'python',
    ),
    mc(
      'Qual é o risco de somar uma coluna com None sem tratar?',
      'Erro de tipo ao somar',
      [
        ['Nenhum, None vale zero', 'Em Python None não vale zero.'],
        ['A soma fica sempre 0', 'Na verdade ocorre um erro.'],
      ],
      'None não pode ser somado a números.',
    ),
  ],
  desafio: programaPy(
    'Escreva media_coluna(tabela, coluna): recebe uma lista de dicionários e devolve a média dos valores de tabela[i][coluna], ignorando os que forem None e arredondando para 2 casas com round(x, 2). Se não houver nenhum valor, devolva None.',
    'def media_coluna(tabela, coluna):\n    # seu código aqui\n    pass\n',
    'def media_coluna(tabela, coluna):\n    valores = [l[coluna] for l in tabela if l[coluna] is not None]\n    if len(valores) == 0:\n        return None\n    return round(sum(valores) / len(valores), 2)\n',
    'media_coluna',
    [
      { argumentos: [[{ v: 10 }, { v: null }, { v: 20 }], 'v'], esperado: 15 },
      { argumentos: [[], 'v'], esperado: null },
      { argumentos: [[{ n: 1 }, { n: 2 }, { n: 2 }], 'n'], esperado: 1.67 },
      { argumentos: [[{ a: null }], 'a'], esperado: null },
    ],
    [
      'Monte uma lista só com os valores que não são None.',
      'Cuide do caso sem valores antes de dividir.',
      'round(x, 2) arredonda para duas casas.',
    ],
    'Filtrar ausentes, proteger a divisão por zero e arredondar é exatamente o que df[coluna].mean() faz por você.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Linha', 'Um registro da tabela'],
        ['Coluna', 'Mesmo atributo em todos os registros'],
        ['None', 'Valor ausente em Python'],
        ['Compreensão', 'Cria uma lista filtrando e transformando'],
      ],
      'Vocabulário de tabelas em Python.',
    ),
    completar(
      'Complete: para ignorar ausentes, teste se o valor ___ None.',
      'if v ___ None:',
      [{ aceitas: ['is not'], feedback: 'O teste correto é "is not None".' }],
      'Compare None com is / is not.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que é importante tratar valores ausentes antes de calcular a média de uma coluna.',
    modelo:
      'Valores ausentes (None) não podem ser somados e, se forem tratados como zero, distorcem a média. É preciso decidir se ignora, preenche ou remove, e informar quantos eram, para que o resultado seja confiável.',
    rubrica: [
      'Citou erro ou distorção causada pelos ausentes',
      'Mencionou decidir ignorar, preencher ou remover',
      'Relacionou ao resultado confiável',
    ],
  },
  resumo: [
    'Tabela é uma lista de dicionários.',
    'Coluna é a mesma chave em todas as linhas.',
    'Trate None antes de somar.',
    'NumPy e pandas automatizam essas contas.',
  ],
  cards: [
    ['Como representar uma tabela em Python puro?', 'Lista de dicionários.'],
    ['O que é None?', 'Valor ausente.'],
    ['Como filtrar ausentes?', 'if v is not None numa compreensão.'],
    ['Por que ver o tamanho antes da média?', 'Evita dividir por zero e conclusões frágeis.'],
  ],
  conexoes: {
    disciplinas: [
      'Python: listas, dicionários e compreensões.',
      'Análise de Dados: valores ausentes e estatística descritiva.',
      'Bancos de Dados: linhas e colunas.',
    ],
    profissional:
      'Qualquer relatório começa por ler linhas, escolher colunas e tratar o que está faltando.',
  },
});
