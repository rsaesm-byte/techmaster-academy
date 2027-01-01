import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m04.a01',
  resumo:
    'Monitoramento de servidores e capacidade: métricas CPU memória disco rede, serviços, eventos, certificados e licenças, backups, aplicação, sintético, APM, Zabbix, PRTG, Nagios, thresholds aviso e crítico, ruído de alertas, SLA SLO, tendência, planejamento de capacidade, dashboards.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Saber antes do usuário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Monitorar** é observar continuamente os sistemas para **detectar problemas antes dos usuários**, entender o **desempenho** e **planejar a capacidade**. Um bom monitoramento não mede tudo: mede **o que importa**, com **limites claros** e **alertas que alguém sabe tratar**. Os ambientes modernos combinam **monitoramento de infraestrutura** (servidores, rede, armazenamento), de **aplicação (APM)** e **sintético** (que **simula o usuário**, por exemplo fazendo um login ou uma transação a cada minuto).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **painel do carro**: velocidade, combustível, temperatura e luzes de alerta. Você não olha tudo o tempo todo, mas **a luz acende** quando algo sai do normal, e assim **você para antes de fundir o motor**. Um painel com **100 luzes piscando** é inútil; um com **só a luz certa** salva o carro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['O que monitorar', 'Exemplos', 'Por quê'],
              linhas: [
                [
                  'Recursos',
                  'CPU, memória, **espaço e latência de disco**, rede',
                  'saturação antecipa lentidão',
                ],
                [
                  'Serviços e processos críticos',
                  'serviço parado, fila travada',
                  'detectar falhas funcionais',
                ],
                ['Eventos', 'erros e avisos do sistema e da aplicação', 'causa provável de falhas'],
                ['Certificados e licenças', 'datas de vencimento', 'evitar quedas por expiração'],
                ['Backups', 'sucesso, duração, tamanho', 'garantir RPO'],
                ['Aplicação', 'tempo de resposta, erros, filas', 'experiência real'],
                ['Ambiente', 'temperatura, energia (nobreak)', 'infraestrutura física'],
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
          titulo: 'Limites (thresholds), ruído e severidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada métrica tem **limites**: **aviso** (atenção, ainda dá tempo) e **crítico** (ação imediata). Eles devem ser calibrados pelo **comportamento normal** (linha de base), e não por um número "de livro": um banco usa 90% de memória normalmente; um servidor web, não. **Alertas demais** causam **fadiga**: a equipe passa a ignorar, inclusive o que importa. A regra é: **todo alerta deve ser acionável**, com **responsável** e **procedimento** associado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática de alerta', 'Exemplo'],
              linhas: [
                ['Acionável', '"disco D: 92% em SRV-ARQ-01" com runbook de limpeza/ampliação'],
                ['Com contexto', 'servidor, aplicação, dono, impacto, link do painel'],
                ['Evita oscilação', 'exigir a condição por alguns minutos antes de alertar'],
                ['Escalona', 'sem resposta em X minutos, sobe ao próximo nível'],
                ['Sem duplicidade', 'um problema gera um alerta principal, e não 40'],
                ['Revisado', 'alertas ruidosos são ajustados ou removidos'],
                ['Testado', 'simular falha para verificar que o alerta chega'],
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade: olhar para frente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Planejar capacidade** é usar **tendências** para antecipar quando um recurso chegará ao limite (disco, memória, licenças, largura de banda, sessões simultâneas) e **agir antes**: ampliar, otimizar ou redistribuir. Exige **histórico** de métricas, **eventos de negócio** (fechamento do mês, campanhas, novas filiais) e **tempo de compra/instalação**. Um erro comum é planejar para a **média**, quando o problema acontece no **pico**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Projeção simples (dados FICTÍCIOS): em quantas semanas o disco chega a 90%?\nuso_pct = [62.0, 63.4, 64.9, 66.1, 67.6, 69.0]   # fim de cada semana\nlimite = 90.0\n\nsemanas = len(uso_pct) - 1\ncrescimento_semana = (uso_pct[-1] - uso_pct[0]) / semanas       # pontos percentuais por semana\nrestante = (limite - uso_pct[-1]) / crescimento_semana\nprint(f"Crescimento: {crescimento_semana:.2f} p.p./semana | ~{restante:.0f} semanas até {limite:.0f}%")\n\n# Prazo de ação = tempo de compra + instalação + margem. Se o prazo for maior que "restante", é urgente.',
              legenda:
                'Projeção **linear**, só para ilustrar. Em ambientes reais, use ferramentas de tendência, **sazonalidade** e alerta preditivo.',
            },
          ],
        },
        {
          titulo: 'SLA, SLO e indicadores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significa'],
              linhas: [
                ['SLA', 'acordo de nível de serviço com o cliente (o que se promete)'],
                ['SLO', 'meta interna de qualidade (por exemplo, disponibilidade mensal)'],
                ['SLI', 'indicador medido (por exemplo, % de requisições com sucesso)'],
                ['Disponibilidade', 'tempo em que o serviço esteve utilizável'],
                ['MTTR / MTTD', 'tempo médio de reparo / de detecção'],
                ['Orçamento de erro', 'quanto de falha é tolerável dentro do SLO'],
              ],
              legenda:
                'As metas variam por serviço e por contrato; defina-as com o negócio e **meça do ponto de vista do usuário**.',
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
          titulo: 'Roteiro: montar o monitoramento de um serviço novo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entenda o serviço e seus usuários',
                  texto: 'O que é crítico? Horários de pico? Dependências?',
                },
                {
                  titulo: 'Liste as falhas que importam',
                  texto: 'Lentidão, indisponibilidade, erro de login, fila parada.',
                },
                {
                  titulo: 'Escolha os sinais',
                  texto: 'Recursos, serviços, logs, teste sintético, certificados, backup.',
                },
                {
                  titulo: 'Defina limites pela linha de base',
                  texto: 'Aviso e crítico, com tempo de persistência.',
                },
                {
                  titulo: 'Defina responsável e procedimento',
                  texto: 'Quem recebe, o que faz, quando escala.',
                },
                {
                  titulo: 'Crie um painel simples',
                  texto: 'O que mostra saúde, tendência e incidentes em uma tela.',
                },
                { titulo: 'Teste o alerta', texto: 'Simule a falha e confira o caminho do aviso.' },
                { titulo: 'Revise em 30 dias', texto: 'Ajuste ruídos e lacunas.' },
              ],
            },
          ],
        },
        {
          titulo: 'Teste sintético (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Exemplo conceitual de verificação sintética (dados FICTÍCIOS; não faz requisições reais)\nimport time\n\ndef verificar_login(tempo_resposta_s, sucesso):\n    """Simula o resultado de um teste que entra no sistema como um usuário."""\n    if not sucesso:\n        return "CRITICO", "login falhou"\n    if tempo_resposta_s > 5:\n        return "CRITICO", f"login lento ({tempo_resposta_s:.1f}s)"\n    if tempo_resposta_s > 2:\n        return "AVISO", f"login acima do normal ({tempo_resposta_s:.1f}s)"\n    return "OK", f"login normal ({tempo_resposta_s:.1f}s)"\n\nfor tempo, ok in [(0.9, True), (3.1, True), (6.4, True), (0.0, False)]:\n    print(verificar_login(tempo, ok))',
              legenda:
                'O valor do teste sintético é avisar que **o usuário já está sofrendo**, mesmo quando CPU e memória parecem normais.',
            },
          ],
        },
        {
          titulo: 'Painel mínimo útil',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Bloco do painel', 'Conteúdo'],
              linhas: [
                ['Estado geral', 'verde/amarelo/vermelho por serviço'],
                ['Disponibilidade e tempo de resposta', 'últimas 24h e 30 dias'],
                ['Capacidade', 'disco, memória, sessões e licenças com tendência'],
                ['Alertas abertos', 'por gravidade e tempo aberto'],
                ['Mudanças recentes', 'o que pode ter causado desvios'],
                ['Backups e certificados', 'falhas e vencimentos próximos'],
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
                'Equipes maduras **detectam antes dos usuários**. Quem sabe **escolher bons sinais, calibrar limites e ler tendências** reduz incidentes e ganha voz em decisões de investimento ("precisamos ampliar o storage em 8 semanas", e não "está cheio, socorro"). É um passo natural para **SRE/DevOps** e **engenharia de confiabilidade**.',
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
              texto: '**Monitorar tudo e alertar tudo:** ruído e fadiga.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Limites copiados de um guia** sem linha de base.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só monitorar recursos**, sem olhar a experiência do usuário.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Alertas sem dono nem procedimento.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não monitorar certificados, licenças e backups.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Monitor de monitoramento ausente:** e se a própria ferramenta parar?',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Planejar capacidade pela média.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ferramentas de monitoramento têm acesso amplo** (credenciais, SNMP, agentes). Proteja-as como sistemas críticos: **menor privilégio**, **senhas gerenciadas**, **comunicação protegida** e **atualizações em dia**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um alerta de **disco a 92%** foi ignorado por semanas ("sempre alerta"). Uma noite, o volume encheu, **o banco parou** e o ERP ficou fora por horas. Na revisão, a equipe **ajustou limites** por volume, criou **projeção de enchimento**, associou **procedimento** ao alerta e definiu **dono**. O incidente custou caro, mas o ajuste tornou o monitoramento **útil** e **confiável**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: coleta, séries temporais e observabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas coletam dados por **agentes**, **SNMP**, **WMI**, **APIs** e **logs**, e armazenam como **séries temporais** (valor + horário). **Agregações** (média, máximo, percentis) mostram comportamentos diferentes: **percentil 95/99** revela a cauda que a média esconde. A **observabilidade** combina **métricas**, **logs** e **rastros (traces)** para responder perguntas novas sobre o sistema, além de "está no ar?". **Alertas baseados em sintomas** (o usuário sofre) costumam ser mais úteis que alertas de **causa** (CPU alta). **Detecção de anomalias** ajuda com sazonalidade, mas precisa de supervisão. A **dependência entre serviços** (mapas do CMDB) permite **suprimir alertas secundários** quando um componente raiz cai. **Retenção** de dados de monitoramento equilibra **custo** e **capacidade de investigar** o passado. Detalhes variam (Zabbix, PRTG, Nagios, Prometheus, soluções em nuvem): consulte a documentação.',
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
                ['Monitorar', 'detectar antes do usuário e planejar capacidade'],
                ['Limites', 'aviso e crítico pela linha de base'],
                ['Alerta bom', 'acionável, com dono e procedimento'],
                ['Sintético', 'simula o usuário'],
                ['Capacidade', 'tendência e pico, não só média'],
                ['Também monitorar', 'certificados, licenças, backups'],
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
                  'O que faz um alerta ser "acionável"?',
                  'ter responsável e um procedimento claro do que fazer',
                ],
                [
                  'Para que serve o monitoramento sintético?',
                  'simular a experiência do usuário e avisar quando ele já está sofrendo',
                ],
                [
                  'Por que planejar capacidade pelo pico e não pela média?',
                  'porque os problemas ocorrem nos picos de uso',
                ],
                [
                  'O que é fadiga de alertas?',
                  'a equipe passa a ignorar alertas por excesso de ruído',
                ],
                ['O que significa SLO?', 'uma meta interna de qualidade do serviço'],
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
                'Próxima aula: **Incidentes, problemas e análise de causa raiz**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
