import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m01.a02',
  resumo:
    'Variáveis são as "caixas com nome" onde o programa guarda dados. Entenda atribuição, tipos de dados, constantes e como acompanhar o valor das variáveis passo a passo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A caixa com etiqueta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa precisa **lembrar** coisas: o nome do usuário, a nota de uma prova, o total de uma compra. A **variável** é um espaço na memória, com um **nome** (a etiqueta) e um **tipo** (o que pode ser guardado nela), que guarda um **valor** de cada vez e pode ser alterado durante a execução.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma variável guarda **um valor por vez**. Quando você guarda um novo valor, o antigo é **substituído** e desaparece. Esse é o erro mais comum de iniciantes: achar que a variável "acumula" valores sozinha.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Variável', texto: 'Espaço nomeado na memória cujo valor pode mudar.' },
                {
                  termo: 'Constante',
                  texto: 'Valor nomeado que não muda durante o programa (por exemplo, PI).',
                },
                { termo: 'Atribuição', texto: 'Guardar um valor em uma variável, com `<-`.' },
                {
                  termo: 'Tipo de dado',
                  texto: 'O que a variável pode guardar: inteiro, real, texto ou lógico.',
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
          titulo: 'Atribuição: o símbolo <-',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em pseudocódigo, `x <- 5` lê-se "x **recebe** 5". Não é uma igualdade de matemática: é uma **ordem** (guarde 5 em x). O lado direito é calculado primeiro, e o resultado é guardado no lado esquerdo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte: 'x <- 3\nx <- x + 1\nescreva(x)',
              legenda: 'Linha 2: calcula x + 1 (que dá 4) e guarda o resultado em x. A saída é 4.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`x <- x + 1` seria impossível como equação matemática, mas faz todo sentido como atribuição: "pegue o valor de x, some 1 e guarde de volta em x".',
            },
          ],
        },
        {
          titulo: 'Os quatro tipos básicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Guarda', 'Exemplos', 'Operações típicas'],
              linhas: [
                [
                  'inteiro',
                  'números sem parte decimal',
                  '10, -3, 0',
                  'somar, subtrair, dividir inteiro, resto',
                ],
                ['real', 'números com vírgula', '3,14; -0,5', 'as quatro operações'],
                [
                  'texto (caractere/cadeia)',
                  'letras, palavras, frases',
                  '"Ana", "Olá!"',
                  'juntar (concatenar), tamanho',
                ],
                ['lógico', 'verdadeiro ou falso', 'verdadeiro, falso', 'e, ou, nao'],
              ],
              legenda:
                'Cada tipo ocupa um espaço de memória diferente e aceita operações diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '"10" (texto) e 10 (número) **não são a mesma coisa**. Com o texto, "10" + "5" pode dar "105" (junta); com números, 10 + 5 dá 15 (soma).',
            },
          ],
        },
        {
          titulo: 'Regras para nomear variáveis',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Comece com uma letra (nunca com número); não use espaços nem acentos em nomes (`nota1`, `totalCompra` ou `total_compra`).',
                'Não use palavras reservadas da linguagem (`se`, `para`, `leia`).',
                'Letras maiúsculas e minúsculas costumam ser diferentes: `Nota` e `nota` podem ser variáveis distintas.',
                'Escolha nomes que digam o que a variável guarda: `idade`, `precoUnitario`.',
              ],
            },
          ],
        },
        {
          titulo: 'Constantes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um valor não deve mudar (a taxa de imposto fixa, o número PI), declare como **constante**. Assim você escreve o valor em **um só lugar**: se mudar, altera numa linha, e evita "números mágicos" espalhados pelo código.',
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
          titulo: 'Teste de mesa: acompanhando as variáveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte: 'a <- 5\nb <- 8\naux <- a\na <- b\nb <- aux\nescreva(a, " ", b)',
              legenda: 'Troca os valores de a e b usando uma variável auxiliar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Linha', 'a', 'b', 'aux'],
              linhas: [
                ['1', '5', '-', '-'],
                ['2', '5', '8', '-'],
                ['3', '5', '8', '5'],
                ['4', '8', '8', '5'],
                ['5', '8', '5', '5'],
              ],
              legenda: 'Na linha 6 é escrito "8 5": os valores foram trocados.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Sem a variável **auxiliar**, a linha `a <- b` destruiria o valor antigo de a antes de ele ser guardado. A auxiliar é o "copo vazio" necessário para trocar o conteúdo de dois copos.',
            },
          ],
        },
        {
          titulo: 'Declarando e usando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'var\n  nome: texto\n  idade: inteiro\n  altura: real\n  maior: logico\ninicio\n  nome <- "Ana"\n  idade <- 20\n  altura <- 1.65\n  maior <- idade >= 18\n  escreva(nome, " tem ", idade, " anos. Maior de idade: ", maior)\nfimalgoritmo',
              legenda: 'O bloco var declara os nomes e tipos; depois do inicio vêm as ações.',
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
                '**Usar a variável antes de dar valor.** Uma variável nova tem lixo ou valor indefinido. Sempre inicialize: `soma <- 0`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `<-` com `=`.** A atribuição guarda um valor; a comparação (`=` ou `==`, conforme a linguagem) pergunta se dois valores são iguais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tipo errado.** Guardar "Ana" em uma variável inteira gera erro. Escolha o tipo pelo dado: contagem é inteiro, preço é real, nome é texto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Números reais não são exatos no computador: em muitas linguagens, 0,1 + 0,2 resulta em algo como 0,30000000000000004. Para dinheiro, use inteiros em centavos ou tipos decimais próprios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Declare cada variável perto de onde ela é usada, com um nome que explique o papel.',
                'Evite reaproveitar a mesma variável para coisas diferentes.',
                'Use constantes no lugar de números soltos (`TAXA` em vez de `0.15`).',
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
                ['Variável', 'nome + tipo + valor; um valor por vez'],
                ['Atribuição', '`<-` guarda o resultado do lado direito'],
                ['Tipos', 'inteiro, real, texto, lógico'],
                ['Constante', 'valor fixo com nome'],
                ['Troca de valores', 'precisa de uma variável auxiliar'],
                ['Inicialização', 'dê valor antes de usar'],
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
                ['Depois de x <- 3 e x <- x * 2, quanto vale x?', '6'],
                ['"7" é o mesmo que 7?', 'não, o primeiro é texto e o segundo é número'],
                ['Qual tipo guarda verdadeiro/falso?', 'lógico'],
                ['Por que precisamos de aux numa troca?', 'para não perder o valor antigo'],
                ['Para que servem constantes?', 'centralizar valores que não mudam'],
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
                'Faça os exercícios e o laboratório de variáveis.',
                'Próxima aula: **operadores**, as contas e comparações.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
