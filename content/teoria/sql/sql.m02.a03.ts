import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m02.a03',
  resumo:
    'LEFT JOIN, RIGHT e FULL JOIN, como manter linhas sem correspondência, achar "quem não tem" (anti-junção), por que filtros no WHERE anulam o LEFT JOIN e contagem correta com NULL.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'E quem não tem par?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `INNER JOIN` devolve **só** quem tem correspondência dos dois lados. Mas muitas perguntas de negócio são sobre **ausência**: clientes que **nunca compraram**, produtos **sem venda**, alunos **sem matrícula**. Para isso existe o **LEFT JOIN**: ele mantém **todas as linhas da tabela da esquerda** e traz `NULL` nas colunas da direita quando não há par.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine uma lista de convidados (esquerda) e uma lista de quem confirmou presença (direita). O `INNER JOIN` mostra só os que confirmaram. O `LEFT JOIN` mostra **todos os convidados**, com a confirmação preenchida ou **vazia** para quem não respondeu.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'LEFT JOIN', texto: 'Mantém todas as linhas da esquerda.' },
                {
                  termo: 'RIGHT JOIN',
                  texto: 'Mantém todas as da direita (raro; troque a ordem e use LEFT).',
                },
                { termo: 'FULL JOIN', texto: 'Mantém todas as de ambos os lados.' },
                { termo: 'Anti-junção', texto: 'Achar linhas sem correspondência.' },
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
          titulo: 'Tipos de JOIN',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['JOIN', 'Mantém', 'Quando usar'],
              linhas: [
                ['INNER JOIN', 'só pares com correspondência', 'relacionar dados completos'],
                [
                  'LEFT JOIN',
                  'tudo da esquerda; direita pode ser NULL',
                  'relatórios que não podem perder a esquerda',
                ],
                ['RIGHT JOIN', 'tudo da direita', 'raramente: inverta as tabelas'],
                [
                  'FULL JOIN',
                  'tudo de ambos os lados',
                  'conciliações, comparação entre duas fontes',
                ],
                [
                  'CROSS JOIN',
                  'todas as combinações',
                  'gerar combinações de propósito (calendário × produtos)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'LEFT JOIN na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.nome,\n       p.id    AS pedido,\n       p.total\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nORDER BY c.nome;',
              legenda: 'Clientes sem pedidos aparecem com `pedido` e `total` iguais a `NULL`.',
            },
          ],
        },
        {
          titulo: 'Achando quem não tem (anti-junção)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.id, c.nome\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nWHERE p.id IS NULL;            -- sem par = nunca comprou',
              legenda:
                'Depois do LEFT JOIN, as linhas **sem par** têm NULL na chave da direita. Filtrar `IS NULL` isola exatamente elas. É equivalente a `NOT EXISTS`.',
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
          titulo: 'Contando com LEFT JOIN',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.nome,\n       COUNT(p.id) AS pedidos        -- COUNT(coluna) ignora NULL: dá 0 para quem não tem\nFROM clientes c\nLEFT JOIN pedidos p ON p.cliente_id = c.id\nGROUP BY c.id, c.nome\nORDER BY pedidos DESC;',
              legenda:
                'Aqui `COUNT(p.id)` é o certo. `COUNT(*)` contaria a linha "vazia" do cliente sem pedidos como **1**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Esse é o erro mais comum com `LEFT JOIN` + `GROUP BY`: usar `COUNT(*)` e obter 1 onde deveria ser 0.',
            },
          ],
        },
        {
          titulo: 'Filtro no ON versus no WHERE',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- mantém todos os clientes; conta só pedidos de 2026\nSELECT c.nome, COUNT(p.id) AS pedidos_2026\nFROM clientes c\nLEFT JOIN pedidos p\n       ON p.cliente_id = c.id\n      AND p.data >= '2026-01-01'      -- condição da direita vai no ON\nGROUP BY c.id, c.nome;\n\n-- ERRADO para esse objetivo: transforma em INNER JOIN\n-- ... LEFT JOIN pedidos p ON p.cliente_id = c.id\n-- WHERE p.data >= '2026-01-01'",
              legenda:
                'No `WHERE`, linhas com `p.data` NULL são descartadas, **anulando** o LEFT JOIN. Condições sobre a tabela da direita devem ficar no `ON`.',
            },
          ],
        },
        {
          titulo: 'FULL JOIN para conciliar duas fontes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "SELECT COALESCE(a.codigo, b.codigo) AS codigo,\n       a.valor AS valor_sistema,\n       b.valor AS valor_banco,\n       CASE WHEN a.codigo IS NULL THEN 'só no banco'\n            WHEN b.codigo IS NULL THEN 'só no sistema'\n            WHEN a.valor <> b.valor THEN 'divergente'\n            ELSE 'ok' END AS situacao\nFROM lancamentos_sistema a\nFULL JOIN lancamentos_banco b ON a.codigo = b.codigo;",
              legenda:
                'Conciliar duas listas (o sistema e o extrato do banco) mostra o que existe só em um lado e o que diverge. (SQLite recente e PostgreSQL suportam FULL JOIN; MySQL exige `UNION` de dois LEFT JOINs.)',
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
              texto: '**Filtro da tabela direita no WHERE.** Anula o LEFT JOIN. Coloque no `ON`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`COUNT(*)` com LEFT JOIN.** Conta a linha vazia como 1. Use `COUNT(coluna_da_direita)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lado errado.** Em `A LEFT JOIN B`, a tabela cujas linhas **todas** devem aparecer é **A**. Trocar a ordem muda o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Somar depois de multiplicar.** Em LEFT JOINs encadeados (pedidos e itens), os valores do lado 1 repetem-se por cada linha do lado N.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**NULL no resultado é informação.** Ele diz "não há par". Em relatórios finais, traduza com `COALESCE(x, 0)` ou um texto como "sem pedidos", para não confundir quem lê.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o diagrama de Venn engana',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os diagramas de Venn dos tutoriais ajudam a lembrar **quais linhas** entram, mas escondem o fato mais importante dos JOINs: eles geram **pares de linhas**. Se um cliente tem 3 pedidos, o JOIN devolve 3 linhas para ele, e não uma. Por isso, depois de qualquer junção 1:N, tudo o que vem do lado "1" se **repete**, e somas desse lado ficam infladas. O modelo mental correto é **"para cada linha da esquerda, procure as correspondentes na direita"**. Pensar assim evita a maior parte dos erros de contagem.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha a tabela "principal" do relatório e coloque-a à esquerda.',
                'Valide: o número de linhas da esquerda foi preservado?',
                'Teste com um caso conhecido (um cliente sem pedidos) antes de confiar no relatório.',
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
                ['LEFT JOIN', 'mantém toda a esquerda; sem par vira NULL'],
                ['Anti-junção', 'LEFT JOIN … WHERE direita.id IS NULL'],
                ['Contagem', 'COUNT(coluna_direita), não COUNT(*)'],
                ['Filtro da direita', 'no ON, nunca no WHERE'],
                ['FULL JOIN', 'conciliação entre duas fontes'],
                ['Pares de linhas', 'JOIN 1:N repete o lado 1'],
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
                  'Como listar clientes sem pedidos?',
                  'LEFT JOIN + WHERE p.id IS NULL (ou NOT EXISTS)',
                ],
                ['Por que COUNT(*) dá 1 para quem não tem pedido?', 'conta a linha com NULLs'],
                ['Onde colocar o filtro da tabela da direita?', 'no ON'],
                ['O que muda ao inverter A LEFT JOIN B?', 'passa a manter todas as linhas de B'],
                ['Para que serve o FULL JOIN?', 'ver o que existe só de um lado, na conciliação'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **INSERT e UPDATE**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
