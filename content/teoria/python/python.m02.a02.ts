import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m02.a02',
  resumo:
    'Tuplas (sequências imutáveis) para dados fixos e desempacotamento, e conjuntos (set) para eliminar repetições e fazer operações de união, interseção e diferença.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Duas coleções com papéis específicos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além de listas e dicionários, Python tem duas coleções importantes. A **tupla** é como uma lista **imutável**: depois de criada, não muda. É ideal para agrupar valores que formam um conjunto fixo (uma coordenada, uma data, uma linha de resultado). O **conjunto** (`set`) é uma coleção **sem ordem e sem repetição**, otimizada para perguntar "este valor está aqui?" e para fazer operações como em matemática (união, interseção).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Escolha pela **intenção**: lista para uma sequência que muda; tupla para um registro fixo; conjunto para unicidade e pertencimento; dicionário para dados com nome.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Tupla', texto: 'Sequência imutável: (10, 20).' },
                {
                  termo: 'Desempacotamento',
                  texto: 'Distribuir os itens de uma sequência em variáveis.',
                },
                { termo: 'Conjunto', texto: 'Coleção de itens únicos e sem ordem.' },
                {
                  termo: 'Hashable',
                  texto: 'Imutável o bastante para ser chave de dicionário ou item de conjunto.',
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
          titulo: 'Tuplas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'ponto = (3, 4)\nx, y = ponto               # desempacotamento\nprint(x, y)                # 3 4\nprint(ponto[0], len(ponto))\nvazia = ()\nunica = (5,)               # a vírgula é que cria a tupla de 1 item\nprimeiro, *resto = (1, 2, 3, 4)   # resto = [2, 3, 4]',
              legenda: 'Tuplas aceitam índice e fatia como listas, mas não aceitam alteração.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Lista', 'Tupla'],
              linhas: [
                ['Mutável', 'sim', 'não'],
                ['Sintaxe', '[1, 2]', '(1, 2)'],
                ['Pode ser chave de dict', 'não', 'sim (se os itens forem imutáveis)'],
                ['Uso típico', 'coleção que cresce', 'registro fixo, retorno de funções'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Trocar dois valores em Python não precisa de variável auxiliar: `a, b = b, a`. É desempacotamento de tupla.',
            },
          ],
        },
        {
          titulo: 'Conjuntos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'cores = {"azul", "verde", "azul", "rosa"}\nprint(cores)               # {"azul", "verde", "rosa"} (ordem pode variar)\ncores.add("roxo")\ncores.discard("verde")      # não dá erro se não existir\nprint("rosa" in cores)     # True, e muito rápido\nvazio = set()              # {} cria um dicionário vazio, não um conjunto!',
              legenda: 'Repetições desaparecem automaticamente.',
            },
          ],
        },
        {
          titulo: 'Operações de conjuntos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Símbolo', 'Resultado com a = {1, 2, 3} e b = {3, 4}'],
              linhas: [
                ['União', 'a | b', '{1, 2, 3, 4}'],
                ['Interseção', 'a & b', '{3}'],
                ['Diferença', 'a - b', '{1, 2}'],
                ['Diferença simétrica', 'a ^ b', '{1, 2, 4}'],
                ['Subconjunto', '{1, 2} <= a', 'True'],
              ],
              legenda:
                'Os mesmos resultados existem como métodos: `a.union(b)`, `a.intersection(b)`...',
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
          titulo: 'Removendo duplicatas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'emails = ["a@x.com", "b@x.com", "a@x.com", "c@x.com", "b@x.com"]\nunicos = set(emails)                  # sem ordem garantida\nunicos_em_ordem = list(dict.fromkeys(emails))   # mantém a ordem\nprint(len(emails), len(unicos))       # 5 3',
              legenda:
                '`dict.fromkeys` preserva a ordem de primeira aparição, o que `set` não garante.',
            },
          ],
        },
        {
          titulo: 'Comparando grupos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'inscritos_python = {"Ana", "Bia", "Caio", "Davi"}\ninscritos_sql = {"Bia", "Davi", "Elisa"}\nprint(inscritos_python & inscritos_sql)   # fazem os dois: {"Bia", "Davi"}\nprint(inscritos_python - inscritos_sql)   # só Python: {"Ana", "Caio"}\nprint(len(inscritos_python | inscritos_sql))  # total sem repetir: 5',
              legenda:
                'Perguntas do tipo "quem está em A mas não em B?" são uma linha com conjuntos.',
            },
          ],
        },
        {
          titulo: 'Tuplas como retornos e chaves',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def dividir(a, b):\n    return a // b, a % b\n\nq, r = dividir(17, 5)     # 3 e 2\n\ndistancias = {("SP", "RJ"): 430, ("SP", "BH"): 586}\nprint(distancias[("SP", "RJ")])',
              legenda: 'Tuplas imutáveis funcionam como chaves compostas de dicionário.',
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
              texto: '**`{}` não é um conjunto vazio.** É um dicionário vazio. Use `set()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar ordem em conjuntos.** Não há índice nem ordem garantida: `conjunto[0]` é TypeError. Use `sorted(conjunto)` para uma lista ordenada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tuplas de um item sem vírgula.** `(5)` é só o número 5 entre parênteses; a tupla é `(5,)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Itens mutáveis dentro de conjuntos.** Listas não podem ser itens nem chaves (TypeError: unhashable type). Converta para tupla.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Uma tupla é imutável, mas se **contiver uma lista**, a lista continua mutável. A imutabilidade vale para a tupla, não para o que está dentro dela.',
            },
          ],
        },
        {
          titulo: 'Ordenar e comparar tuplas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tuplas são comparadas item a item, da esquerda para a direita, o que as torna perfeitas como **critério de ordenação composto**. `sorted(alunos, key=lambda a: (-a["nota"], a["nome"]))` ordena pela maior nota e, em empate, por nome. Conjuntos, por sua vez, brilham quando os dados chegam de várias fontes e você precisa reconciliá-las: quem aparece em uma e não na outra? quem está nas duas? Resolver isso com listas exigiria laços aninhados; com conjuntos, é uma linha e muito mais rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Para achar clientes que compraram em janeiro **e** em fevereiro: `jan & fev`. Para quem comprou em janeiro e **sumiu** em fevereiro: `jan - fev`.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use conjuntos para testar pertencimento em grandes volumes: `x in conjunto` é muito mais rápido do que `x in lista`.',
                'Retorne tuplas de funções quando o número de valores é pequeno e fixo; acima disso, use um objeto ou dataclass.',
                'Dê nomes ao desempacotar (`latitude, longitude = ponto`) em vez de usar índices soltos.',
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
                ['Tupla', 'imutável; (a, b); desempacotável'],
                ['Conjunto', 'únicos, sem ordem; pertencimento rápido'],
                ['{} vs set()', '{} é dict; set() é conjunto vazio'],
                ['| & - ^', 'união, interseção, diferença, simétrica'],
                ['Troca', 'a, b = b, a'],
                ['Hashable', 'só itens imutáveis em sets e chaves'],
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
                ['Como criar um set vazio?', 'set()'],
                ['{1,2,3} & {2,3,4}?', '{2, 3}'],
                ['Como remover repetidos de uma lista?', 'list(set(lista)) (sem garantir ordem)'],
                ['(7) é uma tupla?', 'não, é o número 7; a tupla é (7,)'],
                ['Por que listas não são chaves de dict?', 'são mutáveis, não hashable'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **arquivos**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
