import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const es08 = montar({
  id: 'engsoft.m02.a03',
  titulo: 'Arquitetura de software',
  objetivo: 'Organizar um sistema em camadas e comparar monolito, MVC e microsserviços.',
  pre: ['engsoft.m02.a02'],
  min: 35,
  diag: mc(
    'Numa aplicação, onde deve ficar a regra "desconto de 10% para clientes VIP"?',
    'Na camada de regras de negócio, não na tela nem no SQL',
    [
      ['Dentro de cada tela que mostra o preço', 'Duplicar a regra em telas gera inconsistências.'],
      [
        'Só dentro do banco de dados',
        'Regras espalhadas no banco ficam difíceis de testar e mudar.',
      ],
    ],
    'Uma regra, um lugar.',
  ),
  simples: {
    titulo: 'Cada coisa no seu lugar',
    texto:
      '**Arquitetura de software** é a organização do sistema em partes e as regras de como elas conversam.\n\n**Camadas** (a mais comum):\n- **Apresentação:** telas e API (interface com o usuário).\n- **Negócio (domínio):** regras e cálculos.\n- **Dados:** acesso ao banco.\n\nRegra: cada camada só chama a de **baixo**. A tela não fala direto com o banco.\n\n**MVC:** Modelo (dados e regras), Visão (tela), Controlador (recebe a ação e coordena).\n\n**Monolito:** tudo num só programa. **Microsserviços:** vários serviços pequenos, cada um com seu banco e sua função.',
    essencial:
      'Arquitetura = partes e regras de comunicação. Camadas: apresentação, negócio, dados.',
    guiado:
      'Para decidir onde o código fica:\n1. É tela ou entrada/saída? Apresentação.\n2. É regra ou cálculo do negócio? Domínio.\n3. É ler ou gravar dados? Camada de dados.\n4. Confira: nenhuma camada chama a de cima.',
    tecnico:
      'Qualidades guiam a arquitetura: **desempenho, escalabilidade, disponibilidade, segurança, manutenibilidade**. Padrões: **camadas**, **hexagonal** (portas e adaptadores), **limpa**, **orientada a eventos**. Microsserviços trazem escala independente e equipes autônomas, mas custam em rede, consistência de dados e observabilidade. O **acoplamento** deve ser baixo e a **coesão** alta. Decisões se registram em **ADRs** (registros de decisão de arquitetura).',
  },
  analogia: {
    titulo: 'Um restaurante',
    texto:
      'O salão (apresentação) recebe o pedido, a cozinha (negócio) prepara seguindo a receita, e o estoque (dados) guarda os ingredientes. O cliente não entra no estoque, e o estoque não decide o cardápio.',
    limites: 'Em software, as camadas se falam por chamadas de função ou rede, não por pessoas.',
  },
  demo: {
    titulo: 'Camadas em código',
    instrucoes:
      'Execute: a tela só chama o serviço, que chama o repositório. Troque o desconto VIP.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const repositorio = {\n  buscarCliente(id) {\n    return { id, vip: id === 1 };\n  },\n};\nconst servico = {\n  precoFinal(idCliente, preco) {\n    const c = repositorio.buscarCliente(idCliente);\n    return c.vip ? preco * 0.9 : preco;\n  },\n};\nfunction tela(idCliente) {\n  return "Total: " + servico.precoFinal(idCliente, 100);\n}\nconsole.log(tela(1));\nconsole.log(tela(2));',
    },
  },
  tecnica: {
    titulo: 'Monolito ou microsserviços?',
    texto:
      '**Monolito:** simples de desenvolver, testar e implantar; escala o conjunto todo. Bom para começar.\n**Microsserviços:** escala e implanta por serviço; exige rede, filas, monitoramento e disciplina.\nRegra prática: comece pelo monolito bem organizado (modular) e separe quando houver necessidade real.',
  },
  diagrama: {
    titulo: 'Fluxo entre camadas',
    nos: [
      { forma: 'inicio', texto: 'Usuário usa a tela' },
      { forma: 'passo', texto: 'Apresentação chama o serviço de negócio' },
      { forma: 'passo', texto: 'Negócio chama a camada de dados' },
      { forma: 'fim', texto: 'Dados lê o banco e a resposta volta pelo mesmo caminho' },
    ],
    descricao: 'As chamadas descem; as respostas sobem.',
  },
  exemplo: {
    titulo: 'Controlador MVC simples',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'class PedidoController {\n  constructor(servico) {\n    this.servico = servico;\n  }\n  criar(dados) {\n    const pedido = this.servico.criarPedido(dados);\n    return { status: 201, corpo: pedido };\n  }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'O controlador recebe o serviço pronto (injeção de dependência).' },
      { linha: 6, texto: 'Ele só traduz a requisição; a regra mora no serviço.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const dados = { buscar: () => 50 };\nconst negocio = { preco: () => dados.buscar() * 2 };\nconst tela = () => "R$ " + negocio.preco();\nconsole.log(tela());',
      ['R$ 100'],
      'A tela chama o negócio, que chama os dados: 50 × 2 = 100.',
      [{ resposta: 'R$ 50', feedback: 'O negócio dobra o valor vindo dos dados.' }],
      [],
      'javascript',
    ),
    mc(
      'No MVC, quem recebe a ação do usuário e coordena?',
      'O Controlador',
      [
        ['O Modelo', 'O modelo cuida dos dados e das regras.'],
        ['A Visão', 'A visão só mostra o resultado.'],
      ],
      'Controller recebe, Model decide, View mostra.',
    ),
  ],
  indep: [
    mc(
      'Qual é uma desvantagem típica dos microsserviços?',
      'Mais complexidade de rede, dados distribuídos e monitoramento',
      [
        ['Não escalam de forma independente', 'Escalar por serviço é justamente uma vantagem.'],
        ['Só funcionam com um único banco de dados', 'Em geral cada serviço tem o seu.'],
      ],
      'Dividir o sistema troca complexidade de código por complexidade de operação.',
    ),
    mc(
      'O que significa "baixo acoplamento"?',
      'As partes dependem pouco umas das outras',
      [
        ['Todas as classes conhecem todas as outras', 'Isso é alto acoplamento.'],
        ['O sistema tem poucas classes', 'Acoplamento é dependência, não quantidade.'],
      ],
      'Mudar uma parte não deve quebrar as outras.',
    ),
  ],
  desafio: programaJs(
    'Escreva violacoes(dependencias): cada dependência é [origem, destino], com camadas "apresentacao", "negocio" e "dados". A regra é que cada camada só pode chamar a imediatamente abaixo (apresentacao→negocio, negocio→dados). Devolva a lista de dependências que violam a regra, na ordem recebida.',
    'function violacoes(dependencias) {\n  // seu código aqui\n}',
    'function violacoes(dependencias) {\n  const permitidas = new Set(["apresentacao>negocio", "negocio>dados"]);\n  return dependencias.filter(([a, b]) => !permitidas.has(a + ">" + b));\n}',
    'violacoes',
    [
      {
        argumentos: [
          [
            ['apresentacao', 'negocio'],
            ['negocio', 'dados'],
          ],
        ],
        esperado: [],
      },
      {
        argumentos: [
          [
            ['apresentacao', 'dados'],
            ['negocio', 'dados'],
          ],
        ],
        esperado: [['apresentacao', 'dados']],
      },
      {
        argumentos: [
          [
            ['dados', 'negocio'],
            ['negocio', 'apresentacao'],
          ],
        ],
        esperado: [
          ['dados', 'negocio'],
          ['negocio', 'apresentacao'],
        ],
      },
      { argumentos: [[]], esperado: [] },
    ],
    ['Monte o conjunto das dependências permitidas.', 'Filtre as que não estão nele.'],
    'Verificar dependências proibidas é como ferramentas de arquitetura protegem as camadas.',
  ),
  rec: [
    associar(
      'Associe a camada à responsabilidade.',
      [
        ['Apresentação', 'Telas e API'],
        ['Negócio', 'Regras e cálculos'],
        ['Dados', 'Acesso ao banco'],
        ['Controlador', 'Recebe a ação e coordena no MVC'],
      ],
      'Cada camada tem um papel.',
    ),
    completar(
      'Complete: as regras de negócio ficam na camada de ___.',
      'camada de ___',
      [
        {
          aceitas: ['negocio', 'negócio', 'dominio', 'domínio'],
          feedback: 'Negócio (ou domínio).',
        },
      ],
      'Negócio.',
    ),
  ],
  explique: {
    enunciado:
      'Explique o que são camadas numa arquitetura e por que a tela não deve acessar o banco direto.',
    modelo:
      'Camadas separam o sistema em apresentação, negócio e dados, e cada uma só chama a de baixo. Assim as regras ficam num lugar só, o banco pode mudar sem mexer na tela e cada parte pode ser testada isoladamente.',
    rubrica: ['Citou as camadas', 'Explicou a regra de chamadas', 'Justificou a separação'],
  },
  resumo: [
    'Arquitetura = partes e regras de comunicação.',
    'Camadas: apresentação, negócio, dados.',
    'Baixo acoplamento, alta coesão.',
    'Comece simples (monolito modular).',
  ],
  cards: [
    ['O que é MVC?', 'Modelo, Visão e Controlador.'],
    ['Monolito?', 'Sistema num único programa.'],
    ['Microsserviço?', 'Serviço pequeno e independente com função própria.'],
    ['ADR?', 'Registro de uma decisão de arquitetura.'],
  ],
  conexoes: {
    disciplinas: [
      'POO: composição e injeção de dependência sustentam as camadas.',
      'Infraestrutura: containers e nuvem para implantar serviços.',
      'Redes: comunicação entre serviços por HTTP e filas.',
    ],
    profissional:
      'Arquitetos e engenheiros sêniores registram e defendem decisões de arquitetura; boa parte do trabalho é conter acoplamento.',
  },
});
