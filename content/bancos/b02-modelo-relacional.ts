import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const bd07 = montar({
  id: 'bancos.m02.a02',
  titulo: 'Modelo relacional e chaves',
  objetivo:
    'Entender relação, tupla, domínio e esquema, e distinguir superchave, chave candidata e chave primária.',
  pre: ['bancos.m02.a01'],
  min: 35,
  diag: mc(
    'Numa tabela de clientes, o CPF nunca se repete e o e-mail também não. O que são CPF e e-mail?',
    'Chaves candidatas: cada um poderia ser a chave primária',
    [
      ['Duas chaves primárias ao mesmo tempo', 'Só pode haver uma chave primária por tabela.'],
      ['Chaves estrangeiras', 'Chave estrangeira aponta para outra tabela.'],
    ],
    'Candidatas competem pelo posto de primária.',
  ),
  simples: {
    titulo: 'A tabela como conjunto de tuplas',
    texto:
      'No **modelo relacional**, os dados vivem em **relações** (tabelas):\n- **Tupla:** uma linha (um registro).\n- **Atributo:** uma coluna.\n- **Domínio:** os valores permitidos de um atributo (idade: inteiros de 0 a 150).\n- **Esquema:** o formato da relação, por exemplo `Cliente(id, nome, cidade, idade)`.\n- **Instância:** os dados num momento.\n\nUma relação é um **conjunto**: sem tuplas repetidas e sem ordem.\n\n**Chaves**\n- **Superchave:** qualquer conjunto de atributos que identifica cada tupla (até com atributos sobrando).\n- **Chave candidata:** superchave **mínima** (tirar qualquer atributo a quebra).\n- **Chave primária:** a candidata escolhida.\n- **Chave estrangeira:** atributo que referencia a chave de outra relação (**integridade referencial**).',
    essencial:
      'Relação = conjunto de tuplas. Superchave identifica; candidata é a superchave mínima; primária é a escolhida.',
    guiado:
      'Para achar as chaves:\n1. Procure conjuntos de colunas sem repetição na tabela inteira.\n2. Eles são superchaves.\n3. Remova colunas enquanto continuar sem repetição: chegou à candidata.\n4. Escolha uma como primária (estável, curta e obrigatória).',
    tecnico:
      'Restrições de integridade: de **domínio**, de **entidade** (a chave primária não é nula), de **chave** (unicidade) e **referencial** (a FK aponta para chave existente ou é nula). A álgebra relacional e o SQL operam sobre relações. Em SQL real, tabelas podem ter linhas repetidas (**multiconjuntos**), por isso se usa `DISTINCT`.',
  },
  analogia: {
    titulo: 'Fichário de biblioteca',
    texto:
      'Cada ficha é uma tupla, e os campos impressos são os atributos. O número de tombo identifica a ficha sem erro (chave). "Título + autor" também pode identificar, mas só se ninguém tiver dois livros iguais.',
    limites: 'Chaves dependem das regras do negócio, não só dos dados que existem hoje.',
  },
  demo: {
    titulo: 'Quais colunas identificam?',
    instrucoes: 'Execute: veja que "cidade" repete, mas "id" não. Troque a coluna.',
    simulacao: {
      tipo: 'sql',
      consulta: 'SELECT cidade, COUNT(*) AS repeticoes FROM clientes GROUP BY cidade',
    },
  },
  tecnica: {
    titulo: 'Boa chave primária',
    texto:
      '**Estável:** não muda com o tempo. **Única e obrigatória.** **Curta.**\n**Natural** (CPF) tem significado, mas pode mudar ou faltar; **substituta** (id automático) é neutra e estável. Em geral prefere-se a substituta e mantém-se a natural como UNIQUE.',
  },
  diagrama: {
    titulo: 'Das superchaves à primária',
    nos: [
      { forma: 'inicio', texto: 'Conjuntos de colunas sem repetição' },
      { forma: 'passo', texto: 'Superchaves' },
      { forma: 'passo', texto: 'Tirar colunas até ficar mínima: chaves candidatas' },
      { forma: 'fim', texto: 'Escolher uma: chave primária' },
    ],
    descricao: 'Cada passo restringe o conjunto anterior.',
  },
  exemplo: {
    titulo: 'Esquema e chaves',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Aluno(ra, cpf, nome, curso)\nSuperchaves: {ra}, {cpf}, {ra, nome}, {ra, cpf}...\nChaves candidatas: {ra}, {cpf}\nChave primária: {ra}\nMatrícula(ra*, disciplina*)  * = chave estrangeira / parte da chave',
    },
    comentarios: [
      { linha: 3, texto: '{ra, nome} é superchave, mas não é mínima.' },
      { linha: 5, texto: 'A matrícula usa o ra do aluno como chave estrangeira.' },
    ],
  },
  guiado: [
    prever(
      'A relação tem as tuplas (1,"A"), (2,"A"), (3,"B") em (id, letra). Quantas tuplas há na projeção só de "letra", como conjunto?',
      'relação R(id, letra)\n(1, A) (2, A) (3, B)\nprojeção de letra, sem repetidos',
      ['2'],
      'Como conjunto, os valores repetidos "A" contam uma vez: {A, B}.',
      [{ resposta: '3', feedback: 'Em conjuntos, as repetições somem.' }],
    ),
    mc(
      'O que é uma superchave?',
      'Conjunto de atributos que identifica cada tupla de forma única',
      [
        ['Sempre uma única coluna', 'Pode ter várias colunas.'],
        ['A chave de outra tabela', 'Isso é chave estrangeira.'],
      ],
      'Identifica, mas não precisa ser mínima.',
    ),
  ],
  indep: [
    mc(
      '{ra, nome} é superchave de Aluno(ra, nome), com ra único. É chave candidata?',
      'Não: dá para remover "nome" e ela continua identificando',
      [
        ['Sim, porque identifica cada aluno', 'Candidata precisa ser mínima.'],
        ['Sim, porque tem duas colunas', 'Quantidade de colunas não define candidata.'],
      ],
      'Candidata = superchave mínima.',
    ),
    mc(
      'Qual restrição proíbe uma chave primária nula?',
      'Integridade de entidade',
      [
        ['Integridade referencial', 'Essa trata das chaves estrangeiras.'],
        ['Integridade de domínio', 'Essa trata dos valores permitidos de um atributo.'],
      ],
      'Toda tupla precisa ser identificável.',
    ),
  ],
  desafio: programaJs(
    'Escreva ehSuperchave(colunas, linhas, indices): colunas é a lista de nomes, linhas é a lista de tuplas (arrays) e indices é a lista de posições das colunas candidatas. Devolva true se não existem duas linhas com os mesmos valores nessas colunas (ou seja, se identificam cada linha).',
    'function ehSuperchave(colunas, linhas, indices) {\n  // seu código aqui\n}',
    'function ehSuperchave(colunas, linhas, indices) {\n  const vistos = new Set();\n  for (const l of linhas) {\n    const chave = JSON.stringify(indices.map((i) => l[i]));\n    if (vistos.has(chave)) return false;\n    vistos.add(chave);\n  }\n  return true;\n}',
    'ehSuperchave',
    [
      {
        argumentos: [
          ['id', 'cidade'],
          [
            [1, 'A'],
            [2, 'A'],
            [3, 'B'],
          ],
          [0],
        ],
        esperado: true,
      },
      {
        argumentos: [
          ['id', 'cidade'],
          [
            [1, 'A'],
            [2, 'A'],
            [3, 'B'],
          ],
          [1],
        ],
        esperado: false,
      },
      {
        argumentos: [
          ['id', 'cidade'],
          [
            [1, 'A'],
            [2, 'A'],
            [3, 'B'],
          ],
          [0, 1],
        ],
        esperado: true,
      },
      { argumentos: [['id'], [], [0]], esperado: true },
    ],
    [
      'Junte os valores das colunas escolhidas numa só chave.',
      'Se a chave já foi vista, há repetição.',
    ],
    'Uma superchave é um conjunto de colunas sem repetição na relação.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Tupla', 'Uma linha da relação'],
        ['Domínio', 'Valores permitidos de um atributo'],
        ['Chave candidata', 'Superchave mínima'],
        ['Chave estrangeira', 'Referencia a chave de outra relação'],
      ],
      'Vocabulário do modelo relacional.',
    ),
    completar(
      'Complete: a chave primária escolhida entre as candidatas nunca pode ser ___.',
      'PRIMARY KEY nunca é ___',
      [{ aceitas: ['nula', 'null', 'nulo'], feedback: 'Integridade de entidade: PK não é nula.' }],
      'Nula.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre superchave, chave candidata e chave primária.',
    modelo:
      'Superchave é qualquer conjunto de atributos que identifica cada tupla; chave candidata é uma superchave mínima, da qual não se pode tirar atributo; chave primária é a candidata escolhida como identificadora principal e não pode ser nula.',
    rubrica: [
      'Definiu superchave',
      'Definiu candidata como mínima',
      'Definiu primária como a escolhida',
    ],
  },
  resumo: [
    'Relação = conjunto de tuplas.',
    'Superchave identifica; candidata é mínima.',
    'Primária é a escolhida e não nula.',
    'Estrangeira garante integridade referencial.',
  ],
  cards: [
    ['O que é domínio?', 'Conjunto de valores permitidos de um atributo.'],
    ['O que é esquema?', 'O formato da relação, com seus atributos.'],
    ['Chave candidata?', 'Superchave mínima.'],
    ['Integridade referencial?', 'FK aponta para chave que existe.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: relações vêm da teoria dos conjuntos.',
      'SQL: PRIMARY KEY, UNIQUE e FOREIGN KEY implementam as chaves.',
      'Normalização: dependências funcionais partem das chaves.',
    ],
    profissional:
      'Escolher bem as chaves evita duplicidades e facilita integrações e migrações de dados.',
  },
});
