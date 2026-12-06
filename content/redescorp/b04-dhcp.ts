import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc09 = montar({
  id: 'redescorp.m02.a04',
  titulo: 'DHCP: do escopo ao conflito',
  objetivo: 'Entender o processo DORA, escopos, reservas, relay e diagnosticar falhas de IP.',
  pre: ['redescorp.m02.a03'],
  min: 30,
  diag: mc(
    'Qual é a ordem do processo DHCP?',
    'Discover, Offer, Request, Acknowledge',
    [
      ['Request, Discover, Acknowledge, Offer', 'Fora de ordem.'],
      ['Offer, Acknowledge, Discover, Request', 'Fora de ordem.'],
    ],
    'DORA descreve a obtenção do IP.',
    0,
  ),
  simples: {
    titulo: 'IP automático',
    texto:
      'O **DHCP** entrega IP, máscara, gateway, DNS e outras opções.\n\n**DORA:** **D**iscover (cliente procura), **O**ffer (servidor oferece), **R**equest (cliente pede), **A**cknowledge (servidor confirma).\n\n**Elementos:**\n- **Escopo:** faixa de IPs por rede/VLAN.\n- **Tempo de concessão (lease).**\n- **Reservas:** IP fixo por MAC (impressoras, servidores).\n- **Exclusões:** faixa fora do DHCP.\n- **DHCP relay (IP helper):** encaminha pedidos entre VLANs/redes para o servidor.\n\n**Sintomas e causas:**\n- **169.254.x.x:** não houve resposta do DHCP.\n- **Escopo esgotado:** sem IPs livres.\n- **Servidor DHCP falso (rogue):** entrega IP/gateway errados.\n- **IP duplicado:** estático dentro do escopo.\n- **Relay ausente:** a VLAN não alcança o servidor.\n\n**Comandos:** `ipconfig /release`, `/renew`, `/all` (mostra o servidor DHCP e a concessão).\n\n**Boas práticas:** IPAM, alertas de uso do escopo e DHCP snooping nos switches.',
    essencial:
      'DORA entrega o IP; sem resposta vem 169.254; escopo cheio, rogue e relay são causas comuns.',
    guiado: 'Sem IP:\n1. ipconfig /all.\n2. Servidor DHCP.\n3. Escopo e relay.\n4. Conflito.',
    tecnico:
      '**DHCP snooping** bloqueia servidores falsos. **Leases curtos** em Wi-Fi evitam esgotar o escopo. **Failover** entre dois servidores DHCP dá redundância. **Opções** (como 6 DNS e 3 gateway) são fornecidas junto. Em **Wi-Fi de visitantes**, escopos grandes e leases curtos ajudam. **Conflitos** aparecem como mensagens de IP duplicado.',
  },
  analogia: {
    titulo: 'Hotel e recepção',
    texto:
      'Ao chegar, você pede um quarto (Discover), a recepção oferece (Offer), você aceita (Request) e recebe a chave (Acknowledge). O quarto é seu por um período (lease).',
    limites: 'O hotel sabe a ocupação; com o DHCP, quarto cheio significa escopo esgotado.',
  },
  demo: {
    titulo: 'DORA em ordem',
    instrucoes: 'Verifica se as mensagens estão na ordem DORA.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function ok(msgs) {\n  const dora = ["discover", "offer", "request", "ack"];\n  return msgs.length === 4 && msgs.every((m, i) => m === dora[i]);\n}\nconsole.log(ok(["discover", "offer", "request", "ack"]), ok(["offer", "discover"]));',
    },
  },
  tecnica: {
    titulo: 'DHCP',
    texto: '- DORA.\n- Escopo, lease e reservas.\n- Relay entre redes.\n- 169.254: sem resposta.',
  },
  diagrama: {
    titulo: 'Sem IP',
    nos: [
      { forma: 'inicio', texto: 'Cliente com 169.254.x.x' },
      { forma: 'passo', texto: 'Conferir cabo, VLAN e relay' },
      { forma: 'decisao', texto: 'Servidor responde e há IPs livres?' },
      { forma: 'fim', texto: 'Corrigir escopo, relay ou conflito' },
    ],
    descricao: 'Cheque o caminho até o servidor.',
  },
  exemplo: {
    titulo: 'Concessão',
    codigo: {
      linguagem: 'shell',
      fonte:
        'ipconfig /all\n  Servidor DHCP . . . : 10.0.0.10\n  Concessão obtida . : 06/12/2026 09:00\n  Concessão expira . : 07/12/2026 09:00',
    },
    comentarios: [
      { linha: 2, texto: 'Qual servidor entregou o IP.' },
      { linha: 3, texto: 'Início da concessão.' },
      { linha: 4, texto: 'Fim da concessão.' },
    ],
  },
  guiado: [
    prever(
      'Qual a causa se uma VLAN inteira tem 169.254?',
      'Relay',
      ['relay', 'falta de relay', 'dhcp relay', 'helper'],
      'O pedido não alcança o servidor.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que é um servidor DHCP falso (rogue)?',
      'Um servidor não autorizado que entrega configurações erradas',
      [
        ['Um servidor com muitos IPs disponíveis', 'Não é isso.'],
        ['Um servidor que desliga à noite', 'Não é isso.'],
      ],
      'DHCP snooping ajuda a bloquear.',
      0,
    ),
  ],
  indep: [
    prever(
      'Como reservar sempre o mesmo IP para uma impressora no DHCP?',
      'Reserva',
      ['reserva por mac', 'reserva', 'reservar o ip pelo mac'],
      'A reserva liga o MAC a um IP.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que acontece quando o escopo está esgotado?',
      'Novos clientes não obtêm IP',
      [
        ['Todos os clientes perdem a rede imediatamente', 'Os atuais mantêm a concessão.'],
        ['O servidor DHCP é desligado automaticamente', 'Não desliga.'],
      ],
      'Alerta de uso do escopo evita isso.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva ok(msgs): devolva true somente se a lista for exatamente ["discover","offer","request","ack"].',
    'function ok(msgs) {\n  // seu código aqui\n}',
    'function ok(msgs) {\n  const dora = ["discover", "offer", "request", "ack"];\n  return msgs.length === 4 && msgs.every((m, i) => m === dora[i]);\n}',
    'ok',
    [
      { argumentos: [['discover', 'offer', 'request', 'ack']], esperado: true },
      { argumentos: [['offer', 'discover']], esperado: false },
      { argumentos: [[]], esperado: false },
    ],
    ['Compare tamanho e posições.', 'Use every.'],
    'A ordem DORA é fixa.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Lease', 'Tempo de concessão do IP'],
        ['Reserva', 'IP fixo por MAC'],
        ['Relay', 'Encaminha pedidos DHCP entre redes'],
        ['Snooping', 'Bloqueia servidor DHCP falso'],
      ],
      'DHCP.',
    ),
    completar(
      'Complete a sigla do processo.',
      '___ = Discover, Offer, Request, Acknowledge',
      [{ aceitas: ['DORA'], feedback: 'DORA.' }],
      'Quatro letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar um usuário com IP 169.254.',
    modelo:
      'Verificar cabo, VLAN, se o servidor DHCP responde, se há relay para a VLAN e se o escopo tem IPs livres; depois renovar o IP e confirmar.',
    rubrica: ['Citou cabo e VLAN', 'Citou servidor, relay ou escopo', 'Citou renovar e validar'],
  },
  resumo: ['DORA.', '169.254: sem DHCP.', 'Relay entre VLANs.', 'Reserva por MAC.'],
  cards: [
    ['DORA?', 'Discover, Offer, Request, ACK.'],
    ['169.254?', 'Sem resposta.'],
    ['Falso?', 'Rogue.'],
    ['Impressora fixa?', 'Reserva.'],
  ],
  conexoes: {
    disciplinas: ['Redes: serviços.', 'Servidores: DHCP.', 'Segurança: snooping.'],
    profissional: 'DHCP bem planejado evita muitos chamados.',
  },
});
