import { associar, completar, mc, montar, programaJs } from '../fundamentos/montar';

export const an04 = montar({
  id: 'aspnet-legado.m01.a04',
  titulo: 'Acesso a dados legado: ADO.NET e consultas parametrizadas',
  objetivo:
    'Ler código ADO.NET (SqlConnection, SqlCommand, SqlDataReader), usar parâmetros contra SQL injection e comparar com o Entity Framework.',
  pre: ['aspnet-legado.m01.a03', 'sql-server.m01.a01'],
  min: 45,
  diag: mc(
    'Por que usar parâmetros (@nome) em vez de concatenar texto no SQL?',
    'Para evitar SQL injection',
    [
      ['Para a consulta ficar mais curta', 'Não é sobre tamanho.'],
      ['Porque o banco exige letras maiúsculas', 'Não há essa exigência.'],
    ],
    'Parâmetros protegem.',
    0,
  ),
  simples: {
    titulo: 'Falando com o banco sem ORM',
    texto:
      'Antes do Entity Framework, o acesso a dados em .NET era feito com **ADO.NET**. Você abre uma **SqlConnection**, cria um **SqlCommand** com o SQL, informa os **parâmetros** e lê o resultado com um **SqlDataReader** (ou preenche um `DataTable`).\n\nO bloco `using` fecha a conexão sozinho, mesmo com erro. E nunca monte SQL concatenando texto digitado pelo usuário: use parâmetros (`@cpf`) para impedir **SQL injection**.',
    essencial: 'ADO.NET: connection, command, parâmetros e reader. Sempre com using e parâmetros.',
    guiado:
      'Para ler dados:\n1. Abra a conexão em um using.\n2. Crie o comando com SQL e parâmetros.\n3. Execute com ExecuteReader.\n4. Leia linha a linha e feche tudo.',
    tecnico:
      '`ExecuteScalar` devolve um valor (COUNT, id gerado); `ExecuteNonQuery` executa INSERT/UPDATE/DELETE e devolve as linhas afetadas. O parâmetro tem tipo e tamanho, e o banco trata o valor como dado, nunca como código. Em lotes, use transação (`SqlTransaction`). O Entity Framework gera esse código para você, mas conhecer o ADO.NET ajuda a depurar, otimizar e manter sistemas antigos. O Dapper é um meio-termo leve.',
  },
  analogia: {
    titulo: 'Pedido com campos separados',
    texto:
      'Em vez de ditar o pedido inteiro ao atendente, você preenche um formulário com campos: o que é dado vai em um campo e nunca é lido como instrução.',
    limites:
      'Num formulário de papel alguém pode escrever uma ordem; no banco o parâmetro nunca é executado.',
  },
  demo: {
    titulo: 'Por que concatenar é perigoso',
    instrucoes: 'Execute: a entrada maliciosa muda o sentido do SQL.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const entrada = "x\' OR \'1\'=\'1";\nconsole.log("SELECT * FROM Usuario WHERE Nome = \'" + entrada + "\'");',
    },
  },
  tecnica: {
    titulo: 'Sempre using e sempre parâmetros',
    texto:
      'Conexões vazadas esgotam o pool, e SQL concatenado abre a porta à injeção. As duas regras evitam a maior parte dos problemas de dados legados.',
  },
  diagrama: {
    titulo: 'Consulta segura',
    nos: [
      { forma: 'inicio', texto: 'Abrir SqlConnection em using' },
      { forma: 'passo', texto: 'Criar SqlCommand com @parâmetros' },
      { forma: 'passo', texto: 'ExecuteReader' },
      { forma: 'fim', texto: 'Ler as linhas e fechar' },
    ],
    descricao: 'Cada etapa tem um objeto.',
  },
  exemplo: {
    titulo: 'Consulta com parâmetro',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'using (var con = new SqlConnection(conexao))\nusing (var cmd = new SqlCommand("SELECT Nome FROM Cliente WHERE Id = @id", con))\n{\n    cmd.Parameters.AddWithValue("@id", id);\n    con.Open();\n    using (var r = cmd.ExecuteReader())\n        while (r.Read()) Console.WriteLine(r.GetString(0));\n}',
    },
    comentarios: [
      { linha: 1, texto: 'using fecha a conexão sozinho.' },
      { linha: 2, texto: 'O SQL usa @id, nunca texto concatenado.' },
      { linha: 4, texto: 'O valor entra como parâmetro.' },
      { linha: 6, texto: 'Reader lê uma linha por vez.' },
    ],
  },
  extra: {
    contexto:
      'Sistemas legados têm milhares de consultas ADO.NET. Achar as concatenadas é uma das correções de segurança mais valiosas.',
    fundamentos:
      '**SqlConnection:** a conexão.\n\n**SqlCommand:** o SQL e os parâmetros.\n\n**SqlDataReader:** leitura linha a linha.\n\n**Parâmetro:** valor tratado como dado.',
    casos:
      '**Caso 1: login.** WHERE com parâmetros.\n\n**Caso 2: relatório.** ExecuteReader em lote.\n\n**Caso 3: contagem.** ExecuteScalar.',
  },
  guiado: [
    mc(
      'Qual método executa um INSERT?',
      'ExecuteNonQuery',
      [
        ['ExecuteReader', 'Reader é para ler linhas.'],
        ['ExecuteScalar', 'Scalar devolve um único valor.'],
      ],
      'NonQuery altera dados.',
      0,
    ),
    mc(
      'O que o bloco using garante?',
      'Que a conexão será fechada, mesmo com erro',
      [
        ['Que a consulta será mais rápida', 'Não muda a velocidade.'],
        ['Que o SQL é seguro', 'Segurança vem dos parâmetros.'],
      ],
      'using libera recursos.',
      0,
    ),
  ],
  indep: [
    mc(
      'Qual é o problema de WHERE Nome = \'" + nome + "\'" ?',
      'Permite SQL injection',
      [
        ['Só funciona com números', 'Funciona com texto, e esse é o risco.'],
        ['Usa letras minúsculas', 'Não é isso.'],
      ],
      'Concatenação é perigosa.',
      0,
    ),
    mc(
      'O que o Dapper é?',
      'Uma biblioteca leve que mapeia resultados para objetos',
      [
        ['Um banco de dados', 'É uma biblioteca.'],
        ['Um servidor web', 'Não é servidor.'],
      ],
      'Meio-termo entre ADO.NET e EF.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva parametrizar(sql, valores): troque cada @nome do SQL por "?" e devolva { sql, parametros }, em que parametros é a lista dos valores na ordem em que os @nomes aparecem no texto (um valor por ocorrência, mesmo se o nome repetir). Os nomes existem em valores.',
    'function parametrizar(sql, valores) {\n  // seu código aqui\n}\n',
    'function parametrizar(sql, valores) {\n  const parametros = [];\n  const novo = sql.replace(/@(\\w+)/g, (_, nome) => {\n    parametros.push(valores[nome]);\n    return "?";\n  });\n  return { sql: novo, parametros };\n}\n',
    'parametrizar',
    [
      {
        argumentos: ['SELECT * FROM Cliente WHERE Id = @id', { id: 5 }],
        esperado: { sql: 'SELECT * FROM Cliente WHERE Id = ?', parametros: [5] },
      },
      {
        argumentos: ['SELECT * FROM T WHERE A = @a AND B = @b', { a: 'x', b: 2 }],
        esperado: { sql: 'SELECT * FROM T WHERE A = ? AND B = ?', parametros: ['x', 2] },
      },
      {
        argumentos: ['WHERE A = @a OR B = @a', { a: 1 }],
        esperado: { sql: 'WHERE A = ? OR B = ?', parametros: [1, 1] },
      },
      { argumentos: ['SELECT 1', {}], esperado: { sql: 'SELECT 1', parametros: [] } },
      {
        argumentos: ['WHERE Nome = @nome', { nome: "x' OR '1'='1" }],
        esperado: { sql: 'WHERE Nome = ?', parametros: ["x' OR '1'='1"] },
      },
    ],
    [
      'Use replace com a expressão /@(\\w+)/g e uma função.',
      'Dentro da função, guarde valores[nome] na lista e devolva "?".',
      'Devolva { sql, parametros }.',
    ],
    'É o que o banco faz: o texto do SQL fica separado dos valores.',
  ),
  rec: [
    associar(
      'Associe o objeto à função.',
      [
        ['SqlConnection', 'Abre a conexão com o banco'],
        ['SqlCommand', 'Guarda o SQL e os parâmetros'],
        ['SqlDataReader', 'Lê o resultado linha a linha'],
        ['ExecuteNonQuery', 'Executa INSERT, UPDATE ou DELETE'],
      ],
      'Objetos do ADO.NET.',
    ),
    completar(
      'Complete: adicionar um parâmetro.',
      'cmd.Parameters.___("@id", id);',
      [{ aceitas: ['AddWithValue', 'Add'] }],
      'Parameters.AddWithValue informa o valor.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que parâmetros evitam SQL injection.',
    modelo:
      'Com parâmetros o texto do SQL e os valores seguem separados: o banco compila o comando e trata o valor sempre como dado, nunca como código. Na concatenação, o texto digitado vira parte do SQL e pode alterar o seu sentido.',
    rubrica: [
      'Disse que SQL e valores ficam separados',
      'Disse que o valor é tratado como dado',
      'Contrastou com a concatenação',
    ],
  },
  resumo: [
    'ADO.NET: connection, command, reader.',
    'Sempre using.',
    'Sempre parâmetros.',
    'EF gera esse código; conhecer o ADO.NET ajuda a depurar.',
  ],
  cards: [
    ['O que é ADO.NET?', 'Acesso a dados do .NET sem ORM.'],
    ['ExecuteNonQuery?', 'Executa comandos que alteram dados.'],
    ['Por que parâmetros?', 'Evitam SQL injection.'],
    ['Por que using?', 'Fecha a conexão sozinho.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL Server: o banco por trás.',
      'Cibersegurança: injeção de SQL.',
      'C#: Entity Framework.',
    ],
    profissional: 'Corrigir SQL concatenado é uma melhoria de segurança de alto impacto.',
  },
});
