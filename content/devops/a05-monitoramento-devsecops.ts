import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const dv5 = montar({
  id: 'devops.m01.a05',
  titulo: 'Monitoramento, observabilidade e DevSecOps',
  objetivo:
    'Acompanhar um sistema em produção com logs, métricas e alertas, definir metas de confiabilidade e incluir segurança no fluxo.',
  pre: ['devops.m01.a04'],
  min: 30,
  simples: {
    titulo: 'Enxergar o sistema enquanto ele roda',
    texto:
      '**Monitorar** é acompanhar a saúde do sistema em produção. Os três sinais mais usados na **observabilidade** são:\n- **Logs:** registros de eventos ("o que aconteceu").\n- **Métricas:** números no tempo ("quanto, com que frequência").\n- **Rastros (traces):** o caminho de uma requisição entre serviços ("por onde passou e onde demorou").\n\n**Alertas** avisam quando algo sai do normal. Uma meta de confiabilidade é o **SLO** (objetivo de nível de serviço), medido por um **SLI** (indicador), por exemplo: "99,9% das requisições respondem com sucesso".\n\n**DevSecOps** inclui a **segurança desde o início** do fluxo: análise de dependências, varredura de código e gestão de segredos no pipeline.',
    essencial:
      'Logs, métricas e rastros mostram o que acontece. SLO define a meta. DevSecOps traz segurança para o pipeline.',
    guiado:
      'Ao criar um alerta: 1) ele indica um problema real? 2) alguém precisa agir? 3) a mensagem diz o que olhar primeiro? 4) há um guia de resposta (runbook)?',
    tecnico:
      'O **orçamento de erro** é a folga permitida pelo SLO: com 99,9% de sucesso, 0,1% das requisições pode falhar. Se o orçamento acaba, a equipe prioriza estabilidade sobre novas funcionalidades. Em incidentes, use **postmortem sem culpa**: investigar processos e falhas do sistema, não apontar pessoas. **Alertas demais** causam fadiga e são ignorados; alerte sobre **sintomas para o usuário**, não sobre cada variação interna. No **shift-left**, a segurança é verificada cedo: revisão de código, varredura de dependências e testes de segurança no pipeline.',
  },
  analogia: {
    titulo: 'O painel do carro',
    texto:
      'O painel mostra velocidade, temperatura e nível de combustível (métricas), acende luzes de aviso (alertas) e o mecânico consulta o histórico de falhas (logs). Sem painel, só se descobre o problema quando o carro para.',
    limites:
      'Num sistema distribuído há muitos "motores", por isso os rastros ajudam a achar em qual deles o problema começou.',
  },
  demo: {
    titulo: 'Calculando a disponibilidade',
    instrucoes: 'Execute e compare com a meta de 99,9%.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const total = 10000;\nconst falhas = 15;\nconst disponibilidade = ((total - falhas) / total) * 100;\nconsole.log("Disponibilidade: " + disponibilidade.toFixed(2) + "%");\nconsole.log(disponibilidade >= 99.9 ? "Meta atingida" : "Abaixo da meta");',
    },
  },
  tecnica: {
    titulo: 'Definindo um SLO',
    texto:
      '1. Escolha o que o **usuário** sente (sucesso e rapidez).\n2. Defina o **SLI** (como medir).\n3. Escolha o **SLO** (a meta).\n4. Calcule o **orçamento de erro**.\n5. Crie **alertas** ligados ao consumo do orçamento.',
  },
  diagrama: {
    titulo: 'Do alerta à melhoria',
    nos: [
      { forma: 'inicio', texto: 'Alerta dispara' },
      { forma: 'passo', texto: 'Investigar com logs, métricas e rastros' },
      { forma: 'passo', texto: 'Restaurar o serviço' },
      { forma: 'fim', texto: 'Postmortem sem culpa e ação de melhoria' },
    ],
    descricao: 'Todo incidente alimenta o próximo planejamento.',
  },
  exemplo: {
    titulo: 'Registro de um incidente (conceitual)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Incidente: lentidão no portal (FICTÍCIO)\nSinal: tempo de resposta acima de 3 s por 10 min\nImpacto: 8% das requisições\nCausa: consulta sem índice após a versão 2.4\nRestauração: reverter para a 2.3 (12 min)\nMelhoria: teste de carga no pipeline e revisão das consultas',
    },
    comentarios: [
      { linha: 2, texto: 'Sintoma visto pelo usuário.' },
      { linha: 4, texto: 'A causa veio de uma mudança recente.' },
      { linha: 5, texto: 'Voltar rápido restaurou o serviço.' },
      { linha: 6, texto: 'Ação que previne a repetição.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre SLI, SLO e orçamento de erro.',
    modelo:
      'O SLI é o indicador medido, como a porcentagem de requisições com sucesso. O SLO é a meta para esse indicador, como 99,9%. O orçamento de erro é a folga permitida pela meta, como os 0,1% de falhas que a equipe pode consumir.',
    rubrica: ['Definiu SLI', 'Definiu SLO', 'Definiu orçamento de erro'],
  },
  resumo: [
    'Logs, métricas e rastros formam a observabilidade.',
    'SLI mede, SLO define a meta e o orçamento mostra a folga.',
    'Alertas devem indicar problemas reais.',
    'DevSecOps leva a segurança para o início do fluxo.',
  ],
  cards: [
    ['Observabilidade?', 'Entender o sistema pelos sinais que ele emite.'],
    ['Runbook?', 'Guia de resposta a um alerta.'],
    ['Fadiga de alertas?', 'Alertas demais que passam a ser ignorados.'],
    ['Shift-left?', 'Segurança e testes mais cedo.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: segredos e varredura de vulnerabilidades.',
      'Infraestrutura: monitoramento de servidores e rede.',
      'Carreira: plantão e cultura de incidentes.',
    ],
    profissional:
      'Azure DevOps reúne quadros, repositórios, pipelines e planos de teste em uma só plataforma, muito usada em empresas que adotam DevOps.',
  },
  diag: mc(
    'O que são as métricas de um sistema em produção?',
    'Números medidos ao longo do tempo, como tempo de resposta e taxa de erros',
    [
      ['Textos livres escritos pela equipe a cada incidente', 'Isso é documentação.'],
      ['Cópias de segurança do banco de dados', 'Isso é backup.'],
    ],
    'Métricas são valores numéricos.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const t = 1000, f = 1;\nconsole.log((((t - f) / t) * 100).toFixed(1));',
      ['99.9'],
      '999 de 1000 é 99,9%.',
      [{ resposta: '99', feedback: 'Use uma casa decimal.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é o objetivo de um postmortem sem culpa?',
      'Aprender com falhas de processo e de sistema sem apontar pessoas',
      [
        ['Descobrir quem deve ser punido', 'Isso desencoraja o registro honesto.'],
        ['Evitar que o incidente seja documentado', 'O objetivo é documentar e aprender.'],
      ],
      'Cultura de aprendizado.',
      1,
    ),
  ],
  indep: [
    mc(
      'Para que serve um SLO?',
      'Definir a meta de confiabilidade que o serviço deve cumprir',
      [
        ['Armazenar os logs por mais tempo', 'Isso é retenção de logs.'],
        ['Listar quem tem acesso ao servidor', 'Isso é controle de acesso.'],
      ],
      'Meta mensurável para o usuário.',
      1,
    ),
    mc(
      'O que significa "shift-left" em DevSecOps?',
      'Verificar a segurança mais cedo no ciclo de desenvolvimento',
      [
        ['Mover os servidores para outra região', 'Não se relaciona.'],
        ['Adiar os testes de segurança para depois do lançamento', 'É o oposto.'],
      ],
      'Antes é mais barato.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva disponibilidade(total, falhas). Devolva o percentual de requisições com sucesso, arredondado para uma casa decimal. Se total for 0, devolva 100.',
    'function disponibilidade(total, falhas) {\n  // seu código aqui\n}',
    'function disponibilidade(total, falhas) {\n  if (total === 0) return 100;\n  return Math.round(((total - falhas) / total) * 1000) / 10;\n}',
    'disponibilidade',
    [
      { argumentos: [1000, 1], esperado: 99.9 },
      { argumentos: [1000, 0], esperado: 100 },
      { argumentos: [200, 10], esperado: 95 },
      { argumentos: [0, 0], esperado: 100 },
      { argumentos: [3, 1], esperado: 66.7 },
    ],
    ['Trate total igual a zero primeiro.', 'Multiplique por 1000, arredonde e divida por 10.'],
    'SLIs de disponibilidade são cálculos simples, mas precisam de cuidado com os limites.',
  ),
  rec: [
    associar(
      'Associe o sinal ao que ele mostra.',
      [
        ['Log', 'O que aconteceu em um evento'],
        ['Métrica', 'Um número ao longo do tempo'],
        ['Rastro', 'O caminho de uma requisição'],
        ['Alerta', 'Aviso quando algo foge do normal'],
      ],
      'Os três sinais e o aviso.',
    ),
    ordenar(
      'Ordene a resposta a um incidente.',
      [
        'Detectar pelo alerta',
        'Investigar a causa',
        'Restaurar o serviço',
        'Fazer o postmortem e melhorar',
      ],
      'Restaurar vem antes de descobrir tudo.',
    ),
  ],
});
