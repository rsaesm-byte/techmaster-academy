import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd13 = montar({
  id: 'suporte.m03.a03',
  titulo: 'E-mail: POP, IMAP, SMTP, Exchange e entrega',
  objetivo:
    'Entender os protocolos de e-mail, as portas, o fluxo de entrega e diagnosticar falhas de envio e recebimento.',
  pre: ['suporte.m03.a02'],
  min: 30,
  diag: mc(
    'Qual protocolo envia e-mails de um cliente para o servidor?',
    'SMTP',
    [
      ['POP3, usado apenas para baixar mensagens do servidor', 'POP3 recebe.'],
      ['IMAP, usado para sincronizar caixas de entrada', 'IMAP sincroniza.'],
    ],
    'SMTP envia; POP3 e IMAP recebem.',
    0,
  ),
  simples: {
    titulo: 'Como o e-mail viaja',
    texto:
      '**Protocolos:**\n- **SMTP** (envio): portas 25 (entre servidores), **587** (envio com autenticação, STARTTLS) e 465 (SMTPS).\n- **POP3** (receber e baixar): 110 / **995** (SSL). Normalmente remove do servidor e não sincroniza entre dispositivos.\n- **IMAP** (receber e sincronizar): 143 / **993** (SSL). Mantém no servidor.\n- **Exchange:** MAPI/HTTP e EWS por **443**; usa **Autodiscover**.\n\n**Fluxo de entrega:** remetente → servidor de envio (SMTP) → consulta DNS (**MX**) do destino → servidor do destinatário → caixa.\n\n**DNS de e-mail:** **MX** (para onde entregar), **SPF**, **DKIM** e **DMARC** (autenticam o remetente e reduzem spoofing).\n\n**Problemas comuns:**\n- **Não envia:** porta bloqueada, autenticação, limite, SPF.\n- **Não recebe:** caixa cheia, MX errado, filtro anti-spam, quarentena.\n- **Duplicadas ou sumindo (POP):** POP baixando e apagando do servidor.\n- **NDR:** leia o código e o motivo.\n\n**Teste:** `Test-NetConnection servidor -Port 587`.',
    essencial:
      'Envio é SMTP; recebimento é POP ou IMAP; Exchange usa 443; o DNS (MX, SPF, DKIM) decide a entrega.',
    guiado:
      'E-mail não sai/chega:\n1. Teste a porta.\n2. Leia o NDR.\n3. Confira cota e quarentena.\n4. Confira DNS (MX/SPF).',
    tecnico:
      'Em empresas modernas, **POP/IMAP/SMTP básico** costuma ser desativado em favor da **autenticação moderna**. **POP** não é adequado para múltiplos dispositivos. **Quarentena** de anti-spam retém mensagens legítimas: cheque o painel de segurança. **Rastreamento de mensagens** (message trace) mostra o caminho da mensagem. Limites de **tamanho de anexo** são comuns (ex.: 25 MB; confirme o limite da empresa).',
  },
  analogia: {
    titulo: 'Correio postal',
    texto:
      'SMTP é o carteiro que leva a carta; o MX é o endereço da agência de destino; POP é pegar a carta e levar para casa; IMAP é ler na agência, deixando lá.',
    limites:
      'No correio, a carta física só está em um lugar; no e-mail, várias cópias podem existir.',
  },
  demo: {
    titulo: 'Qual protocolo?',
    instrucoes: 'Indica a porta padrão segura de cada protocolo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function porta(p) {\n  const m = { smtp: 587, pop3: 995, imap: 993, exchange: 443 };\n  return m[p] || null;\n}\nconsole.log(porta("smtp"), porta("imap"), porta("pop3"), porta("x"));',
    },
  },
  tecnica: {
    titulo: 'Portas de e-mail',
    texto: '- SMTP: 587 (465 SMTPS).\n- POP3: 995.\n- IMAP: 993.\n- Exchange: 443.',
  },
  diagrama: {
    titulo: 'Fluxo de entrega',
    nos: [
      { forma: 'inicio', texto: 'Enviar mensagem' },
      { forma: 'passo', texto: 'Servidor SMTP consulta o MX' },
      { forma: 'passo', texto: 'Entrega ao servidor destino' },
      { forma: 'fim', texto: 'Caixa do destinatário (ou quarentena)' },
    ],
    descricao: 'DNS decide o caminho.',
  },
  exemplo: {
    titulo: 'Teste de porta SMTP',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Test-NetConnection smtp.empresa.com -Port 587\n\nRemotePort       : 587\nTcpTestSucceeded : False',
    },
    comentarios: [
      { linha: 3, texto: 'Porta de envio testada.' },
      { linha: 4, texto: 'False: a porta não abriu, provável bloqueio.' },
    ],
  },
  guiado: [
    prever(
      'Qual protocolo sincroniza a caixa entre vários dispositivos?',
      'POP, IMAP ou SMTP?',
      ['imap'],
      'IMAP mantém no servidor.',
      [{ resposta: 'pop', feedback: 'POP baixa e normalmente remove.' }],
      [],
      'powershell',
    ),
    mc(
      'Para que serve o registro MX?',
      'Indica ao mundo para onde entregar e-mails do domínio',
      [
        ['Define a senha do usuário do e-mail', 'Não tem relação com senha.'],
        ['Aumenta o tamanho máximo dos anexos', 'Não afeta anexos.'],
      ],
      'MX é o destino da entrega.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual registro ajuda a evitar spoofing do remetente?',
      'SPF, DKIM, DMARC',
      ['spf', 'dkim', 'dmarc', 'spf, dkim e dmarc'],
      'Autenticam o domínio do remetente.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que mensagens legítimas podem não chegar ao usuário?',
      'Porque o filtro anti-spam pode ter enviado para a quarentena',
      [
        ['Porque o servidor apaga as mensagens após uma hora', 'Não há essa regra padrão.'],
        ['Porque o Outlook bloqueia todas as mensagens externas', 'Não bloqueia todas.'],
      ],
      'Verifique a quarentena.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva porta(p): "smtp" devolve 587, "pop3" 995, "imap" 993, "exchange" 443; qualquer outro devolve null.',
    'function porta(p) {\n  // seu código aqui\n}',
    'function porta(p) {\n  const m = { smtp: 587, pop3: 995, imap: 993, exchange: 443 };\n  return m[p] || null;\n}',
    'porta',
    [
      { argumentos: ['smtp'], esperado: 587 },
      { argumentos: ['imap'], esperado: 993 },
      { argumentos: ['pop3'], esperado: 995 },
      { argumentos: ['exchange'], esperado: 443 },
      { argumentos: ['x'], esperado: null },
    ],
    ['Use um objeto.', 'Retorne null para desconhecido.'],
    'Conhecer as portas acelera o teste.',
  ),
  rec: [
    associar(
      'Associe o protocolo à função.',
      [
        ['SMTP', 'Enviar e-mail'],
        ['POP3', 'Baixar mensagens'],
        ['IMAP', 'Sincronizar a caixa'],
        ['MX', 'Destino de entrega do domínio'],
      ],
      'Protocolos de e-mail.',
    ),
    completar(
      'Complete a porta segura de IMAP.',
      'IMAP seguro usa a porta ___',
      [{ aceitas: ['993'], feedback: 'IMAP SSL/TLS.' }],
      'Três dígitos.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar um e-mail que não chega ao destinatário.',
    modelo:
      'Ler o NDR se houver, verificar o rastreamento da mensagem, quarentena e filtros, cota da caixa, e os registros de DNS (MX, SPF, DKIM) para entender onde a entrega falhou.',
    rubrica: ['Citou NDR ou rastreamento', 'Citou quarentena ou cota', 'Citou DNS'],
  },
  resumo: [
    'SMTP envia; POP e IMAP recebem.',
    'Portas: 587, 995, 993, 443.',
    'MX decide o destino.',
    'SPF, DKIM e DMARC autenticam.',
  ],
  cards: [
    ['Enviar?', 'SMTP.'],
    ['Sincronizar?', 'IMAP.'],
    ['Destino?', 'MX.'],
    ['Falha de entrega?', 'NDR.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: portas e DNS.',
      'Segurança: spoofing e phishing.',
      'Servidores: Exchange.',
    ],
    profissional: 'Saber o caminho do e-mail resolve muitos chamados.',
  },
  extra: {
    contexto:
      'E-mail parece simples, mas na prática passa por vários protocolos e servidores. Quando um e-mail "não chegou" ou "não sai", saber o caminho da mensagem separa o problema do usuário do problema do servidor ou do destinatário.\n\nTambém ajuda a entender o motivo de contas antigas (POP/IMAP) terem comportamento diferente das contas do Exchange.',
    fundamentos:
      '**Quem faz o quê**\n\n- **SMTP:** envia a mensagem (do seu computador ao servidor e entre servidores). Portas típicas: 587 (com TLS) e 25 (entre servidores).\n- **POP3:** baixa as mensagens do servidor para um único computador, normalmente **removendo-as do servidor**. Porta 995 com TLS.\n- **IMAP:** mantém as mensagens no servidor e sincroniza vários dispositivos. Porta 993 com TLS.\n- **Exchange (MAPI/HTTPS):** sincroniza e-mail, calendário e contatos, com autenticação moderna.\n\n**Caminho de um e-mail:** você envia > servidor de saída (SMTP) > busca o destino pelo **registro MX** do DNS > servidor do destinatário entrega na caixa.\n\n**Mensagem de erro importante:** o **NDR** (relatório de não entrega) traz um código. 5.1.1 = destinatário não existe; 5.2.2 = caixa cheia; 5.7.1 = recusado por política/spam.\n\n**Autenticação do domínio (SPF, DKIM, DMARC):** provam que o servidor que enviou tem permissão. Falhas levam a e-mails caindo no spam.\n\n**Dica:** POP em celular + computador: quem baixa primeiro "leva" a mensagem. Prefira IMAP ou Exchange.',
    casos:
      '**Caso 1 — e-mail volta com erro 5.1.1.**\nO NDR indica "destinatário não encontrado". Normalmente é endereço digitado errado. Confira e peça ao usuário para corrigir; não é problema de servidor.\n\n**Caso 2 — e-mails sumiram da caixa.**\nA conta está como POP em outro computador que baixou e apagou as mensagens do servidor. Para o futuro, migrar para IMAP/Exchange e configurar "manter cópia no servidor".\n\n**Caso 3 — e-mails de um cliente caem no spam.**\nVocê pede o cabeçalho da mensagem e vê SPF falhando no domínio do cliente. O contato deve ser com o responsável de TI do cliente para ajustar o SPF; do seu lado nada precisa mudar.',
  },
});
