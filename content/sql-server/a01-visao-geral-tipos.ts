import { associar, completar, mc, montar, programaJs } from '../fundamentos/montar';

export const ss01 = montar({
  id: 'sql-server.m01.a01',
  titulo: 'SQL Server e T-SQL: visão geral e tipos de dados',
  objetivo:
    'Entender o que é o SQL Server, o que o T-SQL acrescenta ao SQL padrão e escolher os tipos de dados mais usados.',
  pre: ['sql.m01.a05'],
  min: 40,
  diag: mc(
    'O que é T-SQL?',
    'O dialeto de SQL do SQL Server, com extensões como variáveis e procedimentos',
    [
      ['Um banco de dados da Oracle', 'T-SQL é da Microsoft, para o SQL Server.'],
      ['Uma ferramenta de backup', 'É uma linguagem de consultas e programação.'],
    ],
    'T-SQL = SQL + extensões da Microsoft.',
    0,
  ),
  simples: {
    titulo: 'O mesmo SQL, com mais recursos',
    texto:
      'O **SQL Server** é o banco de dados relacional da Microsoft. Ele fala **T-SQL** (Transact-SQL): o SQL que você já conhece (SELECT, JOIN, GROUP BY) mais extras, como **variáveis**, **IF/WHILE**, **procedures** e **tratamento de erro**.\n\nUma diferença visível: no lugar de `LIMIT 10`, o T-SQL usa `SELECT TOP 10 ...`. Os tipos de dados também têm nomes próprios: `INT`, `BIGINT`, `NVARCHAR(100)`, `BIT`, `DATETIME2`, `DECIMAL(18,2)`, `UNIQUEIDENTIFIER`.',
    essencial:
      'T-SQL é SQL mais variáveis, controle de fluxo e procedures. TOP no lugar de LIMIT. Escolha o tipo certo para cada coluna.',
    guiado:
      'Para criar uma tabela:\n1. Liste as colunas.\n2. Escolha o tipo: número inteiro (INT), texto com acentos (NVARCHAR), sim/não (BIT), data e hora (DATETIME2), dinheiro (DECIMAL).\n3. Defina a chave primária.\n4. Pense em NULL: a coluna aceita vazio?',
    tecnico:
      "O prefixo **N** em `N'texto'` marca texto Unicode (NVARCHAR). `VARCHAR` guarda 1 byte por caractere em muitas collations e não cobre todos os alfabetos. Para dinheiro, use `DECIMAL(p,s)` e evite `FLOAT`, que gera erros de arredondamento. `DATETIME2` é mais preciso que o antigo `DATETIME`. `IDENTITY(1,1)` gera chaves numéricas automáticas.",
  },
  analogia: {
    titulo: 'Caixas de tamanhos diferentes',
    texto:
      'Cada tipo é uma caixa com tamanho e formato: INT guarda números inteiros, NVARCHAR(100) guarda até 100 letras, BIT só aceita 0 ou 1. Escolher a caixa certa economiza espaço e evita erros.',
    limites: 'Uma caixa real não recusa o que não cabe; o banco recusa e dá erro.',
  },
  demo: {
    titulo: 'Pegando só as primeiras linhas',
    instrucoes:
      'Execute. O resultado equivale ao TOP 3 do T-SQL; o simulador usa LIMIT, o equivalente portátil.',
    simulacao: { tipo: 'sql', consulta: 'SELECT nome, cidade FROM clientes ORDER BY nome LIMIT 3' },
  },
  tecnica: {
    titulo: 'Tipo certo desde o início',
    texto:
      'Mudar o tipo de uma coluna em tabela grande é caro. Pense em tamanho, acentos e arredondamento antes de criar a tabela.',
  },
  diagrama: {
    titulo: 'Escolhendo o tipo',
    nos: [
      { forma: 'inicio', texto: 'Qual dado vou guardar?' },
      { forma: 'decisao', texto: 'É número?' },
      { forma: 'passo', texto: 'INT, BIGINT ou DECIMAL' },
      { forma: 'fim', texto: 'Texto: NVARCHAR. Data: DATETIME2. Sim/não: BIT' },
    ],
    descricao: 'Cada dado tem um tipo adequado.',
  },
  exemplo: {
    titulo: 'Criando uma tabela',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'CREATE TABLE Cliente (\n  Id INT IDENTITY(1,1) PRIMARY KEY,\n  Nome NVARCHAR(100) NOT NULL,\n  Ativo BIT NOT NULL DEFAULT 1,\n  CriadoEm DATETIME2 NOT NULL DEFAULT SYSDATETIME()\n);\nSELECT TOP 10 Nome FROM Cliente ORDER BY Nome;',
    },
    comentarios: [
      { linha: 2, texto: 'IDENTITY gera a chave sozinho.' },
      { linha: 3, texto: 'NVARCHAR aceita acentos e outros alfabetos.' },
      { linha: 4, texto: 'BIT guarda sim/não.' },
      { linha: 5, texto: 'DATETIME2 com valor padrão de agora.' },
      { linha: 7, texto: 'TOP limita as linhas devolvidas.' },
    ],
  },
  extra: {
    contexto:
      'Muitas empresas brasileiras rodam sistemas legados e novos em SQL Server, junto com .NET. Saber T-SQL é parte do dia a dia de quem mantém esses sistemas.',
    fundamentos:
      '**SQL Server:** banco relacional da Microsoft.\n\n**T-SQL:** dialeto com variáveis, fluxo e procedures.\n\n**SSMS:** ferramenta gráfica para consultar e administrar.\n\n**Collation:** regra de ordenação e comparação de texto.',
    casos:
      '**Caso 1: cadastro.** Tabela com chave IDENTITY.\n\n**Caso 2: relatório.** SELECT TOP com ORDER BY.\n\n**Caso 3: integração com C#.** Tipos do banco mapeados para tipos do C#.',
  },
  guiado: [
    mc(
      'Qual tipo usar para guardar um valor em reais com centavos?',
      'DECIMAL(18,2)',
      [
        ['FLOAT', 'Float gera erros de arredondamento.'],
        ['BIT', 'BIT só guarda 0 ou 1.'],
      ],
      'Dinheiro: DECIMAL.',
      0,
    ),
    mc(
      'Como pedir só as 5 primeiras linhas no T-SQL?',
      'SELECT TOP 5 ...',
      [
        ['SELECT ... LIMIT 5', 'LIMIT não existe no T-SQL.'],
        ['SELECT FIRST 5 ...', 'FIRST não existe no T-SQL.'],
      ],
      'TOP substitui LIMIT.',
      0,
    ),
  ],
  indep: [
    mc(
      "Para que serve o prefixo N em N'Olá'?",
      'Marcar o texto como Unicode (NVARCHAR)',
      [
        ['Dizer que é número', 'N não indica número.'],
        ['Criptografar o texto', 'N não criptografa.'],
      ],
      'N de National/Unicode.',
      0,
    ),
    mc(
      'O que faz IDENTITY(1,1)?',
      'Gera números automáticos começando em 1 e de 1 em 1',
      [
        ['Cria um índice', 'Índices são outra coisa.'],
        ['Torna a coluna única e opcional', 'Não é isso.'],
      ],
      'Chave automática.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva tipoSql(tipoCsharp): devolva o tipo do SQL Server para o tipo do C#. int -> "INT", long -> "BIGINT", string -> "NVARCHAR", bool -> "BIT", DateTime -> "DATETIME2", decimal -> "DECIMAL(18,2)", Guid -> "UNIQUEIDENTIFIER". Qualquer outro -> "DESCONHECIDO".',
    'function tipoSql(tipoCsharp) {\n  // seu código aqui\n}\n',
    'function tipoSql(tipoCsharp) {\n  const mapa = { int: "INT", long: "BIGINT", string: "NVARCHAR", bool: "BIT", DateTime: "DATETIME2", decimal: "DECIMAL(18,2)", Guid: "UNIQUEIDENTIFIER" };\n  return Object.prototype.hasOwnProperty.call(mapa, tipoCsharp) ? mapa[tipoCsharp] : "DESCONHECIDO";\n}\n',
    'tipoSql',
    [
      { argumentos: ['int'], esperado: 'INT' },
      { argumentos: ['long'], esperado: 'BIGINT' },
      { argumentos: ['string'], esperado: 'NVARCHAR' },
      { argumentos: ['bool'], esperado: 'BIT' },
      { argumentos: ['DateTime'], esperado: 'DATETIME2' },
      { argumentos: ['decimal'], esperado: 'DECIMAL(18,2)' },
      { argumentos: ['Guid'], esperado: 'UNIQUEIDENTIFIER' },
      { argumentos: ['float'], esperado: 'DESCONHECIDO' },
      { argumentos: ['toString'], esperado: 'DESCONHECIDO' },
    ],
    [
      'Monte um objeto que liga cada tipo do C# ao tipo do SQL Server.',
      'Verifique se a chave existe antes de usar o valor.',
      'Cuidado com chaves herdadas do objeto, como "toString": use hasOwnProperty.',
    ],
    'É o mapeamento que o Entity Framework faz ao criar tabelas a partir de classes C#.',
  ),
  rec: [
    associar(
      'Associe o tipo ao uso.',
      [
        ['INT', 'Número inteiro'],
        ['NVARCHAR(100)', 'Texto com acentos'],
        ['BIT', 'Sim ou não'],
        ['DATETIME2', 'Data e hora'],
      ],
      'Tipos comuns do SQL Server.',
    ),
    completar(
      'Complete: pedir as 10 primeiras linhas no T-SQL.',
      'SELECT ___ 10 Nome FROM Cliente;',
      [{ aceitas: ['TOP'] }],
      'No T-SQL é TOP, não LIMIT.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre SQL padrão e T-SQL.',
    modelo:
      'SQL é a linguagem padrão de consulta; T-SQL é o dialeto do SQL Server, que acrescenta variáveis, controle de fluxo (IF, WHILE), procedures e tratamento de erro, além de detalhes próprios como TOP no lugar de LIMIT e tipos como NVARCHAR e DATETIME2.',
    rubrica: [
      'Disse que T-SQL é o dialeto do SQL Server',
      'Citou um recurso extra (variáveis, procedures ou fluxo)',
      'Citou uma diferença de sintaxe como TOP',
    ],
  },
  resumo: [
    'SQL Server é o banco da Microsoft.',
    'T-SQL = SQL + variáveis, fluxo e procedures.',
    'TOP no lugar de LIMIT.',
    'DECIMAL para dinheiro, NVARCHAR para texto, BIT para sim/não.',
  ],
  cards: [
    ['O que é T-SQL?', 'Dialeto de SQL do SQL Server.'],
    ['Como limitar linhas?', 'SELECT TOP n.'],
    ['Tipo para dinheiro?', 'DECIMAL(p,s).'],
    ['O que faz IDENTITY?', 'Gera a chave numérica automaticamente.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: base da linguagem.',
      'C#: Entity Framework gera tabelas do SQL Server.',
      'Bancos de Dados: modelagem e chaves.',
    ],
    profissional: 'SQL Server é o banco de muitos sistemas corporativos em .NET.',
  },
});
