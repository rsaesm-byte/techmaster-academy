import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m03.a04',
  resumo:
    'Java: lambdas, referências a métodos, interfaces funcionais, Stream API, operações intermediárias e terminais, filter, map, sorted, collect, groupingBy, reduce, streams paralelos e legibilidade de pipelines.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Programação declarativa em Java',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Lambdas** são funções curtas e sem nome, que podem ser passadas como argumentos. A **Stream API** usa lambdas para processar coleções em **pipelines** declarativos: você descreve **o que** quer ("os chamados críticos, ordenados por data, só os títulos"), e não **como** percorrer (laços e variáveis auxiliares). O resultado costuma ser mais curto, mais legível e menos sujeito a erros.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **linha de produção de filtros e transformações**: os itens entram de um lado, passam por estações (filtrar, transformar, ordenar) e saem prontos no final; nada é produzido até alguém pedir o resultado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'List<Chamado> chamados = ...;\n\n// imperativo\nList<String> titulos = new ArrayList<>();\nfor (Chamado c : chamados) {\n    if (c.prioridade() >= 3) titulos.add(c.titulo().toUpperCase());\n}\nCollections.sort(titulos);\n\n// declarativo (Stream)\nList<String> titulos2 = chamados.stream()\n    .filter(c -> c.prioridade() >= 3)\n    .map(c -> c.titulo().toUpperCase())\n    .sorted()\n    .toList();',
              legenda: 'Os dois fazem o mesmo; o segundo diz o que quer em cada etapa.',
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
          titulo: 'Sintaxe de lambdas e referências',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Exemplo', 'Equivale a'],
              linhas: [
                ['lambda com um parâmetro', '`x -> x * 2`', 'função que dobra'],
                ['dois parâmetros', '`(a, b) -> a + b`', 'soma'],
                ['bloco', '`x -> { log(x); return x; }`', 'várias instruções'],
                [
                  'referência a método estático',
                  '`Integer::parseInt`',
                  '`s -> Integer.parseInt(s)`',
                ],
                [
                  'referência a método de instância',
                  '`String::toUpperCase`',
                  '`s -> s.toUpperCase()`',
                ],
                ['referência a construtor', '`ArrayList::new`', '`() -> new ArrayList<>()`'],
              ],
              legenda:
                'Lambdas só podem usar variáveis locais **efetivamente finais** (que não mudam depois de atribuídas).',
            },
          ],
        },
        {
          titulo: 'Operações de um Stream',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Operações', 'Característica'],
              linhas: [
                [
                  'origem',
                  '`list.stream()`, `Stream.of(...)`, `IntStream.range(0, n)`',
                  'cria o fluxo',
                ],
                [
                  'intermediárias',
                  '`filter`, `map`, `flatMap`, `sorted`, `distinct`, `limit`, `skip`, `peek`',
                  '**preguiçosas**: só executam quando há uma terminal',
                ],
                [
                  'terminais',
                  '`collect`, `toList`, `forEach`, `count`, `sum`, `min`, `max`, `reduce`, `anyMatch`, `allMatch`, `findFirst`',
                  'disparam o processamento e **consomem** o stream',
                ],
              ],
              legenda: 'Um stream só pode ser usado **uma vez**.',
            },
          ],
        },
        {
          titulo: 'Coletores úteis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import static java.util.stream.Collectors.*;\n\nMap<String, List<Chamado>> porStatus =\n    chamados.stream().collect(groupingBy(Chamado::status));\n\nMap<String, Long> contagem =\n    chamados.stream().collect(groupingBy(Chamado::status, counting()));\n\nMap<Boolean, List<Chamado>> particao =\n    chamados.stream().collect(partitioningBy(c -> c.prioridade() >= 3));\n\nString lista = chamados.stream().map(Chamado::titulo).collect(joining(", ", "[", "]"));\n\ndouble media = chamados.stream().mapToInt(Chamado::prioridade).average().orElse(0);\nint soma = chamados.stream().mapToInt(Chamado::prioridade).sum();',
              legenda:
                '`mapToInt` cria um `IntStream` com operações numéricas (`sum`, `average`, `max`) sem *boxing*.',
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
          titulo: 'Um relatório com streams',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'record Venda(String vendedor, String produto, double valor) { }\n\nList<Venda> vendas = List.of(\n    new Venda("Ana", "Notebook", 4500), new Venda("Bia", "Mouse", 80),\n    new Venda("Ana", "Mouse", 80),      new Venda("Caio", "Monitor", 900));\n\n// total por vendedor\nMap<String, Double> total = vendas.stream()\n    .collect(groupingBy(Venda::vendedor, summingDouble(Venda::valor)));\n\n// top 2 vendas\nList<Venda> top = vendas.stream()\n    .sorted(Comparator.comparingDouble(Venda::valor).reversed())\n    .limit(2).toList();\n\n// existe venda acima de 4000?\nboolean grande = vendas.stream().anyMatch(v -> v.valor() > 4000);\n\n// produtos distintos, ordenados\nList<String> produtos = vendas.stream().map(Venda::produto).distinct().sorted().toList();',
              legenda: 'Cada resultado vem de um pipeline curto e legível.',
            },
          ],
        },
        {
          titulo: 'Roteiro para montar um pipeline',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a origem',
                  texto: 'Uma coleção, um array, um intervalo ou um arquivo.',
                },
                { titulo: 'Filtre cedo', texto: 'Reduz o volume para as etapas seguintes.' },
                { titulo: 'Transforme com `map`', texto: 'De objetos para o que você precisa.' },
                {
                  titulo: 'Escolha a operação terminal',
                  texto: 'Lista, mapa, contagem, soma, algum elemento?',
                },
                {
                  titulo: 'Quebre em variáveis ou métodos se ficar longo',
                  texto: 'Dê nomes às etapas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Quando usar (e quando não)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Use stream quando...', 'Prefira laço quando...'],
              linhas: [
                [
                  'filtrar, transformar e agregar dados',
                  'precisa de índices, `break`/`continue` complexos',
                ],
                [
                  'a operação é uma sequência clara de etapas',
                  'há muitas variáveis mutáveis e efeitos colaterais',
                ],
                ['quer agrupar, particionar, contar', 'a leitura em laço é mais simples'],
                ['legibilidade melhora', 'é um caminho crítico de desempenho e você mediu'],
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
                'Streams e lambdas estão por toda parte em código Java moderno: tratamento de listas vindas do banco, transformação de dados em APIs, relatórios, configuração de filtros e eventos. Ler pipelines é uma habilidade obrigatória em revisões de código. Dominar `filter`, `map`, `groupingBy`, `sorted` e `collect` cobre a grande maioria dos casos reais, e aproxima o raciocínio do que se usa em outras linguagens e ferramentas de dados (LINQ no C#, métodos de listas no JavaScript, pandas no Python).',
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
                '**Reutilizar um stream:** `IllegalStateException: stream has already been operated upon or closed`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Efeitos colaterais dentro de `map`/`filter`** (alterar listas externas, contadores): quebra o modelo e dá resultados imprevisíveis, principalmente em paralelo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer a operação terminal:** o pipeline não executa nada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`parallelStream()` por padrão:** só ajuda em cargas grandes e independentes; pode piorar e causar problemas de concorrência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pipelines gigantes e aninhados:** ficam ilegíveis; divida em métodos com bons nomes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`Collectors.toMap` com chaves repetidas:** lança exceção; informe a função de combinação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`peek` para lógica de negócio:** serve para depurar, não para produzir efeitos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Streams não substituem tudo:** em laços simples e críticos, o `for` pode ser mais claro e mais rápido.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de relatório gerava a lista "chamados por técnico" com três laços aninhados e dois mapas auxiliares, em 40 linhas. Com `groupingBy(Chamado::tecnico, counting())` o trecho virou três linhas e, de brinde, desapareceu um bug de contagem em que técnicos sem chamados em um mês acabavam duplicados. A equipe adotou a regra: usar streams para transformar e agregar; usar laços quando houver controle de fluxo complexo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: preguiça e fusão de operações',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As operações intermediárias **não executam** quando chamadas: apenas montam o pipeline. O trabalho só acontece quando uma operação terminal pede os elementos, e então cada elemento percorre **todas** as etapas, um a um, em vez de cada etapa processar a coleção inteira. Isso permite **curto-circuito** (`findFirst`, `limit` e `anyMatch` param assim que possível) e evita criar coleções intermediárias. Em streams paralelos, a fonte é dividida entre as threads do *ForkJoinPool* comum, e a ordem de execução deixa de ser previsível: por isso a recomendação de manter as funções **puras** (sem estado compartilhado).',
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
                ['Lambda', 'função curta e anônima'],
                ['Referência', '`Classe::metodo`'],
                ['Intermediárias', 'preguiçosas: filter, map, sorted'],
                ['Terminais', 'disparam: collect, count, forEach'],
                ['`groupingBy`', 'agrupa em mapa'],
                ['Uma vez', 'stream só se consome uma vez'],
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
                  'O que é uma operação intermediária?',
                  'uma etapa preguiçosa que só roda quando há uma operação terminal',
                ],
                ['O que faz `filter`?', 'mantém só os elementos que satisfazem a condição'],
                ['Como agrupar chamados por status?', 'com `collect(groupingBy(Chamado::status))`'],
                ['Posso reutilizar um stream?', 'não; ele só pode ser consumido uma vez'],
                [
                  'Quando evitar streams paralelos?',
                  'em volumes pequenos ou com estado compartilhado',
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
                'Próxima aula: **Strings, datas e Optional**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
