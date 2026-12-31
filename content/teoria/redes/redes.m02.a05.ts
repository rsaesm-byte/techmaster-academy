import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m02.a05',
  resumo:
    'Projeto de rede de um escritório: levantamento de requisitos, topologia, endereçamento e VLANs, cabeamento estruturado, switches, Wi-Fi, firewall, DMZ, servidores, redundância, segurança, documentação e checklist.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntando tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetar a rede de um escritório é aplicar, de uma vez, tudo o que se aprendeu: camadas, endereçamento, roteamento, DHCP, NAT, firewall, Wi-Fi, VPN e diagnóstico. O objetivo não é usar a tecnologia mais cara, e sim **atender aos requisitos com segurança, desempenho e facilidade de manutenção**. Um bom projeto começa **no papel**, com perguntas sobre pessoas e serviços, e só depois escolhe equipamentos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como projetar uma **casa**: antes de comprar tijolos, descobre-se quantas pessoas vão morar, quais cômodos precisam existir, onde ficam os canos e a fiação, e como a casa vai crescer.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta de requisito', 'Influencia'],
              linhas: [
                [
                  'quantas pessoas hoje e em 3 anos?',
                  'tamanho das sub-redes, portas de switch, APs',
                ],
                ['que sistemas e serviços rodam?', 'servidores, banda, DMZ, regras de firewall'],
                [
                  'há áreas com exigências diferentes (financeiro, visitantes)?',
                  'VLANs e segmentação',
                ],
                ['o que não pode parar?', 'redundância de link, energia e equipamentos'],
                ['há trabalho remoto?', 'VPN, MFA, banda de saída'],
                ['qual o orçamento e quem vai manter?', 'simplicidade, padronização, suporte'],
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
          titulo: 'Topologia típica de um escritório',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Internet (2 provedores)\n        │\n   [ Firewall / roteador ]──── DMZ (servidor web público)\n        │\n   [ Switch core (camada 3) ]──── Servidores (VLAN 20)\n        │            │\n  [Switch andar 1] [Switch andar 2]──── APs Wi-Fi (PoE)\n        │                   │\n  Estações (VLAN 10)   Impressoras (VLAN 30)  Visitantes (VLAN 40)',
              legenda:
                'Estrutura hierárquica: acesso (usuários) → distribuição/core → borda (firewall e internet).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Função', 'Equipamentos'],
              linhas: [
                ['Acesso', 'conecta usuários e dispositivos', 'switches PoE, APs'],
                ['Core / distribuição', 'agrega e roteia entre VLANs', 'switch camada 3'],
                ['Borda', 'liga à internet e protege', 'firewall, roteador, VPN'],
              ],
            },
          ],
        },
        {
          titulo: 'Segmentação com VLANs',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['VLAN', 'Rede', 'Quem', 'Regra principal'],
              linhas: [
                ['10', '192.168.10.0/24', 'estações de trabalho', 'acessa servidores e internet'],
                ['20', '192.168.20.0/26', 'servidores', 'só portas necessárias de entrada'],
                [
                  '30',
                  '192.168.30.0/27',
                  'impressoras e IoT',
                  'acesso só de estações; sem internet',
                ],
                ['40', '192.168.40.0/24', 'visitantes', 'só internet; nada interno'],
                ['50', '192.168.50.0/28', 'gerência de rede', 'só a TI administra equipamentos'],
              ],
              legenda:
                'VLANs separam o tráfego em nível de enlace, e o **roteamento e o firewall** decidem quem fala com quem entre elas.',
            },
          ],
        },
        {
          titulo: 'Cabeamento estruturado',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Cabos **Cat6** (ou Cat6A) até 90 m de enlace permanente, mais 10 m de cordões; fibra entre prédios e andares.',
                '**Patch panels** e organização por etiquetas: cada ponto tem um identificador único.',
                'Pontos de rede em **excesso** (mais do que a necessidade atual), pois o custo da obra é maior que o do cabo.',
                'Racks organizados, com ventilação, nobreak e identificação.',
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
          titulo: 'Roteiro do projeto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Levante requisitos',
                  texto: 'Pessoas, serviços, áreas, crescimento e o que não pode parar.',
                },
                {
                  titulo: 'Desenhe a topologia',
                  texto: 'Diagrama lógico (VLANs, IPs) e físico (racks, andares).',
                },
                {
                  titulo: 'Planeje endereçamento',
                  texto: 'Sub-redes por VLAN, com sobra de 30 a 50% para crescimento.',
                },
                {
                  titulo: 'Defina segurança',
                  texto:
                    'Regras entre VLANs, DMZ, Wi-Fi 802.1X, VPN com MFA, atualização de firmware.',
                },
                {
                  titulo: 'Dimensione e escolha',
                  texto: 'Portas, PoE, banda do link, quantidade de APs, capacidade do firewall.',
                },
                {
                  titulo: 'Documente e teste',
                  texto: 'Diagrama, tabela de IPs, senhas em cofre, plano de testes e de retorno.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Plano de endereçamento (exemplo para 80 usuários)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import ipaddress\n\nplano = {\n    "Estacoes":   ("192.168.10.0/24", 120),   # (rede, hosts previstos)\n    "Servidores": ("192.168.20.0/26", 20),\n    "Impressoras":("192.168.30.0/27", 12),\n    "Visitantes": ("192.168.40.0/24", 60),\n    "Gerencia":   ("192.168.50.0/28", 8),\n}\nfor nome, (cidr, previstos) in plano.items():\n    rede = ipaddress.ip_network(cidr)\n    livres = rede.num_addresses - 2\n    print(f"{nome:12} {cidr:18} capacidade={livres:4d} previstos={previstos:4d} "\n          f"{\'OK\' if livres >= previstos * 1.3 else \'AUMENTAR\'}")',
              legenda: 'Uma folga de 30% evita refazer o endereçamento no primeiro ano.',
            },
          ],
        },
        {
          titulo: 'Checklist de segurança do projeto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Verificação'],
              linhas: [
                ['senhas padrão trocadas', 'todos os equipamentos'],
                ['firmware atualizado', 'switches, APs, firewall'],
                ['administração só pela VLAN de gerência', 'sem acesso do Wi-Fi ou das estações'],
                ['regra final "negar tudo"', 'no firewall'],
                ['visitantes isolados', 'sem rota para a rede interna'],
                ['backup das configurações', 'com cópia fora do equipamento'],
                ['registro (logs) centralizado', 'firewall, switches e servidores'],
                ['plano de recuperação', 'como restaurar se um equipamento queimar'],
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
                'Mesmo que você nunca projete uma rede do zero, vai **ler** e **ampliar** projetos existentes: adicionar um setor, criar uma VLAN, abrir uma regra de firewall, substituir um switch. Quem entende o raciocínio por trás do desenho faz mudanças pequenas sem quebrar o conjunto, e sabe perguntar "isso cabe na sub-rede?", "qual VLAN?", "quem aprovou essa regra?". A documentação atualizada é o que separa uma rede organizada de um emaranhado.',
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
                '**Rede "plana"**, com tudo na mesma sub-rede: um malware em um computador alcança servidores e impressoras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Planejar só para o hoje**: sem sobra de portas, endereços e banda, a reforma vem em meses.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ponto único de falha** (um só firewall, um só link, sem nobreak) em um negócio que não pode parar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não documentar:** quando a pessoa que montou sai, ninguém sabe o que cada cabo faz.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comprar o equipamento antes dos requisitos**: gasta-se com recurso que não se usa e falta o que importa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudanças sem janela e sem plano de retorno**: altere configurações de rede em horário de baixo uso, com cópia da configuração anterior e forma de desfazer.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um escritório de 40 pessoas crescia para 70. A rede original era uma única /24 com Wi-Fi e servidores misturados. A reforma criou VLANs separadas (estações, servidores, impressoras, visitantes), colocou o Wi-Fi de visitantes em um SSID isolado, dobrou o link de internet com um segundo provedor e documentou tudo em um diagrama e uma planilha de IPs. A obra foi feita em um fim de semana, com os switches antigos mantidos como reserva, e na segunda-feira ninguém percebeu, a não ser pela lentidão que sumiu.',
            },
          ],
        },
        {
          titulo: 'Por dentro: redundância e pontos únicos de falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A pergunta de ouro é: "**o que acontece se isto queimar agora?**". Para cada componente crítico, decide-se entre **tolerar** a parada (com um reserva em prateleira), **substituir rápido** (contrato com prazo) ou **duplicar** (alta disponibilidade, com dois equipamentos trabalhando juntos). Links duplos exigem roteamento ou balanceamento que escolha o caminho disponível; agregação de links (LACP) entre switches soma banda e sobrevive à queda de um cabo; e o nobreak garante que uma queda de energia não derrube a rede antes de o gerador assumir. A redundância custa, por isso é aplicada **onde a parada custa mais**.',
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
                ['Requisitos', 'antes dos equipamentos'],
                ['Topologia', 'acesso, core, borda'],
                ['VLANs', 'segmentação por função'],
                ['Endereçamento', 'com folga de 30 a 50%'],
                ['Segurança', 'negar por padrão, isolar visitantes'],
                ['Documentação', 'diagrama, IPs e configurações'],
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
                  'Por onde começa um projeto de rede?',
                  'pelos requisitos: pessoas, serviços e o que não pode parar',
                ],
                [
                  'Para que servem as VLANs?',
                  'segmentar a rede por função e controlar o tráfego entre elas',
                ],
                ['Por que prever folga de endereços?', 'evitar refazer o plano com o crescimento'],
                ['O que é um ponto único de falha?', 'um componente cuja queda derruba o serviço'],
                ['Por que documentar?', 'para manter e ampliar a rede sem depender de memória'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Redes de Computadores**.',
                'Pratique desenhando a rede de um escritório fictício, com VLANs, endereçamento e regras de firewall, e depois confira com `ipaddress` em Python.',
                'Próximos passos naturais: **Engenharia de Software** e **GitHub**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
