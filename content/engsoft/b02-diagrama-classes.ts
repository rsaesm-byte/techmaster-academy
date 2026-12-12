import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const es07 = montar({
  id: 'engsoft.m02.a02',
  titulo: 'Diagrama de classes (UML)',
  objetivo: 'Ler e desenhar classes, atributos, métodos e os relacionamentos entre elas.',
  pre: ['engsoft.m02.a01'],
  min: 35,
  diag: mc(
    'Um Pedido tem vários Itens, e os itens só existem dentro do pedido. Que relação é essa?',
    'Composição: o item não existe sem o pedido',
    [
      ['Herança: Item é um tipo de Pedido', 'O Item não é um tipo de Pedido; ele faz parte dele.'],
      ['Nenhuma relação', 'Há uma relação clara de parte e todo.'],
    ],
    'Pense em "parte de" e em quem morre junto.',
  ),
  simples: {
    titulo: 'A planta das classes',
    texto:
      'O **diagrama de classes** mostra as classes do sistema e como elas se relacionam. Cada classe é uma caixa com três partes: **nome**, **atributos** e **métodos**.\n\nRelacionamentos principais:\n- **Associação:** uma classe conhece outra (Cliente faz Pedido).\n- **Agregação:** "tem um", mas a parte vive sem o todo (Time e Jogador).\n- **Composição:** "é parte de", a parte morre com o todo (Pedido e Item).\n- **Herança:** "é um" (Gerente é um Funcionário).\n- **Multiplicidade:** quantos de cada lado, como 1, 0..1, 1..* .\n\nVisibilidade: `+` público, `-` privado, `#` protegido.',
    essencial:
      'Classe = nome, atributos, métodos. Relações: associação, agregação, composição e herança.',
    guiado:
      'Para desenhar:\n1. Liste os substantivos do requisito: candidatos a classe.\n2. Para cada um, atributos (dados) e métodos (ações).\n3. Ligue as classes: quem conhece quem.\n4. Marque herança só para "é um".\n5. Anote a multiplicidade em cada ponta.',
    tecnico:
      'UML tem diagramas **estruturais** (classes, componentes, implantação) e **comportamentais** (casos de uso, sequência, atividades, estados). O diagrama de classes pode ser de **domínio** (conceitual) ou de **projeto** (com detalhes de implementação). Interfaces aparecem com `<<interface>>`; a realização usa seta tracejada. Ferramentas como PlantUML e Mermaid geram diagramas a partir de texto.',
  },
  analogia: {
    titulo: 'Planta de uma casa',
    texto:
      'A planta mostra cômodos e como se ligam, sem mostrar cada tijolo. O diagrama de classes mostra as peças do sistema e suas ligações, sem mostrar o código de cada método.',
    limites:
      'A planta é estática; o comportamento ao longo do tempo vem nos diagramas de sequência.',
  },
  demo: {
    titulo: 'Do diagrama ao código',
    instrucoes: 'Execute: a composição vira um objeto que contém uma lista. Adicione outro item.',
    simulacao: {
      tipo: 'js',
      codigo:
        'class Item {\n  constructor(nome, preco) {\n    this.nome = nome;\n    this.preco = preco;\n  }\n}\nclass Pedido {\n  constructor() {\n    this.itens = [];\n  }\n  adicionar(item) {\n    this.itens.push(item);\n  }\n  total() {\n    return this.itens.reduce((s, i) => s + i.preco, 0);\n  }\n}\nconst p = new Pedido();\np.adicionar(new Item("Caneta", 3));\np.adicionar(new Item("Caderno", 12));\nconsole.log("Total:", p.total());',
    },
  },
  tecnica: {
    titulo: 'Agregação ou composição?',
    texto:
      'Pergunta-chave: **se o todo for apagado, a parte ainda faz sentido?**\n- Sim (Jogador sem Time): **agregação** (losango vazio).\n- Não (Item sem Pedido): **composição** (losango cheio).\nNa dúvida, comece com associação simples e refine.',
  },
  diagrama: {
    titulo: 'Escolhendo a relação',
    nos: [
      { forma: 'inicio', texto: 'Duas classes se relacionam' },
      { forma: 'decisao', texto: 'Uma "é um" tipo da outra?' },
      { forma: 'passo', texto: 'Sim: herança. Não: parte e todo ou apenas conhece?' },
      {
        forma: 'fim',
        texto:
          'Parte que morre com o todo: composição; vive sozinha: agregação; só conhece: associação',
      },
    ],
    descricao: 'Primeiro herança, depois parte-todo, por fim associação.',
  },
  exemplo: {
    titulo: 'Classe com visibilidade',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Conta\n- saldo: número\n+ titular: texto\n+ depositar(valor)\n+ sacar(valor)\n- registrarLog()',
    },
    comentarios: [
      { linha: 2, texto: '- significa privado: só a própria classe enxerga.' },
      { linha: 4, texto: '+ significa público: faz parte da interface da classe.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'class Pedido {\n  constructor() {\n    this.itens = [];\n  }\n}\nconst p = new Pedido();\np.itens.push("a");\np.itens.push("b");\nconsole.log(p.itens.length);',
      ['2'],
      'O pedido contém uma lista de itens; entraram dois.',
      [{ resposta: '0', feedback: 'Dois itens foram adicionados antes do console.log.' }],
      [],
      'javascript',
    ),
    mc(
      'Gerente herda de Funcionário. Que relação é essa?',
      'Herança: um Gerente é um Funcionário',
      [
        ['Composição: Gerente é parte de Funcionário', 'Composição é "parte de", não "é um".'],
        ['Associação sem direção', 'Aqui há uma relação "é um" mais forte.'],
      ],
      'Teste do "é um".',
    ),
  ],
  indep: [
    mc(
      'O que significa a multiplicidade 1..* na ponta de uma relação?',
      'Um ou mais',
      [
        ['Exatamente um', 'Exatamente um seria apenas 1.'],
        ['Zero ou um', 'Isso seria 0..1.'],
      ],
      '* é "muitos"; 1..* é no mínimo um.',
    ),
    mc(
      'Qual símbolo de visibilidade indica membro privado?',
      '-',
      [
        ['+', '+ é público.'],
        ['#', '# é protegido.'],
      ],
      '+ público, - privado, # protegido.',
    ),
  ],
  desafio: programaJs(
    'Escreva totalPedido(itens): cada item é [nome, preco, quantidade]. Devolva a soma de preco × quantidade de todos os itens, como o método total() de um Pedido. Lista vazia devolve 0.',
    'function totalPedido(itens) {\n  // seu código aqui\n}',
    'function totalPedido(itens) {\n  let soma = 0;\n  for (const [, preco, qtd] of itens) soma += preco * qtd;\n  return soma;\n}',
    'totalPedido',
    [
      {
        argumentos: [
          [
            ['Caneta', 3, 2],
            ['Caderno', 12, 1],
          ],
        ],
        esperado: 18,
      },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[['Livro', 50, 3]]], esperado: 150 },
    ],
    ['Percorra os itens e acumule preco * quantidade.'],
    'O pedido calcula o total a partir dos itens que ele contém (composição).',
  ),
  rec: [
    associar(
      'Associe a relação ao significado.',
      [
        ['Herança', 'É um'],
        ['Composição', 'Parte que morre com o todo'],
        ['Agregação', 'Parte que vive sem o todo'],
        ['Associação', 'Uma classe conhece a outra'],
      ],
      'Os quatro relacionamentos principais.',
    ),
    completar(
      'Complete: membro privado leva o símbolo ___.',
      '___ saldo: número',
      [{ aceitas: ['-'], feedback: '- é privado em UML.' }],
      'Privado é -.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre agregação e composição com um exemplo de cada.',
    modelo:
      'Na agregação a parte existe sem o todo (um Jogador existe sem o Time); na composição a parte depende do todo e some com ele (um Item de pedido não existe sem o Pedido).',
    rubrica: ['Definiu agregação', 'Definiu composição', 'Deu um exemplo de cada'],
  },
  resumo: [
    'Classe = nome, atributos e métodos.',
    'Herança é "é um"; composição é "parte de".',
    'Multiplicidade diz quantos de cada lado.',
    '+ público, - privado, # protegido.',
  ],
  cards: [
    ['Composição?', 'Parte que morre junto com o todo.'],
    ['Agregação?', 'Parte que vive sem o todo.'],
    ['Multiplicidade 0..1?', 'Zero ou um.'],
    ['Diagrama estrutural?', 'Mostra a estrutura: classes, componentes, implantação.'],
  ],
  conexoes: {
    disciplinas: [
      'POO: as classes do diagrama viram código.',
      'Banco de Dados: o diagrama de classes de domínio se parece com o modelo ER.',
      'Engenharia de software: faz parte da documentação do projeto.',
    ],
    profissional:
      'Equipes usam UML para alinhar o projeto antes de codar e para documentar sistemas legados.',
  },
});
