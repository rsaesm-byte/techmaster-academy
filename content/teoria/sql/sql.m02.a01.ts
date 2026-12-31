import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m02.a01',
  resumo:
    'DISTINCT para remover repetidos, IN e subconsultas, EXISTS, tratamento prático de NULL com COALESCE e NULLIF, CASE para regras condicionais e apelidos de tabela e de coluna.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ferramentas para consultas do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com `SELECT`, `WHERE`, `GROUP BY` e `JOIN` você já responde muita coisa. Este módulo acrescenta recursos que aparecem em quase toda consulta real: **tirar repetidos**, **testar pertencimento a um conjunto**, **lidar com valores ausentes** e **escrever regras condicionais** dentro da própria consulta.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Todos esses recursos têm em comum uma meta: **a consulta devolver exatamente o que a pessoa de negócio espera**, mesmo quando os dados são imperfeitos (repetidos, incompletos, com categorias inconsistentes).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DISTINCT', texto: 'Remove linhas repetidas do resultado.' },
                { termo: 'IN / EXISTS', texto: 'Testam se há correspondência em um conjunto.' },
                { termo: 'COALESCE', texto: 'Troca NULL por um valor padrão.' },
                { termo: 'CASE', texto: '"Se... então..." dentro do SQL.' },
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
          titulo: 'DISTINCT',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT DISTINCT cidade FROM clientes;                 -- cidades sem repetição\nSELECT DISTINCT cidade, uf FROM clientes;              -- combinações distintas\nSELECT COUNT(DISTINCT cliente_id) FROM pedidos;        -- quantos clientes diferentes compraram',
              legenda:
                '`DISTINCT` vale para a **linha inteira** do resultado, não só para a primeira coluna.',
            },
          ],
        },
        {
          titulo: 'IN, subconsulta e EXISTS',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- clientes que fizeram algum pedido\nSELECT nome FROM clientes\nWHERE id IN (SELECT cliente_id FROM pedidos);\n\n-- equivalente com EXISTS (geralmente mais seguro com NULL)\nSELECT c.nome FROM clientes c\nWHERE EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);\n\n-- clientes que NUNCA pediram\nSELECT c.nome FROM clientes c\nWHERE NOT EXISTS (SELECT 1 FROM pedidos p WHERE p.cliente_id = c.id);',
              legenda:
                '`EXISTS` só pergunta "há pelo menos uma linha?", e para na primeira. O `NOT EXISTS` não sofre do problema de NULL do `NOT IN`.',
            },
          ],
        },
        {
          titulo: 'NULL: COALESCE e NULLIF',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT nome,\n       COALESCE(telefone, celular, 'sem contato') AS contato,   -- primeiro não nulo\n       preco / NULLIF(quantidade, 0) AS preco_unitario            -- evita divisão por zero\nFROM produtos;",
              legenda:
                '`COALESCE` devolve o primeiro valor não nulo. `NULLIF(a, b)` devolve NULL se `a = b`; útil para transformar "0" ou "" em ausência.',
            },
          ],
        },
        {
          titulo: 'CASE',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT nome,\n       preco,\n       CASE\n         WHEN preco < 20  THEN 'barato'\n         WHEN preco < 100 THEN 'médio'\n         ELSE 'caro'\n       END AS faixa\nFROM produtos;\n\n-- contagem condicional\nSELECT COUNT(*) AS total,\n       SUM(CASE WHEN ativo THEN 1 ELSE 0 END) AS ativos\nFROM clientes;",
              legenda:
                'As condições são avaliadas **em ordem** e vale a primeira verdadeira. Sem `ELSE`, o que sobra vira NULL.',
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
          titulo: 'Padronizando dados bagunçados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT TRIM(UPPER(cidade)) AS cidade_limpa,\n       COUNT(*) AS clientes\nFROM clientes\nGROUP BY TRIM(UPPER(cidade))\nORDER BY clientes DESC;',
              legenda:
                'Dados reais têm "sorocaba", "Sorocaba " e "SOROCABA". Padronizar na consulta revela a contagem verdadeira. O ideal, depois, é **corrigir na origem**.',
            },
          ],
        },
        {
          titulo: 'Relatório com categorias',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT CASE\n         WHEN total >= 500 THEN 'A: acima de 500'\n         WHEN total >= 100 THEN 'B: 100 a 499'\n         ELSE 'C: abaixo de 100'\n       END AS faixa,\n       COUNT(*)   AS pedidos,\n       SUM(total) AS faturamento\nFROM pedidos\nGROUP BY 1\nORDER BY 1;",
              legenda:
                '`GROUP BY 1` agrupa pela primeira coluna do `SELECT`; é um atalho aceito em muitos bancos, mas nomes explícitos são mais seguros em código de longa vida.',
            },
          ],
        },
        {
          titulo: 'Apelidos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplo', 'Dica'],
              linhas: [
                ['Coluna', 'SUM(total) AS faturamento', 'sempre em agregações e expressões'],
                ['Tabela', 'FROM pedidos AS p', 'obrigatório em auto-junções; encurta nomes'],
                [
                  'Subconsulta',
                  'FROM (SELECT ...) AS t',
                  'a maioria dos bancos exige apelido em subconsulta no FROM',
                ],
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
                '**DISTINCT para "consertar" duplicatas.** Se um JOIN multiplicou linhas, `DISTINCT` esconde o sintoma, mas o problema (junção errada) continua, e pode apagar duplicatas legítimas. Entenda a causa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`NOT IN` com subconsulta que pode ter NULL**: devolve vazio. Use `NOT EXISTS`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`CASE` sem `ELSE`** deixando NULL inesperado em relatórios.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Divisão por zero.** Use `NULLIF(divisor, 0)`; o resultado vira NULL em vez de erro.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados inconsistentes nas categorias.** Um `CASE` baseado em texto digitado por pessoas ("SP", "sp", "São Paulo") perde linhas. Padronize ou use uma **tabela de domínio** com códigos.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os recursos desta aula aparecem juntos em quase todo relatório de negócio. Imagine um painel de vendas: é preciso contar clientes **distintos** que compraram, classificar cada pedido em uma **faixa** de valor com `CASE`, trocar ausências por zero com `COALESCE` para que as somas fechem, e listar quem **não** comprou com `NOT EXISTS`. Cada peça é pequena; o ganho está em combiná-las com cuidado e **validar com amostras**: escolha dois ou três registros conhecidos e confira, à mão, se o resultado da consulta bate com o esperado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: subconsultas e desempenho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Subconsultas **correlacionadas** (que usam colunas da consulta externa, como o `EXISTS` acima) parecem executar uma vez **por linha**, mas os otimizadores modernos costumam transformá-las em junções eficientes. Mesmo assim, em tabelas grandes, convém comparar planos de execução (`EXPLAIN`) das alternativas (`IN`, `EXISTS`, `JOIN`). O resultado correto vem primeiro; a otimização vem depois, com medição.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira `EXISTS` / `NOT EXISTS` para testes de presença ou ausência.',
                'Trate NULL explicitamente (COALESCE, IS NULL).',
                'Use CASE para regras de categoria, com um `ELSE` explícito.',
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
                ['DISTINCT', 'remove linhas repetidas do resultado'],
                ['IN / EXISTS', 'pertencimento a um conjunto'],
                ['NOT IN + NULL', 'perigo; use NOT EXISTS'],
                ['COALESCE', 'primeiro valor não nulo'],
                ['NULLIF', 'vira NULL se os valores forem iguais'],
                ['CASE', 'regra condicional; primeira verdadeira vence'],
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
                ['Como evitar divisão por zero?', 'dividir por NULLIF(x, 0)'],
                ['Quem nunca pediu: NOT IN ou NOT EXISTS?', 'NOT EXISTS, mais seguro com NULL'],
                ['O que o COALESCE devolve?', 'o primeiro argumento não nulo'],
                ['DISTINCT corrige um JOIN errado?', 'esconde o sintoma, não a causa'],
                ['O que acontece num CASE sem ELSE?', 'o que não casa vira NULL'],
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
                'Próxima aula: **HAVING: filtrando grupos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
