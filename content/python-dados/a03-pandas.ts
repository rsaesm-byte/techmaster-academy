import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const pd03 = montar({
  id: 'python-dados.m01.a03',
  titulo: 'pandas: Series, DataFrame e filtros',
  objetivo:
    'Reconhecer a Series e o DataFrame do pandas, ler colunas e filtrar linhas por condição, reproduzindo a lógica em Python puro.',
  pre: ['python-dados.m01.a02', 'python.m04.a04'],
  min: 35,
  diag: mc(
    'No pandas, o que é um DataFrame?',
    'Uma tabela com linhas e colunas rotuladas',
    [
      ['Um único número', 'Um número é um escalar.'],
      ['Um arquivo de imagem', 'Imagens são outro assunto.'],
    ],
    'Pense em uma planilha em Python.',
  ),
  simples: {
    titulo: 'Uma planilha dentro do Python',
    texto:
      'A **Series** é uma coluna com rótulos (índice). O **DataFrame** é um conjunto de Series que compartilham o mesmo índice: uma tabela. Você lê uma coluna com `df["idade"]` e filtra linhas com uma condição: `df[df["idade"] >= 18]`.\n\nPor baixo, a condição gera uma máscara de verdadeiro/falso (como no NumPy) que escolhe as linhas.',
    essencial: 'Series = coluna; DataFrame = tabela; filtro = condição que escolhe linhas.',
    guiado:
      'Para filtrar:\n1. Escolha a coluna.\n2. Escreva a condição (>= 18, == "SP").\n3. Use a máscara para selecionar linhas.\n4. Confira quantas linhas sobraram.',
    tecnico:
      'O DataFrame é um dicionário de Series alinhadas pelo índice. df[cond] aplica uma máscara booleana; combine condições com & (e), | (ou) e ~ (não), sempre entre parênteses. df.loc[linhas, colunas] seleciona por rótulo e df.iloc por posição. Encadear indexações pode gerar cópias ambíguas (SettingWithCopyWarning); prefira loc para atribuir.',
  },
  analogia: {
    titulo: 'Peneira',
    texto:
      'O filtro é uma peneira: a condição define o tamanho do furo e só as linhas que passam ficam na tabela resultante.',
    limites: 'A tabela original continua inteira; o filtro cria uma nova visão.',
  },
  demo: {
    titulo: 'Filtrar linhas',
    instrucoes: 'Execute e mude a idade mínima.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const df = [\n  { nome: "Ana", idade: 30 },\n  { nome: "Rui", idade: 16 },\n  { nome: "Eva", idade: 22 },\n];\nconst adultos = df.filter((l) => l.idade >= 18);\nconsole.log(adultos.length, adultos.map((l) => l.nome));',
    },
  },
  tecnica: {
    titulo: 'Conferir o filtro',
    texto:
      'Depois de filtrar, mostre o número de linhas antes e depois (`len(df)`). Um filtro que remove tudo, ou nada, quase sempre indica erro na condição.',
  },
  diagrama: {
    titulo: 'Filtro por condição',
    nos: [
      { forma: 'inicio', texto: 'DataFrame completo' },
      { forma: 'passo', texto: 'Condição sobre uma coluna' },
      { forma: 'passo', texto: 'Máscara verdadeiro/falso por linha' },
      { forma: 'fim', texto: 'Apenas as linhas verdadeiras' },
    ],
    descricao: 'A máscara decide quais linhas ficam.',
  },
  exemplo: {
    titulo: 'Filtro em Python puro',
    codigo: {
      linguagem: 'python',
      fonte:
        'df = [{"n": "Ana", "i": 30}, {"n": "Rui", "i": 16}]\nadultos = [l for l in df if l["i"] >= 18]\nprint(len(adultos))\n# pandas: df[df["i"] >= 18]',
    },
    comentarios: [
      { linha: 2, texto: 'A condição escolhe as linhas que passam.' },
      { linha: 3, texto: 'Imprime 1.' },
    ],
  },
  extra: {
    contexto:
      'O pandas é a ferramenta padrão para analisar tabelas em Python: lê CSV, Excel e bancos, filtra, agrupa e prepara dados para gráficos e modelos.',
    fundamentos:
      '**Series:** coluna com índice.\n\n**DataFrame:** tabela de Series.\n\n**Índice:** rótulos das linhas.\n\n**loc / iloc:** seleção por rótulo / por posição.\n\n**Máscara:** condição que vira verdadeiro/falso por linha.',
    casos:
      '**Caso 1: & sem parênteses.** Precedência errada gera erro.\n\n**Caso 2: and em vez de &.** and não funciona com máscaras.\n\n**Caso 3: filtro vazio.** Conferir len() antes de seguir.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'df = [{"v": 5}, {"v": 12}, {"v": 9}]\nprint(len([l for l in df if l["v"] > 8]))',
      ['2'],
      '12 e 9 passam.',
      [{ resposta: '3', feedback: 'O 5 não passa.' }],
      [],
      'python',
    ),
    mc(
      'Qual operador combina duas condições "e" em máscaras do pandas?',
      '&',
      [
        ['and', 'and não funciona elemento a elemento.'],
        ['+', '+ soma valores.'],
      ],
      'Use & com parênteses.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'df = [{"c": "SP"}, {"c": "RJ"}, {"c": "SP"}]\nprint(len([l for l in df if l["c"] == "SP"]))',
      ['2'],
      'Dois registros são SP.',
      [{ resposta: '1', feedback: 'Há dois com SP.' }],
      [],
      'python',
    ),
    mc(
      'O que o df.iloc[0] seleciona?',
      'A primeira linha, por posição',
      [
        ['A linha de índice 0 por rótulo', 'Esse é o papel do loc.'],
        ['A primeira coluna', 'iloc[0] seleciona uma linha.'],
      ],
      'iloc é por posição.',
    ),
  ],
  desafio: programaPy(
    'Escreva filtrar_minimo(linhas, coluna, minimo): recebe uma lista de dicionários e devolve uma nova lista só com as linhas em que linha[coluna] seja maior ou igual a minimo, mantendo a ordem original.',
    'def filtrar_minimo(linhas, coluna, minimo):\n    # seu código aqui\n    pass\n',
    'def filtrar_minimo(linhas, coluna, minimo):\n    return [l for l in linhas if l[coluna] >= minimo]\n',
    'filtrar_minimo',
    [
      {
        argumentos: [[{ i: 30 }, { i: 16 }, { i: 18 }], 'i', 18],
        esperado: [{ i: 30 }, { i: 18 }],
      },
      { argumentos: [[], 'i', 1], esperado: [] },
      { argumentos: [[{ v: 1 }, { v: 2 }], 'v', 5], esperado: [] },
      {
        argumentos: [
          [
            { n: 'a', p: 10 },
            { n: 'b', p: 3 },
          ],
          'p',
          3,
        ],
        esperado: [
          { n: 'a', p: 10 },
          { n: 'b', p: 3 },
        ],
      },
    ],
    [
      'Percorra as linhas e teste linha[coluna] >= minimo.',
      'Uma compreensão de lista com if resolve em uma linha.',
      'O que fica é a linha inteira, não só o valor.',
    ],
    'É o que df[df[coluna] >= minimo] faz: a condição vira filtro e as linhas passam inteiras.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Series', 'Coluna com índice'],
        ['DataFrame', 'Tabela de Series com o mesmo índice'],
        ['loc', 'Seleção por rótulo'],
        ['iloc', 'Seleção por posição'],
      ],
      'Vocabulário do pandas.',
    ),
    completar(
      'Complete o filtro: linhas com idade >= 18.',
      'adultos = df[df["idade"] ___ 18]',
      [{ aceitas: ['>='], feedback: 'O operador é >=.' }],
      'Maior ou igual.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique como funciona um filtro df[df["idade"] >= 18] no pandas.',
    modelo:
      'A condição df["idade"] >= 18 gera uma máscara de verdadeiro e falso, um valor por linha. Ao usá-la dentro de df[...], o pandas mantém só as linhas verdadeiras, criando uma nova tabela e deixando a original intacta.',
    rubrica: [
      'Citou a máscara de verdadeiro/falso',
      'Explicou que só as linhas verdadeiras ficam',
      'Notou que a tabela original não muda',
    ],
  },
  resumo: [
    'Series é coluna; DataFrame é tabela.',
    'Condição gera máscara.',
    'Combine com &, | e ~ entre parênteses.',
    'Confira len() depois de filtrar.',
  ],
  cards: [
    ['O que é DataFrame?', 'Tabela de Series com o mesmo índice.'],
    ['loc ou iloc por posição?', 'iloc.'],
    ['Como combinar condições?', '&, | e ~ com parênteses.'],
    ['Como conferir um filtro?', 'Comparar len() antes e depois.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: WHERE equivale ao filtro por condição.',
      'Análise de Dados: limpeza e recortes.',
      'Python: compreensões de lista.',
    ],
    profissional:
      'Recortar o período, a região ou o cliente certos é o primeiro passo de qualquer análise.',
  },
});
