import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m01.a03',
  resumo:
    'Roteamento: gateway padrão, tabela de roteamento, rota mais específica, rotas estáticas e dinâmicas (RIP, OSPF, BGP), TTL, saltos, rede local x remota, e leitura de uma tabela de rotas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o pacote acha o caminho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o destino está **fora** da sua sub-rede, o computador entrega o pacote ao **gateway padrão** (em geral o roteador). Cada **roteador** olha o IP de destino, consulta sua **tabela de roteamento** e envia o pacote ao **próximo salto** (*next hop*). Isso se repete até o destino. Nenhum roteador conhece o caminho todo; cada um só sabe o **próximo passo**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como pedir informação em uma viagem: em cada cruzamento alguém aponta "siga por aquela avenida". Ninguém conhece o trajeto inteiro, mas cada indicação aproxima do destino.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Gateway padrão', texto: 'Saída para tudo que não é da rede local.' },
                {
                  termo: 'Tabela de rotas',
                  texto: 'Lista: destino/máscara → próximo salto/interface.',
                },
                { termo: 'Salto (hop)', texto: 'Cada roteador pelo qual o pacote passa.' },
                {
                  termo: 'TTL',
                  texto: 'Contador que cai a cada salto; chega a 0, o pacote é descartado.',
                },
                {
                  termo: 'Rota padrão',
                  texto: '`0.0.0.0/0`: "para qualquer outro destino, use este caminho".',
                },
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
          titulo: 'Lendo uma tabela de rotas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Destino', 'Máscara', 'Próximo salto', 'Interface', 'Significado'],
              linhas: [
                ['192.168.10.0', '/24', 'direto', 'eth0', 'rede local conectada'],
                ['10.20.0.0', '/16', '192.168.10.254', 'eth0', 'filial, via roteador interno'],
                ['0.0.0.0', '/0', '192.168.10.1', 'eth0', 'rota padrão: internet'],
              ],
              legenda:
                'Regra de ouro: vence a rota **mais específica** (maior prefixo). 10.20.5.9 casa com `10.20.0.0/16` e com `0.0.0.0/0`; usa-se a /16.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ip route                 # Linux\nroute print              # Windows (ou: Get-NetRoute no PowerShell)\ntracert 8.8.8.8          # Windows: mostra cada salto (Linux: traceroute)',
              legenda:
                '`tracert` revela por quais roteadores o pacote passa e quanto demora cada salto.',
            },
          ],
        },
        {
          titulo: 'Estático x dinâmico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como as rotas surgem', 'Vantagem', 'Desvantagem'],
              linhas: [
                [
                  'Estático',
                  'configuradas à mão',
                  'simples e previsível',
                  'não se adapta a falhas; trabalhoso em redes grandes',
                ],
                [
                  'Dinâmico',
                  'roteadores trocam informações',
                  'adapta-se a mudanças e falhas',
                  'mais complexo; exige cuidado de segurança',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Protocolos de roteamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Protocolo', 'Uso', 'Ideia'],
              linhas: [
                ['RIP', 'redes pequenas, histórico', 'conta saltos (máximo 15)'],
                [
                  'OSPF',
                  'dentro de uma empresa (IGP)',
                  'cada roteador conhece o mapa e calcula o menor caminho',
                ],
                ['EIGRP', 'ambientes Cisco', 'híbrido, rápido na convergência'],
                [
                  'BGP',
                  'entre provedores e empresas na internet (EGP)',
                  'decide por políticas entre sistemas autônomos',
                ],
              ],
              legenda: 'A internet é uma "rede de redes" ligada pelo BGP.',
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
          titulo: 'Simulando a decisão de rota',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import ipaddress\n\ntabela = [\n    ("192.168.10.0/24", "direto"),\n    ("10.20.0.0/16",    "192.168.10.254"),\n    ("0.0.0.0/0",       "192.168.10.1"),\n]\n\ndef proximo_salto(destino):\n    ip = ipaddress.ip_address(destino)\n    candidatas = [(ipaddress.ip_network(r), nh) for r, nh in tabela\n                  if ip in ipaddress.ip_network(r)]\n    rede, nh = max(candidatas, key=lambda x: x[0].prefixlen)   # mais específica\n    return rede, nh\n\nprint(proximo_salto("10.20.5.9"))      # (10.20.0.0/16, 192.168.10.254)\nprint(proximo_salto("142.250.1.1"))    # (0.0.0.0/0, 192.168.10.1)',
              legenda:
                'Escolhe-se, entre as rotas que casam, a de maior prefixo (*longest prefix match*).',
            },
          ],
        },
        {
          titulo: 'Diagnóstico com traceroute',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Rode o `tracert` até o destino',
                  texto: 'Observe a lista de saltos e os tempos.',
                },
                {
                  titulo: 'Procure onde "para"',
                  texto:
                    'Asteriscos (`* * *`) a partir de certo salto sugerem bloqueio ou falha ali.',
                },
                {
                  titulo: 'Compare tempos',
                  texto:
                    'Um salto com latência muito maior que os seguintes pode indicar congestionamento naquele ponto.',
                },
                {
                  titulo: 'Identifique o responsável',
                  texto: 'Rede interna, provedor ou destino.',
                },
                {
                  titulo: 'Registre no chamado',
                  texto: 'Anexe a saída para o time de rede ou para o provedor.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um salto que mostra `* * *` nem sempre é falha: muitos roteadores simplesmente **não respondem** ao traceroute. O que importa é se os saltos seguintes aparecem.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Chamados do tipo "acesso o servidor da matriz, mas não o da filial" costumam ser **rota ausente ou errada**. Verificar a tabela de rotas do computador (`route print`) e fazer um traceroute mostra se o pacote sai pelo gateway certo e onde ele se perde. Em empresas com várias unidades, VPN e rotas estáticas, saber ler uma tabela de rotas é uma habilidade de diagnóstico que poucas pessoas dominam e que resolve muita coisa.',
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
                '**Gateway errado ou ausente:** o computador fala com a rede local, mas não sai dela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Duas rotas padrão** (por exemplo, Wi-Fi e cabo ao mesmo tempo): o tráfego sai por onde não deveria.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a rota de volta:** o pacote chega ao destino, mas a resposta não sabe como retornar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Loop de roteamento:** dois roteadores apontando um para o outro; o TTL derruba o pacote.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança:** protocolos de roteamento sem autenticação podem ser enganados por rotas falsas. Em redes importantes, configure autenticação entre vizinhos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filial nova acessa a internet, mas não alcança os sistemas da matriz. O traceroute para o servidor da matriz sai do gateway e some no segundo salto. A tabela do roteador da filial não tinha a rota para a rede 10.20.0.0/16 via VPN; o da matriz não tinha a rota de volta para a rede da filial. Duas rotas estáticas resolveram. O princípio: **ida e volta** precisam estar corretas para a comunicação funcionar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: TTL e o que ele revela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada roteador reduz o **TTL** do pacote em 1; se chegar a 0, descarta e avisa a origem com uma mensagem ICMP "tempo excedido". O `traceroute` explora isso: manda pacotes com TTL 1, 2, 3 e assim por diante, e cada roteador do caminho responde ao "estourar" o TTL, revelando-se. É uma ideia simples e engenhosa que transforma uma proteção contra loops em uma ferramenta de diagnóstico.',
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
                ['Gateway', 'saída para outras redes'],
                ['Tabela de rotas', 'destino → próximo salto'],
                ['Regra', 'vence a rota mais específica'],
                ['Estático x dinâmico', 'manual x protocolos (OSPF, BGP)'],
                ['TTL', 'evita loops'],
                ['Ida e volta', 'ambos os sentidos precisam de rota'],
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
                ['O que faz o gateway padrão?', 'recebe o que não é da rede local'],
                ['Qual rota vence entre /16 e /0?', 'a /16, mais específica'],
                ['Para que serve o TTL?', 'impedir loops, descartando o pacote após N saltos'],
                ['O que o BGP conecta?', 'sistemas autônomos, na internet'],
                ['Por que a rota de volta importa?', 'sem ela a resposta não retorna'],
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
                'Próxima aula: **Transporte: TCP e UDP**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
