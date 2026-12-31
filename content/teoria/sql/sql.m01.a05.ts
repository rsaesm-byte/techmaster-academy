import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m01.a05',
  resumo:
    'Relacionar tabelas com chaves primárias e estrangeiras, INNER JOIN, aliases, JOIN de várias tabelas, condições de junção, produto cartesiano acidental e como conferir se a junção multiplicou linhas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que dividir os dados em tabelas?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de repetir o nome e o endereço do cliente em **cada pedido**, guarda-se o cliente **uma vez** em uma tabela e cada pedido **aponta** para ele por um identificador. Isso se chama **normalização**: evita repetição, inconsistência e desperdício. O preço dessa organização é que, para ver "o pedido **com o nome do cliente**", é preciso **ligar** as tabelas. Essa ligação é o **JOIN**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em dois cadastros em papel: o de clientes e o de pedidos. No pedido está escrito só o **número do cliente**. O JOIN é o ato de **procurar** esse número no cadastro de clientes e juntar as informações lado a lado.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Chave primária (PK)',
                  texto: 'Identifica de forma única uma linha da própria tabela.',
                },
                {
                  termo: 'Chave estrangeira (FK)',
                  texto: 'Coluna que aponta para a PK de outra tabela.',
                },
                { termo: 'JOIN', texto: 'Combina linhas de tabelas pela relação entre colunas.' },
                {
                  termo: 'Cardinalidade',
                  texto: 'Quantos de um lado para quantos do outro (1:N, N:N).',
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
          titulo: 'Um exemplo de relação 1:N',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['clientes.id', 'nome'],
              linhas: [
                ['1', 'Ana'],
                ['2', 'Bruno'],
              ],
              legenda: 'Tabela `clientes`',
            },
            {
              tipo: 'tabela',
              cabecalho: ['pedidos.id', 'cliente_id (FK)', 'total'],
              linhas: [
                ['10', '1', '100.00'],
                ['11', '1', '45.50'],
                ['12', '2', '80.00'],
              ],
              legenda:
                'Tabela `pedidos`: um cliente pode ter **vários** pedidos; cada pedido tem **um** cliente.',
            },
          ],
        },
        {
          titulo: 'INNER JOIN',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.nome, p.id AS pedido, p.total\nFROM pedidos AS p\nINNER JOIN clientes AS c ON c.id = p.cliente_id\nORDER BY c.nome, p.id;',
              legenda:
                'O `ON` diz **como** as linhas se encontram. O `INNER JOIN` mantém só os pares que **têm correspondência** nos dois lados. Apelidos curtos (`c`, `p`) deixam a consulta legível.',
            },
          ],
        },
        {
          titulo: 'Vários JOINs',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.nome AS cliente,\n       p.id   AS pedido,\n       pr.nome AS produto,\n       i.qtd,\n       i.qtd * i.preco_unit AS subtotal\nFROM pedidos p\nJOIN clientes c       ON c.id  = p.cliente_id\nJOIN itens_pedido i   ON i.pedido_id = p.id\nJOIN produtos pr      ON pr.id = i.produto_id\nWHERE p.id = 10;',
              legenda:
                'Cada `JOIN` acrescenta uma tabela. Relação **muitos-para-muitos** (pedidos e produtos) usa uma tabela intermediária (`itens_pedido`).',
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
          titulo: 'Junção com agregação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT c.nome,\n       COUNT(p.id)  AS pedidos,\n       SUM(p.total) AS gasto_total\nFROM clientes c\nJOIN pedidos p ON p.cliente_id = c.id\nGROUP BY c.id, c.nome\nORDER BY gasto_total DESC;',
              legenda:
                'Agrupe pela **chave** (`c.id`) e inclua o nome junto: dois clientes com o mesmo nome não se misturam.',
            },
          ],
        },
        {
          titulo: 'Conferindo se o JOIN multiplicou linhas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Conte antes', texto: '`SELECT COUNT(*) FROM pedidos` (ex.: 1000).' },
                {
                  titulo: 'Conte depois',
                  texto:
                    'O mesmo `COUNT(*)` com o JOIN. Em relação 1:N, deve continuar 1000 se cada pedido tem 1 cliente.',
                },
                {
                  titulo: 'Se aumentou',
                  texto:
                    'Algum lado tem várias correspondências (duplicatas): somar valores agora **conta em dobro**.',
                },
                {
                  titulo: 'Investigue',
                  texto: 'Agrupe pela chave de junção e procure `HAVING COUNT(*) > 1`.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se `clientes` tiver **dois** registros com o mesmo `id` por erro de carga, cada pedido desse cliente aparecerá duas vezes, e o faturamento sairá **inflado** sem nenhum erro. Por isso a chave primária deve ser **declarada** (`PRIMARY KEY`), e o banco a protege.',
            },
          ],
        },
        {
          titulo: 'Tabelas de ligação (N:N)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- alunos <-> cursos\nSELECT a.nome AS aluno, c.titulo AS curso\nFROM matriculas m\nJOIN alunos a ON a.id = m.aluno_id\nJOIN cursos c ON c.id = m.curso_id\nORDER BY a.nome, c.titulo;',
              legenda:
                'Cada linha de `matriculas` liga um aluno a um curso. É o desenho padrão para relações muitos-para-muitos.',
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
                '**JOIN sem `ON`** (ou `FROM a, b` sem `WHERE`): vira **produto cartesiano**: todas as combinações. 1.000 × 1.000 = 1 milhão de linhas, e o servidor sofre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Junção pela coluna errada.** `ON c.id = p.id` (e não `p.cliente_id`) devolve pares absurdos ou nenhum.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Somar depois de multiplicar linhas.** Ao juntar `pedidos` com `itens` e somar `p.total`, o total de cada pedido é contado **uma vez por item**. Some no nível certo (use subconsulta ou agregue antes).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Coluna ambígua.** `id` existe nas duas tabelas: escreva `c.id` ou `p.id`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**INNER JOIN esconde linhas sem par.** Clientes que nunca compraram **somem** do resultado. Para mantê-los, use `LEFT JOIN` (módulo seguinte).',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o banco junta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O banco escolhe entre algoritmos de junção: **laço aninhado** (para cada linha de uma tabela, procura na outra, rápido se houver índice), **hash join** (monta uma tabela hash de um lado e consulta com o outro, ótimo para volumes grandes) e **merge join** (junta duas listas ordenadas). Você não escolhe diretamente, mas pode ajudar: **índices nas colunas de junção** (chaves estrangeiras), estatísticas atualizadas e filtros que reduzam as linhas **antes** do JOIN. `EXPLAIN` mostra o algoritmo escolhido.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Sempre escreva o `ON` explicitamente, com apelidos de tabela.',
                'Crie índice nas chaves estrangeiras.',
                'Valide contagens antes e depois do JOIN.',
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
                ['PK / FK', 'identifica a linha / aponta para outra tabela'],
                ['INNER JOIN … ON', 'mantém só pares com correspondência'],
                ['Apelidos', 'c, p: curtos e consistentes'],
                ['N:N', 'tabela intermediária'],
                ['Produto cartesiano', 'JOIN sem ON'],
                ['Conferir', 'COUNT antes e depois'],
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
                ['Para que serve a chave estrangeira?', 'ligar uma linha à linha de outra tabela'],
                ['O que o INNER JOIN faz com clientes sem pedidos?', 'eles ficam de fora'],
                ['O que é produto cartesiano?', 'todas as combinações entre as linhas das tabelas'],
                ['Como ligar pedidos e produtos?', 'tabela intermediária itens_pedido'],
                ['Por que somar após o JOIN pode inflar o total?', 'linhas duplicadas pelo lado N'],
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
                'Próxima aula: **refinando consultas: DISTINCT, IN, NULL e apelidos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
