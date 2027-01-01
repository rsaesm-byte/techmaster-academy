import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const rq1 = montar({
  id: 'requisitos.m01.a01',
  titulo: 'O que são requisitos',
  objetivo:
    'Definir requisito, diferenciar funcionais e não funcionais e identificar as partes interessadas de um projeto.',
  pre: ['javascript.m03.a05'],
  min: 30,
  simples: {
    titulo: 'Antes de construir, combinar o que construir',
    texto:
      'Um **requisito** é uma necessidade que o sistema precisa atender. A **engenharia de requisitos** descobre, escreve, valida e gerencia essas necessidades, para que todos entendam a mesma coisa antes de programar.\n\n- **Requisito funcional (RF):** o que o sistema **faz** (cadastrar cliente, emitir nota).\n- **Requisito não funcional (RNF):** **como** ele faz: desempenho, segurança, usabilidade, disponibilidade.\n- **Regra de negócio:** uma política da empresa (desconto máximo de 10%).\n- **Restrição:** algo imposto (usar o banco já contratado).\n\nAs **partes interessadas (stakeholders)** são quem é afetado: usuários, clientes, gestores, TI, área jurídica.',
    essencial:
      'Requisito é a necessidade combinada. RF: o que faz. RNF: como faz. Stakeholders: quem é afetado.',
    guiado:
      'Para cada frase: 1) descreve uma função ou uma qualidade? 2) é regra da empresa? 3) quem pediu? 4) como vamos saber que foi atendida?',
    tecnico:
      'Requisitos vêm em **níveis**: de **negócio** (por que o projeto existe), de **usuário** (o que as pessoas precisam fazer) e de **sistema** (o que o software deve fazer). Problemas de requisitos são uma das maiores causas de falhas em projetos: **ambiguidade**, **omissão**, **mudança sem controle** e **falta de envolvimento** dos usuários. Por isso a engenharia de requisitos é **contínua**, não uma fase única.',
  },
  analogia: {
    titulo: 'A planta da casa',
    texto:
      'Antes de levantar paredes, o engenheiro combina com a família **quantos quartos** (funcional), **se a casa será silenciosa e segura** (não funcional) e **quanto pode gastar** (restrição). Construir sem essa conversa leva a reformas caras.',
    limites:
      'Diferente de uma casa, o software muda com o uso: os requisitos precisam ser revisados durante o projeto.',
  },
  demo: {
    titulo: 'Classificando requisitos',
    instrucoes: 'Execute, troque os tipos e observe a contagem mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const lista = [\n  { texto: "Cadastrar cliente", tipo: "RF" },\n  { texto: "Resposta em ate 2 segundos", tipo: "RNF" },\n  { texto: "Emitir relatorio mensal", tipo: "RF" },\n  { texto: "Senha com 10 caracteres ou mais", tipo: "RNF" },\n];\nconst rf = lista.filter((r) => r.tipo === "RF").length;\nconsole.log("RF:" + rf + " RNF:" + (lista.length - rf));',
    },
  },
  tecnica: {
    titulo: 'Roteiro de levantamento inicial',
    texto:
      '1. Descubra o **problema** e o **objetivo** do projeto.\n2. Liste as **partes interessadas**.\n3. Anote o que cada uma **precisa** (não só o que pede).\n4. Separe **funcionais**, **não funcionais**, **regras** e **restrições**.\n5. Confirme com as pessoas antes de seguir.',
  },
  diagrama: {
    titulo: 'Do problema ao requisito',
    nos: [
      { forma: 'inicio', texto: 'Existe um problema ou uma oportunidade' },
      { forma: 'passo', texto: 'Identificar as partes interessadas e suas necessidades' },
      { forma: 'passo', texto: 'Escrever e classificar os requisitos' },
      { forma: 'fim', texto: 'Validar com as pessoas e registrar para o projeto' },
    ],
    descricao: 'Escreva, confirme e só depois construa.',
  },
  exemplo: {
    titulo: 'Requisitos de um cadastro',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Sistema: controle de chamados (FICTÍCIO)\nRF01  O sistema deve permitir abrir um chamado com título e descrição.\nRF02  O sistema deve permitir encerrar um chamado.\nRNF01 A tela de abertura deve carregar em até 2 segundos.\nRN01  Chamado encerrado não pode ser reaberto após 30 dias.',
    },
    comentarios: [
      { linha: 2, texto: 'Requisito funcional.' },
      { linha: 4, texto: 'Requisito não funcional mensurável.' },
      { linha: 5, texto: 'Regra de negócio da empresa.' },
    ],
  },
  explique: {
    enunciado:
      'Explique a diferença entre requisito funcional e não funcional, com um exemplo de cada.',
    modelo:
      'Requisito funcional descreve o que o sistema faz, como emitir um relatório mensal. Requisito não funcional descreve uma qualidade de como ele faz, como responder em até 2 segundos ou exigir senhas fortes.',
    rubrica: ['Definiu funcional', 'Definiu não funcional', 'Deu exemplos coerentes'],
  },
  resumo: [
    'Requisito é uma necessidade que o sistema deve atender.',
    'RF: o que faz; RNF: como faz.',
    'Regras de negócio e restrições também entram no escopo.',
    'Stakeholders são todos os afetados pelo sistema.',
  ],
  cards: [
    ['O que é RNF?', 'Qualidade do sistema: desempenho, segurança etc.'],
    ['Stakeholder?', 'Pessoa ou área afetada pelo sistema.'],
    ['Regra de negócio?', 'Política da empresa.'],
    ['Restrição?', 'Limite imposto à solução.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: o requisito é a primeira etapa do ciclo.',
      'Testes: todo requisito precisa ser verificável.',
      'Banco de Dados: requisitos de dados viram modelos.',
    ],
    profissional:
      'Analistas de sistemas e de negócio passam boa parte do tempo levantando, escrevendo e validando requisitos.',
  },
  diag: mc(
    'Qual destes é um requisito não funcional?',
    'O sistema deve responder às consultas em até 2 segundos',
    [
      ['O sistema deve permitir cadastrar clientes', 'Isso descreve uma função do sistema.'],
      ['O sistema deve emitir o relatório de vendas mensal', 'Também é uma função.'],
    ],
    'Não funcional descreve qualidade: desempenho, segurança, usabilidade.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const t = ["RF", "RNF", "RF"];\nconsole.log(t.filter((x) => x === "RF").length);',
      ['2'],
      'Há dois itens RF na lista.',
      [{ resposta: '3', feedback: 'Um dos três é RNF.' }],
      [],
      'javascript',
    ),
    mc(
      '"O sistema deve ser fácil de usar" é um bom requisito?',
      'Não: é vago e difícil de medir ou testar',
      [
        [
          'Sim, porque descreve a qualidade desejada pelo usuário',
          'Precisa ser mensurável para ser útil.',
        ],
        ['Sim, desde que o gerente tenha aprovado a frase', 'Aprovar não resolve a ambiguidade.'],
      ],
      'Bons requisitos são claros e verificáveis.',
      2,
    ),
  ],
  indep: [
    mc(
      'Quem são as partes interessadas de um sistema?',
      'Todas as pessoas e áreas afetadas por ele ou que o influenciam',
      [
        [
          'Somente os programadores que vão construir o sistema',
          'Usuários, clientes e gestores também são afetados.',
        ],
        ['Somente quem pagou pelo projeto', 'Há outros afetados.'],
      ],
      'Ouça todas as partes relevantes.',
      1,
    ),
    mc(
      'Qual é um exemplo de restrição?',
      'O sistema deve usar o banco de dados que a empresa já possui',
      [
        ['O sistema deve gerar relatórios em PDF', 'Isso é um requisito funcional.'],
        [
          'Os usuários precisam aprovar as entregas',
          'Isso é um processo, não uma restrição técnica.',
        ],
      ],
      'Restrição limita as soluções possíveis.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva contarTipos(tipos). Receba uma lista com "RF" e "RNF" e devolva o texto "RF:X RNF:Y" com as quantidades.',
    'function contarTipos(tipos) {\n  // seu código aqui\n}',
    'function contarTipos(tipos) {\n  const rf = tipos.filter((t) => t === "RF").length;\n  return "RF:" + rf + " RNF:" + (tipos.length - rf);\n}',
    'contarTipos',
    [
      { argumentos: [['RF', 'RNF', 'RF']], esperado: 'RF:2 RNF:1' },
      { argumentos: [[]], esperado: 'RF:0 RNF:0' },
      { argumentos: [['RNF', 'RNF']], esperado: 'RF:0 RNF:2' },
    ],
    ['Use filter para contar os RF.', 'RNF = total - RF.'],
    'Contar por tipo é o começo de qualquer análise de escopo.',
  ),
  rec: [
    associar(
      'Associe o tipo ao exemplo.',
      [
        ['Funcional', 'Emitir nota fiscal'],
        ['Não funcional', 'Responder em até 2 segundos'],
        ['Regra de negócio', 'Desconto máximo de 10%'],
        ['Restrição', 'Usar o banco já contratado'],
      ],
      'Cada tipo tem um papel no projeto.',
    ),
    ordenar(
      'Ordene o levantamento inicial.',
      [
        'Entender o problema e o objetivo',
        'Identificar as partes interessadas',
        'Escrever e classificar os requisitos',
        'Validar com as pessoas',
      ],
      'Primeiro entender, depois escrever e validar.',
    ),
  ],
});
