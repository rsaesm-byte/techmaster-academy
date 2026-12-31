import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m01.a01',
  resumo:
    'Modelo em camadas e encapsulamento: OSI e TCP/IP, função de cada camada, PDUs (dados, segmento, pacote, quadro, bits), cabeçalhos, MAC x IP, ARP, DNS e o caminho de uma requisição web.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir para entender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rede é complexa demais para ser vista de uma vez. Por isso se usa um **modelo em camadas**: cada camada resolve **um problema** e conversa apenas com a de cima e a de baixo. O navegador não precisa saber se o sinal viaja por cabo ou Wi-Fi; a placa de rede não precisa saber o que é uma página web. Os dois modelos mais citados são o **OSI** (7 camadas, didático) e o **TCP/IP** (4 ou 5 camadas, o que a internet realmente usa).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **enviar uma carta**: você escreve (aplicação), coloca em um envelope com endereço (rede), os Correios separam por região (enlace) e o carteiro leva (físico). Cada etapa só cuida da sua parte, e o destinatário desfaz o caminho inverso.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['OSI', 'Nome', 'Função', 'TCP/IP', 'Exemplos'],
              linhas: [
                ['7', 'Aplicação', 'serviços ao usuário', 'Aplicação', 'HTTP, DNS, SMTP'],
                ['6', 'Apresentação', 'formato, criptografia', 'Aplicação', 'TLS, codificação'],
                ['5', 'Sessão', 'abrir e manter diálogos', 'Aplicação', 'sessões'],
                ['4', 'Transporte', 'entrega entre programas', 'Transporte', 'TCP, UDP'],
                ['3', 'Rede', 'endereçar e rotear', 'Internet', 'IP, ICMP'],
                [
                  '2',
                  'Enlace',
                  'entrega no mesmo segmento',
                  'Acesso à rede',
                  'Ethernet, Wi-Fi, MAC',
                ],
                ['1', 'Física', 'sinais (bits)', 'Acesso à rede', 'cabos, ondas, fibra'],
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
          titulo: 'Encapsulamento: envelopes dentro de envelopes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao enviar dados, **cada camada acrescenta o seu cabeçalho** (e às vezes um rodapé) antes de passar para baixo. No destino, cada camada **remove** o seu cabeçalho e entrega o conteúdo para cima. O nome do bloco muda conforme a camada, e se chama **PDU** (*Protocol Data Unit*).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'PDU', 'Cabeçalho acrescenta', 'Exemplo'],
              linhas: [
                ['Aplicação', 'dados', 'o conteúdo do protocolo', 'requisição HTTP'],
                [
                  'Transporte',
                  'segmento (TCP) ou datagrama (UDP)',
                  'portas de origem e destino, controle',
                  'porta 443',
                ],
                ['Rede', 'pacote', 'IP de origem e destino', '192.168.1.10 → 142.250.x.x'],
                [
                  'Enlace',
                  'quadro (frame)',
                  'MAC de origem e destino, verificação de erro',
                  'placa → switch',
                ],
                ['Física', 'bits', '-', 'sinais elétricos, luz, rádio'],
              ],
              legenda: 'Memorize: **dados → segmento → pacote → quadro → bits**.',
            },
          ],
        },
        {
          titulo: 'Dois endereços, dois papéis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Endereço MAC', 'Endereço IP'],
              linhas: [
                ['camada', '2 (enlace)', '3 (rede)'],
                ['formato', '`A4:5E:60:C1:22:9F`', '`192.168.1.10`'],
                [
                  'definido por',
                  'fabricante da placa (fixo, em geral)',
                  'configuração da rede (muda conforme a rede)',
                ],
                ['alcance', 'só na rede local', 'da internet inteira'],
                ['analogia', 'CPF da pessoa', 'endereço da casa'],
              ],
              legenda:
                'O **MAC** leva o quadro ao próximo salto; o **IP** leva o pacote ao destino final, atravessando redes.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O **ARP** descobre o MAC a partir de um IP na rede local: "quem tem o 192.168.1.1? Responda com seu MAC". O **DNS** descobre o IP a partir de um nome: "qual o IP de `www.exemplo.com`?".',
            },
          ],
        },
        {
          titulo: 'Quem faz o quê nos equipamentos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Equipamento', 'Camada', 'Decide com base em'],
              linhas: [
                ['Hub (obsoleto)', '1', 'repete o sinal para todos'],
                ['Switch', '2', 'endereço MAC'],
                ['Roteador', '3', 'endereço IP'],
                ['Firewall', '3 a 7', 'regras de IP, porta, aplicação'],
                ['Access point', '1 e 2', 'sinal Wi-Fi e MAC'],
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
          titulo: 'O caminho de uma página web',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Você digita o endereço',
                  texto: 'O navegador pergunta ao DNS qual o IP do nome.',
                },
                {
                  titulo: 'Descobre o próximo salto',
                  texto: 'Se o destino está fora da rede local, usa o MAC do gateway (via ARP).',
                },
                {
                  titulo: 'Abre a conexão TCP',
                  texto: 'Troca de três mensagens (SYN, SYN-ACK, ACK) com a porta 443 do servidor.',
                },
                {
                  titulo: 'Negocia a segurança',
                  texto: 'TLS: verifica o certificado e combina chaves.',
                },
                {
                  titulo: 'Envia a requisição e recebe a resposta',
                  texto:
                    'HTTP dentro de TLS, dentro de TCP, dentro de IP, dentro de Ethernet ou Wi-Fi.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Vendo as camadas no seu computador',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ip addr          # Linux: IPs e MACs das interfaces (no Windows: ipconfig /all)\nip neigh         # tabela ARP (no Windows: arp -a)\nnslookup exemplo.com     # consulta DNS\ncurl -v https://exemplo.com   # mostra DNS, TCP, TLS e HTTP em ação',
              legenda:
                'Cada comando enxerga uma camada diferente. O Wireshark mostra todas, pacote a pacote.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'No Wireshark, clique em um pacote e abra os "envelopes": Frame (bits), Ethernet II (MAC), Internet Protocol (IP), Transmission Control Protocol (portas) e, por fim, HTTP. É o encapsulamento visível.',
            },
          ],
        },
        {
          titulo: 'Usando o modelo para diagnosticar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Camada provável', 'Primeira verificação'],
              linhas: [
                ['cabo desconectado, sem luz na porta', '1', 'cabo, porta, placa'],
                ['conectado mas sem IP', '2 / 3', 'Wi-Fi, DHCP, VLAN'],
                ['tem IP, não alcança outras redes', '3', 'gateway, roteamento'],
                ['ping por IP funciona, por nome não', '7 (DNS)', 'servidor DNS configurado'],
                [
                  'site específico não abre, os outros sim',
                  '4 a 7',
                  'porta, firewall, serviço no servidor',
                ],
              ],
              legenda: 'Comece de baixo para cima: se a camada 1 falha, nada acima funciona.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo em camadas é a linguagem comum do suporte e da infraestrutura. Ao abrir um chamado de rede, descrever "em que camada" o problema parece estar ("tem link, tem IP, mas não resolve nomes") economiza muito tempo ao próximo atendente. Também ajuda a entender equipamentos: por que um switch comum não troca informações entre redes diferentes, e por que um firewall pode barrar um serviço mesmo com a rede funcionando.',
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
                '**Decorar OSI sem entender:** o que vale é saber o que cada camada resolve e usar isso para diagnosticar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir MAC com IP:** o MAC só vale na rede local; o IP atravessa redes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Diagnosticar de cima para baixo** sem confirmar o básico (cabo, link, IP).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que "internet" e "rede local" são a mesma coisa**: pode haver rede local perfeita e saída para a internet quebrada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**MAC não é segurança:** pode ser alterado por software. Filtrar por MAC é uma barreira fraca.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O usuário relata "a internet caiu". Você aplica as camadas: a luz da porta acende (1), o computador recebeu IP 169.254.x.x (2/3: endereço automático, o que indica que o DHCP não respondeu). Em vez de reiniciar tudo, você direciona a investigação ao servidor DHCP ou ao VLAN daquela porta. Um chamado bem escrito diria exatamente isso, e o time de rede já sabe onde olhar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o TCP/IP venceu o OSI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O OSI foi desenhado por comitês como um padrão ideal; o TCP/IP nasceu de uso prático e já funcionava quando o OSI ficou pronto. Hoje o OSI sobrevive como **vocabulário**: ninguém "implementa" as 7 camadas, mas todos falam em "problema de camada 2" ou "firewall de camada 7". Sessão e apresentação, na prática, são feitas pela própria aplicação ou por bibliotecas como o TLS, o que explica por que o TCP/IP as funde na camada de aplicação.',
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
                ['Camadas', 'cada uma resolve um problema'],
                ['Encapsulamento', 'cada camada põe seu cabeçalho'],
                ['PDUs', 'dados, segmento, pacote, quadro, bits'],
                ['MAC', 'rede local, camada 2'],
                ['IP', 'entre redes, camada 3'],
                ['Diagnóstico', 'de baixo para cima'],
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
                  'Por que usar camadas?',
                  'dividir a complexidade; cada camada cuida de um problema',
                ],
                ['Qual a ordem das PDUs?', 'dados, segmento, pacote, quadro, bits'],
                ['O que o switch usa para decidir?', 'o endereço MAC'],
                ['Para que serve o ARP?', 'achar o MAC de um IP na rede local'],
                ['Por onde começar o diagnóstico?', 'pela camada física, de baixo para cima'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Sub-redes**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
