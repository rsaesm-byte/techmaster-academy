import { associar, completar, mc, montar, programaJs } from '../fundamentos/montar';

export const bd08 = montar({
  id: 'bancos.m02.a03',
  titulo: 'Do ER às tabelas',
  objetivo:
    'Converter entidades e relacionamentos do modelo ER em tabelas com chaves estrangeiras.',
  pre: ['bancos.m02.a02'],
  min: 35,
  diag: mc(
    'Um aluno cursa várias disciplinas e cada disciplina tem vários alunos. Como isso vira tabela?',
    'Com uma tabela associativa que guarda o aluno e a disciplina',
    [
      [
        'Uma coluna "disciplinas" na tabela de alunos com todos os nomes juntos',
        'Valores múltiplos numa coluna ferem a 1ª forma normal.',
      ],
      ['Duas tabelas sem nenhuma ligação', 'Sem ligação, o banco não sabe quem cursa o quê.'],
    ],
    'N:M precisa de uma terceira tabela.',
  ),
  simples: {
    titulo: 'Regras de conversão',
    texto:
      '1. **Entidade forte** → uma tabela, com a chave primária.\n2. **Atributo composto** → colunas separadas (rua, cidade).\n3. **Atributo multivalorado** → nova tabela com a chave da entidade (telefones).\n4. **Relacionamento 1:N** → a chave do lado **1** vira **chave estrangeira** no lado **N** (cliente_id em pedidos).\n5. **Relacionamento 1:1** → chave estrangeira (única) em um dos lados, de preferência o de participação total.\n6. **Relacionamento N:M** → **tabela associativa** com as duas chaves estrangeiras (e atributos do relacionamento, como nota ou data).\n7. **Entidade fraca** → tabela com a chave da forte + chave parcial formando a **chave primária composta**.\n8. **Especialização** → uma tabela por tipo, ou uma só com coluna de tipo.',
    essencial:
      '1:N: FK no lado N. N:M: tabela associativa. Fraca: PK composta com a chave da forte.',
    guiado:
      'Para cada relacionamento:\n1. Qual a cardinalidade?\n2. 1:N: coloque a chave do 1 no N.\n3. N:M: crie a tabela de ligação com as duas chaves.\n4. Os atributos do relacionamento vão na tabela de ligação.\n5. Confira as chaves e a integridade referencial.',
    tecnico:
      'Na tabela associativa, a PK costuma ser composta pelas duas FKs. Se o relacionamento puder se repetir (um cliente compra o mesmo produto várias vezes), use PK substituta. Em 1:1 com participação parcial dos dois lados, a FK pode ser nula. Relacionamentos **ternários** viram tabela com três FKs. Ferramentas de modelagem geram o DDL a partir do ER.',
  },
  analogia: {
    titulo: 'Lista de presença',
    texto:
      'Alunos e disciplinas têm cadastros separados. A lista de presença (a tabela associativa) liga um aluno a uma disciplina por linha, e é nela que se anota a nota ou a data.',
    limites: 'A lista só existe se houver a ligação; os cadastros continuam existindo sem ela.',
  },
  demo: {
    titulo: 'FK no lado N',
    instrucoes: 'Execute: pedidos guarda cliente_id (o lado N guarda a chave do lado 1).',
    simulacao: {
      tipo: 'sql',
      consulta: 'SELECT id, cliente_id, produto FROM pedidos',
    },
  },
  tecnica: {
    titulo: 'Onde mora a chave estrangeira',
    texto:
      '**Regra:** a FK mora do lado "muitos". O filho aponta para o pai.\nSe você colocar a FK no lado 1, precisaria guardar várias chaves numa coluna: errado.',
  },
  diagrama: {
    titulo: 'Convertendo um relacionamento',
    nos: [
      { forma: 'inicio', texto: 'Qual a cardinalidade?' },
      { forma: 'decisao', texto: 'É N:M?' },
      { forma: 'passo', texto: 'Sim: tabela associativa com as duas chaves' },
      { forma: 'fim', texto: 'Não: FK no lado N (ou em um dos lados, se 1:1)' },
    ],
    descricao: 'A cardinalidade decide a forma da conversão.',
  },
  exemplo: {
    titulo: 'Matrícula (N:M)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'CREATE TABLE matricula (\n  aluno_id INTEGER REFERENCES aluno(id),\n  disciplina_id INTEGER REFERENCES disciplina(id),\n  nota NUMERIC,\n  PRIMARY KEY (aluno_id, disciplina_id)\n);',
    },
    comentarios: [
      { linha: 2, texto: 'Cada coluna é uma FK para uma tabela do relacionamento.' },
      {
        linha: 5,
        texto:
          'A chave primária composta impede matricular duas vezes o mesmo aluno na mesma disciplina.',
      },
    ],
  },
  guiado: [
    mc(
      'Num 1:N entre Cliente e Pedido, onde fica a chave estrangeira?',
      'Em Pedido (o lado N), guardando o id do cliente',
      [
        [
          'Em Cliente, guardando todos os ids dos pedidos',
          'Isso colocaria vários valores numa coluna.',
        ],
        ['Em nenhuma das duas', 'Sem FK não há ligação.'],
      ],
      'O filho guarda a chave do pai.',
    ),
    mc(
      'Como converter o atributo multivalorado "telefones" de Cliente?',
      'Numa tabela própria com cliente_id e telefone',
      [
        ['Numa única coluna com todos os números separados por vírgula', 'Isso quebra a 1FN.'],
        ['Ignorando o atributo', 'O dado precisa ser guardado.'],
      ],
      'Vários valores viram várias linhas.',
    ),
  ],
  indep: [
    mc(
      'Qual é a chave primária de uma entidade fraca convertida em tabela?',
      'A chave da entidade forte mais a chave parcial',
      [
        ['Só a chave parcial', 'Ela sozinha pode repetir entre funcionários.'],
        ['Só a chave da forte', 'Isso não distinguiria dois dependentes do mesmo funcionário.'],
      ],
      'Dependente(matrícula, nome): composta.',
    ),
    mc(
      'Onde ficam os atributos de um relacionamento N:M, como a nota de uma matrícula?',
      'Na tabela associativa',
      [
        ['Na tabela de alunos', 'A nota é de cada par aluno-disciplina, não do aluno.'],
        ['Na tabela de disciplinas', 'A nota depende de qual aluno cursou.'],
      ],
      'O atributo pertence ao par.',
    ),
  ],
  desafio: programaJs(
    'Escreva converter(relacionamentos): cada relacionamento é [A, B, cardinalidade] com cardinalidade "1:1", "1:N" ou "N:M". Devolva uma lista de textos: para "1:N" -> "FK em B -> A"; para "1:1" -> "FK em B -> A (unica)"; para "N:M" -> "tabela A_B". Mantenha a ordem recebida.',
    'function converter(relacionamentos) {\n  // seu código aqui\n}',
    'function converter(relacionamentos) {\n  return relacionamentos.map(([a, b, c]) => {\n    if (c === "1:N") return "FK em " + b + " -> " + a;\n    if (c === "1:1") return "FK em " + b + " -> " + a + " (unica)";\n    return "tabela " + a + "_" + b;\n  });\n}',
    'converter',
    [
      { argumentos: [[['Cliente', 'Pedido', '1:N']]], esperado: ['FK em Pedido -> Cliente'] },
      { argumentos: [[['Aluno', 'Disciplina', 'N:M']]], esperado: ['tabela Aluno_Disciplina'] },
      {
        argumentos: [[['Pessoa', 'Passaporte', '1:1']]],
        esperado: ['FK em Passaporte -> Pessoa (unica)'],
      },
      { argumentos: [[]], esperado: [] },
    ],
    [
      'Use map para transformar cada relacionamento.',
      'Compare a cardinalidade com "1:N", "1:1" e "N:M".',
    ],
    'Cada cardinalidade tem uma regra de conversão fixa.',
  ),
  rec: [
    associar(
      'Associe a situação à conversão.',
      [
        ['1:N', 'FK no lado N'],
        ['N:M', 'Tabela associativa'],
        ['Multivalorado', 'Nova tabela com a chave da entidade'],
        ['Entidade fraca', 'PK composta com a chave da forte'],
      ],
      'Regras de mapeamento ER para relacional.',
    ),
    completar(
      'Complete: a chave estrangeira usa a cláusula ___ para apontar para a outra tabela.',
      'cliente_id INTEGER ___ clientes(id)',
      [{ aceitas: ['references', 'REFERENCES'], feedback: 'REFERENCES declara a FK.' }],
      'REFERENCES.',
    ),
  ],
  explique: {
    enunciado: 'Explique como converter um relacionamento N:M e um 1:N do ER para tabelas.',
    modelo:
      'No 1:N, a chave primária do lado 1 vira chave estrangeira na tabela do lado N. No N:M cria-se uma tabela associativa com as chaves estrangeiras das duas entidades (formando a PK composta) e os atributos do relacionamento.',
    rubrica: [
      'Explicou o 1:N',
      'Explicou o N:M com tabela associativa',
      'Citou as chaves estrangeiras',
    ],
  },
  resumo: [
    '1:N: FK no lado N.',
    'N:M: tabela associativa.',
    'Multivalorado: tabela própria.',
    'Fraca: PK composta com a chave da forte.',
  ],
  cards: [
    ['Tabela associativa?', 'Liga duas entidades num N:M.'],
    ['FK no 1:N?', 'No lado N, apontando para o lado 1.'],
    ['Atributos do relacionamento?', 'Vão na tabela associativa.'],
    ['DDL?', 'Linguagem de definição: CREATE TABLE.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de software: o ER vem dos requisitos e do diagrama de classes.',
      'SQL: o DDL implementa o mapeamento.',
      'Normalização: um bom mapeamento já nasce quase normalizado.',
    ],
    profissional:
      'Analistas de dados e desenvolvedores back-end convertem o modelo em tabelas todos os dias.',
  },
});
