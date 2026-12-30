import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m01.a05',
  resumo:
    'Como mandar o computador repetir tarefas: para, enquanto e repita; contadores e acumuladores; e como evitar laços que nunca terminam.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Repetir sem copiar e colar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagine escrever "Olá" 100 vezes, ou somar os números de 1 a 1000. Copiar o comando seria impraticável. Os **laços de repetição** (ou *loops*) executam um bloco várias vezes. O computador é ótimo nisso: não se cansa e não erra a conta.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Todo laço tem três partes: **onde começa** (inicialização), **até quando continua** (condição) e **como avança** (atualização). Faltou a atualização? O laço nunca termina.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Iteração', texto: 'Uma volta do laço.' },
                {
                  termo: 'Contador',
                  texto: 'Variável que conta voltas ou ocorrências (`cont <- cont + 1`).',
                },
                {
                  termo: 'Acumulador',
                  texto: 'Variável que acumula um total (`soma <- soma + valor`).',
                },
                { termo: 'Condição de parada', texto: 'O que faz o laço terminar.' },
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
          titulo: 'Os três laços',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Laço', 'Estrutura', 'Quando usar', 'Testa a condição'],
              linhas: [
                [
                  'para',
                  'para i de 1 ate 5 faca ... fimpara',
                  'número de repetições conhecido',
                  'antes de cada volta',
                ],
                [
                  'enquanto',
                  'enquanto condição faca ... fimenquanto',
                  'repete enquanto algo for verdadeiro; pode não rodar nenhuma vez',
                  'antes de cada volta',
                ],
                [
                  'repita',
                  'repita ... ate condição',
                  'executa pelo menos uma vez (ex.: pedir dado até ser válido)',
                  'depois de cada volta',
                ],
              ],
              legenda:
                'No `repita`, a condição indica quando **parar**; no `enquanto`, indica quando **continuar**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte: 'para i de 1 ate 3 faca\n  escreva("Volta ", i)\nfimpara',
              legenda:
                'Saída: Volta 1, Volta 2, Volta 3. O i vale 1, 2 e 3 e é atualizado sozinho.',
            },
          ],
        },
        {
          titulo: 'Contador e acumulador',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'soma <- 0\ncont <- 0\npara i de 1 ate 10 faca\n  se i mod 2 = 0 entao\n    soma <- soma + i\n    cont <- cont + 1\n  fimse\nfimpara\nescreva(soma, " ", cont)',
              legenda: 'Soma dos pares de 1 a 10 (2+4+6+8+10 = 30) e quantos são (5). Saída: 30 5.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Inicialize o acumulador com o valor **neutro**: 0 para somas e contagens, 1 para produtos.',
            },
          ],
        },
        {
          titulo: 'Laços com condição incerta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'repita\n  escreva("Digite uma nota de 0 a 10: ")\n  leia(nota)\nate nota >= 0 e nota <= 10',
              legenda:
                'O laço repete até o usuário digitar uma nota válida (validação de entrada).',
            },
            {
              tipo: 'texto',
              texto:
                'Já o `enquanto` é ideal quando você nem sabe se vai repetir: `enquanto saldo >= preco faca ... fimenquanto`.',
            },
          ],
        },
        {
          titulo: 'Laços aninhados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um laço pode conter outro. O laço de fora avança uma vez, e o de dentro completa **todas** as suas voltas a cada volta do de fora. Assim se percorrem tabelas, tabuadas e combinações. O total de execuções do bloco interno é o produto das voltas: 3 voltas de fora × 4 de dentro = 12 execuções.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'para linha de 1 ate 3 faca\n  para coluna de 1 ate 4 faca\n    escreva(linha * coluna, " ")\n  fimpara\nfimpara',
              legenda: 'Gera uma pequena tabuada 3 por 4: 12 números no total.',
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
          titulo: 'Teste de mesa de um laço',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'n <- 5\nfat <- 1\npara i de 2 ate n faca\n  fat <- fat * i\nfimpara\nescreva(fat)',
              legenda: 'Fatorial de 5.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Volta', 'i', 'fat (depois)'],
              linhas: [
                ['início', '-', '1'],
                ['1', '2', '2'],
                ['2', '3', '6'],
                ['3', '4', '24'],
                ['4', '5', '120'],
              ],
              legenda: 'Saída: 120.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar um laço',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'O que se repete?',
                  texto: 'Identifique o trabalho que é igual a cada volta.',
                },
                {
                  titulo: 'O que muda a cada volta?',
                  texto: 'Esse é o contador, o acumulador ou o dado lido.',
                },
                { titulo: 'Quando para?', texto: 'Número fixo de voltas, ou uma condição.' },
                {
                  titulo: 'Inicialize antes',
                  texto: 'Contadores e acumuladores recebem seu valor inicial antes do laço.',
                },
                { titulo: 'Teste de mesa', texto: 'Rode 2 ou 3 voltas à mão e confira o final.' },
              ],
            },
          ],
        },
        {
          titulo: 'Média de valores até o usuário digitar 0',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'soma <- 0\ncont <- 0\nleia(v)\nenquanto v <> 0 faca\n  soma <- soma + v\n  cont <- cont + 1\n  leia(v)\nfimenquanto\nse cont > 0 entao\n  escreva("Média: ", soma / cont)\nsenao\n  escreva("Nenhum valor")\nfimse',
              legenda:
                'O valor 0 é o "sentinela" que encerra a leitura; a primeira leitura vem antes do laço.',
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
                '**Laço infinito.** `enquanto i <= 10 faca escreva(i) fimenquanto` nunca termina, porque o i nunca muda. Garanta que algo dentro do laço aproxima a condição de ficar falsa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Erro por um (off-by-one).** `para i de 1 ate 10` roda 10 vezes; `de 0 ate 10` roda 11. Confira os limites.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Inicializar dentro do laço.** Colocar `soma <- 0` dentro do laço zera o acumulador a cada volta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a segunda leitura** num laço com sentinela: o programa fica relendo o mesmo valor para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se o programa "travou" sem erro, suspeite de um laço infinito. Interrompa e verifique a condição de parada e a atualização das variáveis.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira `para` quando sabe quantas voltas; `enquanto`/`repita` quando depende de uma condição.',
                'Coloque um limite máximo de tentativas em laços que dependem do usuário ou da rede.',
                'Dê nomes que expliquem o papel de cada contador (`tentativas`, `total`).',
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
                ['para', 'número de voltas conhecido'],
                ['enquanto', 'testa antes; pode não executar'],
                ['repita ... ate', 'testa depois; executa ao menos uma vez'],
                ['Contador / acumulador', 'inicializar antes do laço'],
                ['Laço infinito', 'condição nunca fica falsa'],
                ['Sentinela', 'valor especial que encerra a leitura'],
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
                ['Quantas vezes roda `para i de 3 ate 7`?', '5'],
                ['Qual laço executa pelo menos uma vez?', 'repita'],
                ['Valor inicial de um acumulador de produto?', '1'],
                ['O que causa laço infinito?', 'condição que nunca muda para falsa'],
                ['Soma de 1 a 4 em laço?', '10'],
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
                'Faça os exercícios e o laboratório de repetição.',
                'Próximo módulo: **vetores**, para lidar com muitos dados de uma vez.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
