import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc17 = montar({
  id: 'redescorp.m04.a02',
  titulo: 'Ferramentas: Test-NetConnection, netstat e captura de pacotes',
  objetivo:
    'Usar ferramentas avançadas para confirmar hipóteses: portas, conexões e análise de pacotes.',
  pre: ['redescorp.m04.a01'],
  min: 30,
  diag: mc(
    'Qual ferramenta mostra os pacotes que realmente trafegam na rede?',
    'Wireshark ou tcpdump',
    [
      ['O Bloco de Notas do Windows', 'Não captura rede.'],
      ['O Painel de Controle do Windows', 'Não captura rede.'],
    ],
    'Capturas mostram a conversa real.',
    0,
  ),
  simples: {
    titulo: 'Ver o que realmente acontece',
    texto:
      '**PowerShell e CLI:**\n- `Test-NetConnection host -Port N`: TCP.\n- `Resolve-DnsName nome`: DNS com detalhes.\n- `netstat -ano`: conexões e PID.\n- `Get-NetTCPConnection`: conexões TCP.\n- `Get-NetIPConfiguration`: resumo de interfaces.\n- `arp -a`: tabela ARP.\n- `pathping`: perda por salto.\n\n**Captura de pacotes:**\n- **Wireshark** (gráfico) e **tcpdump** (linha de comando).\n- Filtros úteis: `ip.addr == 10.0.0.5`, `tcp.port == 443`, `dns`, `dhcp`.\n- Procure: SYN sem resposta (bloqueio), RST (recusa), retransmissões (perda), erros de TLS.\n\n**Cuidados:** capturas podem conter **dados sensíveis**. Peça autorização, capture o mínimo necessário e proteja o arquivo.\n\n**Monitoramento:** **SNMP**, **syslog**, **NetFlow**, **Zabbix/PRTG** mostram tendências e alertas, não só o momento da falha.\n\n**Interpretação:** associe o que viu na captura à camada correspondente e documente.',
    essencial:
      'Ferramentas confirmam ou refutam hipóteses; captura mostra a conversa; cuide dos dados sensíveis.',
    guiado:
      'Sem resposta:\n1. Test-NetConnection.\n2. netstat.\n3. Captura filtrada.\n4. Interprete.',
    tecnico:
      '**SYN sem SYN-ACK** indica bloqueio ou serviço parado. **RST** indica porta fechada ou recusa. **Retransmissões** indicam perda. **TTL** ajuda a estimar o número de saltos. **MTU** e **fragmentação** causam travamentos. **Syslog** centraliza logs; **NetFlow** mostra quem consome banda. Sempre **registre** o horário para correlacionar com logs.',
  },
  analogia: {
    titulo: 'Câmera de segurança',
    texto:
      'A captura é a gravação: em vez de supor o que ocorreu, você assiste ao que aconteceu e acha o momento exato da falha.',
    limites:
      'A câmera grava imagem; a captura grava a conversa de rede, inclusive dados sensíveis.',
  },
  demo: {
    titulo: 'Lendo uma captura',
    instrucoes: 'Interpreta o resultado de uma tentativa de conexão.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function leitura(r) {\n  if (r === "syn-sem-resposta") return "Bloqueio ou serviço parado";\n  if (r === "rst") return "Porta fechada";\n  if (r === "retransmissao") return "Perda de pacotes";\n  return "Normal";\n}\nconsole.log(leitura("rst"), leitura("syn-sem-resposta"), leitura("ok"));',
    },
  },
  tecnica: {
    titulo: 'Ferramentas',
    texto:
      '- Test-NetConnection e netstat.\n- Wireshark e tcpdump.\n- SNMP, syslog, NetFlow.\n- Zabbix e PRTG.',
  },
  diagrama: {
    titulo: 'Captura de pacotes',
    nos: [
      { forma: 'inicio', texto: 'Hipótese a confirmar' },
      { forma: 'passo', texto: 'Capturar com filtro específico' },
      { forma: 'decisao', texto: 'Há resposta do destino?' },
      { forma: 'fim', texto: 'Concluir a camada e documentar' },
    ],
    descricao: 'Filtre para focar.',
  },
  exemplo: {
    titulo: 'Handshake sem resposta',
    codigo: {
      linguagem: 'powershell',
      fonte:
        '10.20.30.45 -> 10.0.5.20  TCP 443 [SYN]\n10.20.30.45 -> 10.0.5.20  TCP 443 [SYN] (retransmissão)\n10.20.30.45 -> 10.0.5.20  TCP 443 [SYN] (retransmissão)',
    },
    comentarios: [
      { linha: 1, texto: 'Primeiro pedido de conexão.' },
      { linha: 2, texto: 'Sem resposta, repete.' },
      { linha: 3, texto: 'Nova repetição: provável bloqueio.' },
    ],
  },
  guiado: [
    prever(
      'SYN repetido sem SYN-ACK indica o quê?',
      'SYN sem resposta',
      ['bloqueio', 'firewall', 'serviço parado', 'bloqueio ou serviço parado'],
      'O destino não responde.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que ter cuidado com capturas de pacotes?',
      'Porque podem conter dados sensíveis e exigem autorização',
      [
        ['Porque deixam o computador mais rápido', 'Não é isso.'],
        ['Porque são ilegais em qualquer cenário', 'Podem ser feitas com autorização.'],
      ],
      'Privacidade e segurança.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual ferramenta de linha de comando captura pacotes no Linux?',
      'tcpdump ou Wireshark',
      ['tcpdump'],
      'tcpdump é a ferramenta de linha de comando.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que servem NetFlow e SNMP?',
      'Para monitorar tráfego e estado dos equipamentos ao longo do tempo',
      [
        ['Para instalar o Office remotamente', 'Não é função.'],
        ['Para criptografar e-mails', 'Não é função.'],
      ],
      'Monitoramento contínuo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva leitura(r): "syn-sem-resposta" devolve "Bloqueio", "rst" devolve "Porta fechada", "retransmissao" devolve "Perda"; outro valor devolve "Normal".',
    'function leitura(r) {\n  // seu código aqui\n}',
    'function leitura(r) {\n  if (r === "syn-sem-resposta") return "Bloqueio";\n  if (r === "rst") return "Porta fechada";\n  if (r === "retransmissao") return "Perda";\n  return "Normal";\n}',
    'leitura',
    [
      { argumentos: ['rst'], esperado: 'Porta fechada' },
      { argumentos: ['syn-sem-resposta'], esperado: 'Bloqueio' },
      { argumentos: ['retransmissao'], esperado: 'Perda' },
      { argumentos: ['ok'], esperado: 'Normal' },
    ],
    ['Use ifs encadeados.', 'Valor padrão no fim.'],
    'Interpretar sinais da captura acelera o diagnóstico.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao uso.',
      [
        ['Wireshark', 'Análise de pacotes com interface gráfica'],
        ['tcpdump', 'Captura por linha de comando'],
        ['NetFlow', 'Quem consome banda'],
        ['Syslog', 'Centralização de logs'],
      ],
      'Ferramentas.',
    ),
    completar(
      'Complete o comando que mostra conexões e PID.',
      'netstat -___',
      [{ aceitas: ['ano'], feedback: 'Mostra conexões e processos.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar captura de pacotes.',
    modelo:
      'Quando os testes simples não explicam a falha e é preciso ver a conversa real para confirmar bloqueio, recusa ou perda, sempre com autorização, filtros específicos e cuidado com dados sensíveis.',
    rubrica: ['Citou ver a conversa real', 'Citou autorização', 'Citou filtros e cuidado'],
  },
  resumo: [
    'Teste simples primeiro.',
    'Capture com filtro.',
    'SYN sem resposta: bloqueio.',
    'Proteja dados sensíveis.',
  ],
  cards: [
    ['Bloqueio?', 'SYN sem resposta.'],
    ['Recusa?', 'RST.'],
    ['Banda?', 'NetFlow.'],
    ['Logs?', 'Syslog.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: análise de tráfego.',
      'Segurança: privacidade.',
      'Operações: monitoramento.',
    ],
    profissional: 'A captura confirma o que as suspeitas indicam.',
  },
  extra: {
    contexto:
      'Os comandos certos mostram em segundos o que o usuário não consegue explicar. `Test-NetConnection`, `netstat`, `tracert`, `nslookup` e a captura de pacotes são o seu "estetoscópio" da rede.',
    fundamentos:
      '**Ferramentas e o que respondem**\n\n- **`ping destino`:** o destino responde? Quanto demora? (ICMP pode estar bloqueado.)\n- **`tracert destino`:** por quais roteadores passa e onde para ou demora.\n- **`nslookup nome [dns]`:** o DNS resolve? Qual IP?\n- **`Test-NetConnection host -Port N`** (PowerShell): a **porta** responde? Mostra se TCP conectou.\n- **`netstat -ano`:** conexões ativas, portas ouvindo e o PID do processo. `tasklist /fi "pid eq 1234"` identifica o programa.\n- **`arp -a`:** associação IP–MAC na rede local (ajuda em conflitos).\n- **`ipconfig /all`:** IP, gateway, DNS, servidor DHCP.\n\n**Captura de pacotes (Wireshark)**\nMostra o que realmente trafega. Use com **filtros**: `ip.addr == 10.0.0.5`, `dns`, `tcp.port == 443`. Procure:\n- **SYN sem SYN-ACK:** destino não responde/firewall.\n- **TCP Reset (RST):** o servidor recusou.\n- **Retransmissões:** perda no caminho.\n- **DNS sem resposta:** DNS ruim.\n\n**Cuidado e ética:** pacotes podem conter dados pessoais. Capture só o necessário, com **autorização**, e armazene com segurança.',
    casos:
      '**Caso 1 — porta fechada.**\n`Test-NetConnection srv -Port 1433` retorna `TcpTestSucceeded: False`. O serviço de banco não está ouvindo ou há firewall. No servidor, `netstat -ano` confirma que a porta não está em escuta: o serviço está parado.\n\n**Caso 2 — lentidão por perda.**\nNo Wireshark, muitas retransmissões TCP entre PC e servidor. Troca-se o cabo/porta e as retransmissões somem.\n\n**Caso 3 — qual programa usa a porta?**\n`netstat -ano | findstr :8080` mostra PID 4321; `tasklist` revela que é um software de desenvolvimento ocupando a porta que a aplicação precisa.',
  },
});
