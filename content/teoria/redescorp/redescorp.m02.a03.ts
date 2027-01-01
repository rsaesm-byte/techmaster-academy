import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m02.a03',
  resumo:
    'Roteamento, WAN e SD-WAN: gateway, tabela de rotas, next hop, rota mais específica, rota padrão, rotas estáticas, OSPF, BGP, EIGRP, métricas, traceroute, MPLS, VPN site-to-site, internet dedicada, SD-WAN, underlay e overlay, qualidade de link, latência, jitter, perda.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Levar pacotes entre redes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **roteamento** leva pacotes **entre redes diferentes**. Cada roteador (ou switch L3, firewall, host) consulta uma **tabela de rotas**: uma lista de **destinos/prefixos** e do **próximo salto** (*next hop*) para cada um. Vale a **rota mais específica** (maior prefixo); a **rota padrão** (`0.0.0.0/0`) é usada quando nada mais casa, geralmente apontando para a **internet** ou para o **firewall**. As **filiais** se conectam à matriz pela **WAN**, com tecnologias como **MPLS**, **links dedicados**, **VPN sobre internet** e **SD-WAN**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Roteamento é como **GPS de cidade**: você não precisa conhecer **todo o caminho**, apenas **a próxima esquina** em direção ao destino. Cada roteador **só decide o próximo passo**, e o pacote "anda" de roteador em roteador até chegar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Destino', 'Próximo salto', 'Observação'],
              linhas: [
                ['10.20.10.0/24', 'direto (interface da VLAN 10)', 'rede conectada'],
                ['10.30.0.0/16', '172.16.0.2 (link da filial)', 'rota aprendida/estática'],
                ['10.30.5.0/24', '172.16.0.6', '**mais específica** vence a /16'],
                ['0.0.0.0/0', '200.0.0.1 (operadora)', 'rota padrão para a internet'],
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
          titulo: 'Rotas estáticas e dinâmicas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica', 'Uso'],
              linhas: [
                [
                  'Estática',
                  'configurada manualmente, simples e previsível',
                  'poucas redes, rotas padrão, pontos únicos',
                ],
                [
                  'OSPF',
                  'protocolo interno (IGP) de **estado de enlace**, muito usado em campus',
                  'redes corporativas médias e grandes',
                ],
                ['EIGRP', 'protocolo interno da Cisco', 'ambientes Cisco'],
                [
                  'BGP',
                  'protocolo **entre sistemas autônomos**',
                  'operadoras, internet, multi-homing, grandes redes',
                ],
              ],
              legenda:
                'Protocolos dinâmicos **se adaptam a falhas** (recalculam caminhos); rotas estáticas **não** (a menos que combinadas com verificação/ **tracking**).',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Escolha da rota pelo prefixo mais específico (dados FICTÍCIOS)\nimport ipaddress\n\ntabela = [\n    ("10.30.0.0/16", "172.16.0.2 (filial)"),\n    ("10.30.5.0/24", "172.16.0.6 (filial - servidor local)"),\n    ("0.0.0.0/0",    "200.0.0.1 (internet)"),\n]\ndef rota_para(destino):\n    d = ipaddress.ip_address(destino)\n    candidatas = [(ipaddress.ip_network(p), nh) for p, nh in tabela if d in ipaddress.ip_network(p)]\n    return max(candidatas, key=lambda x: x[0].prefixlen)   # maior prefixo vence\n\nfor ip in ["10.30.5.20", "10.30.9.9", "8.8.8.8"]:\n    rede, nh = rota_para(ip)\n    print(f"{ip:12s} -> {rede} via {nh}")',
              legenda:
                'Este é o **critério central** de decisão do roteador: **longest prefix match**. Endereços e rotas fictícios.',
            },
          ],
        },
        {
          titulo: 'WAN e SD-WAN',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **filiais** precisam alcançar aplicações da matriz, da nuvem e da internet. Tecnologias clássicas: **MPLS** (rede privada da operadora, com **SLA** e **QoS**, mais cara), **link dedicado** (ponto a ponto) e **VPN sobre internet** (barata, com desempenho variável). O **SD-WAN** usa **vários links** (MPLS, banda larga, 4G/5G) ao mesmo tempo, **mede a qualidade** de cada um (latência, jitter, perda) e **escolhe o melhor caminho por aplicação**, com **gestão centralizada** e **políticas**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tecnologia', 'Prós', 'Contras'],
              linhas: [
                ['MPLS', 'SLA, QoS, previsibilidade', 'custo alto, prazo de instalação'],
                ['Link dedicado', 'estável e privado', 'caro e rígido'],
                [
                  'VPN sobre internet',
                  'barato e rápido de ativar',
                  'desempenho e disponibilidade variáveis',
                ],
                [
                  'SD-WAN',
                  'usa múltiplos links, visibilidade e política central',
                  'exige licença, desenho e operação adequados',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Diagnóstico de rota',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Ferramentas de leitura para entender o caminho (Windows/Linux)\n# Windows:  tracert destino      |  route print          |  pathping destino\n# Linux:    traceroute destino   |  ip route             |  mtr destino\n\n# Interpretar um traceroute FICTÍCIO:\n#  1   10.20.10.1     1 ms      <- gateway da VLAN\n#  2   10.0.0.1       2 ms      <- core\n#  3   172.16.0.2    38 ms      <- salto para a WAN (aumento de latência esperado)\n#  4   *  *  *                  <- sem resposta (pode ser filtragem ICMP, não necessariamente falha)\n#  5   10.30.5.20    41 ms      <- destino',
              legenda:
                'Asteriscos **não significam necessariamente falha**: muitos saltos **bloqueiam ICMP**. O que importa é **onde o caminho deixa de progredir** e **onde a latência salta**.',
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
          titulo: 'Roteiro: "a filial não alcança a matriz"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o escopo',
                  texto: 'Um usuário, a filial inteira, ou só uma aplicação?',
                },
                { titulo: 'Verifique o cliente', texto: 'IP, máscara, gateway; ping ao gateway.' },
                {
                  titulo: 'Verifique o link da filial',
                  texto: 'Roteador/firewall up? Operadora? Túnel de VPN estabelecido?',
                },
                { titulo: 'Teste o caminho', texto: 'Traceroute ao destino: onde para?' },
                {
                  titulo: 'Veja as rotas',
                  texto: 'A rota para a matriz existe? É a mais específica correta?',
                },
                { titulo: 'Veja o monitoramento do link', texto: 'Perda, latência, saturação?' },
                {
                  titulo: 'Envolva a operadora com dados',
                  texto: 'Circuito, horário, testes e evidências.',
                },
                {
                  titulo: 'Use o contorno previsto',
                  texto: 'Link de backup/SD-WAN, VPN alternativa.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Qualidade de link (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Decidir o melhor caminho por aplicação (lógica de SD-WAN simplificada; dados FICTÍCIOS)\nlinks = {\n    "MPLS":        {"latencia_ms": 22, "jitter_ms": 2,  "perda_pct": 0.0},\n    "Banda larga": {"latencia_ms": 35, "jitter_ms": 9,  "perda_pct": 0.8},\n    "4G":          {"latencia_ms": 60, "jitter_ms": 25, "perda_pct": 2.0},\n}\nrequisitos = {  # o que cada aplicação tolera\n    "Voz/Video":  {"latencia_ms": 150, "jitter_ms": 30, "perda_pct": 1.0},\n    "ERP":        {"latencia_ms": 100, "jitter_ms": 50, "perda_pct": 1.0},\n    "Download":   {"latencia_ms": 400, "jitter_ms": 200,"perda_pct": 5.0},\n}\nfor app, req in requisitos.items():\n    aptos = [n for n, m in links.items() if all(m[k] <= req[k] for k in req)]\n    print(f"{app:10s} pode usar: {aptos}")',
              legenda:
                'Mostra a ideia do SD-WAN: **política por aplicação** baseada em **métricas reais**. Valores fictícios.',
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
                ['Redundância de links e caminhos', 'continuidade'],
                ['Rotas sumarizadas e bem documentadas', 'tabelas menores e previsíveis'],
                ['Monitorar latência, jitter, perda e uso', 'prevenir problemas'],
                ['Autenticação nos protocolos de roteamento', 'evitar rotas falsas'],
                ['Filtros de rotas', 'controlar o que é anunciado'],
                ['Política de QoS para voz e aplicações críticas', 'experiência consistente'],
                ['Contratos e SLAs acompanhados', 'cobrar a operadora com dados'],
                ['Testar o failover periodicamente', 'confiança no backup'],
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
                'Entender **rotas, WAN e SD-WAN** conecta o suporte às **filiais, VPNs e nuvem**. Quando "a filial caiu", quem sabe **ler o caminho** (traceroute, rotas, estado do link) ajuda a **achar se o problema é local, da operadora ou da matriz**, e a **cobrar a operadora com evidências**.',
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
                '**Rota estática sem verificação** de disponibilidade: o tráfego segue para um caminho morto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Anunciar rotas indevidas** por engano (incidentes de BGP podem derrubar serviços inteiros).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobreposição de prefixos** entre sites.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Rota padrão apontando para o lugar errado.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acreditar que "ping ok" = tudo ok** (pode haver perda, jitter ou bloqueio de portas).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Assimetria de rotas** com firewalls stateful (ida por um caminho, volta por outro).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudanças de roteamento sem janela e sem reversão.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Roteamento é infraestrutura crítica.** Uma rota errada pode isolar uma filial ou o datacenter. Mudanças devem ser planejadas, testadas em laboratório, com **plano de reversão** e **aprovação**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filial ficou **lenta** para o ERP todas as tardes. O **MPLS** estava saudável, mas a política **empurrava downloads e videoconferências** para o mesmo link. Após **SD-WAN com política por aplicação**, o ERP passou a usar o **MPLS** e o tráfego comum foi para a **banda larga**. A **reclamação acabou** sem trocar contrato: **visibilidade e política** resolveram.',
            },
          ],
        },
        {
          titulo: 'Por dentro: estado de enlace, vetores e AS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **OSPF** é de **estado de enlace**: cada roteador **anuncia seus vizinhos e custos**, todos montam o **mesmo mapa** da área e calculam o **menor caminho (Dijkstra)**. Usa **áreas** (com a **área 0** como backbone) para limitar a propagação. O **EIGRP** é um protocolo de **vetor de distância avançado**, com métrica composta. O **BGP** é de **vetor de caminho**: troca **prefixos e atributos** (AS-PATH, LOCAL_PREF, MED) e aplica **políticas** para decidir o melhor caminho; o **eBGP** liga sistemas autônomos diferentes, e o **iBGP**, roteadores do mesmo. **Distância administrativa** decide **qual fonte de rota** vence quando várias anunciam o mesmo prefixo (conectada, estática, OSPF, BGP...). **Redundância de gateway** (**HSRP/VRRP**) oferece um **IP virtual** de gateway que migra entre roteadores. O **ECMP** balanceia entre caminhos de mesmo custo. **MTU e fragmentação** em túneis (GRE/IPsec) causam problemas de "**só alguns sites abrem**"; o **MSS clamping** ajuda. O **SD-WAN** separa **underlay** (links físicos) de **overlay** (túneis criptografados controlados centralmente). Confirme detalhes com a documentação do fornecedor e com o desenho da sua rede.',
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
                ['Tabela de rotas', 'destino/prefixo → próximo salto; vale o prefixo mais longo'],
                ['Rota padrão', '0.0.0.0/0'],
                ['Protocolos', 'OSPF/EIGRP internos; BGP entre operadoras'],
                ['WAN', 'MPLS, dedicado, VPN, SD-WAN'],
                ['SD-WAN', 'vários links; caminho por aplicação com base em latência/jitter/perda'],
                ['Diagnóstico', 'traceroute, rotas, estado do link'],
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
                  'Qual rota vale quando várias casam com o destino?',
                  'a mais específica, ou seja, a de maior prefixo',
                ],
                [
                  'Para que serve a rota padrão?',
                  'para enviar o tráfego sem rota específica, normalmente à internet ou ao firewall',
                ],
                [
                  'Qual a vantagem do SD-WAN?',
                  'usar vários links e escolher o melhor por aplicação com base na qualidade medida',
                ],
                [
                  'Um asterisco no traceroute significa falha?',
                  'não necessariamente: pode ser bloqueio de ICMP no salto',
                ],
                [
                  'Por que mudanças de roteamento exigem cuidado?',
                  'porque uma rota errada pode isolar sites inteiros',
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
                'Próxima aula: **DHCP: do escopo ao conflito**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
