import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m04.a05',
  resumo:
    'Projeto final: plano de continuidade, queda do ERP, runbook, detecção e triagem, escopo, diagnóstico por camadas, o que mudou, escalonamento, comunicação, continuidade de negócio, contorno, recuperação, pós-incidente, RPO RTO, BCP DRP, melhoria contínua.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntar tudo em um plano que funcione sob pressão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Este é o **projeto integrador** da disciplina: montar um **runbook** (roteiro operacional) para a **queda de um sistema crítico**, o **ERP**, usado por **milhares de pessoas**. Ele reúne tudo o que você viu: **monitoramento, diagnóstico em camadas, AD e identidade, servidores, virtualização, armazenamento, backup, mudanças, comunicação e resposta a incidentes**. Um bom runbook é **simples de ler às 3h da manhã**, com **passos claros, responsáveis e critérios de decisão**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O runbook é o **manual de emergência de um avião**: em crise, o piloto **não relê a teoria**; segue **listas de verificação** curtas, na **ordem certa**, e **sabe quando pedir ajuda**. Cada item existe porque, um dia, **faltou** e custou caro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bloco do plano', 'Objetivo'],
              linhas: [
                [
                  '1. Detecção e triagem',
                  'confirmar, classificar como P1 e abrir o incidente maior',
                ],
                ['2. Escopo', 'todos ou alguns? acesso ou lentidão? o que diz o monitoramento?'],
                [
                  '3. Diagnóstico por camadas',
                  'usuário/rede → acesso → aplicação → servidor/VM → banco/storage → dependências',
                ],
                ['4. O que mudou?', 'mudanças, patches, certificados, rotinas'],
                ['5. Escalonamento', 'quem acionar, quando e com quais evidências'],
                ['6. Comunicação', 'usuários, gestão, áreas críticas, ritmo de atualizações'],
                ['7. Continuidade do negócio', 'contorno enquanto o sistema não volta'],
                ['8. Recuperação e validação', 'restaurar, testar e encerrar'],
                ['9. Pós-incidente', 'RCA, ações e melhoria do runbook'],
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
          titulo: 'Diagnóstico por camadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O método evita "chutes": **percorra as camadas** e **elimine hipóteses** com evidências, da mais barata à mais complexa, registrando cada resultado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'O que verificar', 'Ferramentas/fontes'],
              linhas: [
                [
                  'Usuário e rede',
                  'cabo, Wi-Fi, VPN, DNS, latência',
                  'ping, nslookup, testes de outro local',
                ],
                [
                  'Acesso e identidade',
                  'AD, SSO/MFA, certificado, licença',
                  'registros de login, eventos do AD, status de certificados',
                ],
                [
                  'Aplicação',
                  'serviços, filas, logs da aplicação',
                  'painéis, logs, teste sintético',
                ],
                [
                  'Servidor e VM',
                  'CPU, memória, disco, hipervisor',
                  'monitoramento, métricas do hipervisor',
                ],
                [
                  'Banco e armazenamento',
                  'espaço, latência, bloqueios',
                  'painéis do banco e do storage',
                ],
                [
                  'Dependências',
                  'balanceador, firewall, integrações, DNS',
                  'mapa do CMDB, regras e logs',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Pergunte sempre: **"o que mudou?"**. Mudanças recentes (patches, firewall, certificados, rotinas, um novo release) são **a causa mais frequente** de quedas inesperadas.',
            },
          ],
        },
        {
          titulo: 'Continuidade: BCP, DRP, RPO e RTO',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **BCP** (plano de continuidade de negócios) define **como o negócio continua operando** durante a falha (procedimentos manuais, sistemas alternativos). O **DRP** (plano de recuperação de desastres) define **como a TI restaura** sistemas e dados. O **RPO** e o **RTO** de cada sistema guiam a **estratégia** (backup, replicação, ambiente de contingência). O plano deve prever: **quem decide acionar a recuperação em outro local**, **quais sistemas voltam primeiro** (dependências: AD, DNS e banco antes do ERP) e **como comunicar**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Decisão', 'Critério'],
              linhas: [
                [
                  'Continuar diagnosticando ou reverter uma mudança?',
                  'há mudança recente e reversão segura? então reverter é mais rápido',
                ],
                [
                  'Acionar o DR (outro local)?',
                  'previsão de reparo maior que o RTO, ou dano ao site principal',
                ],
                ['Ativar contorno manual?', 'RTO do processo de negócio em risco'],
                ['Escalar à diretoria?', 'impacto financeiro/regulatório, ou previsão longa'],
              ],
            },
          ],
        },
        {
          titulo: 'Comunicação durante a queda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Defina **públicos** e **canais**: **usuários** (portal, e-mail alternativo, mensagem na intranet), **gestores** (resumo e impacto), **áreas críticas** (financeiro, logística) e **liderança**. **Frequência fixa** de atualização e **mensagens objetivas**. Tenha **canais alternativos** caso o e-mail ou o chat também dependam do sistema afetado.',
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
          titulo: 'O runbook: "ERP indisponível" (modelo)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Detecção e triagem (0 a 5 min)',
                  texto:
                    'Alerta/chamados; confirmar com teste sintético; classificar P1; abrir **incidente maior** e o canal de crise; nomear comandante.',
                },
                {
                  titulo: 'Escopo (5 a 10 min)',
                  texto:
                    'Todos ou alguns? Só login ou também lentidão? Consultar painéis e o CMDB para ver dependências.',
                },
                {
                  titulo: 'Comunicação inicial (até 10 min)',
                  texto:
                    'Primeira mensagem aos usuários e à gestão, com a hora da próxima atualização.',
                },
                {
                  titulo: 'Diagnóstico por camadas (10 a 30 min)',
                  texto:
                    'Rede → identidade → aplicação → servidor/VM → banco/storage → dependências; paralelizar por equipe, com um escriba registrando.',
                },
                {
                  titulo: 'O que mudou? (em paralelo)',
                  texto: 'Revisar mudanças, patches, certificados e rotinas; considerar reversão.',
                },
                {
                  titulo: 'Escalonamento',
                  texto:
                    'Acionar donos do ERP, banco, infraestrutura, segurança e fornecedores, com evidências.',
                },
                {
                  titulo: 'Continuidade',
                  texto:
                    'Ativar contorno de negócio (procedimentos manuais, modo offline) e priorizar processos críticos.',
                },
                {
                  titulo: 'Restaurar e validar',
                  texto:
                    'Aplicar correção/reversão/failover; validar com usuários-chave e monitoramento.',
                },
                {
                  titulo: 'Encerrar e iniciar a melhoria',
                  texto:
                    'Comunicar o encerramento; agendar RCA; abrir problema e ações com dono e prazo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Painel de controle do incidente (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'INCIDENTE MAIOR - ERP INDISPONÍVEL (exemplo FICTÍCIO)\n  Aberto: 08:02   Comandante: Carla   Escriba: Rui   Comunicação: Bia\n  Hipóteses e estado\n   [x] Rede/VPN ................... descartada (acesso a outros sistemas OK)\n   [x] AD / SSO / certificados .... descartados (logins OK; certs válidos)\n   [x] Servidor de aplicação ...... em execução; erro de conexão ao banco nos logs\n   [~] Banco de dados ............. investigando: volume de dados a 100% às 07:48\n   [ ] Storage .................... aguardando métricas do time de storage\n  Mudança recente: nenhuma nas últimas 24h; job noturno de carga terminou 07:40 (volume cresceu)\n  Decisão: ampliar volume (mudança emergencial aprovada pelo comandante) + liberar espaço de logs antigos\n  Comunicação: a cada 30 min (última 08:30; próxima 09:00)\n  Contorno: emissão de pedidos urgentes por formulário offline; financeiro alertado\n  Recuperação prevista: 09:20 (validar com usuários-chave)',
              legenda:
                'Exemplo de **painel vivo** do incidente: hipóteses, decisões e comunicação **visíveis a todos**. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Checklist de qualidade do runbook',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Pergunta de verificação'],
              linhas: [
                ['Clareza', 'alguém que nunca viu o sistema consegue seguir?'],
                ['Contatos atualizados', 'telefones e plantões conferidos neste trimestre?'],
                ['Acessos garantidos', 'quem precisa tem acesso (inclusive de emergência)?'],
                ['Reversão e DR descritos', 'passos e critérios de decisão claros?'],
                ['Comunicação pronta', 'modelos de mensagens e listas de distribuição?'],
                ['Testado', 'exercício de mesa ou simulado nos últimos 6 meses?'],
                ['Dependências mapeadas', 'AD, DNS, banco, integrações e fornecedores?'],
                ['Revisado após incidentes', 'as lições entraram no documento?'],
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
                'Este projeto mostra **maturidade profissional**: em vez de reagir ao caos, você **antecipa**, **documenta** e **treina**. Um runbook bem feito é **portfólio**: demonstra **visão de ponta a ponta**, **comunicação** e **gestão de risco**. Vale levar à entrevista como exemplo de **raciocínio** (sem dados reais da empresa).',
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
              texto: '**Runbook longo, teórico e sem passos concretos.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Contatos e plantões desatualizados.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Plano nunca testado:** descobre-se a falha na crise.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Depender do sistema que caiu** para se comunicar ou acessar o runbook (guarde cópias offline).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar dependências** (AD, DNS, banco) na ordem de recuperação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem critério de decisão** para acionar DR ou reverter.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o negócio:** a TI restaura, mas o processo de negócio precisa de contorno.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Use dados fictícios em materiais de estudo e portfólio.** Nunca publique nomes de sistemas, servidores, IPs ou procedimentos reais da sua empresa: isso pode violar políticas de confidencialidade e segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa queda real de um sistema de pedidos, a equipe perdeu 40 minutos porque **o runbook estava no próprio servidor que caiu** e ninguém sabia o **telefone do plantão do banco**. Depois, o plano ganhou **cópia offline**, **lista de contatos atualizada mensalmente** e **simulado semestral**. Na queda seguinte, o tempo de restauração **caiu pela metade**. **Preparação** é o que separa **crise** de **ocorrência administrada**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: resiliência, exercícios e melhoria contínua',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Resiliência** combina **redundância** (múltiplos componentes), **isolamento de falhas** (domínios de falha), **degradação graciosa** (o sistema funciona de forma limitada), **recuperação rápida** e **operação manual de contorno**. Os **exercícios** variam: **de mesa** (discussão de cenários), **simulados parciais** (restaurar um sistema) e **testes completos de DR**; há também o **caos controlado** (*chaos engineering*) em ambientes maduros. Os **resultados** alimentam o **runbook** e os **indicadores** (tempo de detecção, de comunicação, de recuperação). O **BIA** (análise de impacto nos negócios) define **criticidade, RPO e RTO** por processo; a **análise de riscos** prioriza investimentos. Normas como **ISO 22301** (continuidade) e **ISO 27001** (segurança da informação) oferecem estruturas. Para **nuvem**, o **modelo de responsabilidade compartilhada** e a **multirregião** entram no desenho. **Documentação viva** (revisada após cada incidente e mudança relevante) é o que mantém o plano útil. Adapte o nível de formalização ao tamanho e à criticidade da organização.',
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
                ['Runbook', 'passos claros, responsáveis e critérios de decisão'],
                [
                  'Diagnóstico por camadas',
                  'rede → acesso → aplicação → servidor/VM → banco/storage → dependências',
                ],
                ['O que mudou?', 'a causa mais frequente'],
                ['BCP x DRP', 'negócio continua x TI recupera'],
                ['Comunicação', 'frequência fixa e canais alternativos'],
                ['Teste', 'simulados e revisão após cada incidente'],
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
                  'Por que o runbook precisa ser simples?',
                  'porque será usado sob pressão, inclusive de madrugada',
                ],
                [
                  'Qual a primeira pergunta útil no diagnóstico de uma queda?',
                  'o que mudou recentemente',
                ],
                [
                  'Qual a diferença entre BCP e DRP?',
                  'o BCP mantém o negócio operando; o DRP restaura sistemas e dados de TI',
                ],
                [
                  'Por que guardar uma cópia offline do runbook?',
                  'porque o sistema que caiu pode ser onde ele está guardado',
                ],
                [
                  'Por que fazer simulados do plano?',
                  'para achar falhas e melhorar antes de uma crise real',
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
                'Você concluiu **Servidores e Segurança Corporativa**: Windows Server e AD, virtualização e backup, identidade e segurança, e operação e resposta. O próximo passo da jornada é **Redes Corporativas**.',
                'Releia os **runbooks** de cada aula e adapte-os ao seu laboratório, com dados fictícios.',
                'Monte o projeto final da aula como um item de **portfólio**, sem informações reais da empresa.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
