import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'so.m01.a04',
  resumo:
    'Concorrência e deadlock: condições de corrida, seção crítica, mutex, semáforos, monitores, produtor-consumidor, as quatro condições do deadlock, prevenção, detecção, o jantar dos filósofos e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando duas coisas mexem no mesmo dado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Concorrência** é ter várias tarefas em andamento ao mesmo tempo, compartilhando recursos. É poderosa, mas perigosa: se duas threads alteram o mesmo dado sem coordenação, o resultado depende de **quem chega primeiro**, o que se chama **condição de corrida** (*race condition*). Para evitar, usa-se **sincronização**; mas sincronizar mal pode levar a **deadlock**, quando tarefas ficam esperando umas pelas outras para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Dois colegas editando **o mesmo documento ao mesmo tempo, sem controle de versão**: o último a salvar apaga o trabalho do outro. A sincronização é a regra "só uma pessoa edita por vez". O deadlock é cada um esperando o outro liberar o arquivo que ele próprio está segurando.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Condição de corrida',
                  texto: 'Resultado errado por dependência da ordem de execução.',
                },
                {
                  termo: 'Seção crítica',
                  texto:
                    'Trecho que acessa dado compartilhado e não pode ser executado por duas tarefas juntas.',
                },
                { termo: 'Mutex', texto: 'Trava que só uma tarefa segura por vez.' },
                { termo: 'Semáforo', texto: 'Contador que controla quantas tarefas podem entrar.' },
                { termo: 'Deadlock', texto: 'Impasse: ninguém avança.' },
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
          titulo: 'A condição de corrida em ação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import threading\n\ncontador = 0\n\ndef incrementar():\n    global contador\n    for _ in range(100_000):\n        contador += 1          # NÃO é atômico: ler, somar, gravar\n\nts = [threading.Thread(target=incrementar) for _ in range(4)]\nfor t in ts: t.start()\nfor t in ts: t.join()\nprint(contador)                # esperado 400000; pode dar menos',
              legenda:
                '`contador += 1` são três passos. Duas threads podem ler o mesmo valor e gravar o mesmo resultado, perdendo um incremento.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'trava = threading.Lock()\n\ndef incrementar_seguro():\n    global contador\n    for _ in range(100_000):\n        with trava:            # seção crítica protegida\n            contador += 1',
              legenda:
                'Com a trava, só uma thread por vez executa o trecho. O resultado é sempre 400000, ao custo de um pouco de velocidade.',
            },
          ],
        },
        {
          titulo: 'Ferramentas de sincronização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Ideia', 'Exemplo de uso'],
              linhas: [
                ['Mutex / lock', 'só um por vez', 'proteger uma variável ou estrutura'],
                ['Semáforo', 'até N por vez', 'limitar a 5 conexões ao banco ao mesmo tempo'],
                [
                  'Monitor / variável de condição',
                  'esperar até uma condição ser verdadeira',
                  'consumidor espera haver item na fila',
                ],
                ['Operações atômicas', 'instruções indivisíveis', 'contadores simples'],
                [
                  'Filas thread-safe',
                  'já cuidam da sincronização',
                  '`queue.Queue` entre produtor e consumidor',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'As quatro condições do deadlock (Coffman)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Condição', 'Significado'],
              linhas: [
                ['Exclusão mútua', 'o recurso só pode ser usado por um de cada vez'],
                ['Posse e espera', 'quem segura um recurso pede outro sem soltar o primeiro'],
                ['Não preempção', 'o recurso não pode ser tirado à força'],
                ['Espera circular', 'A espera B, que espera C, que espera A'],
              ],
              legenda:
                'O deadlock só acontece quando **as quatro** ocorrem juntas. Quebrar uma delas o previne.',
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
          titulo: 'Provocando e evitando um deadlock',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import threading, time\n\na, b = threading.Lock(), threading.Lock()\n\ndef tarefa1():\n    with a:\n        time.sleep(0.1)\n        with b:                 # espera b, que a tarefa2 segura\n            print("tarefa1 ok")\n\ndef tarefa2():\n    with b:\n        time.sleep(0.1)\n        with a:                 # espera a, que a tarefa1 segura -> DEADLOCK\n            print("tarefa2 ok")\n\n# CORREÇÃO: todas as tarefas pegam as travas SEMPRE na mesma ordem (a, depois b)\ndef tarefa2_corrigida():\n    with a:\n        with b:\n            print("tarefa2 ok")',
              legenda:
                'Ordem global de aquisição quebra a espera circular: é a defesa mais simples e usada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como evita', 'Custo'],
              linhas: [
                [
                  'Prevenção',
                  'garantir que uma das 4 condições nunca ocorra (ex.: ordem fixa de travas)',
                  'restringe o projeto',
                ],
                [
                  'Evitação',
                  'só conceder recurso se o estado continuar "seguro" (algoritmo do banqueiro)',
                  'precisa saber as necessidades antecipadamente',
                ],
                [
                  'Detecção e recuperação',
                  'permite o deadlock, detecta e derruba uma das tarefas',
                  'perda de trabalho (é o que o SQL Server faz)',
                ],
                [
                  'Ignorar',
                  'assume que é raro (abordagem de muitos SOs de uso geral)',
                  'reiniciar quando ocorrer',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Produtor-consumidor',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import queue, threading\n\nfila = queue.Queue(maxsize=5)      # já é thread-safe e bloqueia quando cheia ou vazia\n\ndef produtor():\n    for i in range(10):\n        fila.put(f"item {i}")      # espera se a fila estiver cheia\n    fila.put(None)                 # sinal de fim\n\ndef consumidor():\n    while (item := fila.get()) is not None:\n        print("processando", item)\n\nthreading.Thread(target=produtor).start()\nthreading.Thread(target=consumidor).start()',
              legenda: 'Usar a fila pronta evita escrever travas à mão e reduz erros.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Você verá concorrência em bancos de dados (bloqueios e deadlocks em transações), em sistemas web (muitas requisições mexendo no mesmo recurso) e em automações com várias threads. Ao investigar "erro intermitente que só acontece sob carga", suspeite de condição de corrida: o problema é difícil de reproduzir porque depende de tempo. Logs com horário e identificação da thread ajudam muito.',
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
                '**Compartilhar variáveis mutáveis entre threads sem proteção**, achando que "é só um contador".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Travas demais ou muito grandes**: o programa vira sequencial e lento (contenção).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de liberar a trava** (sem `with`/`try...finally`): as outras tarefas ficam bloqueadas para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordens diferentes de aquisição de travas** entre tarefas: receita certa de deadlock.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Testes passam, produção falha:** erros de concorrência dependem de tempo e carga. Revisão de código e testes de estresse são essenciais.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma automação processa chamados em paralelo com 8 threads e, de vez em quando, grava dois registros com o mesmo número de protocolo. O contador do próximo número era lido e incrementado sem trava. A correção foi usar uma operação atômica no banco (uma sequência) em vez de calcular o número no programa. A lição: quando o recurso compartilhado é um banco de dados, deixe **ele** coordenar, pois já tem mecanismos prontos e testados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o jantar dos filósofos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cinco filósofos sentam-se a uma mesa redonda, com um garfo entre cada par, e precisam de **dois garfos** para comer. Se todos pegarem o garfo da esquerda ao mesmo tempo, ninguém consegue o da direita: deadlock. Soluções: numerar os garfos e pegar sempre o de menor número primeiro (ordem global), limitar a quatro os filósofos à mesa (semáforo) ou fazer um deles pegar na ordem contrária. O problema é clássico porque resume a tensão entre **concorrência**, **recursos limitados** e **espera circular**.',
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
                ['Condição de corrida', 'resultado depende da ordem'],
                ['Seção crítica', 'trecho protegido por mutex'],
                ['Semáforo', 'até N tarefas por vez'],
                ['4 condições', 'exclusão, posse e espera, não preempção, espera circular'],
                ['Prevenção', 'ordem fixa de travas'],
                ['Filas thread-safe', 'evitam travas manuais'],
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
                  'O que é condição de corrida?',
                  'erro causado por acesso simultâneo sem coordenação',
                ],
                ['Para que serve um mutex?', 'garantir que só uma tarefa execute a seção crítica'],
                [
                  'Quais as 4 condições do deadlock?',
                  'exclusão mútua, posse e espera, não preempção, espera circular',
                ],
                ['Como evitar espera circular?', 'adquirir travas sempre na mesma ordem'],
                ['O que o SQL Server faz em um deadlock?', 'escolhe uma vítima e a desfaz'],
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
                'Próxima aula: **Sistemas de arquivos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
