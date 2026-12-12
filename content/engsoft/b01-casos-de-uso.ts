import { associar, completar, mc, montar, ordenar } from '../fundamentos/montar';

export const es06 = montar({
  id: 'engsoft.m02.a01',
  titulo: 'Casos de uso e atores',
  objetivo: 'Descrever o que o sistema faz para quem o usa, com atores, casos de uso e fluxos.',
  pre: ['engsoft.m01.a04'],
  min: 30,
  diag: mc(
    'Numa loja online, quem é um "ator" do sistema?',
    'Qualquer um que interage com o sistema, como o cliente ou o gateway de pagamento',
    [
      [
        'Apenas o programador que construiu o sistema',
        'Ator é quem usa ou interage com o sistema em execução.',
      ],
      ['Somente as telas do sistema', 'Telas são parte do sistema, não atores.'],
    ],
    'Atores podem ser pessoas ou outros sistemas.',
  ),
  simples: {
    titulo: 'Quem faz o quê com o sistema',
    texto:
      'Um **caso de uso** descreve um objetivo que um **ator** consegue atingir usando o sistema, como "Finalizar compra".\n\n- **Ator:** pessoa ou sistema externo que interage (Cliente, Gateway de pagamento).\n- **Caso de uso:** objetivo com resultado de valor para o ator.\n- **Fluxo principal:** o caminho feliz, passo a passo.\n- **Fluxos alternativos e de exceção:** o que acontece se algo falha (cartão recusado).\n- **Pré-condição** e **pós-condição:** o que precisa ser verdade antes e depois.\n\nO **diagrama de casos de uso (UML)** mostra atores (bonecos), casos (elipses) e o limite do sistema (retângulo).',
    essencial: 'Caso de uso = objetivo de um ator no sistema, com fluxo principal e alternativos.',
    guiado:
      'Para escrever um caso de uso:\n1. Dê nome com verbo + objeto ("Finalizar compra").\n2. Diga o ator principal.\n3. Escreva pré-condições.\n4. Liste o fluxo principal em passos curtos.\n5. Liste os fluxos alternativos e de exceção.\n6. Diga a pós-condição.',
    tecnico:
      'Relacionamentos: **inclusão** (`<<include>>`: um caso sempre usa outro, como "Pagar" inclui "Validar cartão"), **extensão** (`<<extend>>`: comportamento opcional) e **generalização**. Casos de uso se ligam a requisitos funcionais e viram critérios de aceite e testes. Eles descrevem **o quê**, não **como** (sem tecnologia).',
  },
  analogia: {
    titulo: 'Cardápio e pedidos',
    texto:
      'O cardápio lista o que o cliente pode pedir (os casos de uso). Cada pedido tem um passo a passo e variações ("sem cebola"). Ninguém precisa saber como a cozinha funciona para pedir.',
    limites: 'Casos de uso não mostram a cozinha: a estrutura interna vem em outros diagramas.',
  },
  demo: {
    titulo: 'Fluxo principal e exceção',
    instrucoes: 'Execute: o mesmo caso de uso com e sem saldo. Troque o saldo e o valor.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function sacar(saldo, valor) {\n  if (valor <= 0) return "Erro: valor inválido";\n  if (valor > saldo) return "Exceção: saldo insuficiente";\n  return "Saque feito. Novo saldo: " + (saldo - valor);\n}\nconsole.log(sacar(100, 30));\nconsole.log(sacar(100, 300));\nconsole.log(sacar(100, 0));',
    },
  },
  tecnica: {
    titulo: 'Bom caso de uso',
    texto:
      '**Objetivo do ator**, não função técnica ("Cadastrar produto", não "Inserir na tabela").\n**Passos curtos**, em ordem, alternando ator e sistema.\n**Sem tecnologia** e sem telas detalhadas.\n**Testável:** cada fluxo vira um cenário de teste.',
  },
  diagrama: {
    titulo: 'Do ator ao caso de uso',
    nos: [
      { forma: 'inicio', texto: 'Ator: Cliente' },
      { forma: 'passo', texto: 'Caso de uso: Finalizar compra' },
      { forma: 'decisao', texto: 'Cartão aprovado?' },
      { forma: 'fim', texto: 'Sim: pedido criado. Não: fluxo de exceção' },
    ],
    descricao: 'O caso de uso tem um caminho principal e desvios.',
  },
  exemplo: {
    titulo: 'Caso de uso "Sacar dinheiro"',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Ator: Cliente\nPré: cartão válido\n1. Cliente insere o cartão e a senha\n2. Sistema valida a senha\n3. Cliente informa o valor\n4. Sistema confere o saldo e libera o dinheiro\nExceção 4a: saldo insuficiente, informa e volta ao passo 3\nPós: saldo debitado',
    },
    comentarios: [
      { linha: 1, texto: 'O ator principal tem o objetivo.' },
      { linha: 7, texto: 'A exceção se liga ao passo em que ocorre (4a).' },
    ],
  },
  guiado: [
    mc(
      'Qual destes é um bom nome de caso de uso?',
      'Finalizar compra',
      [
        ['Tela de carrinho', 'É um elemento de interface, não um objetivo.'],
        ['Tabela de pedidos', 'É estrutura de dados, não objetivo do ator.'],
      ],
      'Verbo + objeto, do ponto de vista do ator.',
    ),
    mc(
      'Em "Pagar" sempre usa "Validar cartão", qual relação o diagrama usa?',
      'Inclusão (include)',
      [
        ['Extensão (extend)', 'Extensão é comportamento opcional.'],
        ['Herança de ator', 'Isso liga atores, não casos de uso a outro caso de uso.'],
      ],
      'Include: o caso base sempre usa o incluído.',
    ),
  ],
  indep: [
    mc(
      'O que é um fluxo de exceção?',
      'O desvio do caminho principal quando algo dá errado',
      [
        ['O caminho que o ator sempre segue', 'Esse é o fluxo principal.'],
        [
          'Um erro de programação no código',
          'É um comportamento previsto no requisito, não um defeito.',
        ],
      ],
      'Ex.: saldo insuficiente.',
    ),
    mc(
      'Casos de uso respondem principalmente a qual pergunta?',
      'O que o sistema faz para o ator',
      [
        ['Em qual banco de dados os dados ficam', 'Isso é decisão de projeto.'],
        ['Qual linguagem será usada', 'Casos de uso são independentes de tecnologia.'],
      ],
      'Descrevem o quê, não o como.',
    ),
  ],
  desafio: ordenar(
    'Coloque os passos do caso de uso "Sacar dinheiro" na ordem do fluxo principal.',
    [
      'Cliente insere o cartão',
      'Sistema valida a senha',
      'Cliente informa o valor',
      'Sistema libera o dinheiro e debita o saldo',
    ],
    'Primeiro identifica o ator, depois valida, depois pede o valor, e só então libera o dinheiro.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Ator', 'Quem interage com o sistema'],
        ['Fluxo principal', 'Caminho feliz do caso de uso'],
        ['Pré-condição', 'O que deve ser verdade antes de começar'],
        ['include', 'Um caso sempre usa outro'],
      ],
      'Peças de um caso de uso.',
    ),
    completar(
      'Complete: o caminho em que tudo dá certo é o fluxo ___.',
      'fluxo ___',
      [{ aceitas: ['principal'], feedback: 'O fluxo principal é o caminho feliz.' }],
      'Fluxo principal.',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é um caso de uso e dê um exemplo com fluxo principal e uma exceção.',
    modelo:
      'Um caso de uso descreve um objetivo que um ator atinge usando o sistema, com um fluxo principal e fluxos alternativos ou de exceção. Em "Sacar dinheiro", o fluxo principal valida a senha, recebe o valor e libera o dinheiro; a exceção é saldo insuficiente.',
    rubrica: ['Definiu caso de uso e ator', 'Citou fluxo principal', 'Deu uma exceção'],
  },
  resumo: [
    'Caso de uso = objetivo de um ator.',
    'Fluxo principal e fluxos de exceção.',
    'Sem tecnologia: o quê, não o como.',
    'Include e extend ligam casos de uso.',
  ],
  cards: [
    ['O que é ator?', 'Pessoa ou sistema que interage com o sistema.'],
    ['O que é include?', 'Um caso de uso que sempre usa outro.'],
    ['O que é extend?', 'Comportamento opcional que estende um caso.'],
    ['Pós-condição?', 'O que é verdade depois do caso de uso.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de software: requisitos viram casos de uso e testes de aceite.',
      'UX/UI: cada caso de uso vira um fluxo de telas.',
      'Banco de Dados: dados que cada caso de uso precisa guardar.',
    ],
    profissional:
      'Analistas de sistemas e de negócios usam casos de uso (ou histórias de usuário) para alinhar o time e o cliente.',
  },
});
