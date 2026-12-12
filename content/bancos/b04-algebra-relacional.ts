import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const bd09 = montar({
  id: 'bancos.m02.a04',
  titulo: 'Álgebra relacional',
  objetivo: 'Combinar seleção, projeção, junção e operações de conjuntos e ligá-las ao SQL.',
  pre: ['bancos.m02.a03'],
  min: 35,
  diag: mc(
    'Em SQL, o que faz "SELECT nome FROM clientes WHERE idade > 30"?',
    'Filtra as linhas por idade e mostra só a coluna nome',
    [
      ['Mostra todas as colunas de todos os clientes', 'Há um filtro e uma escolha de coluna.'],
      ['Apaga os clientes com mais de 30 anos', 'SELECT só lê dados.'],
    ],
    'Filtrar linhas e escolher colunas são operações da álgebra relacional.',
  ),
  simples: {
    titulo: 'As operações por trás do SQL',
    texto:
      'A **álgebra relacional** é a base teórica do SQL: cada operação recebe relações e devolve uma relação.\n\n- **Seleção σ** (sigma): escolhe **linhas** que atendem a uma condição. `σ idade>30 (Cliente)` ↔ `WHERE`.\n- **Projeção π** (pi): escolhe **colunas** e remove repetições. `π nome (Cliente)` ↔ `SELECT DISTINCT nome`.\n- **Junção ⋈:** combina relações por uma condição. ↔ `JOIN ... ON`.\n- **União ∪**, **interseção ∩** e **diferença −:** operações de conjuntos (as relações precisam ter o mesmo esquema).\n- **Produto cartesiano ×:** todas as combinações de linhas.\n- **Renomeação ρ:** muda nomes. ↔ `AS`.\n\nComo cada resultado é uma relação, as operações se **compõem**: `π nome (σ idade>30 (Cliente))`.',
    essencial: 'σ escolhe linhas, π escolhe colunas, ⋈ junta, ∪ ∩ − combinam conjuntos.',
    guiado:
      'Para traduzir uma consulta:\n1. WHERE vira seleção σ.\n2. Lista do SELECT vira projeção π.\n3. JOIN vira junção ⋈.\n4. UNION, INTERSECT e EXCEPT viram ∪, ∩ e −.\n5. Componha de dentro para fora: primeiro σ, depois π.',
    tecnico:
      'A junção natural ⋈ une pelos atributos de mesmo nome; a junção theta usa uma condição qualquer; a **junção externa** (LEFT/RIGHT/FULL) preserva linhas sem par. Otimizadores de banco reescrevem a álgebra equivalente e mais barata (por exemplo, aplicar σ **antes** da junção para reduzir linhas). A divisão ÷ expressa consultas "para todo". A álgebra usa semântica de **conjuntos**; o SQL usa **multiconjuntos**.',
  },
  analogia: {
    titulo: 'Planilha e filtros',
    texto:
      'Filtrar as linhas da planilha é a seleção; esconder colunas é a projeção; procurar o nome da cidade numa segunda planilha e anexar é a junção. Cada passo gera uma nova planilha.',
    limites:
      'Planilhas permitem linhas repetidas; a álgebra clássica trata a relação como conjunto.',
  },
  demo: {
    titulo: 'σ e π em SQL',
    instrucoes: 'Execute: a seleção filtra linhas, a projeção escolhe colunas. Troque a idade.',
    simulacao: {
      tipo: 'sql',
      consulta: 'SELECT DISTINCT cidade FROM clientes WHERE idade > 25',
    },
  },
  tecnica: {
    titulo: 'Otimização: filtrar antes de juntar',
    texto:
      '`σ cond (A ⋈ B)` equivale a `(σ cond A) ⋈ B` quando a condição só usa colunas de A. A segunda forma junta menos linhas. É assim que otimizadores economizam trabalho.',
  },
  diagrama: {
    titulo: 'Traduzindo SQL para álgebra',
    nos: [
      { forma: 'inicio', texto: 'SELECT nome FROM clientes WHERE idade > 30' },
      { forma: 'passo', texto: 'WHERE vira σ idade>30 (Cliente)' },
      { forma: 'passo', texto: 'SELECT nome vira π nome' },
      { forma: 'fim', texto: 'π nome (σ idade>30 (Cliente))' },
    ],
    descricao: 'A seleção vem antes da projeção.',
  },
  exemplo: {
    titulo: 'Junção em álgebra e SQL',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'π nome, produto (Cliente ⋈ id = cliente_id Pedido)\n\nSELECT c.nome, p.produto\nFROM clientes c JOIN pedidos p ON c.id = p.cliente_id;',
    },
    comentarios: [
      { linha: 1, texto: 'A junção liga cliente e pedido pela chave.' },
      { linha: 4, texto: 'O JOIN do SQL é a junção da álgebra.' },
    ],
  },
  guiado: [
    prever(
      'Quantas linhas tem σ valor>10 (Pedido), se os valores são 25, 5, 120, 25, 120, 5, 5?',
      'valores: 25, 5, 120, 25, 120, 5, 5\nσ valor > 10',
      ['4'],
      'Passam 25, 120, 25 e 120: quatro linhas.',
      [{ resposta: '7', feedback: 'A seleção descarta os valores 5.' }],
    ),
    mc(
      'Qual operação escolhe colunas?',
      'Projeção (π)',
      [
        ['Seleção (σ)', 'A seleção escolhe linhas.'],
        ['Junção (⋈)', 'A junção combina relações.'],
      ],
      'π = projeção = colunas.',
    ),
  ],
  indep: [
    mc(
      'Para que duas relações possam ser unidas por ∪ elas precisam:',
      'Ter o mesmo esquema (mesmas colunas e domínios)',
      [
        ['Ter o mesmo número de linhas', 'O número de linhas pode ser diferente.'],
        ['Vir do mesmo banco de dados', 'O que importa é o esquema.'],
      ],
      'União, interseção e diferença exigem compatibilidade.',
    ),
    mc(
      'O que o produto cartesiano A × B devolve?',
      'Todas as combinações de uma linha de A com uma de B',
      [
        ['Apenas as linhas iguais nas duas', 'Isso seria uma interseção.'],
        ['As linhas de A que não estão em B', 'Isso seria a diferença.'],
      ],
      'Se A tem 3 linhas e B tem 4, A × B tem 12.',
    ),
  ],
  desafio: programaJs(
    'Implemente consultar(linhas, condicaoCol, minimo, colunas): linhas é uma lista de objetos. Primeiro faça a seleção (mantenha as linhas em que linha[condicaoCol] > minimo), depois a projeção (devolva objetos só com as colunas pedidas), sem repetir linhas idênticas e mantendo a ordem da primeira ocorrência.',
    'function consultar(linhas, condicaoCol, minimo, colunas) {\n  // seu código aqui\n}',
    'function consultar(linhas, condicaoCol, minimo, colunas) {\n  const vistos = new Set();\n  const saida = [];\n  for (const l of linhas) {\n    if (!(l[condicaoCol] > minimo)) continue;\n    const proj = {};\n    for (const c of colunas) proj[c] = l[c];\n    const chave = JSON.stringify(colunas.map((c) => proj[c]));\n    if (vistos.has(chave)) continue;\n    vistos.add(chave);\n    saida.push(proj);\n  }\n  return saida;\n}',
    'consultar',
    [
      {
        argumentos: [
          [
            { nome: 'Ana', cidade: 'Sorocaba', idade: 28 },
            { nome: 'Bruno', cidade: 'Campinas', idade: 35 },
            { nome: 'Carla', cidade: 'Sorocaba', idade: 22 },
            { nome: 'Dani', cidade: 'Sorocaba', idade: 40 },
          ],
          'idade',
          25,
          ['cidade'],
        ],
        esperado: [{ cidade: 'Sorocaba' }, { cidade: 'Campinas' }],
      },
      { argumentos: [[], 'idade', 0, ['nome']], esperado: [] },
      {
        argumentos: [[{ nome: 'Ana', idade: 20 }], 'idade', 30, ['nome']],
        esperado: [],
      },
    ],
    [
      'Faça o filtro primeiro e a projeção depois.',
      'Guarde as linhas já vistas num Set com JSON.stringify.',
    ],
    'É σ seguida de π, com remoção de repetições como na álgebra clássica.',
  ),
  rec: [
    associar(
      'Associe o símbolo à operação.',
      [
        ['σ', 'Seleção de linhas'],
        ['π', 'Projeção de colunas'],
        ['⋈', 'Junção'],
        ['−', 'Diferença entre relações'],
      ],
      'Operadores da álgebra relacional.',
    ),
    completar(
      'Complete: a seleção da álgebra corresponde à cláusula SQL ___.',
      'σ idade>30 (Cliente)  ≈  ___ idade > 30',
      [{ aceitas: ['where', 'WHERE'], feedback: 'WHERE filtra linhas.' }],
      'WHERE.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre seleção e projeção e mostre como se compõem.',
    modelo:
      'A seleção (σ) escolhe linhas que atendem a uma condição; a projeção (π) escolhe colunas. Como cada operação devolve uma relação, elas se compõem: π nome (σ idade>30 (Cliente)) filtra as linhas e depois mostra só o nome.',
    rubrica: ['Definiu seleção', 'Definiu projeção', 'Mostrou a composição'],
  },
  resumo: [
    'σ = linhas, π = colunas.',
    '⋈ junta relações.',
    '∪ ∩ − exigem esquemas iguais.',
    'A álgebra é a base do SQL e dos otimizadores.',
  ],
  cards: [
    ['O que é σ?', 'Seleção: escolhe linhas por condição.'],
    ['O que é π?', 'Projeção: escolhe colunas.'],
    ['Produto cartesiano?', 'Todas as combinações entre duas relações.'],
    ['Por que filtrar antes de juntar?', 'Junta menos linhas e fica mais barato.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: cada cláusula tem equivalente na álgebra.',
      'Matemática: teoria dos conjuntos e lógica.',
      'Estruturas de dados: junções por hash e por ordenação.',
    ],
    profissional:
      'Entender a álgebra ajuda a ler planos de execução e a reescrever consultas lentas.',
  },
});
