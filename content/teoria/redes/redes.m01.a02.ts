import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m01.a02',
  resumo:
    'Sub-redes na prática: endereços IPv4, classes e privados, máscara e prefixo (CIDR), endereço de rede, broadcast, faixa de hosts, cálculo de sub-redes, VLSM e noções de IPv6.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir uma rede em pedaços do tamanho certo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um endereço **IPv4** tem 32 bits, escritos em quatro números de 0 a 255 (`192.168.10.37`). Parte do endereço identifica a **rede** e parte identifica o **host** (o equipamento). A **máscara de sub-rede** diz onde passa essa divisão. Dividir uma rede grande em **sub-redes** organiza a empresa (um setor por sub-rede), melhora o desempenho e permite controlar o tráfego com regras de segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **CEP**: os primeiros números dizem o bairro (rede) e os últimos dizem a casa (host). A máscara é a régua que mostra "até aqui é bairro, depois disso é casa".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Máscara', 'Prefixo (CIDR)', 'Hosts utilizáveis', 'Uso típico'],
              linhas: [
                ['255.255.255.0', '/24', '254', 'rede pequena, andar de escritório'],
                ['255.255.255.128', '/25', '126', 'metade de uma /24'],
                ['255.255.255.192', '/26', '62', 'um setor médio'],
                ['255.255.255.224', '/27', '30', 'setor pequeno'],
                ['255.255.255.252', '/30', '2', 'enlace entre dois roteadores'],
                ['255.255.0.0', '/16', '65.534', 'rede grande'],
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
          titulo: 'Os quatro números de uma sub-rede',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Como obter', 'Exemplo: 192.168.10.37/26'],
              linhas: [
                ['Endereço de rede', 'host com todos os bits de host em 0', '192.168.10.0'],
                ['Primeiro host', 'rede + 1', '192.168.10.1'],
                ['Último host', 'broadcast − 1', '192.168.10.62'],
                ['Broadcast', 'host com todos os bits de host em 1', '192.168.10.63'],
                ['Hosts utilizáveis', '2^(bits de host) − 2', '2^6 − 2 = 62'],
              ],
              legenda:
                'O endereço de rede e o de broadcast não podem ser usados em equipamentos: por isso o "−2".',
            },
          ],
        },
        {
          titulo: 'Fórmulas essenciais',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Bits de host = 32 − prefixo.',
                'Hosts utilizáveis = 2^(bits de host) − 2.',
                'Tamanho do "bloco" = 256 − valor do octeto da máscara (no octeto que muda).',
                'Para criar N sub-redes, tomam-se bits emprestados: 2^bits ≥ N.',
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Truque do bloco:** em `/26`, a máscara é `.192`; o bloco é 256 − 192 = 64. As sub-redes começam em 0, 64, 128 e 192.',
            },
          ],
        },
        {
          titulo: 'Endereços especiais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faixa', 'Significado'],
              linhas: [
                [
                  '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16',
                  'privados (não roteados na internet)',
                ],
                ['127.0.0.0/8', 'loopback (o próprio computador, `127.0.0.1`)'],
                ['169.254.0.0/16', 'autoconfiguração (APIPA): sem DHCP'],
                ['224.0.0.0/4', 'multicast'],
                ['0.0.0.0', '"qualquer" / sem endereço'],
                ['255.255.255.255', 'broadcast limitado'],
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
          titulo: 'Planejando sub-redes para uma empresa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A rede `192.168.10.0/24` precisa atender: Financeiro (50 máquinas), TI (25), Recepção (10) e um enlace entre dois roteadores (2). Usa-se **VLSM** (máscaras de tamanhos diferentes), alocando do maior para o menor:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Setor', 'Precisa de', 'Prefixo', 'Rede', 'Faixa de hosts', 'Broadcast'],
              linhas: [
                ['Financeiro', '50', '/26 (62)', '192.168.10.0', '.1 a .62', '.63'],
                ['TI', '25', '/27 (30)', '192.168.10.64', '.65 a .94', '.95'],
                ['Recepção', '10', '/28 (14)', '192.168.10.96', '.97 a .110', '.111'],
                ['Enlace', '2', '/30 (2)', '192.168.10.112', '.113 e .114', '.115'],
              ],
              legenda: 'Começar pelo maior evita sobreposição e desperdício.',
            },
          ],
        },
        {
          titulo: 'Conferindo com Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import ipaddress\n\nrede = ipaddress.ip_network("192.168.10.37/26", strict=False)\nprint(rede.network_address)        # 192.168.10.0\nprint(rede.broadcast_address)      # 192.168.10.63\nprint(rede.num_addresses - 2)      # 62 hosts utilizáveis\nprint(ipaddress.ip_address("192.168.10.50") in rede)   # True\n\n# Dividir uma /24 em quatro /26\nfor sub in ipaddress.ip_network("192.168.10.0/24").subnets(new_prefix=26):\n    print(sub)',
              legenda: 'O módulo `ipaddress` evita erros de conta e serve para automações.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Converta o prefixo', texto: '/26 = 26 bits de rede e 6 de host.' },
                { titulo: 'Ache o bloco', texto: '2^6 = 64 endereços por sub-rede.' },
                {
                  titulo: 'Localize a sub-rede do IP',
                  texto: '37 está entre 0 e 63, então a rede é .0.',
                },
                {
                  titulo: 'Calcule broadcast e faixa',
                  texto: 'Broadcast = 63; hosts de .1 a .62.',
                },
                {
                  titulo: 'Confira',
                  texto:
                    'Dois equipamentos só se comunicam sem roteador se estiverem na mesma sub-rede.',
                },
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
                'Ao configurar uma impressora, um servidor ou uma câmera, você escolhe IP, máscara e gateway; se a máscara estiver errada, o equipamento "enxerga" a rede de forma incorreta e algumas conexões falham de maneira estranha. Também é comum precisar descobrir se dois IPs estão na mesma sub-rede, por exemplo para entender por que um computador do setor A não fala com o servidor sem passar pelo firewall. A conta rápida de blocos resolve isso em segundos.',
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
              texto: '**Usar o endereço de rede ou de broadcast em um equipamento.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Máscara diferente entre equipamentos da mesma rede**: parte se enxerga, parte não.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Gateway fora da sub-rede** do equipamento: não há como alcançá-lo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobreposição de sub-redes** em um plano, gerando roteamento ambíguo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o crescimento:** uma /27 com 28 máquinas hoje não comporta as 5 contratações do mês que vem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**IP duplicado:** dois equipamentos com o mesmo IP causam quedas intermitentes. Fixe IPs fora da faixa do DHCP ou use reservas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma impressora nova foi configurada com 192.168.10.70 e máscara /24, mas o setor é a sub-rede 192.168.10.64/27. Os computadores do setor, que usam /27, achavam que a impressora estava **em outra rede** e tentavam falar com ela via gateway, onde o firewall bloqueava. A correção foi ajustar a máscara da impressora para /27. O sintoma ("imprime para alguns e não para outros") deixou de existir na hora.',
            },
          ],
        },
        {
          titulo: 'Por dentro: IPv6 em poucas linhas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O IPv4 tem cerca de 4,3 bilhões de endereços, insuficientes para o mundo. O **IPv6** usa 128 bits, escritos em hexadecimal (`2001:db8:10::1`), com um número imenso de endereços. Cada sub-rede normalmente é uma **/64**, e o conceito de broadcast desaparece (usa-se multicast). O NAT, tão comum no IPv4, perde a necessidade. A transição é gradual: muitas redes usam os dois protocolos ao mesmo tempo (*dual stack*), e vale estar atento a regras de firewall que existem só para IPv4.',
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
                ['Máscara/CIDR', 'onde termina a rede e começa o host'],
                ['Hosts', '2^(bits de host) − 2'],
                ['Rede e broadcast', 'não se usam em equipamentos'],
                ['Bloco', '256 − octeto da máscara'],
                ['VLSM', 'máscaras de tamanhos diferentes'],
                ['Privados', '10/8, 172.16/12, 192.168/16'],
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
                ['Quantos hosts tem uma /26?', '62'],
                ['Qual o broadcast de 192.168.10.0/26?', '192.168.10.63'],
                ['Por que subtrair 2 dos hosts?', 'endereço de rede e broadcast'],
                ['O que é VLSM?', 'sub-redes com máscaras de tamanhos diferentes'],
                ['Quando dois IPs se falam sem roteador?', 'quando estão na mesma sub-rede'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Roteamento**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
