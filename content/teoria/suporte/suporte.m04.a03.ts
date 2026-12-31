import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m04.a03',
  resumo:
    'Conectividade do usuário em camadas: modelo físico, enlace, rede, transporte e aplicação, Wi-Fi, cabo, DHCP, DNS, gateway, VPN, proxy, firewall, testes de latência, perda e largura de banda, e diagnóstico bottom-up.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pensar em camadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"Estou sem internet" pode significar cabo solto, Wi-Fi fraco, endereço IP não obtido, DNS com falha, VPN fora, firewall bloqueando ou um site específico fora do ar. Para organizar o raciocínio, usa-se o **modelo em camadas**: cada camada depende da de baixo. O método é **testar de baixo para cima** (ou usar o *divide para conquistar*) até achar a primeira camada que falha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **prédio de andares**: o elevador (rede) só funciona se há energia (física); você só chega à sala (aplicação) se o corredor (rede) e a porta (portas/firewall) estiverem livres. Se falta energia, de nada adianta verificar a porta da sala.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'O que é', 'Teste prático', 'Falhas típicas'],
              linhas: [
                [
                  '1. Física',
                  'cabo, porta, Wi-Fi (sinal)',
                  'luz da porta, cabo trocado, sinal do Wi-Fi',
                  'cabo solto, tomada ruim, adaptador desligado',
                ],
                [
                  '2. Enlace',
                  'MAC, switch, VLAN, associação ao Wi-Fi',
                  'conecta à rede? SSID certo?',
                  'porta desabilitada, VLAN errada, senha/802.1X',
                ],
                [
                  '3. Rede (IP)',
                  'endereço IP, gateway, roteamento',
                  '`ipconfig`, `ping` ao gateway',
                  '169.254.x.x (sem DHCP), IP duplicado, máscara errada',
                ],
                [
                  '4. Nomes (DNS)',
                  'traduz nomes em IPs',
                  '`nslookup`, `ping` por nome',
                  'DNS errado, servidor indisponível',
                ],
                [
                  '5. Transporte',
                  'portas TCP/UDP, firewall',
                  '`Test-NetConnection -Port`',
                  'porta bloqueada, proxy',
                ],
                [
                  '6. Aplicação',
                  'navegador, sistema, certificado',
                  'abrir o serviço, ver o erro',
                  'certificado, autenticação, serviço fora',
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
          titulo: 'IP, máscara, gateway, DNS e DHCP',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Função', 'Se estiver errado'],
              linhas: [
                ['Endereço IP', 'identifica o computador na rede', 'sem comunicação ou conflito'],
                [
                  'Máscara',
                  'define quem está na mesma rede',
                  'não alcança a rede local ou vizinhos',
                ],
                [
                  'Gateway padrão',
                  '"porta de saída" para outras redes',
                  'alcança a rede local, mas não o resto',
                ],
                ['DNS', 'traduz nomes em IPs', '"sem internet" ao usar nomes; por IP funciona'],
                [
                  'DHCP',
                  'entrega essas configurações automaticamente',
                  'IP `169.254.x.x`, ou rede errada',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Wi-Fi: sinal, banda e interferência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fator', 'Efeito'],
              linhas: [
                ['Distância e obstáculos', 'sinal fraco, quedas, baixa velocidade'],
                ['2,4 GHz', 'alcança mais longe, mais lento e mais sujeito a interferência'],
                ['5 GHz (e 6 GHz)', 'mais rápido, alcance menor'],
                ['Muitos clientes no mesmo ponto de acesso', 'velocidade dividida, atrasos'],
                [
                  'Autenticação 802.1X / certificado',
                  'falha de login na rede, "conectado sem internet"',
                ],
                ['Roaming entre pontos', 'quedas ao se movimentar'],
              ],
              legenda:
                'Medições de sinal (RSSI) e relatórios do Wi-Fi do Windows ajudam a ver quedas ao longo do tempo.',
            },
          ],
        },
        {
          titulo: 'VPN, proxy e firewall',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função', 'Quando causa problemas'],
              linhas: [
                [
                  'VPN',
                  'túnel seguro até a rede corporativa',
                  'sem VPN, sistemas internos não abrem; VPN lenta; bloqueio por rede pública',
                ],
                [
                  'Proxy',
                  'intermediário para acesso web',
                  'configuração errada, autenticação do proxy, sites bloqueados',
                ],
                [
                  'Firewall',
                  'filtra tráfego por regra',
                  'portas ou destinos bloqueados; só um serviço falha',
                ],
                [
                  'Filtro de conteúdo',
                  'bloqueia categorias de sites',
                  '"site X não abre" por política',
                ],
              ],
              legenda:
                'Se o sintoma está em **um só sistema** ou **um só site**, suspeite de **portas, proxy, certificado ou política**, e não da conexão em geral.',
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
          titulo: 'Diagnóstico bottom-up',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Físico',
                  texto:
                    'Cabo, tomada, luz da porta; Wi-Fi ligado e conectado à rede correta; modo avião desligado.',
                },
                {
                  titulo: 'IP',
                  texto:
                    '`ipconfig /all`: endereço válido para aquela rede, gateway e DNS definidos?',
                },
                { titulo: 'Gateway', texto: '`ping` ao gateway: perdeu pacotes?' },
                { titulo: 'Internet por IP', texto: '`ping` a um IP externo conhecido.' },
                { titulo: 'Nomes', texto: '`nslookup` de um nome interno e de um externo.' },
                {
                  titulo: 'Portas e serviços',
                  texto: '`Test-NetConnection nome -Port 443`; abrir o sistema no navegador.',
                },
                {
                  titulo: 'Aplicação',
                  texto: 'Certificado, proxy, autenticação, mensagem do sistema.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Testes de qualidade da conexão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                'ping -n 20 <gateway>                      # 20 pacotes: perda e latência ao roteador\nping -n 20 <servidor-interno>             # latência até um servidor interno\npathping <destino>                        # perda por salto (demora alguns minutos)\nTest-NetConnection sistema.exemplo.local -Port 443    # a porta responde?\nnetsh wlan show interfaces                # Wi-Fi: sinal, banda, canal, SSID',
              legenda: 'Todos são comandos de **leitura**. Anote a perda (%) e a latência média.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Resultado', 'Interpretação'],
              linhas: [
                ['perda 0% e latência estável', 'camada de rede saudável até o destino'],
                ['perda alta no 1º salto (gateway)', 'problema local: Wi-Fi/cabo/switch'],
                [
                  'latência alta só no destino',
                  'problema do servidor ou do caminho depois do roteador',
                ],
                ['pings bons, mas o sistema falha', 'porta, proxy, certificado ou aplicação'],
              ],
            },
          ],
        },
        {
          titulo: 'Cenários comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Cenário', 'Pistas', 'Causa provável'],
              linhas: [
                [
                  'Só o computador do usuário está sem rede',
                  'outros no mesmo local funcionam; troca de cabo resolve',
                  'cabo/porta/placa/driver',
                ],
                [
                  'Um andar inteiro sem rede',
                  'todos os usuários do local',
                  'switch, uplink, VLAN, energia',
                ],
                [
                  'Conectado ao Wi-Fi, "sem internet"',
                  'IP válido, mas sem saída',
                  'portal de autenticação, proxy, DNS, 802.1X',
                ],
                [
                  'Só sistemas internos falham',
                  'internet pública funciona',
                  'VPN/DNS interno/roteamento',
                ],
                [
                  'Só um sistema falha',
                  'ping ok, porta fechada ou erro de certificado',
                  'firewall, servidor, certificado, perfil de acesso',
                ],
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
                'Pensar em camadas é uma das ideias mais valiosas da TI: serve para suporte, redes, segurança e desenvolvimento. Quando você chega ao time de redes com "o IP está correto, o gateway responde, o DNS interno não resolve este nome", a conversa fica objetiva, e a resolução, rápida. Essa evidência é o que o diferencia de quem só diz "a rede está ruim".',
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
              texto: '**Começar pela aplicação** quando o problema é físico (cabo, Wi-Fi).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reiniciar roteadores e switches** sem autorização: derruba muita gente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Configurar IP fixo manualmente** em máquina de usuário: causa conflitos e problemas futuros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar DNS** para servidores públicos "para testar" em rede corporativa: pode quebrar nomes internos e violar política.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desligar o firewall** ou o antivírus para testar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conectar roteadores/switches pessoais** à rede da empresa: cria brechas e loops.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir "sem internet" com "sem rede interna":** os caminhos são diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Redes públicas:** oriente o uso de VPN corporativa e o cuidado com portais cativos e redes com nomes parecidos (*evil twin*).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usuários de um andar relatavam lentidão "no sistema" em certos horários. O `ping` ao gateway tinha 0% de perda, mas com latência instável, e o Wi-Fi mostrava um canal de 2,4 GHz saturado. Ao analisar, o time de redes viu que muitos dispositivos pessoais estavam na mesma banda; o ajuste de canais e a migração para 5 GHz resolveram. A análise **por camadas e com números** mostrou que o problema era a **camada física do Wi-Fi**, e não o servidor do sistema.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que acontece ao digitar um endereço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao acessar `sistema.exemplo.local`: (1) o computador consulta o **DNS** para traduzir o nome em IP; (2) decide, pela **máscara**, se o destino está na mesma rede ou se deve enviar ao **gateway**; (3) resolve o **MAC** do gateway com **ARP**; (4) abre uma conexão **TCP** (três mensagens: SYN, SYN-ACK, ACK) na porta do serviço; (5) para HTTPS, negocia **TLS** (validando o certificado); (6) envia a requisição **HTTP**. Cada passo tem um modo de falhar e um teste correspondente, o que explica por que as ferramentas (`nslookup`, `ping`, `Test-NetConnection`, o navegador) cobrem partes diferentes. Conhecer a sequência permite criar o **plano de testes** de qualquer falha de conectividade.',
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
                ['Camadas', 'física, enlace, rede, nomes, transporte, aplicação'],
                ['Diagnóstico', 'de baixo para cima, achando a 1ª camada que falha'],
                ['DHCP/DNS/gateway', 'entregam IP, nomes e saída'],
                ['Wi-Fi', 'banda, sinal, interferência, autenticação'],
                ['VPN/proxy/firewall', 'explicam falhas de um só sistema'],
                ['Evidência', 'perda, latência, resultado de cada teste'],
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
                ['Por que testar de baixo para cima?', 'porque cada camada depende da inferior'],
                ['O que indica um IP 169.254.x.x?', 'falha em obter endereço do DHCP'],
                ['O que sugere ping por IP funcionando e por nome não?', 'problema de DNS'],
                [
                  'Por que um só sistema pode falhar com a rede ok?',
                  'portas, proxy, certificado ou perfil de acesso',
                ],
                [
                  'O que registrar ao escalar para redes?',
                  'IP, gateway, DNS, resultados de ping e porta, e o local',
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
                'Próxima aula: **Segurança no atendimento: phishing, identidade e LGPD**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
