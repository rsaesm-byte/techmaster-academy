import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m01.a03',
  resumo:
    'Controlar a apresentação do resultado: ORDER BY (crescente, decrescente, várias colunas), LIMIT e OFFSET, paginação, ranking dos maiores e menores, empates e ordenação de NULL.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ordem não é garantida (a menos que você peça)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tabela relacional é um **conjunto** de linhas, não uma lista ordenada. Se você não pedir ordem, o banco devolve as linhas **na ordem que for mais conveniente**, e ela pode mudar de uma execução para outra. Por isso, sempre que a ordem importa (rankings, listas, relatórios, paginação), use `ORDER BY`. E para limitar a quantidade, `LIMIT`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '`ORDER BY` + `LIMIT` respondem perguntas de ranking: "os 5 produtos mais caros", "os 10 clientes mais recentes", "o pedido de maior valor".',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'ORDER BY', texto: 'Define a ordem do resultado.' },
                { termo: 'ASC / DESC', texto: 'Crescente (padrão) ou decrescente.' },
                { termo: 'LIMIT n', texto: 'Devolve no máximo n linhas.' },
                { termo: 'OFFSET k', texto: 'Pula as k primeiras linhas (paginação).' },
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
          titulo: 'ORDER BY',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT nome, preco FROM produtos ORDER BY preco;                -- crescente (ASC é o padrão)\nSELECT nome, preco FROM produtos ORDER BY preco DESC;           -- decrescente\nSELECT nome, categoria, preco\nFROM produtos\nORDER BY categoria ASC, preco DESC;   -- por categoria; dentro dela, do mais caro ao mais barato\nSELECT nome, preco * estoque AS valor_em_estoque\nFROM produtos\nORDER BY valor_em_estoque DESC;      -- pode usar o apelido (ORDER BY roda depois do SELECT)',
              legenda: 'Com várias colunas, a segunda só **desempata** a primeira.',
            },
          ],
        },
        {
          titulo: 'LIMIT e OFFSET',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- os 5 mais caros\nSELECT nome, preco FROM produtos ORDER BY preco DESC LIMIT 5;\n\n-- página 3, com 10 por página (pula 20)\nSELECT nome, preco FROM produtos ORDER BY id LIMIT 10 OFFSET 20;',
              legenda:
                'Sem `ORDER BY`, `LIMIT` devolve linhas **quaisquer**. Sempre combine os dois.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Banco', 'Sintaxe para limitar'],
              linhas: [
                ['SQLite, PostgreSQL, MySQL', 'LIMIT n OFFSET k'],
                ['SQL Server', 'SELECT TOP n ... ou OFFSET k ROWS FETCH NEXT n ROWS ONLY'],
                ['Oracle 12c+, padrão SQL', 'FETCH FIRST n ROWS ONLY'],
              ],
            },
          ],
        },
        {
          titulo: 'NULL na ordenação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Banco', 'NULL aparece...'],
              linhas: [
                [
                  'PostgreSQL',
                  'por último em ASC (NULLS LAST padrão); controle com NULLS FIRST/LAST',
                ],
                ['SQLite, MySQL, SQL Server', 'primeiro em ASC'],
                ['Solução portátil', 'ORDER BY (coluna IS NULL), coluna'],
              ],
              legenda: 'Não dependa do padrão: declare o que você quer.',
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
          titulo: 'Paginação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- página p (começando em 1), tamanho t\nSELECT id, nome\nFROM clientes\nORDER BY id\nLIMIT :t OFFSET (:p - 1) * :t;',
              legenda:
                'Parâmetros (`:t`, `:p`) em vez de texto concatenado: é assim que se evita **SQL injection**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`OFFSET` grande é **lento**: o banco precisa ler e descartar todas as linhas puladas. Para listas enormes, use **paginação por cursor** (`WHERE id > :ultimo_id ORDER BY id LIMIT 20`).',
            },
          ],
        },
        {
          titulo: 'Rankings e desempate',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT nome, nota\nFROM alunos\nORDER BY nota DESC, nome ASC     -- nome desempata notas iguais, sempre na mesma ordem\nLIMIT 3;',
              legenda:
                'Sem critério de desempate, a ordem entre empatados pode variar entre execuções, e a paginação pode repetir ou pular linhas.',
            },
          ],
        },
        {
          titulo: 'Perguntas de negócio e a consulta',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Consulta'],
              linhas: [
                ['Os 3 produtos mais baratos', 'ORDER BY preco ASC LIMIT 3'],
                ['O cliente mais recente', 'ORDER BY criado_em DESC LIMIT 1'],
                ['Os 10 maiores pedidos do mês', 'WHERE mês... ORDER BY total DESC LIMIT 10'],
                [
                  'Lista alfabética sem acentos atrapalhando',
                  'ORDER BY nome COLLATE ... (depende do banco)',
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
                '**`LIMIT` sem `ORDER BY`.** O resultado é imprevisível: "os 5 primeiros" são quaisquer 5.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Paginar sem desempate.** Com valores repetidos na coluna de ordem, linhas podem aparecer em duas páginas ou em nenhuma. Inclua uma coluna única (como `id`) no fim do `ORDER BY`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordenar texto numérico.** `"10"` vem antes de `"9"` se a coluna for texto. Guarde números como número.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `DESC`** em "mais recentes" ou "maiores": o padrão é crescente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ordenar tabelas gigantes** sem índice na coluna de ordem é caro (o banco ordena tudo). Para rankings frequentes, crie um índice na coluna ou mantenha uma tabela resumo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um bom relatório começa com uma pergunta clara. Antes de escrever a consulta, formule em uma frase o que se quer saber ("os cinco produtos que mais faturaram em dezembro") e identifique **qual coluna ordena**, **em que direção** e **quantas linhas** interessam. Em equipes, essa frase vira o comentário no topo da consulta e o título do relatório. Quando a regra de ordenação é complexa (por exemplo, "VIPs primeiro, depois por data"), escreva-a com `CASE` no `ORDER BY` e documente o motivo: quem herdar a consulta saberá por que a ordem é essa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a ordem muda sem ORDER BY',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O banco lê as linhas pelo caminho mais barato naquele momento: pode ser a ordem física em disco, a ordem de um índice, ou o resultado de uma leitura paralela feita por vários processadores. Depois de um `UPDATE`, `DELETE` ou uma manutenção interna, a ordem física muda. Código que "funciona porque sempre veio ordenado" quebra de forma intermitente e difícil de reproduzir. A regra é simples: **se a ordem importa, escreva `ORDER BY`**, com critério de desempate.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '`ORDER BY` sempre que a ordem importar; `id` no fim para desempate.',
                'Parâmetros em consultas montadas por código (nunca concatenar texto).',
                'Para listas muito longas, pagine por cursor.',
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
                ['ORDER BY', 'define a ordem; ASC padrão, DESC inverte'],
                ['Várias colunas', 'a seguinte desempata a anterior'],
                ['LIMIT', 'quantas linhas; sempre com ORDER BY'],
                ['OFFSET', 'pula linhas; lento para valores grandes'],
                ['Cursor', 'WHERE id > último, mais eficiente'],
                ['NULL', 'posição varia por banco; declare'],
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
                ['O que o banco garante sem ORDER BY?', 'nenhuma ordem'],
                ['Como pegar os 3 mais caros?', 'ORDER BY preco DESC LIMIT 3'],
                [
                  'Por que incluir id no ORDER BY da paginação?',
                  'para desempatar e manter a ordem estável',
                ],
                ['Por que OFFSET grande é lento?', 'precisa ler e descartar as linhas puladas'],
                ['Como evitar SQL injection ao paginar?', 'usar parâmetros'],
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
                'Próxima aula: **agregações e GROUP BY**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
