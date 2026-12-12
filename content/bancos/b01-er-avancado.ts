import { associar, completar, consultaSql, mc, montar } from '../fundamentos/montar';

export const bd06 = montar({
  id: 'bancos.m02.a01',
  titulo: 'Modelo ER avançado',
  objetivo:
    'Usar entidade fraca, participação total e parcial, atributos compostos e especialização no modelo ER.',
  pre: ['bancos.m01.a01'],
  min: 35,
  diag: mc(
    'Um "Dependente" só é identificado junto com o "Funcionário" a que pertence. Que tipo de entidade é Dependente?',
    'Entidade fraca',
    [
      [
        'Entidade forte',
        'Entidade forte tem chave própria; aqui o dependente depende do funcionário para ser identificado.',
      ],
      ['Atributo multivalorado', 'Dependente tem seus próprios dados, então é uma entidade.'],
    ],
    'Pense em quem identifica quem.',
  ),
  simples: {
    titulo: 'Além do básico: o que o ER ainda precisa dizer',
    texto:
      '**Entidade fraca:** não tem chave própria; é identificada pela chave de uma entidade **forte** mais uma **chave parcial** (Dependente: matrícula do funcionário + nome do dependente). Aparece com borda dupla.\n\n**Participação:**\n- **Total:** toda ocorrência participa do relacionamento (todo Pedido tem um Cliente). Linha dupla.\n- **Parcial:** pode não participar (um Cliente pode ter zero Pedidos). Linha simples.\n\n**Atributos:** simples, **compostos** (endereço = rua + cidade), **multivalorados** (telefones) e **derivados** (idade a partir da data de nascimento).\n\n**Especialização/generalização:** Funcionário se especializa em Gerente e Técnico ("é um"), herdando atributos.',
    essencial:
      'Fraca = depende de outra para ser identificada. Total = todos participam. Parcial = alguns não.',
    guiado:
      'Para refinar um modelo:\n1. Achou entidade sem chave própria? Fraca, com a forte que a identifica.\n2. Em cada relacionamento, pergunte: todo item participa (total) ou só alguns (parcial)?\n3. Atributo com várias partes? Composto. Com vários valores? Multivalorado.\n4. Há tipos especiais ("é um")? Especialização.',
    tecnico:
      'A **cardinalidade** (1:1, 1:N, N:M) diz **quantos**; a **participação** diz se é **obrigatório**; juntas formam as restrições estruturais, às vezes escritas como (mín, máx), por exemplo (0,N) e (1,1). A especialização pode ser **disjunta** ou **sobreposta**, **total** ou **parcial**. Notações comuns: Chen e pé de galinha.',
  },
  analogia: {
    titulo: 'Convidado com acompanhante',
    texto:
      'O acompanhante só é identificado como "acompanhante de Fulano". Sem o convidado, não existe na lista: é a entidade fraca. Toda festa exige convidados (participação total); nem todo convidado leva acompanhante (parcial).',
    limites:
      'No banco, a dependência vira uma chave estrangeira que também faz parte da chave primária.',
  },
  demo: {
    titulo: 'Participação parcial na prática',
    instrucoes: 'Execute: nem todo cliente tem pedido. Veja quem ficou de fora.',
    simulacao: {
      tipo: 'sql',
      consulta:
        'SELECT clientes.nome, pedidos.produto FROM clientes LEFT JOIN pedidos ON clientes.id = pedidos.cliente_id',
    },
  },
  tecnica: {
    titulo: 'Como ler (mín, máx)',
    texto:
      '(0,N): pode não ter nenhum e pode ter muitos (cliente → pedidos).\n(1,1): exatamente um e obrigatório (pedido → cliente).\n(1,N): pelo menos um (pedido → itens).',
  },
  diagrama: {
    titulo: 'Escolhendo o tipo de entidade',
    nos: [
      { forma: 'inicio', texto: 'A entidade tem chave própria?' },
      { forma: 'decisao', texto: 'Ela se identifica sozinha?' },
      { forma: 'passo', texto: 'Sim: entidade forte' },
      {
        forma: 'fim',
        texto: 'Não: entidade fraca, ligada à forte por relacionamento de identificação',
      },
    ],
    descricao: 'Sem chave própria, a entidade é fraca.',
  },
  exemplo: {
    titulo: 'Funcionário e Dependente',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Funcionário (matrícula*, nome, telefones{}, endereço(rua, cidade))\nDependente (nome~, parentesco)  [fraca]\nTem: Funcionário (1,N) -- Dependente (1,1)\n* chave   ~ chave parcial   {} multivalorado   () composto',
    },
    comentarios: [
      { linha: 1, texto: 'Telefones é multivalorado; endereço é composto.' },
      { linha: 2, texto: 'O nome só identifica o dependente dentro de um funcionário.' },
    ],
  },
  guiado: [
    mc(
      'Todo Pedido deve ter um Cliente. Que participação é essa do lado do Pedido?',
      'Total',
      [
        ['Parcial', 'Parcial significa que alguns pedidos poderiam não ter cliente.'],
        ['Opcional', 'Opcional equivale a parcial.'],
      ],
      'Obrigatório para todos = total.',
    ),
    mc(
      'O atributo "telefones" de um cliente, com vários números, é:',
      'Multivalorado',
      [
        ['Composto', 'Composto tem partes (rua, cidade), não vários valores do mesmo tipo.'],
        ['Derivado', 'Derivado é calculado de outro atributo.'],
      ],
      'Vários valores para o mesmo atributo.',
    ),
  ],
  indep: [
    mc(
      'Qual é um atributo derivado?',
      'Idade, calculada a partir da data de nascimento',
      [
        ['Nome completo digitado pelo usuário', 'É um atributo armazenado.'],
        ['CPF do cliente', 'É um atributo armazenado.'],
      ],
      'Derivado = pode ser calculado de outros.',
    ),
    mc(
      'O que significa (0,N) do lado do Cliente no relacionamento com Pedido?',
      'O cliente pode ter nenhum ou vários pedidos',
      [
        ['O cliente tem exatamente um pedido', 'Isso seria (1,1).'],
        ['O cliente precisa ter ao menos um pedido', 'Isso seria (1,N).'],
      ],
      '0 = participação parcial; N = muitos.',
    ),
  ],
  desafio: consultaSql(
    'Mostre o nome dos clientes que não têm nenhum pedido (participação parcial). Use LEFT JOIN e IS NULL.',
    'SELECT nome FROM clientes;',
    'SELECT clientes.nome FROM clientes LEFT JOIN pedidos ON clientes.id = pedidos.cliente_id WHERE pedidos.id IS NULL;',
    ['LEFT JOIN mantém todos os clientes.', 'Quem não tem pedido fica com p.id nulo.'],
    'O LEFT JOIN com IS NULL encontra os que ficaram de fora do relacionamento.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Entidade fraca', 'Identificada por outra entidade'],
        ['Participação total', 'Todos participam do relacionamento'],
        ['Atributo composto', 'Formado por partes, como endereço'],
        ['Especialização', 'Tipos especiais de uma entidade ("é um")'],
      ],
      'Conceitos do ER avançado.',
    ),
    completar(
      'Complete: a coluna "idade" calculada a partir do nascimento é um atributo ___.',
      'atributo ___',
      [{ aceitas: ['derivado'], feedback: 'Derivado: pode ser calculado.' }],
      'Derivado.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre cardinalidade e participação, com um exemplo.',
    modelo:
      'A cardinalidade diz quantas ocorrências se relacionam (1:1, 1:N, N:M); a participação diz se o relacionamento é obrigatório (total) ou opcional (parcial). Num sistema de vendas, um Cliente se liga a muitos Pedidos (1:N), mas pode ter zero (participação parcial), enquanto todo Pedido tem um Cliente (total).',
    rubrica: ['Definiu cardinalidade', 'Definiu participação total e parcial', 'Deu um exemplo'],
  },
  resumo: [
    'Entidade fraca depende da forte para ser identificada.',
    'Participação total = obrigatória; parcial = opcional.',
    'Atributos: simples, compostos, multivalorados, derivados.',
    'Especialização = "é um".',
  ],
  cards: [
    ['Entidade fraca?', 'Sem chave própria, identificada por outra entidade.'],
    ['Chave parcial?', 'Identifica a entidade fraca dentro da forte.'],
    ['(1,N)?', 'Pelo menos um e no máximo muitos.'],
    ['Atributo multivalorado?', 'Pode ter vários valores, como telefones.'],
  ],
  conexoes: {
    disciplinas: [
      'POO: especialização lembra herança.',
      'Engenharia de software: o modelo ER vem dos requisitos.',
      'SQL: participação parcial vira LEFT JOIN.',
    ],
    profissional:
      'Modelagem boa evita retrabalho: analistas validam o ER com o cliente antes de criar tabelas.',
  },
});
