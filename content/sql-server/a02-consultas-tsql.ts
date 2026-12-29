import { associar, completar, consultaSql, mc, montar } from '../fundamentos/montar';

export const ss02 = montar({
  id: 'sql-server.m01.a02',
  titulo: 'Consultas em T-SQL: TOP, ISNULL, CASE e datas',
  objetivo:
    'Escrever consultas com TOP, tratar NULL com ISNULL e COALESCE, classificar com CASE e usar funções de data.',
  pre: ['sql-server.m01.a01'],
  min: 45,
  diag: mc(
    'O que ISNULL(desconto, 0) devolve quando desconto é NULL?',
    '0',
    [
      ['NULL', 'ISNULL existe justamente para trocar o NULL.'],
      ['Um erro', 'Não há erro.'],
    ],
    'ISNULL troca o NULL.',
    0,
  ),
  simples: {
    titulo: 'Ferramentas do dia a dia',
    texto:
      'Quatro recursos aparecem o tempo todo:\n- **TOP n** limita as linhas (use com ORDER BY).\n- **ISNULL(x, y)** e **COALESCE(a, b, c)** trocam NULL por um valor.\n- **CASE WHEN ... THEN ... ELSE ... END** classifica linhas.\n- **Datas:** `GETDATE()` (agora), `DATEADD`, `DATEDIFF`, `FORMAT`.',
    essencial:
      'TOP limita, ISNULL/COALESCE tratam NULL, CASE classifica, DATEADD/DATEDIFF calculam datas.',
    guiado:
      'Para um relatório:\n1. Filtre com WHERE.\n2. Trate NULL com ISNULL.\n3. Classifique com CASE.\n4. Ordene e limite com ORDER BY e TOP.',
    tecnico:
      '`COALESCE` é padrão SQL e aceita vários argumentos; `ISNULL` é do T-SQL e só aceita dois. O tipo do resultado do ISNULL segue o primeiro argumento. `TOP n PERCENT` e `TOP n WITH TIES` ajudam em rankings. `OFFSET ... FETCH` pagina resultados. Cuidado: contar com `COUNT(coluna)` ignora NULL, mas `COUNT(*)` não.',
  },
  analogia: {
    titulo: 'Preencher um formulário',
    texto:
      'ISNULL é o "se estiver em branco, escreva 0". CASE é o "marque A, B ou C conforme a nota". TOP é pegar só as primeiras fichas da pilha.',
    limites: 'No papel você vê o branco; no banco o NULL é invisível se não for tratado.',
  },
  demo: {
    titulo: 'Quem não tem pedido',
    instrucoes: 'Execute: clientes sem nenhum pedido, com LEFT JOIN e IS NULL.',
    simulacao: {
      tipo: 'sql',
      consulta:
        'SELECT clientes.nome FROM clientes LEFT JOIN pedidos ON pedidos.cliente_id = clientes.id WHERE pedidos.id IS NULL ORDER BY clientes.nome',
    },
  },
  tecnica: {
    titulo: 'TOP sempre com ORDER BY',
    texto:
      'Sem ORDER BY, TOP devolve linhas em ordem não garantida. Defina a ordem para ter um resultado repetível.',
  },
  diagrama: {
    titulo: 'Montando o relatório',
    nos: [
      { forma: 'inicio', texto: 'Dados brutos' },
      { forma: 'passo', texto: 'WHERE filtra' },
      { forma: 'passo', texto: 'ISNULL e CASE tratam e classificam' },
      { forma: 'fim', texto: 'ORDER BY e TOP entregam o resultado' },
    ],
    descricao: 'Cada etapa refina o resultado.',
  },
  exemplo: {
    titulo: 'Consulta com CASE e ISNULL',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        "SELECT TOP 5\n  c.Nome,\n  ISNULL(SUM(p.Valor), 0) AS Total,\n  CASE WHEN SUM(p.Valor) >= 1000 THEN 'Ouro' ELSE 'Comum' END AS Faixa\nFROM Cliente c\nLEFT JOIN Pedido p ON p.ClienteId = c.Id\nGROUP BY c.Nome\nORDER BY Total DESC;",
    },
    comentarios: [
      { linha: 1, texto: 'TOP 5 limita ao ranking.' },
      { linha: 3, texto: 'ISNULL troca o NULL (cliente sem pedido) por 0.' },
      { linha: 4, texto: 'CASE classifica por faixa.' },
      { linha: 6, texto: 'LEFT JOIN mantém quem não tem pedidos.' },
    ],
  },
  extra: {
    contexto:
      'Relatórios de gestão quase sempre combinam filtro, tratamento de nulos, classificação e ranking.',
    fundamentos:
      '**TOP:** limita linhas.\n\n**ISNULL / COALESCE:** tratam NULL.\n\n**CASE:** lógica condicional.\n\n**DATEADD / DATEDIFF:** aritmética de datas.',
    casos:
      '**Caso 1: top 10 clientes.** TOP e ORDER BY.\n\n**Caso 2: faixa de atraso.** CASE com DATEDIFF.\n\n**Caso 3: relatório sem buracos.** ISNULL nos totais.',
  },
  guiado: [
    mc(
      'Qual função aceita vários argumentos e é padrão SQL?',
      'COALESCE',
      [
        ['ISNULL', 'ISNULL aceita só dois e é do T-SQL.'],
        ['TOP', 'TOP limita linhas.'],
      ],
      'COALESCE devolve o primeiro não nulo.',
      0,
    ),
    mc(
      'O que o LEFT JOIN faz com clientes sem pedido?',
      'Mantém o cliente, com colunas do pedido NULL',
      [
        ['Remove o cliente', 'Isso é o INNER JOIN.'],
        ['Dá erro', 'Não há erro.'],
      ],
      'LEFT mantém a esquerda.',
      0,
    ),
  ],
  indep: [
    mc(
      'Qual consulta devolve as 3 maiores vendas?',
      'SELECT TOP 3 ... ORDER BY Valor DESC',
      [
        ['SELECT TOP 3 ... ORDER BY Valor ASC', 'Isso devolve as 3 menores.'],
        ['SELECT 3 ... ORDER BY Valor', 'Sintaxe inválida.'],
      ],
      'TOP com ORDER BY DESC.',
      0,
    ),
    mc(
      'COUNT(*) e COUNT(coluna) diferem em quê?',
      'COUNT(coluna) ignora NULL',
      [
        ['COUNT(*) ignora NULL', 'É o contrário.'],
        ['Não diferem', 'Diferem quando há NULL.'],
      ],
      'Cuidado com NULL.',
      0,
    ),
  ],
  desafio: consultaSql(
    'Liste o nome dos clientes que NÃO têm nenhum pedido, em ordem alfabética (use LEFT JOIN com pedidos e filtre com IS NULL).',
    'SELECT clientes.nome\nFROM clientes\n-- seu código aqui',
    'SELECT clientes.nome FROM clientes LEFT JOIN pedidos ON pedidos.cliente_id = clientes.id WHERE pedidos.id IS NULL ORDER BY clientes.nome',
    [
      'Una clientes com pedidos por pedidos.cliente_id = clientes.id usando LEFT JOIN.',
      'Quem não tem pedido fica com pedidos.id nulo.',
      'Filtre com WHERE pedidos.id IS NULL e ordene por clientes.nome.',
    ],
    'É o padrão "anti-join": mostrar o que não tem correspondência.',
    true,
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['TOP', 'Limitar o número de linhas'],
        ['ISNULL', 'Trocar NULL por um valor'],
        ['CASE', 'Classificar com condições'],
        ['DATEDIFF', 'Diferença entre datas'],
      ],
      'Recursos do T-SQL.',
    ),
    completar(
      'Complete: trocar NULL por 0.',
      'SELECT ___(Desconto, 0) FROM Venda;',
      [{ aceitas: ['ISNULL', 'COALESCE'] }],
      'ISNULL ou COALESCE tratam o NULL.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre ISNULL e COALESCE.',
    modelo:
      'ISNULL é função do T-SQL com dois argumentos e devolve o segundo se o primeiro for NULL. COALESCE é padrão SQL, aceita vários argumentos e devolve o primeiro que não for NULL, sendo mais portátil entre bancos.',
    rubrica: [
      'Disse que ISNULL é do T-SQL com dois argumentos',
      'Disse que COALESCE aceita vários e é padrão',
      'Falou em primeiro valor não nulo',
    ],
  },
  resumo: [
    'TOP limita, sempre com ORDER BY.',
    'ISNULL e COALESCE tratam NULL.',
    'CASE classifica linhas.',
    'LEFT JOIN + IS NULL acha o que não tem par.',
  ],
  cards: [
    ['Como achar clientes sem pedido?', 'LEFT JOIN e WHERE pedidos.id IS NULL.'],
    ['ISNULL x COALESCE?', 'ISNULL tem 2 argumentos; COALESCE tem vários e é padrão.'],
    ['O que faz CASE?', 'Escolhe um valor conforme condições.'],
    ['Por que ORDER BY com TOP?', 'Para a ordem ser garantida.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: JOIN, WHERE e GROUP BY.',
      'Análise de dados: relatórios e rankings.',
      'C#: LINQ gera consultas parecidas.',
    ],
    profissional: 'Relatórios gerenciais são feitos com consultas assim.',
  },
});
