import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m03.a04',
  resumo:
    'VPN: acesso remoto, site-to-site, IPsec, SSL TLS VPN, WireGuard, cliente, gateway, concentrador, autenticação AD MFA, certificados, túnel total, split tunneling, política de rotas, DNS interno, MTU, NAT-T, conflito de rede, diagnóstico de falhas de conexão.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um túnel seguro por cima da internet',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **VPN** (*Virtual Private Network*) cria um **túnel criptografado** por cima de uma rede não confiável (a internet). Há dois usos principais: **VPN de acesso remoto** (o usuário, em casa ou viajando, conecta-se à rede da empresa) e **VPN site-to-site** (interliga **duas redes**, como filial e matriz). Os elementos: **cliente VPN**, **gateway/concentrador**, **autenticação** (AD + **MFA**), **certificado**, **política de rotas** (o que passa pelo túnel) e **DNS interno**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A VPN é como um **corredor privativo blindado** dentro de um **shopping movimentado**. Quem está no corredor **anda pelo mesmo prédio**, mas **ninguém de fora vê ou ouve** o que passa. Na **entrada do corredor** (o gateway), você precisa **mostrar seu crachá e um segundo documento** (senha + MFA).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tecnologia', 'Característica', 'Uso comum'],
              linhas: [
                [
                  'IPsec (IKEv2)',
                  'camada de rede; muito usado em **site-to-site** e clientes nativos',
                  'matriz–filial; acesso remoto',
                ],
                [
                  'SSL/TLS VPN (porta 443)',
                  'passa por firewalls com facilidade',
                  'acesso remoto de usuários',
                ],
                [
                  'WireGuard',
                  'moderno, simples e rápido',
                  'soluções novas e nuvem (em alguns ambientes)',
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
          titulo: 'Túnel total x split tunneling',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'O que passa pelo túnel', 'Vantagens', 'Riscos/limitações'],
              linhas: [
                [
                  'Túnel total (full tunnel)',
                  '**todo** o tráfego do usuário',
                  'controle e inspeção completos; proteção contra ameaças',
                  'consome banda da empresa; mais lento para internet/serviços em nuvem',
                ],
                [
                  'Split tunneling',
                  '**apenas** tráfego para redes corporativas',
                  'desempenho melhor; menos carga',
                  'internet fora do controle da empresa; exige proteção de endpoint',
                ],
                [
                  'Split por aplicação/FQDN',
                  'regras por destino',
                  'equilíbrio',
                  'complexidade de política',
                ],
              ],
              legenda:
                'A escolha é **decisão de segurança e de arquitetura**; o suporte precisa **saber qual modelo** a empresa usa.',
            },
            {
              tipo: 'texto',
              texto:
                'O **DNS interno** é essencial na VPN: o cliente precisa **resolver nomes internos** (`erp.empresa.local`) usando DNS da empresa. Se o **DNS estiver errado** (ou o split tunneling enviar as consultas ao lugar errado), o usuário **conecta, mas "não acha nada"**.',
            },
          ],
        },
        {
          titulo: 'Problemas comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Verificação'],
              linhas: [
                [
                  '"Credenciais inválidas"/MFA falha',
                  'senha, conta bloqueada, MFA não registrado, hora do celular',
                  'conta no AD/IdP e registros do gateway',
                ],
                [
                  'Certificado expirado ou ausente',
                  'falta de renovação/instalação',
                  'certificados no cliente e no gateway',
                ],
                [
                  'Não conecta de uma rede específica',
                  'rede do usuário bloqueia portas/protocolos (hotel, operadora)',
                  'tentar outra rede; SSL VPN na 443',
                ],
                [
                  'Conecta, mas sem acesso a sistemas',
                  '**rotas**, DNS, firewall interno, regras por grupo',
                  'rotas do cliente, DNS e logs do firewall',
                ],
                [
                  'Conecta, mas lento',
                  'link do usuário, túnel total, MTU, gateway saturado',
                  'testes de velocidade, MTU, carga do concentrador',
                ],
                [
                  'Conflito de rede',
                  'rede doméstica usa a **mesma faixa** da empresa',
                  'IP local e sub-redes corporativas',
                ],
                [
                  'Queda frequente',
                  'Wi-Fi do usuário, suspensão, timeouts',
                  'logs do cliente e do gateway',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Diagnóstico no cliente (LEITURA). Valores FICTÍCIOS.\n# Windows:   ipconfig /all    route print    nslookup erp.empresa.local    Test-NetConnection erp.empresa.local -Port 443\n# Linux/Mac: ip a / ifconfig  ip route       dig erp.empresa.local\n\n# Sinais para interpretar:\n#  - A interface da VPN aparece com IP da faixa de VPN (ex.: 10.99.0.15)?\n#  - Há rotas para as redes corporativas apontando para a interface da VPN?\n#  - O DNS usado para o domínio interno é o corporativo (ex.: 10.20.40.10)?\n#  - O IP local de casa (ex.: 192.168.1.20/24) conflita com alguma faixa corporativa?',
              legenda:
                'Essas quatro perguntas resolvem a **maioria dos casos "conectou, mas não acessa"**.',
            },
          ],
        },
        {
          titulo: 'Site-to-site',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em **VPN site-to-site**, os dois gateways negociam (**IKE**) **parâmetros de segurança** e **redes de interesse** (quais sub-redes passam pelo túnel). Falhas comuns: **chaves/segredos diferentes**, **propostas de criptografia incompatíveis**, **sub-redes definidas de forma diferente nos dois lados**, **NAT no meio**, **relógios** e **rotas** ausentes. O túnel pode estar **"up"** e ainda assim **sem tráfego**, por **rota** ou **firewall**.',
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
          titulo: 'Roteiro: "não consigo usar a VPN"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o sintoma',
                  texto: 'Não conecta? Conecta e não acessa? Está lenta?',
                },
                {
                  titulo: 'Confirme a internet do usuário',
                  texto: 'Sem internet, nada de VPN; tente outra rede/hotspot.',
                },
                {
                  titulo: 'Confirme a conta e o MFA',
                  texto: 'Conta ativa, senha atual, método de MFA registrado.',
                },
                { titulo: 'Confira o cliente', texto: 'Versão, certificado, hora do dispositivo.' },
                {
                  titulo: 'Veja o gateway',
                  texto: 'Logs de autenticação, licença, capacidade, política do grupo.',
                },
                {
                  titulo: 'Se conecta: verifique IP, rotas e DNS',
                  texto: 'Interface VPN, rotas corporativas, DNS interno.',
                },
                {
                  titulo: 'Teste o acesso ao destino',
                  texto: '`Test-NetConnection` na porta; regras por grupo.',
                },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Horário, usuário, rede de origem, mensagem e o que foi testado.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Conflito de faixas (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Detectar sobreposição entre a rede local do usuário e as redes corporativas (dados FICTÍCIOS)\nimport ipaddress\n\ncorporativas = ["10.20.0.0/16", "192.168.1.0/24", "172.16.0.0/12"]\nlocal_usuario = ipaddress.ip_network("192.168.1.0/24")\n\nconflitos = [r for r in corporativas if ipaddress.ip_network(r).overlaps(local_usuario)]\nprint("Conflitos:", conflitos)\n# Se há conflito, o computador trata o destino como LOCAL e não envia pelo túnel.\n# Soluções: renumerar a rede corporativa (longo prazo), ajustar a rede do usuário, ou NAT na VPN.',
              legenda:
                'Uma das causas mais comuns (e mais difíceis de notar) de **"conecta, mas não acessa"**.',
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
                ['MFA obrigatório', 'reduz o risco de credenciais roubadas'],
                ['Acesso por grupo/aplicação (menor privilégio)', 'evita "rede toda aberta"'],
                ['Verificação de postura do dispositivo', 'só máquinas conformes'],
                ['Gateways redundantes e monitorados', 'continuidade'],
                ['Logs e alertas de acesso anômalo', 'detecção'],
                ['Planejar faixas sem sobreposição', 'evitar conflitos'],
                ['Atualizar clientes e gateways', 'correções de segurança'],
                ['Documentar o modelo (túnel total/split)', 'suporte consistente'],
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
                'Com o **trabalho remoto**, a VPN passou a ser **um dos serviços mais críticos** do suporte. Saber **separar problema do usuário, do gateway, de DNS e de política** reduz o tempo de atendimento e **evita "reinstalar o cliente" como solução única**.',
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
              texto: '**VPN sem MFA**, dependente só de senha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acesso amplo**: qualquer usuário alcança qualquer rede.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar contas/credenciais de VPN.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar atualizações** do gateway (alvo frequente de ataques).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Split tunneling sem proteção de endpoint.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Liberar exceções por "urgência"** sem processo.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Gateway único**, sem redundância.' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**A VPN é porta de entrada.** Vulnerabilidades em gateways VPN são muito exploradas. Manter **atualizações**, **MFA**, **logs** e **menor privilégio** é essencial; reporte à segurança qualquer acesso anômalo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário conectava à VPN, mas **não abria o sistema interno**. `ipconfig` mostrou **DNS de casa** nos resolvers do domínio interno. Havia um **perfil antigo** com **split-DNS desativado**. Atualizado o cliente e a política, o **DNS corporativo** passou a ser usado e o sistema **abriu**. O suporte resolveu **sem mexer no gateway**, só lendo **IP, rotas e DNS**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: IKE, ESP e MTU',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **IPsec**, o **IKE** (fase 1 e fase 2, ou **IKEv2**) **autentica** as partes (chave pré-compartilhada ou certificados) e **negocia** algoritmos e chaves; o **ESP** **encapsula e criptografa** os pacotes (modo **túnel** ou **transporte**). Quando há **NAT** no caminho, usa-se **NAT-T** (encapsulamento em **UDP 4500**). O **encapsulamento** acrescenta **bytes** aos pacotes: se o **MTU** efetivo for menor que o pacote, ocorre **fragmentação** ou **descarte**, causando o clássico sintoma de **"alguns sites abrem, outros não"** e **transferências que travam**; a solução é **ajustar MTU/MSS**. **SSL VPN** encapsula em **TLS/TCP** (ou DTLS/UDP, mais rápido). **ZTNA** (*Zero Trust Network Access*) substitui a VPN tradicional por **acesso por aplicação**, verificando **identidade, dispositivo e contexto** a cada sessão, sem expor a rede inteira. **Perfect Forward Secrecy** garante que **chaves de sessão** não sejam recuperadas se a chave de longo prazo vazar. **Dead Peer Detection** e **keepalives** detectam túneis mortos. Em **nuvem**, **gateways VPN** e **interconexões dedicadas** ligam redes corporativas a VPCs/VNets. Os detalhes variam por fabricante; consulte a documentação e o time de segurança.',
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
                ['Tipos', 'acesso remoto x site-to-site'],
                ['Tecnologias', 'IPsec, SSL VPN (443), WireGuard'],
                ['Túnel total x split', 'tudo pelo túnel x só o corporativo'],
                ['Conectou e não acessa', 'rotas, DNS, firewall, conflito de faixas'],
                ['MFA', 'obrigatório'],
                ['MTU', 'causa "alguns sites abrem e outros não"'],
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
                  'Qual a diferença entre VPN de acesso remoto e site-to-site?',
                  'a de acesso remoto conecta um usuário à rede; a site-to-site interliga duas redes',
                ],
                [
                  'O que é split tunneling?',
                  'enviar pelo túnel apenas o tráfego destinado às redes corporativas',
                ],
                [
                  'Quais verificações resolvem "conectou, mas não acessa"?',
                  'IP da VPN, rotas para as redes corporativas, DNS interno e conflito de faixas',
                ],
                [
                  'Por que o MTU causa problemas em VPN?',
                  'porque o encapsulamento aumenta o pacote e pode causar fragmentação ou descarte',
                ],
                [
                  'Por que exigir MFA na VPN?',
                  'porque reduz o risco de acesso com credenciais roubadas',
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
                'Próxima aula: **Segmentação, DMZ e Zero Trust**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
