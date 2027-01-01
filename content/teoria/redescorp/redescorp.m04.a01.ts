import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m04.a01',
  resumo:
    'Modelo OSI como roteiro de diagnóstico: sete camadas, física enlace rede transporte sessão apresentação aplicação, ARP, ping, traceroute, portas TCP UDP, TLS e certificados, DNS HTTP, estratégias de baixo para cima, de cima para baixo e dividir para conquistar, ferramentas por camada, modelo TCP/IP.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um mapa para não se perder',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **modelo OSI** divide a comunicação em **sete camadas**. No dia a dia, ele vale menos como teoria e mais como **roteiro de diagnóstico**: cada camada tem **perguntas próprias** e **ferramentas próprias**. Saber em **qual camada** o problema está **reduz a busca** e evita "testar tudo". Em vez de dizer "a rede está ruim", você passa a dizer "**o link está ok (camada 1-2)**, **o IP e o gateway respondem (3)**, **mas a porta 443 não conecta (4)**".',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **investigar por que uma carta não chegou**: a rua existe? (física) o carteiro entregou no prédio? (enlace) o endereço está certo e o caminho existe? (rede) a porta do apartamento estava aberta? (transporte) o morador entendeu o idioma? (apresentação) e o assunto da carta fazia sentido? (aplicação). **Cada pergunta elimina uma etapa**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'O que testar', 'Ferramentas/indícios'],
              linhas: [
                [
                  '1. Física',
                  'cabo, link, Wi-Fi, energia',
                  'LED, estado da porta, testador de cabo',
                ],
                ['2. Enlace', 'MAC, VLAN, switch, ARP', 'tabela MAC, `arp -a`, VLAN da porta'],
                ['3. Rede', 'IP, máscara, gateway, rotas, ping', '`ipconfig`, `ping`, `tracert`'],
                [
                  '4. Transporte',
                  'TCP/UDP, portas, firewall',
                  '`Test-NetConnection -Port`, `netstat`',
                ],
                ['5. Sessão', 'conexões e sessões persistentes', 'sessões RDP/Citrix, timeouts'],
                [
                  '6. Apresentação',
                  'criptografia, certificados, formatos',
                  'TLS, cadeia de certificados',
                ],
                [
                  '7. Aplicação',
                  'DNS, HTTP, e-mail, o sistema em si',
                  '`nslookup`, `curl`, logs da aplicação',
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
          titulo: 'Três estratégias de diagnóstico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando usar', 'Exemplo'],
              linhas: [
                [
                  '**De baixo para cima**',
                  'suspeita de problema físico/de rede',
                  '"sem rede": link → IP → gateway → DNS → aplicação',
                ],
                [
                  '**De cima para baixo**',
                  'o aplicativo é o suspeito e outros serviços funcionam',
                  '"só o ERP falha": aplicação → porta → rota → física',
                ],
                [
                  '**Dividir para conquistar**',
                  'muitas hipóteses',
                  'testar o "meio" (ex.: o gateway) e descartar metade',
                ],
              ],
              legenda:
                'Escolha pela **evidência disponível**: se **vários serviços** falham, comece **embaixo**; se **só um** falha, comece **em cima**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Sequência de testes "de baixo para cima" no Windows (LEITURA). Destinos FICTÍCIOS.\nGet-NetAdapter | Select-Object Name, Status, LinkSpeed                  # 1-2: link e velocidade\nGet-NetIPConfiguration                                                   # 3: IP, máscara, gateway e DNS\nTest-Connection 10.20.10.1 -Count 2                                      # 3: gateway responde?\nTest-Connection 8.8.8.8 -Count 2                                         # 3: internet por IP?\nResolve-DnsName sistema.empresa.local                                    # 7: DNS resolve?\nTest-NetConnection sistema.empresa.local -Port 443                       # 4: porta abre?\n# Se a porta abre, mas a página falha: camada 6/7 (certificado, HTTP, aplicação).',
              legenda:
                'Cada comando **elimina uma camada** de hipóteses. Adapte os destinos ao seu ambiente.',
            },
          ],
        },
        {
          titulo: 'Sintomas → camada provável',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Camada provável', 'Primeiro teste'],
              linhas: [
                ['Sem link / LED apagado', '1', 'cordão, tomada, porta'],
                ['IP 169.254 / VLAN errada', '2-3', 'VLAN da porta, DHCP'],
                [
                  'Pinga o gateway, não pinga a internet',
                  '3',
                  'rota padrão, NAT, firewall, link da operadora',
                ],
                ['Pinga por IP, não por nome', '7 (DNS)', '`nslookup`, servidor DNS do cliente'],
                ['Conexão recusada/sem resposta na porta', '4', 'serviço parado x firewall'],
                ['Erro de certificado', '6', 'cadeia, data, nome, CA'],
                ['"Login falha" em aplicação', '7', 'credenciais, SSO/MFA, logs da aplicação'],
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
          titulo: 'Roteiro: "não consigo acessar o sistema X"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina sintoma e escopo', texto: 'Só X? Tudo? Um usuário ou vários?' },
                { titulo: 'Camadas 1-2', texto: 'Link ativo? VLAN/porta corretas?' },
                {
                  titulo: 'Camada 3',
                  texto: 'IP, máscara, gateway; ping ao gateway e a um destino por IP.',
                },
                {
                  titulo: 'DNS (camada 7, mas fundamental)',
                  texto: 'O nome resolve para o IP esperado?',
                },
                { titulo: 'Camada 4', texto: 'A porta do serviço abre a partir do cliente?' },
                { titulo: 'Camada 6', texto: 'Certificado válido, data, cadeia e nome?' },
                { titulo: 'Camada 7', texto: 'Aplicação, credenciais, SSO, logs, versão.' },
                {
                  titulo: 'Documente e escale',
                  texto: 'Até onde passou e onde falhou: isso é ouro para o próximo nível.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório de camadas (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Relatório FICTÍCIO do chamado "não acesso o portal":\n  L1/L2  OK   link 1 Gbps, VLAN 10, sem erros\n  L3     OK   IP 10.20.10.57/24, gateway 10.20.10.1 responde (1 ms); 8.8.8.8 responde (14 ms)\n  DNS    OK   portal.empresa.local -> 10.20.40.30\n  L4     FALHA  Test-NetConnection 10.20.40.30 -Port 443 -> TcpTestSucceeded = False (sem resposta)\n  Comparação: outro usuário na VLAN 10 também falha; um usuário na VLAN 40 conecta.\n  Hipótese: bloqueio de firewall entre VLAN 10 e VLAN 40 (443), ou serviço não escuta para essa origem.\n  Ação: escalado à rede/segurança com os testes acima.',
              legenda:
                'Este formato **transforma um chamado vago em um diagnóstico acionável** em poucas linhas. Dados fictícios.',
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
                ['Anotar cada teste e resultado', 'evita repetir e ajuda a escalar'],
                ['Comparar com algo que funciona', 'localiza a diferença'],
                ['Mudar uma variável por vez', 'sabe-se o que resolveu'],
                ['Usar ferramentas de leitura primeiro', 'reduz o risco'],
                ['Conhecer o caminho normal', 'linha de base e mapa de rede'],
                ['Manter runbooks por tipo de falha', 'consistência'],
                ['Perguntar "o que mudou?"', 'a causa mais frequente'],
                ['Escalar com evidências por camada', 'respeita o tempo de todos'],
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
                'Quem diagnostica **por camadas** é **metódico e previsível**: chegam a um resultado **mesmo em problemas novos**, e escalam **com precisão**. É uma das habilidades que **mais distinguem** um analista **júnior** de um **pleno**.',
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
                '**Pular direto para a aplicação** quando o problema é de rede (e vice-versa).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar só no ping**: ICMP pode estar bloqueado e a porta do serviço também.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Concluir "é o firewall" sem evidência.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Reiniciar tudo** sem entender.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar só de um lugar**: o problema pode depender da origem.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar o DNS.**' },
            { tipo: 'destaque', variante: 'erro', texto: '**Não registrar** o que foi feito.' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Use o OSI como roteiro, não como dogma.** Na prática, as camadas se misturam (TLS, VPN, NAT). O objetivo é **organizar a investigação**, e não classificar perfeitamente cada evento.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"**O sistema está fora**", dizia o chamado. O analista seguiu o roteiro: link ok, IP ok, gateway ok, DNS ok, **porta 443 respondia**, mas o navegador mostrava **erro de certificado**. A causa: o **certificado expirara** (camada 6). Sem o roteiro, a equipe **reiniciaria servidores** e **culparia a rede** por horas. Em **10 minutos**, a renovação estava encaminhada.',
            },
          ],
        },
        {
          titulo: 'Por dentro: OSI versus TCP/IP e encapsulamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **modelo TCP/IP** (na prática) tem **quatro camadas**: **enlace**, **internet (IP)**, **transporte (TCP/UDP)** e **aplicação**; o OSI as detalha em **sete**. Os dados **descem** pelas camadas no emissor, recebendo **cabeçalhos** (**encapsulamento**): a aplicação gera o dado; o **transporte** adiciona **portas** (segmento TCP); a **rede** adiciona **IPs** (pacote); o **enlace** adiciona **MACs** (quadro); a **física** transmite **bits**. No receptor, o processo **inverte** (**desencapsulamento**). **ARP** liga **IP ao MAC** dentro da sub-rede; **roteadores** trocam MACs a cada salto, mas **mantêm os IPs**. **TCP** garante **entrega ordenada** com **handshake de três vias** (SYN, SYN-ACK, ACK), **retransmissões** e **controle de fluxo**; **UDP** é **sem conexão** (DNS, voz, vídeo). **TLS** acrescenta **criptografia e autenticação** entre o cliente e o servidor, com **handshake** que valida o **certificado**. **Protocolos de aplicação** (HTTP/HTTPS, SMTP, SMB, RDP) são as "línguas" faladas pelos programas. Ferramentas de **captura** (aula seguinte) permitem ver esses cabeçalhos. Conhecer esse fluxo ajuda a **interpretar sintomas**: **SYN sem resposta** (bloqueio), **RST** (recusa), **retransmissões** (perda) e **alertas TLS** (certificado ou versão).',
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
                [
                  'Camadas',
                  '1 física, 2 enlace, 3 rede, 4 transporte, 5 sessão, 6 apresentação, 7 aplicação',
                ],
                ['Estratégias', 'baixo→cima, cima→baixo, dividir para conquistar'],
                [
                  'Ferramentas',
                  'ping/tracert (3), Test-NetConnection (4), certificados (6), nslookup/curl (7)',
                ],
                ['Escolha', 'vários serviços falham: comece embaixo; só um: comece em cima'],
                ['Comparar', 'com algo que funciona'],
                ['Registrar', 'cada teste e resultado'],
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
                  'Em qual camada se testa a abertura de uma porta TCP?',
                  'na camada de transporte (4)',
                ],
                [
                  'Quando usar o diagnóstico de baixo para cima?',
                  'quando há suspeita de problema físico ou de rede, ou vários serviços falham',
                ],
                [
                  'Por que o ping pode enganar?',
                  'porque o ICMP pode estar bloqueado ou a porta do serviço pode estar fechada',
                ],
                [
                  'Em que camada se investiga um erro de certificado?',
                  'na camada de apresentação (6), ligada ao TLS',
                ],
                [
                  'Por que registrar cada teste?',
                  'para evitar repetições e escalar com evidências',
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
                'Próxima aula: **Ferramentas: Test-NetConnection, netstat e captura de pacotes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
