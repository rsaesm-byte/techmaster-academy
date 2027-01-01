import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'infra.m01.a05',
  resumo:
    'Monitoramento e recuperação: métricas, logs e traces, quatro sinais de ouro, painéis, alertas acionáveis, limites, fadiga de alertas, runbooks, incidentes, post-mortem sem culpados, backup regra 3-2-1, RPO, RTO, plano de recuperação de desastres, testes de restauração e orçamento de erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Os sinais vitais do sistema',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Monitorar** é coletar **métricas** continuamente e **avisar quando algo foge do normal**, de preferência **antes** de o cliente perceber. **Recuperar** é saber como voltar ao ar quando, apesar de tudo, algo falha: o disco morre, alguém apaga dados, o datacenter cai, um ataque criptografa arquivos. Os dois lados se complementam: o monitoramento reduz o **tempo para detectar**, e o plano de recuperação reduz o **tempo para voltar**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O monitoramento é o **painel do carro** (velocímetro, temperatura, combustível): avisa que o tanque está na reserva antes de parar na estrada. O plano de recuperação é o **estepe, o macaco e o seguro**: você espera não precisar, mas **sabe usar** quando o pneu furar. E estepe que nunca foi conferido pode estar vazio.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sinal de ouro', 'Pergunta', 'Exemplo de métrica'],
              linhas: [
                ['Latência', 'quanto demora a resposta?', 'p95 de tempo de resposta (ms)'],
                ['Tráfego', 'quantos pedidos chegam?', 'requisições por segundo'],
                ['Erros', 'quantos falham?', '% de respostas 5xx'],
                ['Saturação', 'quão cheios estão os recursos?', 'CPU, memória, disco, conexões'],
              ],
              legenda:
                'Estes são os **quatro sinais de ouro** do livro de SRE do Google: se só puder medir quatro coisas, meça essas.',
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
          titulo: 'Métricas, logs e traces: observabilidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pilar', 'O que é', 'Boa para'],
              linhas: [
                ['Métricas', 'números ao longo do tempo', 'ver tendências, alertar, painéis'],
                ['Logs', 'registros de eventos', 'entender o que aconteceu em detalhe'],
                [
                  'Traces',
                  'o caminho de uma requisição entre serviços',
                  'achar qual serviço causa a lentidão',
                ],
              ],
              legenda:
                '**Observabilidade** é poder fazer **novas perguntas** sobre o sistema a partir do que ele emite. Ferramentas comuns: Prometheus (métricas), Grafana (painéis), Loki/ELK (logs), OpenTelemetry/Jaeger (traces).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Percentis contam mais que médias.** Uma média de 200 ms pode esconder 5% de usuários esperando 5 segundos. Acompanhe **p95 e p99**.',
            },
          ],
        },
        {
          titulo: 'Alertas que prestam',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Alerta bom', 'Alerta ruim'],
              linhas: [
                ['Acionável', 'alguém sabe o que fazer', '"CPU em 61%" sem contexto'],
                [
                  'Sintoma x causa',
                  'alerta no **sintoma** (erro alto, latência alta)',
                  'alerta em tudo que oscila',
                ],
                ['Urgência', 'acorda alguém só se **exige ação agora**', 'tudo vira urgência'],
                ['Documentado', 'aponta para um *runbook*', 'ninguém sabe o que significa'],
                ['Limite', 'baseado em dados reais e no SLO', 'número "chutado"'],
              ],
              legenda:
                '**Fadiga de alertas**: avisos demais levam o time a ignorá-los, e o alerta real passa despercebido.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Regra de alerta, em pseudocódigo (ideia)\ndef avaliar(metricas):\n    alertas = []\n    if metricas["erros_5xx_pct"] > 2 and metricas["duracao_min"] >= 5:\n        alertas.append(("CRITICO", "Taxa de erros acima de 2% por 5 min", "runbook: erros-5xx"))\n    if metricas["disco_pct"] >= 90:\n        alertas.append(("CRITICO", "Disco acima de 90%", "runbook: disco-cheio"))\n    elif metricas["disco_pct"] >= 80:\n        alertas.append(("AVISO", "Disco acima de 80%: planejar limpeza", "runbook: disco-cheio"))\n    return alertas\n\nprint(avaliar({"erros_5xx_pct": 3.4, "duracao_min": 6, "disco_pct": 82}))\n# [(\'CRITICO\', \'Taxa de erros acima de 2% por 5 min\', \'runbook: erros-5xx\'),\n#  (\'AVISO\', \'Disco acima de 80%: planejar limpeza\', \'runbook: disco-cheio\')]',
              legenda:
                'Note os **dois níveis** (aviso e crítico) e a **duração mínima** (5 min) que evita alarmes por um pico momentâneo. Dados sintéticos; exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Backup e recuperação: RPO e RTO',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significa', 'Pergunta de negócio'],
              linhas: [
                [
                  'RPO (ponto de recuperação)',
                  'quanto de dado posso perder, medido em tempo',
                  '"Posso perder as últimas 24 h? 5 min?"',
                ],
                [
                  'RTO (tempo de recuperação)',
                  'em quanto tempo preciso voltar',
                  '"Posso ficar 4 h fora do ar? 15 min?"',
                ],
                [
                  'Backup',
                  'cópia dos dados em outro lugar',
                  '"Onde está? Quem acessa? Foi testado?"',
                ],
                [
                  'DR (recuperação de desastres)',
                  'plano para retomar após perda grave',
                  '"E se perdermos o datacenter inteiro?"',
                ],
              ],
              legenda:
                'RPO e RTO **menores** exigem soluções **mais caras** (réplicas em tempo real, ambiente reserva). Eles são decisões de **negócio**, não só técnicas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Regra 3-2-1 de backup:** **3** cópias dos dados, em **2** tipos de mídia diferentes, com **1** cópia **fora do local** (e, hoje, de preferência **imutável** ou desconectada, contra ransomware).',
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
          titulo: 'Um runbook curto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'RUNBOOK: Disco acima de 90% no servidor de aplicação (exemplo)\n\n1. Confirmar:       df -h     → qual partição está cheia?\n2. Achar o culpado: du -sh /var/log/* | sort -h | tail\n3. Se for log:      forçar rotação (logrotate -f) ou compactar os mais antigos\n4. Se for dado:     NÃO apagar; escalar para o responsável do sistema\n5. Verificar:       df -h e o serviço continua saudável?\n6. Registrar:       ticket com causa, ação e horário\n7. Prevenir:        conferir se o alerta de 80% existe e está chegando\n\nEscalar para: plantão de infraestrutura (ramal fictício 0000) se o disco passar de 95%',
              legenda:
                'Um runbook transforma "o que fazer" em **passos verificáveis**, para que qualquer pessoa do plantão resolva, sem depender da memória de um especialista. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Roteiro de um incidente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Detectar',
                  texto: 'Alerta, cliente ou colega avisa. Registre o horário.',
                },
                {
                  titulo: 'Avaliar impacto e prioridade',
                  texto: 'Quem e quantos são afetados? Qual serviço?',
                },
                {
                  titulo: 'Comunicar',
                  texto: 'Avise as partes interessadas e atualize em intervalos combinados.',
                },
                {
                  titulo: 'Mitigar primeiro',
                  texto:
                    'Restaure o serviço (reverter mudança, trocar para a réplica), antes de investigar a fundo.',
                },
                {
                  titulo: 'Investigar a causa raiz',
                  texto: 'Com logs, métricas e a linha do tempo.',
                },
                { titulo: 'Corrigir de forma definitiva', texto: 'Não apenas o sintoma.' },
                {
                  titulo: 'Fazer o post-mortem sem culpados',
                  texto:
                    'O que houve, por que, o que aprendemos e o que vamos mudar, com responsáveis e prazos.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Plano de recuperação de desastres (DR)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item do plano', 'Exemplo'],
              linhas: [
                ['Serviços críticos e prioridade', 'pagamento > pedidos > relatórios'],
                ['RPO e RTO por serviço', 'pagamento: RPO 5 min, RTO 30 min'],
                ['Onde estão os backups', 'outra região/nuvem, cópia imutável'],
                ['Quem faz o quê', 'responsáveis e substitutos, contatos atualizados'],
                ['Passo a passo de restauração', 'sequência testada'],
                ['Comunicação', 'canal alternativo se o principal cair'],
                ['Ensaio', 'teste de restauração trimestral, com tempo medido'],
              ],
              legenda:
                'Meça o **RTO real** no ensaio e compare com o prometido: é comum descobrir que o "1 hora" do papel é "1 dia" na prática.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Times de infraestrutura são avaliados também por **quanto tempo levam para detectar e restaurar** (MTTD e MTTR), não só por "não cair nunca". Saber montar um painel com os quatro sinais, escrever **alertas acionáveis**, manter **runbooks** e conduzir **post-mortems sem culpados** é o que separa o operador do engenheiro de confiabilidade (SRE).',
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
                '**Backup nunca restaurado em teste:** muita gente descobre que o backup não funciona **no dia em que precisa**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Backup no mesmo servidor ou na mesma conta** que os dados: a falha ou o ataque leva tudo junto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alertas demais** (fadiga) ou **de menos** (descobrir pelo cliente).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Olhar só médias:** esconde a experiência ruim de uma parcela dos usuários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Monitorar só o servidor** e não o serviço: a máquina está "verde" enquanto o site dá erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Culpar pessoas no post-mortem:** as pessoas passam a esconder erros, e o aprendizado acaba.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Plano de DR sem contatos atualizados** ou que depende do sistema que caiu (o manual está no servidor fora do ar).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Backups também são alvo de ataque** (ransomware apaga ou criptografa as cópias acessíveis). Mantenha cópias **isoladas e imutáveis**, com acesso e credenciais separados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa fazia backup noturno havia anos. Quando um erro apagou uma tabela importante, descobriu-se que os arquivos de backup estavam **corrompidos desde uma atualização, 5 meses antes**, e nunca tinham sido restaurados em teste. Perderam dados de meses. Depois disso, passaram a **restaurar automaticamente um backup por semana em um ambiente de teste** e a conferir os resultados. **Backup só vale depois de restaurado com sucesso.**',
            },
          ],
        },
        {
          titulo: 'Por dentro: SLOs, orçamento de erros e engenharia do caos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em SRE, cada SLO gera um **orçamento de erros**: um SLO de 99,9% em 30 dias permite cerca de **43 minutos** de falha. Enquanto há orçamento, a equipe pode **lançar novidades com rapidez**; quando se esgota, prioriza **estabilidade** (congela mudanças de risco). Isso transforma a tensão "velocidade x confiabilidade" em **regra objetiva**. Alertas modernos usam **taxa de consumo do orçamento** (*burn rate*) em várias janelas: um consumo rápido alerta imediatamente; um consumo lento gera um chamado comum. A **engenharia do caos** injeta falhas controladas (derrubar instâncias, atrasar a rede) para validar as defesas em horário combinado, começando por ambientes de teste. Nos backups, além do **RPO**, vale conferir a **integridade** (somas de verificação), a **criptografia** (chaves guardadas separadamente) e a **retenção** (LGPD e outras normas podem exigir que dados sejam **apagados** também dos backups, em prazos definidos). Em incidentes de segurança, **preserve as evidências** (logs, imagens de disco) antes de limpar.',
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
                ['Monitorar', 'quatro sinais: latência, tráfego, erros, saturação'],
                ['Alertas', 'acionáveis, no sintoma, com runbook'],
                ['RPO e RTO', 'dado perdido x tempo para voltar'],
                ['Backup', '3-2-1; teste de restauração'],
                ['Incidente', 'mitigar, investigar, post-mortem sem culpados'],
                ['Orçamento de erros', 'equilibra novidades e estabilidade'],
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
                ['Quais são os quatro sinais de ouro?', 'latência, tráfego, erros e saturação'],
                [
                  'O que são RPO e RTO?',
                  'RPO é quanto dado posso perder; RTO é em quanto tempo preciso voltar ao ar',
                ],
                [
                  'O que é um alerta acionável?',
                  'um alerta que indica um problema real e cujo tratamento alguém sabe executar',
                ],
                [
                  'O que diz a regra 3-2-1 de backup?',
                  '3 cópias, em 2 tipos de mídia, com 1 fora do local',
                ],
                [
                  'Por que testar a restauração do backup?',
                  'porque um backup que nunca foi restaurado pode não funcionar quando for necessário',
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
                'Você concluiu a teoria de **Infraestrutura e Servidores**: disponibilidade, Linux e logs, contêineres, nuvem e monitoramento com recuperação.',
                'Pratique montando um pequeno ambiente: uma API em contêiner, com painel dos quatro sinais, um alerta de disco e um backup restaurado em teste.',
                'Próximo passo: **Claude**, do primeiro uso aos agentes.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
