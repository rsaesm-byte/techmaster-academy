import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m01.a01',
  resumo:
    'O que é um banco de dados relacional, como tabelas, linhas, colunas e chaves organizam os dados, e como o SELECT lê informações: escolher colunas, apelidos, expressões e a ordem lógica de uma consulta.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Perguntar aos dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quase todo sistema guarda seus dados em um **banco de dados relacional**: clientes, pedidos, produtos, notas fiscais. O **SQL** (*Structured Query Language*) é a linguagem usada para **perguntar** e **alterar** esses dados. É uma das habilidades mais valiosas e duradouras da área de tecnologia: criada nos anos 1970, continua sendo a base de análise de dados, back-end e engenharia de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um banco relacional é como um conjunto de **planilhas ligadas entre si**. Cada planilha é uma **tabela**; cada linha, um registro; cada coluna, um campo com tipo definido. E o SQL é a forma de dizer **o que você quer ver**, sem precisar dizer **como** o computador deve buscar.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Tabela', texto: 'Conjunto de registros do mesmo tipo (ex.: clientes).' },
                { termo: 'Linha (registro)', texto: 'Um item da tabela (ex.: um cliente).' },
                { termo: 'Coluna (campo)', texto: 'Um atributo com tipo (nome, data, valor).' },
                {
                  termo: 'Chave primária',
                  texto: 'Coluna que identifica cada linha de forma única.',
                },
              ],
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
          titulo: 'Anatomia de uma tabela',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['id (chave primária)', 'nome', 'cidade', 'criado_em'],
              linhas: [
                ['1', 'Ana', 'Sorocaba', '2026-01-10'],
                ['2', 'Bruno', 'Campinas', '2026-02-03'],
                ['3', 'Carla', 'Sorocaba', '2026-02-20'],
              ],
              legenda:
                'Tabela `clientes`: cada coluna tem um tipo (número, texto, data) e cada linha, um `id` único.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Por convenção, nomes de tabelas e colunas ficam em **minúsculas com sublinhado** (`criado_em`), sem acentos nem espaços. Evita aspas e problemas entre sistemas.',
            },
          ],
        },
        {
          titulo: 'O primeiro SELECT',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- todas as colunas de todas as linhas\nSELECT * FROM clientes;\n\n-- só as colunas necessárias\nSELECT nome, cidade FROM clientes;\n\n-- apelidos (alias) e expressões\nSELECT nome AS cliente,\n       cidade,\n       UPPER(nome) AS nome_maiusculo\nFROM clientes;',
              legenda:
                '`SELECT` escolhe as colunas; `FROM` diz de qual tabela. Palavras-chave em maiúsculas são convenção de legibilidade (o SQL não diferencia).',
            },
          ],
        },
        {
          titulo: 'Tipos de dados comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Guarda', 'Exemplo'],
              linhas: [
                ['INTEGER', 'inteiros', '42'],
                ['DECIMAL(10,2) / NUMERIC', 'dinheiro e valores exatos', '1999.90'],
                ['TEXT / VARCHAR(n)', 'texto', 'Ana'],
                ['DATE / TIMESTAMP', 'data / data e hora', '2026-12-30'],
                ['BOOLEAN', 'verdadeiro ou falso', 'TRUE'],
              ],
              legenda: 'Para dinheiro use tipo **exato** (DECIMAL), nunca ponto flutuante (FLOAT).',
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
          titulo: 'Calculando no SELECT',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT nome,\n       preco,\n       preco * 0.9 AS preco_com_desconto,\n       ROUND(preco * 1.1, 2) AS preco_reajustado,\n       nome || ' - ' || categoria AS rotulo     -- concatenação (SQLite/PostgreSQL)\nFROM produtos;",
              legenda:
                'O resultado do `SELECT` é uma **tabela nova (virtual)**. A tabela original **não** é alterada.',
            },
          ],
        },
        {
          titulo: 'Ordem lógica de execução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Você escreve `SELECT ... FROM ...`, mas o banco **executa em outra ordem**: primeiro o `FROM` (de onde vêm os dados), depois o `WHERE` (filtra linhas), o `GROUP BY` (agrupa), o `HAVING` (filtra grupos), o `SELECT` (escolhe e calcula colunas), o `ORDER BY` (ordena) e, por fim, o `LIMIT`. Isso explica um erro clássico: um apelido criado no `SELECT` ainda **não existe** no `WHERE`, que roda antes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ordem de execução', 'Cláusula', 'Função'],
              linhas: [
                ['1', 'FROM / JOIN', 'de onde vêm os dados'],
                ['2', 'WHERE', 'filtra linhas'],
                ['3', 'GROUP BY', 'agrupa'],
                ['4', 'HAVING', 'filtra grupos'],
                ['5', 'SELECT', 'escolhe colunas e calcula'],
                ['6', 'ORDER BY', 'ordena'],
                ['7', 'LIMIT', 'corta a quantidade'],
              ],
            },
          ],
        },
        {
          titulo: 'Praticando com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Explore a estrutura',
                  texto: 'Veja as colunas e os tipos da tabela antes de consultar.',
                },
                {
                  titulo: 'Comece pequeno',
                  texto: 'Use `LIMIT 10` para olhar uma amostra antes de rodar consultas pesadas.',
                },
                {
                  titulo: 'Peça só o que precisa',
                  texto: 'Liste colunas em vez de `SELECT *` em código real.',
                },
                {
                  titulo: 'Confira o resultado',
                  texto: 'Compare o número de linhas com o esperado.',
                },
              ],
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
              texto:
                '**`SELECT *` em produção.** Traz colunas desnecessárias, gasta rede e memória e quebra o código quando alguém adiciona uma coluna. Liste as colunas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                "**Aspas erradas.** Em SQL, **texto usa aspas simples** (`'Ana'`). Aspas duplas servem para nomes de colunas e tabelas.",
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `FROM`** ou escrever o nome da tabela errado: a mensagem "no such table" ou "relation does not exist" aponta isso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar que SELECT mude dados.** Ele só lê. Para alterar, existem `INSERT`, `UPDATE` e `DELETE`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Consultas pesadas em bancos reais.** Um `SELECT` sem filtro em uma tabela de milhões de linhas pode travar um sistema em uso. Em produção, consulte réplicas, use `LIMIT` e filtros, e peça revisão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que significa "declarativo"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'SQL é **declarativo**: você descreve o **resultado desejado**, e o **otimizador** do banco decide o melhor plano de execução (qual índice usar, em que ordem ler as tabelas). É diferente de uma linguagem como Python, em que você escreve o passo a passo. A vantagem: o mesmo SQL continua rápido quando o volume cresce e o banco ganha índices. A desvantagem: para entender o desempenho, é preciso olhar o **plano de execução** (`EXPLAIN`).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva uma cláusula por linha e use recuo: SQL legível é SQL revisável.',
                'Dê apelidos claros a colunas calculadas.',
                'Nomeie colunas explicitamente; evite `SELECT *`.',
              ],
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
                ['Tabela', 'linhas (registros) e colunas (campos com tipo)'],
                ['Chave primária', 'identifica cada linha de forma única'],
                ['SELECT … FROM …', 'escolhe colunas de uma tabela'],
                ['AS', 'cria apelido'],
                ['Texto', 'aspas simples'],
                ['Execução', 'FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT'],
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
                ['O SELECT altera a tabela?', 'não, só lê'],
                ['Aspas de texto em SQL?', 'simples'],
                ['Para que serve a chave primária?', 'identificar cada linha de modo único'],
                [
                  'Por que evitar SELECT * em produção?',
                  'custo e fragilidade quando colunas mudam',
                ],
                ['Qual cláusula roda primeiro?', 'FROM'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **filtrando com WHERE**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
