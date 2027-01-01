import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m04.a04',
  resumo:
    'Redundância, continuidade e operadoras: links redundantes de operadoras distintas, caminhos físicos diferentes, HA de firewalls e switches, HSRP VRRP, stack, energia nobreak gerador, rotas de cabeamento, RTO RPO, plano de continuidade, circuitos e contratos, SLA, abertura de chamado com operadora, escalonamento, testes de failover.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Nenhum ponto único de falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **redundância** elimina **pontos únicos de falha (SPOF)**: se um componente falha, **outro assume**. Ela existe em várias camadas: **links** (duas operadoras, com **caminhos físicos distintos**), **equipamentos** (pares de firewalls, switches e roteadores em **HA**, **HSRP/VRRP**, *stack*), **energia** (nobreak/UPS, gerador, circuitos independentes) e **caminhos** (cabeamento e fibras por **rotas separadas**). A redundância só **vale** se for **testada** e se **realmente independente**: dois links da **mesma operadora** pela **mesma caixa na rua** são **um só**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Redundância é como ter **duas saídas de emergência** em um prédio, **em lados opostos**. Se as duas saem **para o mesmo corredor**, um incêndio **bloqueia ambas**. E se **nunca ensaiou a evacuação**, não sabe se **a porta abre**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Redundância típica', 'Pergunta crítica'],
              linhas: [
                [
                  'Link WAN/internet',
                  'duas operadoras, entradas/rotas distintas',
                  'os caminhos físicos realmente divergem?',
                ],
                [
                  'Firewall/roteador',
                  'par em **HA** (ativo/ativo ou ativo/standby)',
                  'o failover foi testado? sessões sincronizadas?',
                ],
                ['Switches', 'stack/MLAG/agregação de links', 'uplinks em switches diferentes?'],
                ['Gateway', '**HSRP/VRRP** (IP virtual)', 'prioridades e preempção corretas?'],
                ['Energia', 'nobreak + gerador + circuitos distintos', 'autonomia e manutenção?'],
                ['Site/datacenter', 'site secundário/DR', 'RTO/RPO atendidos?'],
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
          titulo: 'RTO, RPO e plano de continuidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **RTO** (*Recovery Time Objective*) é o **tempo máximo aceitável** para restabelecer um serviço; o **RPO** (*Recovery Point Objective*) é a **perda máxima de dados** aceitável. Eles são **definidos pelo negócio** por sistema e **guiam** o nível de redundância e o custo. O **plano de continuidade** descreve **quem faz o quê**, **contatos**, **ordem de restauração**, **critérios de acionamento** do plano de contingência e **comunicação**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Implicação técnica típica'],
              linhas: [
                ['RTO de minutos', 'redundância ativa, failover automático'],
                ['RTO de horas', 'standby com ativação manual, backups rápidos'],
                ['RPO de zero', 'replicação síncrona'],
                ['RPO de horas', 'backups e replicação assíncrona'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Teste o failover** periodicamente, em janela controlada, e **meça o tempo real**. Um plano que nunca foi testado **é uma hipótese**, não uma garantia.',
            },
          ],
        },
        {
          titulo: 'Relacionamento com operadoras',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                [
                  'Manter **circuitos, IDs de contrato, contatos e escalonamento** documentados',
                  'abrir chamados rapidamente',
                ],
                ['Conhecer o **SLA** (disponibilidade, tempo de reparo)', 'saber o que cobrar'],
                [
                  'Abrir chamado com **evidências** (horário, testes, IPs, traceroute, logs)',
                  'evita o "está tudo bem aqui"',
                ],
                ['Registrar **protocolo** e tempos de cada contato', 'cobrança e histórico'],
                ['Testar com a operadora (loopback, medições)', 'isolar o problema'],
                [
                  'Exigir **RFO** (relatório de causa raiz) em incidentes graves',
                  'aprendizado e eventual compensação',
                ],
                ['Revisar **contratos** e caminhos físicos periodicamente', 'evitar surpresas'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Modelo de abertura de chamado à operadora (FICTÍCIO):\n  Cliente/Circuito: Empresa X / ID CIRC-12345 (link principal, filial Campinas)\n  Início do problema: 10/01/2027 09:47   Escopo: indisponibilidade total do link\n  Testes realizados: link físico do roteador DOWN; cabo/módulo trocados; loopback local OK;\n                     roteador da operadora (CPE) sem luz de portadora; outro link da filial funciona.\n  Impacto: 120 usuários em contingência (link de backup em uso); sistemas críticos afetados: ERP (lento).\n  Solicitação: análise de rede de acesso e previsão de reparo; acionar técnico de campo se necessário.\n  Contato de plantão: Nome / telefone (24x7).',
              legenda:
                '**Evidências claras** aceleram o atendimento e **reduzem o tempo de ida e volta** com a operadora.',
            },
          ],
        },
        {
          titulo: 'Energia: o "link" esquecido',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos incidentes de rede são, na verdade, **incidentes de energia**. **Nobreaks** têm **autonomia limitada** e **baterias que envelhecem**; **geradores** precisam de **manutenção e combustível**; **circuitos** devem ser **independentes** (A e B). Em racks críticos, **PDUs duplas** e **fontes redundantes** nos equipamentos protegem contra falhas de um dos lados. A **sala técnica** também precisa de **refrigeração** e **monitoramento ambiental**.',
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
          titulo: 'Roteiro: link principal caiu (com redundância)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme a queda e o escopo',
                  texto: 'Link principal DOWN? Usuários afetados? Failover ocorreu?',
                },
                {
                  titulo: 'Valide o link de backup',
                  texto: 'Assumiu? Capacidade suficiente? Aplicações críticas priorizadas?',
                },
                {
                  titulo: 'Comunique',
                  texto: 'Aviso aos usuários e gestores: impacto e previsão.',
                },
                {
                  titulo: 'Colete evidências',
                  texto: 'Estado do roteador, luz do CPE, testes, horário.',
                },
                {
                  titulo: 'Abra chamado com a operadora',
                  texto: 'Circuito, testes e impacto; registre o protocolo.',
                },
                {
                  titulo: 'Aplique o contorno de negócio',
                  texto: 'Priorizar ERP/voz; pausar cargas pesadas.',
                },
                {
                  titulo: 'Acompanhe e valide o retorno',
                  texto: 'Testar o link; planejar o retorno do tráfego (failback).',
                },
                {
                  titulo: 'Pós-incidente',
                  texto: 'RFO, ajustes em políticas e melhoria do plano.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade do backup (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# O link de backup aguenta o tráfego crítico? (dados FICTÍCIOS)\nbackup_mbps = 100\ntrafego_medio = {"ERP": 25, "Voz": 6, "Video-conferencia": 40, "Atualizacoes": 60, "Navegacao": 45}\ncriticos = ["ERP", "Voz", "Video-conferencia"]\n\ntotal = sum(trafego_medio.values())\ntotal_criticos = sum(trafego_medio[a] for a in criticos)\nprint(f"Total: {total} Mbps | Críticos: {total_criticos} Mbps | Backup: {backup_mbps} Mbps")\nif total > backup_mbps:\n    print("Backup NÃO comporta tudo: aplicar QoS/priorização e pausar atualizações e navegação pesada")\nif total_criticos > backup_mbps:\n    print("Backup nem comporta o crítico: rever contrato/capacidade")',
              legenda:
                'Se o **link de backup** é menor que o principal, **a política de priorização (QoS)** precisa estar **pronta e testada**. Dados fictícios.',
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
                ['Mapear pontos únicos de falha', 'priorizar investimento'],
                ['Operadoras e caminhos realmente distintos', 'independência real'],
                ['Testes de failover programados', 'confiança'],
                ['QoS e política para o cenário de contingência', 'proteger o crítico'],
                ['Manutenção de nobreaks e geradores', 'evita surpresas'],
                ['Documentação e contatos atualizados', 'resposta rápida'],
                ['Exercícios do plano de continuidade', 'prontidão'],
                ['Revisão pós-incidente com melhorias', 'evolução'],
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
                'Durante uma queda, o que separa um **susto** de uma **crise** é a **preparação**: redundância testada, contatos prontos e comunicação clara. Quem domina **continuidade e relacionamento com operadoras** pode crescer para **gestão de infraestrutura** e **riscos**.',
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
                '**Dois links da mesma operadora** e mesma rota física, vendidos como redundância.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Failover nunca testado** ou que só funciona "no papel".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Backup sem capacidade** para o tráfego crítico.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Energia ignorada**: nobreak com bateria vencida.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Contatos e contratos desatualizados.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Abrir chamado sem evidências** e perder horas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o failback** (volta ao normal) planejado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Testes de failover têm risco.** Faça em **janela aprovada**, com **plano de reversão** e **comunicação** aos usuários. Nunca "teste para ver" em produção sem autorização.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma filial tinha **dois links** (duas operadoras) e mesmo assim **ficou sem internet**: **ambos** passavam pela **mesma canaleta**, danificada por uma obra. Após o incidente, a empresa **mapeou os caminhos físicos**, passou um link por **rota alternativa** e incluiu **um link 4G/5G** como terceira opção. Redundância **só existe quando os riscos são realmente independentes**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: HA, consenso e modos de falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em **HA de firewalls**, os nós **trocam heartbeats** e **sincronizam estado** (sessões, NAT, VPN); no failover, as **sessões são mantidas** (quando o estado é sincronizado). Em **HSRP/VRRP/GLBP**, roteadores compartilham um **IP/MAC virtual**; o **de maior prioridade** é o **ativo**, e a **preempção** define se ele retoma o papel quando volta. **Split-brain** (ambos se julgam ativos) ocorre quando o **canal de heartbeat** falha e causa **duplicidade e instabilidade**; por isso, usa-se **vários canais** e mecanismos de **desempate**. **Stack** e **MLAG/vPC** fazem dois switches parecerem **um**; o **plano de controle** pode ser **ponto único** em alguns desenhos. **BGP multi-homing** oferece **redundância com operadoras distintas** e **controle de entrada/saída** de tráfego. **SD-WAN** automatiza **failover por qualidade** (não só queda total). **Diversidade de caminho** (fibras por rotas e **entradas de prédio** diferentes) é o que evita falhas correlacionadas. **Modos de falha** incluem **falhas parciais** (degradação, perda), mais difíceis de detectar que quedas totais: monitore **qualidade**, não só **disponibilidade**. **Testes de caos** e **exercícios** validam premissas. Em **nuvem**, **zonas de disponibilidade** e **regiões** oferecem camadas de redundância, com **custos** e **complexidade** proporcionais. Defina metas por **criticidade** do serviço.',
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
                ['SPOF', 'eliminar pontos únicos de falha'],
                ['Links', 'operadoras e caminhos físicos distintos'],
                ['HA', 'firewalls/switches/gateways redundantes e testados'],
                ['RTO/RPO', 'definidos pelo negócio; guiam o desenho'],
                ['Operadora', 'circuito, SLA, evidências, protocolo, RFO'],
                ['Energia', 'nobreak, gerador, circuitos independentes'],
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
                  'O que é um ponto único de falha?',
                  'um componente cuja falha derruba o serviço por não ter redundância',
                ],
                [
                  'Por que dois links da mesma operadora podem não ser redundantes?',
                  'porque podem compartilhar o mesmo caminho físico e falhar juntos',
                ],
                ['O que significa RTO?', 'o tempo máximo aceitável para restabelecer um serviço'],
                [
                  'Por que testar o failover?',
                  'porque sem teste não se sabe se funciona nem quanto tempo leva',
                ],
                [
                  'O que incluir ao abrir chamado com a operadora?',
                  'circuito, horário, escopo, testes realizados, impacto e contato',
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
                'Próxima aula: **Projeto final: runbook de incidente de rede**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
