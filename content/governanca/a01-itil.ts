import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const gv01 = montar({
  id: 'governanca.m01.a01',
  titulo: 'ITIL e gestão de serviços de TI',
  objetivo:
    'Entender TI como serviço e diferenciar incidente, problema e mudança, definindo prioridade por impacto e urgência.',
  pre: ['sio.m01.a01'],
  min: 30,
  diag: mc(
    'A internet de um setor caiu. Restabelecer o acesso rápido é...',
    'Tratar um incidente',
    [
      [
        'Tratar um problema',
        'Problema é a causa raiz, investigada depois de restabelecer o serviço.',
      ],
      ['Fazer uma mudança planejada', 'Mudança é uma alteração planejada, não uma queda.'],
    ],
    'Primeiro volta ao ar; depois se investiga a causa.',
  ),
  simples: {
    titulo: 'TI como serviço, não como máquina',
    texto:
      '**ITIL** é um conjunto de boas práticas para gerir serviços de TI: o foco é o valor que a TI entrega às pessoas, não só os equipamentos.\n\n- **Incidente:** algo parou ou degradou. Objetivo: restabelecer o serviço o mais rápido possível.\n- **Problema:** a causa raiz de um ou mais incidentes. Objetivo: eliminar a causa.\n- **Mudança:** alteração planejada e autorizada, com risco avaliado.\n- **Requisição:** pedido comum, como instalar um programa ou criar um acesso.',
    essencial: 'Incidente restabelece, problema elimina a causa, mudança altera com controle.',
    guiado:
      'Para classificar um chamado:\n1. Algo que funcionava parou? Incidente.\n2. Os incidentes se repetem? Abra um problema para achar a causa.\n3. É um pedido normal de rotina? Requisição.\n4. Vai alterar o ambiente? Mudança, com aprovação.',
    tecnico:
      'O ITIL 4 organiza a gestão de serviços em um sistema de valor e em práticas, entre elas gerenciamento de incidentes, de problemas, habilitação de mudanças e central de serviços. A prioridade de um incidente costuma vir do cruzamento entre **impacto** (quantos e o quê é afetado) e **urgência** (quão rápido precisa voltar).',
  },
  analogia: {
    titulo: 'Hospital',
    texto:
      'Incidente é o pronto-socorro: estabiliza o paciente agora. Problema é a investigação: por que tantos pacientes chegam com a mesma queixa? Mudança é uma cirurgia agendada: planejada, com autorização e plano de volta.',
    limites: 'Em TI é possível reverter algumas mudanças; na saúde nem sempre.',
  },
  demo: {
    titulo: 'Prioridade por impacto e urgência',
    instrucoes: 'Execute e troque o impacto e a urgência (de 1 a 3) para ver a prioridade mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const impacto = 3;\nconst urgencia = 2;\nconst soma = impacto + urgencia;\nconst prioridade = soma >= 5 ? "P1" : soma === 4 ? "P2" : soma === 3 ? "P3" : "P4";\nconsole.log("impacto", impacto, "urgência", urgencia, "→", prioridade);',
    },
  },
  tecnica: {
    titulo: 'Boa prática no atendimento',
    texto:
      '**Registrar** todo chamado, **classificar** (incidente, requisição, mudança), **priorizar** com impacto e urgência, **escalar** quando passa do prazo e **encerrar** só com a confirmação do usuário. Incidentes repetidos viram um problema.',
  },
  diagrama: {
    titulo: 'Do incidente ao problema',
    nos: [
      { forma: 'inicio', texto: 'Serviço parou: incidente' },
      { forma: 'passo', texto: 'Contorna e restabelece' },
      { forma: 'decisao', texto: 'Vai se repetir?' },
      { forma: 'fim', texto: 'Sim: abre um problema e elimina a causa' },
    ],
    descricao: 'Primeiro restabelece o serviço; depois, se for recorrente, ataca a causa.',
  },
  exemplo: {
    titulo: 'Classificando chamados',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const chamado = { parou: true, repete: false };\nlet tipo = "requisição";\nif (chamado.parou) tipo = "incidente";\nif (chamado.parou && chamado.repete) tipo = "problema";\nconsole.log(tipo);',
    },
    comentarios: [
      { linha: 2, texto: 'Padrão: um pedido comum.' },
      { linha: 3, texto: 'Se algo parou, é incidente.' },
      { linha: 4, texto: 'Se parou e se repete, investigue a causa.' },
    ],
  },
  extra: {
    contexto:
      'Nas empresas grandes, milhares de chamados passam pela central de serviços. Sem um padrão de classificação e prioridade, tudo vira "urgente" e nada é resolvido.',
    fundamentos:
      '**Valor:** o serviço existe para entregar resultado ao usuário.\n\n**Central de serviços (service desk):** ponto único de contato.\n\n**Escalonamento:** o chamado sobe de nível (N1, N2, N3) quando o nível atual não resolve.\n\n**Base de conhecimento:** soluções registradas para reaproveitar.\n\n**Mudança emergencial:** alteração urgente, com aprovação acelerada, para corrigir um incidente grave.',
    casos:
      '**Caso 1: lentidão recorrente.** Dez incidentes de lentidão no mesmo horário viram um problema: a causa era um backup mal agendado.\n\n**Caso 2: atualização de servidor.** É uma mudança: janela combinada, plano de volta e aviso aos usuários.\n\n**Caso 3: pedido de acesso.** É uma requisição com fluxo de aprovação, não um incidente.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const parou = true;\nconst repete = true;\nconsole.log(parou && repete ? "problema" : "incidente");',
      ['problema'],
      'Parou e se repete: vale investigar a causa raiz.',
      [
        {
          resposta: 'incidente',
          feedback: 'Como se repete, a causa raiz precisa de investigação.',
        },
      ],
      [],
      'javascript',
    ),
    mc(
      'Qual é a meta principal de tratar um incidente?',
      'Restabelecer o serviço o mais rápido possível',
      [
        ['Achar o culpado', 'Governança não busca culpados; busca restabelecer e prevenir.'],
        [
          'Documentar a causa raiz antes de qualquer ação',
          'A causa raiz é trabalho do problema, depois.',
        ],
      ],
      'Pense no pronto-socorro.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const soma = 1 + 2;\nconsole.log(soma >= 5 ? "P1" : "outra");',
      ['outra'],
      'A soma é 3, menor que 5.',
      [{ resposta: 'P1', feedback: 'P1 exige soma 5 ou mais.' }],
      [],
      'javascript',
    ),
    mc(
      'Instalar uma nova versão de um sistema em produção, em horário combinado, é...',
      'Uma mudança',
      [
        ['Um incidente', 'Nada quebrou; a alteração é planejada.'],
        ['Uma requisição de rotina', 'Altera o ambiente, então exige controle de mudança.'],
      ],
      'É uma alteração planejada e autorizada.',
    ),
  ],
  desafio: programaJs(
    'Escreva prioridade(impacto, urgencia): impacto e urgência vão de 1 (baixo) a 3 (alto). Some os dois e devolva "P1" se a soma for 5 ou mais, "P2" se for 4, "P3" se for 3 e "P4" se for 2.',
    'function prioridade(impacto, urgencia) {\n  // seu código aqui\n}',
    'function prioridade(impacto, urgencia) {\n  const s = impacto + urgencia;\n  if (s >= 5) return "P1";\n  if (s === 4) return "P2";\n  if (s === 3) return "P3";\n  return "P4";\n}',
    'prioridade',
    [
      { argumentos: [3, 3], esperado: 'P1' },
      { argumentos: [3, 2], esperado: 'P1' },
      { argumentos: [2, 2], esperado: 'P2' },
      { argumentos: [1, 2], esperado: 'P3' },
      { argumentos: [1, 1], esperado: 'P4' },
    ],
    [
      'Some impacto e urgência.',
      'Teste do maior para o menor: 5 ou mais, depois 4, depois 3.',
      'O que sobrar é P4.',
    ],
    'Esta é uma matriz simplificada; cada empresa define a sua própria matriz de prioridade.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Incidente', 'Algo parou e precisa voltar'],
        ['Problema', 'Causa raiz de incidentes'],
        ['Mudança', 'Alteração planejada e autorizada'],
        ['Requisição', 'Pedido de rotina'],
      ],
      'Cada tipo de chamado tem um tratamento.',
    ),
    completar(
      'Complete: a prioridade de um incidente combina impacto e ___.',
      'prioridade = impacto + ___',
      [
        {
          aceitas: ['urgencia', 'urgência'],
          feedback: 'Impacto e urgência formam a matriz de prioridade.',
        },
      ],
      'Quão rápido precisa voltar.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre incidente e problema com um exemplo.',
    modelo:
      'Incidente é uma interrupção que precisa ser restabelecida rápido, como a internet cair. Problema é a causa raiz de incidentes, como um cabo ruim que causa quedas repetidas. Corrige-se o incidente para voltar ao ar e investiga-se o problema para não acontecer de novo.',
    rubrica: ['Definiu incidente', 'Definiu problema', 'Deu um exemplo'],
  },
  resumo: [
    'ITIL: boas práticas para gerir serviços de TI.',
    'Incidente: restabelecer; problema: eliminar a causa.',
    'Mudança: alteração planejada e autorizada.',
    'Prioridade = impacto e urgência.',
  ],
  cards: [
    ['O que é ITIL?', 'Boas práticas de gestão de serviços de TI.'],
    ['Incidente x problema?', 'Incidente restabelece; problema elimina a causa raiz.'],
    ['O que é mudança?', 'Alteração planejada, avaliada e autorizada.'],
    ['Como se define prioridade?', 'Impacto e urgência.'],
  ],
  conexoes: {
    disciplinas: [
      'Suporte: triagem e escalonamento de chamados.',
      'Engenharia de Software: gestão de mudanças e releases.',
      'Cibersegurança: resposta a incidentes de segurança.',
    ],
    profissional:
      'Analistas de suporte e de infraestrutura trabalham todos os dias com incidentes, requisições e mudanças.',
  },
});
