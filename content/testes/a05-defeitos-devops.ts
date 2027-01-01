import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const t05 = montar({
  id: 'testes.m01.a05',
  titulo: 'Defeitos, Azure DevOps e preparação para o CTFL',
  objetivo:
    'Registrar defeitos de forma útil, diferenciar severidade e prioridade, entender o uso do Azure DevOps/TFS e montar um plano de estudo para o CTFL.',
  pre: ['testes.m01.a04'],
  min: 35,
  simples: {
    titulo: 'Um bom relato vale meio conserto',
    texto:
      'Um **relatório de defeito** precisa ser entendido e reproduzido por outra pessoa. Bons campos: **título** claro, **ambiente/versão**, **passos para reproduzir**, **resultado obtido**, **resultado esperado**, **evidências** (captura, log) e **severidade** e **prioridade**.\n\n- **Severidade:** o **impacto** do defeito (crítica, alta, média, baixa).\n- **Prioridade:** a **ordem** de correção, definida com o negócio.\n\nUm defeito de severidade alta pode ter prioridade baixa se for raro, e o contrário também ocorre.\n\n**Ciclo do defeito:** novo → atribuído → corrigido → em reteste → fechado (ou reaberto/rejeitado).\n\n**Azure DevOps Server / TFS** (citados na vaga) reúnem **work items** (bugs, tarefas, casos de teste), **Test Plans** (planos, suítes e execução), **repositórios** e **pipelines**. Conhecê-los ajuda a rastrear requisito, caso, execução e bug.',
    essencial:
      'Defeito bem relatado: título, ambiente, passos, obtido, esperado, evidência. Severidade é impacto; prioridade é urgência.',
    guiado:
      'Relate assim: 1) título objetivo; 2) ambiente; 3) passos numerados; 4) obtido x esperado; 5) evidência; 6) severidade; 7) deixe a prioridade para o negócio decidir com você.',
    tecnico:
      'A **rastreabilidade** liga requisito ↔ caso de teste ↔ execução ↔ defeito, e mostra cobertura. Métricas comuns: casos executados, taxa de aprovação, defeitos por módulo e por severidade, tempo de correção. No **CTFL** (ISTQB Foundation) o exame tem perguntas de múltipla escolha sobre fundamentos, ciclo de vida, técnicas, gestão e ferramentas; o programa e o formato devem ser conferidos no site oficial (ISTQB e BSTQB), pois mudam com as versões.',
  },
  analogia: {
    titulo: 'O chamado no pronto-socorro',
    texto:
      'A **gravidade** (severidade) é o quanto o paciente está mal; a **ordem na fila** (prioridade) considera também quem chegou, quantos médicos há e o que é urgente para o hospital. O **prontuário** é o relato do defeito: se estiver vago, ninguém consegue tratar.',
    limites:
      'No software, a prioridade também depende de prazo, contrato e risco de negócio, e muda com o tempo.',
  },
  demo: {
    titulo: 'Qual bug corrigir primeiro?',
    instrucoes: 'Execute e mude a severidade ou a prioridade de um bug para ver a ordem mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const bugs = [\n  { titulo: "Rodape com erro de texto", sev: 1, prio: 1 },\n  { titulo: "Nao fecha pedido", sev: 3, prio: 3 },\n  { titulo: "Relatorio lento as sextas", sev: 2, prio: 2 },\n  { titulo: "Logo distorcido no mobile", sev: 1, prio: 2 },\n];\nbugs.sort((a, b) => b.prio - a.prio || b.sev - a.sev);\nfor (const b of bugs) console.log("P" + b.prio + " S" + b.sev + " " + b.titulo);',
    },
  },
  tecnica: {
    titulo: 'Checklist do relatório',
    texto:
      '- O título diz **o quê** e **onde**?\n- Outra pessoa **reproduz** seguindo os passos?\n- Está claro o **obtido** e o **esperado**?\n- Há **evidência**?\n- É **um defeito por relato**?\n- Sem **culpa**: descreva fatos.',
  },
  diagrama: {
    titulo: 'Vida de um defeito',
    nos: [
      { forma: 'inicio', texto: 'Teste falha e o testador confirma a falha' },
      { forma: 'passo', texto: 'Registra o defeito com passos e evidências' },
      { forma: 'decisao', texto: 'O time aceita e prioriza?' },
      { forma: 'fim', texto: 'Corrigido, retestado e fechado (ou reaberto)' },
    ],
    descricao: 'O ciclo termina só depois do reteste.',
  },
  exemplo: {
    titulo: 'Relatório de defeito',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Título: Pedido não fecha ao usar cupom de 100% (FICTÍCIO)\nAmbiente: versão 4.2, Windows, homologação\nPassos: 1) adicionar item 2) aplicar cupom TESTE100 3) clicar em Fechar\nObtido: erro "valor inválido"\nEsperado: pedido criado com total zero\nEvidência: captura e log anexados\nSeveridade: alta',
    },
    comentarios: [
      { linha: 1, texto: 'Título específico.' },
      { linha: 3, texto: 'Passos repetíveis.' },
      { linha: 4, texto: 'Obtido.' },
      { linha: 5, texto: 'Esperado.' },
      { linha: 7, texto: 'Severidade; a prioridade é combinada com o negócio.' },
    ],
  },
  explique: {
    enunciado:
      'Explique a diferença entre severidade e prioridade e o que um bom relatório de defeito precisa ter.',
    modelo:
      'Severidade é o impacto do defeito; prioridade é a ordem de correção, decidida com o negócio. Um bom relatório tem título claro, ambiente, passos para reproduzir, resultado obtido e esperado e evidências, de modo que outra pessoa consiga repetir a falha.',
    rubrica: [
      'Diferenciou severidade e prioridade',
      'Citou passos e obtido x esperado',
      'Citou evidência',
    ],
  },
  resumo: [
    'Relate com título, ambiente, passos, obtido, esperado e evidência.',
    'Severidade é impacto; prioridade é urgência.',
    'Azure DevOps/TFS: work items, Test Plans, repositórios e pipelines.',
    'Para o CTFL, estude o programa oficial do ISTQB.',
  ],
  cards: [
    ['Severidade x prioridade?', 'Impacto x ordem de correção.'],
    ['Ciclo do defeito?', 'Novo, corrigido, reteste, fechado ou reaberto.'],
    ['Test Plans?', 'Planos, suítes e execução no Azure DevOps.'],
    ['Rastreabilidade?', 'Requisito, caso, execução e defeito ligados.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Requisitos: rastrear requisitos.',
      'GitHub: issues e pull requests parecem work items.',
      'Carreira: certificação como diferencial.',
    ],
    profissional: 'A vaga cita CTFL como diferencial e Azure DevOps Server ou TFS como desejável.',
  },
  diag: mc(
    'Um erro ortográfico no rodapé de uma página e uma falha que impede todos de fechar pedidos. Qual tem maior severidade?',
    'A falha que impede fechar pedidos',
    [
      [
        'O erro ortográfico, por estar em todas as páginas',
        'Aparece muito, mas o impacto é baixo.',
      ],
      [
        'Os dois têm a mesma severidade, pois ambos são defeitos',
        'Severidade mede o impacto técnico e de negócio.',
      ],
    ],
    'Severidade é o tamanho do dano; prioridade é a urgência de corrigir.',
    0,
  ),
  guiado: [
    prever(
      'Qual título aparece primeiro?',
      'const b = [{ t: "A", p: 1 }, { t: "B", p: 3 }];\nb.sort((x, y) => y.p - x.p);\nconsole.log(b[0].t);',
      ['B'],
      'Ordenando por prioridade decrescente, B vem primeiro.',
      [{ resposta: 'A', feedback: 'A tem prioridade menor.' }],
      [],
      'javascript',
    ),
    mc(
      'Um defeito tem severidade alta, mas ocorre em uma tela que será desativada amanhã. Qual a prioridade provável?',
      'Baixa, porque a correção não trará valor',
      [
        ['Alta, porque severidade e prioridade são sempre iguais', 'Podem divergir.'],
        ['Não pode ser definida sem corrigir o defeito', 'Prioridade é decisão de negócio.'],
      ],
      'Severidade e prioridade são conceitos diferentes.',
      2,
    ),
  ],
  indep: [
    mc(
      'Qual destes campos mais ajuda o desenvolvedor a reproduzir o defeito?',
      'Passos numerados com ambiente e dados',
      [
        ['Uma frase dizendo que "não funciona direito"', 'Relatos vagos atrasam a correção.'],
        ['O nome de quem encontrou o defeito', 'O autor não ajuda a reproduzir.'],
      ],
      'Reprodutibilidade é a base.',
      1,
    ),
    mc(
      'No Azure DevOps, onde ficam planos, suítes e execução dos casos de teste?',
      'Em Test Plans',
      [
        ['Em Repos, que guarda o código-fonte', 'Repos é o repositório.'],
        ['Em Artifacts, que guarda pacotes', 'Artifacts guarda pacotes.'],
      ],
      'Test Plans gerencia planos, suítes e execuções.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva proximoBug(bugs). Cada bug é [titulo, severidade, prioridade]. Devolva o título do bug de maior prioridade; em empate, o de maior severidade.',
    'function proximoBug(bugs) {\n  // seu código aqui\n}',
    'function proximoBug(bugs) {\n  let melhor = bugs[0];\n  for (const b of bugs) {\n    if (b[2] > melhor[2] || (b[2] === melhor[2] && b[1] > melhor[1])) melhor = b;\n  }\n  return melhor[0];\n}',
    'proximoBug',
    [
      {
        argumentos: [
          [
            ['Rodape', 1, 1],
            ['Fecha pedido', 3, 3],
            ['Lento', 2, 2],
          ],
        ],
        esperado: 'Fecha pedido',
      },
      {
        argumentos: [
          [
            ['A', 1, 2],
            ['B', 3, 2],
          ],
        ],
        esperado: 'B',
      },
      { argumentos: [[['Unico', 1, 1]]], esperado: 'Unico' },
    ],
    [
      'Comece supondo que o primeiro é o melhor.',
      'Compare a prioridade (posição 2) e, no empate, a severidade (posição 1).',
    ],
    'Triagem de defeitos combina prioridade e severidade.',
  ),
  rec: [
    associar(
      'Associe o campo à função.',
      [
        ['Passos para reproduzir', 'Permitem repetir a falha'],
        ['Obtido x esperado', 'Mostram a diferença'],
        ['Evidência', 'Captura ou log'],
        ['Prioridade', 'Ordem de correção'],
      ],
      'Cada campo tem um papel.',
    ),
    ordenar(
      'Ordene o ciclo de um defeito.',
      ['Registrar o defeito', 'Corrigir', 'Retestar', 'Fechar'],
      'Só se fecha depois do reteste.',
    ),
  ],
});
