import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m04.a05',
  resumo:
    'Projeto final: runbook de incidente de rede: gatilho, escopo, triagem impacto e urgência, diagnóstico por camadas L1 a L7 com comandos, contenção, correção, escalonamento campo rede NOC operadora segurança, comunicação, pós-incidente, melhoria, modelo de documento, critérios de qualidade, portfólio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O método do curso em um documento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Este é o **projeto integrador**: montar um **runbook de incidente de rede**, um roteiro **curto, claro e testável** que qualquer analista consegue **seguir sob pressão**. Ele **reúne o método** do curso: **cabeamento e switching**, **endereçamento e serviços (IP, VLAN, rotas, DHCP, DNS)**, **Wi-Fi e segurança (802.1X, firewall, VPN, segmentação)** e **diagnóstico e operação (OSI, ferramentas, monitoramento, continuidade)**. Um runbook bom **reduz o tempo de restauração** e **padroniza** a comunicação e o escalonamento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense na **lista de verificação de um piloto**: ela não ensina a voar; **lembra o que conferir, na ordem certa**, quando o estresse é alto. Cada item existe porque, um dia, **faltou e custou caro**. Seu runbook é a **lista de verificação da rede**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bloco', 'Conteúdo'],
              linhas: [
                ['1. Gatilho', 'sintoma e alerta que ativam o runbook'],
                ['2. Escopo', 'quantos e quais locais/usuários/serviços'],
                ['3. Triagem', 'prioridade (impacto × urgência) e fila'],
                ['4. Diagnóstico por camadas', 'testes de L1 a L7 com comandos'],
                ['5. Contenção e correção', 'ações seguras e quem aprova'],
                ['6. Escalonamento', 'a quem acionar e com quais evidências'],
                ['7. Comunicação', 'modelo de aviso e frequência'],
                ['8. Encerramento e pós-incidente', 'validação, registro, causa raiz, melhorias'],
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
          titulo: 'Estrutura do runbook',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Gatilho',
                  texto: 'Ex.: "usuários da filial X sem acesso ao ERP" ou alerta de link DOWN.',
                },
                {
                  titulo: 'Escopo',
                  texto:
                    'Um usuário, um andar, uma filial, vários sites? Quais serviços? Desde quando?',
                },
                {
                  titulo: 'Triagem',
                  texto: 'Prioridade por **impacto × urgência** (P1 a P4) e quem conduz.',
                },
                {
                  titulo: 'Diagnóstico por camadas',
                  texto:
                    'L1–L2 (link, VLAN), L3 (IP, gateway, rotas), DNS, L4 (portas), L6–L7 (certificados, aplicação).',
                },
                {
                  titulo: 'Contenção e correção',
                  texto:
                    'Contorno (link de backup, Wi-Fi, outro ponto) e correção com quem aprova.',
                },
                {
                  titulo: 'Escalonamento',
                  texto: 'Campo, rede, NOC, operadora, segurança, com o pacote de evidências.',
                },
                {
                  titulo: 'Comunicação',
                  texto:
                    'Modelo de aviso: o que ocorre, impacto, ações, previsão, próxima atualização.',
                },
                {
                  titulo: 'Encerramento',
                  texto: 'Validar com usuários e monitoramento; registrar causa, ações e lições.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um runbook deve caber em **uma ou duas páginas** para o caso comum. **Detalhes** ficam em **anexos** por tipo de incidente (Wi-Fi, VPN, WAN, DHCP/DNS, firewall).',
            },
          ],
        },
        {
          titulo: 'Tabela de diagnóstico por camada (modelo)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Pergunta', 'Comando/teste (exemplos)', 'Se falhar...'],
              linhas: [
                [
                  'L1',
                  'há link físico?',
                  'LED, estado da porta, `Get-NetAdapter`',
                  'trocar cordão/ponto; acionar campo',
                ],
                [
                  'L2',
                  'VLAN e MAC corretos?',
                  'VLAN da porta, tabela MAC, `arp -a`',
                  'corrigir porta (mudança padrão)',
                ],
                [
                  'L3',
                  'IP, máscara, gateway ok?',
                  '`Get-NetIPConfiguration`, `ping` gateway',
                  'DHCP/relay/VLAN; rede',
                ],
                ['Rotas/WAN', 'caminho até o destino?', '`tracert`, `pathping`', 'NOC/operadora'],
                ['DNS', 'o nome resolve?', '`Resolve-DnsName`', 'servidor/registro; rede/AD'],
                ['L4', 'porta abre?', '`Test-NetConnection -Port`', 'firewall/serviço; segurança'],
                ['L6', 'certificado ok?', 'navegador/`openssl`/cadeia', 'PKI/segurança'],
                ['L7', 'aplicação responde?', 'logs, teste do sistema', 'equipe da aplicação'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'COMUNICADO (modelo, exemplo FICTÍCIO)\n  [Atualização 2 - 10:15]\n  Situação: instabilidade no acesso ao ERP para usuários da Filial Campinas desde 09:47.\n  Impacto: ~120 usuários; emissão de pedidos com lentidão; demais unidades normais.\n  Ações em andamento: link principal fora; tráfego no link de backup; operadora acionada (protocolo 2027-0456).\n  Contorno: priorizando ERP e voz; pausadas atualizações automáticas.\n  Previsão: em análise pela operadora, sem prazo ainda.\n  Próxima atualização: 10:45 ou antes, se houver novidade.',
              legenda:
                'Mensagens **objetivas, sem suposições e com hora da próxima atualização** sustentam a confiança durante a crise.',
            },
          ],
        },
        {
          titulo: 'Critérios de qualidade do runbook',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Pergunta de verificação'],
              linhas: [
                ['Clareza', 'um analista novo consegue seguir sozinho?'],
                ['Ordem lógica', 'de baixo para cima e do mais barato ao mais complexo?'],
                ['Segurança', 'ações de risco exigem aprovação e têm reversão?'],
                ['Escalonamento', 'contatos atualizados e evidências mínimas definidas?'],
                ['Comunicação', 'modelos prontos e frequência definida?'],
                ['Testabilidade', 'foi simulado em exercício?'],
                ['Manutenção', 'tem dono, data da última revisão e gatilhos de atualização?'],
                [
                  'Dados fictícios em materiais de estudo',
                  'sem nomes/IPs/contratos reais da empresa',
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
          titulo: 'Roteiro: construir o seu runbook',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha um cenário',
                  texto: 'Ex.: "filial sem acesso ao sistema crítico" (fictício).',
                },
                {
                  titulo: 'Escreva o gatilho e o escopo',
                  texto: 'Perguntas de triagem e como medir o alcance.',
                },
                {
                  titulo: 'Monte o diagnóstico por camadas',
                  texto: 'Testes em ordem, com o comando e a interpretação.',
                },
                {
                  titulo: 'Defina contenção e contornos',
                  texto: 'Link de backup, Wi-Fi, ponto alternativo, priorização.',
                },
                {
                  titulo: 'Defina escalonamento e evidências',
                  texto: 'Quem, quando e com quais dados.',
                },
                {
                  titulo: 'Crie os modelos de comunicação',
                  texto: 'Primeira mensagem, atualização e encerramento.',
                },
                {
                  titulo: 'Simule o incidente',
                  texto: 'Execute o runbook em um exercício e anote o que faltou.',
                },
                {
                  titulo: 'Revise e versione',
                  texto: 'Corrija lacunas e registre data e responsável.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exercício de mesa (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'EXERCÍCIO DE MESA (FICTÍCIO) - "Filial sem acesso ao ERP"\n  Injeção 1 (09:47): chamados de 20 usuários da filial; monitor mostra link principal DOWN.\n     Pergunta: qual o escopo? o backup assumiu? qual a prioridade?\n  Injeção 2 (09:55): o backup assumiu, mas o ERP está lento; voz com chiado.\n     Pergunta: o que priorizar? que ação de contorno executar e quem aprova?\n  Injeção 3 (10:10): operadora diz "sem falha na nossa rede".\n     Pergunta: quais evidências enviar? como escalar ao gestor do contrato?\n  Injeção 4 (10:40): link principal volta; o tráfego retorna (failback).\n     Pergunta: como validar e comunicar? o que registrar no pós-incidente?\n\nAvaliação: tempo para definir escopo, qualidade da comunicação, aderência ao runbook, lacunas encontradas.',
              legenda:
                'Exercícios de mesa **custam pouco** e **revelam lacunas** antes de uma crise real. Use sempre cenários **fictícios**.',
            },
          ],
        },
        {
          titulo: 'Indicadores de sucesso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'Meta de melhoria'],
              linhas: [
                ['Tempo para definir o escopo', 'reduzir'],
                ['Tempo total de restauração (MTTR)', 'reduzir'],
                ['Chamados escalados sem evidências', 'reduzir'],
                ['Reincidência da mesma causa', 'reduzir'],
                ['Aderência ao runbook em exercícios', 'aumentar'],
                ['Satisfação dos usuários afetados', 'aumentar'],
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
                'Um runbook bem feito é **portfólio**: mostra **visão sistêmica, método e comunicação**. Leve-o a entrevistas como **exemplo de raciocínio**, **sempre com dados fictícios**. Ele também abre caminho para **NOC, infraestrutura, redes e segurança**.',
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
              texto: '**Runbook longo e teórico**, que ninguém lê durante a crise.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comandos sem interpretação**: o analista sabe o que rodar, mas não o que o resultado significa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem critérios de escalonamento** e contatos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Autorizar ações de risco** (reiniciar core, mudar firewall) sem aprovação.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Nunca testar** o runbook.' },
            { tipo: 'destaque', variante: 'erro', texto: '**Documento desatualizado**, sem dono.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar o runbook só na rede que pode cair** (mantenha cópia offline).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Use dados fictícios** em materiais de estudo e portfólio. **Nunca publique** nomes reais de equipamentos, IPs, contratos ou procedimentos internos da empresa: isso pode violar confidencialidade e expor a organização a riscos de segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa queda real, a equipe perdeu **30 minutos** discutindo **quem escalava a operadora**, porque **ninguém sabia o contrato** e o runbook **estava no servidor de arquivos** que dependia da mesma rede. Depois, o plano ganhou **cópia offline**, **tabela de contatos e circuitos** e **responsável por cada ação**. Na queda seguinte, o tempo de restauração **caiu pela metade**. Preparação **vale mais** que heroísmo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: do runbook à automação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Runbooks maduros evoluem de **documentos** para **procedimentos semiautomatizados**: **coleta automática de evidências** ao abrir o incidente (estado da interface, traceroute, consulta ao monitoramento), **modelos preenchidos** com dados do CMDB e **execução orientada** por ferramentas de **orquestração (SOAR/ITSM)**. O **CMDB** traz **dependências** (qual aplicação usa qual link), e o **monitoramento** alimenta **gatilhos**. A **cultura sem culpa** nas revisões pós-incidente gera **melhorias** em vez de **ocultação**. **Métricas** (MTTD, MTTR, reincidência) mostram a evolução. **Normas** como **ITIL** (gestão de incidentes/problemas) e **ISO 22301/27001** (continuidade/segurança) oferecem estruturas. Em **ambientes híbridos e de nuvem**, o runbook precisa cobrir **conectividade com provedores**, **DNS híbrido**, **identidade** e **segurança compartilhada**. **Exercícios periódicos** (mesa, simulados e testes de failover) mantêm o documento **vivo**. **Revisões** devem ocorrer **após incidentes relevantes**, **mudanças de arquitetura** e em **ciclos regulares**. Adapte o nível de detalhe ao tamanho e à criticidade da organização, e mantenha o foco em **o que ajuda quem está de plantão às 3h da manhã**.',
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
                [
                  'Estrutura',
                  'gatilho, escopo, triagem, camadas, contenção, escalonamento, comunicação, encerramento',
                ],
                ['Diagnóstico', 'L1 a L7 com comando e interpretação'],
                ['Escalonamento', 'quem, quando e com quais evidências'],
                ['Comunicação', 'o que ocorre, impacto, ações, previsão, próxima atualização'],
                ['Teste', 'exercícios de mesa revelam lacunas'],
                ['Portfólio', 'com dados fictícios'],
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
                  'Quais os blocos principais de um runbook de incidente de rede?',
                  'gatilho, escopo, triagem, diagnóstico por camadas, contenção e correção, escalonamento, comunicação e encerramento',
                ],
                [
                  'Por que o runbook deve ser curto e claro?',
                  'porque será usado sob pressão, inclusive de madrugada',
                ],
                [
                  'Para que servem os exercícios de mesa?',
                  'para testar o runbook e descobrir lacunas antes de uma crise real',
                ],
                [
                  'Por que manter uma cópia offline do runbook?',
                  'porque a rede que caiu pode ser a que dá acesso ao documento',
                ],
                [
                  'Por que usar dados fictícios em materiais de estudo e portfólio?',
                  'para não violar confidencialidade nem expor informações reais da empresa',
                ],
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
                'Você concluiu **Redes Corporativas e Cabeamento**: camada física e switching, endereçamento e serviços, Wi-Fi e segurança de rede, e diagnóstico e operação. O próximo passo da jornada é **Fundamentos de Cibersegurança**.',
                'Releia os **roteiros de diagnóstico** de cada aula e treine-os em um laboratório com dados fictícios.',
                'Monte o runbook final como item de **portfólio**, sem informações reais da empresa.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
