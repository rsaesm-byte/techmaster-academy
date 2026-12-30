import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m02.a02',
  resumo:
    'Dividir para conquistar: funções e procedimentos, parâmetros, retorno, escopo das variáveis e a pilha de chamadas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Mini-programas com nome',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'À medida que os programas crescem, escrever tudo em um bloco só vira bagunça: trechos repetidos, difíceis de achar e de corrigir. A solução é **dividir** o programa em **sub-rotinas**: pequenos pedaços com **nome**, cada um responsável por uma tarefa. Existem dois tipos: a **função** (devolve um resultado) e o **procedimento** (apenas executa uma ação).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Quem **usa** uma função só precisa saber **o que entra e o que sai**, não como ela funciona por dentro. Isso se chama **abstração**, e é a ferramenta mais poderosa para dominar a complexidade.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Função',
                  texto: 'Sub-rotina que recebe valores e devolve um resultado com `retorne`.',
                },
                {
                  termo: 'Procedimento',
                  texto: 'Sub-rotina que executa uma ação e não devolve valor.',
                },
                { termo: 'Parâmetro', texto: 'Variável que recebe os dados na entrada da função.' },
                { termo: 'Argumento', texto: 'O valor concreto passado na chamada.' },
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
          titulo: 'Anatomia de uma função',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'funcao area(base, altura: real): real\ninicio\n  retorne base * altura\nfimfuncao',
              legenda: 'Nome: area. Parâmetros: base e altura (reais). Devolve um real.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Exemplo', 'Função'],
              linhas: [
                ['Nome', 'area', 'identifica a sub-rotina'],
                ['Parâmetros', 'base, altura', 'dados de entrada'],
                ['Tipo de retorno', 'real', 'tipo do resultado'],
                ['Corpo', 'retorne base * altura', 'o trabalho'],
                ['Chamada', 'area(4, 3.5)', 'usar a função; vale 14'],
              ],
            },
          ],
        },
        {
          titulo: 'Procedimento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte: 'procedimento linha()\ninicio\n  escreva("----------")\nfimprocedimento',
              legenda: 'Chamado sozinho em uma linha: `linha()`. Não devolve valor.',
            },
          ],
        },
        {
          titulo: 'Escopo: onde cada variável existe',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Variáveis criadas **dentro** de uma função são **locais**: existem só enquanto ela executa e não são vistas de fora. Variáveis fora de qualquer função são **globais**. Os parâmetros também são locais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Onde vive', 'Cuidado'],
              linhas: [
                ['Local', 'só dentro da função', 'é a escolha padrão: segura e previsível'],
                [
                  'Global',
                  'em todo o programa',
                  'qualquer trecho pode alterá-la: difícil de depurar',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Regra de ouro: a função recebe tudo por **parâmetros** e devolve tudo por **retorno**. Assim fica fácil de testar e de reutilizar.',
            },
          ],
        },
        {
          titulo: 'Passagem por valor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na passagem **por valor**, a função recebe uma **cópia** do argumento: alterar o parâmetro dentro da função **não** muda a variável original de fora. Em algumas linguagens, vetores e objetos são passados por **referência** (a função recebe acesso ao original e pode alterá-lo).',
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
          titulo: 'Usando as funções no programa principal',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'funcao ehPar(n: inteiro): logico\ninicio\n  retorne n mod 2 = 0\nfimfuncao\n\ninicio\n  para i de 1 ate 6 faca\n    se ehPar(i) entao\n      escreva(i, " é par")\n    fimse\n  fimpara\nfimalgoritmo',
              legenda:
                'A condição do `se` usa diretamente o resultado lógico da função, o que deixa o código legível.',
            },
          ],
        },
        {
          titulo: 'A pilha de chamadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando uma função chama outra, o computador "empilha" a chamada: guarda onde estava e começa a nova. Ao terminar, **desempilha** e volta ao ponto onde parou, usando o valor devolvido.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'funcao dobro(x: inteiro): inteiro\ninicio\n  retorne x * 2\nfimfuncao\n\nfuncao quadruplo(x: inteiro): inteiro\ninicio\n  retorne dobro(dobro(x))\nfimfuncao\n\ninicio\n  escreva(quadruplo(3))\nfimalgoritmo',
              legenda: 'quadruplo(3) chama dobro(3) = 6 e depois dobro(6) = 12. Saída: 12.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Pilha durante a execução: principal → quadruplo(3) → dobro(3). Ao terminar dobro(3), ela sai da pilha e quadruplo(3) segue para a segunda chamada.',
            },
          ],
        },
        {
          titulo: 'Parâmetros com valor padrão e vários retornos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitas linguagens permitem **valores padrão** para parâmetros opcionais (`desconto = 0`) e funções que devolvem **mais de um valor** (por exemplo, uma tupla ou um objeto com menor e maior). Isso evita criar variáveis globais só para "levar" resultados para fora. Quando precisar devolver várias informações, agrupe-as em uma estrutura em vez de usar variáveis soltas.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Uma função `estatisticas(vetor)` pode devolver o menor, o maior e a média juntos. Quem chama escolhe o que usar. É bem melhor que três funções que percorrem o vetor três vezes, ou que variáveis globais alteradas por baixo dos panos.',
            },
          ],
        },
        {
          titulo: 'Quando criar uma função',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'O mesmo trecho aparece em dois ou mais lugares.',
                'O trecho tem um nome natural ("calcular desconto", "validar CPF").',
                'O programa principal está ficando longo demais para ser lido de uma vez.',
                'Você quer testar uma parte isoladamente.',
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
                '**Esquecer o `retorne`.** Uma função que calcula mas não devolve produz valor indefinido. Todos os caminhos de uma função devem terminar em `retorne`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escrever na tela em vez de devolver.** Uma função que só faz `escreva` não pode ser reaproveitada em contas. Devolva o valor e deixe quem chama decidir o que fazer com ele.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Número ou tipo de argumentos errado.** `area(4)` falta um argumento; `area("a", 3)` passa um texto onde se espera um real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar variáveis globais dentro da função** (efeito colateral): o programa passa a depender de quem rodou antes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Funções muito longas fazem várias coisas ao mesmo tempo. Se o nome precisa de "e" ("lê e calcula e imprime"), divida em três.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Nome de função é verbo (`calcularMedia`), nome de dado é substantivo.',
                'Uma função, uma responsabilidade.',
                'Documente em um comentário o que entra, o que sai e as condições esperadas.',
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
                ['Função', 'recebe, calcula e devolve com retorne'],
                ['Procedimento', 'só executa uma ação'],
                ['Parâmetro e argumento', 'variável da definição / valor da chamada'],
                ['Escopo', 'local dentro, global fora'],
                ['Pilha', 'chamadas empilham e desempilham'],
                ['Abstração', 'usar sem saber os detalhes'],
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
                ['Qual a diferença entre função e procedimento?', 'a função devolve um valor'],
                ['Quanto vale quadruplo(2)?', '8'],
                ['Variável local é vista fora da função?', 'não'],
                ['Para que serve o retorne?', 'devolver o resultado a quem chamou'],
                ['Por que evitar variáveis globais?', 'dificultam entender e testar o programa'],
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
                'Faça os exercícios e o laboratório de funções.',
                'Próxima aula: **busca em vetores**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
