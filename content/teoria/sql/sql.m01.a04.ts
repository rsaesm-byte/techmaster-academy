import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m01.a04',
  resumo:
    'Funções de agregação (COUNT, SUM, AVG, MIN, MAX), GROUP BY para resumir por categoria, COUNT(*) versus COUNT(coluna), agregações com NULL e regras que o SELECT precisa seguir ao agrupar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'De muitas linhas para um número',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Relatórios raramente pedem linha por linha: pedem **totais**, **médias**, **contagens**. As **funções de agregação** reduzem várias linhas a **um valor**. Com o `GROUP BY`, você faz isso **por grupo**: vendas por região, pedidos por mês, alunos por turma. Este é o coração da análise de dados em SQL.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine as linhas separadas em **montes**, um para cada valor da coluna do `GROUP BY`. Cada função de agregação resume **cada monte** em uma só linha do resultado.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'COUNT', texto: 'Quantas linhas.' },
                { termo: 'SUM / AVG', texto: 'Soma e média.' },
                { termo: 'MIN / MAX', texto: 'Menor e maior valor.' },
                { termo: 'GROUP BY', texto: 'Define os grupos a resumir.' },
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
          titulo: 'Agregando a tabela toda',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT COUNT(*)           AS pedidos,\n       SUM(total)          AS faturamento,\n       AVG(total)          AS ticket_medio,\n       MIN(total)          AS menor,\n       MAX(total)          AS maior\nFROM pedidos;',
              legenda:
                'Sem `GROUP BY`, a tabela inteira é **um único grupo**: o resultado tem **uma linha**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'Ignora NULL?', 'Observação'],
              linhas: [
                ['COUNT(*)', 'não (conta linhas)', 'todas as linhas do grupo'],
                ['COUNT(coluna)', 'sim', 'só linhas com valor naquela coluna'],
                ['COUNT(DISTINCT coluna)', 'sim', 'valores diferentes'],
                ['SUM, AVG, MIN, MAX', 'sim', 'NULL não entra na conta; grupo só de NULL dá NULL'],
              ],
            },
          ],
        },
        {
          titulo: 'GROUP BY',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT regiao,\n       COUNT(*)   AS pedidos,\n       SUM(total) AS faturamento\nFROM pedidos\nGROUP BY regiao\nORDER BY faturamento DESC;',
              legenda:
                'Cada região vira **uma linha**. Colunas no `SELECT` ou estão no `GROUP BY`, ou estão **dentro de uma agregação**.',
            },
          ],
        },
        {
          titulo: 'Agrupando por várias colunas e por expressões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT regiao, categoria, COUNT(*) AS qtd\nFROM vendas\nGROUP BY regiao, categoria;\n\n-- por mês (SQLite)\nSELECT strftime('%Y-%m', data) AS mes, SUM(total) AS faturamento\nFROM pedidos\nGROUP BY strftime('%Y-%m', data)\nORDER BY mes;",
              legenda:
                'Cada **combinação** distinta de valores forma um grupo. Funções de data variam entre bancos (`DATE_TRUNC` no PostgreSQL, `FORMAT`/`EOMONTH` no SQL Server).',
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
          titulo: 'Perguntas de negócio',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Consulta (esboço)'],
              linhas: [
                [
                  'Quantos clientes por cidade?',
                  'SELECT cidade, COUNT(*) FROM clientes GROUP BY cidade',
                ],
                ['Faturamento por mês', 'SUM(total) ... GROUP BY mês'],
                ['Ticket médio por vendedor', 'AVG(total) ... GROUP BY vendedor_id'],
                [
                  'Produto mais vendido',
                  'SUM(qtd) ... GROUP BY produto_id ORDER BY 1 DESC LIMIT 1',
                ],
                ['Quantos pedidos tiveram desconto?', 'COUNT(desconto) (ignora NULL)'],
              ],
            },
          ],
        },
        {
          titulo: 'Filtrar antes de agrupar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT cidade, COUNT(*) AS clientes_ativos\nFROM clientes\nWHERE ativo = TRUE            -- filtra LINHAS antes de agrupar\nGROUP BY cidade\nORDER BY clientes_ativos DESC;',
              legenda:
                '`WHERE` age **antes** do agrupamento (linhas). Para filtrar **depois**, sobre o resultado da agregação, existe o `HAVING` (próxima etapa do curso).',
            },
          ],
        },
        {
          titulo: 'Percentual do total',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT regiao,\n       SUM(total) AS faturamento,\n       ROUND(100.0 * SUM(total) / (SELECT SUM(total) FROM pedidos), 1) AS pct\nFROM pedidos\nGROUP BY regiao;',
              legenda:
                'Uma subconsulta calcula o total geral. O `100.0` força divisão **decimal** (em alguns bancos, `100 / 3` seria divisão inteira).',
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
                '**Coluna solta no SELECT.** `SELECT regiao, vendedor, SUM(total) ... GROUP BY regiao` é erro: de qual vendedor, se há vários por região? Inclua no GROUP BY ou agregue.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Agregação no WHERE.** `WHERE SUM(total) > 100` é inválido: agregações só existem depois do agrupamento. Use `HAVING`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `COUNT(*)` e `COUNT(coluna)`.** O segundo ignora NULL e pode devolver menos do que você esperava.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Média de médias.** A média das médias de grupos de tamanhos diferentes **não** é a média geral. Calcule `SUM / COUNT` sobre os dados brutos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Divisão inteira.** Em alguns bancos, `SUM(a) / COUNT(*)` com inteiros trunca. Converta para decimal (`* 1.0` ou `CAST`).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na prática, relatórios de gestão raramente são uma única agregação. Eles combinam vários níveis: total geral, total por região, total por região e mês. Um bom hábito é **construir de baixo para cima**: comece com a consulta mais simples (a contagem total), confira o número com quem conhece o negócio, e só então acrescente o `GROUP BY` e as colunas extras. Assim, cada passo tem um resultado que você consegue validar, e um erro de junção ou de filtro aparece cedo, quando é barato corrigir. Muitos analistas mantêm também uma consulta de **conferência** que soma os grupos e compara com o total sem agrupar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o GROUP BY faz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para agrupar, o banco **organiza** as linhas por chave (ordenando ou usando uma tabela *hash*) e depois percorre cada grupo aplicando as funções. Por isso, agrupar uma tabela enorme é uma operação **cara**, e índices e tabelas de resumo ajudam. Também explica a regra do `SELECT`: depois do agrupamento, existe **uma linha por grupo**, então só faz sentido mostrar o que é **igual dentro do grupo** (colunas do GROUP BY) ou o que foi **resumido** (agregações).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê apelidos claros às agregações (`faturamento`, não `SUM(total)`).',
                'Confira totais: a soma dos grupos deve bater com o total geral.',
                'Atenção a NULL: decida se ele conta como zero (`COALESCE`) ou deve ser ignorado.',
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
                ['COUNT(*)', 'conta linhas; COUNT(col) ignora NULL'],
                ['SUM AVG MIN MAX', 'ignoram NULL'],
                ['GROUP BY', 'um grupo por combinação de valores'],
                ['Regra do SELECT', 'colunas agrupadas ou agregadas'],
                ['WHERE x HAVING', 'linhas antes; grupos depois'],
                ['Média das médias', 'erro comum'],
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
                  'Por que SELECT regiao, vendedor ... GROUP BY regiao falha?',
                  'vendedor não está agrupado nem agregado',
                ],
                ['COUNT(*) e COUNT(coluna) são iguais?', 'não; o segundo ignora NULL'],
                ['Onde filtrar linhas antes de agrupar?', 'WHERE'],
                ['Quantas linhas tem SUM(total) sem GROUP BY?', 'uma'],
                ['Por que 100 / 3 pode dar 33?', 'divisão inteira'],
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
                'Próxima aula: **JOIN: ligando tabelas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
