import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python-dados.m01.a01',
  resumo:
    'Dados em Python puro: listas, dicionários, listas de dicionários como tabela, tuplas, compreensões de lista, funções de resumo (sum, min, max, len, sorted), contagem com dicionário, collections.Counter e csv, e por que usar NumPy e pandas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Antes das bibliotecas, a ideia de tabela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **tabela** tem **linhas** (registros) e **colunas** (variáveis). Em Python, a forma mais direta de representá-la é uma **lista de dicionários**: cada dicionário é uma linha, e as chaves são os nomes das colunas. Dominar isso em **Python puro** é o melhor preparo para o **NumPy** e o **pandas**, pois essas bibliotecas fazem **a mesma coisa**, só que muito mais rápido e com menos código. Quem entende o laço por baixo entende o que o pandas faz por cima.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **planilha escrita à mão**: cada linha do caderno é um dicionário ("chamado 1: categoria Senha, 2 horas"). O pandas é a planilha digital: mesma ideia, mas com filtros, somas e gráficos prontos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estrutura', 'Característica', 'Papel na tabela'],
              linhas: [
                ['Lista `[]`', 'ordenada, mutável', 'conjunto de linhas ou valores de uma coluna'],
                ['Dicionário `{}`', 'pares chave: valor', 'uma linha (coluna → valor)'],
                ['Tupla `()`', 'ordenada, imutável', 'uma linha fixa ou um par (chave, valor)'],
                ['Conjunto `set`', 'valores únicos, sem ordem', 'categorias distintas'],
                ['Lista de dicionários', 'conjunto de linhas', 'a tabela'],
                [
                  'Dicionário de listas',
                  'uma lista por coluna',
                  'a tabela orientada a colunas (como o pandas guarda)',
                ],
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
          titulo: 'A tabela como lista de dicionários',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'chamados = [\n    {"id": 1, "categoria": "Senha",      "horas": 2.0},\n    {"id": 2, "categoria": "VPN",        "horas": 5.0},\n    {"id": 3, "categoria": "Senha",      "horas": 1.0},\n    {"id": 4, "categoria": "Impressora", "horas": 3.0},\n    {"id": 5, "categoria": "VPN",        "horas": 7.0},\n]\n\nprint(len(chamados))              # 5 linhas\nprint(chamados[0]["categoria"])   # Senha  (primeira linha, coluna categoria)\nprint(list(chamados[0].keys()))   # [\'id\', \'categoria\', \'horas\']  (as colunas)',
              legenda: 'Dados fictícios. Linha = dicionário; coluna = chave comum a todos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Python puro', 'Equivalente no pandas'],
              linhas: [
                ['Número de linhas', 'len(chamados)', 'len(df)'],
                ['Uma coluna', '[c["horas"] for c in chamados]', 'df["horas"]'],
                ['Uma linha', 'chamados[0]', 'df.iloc[0]'],
                ['Filtrar', '[c for c in chamados if c["horas"] > 2]', 'df[df["horas"] > 2]'],
                ['Ordenar', 'sorted(chamados, key=...)', 'df.sort_values("horas")'],
                [
                  'Valores únicos',
                  'set(c["categoria"] for c in chamados)',
                  'df["categoria"].unique()',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Compreensões e funções de resumo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'horas = [c["horas"] for c in chamados]          # coluna → [2.0, 5.0, 1.0, 3.0, 7.0]\n\nprint(sum(horas))                  # 18.0\nprint(sum(horas) / len(horas))     # 3.6   (média)\nprint(min(horas), max(horas))      # 1.0 7.0\nprint(sorted(horas))               # [1.0, 2.0, 3.0, 5.0, 7.0]\n\nlongos = [c for c in chamados if c["horas"] > 2]   # filtro (linhas)\nprint([c["id"] for c in longos])   # [2, 4, 5]',
              legenda:
                'Compreensão de lista = "para cada elemento, (se a condição), calcule isto". É a base do raciocínio em pandas.',
            },
          ],
        },
        {
          titulo: 'Contar e agrupar com dicionários',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                "from collections import Counter\n\ncontagem = Counter(c[\"categoria\"] for c in chamados)\nprint(contagem)                      # Counter({'Senha': 2, 'VPN': 2, 'Impressora': 1})\nprint(contagem.most_common(1))       # [('Senha', 2)]  (empate: mantém a ordem de inserção)\n\ntotal_por_categoria = {}\nfor c in chamados:\n    total_por_categoria[c[\"categoria\"]] = total_por_categoria.get(c[\"categoria\"], 0) + c[\"horas\"]\nprint(total_por_categoria)           # {'Senha': 3.0, 'VPN': 12.0, 'Impressora': 3.0}",
              legenda:
                '`dict.get(chave, padrão)` evita erro quando a chave ainda não existe. Isso é o `groupby` feito à mão (aula 4).',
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
          titulo: 'Lendo um CSV com a biblioteca padrão',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import csv\n\nwith open("chamados.csv", newline="", encoding="utf-8") as f:\n    leitor = csv.DictReader(f)          # cada linha vira um dicionário\n    chamados = []\n    for linha in leitor:\n        linha["horas"] = float(linha["horas"]) if linha["horas"] else None\n        chamados.append(linha)\n\nprint(chamados[:2])',
              legenda:
                'Tudo chega do CSV como **texto**. Converta os tipos (`float`, `int`, datas) e trate os vazios. Arquivo de exemplo fictício, não executado aqui.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Sempre informe `encoding="utf-8"` ao abrir arquivos com acentos; planilhas exportadas no Windows podem vir em `latin-1` ou `utf-8-sig`.',
            },
          ],
        },
        {
          titulo: 'Mini-análise completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def resumo(linhas, coluna):\n    valores = [l[coluna] for l in linhas if l[coluna] is not None]\n    valores.sort()\n    n = len(valores)\n    meio = n // 2\n    mediana = valores[meio] if n % 2 else (valores[meio - 1] + valores[meio]) / 2\n    return {"n": n, "media": sum(valores) / n, "mediana": mediana, "max": valores[-1]}\n\nprint(resumo(chamados, "horas"))\n# {\'n\': 5, \'media\': 3.6, \'mediana\': 3.0, \'max\': 7.0}',
              legenda:
                'A função ignora valores ausentes (`None`) e funciona para qualquer coluna numérica. Conferindo à mão: 18 ÷ 5 = 3,6; valor do meio = 3.',
            },
          ],
        },
        {
          titulo: 'Roteiro para analisar dados em Python puro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Carregue', texto: 'Leia o arquivo e converta tipos.' },
                { titulo: 'Inspecione', texto: 'Quantas linhas? Quais colunas? Amostra.' },
                { titulo: 'Limpe', texto: 'Vazios, espaços, duplicatas.' },
                { titulo: 'Resuma', texto: 'Contagens, somas, médias.' },
                { titulo: 'Agrupe', texto: 'Dicionário por chave.' },
                { titulo: 'Registre', texto: 'Anote o que fez e o resultado.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para **poucos dados** ou **scripts rápidos de automação**, Python puro é suficiente e dispensa instalar bibliotecas, o que ajuda em máquinas corporativas restritas. Para **milhares ou milhões de linhas**, ou para **análises repetidas**, NumPy e pandas são muito mais eficientes. Saber os dois lados é o que permite **depurar** quando algo no pandas "não faz o que eu esperava".',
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
                '**Linhas com chaves diferentes** ("Horas" numa linha e "horas" em outra): `KeyError`. Padronize os nomes das colunas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de converter tipos:** `"10" + "5"` dá `"105"`, e `sorted(["10","9"])` coloca "10" antes de "9".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir por zero** ao calcular médias de listas vazias: valide `len(valores) > 0`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Modificar a lista enquanto a percorre:** use uma nova lista (compreensão).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cópia rasa:** `b = a` não copia; as duas variáveis apontam para a mesma lista. Use `a.copy()` ou `copy.deepcopy`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar `None` e números** em `sum` ou `max`: filtre antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ler o arquivo inteiro na memória** quando ele é muito grande: processe em partes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Desempenho:** laços em Python puro são centenas de vezes mais lentos que operações vetorizadas do NumPy em grandes volumes (aula 2).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um analista juntou duas exportações de chamados e comparou os **tempos como texto**: `"9" > "10"` era verdadeiro, porque a comparação de textos é **alfabética**. Os filtros "mais de 10 horas" retornavam chamados de 9 horas. Converter a coluna com `float()` antes de comparar resolveu. O sintoma típico de **tipo errado** é um resultado que "parece quase certo".',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que as listas ficam lentas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma lista Python guarda **referências para objetos** espalhados na memória, cada número carregando **cabeçalho de objeto** (contagem de referências, tipo). Ao somar, o interpretador faz verificações de tipo a cada elemento. O **NumPy** guarda os números **lado a lado**, todos do mesmo tipo (por exemplo, 64 bits), e usa laços em **C** otimizados, às vezes com instruções **SIMD** do processador. O **pandas** é construído sobre o NumPy. Por isso, "pensar em colunas inteiras" (vetorização), em vez de "linha por linha", é a mudança de mentalidade central da análise de dados em Python.',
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
                ['Tabela', 'lista de dicionários: linha = dict, coluna = chave'],
                ['Compreensão', '[x for x in lista if condição]'],
                ['Resumos', 'sum, min, max, len, sorted'],
                ['Contagem', 'Counter e dict.get'],
                ['CSV', 'DictReader; converter tipos'],
                ['Por que pandas?', 'mais rápido e mais curto'],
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
                [
                  'Como representar uma tabela em Python puro?',
                  'como lista de dicionários, um por linha',
                ],
                ['O que faz dict.get(chave, 0)?', 'devolve o valor ou 0 se a chave não existir'],
                ['Por que converter os tipos ao ler um CSV?', 'porque tudo chega como texto'],
                [
                  'O que é uma compreensão de lista?',
                  'uma forma compacta de criar listas filtrando e transformando elementos',
                ],
                [
                  'Por que o pandas é mais rápido que laços em Python?',
                  'usa arrays em C com vetorização',
                ],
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **NumPy: arrays e vetorização**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
