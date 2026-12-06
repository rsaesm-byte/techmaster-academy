import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc04 = montar({
  id: 'redescorp.m01.a04',
  titulo: 'Diagnóstico físico e na porta do switch',
  objetivo:
    'Ler o estado de uma porta, identificar velocidade, duplex e erros, e agir de forma segura.',
  pre: ['redescorp.m01.a03'],
  min: 30,
  diag: mc(
    'O que significa duplex mismatch?',
    'Um lado em full duplex e o outro em half, causando erros e lentidão',
    [
      ['Duas portas ligadas ao mesmo cabo de fibra', 'Não é isso.'],
      ['Um endereço IP duplicado na rede', 'Isso é conflito de IP.'],
    ],
    'Auto-negociação inconsistente gera colisões e baixo desempenho.',
    0,
  ),
  simples: {
    titulo: 'Lendo uma porta',
    texto:
      'Ao investigar um ponto de rede, olhe o switch:\n\n**Estados da porta:**\n- **connected / up:** link ativo.\n- **notconnect / down:** sem link (cabo, dispositivo desligado, porta com problema).\n- **err-disabled:** a porta foi desligada por proteção (port security, BPDU Guard, loop).\n- **disabled:** administrativamente desligada.\n\n**Indicadores importantes:**\n- Velocidade e duplex negociados.\n- **Erros** (CRC, input errors, runts, giants).\n- **Colisões e late collisions:** duplex ou cabo.\n- **VLAN** da porta e se é acesso ou trunk.\n- **MACs aprendidos** na porta.\n\n**Comandos:**\n- `show interfaces status`\n- `show interfaces Gi0/12`\n- `show mac address-table interface Gi0/12`\n- `show interfaces Gi0/12 transceiver`\n\n**Cuidados:** não desligue portas sem registrar; ao reativar uma err-disabled, descubra a causa antes (`shutdown` e `no shutdown`). Evite alterar configurações de equipamentos que não são seus.',
    essencial:
      'Estado, velocidade, erros, VLAN e MAC da porta dizem se o problema é cabo, dispositivo ou configuração.',
    guiado: 'Ponto sem rede:\n1. Estado da porta.\n2. VLAN.\n3. Erros.\n4. MAC aprendido.',
    tecnico:
      '**LLDP/CDP** mostra quem está conectado na porta. **Mapa de pontos** (tomada → patch panel → porta) acelera a busca. Um telefone IP exige **VLAN de voz**. **802.1X** pode manter a porta sem acesso até autenticar. Em **err-disabled**, a causa pode ser um segundo switch, loop ou excesso de MACs. Documente cada mudança na porta.',
  },
  analogia: {
    titulo: 'Painel de um quadro elétrico',
    texto:
      'Cada disjuntor mostra ligado, desligado ou desarmado. O disjuntor desarmado (err-disabled) tem uma causa que precisa ser achada antes de religar.',
    limites:
      'O disjuntor desarma e fica claro; a porta err-disabled só aparece se você olhar o switch.',
  },
  demo: {
    titulo: 'Estado da porta',
    instrucoes: 'Sugere a ação a partir do estado da porta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function acao(estado) {\n  const m = { connected: "Verificar VLAN e IP", notconnect: "Verificar cabo e dispositivo", "err-disabled": "Achar a causa antes de religar", disabled: "Verificar se foi desligada por motivo" };\n  return m[estado] || "Investigar";\n}\nconsole.log(acao("notconnect"), acao("err-disabled"));',
    },
  },
  tecnica: {
    titulo: 'Estados de porta',
    texto:
      '- connected: ativa.\n- notconnect: sem link.\n- err-disabled: proteção.\n- disabled: desligada.',
  },
  diagrama: {
    titulo: 'Diagnóstico no switch',
    nos: [
      { forma: 'inicio', texto: 'Ponto de rede sem comunicação' },
      { forma: 'passo', texto: 'Ver estado, velocidade e erros' },
      { forma: 'decisao', texto: 'Link ativo e VLAN correta?' },
      { forma: 'fim', texto: 'Corrigir cabo, VLAN ou dispositivo' },
    ],
    descricao: 'Do link para cima.',
  },
  exemplo: {
    titulo: 'Status das portas',
    codigo: {
      linguagem: 'shell',
      fonte:
        'show interfaces status\nPort    Status       Vlan  Duplex Speed\nGi0/10  connected    20    a-full a-1000\nGi0/11  notconnect   20    auto   auto\nGi0/12  err-disabled 20    auto   auto',
    },
    comentarios: [
      { linha: 3, texto: 'Porta ativa em 1 Gbps full duplex.' },
      { linha: 4, texto: 'Sem link.' },
      { linha: 5, texto: 'Porta desligada por proteção.' },
    ],
  },
  guiado: [
    prever(
      'O que significa o estado notconnect?',
      'Gi0/11 notconnect',
      ['sem link', 'sem cabo', 'cabo ou dispositivo', 'sem conexão'],
      'Nada ativo do outro lado.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que descobrir a causa antes de reativar uma porta err-disabled?',
      'Porque a causa pode se repetir e derrubar a porta ou a rede novamente',
      [
        ['Porque a porta fica mais rápida depois', 'Não há essa relação.'],
        ['Porque reativar apaga o log do switch', 'Não apaga.'],
      ],
      'Trate a causa, não só o sintoma.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual comando lista o status de todas as portas?',
      'show interfaces ...',
      ['status', 'show interfaces status'],
      'Resumo das portas.',
      [],
      [],
      'shell',
    ),
    mc(
      'Se o dispositivo está conectado mas sem IP, o que verificar?',
      'VLAN da porta e disponibilidade do DHCP',
      [
        ['A cor do cabo de rede utilizado', 'Cor não importa.'],
        ['A marca do monitor do usuário', 'Não tem relação.'],
      ],
      'VLAN errada é causa comum.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva acao(estado): "connected" devolve "VLAN e IP", "notconnect" devolve "Cabo", "err-disabled" devolve "Causa", "disabled" devolve "Motivo"; outro devolve "Investigar".',
    'function acao(estado) {\n  // seu código aqui\n}',
    'function acao(estado) {\n  const m = { connected: "VLAN e IP", notconnect: "Cabo", "err-disabled": "Causa", disabled: "Motivo" };\n  return m[estado] || "Investigar";\n}',
    'acao',
    [
      { argumentos: ['connected'], esperado: 'VLAN e IP' },
      { argumentos: ['notconnect'], esperado: 'Cabo' },
      { argumentos: ['err-disabled'], esperado: 'Causa' },
      { argumentos: ['x'], esperado: 'Investigar' },
    ],
    ['Use um objeto.', 'Defina um padrão.'],
    'O estado da porta guia o próximo passo.',
  ),
  rec: [
    associar(
      'Associe o estado à ação.',
      [
        ['notconnect', 'Verificar cabo e dispositivo'],
        ['err-disabled', 'Descobrir a causa da proteção'],
        ['connected', 'Verificar VLAN e IP'],
        ['disabled', 'Verificar o motivo da desativação'],
      ],
      'Estados.',
    ),
    completar(
      'Complete o comando de status das portas.',
      'show interfaces ___',
      [{ aceitas: ['status'], feedback: 'Resumo das portas.' }],
      'Seis letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar um ponto de rede sem comunicação.',
    modelo:
      'Ver o estado da porta no switch, a velocidade e os erros, conferir a VLAN e os MACs aprendidos e testar cabo e dispositivo para isolar se o problema é físico, de configuração ou do equipamento.',
    rubrica: ['Citou o estado da porta', 'Citou VLAN ou MAC', 'Citou isolar cabo e dispositivo'],
  },
  resumo: [
    'Estados: connected, notconnect, err-disabled.',
    'Erros indicam problema físico.',
    'VLAN errada: sem IP.',
    'Documente mudanças.',
  ],
  cards: [
    ['Sem link?', 'notconnect.'],
    ['Proteção?', 'err-disabled.'],
    ['Duplex errado?', 'Erros e lentidão.'],
    ['Quem está na porta?', 'LLDP/CDP.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: switches.',
      'Servidores: conectividade.',
      'Segurança: proteções de porta.',
    ],
    profissional: 'Ler a porta evita trocar cabos e equipamentos sem necessidade.',
  },
  extra: {
    contexto:
      'Ao receber "sem rede" em uma mesa, a primeira pergunta é: é cabo, porta ou configuração? Saber ler o estado da porta do switch (link, velocidade, duplex, erros, VLAN, PoE) transforma "acho que é o cabo" em "porta Gi1/0/12 com erros CRC crescendo".',
    fundamentos:
      '**O que olhar em uma porta**\n\n- **Status:** `up/up` (ok), `down` (sem link: cabo/dispositivo desligado), `err-disabled` (switch desligou por proteção), `administratively down` (desligada por configuração).\n- **Velocidade/duplex:** esperado 1000/full. **Half-duplex** ou 10/100 inesperado sinaliza cabo ruim ou negociação errada.\n- **Contadores de erro:** **CRC/FCS** e *runts* (cabo/conexão), *collisions* (duplex incompatível), *drops* (congestionamento).\n- **VLAN da porta:** se o dispositivo está na VLAN certa.\n- **MAC aprendido:** o switch viu o dispositivo? (`show mac address-table interface ...`).\n- **PoE:** potência fornecida e se o dispositivo foi detectado.\n\n**LEDs da tomada/placa:** verde fixo = link; piscando = tráfego; apagado = sem link.\n\n**Comandos típicos (Cisco):** `show interfaces status`, `show interfaces Gi1/0/12`, `show mac address-table`. Em outros fabricantes os nomes mudam, mas a ideia é a mesma.\n\n**Regra:** sem link = física. Com link e sem IP = DHCP/VLAN. Com IP e sem acesso = roteamento/DNS/firewall.',
    casos:
      '**Caso 1 — usuário sem rede; link down.**\nTroca o patch cord: continua down. Testa a tomada com um notebook: funciona. O defeito está no computador do usuário (placa de rede desabilitada). Você isolou em 3 testes.\n\n**Caso 2 — porta err-disabled.**\nEla foi desligada por BPDU Guard após alguém ligar um switch pequeno. Remove-se o equipamento, reativa-se a porta (shutdown/no shutdown) e registra-se o ocorrido.\n\n**Caso 3 — conexão lenta e CRC crescendo.**\nPorta mostra 1000/full, mas milhares de erros CRC. Troca-se o cabo; os erros param. Era cabo degradado.',
  },
});
