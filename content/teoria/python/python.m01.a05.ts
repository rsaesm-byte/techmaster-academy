import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m01.a05',
  resumo:
    'Dicionários (chave e valor) para guardar dados com nome, e compreensões para transformar e filtrar coleções de forma curta e legível.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dados com nome',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Listas guardam valores por **posição**. Quando cada valor tem um **nome** natural (a nota de cada aluno, os campos de um cadastro), usa-se um **dicionário** (`dict`): uma coleção de pares **chave: valor**, em que a chave localiza o valor instantaneamente. É a estrutura mais usada em Python, e é a base de JSON e das respostas de APIs.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma consulta em um dicionário é, em média, **muito rápida e independe do tamanho**: Python usa uma tabela hash. Procurar em uma lista com um milhão de itens exige percorrê-la; em um dicionário, vai direto ao item.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Dicionário', texto: 'Coleção de pares chave-valor.' },
                {
                  termo: 'Chave',
                  texto: 'Identificador único; deve ser imutável (texto, número, tupla).',
                },
                { termo: 'Valor', texto: 'Qualquer objeto associado à chave.' },
                {
                  termo: 'Compreensão',
                  texto: 'Expressão curta que constrói uma coleção a partir de outra.',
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
          titulo: 'Criar, ler e alterar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'aluno = {"nome": "Ana", "idade": 20, "notas": [8, 9]}\nprint(aluno["nome"])          # Ana\naluno["curso"] = "SI"         # adiciona\naluno["idade"] = 21           # altera\nprint(aluno.get("email", "sem e-mail"))  # valor padrão se a chave não existe\ndel aluno["curso"]            # remove',
              legenda:
                '`dict[chave]` falha com KeyError se a chave não existir; `.get()` é seguro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Código'],
              linhas: [
                ['Existe a chave?', '"nome" in aluno'],
                ['Todas as chaves', 'aluno.keys()'],
                ['Todos os valores', 'aluno.values()'],
                ['Pares chave-valor', 'aluno.items()'],
                ['Quantidade', 'len(aluno)'],
                ['Mesclar', 'a | b (Python 3.9+) ou a.update(b)'],
              ],
            },
          ],
        },
        {
          titulo: 'Percorrendo um dicionário',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'estoque = {"caneta": 10, "lápis": 0, "caderno": 4}\nfor produto, qtd in estoque.items():\n    if qtd == 0:\n        print(f"{produto}: esgotado")',
              legenda:
                '`.items()` devolve pares; o desempacotamento no `for` separa chave e valor.',
            },
          ],
        },
        {
          titulo: 'Compreensões de lista',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma compreensão constrói uma lista em **uma expressão**: `[expressão for item in coleção if condição]`.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'nums = [1, 2, 3, 4, 5, 6]\nquadrados = [n ** 2 for n in nums]            # [1, 4, 9, 16, 25, 36]\npares = [n for n in nums if n % 2 == 0]       # [2, 4, 6]\nnomes = ["ana", "bia"]\nmaiusculos = [n.title() for n in nomes]       # ["Ana", "Bia"]',
              legenda:
                'Equivale a um `for` com `append`, só que mais curto e geralmente mais rápido.',
            },
          ],
        },
        {
          titulo: 'Compreensões de dicionário e de conjunto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'precos = {"a": 10, "b": 25, "c": 7}\ncaros = {k: v for k, v in precos.items() if v > 8}   # {"a": 10, "b": 25}\ncom_imposto = {k: round(v * 1.1, 2) for k, v in precos.items()}\nunicos = {n % 3 for n in range(10)}                  # {0, 1, 2}',
              legenda:
                'Chaves e dois-pontos criam dicionário; chaves sem dois-pontos criam conjunto.',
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
          titulo: 'Contando palavras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'texto = "a vida é bela e a vida é boa"\ncontagem = {}\nfor palavra in texto.split():\n    contagem[palavra] = contagem.get(palavra, 0) + 1\nprint(contagem)\n# {"a": 2, "vida": 2, "é": 2, "bela": 1, "e": 1, "boa": 1}',
              legenda:
                'Padrão clássico: `.get(chave, 0) + 1`. Há ainda `collections.Counter`, que faz isso pronto.',
            },
          ],
        },
        {
          titulo: 'Agrupando registros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'alunos = [\n    {"nome": "Ana", "turma": "A"},\n    {"nome": "Bia", "turma": "B"},\n    {"nome": "Caio", "turma": "A"},\n]\npor_turma = {}\nfor a in alunos:\n    por_turma.setdefault(a["turma"], []).append(a["nome"])\nprint(por_turma)   # {"A": ["Ana", "Caio"], "B": ["Bia"]}',
              legenda: '`setdefault` cria a lista vazia na primeira vez que a chave aparece.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Dados vindos de uma API em JSON chegam como listas de dicionários exatamente assim. Saber percorrer, filtrar e agrupar essas estruturas é o dia a dia de quem trabalha com dados em Python.',
            },
          ],
        },
        {
          titulo: 'Quando usar compreensão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Recomendação'],
              linhas: [
                ['Transformar ou filtrar uma coleção de forma simples', 'compreensão'],
                [
                  'Lógica com várias etapas ou efeitos colaterais (imprimir, gravar)',
                  'laço for normal',
                ],
                [
                  'Compreensão ficando longa ou aninhada em dois níveis',
                  'volte ao laço: legibilidade vem primeiro',
                ],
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
                '**KeyError.** Acessar uma chave inexistente. Use `.get()`, `in` ou `try/except`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chave mutável.** Listas não podem ser chaves (TypeError: unhashable). Use tuplas ou textos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o dicionário durante o `for`.** Gera RuntimeError. Percorra uma cópia: `for k in list(d):`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Compreensão ilegível.** Três `for` e dois `if` em uma linha não são mais "Pythônicos": são difíceis de manter.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Desde o Python 3.7, dicionários **mantêm a ordem de inserção**, mas não são sequências indexáveis por posição. `d[0]` procura a **chave** 0, não o primeiro item.',
            },
          ],
        },
        {
          titulo: 'Desempacotamento e estruturas aninhadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados reais são aninhados: um pedido contém um cliente, que contém um endereço, que contém uma lista de telefones. Em Python isso é natural: dicionários dentro de dicionários, listas dentro de dicionários. Acesse com encadeamento: `pedido["cliente"]["endereco"]["cidade"]`. Quando alguma chave pode faltar, encadeie `.get` com valores padrão (`pedido.get("cliente", {}).get("nome", "?")`). O módulo `json` converte essas estruturas para texto e de volta, o que as torna o formato universal de troca de dados entre programas.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Padronize as chaves (sempre minúsculas e no mesmo idioma).',
                'Para dados com estrutura fixa, prefira `dataclass` (veja adiante) em vez de dicionários soltos.',
                'Valide dados externos antes de confiar nas chaves esperadas.',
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
                ['dict', '{chave: valor}; consulta rápida'],
                ['Acesso seguro', 'd.get(chave, padrão)'],
                ['Iterar', 'for k, v in d.items()'],
                ['Compreensão de lista', '[expr for x in col if cond]'],
                ['Compreensão de dict', '{k: v for ...}'],
                ['Chaves', 'devem ser imutáveis'],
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
                ['Como evitar KeyError?', '.get() ou testar com in'],
                ['O que dá [n*2 for n in range(3)]?', '[0, 2, 4]'],
                ['Posso usar uma lista como chave?', 'não'],
                ['O que faz d.items()?', 'devolve pares (chave, valor)'],
                ['Dicionários mantêm ordem?', 'sim, de inserção, desde o Python 3.7'],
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
                'Próximo módulo: **textos, tuplas, arquivos, exceções e módulos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
