import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv20 = montar({
  id: 'servcorp.m04.a05',
  titulo: 'Projeto final: plano de continuidade — "queda do ERP"',
  objetivo:
    'Montar um runbook completo para a queda de um sistema crítico, integrando diagnóstico, escalonamento, comunicação, continuidade e melhoria.',
  pre: ['servcorp.m04.a04'],
  min: 30,
  diag: mc(
    'O que um plano de continuidade deve definir para um sistema crítico?',
    'Responsáveis, passos de recuperação, contatos, RTO/RPO e comunicação',
    [
      ['Apenas o nome do sistema', 'Insuficiente.'],
      ['Somente a lista de usuários', 'Insuficiente.'],
    ],
    'Planejar antes da crise.',
    0,
  ),
  simples: {
    titulo: 'O ERP caiu — e agora?',
    texto:
      '**Cenário:** o ERP, usado por milhares de pessoas, está indisponível.\n\n**1. Detecção e triagem:** alertas e chamados; prioridade P1; **incidente maior**; abrir canal de crise.\n\n**2. Escopo:** todos ou alguns? só acesso, ou lentidão? cheque o **monitoramento**.\n\n**3. Diagnóstico por camadas:**\n- Usuário/rede: cabo, Wi-Fi, VPN, DNS.\n- Acesso: AD/SSO, certificado, licença.\n- Aplicação: serviços, filas, logs.\n- Servidor/VM: CPU, memória, disco, hipervisor.\n- Banco e storage: espaço, latência.\n- Dependências: balanceador, firewall, integrações.\n\n**4. O que mudou?** mudanças recentes, patches, certificados vencidos, rotinas.\n\n**5. Escalonamento:** time do ERP, banco, servidores, redes, segurança, fornecedor (contatos e SLA).\n\n**6. Comunicação:** aviso inicial, atualizações regulares, previsão, contorno.\n\n**7. Continuidade do negócio:** procedimentos manuais, planilhas, **modo de contingência**, priorizar processos críticos.\n\n**8. Recuperação:** restaurar serviço (RTO), validar dados (RPO), teste com usuários-chave.\n\n**9. Pós-incidente:** linha do tempo, RCA, ações com dono e prazo, atualização do runbook e do CMDB.\n\n**Indicadores:** MTTD, MTTR, impacto (usuários × horas), reincidência.',
    essencial:
      'Um runbook de queda de sistema crítico integra todo o curso: triagem, camadas, escalonamento, comunicação, contingência e aprendizado.',
    guiado: 'Na queda de um sistema:\n1. Escopo.\n2. Camadas.\n3. Comunicar.\n4. Contingência.',
    tecnico:
      '**Contingência** mantém o negócio rodando durante a queda. **Ensaios** (game days) validam o plano. **Dependências** mapeadas no CMDB aceleram o diagnóstico. **Fornecedores** têm SLAs: contatos atualizados são vitais. **Comunicação** com o negócio é parte da solução. **Atualize** o runbook após cada incidente.',
  },
  analogia: {
    titulo: 'Plano de evacuação do prédio',
    texto:
      'Todos sabem a saída, quem lidera e o ponto de encontro. O plano existe antes da emergência e é testado.',
    limites:
      'A evacuação é um evento; a recuperação do ERP pode durar horas e exige comunicação contínua.',
  },
  demo: {
    titulo: 'Plano completo?',
    instrucoes: 'Verifica se o plano tem todos os itens.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function faltam(plano) {\n  const itens = ["escopo", "diagnostico", "escalonamento", "comunicacao", "contingencia", "recuperacao", "posincidente"];\n  return itens.filter((i) => !plano.includes(i));\n}\nconsole.log(faltam(["escopo", "diagnostico", "comunicacao"]));',
    },
  },
  tecnica: {
    titulo: 'Itens do plano',
    texto:
      '- Escopo e diagnóstico.\n- Escalonamento e comunicação.\n- Contingência e recuperação.\n- Pós-incidente.',
  },
  diagrama: {
    titulo: 'Queda do ERP',
    nos: [
      { forma: 'inicio', texto: 'ERP indisponível' },
      { forma: 'passo', texto: 'Escopo, camadas e escalonamento' },
      { forma: 'passo', texto: 'Comunicação e contingência' },
      { forma: 'fim', texto: 'Recuperação, validação e RCA' },
    ],
    descricao: 'Tudo com registro.',
  },
  exemplo: {
    titulo: 'Comunicado',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Assunto: [Incidente] ERP indisponível\nImpacto: todas as unidades\nSituação: times de aplicação e banco analisando\nContorno: processos manuais prioritários\nPróxima atualização: 10:30',
    },
    comentarios: [
      { linha: 2, texto: 'Impacto.' },
      { linha: 3, texto: 'Situação.' },
      { linha: 4, texto: 'Contorno.' },
      { linha: 5, texto: 'Próxima atualização.' },
    ],
  },
  guiado: [
    prever(
      'O que é contingência de negócio?',
      'Contingência',
      ['manter o negócio rodando durante a queda', 'procedimento alternativo', 'processos manuais'],
      'Alternativa para continuar operando.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que ensaiar o plano de continuidade?',
      'Para validar o plano e treinar a equipe antes de um incidente real',
      [
        ['Para criar incidentes de propósito', 'Não é objetivo.'],
        ['Para dispensar a documentação', 'Não dispensa.'],
      ],
      'Ensaios revelam lacunas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que atualizar após um incidente?',
      'Documentos',
      ['o runbook', 'runbook', 'runbook e cmdb'],
      'Runbook e CMDB.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Qual indicador mede o tempo médio para restaurar o serviço?',
      'MTTR',
      [
        ['MTTD, que mede o tempo para detectar', 'É detecção.'],
        ['FCR, resolução no primeiro contato', 'É outro indicador.'],
      ],
      'Mean Time To Restore.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva faltam(plano): receba a lista de itens do plano e devolva os que faltam entre escopo, diagnostico, escalonamento, comunicacao, contingencia, recuperacao e posincidente (nessa ordem).',
    'function faltam(plano) {\n  // seu código aqui\n}',
    'function faltam(plano) {\n  const itens = ["escopo", "diagnostico", "escalonamento", "comunicacao", "contingencia", "recuperacao", "posincidente"];\n  return itens.filter((i) => !plano.includes(i));\n}',
    'faltam',
    [
      {
        argumentos: [['escopo', 'diagnostico', 'comunicacao']],
        esperado: ['escalonamento', 'contingencia', 'recuperacao', 'posincidente'],
      },
      {
        argumentos: [[]],
        esperado: [
          'escopo',
          'diagnostico',
          'escalonamento',
          'comunicacao',
          'contingencia',
          'recuperacao',
          'posincidente',
        ],
      },
      {
        argumentos: [
          [
            'escopo',
            'diagnostico',
            'escalonamento',
            'comunicacao',
            'contingencia',
            'recuperacao',
            'posincidente',
          ],
        ],
        esperado: [],
      },
    ],
    ['Use uma lista de itens obrigatórios.', 'Filtre os ausentes.'],
    'Checklists garantem planos completos.',
  ),
  rec: [
    associar(
      'Associe o item ao propósito.',
      [
        ['Escopo', 'Medir o alcance'],
        ['Escalonamento', 'Acionar quem resolve'],
        ['Contingência', 'Manter o negócio funcionando'],
        ['Pós-incidente', 'Aprender e melhorar'],
      ],
      'Plano de continuidade.',
    ),
    completar(
      'Complete o indicador de tempo para restaurar.',
      '___ = Mean Time To Restore',
      [{ aceitas: ['MTTR'], feedback: 'MTTR.' }],
      'Quatro letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um plano de continuidade integra diagnóstico e comunicação.',
    modelo:
      'Porque restaurar o serviço exige encontrar a causa e, ao mesmo tempo, manter o negócio informado e operando por contingência, e o plano organiza responsáveis, passos e mensagens sob pressão.',
    rubrica: ['Citou diagnóstico', 'Citou comunicação', 'Citou contingência ou organização'],
  },
  resumo: [
    'Escopo, camadas, escalonamento.',
    'Comunicação e contingência.',
    'Recuperação e validação.',
    'RCA e melhoria.',
  ],
  cards: [
    ['Plano?', 'Antes da crise.'],
    ['Contingência?', 'Negócio rodando.'],
    ['MTTR?', 'Tempo para restaurar.'],
    ['Depois?', 'RCA e melhoria.'],
  ],
  conexoes: {
    disciplinas: [
      'Operações: continuidade.',
      'Servidores: infraestrutura.',
      'Governança: gestão de crises.',
    ],
    profissional: 'Este é o resultado prático de todo o programa de infraestrutura.',
  },
  extra: {
    contexto:
      'A "queda do ERP" é o cenário em que tudo que você aprendeu se encontra: sistemas, rede, identidade, backup, comunicação e decisão sob pressão. Um **plano de continuidade** descreve como a empresa segue operando e volta ao normal, e é o que diferencia uma crise controlada de um caos.',
    fundamentos:
      '**Componentes do plano**\n\n1. **Análise de impacto no negócio (BIA):** o que o ERP faz, quais processos param, quanto custa cada hora parada.\n2. **RTO e RPO** do ERP e de seus dependentes (banco, aplicação, rede, autenticação, impressão fiscal).\n3. **Mapa de dependências** (CMDB): servidores, links, certificados, contas de serviço.\n4. **Estratégia de recuperação:** failover para réplica, restauração de backup, site alternativo.\n5. **Procedimentos passo a passo** (runbooks), com responsáveis e contatos.\n6. **Comunicação:** quem avisa quem, modelos de mensagem, periodicidade das atualizações.\n7. **Contorno manual:** como a operação continua sem o sistema (planilhas, formulários) e como os dados são reentrados depois.\n8. **Testes:** simulações periódicas e revisão.\n\n**Etapas na crise**\n- **Declarar o incidente** e nomear o comandante.\n- **Avaliar** escopo e causa provável (mudança recente? infraestrutura? segurança?).\n- **Conter e recuperar** conforme a prioridade de RTO.\n- **Validar** com os usuários-chave antes de declarar normalizado.\n- **Pós-crise:** causa raiz e melhorias.\n\n**Ordem típica de recuperação:** infraestrutura base (rede, DNS, AD) > banco de dados > aplicação > acesso dos usuários > integrações.',
    casos:
      '**Caso 1 — ordem de recuperação.**\nRestaurar a aplicação do ERP antes do banco não funciona. O plano define: rede > DNS/AD > banco > aplicação > validação por usuários-chave, cada etapa com teste.\n\n**Caso 2 — comunicação em crise.**\nA cada 30 minutos, mensagem curta: "Situação, impacto, o que estamos fazendo, próxima atualização às 10h30". Reduz ligações e ansiedade.\n\n**Caso 3 — contorno manual.**\nEnquanto o ERP volta, o faturamento usa planilha controlada. Depois, os dados são lançados com conferência para evitar duplicidade.',
  },
});
