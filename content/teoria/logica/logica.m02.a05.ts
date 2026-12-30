import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m02.a05',
  resumo:
    'Funções que chamam a si mesmas: caso base, passo recursivo, a pilha de chamadas, exemplos clássicos e quando preferir um laço.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Resolver um problema com ele mesmo, menor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função é **recursiva** quando chama a si mesma, sempre com um problema **menor**, até chegar a um caso tão simples que a resposta é óbvia. É como as bonecas russas: para saber quantas bonecas há, abra uma e pergunte "quantas há dentro?", repetindo até a menor, que não tem nenhuma dentro.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Toda recursão tem **duas partes obrigatórias**: o **caso base** (quando para, resposta direta) e o **passo recursivo** (reduz o problema e chama a si mesma). Sem caso base, a função chama a si mesma para sempre e o programa estoura a pilha.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Caso base', texto: 'A entrada mais simples, com resposta imediata.' },
                { termo: 'Passo recursivo', texto: 'A chamada a si mesma com um problema menor.' },
                {
                  termo: 'Pilha de chamadas',
                  texto: 'Onde ficam as chamadas pendentes, aguardando o resultado das menores.',
                },
                {
                  termo: 'Estouro de pilha',
                  texto: 'Erro por chamadas demais (recursão sem fim).',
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
          titulo: 'O exemplo clássico: fatorial',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O fatorial de n é n × (n-1) × ... × 1. Observe que fat(n) = n × fat(n-1). O problema contém uma versão menor de si mesmo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'funcao fat(n: inteiro): inteiro\ninicio\n  se n <= 1 entao\n    retorne 1\n  fimse\n  retorne n * fat(n - 1)\nfimfuncao',
              legenda: 'Caso base: n <= 1 devolve 1. Passo recursivo: n * fat(n - 1).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Chamada', 'Fase', 'O que acontece'],
              linhas: [
                ['fat(4)', 'ida', 'precisa de 4 * fat(3)'],
                ['fat(3)', 'ida', 'precisa de 3 * fat(2)'],
                ['fat(2)', 'ida', 'precisa de 2 * fat(1)'],
                ['fat(1)', 'base', 'devolve 1'],
                ['fat(2)', 'volta', '2 * 1 = 2'],
                ['fat(3)', 'volta', '3 * 2 = 6'],
                ['fat(4)', 'volta', '4 * 6 = 24'],
              ],
              legenda:
                'Na ida as chamadas empilham sem calcular; na volta cada uma completa a conta pendente.',
            },
          ],
        },
        {
          titulo: 'Receita para pensar recursivamente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o caso base',
                  texto:
                    'Qual é a menor entrada com resposta óbvia? (n = 0 ou n = 1, lista vazia...)',
                },
                {
                  titulo: 'Confie na chamada menor',
                  texto:
                    'Suponha que a função já funciona para o problema menor; não tente seguir mentalmente todas as chamadas.',
                },
                {
                  titulo: 'Componha a resposta',
                  texto:
                    'Como obter a solução de n a partir da de n - 1? (n * fat(n-1), 1 + tamanho(resto)...)',
                },
                {
                  titulo: 'Garanta que encolhe',
                  texto: 'Cada chamada deve ficar mais perto do caso base.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Outro exemplo: Fibonacci',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada número da sequência é a soma dos dois anteriores: 0, 1, 1, 2, 3, 5, 8, 13...',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'funcao fib(n: inteiro): inteiro\ninicio\n  se n <= 1 entao\n    retorne n\n  fimse\n  retorne fib(n - 1) + fib(n - 2)\nfimfuncao',
              legenda: 'Dois casos base (0 e 1) e duas chamadas recursivas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'A versão ingênua de Fibonacci **repete muito trabalho**: fib(40) faz centenas de milhões de chamadas. A solução é guardar resultados já calculados (**memoização**) ou usar um laço.',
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
          titulo: 'Recursão sobre listas e pastas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A recursão brilha quando o dado tem estrutura "dentro de si mesmo". Somar uma lista: a soma é o primeiro elemento mais a soma do resto. Contar arquivos: os arquivos da pasta mais os de cada subpasta, que são pastas também.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function somar(lista) {\n  if (lista.length === 0) return 0;          // caso base\n  const [primeiro, ...resto] = lista;\n  return primeiro + somar(resto);            // passo recursivo\n}\nconsole.log(somar([4, 7, 1])); // 12\n\nfunction contarArquivos(pasta) {\n  let total = pasta.arquivos.length;\n  for (const sub of pasta.subpastas) total += contarArquivos(sub);\n  return total;\n}',
              legenda: 'Em estruturas de árvore, a recursão é a forma mais natural de percorrer.',
            },
          ],
        },
        {
          titulo: 'Busca binária recursiva',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'A busca binária também é recursiva: "procurar no vetor inteiro" vira "procurar na metade certa". O caso base é achar o elemento ou a faixa ficar vazia.',
            },
          ],
        },
        {
          titulo: 'Recursão contra laço',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Recursão', 'Laço'],
              linhas: [
                ['Clareza em problemas de árvore e divisão', 'muito boa', 'trabalhosa'],
                ['Consumo de memória', 'usa a pilha (uma entrada por chamada)', 'constante'],
                ['Risco', 'estouro de pilha', 'laço infinito'],
                ['Desempenho', 'chamadas têm um custo', 'geralmente mais rápido'],
              ],
              legenda: 'Tudo que se faz com recursão dá para fazer com laços (e vice-versa).',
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
                '**Esquecer o caso base** ou escrevê-lo de forma que nunca é alcançado. Resultado: estouro de pilha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Não reduzir o problema.** Chamar `fat(n)` dentro de `fat(n)` repete a mesma entrada para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tentar acompanhar tudo de cabeça.** Verifique só três coisas: o caso base está certo? O passo reduz? Supondo a chamada menor correta, a composição está certa?',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fibonacci ingênuo em n grande.** Muita repetição: use memoização ou iteração.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Cada chamada ocupa memória na pilha. Recursão com milhares de níveis pode estourar a pilha em muitas linguagens; nesses casos, converta para laço.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva o caso base primeiro.',
                'Teste primeiro as entradas menores (0, 1, 2).',
                'Se o problema não tem estrutura repetida natural, prefira o laço.',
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
                ['Recursão', 'a função chama a si mesma com problema menor'],
                ['Caso base', 'quando parar'],
                ['Passo recursivo', 'reduz e chama'],
                ['Pilha', 'guarda as chamadas pendentes'],
                ['Perigo', 'sem caso base, estouro de pilha'],
                ['Alternativa', 'laço ou memoização'],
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
                ['Quanto vale fat(5)?', '120'],
                ['Quais são as duas partes de uma recursão?', 'caso base e passo recursivo'],
                ['O que causa estouro de pilha?', 'recursão sem fim ou muito profunda'],
                ['fib(6) = ?', '8'],
                ['Onde a recursão é mais natural?', 'árvores, pastas e divisão em partes'],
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
                'Faça os exercícios e o laboratório de recursão.',
                'Você concluiu a teoria de **Lógica de Programação**. Próxima disciplina: **Matemática**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
