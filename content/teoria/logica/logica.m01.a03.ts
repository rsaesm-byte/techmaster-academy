import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m01.a03',
  resumo:
    'Operadores aritméticos, relacionais e lógicos: como fazer contas, comparar valores, combinar condições e qual é a ordem em que o computador resolve tudo isso.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Os verbos do programa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se as variáveis são os substantivos, os **operadores** são os verbos: eles combinam valores e produzem novos valores. Há três famílias: **aritméticos** (contas), **relacionais** (comparações, que resultam em verdadeiro ou falso) e **lógicos** (combinam condições).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Toda expressão tem um **resultado** com um tipo. `3 + 4` resulta no inteiro 7; `3 < 4` resulta no valor lógico verdadeiro. Entender o tipo do resultado evita muitos erros de decisão.',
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
          titulo: 'Operadores aritméticos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Símbolo', 'Exemplo', 'Resultado'],
              linhas: [
                ['Soma', '+', '7 + 2', '9'],
                ['Subtração', '-', '7 - 2', '5'],
                ['Multiplicação', '*', '7 * 2', '14'],
                ['Divisão real', '/', '7 / 2', '3,5'],
                ['Divisão inteira', 'div', '7 div 2', '3'],
                ['Resto (módulo)', 'mod', '7 mod 2', '1'],
                ['Potência', '^', '2 ^ 3', '8'],
              ],
              legenda: 'Em algumas linguagens, `//` é a divisão inteira e `%` é o resto.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O **resto** (`mod`) é muito útil: `n mod 2 = 0` diz se n é par; `n mod 10` dá o último dígito; `n mod 7` volta ao início a cada sete (dias da semana).',
            },
          ],
        },
        {
          titulo: 'Operadores relacionais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Pergunta', 'Exemplo', 'Resultado'],
              linhas: [
                ['=', 'é igual?', '5 = 5', 'verdadeiro'],
                ['<>', 'é diferente?', '5 <> 3', 'verdadeiro'],
                ['>', 'é maior?', '3 > 5', 'falso'],
                ['<', 'é menor?', '3 < 5', 'verdadeiro'],
                ['>=', 'é maior ou igual?', '5 >= 5', 'verdadeiro'],
                ['<=', 'é menor ou igual?', '6 <= 5', 'falso'],
              ],
              legenda: 'Em muitas linguagens a igualdade é `==` e a diferença é `!=`.',
            },
          ],
        },
        {
          titulo: 'Operadores lógicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['A', 'B', 'A e B', 'A ou B', 'nao A'],
              linhas: [
                ['verdadeiro', 'verdadeiro', 'verdadeiro', 'verdadeiro', 'falso'],
                ['verdadeiro', 'falso', 'falso', 'verdadeiro', 'falso'],
                ['falso', 'verdadeiro', 'falso', 'verdadeiro', 'verdadeiro'],
                ['falso', 'falso', 'falso', 'falso', 'verdadeiro'],
              ],
              legenda: '**e**: ambos verdadeiros. **ou**: pelo menos um. **nao**: inverte.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '"Pode entrar se tiver 18 anos ou mais **e** tiver ingresso": `idade >= 18 e temIngresso`. Para "entre 10 e 20": `n >= 10 e n <= 20` (não existe `10 <= n <= 20` na maioria das linguagens).',
            },
          ],
        },
        {
          titulo: 'Precedência: quem é resolvido primeiro',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ordem', 'Operadores'],
              linhas: [
                ['1º', 'parênteses ( )'],
                ['2º', 'potência'],
                ['3º', 'multiplicação, divisão, div, mod (da esquerda para a direita)'],
                ['4º', 'soma e subtração'],
                ['5º', 'comparações (<, >, =, ...)'],
                ['6º', 'nao, depois e, depois ou'],
              ],
              legenda: 'Na dúvida, **use parênteses**: eles deixam a intenção clara.',
            },
          ],
        },
        {
          titulo: 'Operadores com texto e conversões de tipo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Textos também têm operações. A mais comum é a **concatenação** (juntar), normalmente com `+` ou `,` no `escreva`. Já a comparação de textos costuma diferenciar maiúsculas de minúsculas: "ana" e "Ana" são valores diferentes. Quando o dado vem como texto (por exemplo, digitado pelo usuário) mas você precisa fazer contas, é necessário **converter** o tipo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Exemplo', 'Resultado'],
              linhas: [
                ['Concatenar', '"Olá, " + "Ana"', '"Olá, Ana"'],
                ['Tamanho de um texto', 'tamanho("banana")', '6'],
                ['Texto para número', 'paraInteiro("42") + 1', '43'],
                ['Número para texto', 'paraTexto(42) + "%"', '"42%"'],
              ],
              legenda: 'Os nomes das funções de conversão variam por linguagem; a ideia é a mesma.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Dados de formulários e arquivos chegam como **texto**. Se você somar sem converter, pode obter "105" em vez de 15. Converta e **valide** antes de calcular.',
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
          titulo: 'Avaliando expressões passo a passo',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`2 + 3 * 4` → primeiro a multiplicação: 3 * 4 = 12; depois 2 + 12 = **14** (e não 20). Com parênteses, `(2 + 3) * 4` = **20**.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '`10 mod 3 = 1 e 7 > 5` → 10 mod 3 = 1; 1 = 1 é verdadeiro; 7 > 5 é verdadeiro; verdadeiro e verdadeiro = **verdadeiro**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'leia(n)\nse n mod 2 = 0 entao\n  escreva("Par")\nsenao\n  escreva("Ímpar")\nfimse',
              legenda: 'Usa o resto da divisão por 2 para classificar o número.',
            },
          ],
        },
        {
          titulo: 'Problemas clássicos com operadores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Expressão'],
              linhas: [
                ['Último dígito de n', 'n mod 10'],
                ['Remover o último dígito', 'n div 10'],
                ['É múltiplo de 5?', 'n mod 5 = 0'],
                ['Média de três notas', '(a + b + c) / 3'],
                [
                  'Ano bissexto (regra completa)',
                  '(ano mod 4 = 0 e ano mod 100 <> 0) ou ano mod 400 = 0',
                ],
                ['Valor com 15% de desconto', 'preco * 0.85'],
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
                '**Esquecer os parênteses na média.** `a + b / 2` calcula a + (b/2). Para a média de dois números, escreva `(a + b) / 2`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir inteiros e esperar casas decimais.** Em várias linguagens, 7 / 2 entre inteiros dá 3. Converta para real quando precisar do 3,5.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir por zero.** Gera erro ou resultado inválido. Teste o divisor antes: `se b <> 0 entao ...`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar real com igualdade exata.** 0,1 + 0,2 = 0,3 pode dar falso por causa do arredondamento. Compare com tolerância.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Confundir `e` com `ou` inverte a lógica. "Fora do intervalo 10 a 20" é `n < 10 ou n > 20` (e nunca `e`, pois nenhum número é ao mesmo tempo menor que 10 e maior que 20).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Nomeie resultados intermediários em vez de empilhar contas longas.',
                'Prefira expressões lógicas positivas e legíveis.',
                'Teste com valores nas bordas: 0, 1, o limite exato e um acima dele.',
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
                ['div e mod', 'quociente inteiro e resto'],
                ['Relacionais', 'resultam em verdadeiro ou falso'],
                ['e / ou / nao', 'todos / pelo menos um / inverte'],
                ['Precedência', 'parênteses, potência, * / mod, + -, comparações, lógicos'],
                ['Par', 'n mod 2 = 0'],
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
                ['17 mod 5 = ?', '2'],
                ['17 div 5 = ?', '3'],
                ['2 + 3 * 2 = ?', '8'],
                ['Como testar se n está entre 1 e 10?', 'n >= 1 e n <= 10'],
                ['verdadeiro e nao falso = ?', 'verdadeiro'],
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
                'Faça os exercícios de expressões e o laboratório.',
                'Próxima aula: **condicionais**, tomando decisões com `se`.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
