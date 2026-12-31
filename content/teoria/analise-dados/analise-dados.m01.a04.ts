import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'analise-dados.m01.a04',
  resumo:
    'Agrupar e agregar dados: GROUP BY, funções de agregação COUNT, SUM, AVG, MIN, MAX, WHERE versus HAVING, agrupamento por várias colunas, tabelas dinâmicas, agrupamento em JavaScript com reduce, ordenação e percentuais por grupo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do detalhe ao resumo por categoria',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Agrupar é **juntar linhas que têm algo em comum** (a mesma região, o mesmo mês, a mesma categoria) e calcular **um resumo por grupo**: quantos, quanto, qual a média. É a operação mais importante de análise, conhecida como **GROUP BY** em SQL, **tabela dinâmica** em planilhas e **groupby** em bibliotecas de dados. Transforma "milhares de linhas" em "uma tabela de poucas linhas" que responde perguntas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine as **notas fiscais de uma loja** espalhadas numa caixa. Separe-as em pilhas por vendedor (**agrupar**) e some cada pilha (**agregar**). Cada pilha vira uma linha do relatório: "João: R$ 12 mil; Ana: R$ 18 mil".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'O que faz', 'Observação'],
              linhas: [
                ['COUNT(*)', 'conta linhas', 'inclui linhas com campos vazios'],
                ['COUNT(coluna)', 'conta valores **não nulos**', 'ignora vazios'],
                ['SUM', 'soma', 'ignora nulos'],
                ['AVG', 'média', 'ignora nulos'],
                ['MIN / MAX', 'menor e maior', 'vale para números, datas e textos'],
                ['COUNT(DISTINCT x)', 'conta valores únicos', 'quantos clientes diferentes?'],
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
          titulo: 'GROUP BY em SQL',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- tabela vendas(id, regiao, valor)\n-- 1 Norte 100 | 2 Sul 150 | 3 Norte 200 | 4 Sul 50 | 5 Leste 300\n\nSELECT regiao,\n       COUNT(*)   AS qtd,\n       SUM(valor) AS total,\n       AVG(valor) AS media\nFROM vendas\nGROUP BY regiao\nORDER BY total DESC;\n\n-- Resultado:\n-- regiao | qtd | total | media\n-- Leste  |  1  |  300  |  300\n-- Norte  |  2  |  300  |  150\n-- Sul    |  2  |  200  |  100',
              legenda:
                'Regra: toda coluna do `SELECT` que **não** é uma agregação precisa estar no `GROUP BY`. Em caso de empate no `ORDER BY`, a ordem das linhas pode variar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Cláusula', 'Papel', 'Ordem lógica'],
              linhas: [
                ['FROM', 'de onde vêm as linhas', '1'],
                ['WHERE', 'filtra **linhas** antes de agrupar', '2'],
                ['GROUP BY', 'forma os grupos', '3'],
                ['HAVING', 'filtra **grupos** depois de agregar', '4'],
                ['SELECT', 'calcula e escolhe as colunas', '5'],
                ['ORDER BY', 'ordena o resultado', '6'],
                ['LIMIT / TOP', 'limita as linhas', '7'],
              ],
              legenda:
                'A ordem de **escrita** é diferente da de **execução**: por isso `HAVING` pode usar agregações, e `WHERE` não.',
            },
          ],
        },
        {
          titulo: 'WHERE x HAVING',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Regiões com mais de R$ 250 em vendas, considerando só vendas de valor >= 100\nSELECT regiao, SUM(valor) AS total\nFROM vendas\nWHERE valor >= 100          -- filtra LINHAS (descarta a venda de 50)\nGROUP BY regiao\nHAVING SUM(valor) > 250;    -- filtra GRUPOS\n\n-- Resultado: Norte (300) e Leste (300).  Sul fica de fora: só sobra 150 após o WHERE.',
              legenda:
                '`WHERE` reduz as linhas **antes**; `HAVING` descarta grupos **depois** de calcular as agregações.',
            },
          ],
        },
        {
          titulo: 'Vários níveis de agrupamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT regiao, EXTRACT(MONTH FROM data) AS mes, SUM(valor) AS total\nFROM vendas\nGROUP BY regiao, EXTRACT(MONTH FROM data)\nORDER BY regiao, mes;',
              legenda:
                'Cada combinação **região + mês** vira uma linha. (A função de data varia por banco: `EXTRACT`, `MONTH()`, `strftime`...)',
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
          titulo: 'Agrupar em JavaScript com reduce',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const vendas = [\n  { regiao: "Norte", valor: 100 },\n  { regiao: "Sul",   valor: 150 },\n  { regiao: "Norte", valor: 200 },\n  { regiao: "Sul",   valor: 50 },\n  { regiao: "Leste", valor: 300 },\n];\n\nconst grupos = vendas.reduce((acc, v) => {\n  acc[v.regiao] ??= { qtd: 0, total: 0 };\n  acc[v.regiao].qtd += 1;\n  acc[v.regiao].total += v.valor;\n  return acc;\n}, {});\n\nconst resumo = Object.entries(grupos)\n  .map(([regiao, g]) => ({ regiao, qtd: g.qtd, total: g.total, media: g.total / g.qtd }))\n  .sort((a, b) => b.total - a.total);\n\nconsole.table(resumo);\n// Leste 1 300 300 | Norte 2 300 150 | Sul 2 200 100',
              legenda:
                'O padrão é sempre o mesmo: **chave do grupo** + **acumuladores**. O resultado equivale ao `GROUP BY` do SQL. Código de exemplo, não executado neste ambiente.',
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
                'SELECT regiao,\n       SUM(valor) AS total,\n       ROUND(100.0 * SUM(valor) / (SELECT SUM(valor) FROM vendas), 1) AS pct\nFROM vendas\nGROUP BY regiao;\n-- Norte 300 → 37,5% | Sul 200 → 25,0% | Leste 300 → 37,5%  (total 800)',
              legenda:
                'Subconsulta calcula o total geral uma vez. A soma dos percentuais deve dar **100%**: uma boa checagem.',
            },
          ],
        },
        {
          titulo: 'Roteiro para agregar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina a pergunta', texto: '"Quanto vendemos por região?"' },
                {
                  titulo: 'Escolha a unidade de contagem',
                  texto: 'Uma linha representa uma venda? Um cliente? Um item?',
                },
                { titulo: 'Escolha a(s) chave(s) do grupo', texto: 'Região, mês, categoria.' },
                { titulo: 'Escolha a agregação', texto: 'Soma, contagem, média.' },
                { titulo: 'Filtre antes ou depois', texto: '`WHERE` ou `HAVING`.' },
                {
                  titulo: 'Confira o total',
                  texto: 'A soma dos grupos deve bater com o total geral.',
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
                'Quase todo painel e relatório é um **agrupamento**: chamados por categoria, consumo por setor, acessos por hora. Dominar o `GROUP BY` e suas armadilhas é uma das habilidades mais cobradas em entrevistas de dados. E, quando as ferramentas de BI geram os números, **entender o que ocorre por baixo** permite conferir se estão certos.',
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
                '**Coluna no SELECT sem estar no GROUP BY** nem em uma agregação: erro no SQL (ou resultado sem sentido em alguns bancos permissivos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar WHERE com agregação** (`WHERE SUM(x) > 10`): use `HAVING`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que AVG ignora nulos:** a média de 3 valores com 1 nulo é calculada sobre 2.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Média das médias dos grupos** em vez de média ponderada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Contar duplicado após um JOIN:** juntar tabelas 1-para-muitos multiplica linhas e infla somas e contagens.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Agrupar por uma coluna de data completa** (com hora) em vez de por dia ou mês: cada linha vira um grupo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar grupos de tamanhos diferentes** só por total, sem considerar proporção.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Confira sempre:** a soma dos grupos tem de igualar o total geral. Se não bate, há nulos, duplicatas ou filtros inesperados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um relatório de **horas por projeto** somava mais horas do que a equipe realmente trabalhou. A consulta fazia `JOIN` entre **projetos** e **lançamentos** e depois com **participantes**; cada lançamento aparecia uma vez para cada participante. As somas ficaram multiplicadas. A correção foi **agregar cada tabela antes** (horas por projeto), e só então juntar. Moral: depois de juntar tabelas, **confira os totais** contra uma fonte conhecida.',
            },
          ],
        },
        {
          titulo: 'Por dentro: window functions, pivôs e ROLLUP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `GROUP BY` **colapsa** as linhas. As **funções de janela** (`OVER (PARTITION BY ...)`) calculam agregações **sem colapsar**, mantendo cada linha: úteis para "participação no total", **ranking** (`RANK`, `ROW_NUMBER`), **acumulado** e **média móvel**. Uma **tabela dinâmica** (pivô) transforma valores de uma coluna em colunas, cruzando duas dimensões (região × mês). Extensões como `GROUP BY ROLLUP` e `CUBE` geram **subtotais e totais gerais** em uma só consulta. Em ambientes analíticos (data warehouses), consultas agregadas sobre bilhões de linhas dependem de **armazenamento colunar**, **particionamento** e **pré-agregação** (tabelas resumo).',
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
                ['Agrupar e agregar', 'linhas com algo em comum → um resumo'],
                ['Funções', 'COUNT, SUM, AVG, MIN, MAX'],
                ['WHERE x HAVING', 'linhas antes; grupos depois'],
                ['Regra do SELECT', 'não agregado → vai no GROUP BY'],
                ['Nulos', 'COUNT(coluna) e AVG ignoram'],
                ['Checagem', 'soma dos grupos = total'],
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
                  'O que faz o GROUP BY?',
                  'forma grupos de linhas para calcular agregações por grupo',
                ],
                [
                  'Qual a diferença entre WHERE e HAVING?',
                  'WHERE filtra linhas antes de agrupar; HAVING filtra grupos depois',
                ],
                ['COUNT(*) e COUNT(coluna) são iguais?', 'não: COUNT(coluna) ignora nulos'],
                [
                  'Por que um JOIN pode inflar somas?',
                  'relações um-para-muitos multiplicam linhas',
                ],
                [
                  'Como validar uma agregação?',
                  'conferindo se a soma dos grupos bate com o total geral',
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
                'Próxima aula: **Visualizar, correlacionar e contar a história**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
