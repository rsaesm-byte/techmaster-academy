import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engenharia-dados.m01.a04',
  resumo:
    'Carga incremental e idempotência: carga completa, carga incremental, marca d’água, upsert, chave, idempotência, reexecução, duplicatas, registros alterados, exclusões, janela de reprocessamento, backfill',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Não recarregar tudo sempre',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Recarregar **toda a base** todos os dias funciona quando os dados são pequenos, mas se torna **caro e lento** conforme crescem. Na **carga incremental**, apenas os registros **novos ou alterados** desde a última execução entram no destino. Isso economiza tempo, dinheiro e carga na origem.',
            },
            {
              tipo: 'texto',
              texto:
                'O grande cuidado é a **repetição**. Pipelines falham, a rede cai, alguém reexecuta a tarefa manualmente. Se cada execução simplesmente **insere** as linhas, uma reexecução causa **duplicatas**, e os totais dos relatórios saem inflados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Preencher uma **ficha de cadastro**: se a pessoa já existe, você **atualiza** a ficha; se não existe, **cria** uma nova. Entregar a mesma ficha duas vezes não cria duas pessoas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Carga', 'O que faz', 'Vantagem', 'Desvantagem'],
              linhas: [
                ['Completa', 'substitui tudo', 'simples e consistente', 'cara e lenta com volume'],
                [
                  'Incremental',
                  'adiciona só o que mudou',
                  'rápida e barata',
                  'exige controle do que já entrou',
                ],
              ],
              legenda:
                'Muitos pipelines usam **incremental no dia a dia** e **completa de vez em quando** para conferir.',
            },
          ],
        },
        {
          titulo: 'O upsert e a idempotência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A solução clássica é o **upsert** (*update + insert*): se o **id** já existe no destino, **atualiza**; se não existe, **insere**. Com ele o pipeline se torna **idempotente**: rodar uma vez ou dez vezes com os mesmos dados produz **o mesmo resultado**. Idempotência é uma das propriedades mais importantes de um pipeline confiável.',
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
          titulo: 'Como saber o que é novo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como funciona', 'Cuidado'],
              linhas: [
                [
                  'Marca d’água (watermark)',
                  'guarda a maior data de alteração já carregada',
                  'registros com data atrasada podem ser perdidos',
                ],
                [
                  'Coluna de alteração',
                  'a origem tem data de atualização por registro',
                  'precisa ser mantida de forma confiável',
                ],
                [
                  'Comparação por hash',
                  'compara um resumo de cada linha',
                  'custo de calcular os hashes',
                ],
                [
                  'Captura de mudanças (CDC)',
                  'lê o registro de alterações do banco',
                  'mais complexa de configurar',
                ],
              ],
              legenda: 'Se a origem **não marca** as alterações, a carga incremental fica difícil.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                "destino = {1: \"a\"}\nnovos = {1: \"A\", 2: \"b\"}\nfor id_, valor in novos.items():\n    destino[id_] = valor          # upsert: atualiza ou insere\nprint(destino)                     # {1: 'A', 2: 'b'}\nfor id_, valor in novos.items():\n    destino[id_] = valor          # reexecucao: mesmo resultado\nprint(destino)                     # {1: 'A', 2: 'b'}",
              legenda:
                'Atribuir a uma **chave de dicionário** é um upsert natural: existe, atualiza; não existe, cria.',
            },
          ],
        },
        {
          titulo: 'Idempotência e atomicidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além do upsert, ajudam a idempotência: **gravar por partição** (reescrever a pasta do dia inteira), **usar tabelas temporárias** e só trocar no final, e **registrar execuções**. A **atomicidade** garante que a carga termine **por completo ou não aconteça**, sem deixar metade dos dados gravados caso falhe no meio.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Projete supondo que **toda tarefa será executada duas vezes** em algum momento. Se isso não causa problema, o pipeline é robusto.',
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
          titulo: 'Carga incremental com marca d’água',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia a marca d’água',
                  texto: 'A maior data de alteração já carregada (ou uma data inicial).',
                },
                {
                  titulo: 'Extraia o que é mais novo',
                  texto: 'Registros com alteração posterior à marca.',
                },
                {
                  titulo: 'Faça o upsert',
                  texto: 'Atualize existentes e insira novos pela chave.',
                },
                {
                  titulo: 'Atualize a marca',
                  texto: 'Somente depois que a carga terminar com sucesso.',
                },
                { titulo: 'Registre a execução', texto: 'Quantidades e horários.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def incremental(origem, destino, marca):\n    novas = [r for r in origem if r["alterado"] > marca]\n    for r in novas:\n        destino[r["id"]] = r["valor"]\n    nova_marca = max([r["alterado"] for r in novas], default=marca)\n    return nova_marca\n\norigem = [\n    {"id": 1, "valor": 10, "alterado": 5},\n    {"id": 2, "valor": 20, "alterado": 8},\n]\ndestino = {}\nmarca = incremental(origem, destino, 0)\nprint(destino, marca)          # {1: 10, 2: 20} 8\nprint(incremental(origem, destino, marca))   # 8 (nada novo)',
              legenda:
                'Rodar de novo com a marca atualizada **não carrega nada**, e o destino permanece igual.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Explique o que acontece se um pipeline **só insere** e é executado duas vezes.',
                'Escreva um **upsert** para listas de dicionários usando o id como chave.',
                'Descreva como tratar **registros excluídos** na origem.',
                'Proponha uma forma de **reprocessar** os últimos 3 dias sem duplicar dados.',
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
                '**Atualizar a marca d’água antes** de terminar a carga: se falhar, os dados do intervalo nunca serão carregados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Só inserir, nunca atualizar**: dados antigos ficam desatualizados ou duplicados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar exclusões**: registros apagados na origem continuam no destino.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar em uma data de alteração que não é atualizada** em todas as mudanças.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Registros que chegam **atrasados** (com data anterior à marca) podem ser perdidos. Uma **janela de reprocessamento** (recarregar os últimos N dias) cobre esses casos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: exclusões e histórico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em cargas incrementais, as **exclusões** são as mais difíceis de capturar, pois o registro simplesmente deixa de existir. Soluções: a origem usa **exclusão lógica** (um campo "excluído" em vez de apagar), o pipeline compara **listas de ids** periodicamente ou usa **CDC**. Para manter o **histórico de mudanças**, usa-se a técnica de **dimensão com histórico** (*slowly changing dimension*), que guarda cada versão do registro com datas de início e fim, permitindo responder "como era esse dado em março?".',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é carga incremental?** Carregar só o que é novo ou alterado.',
                '**O que é upsert?** Atualizar se existe, inserir se não existe.',
                '**O que é idempotência?** Reexecutar sem alterar o resultado.',
                '**O que é marca d’água?** A última alteração já carregada.',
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
                'No dia a dia, é comum ter que **reexecutar** cargas após falhas ou correções na origem (*backfill*). Pipelines idempotentes permitem fazer isso com tranquilidade: basta rodar de novo o período afetado. Os pipelines que não são idempotentes exigem **limpezas manuais** arriscadas antes de cada reprocessamento e costumam ser fonte de incidentes. Por isso a idempotência é um dos primeiros itens em uma revisão de código de pipelines.',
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
                ['Carga incremental', 'só novos ou alterados'],
                ['Upsert', 'atualiza se existe, insere se não'],
                ['Idempotência', 'reexecutar dá o mesmo resultado'],
                ['Marca d’água', 'maior alteração já carregada'],
                ['Janela', 'reprocessar os últimos N dias'],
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
                ['Risco de só inserir?', 'duplicatas ao reexecutar'],
                ['Quando atualizar a marca?', 'só após a carga terminar'],
                ['Como tratar exclusões?', 'exclusão lógica, comparação de ids ou CDC'],
                ['O que é backfill?', 'reprocessar um período passado'],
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
                'Próxima aula: **Orquestração: tarefas e dependências (DAG)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
