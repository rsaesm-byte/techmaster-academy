import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv03 = montar({
  id: 'servcorp.m01.a03',
  titulo: 'GPO avançada: precedência, filtros e solução de problemas',
  objetivo: 'Dominar herança, Enforced, bloqueio, filtros de segurança, WMI e depuração de GPOs.',
  pre: ['servcorp.m01.a02'],
  min: 30,
  diag: mc(
    'O que faz uma GPO marcada como Enforced?',
    'Impede que OUs inferiores sobrescrevam suas configurações',
    [
      ['Apaga todas as demais GPOs', 'Não apaga.'],
      ['Aplica a GPO apenas a administradores', 'Não é isso.'],
    ],
    'Enforced prevalece sobre bloqueio de herança.',
    0,
  ),
  simples: {
    titulo: 'Políticas sob controle',
    texto:
      '**Precedência (LSDOU):** Local → Site → Domínio → OU; a mais próxima vence, exceto **Enforced**.\n\n**Mecanismos:**\n- **Block Inheritance:** a OU bloqueia GPOs superiores.\n- **Enforced:** a GPO superior se impõe.\n- **Filtro de segurança:** a GPO só vale para os grupos listados (precisa de Read e Apply).\n- **Filtro WMI:** condições (ex.: versão do SO, fabricante).\n- **Loopback:** aplica configurações de usuário conforme o computador (quiosques, VDI).\n\n**Computador × usuário:** configurações de **computador** aplicam na inicialização; de **usuário**, no logon.\n\n**Depuração:**\n- `gpresult /h relatorio.html`\n- **Resultant Set of Policy.**\n- **Group Policy Modeling.**\n- Eventos GroupPolicy no Visualizador de Eventos.\n- Verifique **SYSVOL**, DNS e permissões.\n\n**Boas práticas:** nomes claros, poucas GPOs por finalidade, **testar em OU piloto**, **documentar**, **backup de GPOs**, e mudanças sob gestão de mudanças.\n\n**Erro clássico:** alterar uma GPO global sem teste e afetar milhares de máquinas.',
    essencial:
      'Herança LSDOU, Enforced e bloqueio, filtros e WMI definem quem recebe; teste sempre em OU piloto.',
    guiado: 'GPO não aplica:\n1. gpresult.\n2. OU e filtro.\n3. WMI.\n4. SYSVOL e DNS.',
    tecnico:
      '**Preferências (GPP)** diferem de políticas. **Item-level targeting** refina quem recebe a preferência. **Processamento lento** no logon pode vir de GPOs pesadas ou scripts. **Políticas de senha** de domínio ficam na GPO de domínio. **Fine-Grained Password Policy** abrange grupos. **Versão** da GPO deve coincidir entre AD e SYSVOL.',
  },
  analogia: {
    titulo: 'Regras do condomínio e do bloco',
    texto:
      'O condomínio impõe algumas regras (Enforced); o bloco pode bloquear outras, mas não as impostas. Um morador só segue a regra se estiver na lista.',
    limites:
      'No condomínio as regras são papel; nas GPOs, o cliente aplica sozinho e pode ficar de fora por filtro.',
  },
  demo: {
    titulo: 'Quem recebe?',
    instrucoes: 'Simula filtro de segurança por grupo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function recebe(usuario, gpo) {\n  return gpo.grupos.some((g) => usuario.grupos.includes(g));\n}\nconsole.log(recebe({ grupos: ["FIN"] }, { grupos: ["FIN", "RH"] }), recebe({ grupos: ["TI"] }, { grupos: ["FIN"] }));',
    },
  },
  tecnica: {
    titulo: 'Recursos',
    texto:
      '- Enforced e bloqueio.\n- Filtro de segurança e WMI.\n- Loopback.\n- OU piloto para testes.',
  },
  diagrama: {
    titulo: 'Depurar GPO',
    nos: [
      { forma: 'inicio', texto: 'GPO não aplicou' },
      { forma: 'passo', texto: 'gpresult /h' },
      { forma: 'decisao', texto: 'Filtrada, OU errada ou erro de leitura?' },
      { forma: 'fim', texto: 'Corrigir e testar na OU piloto' },
    ],
    descricao: 'Evite mudar em produção sem teste.',
  },
  exemplo: {
    titulo: 'Relatório',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'gpresult /h c:\\\\temp\\\\gp.html\nDenied GPOs:\n  GPO-Financeiro  Motivo: Security Filtering',
    },
    comentarios: [
      { linha: 2, texto: 'Gera o relatório.' },
      { linha: 3, texto: 'GPOs negadas.' },
      { linha: 4, texto: 'Motivo da negação.' },
    ],
  },
  guiado: [
    prever(
      'Qual o efeito do bloqueio de herança em uma OU?',
      'Block Inheritance',
      ['impede gpos superiores', 'bloqueia gpos superiores', 'bloqueia as gpos de cima'],
      'Bloqueia GPOs herdadas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que usar uma OU piloto?',
      'Para testar a GPO em poucas máquinas antes da produção',
      [
        ['Para dobrar a velocidade do servidor', 'Não é isso.'],
        ['Para ocultar a GPO dos usuários', 'Não é isso.'],
      ],
      'Reduz o risco de mudanças.',
      0,
    ),
  ],
  indep: [
    prever(
      'Para quê serve o filtro WMI?',
      'Condição',
      [
        'aplicar por condição',
        'condições como versão do so',
        'filtrar por atributos do computador',
      ],
      'Aplica por atributos do computador.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Quando o loopback é útil?',
      'Em quiosques ou VDI, aplicando política de usuário conforme o computador',
      [
        ['Em e-mails externos', 'Não é isso.'],
        ['Em servidores DNS', 'Não é isso.'],
      ],
      'Controla o ambiente por máquina.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva recebe(usuario, gpo): devolva true se algum grupo do usuário estiver nos grupos da GPO.',
    'function recebe(usuario, gpo) {\n  // seu código aqui\n}',
    'function recebe(usuario, gpo) {\n  return gpo.grupos.some((g) => usuario.grupos.includes(g));\n}',
    'recebe',
    [
      { argumentos: [{ grupos: ['FIN'] }, { grupos: ['FIN', 'RH'] }], esperado: true },
      { argumentos: [{ grupos: ['TI'] }, { grupos: ['FIN'] }], esperado: false },
      { argumentos: [{ grupos: [] }, { grupos: ['A'] }], esperado: false },
    ],
    ['Use some.', 'Verifique includes.'],
    'Filtros de segurança funcionam por pertencimento.',
  ),
  rec: [
    associar(
      'Associe o recurso ao efeito.',
      [
        ['Enforced', 'Impede sobrescrita'],
        ['Block Inheritance', 'Bloqueia GPOs superiores'],
        ['Filtro de segurança', 'Aplica a grupos específicos'],
        ['Loopback', 'Política de usuário por computador'],
      ],
      'GPO.',
    ),
    completar(
      'Complete a área do servidor onde as GPOs são replicadas.',
      'As GPOs ficam em ___',
      [{ aceitas: ['SYSVOL'], feedback: 'SYSVOL.' }],
      'Seis letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como depurar uma GPO que não está sendo aplicada.',
    modelo:
      'Gerar o gpresult para ver as GPOs negadas e o motivo, conferir OU, filtro de segurança e WMI, e verificar SYSVOL, DNS e permissões antes de corrigir e testar em OU piloto.',
    rubrica: ['Citou gpresult', 'Citou OU, filtro ou WMI', 'Citou teste em piloto'],
  },
  resumo: ['LSDOU e Enforced.', 'Filtros de segurança e WMI.', 'gpresult /h.', 'OU piloto.'],
  cards: [
    ['Impor?', 'Enforced.'],
    ['Bloquear?', 'Block Inheritance.'],
    ['Filtrar?', 'Grupos e WMI.'],
    ['Testar?', 'OU piloto.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: GPO.', 'Segurança: hardening.', 'Governança: mudanças.'],
    profissional: 'Dominar GPO reduz incidentes em massa.',
  },
  extra: {
    contexto:
      'Políticas de Grupo avançadas explicam as situações em que "a GPO está aplicada, mas não funciona" ou "duas políticas brigam". Dominar precedência, filtros e diagnóstico evita mexer à toa e dá segurança para propor mudanças.',
    fundamentos:
      '**Precedência e herança**\n\n- **LSDOU:** Local > Site > Domínio > OU (a última, mais perto do objeto, vence).\n- **Enforced (imposta):** uma GPO marcada assim não pode ser sobrescrita por GPO de nível inferior.\n- **Bloquear herança:** uma OU recusa GPOs de níveis acima (exceto as impostas).\n- **Ordem de vínculo:** entre GPOs no mesmo nível, a de **menor número** tem **maior** prioridade.\n\n**Configurações de computador x de usuário**\nAs de computador aplicam no boot; as de usuário, no logon. Com **Loopback**, as configurações de usuário seguem o **computador** (úteis em salas/quiosques/terminal server).\n\n**Filtros**\n- **Filtro de segurança:** GPO só vale para o grupo com permissão *Aplicar política de grupo*.\n- **Filtro WMI:** por modelo, versão do Windows etc.\n- **Segmentação por preferência (item-level targeting).**\n\n**Diagnóstico**\n- `gpresult /r` ou `/h` no cliente (aplicadas e **negadas**, com motivo).\n- **Group Policy Modeling/Results (GPMC):** simula ou mostra o resultado.\n- **Replicação:** a GPO tem parte no AD e parte no **SYSVOL**; se não replicaram, a política falha.\n- Eventos de **GroupPolicy** no Visualizador.\n\n**Boas práticas:** nomear com padrão, **documentar** a finalidade, testar em OU piloto, não editar a *Default Domain Policy* sem necessidade.',
    casos:
      '**Caso 1 — GPO "aplicada", mas sem efeito.**\n`gpresult` mostra a GPO em *Negadas: filtro de segurança*. O grupo do usuário não tem permissão de aplicar. Ajustado o filtro, funciona.\n\n**Caso 2 — duas GPOs com papel de parede diferente.**\nA de OU vence a do domínio. Se a do domínio é *Enforced*, ela passa a vencer. Entender a ordem evita adivinhar.\n\n**Caso 3 — política só aplica ao reiniciar.**\nUma configuração de computador (instalação de software) exige reinício; `gpupdate /force` sozinho não basta.',
  },
});
