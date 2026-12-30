import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m01.a04',
  resumo:
    'Organizar o código com def: parâmetros posicionais e nomeados, valores padrão, retorno de vários valores, documentação (docstrings) e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Funções em Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **função** é um bloco de código com nome, que recebe valores (parâmetros), executa um trabalho e pode **devolver** um resultado com `return`. Em Python, define-se com `def`. Funções evitam repetição, dão nome às ideias e permitem testar partes isoladas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em Python, funções são **objetos comuns**: podem ser guardadas em variáveis, passadas como argumento e devolvidas por outras funções. Isso é a base de decoradores, callbacks e muito do estilo moderno da linguagem.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'def', texto: 'Palavra que define uma função.' },
                { termo: 'Parâmetro', texto: 'Nome na definição: `def area(base, altura)`.' },
                { termo: 'Argumento', texto: 'Valor na chamada: `area(4, 3)`.' },
                { termo: 'return', texto: 'Devolve o resultado e encerra a função.' },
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
          titulo: 'Definindo e chamando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def area(base, altura):\n    """Calcula a área de um retângulo."""\n    return base * altura\n\nprint(area(4, 3))           # 12\nprint(area(altura=2, base=5)) # 10  (argumentos nomeados)',
              legenda:
                'A string entre aspas triplas logo após o def é a **docstring**: documenta a função (`help(area)` a mostra).',
            },
          ],
        },
        {
          titulo: 'Parâmetros: posicionais, nomeados e padrão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def saudacao(nome, saudacao="Olá"):\n    return f"{saudacao}, {nome}!"\n\nprint(saudacao("Ana"))               # Olá, Ana!\nprint(saudacao("Ana", "Bom dia"))    # Bom dia, Ana!\nprint(saudacao(saudacao="Oi", nome="Bia"))',
              legenda: 'Parâmetros com valor padrão vêm **depois** dos obrigatórios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Exemplo', 'Quando usar'],
              linhas: [
                ['Posicional', 'area(4, 3)', 'poucos parâmetros, ordem óbvia'],
                ['Nomeado', 'area(base=4, altura=3)', 'clareza e muitos parâmetros'],
                ['Padrão', 'def f(x, y=0)', 'parâmetro opcional'],
              ],
            },
          ],
        },
        {
          titulo: 'return: um valor, vários valores ou nenhum',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def min_max(valores):\n    return min(valores), max(valores)   # devolve uma tupla\n\nmenor, maior = min_max([4, 9, 2])         # desempacotamento\nprint(menor, maior)                       # 2 9',
              legenda:
                'Sem `return`, a função devolve `None`. Para "vários" valores, devolva uma tupla (ou dicionário, ou objeto).',
            },
          ],
        },
        {
          titulo: 'Escopo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Onde a variável nasce', 'Quem enxerga'],
              linhas: [
                ['Dentro da função (local)', 'só a própria função'],
                [
                  'No arquivo, fora de funções (global)',
                  'todo o arquivo (leitura); alterar exige `global`, o que deve ser evitado',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Receba tudo por **parâmetros** e devolva tudo por **return**. Funções assim são fáceis de testar e de reutilizar.',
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
          titulo: 'Refatorando: de código repetido para função',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Antes: o cálculo de desconto aparece três vezes no programa, cada um com `preco - preco * 0.1`. Depois: uma função `aplicar_desconto(preco, taxa=0.1)` e três chamadas. Se a regra mudar, altera-se **um** lugar.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def aplicar_desconto(preco, taxa=0.1):\n    if not 0 <= taxa <= 1:\n        raise ValueError("taxa deve estar entre 0 e 1")\n    return round(preco * (1 - taxa), 2)\n\nprint(aplicar_desconto(200))         # 180.0\nprint(aplicar_desconto(200, 0.25))   # 150.0',
              legenda:
                'A função valida a entrada, calcula e devolve, sem imprimir nada: quem chama decide o que fazer com o resultado.',
            },
          ],
        },
        {
          titulo: 'Funções que chamam funções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def media(notas):\n    return sum(notas) / len(notas)\n\ndef situacao(notas):\n    m = media(notas)\n    if m >= 7:\n        return "Aprovado"\n    return "Reprovado" if m < 5 else "Recuperação"\n\nprint(situacao([8, 7, 6]))   # Aprovado (média 7.0)',
              legenda: 'Pequenas funções combinadas são mais legíveis do que uma grande.',
            },
          ],
        },
        {
          titulo: 'Teste rápido com assert',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'assert aplicar_desconto(100, 0.5) == 50\nassert media([2, 4]) == 3\nprint("ok")',
              legenda:
                '`assert` falha com AssertionError se a condição for falsa: um teste mínimo; veja pytest adiante.',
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
                '**Esquecer o return.** A função calcula mas devolve `None`, e o erro só aparece depois ("NoneType não tem..."). Confira todos os caminhos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar print em vez de return.** `print` só mostra na tela; não dá para usar o valor em outras contas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Valor padrão mutável.** `def f(lista=[])` guarda a **mesma** lista em todas as chamadas. Use `None`: `def f(lista=None): lista = lista or []`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar variável global dentro da função** sem querer (ou o contrário: tentar alterar e ganhar UnboundLocalError).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Argumentos demais ou na ordem errada.** `area(3)` falta um; `area(1, 2, 3)` sobra.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Funções que **alteram** os argumentos recebidos (listas, dicionários) podem causar surpresas em quem as chama. Documente ou trabalhe em uma cópia.',
            },
          ],
        },
        {
          titulo: 'Documentação, nomes e funções como valores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função bem escrita se explica pelo **nome**, pelos **parâmetros** e pela **docstring**. Prefira nomes como `calcular_imposto(valor, aliquota)` a `calc(x, y)`. Como funções são objetos, é possível passá-las como argumento: `sorted(clientes, key=obter_idade)` ordena usando uma função de critério; `map` e `filter` aplicam funções a coleções. Essa flexibilidade é o que permite escrever programas curtos e expressivos, e prepara o terreno para `lambda`, decoradores e programação funcional.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Digite `help(nome_da_funcao)` no terminal para ver a docstring. Editores modernos mostram a mesma documentação ao passar o mouse sobre a chamada.',
            },
            {
              tipo: 'texto',
              texto:
                'Outra técnica útil é a **chamada com desempacotamento**: se os argumentos estão em uma lista, `f(*lista)` os espalha como argumentos posicionais; se estão em um dicionário, `f(**dados)` os passa como nomeados. Isso aparece o tempo todo ao integrar bibliotecas e frameworks.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Uma função, uma responsabilidade; o nome é um verbo (`calcular_media`).',
                'Escreva docstring com o que a função faz, parâmetros e retorno.',
                'Use type hints: `def area(base: float, altura: float) -> float:` (veja a aula de tipagem).',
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
                ['def', 'define a função; corpo indentado'],
                ['return', 'devolve valor; sem ele, None'],
                ['Parâmetros', 'posicionais, nomeados e com padrão'],
                ['Docstring', 'texto entre aspas triplas logo após o def'],
                ['Escopo', 'local é padrão; evite global'],
                ['Padrão mutável', 'use None'],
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
                ['O que devolve uma função sem return?', 'None'],
                [
                  'Como chamar area passando só a altura?',
                  'area(base=..., altura=...) ou nomeando',
                ],
                ['Como devolver dois valores?', 'return a, b (tupla)'],
                ['Por que evitar def f(x=[])?', 'a lista é compartilhada entre chamadas'],
                ['Funções são objetos em Python?', 'sim'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **dicionários e compreensões**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
