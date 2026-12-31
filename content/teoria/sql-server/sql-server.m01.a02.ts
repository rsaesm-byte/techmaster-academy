import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql-server.m01.a02',
  resumo:
    'Consultas em T-SQL: SELECT, TOP, ORDER BY, OFFSET/FETCH, tratamento de NULL (ISNULL, COALESCE), CASE, funções de data (GETDATE, DATEADD, DATEDIFF, FORMAT, CONVERT), JOINs e agregações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que muda do SQL padrão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A estrutura de uma consulta é a mesma de qualquer SQL: `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. O T-SQL traz **recursos próprios** que você usa o tempo todo: `TOP` para limitar linhas, `ISNULL` para tratar nulos, `CASE` para condições dentro da consulta e uma família de funções de data (`GETDATE`, `DATEADD`, `DATEDIFF`). Dominar essas peças permite responder à maioria das perguntas do dia a dia.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma consulta é uma **receita em ordem fixa**: de onde vêm os dados (`FROM`), quais linhas ficam (`WHERE`), como agrupar (`GROUP BY`), quais grupos ficam (`HAVING`), o que mostrar (`SELECT`) e em que ordem (`ORDER BY`). O banco **executa nessa ordem**, não na ordem em que você escreve.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ordem de execução', 'Cláusula'],
              linhas: [
                ['1', '`FROM` / `JOIN`'],
                ['2', '`WHERE`'],
                ['3', '`GROUP BY`'],
                ['4', '`HAVING`'],
                ['5', '`SELECT`'],
                ['6', '`ORDER BY`'],
                ['7', '`TOP` / `OFFSET`'],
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
          titulo: 'Limitando linhas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- As 10 mais recentes\nSELECT TOP (10) Id, Titulo, CriadoEm\nFROM ti.Chamado\nORDER BY CriadoEm DESC;\n\n-- Paginação (página 3, 20 por página)\nSELECT Id, Titulo\nFROM ti.Chamado\nORDER BY Id\nOFFSET 40 ROWS FETCH NEXT 20 ROWS ONLY;',
              legenda:
                '`TOP` sem `ORDER BY` devolve linhas "quaisquer". `OFFSET/FETCH` exige `ORDER BY`.',
            },
          ],
        },
        {
          titulo: 'Tratando NULL e condições',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Uso', 'Exemplo'],
              linhas: [
                ['`IS NULL`', 'testar nulo', '`WHERE Custo IS NULL`'],
                ['`ISNULL(x, y)`', 'troca nulo (só 2 argumentos, T-SQL)', '`ISNULL(Custo, 0)`'],
                [
                  '`COALESCE(a, b, c)`',
                  'primeiro não nulo (padrão SQL)',
                  "`COALESCE(Celular, Fixo, 'sem telefone')`",
                ],
                [
                  '`NULLIF(a, b)`',
                  'devolve nulo se forem iguais',
                  'evita divisão por zero: `x / NULLIF(y, 0)`',
                ],
                ['`CASE`', 'condição dentro do `SELECT`', 'abaixo'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT Id,\n       Titulo,\n       CASE Prioridade\n            WHEN 1 THEN 'Crítica'\n            WHEN 2 THEN 'Alta'\n            ELSE 'Normal'\n       END AS Nivel,\n       ISNULL(Custo, 0) AS Custo\nFROM ti.Chamado;",
              legenda:
                '`CASE` devolve um valor por linha; pode aparecer também em `ORDER BY` e `WHERE`.',
            },
          ],
        },
        {
          titulo: 'Funções de data',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'O que faz', 'Exemplo'],
              linhas: [
                ['`GETDATE()` / `SYSDATETIME()`', 'data e hora atuais', '`SELECT GETDATE();`'],
                [
                  '`DATEADD(parte, n, data)`',
                  'soma ou subtrai tempo',
                  '`DATEADD(DAY, -7, GETDATE())`',
                ],
                [
                  '`DATEDIFF(parte, ini, fim)`',
                  'diferença entre datas',
                  '`DATEDIFF(HOUR, CriadoEm, GETDATE())`',
                ],
                [
                  '`CONVERT(tipo, valor, estilo)`',
                  'converte e formata',
                  '`CONVERT(VARCHAR(10), GETDATE(), 103)` = dd/mm/aaaa',
                ],
                [
                  "`FORMAT(data, 'dd/MM/yyyy')`",
                  'formata, mas é lento',
                  'use só para exibir poucas linhas',
                ],
                ['`EOMONTH(data)`', 'último dia do mês', '`EOMONTH(GETDATE())`'],
              ],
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
          titulo: 'Relatório típico: chamados por setor no mês',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT s.Nome                        AS Setor,\n       COUNT(*)                      AS Total,\n       SUM(CASE WHEN c.Aberto = 1 THEN 1 ELSE 0 END) AS Abertos,\n       AVG(DATEDIFF(HOUR, c.CriadoEm, ISNULL(c.FechadoEm, GETDATE()))) AS HorasMedias\nFROM ti.Chamado AS c\nJOIN ti.Setor   AS s ON s.Id = c.SetorId\nWHERE c.CriadoEm >= DATEADD(MONTH, -1, CAST(GETDATE() AS DATE))\nGROUP BY s.Nome\nHAVING COUNT(*) >= 5\nORDER BY Total DESC;',
              legenda:
                'Combina junção, filtro por data, agregações, `CASE` e `HAVING` (filtra grupos, não linhas).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                "Para filtrar por dia, use intervalo **aberto à direita**: `CriadoEm >= '2026-12-01' AND CriadoEm < '2026-12-02'`. Funciona com índices e com horas no meio.",
            },
          ],
        },
        {
          titulo: 'Tipos de JOIN',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['JOIN', 'Devolve'],
              linhas: [
                ['`INNER JOIN`', 'só linhas com par nos dois lados'],
                ['`LEFT JOIN`', 'todas da esquerda; nulos onde não há par'],
                ['`RIGHT JOIN`', 'todas da direita'],
                ['`FULL JOIN`', 'todas dos dois lados'],
                ['`CROSS JOIN`', 'todas as combinações'],
              ],
              legenda:
                'Para achar o que **não tem par** (ex.: setores sem chamados), use `LEFT JOIN ... WHERE direita.Id IS NULL`.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Boa parte dos pedidos a quem trabalha com dados é variação das mesmas perguntas: "quantos por período", "quem não fez X", "o mais recente de cada Y". Mantenha uma pasta de consultas **comentadas** e reutilizáveis, com o objetivo e a data no cabeçalho. Em ambientes de produção, comece sempre pela versão `SELECT COUNT(*)` ou `TOP (10)` para ter ideia do tamanho antes de trazer tudo.',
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
                '**`WHERE` com função na coluna** (`WHERE YEAR(CriadoEm) = 2026`): impede o uso de índice. Use intervalos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`= NULL`** nunca é verdadeiro; use `IS NULL`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`ORDER BY` ausente com `TOP`**: resultado imprevisível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                "**`DATEDIFF` conta \"viradas\"**, não tempo decorrido: `DATEDIFF(DAY, '23:59', '00:01 do dia seguinte')` dá 1.",
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Dividir por zero** sem `NULLIF`.' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                "**Formato de data de texto** depende da configuração de idioma: prefira o formato `'AAAAMMDD'` ou ISO `'2026-12-31'` em literais.",
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                "Pedem \"a lista dos chamados do dia 31/12\". Escrever `WHERE CONVERT(VARCHAR, CriadoEm, 103) = '31/12/2026'` funciona, mas lê a tabela toda e depende de formato. A forma correta usa o intervalo `CriadoEm >= '20261231' AND CriadoEm < '20270101'`, rápida e imune a formato. Esse tipo de cuidado é o que diferencia uma consulta que roda em milissegundos de uma que trava o relatório do mês.",
            },
          ],
        },
        {
          titulo: 'Por dentro: como o banco processa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O texto da consulta passa por análise, depois o **otimizador** escolhe um **plano de execução** (quais índices usar, em que ordem juntar). Esse plano é guardado em cache para reaproveitar. É por isso que consultas parametrizadas e procedimentos armazenados são mais eficientes do que montar texto novo a cada vez, e também mais seguros contra injeção de SQL.',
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
                ['TOP', 'limita linhas; use com ORDER BY'],
                ['OFFSET/FETCH', 'paginação'],
                ['ISNULL / COALESCE', 'trocar nulos'],
                ['CASE', 'condição na consulta'],
                ['DATEADD / DATEDIFF', 'somar e medir datas'],
                ['Datas no WHERE', 'intervalo, sem função na coluna'],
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
                ['Por que usar ORDER BY com TOP?', 'para o resultado ser previsível'],
                ['Diferença entre WHERE e HAVING?', 'WHERE filtra linhas; HAVING filtra grupos'],
                ['Como achar registros sem par?', 'LEFT JOIN com IS NULL no lado direito'],
                ['Qual função soma dias a uma data?', 'DATEADD'],
                ['Por que evitar função na coluna do WHERE?', 'impede o uso do índice'],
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
                'Próxima aula: **Transações e isolamento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
