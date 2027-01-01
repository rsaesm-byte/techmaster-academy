import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m04.a03',
  resumo:
    'Monitoramento e alertas de rede: disponibilidade, capacidade, qualidade, erros, ambiente, SNMP polling e traps, syslog, NetFlow sFlow, APIs, Zabbix PRTG Nagios SolarWinds, limites e histerese, alertas acionáveis, priorização, linha de base, tendências, painéis, ruído, dependências.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Enxergar a rede antes do usuário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Monitorar** a rede é **medir continuamente** seu estado para **detectar falhas cedo**, **entender desempenho** e **planejar capacidade**. O que se mede: **disponibilidade** (o equipamento responde?), **capacidade** (CPU, memória, banda, portas), **qualidade** (latência, **jitter**, perda), **erros** (CRC, descartes, *flapping*) e **ambiente** (temperatura, energia/nobreak). Sem monitoramento, a equipe **descobre os problemas pelo telefone**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **painel de um avião**: muitos instrumentos, mas o piloto olha **os importantes** e **confia em alarmes** para **o que foge do normal**. Se o painel **apitasse o tempo todo**, o piloto **desligaria o som**, e **perderia o aviso real**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Exemplo de métrica', 'Por que importa'],
              linhas: [
                [
                  'Disponibilidade',
                  'ping/SNMP, estado do link e do equipamento',
                  'saber o que está fora',
                ],
                ['Capacidade', 'uso de banda, CPU, memória, portas livres', 'planejar crescimento'],
                ['Qualidade', 'latência, jitter, perda', 'voz, vídeo e aplicações sensíveis'],
                [
                  'Erros',
                  'CRC, descartes, flaps, retransmissões',
                  'problemas físicos e de congestionamento',
                ],
                ['Ambiente', 'temperatura, energia, nobreak', 'causas de quedas'],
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
          titulo: 'Tecnologias de coleta',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tecnologia', 'Como funciona', 'Uso'],
              linhas: [
                [
                  'SNMP (polling)',
                  'a ferramenta **consulta** o equipamento periodicamente',
                  'métricas de interface, CPU, memória',
                ],
                [
                  'SNMP traps/informs',
                  'o equipamento **avisa** eventos',
                  'quedas de link, reinícios',
                ],
                ['Syslog', 'equipamentos enviam **mensagens de log**', 'eventos e diagnóstico'],
                [
                  'NetFlow/sFlow/IPFIX',
                  'resumo dos **fluxos** de tráfego',
                  'quem consome a banda, picos, segurança',
                ],
                [
                  'APIs/telemetria (streaming)',
                  'dados frequentes e estruturados',
                  'ambientes modernos e nuvem',
                ],
                ['Sondas sintéticas', 'testam serviços como o usuário', 'experiência real'],
              ],
              legenda:
                'Prefira **SNMPv3** (autenticação e criptografia). **SNMPv1/v2c** usam "community strings" em texto claro.',
            },
            {
              tipo: 'texto',
              texto:
                'Ferramentas como **Zabbix, PRTG, Nagios e SolarWinds** reúnem **coleta, armazenamento, gráficos e alertas**. O mais importante é **o que medir e como alertar**, não a marca.',
            },
          ],
        },
        {
          titulo: 'Alertas bons',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'O que significa'],
              linhas: [
                ['Acionáveis', 'dizem **o que fazer** e **onde olhar**'],
                ['Com limites (threshold) e **histerese**', 'evitam oscilar entre alerta/normal'],
                ['Priorizados', 'crítico, aviso, informação'],
                [
                  'Com contexto e dependências',
                  'se o **core** cai, **não** alertar 200 equipamentos atrás dele',
                ],
                ['Com dono e escalonamento', 'alguém responde; se não, sobe'],
                ['Revisados', 'alertas ruidosos são ajustados ou removidos'],
              ],
              legenda:
                'O **ruído** é o maior inimigo do monitoramento: **alerta ignorado** é **alerta que não existe**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Alerta com histerese e persistência (dados FICTÍCIOS)\n# Evita disparar por picos curtos e evita "piscar" perto do limite.\namostras = [72, 78, 91, 93, 92, 94, 88, 86, 84, 70]   # uso de banda (%) a cada minuto\nLIMITE_ALERTA = 90      # dispara acima de 90%\nLIMITE_NORMAL = 80      # só volta ao normal abaixo de 80% (histerese)\nPERSISTENCIA = 3        # exige 3 amostras seguidas acima do limite\n\nem_alerta, acima = False, 0\nfor i, v in enumerate(amostras):\n    acima = acima + 1 if v > LIMITE_ALERTA else 0\n    if not em_alerta and acima >= PERSISTENCIA:\n        em_alerta = True;  print(f"min {i}: ALERTA (uso {v}%)")\n    elif em_alerta and v < LIMITE_NORMAL:\n        em_alerta = False; print(f"min {i}: NORMALIZADO (uso {v}%)")',
              legenda:
                '**Persistência** e **histerese** reduzem muito o ruído. Valores fictícios; calibre com a **linha de base** real.',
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
          titulo: 'Roteiro: montar o monitoramento de uma filial',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste o que é crítico',
                  texto: 'Link WAN, firewall, switch core da filial, APs, nobreak.',
                },
                {
                  titulo: 'Defina os sinais',
                  texto: 'Disponibilidade, banda, perda/latência, erros, energia.',
                },
                {
                  titulo: 'Meça a linha de base',
                  texto: 'Como é o normal por hora do dia e dia da semana?',
                },
                {
                  titulo: 'Configure limites e persistência',
                  texto: 'Aviso e crítico, com histerese.',
                },
                {
                  titulo: 'Defina dependências',
                  texto: 'WAN cai → suprimir alertas dos equipamentos locais.',
                },
                {
                  titulo: 'Crie o painel mínimo',
                  texto: 'Estado geral, links, alertas abertos, capacidade.',
                },
                { titulo: 'Defina dono e escalonamento', texto: 'Quem recebe e para quem sobe.' },
                {
                  titulo: 'Teste e revise em 30 dias',
                  texto: 'Simule uma queda e ajuste o ruído.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Leitura de um painel (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Painel FICTÍCIO - Filial Campinas\n  Link WAN principal ..... UP   uso 64%   latência 22 ms   perda 0,0%\n  Link WAN backup ........ UP   uso  3%   latência 48 ms   perda 0,1%\n  Firewall (HA) .......... UP   CPU 35%   sessões 18k\n  Switch core SW-CMP-01 .. UP   porta Gi1/0/48 (uplink): CRC +120 nas últimas 24h   <- ATENÇÃO\n  APs .................... 14/14 UP   maior utilização de canal: 71%\n  Nobreak ................ Em bateria desde 08:02 (queda de energia)               <- CRÍTICO\n\nLeitura:\n  - A energia caiu e o nobreak está sustentando; há prazo limitado: acionar o responsável predial/energia.\n  - O uplink apresenta erros crescentes: agendar inspeção física da fibra/módulo.\n  - O restante está saudável.',
              legenda:
                'Um bom painel **responde em segundos** "está tudo bem?" e **aponta o que exige ação**. Dados fictícios.',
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
                [
                  'Monitorar serviços e usuários, não só equipamentos',
                  'o que importa é a experiência',
                ],
                ['Manter inventário e topologia atualizados', 'alertas com contexto'],
                ['Usar SNMPv3 e restringir o acesso da ferramenta', 'segurança'],
                ['Guardar histórico (tendências)', 'planejar capacidade'],
                ['Alertas de mudança de configuração', 'rastreabilidade'],
                ['Monitorar o próprio monitoramento', 'e se a ferramenta parar?'],
                ['Revisões periódicas de alertas', 'menos ruído'],
                ['Integrar com o ITSM', 'chamado automático e histórico'],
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
                'Times maduros **sabem do problema antes do usuário**. Quem entende **métricas, limites, dependências e linha de base** ajuda a **reduzir o tempo de detecção e de resolução**, além de subsidiar **decisões de investimento** com dados ("a banda do link chega a 90% às terças").',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Alertar tudo**: ruído e fadiga.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Limites sem linha de base.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só monitorar disponibilidade** (ping ok não significa serviço ok).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**SNMP v1/v2c com "public"** aberto.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem dependências**: avalanche de alertas num incidente.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Alertas sem dono.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar poucos dados**: sem histórico não há tendência.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ferramentas de monitoramento têm credenciais poderosas.** Proteja-as (menor privilégio, SNMPv3, rede de gerência) e **monitore o acesso a elas**: são alvo atraente para atacantes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filial reclamava de **"internet lenta" todo dia às 16h**. O gráfico de banda mostrou **saturação do link** causada por **atualizações automáticas** em dezenas de máquinas. Com **QoS**, **janela de atualização** e **cache local**, o problema **acabou**. Sem **histórico**, a discussão seria "acho que" contra "não é comigo". **Dados** mudaram a conversa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: MIBs, OIDs e amostragem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **SNMP**, cada métrica é um **OID** (identificador) definido em uma **MIB**. **Contadores** (ex.: `ifInOctets`) **crescem continuamente**; a ferramenta calcula a **taxa** pela diferença entre duas leituras (e trata **overflow**). **Contadores de 64 bits** (`ifHCInOctets`) são necessários em links rápidos. A **frequência de coleta** é um compromisso: coletas muito espaçadas **escondem picos** curtos (microbursts), e coletas muito frequentes **sobrecarregam** equipamentos e armazenamento. **Médias** escondem extremos; use **máximos e percentis** (p95/p99) para **capacidade**. O **NetFlow** agrega fluxos (origem, destino, portas, bytes) e revela **quem consome banda**; o **sFlow** usa **amostragem** de pacotes. **Syslog** tem **severidades** (0 emergência ... 7 depuração). **Correlação de eventos** e **supressão por dependência** reduzem ruído; **detecção de anomalias** (baseada em padrões históricos) ajuda a achar desvios sutis. **Monitoramento sintético** e **DEM** (monitoramento da experiência digital) medem o que o usuário sente, inclusive **Wi-Fi e last mile**. Em **nuvem**, **métricas nativas** e **logs** são coletados por APIs. **Observabilidade** combina **métricas, logs e traces**. Defina **SLOs** e **indicadores** para orientar quais alertas realmente importam.',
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
                ['O que medir', 'disponibilidade, capacidade, qualidade, erros, ambiente'],
                ['Coleta', 'SNMP (v3), syslog, NetFlow/sFlow, APIs, sondas'],
                ['Alerta bom', 'acionável, com histerese, dono e dependências'],
                ['Linha de base', 'o normal por hora/dia'],
                ['Histórico', 'tendências e capacidade'],
                ['Segurança', 'proteger a ferramenta'],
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
                  'O que é histerese num alerta?',
                  'usar limites diferentes para disparar e para normalizar, evitando oscilações',
                ],
                [
                  'Por que configurar dependências entre equipamentos?',
                  'para não gerar uma avalanche de alertas quando o equipamento central cai',
                ],
                [
                  'Qual a diferença entre polling e trap no SNMP?',
                  'no polling a ferramenta consulta o equipamento; no trap o equipamento envia o aviso',
                ],
                [
                  'Por que a linha de base é importante?',
                  'para calibrar limites e reconhecer o que é anormal',
                ],
                ['Por que preferir SNMPv3?', 'porque oferece autenticação e criptografia'],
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
                'Próxima aula: **Redundância, continuidade e operadoras**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
