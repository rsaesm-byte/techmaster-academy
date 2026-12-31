import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m02.a01',
  resumo:
    'Diagnóstico de rede: ping, traceroute/tracert, nslookup/dig, ipconfig/ip, arp, netstat, Test-NetConnection, método de diagnóstico em camadas, interpretação de resultados e registro no chamado.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Perguntas certas, ferramentas simples',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maior parte dos problemas de rede se resolve com um punhado de comandos presentes em qualquer computador. A habilidade não está em decorar opções, e sim em **fazer as perguntas na ordem certa**: tenho link? tenho IP? alcanço o gateway? alcanço a internet? o nome resolve? a porta responde? Cada pergunta é respondida por uma ferramenta, e cada resposta elimina uma camada de suspeitas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um **médico** que mede febre, pressão e batimentos antes de pedir exames complexos. Os comandos básicos são os "sinais vitais" da rede.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Ferramenta', 'Camada'],
              linhas: [
                ['Tenho link e IP?', '`ipconfig /all`, `ip addr`', '1 a 3'],
                ['Alcanço o gateway e a internet?', '`ping`', '3'],
                ['Por onde o pacote passa?', '`tracert`, `traceroute`', '3'],
                ['O nome resolve?', '`nslookup`, `dig`', '7'],
                ['A porta responde?', '`Test-NetConnection`, `nc`', '4'],
                ['Quem está escutando e conectado?', '`netstat`, `ss`', '4'],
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
          titulo: 'Ping: o teste mais simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ping 192.168.10.1         # o gateway\nping 8.8.8.8              # a internet, por IP (não depende de DNS)\nping www.exemplo.com      # a internet, por nome (testa também o DNS)\nping -n 20 8.8.8.8        # Windows: 20 envios  (Linux: -c 20)',
              legenda:
                'O ping usa ICMP: confirma que o destino responde e mede o tempo de ida e volta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Resultado', 'Leitura'],
              linhas: [
                ['Resposta de ... tempo=12ms', 'está alcançável; 12 ms é a latência'],
                [
                  'Esgotado o tempo limite',
                  'sem resposta: caminho quebrado **ou** destino filtra ICMP',
                ],
                ['Host de destino inacessível', 'um roteador informa que não sabe chegar'],
                [
                  'Perdas > 0% e tempos oscilando',
                  'conexão instável (Wi-Fi fraco, congestionamento)',
                ],
                ['por IP funciona, por nome não', 'problema de DNS'],
              ],
              legenda:
                'Muitos servidores e firewalls bloqueiam o ping de propósito: **sem resposta não prova que está fora do ar**.',
            },
          ],
        },
        {
          titulo: 'DNS: nslookup e dig',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'nslookup www.exemplo.com                 # usa o DNS configurado\nnslookup www.exemplo.com 8.8.8.8         # pergunta a outro servidor DNS\nnslookup -type=MX exemplo.com            # servidores de e-mail do domínio\ndig +short A www.exemplo.com             # (Linux/macOS) só a resposta\nipconfig /flushdns                       # Windows: limpa o cache DNS local',
              legenda:
                'Se o resultado muda ao trocar de servidor DNS, o problema está no servidor configurado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Registro', 'Para que serve'],
              linhas: [
                ['A / AAAA', 'nome → IPv4 / IPv6'],
                ['CNAME', 'apelido para outro nome'],
                ['MX', 'servidores de e-mail'],
                ['TXT', 'textos (SPF, verificações de domínio)'],
                ['PTR', 'IP → nome (busca reversa)'],
                ['NS', 'servidores de nomes do domínio'],
              ],
            },
          ],
        },
        {
          titulo: 'Outras ferramentas úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Uso'],
              linhas: [
                ['`ipconfig /all`', 'IP, máscara, gateway, DNS, DHCP, MAC'],
                ['`arp -a`', 'vizinhos da rede local (IP ↔ MAC)'],
                ['`netstat -ano`', 'conexões e portas com PID do processo'],
                ['`Test-NetConnection host -Port N`', 'testa a porta TCP'],
                ['`pathping` / `mtr`', 'traçado com estatística de perdas por salto'],
                ['`Wireshark`', 'captura e análise de pacotes'],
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
          titulo: 'O método em escada',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: '1. Física e enlace',
                  texto: 'Cabo ligado? Wi-Fi conectado? Luz na porta? Modo avião desligado?',
                },
                {
                  titulo: '2. IP',
                  texto: '`ipconfig /all`: tem IP válido (não 169.254)? gateway e DNS preenchidos?',
                },
                {
                  titulo: '3. Gateway',
                  texto:
                    '`ping` ao gateway. Se falha, o problema é local (VLAN, cabo, porta, DHCP).',
                },
                {
                  titulo: '4. Internet por IP',
                  texto: '`ping 8.8.8.8`. Se falha, a saída para a internet está quebrada.',
                },
                {
                  titulo: '5. DNS',
                  texto:
                    '`ping www.exemplo.com` e `nslookup`. Se o IP funciona e o nome não, o problema é o DNS.',
                },
                {
                  titulo: '6. Porta e serviço',
                  texto:
                    '`Test-NetConnection` na porta do serviço, depois verifique firewall e aplicação.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ao subir a escada, **o primeiro degrau que falha indica onde está o problema**. Registre qual foi.',
            },
          ],
        },
        {
          titulo: 'Um script de diagnóstico rápido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '$alvos = @{ Gateway = (Get-NetRoute -DestinationPrefix 0.0.0.0/0 | Select-Object -First 1).NextHop\n          Internet = "8.8.8.8"; DNS = "www.exemplo.com" }\nforeach ($nome in $alvos.Keys) {\n  $ok = Test-Connection -ComputerName $alvos[$nome] -Count 2 -Quiet\n  "{0,-9} {1,-20} {2}" -f $nome, $alvos[$nome], $(if ($ok) { "OK" } else { "FALHOU" })\n}\nGet-NetIPConfiguration | Select-Object InterfaceAlias, IPv4Address, IPv4DefaultGateway, DNSServer',
              legenda: 'Imprime um resumo útil para anexar a um chamado.',
            },
          ],
        },
        {
          titulo: 'Como registrar um chamado de rede',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Informação', 'Exemplo'],
              linhas: [
                ['quem e onde', 'Ana, 3º andar, sala 12, porta 3B-14'],
                ['sintoma', '"sem acesso ao sistema financeiro desde 09:10"'],
                ['o que funciona', 'internet e e-mail OK'],
                [
                  'testes e resultados',
                  'ping gateway OK; `Test-NetConnection fin01 -Port 443` falhou',
                ],
                ['o que já foi tentado', 'reinício, troca de cabo'],
                ['evidência', 'prints ou saída dos comandos'],
              ],
              legenda:
                'Um chamado assim muitas vezes é resolvido pelo próximo atendente sem nenhuma pergunta adicional.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dominar esse roteiro é, talvez, a habilidade mais valorizada no primeiro nível de suporte: você distingue "problema do usuário", "problema da rede local", "problema do servidor" e "problema do provedor" com poucos comandos, e encaminha para a equipe correta com evidência. Quem escala chamados sem esses testes gera idas e vindas; quem os anexa ganha reputação de eficiência.',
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
                '**Concluir "está fora do ar" porque o ping falhou:** o destino pode filtrar ICMP. Teste a porta do serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pingar só por nome:** misturar DNS com conectividade. Teste por IP e por nome separadamente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cache de DNS antigo:** o nome ainda aponta para o servidor antigo. Limpe com `ipconfig /flushdns`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testar sempre da mesma máquina:** compare de outro local para ver se o problema é do usuário ou do serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar a VPN ou proxy ativos**, que mudam rotas e DNS.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ferramentas de varredura de portas** (como o nmap) só podem ser usadas em redes e equipamentos sob sua responsabilidade e com autorização; fora disso, podem ser tratadas como ataque.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O sistema de chamados "não abre" para uma usuária. Os testes: link OK, IP válido, ping no gateway OK, ping `8.8.8.8` OK, `ping chamados.empresa.local` falha, `nslookup` retorna "não existe". Mas o colega ao lado resolve o nome. O `ipconfig /all` mostra que ela tem um servidor DNS **externo** configurado manualmente, esquecido de um teste antigo. Voltar ao DNS automático resolveu em um minuto; nenhum equipamento precisou ser trocado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que o ping realmente envia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ping envia uma mensagem **ICMP Echo Request** e espera um **Echo Reply**. O ICMP é um protocolo de controle da camada de rede, sem portas, e por isso não prova nada sobre TCP ou UDP. O tamanho padrão é pequeno; usar tamanhos grandes (`ping -l 1472 -f`) ajuda a descobrir problemas de **MTU**, quando algum equipamento no caminho não aceita pacotes grandes e o tráfego "trava" em conexões que parecem normais, como em algumas VPNs.',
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
                ['Escada', 'link, IP, gateway, internet, DNS, porta'],
                ['ping', 'ICMP; sem resposta não prova queda'],
                ['nslookup', 'testa DNS'],
                ['tracert', 'mostra os saltos'],
                ['Test-NetConnection', 'testa porta TCP'],
                ['Registro', 'sintoma, testes, evidências'],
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
                ['O que indica "ping por IP funciona, por nome não"?', 'problema de DNS'],
                ['Por que o ping pode falhar com o serviço no ar?', 'o destino pode bloquear ICMP'],
                ['Para que serve `tracert`?', 'ver por quais roteadores o pacote passa'],
                [
                  'O que fazer após corrigir um DNS que mudou?',
                  'limpar o cache com `ipconfig /flushdns`',
                ],
                ['O que anexar a um chamado de rede?', 'testes feitos, resultados e evidências'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Wi-Fi**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
