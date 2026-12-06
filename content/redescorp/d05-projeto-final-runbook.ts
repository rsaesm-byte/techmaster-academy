import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc20 = montar({
  id: 'redescorp.m04.a05',
  titulo: 'Projeto final: runbook de incidente de rede',
  objetivo:
    'Montar um runbook de incidente de rede com triagem, camadas, escalonamento e comunicação.',
  pre: ['redescorp.m04.a04'],
  min: 30,
  diag: mc(
    'O que é um runbook?',
    'Um procedimento documentado, passo a passo, para tratar um tipo de incidente',
    [
      ['Um tipo de cabo de rede', 'Não é isso.'],
      ['Um programa antivírus', 'Não é isso.'],
    ],
    'Runbooks padronizam a resposta.',
    0,
  ),
  simples: {
    titulo: 'Documento de guerra, sem guerra',
    texto:
      'Um **runbook de incidente de rede** reúne o método do curso.\n\n**Estrutura:**\n1. **Gatilho:** sintoma e alerta que ativam o runbook.\n2. **Escopo:** quantos e quais locais afetados.\n3. **Triagem:** prioridade (impacto × urgência) e fila.\n4. **Diagnóstico por camadas:** testes de L1 a L7 com comandos.\n5. **Contenção e correção:** ações seguras e quem aprova.\n6. **Escalonamento:** a quem acionar (campo, rede, NOC, operadora, segurança).\n7. **Comunicação:** modelo de aviso (o que ocorre, impacto, previsão, contorno).\n8. **Validação:** confirmar com usuários e monitoramento.\n9. **Pós-incidente:** causa raiz, lições e melhorias.\n\n**Exemplo: "Andar sem rede"**\n- Escopo: quantos pontos?\n- L1: LEDs, cabo, switch ligado? Energia?\n- L2: portas, VLAN, uplink, loop.\n- L3: IP, gateway, DHCP.\n- Escalar: rede/NOC com evidências.\n- Comunicar: aviso ao andar e gestor.\n\n**Indicadores:** MTTR, reincidência, tempo até escalar, qualidade da evidência.\n\n**Revisão:** teste o runbook em simulações e atualize após incidentes.',
    essencial:
      'Um runbook transforma o método em passos repetíveis, com gatilho, testes, escalonamento e comunicação.',
    guiado: 'Para um runbook:\n1. Gatilho.\n2. Escopo.\n3. Camadas.\n4. Escalar e comunicar.',
    tecnico:
      'Runbooks devem ser **curtos e testáveis**. Inclua **contatos** e **janelas**. Em **incidentes maiores**, defina um **comandante** e canal único de comunicação. **Post-mortem sem culpa** extrai melhorias. **Automatize** passos repetitivos (coleta de evidências). **Versione** o documento.',
  },
  analogia: {
    titulo: 'Plano de evacuação',
    texto:
      'O plano de evacuação funciona porque é simples, ensaiado e está à mão. O runbook é o plano de evacuação do incidente.',
    limites: 'No prédio o plano é físico; o runbook precisa ser atualizado a cada mudança de rede.',
  },
  demo: {
    titulo: 'Passo seguinte',
    instrucoes: 'Indica o passo do runbook após o atual.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function proximo(passo) {\n  const p = ["gatilho", "escopo", "triagem", "camadas", "escalar", "comunicar", "validar", "posincidente"];\n  const i = p.indexOf(passo);\n  return i >= 0 && i < p.length - 1 ? p[i + 1] : "fim";\n}\nconsole.log(proximo("gatilho"), proximo("camadas"), proximo("posincidente"));',
    },
  },
  tecnica: {
    titulo: 'Estrutura do runbook',
    texto:
      '- Gatilho e escopo.\n- Triagem e camadas.\n- Escalonamento e comunicação.\n- Validação e pós-incidente.',
  },
  diagrama: {
    titulo: 'Fluxo do runbook',
    nos: [
      { forma: 'inicio', texto: 'Gatilho: andar sem rede' },
      { forma: 'passo', texto: 'Escopo, triagem e camadas' },
      { forma: 'passo', texto: 'Escalar e comunicar' },
      { forma: 'fim', texto: 'Validar e registrar lições' },
    ],
    descricao: 'Sempre com evidências.',
  },
  exemplo: {
    titulo: 'Aviso de incidente',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Assunto: [Incidente] Rede do 3º andar indisponível\nImpacto: 40 usuários sem rede\nInício: 08:42\nSituação: equipe de rede analisando\nPróxima atualização: 09:30',
    },
    comentarios: [
      { linha: 1, texto: 'Assunto claro.' },
      { linha: 2, texto: 'Impacto.' },
      { linha: 4, texto: 'Estado atual.' },
      { linha: 5, texto: 'Previsão de atualização.' },
    ],
  },
  guiado: [
    prever(
      'O que um aviso de incidente deve informar?',
      'Comunicação',
      ['impacto', 'o que ocorre e o impacto', 'impacto e previsão'],
      'Impacto e próxima atualização.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que realizar post-mortem sem culpa?',
      'Para identificar causas e melhorias sem inibir o relato',
      [
        ['Para punir o responsável pelo incidente', 'Não é o objetivo.'],
        ['Para esconder as falhas dos gestores', 'Não é o objetivo.'],
      ],
      'Aprendizado contínuo.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual o primeiro item de um runbook?',
      'Início',
      ['gatilho', 'o gatilho'],
      'O gatilho ativa o procedimento.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que testar o runbook em simulações?',
      'Para encontrar falhas e lacunas antes de um incidente real',
      [
        ['Para aumentar o número de incidentes', 'Não é o objetivo.'],
        ['Para dispensar a documentação', 'Não dispensa.'],
      ],
      'Treino torna o procedimento confiável.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva proximo(passo): receba um passo entre gatilho, escopo, triagem, camadas, escalar, comunicar, validar, posincidente e devolva o seguinte, ou "fim" se for o último ou desconhecido.',
    'function proximo(passo) {\n  // seu código aqui\n}',
    'function proximo(passo) {\n  const p = ["gatilho", "escopo", "triagem", "camadas", "escalar", "comunicar", "validar", "posincidente"];\n  const i = p.indexOf(passo);\n  return i >= 0 && i < p.length - 1 ? p[i + 1] : "fim";\n}',
    'proximo',
    [
      { argumentos: ['gatilho'], esperado: 'escopo' },
      { argumentos: ['camadas'], esperado: 'escalar' },
      { argumentos: ['posincidente'], esperado: 'fim' },
      { argumentos: ['x'], esperado: 'fim' },
    ],
    ['Use uma lista ordenada.', 'Verifique o índice.'],
    'Um fluxo ordenado evita esquecer etapas.',
  ),
  rec: [
    associar(
      'Associe a etapa ao propósito.',
      [
        ['Gatilho', 'Ativa o procedimento'],
        ['Escopo', 'Mede o alcance'],
        ['Escalonamento', 'Aciona quem resolve'],
        ['Pós-incidente', 'Aprende e melhora'],
      ],
      'Runbook.',
    ),
    completar(
      'Complete o nome do documento de procedimento.',
      'O ___ descreve passo a passo como tratar um incidente',
      [{ aceitas: ['runbook'], feedback: 'Runbook.' }],
      'Sete letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique o valor de um runbook de incidentes de rede.',
    modelo:
      'Padroniza a resposta com passos testados, reduz o tempo de diagnóstico e de comunicação, evita esquecer etapas sob pressão e transforma lições em melhorias contínuas.',
    rubrica: ['Citou padronização', 'Citou redução de tempo', 'Citou melhoria contínua'],
  },
  resumo: [
    'Gatilho, escopo, triagem, camadas.',
    'Escalar e comunicar.',
    'Validar e aprender.',
    'Teste o runbook.',
  ],
  cards: [
    ['Runbook?', 'Procedimento passo a passo.'],
    ['Primeiro passo?', 'Gatilho.'],
    ['Aviso?', 'Impacto e previsão.'],
    ['Pós?', 'Lições.'],
  ],
  conexoes: {
    disciplinas: [
      'Operações: gestão de incidentes.',
      'Redes: método por camadas.',
      'Governança: melhoria contínua.',
    ],
    profissional: 'O runbook é o resultado prático de todo o curso.',
  },
  extra: {
    contexto:
      'O runbook é o "manual de emergência" da rede: o que fazer, em que ordem e quem acionar quando algo falha. Em um incidente, o estresse faz esquecer passos básicos; um bom runbook torna a resposta calma, rápida e repetível, até para quem acabou de chegar à equipe.',
    fundamentos:
      '**Estrutura de um runbook de incidente de rede**\n\n1. **Gatilho:** como identificar (alerta, sintoma, quantidade de usuários).\n2. **Impacto e severidade:** quem e o que para, prioridade e SLA.\n3. **Triagem rápida (5 min):** quantos afetados? um local ou vários? mudou algo recentemente?\n4. **Diagnóstico por camadas:** física > enlace > IP > transporte > aplicação, com **comandos e resultados esperados**.\n5. **Contenção/contorno:** reiniciar, trocar para link de backup, isolar a porta/loop.\n6. **Escalonamento:** quando e para quem (rede N3, operadora, segurança), com contatos e horários.\n7. **Comunicação:** mensagens padrão para usuários e gestores em cada fase.\n8. **Resolução e validação:** testes que confirmam o serviço voltou.\n9. **Pós-incidente:** linha do tempo, causa raiz, ações para evitar recorrência.\n\n**Boas práticas**\n- Frases curtas, passos numerados, comandos copiáveis.\n- **Um dono** por incidente (comandante) e outro para comunicação.\n- Registrar horários de cada ação.\n- Revisar o runbook após cada uso.',
    casos:
      '**Caso 1 — "queda de link da filial" (resumo do runbook).**\nGatilho: monitor perde a filial. Triagem: só ela? sim. Camadas: roteador da filial acessível? não. Operadora: abre chamado. Contorno: ativar 4G. Comunicação: avisar o gestor da filial. Validação: ERP abre. Pós: causa e prazo da operadora.\n\n**Caso 2 — loop na rede.**\nSintomas: tudo lento, CPU alta no switch. Runbook manda identificar a porta com maior tráfego de broadcast, desabilitá-la e investigar o cabo ligado errado.\n\n**Caso 3 — melhoria contínua.**\nNo pós-incidente descobre-se que o contato da operadora estava desatualizado; o runbook é corrigido para a próxima vez.',
  },
});
