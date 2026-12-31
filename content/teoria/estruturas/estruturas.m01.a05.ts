import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'estruturas.m01.a05',
  resumo:
    'Tabela hash: função de hash, buckets, colisões (encadeamento e endereçamento aberto), fator de carga e redimensionamento, dicionários e sets em Python, usos práticos e riscos (colisões, chaves mutáveis, hash de senhas).',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Achar pela chave, quase instantaneamente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se você sabe o **número do armário**, chega direto a ele, sem abrir um por um. A **tabela hash** faz isso com qualquer chave: uma **função de hash** transforma a chave (um nome, um CPF, um ID) em um **número**, que indica a **posição** em um vetor. Assim, inserir, buscar e remover levam, em média, **tempo constante, O(1)**. É a estrutura por trás dos **dicionários** (`dict`), conjuntos (`set`), caches e índices de memória em quase toda linguagem.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'posição = hash("ana") mod 8      -> por exemplo, 3\n\níndice:  0   1   2   3        4   5   6   7\n                     ["ana"->10]\n\nbuscar "ana": calcula a mesma posição (3) e lê direto, sem percorrer.',
              legenda: 'A mesma chave sempre vai para a mesma posição.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Compare com um **fichário** de A a Z: a primeira letra do nome diz qual gaveta abrir. A função de hash faz um papel parecido, mas distribui as chaves **por igual** entre as gavetas, para nenhuma ficar lotada.',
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
          titulo: 'Peças da tabela hash',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função'],
              linhas: [
                ['Função de hash', 'transforma a chave em número; deve ser rápida e espalhar bem'],
                ['Vetor de buckets', 'as "gavetas" onde ficam os itens'],
                ['Colisão', 'duas chaves diferentes caem no mesmo bucket'],
                ['Fator de carga', 'itens / buckets; quando passa de um limite, a tabela cresce'],
                ['Redimensionamento (*rehash*)', 'cria um vetor maior e recoloca tudo'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Colisões são **inevitáveis** (o espaço de chaves é muito maior que o de posições). O que importa é **tratá-las bem** e manter o fator de carga baixo.',
            },
          ],
        },
        {
          titulo: 'Tratando colisões',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como funciona', 'Observação'],
              linhas: [
                [
                  'Encadeamento (*chaining*)',
                  'cada bucket guarda uma lista dos itens que caíram nele',
                  'simples; desempenho cai se a lista cresce',
                ],
                [
                  'Endereçamento aberto',
                  'procura o próximo bucket livre (sondagem linear, quadrática ou hash duplo)',
                  'bom uso de cache; exige carga baixa',
                ],
                [
                  'Hash perfeito',
                  'função sem colisões para um conjunto fixo conhecido',
                  'compiladores, palavras reservadas',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'class TabelaHash:\n    def __init__(self, capacidade=8):\n        self.buckets = [[] for _ in range(capacidade)]\n        self.tamanho = 0\n\n    def _indice(self, chave):\n        return hash(chave) % len(self.buckets)\n\n    def colocar(self, chave, valor):\n        bucket = self.buckets[self._indice(chave)]\n        for i, (k, _) in enumerate(bucket):\n            if k == chave:\n                bucket[i] = (chave, valor)\n                return\n        bucket.append((chave, valor))\n        self.tamanho += 1\n        if self.tamanho / len(self.buckets) > 0.75:\n            self._crescer()\n\n    def pegar(self, chave, padrao=None):\n        for k, v in self.buckets[self._indice(chave)]:\n            if k == chave:\n                return v\n        return padrao\n\n    def _crescer(self):\n        antigos = [par for b in self.buckets for par in b]\n        self.buckets = [[] for _ in range(len(self.buckets) * 2)]\n        self.tamanho = 0\n        for k, v in antigos:\n            self.colocar(k, v)',
              legenda: 'Encadeamento com redimensionamento quando a carga passa de 75%.',
            },
          ],
        },
        {
          titulo: 'Em Python',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estrutura', 'Baseada em hash?', 'Custo médio'],
              linhas: [
                ['`dict`', 'sim', 'O(1) para ler, inserir, remover'],
                ['`set`', 'sim', 'O(1) para `in`, `add`, `remove`'],
                ['`list`', 'não', 'O(n) para `in`'],
                ['`Counter`, `defaultdict`', 'sim (dict)', 'O(1)'],
              ],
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
          titulo: 'Padrões que usam hash',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# 1) Contar ocorrências\nfrom collections import Counter\nprint(Counter("abracadabra"))          # Counter({\'a\': 5, \'b\': 2, \'r\': 2, \'c\': 1, \'d\': 1})\n\n# 2) Achar dois números que somam um alvo (O(n))\ndef dois_somam(nums, alvo):\n    vistos = {}                         # valor -> posição\n    for i, x in enumerate(nums):\n        if alvo - x in vistos:\n            return vistos[alvo - x], i\n        vistos[x] = i\n    return None\n\n# 3) Agrupar chamados por status\nfrom collections import defaultdict\npor_status = defaultdict(list)\nfor chamado in [("101", "aberto"), ("102", "fechado"), ("103", "aberto")]:\n    por_status[chamado[1]].append(chamado[0])',
              legenda: 'Contagem, procura por complemento e agrupamento: três usos clássicos.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '"Dois números que somam o alvo" com dois laços é O(n²); com um dicionário vira O(n). Trocar **busca em lista** por **busca em hash** é uma das otimizações mais comuns e baratas.',
            },
          ],
        },
        {
          titulo: 'Quando usar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Preciso de...', 'Use'],
              linhas: [
                ['saber se um item existe', '`set`'],
                ['associar chave a valor', '`dict`'],
                ['contar ou agrupar', '`Counter` ou `defaultdict`'],
                ['manter ordem de inserção', '`dict` (preserva a ordem desde o Python 3.7)'],
                [
                  'manter **ordenado** por chave',
                  'árvore balanceada ou `sorted` (hash não ordena)',
                ],
                ['encontrar o menor ou maior rapidamente', 'heap ou árvore, não hash'],
              ],
            },
          ],
        },
        {
          titulo: 'Hash em segurança',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Característica necessária'],
              linhas: [
                [
                  'tabela hash (dicionário)',
                  'rápida e bem distribuída; **não** precisa ser segura',
                ],
                ['verificar integridade de arquivos', 'função criptográfica (SHA-256)'],
                [
                  'guardar senhas',
                  'função **lenta de propósito**, com sal (*salt*): bcrypt, scrypt, Argon2',
                ],
                ['assinaturas e certificados', 'SHA-256 e superiores'],
              ],
              legenda:
                'MD5 e SHA-1 estão quebrados para segurança. Nunca guarde senhas com um hash rápido simples.',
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
                '**Usar chaves mutáveis.** Uma lista não pode ser chave de `dict` (`TypeError`), porque seu hash mudaria. Use tuplas ou strings.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar ordenação.** O hash espalha os itens: não ordena por chave. Para isso, ordene depois ou use árvore.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Função de hash ruim**, que joga tudo no mesmo bucket e transforma a tabela em uma lista (O(n)).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o dicionário enquanto itera** sobre ele: gera `RuntimeError`. Itere sobre uma cópia das chaves.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ataques de colisão:** um atacante que conhece a função de hash pode enviar chaves que colidem de propósito e travar o servidor. Por isso o Python e outras linguagens usam hashes **aleatorizados por execução** para strings.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Hashes estão em toda parte: **caches** (Redis, Memcached), **índices** de busca, **deduplicação** de arquivos, **chaves de partição** em bancos distribuídos e **verificação de integridade** em downloads e certificados. Em entrevistas, um dicionário costuma ser a ferramenta certa para transformar uma solução O(n²) em O(n). E no suporte de TI, entender que a hash de um arquivo identifica seu conteúdo explica por que instaladores publicam o SHA-256 para você conferir se o arquivo baixado é o original.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o dicionário do Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `dict` do CPython usa **endereçamento aberto** com sondagem pseudoaleatória e guarda os pares em um vetor compacto separado, na ordem de inserção, por isso a ordem é preservada e a memória é eficiente. Ele cresce automaticamente quando a carga passa de cerca de dois terços. O tempo médio é O(1), mas o **pior caso** de uma operação isolada é O(n), seja pela colisão em cadeia, seja pelo **redimensionamento**, que reinsere todos os itens. Como o redimensionamento é raro e dobra o tamanho, o custo médio por inserção fica constante (custo **amortizado**).',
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
                ['Hash', 'chave vira posição; O(1) médio'],
                ['Colisão', 'tratar por encadeamento ou endereçamento aberto'],
                ['Fator de carga', 'crescer quando passa do limite'],
                ['`dict` e `set`', 'tabelas hash do Python'],
                ['Chave', 'imutável (string, número, tupla)'],
                ['Segurança', 'senhas só com bcrypt, scrypt ou Argon2'],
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
                ['O que é uma colisão?', 'duas chaves diferentes na mesma posição'],
                [
                  'Por que a busca por hash é O(1) em média?',
                  'a função leva direto à posição, sem percorrer',
                ],
                ['Por que listas não podem ser chaves de `dict`?', 'são mutáveis; o hash mudaria'],
                ['A tabela hash mantém ordenação?', 'não'],
                [
                  'Como guardar senhas com segurança?',
                  'função lenta com sal, como bcrypt ou Argon2',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Estruturas de Dados e Algoritmos**.',
                'Pratique reimplementando cada estrutura em Python e comparando o tempo com as da biblioteca padrão.',
                'Próximos passos naturais: **Bancos de dados** (índices usam árvores B) e **POO**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
