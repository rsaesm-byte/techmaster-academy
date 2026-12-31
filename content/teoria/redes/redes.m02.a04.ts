import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m02.a04',
  resumo:
    'VPN e túneis: o que é, acesso remoto e site-to-site, túnel e criptografia, IPsec, OpenVPN, WireGuard, SSL VPN, split tunneling, DNS e rotas na VPN, MFA e problemas comuns.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um túnel privado por cima da internet',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **VPN** (*Virtual Private Network*) cria um **túnel criptografado** entre dois pontos através de uma rede não confiável, como a internet. Para o usuário, é como se o notebook estivesse conectado à rede da empresa por um cabo, mesmo estando em casa ou em um hotel. A VPN protege o tráfego de escutas e permite acessar recursos internos (sistemas, arquivos, impressoras) que não estão expostos à internet.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **tubo blindado** que atravessa uma estrada pública: os carros (pacotes) trafegam dentro, sem que quem passa na estrada veja ou mexa neles. Na entrada e na saída do tubo, há uma portaria que confere quem pode usar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Liga', 'Exemplo'],
              linhas: [
                [
                  'Acesso remoto (client-to-site)',
                  'um usuário à rede da empresa',
                  'colaborador em home office',
                ],
                ['Site-to-site', 'duas redes entre si', 'matriz e filial'],
                [
                  'Ponto a ponto / mesh',
                  'dispositivos entre si',
                  'servidores em nuvens diferentes',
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
          titulo: 'Como o túnel funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O pacote original (com IP de origem e destino **internos**) é **encapsulado** dentro de outro pacote, com IPs **públicos** dos dois extremos do túnel, e **criptografado**. O equipamento do outro lado remove o envelope, descriptografa e entrega o pacote interno à rede. É o mesmo princípio de camadas e encapsulamento, aplicado à segurança.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Notebook (10.8.0.5)  ──[ pacote externo: 200.1.1.1 → 201.2.2.2 ]──▶ Gateway VPN (201.2.2.2)\n                         │ conteúdo criptografado:\n                         │   10.8.0.5 → servidor 10.0.1.20 (rede interna)\n                         ▼\n                      Rede interna entrega ao servidor',
              legenda:
                'Quem observa a rede vê só tráfego entre os dois IPs públicos, e nada do conteúdo.',
            },
          ],
        },
        {
          titulo: 'Tecnologias de VPN',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tecnologia', 'Característica', 'Usos'],
              linhas: [
                [
                  'IPsec (IKEv2)',
                  'padrão da indústria, nativo em muitos sistemas',
                  'site-to-site; acesso remoto',
                ],
                [
                  'OpenVPN (TLS)',
                  'flexível, funciona em portas comuns',
                  'acesso remoto, ambientes mistos',
                ],
                ['WireGuard', 'moderno, enxuto, muito rápido', 'acesso remoto e nuvem'],
                [
                  'SSL VPN (do firewall)',
                  'acesso via navegador ou cliente leve',
                  'acesso remoto corporativo',
                ],
                ['L2TP/IPsec, PPTP', '**PPTP é obsoleto e inseguro**', 'evitar'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Prefira IKEv2/IPsec, OpenVPN ou WireGuard. O PPTP está quebrado há anos e não deve ser usado.',
            },
          ],
        },
        {
          titulo: 'Split tunneling e DNS',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'O que passa pela VPN', 'Prós e contras'],
              linhas: [
                [
                  'Túnel completo (full tunnel)',
                  'todo o tráfego',
                  'mais seguro e auditável; consome mais banda da empresa',
                ],
                [
                  'Split tunneling',
                  'só o tráfego para redes da empresa',
                  'mais leve; o restante sai direto, sem a proteção corporativa',
                ],
              ],
              legenda:
                'Em ambos os casos, o **DNS** precisa responder pelos nomes internos: a VPN costuma empurrar o servidor DNS da empresa ao cliente.',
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
          titulo: 'Configuração mínima de um cliente WireGuard',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# /etc/wireguard/wg0.conf  (cliente)\n[Interface]\nPrivateKey = <chave privada do cliente>\nAddress    = 10.8.0.5/32\nDNS        = 10.0.1.10\n\n[Peer]\nPublicKey  = <chave pública do servidor>\nEndpoint   = vpn.empresa.com:51820\nAllowedIPs = 10.0.0.0/16        # split tunnel: só as redes internas pelo túnel\nPersistentKeepalive = 25',
              legenda:
                '`AllowedIPs = 0.0.0.0/0` envia **todo** o tráfego pelo túnel. A chave privada nunca é compartilhada.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico de VPN que conecta mas não acessa nada',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme que o túnel está de pé',
                  texto: 'Status "conectado", IP virtual atribuído (ex.: 10.8.0.5).',
                },
                {
                  titulo: 'Teste por IP interno',
                  texto: '`ping 10.0.1.20`. Se funciona, o túnel e a rota estão bons.',
                },
                {
                  titulo: 'Teste por nome',
                  texto: 'Se o IP funciona e o nome não, o DNS da VPN não está sendo usado.',
                },
                {
                  titulo: 'Confira rotas',
                  texto:
                    '`route print`: há rota para as redes internas via VPN? Há conflito com a rede de casa (ambas 192.168.0.0/24)?',
                },
                {
                  titulo: 'Teste a porta do serviço',
                  texto: 'Pode haver regra de firewall para o grupo VPN.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                ['não conecta (timeout)', 'porta/UDP bloqueada na rede atual (hotel, 4G)'],
                ['autentica e cai em seguida', 'MFA, relógio ou política do servidor'],
                ['conecta, mas só alguns sistemas funcionam', 'rotas ou regras de firewall'],
                ['nomes internos não resolvem', 'DNS da VPN não aplicado'],
                ['muito lenta', 'túnel completo saturando o link, MTU, ou Wi-Fi ruim'],
                [
                  'rede de casa e empresa com mesma faixa',
                  'conflito de endereços: troque a faixa de casa',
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
                'Com o trabalho remoto, a VPN virou um dos assuntos mais frequentes no suporte. Um atendimento organizado segue a escada: internet local ok? cliente VPN atualizado? credenciais e MFA ok? túnel de pé? rotas e DNS ok? Registrar o IP virtual recebido, o horário e o erro exato (ou o log do cliente) permite à equipe de segurança localizar a sessão no servidor e identificar a causa.',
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
                '**VPN só com senha:** credenciais vazadas dão acesso à rede inteira. Exija **MFA**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**VPN com acesso total à rede interna:** o ideal é dar acesso apenas ao que cada grupo precisa (menor privilégio).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cliente VPN desatualizado**: vulnerabilidades em gateways e clientes VPN estão entre as mais exploradas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dispositivos pessoais sem controle** conectados à VPN: trazem malware para dentro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conflito de faixas de IP** entre a casa do usuário e a empresa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**VPN comercial de consumo** não é VPN corporativa: protege o trânsito até o provedor da VPN, mas não dá acesso à rede da empresa, e passa a confiar sua navegação a terceiros.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um colaborador em viagem não consegue conectar à VPN no hotel. O Wi-Fi do hotel só libera portas 80 e 443. A VPN usa UDP 51820, e por isso o cliente nunca estabelece o túnel. A solução prática foi usar o 4G do celular (compartilhando a conexão); a solução permanente foi oferecer uma alternativa de VPN sobre TCP 443, que atravessa quase qualquer rede restritiva, para o grupo de usuários que viajam muito.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que há dentro de um túnel IPsec',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O IPsec opera em duas fases. Na primeira (IKE), os dois lados se **autenticam** (por chave pré-compartilhada ou certificados) e criam um canal seguro de controle. Na segunda, negociam as **associações de segurança** que protegem o tráfego de dados, com o protocolo **ESP** (criptografia e integridade). Se qualquer parâmetro (algoritmo, grupo Diffie-Hellman, tempo de vida) não coincide entre os dois lados, o túnel não sobe, e a mensagem de erro costuma ser genérica: por isso o primeiro passo ao depurar é comparar as configurações dos dois extremos linha a linha.',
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
                ['VPN', 'túnel criptografado pela internet'],
                ['Tipos', 'acesso remoto e site-to-site'],
                ['Tecnologias', 'IPsec, OpenVPN, WireGuard'],
                ['Split tunnel', 'só o tráfego interno vai pelo túnel'],
                ['DNS e rotas', 'causa comum de "conecta mas não acessa"'],
                ['Segurança', 'MFA, menor privilégio, cliente atualizado'],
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
                  'O que uma VPN garante?',
                  'tráfego criptografado e acesso à rede remota como se fosse local',
                ],
                ['O que é split tunneling?', 'enviar pelo túnel só o tráfego da empresa'],
                [
                  'Por que a VPN conecta mas os nomes não resolvem?',
                  'o DNS da empresa não está sendo usado',
                ],
                ['Qual tecnologia evitar?', 'PPTP'],
                ['Por que exigir MFA?', 'uma senha vazada daria acesso à rede inteira'],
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
                'Próxima aula: **Projeto: a rede de um escritório**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
