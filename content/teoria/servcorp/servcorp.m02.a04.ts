import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m02.a04',
  resumo:
    'Backup e recuperação: completo, incremental, diferencial, regra 3-2-1 e 3-2-1-1-0, RPO, RTO, retenção, LGPD, criptografia, imutabilidade, air gap, teste de restauração, backup de VMs e bancos, ransomware, plano de recuperação, documentação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Backup é a última linha de defesa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **backup** é a cópia dos dados (e dos sistemas) que permite **recuperar** depois de falha, erro, exclusão, desastre ou **ataque**. O objetivo nunca é "ter backup", e sim **conseguir restaurar** dentro do tempo e com a perda que o negócio aceita. Isso leva a duas métricas: o **RPO** (*Recovery Point Objective*), quanta **perda de dados** é aceitável, que define a **frequência**; e o **RTO** (*Recovery Time Objective*), quanto **tempo** o serviço pode ficar fora, que define o **método**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no **seguro do carro**. O **RPO** é "até onde eu aceito voltar no tempo" (o último dia? a última hora?). O **RTO** é "em quanto tempo eu preciso estar de novo na estrada" (no mesmo dia? em 30 minutos?). Uma **apólice barata** (backup semanal, restauração manual) não atende a quem precisa de **carro reserva imediato** (restauração rápida e automatizada).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'O que copia', 'Vantagem', 'Desvantagem'],
              linhas: [
                ['Completo', 'tudo', 'restauração simples', 'lento e grande'],
                [
                  'Incremental',
                  'o que mudou desde o **último backup**',
                  'rápido e pequeno',
                  'restauração exige a cadeia',
                ],
                [
                  'Diferencial',
                  'o que mudou desde o **último completo**',
                  'restauração com 2 conjuntos',
                  'cresce até o próximo completo',
                ],
                [
                  'Contínuo/CDP',
                  'alterações quase em tempo real',
                  'RPO muito baixo',
                  'custo e complexidade',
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
          titulo: 'A regra 3-2-1 (e 3-2-1-1-0)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Significa'],
              linhas: [
                ['3', 'pelo menos **três** cópias dos dados (a original e duas de backup)'],
                ['2', 'em **dois tipos de mídia/armazenamento** diferentes'],
                ['1', '**uma** cópia em **outro local** (off-site, nuvem)'],
                ['1 (extra)', '**uma** cópia **imutável ou offline** (air gap)'],
                ['0', '**zero** erros em verificações e testes de restauração'],
              ],
              legenda:
                'A regra **3-2-1-1-0** responde ao **ransomware**, que procura e **apaga ou criptografa os backups** acessíveis.',
            },
            {
              tipo: 'texto',
              texto:
                'O **RPO** e o **RTO** devem ser **definidos pelo negócio** por sistema (criticidade). O ERP pode pedir RPO de minutos e RTO de horas; um arquivo morto aceita dias. Isso decide a **tecnologia** (replicação, snapshots frequentes, backup diário) e o **custo**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas centrais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Detalhe'],
              linhas: [
                [
                  '**Testar a restauração**',
                  'backup não testado não é backup; teste por amostragem e em cenários completos',
                ],
                [
                  'Retenção conforme política e **LGPD**',
                  'guardar o necessário e apagar o que deve ser apagado',
                ],
                ['**Criptografia** das cópias', 'em trânsito e em repouso; chaves protegidas'],
                ['**Isolar credenciais** do backup', 'contas e rede separadas do domínio comum'],
                ['Cópia **imutável**/offline', 'resiste a ransomware e a erro humano'],
                ['Monitorar jobs', 'alertas de falha e de duração'],
                ['Documentar o processo', 'quem, como, onde, quanto tempo'],
                [
                  'Backup do que importa de fato',
                  'bancos, configurações, AD, chaves, e não só "arquivos"',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Cálculo simples de janela e de restauração',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dados fictícios: quanto tempo para restaurar?\ndados_gb = 2000          # volume a restaurar\nvelocidade_mb_s = 200    # velocidade efetiva de restauração (medida em teste, não teórica)\nsegundos = dados_gb * 1024 / velocidade_mb_s\nhoras = segundos / 3600\nprint(f"Tempo estimado de restauração: {horas:.1f} horas")\n\nRTO_horas = 4\nprint("Atende o RTO?" , "SIM" if horas <= RTO_horas else "NÃO - rever estratégia (replicação, snapshots, paralelismo)")',
              legenda:
                'Use **velocidades medidas em testes reais**. Se o cálculo não cabe no RTO, o problema é de **arquitetura**, e não de "esforço" da equipe.',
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
          titulo: 'Roteiro: definir a estratégia de um sistema',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Identifique o sistema e seu dono', texto: 'Quem decide a criticidade?' },
                {
                  titulo: 'Defina RPO e RTO com o negócio',
                  texto: 'Perguntas: quanto dado pode perder? quanto tempo parado custa?',
                },
                {
                  titulo: 'Mapeie o que precisa de backup',
                  texto: 'Dados, configuração, banco, chaves, dependências.',
                },
                {
                  titulo: 'Escolha método e frequência',
                  texto: 'Tipo de backup, snapshots, replicação, janelas.',
                },
                { titulo: 'Aplique 3-2-1-1-0', texto: 'Inclua cópia imutável/offline e off-site.' },
                { titulo: 'Defina retenção e criptografia', texto: 'Conforme política e LGPD.' },
                {
                  titulo: 'Teste a restauração e meça',
                  texto: 'Tempo real, integridade, aplicação funcionando.',
                },
                {
                  titulo: 'Documente e revise periodicamente',
                  texto: 'Runbook, responsáveis, datas de teste.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interpretando um relatório de backup (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Relatório da noite (dados FICTÍCIOS):\n  Job "ERP-DB"        Sucesso   Duração 01h10   Verificação OK\n  Job "Arquivos"      Aviso     12 arquivos ignorados (em uso)\n  Job "VMs-Producao"  Falha     Erro de credencial do vCenter\n  Job "AD-EstadoSist" Sucesso   Duração 00h12   Verificação OK\n\nLeitura:\n  - "VMs-Producao" falhou: SEM backup da noite -> RPO violado; abrir incidente, corrigir credencial e reexecutar.\n  - "Arquivos" com aviso: investigar se os arquivos são relevantes (ex.: bancos abertos).\n  - Sucesso NÃO é prova de restauração: manter o calendário de testes.',
              legenda:
                'Dados **fictícios**. O relatório mostra a **execução**; só o **teste de restauração** mostra se o backup serve.',
            },
          ],
        },
        {
          titulo: 'Tipos de restauração',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Tipo de restauração'],
              linhas: [
                ['Usuário apagou um arquivo', 'restauração granular (arquivo/pasta)'],
                ['Banco corrompido às 14h', 'restauração para um ponto no tempo (point-in-time)'],
                ['Servidor perdido', 'restauração completa (bare metal/VM)'],
                ['Site inteiro indisponível', 'recuperação de desastre (DR) em outro local'],
                ['E-mail de um usuário', 'restauração de caixa ou item'],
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
                'Incidentes de **ransomware** e falhas de storage mostram o valor do backup **testado e isolado**. No suporte, você também recebe pedidos do tipo "recupere o arquivo de ontem": saber o que é possível, quanto **custa** em tempo e como **registrar** o pedido faz parte do serviço. Em auditorias, **evidências de teste** de restauração são frequentemente exigidas.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Nunca testar a restauração.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Backup na mesma rede, com as mesmas credenciais do domínio:** o ransomware chega nele.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir replicação/snapshot com backup.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**RPO e RTO inventados** pela TI sem conversar com o negócio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Retenção infinita** de dados pessoais sem necessidade (LGPD).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Sem cópia fora do local principal.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perder as chaves de criptografia:** a cópia vira lixo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Restaurar sobre produção** pode apagar dados atuais. Prefira restaurar em **local alternativo**, validar e só então substituir, com aprovação do dono e registro.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um ataque criptografou servidores e os **backups online**, pois usavam a mesma credencial de domínio. A empresa só se recuperou porque tinha **uma cópia imutável em nuvem**, mas a **restauração demorou dias**: nunca havia sido medida. Depois, o time definiu **RPO/RTO por sistema**, **isolou credenciais**, passou a **testar restaurações trimestrais** e a **priorizar a ordem de recuperação**. O plano transformou um risco em rotina.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como os backups funcionam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Backups usam **agentes** ou **snapshots de aplicação** (como o **VSS** no Windows) para obter cópias **consistentes** de arquivos em uso e bancos. Em **virtualização**, o backup lê os discos da VM por APIs do hipervisor, usando **rastreamento de blocos alterados (CBT)** para copiar só o que mudou. **Desduplicação** e **compressão** reduzem o espaço; a **síntese de completos** monta um completo a partir de incrementais sem novo acesso à origem. A **imutabilidade** é obtida por **bloqueio de objeto (WORM)**, por repositórios protegidos ou por mídia offline. O **tempo de restauração** depende de rede, armazenamento de destino, de desduplicação (reidratação) e de paralelismo. A **ordem de recuperação** deve considerar **dependências** (AD, DNS e banco antes das aplicações). Em **nuvem**, confirme o **modelo de responsabilidade**: o provedor cuida da infraestrutura, e o cliente, dos dados e do backup.',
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
                ['RPO', 'perda de dados aceitável; define a frequência'],
                ['RTO', 'tempo para voltar; define o método'],
                ['3-2-1-1-0', '3 cópias, 2 mídias, 1 fora, 1 imutável, 0 erros'],
                ['Teste', 'restaurar de verdade e medir'],
                ['Ransomware', 'isolar credenciais e manter cópia imutável'],
                ['Restauração', 'prefira local alternativo antes de sobrescrever'],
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
                  'O que define o RPO?',
                  'quanta perda de dados o negócio aceita, o que determina a frequência do backup',
                ],
                [
                  'O que significa 3-2-1-1-0?',
                  'três cópias, duas mídias, uma fora do local, uma imutável ou offline e zero erros',
                ],
                [
                  'Por que testar a restauração?',
                  'porque só assim se sabe que o backup funciona e quanto tempo leva',
                ],
                [
                  'Por que isolar as credenciais do backup?',
                  'para o ransomware não alcançar nem apagar as cópias',
                ],
                [
                  'Por que snapshots e replicação não substituem o backup?',
                  'porque dependem da mesma infraestrutura e replicam erros e exclusões',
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
                'Próxima aula: **Linux para o suporte: comandos essenciais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
