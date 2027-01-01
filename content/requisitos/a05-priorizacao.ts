import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const rq5 = montar({
  id: 'requisitos.m01.a05',
  titulo: 'Priorização, rastreabilidade e mudanças',
  objetivo:
    'Priorizar requisitos por valor e esforço, usar MoSCoW, rastrear requisitos e controlar mudanças.',
  pre: ['requisitos.m01.a04'],
  min: 35,
  simples: {
    titulo: 'Nem tudo cabe: escolher o que fazer primeiro',
    texto:
      "Quase sempre há **mais pedidos do que tempo**. Priorizar é decidir **o que fazer primeiro** com critério.\n\n- **MoSCoW:** **M**ust (deve), **S**hould (deveria), **C**ould (poderia), **W**on't (não agora).\n- **Valor x esforço:** alto valor com baixo esforço vem primeiro.\n- **Risco** e **dependências** também pesam.\n\n**Rastreabilidade** liga cada requisito à **origem** (quem pediu), ao **projeto**, ao **código** e ao **teste**. Assim se sabe o que será afetado por uma mudança.\n\n**Gestão de mudanças:** toda mudança é registrada, avaliada (impacto em prazo, custo e risco), aprovada por quem decide e comunicada.",
    essencial:
      'Priorize por valor, esforço e risco (MoSCoW). Rastreie origem e testes. Controle mudanças com avaliação de impacto.',
    guiado:
      'Para cada pedido novo: 1) qual o valor? 2) qual o esforço? 3) o que depende dele? 4) o que será afetado? 5) quem aprova?',
    tecnico:
      'A **matriz de rastreabilidade** relaciona requisito, origem, componente e caso de teste: mostra **cobertura** e **impacto**. **Baseline** é a versão aprovada dos requisitos; mudanças passam por um processo (**comitê de mudanças** em projetos formais, **refinamento do backlog** em ágeis). O **escopo** deve ser protegido do *scope creep* (crescimento sem controle). **Requisitos mudam**: o objetivo é mudar **com consciência**, não impedir mudanças.',
  },
  analogia: {
    titulo: 'A mala de viagem',
    texto:
      "Na mala cabe só uma parte: **documentos** (Must), **roupa** (Should), **livro** (Could), **bicicleta** (Won't). Cada item novo exige tirar outro, ou trocar de mala (mais prazo e custo).",
    limites:
      'Valor é relativo: o que é essencial para uma área pode ser luxo para outra, por isso a decisão deve ser compartilhada.',
  },
  demo: {
    titulo: 'Valor sobre esforço',
    instrucoes: 'Execute e mude valores e esforços.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = [["Relatorio", 8, 2], ["Exportar PDF", 4, 4], ["Tema escuro", 2, 3]];\nitens.sort((a, b) => b[1] / b[2] - a[1] / a[2]);\nfor (const i of itens) console.log(i[0] + ": " + (i[1] / i[2]).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Processo de mudança',
    texto:
      '1. **Registrar** o pedido.\n2. **Analisar o impacto** (prazo, custo, risco, testes).\n3. **Decidir** com quem tem autoridade.\n4. **Atualizar** requisitos e rastreabilidade.\n5. **Comunicar** todos os envolvidos.',
  },
  diagrama: {
    titulo: 'Um pedido de mudança',
    nos: [
      { forma: 'inicio', texto: 'Chega um pedido de mudança' },
      { forma: 'passo', texto: 'Avaliar o impacto em prazo, custo, risco e testes' },
      { forma: 'decisao', texto: 'Quem decide aprova?' },
      { forma: 'fim', texto: 'Sim: atualizar requisitos e comunicar. Não: registrar o motivo' },
    ],
    descricao: 'Toda mudança deixa rastro.',
  },
  exemplo: {
    titulo: 'Mini matriz de rastreabilidade',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Requisito | Origem        | Componente       | Caso de teste   (FICTÍCIO)\nRF01      | Atendimento   | tela_abertura    | CT-001, CT-002\nRF02      | Atendimento   | tela_encerrar    | CT-003\nRNF01     | TI            | carga_tela       | CT-010',
    },
    comentarios: [
      { linha: 1, texto: 'Colunas da matriz.' },
      { linha: 2, texto: 'Cada requisito tem origem.' },
      { linha: 4, texto: 'Requisitos não funcionais também têm teste.' },
    ],
  },
  explique: {
    enunciado:
      'Explique por que rastrear requisitos e analisar o impacto antes de aceitar uma mudança.',
    modelo:
      'A rastreabilidade mostra de onde o requisito veio e o que depende dele (código e testes). Assim dá para avaliar prazo, custo e risco antes de aceitar a mudança, evitando efeitos colaterais e escopo descontrolado.',
    rubrica: ['Explicou a rastreabilidade', 'Citou impacto', 'Citou controle do escopo'],
  },
  resumo: [
    'Priorize por valor, esforço, risco e dependências.',
    "MoSCoW: Must, Should, Could, Won't.",
    'Rastreabilidade liga origem, requisito, código e teste.',
    'Mudanças: registrar, analisar impacto, decidir, comunicar.',
  ],
  cards: [
    ['MoSCoW?', 'Método de priorização em 4 níveis.'],
    ['Baseline?', 'Versão aprovada dos requisitos.'],
    ['Scope creep?', 'Escopo crescendo sem controle.'],
    ['Matriz de rastreabilidade?', 'Relaciona requisito, origem e teste.'],
  ],
  conexoes: {
    disciplinas: [
      'Gestão de projetos: escopo, prazo e custo.',
      'Testes: cobertura de requisitos.',
      'DevOps: entrega contínua em pequenas partes.',
    ],
    profissional:
      'Saber negociar prioridades é uma das habilidades mais valorizadas em análise de sistemas e de negócios.',
  },
  diag: mc(
    'Na técnica MoSCoW, o que significa "Must have"?',
    'Requisito obrigatório: sem ele a entrega não faz sentido',
    [
      ['Requisito desejável, que pode ficar para depois', 'Esse seria Should ou Could.'],
      ['Requisito que não será feito nesta entrega', "Esse é o Won't have."],
    ],
    'Must = indispensável.',
    1,
  ),
  guiado: [
    prever(
      'Qual item aparece primeiro?',
      'const i = [["A", 8, 2], ["B", 4, 4]];\ni.sort((a, b) => b[1] / b[2] - a[1] / a[2]);\nconsole.log(i[0][0]);',
      ['A'],
      'A tem 8/2 = 4; B tem 4/4 = 1.',
      [{ resposta: 'B', feedback: 'B tem a menor razão valor/esforço.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é scope creep?',
      'Crescimento do escopo sem controle',
      [
        ['Redução planejada do escopo do projeto', 'É o contrário.'],
        ['Um tipo de teste de desempenho', 'Não tem relação.'],
      ],
      'Mudanças precisam passar pelo controle.',
      2,
    ),
  ],
  indep: [
    mc(
      'Para que serve a rastreabilidade?',
      'Saber origem, impacto e testes de cada requisito',
      [
        ['Aumentar a velocidade de execução do sistema', 'Não tem efeito no desempenho.'],
        ['Substituir a necessidade de reuniões', 'Não substitui conversas.'],
      ],
      'Mostra o que uma mudança afeta.',
      1,
    ),
    mc(
      'Qual requisito fica para depois em uma entrega que já está cheia?',
      'Should ou Could, conforme o valor',
      [
        ['Must, porque é obrigatório', 'Must não deve ser adiado.'],
        ['Todos os requisitos, pois nada cabe', 'Must continua necessário.'],
      ],
      'Priorize o essencial.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva priorizar(itens). Cada item é [nome, valor, esforco]. Devolva a lista de nomes ordenada da maior para a menor razão valor/esforço.',
    'function priorizar(itens) {\n  // seu código aqui\n}',
    'function priorizar(itens) {\n  const c = [...itens];\n  c.sort((a, b) => b[1] / b[2] - a[1] / a[2]);\n  return c.map((i) => i[0]);\n}',
    'priorizar',
    [
      {
        argumentos: [
          [
            ['Relatorio', 8, 2],
            ['PDF', 4, 4],
            ['Tema', 2, 3],
          ],
        ],
        esperado: ['Relatorio', 'PDF', 'Tema'],
      },
      {
        argumentos: [
          [
            ['A', 1, 1],
            ['B', 9, 3],
          ],
        ],
        esperado: ['B', 'A'],
      },
      { argumentos: [[]], esperado: [] },
    ],
    [
      'Calcule valor / esforço para cada item.',
      'Ordene do maior para o menor e devolva só os nomes.',
    ],
    'É a base de uma priorização simples por retorno.',
  ),
  rec: [
    associar(
      'Associe a sigla ao significado.',
      [
        ['Must', 'Obrigatório'],
        ['Should', 'Importante, mas adiável'],
        ['Could', 'Desejável'],
        ["Won't", 'Fora desta entrega'],
      ],
      'MoSCoW ordena a importância.',
    ),
    ordenar(
      'Ordene o tratamento de uma mudança.',
      [
        'Registrar o pedido',
        'Analisar o impacto',
        'Decidir com quem tem autoridade',
        'Atualizar e comunicar',
      ],
      'Sem pular o impacto.',
    ),
  ],
});
