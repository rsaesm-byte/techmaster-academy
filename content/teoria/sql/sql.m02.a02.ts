import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m02.a02',
  resumo:
    'HAVING para filtrar grupos depois da agregação, diferença entre WHERE e HAVING, consultas "mais de N", duplicatas, grupos com condição e ordem de execução com agrupamento.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Filtrar grupos, não linhas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `WHERE` filtra **linhas** antes do agrupamento. Mas e se a pergunta for sobre o **resultado** da agregação: "quais clientes fizeram **mais de 5 pedidos**?", "quais categorias faturam **mais de 10 mil**?". A condição depende de `COUNT` ou `SUM`, que só existem **depois** de agrupar. É para isso que existe o `HAVING`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '`WHERE` é a peneira **antes** de montar os montes; `HAVING` é a peneira **depois**, que descarta montes inteiros com base em um resumo deles (quantidade, soma, média).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'WHERE', texto: 'Filtra linhas, antes do GROUP BY.' },
                { termo: 'HAVING', texto: 'Filtra grupos, depois da agregação.' },
                { termo: 'Agregação em HAVING', texto: 'Permitida: `HAVING COUNT(*) > 5`.' },
                { termo: 'Agregação em WHERE', texto: 'Proibida.' },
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
          titulo: 'Sintaxe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT cliente_id,\n       COUNT(*)   AS pedidos,\n       SUM(total) AS gasto\nFROM pedidos\nWHERE data >= '2026-01-01'          -- 1) filtra linhas\nGROUP BY cliente_id                  -- 2) agrupa\nHAVING COUNT(*) >= 5                 -- 3) filtra grupos\nORDER BY gasto DESC;                 -- 4) ordena",
              legenda:
                'Ordem de escrita: `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`. É a mesma ordem lógica em que o banco executa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'WHERE', 'HAVING'],
              linhas: [
                ['Atua sobre', 'linhas individuais', 'grupos já formados'],
                ['Roda', 'antes do GROUP BY', 'depois do GROUP BY'],
                ['Pode usar agregação?', 'não', 'sim'],
                ['Desempenho', 'reduz o que será agrupado (melhor)', 'só depois de agrupar'],
              ],
            },
          ],
        },
        {
          titulo: 'Exemplos típicos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- categorias com faturamento alto\nSELECT categoria, SUM(preco * qtd) AS fat\nFROM vendas\nGROUP BY categoria\nHAVING SUM(preco * qtd) > 10000;\n\n-- e-mails duplicados (detecção de duplicatas)\nSELECT email, COUNT(*) AS vezes\nFROM clientes\nGROUP BY email\nHAVING COUNT(*) > 1;\n\n-- turmas em que ninguém tirou menos de 5\nSELECT turma, MIN(nota) AS pior\nFROM notas\nGROUP BY turma\nHAVING MIN(nota) >= 5;',
              legenda:
                'Detectar duplicatas com `GROUP BY ... HAVING COUNT(*) > 1` é uma das consultas mais úteis do dia a dia.',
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
          titulo: 'Regra de decisão: WHERE ou HAVING?',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'A condição usa COUNT, SUM, AVG, MIN ou MAX?', texto: 'Sim: `HAVING`.' },
                {
                  titulo: 'É sobre uma coluna da linha original?',
                  texto: 'Sim: `WHERE`, e de preferência o mais cedo possível.',
                },
                {
                  titulo: 'Dá para filtrar antes?',
                  texto:
                    'Se a condição é sobre colunas comuns, **sempre** no WHERE: o banco agrupa menos linhas.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                "`HAVING cidade = 'Sorocaba'` funciona em alguns bancos quando `cidade` está no GROUP BY, mas é um **mau hábito**: o filtro correto é `WHERE cidade = ...`, que reduz o trabalho de agrupar.",
            },
          ],
        },
        {
          titulo: 'Uma análise completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT c.cidade,\n       COUNT(DISTINCT c.id) AS clientes,\n       COUNT(p.id)          AS pedidos,\n       ROUND(AVG(p.total), 2) AS ticket_medio\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id\nWHERE p.data >= '2026-01-01'\nGROUP BY c.cidade\nHAVING COUNT(p.id) >= 20\nORDER BY ticket_medio DESC\nLIMIT 10;",
              legenda:
                'Lê-se: "No ano de 2026, para cada cidade com pelo menos 20 pedidos, mostre clientes, pedidos e ticket médio, as 10 maiores por ticket."',
            },
          ],
        },
        {
          titulo: 'Condição composta no HAVING',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT vendedor_id, COUNT(*) AS vendas, SUM(total) AS valor\nFROM pedidos\nGROUP BY vendedor_id\nHAVING COUNT(*) >= 10 AND SUM(total) > 5000;',
              legenda: 'Pode combinar várias agregações com `AND` e `OR`, como em um `WHERE`.',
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
                '**Agregação no `WHERE`.** `WHERE COUNT(*) > 5` gera erro de "uso inválido de função de agregação". Mude para `HAVING`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apelido no HAVING.** Em alguns bancos (SQL Server, Oracle) o apelido do SELECT **não** pode ser usado no HAVING; repita a expressão. (MySQL, PostgreSQL e SQLite costumam aceitar.)',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**HAVING sem GROUP BY.** Funciona como filtro sobre o grupo único, mas confunde. Se não há agrupamento, provavelmente você quer `WHERE`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que o HAVING não vê colunas soltas.** Só colunas do GROUP BY e agregações.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Filtro pesado no lugar errado.** Colocar no HAVING uma condição que poderia estar no WHERE faz o banco agrupar **tudo** para depois descartar. Em tabelas grandes, isso custa caro.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um uso muito comum do `HAVING` está na **qualidade de dados**. Antes de importar ou migrar informações, equipes rodam consultas que procuram problemas: e-mails duplicados, CPFs repetidos, clientes sem nenhum contato, pedidos sem itens. Em vez de olhar linha por linha, uma única consulta com `GROUP BY` e `HAVING` lista só o que precisa de atenção. Guarde essas consultas como um **checklist de verificação**: rodá-las após cada carga detecta rapidamente quando algo deu errado na origem, e o resultado vazio é a prova de que os dados estão saudáveis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o plano de consulta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Bons otimizadores empurram filtros para o mais perto possível dos dados (*predicate pushdown*), mas não conseguem mover uma condição de `HAVING` para `WHERE` quando ela depende de uma agregação. Quando a condição é sobre colunas comuns, escrevê-la no `WHERE` faz o banco reduzir as linhas **antes** de ordenar ou criar a tabela hash do agrupamento, o que muitas vezes é a diferença entre segundos e minutos. O comando `EXPLAIN` mostra em que ponto cada filtro é aplicado.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Filtros de linha no WHERE; filtros de agregação no HAVING.',
                'Teste a consulta sem o HAVING primeiro para ver os valores dos grupos.',
                'Nomeie as agregações com apelidos claros.',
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
                ['WHERE', 'linhas, antes do agrupamento'],
                ['HAVING', 'grupos, depois; aceita agregações'],
                ['Duplicatas', 'GROUP BY col HAVING COUNT(*) > 1'],
                ['Ordem', 'WHERE, GROUP BY, HAVING, ORDER BY'],
                ['Desempenho', 'filtre no WHERE sempre que possível'],
                ['Apelido', 'nem todo banco aceita no HAVING'],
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
                ['Como achar e-mails repetidos?', 'GROUP BY email HAVING COUNT(*) > 1'],
                ['Posso usar COUNT no WHERE?', 'não, só no HAVING'],
                ['Por que filtrar no WHERE é mais rápido?', 'agrupa menos linhas'],
                ['O HAVING roda antes ou depois do GROUP BY?', 'depois'],
                ['Clientes com 5 pedidos ou mais: WHERE ou HAVING?', 'HAVING COUNT(*) >= 5'],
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
                'Próxima aula: **LEFT JOIN: incluindo quem não tem par**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
