import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc06 = montar({
  id: 'redescorp.m02.a01',
  titulo: 'Endereçamento IPv4 e CIDR na prática',
  objetivo:
    'Ler IP, máscara e prefixo, calcular rede e quantidade de hosts e achar erros de endereçamento.',
  pre: ['redescorp.m01.a05'],
  min: 30,
  diag: mc(
    'O que o prefixo /24 significa?',
    'Os primeiros 24 bits identificam a rede (máscara 255.255.255.0)',
    [
      ['Existem exatamente 24 computadores na rede', 'Não conta computadores.'],
      ['A rede funciona por 24 horas seguidas', 'Não tem relação com tempo.'],
    ],
    '/24 equivale à máscara 255.255.255.0.',
    0,
  ),
  simples: {
    titulo: 'Endereço e máscara',
    texto:
      'Um **IPv4** tem 32 bits (ex.: 10.20.30.45). A **máscara** (ou prefixo CIDR) separa **rede** e **host**.\n\n**Prefixos comuns:**\n- /24 = 255.255.255.0 → 254 hosts.\n- /23 → 510 hosts. /25 → 126. /26 → 62. /27 → 30. /30 → 2.\n\n**Hosts utilizáveis = 2^(32−prefixo) − 2** (menos endereço de rede e broadcast).\n\n**Endereços privados (RFC 1918):** 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16. **APIPA:** 169.254.0.0/16. **Loopback:** 127.0.0.1.\n\n**Mesma rede?** Dois dispositivos só se falam direto se estiverem na **mesma rede** (mesmo prefixo); senão passam pelo **gateway**.\n\n**Erros comuns:** máscara errada, gateway fora da rede, **IP duplicado**, IP fixo no lugar errado, rede esgotada (sem IPs livres no DHCP).\n\n**Atalho de cálculo (/24 a /30):** tamanho do bloco = 256 − octeto da máscara (ex.: /26 = 255.255.255.192 → blocos de 64).',
    essencial:
      'IP + máscara definem a rede; o gateway precisa estar na mesma rede; hosts úteis = 2^(32−prefixo) − 2.',
    guiado:
      'Sem acesso a outra rede:\n1. IP e máscara.\n2. Gateway na mesma rede?\n3. IP duplicado?\n4. Escopo esgotado?',
    tecnico:
      '**Sub-redes** dividem a rede por andar, função ou segurança. **Supernetting** agrega redes. **IPv6** usa 128 bits e não precisa de NAT/DHCP tradicional, mas convive com IPv4 em muitas empresas. **IPAM** inventaria os endereços. Em redes grandes, o **planejamento de endereços** evita sobreposições entre sites e VPNs.',
  },
  analogia: {
    titulo: 'Rua e número',
    texto:
      'A rede é a rua e o host é o número da casa. Dois vizinhos na mesma rua se falam diretamente; para falar com outra rua, passam pela portaria (gateway).',
    limites: 'A rua tem número fixo de casas; a máscara define quantos hosts cabem.',
  },
  demo: {
    titulo: 'Hosts por prefixo',
    instrucoes: 'Calcula quantos hosts utilizáveis há em um prefixo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function hosts(prefixo) {\n  return Math.pow(2, 32 - prefixo) - 2;\n}\nconsole.log(hosts(24), hosts(26), hosts(30));',
    },
  },
  tecnica: {
    titulo: 'Prefixos comuns',
    texto:
      '- /24: 254 hosts.\n- /25: 126. /26: 62.\n- /27: 30. /30: 2.\n- Privadas: 10/8, 172.16/12, 192.168/16.',
  },
  diagrama: {
    titulo: 'Mesma rede?',
    nos: [
      { forma: 'inicio', texto: 'IP e máscara do destino' },
      { forma: 'decisao', texto: 'Mesmo prefixo da origem?' },
      { forma: 'passo', texto: 'Se sim, comunica direto' },
      { forma: 'fim', texto: 'Se não, envia ao gateway' },
    ],
    descricao: 'Decisão feita no host.',
  },
  exemplo: {
    titulo: 'Configuração com erro',
    codigo: {
      linguagem: 'shell',
      fonte: 'IP: 10.20.30.45\nMáscara: 255.255.255.0\nGateway: 10.20.31.1',
    },
    comentarios: [
      { linha: 1, texto: 'Host na rede 10.20.30.0/24.' },
      { linha: 3, texto: 'Gateway em outra rede: o host não alcança.' },
    ],
  },
  guiado: [
    prever(
      'Quantos hosts utilizáveis há em uma rede /26?',
      '/26',
      ['62'],
      '2^6 − 2 = 62.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que o gateway precisa estar na mesma rede do host?',
      'Porque o host só alcança diretamente quem está na sua rede',
      [
        ['Porque o gateway é sempre o primeiro computador', 'Não é essa a regra.'],
        ['Porque o DHCP exige isso apenas no Wi-Fi', 'Vale para qualquer meio.'],
      ],
      'O primeiro salto é sempre direto.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a máscara de /24?',
      'Prefixo /24',
      ['255.255.255.0'],
      '24 bits em 1.',
      [],
      [],
      'shell',
    ),
    mc(
      'Qual faixa é privada?',
      '192.168.0.0/16',
      [
        ['8.8.8.0/24, serviço público de DNS', 'É público.'],
        ['200.150.10.0/24, faixa pública', 'É pública.'],
      ],
      'RFC 1918.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva hosts(prefixo): devolva 2^(32−prefixo) − 2.',
    'function hosts(prefixo) {\n  // seu código aqui\n}',
    'function hosts(prefixo) {\n  return Math.pow(2, 32 - prefixo) - 2;\n}',
    'hosts',
    [
      { argumentos: [24], esperado: 254 },
      { argumentos: [26], esperado: 62 },
      { argumentos: [30], esperado: 2 },
      { argumentos: [16], esperado: 65534 },
    ],
    ['Use Math.pow.', 'Subtraia 2.'],
    'A fórmula resolve qualquer prefixo.',
  ),
  rec: [
    associar(
      'Associe o prefixo à máscara.',
      [
        ['/24', '255.255.255.0'],
        ['/25', '255.255.255.128'],
        ['/26', '255.255.255.192'],
        ['/30', '255.255.255.252'],
      ],
      'Máscaras.',
    ),
    completar(
      'Complete o bloco privado maior.',
      '10.0.0.0/___',
      [{ aceitas: ['8'], feedback: 'Rede classe A privada.' }],
      'Um dígito.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a máscara errada causa problemas.',
    modelo:
      'A máscara define quem está na mesma rede; errada, o host acha que um destino local está remoto (ou o contrário) e envia ao gateway ou não envia, quebrando a comunicação.',
    rubrica: [
      'Citou rede local versus remota',
      'Citou o efeito no envio',
      'Concluiu pela quebra de comunicação',
    ],
  },
  resumo: [
    'Prefixo define a rede.',
    'Hosts = 2^(32−p) − 2.',
    'Gateway na mesma rede.',
    'Privadas: 10, 172.16, 192.168.',
  ],
  cards: [
    ['/24?', '254 hosts.'],
    ['Privada?', '192.168.0.0/16.'],
    ['APIPA?', '169.254.'],
    ['Primeiro salto?', 'Gateway.'],
  ],
  conexoes: {
    disciplinas: ['Redes: endereçamento.', 'Matemática: potências.', 'Servidores: sub-redes.'],
    profissional: 'Ler IP e máscara é o alicerce do diagnóstico de rede.',
  },
  extra: {
    contexto:
      'Todo dispositivo de rede precisa de um endereço IP, e saber lê-lo diz muito: se está na rede certa, se o gateway faz sentido, se a máscara cabe e se dois equipamentos conflitam. Quem entende IPv4 e CIDR consegue olhar `192.168.10.45/24` e saber na hora quem é vizinho e quem está fora.',
    fundamentos:
      '**IPv4 em 4 ideias**\n\n1. **Endereço:** 4 números de 0 a 255 (32 bits), ex.: `10.20.30.40`.\n2. **Máscara de sub-rede:** divide o endereço em **parte de rede** e **parte de host**. `255.255.255.0` equivale a **/24**: os 24 primeiros bits são a rede.\n3. **CIDR (/n):** forma curta de escrever a máscara. /24 = 254 hosts úteis; /25 = 126; /26 = 62; /27 = 30; /28 = 14; /30 = 2.\n4. **Gateway:** o "portão de saída" da rede, normalmente o primeiro ou último endereço útil.\n\n**Cálculo rápido de hosts:** 2^(32−n) − 2. Em /26: 2^6 − 2 = 62.\n\n**Faixas privadas (RFC 1918):** `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`. Não roteiam na internet; usam NAT para sair.\n\n**Endereços especiais:** primeiro (rede) e último (broadcast) de cada sub-rede não são usados por hosts. **169.254.x.x** = autoatribuído quando o DHCP falhou. **127.0.0.1** = o próprio computador.\n\n**Mesma rede?** Dois hosts só conversam diretamente se o **bloco de rede for igual** (ex.: 192.168.10.45/24 e 192.168.10.200/24 sim; 192.168.11.5/24 não, precisa de gateway).',
    casos:
      '**Caso 1 — máscara errada.**\nServidor 192.168.10.5/24 e PC 192.168.10.130/25. Para o PC, a rede vai de .128 a .255; o servidor (.5) está **fora**, então o PC tenta usar gateway e falha. Máscara corrigida para /24 resolve.\n\n**Caso 2 — quantos IPs para 50 computadores?**\n/26 dá 62 hosts úteis, suficiente. /27 (30) não. Escolhe-se /26 com folga para crescimento.\n\n**Caso 3 — conflito de IP.**\nWindows avisa "endereço IP duplicado". Alguém configurou IP fixo dentro do escopo do DHCP. Descobre-se o MAC do outro dispositivo (`arp -a`) e corrige-se, reservando o IP no DHCP.',
  },
});
