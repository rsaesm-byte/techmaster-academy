import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc12 = montar({
  id: 'redescorp.m03.a02',
  titulo: '802.1X, RADIUS e NAC',
  objetivo:
    'Entender a autenticação de acesso à rede com 802.1X, RADIUS e controle de acesso (NAC).',
  pre: ['redescorp.m03.a01'],
  min: 30,
  diag: mc(
    'O que o 802.1X faz?',
    'Autentica o dispositivo ou usuário antes de liberar o acesso à rede',
    [
      ['Aumenta a velocidade do Wi-Fi', 'Não é o objetivo.'],
      ['Cria rotas entre filiais', 'Não é função dele.'],
    ],
    'Controle de acesso por porta ou SSID.',
    0,
  ),
  simples: {
    titulo: 'Quem é você na rede?',
    texto:
      '**802.1X** exige autenticação antes de liberar acesso à rede cabeada ou Wi-Fi.\n\n**Papéis:**\n- **Suplicante:** o cliente (PC, notebook).\n- **Autenticador:** switch ou AP.\n- **Servidor de autenticação:** **RADIUS** (ex.: NPS, ISE, ClearPass), que consulta o **AD**.\n\n**Métodos (EAP):** **PEAP** (usuário e senha), **EAP-TLS** (certificado de máquina/usuário, mais seguro).\n\n**WPA2/WPA3-Enterprise:** Wi-Fi usando 802.1X, com credenciais individuais, em vez de uma senha compartilhada (**Personal/PSK**).\n\n**NAC (Network Access Control):** além de autenticar, avalia **postura** (antivírus, patches, criptografia) e coloca o dispositivo na **VLAN** adequada (corporativa, quarentena, visitantes).\n\n**Problemas comuns:**\n- **Senha expirada ou conta bloqueada.**\n- **Certificado expirado** ou raiz não confiável.\n- **Horário errado.**\n- Dispositivo **não conforme**: vai para quarentena.\n- Servidor RADIUS indisponível.\n- Perfil de rede não configurado (GPO/Intune).\n\n**Diagnóstico:** logs do RADIUS/NAC (motivo da recusa), visualizador de eventos do Windows (WLAN-AutoConfig, EAP), `certmgr.msc`.',
    essencial:
      '802.1X = suplicante, autenticador e RADIUS; EAP-TLS usa certificados; NAC adiciona postura e VLAN.',
    guiado:
      'Falha de autenticação:\n1. Conta e senha.\n2. Certificado.\n3. Horário.\n4. Log do RADIUS.',
    tecnico:
      '**MAB (MAC Authentication Bypass)** autentica por MAC dispositivos sem suplicante (impressoras). **Guest portal** autentica visitantes. **CoA (Change of Authorization)** muda a política em tempo real. **Segmentação por função** reduz o risco. **Perfis de Wi-Fi** distribuídos por GPO/Intune evitam configurações manuais. Logs do NAC dizem **por que** o acesso foi negado.',
  },
  analogia: {
    titulo: 'Portaria com crachá',
    texto:
      'Antes de entrar no prédio, o porteiro (switch/AP) pede o crachá (credencial) e confere com a central (RADIUS). O visitante recebe acesso restrito.',
    limites: 'Na portaria, a central é humana; no 802.1X, o RADIUS decide em milissegundos.',
  },
  demo: {
    titulo: 'Decisão de acesso',
    instrucoes: 'Decide a VLAN com base na autenticação e na conformidade.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function vlan(autenticou, conforme) {\n  if (!autenticou) return "Visitantes";\n  return conforme ? "Corporativa" : "Quarentena";\n}\nconsole.log(vlan(true, true), vlan(true, false), vlan(false, false));',
    },
  },
  tecnica: {
    titulo: 'Peças do 802.1X',
    texto:
      '- Suplicante: cliente.\n- Autenticador: switch ou AP.\n- RADIUS: decide.\n- NAC: postura e VLAN.',
  },
  diagrama: {
    titulo: 'Falha 802.1X',
    nos: [
      { forma: 'inicio', texto: 'Dispositivo recusado na rede' },
      { forma: 'passo', texto: 'Ver o log do RADIUS ou NAC' },
      { forma: 'decisao', texto: 'Credencial, certificado ou postura?' },
      { forma: 'fim', texto: 'Corrigir e reautenticar' },
    ],
    descricao: 'O log tem o motivo.',
  },
  exemplo: {
    titulo: 'Motivo da recusa',
    codigo: {
      linguagem: 'shell',
      fonte:
        'Authentication failed\nUser: ana.silva\nReason: 22040 Wrong password or invalid shared secret\nNAS: SW-3A',
    },
    comentarios: [
      { linha: 2, texto: 'Usuário da tentativa.' },
      { linha: 3, texto: 'Motivo da recusa.' },
      { linha: 4, texto: 'Autenticador que enviou o pedido.' },
    ],
  },
  guiado: [
    prever(
      'Qual método EAP usa certificados?',
      'EAP...',
      ['eap-tls', 'tls'],
      'EAP-TLS autentica por certificado.',
      [],
      [],
      'shell',
    ),
    mc(
      'Qual a vantagem do WPA2-Enterprise sobre PSK?',
      'Credenciais individuais e revogação por usuário',
      [
        ['Dispensa o uso de qualquer senha', 'Ainda há credenciais.'],
        ['Funciona sem servidor de autenticação', 'Precisa do RADIUS.'],
      ],
      'PSK compartilha uma senha para todos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o NAC verifica além da identidade?',
      'Postura',
      ['postura', 'conformidade', 'antivírus e patches', 'postura do dispositivo'],
      'Avalia se o dispositivo está em conformidade.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que o horário errado do PC pode quebrar o EAP-TLS?',
      'Porque o certificado pode parecer inválido por data',
      [
        ['Porque o relógio altera o endereço MAC', 'Não altera.'],
        ['Porque o RADIUS só atende em horário comercial', 'Não é regra.'],
      ],
      'Validade depende da hora.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva vlan(autenticou, conforme): se não autenticou devolva "Visitantes"; se conforme "Corporativa"; senão "Quarentena".',
    'function vlan(autenticou, conforme) {\n  // seu código aqui\n}',
    'function vlan(autenticou, conforme) {\n  if (!autenticou) return "Visitantes";\n  return conforme ? "Corporativa" : "Quarentena";\n}',
    'vlan',
    [
      { argumentos: [true, true], esperado: 'Corporativa' },
      { argumentos: [true, false], esperado: 'Quarentena' },
      { argumentos: [false, false], esperado: 'Visitantes' },
    ],
    ['Teste a autenticação primeiro.', 'Depois a conformidade.'],
    'O NAC decide a VLAN por identidade e postura.',
  ),
  rec: [
    associar(
      'Associe o papel à função.',
      [
        ['Suplicante', 'Cliente que se autentica'],
        ['Autenticador', 'Switch ou AP'],
        ['RADIUS', 'Servidor de autenticação'],
        ['NAC', 'Controle de acesso com postura'],
      ],
      '802.1X.',
    ),
    completar(
      'Complete o método de autenticação por certificado.',
      'EAP-___ usa certificados',
      [{ aceitas: ['TLS'], feedback: 'EAP-TLS.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como investigar uma recusa de acesso 802.1X.',
    modelo:
      'Verificar no log do RADIUS ou NAC o motivo da recusa e conferir conta, senha, certificado, horário e conformidade do dispositivo, corrigindo a causa e reautenticando.',
    rubrica: [
      'Citou o log do RADIUS',
      'Citou credencial, certificado ou horário',
      'Citou reautenticar',
    ],
  },
  resumo: [
    '802.1X autentica antes de liberar.',
    'EAP-TLS usa certificados.',
    'NAC avalia postura.',
    'Log do RADIUS mostra o motivo.',
  ],
  cards: [
    ['RADIUS?', 'Autenticação.'],
    ['EAP-TLS?', 'Certificados.'],
    ['NAC?', 'Postura e VLAN.'],
    ['PSK?', 'Senha compartilhada.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: controle de acesso.',
      'Redes: switches e APs.',
      'Servidores: AD e certificados.',
    ],
    profissional: 'Muitas falhas de acesso à rede são de autenticação, não de cabo.',
  },
});
