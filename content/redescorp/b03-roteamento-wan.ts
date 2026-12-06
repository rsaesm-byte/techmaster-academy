import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc08 = montar({
  id: 'redescorp.m02.a03',
  titulo: 'Roteamento, WAN e SD-WAN',
  objetivo: 'Entender gateway, tabela de rotas, protocolos dinâmicos e conexões entre filiais.',
  pre: ['redescorp.m02.a02'],
  min: 30,
  diag: mc(
    'O que o roteador faz?',
    'Encaminha pacotes entre redes diferentes com base na tabela de rotas',
    [
      ['Liga computadores da mesma rede por cabo', 'Isso é função de switch.'],
      ['Armazena os arquivos dos usuários', 'Não é função de roteador.'],
    ],
    'Roteadores interligam redes.',
    0,
  ),
  simples: {
    titulo: 'Entre prédios e cidades',
    texto:
      '**Roteamento** leva pacotes entre redes.\n\n**Tabela de rotas:** destino/prefixo → próximo salto (next hop). Vale a rota **mais específica**; a **rota padrão** (0.0.0.0/0) leva ao desconhecido.\n\n**Protocolos dinâmicos:** **OSPF** (interno, comum em campus), **BGP** (entre operadoras e redes grandes), **EIGRP** (Cisco). Rotas **estáticas** são manuais.\n\n**WAN (filiais):** MPLS, links dedicados, **VPN** sobre internet e **SD-WAN**, que usa vários links e escolhe o melhor por aplicação, com monitoramento central.\n\n**Redundância do gateway:** **HSRP/VRRP** oferecem um IP virtual de gateway compartilhado.\n\n**Diagnóstico:**\n- `tracert destino`: onde o caminho para.\n- `route print` (Windows): rotas do PC.\n- `show ip route` no equipamento.\n- Compare **ida e volta**: rota de retorno ausente causa falha sem erro claro.\n\n**Operadora:** em queda de WAN, tenha **circuito, endereço, horário e testes** para abrir o chamado.',
    essencial:
      'Rota mais específica vence; sem rota de volta, a comunicação falha; WAN redundante e SD-WAN reduzem quedas.',
    guiado:
      'Filial sem acesso:\n1. tracert até onde vai.\n2. Link da operadora.\n3. Rotas de volta.\n4. Redundância ativa?',
    tecnico:
      '**Latência, jitter e perda** definem a qualidade de voz e vídeo. **QoS** prioriza tráfego crítico. **NAT** traduz endereços na saída. **Failover** de link pode mudar o caminho e o IP público. **Contratos de SLA** da operadora definem prazos de reparo. **Documente** circuitos e contatos.',
  },
  analogia: {
    titulo: 'Malha de rodovias',
    texto:
      'Roteadores são entroncamentos: cada um sabe a próxima saída para chegar ao destino. Rota padrão é a estrada geral para o que não conhece.',
    limites: 'Na estrada você vê o mapa; roteadores aprendem rotas entre si.',
  },
  demo: {
    titulo: 'Rota mais específica',
    instrucoes: 'Escolhe a rota com maior prefixo que contém o destino.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function melhor(rotas) {\n  return rotas.slice().sort((a, b) => b.prefixo - a.prefixo)[0].proximo;\n}\nconsole.log(melhor([{ prefixo: 0, proximo: "ISP" }, { prefixo: 24, proximo: "R2" }, { prefixo: 16, proximo: "R3" }]));',
    },
  },
  tecnica: {
    titulo: 'Roteamento',
    texto:
      '- Tabela de rotas e next hop.\n- Rota padrão 0.0.0.0/0.\n- OSPF interno, BGP externo.\n- SD-WAN escolhe o melhor link.',
  },
  diagrama: {
    titulo: 'Falha de WAN',
    nos: [
      { forma: 'inicio', texto: 'Filial sem comunicação' },
      { forma: 'passo', texto: 'tracert e teste do link' },
      { forma: 'decisao', texto: 'Link primário e backup ativos?' },
      { forma: 'fim', texto: 'Acionar operadora com evidências' },
    ],
    descricao: 'Documente o circuito.',
  },
  exemplo: {
    titulo: 'Caminho interrompido',
    codigo: {
      linguagem: 'shell',
      fonte:
        'tracert 10.50.1.10\n 1  10.20.30.1\n 2  10.0.0.2\n 3  * * *  Esgotado o tempo\n 4  * * *',
    },
    comentarios: [
      { linha: 2, texto: 'Gateway local.' },
      { linha: 3, texto: 'Segundo salto OK.' },
      { linha: 4, texto: 'A partir daqui não responde.' },
    ],
  },
  guiado: [
    prever(
      'Qual rota vence entre /24 e /16 para o mesmo destino?',
      '/24 e /16',
      ['/24', 'a /24', 'a mais específica'],
      'Maior prefixo = mais específica.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que faz o HSRP/VRRP?',
      'Oferece um gateway virtual redundante entre roteadores',
      [
        ['Criptografa o tráfego entre filiais', 'Isso é VPN.'],
        ['Distribui IPs automaticamente', 'Isso é DHCP.'],
      ],
      'Se um falha, o outro assume.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é a rota padrão?',
      '0.0.0.0/0',
      ['rota para destinos desconhecidos', 'destinos desconhecidos', 'para o desconhecido'],
      'Tudo que não tem rota específica.',
      [],
      [],
      'shell',
    ),
    mc(
      'Qual dado ajuda a abrir um chamado na operadora?',
      'Circuito, endereço da filial, horário da falha e testes realizados',
      [
        ['A cor do cabo de rede utilizado', 'Não ajuda.'],
        ['O nome do técnico da empresa apenas', 'Insuficiente.'],
      ],
      'Evidências agilizam o reparo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva melhor(rotas): receba uma lista de objetos {prefixo, proximo} e devolva o proximo da rota de maior prefixo.',
    'function melhor(rotas) {\n  // seu código aqui\n}',
    'function melhor(rotas) {\n  return rotas.slice().sort((a, b) => b.prefixo - a.prefixo)[0].proximo;\n}',
    'melhor',
    [
      {
        argumentos: [
          [
            { prefixo: 0, proximo: 'ISP' },
            { prefixo: 24, proximo: 'R2' },
            { prefixo: 16, proximo: 'R3' },
          ],
        ],
        esperado: 'R2',
      },
      { argumentos: [[{ prefixo: 8, proximo: 'A' }]], esperado: 'A' },
    ],
    ['Ordene por prefixo decrescente.', 'Pegue o primeiro.'],
    'O roteador sempre prefere a rota mais específica.',
  ),
  rec: [
    associar(
      'Associe o termo ao uso.',
      [
        ['OSPF', 'Roteamento interno'],
        ['BGP', 'Roteamento entre redes e operadoras'],
        ['SD-WAN', 'Gestão inteligente de links'],
        ['HSRP', 'Gateway redundante'],
      ],
      'Roteamento.',
    ),
    completar(
      'Complete a rota padrão.',
      'A rota padrão é 0.0.0.0/___',
      [{ aceitas: ['0'], feedback: 'Prefixo zero.' }],
      'Um dígito.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a falta de rota de volta quebra a comunicação.',
    modelo:
      'O pacote chega ao destino, mas a resposta não encontra caminho de retorno, então a origem não recebe resposta e a conexão falha sem erro explícito.',
    rubrica: ['Citou ida e volta', 'Citou a resposta sem caminho', 'Concluiu pela falha'],
  },
  resumo: [
    'Rota mais específica vence.',
    'Rota padrão 0.0.0.0/0.',
    'OSPF interno, BGP externo.',
    'Operadora: circuito e testes.',
  ],
  cards: [
    ['Rota padrão?', '0.0.0.0/0.'],
    ['Gateway redundante?', 'HSRP/VRRP.'],
    ['Caminho?', 'tracert.'],
    ['Filiais?', 'SD-WAN ou VPN.'],
  ],
  conexoes: {
    disciplinas: ['Redes: roteamento.', 'Operações: NOC e operadoras.', 'Segurança: VPN.'],
    profissional: 'Entender rotas ajuda a achar onde o caminho quebra.',
  },
  extra: {
    contexto:
      'Roteamento é o que leva seus dados de uma rede para outra: da mesa para o servidor, da filial para a matriz, da empresa para a internet. A WAN conecta unidades distantes. Quando uma filial "perde o ERP", entender rotas e links ajuda a dizer se é problema local, do link ou do destino.',
    fundamentos:
      '**Roteamento em poucas ideias**\n\n- Um **roteador** (ou switch L3 ou firewall) mantém uma **tabela de rotas**: "para a rede X, envie por Y".\n- **Gateway padrão (0.0.0.0/0):** destino de tudo que não tem rota específica.\n- **Rotas estáticas:** configuradas à mão. **Dinâmicas** (OSPF, BGP): aprendidas automaticamente e se adaptam a falhas.\n- **Métrica/preferência:** entre várias rotas, escolhe-se a melhor.\n\n**WAN (rede de longa distância)**\n- **MPLS/Link dedicado:** contratado da operadora, previsível, caro.\n- **Internet + VPN:** mais barato, depende da qualidade da internet.\n- **SD-WAN:** gerencia vários links (MPLS, internet, 4G) de forma central e escolhe o melhor caminho por aplicação (ex.: voz por um link, backup por outro).\n\n**Diagnóstico**\n- `tracert destino`: mostra cada salto. O ponto onde para/demora indica onde olhar.\n- `ping` com tempo alto ou perda aponta para o link.\n- Latência, jitter e perda importam para voz e ERP.\n\n**Pergunta-chave:** o problema é de **todas as filiais** (matriz/destino), **de uma filial** (link) ou de **um usuário** (local)?',
    casos:
      '**Caso 1 — filial sem acesso ao ERP, mas com internet.**\n`tracert` para o servidor do ERP para no primeiro salto além da filial: o link WAN dedicado caiu. O SD-WAN deveria usar o backup; você aciona a rede e a operadora com o circuito e o horário.\n\n**Caso 2 — ERP lento só na filial B.**\nPing à matriz mostra 150 ms e 5% de perda, enquanto a filial A tem 20 ms. O link da B está degradado; abre-se chamado na operadora com os números.\n\n**Caso 3 — rota errada após mudança.**\nNova rede criada na matriz não está anunciada para filiais; elas não a alcançam. Corrige-se a rota (estática ou via OSPF).',
  },
});
