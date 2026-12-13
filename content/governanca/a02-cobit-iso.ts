import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const gv02 = montar({
  id: 'governanca.m01.a02',
  titulo: 'COBIT, ISO 27001 e controles',
  objetivo:
    'Diferenciar governança de gestão, entender o que é um SGSI e conferir controles exigidos contra os implementados.',
  pre: ['governanca.m01.a01'],
  min: 30,
  diag: mc(
    'Quem define a direção e os objetivos da TI e cobra resultados faz...',
    'Governança',
    [
      ['Gestão operacional', 'A gestão executa o plano no dia a dia.'],
      ['Suporte técnico', 'O suporte atende chamados, não define a direção.'],
    ],
    'Governança dirige e monitora; gestão executa.',
  ),
  simples: {
    titulo: 'Quem dirige, quem executa e como provar',
    texto:
      '**Governança:** a direção avalia, define objetivos e monitora a TI.\n**Gestão:** planeja, executa e controla no dia a dia.\n\n**COBIT:** modelo de governança e gestão de TI que liga os objetivos da empresa aos objetivos de TI.\n\n**ISO/IEC 27001:** norma para um **SGSI** (Sistema de Gestão de Segurança da Informação). Ela pede identificar riscos, escolher **controles** e melhorar continuamente. A empresa pode ser certificada por auditoria.',
    essencial:
      'COBIT organiza a governança de TI; a ISO 27001 organiza a segurança da informação e é certificável.',
    guiado:
      'Para aplicar um SGSI:\n1. Defina o escopo (o que será protegido).\n2. Identifique os riscos.\n3. Escolha controles para tratar os riscos.\n4. Implemente e registre evidências.\n5. Meça, audite e melhore (ciclo contínuo).',
    tecnico:
      'A ISO 27001 é a norma de requisitos do SGSI; a ISO 27002 detalha controles. O ciclo PDCA (planejar, fazer, verificar, agir) sustenta a melhoria contínua. Controles podem ser organizacionais, de pessoas, físicos e tecnológicos. A **declaração de aplicabilidade** lista quais controles se aplicam e por quê.',
  },
  analogia: {
    titulo: 'Condomínio',
    texto:
      'A assembleia (governança) decide as regras e o orçamento; o síndico (gestão) executa. A ISO 27001 é como um selo de que o condomínio tem portaria, câmeras e rotinas funcionando e registradas, e que alguém independente conferiu.',
    limites: 'O selo prova que há processo, não que nunca haverá incidente.',
  },
  demo: {
    titulo: 'Conferindo controles',
    instrucoes:
      'Execute e depois adicione "backup" à lista de implementados para ver a lacuna sumir.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const exigidos = ["senha forte", "backup", "criptografia", "log de acesso"];\nconst implementados = ["senha forte", "log de acesso"];\nconst faltam = exigidos.filter((c) => !implementados.includes(c));\nconsole.log("faltam:", faltam.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Evidência importa',
    texto:
      'Em auditoria, "fazemos" não basta: é preciso **evidência** (política, registro, relatório). Controle sem evidência é como se não existisse.',
  },
  diagrama: {
    titulo: 'Ciclo PDCA do SGSI',
    nos: [
      { forma: 'inicio', texto: 'Planejar: riscos e controles' },
      { forma: 'passo', texto: 'Fazer: implementar' },
      { forma: 'passo', texto: 'Verificar: medir e auditar' },
      { forma: 'fim', texto: 'Agir: corrigir e melhorar' },
    ],
    descricao: 'O ciclo se repete: segurança é processo contínuo, não projeto com fim.',
  },
  exemplo: {
    titulo: 'Lista de verificação de controles',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const controles = [\n  { nome: "backup", ok: true },\n  { nome: "criptografia", ok: false },\n];\nconst pendentes = controles.filter((c) => !c.ok);\nconsole.log(pendentes.length);',
    },
    comentarios: [
      { linha: 2, texto: 'Controle com evidência.' },
      { linha: 3, texto: 'Controle ainda não implementado.' },
      { linha: 5, texto: 'Pendências para o plano de ação.' },
    ],
  },
  extra: {
    contexto:
      'Clientes grandes e órgãos exigem que fornecedores comprovem segurança. A ISO 27001 e o COBIT são linguagens comuns para isso.',
    fundamentos:
      '**Política de segurança:** documento que declara as regras.\n\n**Declaração de aplicabilidade:** quais controles se aplicam e por quê.\n\n**Auditoria interna e externa:** conferem se o SGSI funciona.\n\n**Não conformidade:** requisito não atendido, com ação corretiva.',
    casos:
      '**Caso 1: fornecedor.** Uma empresa só contrata quem tem ISO 27001 ou controles equivalentes.\n\n**Caso 2: auditoria.** O auditor pede o registro do último teste de restauração do backup.\n\n**Caso 3: lacuna.** Falta criptografia em notebooks: abre-se um plano de ação com prazo.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const exigidos = ["a", "b", "c"];\nconst feitos = ["a", "c"];\nconsole.log(exigidos.filter((x) => !feitos.includes(x)).length);',
      ['1'],
      'Só "b" está faltando.',
      [{ resposta: '2', feedback: '"a" e "c" foram feitos; falta apenas "b".' }],
      [],
      'javascript',
    ),
    mc(
      'A ISO 27001 trata principalmente de...',
      'Gestão de segurança da informação',
      [
        ['Qualidade de software', 'Isso é de outras normas.'],
        ['Contabilidade da TI', 'A norma foca em segurança da informação.'],
      ],
      'SGSI: Sistema de Gestão de Segurança da Informação.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const controles = [{ ok: true }, { ok: false }, { ok: false }];\nconsole.log(controles.filter((c) => !c.ok).length);',
      ['2'],
      'Dois controles têm ok falso.',
      [{ resposta: '1', feedback: 'Há dois controles com ok falso.' }],
      [],
      'javascript',
    ),
    mc(
      'Na auditoria, o que comprova que um controle funciona?',
      'Evidências registradas',
      [
        ['A palavra do gestor', 'Auditoria exige registro.'],
        ['O tamanho da equipe', 'Não prova o funcionamento do controle.'],
      ],
      'Sem registro, é como se não existisse.',
    ),
  ],
  desafio: programaJs(
    'Escreva controlesFaltantes(exigidos, implementados): devolve a lista dos controles exigidos que ainda não estão em implementados, mantendo a ordem de exigidos.',
    'function controlesFaltantes(exigidos, implementados) {\n  // seu código aqui\n}',
    'function controlesFaltantes(exigidos, implementados) {\n  return exigidos.filter((c) => !implementados.includes(c));\n}',
    'controlesFaltantes',
    [
      {
        argumentos: [
          ['a', 'b', 'c'],
          ['a', 'c'],
        ],
        esperado: ['b'],
      },
      { argumentos: [['x', 'y'], []], esperado: ['x', 'y'] },
      { argumentos: [['x'], ['x']], esperado: [] },
      { argumentos: [[], ['z']], esperado: [] },
    ],
    [
      'Percorra os exigidos.',
      'Guarde apenas os que não aparecem em implementados.',
      'filter e includes resolvem em uma linha.',
    ],
    'Essa lista de lacunas é a base do plano de ação de qualquer auditoria.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Governança', 'Dirige e monitora a TI'],
        ['Gestão', 'Executa e controla no dia a dia'],
        ['SGSI', 'Sistema de gestão de segurança da informação'],
        ['Evidência', 'Registro que prova um controle'],
      ],
      'Cada termo tem seu papel.',
    ),
    completar(
      'Complete: o ciclo de melhoria contínua da ISO se chama ___ (planejar, fazer, verificar, agir).',
      'ciclo = "___"',
      [{ aceitas: ['pdca', 'PDCA'], feedback: 'PDCA: Plan, Do, Check, Act.' }],
      'Quatro letras.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre governança e gestão de TI e o papel da ISO 27001.',
    modelo:
      'Governança define a direção, os objetivos e monitora os resultados; a gestão planeja e executa no dia a dia. A ISO 27001 define como manter um sistema de gestão de segurança da informação, com riscos, controles e melhoria contínua, e pode ser certificada por auditoria.',
    rubrica: [
      'Diferenciou governança e gestão',
      'Explicou o SGSI',
      'Citou riscos, controles ou melhoria contínua',
    ],
  },
  resumo: [
    'Governança dirige; gestão executa.',
    'COBIT liga objetivos do negócio aos da TI.',
    'ISO 27001: SGSI certificável.',
    'Controle sem evidência não conta.',
  ],
  cards: [
    ['O que é COBIT?', 'Modelo de governança e gestão de TI.'],
    ['O que é SGSI?', 'Sistema de gestão de segurança da informação.'],
    ['O que é PDCA?', 'Planejar, fazer, verificar e agir.'],
    ['Por que registrar evidências?', 'Auditores só aceitam o que está comprovado.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: tríade CIA e controles técnicos.',
      'Infraestrutura: backup, redundância e continuidade.',
      'Engenharia de Software: processos e qualidade.',
    ],
    profissional:
      'Consultores e analistas de conformidade preparam empresas para auditorias e certificações.',
  },
});
