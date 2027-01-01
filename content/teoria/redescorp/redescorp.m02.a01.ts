import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m02.a01',
  resumo:
    'Endereçamento IPv4 e CIDR: 32 bits, octetos, máscara, prefixo, rede e host, hosts utilizáveis, endereço de rede e broadcast, RFC 1918, APIPA, loopback, mesma rede, gateway, subdivisão em sub-redes, erros comuns de endereçamento, cálculo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O endereço e a máscara',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **endereço IPv4** tem **32 bits**, escritos em quatro números de 0 a 255 (por exemplo, `10.20.30.45`). A **máscara** (ou **prefixo CIDR**, como `/24`) diz **quantos bits identificam a rede** e quantos identificam o **host**. Com isso, cada dispositivo sabe **quem está na sua rede local** (fala direto) e **quem está fora** (precisa passar pelo **gateway**). Muitos chamados de "sem acesso" se resolvem lendo **IP, máscara e gateway** com atenção.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um IP é como um **endereço de prédio com apartamento**: a **rua e o número do prédio** são a parte de **rede**; o **apartamento** é o **host**. A máscara diz **onde termina o prédio e começa o apartamento**. Dois moradores do **mesmo prédio** se visitam pela escada (mesma rede); para visitar **outro prédio**, precisam passar pela **portaria** (o gateway).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prefixo', 'Máscara', 'Hosts utilizáveis'],
              linhas: [
                ['/24', '255.255.255.0', '254'],
                ['/23', '255.255.254.0', '510'],
                ['/25', '255.255.255.128', '126'],
                ['/26', '255.255.255.192', '62'],
                ['/27', '255.255.255.224', '30'],
                ['/30', '255.255.255.252', '2'],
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
          titulo: 'Cálculos essenciais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Hosts utilizáveis = 2^(32 − prefixo) − 2**: subtrai-se o **endereço de rede** (todos os bits de host em 0) e o **de broadcast** (todos em 1). Exemplo: em `192.168.10.0/26`, há 2^6 = 64 endereços; utilizáveis, **62**; a rede é `.0`, o broadcast é `.63`, e as **faixas** seguintes são `.64`, `.128`, `.192`. Dois dispositivos só se falam **diretamente** se estiverem na **mesma rede** (mesmo prefixo após aplicar a máscara).',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import ipaddress   # biblioteca padrão do Python\n\nrede = ipaddress.ip_network("192.168.10.0/26")\nprint("Rede:", rede.network_address, "| Broadcast:", rede.broadcast_address)\nprint("Máscara:", rede.netmask, "| Hosts utilizáveis:", rede.num_addresses - 2)\nprint("Primeiro/Último host:", next(rede.hosts()), "/", list(rede.hosts())[-1])\n\n# Dois dispositivos estão na mesma rede?\na = ipaddress.ip_interface("192.168.10.70/26")\nb = ipaddress.ip_interface("192.168.10.20/26")\nprint("Mesma rede?", a.network == b.network)   # False: .70 está em 192.168.10.64/26',
              legenda:
                'Exemplo com **endereços de documentação/laboratório**. A biblioteca `ipaddress` é ótima para **conferir cálculos** ao planejar sub-redes.',
            },
          ],
        },
        {
          titulo: 'Faixas especiais que você precisa reconhecer',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faixa', 'Significado', 'Implicação'],
              linhas: [
                [
                  '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16',
                  '**privados (RFC 1918)**',
                  'não roteáveis na internet; usam NAT para sair',
                ],
                [
                  '169.254.0.0/16 (APIPA)',
                  'autoatribuído **sem DHCP**',
                  'sinal de que o DHCP falhou',
                ],
                ['127.0.0.1 (loopback)', 'o próprio equipamento', 'teste local da pilha TCP/IP'],
                ['0.0.0.0', '"qualquer" / sem endereço', 'rota padrão: 0.0.0.0/0'],
                ['224.0.0.0/4', 'multicast', 'grupos de distribuição'],
                ['255.255.255.255', 'broadcast limitado', 'usado pelo DHCP Discover'],
              ],
              legenda:
                'Um cliente com **169.254.x.x** quase sempre **não conseguiu falar com o DHCP**: o problema está na **rede/VLAN/relay/servidor**, e não no IP em si.',
            },
          ],
        },
        {
          titulo: 'Erros comuns de endereçamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  'Acessa a rede local, mas não a internet ou outras redes',
                  '**gateway** errado/ausente',
                ],
                [
                  'Só fala com alguns dispositivos da "mesma rede"',
                  '**máscara** diferente entre os dispositivos',
                ],
                [
                  'Conflito de IP / quedas intermitentes',
                  '**IP duplicado** (fixo dentro do escopo do DHCP)',
                ],
                ['IP de outra faixa', 'porta na **VLAN errada** ou IP fixo antigo'],
                [
                  'Nada funciona com IP fixo após mudar de sala',
                  'IP de uma rede diferente da atual',
                ],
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
          titulo: 'Roteiro: ler IP, máscara e gateway',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Colete a configuração do cliente',
                  texto: '`ipconfig /all` (Windows) ou `ip a` e `ip r` (Linux).',
                },
                {
                  titulo: 'Confira se o IP pertence à rede esperada',
                  texto: 'Compare com a VLAN/sub-rede do local.',
                },
                {
                  titulo: 'Aplique a máscara',
                  texto: 'Descubra o endereço de rede e o broadcast.',
                },
                {
                  titulo: 'O gateway está na mesma rede?',
                  texto: 'Ele deve estar no mesmo prefixo do cliente.',
                },
                { titulo: 'Teste o gateway', texto: '`ping` ao gateway: responde?' },
                {
                  titulo: 'Veja se o IP é DHCP ou fixo',
                  texto: 'Fixo dentro do escopo = risco de conflito.',
                },
                { titulo: 'Procure duplicidades', texto: '`arp -a`, logs do DHCP e do switch.' },
                {
                  titulo: 'Corrija com o processo certo',
                  texto: 'Reserva de IP, ajuste de VLAN, correção de máscara.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Planejando sub-redes (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dividir 10.20.0.0/22 em sub-redes para 4 setores (dados FICTÍCIOS)\nimport ipaddress\nbloco = ipaddress.ip_network("10.20.0.0/22")        # 1024 endereços\n\nsetores = {"Administrativo": 200, "Financeiro": 100, "TI": 50, "Visitantes": 250}\n# Escolher o menor prefixo que comporta cada setor (com folga de ~20%)\nimport math\nfor nome, hosts in setores.items():\n    precisa = math.ceil(hosts * 1.2) + 2\n    bits = math.ceil(math.log2(precisa))\n    print(f"{nome:15s} {hosts:4d} hosts -> /{32 - bits}  ({2**bits - 2} utilizáveis)")\n\n# Em seguida, alocar em ordem decrescente de tamanho para não fragmentar o bloco.',
              legenda:
                'Um **plano de endereçamento** evita refazer tudo. Considere **crescimento**, **VLANs**, **sumarização** e **reservas** para infraestrutura.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de endereçamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Plano documentado (IPAM)', 'sabe quem usa o quê'],
                ['Uma sub-rede por VLAN', 'organização e segurança'],
                ['Reservar faixas para infraestrutura', 'gateways, servidores, impressoras'],
                ['DHCP com reservas em vez de IP fixo no dispositivo', 'gestão central'],
                ['Folga de crescimento', 'evita renumerar'],
                ['Evitar sobreposição entre sites e VPNs', 'roteamento funcional'],
                ['Padronizar gateway (primeiro ou último endereço)', 'previsibilidade'],
                ['Documentar exceções', 'suporte rápido'],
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
                'Ler **IP, máscara e gateway** rapidamente é uma das **habilidades mais usadas** no suporte e na rede. Também é base para **VPN, firewall, VLAN e nuvem**, onde erros de **sobreposição de faixas** causam problemas difíceis de enxergar.',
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
              texto: '**IP fixo dentro do escopo do DHCP** sem reserva.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Máscara errada** em um dispositivo.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Gateway fora da sub-rede do cliente.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobreposição de faixas** entre a matriz, filiais e VPN.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sub-redes apertadas demais**: falta de IPs com o crescimento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir o endereço de rede e o broadcast** com hosts.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar 192.168.0.0/24 por padrão** em tudo (facilita sobreposição com redes domésticas e VPNs).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudar endereçamento é mudança de alto impacto.** Renumerar uma VLAN afeta servidores, impressoras, regras de firewall e DNS. Planeje, comunique e tenha reversão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usuários em VPN **não acessavam** um sistema interno. Ao analisar, viu-se que a **rede doméstica** de muitos deles usava `192.168.1.0/24`, a **mesma faixa** de uma sub-rede da empresa. O computador **achava que o destino era local**. A solução de longo prazo foi **renumerar** a sub-rede corporativa para uma faixa **menos comum** (dentro do `10.0.0.0/8`), com um **plano de IPAM** para evitar repetições.',
            },
          ],
        },
        {
          titulo: 'Por dentro: bits, AND lógico e CIDR',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O dispositivo aplica a **máscara por AND lógico** ao IP para obter o **endereço de rede**; se o resultado do **destino** coincide com o da **origem**, o destino é **local** (resolve o MAC por **ARP** e envia direto); caso contrário, envia ao **gateway**. O **CIDR** (*Classless Inter-Domain Routing*) substituiu as **classes A/B/C** e permite **prefixos de qualquer tamanho** e a **sumarização** (agregar várias redes em uma rota), reduzindo tabelas de roteamento. Em **/31** (enlaces ponto a ponto) usam-se dois endereços sem broadcast; **/32** representa **um único host**. A **VLSM** permite **máscaras diferentes** dentro do mesmo bloco. O **IPv6** usa **128 bits**, **prefixos de 64** nas LANs e **autoconfiguração (SLAAC)**; coexiste com o IPv4 (dual-stack), e o **NAT** é menos necessário. **Endereços públicos** vêm de **registros regionais** via operadoras. Em **nuvem**, as redes virtuais usam CIDR da mesma forma e **sobreposição** impede interligação (peering/VPN). Ferramentas de **IPAM** e **calculadoras** de sub-redes ajudam; confirme sempre o plano oficial da organização.',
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
                ['Máscara/CIDR', 'separa rede de host; /24 = 254 hosts'],
                ['Hosts', '2^(32−prefixo) − 2'],
                ['Privados', '10/8, 172.16/12, 192.168/16'],
                ['APIPA', '169.254.x.x = DHCP falhou'],
                ['Mesma rede?', 'aplicar a máscara e comparar'],
                ['Gateway', 'deve estar na mesma sub-rede do cliente'],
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
                ['Quantos hosts utilizáveis tem uma rede /26?', '62'],
                ['O que indica um IP 169.254.x.x?', 'que o cliente não obteve endereço do DHCP'],
                [
                  'Por que o gateway precisa estar na mesma sub-rede do cliente?',
                  'porque o cliente só alcança diretamente quem está na sua rede local',
                ],
                [
                  'O que é sobreposição de faixas?',
                  'quando duas redes interligadas usam a mesma faixa de endereços, causando roteamento errado',
                ],
                [
                  'Para que serve a máscara?',
                  'para separar a parte de rede da parte de host do endereço',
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
                'Próxima aula: **VLANs e trunks (802.1Q)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
