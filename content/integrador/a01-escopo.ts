import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ig01 = montar({
  id: 'integrador.m01.a01',
  titulo: 'Escolher o problema e priorizar o escopo',
  objetivo:
    'Escolher um problema real, definir um escopo pequeno e priorizar funcionalidades por valor e esforço.',
  pre: ['projetos.m01.a01', 'carreira.m01.a01'],
  min: 30,
  diag: mc(
    'Qual destes é um bom primeiro projeto integrador?',
    'Resolver um problema real e pequeno que você consegue terminar em poucas semanas',
    [
      ['Criar uma rede social completa', 'Grande demais: o projeto não termina.'],
      [
        'Copiar um aplicativo famoso por inteiro',
        'Não mostra o seu raciocínio nem resolve um problema seu.',
      ],
    ],
    'Pequeno, real e terminável.',
  ),
  simples: {
    titulo: 'Fazer pouco, mas fazer inteiro',
    texto:
      'O **projeto integrador** junta o que você aprendeu em algo que funciona de ponta a ponta: um problema, um sistema simples e uma apresentação.\n\nPara terminar, **reduza o escopo**:\n1. Escolha um **problema real** que você conhece de perto.\n2. Liste as funcionalidades possíveis.\n3. **Priorize** pelo valor para o usuário dividido pelo esforço.\n4. Faça primeiro só o que for essencial (o MVP) e deixe o resto para depois.',
    essencial: 'Um projeto pequeno e terminado vale mais do que um grande e abandonado.',
    guiado:
      'Para definir o escopo:\n1. Escreva o problema em uma frase.\n2. Descreva quem sofre com ele.\n3. Liste de 8 a 12 funcionalidades.\n4. Dê uma nota de valor e uma de esforço (1 a 5) a cada uma.\n5. Escolha as de maior valor ÷ esforço até caber em 3 a 4 semanas.',
    tecnico:
      'Técnicas de priorização: valor ÷ esforço, MoSCoW (deve, deveria, poderia, não agora), matriz impacto × esforço e Kano. O escopo do MVP deve caber em um ciclo curto e ser testável com pessoas reais. Registre o que ficou fora em um backlog para decisões futuras: isso evita o scope creep sem descartar ideias.',
  },
  analogia: {
    titulo: 'Mala de viagem',
    texto:
      'Você não leva o guarda-roupa inteiro: escolhe o que tem mais utilidade por espaço ocupado. O restante fica em casa (o backlog). Uma mala bem escolhida torna a viagem possível.',
    limites: 'No projeto, o "espaço" é o seu tempo, que pode ser menor do que você imagina.',
  },
  demo: {
    titulo: 'Valor por esforço',
    instrucoes: 'Execute e mude o esforço da "Exportar PDF" para 1 para ver a ordem mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = [\n  { nome: "Cadastro", valor: 5, esforco: 2 },\n  { nome: "Relatório", valor: 4, esforco: 3 },\n  { nome: "Exportar PDF", valor: 2, esforco: 4 },\n];\nconst ordem = [...itens].sort((a, b) => b.valor / b.esforco - a.valor / a.esforco);\nconsole.log(ordem.map((i) => i.nome).join(" > "));',
    },
  },
  tecnica: {
    titulo: 'Escopo que cabe no prazo',
    texto:
      'Reserve **20%** do tempo para imprevistos e para o fechamento (testes, README, apresentação). Se o escopo não cabe no tempo restante, **corte funcionalidades**, não a qualidade.',
  },
  diagrama: {
    titulo: 'Do problema ao escopo',
    nos: [
      { forma: 'inicio', texto: 'Problema real escolhido' },
      { forma: 'passo', texto: 'Listar e pontuar funcionalidades' },
      { forma: 'decisao', texto: 'Cabe no prazo?' },
      { forma: 'fim', texto: 'Sim: iniciar o MVP; não: cortar escopo' },
    ],
    descricao: 'Cortar cedo custa menos do que abandonar tarde.',
  },
  exemplo: {
    titulo: 'Cabe no prazo?',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const horasDisponiveis = 40;\nconst reserva = 0.2;\nconst util = horasDisponiveis * (1 - reserva);\nconsole.log("horas para construir:", util);',
    },
    comentarios: [{ linha: 3, texto: 'Desconta 20% para imprevistos e fechamento.' }],
  },
  extra: {
    contexto:
      'A maioria dos projetos pessoais para no meio porque começou grande demais. Escolher um problema que você conhece e cortar o escopo é o que faz o projeto chegar ao fim.',
    fundamentos:
      '**Problema real:** algo que alguém de verdade enfrenta.\n\n**MVP:** a menor versão útil.\n\n**Valor ÷ esforço:** forma simples de priorizar.\n\n**MoSCoW:** deve, deveria, poderia e não agora.\n\n**Backlog:** lista do que ficou para depois.',
    casos:
      '**Caso 1: ideia gigante.** "Um ERP completo" vira "controle de estoque de uma loja pequena".\n\n**Caso 2: só o que é divertido.** O time faz o visual e esquece o cadastro, que era o essencial.\n\n**Caso 3: sem reserva.** Sem folga, um imprevisto elimina o fechamento do projeto.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(5 / 2);',
      ['2.5'],
      '5 dividido por 2 dá 2,5.',
      [{ resposta: '2', feedback: 'A divisão em JavaScript não é inteira.' }],
      [],
      'javascript',
    ),
    mc(
      'O que fazer com as funcionalidades que não cabem no prazo?',
      'Guardar no backlog para o futuro',
      [
        ['Fazer todas mesmo assim, sem testar', 'Isso derruba a qualidade e o prazo.'],
        ['Esquecê-las', 'Registrar no backlog evita perder boas ideias.'],
      ],
      'Cortar não é apagar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(40 * (1 - 0.2));',
      ['32'],
      '20% de 40 é 8; sobram 32.',
      [{ resposta: '8', feedback: '8 é a reserva; o útil é 32.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual critério simples de priorização usa valor e esforço?',
      'Valor dividido por esforço',
      [
        ['Ordem alfabética', 'Não considera a importância.'],
        ['Quem sugeriu primeiro', 'Não mede o benefício.'],
      ],
      'Mais valor com menos esforço sobe na lista.',
    ),
  ],
  desafio: programaJs(
    'Escreva priorizar(itens): recebe uma lista de { nome, valor, esforco } e devolve a lista de nomes ordenada por valor ÷ esforço, do maior para o menor. Em caso de empate, mantém a ordem original. Não altere a lista recebida.',
    'function priorizar(itens) {\n  // seu código aqui\n}',
    'function priorizar(itens) {\n  return itens\n    .map((x, i) => ({ ...x, i, r: x.valor / x.esforco }))\n    .sort((a, b) => b.r - a.r || a.i - b.i)\n    .map((x) => x.nome);\n}',
    'priorizar',
    [
      {
        argumentos: [
          [
            { nome: 'Cadastro', valor: 5, esforco: 2 },
            { nome: 'Relatório', valor: 4, esforco: 3 },
            { nome: 'PDF', valor: 2, esforco: 4 },
          ],
        ],
        esperado: ['Cadastro', 'Relatório', 'PDF'],
      },
      {
        argumentos: [
          [
            { nome: 'A', valor: 2, esforco: 2 },
            { nome: 'B', valor: 3, esforco: 1 },
          ],
        ],
        esperado: ['B', 'A'],
      },
      {
        argumentos: [
          [
            { nome: 'X', valor: 2, esforco: 1 },
            { nome: 'Y', valor: 4, esforco: 2 },
          ],
        ],
        esperado: ['X', 'Y'],
      },
      { argumentos: [[]], esperado: [] },
    ],
    [
      'Calcule valor ÷ esforço de cada item.',
      'Ordene do maior para o menor.',
      'No empate, use a posição original como segundo critério.',
    ],
    'Priorizar com um critério claro transforma uma lista de ideias em um plano que cabe no prazo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['MVP', 'Menor versão útil do produto'],
        ['Backlog', 'Lista do que ficou para depois'],
        ['MoSCoW', 'Método de priorização (deve, deveria, poderia)'],
        ['Scope creep', 'Crescimento descontrolado do escopo'],
      ],
      'Vocabulário de escopo.',
    ),
    completar(
      'Complete: o critério simples de priorização é valor ___ esforço.',
      '// prioridade = valor ___ esforco',
      [{ aceitas: ['/', 'dividido por', 'sobre'], feedback: 'Valor dividido pelo esforço.' }],
      'Valor ÷ esforço.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que reduzir o escopo aumenta a chance de terminar um projeto.',
    modelo:
      'Um escopo menor cabe no tempo disponível, reduz os riscos e permite entregar algo que funciona de ponta a ponta. Priorizando por valor e esforço, o essencial fica pronto primeiro e o restante vai para o backlog, em vez de deixar tudo pela metade.',
    rubrica: [
      'Relacionou escopo menor a terminar no prazo',
      'Citou a priorização (valor e esforço)',
      'Mencionou o backlog ou entregar o essencial',
    ],
  },
  resumo: [
    'Escolha um problema real e pequeno.',
    'Priorize por valor ÷ esforço.',
    'Reserve tempo para imprevistos e fechamento.',
    'O que não cabe vai para o backlog.',
  ],
  cards: [
    ['Bom projeto integrador?', 'Problema real, pequeno e terminável.'],
    ['Como priorizar?', 'Valor dividido pelo esforço.'],
    ['O que é MVP?', 'A menor versão útil.'],
    ['Quanto reservar de folga?', 'Cerca de 20% do tempo.'],
  ],
  conexoes: {
    disciplinas: [
      'Gestão de Projetos: EAP e escopo.',
      'Empreendedorismo: validação e MVP.',
      'Engenharia de Software: requisitos.',
    ],
    profissional:
      'Em qualquer equipe, saber cortar escopo e priorizar é o que separa quem entrega de quem só começa.',
  },
});
