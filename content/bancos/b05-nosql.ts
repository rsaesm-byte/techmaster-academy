import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const bd10 = montar({
  id: 'bancos.m02.a05',
  titulo: 'Bancos NoSQL e quando usar',
  objetivo:
    'Conhecer os quatro modelos NoSQL e comparar o relacional com o de documentos, incluindo o teorema CAP.',
  pre: ['bancos.m02.a04'],
  min: 35,
  diag: mc(
    'Você precisa guardar um carrinho de compras com itens diferentes por usuário, lido sempre inteiro. Qual modelo combina bem?',
    'Documento (um JSON por carrinho)',
    [
      [
        'Tabelas normalizadas em 5 tabelas ligadas por joins',
        'Funciona, mas lê várias tabelas para algo que sempre se lê junto.',
      ],
      ['Um arquivo de texto por usuário, sem banco', 'Perde consulta, concorrência e segurança.'],
    ],
    'Dado lido junto, guardado junto.',
  ),
  simples: {
    titulo: 'Quatro jeitos de guardar dados',
    texto:
      '**NoSQL** ("not only SQL") reúne bancos que fogem do modelo de tabelas fixas:\n\n- **Chave-valor** (Redis): `chave → valor`. Muito rápido; ideal para cache e sessões.\n- **Documento** (MongoDB): cada registro é um **documento JSON** com estrutura flexível. Ideal para catálogos e carrinhos.\n- **Colunar** (Cassandra): organizado por famílias de colunas; muita escrita e escala horizontal.\n- **Grafo** (Neo4j): nós e arestas; ideal para redes sociais e recomendações.\n\n**Relacional x documento:** o relacional **normaliza** (evita repetição, usa joins); o de documentos **embute** dados relacionados no mesmo documento (leitura rápida, mas repete informação).',
    essencial:
      'NoSQL: chave-valor, documento, colunar e grafo. Escolha pelo padrão de acesso aos dados.',
    guiado:
      'Para escolher:\n1. Os dados têm relações complexas e regras fortes? Relacional.\n2. Dado lido sempre junto e formato variável? Documento.\n3. Só busca por chave, bem rápida? Chave-valor.\n4. Conexões entre itens são o foco? Grafo.\n5. Escrita enorme e distribuída? Colunar.',
    tecnico:
      'O **teorema CAP** diz que, numa partição de rede, um sistema distribuído escolhe entre **consistência** (todos veem o mesmo dado) e **disponibilidade** (sempre responde). Muitos NoSQL adotam **consistência eventual** (BASE) em vez de ACID. Bancos modernos misturam modelos (PostgreSQL com JSONB) e muitos sistemas usam **persistência poliglota**: um banco para cada necessidade.',
  },
  analogia: {
    titulo: 'Arquivo e gaveta',
    texto:
      'O banco relacional é um arquivo com fichas padronizadas, ligadas por números. O de documentos é uma pasta por cliente com tudo dentro, cada pasta com folhas diferentes. Ler a pasta é rápido; achar a mesma informação em todas as pastas é mais trabalhoso.',
    limites:
      'Atualizar um dado repetido em muitos documentos exige cuidado para não ficar inconsistente.',
  },
  demo: {
    titulo: 'Um documento embutido',
    instrucoes: 'Execute: o pedido leva os itens dentro. Acrescente um item ao documento.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const pedido = {\n  id: 7,\n  cliente: { id: 1, nome: "Ana" },\n  itens: [\n    { produto: "Caderno", preco: 25, qtd: 2 },\n    { produto: "Caneta", preco: 5, qtd: 3 },\n  ],\n};\nconst total = pedido.itens.reduce((s, i) => s + i.preco * i.qtd, 0);\nconsole.log(JSON.stringify(pedido));\nconsole.log("Total:", total);',
    },
  },
  tecnica: {
    titulo: 'Embutir ou referenciar?',
    texto:
      '**Embutir** quando o dado é lido junto e pertence a um só dono (itens do pedido).\n**Referenciar** (guardar só o id) quando o dado é compartilhado ou muda muito (o cadastro do cliente).\nMuita repetição significa risco de inconsistência.',
  },
  diagrama: {
    titulo: 'Escolha do modelo',
    nos: [
      { forma: 'inicio', texto: 'Como os dados são acessados?' },
      { forma: 'decisao', texto: 'Precisa de relações e regras fortes (ACID)?' },
      { forma: 'passo', texto: 'Sim: relacional' },
      { forma: 'fim', texto: 'Não: documento, chave-valor, colunar ou grafo, conforme o acesso' },
    ],
    descricao: 'A escolha parte do uso, não da moda.',
  },
  exemplo: {
    titulo: 'Relacional contra documento',
    codigo: {
      linguagem: 'javascript',
      fonte:
        '// relacional: duas tabelas\nconst pedidos = [{ id: 7, cliente_id: 1 }];\nconst itens = [{ pedido_id: 7, produto: "Caderno", qtd: 2 }];\n\n// documento: tudo junto\nconst doc = { id: 7, cliente_id: 1, itens: [{ produto: "Caderno", qtd: 2 }] };',
    },
    comentarios: [
      { linha: 2, texto: 'No relacional, os itens ficam em outra tabela ligada pelo pedido_id.' },
      { linha: 6, texto: 'No documento, os itens vêm dentro do pedido: uma leitura só.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const doc = { id: 7, itens: [{ qtd: 2 }, { qtd: 3 }] };\nconsole.log(doc.itens.length);',
      ['2'],
      'O documento tem dois itens embutidos.',
      [{ resposta: '7', feedback: '7 é o id do documento, não a quantidade de itens.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual modelo NoSQL é mais indicado para um cache de sessões de usuário?',
      'Chave-valor',
      [
        ['Grafo', 'Grafo serve para relações entre itens.'],
        ['Colunar', 'Colunar serve para grandes volumes de escrita analítica.'],
      ],
      'Busca por chave, bem rápida.',
    ),
  ],
  indep: [
    mc(
      'Qual banco NoSQL é a melhor opção para recomendar amigos numa rede social?',
      'Grafo',
      [
        ['Chave-valor', 'Chave-valor não percorre conexões.'],
        ['Documento', 'Documentos não são otimizados para percorrer relações.'],
      ],
      'Grafos percorrem relações entre nós.',
    ),
    mc(
      'O que significa "consistência eventual"?',
      'Os dados ficam iguais em todas as réplicas depois de algum tempo',
      [
        ['Os dados nunca ficam consistentes', 'Eles convergem com o tempo.'],
        ['Todas as réplicas mudam no mesmo instante', 'Isso seria consistência forte.'],
      ],
      'Escolha comum para ganhar disponibilidade.',
    ),
  ],
  desafio: programaJs(
    'Escreva embutir(pedidos, itens): pedidos é uma lista de { id, cliente } e itens é uma lista de { pedido_id, produto, qtd }. Devolva uma lista de documentos { id, cliente, itens: [{ produto, qtd }] }, na ordem dos pedidos, com os itens de cada pedido na ordem em que aparecem. Pedido sem itens tem itens: [].',
    'function embutir(pedidos, itens) {\n  // seu código aqui\n}',
    'function embutir(pedidos, itens) {\n  return pedidos.map((p) => ({\n    id: p.id,\n    cliente: p.cliente,\n    itens: itens\n      .filter((i) => i.pedido_id === p.id)\n      .map((i) => ({ produto: i.produto, qtd: i.qtd })),\n  }));\n}',
    'embutir',
    [
      {
        argumentos: [
          [
            { id: 1, cliente: 'Ana' },
            { id: 2, cliente: 'Bruno' },
          ],
          [
            { pedido_id: 1, produto: 'Caderno', qtd: 2 },
            { pedido_id: 1, produto: 'Caneta', qtd: 3 },
            { pedido_id: 2, produto: 'Mochila', qtd: 1 },
          ],
        ],
        esperado: [
          {
            id: 1,
            cliente: 'Ana',
            itens: [
              { produto: 'Caderno', qtd: 2 },
              { produto: 'Caneta', qtd: 3 },
            ],
          },
          { id: 2, cliente: 'Bruno', itens: [{ produto: 'Mochila', qtd: 1 }] },
        ],
      },
      {
        argumentos: [[{ id: 5, cliente: 'Carla' }], []],
        esperado: [{ id: 5, cliente: 'Carla', itens: [] }],
      },
      { argumentos: [[], []], esperado: [] },
    ],
    [
      'Para cada pedido, filtre os itens com o mesmo pedido_id.',
      'Monte o item só com produto e qtd.',
    ],
    'Embutir transforma duas tabelas ligadas por chave em documentos prontos para ler de uma vez.',
  ),
  rec: [
    associar(
      'Associe o tipo de NoSQL ao exemplo.',
      [
        ['Chave-valor', 'Redis'],
        ['Documento', 'MongoDB'],
        ['Colunar', 'Cassandra'],
        ['Grafo', 'Neo4j'],
      ],
      'Os quatro modelos mais comuns.',
    ),
    completar(
      'Complete: o teorema ___ trata do dilema entre consistência e disponibilidade numa rede particionada.',
      'teorema ___',
      [
        {
          aceitas: ['cap', 'CAP'],
          feedback: 'CAP: consistência, disponibilidade e tolerância a partição.',
        },
      ],
      'CAP.',
    ),
  ],
  explique: {
    enunciado: 'Compare o modelo relacional com o de documentos e diga quando usar cada um.',
    modelo:
      'O relacional guarda dados normalizados em tabelas ligadas por chaves, com regras fortes e transações ACID, bom quando as relações importam. O de documentos embute dados relacionados num JSON flexível, bom para dados lidos juntos e de formato variável, em troca de alguma repetição e de consistência mais frouxa.',
    rubrica: ['Descreveu o relacional', 'Descreveu o de documentos', 'Indicou quando usar cada um'],
  },
  resumo: [
    'NoSQL: chave-valor, documento, colunar e grafo.',
    'Documento embute; relacional normaliza.',
    'CAP: consistência ou disponibilidade na partição.',
    'Escolha pelo padrão de acesso.',
  ],
  cards: [
    ['O que é NoSQL?', 'Bancos que fogem do modelo de tabelas fixas.'],
    ['Quando usar grafo?', 'Quando as conexões entre dados são o foco.'],
    ['O que é BASE?', 'Alternativa ao ACID, com consistência eventual.'],
    ['Persistência poliglota?', 'Usar bancos diferentes para necessidades diferentes.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de dados: chave-valor é a tabela hash em escala.',
      'Infraestrutura: réplicas e partições em nuvem.',
      'Inteligência Artificial: bancos vetoriais e de grafos de conhecimento.',
    ],
    profissional:
      'Arquiteturas reais combinam relacional, cache e documentos; saber escolher é parte do trabalho de engenheiros de dados.',
  },
});
