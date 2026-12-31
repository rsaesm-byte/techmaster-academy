import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m01.a04',
  resumo:
    'Camada de transporte: portas e sockets, TCP (conexão, três vias, confiabilidade, controle de fluxo e congestionamento), UDP, quando usar cada um, portas conhecidas e diagnóstico com netstat e Test-NetConnection.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do computador ao programa certo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O IP leva o pacote até o **computador**; a camada de **transporte** o entrega ao **programa** certo dentro dele, usando **portas** (números de 0 a 65535). A combinação IP + porta forma um **socket**. Os dois protocolos principais são o **TCP**, confiável e orientado a conexão, e o **UDP**, simples e rápido, sem garantias.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um prédio (IP) tem muitas salas (portas). O **TCP** é a entrega com **confirmação de recebimento e ordem garantida**, como uma carta registrada. O **UDP** é o **folheto jogado na caixa**: rápido e sem confirmação, ótimo quando perder um não faz diferença.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'TCP', 'UDP'],
              linhas: [
                ['conexão', 'sim (três vias)', 'não'],
                ['confiabilidade', 'confirma, retransmite, ordena', 'nenhuma'],
                ['velocidade', 'menor (mais controle)', 'maior'],
                ['cabeçalho', '20+ bytes', '8 bytes'],
                ['usos', 'web, e-mail, arquivos, SSH', 'voz, vídeo ao vivo, DNS, jogos, streaming'],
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
          titulo: 'Portas conhecidas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Porta', 'Protocolo', 'Serviço'],
              linhas: [
                ['20/21', 'TCP', 'FTP'],
                ['22', 'TCP', 'SSH'],
                ['25 / 587', 'TCP', 'e-mail (SMTP)'],
                ['53', 'UDP e TCP', 'DNS'],
                ['67/68', 'UDP', 'DHCP'],
                ['80', 'TCP', 'HTTP'],
                ['110 / 143 / 993', 'TCP', 'e-mail (POP3 / IMAP)'],
                ['123', 'UDP', 'NTP (hora)'],
                ['443', 'TCP (e UDP no QUIC)', 'HTTPS'],
                ['445', 'TCP', 'compartilhamento de arquivos (SMB)'],
                ['3389', 'TCP', 'Área de Trabalho Remota (RDP)'],
                ['1433', 'TCP', 'SQL Server'],
              ],
              legenda:
                'Faixas: 0 a 1023 conhecidas; 1024 a 49151 registradas; acima, portas efêmeras usadas pelos clientes.',
            },
          ],
        },
        {
          titulo: 'TCP: três vias e encerramento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Mensagem', 'Significado'],
              linhas: [
                ['1', 'SYN', '"quero conversar; começo na sequência X"'],
                ['2', 'SYN-ACK', '"aceito; começo na sequência Y"'],
                ['3', 'ACK', '"confirmado; vamos"'],
                ['fim', 'FIN / ACK (e FIN / ACK)', 'cada lado encerra o seu sentido'],
              ],
              legenda:
                'Cada segmento tem um número de sequência; o receptor confirma o que recebeu e o emissor reenvia o que se perdeu.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O TCP também controla o **fluxo** (não enviar mais do que o receptor aguenta, via janela) e o **congestionamento** (reduzir a velocidade quando a rede sinaliza perdas).',
            },
          ],
        },
        {
          titulo: 'Quando usar cada um',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Escolha', 'Motivo'],
              linhas: [
                ['baixar um arquivo', 'TCP', 'não pode faltar nenhum byte'],
                ['chamada de vídeo', 'UDP (RTP)', 'um quadro atrasado não vale ser reenviado'],
                ['consulta DNS', 'UDP', 'pergunta e resposta curtas'],
                ['jogo online', 'UDP', 'velocidade acima de tudo'],
                ['transferência bancária', 'TCP', 'precisa de garantia'],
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
          titulo: 'Descobrindo quem escuta em quais portas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                "# Conexões e portas em escuta, com o processo dono (Windows)\nGet-NetTCPConnection -State Listen | Sort-Object LocalPort |\n  Select-Object LocalAddress, LocalPort, @{n='Processo';e={(Get-Process -Id $_.OwningProcess).Name}}\n\n# Testar se uma porta de outro equipamento está acessível\nTest-NetConnection -ComputerName servidor01 -Port 1433",
              legenda: '`TcpTestSucceeded : True` indica que a porta aceitou a conexão.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ss -tulpn          # Linux: portas TCP/UDP em escuta e processos\nnc -vz servidor01 22   # testa a porta 22',
              legenda:
                'Para distinguir "serviço parado" de "firewall bloqueando", compare o teste do próprio servidor e de outro computador.',
            },
          ],
        },
        {
          titulo: 'Cliente e servidor com sockets em Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import socket\n\n# Servidor (rode em um terminal)\ndef servidor():\n    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:   # TCP\n        s.bind(("127.0.0.1", 5000))\n        s.listen()\n        conn, addr = s.accept()\n        with conn:\n            dados = conn.recv(1024)\n            conn.sendall(b"eco: " + dados)\n\n# Cliente (rode em outro terminal)\ndef cliente():\n    with socket.create_connection(("127.0.0.1", 5000)) as s:\n        s.sendall(b"ola")\n        print(s.recv(1024))      # b\'eco: ola\' ',
              legenda:
                'Para UDP, troque `SOCK_STREAM` por `SOCK_DGRAM`: não há `listen` nem `accept`.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"O sistema não conecta" costuma se resumir a: o serviço está escutando? A porta está liberada no firewall? O nome resolve para o IP correto? `Test-NetConnection` responde às duas primeiras em segundos. Também ajuda a identificar o que está ocupando uma porta quando um programa não sobe por "porta em uso" e a reconhecer tráfego suspeito (um programa desconhecido escutando em uma porta alta).',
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
              texto: '**Testar porta UDP com `Test-NetConnection`**: ele só testa TCP.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Liberar uma faixa grande de portas** no firewall "para funcionar": amplia a superfície de ataque.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir ping com teste de porta:** o ping pode responder e o serviço estar parado (ou o contrário).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar portas padrão para tudo** sem controle: RDP (3389) exposto na internet é alvo frequente de ataques.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Portas abertas desnecessárias** devem ser fechadas. Revise periodicamente o que está em escuta nos servidores.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um aplicativo interno que conecta ao SQL Server falha com "tempo esgotado". O analista roda `Test-NetConnection db01 -Port 1433` do computador do usuário: `False`; do servidor de aplicação: `True`. Conclusão: o banco está bem, e o bloqueio está entre a rede do usuário e o servidor, provavelmente uma regra de firewall faltando. O chamado segue para a equipe de segurança com a evidência dos dois testes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o QUIC e a evolução do transporte',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O TCP tem décadas e uma limitação: se um pacote se perde, tudo que vem depois **espera** (*head-of-line blocking*). O **QUIC**, base do HTTP/3, roda sobre **UDP** e reimplementa confiabilidade, criptografia e multiplexação por conta própria, em espaço de usuário, o que permite evoluir mais rápido e retomar conexões sem refazer o aperto de mãos, como ao trocar do Wi-Fi para o 4G. É um bom exemplo de que "UDP" não significa "não confiável" quando a camada acima assume essa responsabilidade.',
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
                ['Porta', 'identifica o programa'],
                ['Socket', 'IP + porta'],
                ['TCP', 'conexão, confiável, ordenado'],
                ['UDP', 'simples, rápido, sem garantia'],
                ['Três vias', 'SYN, SYN-ACK, ACK'],
                ['Teste', '`Test-NetConnection`, `nc`, `ss`'],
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
                ['O que é um socket?', 'a combinação de IP e porta'],
                ['Quais as três mensagens da abertura TCP?', 'SYN, SYN-ACK, ACK'],
                ['Quando preferir UDP?', 'quando velocidade importa mais do que cada pacote'],
                ['Que porta usa o HTTPS?', '443'],
                [
                  'Como testar se uma porta TCP está acessível?',
                  '`Test-NetConnection -Port` ou `nc -vz`',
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
                'Próxima aula: **DHCP, NAT e firewall**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
