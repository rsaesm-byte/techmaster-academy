import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m04.a02',
  resumo:
    'Ferramentas de diagnóstico: Test-NetConnection, Resolve-DnsName, netstat, Get-NetTCPConnection, Get-NetIPConfiguration, arp, pathping, traceroute, Wireshark, tcpdump, filtros de captura e exibição, SYN sem resposta, RST, retransmissões, handshake TLS, boas práticas legais e de privacidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Confirmar hipóteses com evidências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Depois de formular uma **hipótese** por camadas, as **ferramentas** permitem **confirmá-la ou descartá-la** com dados: a **porta abre?** o **nome resolve?** quem está **conectado** a quê? **onde** o pacote se perde? E, em último caso, **o que realmente trafega** (captura de pacotes). Ferramentas de **leitura** são **seguras**; a **captura de pacotes**, por outro lado, pode expor **dados sensíveis** e exige **autorização** e **cuidado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como ser **detetive**: primeiro **perguntas simples** (quem viu? onde?), depois **câmeras de segurança** (captura). A gravação **resolve o caso**, mas **invade privacidade**: só se usa **com autorização**, **no local certo** e **guardando com segurança**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Pergunta que responde'],
              linhas: [
                ['`Test-NetConnection host -Port N`', 'a **porta TCP** abre a partir daqui?'],
                [
                  '`Resolve-DnsName nome`',
                  'o **DNS** resolve? para qual IP? qual servidor respondeu?',
                ],
                [
                  '`netstat -ano` / `Get-NetTCPConnection`',
                  '**quais conexões** existem e de qual processo (PID)?',
                ],
                ['`Get-NetIPConfiguration`', 'resumo de **IP, gateway e DNS** por interface'],
                ['`arp -a`', 'qual **MAC** corresponde a cada IP na sub-rede?'],
                ['`pathping`/`tracert`/`traceroute`', '**onde** o caminho falha ou fica lento?'],
                ['Wireshark / tcpdump', '**o que** trafega, pacote a pacote?'],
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
          titulo: 'Ferramentas de linha de comando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Exemplos de LEITURA (destinos e nomes FICTÍCIOS)\nTest-NetConnection erp.empresa.local -Port 443             # TCP: a porta abre?\nResolve-DnsName erp.empresa.local -Server 10.20.40.10      # DNS: consultando um servidor específico\nGet-NetTCPConnection -State Established |                  # conexões ativas e processos\n    Select-Object LocalAddress, LocalPort, RemoteAddress, RemotePort, OwningProcess |\n    Sort-Object RemoteAddress | Select-Object -First 15\nGet-Process -Id 1234                                       # que processo é o PID 1234?\narp -a                                                     # IPs x MACs na sub-rede\npathping -n 10.30.5.20                                     # perda e latência por salto (demora alguns minutos)',
              legenda:
                'Use **primeiro** estas ferramentas de leitura: são **rápidas, seguras e suficientes** na maioria dos casos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Resultado', 'Interpretação', 'Próximo passo'],
              linhas: [
                [
                  '`TcpTestSucceeded: True`',
                  'TCP conecta até a porta',
                  'problema provável na camada 6-7 (TLS, aplicação)',
                ],
                [
                  '`False` com ping ok',
                  'porta bloqueada ou serviço parado',
                  'firewall/serviço no destino',
                ],
                ['Falha de resolução', 'DNS', 'servidor DNS, registro, cliente'],
                [
                  'Muitos `TIME_WAIT`/`SYN_SENT`',
                  'tentativas sem sucesso',
                  'destino/rede bloqueando',
                ],
                [
                  'Perda em um salto e nos seguintes',
                  'problema real naquele ponto',
                  'acionar dono do segmento',
                ],
                [
                  'Perda só em um salto, sem efeito adiante',
                  'provável limitação de ICMP do roteador',
                  'não é falha',
                ],
                [
                  'Dois IPs com o mesmo MAC em `arp -a`',
                  'possível conflito/spoofing',
                  'investigar com a rede/segurança',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Captura de pacotes: o que procurar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Wireshark** (gráfico) e o **tcpdump** (linha de comando) **capturam** o tráfego de uma interface. Use **filtros** para **limitar o volume**: no Wireshark, filtros de exibição como `ip.addr == 10.0.0.5`, `tcp.port == 443`, `dns`, `dhcp`, `tls.handshake`. O que buscar: **SYN sem resposta** (destino/rede bloqueando), **RST** (porta fechada ou recusa), **retransmissões/perda** (rede ruim), **respostas DNS erradas**, **DHCP Discover sem Offer**, **alertas TLS** (certificado/versão).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['O que se vê na captura', 'Significado provável'],
              linhas: [
                ['SYN enviado, sem SYN-ACK', 'pacote não chega ou firewall descartando'],
                ['SYN → RST', 'porta fechada ou recusa explícita'],
                ['Muitas retransmissões TCP', 'perda de pacotes / congestionamento'],
                ['DNS Query sem resposta', 'servidor DNS inacessível ou bloqueado'],
                ['DHCP Discover repetido sem Offer', 'sem DHCP na VLAN (relay/servidor)'],
                [
                  'TLS Alert (ex.: certificado desconhecido)',
                  'problema de certificado/cadeia/versão',
                ],
                ['HTTP 4xx/5xx', 'erro de aplicação (cliente/servidor)'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Captura com tcpdump (Linux) — SÓ COM AUTORIZAÇÃO, EM HOST E PERÍODO DEFINIDOS (exemplo FICTÍCIO)\n# Capturar apenas o tráfego entre este host e o servidor, na porta 443, 200 pacotes, gravando em arquivo:\n#   sudo tcpdump -i eth0 -n host 10.20.40.30 and port 443 -c 200 -w /tmp/captura-chamado-48211.pcap\n#\n# Boas práticas: filtro estreito, poucos pacotes, tempo curto, arquivo protegido e apagado depois de analisado.',
              legenda:
                'A captura deve ser **mínima e autorizada**. Nunca capture "tudo" nem guarde arquivos sem necessidade.',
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
          titulo: 'Roteiro: confirmar um bloqueio de porta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva a hipótese',
                  texto: 'Ex.: "a porta 443 do servidor está bloqueada da VLAN 10".',
                },
                {
                  titulo: 'Teste a porta a partir do cliente afetado',
                  texto: '`Test-NetConnection` ao destino/porta.',
                },
                {
                  titulo: 'Teste de uma origem que funciona',
                  texto: 'Compare com outra VLAN/usuário.',
                },
                {
                  titulo: 'Veja o comportamento',
                  texto: 'Recusa imediata (RST) ou tempo esgotado (drop)?',
                },
                {
                  titulo: 'Consulte os logs do firewall',
                  texto: 'Procure a origem/destino/porta e a regra aplicada.',
                },
                {
                  titulo: 'Se preciso, capture com autorização',
                  texto: 'Filtro estreito e curta duração; veja o SYN sem resposta.',
                },
                {
                  titulo: 'Conclua e escale',
                  texto: 'Regra/rota/serviço responsável, com as evidências.',
                },
                { titulo: 'Apague capturas desnecessárias', texto: 'Privacidade e LGPD.' },
              ],
            },
          ],
        },
        {
          titulo: 'Analisando um conjunto de conexões (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Contar conexões por estado a partir de uma saída simplificada (dados FICTÍCIOS)\nfrom collections import Counter\n\nconexoes = [\n    ("10.20.10.57:50122", "10.20.40.30:443", "SYN_SENT"),\n    ("10.20.10.57:50123", "10.20.40.30:443", "SYN_SENT"),\n    ("10.20.10.57:50124", "10.20.40.30:443", "SYN_SENT"),\n    ("10.20.10.57:50200", "10.20.40.10:53",  "ESTABLISHED"),\n    ("10.20.10.57:50201", "142.250.0.1:443", "ESTABLISHED"),\n]\nestados = Counter(c[2] for c in conexoes)\nprint(estados)\nif estados["SYN_SENT"] >= 3:\n    print("Vários SYN_SENT para o mesmo destino: o servidor não responde ou há bloqueio no caminho")',
              legenda:
                'Vários **SYN_SENT** sem **ESTABLISHED** para o mesmo destino é a assinatura clássica de **bloqueio/indisponibilidade**. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas e ética',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Começar por ferramentas de leitura', 'rápidas e seguras'],
                ['Capturar só com autorização', 'legalidade e privacidade'],
                ['Filtros estreitos e curta duração', 'menos dados sensíveis'],
                ['Nunca capturar senhas/credenciais de outros', 'ética e LGPD'],
                ['Proteger e apagar capturas', 'reduz risco'],
                ['Documentar o que foi capturado e por quê', 'rastreabilidade'],
                ['Usar ambiente de laboratório para aprender', 'sem riscos'],
                ['Compartilhar evidências mínimas ao escalar', 'o necessário, não tudo'],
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
                'Essas ferramentas transformam "**acho que é o firewall**" em "**o SYN sai, mas não volta**". Também **protegem você**: evidências objetivas evitam discussões entre equipes. **Capturar de forma ética** é parte do **profissionalismo**.',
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
              texto: '**Capturar sem autorização** (pode violar políticas e leis).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Capturar tudo por horas** e guardar sem proteção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Interpretar `*` do traceroute como falha** automaticamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tirar conclusões de um único teste.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Executar comandos copiados sem entender** (alguns alteram a rede).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar ferramentas de varredura** em rede de produção sem permissão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar capturas completas a terceiros** sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Capturas contêm dados pessoais e credenciais.** Trate-as como **informações sensíveis**: acesso restrito, retenção mínima e descarte seguro. Varreduras de portas e testes de carga podem ser **interpretados como ataque** e gerar incidentes: peça autorização.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma aplicação perdia conexão **de tempos em tempos**. O `Get-NetTCPConnection` mostrou **várias conexões em `SYN_SENT`** para o servidor. Uma **captura curta e autorizada** mostrou o **SYN saindo sem resposta**, o que levou à **regra de firewall** com **limite de sessões por origem**. Ajustado o limite, o problema **acabou**. **Evidência** ganhou do "achismo" e **evitou trocar cabos e servidores**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: sockets, filtros BPF e interfaces',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada **conexão TCP** é identificada por uma **quíntupla**: protocolo, IP/porta de origem e IP/porta de destino; o `netstat`/`Get-NetTCPConnection` listam esses **sockets** com seu **estado** (`LISTEN`, `SYN_SENT`, `ESTABLISHED`, `TIME_WAIT`, `CLOSE_WAIT`) e o **PID** do processo, ligando **rede e aplicação**. `CLOSE_WAIT` em excesso sugere **aplicação que não fecha conexões**; `TIME_WAIT` é normal após fechamentos. **Captura** usa **modo promíscuo** (ou espelhamento de porta, **SPAN/mirror**, no switch) para ver tráfego que não é do próprio host; **TAPs** de rede capturam **sem afetar** o caminho. O **tcpdump** usa **filtros BPF** (`host`, `port`, `net`, `and`, `or`) aplicados **no kernel**, reduzindo o volume. O **Wireshark** oferece **filtros de exibição** mais ricos, **decodificação** de centenas de protocolos e **análises** (gráficos de E/S, retransmissões, tempos de resposta). **HTTPS** aparece **criptografado**: só se vê o **handshake** e metadados (SNI, versões), a menos que se use **chaves de sessão** autorizadas (`SSLKEYLOGFILE`) em laboratório. **MTU/MSS** e **fragmentação** também são visíveis. O **`pathping`** combina traceroute e estatísticas por salto; o **`mtr`** faz algo similar no Linux. **NetFlow/sFlow** fornece **visão agregada** sem captura completa. Consulte as políticas da organização, a LGPD e a documentação de cada ferramenta.',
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
                  'Ferramentas de leitura',
                  'Test-NetConnection, Resolve-DnsName, netstat, pathping',
                ],
                ['Captura', 'Wireshark/tcpdump com autorização, filtros e curta duração'],
                ['Sinais', 'SYN sem resposta = bloqueio; RST = recusa; retransmissões = perda'],
                ['Estados', 'SYN_SENT repetido = sem resposta do destino'],
                ['Ética', 'dados sensíveis; proteger e apagar'],
                ['Evidências', 'objetivas ao escalar'],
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
                  'O que indica um SYN sem resposta numa captura?',
                  'que o destino não responde ou há bloqueio no caminho',
                ],
                [
                  'O que significa um RST em resposta a um SYN?',
                  'que a porta está fechada ou a conexão foi recusada',
                ],
                [
                  'Por que começar por ferramentas de leitura?',
                  'porque são rápidas, seguras e costumam bastar',
                ],
                [
                  'Por que tratar capturas como dados sensíveis?',
                  'porque podem conter dados pessoais e credenciais',
                ],
                [
                  'Para que serve um filtro na captura?',
                  'limitar o volume e coletar só o necessário',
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
                'Próxima aula: **Monitoramento e alertas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
