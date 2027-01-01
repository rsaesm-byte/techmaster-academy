import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'devops.m01.a05',
  resumo:
    'Monitoramento e DevSecOps: logs, métricas, rastros, observabilidade, alertas, SLI, SLO, orçamento de erro, incidente, postmortem sem culpa, shift-left, segurança no pipeline, Azure DevOps',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Enxergar o sistema em produção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Colocar o sistema no ar não é o fim do trabalho: é quando ele começa a ser **usado de verdade**. **Monitorar** é acompanhar a saúde do sistema para descobrir problemas **antes dos usuários** ou, ao menos, junto com eles. A **observabilidade** vai além: é a capacidade de entender o que acontece por dentro do sistema a partir dos sinais que ele emite.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sinal', 'O que mostra', 'Pergunta que responde'],
              linhas: [
                ['Logs', 'registros de eventos', 'o que aconteceu?'],
                ['Métricas', 'números ao longo do tempo', 'quanto e com que frequência?'],
                [
                  'Rastros (traces)',
                  'caminho de uma requisição entre serviços',
                  'por onde passou e onde demorou?',
                ],
              ],
              legenda:
                'Os três sinais se **complementam**: a métrica avisa, o rastro localiza e o log explica.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O **painel do carro**: velocidade e temperatura (métricas), luzes de aviso (alertas) e o histórico de falhas do mecânico (logs). Sem painel, o problema só aparece quando o carro para.',
            },
          ],
        },
        {
          titulo: 'Alertas úteis',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Alertas** avisam quando algo foge do normal. Um bom alerta indica um **problema real**, exige **ação humana** e traz informação para começar a investigar. Alertas que disparam o tempo todo geram **fadiga**: as pessoas passam a ignorá-los, inclusive os importantes.',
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
          titulo: 'SLI, SLO e orçamento de erro',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'SLI',
                  'indicador medido do ponto de vista do usuário',
                  '% de requisições com sucesso',
                ],
                ['SLO', 'meta para o indicador em um período', '99,9% no mês'],
                ['Orçamento de erro', 'folga permitida pela meta', '0,1% de falhas'],
              ],
              legenda:
                'O SLO não precisa ser 100%: buscar perfeição trava a inovação e custa caríssimo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const total = 10000;\nconst falhas = 15;\nconst disponibilidade = ((total - falhas) / total) * 100;\nconsole.log("Disponibilidade: " + disponibilidade.toFixed(2) + "%");\nconsole.log(disponibilidade >= 99.9 ? "Meta atingida" : "Abaixo da meta");',
              legenda:
                'Com 15 falhas em 10 mil requisições, a disponibilidade é **99,85%**: abaixo da meta de 99,9%.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando o **orçamento de erro** acaba, é um sinal objetivo para priorizar **estabilidade** em vez de novas funcionalidades.',
            },
          ],
        },
        {
          titulo: 'DevSecOps: segurança desde o início',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Deixar a segurança para o final gera correções caras e atrasos. No **DevSecOps** ela faz parte do fluxo, com o princípio **shift-left**: verificar **mais cedo**. Exemplos: revisão de código focada em segurança, varredura de **dependências** com vulnerabilidades conhecidas, análise estática, verificação de **segredos** expostos no repositório e varredura das imagens de contêiner antes da implantação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa do fluxo', 'Verificação de segurança'],
              linhas: [
                ['Código', 'análise estática e revisão'],
                ['Dependências', 'busca de vulnerabilidades conhecidas'],
                ['Imagem', 'varredura de pacotes e configuração'],
                ['Pipeline', 'proteção de segredos e permissões mínimas'],
                ['Produção', 'monitoramento e resposta a incidentes'],
              ],
              legenda: 'Cada etapa reduz o risco antes de chegar ao usuário.',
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
          titulo: 'Definindo um SLO',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha o que o usuário sente',
                  texto: 'Sucesso das requisições e rapidez da resposta.',
                },
                {
                  titulo: 'Defina o SLI',
                  texto: 'Como medir: porcentagem de requisições bem-sucedidas.',
                },
                { titulo: 'Escolha o SLO', texto: 'Uma meta realista, como 99,9% ao mês.' },
                {
                  titulo: 'Calcule o orçamento de erro',
                  texto: 'A diferença até 100% é o que pode falhar.',
                },
                { titulo: 'Crie alertas', texto: 'Ligados ao consumo rápido do orçamento.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Incidente: lentidão no portal (FICTÍCIO)\nSinal: tempo de resposta acima de 3 s por 10 min\nImpacto: 8% das requisições\nCausa: consulta sem índice após a versão 2.4\nRestauração: reverter para a 2.3 (12 min)\nMelhoria: teste de carga no pipeline e revisão das consultas',
              legenda: 'Note a ordem: primeiro **restaurar**, depois **aprender** e prevenir.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule a **disponibilidade** de um serviço com 2000 requisições e 6 falhas.',
                'Escreva um **alerta útil** para um sistema de chamados, dizendo quem age e o que olhar primeiro.',
                'Explique por que **alertar sobre tudo** é pior do que alertar sobre o que afeta o usuário.',
                'Dê **dois exemplos** de verificação de segurança que podem entrar no pipeline.',
              ],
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
                '**Monitorar só o servidor** (processador, memória) e esquecer a experiência do usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alertas em excesso**: a equipe ignora todos, inclusive o crítico.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Logs com dados sensíveis**: senhas, documentos e dados pessoais não devem ser registrados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Postmortem para achar culpados**: as pessoas escondem informações e a causa real nunca aparece.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Segurança não é uma etapa final nem uma equipe isolada: é **responsabilidade de todo o fluxo**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o postmortem sem culpa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Depois de um incidente, a equipe se reúne para reconstruir a linha do tempo, entender as **causas** (técnicas e de processo) e definir **ações** com responsável e prazo. O princípio é que pessoas raramente falham sozinhas: falhas acontecem quando o **sistema permite**. Perguntar "o que no processo tornou o erro possível?" gera melhorias duradouras; perguntar "quem errou?" gera silêncio. Um bom documento de postmortem registra impacto, linha do tempo, causa, o que funcionou, o que não funcionou e as ações.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Logs, métricas e traces?** Eventos, números no tempo e caminho das requisições.',
                '**SLI x SLO?** O indicador medido e a meta para ele.',
                '**O que é shift-left?** Antecipar testes e segurança no ciclo de desenvolvimento.',
                '**O que é orçamento de erro?** A folga de falhas permitida pelo SLO.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Plataformas como o **Azure DevOps** reúnem em um só lugar os itens de trabalho (boards), o repositório, os pipelines, os planos de teste e os pacotes, o que facilita a **rastreabilidade** do pedido até a produção. Quem trabalha em suporte, testes ou infraestrutura usa esses sinais no dia a dia: um chamado bem descrito, com horário, mensagem de erro e passos para reproduzir, vira um bom ponto de partida para investigar logs e métricas. Escrever com clareza e registrar o que foi feito são habilidades tão valiosas quanto dominar uma ferramenta.',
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
                ['Observabilidade', 'entender o sistema por logs, métricas e rastros'],
                ['SLI / SLO', 'indicador medido e meta'],
                ['Orçamento de erro', 'folga de falhas permitida'],
                ['Postmortem sem culpa', 'aprender sobre o processo, não punir pessoas'],
                ['DevSecOps', 'segurança desde o início do fluxo'],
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
                ['Qual sinal localiza onde demorou?', 'o rastro (trace)'],
                ['Por que alertas demais são ruins?', 'geram fadiga e são ignorados'],
                ['O SLO deve ser 100%?', 'não, é uma meta realista'],
                ['O que vem primeiro no incidente?', 'restaurar o serviço'],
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
                'Você concluiu a disciplina de **Práticas em Desenvolvimento e Operação**: da cultura DevOps ao monitoramento e à segurança no fluxo de entrega.',
                'Pratique montando um **pipeline de exemplo** para um projeto seu no GitHub e descrevendo um **plano de liberação** com rollback.',
                'Relembre os conceitos com as **cartas de revisão** e refaça os desafios de código.',
                'Próxima disciplina do 3º semestre: **Sociedade e Sustentabilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
