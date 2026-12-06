import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc07 = montar({
  id: 'redescorp.m02.a02',
  titulo: 'VLANs e trunks (802.1Q)',
  objetivo: 'Entender VLANs, portas de acesso e trunk e diagnosticar usuários na VLAN errada.',
  pre: ['redescorp.m02.a01'],
  min: 30,
  diag: mc(
    'Para que serve uma VLAN?',
    'Segmentar logicamente uma rede física em domínios de broadcast separados',
    [
      ['Aumentar a velocidade do cabo de rede', 'Não muda a velocidade.'],
      ['Substituir o endereço IP dos dispositivos', 'VLAN não troca o IP.'],
    ],
    'VLANs separam grupos de dispositivos no mesmo switch.',
    0,
  ),
  simples: {
    titulo: 'Várias redes em um switch',
    texto:
      'Uma **VLAN** é uma rede lógica. Dispositivos de VLANs diferentes não se falam sem um roteador (ou switch L3).\n\n**Por quê:** segurança, menos broadcast, organização (Financeiro, Visitantes, Voz, Servidores).\n\n**Tipos de porta:**\n- **Acesso:** uma VLAN, para usuário ou impressora.\n- **Trunk:** carrega várias VLANs entre switches (etiquetas **802.1Q**), com **VLAN nativa** sem tag.\n\n**Cada VLAN tem sua sub-rede** (ex.: VLAN 20 = 10.20.20.0/24) e um **gateway** (SVI ou roteador).\n\n**Problemas típicos:**\n- Usuário em **VLAN errada**: pega IP de outra faixa ou não pega.\n- **Trunk** sem a VLAN permitida: usuário isolado.\n- **VLAN nativa divergente** entre as pontas.\n- Falta de **rota** entre VLANs.\n\n**Voz e dados:** o telefone IP usa VLAN de voz e o PC atrás dele, a de dados.\n\n**Comandos:** `show vlan brief`, `show interfaces trunk`, `show running-config interface Gi0/12`.',
    essencial:
      'Acesso = uma VLAN; trunk = várias com tag; cada VLAN tem sua sub-rede e seu gateway.',
    guiado:
      'Usuário com IP estranho:\n1. VLAN da porta.\n2. Trunk permite a VLAN?\n3. Gateway da VLAN.\n4. DHCP da VLAN.',
    tecnico:
      '**Private VLAN** e **ACLs** restringem comunicação. **Rede de visitantes** costuma ficar isolada. **VLAN dinâmica (802.1X)** atribui a VLAN conforme o usuário. **Inter-VLAN routing** ocorre no L3. Altere VLAN de porta só com **autorização** e registro. **Pruning** limita VLANs no trunk.',
  },
  analogia: {
    titulo: 'Prédio com andares separados',
    texto:
      'Cada VLAN é um andar privado: os moradores se falam, mas para visitar outro andar usam o elevador (roteador).',
    limites: 'O andar é físico; a VLAN divide logicamente no mesmo cabo.',
  },
  demo: {
    titulo: 'Mesma VLAN?',
    instrucoes: 'Indica se dois dispositivos se comunicam direto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function direto(a, b) {\n  return a.vlan === b.vlan;\n}\nconsole.log(direto({ vlan: 20 }, { vlan: 20 }), direto({ vlan: 20 }, { vlan: 30 }));',
    },
  },
  tecnica: {
    titulo: 'Acesso e trunk',
    texto:
      '- Acesso: uma VLAN.\n- Trunk: várias com 802.1Q.\n- Cada VLAN, uma sub-rede.\n- Entre VLANs: roteamento.',
  },
  diagrama: {
    titulo: 'Usuário na VLAN errada',
    nos: [
      { forma: 'inicio', texto: 'IP de faixa inesperada' },
      { forma: 'passo', texto: 'Ver VLAN da porta' },
      { forma: 'decisao', texto: 'VLAN correta?' },
      { forma: 'fim', texto: 'Corrigir com autorização e renovar o IP' },
    ],
    descricao: 'Compare faixa e VLAN.',
  },
  exemplo: {
    titulo: 'Trunk',
    codigo: {
      linguagem: 'shell',
      fonte:
        'show interfaces trunk\nPort   Mode  Encapsulation  Status   Native vlan\nGi0/48 on    802.1q         trunking 1\nVlans allowed: 10,20,30',
    },
    comentarios: [
      { linha: 3, texto: 'Link entre switches com 802.1Q.' },
      { linha: 4, texto: 'VLAN nativa.' },
      { linha: 5, texto: 'Só 10, 20 e 30 passam; outras ficam isoladas.' },
    ],
  },
  guiado: [
    prever(
      'Se o trunk só permite as VLANs 10, 20 e 30, o que acontece com a VLAN 40?',
      'Vlans allowed: 10,20,30',
      ['não passa', 'fica isolada', 'é bloqueada'],
      'Ela não atravessa o trunk.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que PC e telefone IP podem estar em VLANs diferentes?',
      'Para separar tráfego de voz e dados e aplicar QoS',
      [
        ['Porque o telefone usa outro tipo de cabo', 'Usam o mesmo cabo.'],
        ['Porque o PC não suporta VLAN', 'Suporta.'],
      ],
      'VLAN de voz isola e prioriza.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que significa 802.1Q?',
      'Padrão de VLAN',
      ['tag de vlan', 'etiquetas de vlan', 'vlan tagging'],
      'Define a marcação das VLANs em trunks.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que é necessário para dispositivos de VLANs diferentes se comunicarem?',
      'Roteamento entre as VLANs',
      [
        ['Trocar o cabo dos dispositivos', 'Não resolve.'],
        ['Reiniciar o computador dos usuários', 'Não resolve.'],
      ],
      'Inter-VLAN routing.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva direto(a, b): devolva true se a.vlan for igual a b.vlan.',
    'function direto(a, b) {\n  // seu código aqui\n}',
    'function direto(a, b) {\n  return a.vlan === b.vlan;\n}',
    'direto',
    [
      { argumentos: [{ vlan: 20 }, { vlan: 20 }], esperado: true },
      { argumentos: [{ vlan: 20 }, { vlan: 30 }], esperado: false },
    ],
    ['Compare as VLANs.', 'Use ===.'],
    'Mesma VLAN: comunicação direta.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Acesso', 'Porta de uma VLAN'],
        ['Trunk', 'Porta com várias VLANs'],
        ['SVI', 'Gateway lógico da VLAN'],
        ['VLAN nativa', 'VLAN sem tag no trunk'],
      ],
      'VLANs.',
    ),
    completar(
      'Complete o padrão de tag de VLAN.',
      '802.1___',
      [{ aceitas: ['Q'], feedback: 'IEEE 802.1Q.' }],
      'Uma letra.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um usuário em VLAN errada recebe IP de faixa diferente.',
    modelo:
      'Porque o DHCP e o gateway são por VLAN: a porta insere o tráfego na VLAN configurada e o servidor DHCP daquela VLAN entrega a faixa dela.',
    rubrica: [
      'Citou DHCP por VLAN',
      'Citou a configuração da porta',
      'Concluiu pela faixa diferente',
    ],
  },
  resumo: [
    'VLAN: rede lógica.',
    'Acesso e trunk.',
    'Cada VLAN, uma sub-rede.',
    'Entre VLANs: roteamento.',
  ],
  cards: [
    ['802.1Q?', 'Tag de VLAN.'],
    ['Trunk?', 'Várias VLANs.'],
    ['Gateway?', 'SVI.'],
    ['Voz?', 'VLAN própria.'],
  ],
  conexoes: {
    disciplinas: ['Redes: segmentação.', 'Segurança: isolamento.', 'Servidores: sub-redes.'],
    profissional: 'VLANs explicam muitos problemas de IP e acesso.',
  },
  extra: {
    contexto:
      'VLANs permitem separar redes lógicas dentro dos mesmos switches: usuários, impressoras, servidores, visitantes, telefones. Isso melhora segurança e desempenho. Muitos chamados "não pega rede na mesa nova" são porta em VLAN errada ou trunk mal configurado.',
    fundamentos:
      '**VLAN (Virtual LAN)**\n\nCada VLAN é uma rede de broadcast separada, identificada por um número (1–4094). Dispositivos em VLANs diferentes **não conversam** sem passar por um roteador (ou switch L3).\n\n- **Porta de acesso (access):** pertence a **uma** VLAN; conecta computadores e impressoras. O tráfego sai **sem etiqueta**.\n- **Porta tronco (trunk):** carrega **várias VLANs** entre switches/roteadores/APs, com **etiqueta 802.1Q** que indica a VLAN de cada quadro.\n- **VLAN nativa:** a VLAN dos quadros sem etiqueta num trunk; deve ser igual nos dois lados e diferente da VLAN 1.\n- **VLAN de voz:** telefone IP usa uma VLAN separada na mesma porta do computador.\n\n**Comunicação entre VLANs:** pelo **roteamento inter-VLAN** (gateway de cada VLAN no switch L3 ou no firewall), onde também se aplicam regras de segurança.\n\n**Erros comuns**\n1. Porta de acesso na VLAN errada: o dispositivo pega IP da rede errada ou nenhum.\n2. VLAN não **permitida** no trunk: nada passa.\n3. VLAN nativa diferente entre lados: quadros vão para a VLAN errada.\n4. VLAN não criada no switch de destino.\n\n**Dica de diagnóstico:** o IP recebido indica a VLAN: se uma mesa corporativa pegou 10.99.x.x (visitantes), a porta está na VLAN errada.',
    casos:
      '**Caso 1 — notebook pega IP da rede de visitantes.**\nA porta da mesa está na VLAN de visitantes por engano. Ajustada para a VLAN de usuários, o notebook renova o IP e acessa os sistemas.\n\n**Caso 2 — novo andar sem rede.**\nA VLAN de usuários não foi liberada no trunk entre o switch do andar e o núcleo. Adicionando a VLAN no `allowed vlan` do trunk, as portas funcionam.\n\n**Caso 3 — impressora não é vista pelos usuários.**\nImpressoras ficam em VLAN própria; as regras do roteamento inter-VLAN não permitem a porta 9100 dos usuários. Regra ajustada pela equipe de segurança/rede.',
  },
});
