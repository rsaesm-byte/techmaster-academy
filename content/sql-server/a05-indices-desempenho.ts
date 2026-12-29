import { associar, completar, mc, montar, programaJs } from '../fundamentos/montar';

export const ss05 = montar({
  id: 'sql-server.m01.a05',
  titulo: 'Índices e desempenho de consultas',
  objetivo:
    'Entender índices clustered e non-clustered, ler um plano de execução e escrever filtros que usam o índice (SARGable).',
  pre: ['sql-server.m01.a04'],
  min: 45,
  diag: mc(
    'Para que serve um índice?',
    'Para achar linhas sem varrer a tabela inteira',
    [
      ['Para guardar backup', 'Não é backup.'],
      ['Para criptografar a tabela', 'Não é criptografia.'],
    ],
    'Índice acelera a busca.',
    0,
  ),
  simples: {
    titulo: 'O índice remissivo do livro',
    texto:
      'Um **índice** é uma estrutura ordenada que leva direto às linhas procuradas, como o índice no fim de um livro. Sem ele o banco faz um **scan** (lê tudo); com ele, um **seek** (vai direto).\n\n- **Clustered:** define a ordem física da tabela; só um por tabela (em geral a chave primária).\n- **Non-clustered:** estrutura separada que aponta para as linhas; pode haver vários.\n\nIndices aceleram leituras, mas **custam** espaço e tornam INSERT/UPDATE um pouco mais lentos.',
    essencial:
      'Índice transforma scan em seek. Clustered: um por tabela. Non-clustered: vários. Escrever filtros SARGable.',
    guiado:
      'Para investigar uma consulta lenta:\n1. Veja o plano de execução.\n2. Procure scans em tabelas grandes.\n3. Verifique se o filtro é SARGable.\n4. Crie um índice nas colunas do WHERE e do JOIN.',
    tecnico:
      "Uma condição é **SARGable** quando o banco consegue usar o índice: `WHERE Data >= '2026-01-01'` usa; `WHERE YEAR(Data) = 2026` aplica função na coluna e força um scan. O mesmo vale para `LIKE '%texto'` (começa com curinga). **Índices de cobertura** com `INCLUDE` evitam voltar à tabela. Estatísticas desatualizadas levam a planos ruins. Meça com o plano de execução real e `SET STATISTICS IO ON`.",
  },
  analogia: {
    titulo: 'Índice remissivo',
    texto:
      'Procurar uma palavra folheando o livro inteiro é um scan; olhar o índice no fim e ir direto à página é um seek.',
    limites:
      'O índice do livro não custa nada depois de impresso; o do banco precisa ser atualizado a cada gravação.',
  },
  demo: {
    titulo: 'Seek contra scan',
    instrucoes:
      'Execute: a busca binária (como um índice) vence a leitura de tudo em lista ordenada.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const lista = Array.from({ length: 1000 }, (_, i) => i * 2);\nlet passos = 0, ini = 0, fim = lista.length - 1, alvo = 1998;\nwhile (ini <= fim) { passos++; const m = (ini + fim) >> 1; if (lista[m] === alvo) break; if (lista[m] < alvo) ini = m + 1; else fim = m - 1; }\nconsole.log(passos, "passos, contra 1000 de um scan");',
    },
  },
  tecnica: {
    titulo: 'Não aplique função na coluna',
    texto:
      "Em vez de WHERE YEAR(Data) = 2026, escreva um intervalo: Data >= '2026-01-01' AND Data < '2027-01-01'. O índice passa a ser usado.",
  },
  diagrama: {
    titulo: 'Investigando a lentidão',
    nos: [
      { forma: 'inicio', texto: 'Consulta lenta' },
      { forma: 'passo', texto: 'Ler o plano de execução' },
      { forma: 'decisao', texto: 'Há scan numa tabela grande?' },
      { forma: 'fim', texto: 'Sim: filtro SARGable e índice na coluna' },
    ],
    descricao: 'Medir antes de mudar.',
  },
  exemplo: {
    titulo: 'Criando um índice',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'CREATE NONCLUSTERED INDEX IX_Pedido_ClienteId\n  ON Pedido (ClienteId)\n  INCLUDE (Valor);\n\n-- usa o índice (SARGable)\nSELECT Valor FROM Pedido WHERE ClienteId = 42;\n-- força scan (função na coluna)\nSELECT Valor FROM Pedido WHERE ABS(ClienteId) = 42;',
    },
    comentarios: [
      { linha: 1, texto: 'Índice non-clustered pelo ClienteId.' },
      { linha: 3, texto: 'INCLUDE guarda Valor no índice para cobrir a consulta.' },
      { linha: 6, texto: 'Filtro direto na coluna: seek.' },
      { linha: 8, texto: 'Função na coluna: scan.' },
    ],
  },
  extra: {
    contexto:
      'Relatórios lentos e telas que "travam" quase sempre vêm de falta de índice ou de filtros que impedem o uso dele.',
    fundamentos:
      '**Scan x Seek:** ler tudo x ir direto.\n\n**Clustered / non-clustered:** ordem da tabela x estrutura à parte.\n\n**SARGable:** filtro que usa o índice.\n\n**Plano de execução:** como o banco decidiu executar.',
    casos:
      '**Caso 1: busca por CPF.** Índice no CPF.\n\n**Caso 2: relatório por ano.** Intervalo de datas.\n\n**Caso 3: lentidão no JOIN.** Índice na chave estrangeira.',
  },
  guiado: [
    mc(
      'Quantos índices clustered uma tabela pode ter?',
      'Apenas um',
      [
        ['Quantos quiser', 'O clustered define a ordem física: só um.'],
        ['Nenhum', 'Toda tabela com chave primária costuma ter um.'],
      ],
      'Um clustered por tabela.',
      0,
    ),
    mc(
      'Qual filtro é SARGable?',
      "WHERE Data >= '2026-01-01'",
      [
        ['WHERE YEAR(Data) = 2026', 'Função na coluna impede o seek.'],
        ["WHERE LEFT(Nome,1) = 'A'", 'Função na coluna impede o seek.'],
      ],
      'Compare a coluna direto.',
      0,
    ),
  ],
  indep: [
    mc(
      'O que custa ter muitos índices?',
      'Espaço e gravações mais lentas',
      [
        ['Nada', 'Todo índice tem custo.'],
        ['Mais erros de sintaxe', 'Não tem relação.'],
      ],
      'Equilíbrio.',
      0,
    ),
    mc(
      "LIKE '%silva' consegue usar um índice?",
      'Em geral não, por começar com curinga',
      [
        ['Sim, sempre', 'O curinga no começo impede o seek.'],
        ['Só em tabelas pequenas', 'O problema é o curinga.'],
      ],
      'Curinga no começo = scan.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva buscaBinaria(lista, alvo): lista está em ordem crescente. Devolva o índice de alvo, ou -1 se não existir. Use busca binária (compare com o elemento do meio e descarte metade).',
    'function buscaBinaria(lista, alvo) {\n  // seu código aqui\n}\n',
    'function buscaBinaria(lista, alvo) {\n  let ini = 0;\n  let fim = lista.length - 1;\n  while (ini <= fim) {\n    const meio = Math.floor((ini + fim) / 2);\n    if (lista[meio] === alvo) return meio;\n    if (lista[meio] < alvo) ini = meio + 1;\n    else fim = meio - 1;\n  }\n  return -1;\n}\n',
    'buscaBinaria',
    [
      { argumentos: [[1, 3, 5, 7, 9], 7], esperado: 3 },
      { argumentos: [[1, 3, 5, 7, 9], 1], esperado: 0 },
      { argumentos: [[1, 3, 5, 7, 9], 9], esperado: 4 },
      { argumentos: [[1, 3, 5, 7, 9], 4], esperado: -1 },
      { argumentos: [[], 3], esperado: -1 },
      { argumentos: [[2], 2], esperado: 0 },
    ],
    [
      'Mantenha dois limites: ini e fim.',
      'Calcule o meio e compare com o alvo.',
      'Se o meio for menor que o alvo, descarte a metade esquerda; senão, a direita.',
    ],
    'É a ideia por trás do seek: um índice ordenado elimina metade das linhas a cada passo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Scan', 'Ler a tabela inteira'],
        ['Seek', 'Ir direto às linhas pelo índice'],
        ['Clustered', 'Define a ordem física, um por tabela'],
        ['SARGable', 'Filtro que consegue usar o índice'],
      ],
      'Vocabulário de desempenho.',
    ),
    completar(
      'Complete: criar um índice na coluna ClienteId.',
      'CREATE ___ IX_Pedido ON Pedido (ClienteId);',
      [{ aceitas: ['INDEX', 'NONCLUSTERED INDEX'] }],
      'CREATE INDEX cria o índice.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que WHERE YEAR(Data) = 2026 é lento e como corrigir.',
    modelo:
      'A função YEAR é aplicada a cada linha da coluna, então o banco não consegue usar o índice e faz um scan da tabela. A correção é comparar a coluna diretamente com um intervalo, Data >= início do ano e Data < início do ano seguinte, que é SARGable e permite o seek.',
    rubrica: [
      'Disse que a função na coluna impede o uso do índice',
      'Citou scan em vez de seek',
      'Propôs o filtro por intervalo',
    ],
  },
  resumo: [
    'Índice troca scan por seek.',
    'Um clustered, vários non-clustered.',
    'Não aplique função na coluna do filtro.',
    'Meça com o plano de execução.',
  ],
  cards: [
    ['O que é um índice?', 'Estrutura ordenada que acelera a busca.'],
    ['O que é SARGable?', 'Filtro que usa o índice.'],
    ['Scan x seek?', 'Ler tudo x ir direto.'],
    ['Custo dos índices?', 'Espaço e gravação mais lenta.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de Dados: busca binária e árvores.',
      'Bancos de Dados: índices e chaves.',
      'Engenharia de Software: desempenho e métricas.',
    ],
    profissional: 'Ajustar índices é uma das tarefas que mais melhora sistemas lentos.',
  },
});
