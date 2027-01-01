import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m02.a02',
  resumo:
    'VLANs e trunks: rede lógica, domínio de broadcast, portas de acesso e trunk, 802.1Q, tag, VLAN nativa, VLAN de voz, SVI, roteamento entre VLANs, router on a stick, switch L3, VLAN errada, trunk permitido, negociação, diagnóstico e segurança, VLAN hopping.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma rede física, várias redes lógicas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **VLAN** (*Virtual LAN*) divide um switch físico em **redes lógicas** independentes. Dispositivos de VLANs diferentes **não se falam diretamente**: precisam de um **roteador ou switch L3** entre elas. As VLANs existem por **segurança** (isolar o Financeiro dos visitantes), **desempenho** (menos broadcast) e **organização** (voz, dados, servidores, impressoras, IoT, gerência). **Cada VLAN tem sua própria sub-rede** (ex.: VLAN 20 = `10.20.20.0/24`) e um **gateway** (normalmente uma **SVI** no switch L3 ou uma subinterface de roteador).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **prédio com vários andares de empresas diferentes** usando a **mesma fiação**. Cada empresa tem **seus corredores e portas próprias** (VLAN): elas **compartilham a infraestrutura**, mas **não se visitam** sem passar pela **recepção** (o roteador). Assim, um problema ou um barulho em um andar **não atrapalha** os outros.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de porta', 'Função', 'Onde usar'],
              linhas: [
                [
                  'Acesso (access)',
                  'pertence a **uma** VLAN; o quadro sai **sem etiqueta**',
                  'usuários, impressoras, câmeras',
                ],
                [
                  'Trunk',
                  'carrega **várias VLANs** com etiquetas 802.1Q',
                  'entre switches, para APs, servidores, roteadores',
                ],
                [
                  'Porta de voz',
                  'VLAN de voz + VLAN de dados (telefone com PC atrás)',
                  'telefones IP',
                ],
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
          titulo: '802.1Q, tags e VLAN nativa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **trunk**, o padrão **802.1Q** insere uma **etiqueta** de 4 bytes no quadro com o **número da VLAN** (1 a 4094). Uma VLAN pode ser **"nativa"** e trafegar **sem tag**: se os dois lados do trunk **discordam** da VLAN nativa, o tráfego vaza para a VLAN errada (e o STP/switch avisa de **native VLAN mismatch**). Em trunks, é boa prática **permitir só as VLANs necessárias** e **não usar a VLAN 1** para dados de produção.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Detalhe', 'Cuidado'],
              linhas: [
                [
                  'VLAN de acesso',
                  'uma VLAN por porta de usuário',
                  'conferir se a porta está na VLAN certa',
                ],
                ['VLAN nativa', 'sem tag no trunk', 'igual nos dois lados; fora da produção'],
                [
                  'VLANs permitidas no trunk',
                  'lista explícita',
                  'VLAN ausente = "não chega ao outro switch"',
                ],
                ['SVI', 'interface virtual L3 da VLAN (gateway)', 'precisa estar **up** e com IP'],
                [
                  'Roteamento entre VLANs',
                  'switch L3 ou roteador (router-on-a-stick)',
                  'regras (ACL/firewall) controlam o acesso',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Exemplo CONCEITUAL (FICTÍCIO) de VLANs em um campus:\n  VLAN 10  Dados-Corporativo   10.20.10.0/24   gateway 10.20.10.1\n  VLAN 20  Voz                 10.20.20.0/24   gateway 10.20.20.1\n  VLAN 30  Visitantes          10.20.30.0/24   gateway 10.20.30.1   (só internet)\n  VLAN 40  Servidores          10.20.40.0/24   gateway 10.20.40.1\n  VLAN 99  Gerencia            10.20.99.0/24   gateway 10.20.99.1\n\nPorta de usuário: access VLAN 10 (+ voz VLAN 20 se houver telefone)\nUplink para o distribuição: trunk, permitidas 10,20,30,40,99, nativa 999 (sem uso)',
              legenda:
                'A **documentação** de VLANs e suas sub-redes é o **mapa** do suporte. A sintaxe de configuração varia por fabricante.',
            },
          ],
        },
        {
          titulo: 'Problemas típicos com VLANs',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Como confirmar'],
              linhas: [
                [
                  'Usuário pega IP de outra faixa',
                  'porta na **VLAN errada**',
                  'ver a VLAN da porta e o IP recebido',
                ],
                [
                  'Funciona em um andar, mas não em outro',
                  '**VLAN não permitida no trunk** ou não criada no switch',
                  'ver as VLANs do trunk e a lista de VLANs',
                ],
                [
                  'VLAN sem acesso a outras redes',
                  'SVI/gateway **down** ou sem rota',
                  'estado da SVI e rotas',
                ],
                [
                  'Telefone IP não registra',
                  'VLAN de voz incorreta, DHCP/opção 150',
                  'porta de voz e DHCP da VLAN',
                ],
                [
                  'Tráfego de visitantes alcança a rede interna',
                  'regras de segmentação ausentes',
                  'ACL/firewall entre VLANs',
                ],
                [
                  'Instabilidade após mudar trunk',
                  'VLAN nativa divergente',
                  'comparar as duas pontas',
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
          titulo: 'Roteiro: "o usuário está na VLAN errada" ou "não alcança um servidor"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o IP, a máscara e o gateway do cliente',
                  texto: 'Pertencem à VLAN esperada?',
                },
                { titulo: 'Confirme a porta de acesso', texto: 'Em qual VLAN está?' },
                {
                  titulo: 'Veja a VLAN nos uplinks',
                  texto: 'Permitida e criada nos switches do caminho?',
                },
                { titulo: 'Veja o gateway da VLAN', texto: 'A SVI está up, com IP correto?' },
                {
                  titulo: 'Veja o DHCP dessa VLAN',
                  texto: 'Escopo e relay (IP helper) configurados?',
                },
                { titulo: 'Veja as regras entre VLANs', texto: 'ACL/firewall bloqueando?' },
                {
                  titulo: 'Altere só com autorização e registro',
                  texto: 'Mudança de VLAN é mudança de segurança.',
                },
                {
                  titulo: 'Valide e documente',
                  texto: 'O usuário recebeu o IP certo e acessa o recurso?',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Mapa de VLANs e verificação (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Conferir se o IP de um cliente pertence à VLAN esperada (dados FICTÍCIOS)\nimport ipaddress\n\nvlans = {10: "10.20.10.0/24", 20: "10.20.20.0/24", 30: "10.20.30.0/24", 40: "10.20.40.0/24"}\n\ndef vlan_do_ip(ip):\n    for vid, rede in vlans.items():\n        if ipaddress.ip_address(ip) in ipaddress.ip_network(rede):\n            return vid\n    return None\n\nesperado = 10\nrecebido = vlan_do_ip("10.20.30.57")\nprint(f"VLAN esperada: {esperado} | VLAN do IP recebido: {recebido}")\nif recebido != esperado:\n    print("Indício de porta na VLAN errada (ou de SSID/perfil incorreto)")',
              legenda:
                'Uma **tabela VLAN↔sub-rede** permite **deduzir a VLAN** pelo IP, poupando tempo. Dados fictícios.',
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
                ['Nomear e documentar VLANs', 'clareza para todos'],
                ['Trunks com VLANs explícitas', 'reduz exposição e broadcast'],
                ['VLAN nativa fora de uso e igual nas duas pontas', 'evita vazamentos'],
                ['Segregar visitantes, IoT e gerência', 'segurança'],
                ['Desabilitar portas não usadas', 'menos riscos'],
                ['Padronizar o desenho por andar', 'previsibilidade'],
                ['Regras entre VLANs por necessidade (menor privilégio)', 'segurança'],
                ['Revisar periodicamente', 'remover VLANs obsoletas'],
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
                'VLANs estão **no centro** do desenho de campus e datacenter. O suporte que **identifica a VLAN pelo IP**, confere **porta e trunk** e **escala com precisão** aumenta a **velocidade** do atendimento e a **confiança** do time de rede.',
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
              texto: '**Mudar a VLAN de uma porta** sem saber a razão ou o responsável.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Permitir todas as VLANs em todos os trunks** por comodidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**VLAN nativa diferente** nas duas pontas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar a VLAN 1** para dados de usuários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer de criar a VLAN** no switch de destino.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor que VLAN = segurança total**: sem ACL ou firewall, o roteamento pode liberar tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dispositivos IoT na mesma VLAN dos servidores.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**VLAN é controle de acesso.** Mover uma porta de VLAN pode dar a alguém **acesso indevido**. Mantenha o processo (pedido, aprovação, registro) mesmo para "pequenas" mudanças.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma nova impressora ficou **sem acesso** dos usuários. Ela estava na **VLAN 30 (visitantes)**, porque o técnico usou a **porta livre mais próxima**. A **porta foi corrigida** para a VLAN 10 com **mudança padrão**, e o processo passou a exigir **descrição e VLAN documentadas** por porta. A **impressora na rede de visitantes** também era um **risco de segurança** que **ninguém percebera**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: domínios de broadcast, Q-in-Q e VLAN hopping',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada **VLAN é um domínio de broadcast**: ARP, DHCP Discover e outros quadros de broadcast **ficam dentro dela**, o que **reduz o ruído** e limita a propagação de problemas. O cabeçalho **802.1Q** carrega **PCP** (prioridade, usada por **QoS**), **DEI** e o **VID** (12 bits: 4094 VLANs úteis). **Q-in-Q** (802.1ad) empilha etiquetas para **operadoras** isolarem clientes. **VTP** propaga a lista de VLANs entre switches, mas um **switch mal configurado** pode **apagar VLANs** de toda a rede; muitas organizações o desativam. **VLAN hopping** é um ataque em que o invasor tenta **enviar tráfego a outra VLAN** por **negociação de trunk** (DTP) ou **dupla etiquetagem** na VLAN nativa; as mitigações são **desabilitar a negociação**, **portas de acesso fixas**, **VLAN nativa não usada** e **listas de VLANs permitidas**. **PVLANs** isolam portas **dentro da mesma VLAN**. Em **datacenters**, **VXLAN** estende segmentos de camada 2 sobre redes de camada 3, com mais de 16 milhões de identificadores. **Roteamento entre VLANs** em **switch L3** é feito em **hardware**, enquanto o **router-on-a-stick** passa tudo por um único link e pode ser **gargalo**. Os detalhes variam por fabricante; use a documentação do seu equipamento.',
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
                ['VLAN', 'rede lógica = domínio de broadcast + sub-rede própria'],
                ['Porta de acesso', 'uma VLAN, sem tag'],
                ['Trunk', 'várias VLANs com tag 802.1Q'],
                ['VLAN nativa', 'sem tag; igual nos dois lados'],
                ['SVI', 'gateway da VLAN no switch L3'],
                ['Segurança', 'ACL/firewall entre VLANs; trunks restritos'],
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
                  'O que é uma VLAN?',
                  'uma rede lógica que divide a rede física em domínios de broadcast separados',
                ],
                [
                  'Qual a diferença entre porta de acesso e trunk?',
                  'a de acesso pertence a uma VLAN; o trunk carrega várias com etiquetas 802.1Q',
                ],
                ['O que é a VLAN nativa?', 'a VLAN que trafega sem etiqueta em um trunk'],
                [
                  'Como VLANs diferentes se comunicam?',
                  'por um roteador ou switch L3, com regras de acesso',
                ],
                [
                  'Por que limitar as VLANs permitidas em um trunk?',
                  'para reduzir exposição e tráfego desnecessário',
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
                'Próxima aula: **Roteamento, WAN e SD-WAN**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
