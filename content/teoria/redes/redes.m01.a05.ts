import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m01.a05',
  resumo:
    'DHCP, NAT e firewall: atribuição automática de IP (DORA), reservas e escopos, APIPA, NAT/PAT e port forwarding, firewalls de filtragem e de aplicação, regras, DMZ e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Os três serviços que fazem a rede funcionar sem esforço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Três peças aparecem em quase toda rede: o **DHCP** entrega configuração de rede automaticamente, o **NAT** permite que muitos equipamentos com IP privado compartilhem um IP público, e o **firewall** decide **o que pode passar** e o que é barrado. Juntos, explicam por que seu celular entra no Wi-Fi sem digitar nada, por que dezenas de máquinas saem à internet com um só endereço e por que certas conexões são recusadas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **condomínio**: a **portaria** que entrega a cada visitante um crachá com o número do apartamento (DHCP); a **central de telefone** que faz todas as ligações internas saírem pelo mesmo número externo (NAT); e o **porteiro** que decide quem entra e quem sai (firewall).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DHCP', texto: 'Entrega IP, máscara, gateway e DNS automaticamente.' },
                { termo: 'NAT', texto: 'Traduz endereços privados em públicos.' },
                { termo: 'PAT', texto: 'NAT com portas: muitos hosts em um só IP público.' },
                { termo: 'Firewall', texto: 'Filtra o tráfego por regras.' },
                { termo: 'DMZ', texto: 'Zona intermediária para servidores acessíveis de fora.' },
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
          titulo: 'DHCP: o processo DORA',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Mensagem', 'Quem envia', 'Conteúdo'],
              linhas: [
                ['D', 'Discover', 'cliente (broadcast)', '"alguém aí me dá um IP?"'],
                ['O', 'Offer', 'servidor', '"posso oferecer 192.168.10.50"'],
                ['R', 'Request', 'cliente', '"aceito esse IP"'],
                ['A', 'Acknowledge', 'servidor', '"confirmado, por 8 horas"'],
              ],
              legenda: 'A concessão (*lease*) expira; o cliente tenta renovar na metade do prazo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Escopo', 'faixa de IPs que o servidor pode entregar'],
                ['Exclusão', 'IPs que o servidor não entrega (reservados para equipamentos fixos)'],
                ['Reserva', 'sempre entrega o mesmo IP a um MAC específico'],
                ['Opções', 'gateway, DNS, domínio, etc.'],
                ['APIPA (169.254.x.x)', 'autoendereço quando não há resposta'],
              ],
            },
          ],
        },
        {
          titulo: 'NAT e PAT',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como funciona'],
              linhas: [
                ['NAT estático', '1 IP privado ↔ 1 IP público fixo (publicar um servidor)'],
                ['NAT dinâmico', 'pool de IPs públicos entregue sob demanda'],
                [
                  'PAT (sobrecarga)',
                  'muitos IPs privados, 1 IP público, diferenciados por **porta**',
                ],
                ['Port forwarding', 'a porta X do IP público é encaminhada a um host interno'],
              ],
              legenda: 'O NAT também esconde a estrutura interna, mas **não é um firewall**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tabela PAT do roteador:\n interno 192.168.10.5:50123  <->  200.10.10.1:61001\n interno 192.168.10.9:50123  <->  200.10.10.1:61002\nA resposta volta ao IP público e a porta indica para qual máquina interna entregar.',
              legenda: 'Cada conexão de saída ocupa uma entrada na tabela.',
            },
          ],
        },
        {
          titulo: 'Tipos de firewall',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Olha para', 'Exemplo de regra'],
              linhas: [
                ['Filtro de pacotes (sem estado)', 'IP, porta, protocolo', 'bloquear a porta 23'],
                [
                  'Com estado (*stateful*)',
                  'a conexão inteira',
                  'permitir respostas a conexões iniciadas por dentro',
                ],
                [
                  'De aplicação / próxima geração (NGFW)',
                  'o conteúdo e a aplicação',
                  'bloquear um site, detectar malware, inspecionar TLS',
                ],
                [
                  'Pessoal (no computador)',
                  'tráfego do próprio equipamento',
                  'Firewall do Windows',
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
          titulo: 'Lendo e escrevendo regras de firewall',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['#', 'Origem', 'Destino', 'Porta', 'Ação', 'Motivo'],
              linhas: [
                [
                  '1',
                  'rede TI (192.168.20.0/24)',
                  'servidores (10.0.1.0/24)',
                  'TCP 3389',
                  'Permitir',
                  'administração remota',
                ],
                ['2', 'qualquer', 'servidor web (DMZ)', 'TCP 443', 'Permitir', 'site público'],
                [
                  '3',
                  'rede de visitantes',
                  'rede interna',
                  'qualquer',
                  '**Negar**',
                  'isolar visitantes',
                ],
                [
                  '4',
                  'qualquer',
                  'qualquer',
                  'qualquer',
                  '**Negar**',
                  'regra final: negar o resto',
                ],
              ],
              legenda:
                'As regras são avaliadas **de cima para baixo**; a primeira que casa decide. A última nega tudo que não foi permitido (*deny by default*).',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Firewall do Windows: criar regra de entrada para uma porta específica\nNew-NetFirewallRule -DisplayName "App interna 8080" -Direction Inbound `\n  -Protocol TCP -LocalPort 8080 -RemoteAddress 192.168.20.0/24 -Action Allow\n\n# Listar regras habilitadas de entrada\nGet-NetFirewallRule -Direction Inbound -Enabled True | Select-Object DisplayName, Action',
              legenda:
                'Restringir o **endereço de origem** reduz muito o risco de abrir uma porta.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico de DHCP',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o IP atual',
                  texto: '`ipconfig /all`: o IP, o servidor DHCP e a data da concessão.',
                },
                {
                  titulo: 'Se for 169.254.x.x',
                  texto: 'O cliente não achou servidor DHCP: confira cabo, VLAN e o serviço.',
                },
                { titulo: 'Renove', texto: '`ipconfig /release` e `ipconfig /renew`.' },
                {
                  titulo: 'Verifique o escopo',
                  texto: 'Há IPs livres? Algum dispositivo "roubando" endereço?',
                },
                {
                  titulo: 'Cuidado com servidores DHCP falsos',
                  texto:
                    'Um roteador doméstico ligado à rede entrega IPs errados e derruba a rede.',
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
                'Em suporte de TI, DHCP, NAT e firewall estão por trás de quase todos os chamados de conectividade: "sem IP", "não acesso o sistema", "o site abre para uns e não para outros". Saber qual dos três é o suspeito acelera a solução. Ao pedir uma liberação de firewall, informe **origem, destino, porta, protocolo, justificativa e prazo**: pedidos completos são aprovados mais rápido e com mais segurança.',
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
                '**Dois servidores DHCP na mesma rede** (um roteador doméstico plugado por engano): clientes recebem IP e gateway errados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escopo pequeno demais:** acaba o endereço e novos equipamentos ficam sem rede; reduza o tempo de concessão em redes de visitantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras "permitir tudo"** para "testar" e esquecidas lá.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Port forwarding sem proteção**: publicar RDP ou banco de dados direto na internet é um convite a ataques.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem de regras errada:** uma regra "negar" acima de uma "permitir" anula a segunda.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**NAT não é segurança:** esconder IPs não substitui regras de firewall, atualização e autenticação forte.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma segunda-feira, vários computadores ficam sem rede ao mesmo tempo. O `ipconfig` mostra IPs 192.168.0.x, diferentes do padrão da empresa (10.x). Alguém ligou um roteador de uso doméstico a um ponto de rede, e o DHCP dele respondeu antes do oficial. A solução foi desconectar o equipamento, renovar os IPs, e a equipe de rede ativou o **DHCP Snooping** no switch, que só aceita ofertas de portas autorizadas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o NAT atrapalha e o IPv6 o dispensa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O NAT quebra o princípio de que cada equipamento é alcançável diretamente: para receber conexões de fora é preciso configurar encaminhamento de portas, e protocolos que carregam IPs dentro dos dados (alguns de voz e jogos) exigem tratamento especial. Ele surgiu como paliativo para o esgotamento do IPv4. No IPv6, cada equipamento pode ter endereço público próprio; a proteção passa inteiramente para o firewall, que deve bloquear conexões não solicitadas de fora, mas **não** por causa do NAT, e sim por regra explícita.',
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
                ['DHCP', 'DORA: Discover, Offer, Request, Acknowledge'],
                ['APIPA', '169.254.x.x: sem DHCP'],
                ['PAT', 'muitos hosts, um IP público, portas distintas'],
                ['Firewall', 'regras de cima para baixo, negar por padrão'],
                ['Stateful', 'permite respostas a conexões iniciadas por dentro'],
                ['DMZ', 'zona para servidores acessíveis de fora'],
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
                ['O que significa DORA?', 'Discover, Offer, Request, Acknowledge'],
                [
                  'O que indica um IP 169.254.x.x?',
                  'o cliente não obteve resposta de um servidor DHCP',
                ],
                ['O que é PAT?', 'NAT que usa portas para compartilhar um IP público'],
                [
                  'Em que ordem as regras de firewall são avaliadas?',
                  'de cima para baixo; vale a primeira que casa',
                ],
                ['NAT substitui o firewall?', 'não'],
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
                'Você concluiu o **módulo 1 de Redes de Computadores**. O módulo 2 trata de diagnóstico, Wi-Fi, TLS, VPN e do projeto de uma rede.',
                'Pratique descobrindo o IP, o gateway e o servidor DHCP do seu computador e testando portas com `Test-NetConnection`.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
