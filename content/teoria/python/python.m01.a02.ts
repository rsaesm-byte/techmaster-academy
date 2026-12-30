import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m01.a02',
  resumo:
    'Tomar decisões em Python com if, elif e else, comparar e combinar condições, e entender por que a indentação (os espaços no início da linha) faz parte da sintaxe.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Decisões com if',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A estrutura condicional faz o programa escolher caminhos. Em Python, ela é curta e visual: a condição termina com **dois-pontos** (`:`) e o bloco que depende dela fica **indentado** (recuado) logo abaixo. Não existem chaves nem `fimse`: o recuo **é** a estrutura.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em Python, a **indentação não é enfeite**: ela define quais linhas pertencem ao bloco. Misturar espaços e tabs, ou recuar errado, muda o significado do programa ou gera `IndentationError`. A convenção é **4 espaços** por nível.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'if', texto: 'Executa o bloco se a condição for verdadeira.' },
                {
                  termo: 'elif',
                  texto: '"Senão se": testa outra condição se as anteriores falharam.',
                },
                { termo: 'else', texto: 'Executa se nenhuma condição anterior foi verdadeira.' },
                {
                  termo: 'Truthy / falsy',
                  texto: 'Valores que contam como verdadeiro ou falso em uma condição.',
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
          titulo: 'Estrutura básica',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'nota = float(input("Nota: "))\nif nota >= 7:\n    print("Aprovado")\nelif nota >= 5:\n    print("Recuperação")\nelse:\n    print("Reprovado")',
              legenda: 'Só um dos três blocos executa; os testes são feitos de cima para baixo.',
            },
          ],
        },
        {
          titulo: 'Operadores de comparação e lógicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'Significado', 'Exemplo'],
              linhas: [
                ['==  !=', 'igual, diferente', 'x == 3'],
                ['<  <=  >  >=', 'menor, menor ou igual...', 'idade >= 18'],
                ['and', 'os dois verdadeiros', 'idade >= 18 and tem_ingresso'],
                ['or', 'pelo menos um verdadeiro', 'dia == "sab" or dia == "dom"'],
                ['not', 'inverte', 'not logado'],
                ['in', 'está contido em', '"a" in "banana"'],
              ],
              legenda:
                'Python permite comparações encadeadas: `10 <= n <= 20` significa 10 <= n e n <= 20.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para testar várias opções: `if dia in ("sab", "dom"):` é mais limpo que vários `or`.',
            },
          ],
        },
        {
          titulo: 'Valores "verdadeiros" e "falsos"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma condição, Python converte qualquer valor em bool. São considerados **falsos**: `False`, `None`, `0`, `0.0`, texto vazio `""`, lista vazia `[]`, dicionário vazio `{}`. Todo o resto é verdadeiro.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'nome = input("Seu nome: ")\nif nome:\n    print(f"Olá, {nome}")\nelse:\n    print("Você não digitou nada")',
              legenda: '`if nome:` é o jeito idiomático de perguntar "o texto não está vazio?".',
            },
          ],
        },
        {
          titulo: 'Expressão condicional (if em uma linha)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte: 'status = "maior" if idade >= 18 else "menor"',
              legenda: 'Útil para escolher entre dois valores; para lógica longa, use o if normal.',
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
          titulo: 'Exemplo: classificar uma faixa etária',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'idade = int(input("Idade: "))\nif idade < 0:\n    print("Idade inválida")\nelif idade < 12:\n    print("Criança")\nelif idade < 18:\n    print("Adolescente")\nelif idade < 60:\n    print("Adulto")\nelse:\n    print("Idoso")',
              legenda: 'O teste de validade vem primeiro; depois as faixas, da menor para a maior.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Entrada', 'Saída'],
              linhas: [
                ['-5', 'Idade inválida'],
                ['11', 'Criança'],
                ['12', 'Adolescente (12 não é < 12)'],
                ['17', 'Adolescente'],
                ['60', 'Idoso'],
              ],
              legenda: 'Teste sempre os valores das **bordas**: 11, 12, 17, 18, 59, 60.',
            },
          ],
        },
        {
          titulo: 'match: escolha entre várias opções (Python 3.10+)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'comando = input("Comando: ")\nmatch comando:\n    case "novo":\n        print("Criando...")\n    case "abrir" | "carregar":\n        print("Abrindo...")\n    case _:\n        print("Comando desconhecido")',
              legenda: 'O `_` é o caso padrão. O match é útil para menus e despachos por valor.',
            },
          ],
        },
        {
          titulo: 'Aninhando com cuidado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dá para colocar um `if` dentro de outro, mas cada nível adiciona recuo. Prefira "cláusulas de guarda": trate o caso inválido primeiro e saia, deixando o caminho normal sem recuo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def desconto(preco, cliente_vip):\n    if preco <= 0:\n        return 0\n    if cliente_vip:\n        return preco * 0.1\n    return 0',
              legenda: 'Cada `if` que retorna cedo evita um `else` e um nível de indentação.',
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
              texto: '**Esquecer os dois-pontos** no fim do `if`, `elif` ou `else`: SyntaxError.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Indentação inconsistente.** Misturar tabs e espaços ou recuar de forma diferente no mesmo bloco gera IndentationError. Configure o editor para inserir 4 espaços ao apertar Tab.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`=` no lugar de `==`.** `if x = 5:` não compila; o correto é `if x == 5:`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar texto digitado como número.** `input()` devolve `str`: `"10" > 5` gera TypeError. Converta antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`if x == 1 or 2:`** não faz o que parece: `2` sozinho é sempre verdadeiro. Escreva `x == 1 or x == 2` ou `x in (1, 2)`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Comparar floats com `==` é arriscado (0.1 + 0.2 == 0.3 é False). Use `math.isclose(a, b)` quando precisar de igualdade aproximada.',
            },
          ],
        },
        {
          titulo: 'Lendo a condição como uma frase',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma boa condição em Python se lê quase como português: `if idade >= 18 and tem_ingresso:`, `if nome not in convidados:`, `if not lista:`. Quando uma condição fica difícil de ler, **dê um nome a ela** com uma variável intermediária (`maior_de_idade = idade >= 18`). Isso facilita testar, depurar e explicar o código a outra pessoa. Lembre também que `and` e `or` **param cedo** (curto-circuito): em `a and b`, se `a` for falso, `b` nem é avaliado, o que permite escrever `if lista and lista[0] == 1:` sem risco de erro em lista vazia.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Ordene os `elif` do mais restritivo ao mais amplo.',
                'Use nomes booleanos legíveis: `pode_entrar = idade >= 18 and tem_ingresso`.',
                'Não compare booleanos com True: escreva `if logado:` e não `if logado == True:`.',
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
                ['Sintaxe', 'if cond: e bloco indentado'],
                ['Cadeia', 'if / elif / else'],
                ['Lógicos', 'and, or, not, in'],
                ['Falsos', 'False, None, 0, "", [], {}'],
                ['Indentação', '4 espaços; faz parte da sintaxe'],
                ['match', 'escolha por padrão (3.10+)'],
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
                ['O que o if "lista vazia" avalia?', 'falso'],
                ['Como escrever "n entre 1 e 10"?', '1 <= n <= 10'],
                ['Qual erro aparece com recuo inconsistente?', 'IndentationError'],
                ['O que `x in ("a", "b")` faz?', 'testa se x é um dos valores'],
                ['`else` precisa de condição?', 'não'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **listas e laços**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
