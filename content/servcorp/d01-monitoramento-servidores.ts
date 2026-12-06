import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv16 = montar({
  id: 'servcorp.m04.a01',
  titulo: 'Monitoramento de servidores e capacidade',
  objetivo:
    'Definir o que monitorar em servidores, limites, tendências e planejamento de capacidade.',
  pre: ['servcorp.m03.a05'],
  min: 30,
  diag: mc(
    'Por que monitorar tendências e não só o estado atual?',
    'Para prever esgotamento de recursos antes da falha',
    [
      ['Para gerar mais alertas', 'Não é objetivo.'],
      ['Para substituir os backups', 'Não substitui.'],
    ],
    'Capacidade se planeja com histórico.',
    0,
  ),
  simples: {
    titulo: 'Ver antes de cair',
    texto:
      '**O que monitorar em servidores:**\n- **CPU, memória, disco (espaço e latência), rede.**\n- **Serviços e processos críticos.**\n- **Eventos** (erros e avisos).\n- **Certificados e licenças** a vencer.\n- **Backups** (sucesso e tempo).\n- **Aplicação:** tempo de resposta, filas, erros.\n- **Ambiente:** temperatura e energia.\n\n**Tipos de monitoramento:**\n- **Infraestrutura** (Zabbix, PRTG, Nagios).\n- **Aplicação (APM).**\n- **Sintético:** testa o serviço como o usuário (login, transação).\n\n**Limites (thresholds)** com **aviso** e **crítico**; evitar ruído.\n\n**Capacidade:** acompanhar crescimento (ex.: disco cresce 2%/semana), planejar expansão com antecedência.\n\n**SLOs/SLAs:** disponibilidade (ex.: 99,9% ≈ 8,8 horas de indisponibilidade por ano).\n\n**No incidente:** painel de saúde indica o ponto de falha; **dependências** evitam alarmes em cascata.\n\n**Boas práticas:** donos por alerta, **runbook** por alerta, revisão periódica, monitorar o monitor.',
    essencial:
      'Monitore o que o usuário sente (serviço) e o que o sustenta (recursos); tendências dão tempo de agir.',
    guiado:
      'Alerta de disco:\n1. Tendência.\n2. O que cresce.\n3. Limpar ou expandir.\n4. Ajustar o limite.',
    tecnico:
      '**Disponibilidade 99,9%** permite ~43 min por mês. **MTBF e MTTR** medem confiabilidade. **Alertas por sintoma** (usuário) são melhores que só por causa. **Dashboards** por serviço. **Monitorar o monitor** evita cegueira. **Retenção** dos dados permite análise histórica.',
  },
  analogia: {
    titulo: 'Painel do avião',
    texto:
      'O piloto observa vários instrumentos e a tendência: se o combustível cai rápido, age antes de ficar sem.',
    limites: 'O avião tem poucos instrumentos; um datacenter tem milhares e exige priorização.',
  },
  demo: {
    titulo: 'Dias até encher',
    instrucoes: 'Estima dias até o disco encher.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function dias(livreGB, crescimentoGBDia) {\n  return crescimentoGBDia <= 0 ? Infinity : Math.floor(livreGB / crescimentoGBDia);\n}\nconsole.log(dias(100, 5), dias(10, 0), dias(50, 2));',
    },
  },
  tecnica: {
    titulo: 'O que monitorar',
    texto:
      '- Recursos e serviços.\n- Backups e certificados.\n- Aplicação e experiência.\n- Tendência e capacidade.',
  },
  diagrama: {
    titulo: 'Alerta de capacidade',
    nos: [
      { forma: 'inicio', texto: 'Disco com 85% de uso' },
      { forma: 'passo', texto: 'Ver a tendência e o que cresce' },
      { forma: 'decisao', texto: 'Limpeza resolve?' },
      { forma: 'fim', texto: 'Expandir ou arquivar e registrar' },
    ],
    descricao: 'Aja antes do crítico.',
  },
  exemplo: {
    titulo: 'Tendência',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Volume D: 85% usado\nCrescimento: 2 GB/dia\nLivre: 60 GB\nPrevisão de esgotamento: 30 dias',
    },
    comentarios: [
      { linha: 1, texto: 'Uso atual.' },
      { linha: 2, texto: 'Ritmo de crescimento.' },
      { linha: 4, texto: 'Prazo para agir.' },
    ],
  },
  guiado: [
    prever(
      'Quantos dias até encher com 60 GB livres e 2 GB/dia?',
      '60 / 2',
      ['30'],
      '60 dividido por 2.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que monitoramento sintético é útil?',
      'Porque testa o serviço como o usuário usa, detectando falhas que métricas de recursos não mostram',
      [
        ['Porque dispensa alertas', 'Não é isso.'],
        ['Porque substitui servidores', 'Não é isso.'],
      ],
      'Mede a experiência real.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quanto é aproximadamente 99,9% de disponibilidade em indisponibilidade por mês?',
      '99,9%',
      ['43 minutos', 'cerca de 43 minutos', '43 min'],
      'Cerca de 43 minutos por mês.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que associar um runbook a cada alerta?',
      'Para que quem recebe saiba exatamente o que fazer',
      [
        ['Para aumentar o número de alertas', 'Não é isso.'],
        ['Para reduzir a documentação', 'Não é isso.'],
      ],
      'Alertas acionáveis.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva dias(livreGB, crescimentoGBDia): devolva Math.floor(livreGB / crescimentoGBDia), ou Infinity se o crescimento for zero ou negativo.',
    'function dias(livreGB, crescimentoGBDia) {\n  // seu código aqui\n}',
    'function dias(livreGB, crescimentoGBDia) {\n  return crescimentoGBDia <= 0 ? Infinity : Math.floor(livreGB / crescimentoGBDia);\n}',
    'dias',
    [
      { argumentos: [100, 5], esperado: 20 },
      { argumentos: [60, 2], esperado: 30 },
      { argumentos: [50, 3], esperado: 16 },
    ],
    ['Trate o crescimento zero.', 'Use Math.floor.'],
    'Prever a capacidade evita paradas.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['SLO', 'Meta de nível de serviço'],
        ['MTTR', 'Tempo médio de reparo'],
        ['Sintético', 'Teste que simula o usuário'],
        ['Threshold', 'Limite de alerta'],
      ],
      'Monitoramento.',
    ),
    completar(
      'Complete o monitoramento de aplicação.',
      '___ monitora o desempenho de aplicações',
      [{ aceitas: ['APM'], feedback: 'Application Performance Monitoring.' }],
      'Três letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a capacidade deve ser planejada com tendências.',
    modelo:
      'Porque o crescimento do uso permite prever quando um recurso se esgotará e agir com antecedência, evitando falhas e compras emergenciais.',
    rubrica: ['Citou a previsão', 'Citou agir antes', 'Citou evitar falhas'],
  },
  resumo: [
    'Monitore serviço e recursos.',
    'Tendências.',
    'Alertas acionáveis.',
    'Runbooks por alerta.',
  ],
  cards: [
    ['99,9%?', '43 min por mês.'],
    ['Sintético?', 'Simula o usuário.'],
    ['Capacidade?', 'Tendência.'],
    ['Runbook?', 'Passo a passo.'],
  ],
  conexoes: {
    disciplinas: ['Operações: monitoramento.', 'Servidores: capacidade.', 'Governança: SLA.'],
    profissional: 'Monitorar bem é cuidar da disponibilidade.',
  },
  extra: {
    contexto:
      'Um servidor quase nunca cai do nada: antes, o disco enche, a memória acaba, a CPU fica no limite. Monitorar é ver esses sinais cedo. A **capacidade** responde à pergunta: "vamos precisar de mais recurso em 3 meses?".',
    fundamentos:
      '**O que medir em um servidor**\n\n- **CPU:** uso médio e picos; fila de processos.\n- **Memória:** uso, paginação (swap). Muita paginação = falta de RAM.\n- **Disco:** **espaço livre**, **latência**, IOPS; fila de disco.\n- **Rede:** utilização, erros, descartes.\n- **Serviços e processos críticos:** estão rodando? respondem?\n- **Aplicação:** tempo de resposta, erros, filas, sessões.\n- **Hardware:** temperatura, fontes, discos (SMART/RAID), bateria do nobreak.\n\n**Alertas bons** têm **limiar**, **duração** e **ação**: "disco C: livre < 15% por 30 min: limpar logs ou ampliar".\n\n**Capacidade (capacity planning)**\n1. Coletar **histórico** (semanas/meses).\n2. Achar **tendência** (cresce 5 GB por semana) e **sazonalidade** (fechamento do mês).\n3. Estimar quando atinge o limite e **planejar** a ampliação **antes**.\n4. Considerar **folga** (headroom) de 20–30%.\n\n**Contadores do Windows (Performance Monitor):** `% Processor Time`, `Available MBytes`, `Avg. Disk sec/Read`, `Disk Queue Length`. **Latência de disco acima de 20 ms** costuma indicar gargalo.\n\n**Linha de base:** saber o que é "normal" para cada servidor.',
    casos:
      '**Caso 1 — disco do servidor de arquivos enchendo.**\nHistórico mostra +8 GB por semana e 120 GB livres: ~15 semanas. Abre-se requisição para ampliação em 2 meses, em vez de esperar parar.\n\n**Caso 2 — lentidão todo fim de mês.**\nCPU do servidor do ERP vai a 95% nos dias de fechamento. Sazonalidade previsível: alocar mais vCPU nesse período ou otimizar processos.\n\n**Caso 3 — alerta que ninguém age.**\n"CPU > 80%" dispara por 10 segundos todo dia. Ajusta-se para "> 90% por 15 min" e o alerta passa a significar algo.',
  },
});
