import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m03.a03',
  resumo:
    'Firewall, proxy e NAT: filtragem por origem destino porta, stateful, NGFW, aplicação, usuário, regras em ordem, bloqueio implícito, ACL, zonas, proxy explícito e transparente, PAC, categorias, autenticação, cache, NAT estático dinâmico PAT, port forwarding, inspeção TLS, logs, diagnóstico de bloqueios.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Guardas, intermediários e tradutores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **firewall** filtra o tráfego por **origem, destino, porta e aplicação**, aplicando uma **política** entre **zonas** (interna, DMZ, internet). Os **NGFW** (*next-generation*) também **identificam aplicações e usuários**, inspecionam **ameaças** e **conteúdo**. O **proxy** é um **intermediário para a navegação web**: aplica **categorias**, **autenticação** e **cache**. O **NAT** **traduz** endereços privados em públicos na saída, permitindo que **muitos dispositivos** compartilhem **poucos IPs** públicos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **empresa com portaria**: o **firewall** é o **segurança** que confere **quem entra e sai**, por qual porta e para quê; o **proxy** é o **assistente** que **vai buscar as coisas na internet por você** e recusa o que é proibido; o **NAT** é a **central telefônica**: todos ligam para fora com **o mesmo número público**, e a central **sabe a qual ramal** devolver cada resposta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Função principal', 'Exemplos de controle'],
              linhas: [
                [
                  'Firewall',
                  'filtrar e inspecionar tráfego',
                  'regras por zona, porta, app, usuário',
                ],
                ['Proxy web', 'controlar e otimizar navegação', 'categorias, autenticação, cache'],
                ['NAT', 'traduzir endereços', 'PAT (muitos para um), NAT estático (um para um)'],
                ['IPS/antimalware/filtro de URL', 'prevenir ameaças', 'assinaturas, reputação'],
                ['VPN no firewall', 'acesso remoto e site-to-site', 'túneis criptografados'],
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
          titulo: 'Regras: ordem, estado e bloqueio implícito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As regras de firewall são avaliadas **em ordem**: a **primeira que casa** é aplicada, e **no final há um bloqueio implícito** ("o que não foi permitido é negado"). Firewalls **stateful** acompanham as **conexões**: se a saída foi permitida, a **resposta** é liberada automaticamente. Por isso, **a ordem das regras importa** e uma regra ampla no topo pode **anular** as específicas abaixo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Política FICTÍCIA (zona Usuários -> Internet), avaliada de cima para baixo:\n  1. PERMITIR  Usuários -> Internet   app=web-browsing,ssl      usuário=autenticado\n  2. NEGAR     Usuários -> Internet   categoria=malware/phishing\n  3. PERMITIR  Usuários -> DNS-interno  porta=53\n  4. NEGAR     qualquer -> qualquer    (bloqueio implícito, registrar)\n\nProblema típico: uma regra 0 "PERMITIR qualquer -> qualquer" no topo anula tudo abaixo.\nBoa prática: regras mais específicas antes das gerais; remover regras obsoletas; registrar negações.',
              legenda:
                'Conceito apenas; a sintaxe e o modelo (zonas, objetos, grupos) **variam por fabricante**.',
            },
          ],
        },
        {
          titulo: 'NAT e proxy',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como funciona', 'Uso e cuidados'],
              linhas: [
                [
                  'PAT / NAT de saída',
                  'muitos IPs privados compartilham um IP público, distinguidos por porta',
                  'acesso à internet; limita portas por IP',
                ],
                [
                  'NAT estático',
                  'um IP privado ↔ um IP público fixo',
                  'publicar servidores (com firewall!)',
                ],
                [
                  'Port forwarding',
                  'porta pública → host/porta interna',
                  'exposição de serviços; reduzir ao mínimo',
                ],
                [
                  'Proxy explícito',
                  'navegador configurado (ou PAC)',
                  'exige configuração; mais controle',
                ],
                [
                  'Proxy transparente',
                  'tráfego desviado sem configurar o cliente',
                  'menos atrito; HTTPS exige cuidado',
                ],
              ],
            },
            {
              tipo: 'texto',
              texto:
                'A **inspeção TLS** faz o firewall/proxy **abrir o HTTPS** para inspecionar, **reemitindo** o certificado com uma **CA corporativa**. Exige **instalar essa CA** nos dispositivos, e gera **erros de certificado** em aplicativos que **fixam certificado** (*pinning*) ou em dispositivos sem a CA. Há **exceções** por privacidade e regulação (bancos, saúde).',
            },
          ],
        },
        {
          titulo: 'Sintomas de bloqueio e onde olhar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Como confirmar'],
              linhas: [
                [
                  'Site ou porta específica não abre',
                  'regra/categoria bloqueando',
                  'log do firewall/proxy pela origem e destino',
                ],
                [
                  'Funciona por IP, não pelo nome',
                  'DNS ou filtro de DNS',
                  '`nslookup`, logs de DNS',
                ],
                [
                  'Erro de certificado ao navegar',
                  'inspeção TLS sem a CA no dispositivo',
                  'cadeia do certificado apresentado',
                ],
                [
                  'Aplicativo falha, navegador funciona',
                  'porta/protocolo não liberado, pinning',
                  'portas usadas pelo app e logs',
                ],
                [
                  'Lento para tudo',
                  'proxy/firewall sobrecarregado, saída saturada',
                  'métricas do equipamento e do link',
                ],
                [
                  'Servidor publicado inacessível',
                  'NAT/regra/rota de retorno',
                  'NAT, regra de entrada e rota',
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
          titulo: 'Roteiro: "não consigo acessar um site ou sistema"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina origem e destino',
                  texto: 'Quem (IP/usuário), para onde (nome, IP, porta) e quando.',
                },
                {
                  titulo: 'Teste a conectividade básica',
                  texto: 'Gateway, DNS, internet em geral.',
                },
                {
                  titulo: 'Teste a porta de destino',
                  texto: '`Test-NetConnection destino -Port N`: TCP fecha? recusa? sem resposta?',
                },
                {
                  titulo: 'Compare com outro usuário/rede',
                  texto: 'A diferença aponta a política (grupo, zona, categoria).',
                },
                {
                  titulo: 'Procure nos logs do firewall/proxy',
                  texto: 'Regra aplicada, ação, motivo e categoria.',
                },
                {
                  titulo: 'Verifique NAT e rotas',
                  texto: 'Tradução correta e caminho de retorno.',
                },
                {
                  titulo: 'Solicite liberação pelo processo',
                  texto: 'Com justificativa, escopo e prazo.',
                },
                {
                  titulo: 'Valide e registre',
                  texto: 'Acesso restabelecido e alteração documentada.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Teste de porta (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Teste de conectividade TCP (LEITURA). Destino FICTÍCIO.\nTest-NetConnection -ComputerName sistema.empresa.local -Port 443\n\n# Resultado esperado (exemplo):\n#   ComputerName     : sistema.empresa.local\n#   RemoteAddress    : 10.20.40.15\n#   RemotePort       : 443\n#   TcpTestSucceeded : True        <- conectou\n#\n# Interpretações comuns:\n#   TcpTestSucceeded False + ping ok   -> porta bloqueada ou serviço parado (ver firewall e servidor)\n#   Falha já na resolução do nome       -> problema de DNS\n#   Conexão recusada imediatamente      -> serviço não escuta naquela porta ("reset")\n#   Tempo esgotado (sem resposta)       -> provável bloqueio silencioso (drop) no caminho',
              legenda:
                'Diferenciar **"recusada"** de **"sem resposta"** ajuda a separar **serviço parado** de **bloqueio de firewall**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de política',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Menor privilégio: só o necessário', 'reduz a superfície'],
                ['Regras por objeto/grupo e documentadas', 'manutenção'],
                ['Revisão periódica de regras', 'remove obsoletas'],
                ['Registrar negações e eventos relevantes', 'investigação'],
                ['Separar zonas (usuários, servidores, DMZ, visitantes)', 'contenção'],
                ['Inspeção TLS com exceções planejadas', 'equilíbrio segurança/privacidade'],
                ['Alta disponibilidade do firewall', 'continuidade'],
                ['Mudanças com janela e reversão', 'evitar quedas'],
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
                'Boa parte dos chamados "**não acessa**" é **política de firewall/proxy**. Quem **identifica origem, destino, porta e regra**, e **solicita a liberação com justificativa**, acelera o atendimento e **protege o ambiente**, em vez de pedir "libera tudo".',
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
              texto: '**Regra "any-any"** para resolver rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pedir liberação sem justificativa, origem e destino.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Publicar servidor com NAT estático sem firewall e sem atualização.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras antigas acumuladas** que ninguém entende.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar a inspeção/bloqueio** para "testar".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar logs**: a resposta está neles.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudar regras sem janela** e sem reversão.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Firewall é controle crítico.** Nunca peça (ou faça) liberações amplas por pressão. Siga o processo: **justificativa, escopo mínimo, prazo e aprovação**. Uma exceção mal feita pode abrir a porta para um ataque.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um fornecedor precisava acessar **um servidor interno**. Em vez de um "libera tudo", o processo definiu **IP de origem**, **porta 443**, **destino único** e **validade de 30 dias**, com **registro** e **MFA** na VPN. Ao fim do prazo, a **regra foi removida automaticamente**. Acesso **mínimo e temporário** atendeu o negócio e **manteve a segurança**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tabelas de estado, NGFW e assimetria',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um firewall **stateful** mantém uma **tabela de conexões** (origem, destino, portas, estado); pacotes de **retorno** correspondem a entradas existentes. **Rotas assimétricas** (ida por um caminho, volta por outro) **quebram** essa lógica: o firewall vê só parte da conexão e **descarta**. Em **cluster/HA**, as tabelas são **sincronizadas** para que a falha de um nó **não derrube conexões**. O **NGFW** identifica aplicações por **assinaturas e comportamento** (App-ID), associa **usuário** ao IP (integração com AD) e aplica **IPS, antimalware, filtragem de URL e sandbox**. Com **TLS 1.3 e ECH**, a **inspeção** tem limites e exige outras abordagens (DNS, reputação, agentes no endpoint). O **NAT** altera cabeçalhos e pode **quebrar protocolos** que embutem IPs (com ALGs para ajudar), e o **CGNAT** das operadoras complica conexões de entrada. **Proxy reverso** e **balanceadores** protegem e distribuem tráfego para servidores publicados; **WAF** inspeciona HTTP contra ataques de aplicação. **SASE/SSE** levam firewall e proxy para a **nuvem**, com política aplicada onde o usuário estiver. **Logs** devem ir ao **SIEM**, com **retenção** adequada. Use a documentação do seu fabricante e o processo de mudanças da organização.',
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
                ['Firewall', 'regras em ordem; primeira que casa vale; bloqueio implícito'],
                ['Stateful', 'retorno da conexão liberado automaticamente'],
                ['Proxy', 'navegação com categorias, autenticação, cache'],
                ['NAT', 'PAT (muitos→um), estático (um→um)'],
                ['Inspeção TLS', 'exige CA corporativa nos dispositivos'],
                ['Diagnóstico', 'origem, destino, porta, regra, logs'],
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
                  'Por que a ordem das regras de firewall importa?',
                  'porque a primeira regra que casa é a aplicada, e uma ampla no topo pode anular as demais',
                ],
                [
                  'O que é o bloqueio implícito?',
                  'a negação final de tudo o que não foi explicitamente permitido',
                ],
                [
                  'Para que serve o NAT de saída (PAT)?',
                  'permitir que muitos dispositivos privados compartilhem poucos IPs públicos',
                ],
                [
                  'O que a inspeção TLS exige dos dispositivos?',
                  'a instalação da CA corporativa para confiar nos certificados reemitidos',
                ],
                [
                  'Como separar serviço parado de bloqueio de firewall?',
                  'pelo comportamento: conexão recusada indica serviço parado; sem resposta indica possível bloqueio',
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
                'Próxima aula: **VPN: acesso remoto seguro**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
