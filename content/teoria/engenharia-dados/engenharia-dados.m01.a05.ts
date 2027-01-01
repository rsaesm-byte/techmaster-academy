import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engenharia-dados.m01.a05',
  resumo:
    'Orquestração: tarefas, dependências, DAG, grafo dirigido sem ciclos, ordenação topológica, agendamento, novas tentativas, alertas, paralelismo, backfill, Airflow, idempotência das tarefas',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Muitas tarefas, uma ordem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um pipeline real não é um único passo: tem várias **tarefas**, como extrair, limpar, validar, carregar e atualizar painéis. Cada uma **depende** de outras: não se pode carregar antes de validar, nem validar antes de extrair. Esse desenho de tarefas e dependências é um **DAG** (*Directed Acyclic Graph*, **grafo dirigido sem ciclos**): as **setas** mostram o que precisa terminar antes, e **não pode haver ciclos**, pois uma tarefa nunca terminaria esperando por si mesma.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **receita de bolo**: é preciso bater a massa antes de assar, e assar antes de cobrir. Já "misturar os ingredientes secos" e "derreter a manteiga" podem ser feitos **ao mesmo tempo**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Depende de', 'Pode rodar em paralelo com'],
              linhas: [
                ['extrair', 'nada', 'outras extrações independentes'],
                ['limpar', 'extrair', '—'],
                ['validar', 'limpar', '—'],
                ['carregar', 'validar', '—'],
                ['atualizar painel', 'carregar', 'enviar aviso'],
              ],
              legenda:
                'Tarefas **sem dependência entre si** podem ser executadas juntas, economizando tempo.',
            },
          ],
        },
        {
          titulo: 'O orquestrador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **orquestrador** (como o **Airflow** e ferramentas parecidas) executa as tarefas **na ordem certa**, **agenda** as execuções (por exemplo, todo dia às 2h), **tenta de novo** em caso de falha, **registra** o histórico e **avisa** quando algo dá errado. O engenheiro descreve as tarefas e as dependências; o orquestrador cuida da execução.',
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
          titulo: 'Ordem válida de execução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dado um DAG, uma **ordem válida** coloca cada tarefa depois de todas as suas dependências. Essa ordem se chama **ordenação topológica**. Um método simples: repetir "execute as tarefas cujas dependências já terminaram" até acabarem. Se em alguma rodada **nenhuma** tarefa puder ser executada e ainda sobraram tarefas, há um **ciclo**, e o desenho é inválido.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'deps = {"carregar": ["validar"], "validar": ["extrair"], "extrair": []}\n\ndef ordenar(deps):\n    feitas, restantes = [], dict(deps)\n    while restantes:\n        prontas = sorted(t for t, d in restantes.items() if all(x in feitas for x in d))\n        if not prontas:\n            raise ValueError("ciclo nas dependencias")\n        for t in prontas:\n            feitas.append(t)\n            del restantes[t]\n    return feitas\n\nprint(ordenar(deps))   # [\'extrair\', \'validar\', \'carregar\']',
              legenda:
                'Cada repetição do laço é uma "**onda**" de tarefas que podem rodar em paralelo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Rodada', 'Tarefas prontas', 'Já feitas'],
              linhas: [
                ['1', 'extrair', '—'],
                ['2', 'validar', 'extrair'],
                ['3', 'carregar', 'extrair, validar'],
              ],
              legenda: 'Em um DAG mais largo, cada rodada teria **várias tarefas** simultâneas.',
            },
          ],
        },
        {
          titulo: 'Falhas, novas tentativas e alertas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'Para que serve', 'Cuidado'],
              linhas: [
                [
                  'Novas tentativas (retry)',
                  'superar falhas temporárias de rede',
                  'a tarefa precisa ser idempotente',
                ],
                ['Tempo limite (timeout)', 'evitar tarefas travadas', 'escolher valores realistas'],
                ['Alertas', 'avisar a equipe quando falha', 'evitar excesso de avisos'],
                [
                  'Reexecução seletiva',
                  'refazer só a tarefa que falhou e as seguintes',
                  'exige dependências bem definidas',
                ],
              ],
              legenda:
                'Orquestração e **idempotência** andam juntas: reexecutar só é seguro se a tarefa suporta repetição.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quebre o pipeline em tarefas **pequenas e com um objetivo claro**. Se a etapa de carga falha, não é preciso refazer a extração.',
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
          titulo: 'Desenhando um DAG',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste as tarefas', texto: 'Cada uma com uma responsabilidade clara.' },
                {
                  titulo: 'Defina as dependências',
                  texto: 'O que precisa estar pronto antes de cada tarefa.',
                },
                {
                  titulo: 'Procure paralelismo',
                  texto: 'Tarefas independentes podem rodar juntas.',
                },
                {
                  titulo: 'Defina falhas e alertas',
                  texto: 'Novas tentativas, tempo limite e quem avisar.',
                },
                {
                  titulo: 'Defina o agendamento',
                  texto: 'Horário, frequência e o que fazer se atrasar.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def em_ondas(deps):\n    feitas, restantes, ondas = [], dict(deps), []\n    while restantes:\n        prontas = sorted(t for t, d in restantes.items() if all(x in feitas for x in d))\n        if not prontas:\n            raise ValueError("ciclo nas dependencias")\n        ondas.append(prontas)\n        for t in prontas:\n            feitas.append(t)\n            del restantes[t]\n    return ondas\n\ndeps = {"a": [], "b": [], "c": ["a", "b"], "d": ["c"]}\nprint(em_ondas(deps))   # [[\'a\', \'b\'], [\'c\'], [\'d\']]',
              legenda:
                'As tarefas **a** e **b** rodam juntas; **c** espera as duas; **d** é a última.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Desenhe o DAG de um pipeline com **duas extrações**, uma junção, uma validação e uma carga.',
                'Explique por que **ciclos** tornam um DAG inválido, com um exemplo.',
                'Diga o que deve acontecer quando a tarefa de **carga** falha após a de validação ter sucesso.',
                'Proponha **alertas úteis** para um pipeline diário.',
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
                '**Tarefas gigantes** que fazem tudo: qualquer falha obriga a refazer o pipeline inteiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dependências esquecidas**: uma tarefa roda com dados incompletos porque a anterior não havia terminado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Novas tentativas em tarefas não idempotentes**: uma repetição gera duplicatas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Horários fixos sem considerar atrasos**: a tarefa roda às 2h mesmo que a origem ainda não tenha entregado os dados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Segredos (senhas, chaves) **não devem** ficar no código do pipeline. Use um **cofre de segredos** ou variáveis protegidas do orquestrador.',
            },
          ],
        },
        {
          titulo: 'Por dentro: dependência de tempo e de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há dois estilos de agendamento: por **tempo** ("rodar todo dia às 2h") e por **dados** ("rodar quando o arquivo chegar"). O segundo é mais robusto, pois não depende de adivinhar a hora em que a origem termina, mas exige **sensores** que verifiquem a chegada do dado. Também é comum tratar cada execução como referente a uma **data lógica** (por exemplo, "os dados de ontem"): assim, reexecutar uma data antiga (*backfill*) produz exatamente o resultado que aquela data teria gerado, desde que as tarefas sejam idempotentes.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um DAG?** Grafo dirigido sem ciclos de tarefas e dependências.',
                '**Para que serve o orquestrador?** Executar tarefas na ordem, agendar, repetir e alertar.',
                '**O que é ordenação topológica?** Uma ordem em que cada tarefa vem depois de suas dependências.',
                '**Por que tarefas idempotentes?** Para permitir repetições seguras.',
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
                'Em equipes de dados, o orquestrador é o **painel de controle** do dia a dia: mostra quais pipelines rodaram, quais falharam e quanto tempo levaram. O bom engenheiro **lê os logs**, entende **por que** uma tarefa falhou e decide entre reexecutar, corrigir ou avisar a origem. Documentar os pipelines (o que cada um faz, quem é o responsável e o que fazer em caso de falha) reduz o tempo de resposta em plantões e facilita a passagem de conhecimento.',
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
                ['DAG', 'tarefas e dependências, sem ciclos'],
                ['Orquestrador', 'executa na ordem, agenda, repete e alerta'],
                ['Ordenação topológica', 'tarefa depois de suas dependências'],
                ['Paralelismo', 'tarefas independentes rodam juntas'],
                ['Retry', 'repetir exige tarefa idempotente'],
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
                  'Como detectar um ciclo?',
                  'quando nenhuma tarefa fica pronta e ainda restam tarefas',
                ],
                ['Tempo x dados?', 'agendar por hora ou por chegada do dado'],
                ['Por que tarefas pequenas?', 'falha isolada, reexecução barata'],
                ['Onde guardar senhas?', 'em um cofre de segredos'],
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
                'Você concluiu **Engenharia de Dados**: ETL, qualidade, formatos e partições, carga incremental e orquestração.',
                'Pratique desenhando o **DAG de um pipeline fictício** de vendas, com regras de qualidade e carga incremental idempotente.',
                'Refaça os desafios de código e revise as **cartas de revisão**.',
                'Próxima disciplina da jornada: **Engenharia de Prompt**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
