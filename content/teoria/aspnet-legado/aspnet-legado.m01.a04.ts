import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'aspnet-legado.m01.a04',
  resumo:
    'ADO.NET: SqlConnection, SqlCommand, SqlDataReader, parâmetros contra SQL injection, ExecuteScalar e ExecuteNonQuery, DataTable e DataSet, transações, pool de conexões, stored procedures e comparação com Entity Framework e Dapper.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Falando com o banco sem ORM',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ADO.NET** é a base de acesso a dados do .NET Framework: antes do Entity Framework, e ainda hoje por baixo dele, as aplicações abrem uma **conexão**, enviam **comandos SQL** e leem **resultados**. Sistemas legados têm milhares de consultas ADO.NET dentro de páginas e classes de acesso, e reconhecer seus padrões (e seus riscos) é essencial.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como fazer um **pedido por formulário** em vez de ditar ao atendente: o SQL é o formulário, os **parâmetros** são campos separados, e o que você escreve em um campo nunca é lido como instrução.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public Cliente Buscar(int id)\n{\n    string conexao = ConfigurationManager.ConnectionStrings["Banco"].ConnectionString;\n\n    using (var con = new SqlConnection(conexao))\n    using (var cmd = new SqlCommand("SELECT Id, Nome, Email FROM Cliente WHERE Id = @id", con))\n    {\n        cmd.Parameters.Add("@id", SqlDbType.Int).Value = id;\n        con.Open();\n        using (var r = cmd.ExecuteReader())\n        {\n            if (!r.Read()) return null;\n            return new Cliente\n            {\n                Id = r.GetInt32(0),\n                Nome = r.GetString(1),\n                Email = r.IsDBNull(2) ? null : r.GetString(2)\n            };\n        }\n    }\n}',
              legenda:
                'Três objetos, três `using`: conexão, comando e leitor. Todos fecham sozinhos, mesmo com erro.',
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Os objetos principais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Objeto', 'Função'],
              linhas: [
                ['`SqlConnection`', 'a conexão com o SQL Server'],
                ['`SqlCommand`', 'o SQL (ou nome de procedure) e seus parâmetros'],
                ['`SqlParameter`', 'um valor tipado, tratado como **dado**'],
                ['`SqlDataReader`', 'leitura **somente para frente**, linha a linha'],
                ['`SqlDataAdapter` + `DataTable`/`DataSet`', 'dados desconectados em memória'],
                ['`SqlTransaction`', 'agrupa comandos em uma transação'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Quando usar', 'Retorno'],
              linhas: [
                ['`ExecuteReader`', '`SELECT` com várias linhas', '`SqlDataReader`'],
                ['`ExecuteScalar`', 'um único valor (`COUNT`, `SCOPE_IDENTITY`)', '`object`'],
                ['`ExecuteNonQuery`', '`INSERT`, `UPDATE`, `DELETE`', 'linhas afetadas'],
              ],
            },
          ],
        },
        {
          titulo: 'SQL injection e parâmetros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                "// PERIGOSO: concatenação\nstring sql = \"SELECT * FROM Usuario WHERE Nome = '\" + txtNome.Text + \"'\";\n// entrada:  x' OR '1'='1   -->  SELECT * FROM Usuario WHERE Nome = 'x' OR '1'='1'   (traz todos!)\n\n// SEGURO: parâmetro\nvar cmd = new SqlCommand(\"SELECT * FROM Usuario WHERE Nome = @nome\", con);\ncmd.Parameters.Add(\"@nome\", SqlDbType.NVarChar, 100).Value = txtNome.Text;",
              legenda:
                'Com parâmetro, o banco recebe o texto como **valor**, jamais como parte do comando.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Parâmetros protegem **valores**. Nomes de tabelas e colunas não podem ser parâmetros: se dinâmicos, valide contra uma lista permitida.',
            },
          ],
        },
        {
          titulo: 'Transações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'using (var con = new SqlConnection(conexao))\n{\n    con.Open();\n    using (var tx = con.BeginTransaction())\n    {\n        try\n        {\n            Executar(con, tx, "UPDATE Conta SET Saldo = Saldo - @v WHERE Id = @o", valor, origem);\n            Executar(con, tx, "UPDATE Conta SET Saldo = Saldo + @v WHERE Id = @d", valor, destino);\n            tx.Commit();\n        }\n        catch { tx.Rollback(); throw; }\n    }\n}',
              legenda:
                'Ou **tudo** acontece, ou **nada**: essencial para operações como transferências.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Insert com identidade e procedure',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public int Inserir(Cliente c)\n{\n    const string sql = @"INSERT INTO Cliente (Nome, Email) VALUES (@nome, @email);\n                        SELECT CAST(SCOPE_IDENTITY() AS int);";\n    using (var con = new SqlConnection(Conexao))\n    using (var cmd = new SqlCommand(sql, con))\n    {\n        cmd.Parameters.Add("@nome", SqlDbType.NVarChar, 100).Value = c.Nome;\n        cmd.Parameters.Add("@email", SqlDbType.NVarChar, 200).Value = (object)c.Email ?? DBNull.Value;\n        con.Open();\n        return (int)cmd.ExecuteScalar();\n    }\n}\n\n// stored procedure\nusing (var cmd = new SqlCommand("dbo.FecharChamado", con) { CommandType = CommandType.StoredProcedure })\n{\n    cmd.Parameters.Add("@id", SqlDbType.Int).Value = id;\n    cmd.ExecuteNonQuery();\n}',
              legenda:
                'Valores nulos devem ser enviados como `DBNull.Value`, e `SCOPE_IDENTITY()` devolve o id gerado.',
            },
          ],
        },
        {
          titulo: 'Comparando as opções de acesso a dados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'Ponto forte', 'Ponto de atenção'],
              linhas: [
                [
                  'ADO.NET puro',
                  'controle total, desempenho, simples de entender',
                  'muito código repetitivo; mapeamento manual',
                ],
                ['Dapper', 'ADO.NET com mapeamento automático, muito rápido', 'você escreve o SQL'],
                [
                  'Entity Framework 6',
                  'produtividade, LINQ, migrações',
                  'consultas geradas podem ser ineficientes',
                ],
                ['EF Core', 'moderno, multiplataforma', 'exige o .NET moderno'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// o mesmo com Dapper: menos código, mesma segurança por parâmetros\nusing (var con = new SqlConnection(Conexao))\n{\n    var cliente = con.QueryFirstOrDefault<Cliente>(\n        "SELECT Id, Nome, Email FROM Cliente WHERE Id = @id", new { id });\n}',
              legenda: 'Dapper é um passo intermediário popular na modernização de código ADO.NET.',
            },
          ],
        },
        {
          titulo: 'Roteiro para revisar uma classe de dados legada',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Procure concatenações de SQL',
                  texto: 'Busque `"SELECT` com `+` e interpolações `$"`.',
                },
                { titulo: 'Verifique os `using`', texto: 'Conexões não fechadas esgotam o pool.' },
                {
                  titulo: 'Isole o acesso a dados',
                  texto: 'Mova o SQL do code-behind para uma classe de repositório.',
                },
                {
                  titulo: 'Adicione testes de caracterização',
                  texto: 'Registre o comportamento atual antes de mudar.',
                },
                {
                  titulo: 'Troque gradualmente',
                  texto: 'Parâmetros primeiro; depois Dapper/EF onde fizer sentido.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Revisar consultas concatenadas é uma das correções de segurança mais valiosas em um sistema legado, e ajustar uma consulta lenta ou um vazamento de conexões costuma resolver incidentes reais. Mesmo quem usa EF no dia a dia encontra ADO.NET em relatórios, cargas e rotinas de desempenho crítico.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**SQL concatenado com entrada do usuário:** porta aberta para injeção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `using`/`Close`:** conexões vazadas esgotam o **pool** e a aplicação trava com "timeout expired".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`AddWithValue` sem cuidado:** o tipo é inferido e pode causar conversões e planos ruins; prefira `Add` com tipo e tamanho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `DBNull`:** `r.GetString` em coluna nula lança exceção; use `IsDBNull`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SELECT *`** em tabelas largas: traz colunas desnecessárias e quebra se o esquema muda.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Consulta dentro de laço (N+1):** uma ida ao banco por item.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Connection string com senha no código** ou em texto simples.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mensagens de erro do banco** (nomes de tabelas, trechos de SQL) não devem aparecer ao usuário.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de pesquisa travava algumas vezes por dia com "Timeout expired: pool exhausted". A revisão achou uma classe de dados que abria a conexão sem `using`, e, em um caminho de exceção, ela nunca era fechada. Depois de poucas horas, as 100 conexões do pool estavam presas. Colocar `using` em todas as conexões, comandos e leitores resolveu o problema, sem alterar nada de negócio.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pool de conexões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Abrir uma conexão com o banco é caro, então o ADO.NET mantém um **pool** por *connection string*: ao chamar `Close()` (ou sair do `using`), a conexão **não** é encerrada, mas devolvida ao pool para reuso, por padrão com no máximo 100 conexões. Por isso, strings de conexão diferentes (até uma letra diferente) criam pools distintos, e conexões não devolvidas fazem o pool secar. O `SqlDataReader` mantém a conexão ocupada enquanto aberto, e só um leitor por conexão é permitido (a menos que se habilite MARS). Entender o pool explica a maior parte dos problemas de "timeout" em aplicações antigas.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['ADO.NET', 'connection, command, reader'],
                ['Parâmetros', 'valores como dados, contra injection'],
                ['`using`', 'fecha e devolve ao pool'],
                ['`ExecuteReader`/`Scalar`/`NonQuery`', 'leitura / um valor / alteração'],
                ['Transação', 'tudo ou nada'],
                ['Evolução', 'Dapper e EF reduzem o código repetitivo'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'Por que usar parâmetros?',
                  'impedem que a entrada do usuário seja interpretada como SQL',
                ],
                ['Qual método retorna um único valor?', '`ExecuteScalar`'],
                [
                  'O que acontece se não fecharmos conexões?',
                  'o pool se esgota e a aplicação trava com timeout',
                ],
                [
                  'Parâmetros podem ser usados para nomes de tabelas?',
                  'não; valide contra uma lista permitida',
                ],
                [
                  'Como o Dapper se relaciona ao ADO.NET?',
                  'mapeia resultados automaticamente por cima do ADO.NET',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Migrando o legado: estratégia, camadas e .NET moderno**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
