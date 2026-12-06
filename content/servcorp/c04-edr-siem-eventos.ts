import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv14 = montar({
  id: 'servcorp.m03.a04',
  titulo: 'EDR, SIEM e eventos de segurança',
  objetivo: 'Entender EDR, SIEM, eventos do Windows e como correlacionar sinais de ataque.',
  pre: ['servcorp.m03.a03'],
  min: 30,
  diag: mc(
    'O que um SIEM faz?',
    'Coleta e correlaciona logs de várias fontes para detectar incidentes',
    [
      ['Instala patches nos servidores', 'Não é isso.'],
      ['Cria backups', 'Não é isso.'],
    ],
    'Visão central de eventos.',
    0,
  ),
  simples: {
    titulo: 'Enxergar o ataque',
    texto:
      '**EDR (Endpoint Detection and Response):** agente no equipamento que detecta e responde a comportamentos suspeitos (isolar máquina, matar processo).\n\n**SIEM:** concentra **logs** (AD, firewalls, servidores, nuvem), **correlaciona** e gera alertas. O **SOC** analisa.\n\n**Eventos do Windows úteis:**\n- **4624** logon com sucesso; **4625** falha.\n- **4740** conta bloqueada.\n- **4720** conta criada; **4728/4732** adição a grupo.\n- **4672** privilégios especiais.\n- **1102** log apagado.\n\n**Sinais de alerta:**\n- Muitas falhas seguidas e depois sucesso (**força bruta**).\n- Logons em horário/local incomuns.\n- Conta nova privilegiada.\n- Limpeza de logs.\n- Execução de ferramentas administrativas incomuns.\n\n**Resposta do suporte:** preservar evidências, **não reiniciar** sem orientação, **isolar** conforme o procedimento e escalar ao SOC.\n\n**Cuidados:** logs contêm dados pessoais (LGPD); acesso restrito e retenção definida.\n\n**Falsos positivos:** nem todo alerta é ataque; **contexto** (mudança planejada, usuário em viagem) importa.',
    essencial:
      'EDR protege o equipamento; SIEM correlaciona logs; o suporte preserva evidências e escala ao SOC.',
    guiado:
      'Alerta suspeito:\n1. Preserve evidências.\n2. Não reinicie.\n3. Isole se o procedimento mandar.\n4. Escale ao SOC.',
    tecnico:
      '**Threat hunting** procura ameaças ativamente. **MITRE ATT&CK** classifica técnicas. **UEBA** detecta desvios de comportamento. **Playbooks** padronizam a resposta. **Retenção de logs** permite investigações. **Sincronização de horário** é essencial para correlação. **Alertas** devem ser priorizados por risco.',
  },
  analogia: {
    titulo: 'Central de câmeras',
    texto:
      'Cada câmera vê um canto; a central junta as imagens e percebe que a mesma pessoa passou por várias portas fora de hora.',
    limites: 'Câmeras mostram imagens; logs mostram ações, e a correlação exige o horário correto.',
  },
  demo: {
    titulo: 'Força bruta?',
    instrucoes: 'Detecta muitas falhas seguidas e um sucesso.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function forca(eventos) {\n  const falhas = eventos.filter((e) => e === "falha").length;\n  return falhas >= 5 && eventos[eventos.length - 1] === "sucesso";\n}\nconsole.log(forca(["falha","falha","falha","falha","falha","sucesso"]), forca(["falha","sucesso"]));',
    },
  },
  tecnica: {
    titulo: 'Eventos',
    texto:
      '- 4624 e 4625: logon.\n- 4740: bloqueio.\n- 4720 e 4732: contas e grupos.\n- 1102: log apagado.',
  },
  diagrama: {
    titulo: 'Resposta ao alerta',
    nos: [
      { forma: 'inicio', texto: 'Alerta de atividade suspeita' },
      { forma: 'passo', texto: 'Preservar evidências' },
      { forma: 'passo', texto: 'Isolar conforme o procedimento' },
      { forma: 'fim', texto: 'Escalar ao SOC e registrar' },
    ],
    descricao: 'Não corrija sozinho.',
  },
  exemplo: {
    titulo: 'Sequência suspeita',
    codigo: {
      linguagem: 'powershell',
      fonte: '4625 ana.silva 03:12 (x30)\n4624 ana.silva 03:14 origem 203.0.113.9',
    },
    comentarios: [
      { linha: 1, texto: '30 falhas de madrugada.' },
      { linha: 2, texto: 'Sucesso depois de várias falhas.' },
    ],
  },
  guiado: [
    prever(
      'Qual evento indica que o log de segurança foi apagado?',
      'Evento',
      ['1102'],
      '1102.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que a hora sincronizada importa para o SIEM?',
      'Para correlacionar eventos de várias fontes na ordem correta',
      [
        ['Para economizar energia', 'Não é isso.'],
        ['Para aumentar o tamanho dos logs', 'Não é isso.'],
      ],
      'Sem a hora certa, a linha do tempo se perde.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que significa EDR?',
      'Sigla',
      ['endpoint detection and response', 'detecção e resposta em endpoint'],
      'EDR.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que o suporte deve evitar ao suspeitar de invasão?',
      'Reiniciar ou apagar evidências sem orientação',
      [
        ['Registrar o chamado', 'É necessário.'],
        ['Escalar ao SOC', 'É necessário.'],
      ],
      'Preserve o estado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva forca(eventos): devolva true se houver 5 ou mais "falha" e o último evento for "sucesso".',
    'function forca(eventos) {\n  // seu código aqui\n}',
    'function forca(eventos) {\n  const falhas = eventos.filter((e) => e === "falha").length;\n  return falhas >= 5 && eventos[eventos.length - 1] === "sucesso";\n}',
    'forca',
    [
      { argumentos: [['falha', 'falha', 'falha', 'falha', 'falha', 'sucesso']], esperado: true },
      { argumentos: [['falha', 'sucesso']], esperado: false },
      { argumentos: [['falha', 'falha', 'falha', 'falha', 'falha']], esperado: false },
    ],
    ['Conte as falhas.', 'Confira o último evento.'],
    'Correlação simples já revela padrões.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['SIEM', 'Correlaciona logs'],
        ['EDR', 'Protege e responde no equipamento'],
        ['SOC', 'Equipe de monitoramento'],
        ['4740', 'Conta bloqueada'],
      ],
      'Detecção.',
    ),
    completar(
      'Complete o evento de logon bem-sucedido.',
      'O evento ___ indica logon com sucesso',
      [{ aceitas: ['4624'], feedback: '4624.' }],
      'Quatro dígitos.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como o suporte deve reagir a um alerta de atividade suspeita.',
    modelo:
      'Preservar evidências, não reiniciar nem apagar nada sem orientação, isolar o equipamento se o procedimento mandar, registrar horários e escalar ao SOC.',
    rubrica: ['Citou preservar evidências', 'Citou não reiniciar', 'Citou escalar ao SOC'],
  },
  resumo: [
    'EDR no equipamento.',
    'SIEM correlaciona.',
    'Eventos 4624, 4625, 4740, 1102.',
    'Preserve e escale.',
  ],
  cards: [
    ['SIEM?', 'Correlação de logs.'],
    ['Log apagado?', '1102.'],
    ['Equipe?', 'SOC.'],
    ['Reação?', 'Preservar e escalar.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: detecção.', 'Servidores: logs.', 'Governança: LGPD.'],
    profissional: 'O suporte é fonte de sinais para a segurança.',
  },
  extra: {
    contexto:
      'Antivírus clássico procurava "assinaturas". Hoje há **EDR** (que observa o comportamento nos equipamentos) e **SIEM** (que reúne e correlaciona logs de tudo). Como alguém do suporte, você verá alertas, abrirá casos e ajudará a decidir se uma atividade é normal ou suspeita.',
    fundamentos:
      '**EDR (Endpoint Detection and Response)**\n\nAgente nos computadores/servidores que registra processos, conexões e arquivos e detecta **comportamento suspeito** (ex.: Word abrindo PowerShell). Permite **isolar** o equipamento da rede, matar processos e coletar evidências.\n\n**SIEM (Security Information and Event Management)**\n\nCentraliza logs (AD, firewall, VPN, e-mail, EDR) e os **correlaciona** com regras, gerando alertas. Exemplo: 50 falhas de login seguidas de um sucesso, de um país incomum.\n\n**Eventos úteis do Windows**\n- **4624:** logon bem-sucedido. **4625:** falha de logon. **4740:** conta bloqueada.\n- **4720:** conta criada. **4728/4732:** adicionado a grupo. **1102:** log de auditoria apagado (suspeito).\n- **Tipo de logon:** 2 (local), 3 (rede), 10 (remoto/RDP).\n\n**Triagem de alerta**\n1. **O que disparou** e em qual ativo/usuário?\n2. **É esperado?** (manutenção, atividade conhecida)\n3. **Contexto:** horário, local, histórico.\n4. **Gravidade e escopo:** um equipamento ou vários?\n5. **Ação:** ignorar com justificativa, monitorar, isolar ou escalar para segurança.\n\n**Falso positivo/negativo:** o primeiro é alarme sem ameaça; o segundo é ameaça sem alarme, o mais perigoso. Registre decisões para melhorar as regras.',
    casos:
      '**Caso 1 — muitas falhas 4625 seguidas de 4624.**\nPadrão de força bruta bem-sucedida em uma conta. Ação: bloquear/resetar a conta, revogar sessões, abrir incidente e verificar atividade pós-login.\n\n**Caso 2 — alerta de EDR: Word executando PowerShell.**\nProvável macro maliciosa. O equipamento é **isolado** da rede, coleta-se evidência e o usuário é contatado. Só depois se decide limpar ou reinstalar.\n\n**Caso 3 — alerta que é rotina.**\nAtualização de software pelo time de TI dispara regra. Documenta-se e cria-se exceção específica, sem desativar a regra inteira.',
  },
});
