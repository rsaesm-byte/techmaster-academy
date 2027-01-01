import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m02.a04',
  resumo:
    'DHCP: DORA, Discover Offer Request Acknowledge, escopo, lease, reserva, exclusões, opções gateway DNS, relay IP helper, conflito de IP, 169.254, escopo esgotado, servidor rogue, DHCP snooping, failover, renovação, ipconfig release renew, logs.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o dispositivo "ganha" um endereço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **DHCP** entrega automaticamente **IP, máscara, gateway, DNS** e outras opções a quem entra na rede. Isso evita configurar cada equipamento à mão e reduz conflitos. O processo tem quatro mensagens, a famosa **DORA**: **D**iscover (o cliente grita "alguém tem um endereço?"), **O**ffer (o servidor oferece), **R**equest (o cliente pede aquele endereço) e **A**cknowledge (o servidor confirma). O cliente recebe o endereço por um tempo, a **concessão (lease)**, e **renova** antes de vencer.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como o **check-in de um hotel**: o cliente chega e pergunta se há quarto (Discover); a recepção **oferece um quarto** (Offer); o cliente **aceita** (Request) e a recepção **entrega a chave e registra** (Acknowledge). A estadia tem **prazo** (lease); ao se aproximar do fim, o hóspede **renova ou devolve**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função'],
              linhas: [
                ['Escopo', 'faixa de IPs por rede/VLAN'],
                ['Lease (concessão)', 'tempo que o cliente pode usar o endereço'],
                ['Reserva', 'IP fixo para um MAC (impressoras, servidores)'],
                ['Exclusões', 'faixa fora do DHCP (infraestrutura, IPs fixos)'],
                ['Opções', 'gateway, DNS, domínio, servidores de boot/telefonia'],
                ['Relay (IP helper)', 'encaminha o broadcast para um servidor em outra rede'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Broadcast, relay e onde o servidor fica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Discover** é um **broadcast**, que **não atravessa roteadores**. Por isso, em redes com **várias VLANs** e **um servidor central**, cada gateway precisa de **DHCP relay** (*IP helper*): ele recebe o broadcast na VLAN e o **encaminha por unicast** ao servidor, informando **de qual sub-rede** veio, para o servidor **escolher o escopo certo**. Sem relay (ou com o endereço do servidor errado), os clientes **ficam sem IP** ou recebem **IP de APIPA (169.254.x.x)**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causas prováveis', 'Verificação'],
              linhas: [
                [
                  '**169.254.x.x** no cliente',
                  'sem resposta do DHCP: relay ausente, servidor fora do ar, porta/VLAN errada, cabo',
                  'estado da porta/VLAN, relay, serviço DHCP',
                ],
                [
                  'Escopo esgotado',
                  'leases longos, muitos dispositivos, faixa pequena, IPs órfãos',
                  'estatísticas do escopo, leases por MAC',
                ],
                [
                  '**Conflito de IP**',
                  'IP fixo dentro do escopo, reserva duplicada',
                  'logs do DHCP, ARP, varredura da faixa',
                ],
                [
                  'IP de outra rede',
                  'porta na VLAN errada, servidor DHCP indevido (rogue)',
                  'origem do offer, DHCP snooping',
                ],
                ['Gateway/DNS errado', 'opções do escopo incorretas', 'opções do escopo'],
                [
                  'Telefone IP não configura',
                  'opção específica ausente (ex.: 150/66) ou VLAN de voz',
                  'opções e VLAN de voz',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Comandos úteis no cliente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Windows (leitura e renovação):\n#   ipconfig /all        -> IP, máscara, gateway, DNS, servidor DHCP e datas da concessão\n#   ipconfig /release    -> libera o endereço atual   (cuidado: derruba a rede do cliente naquele momento)\n#   ipconfig /renew      -> pede um novo endereço\n# Linux:\n#   ip a                 -> endereços\n#   sudo dhclient -v eth0 -> pede DHCP com detalhes (laboratório/uso autorizado)\n\n# Leitura de um ipconfig FICTÍCIO:\n#   IPv4 Address ...... 10.20.10.57\n#   Subnet Mask ....... 255.255.255.0\n#   Default Gateway ... 10.20.10.1\n#   DHCP Server ....... 10.20.40.10      <- quem respondeu (confira se é o esperado!)\n#   Lease Obtained .... 01/01/2027 08:00 | Lease Expires: 09/01/2027 08:00',
              legenda:
                'Repare no campo **"DHCP Server"**: se for um endereço **inesperado**, suspeite de **servidor DHCP indevido (rogue)**.',
            },
          ],
        },
        {
          titulo: 'Reservas, exclusões e tempo de concessão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Boa prática'],
              linhas: [
                [
                  'Infraestrutura (gateway, servidores, switches)',
                  '**fora** do escopo dinâmico, com exclusão ou reserva',
                ],
                ['Impressoras e dispositivos fixos', '**reserva por MAC** em vez de IP manual'],
                ['Lease em redes com muita rotatividade (Wi-Fi visitantes)', 'curto (horas)'],
                ['Lease em redes estáveis (escritório)', 'mais longo (dias)'],
                ['Tamanho do escopo', 'folga para crescimento e picos'],
                ['Redundância do servidor', 'failover/split-scope para não parar a rede'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Roteiro: "o usuário está sem IP" (169.254 ou sem rede)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o sintoma',
                  texto: '`ipconfig /all`: APIPA? IP de outra faixa? Sem gateway?',
                },
                { titulo: 'Teste o link físico', texto: 'Cabo, porta e LED; o cliente tem link?' },
                { titulo: 'Confirme a VLAN da porta', texto: 'A porta está na VLAN do usuário?' },
                {
                  titulo: 'Teste em outro ponto/dispositivo',
                  texto: 'Isola o cliente do ponto de rede.',
                },
                {
                  titulo: 'Verifique relay e servidor',
                  texto: 'O gateway da VLAN tem o IP helper? O serviço DHCP está ativo?',
                },
                {
                  titulo: 'Veja o escopo',
                  texto: 'Há IPs livres? Exclusões corretas? Leases órfãos?',
                },
                { titulo: 'Leia os logs do DHCP', texto: 'Discover chegando? Offer saindo? NAK?' },
                {
                  titulo: 'Corrija e registre',
                  texto: 'Ampliar escopo, ajustar relay, liberar leases, documentar.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade do escopo (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Monitorar a ocupação de escopos (dados FICTÍCIOS)\nescopos = {\n    "VLAN10-Usuarios": {"total": 200, "em_uso": 188},\n    "VLAN20-Voz":      {"total": 100, "em_uso": 61},\n    "VLAN30-Visitantes": {"total": 250, "em_uso": 249},\n}\nfor nome, e in escopos.items():\n    pct = 100 * e["em_uso"] / e["total"]\n    situacao = "CRÍTICO" if pct >= 95 else "ATENÇÃO" if pct >= 85 else "ok"\n    print(f"{nome:18s} {pct:5.1f}% em uso  [{situacao}]")\n# Ação para visitantes: reduzir o lease (ex.: 2 horas) e/ou ampliar a faixa.',
              legenda:
                '**Escopos cheios** geram chamados "sem rede" difíceis de correlacionar. Um **alerta de ocupação** previne o problema.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Monitorar ocupação dos escopos', 'evitar esgotamento'],
                ['DHCP snooping nos switches', 'bloqueia servidores DHCP indevidos'],
                ['Reservas para impressoras e equipamentos críticos', 'estabilidade'],
                ['Logs e retenção adequada', 'investigar conflitos e incidentes'],
                ['Redundância (failover)', 'o DHCP é crítico'],
                ['Documentar escopos e opções', 'suporte rápido'],
                ['Lease adequado por tipo de rede', 'uso eficiente dos IPs'],
                ['Separar faixas por VLAN', 'organização'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Chamados "**sem rede**" muitas vezes são **DHCP**. Quem reconhece **APIPA, relay, escopo cheio e servidor rogue** **reduz o tempo de resolução** e evita trocar cabos e placas sem necessidade.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ligar um roteador doméstico/AP** com DHCP ligado na rede: vira servidor rogue.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**IP fixo dentro do escopo** sem reserva/exclusão.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Escopo pequeno demais** para a VLAN.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Relay com o endereço do servidor errado** após migração.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Lease longo em rede de visitantes.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Apagar leases em massa** sem entender o impacto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Um único servidor DHCP** sem redundância.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudanças no DHCP afetam a rede toda.** Alterar escopos, opções ou relays deve seguir o processo de mudanças. Um gateway ou DNS errado em uma opção **derruba milhares de dispositivos** na próxima renovação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usuários de um andar recebiam **IPs `192.168.0.x`** e ficavam **sem acesso** aos sistemas. O **ipconfig** mostrou um **"DHCP Server" desconhecido**: alguém ligara um **roteador doméstico** à tomada. A porta foi **identificada pelo MAC**, **desligada**, e o **DHCP snooping** foi habilitado nos switches. O usuário foi **orientado** e o incidente **registrado**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: mensagens, renovações e opções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As mensagens DHCP usam **UDP** (portas **67** servidor e **68** cliente). Após o ACK, o cliente tenta **renovar com unicast em 50%** do tempo do lease (T1) e, se não conseguir, **tenta com broadcast em 87,5%** (T2); se vencer, **perde o endereço**. O **DHCPNAK** indica que o endereço **não é mais válido** naquela rede (mudou de VLAN). O cliente pode fazer um **ARP de verificação** (ou o servidor, um **ping**) para **detectar conflitos** antes de usar o endereço; em conflito, envia **DHCPDECLINE**. As **opções** mais comuns: **1** máscara, **3** gateway, **6** DNS, **15** nome de domínio, **42** NTP, **43/60** específicas de fabricante, **66/67** (boot PXE/TFTP), **150** (servidor TFTP de telefonia Cisco), **121** rotas sem classe. O **relay** adiciona a **opção 82** (informações do agente) e o campo **giaddr**, que diz ao servidor **qual escopo usar**. **DHCP snooping** constrói uma **tabela de vínculos (IP-MAC-porta)** e marca portas como **confiáveis** (uplinks/servidor) ou **não confiáveis**; com ela, habilitam-se **Dynamic ARP Inspection** e **IP Source Guard**. **DHCPv6** e **SLAAC** fazem o papel no IPv6. Detalhes variam por implementação (Windows Server, ISC, firewalls, controladoras); consulte a documentação.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['DORA', 'Discover, Offer, Request, Acknowledge'],
                ['Relay', 'broadcast não cruza roteadores; IP helper resolve'],
                ['169.254', 'falha de DHCP no cliente'],
                ['Rogue DHCP', 'servidor indevido: DHCP snooping'],
                ['Escopo', 'monitorar ocupação; reservas e exclusões'],
                ['Lease', 'curto em visitantes; maior em escritório'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'O que significa DORA?',
                  'Discover, Offer, Request e Acknowledge, as quatro mensagens do DHCP',
                ],
                [
                  'Por que é preciso DHCP relay em várias VLANs?',
                  'porque o broadcast do Discover não atravessa roteadores',
                ],
                ['O que sugere um IP 169.254.x.x?', 'que o cliente não recebeu resposta do DHCP'],
                [
                  'O que é um servidor DHCP rogue?',
                  'um servidor DHCP indevido que entrega configurações erradas na rede',
                ],
                [
                  'Como o DHCP snooping ajuda?',
                  'bloqueando respostas DHCP vindas de portas não confiáveis',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **DNS corporativo: registros, cache e split-DNS**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
