import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m02.a04',
  resumo:
    'Álgebra relacional: seleção, projeção, união, interseção, diferença, produto cartesiano, junção, renomeação e divisão, com a tradução de cada operação para SQL.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A matemática por trás do SQL',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **álgebra relacional** é um conjunto de operações que recebem **relações** (tabelas) e devolvem **novas relações**. É o fundamento teórico do SQL: quando o banco recebe sua consulta, ele a converte em uma **árvore de operações algébricas** e escolhe a ordem mais eficiente. Entender a álgebra ajuda a **pensar em conjuntos** e a escrever consultas mais claras.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine **peneiras e tesouras** para planilhas: uma peneira que **seleciona linhas**, uma tesoura que **recorta colunas**, uma cola que **junta duas planilhas** por uma coluna em comum. Cada operação devolve outra planilha, que pode passar pela próxima ferramenta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Símbolo', 'SQL equivalente'],
              linhas: [
                ['Seleção', 'σ (sigma)', '`WHERE`'],
                ['Projeção', 'π (pi)', 'lista de colunas do `SELECT`'],
                ['União', '∪', '`UNION`'],
                ['Interseção', '∩', '`INTERSECT`'],
                ['Diferença', '−', '`EXCEPT` (ou `MINUS`)'],
                ['Produto cartesiano', '×', '`CROSS JOIN`'],
                ['Junção', '⋈', '`JOIN ... ON`'],
                ['Renomeação', 'ρ (rô)', '`AS` (apelidos)'],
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
          titulo: 'Operações unárias',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'O que faz', 'Exemplo'],
              linhas: [
                [
                  'Seleção σ',
                  'escolhe **linhas** que satisfazem uma condição',
                  "σ cidade = 'Sorocaba' (cliente)",
                ],
                [
                  'Projeção π',
                  'escolhe **colunas** e remove duplicatas',
                  'π nome, cidade (cliente)',
                ],
              ],
              legenda: "Podem ser combinadas: π nome (σ cidade = 'Sorocaba' (cliente)).",
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- π nome ( σ cidade = 'Sorocaba' (cliente) )\nSELECT DISTINCT nome\nFROM cliente\nWHERE cidade = 'Sorocaba';",
              legenda:
                'A projeção da álgebra remove duplicatas; no SQL é preciso pedir com `DISTINCT`.',
            },
          ],
        },
        {
          titulo: 'Operações de conjunto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Resultado', 'Condição'],
              linhas: [
                ['A ∪ B', 'linhas de A ou de B', 'mesmo esquema (compatíveis)'],
                ['A ∩ B', 'linhas em ambas', 'compatíveis'],
                ['A − B', 'linhas de A que não estão em B', 'compatíveis'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Clientes que compraram em 2025 mas não em 2026\nSELECT cliente_id FROM pedido WHERE ano = 2025\nEXCEPT\nSELECT cliente_id FROM pedido WHERE ano = 2026;',
              legenda: '`EXCEPT` é a diferença; no Oracle chama-se `MINUS`.',
            },
          ],
        },
        {
          titulo: 'Junções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **produto cartesiano** combina cada linha de A com cada linha de B (n × m linhas), geralmente indesejado sozinho. A **junção** é um produto seguido de uma seleção: só ficam as combinações que satisfazem a condição, normalmente igualdade entre a FK e a PK. A **junção natural** une automaticamente pelas colunas de mesmo nome.',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- cliente ⋈ pedido  (condição: cliente.id = pedido.cliente_id)\nSELECT c.nome, p.id, p.total\nFROM cliente c\nJOIN pedido  p ON p.cliente_id = c.id;',
              legenda: '`JOIN` = `CROSS JOIN` + `WHERE`, só que mais claro e eficiente.',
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
          titulo: 'Da pergunta à álgebra e ao SQL',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva a pergunta em português',
                  texto: '"Nomes dos clientes de Sorocaba que fizeram pedidos acima de R$ 500."',
                },
                {
                  titulo: 'Identifique as tabelas',
                  texto: 'cliente e pedido, ligadas por `cliente_id`.',
                },
                {
                  titulo: 'Monte a álgebra',
                  texto: "π nome (σ cidade='Sorocaba' ∧ total>500 (cliente ⋈ pedido)).",
                },
                {
                  titulo: 'Traduza para SQL',
                  texto: '`SELECT DISTINCT c.nome FROM cliente c JOIN pedido p ON ... WHERE ...`',
                },
                {
                  titulo: 'Confira o resultado',
                  texto: 'Teste com poucos dados e compare com o esperado.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'A divisão (pergunta do "todos")',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **divisão** responde a perguntas como "quais alunos cursaram **todas** as disciplinas obrigatórias?". O SQL não tem operador direto; usa-se dupla negação (`NOT EXISTS` de uma disciplina obrigatória para a qual **não existe** matrícula) ou contagem comparando o total.',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT a.ra\nFROM aluno a\nWHERE NOT EXISTS (\n  SELECT 1 FROM disciplina d\n  WHERE d.obrigatoria = 1\n    AND NOT EXISTS (\n      SELECT 1 FROM matricula m\n      WHERE m.ra = a.ra AND m.disciplina_id = d.id));',
              legenda: 'Leitura: não existe disciplina obrigatória que o aluno não tenha cursado.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando uma consulta devolve linhas demais, quase sempre falta uma condição de junção, criando um produto cartesiano acidental: 1.000 clientes e 5.000 pedidos viram 5 milhões de linhas. Pensar em álgebra ajuda a diagnosticar: "quais relações estou juntando, e qual é a condição que as conecta?". Do mesmo modo, quando um relatório deveria trazer clientes **sem** pedidos, a ideia de diferença (ou de `LEFT JOIN` com `IS NULL`) vem naturalmente.',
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
                '**Esquecer a condição do JOIN**: gera produto cartesiano e milhões de linhas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir seleção e projeção**: uma escolhe linhas, a outra colunas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `UNION` com esquemas diferentes** ou em ordem de colunas trocada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que `UNION` remove duplicatas**; use `UNION ALL` quando quiser manter (e for mais rápido).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`NOT IN` com NULL:** se a subconsulta tiver NULL, o resultado pode ser vazio de forma inesperada; prefira `NOT EXISTS`.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Consultas difíceis ficam mais simples quando você as decompõe em operações da álgebra: primeiro filtrar, depois juntar, depois projetar e, por fim, agrupar ou ordenar. Esse hábito também ajuda na depuração: se o resultado final está errado, execute cada etapa separadamente e veja onde as linhas "sumiram" ou "multiplicaram". Uma contagem de linhas após cada junção costuma revelar a causa, seja uma condição faltando, uma chave que não é única ou um `INNER JOIN` que deveria ter sido `LEFT JOIN`. É o equivalente a testar um circuito ponto a ponto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o otimizador reescreve a álgebra',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O banco transforma a consulta em uma árvore algébrica e aplica **regras de equivalência**. Por exemplo, empurrar a seleção para baixo (filtrar antes de juntar), pois filtrar 1.000 linhas e depois juntar é muito mais barato que juntar milhões e depois filtrar. A mesma consulta pode ter dezenas de planos equivalentes, e o otimizador usa estatísticas para estimar o custo de cada um. Por isso duas formas diferentes de escrever a mesma consulta costumam ter o mesmo desempenho: ele as reduz à mesma álgebra.',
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
                ['σ', 'seleção: filtra linhas'],
                ['π', 'projeção: escolhe colunas'],
                ['∪ ∩ −', 'conjuntos, esquemas compatíveis'],
                ['×', 'produto cartesiano'],
                ['⋈', 'junção = produto + seleção'],
                ['Divisão', 'perguntas do tipo "todos"'],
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
                ['O que faz a seleção?', 'escolhe linhas por uma condição'],
                ['E a projeção?', 'escolhe colunas'],
                ['Qual o SQL da diferença?', '`EXCEPT` (ou `MINUS`)'],
                [
                  'O que é produto cartesiano?',
                  'todas as combinações entre as linhas de duas tabelas',
                ],
                [
                  'Por que o otimizador filtra antes de juntar?',
                  'reduz o volume de dados da junção',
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
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **NoSQL**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
