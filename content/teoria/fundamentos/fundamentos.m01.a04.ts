import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m01.a04',
  resumo:
    'O que acontece, passo a passo, quando um programa roda: o processador busca uma instrução na memória, entende e executa, bilhões de vezes por segundo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'As duas peças centrais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um computador de uso geral gira em torno de duas peças. A **CPU** (processador) executa instruções. A **memória RAM** guarda, enquanto o computador está ligado, os programas em execução e os dados que eles usam. A CPU lê a memória, calcula e escreve de volta. Todo o resto (disco, vídeo, rede) conversa com essas duas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Programa e dados vivem na mesma memória. Um programa é só uma sequência de números (instruções) que a CPU sabe interpretar. Essa é a ideia do computador de **programa armazenado** (arquitetura de von Neumann).',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'CPU',
                  texto: 'Executa instruções e faz contas; é o "cérebro" que obedece.',
                },
                { termo: 'RAM', texto: 'Memória rápida e temporária; esquece tudo ao desligar.' },
                {
                  termo: 'Armazenamento',
                  texto: 'SSD ou HD; guarda arquivos permanentemente, mas é bem mais lento.',
                },
                {
                  termo: 'Clock',
                  texto: 'Relógio que marca o ritmo de trabalho da CPU, medido em GHz.',
                },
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
          titulo: 'Dentro da CPU',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Função'],
              linhas: [
                ['Unidade de controle', 'busca e decodifica instruções; coordena as outras partes'],
                ['ULA (unidade lógica e aritmética)', 'faz somas, comparações e operações lógicas'],
                ['Registradores', 'minúsculas memórias dentro da CPU, as mais rápidas de todas'],
                ['Contador de programa (PC)', 'guarda o endereço da próxima instrução'],
                [
                  'Cache',
                  'memória rápida entre a CPU e a RAM (veja a aula de hierarquia de memória)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Imagine uma cozinha: a unidade de controle é o chefe que lê a receita; a ULA é o cozinheiro que executa; os registradores são a bancada onde ficam os ingredientes em uso; a RAM é a despensa ao lado.',
            },
          ],
        },
        {
          titulo: 'O ciclo busca-decodifica-executa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Buscar',
                  texto:
                    'A CPU lê, no endereço apontado pelo contador de programa, a próxima instrução na memória.',
                },
                {
                  titulo: 'Decodificar',
                  texto:
                    'A unidade de controle descobre o que a instrução pede (somar, copiar, comparar, saltar...).',
                },
                {
                  titulo: 'Executar',
                  texto:
                    'A ULA ou outro circuito realiza a operação; o resultado vai para um registrador ou para a memória.',
                },
                {
                  titulo: 'Avançar',
                  texto:
                    'O contador de programa passa para a próxima instrução (ou salta para outra, se foi um desvio). E recomeça.',
                },
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Esse ciclo se repete **bilhões de vezes por segundo**. Uma CPU de 3 GHz tem 3 bilhões de "batidas" de clock por segundo; instruções simples levam poucas batidas.',
            },
          ],
        },
        {
          titulo: 'Memória e endereços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A RAM é uma enorme fila de "caixinhas" de 1 byte, cada uma com um número de endereço (0, 1, 2...). Para ler ou gravar, a CPU informa o endereço. Em sistemas de 64 bits, os endereços podem ter 64 bits, o que permite, em teoria, enxergar quantidades gigantescas de memória.',
            },
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'CPUs modernas têm vários **núcleos** (cores): cada um é uma CPU completa. Vários núcleos executam várias coisas ao mesmo tempo, mas um programa só aproveita isso se for escrito para dividir o trabalho.',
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
          titulo: 'Um programa minúsculo, instrução por instrução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para ver o ciclo em ação, imagine uma CPU didática com instruções simples. O programa abaixo soma 5 + 3 e guarda o resultado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '1: CARREGAR A, 5     (coloca 5 no registrador A)\n2: CARREGAR B, 3     (coloca 3 no registrador B)\n3: SOMAR A, B        (A = A + B  => 8)\n4: GUARDAR A, [100]  (grava 8 no endereço 100 da memória)\n5: PARAR',
              legenda:
                'Cada linha é uma instrução em um endereço da memória; o contador de programa vai de 1 a 5.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passo', 'Contador', 'Instrução', 'Efeito'],
              linhas: [
                ['1', '1', 'CARREGAR A, 5', 'A = 5'],
                ['2', '2', 'CARREGAR B, 3', 'B = 3'],
                ['3', '3', 'SOMAR A, B', 'A = 8'],
                ['4', '4', 'GUARDAR A, [100]', 'memória[100] = 8'],
                ['5', '5', 'PARAR', 'a CPU para'],
              ],
            },
          ],
        },
        {
          titulo: 'Como as linguagens entram',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ninguém escreve só em instruções de máquina. Linguagens como Python ou C# são traduzidas (por um **compilador** ou **interpretador**) para instruções que a CPU entende. Uma única linha como `total = a + b` pode virar várias instruções: ler a, ler b, somar, gravar.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um laço que repete 1 milhão de vezes executa algumas dezenas de milhões de instruções, e ainda assim termina em milissegundos, graças à velocidade da CPU.',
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
          titulo: 'Equívocos comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Mais GHz sempre significa mais rápido."** A velocidade real depende também da arquitetura, do número de núcleos, do cache e da memória. Um processador mais novo a 3 GHz pode vencer um antigo a 4 GHz.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir RAM com armazenamento.** Um computador com 512 GB de SSD e 8 GB de RAM guarda muito, mas só consegue "pensar" em poucos gigas por vez. Programas fecham ou ficam lentos quando a RAM acaba.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Dados na RAM **somem** ao desligar ou ao travar. Por isso editores salvam em disco periodicamente, e por isso "salvar" é um ato à parte.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Ao comprar ou dimensionar uma máquina, olhe o conjunto: núcleos, RAM, tipo de armazenamento (SSD) e cache.',
                'Monitore o uso de CPU e memória antes de culpar o programa por lentidão.',
                'Lembre que a memória é finita: estruturas de dados enormes podem derrubar um programa.',
              ],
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
                ['CPU', 'busca, decodifica e executa instruções'],
                ['ULA', 'faz contas e lógica'],
                ['Registradores', 'memória mínima e velocíssima dentro da CPU'],
                ['PC', 'aponta para a próxima instrução'],
                ['RAM', 'temporária, rápida, perde dados ao desligar'],
                ['Clock', 'ritmo, em GHz'],
                ['Programa armazenado', 'instruções e dados na mesma memória'],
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
                ['Quais são as 3 fases do ciclo da CPU?', 'buscar, decodificar, executar'],
                ['Quem guarda o endereço da próxima instrução?', 'o contador de programa'],
                ['RAM mantém dados sem energia?', 'não'],
                ['O que é um núcleo?', 'uma CPU completa dentro do chip'],
                [
                  'Por que 4 GHz nem sempre vence 3 GHz?',
                  'arquitetura, núcleos e cache também contam',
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
                'Faça os exercícios e o laboratório da CPU didática.',
                'Próxima aula: **arquivos e terminal**, para conversar com o sistema.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
