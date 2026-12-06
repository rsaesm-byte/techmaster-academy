import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv18 = montar({
  id: 'servcorp.m04.a03',
  titulo: 'Gestão de mudanças e CMDB',
  objetivo: 'Entender o fluxo de mudanças, tipos, avaliação de risco, janelas e o papel do CMDB.',
  pre: ['servcorp.m04.a02'],
  min: 30,
  diag: mc(
    'Por que mudanças precisam de aprovação e registro?',
    'Para reduzir o risco de impacto e permitir rastrear o que mudou',
    [
      ['Para atrasar o trabalho', 'Não é objetivo.'],
      ['Para aumentar o número de reuniões', 'Não é objetivo.'],
    ],
    'Muitos incidentes nascem de mudanças.',
    0,
  ),
  simples: {
    titulo: 'Mudar sem quebrar',
    texto:
      '**Tipos de mudança:**\n- **Padrão:** pré-aprovada, baixo risco (ex.: criar usuário).\n- **Normal:** avaliada e aprovada (CAB).\n- **Emergencial:** correção urgente, com aprovação acelerada e revisão depois.\n\n**Fluxo:** solicitação → avaliação de **risco e impacto** → aprovação → **janela** → execução com **plano de rollback** → validação → encerramento.\n\n**O que incluir:**\n- Descrição, motivo e escopo.\n- **Plano de execução e de reversão.**\n- **Testes** e critérios de sucesso.\n- **Comunicação** aos afetados.\n- **Janela** (horário de menor impacto).\n\n**CMDB:** banco de **itens de configuração (CIs)** e seus **relacionamentos** (aplicação → servidor → banco → rede). Permite avaliar o **impacto** de uma mudança ou falha.\n\n**Boas práticas:**\n- Mantenha o CMDB **atualizado** (descoberta automática).\n- **Calendário de mudanças** evita conflitos.\n- **Congelamento** em períodos críticos (fechamento financeiro).\n- **Revisão pós-mudança.**\n\n**No service desk:** relacione incidentes a **mudanças recentes** ("o que mudou?") e use o CMDB para achar dono e dependências.',
    essencial:
      'Toda mudança tem risco, plano, janela, reversão e registro; o CMDB mostra o que depende de quê.',
    guiado: 'Antes de mudar:\n1. Impacto.\n2. Plano e rollback.\n3. Janela.\n4. Comunicar.',
    tecnico:
      '**CAB** avalia mudanças de maior risco. **Rollback** deve ser testado. **Mudanças não autorizadas** são incidente de segurança. **Calendário** evita colisões. **CMDB desatualizado** gera decisões erradas. **Métricas:** taxa de sucesso e mudanças que causaram incidentes.',
  },
  analogia: {
    titulo: 'Reforma do prédio',
    texto:
      'Antes de uma reforma: projeto, aviso aos moradores, horário permitido e plano para voltar atrás se algo der errado.',
    limites:
      'Na reforma há obra visível; na TI, a mudança pode afetar muita gente sem ser percebida.',
  },
  demo: {
    titulo: 'Risco da mudança',
    instrucoes: 'Classifica o risco pela criticidade e pela existência de rollback.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function risco(critico, rollback) {\n  if (critico && !rollback) return "Alto";\n  if (critico || !rollback) return "Médio";\n  return "Baixo";\n}\nconsole.log(risco(true, false), risco(true, true), risco(false, true));',
    },
  },
  tecnica: {
    titulo: 'Elementos',
    texto:
      '- Padrão, normal, emergencial.\n- Plano e rollback.\n- Janela e comunicação.\n- CMDB e CIs.',
  },
  diagrama: {
    titulo: 'Fluxo de mudança',
    nos: [
      { forma: 'inicio', texto: 'Solicitação de mudança' },
      { forma: 'passo', texto: 'Avaliar risco e impacto no CMDB' },
      { forma: 'passo', texto: 'Aprovar e agendar a janela' },
      { forma: 'fim', texto: 'Executar, validar e encerrar' },
    ],
    descricao: 'Sempre com rollback.',
  },
  exemplo: {
    titulo: 'Solicitação de mudança',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Mudança: atualizar o servidor de arquivos FS01\nRisco: Médio (usado por 800 pessoas)\nJanela: sábado 22h–02h\nRollback: restaurar snapshot e backup\nComunicação: aviso 3 dias antes',
    },
    comentarios: [
      { linha: 2, texto: 'Risco avaliado.' },
      { linha: 3, texto: 'Janela de baixo impacto.' },
      { linha: 4, texto: 'Plano de reversão.' },
      { linha: 5, texto: 'Aviso aos afetados.' },
    ],
  },
  guiado: [
    prever(
      'O que é um plano de rollback?',
      'Plano',
      ['plano para reverter a mudança', 'voltar atrás', 'reversão'],
      'Como voltar ao estado anterior.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Para que serve o CMDB?',
      'Mostrar os itens de configuração e suas dependências para avaliar impacto',
      [
        ['Guardar senhas dos usuários', 'Não é isso.'],
        ['Substituir o AD', 'Não é isso.'],
      ],
      'Mapeia relacionamentos.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual tipo de mudança é pré-aprovada e de baixo risco?',
      'Tipo',
      ['padrão', 'mudança padrão'],
      'Padrão.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que relacionar incidentes a mudanças recentes?',
      'Porque muitos incidentes são causados por mudanças',
      [
        ['Porque mudanças nunca causam problemas', 'Não é verdade.'],
        ['Porque reduz o número de mudanças', 'Não é isso.'],
      ],
      'Pergunte "o que mudou?".',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva risco(critico, rollback): crítico sem rollback devolva "Alto"; crítico ou sem rollback "Médio"; senão "Baixo".',
    'function risco(critico, rollback) {\n  // seu código aqui\n}',
    'function risco(critico, rollback) {\n  if (critico && !rollback) return "Alto";\n  if (critico || !rollback) return "Médio";\n  return "Baixo";\n}',
    'risco',
    [
      { argumentos: [true, false], esperado: 'Alto' },
      { argumentos: [true, true], esperado: 'Médio' },
      { argumentos: [false, false], esperado: 'Médio' },
      { argumentos: [false, true], esperado: 'Baixo' },
    ],
    ['Teste o pior caso primeiro.', 'Depois combine com ||.'],
    'O risco depende de criticidade e reversão.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['CAB', 'Comitê de avaliação de mudanças'],
        ['CI', 'Item de configuração'],
        ['Rollback', 'Reversão da mudança'],
        ['Janela', 'Período aprovado para executar'],
      ],
      'Mudanças.',
    ),
    completar(
      'Complete o banco de itens de configuração.',
      'O ___ guarda itens de configuração e relacionamentos',
      [{ aceitas: ['CMDB'], feedback: 'CMDB.' }],
      'Quatro letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a gestão de mudanças reduz incidentes.',
    modelo:
      'Porque avalia riscos, exige plano de testes e reversão, escolhe janelas de menor impacto e comunica os afetados, reduzindo falhas e acelerando a recuperação.',
    rubrica: ['Citou avaliação de risco', 'Citou plano e rollback', 'Citou janela e comunicação'],
  },
  resumo: [
    'Padrão, normal, emergencial.',
    'Rollback obrigatório.',
    'CMDB mostra dependências.',
    'Pergunte o que mudou.',
  ],
  cards: [
    ['CAB?', 'Comitê de mudanças.'],
    ['CMDB?', 'Itens e relações.'],
    ['Rollback?', 'Reversão.'],
    ['Mudança sem aprovação?', 'Incidente de segurança.'],
  ],
  conexoes: {
    disciplinas: ['Operações: ITIL.', 'Servidores: manutenção.', 'Governança: controle.'],
    profissional: 'Mudanças organizadas evitam muitos incidentes.',
  },
  extra: {
    contexto:
      'Mudanças mal feitas derrubam serviços. A **gestão de mudanças** garante que alterações sejam planejadas, aprovadas, testadas e reversíveis; o **CMDB** mostra o que depende de quê, para saber o impacto antes de mexer.',
    fundamentos:
      '**Tipos de mudança (ITIL)**\n- **Padrão:** pré-aprovada, baixo risco e repetível (ex.: criar usuário).\n- **Normal:** passa por avaliação e aprovação (CAB: comitê de mudanças).\n- **Emergencial:** urgente, para restaurar serviço ou corrigir vulnerabilidade crítica; aprovação rápida e revisão depois.\n\n**Conteúdo de um bom pedido de mudança**\n1. **O quê e por quê** (justificativa).\n2. **Impacto e risco** (quem e o que afeta).\n3. **Plano de implantação** passo a passo.\n4. **Plano de testes/validação.**\n5. **Plano de retorno (rollback)** com critério para acionar.\n6. **Janela** e comunicação aos afetados.\n7. **Responsáveis** e aprovadores.\n\n**CMDB (banco de dados de gestão de configuração)**\nRegistra **itens de configuração (CIs)**: servidores, aplicações, redes, contratos, e as **relações** entre eles ("o ERP depende do banco X, do servidor Y e do firewall Z").\n\n**Valor:** análise de impacto ("se eu reiniciar o servidor Y, o que para?") e diagnóstico mais rápido. Só vale se estiver **atualizado**: dados velhos enganam.\n\n**Relação com incidentes:** ao investigar uma falha, a primeira pergunta é "o que mudou?".',
    casos:
      '**Caso 1 — atualização sem rollback.**\nUm patch no servidor de banco deixa o ERP lento e não há plano de retorno. Horas perdidas. Com um snapshot e critério de rollback, voltaria em minutos.\n\n**Caso 2 — impacto não previsto.**\nReiniciar um servidor "pouco importante" derruba o sistema de ponto, porque ele dependia dele. O CMDB atualizado teria mostrado a dependência.\n\n**Caso 3 — mudança emergencial.**\nVulnerabilidade crítica exploradas exige patch imediato. Aprova-se pelo fluxo emergencial, executa-se e registra-se tudo; a revisão acontece depois.',
  },
});
