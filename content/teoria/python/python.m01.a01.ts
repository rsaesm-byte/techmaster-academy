import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m01.a01',
  resumo:
    'Primeiros passos em Python: variáveis sem declaração de tipo, os tipos int, float, str e bool, print, input e f-strings para montar textos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Python** é uma linguagem de programação de propósito geral, conhecida pela sintaxe limpa e pela legibilidade. É muito usada em automação, análise de dados, inteligência artificial, backend web (Django, FastAPI) e scripts de administração. Você lê um programa em Python quase como se fosse pseudocódigo em inglês, o que a torna ótima para aprender e para trabalhar em equipe.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Python é **interpretada** (o código é executado linha a linha por um interpretador) e de **tipagem dinâmica**: você não declara o tipo de uma variável; o tipo pertence ao **valor** que ela guarda naquele momento.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Interpretador', texto: 'Programa que lê e executa o código Python.' },
                { termo: 'Variável', texto: 'Nome que aponta para um valor na memória.' },
                { termo: 'Tipo', texto: 'A categoria do valor: int, float, str, bool...' },
                {
                  termo: 'f-string',
                  texto: 'Texto com chaves que insere valores: f"Olá, {nome}".',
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
          titulo: 'Variáveis e atribuição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'nome = "Ana"\nidade = 20\naltura = 1.65\nmaior = idade >= 18\nprint(nome, idade, altura, maior)',
              legenda: 'Não há declaração de tipo nem ponto e vírgula. O sinal = atribui.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Convenção do Python (PEP 8): nomes de variáveis em `minusculas_com_sublinhado` (`preco_total`), nunca começando com número e sem espaços ou acentos recomendados.',
            },
          ],
        },
        {
          titulo: 'Os tipos básicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Guarda', 'Exemplos', 'Como descobrir'],
              linhas: [
                ['int', 'inteiros (tamanho praticamente ilimitado)', '10, -3, 0', 'type(10)'],
                ['float', 'números com ponto decimal', '3.14, -0.5', 'type(3.14)'],
                ['str', 'texto', '"Ana", \'olá\'', 'type("Ana")'],
                ['bool', 'verdadeiro ou falso', 'True, False', 'type(True)'],
                ['NoneType', 'ausência de valor', 'None', 'type(None)'],
              ],
              legenda:
                'Observe: o separador decimal é o **ponto**, e True/False começam com maiúscula.',
            },
          ],
        },
        {
          titulo: 'Operadores aritméticos em Python',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Símbolo', 'Exemplo', 'Resultado'],
              linhas: [
                ['Soma, subtração, multiplicação', '+  -  *', '7 * 2', '14'],
                ['Divisão (sempre float)', '/', '7 / 2', '3.5'],
                ['Divisão inteira', '//', '7 // 2', '3'],
                ['Resto', '%', '7 % 2', '1'],
                ['Potência', '**', '2 ** 3', '8'],
              ],
              legenda:
                'Diferente de outras linguagens, `/` sempre devolve float, mesmo entre inteiros: 6 / 3 dá 2.0.',
            },
          ],
        },
        {
          titulo: 'Conversão de tipos e entrada de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A função `input()` lê o que a pessoa digita e **sempre devolve texto** (`str`). Para fazer contas, converta com `int()` ou `float()`. Para mostrar, `str()` converte um número em texto.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte: 'idade_texto = input("Idade: ")\nidade = int(idade_texto)\nprint(idade + 1)',
              legenda:
                'Se a pessoa digitar letras, `int()` gera um erro (ValueError): veja a aula de exceções.',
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
          titulo: 'f-strings: o jeito moderno de montar textos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'produto = "Caderno"\npreco = 12.5\nqtd = 3\nprint(f"{produto}: {qtd} x R$ {preco:.2f} = R$ {qtd * preco:.2f}")\n# Caderno: 3 x R$ 12.50 = R$ 37.50',
              legenda:
                'Dentro das chaves vai qualquer expressão. `:.2f` formata com 2 casas decimais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Formato', 'Efeito', 'Exemplo com 1234.5678'],
              linhas: [
                [':.2f', '2 casas decimais', '1234.57'],
                [':,.2f', 'separador de milhar (padrão inglês)', '1,234.57'],
                [':>10', 'alinha à direita em 10 espaços', 'espaços + valor'],
                [':05d', 'zeros à esquerda (inteiros)', '00042 para 42'],
                [':.1%', 'percentual', '12.3% para 0.1234'],
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo completo: calculadora de média',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'n1 = float(input("Nota 1: "))\nn2 = float(input("Nota 2: "))\nmedia = (n1 + n2) / 2\nprint(f"Média: {media:.1f}")\nprint(f"Aprovado: {media >= 7}")',
              legenda: 'Entrada, conversão, cálculo e saída formatada em cinco linhas.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Com 8 e 5: média = 6.5, saída "Média: 6.5" e "Aprovado: False". O resultado de uma comparação é um `bool`, que pode ser impresso diretamente.',
            },
          ],
        },
        {
          titulo: 'Explorando no interpretador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Digite `python` (ou `python3`) no terminal para abrir o modo interativo (REPL), onde cada linha é executada na hora. É perfeito para testar ideias: `>>> 7 // 2` mostra `3` imediatamente. Para sair, use `exit()`.',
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
          titulo: 'Armadilhas frequentes',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Somar texto com número.** `"Idade: " + 20` gera TypeError. Use f-string (`f"Idade: {20}"`) ou converta com `str(20)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que input() devolve texto.** `input("5") + input("3")` dá "53", não 8. Converta antes de somar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `=` com `==`.** `=` atribui; `==` compara. `if x = 3:` é um erro de sintaxe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar nomes reservados.** `if`, `for`, `class`, `list`... Mesmo `list` e `print` podem ser sobrescritos sem erro e quebrar o resto do programa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ponto flutuante não é exato: `0.1 + 0.2` dá `0.30000000000000004`. Para dinheiro, use `decimal.Decimal` ou trabalhe com centavos inteiros.',
            },
          ],
        },
        {
          titulo: 'Como o Python executa o seu código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você roda `python programa.py`, o interpretador **compila** o texto para uma forma intermediária (bytecode) e a executa em uma máquina virtual, linha a linha, de cima para baixo. Por isso um erro de sintaxe é apontado antes de qualquer linha rodar, enquanto um erro de lógica (dividir por zero, usar uma variável que não existe) só aparece quando aquela linha é alcançada. Ler a **mensagem de erro** de baixo para cima costuma ser o caminho mais rápido: a última linha diz o tipo do erro e as anteriores mostram o caminho até ele (o *traceback*).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Tudo em Python é um **objeto**, até um número inteiro. Por isso `(5).bit_length()` e `"abc".upper()` funcionam: os valores carregam seus próprios métodos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Siga a PEP 8: 4 espaços de indentação, nomes descritivos, linhas curtas.',
                'Prefira f-strings a concatenar textos com `+`.',
                'Use `python -m venv` para isolar projetos (veja a aula de módulos).',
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
                ['Atribuição', 'nome = valor'],
                ['Tipos', 'int, float, str, bool, None'],
                ['Divisão', '/ é float; // é inteira; % é resto; ** é potência'],
                ['input()', 'sempre devolve str'],
                ['f-string', 'f"...{expressão:formato}"'],
                ['type()', 'mostra o tipo do valor'],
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
                ['Quanto vale 17 // 5 e 17 % 5?', '3 e 2'],
                ['Qual o tipo de 6 / 3?', 'float (2.0)'],
                ['Como converter "42" em número?', 'int("42")'],
                ['Como mostrar 3.14159 com 2 casas em f-string?', 'f"{x:.2f}"'],
                ['Python exige declarar o tipo?', 'não, é de tipagem dinâmica'],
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
                'Faça os exercícios e execute os desafios de código.',
                'Próxima aula: **condicionais e indentação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
