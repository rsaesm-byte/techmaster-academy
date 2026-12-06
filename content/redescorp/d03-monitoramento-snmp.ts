import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc18 = montar({
  id: 'redescorp.m04.a03',
  titulo: 'Monitoramento e alertas',
  objetivo:
    'Entender como monitorar a rede, interpretar alertas e usar métricas para prevenir falhas.',
  pre: ['redescorp.m04.a02'],
  min: 30,
  diag: mc(
    'Qual a vantagem do monitoramento proativo?',
    'Detectar problemas antes que os usuários abram chamados',
    [
      ['Eliminar a necessidade de equipe de TI', 'Não elimina.'],
      ['Aumentar o número de chamados abertos', 'O objetivo é reduzir.'],
    ],
    'Alertas permitem agir cedo.',
    0,
  ),
  simples: {
    titulo: 'Enxergar antes de cair',
    texto:
      '**O que monitorar:**\n- **Disponibilidade:** equipamento responde (ICMP/SNMP).\n- **Capacidade:** uso de CPU, memória, banda, portas.\n- **Qualidade:** latência, jitter, perda.\n- **Erros:** CRC, descartes, flapping.\n- **Ambiente:** temperatura, energia (UPS).\n\n**Tecnologias:** **SNMP** (consulta e traps), **syslog**, **NetFlow/sFlow**, **APIs**. Ferramentas: **Zabbix, PRTG, Nagios, SolarWinds**.\n\n**Alertas bons:**\n- **Acionáveis:** dizem o que fazer.\n- **Com limites** (threshold) e histerese.\n- **Priorizados** por impacto.\n- **Sem ruído:** muitos alertas falsos levam à fadiga.\n\n**Painéis (dashboards):** visão geral para NOC e gestores.\n\n**Baseline:** conhecer o normal permite achar o anormal.\n\n**Da tendência à ação:** uplink a 90% sinaliza expansão; erros crescentes sinalizam troca de cabo; temperatura alta sinaliza ar-condicionado.\n\n**No service desk:** consulte o monitoramento antes de escalar: se o equipamento está "caído" no painel, o chamado vira incidente maior.',
    essencial:
      'Monitore disponibilidade, capacidade e qualidade; alertas acionáveis e baseline evitam surpresas.',
    guiado:
      'Ao receber vários chamados:\n1. Veja o painel.\n2. Equipamento caído?\n3. Ligue ao incidente.\n4. Informe os usuários.',
    tecnico:
      '**Traps SNMP** avisam eventos. **Thresholds** com duas faixas (aviso e crítico) reduzem ruído. **Dependências** evitam alarmes em cascata (se o switch cai, os APs atrás ficam "caídos"). **Retenção** de dados permite ver tendências. **Janelas de manutenção** silenciam alertas planejados. **SNMPv3** adiciona segurança.',
  },
  analogia: {
    titulo: 'Painel do carro',
    texto:
      'Os mostradores avisam o óleo, a temperatura e o combustível antes do carro parar. Você age no aviso, não na pane.',
    limites: 'O painel do carro é fixo; o monitoramento é configurável e pode ter alertas falsos.',
  },
  demo: {
    titulo: 'Nível do alerta',
    instrucoes: 'Classifica o uso de um recurso.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function nivel(uso) {\n  if (uso >= 90) return "Crítico";\n  if (uso >= 75) return "Aviso";\n  return "Normal";\n}\nconsole.log(nivel(95), nivel(80), nivel(40));',
    },
  },
  tecnica: {
    titulo: 'O que monitorar',
    texto: '- Disponibilidade.\n- Capacidade.\n- Qualidade.\n- Erros e ambiente.',
  },
  diagrama: {
    titulo: 'Do alerta à ação',
    nos: [
      { forma: 'inicio', texto: 'Alerta de uplink a 90%' },
      { forma: 'passo', texto: 'Verificar tendência e consumo' },
      { forma: 'decisao', texto: 'Pico ou crescimento constante?' },
      { forma: 'fim', texto: 'Abrir mudança de capacidade ou corrigir o consumo' },
    ],
    descricao: 'Use histórico.',
  },
  exemplo: {
    titulo: 'Alerta típico',
    codigo: {
      linguagem: 'powershell',
      fonte: '[CRÍTICO] SW-3A Gi0/48 uplink 94% (últimos 15 min)\n[AVISO] SW-3A temperatura 62°C',
    },
    comentarios: [
      { linha: 1, texto: 'Alerta de capacidade.' },
      { linha: 2, texto: 'Alerta ambiental.' },
    ],
  },
  guiado: [
    prever(
      'Por que alertas demais são um problema?',
      'Muitos alertas',
      ['fadiga de alertas', 'ruído', 'ignorados', 'fadiga'],
      'Alertas em excesso são ignorados.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que é baseline?',
      'O comportamento normal de um sistema, usado como referência',
      [
        ['O maior valor já registrado', 'Não é isso.'],
        ['Um tipo de cabo de rede', 'Não é isso.'],
      ],
      'Sem o normal, não se vê o anormal.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual protocolo consulta o estado dos equipamentos de rede?',
      'SNMP',
      ['snmp'],
      'SNMP consulta e recebe eventos.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que consultar o monitoramento antes de escalar um chamado?',
      'Porque pode revelar um incidente já conhecido que afeta vários usuários',
      [
        ['Porque substitui o diagnóstico do usuário', 'Não substitui.'],
        ['Porque impede qualquer escalonamento', 'Não impede.'],
      ],
      'Evita retrabalho.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva nivel(uso): >= 90 devolva "Crítico"; >= 75 "Aviso"; senão "Normal".',
    'function nivel(uso) {\n  // seu código aqui\n}',
    'function nivel(uso) {\n  if (uso >= 90) return "Crítico";\n  if (uso >= 75) return "Aviso";\n  return "Normal";\n}',
    'nivel',
    [
      { argumentos: [95], esperado: 'Crítico' },
      { argumentos: [80], esperado: 'Aviso' },
      { argumentos: [40], esperado: 'Normal' },
      { argumentos: [90], esperado: 'Crítico' },
    ],
    ['Teste do maior para o menor.', 'Use >=.'],
    'Limites simples já organizam alertas.',
  ),
  rec: [
    associar(
      'Associe o termo ao uso.',
      [
        ['SNMP', 'Consulta e traps de equipamentos'],
        ['Syslog', 'Logs centralizados'],
        ['NetFlow', 'Análise de tráfego'],
        ['Baseline', 'Referência do normal'],
      ],
      'Monitoramento.',
    ),
    completar(
      'Complete a medida de variação da latência.',
      'O ___ mede a variação da latência',
      [{ aceitas: ['jitter'], feedback: 'Jitter.' }],
      'Seis letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como um bom alerta ajuda a evitar chamados.',
    modelo:
      'Um alerta acionável com limite adequado avisa antes da falha, permite agir proativamente e reduz o número de chamados dos usuários, desde que não haja ruído em excesso.',
    rubrica: ['Citou o aviso antecipado', 'Citou a ação proativa', 'Citou evitar ruído'],
  },
  resumo: [
    'Monitore disponibilidade, capacidade e qualidade.',
    'Baseline do normal.',
    'Alerta acionável.',
    'Painel antes de escalar.',
  ],
  cards: [
    ['SNMP?', 'Consulta equipamentos.'],
    ['Fadiga?', 'Alertas demais.'],
    ['Baseline?', 'O normal.'],
    ['Dependência?', 'Evita cascata.'],
  ],
  conexoes: {
    disciplinas: ['Operações: NOC.', 'Redes: métricas.', 'Servidores: monitoramento.'],
    profissional: 'Monitorar é prevenir.',
  },
});
