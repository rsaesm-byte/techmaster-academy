import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv12 = montar({
  id: 'java.m03.a02',
  titulo: 'Java: coleções (List, Set e Map)',
  objetivo: 'Usar ArrayList, HashSet e HashMap e escolher a coleção certa para cada problema.',
  pre: ['java.m03.a01'],
  min: 30,
  diag: mc(
    'Qual coleção NÃO permite elementos repetidos?',
    'Set',
    [
      ['List, que mantém a ordem e aceita repetições', 'List aceita repetidos.'],
      ['Map, que guarda pares de chave e valor sem restrição', 'Map evita só chaves repetidas.'],
    ],
    'Set guarda valores únicos.',
    0,
  ),
  simples: {
    titulo: 'Estruturas prontas',
    texto:
      'Em `java.util`:\n\n- **`List`** (`ArrayList`): ordem, repetidos permitidos, acesso por índice.\n- **`Set`** (`HashSet`, `TreeSet`): sem repetidos.\n- **`Map`** (`HashMap`, `TreeMap`): pares **chave → valor**.\n\n```\nList<String> nomes = new ArrayList<>();\nnomes.add("Ana");\nnomes.add("Bia");\nSystem.out.println(nomes.get(0));\n\nSet<Integer> unicos = new HashSet<>(List.of(1, 1, 2));\nSystem.out.println(unicos.size());   // 2\n\nMap<String, Integer> idades = new HashMap<>();\nidades.put("Ana", 20);\nSystem.out.println(idades.get("Ana"));\n```\n\n- **Programe para a interface:** `List<String> x = new ArrayList<>();`\n- `for (String n : nomes)` percorre.\n- `List.of(...)` cria listas **imutáveis**.\n- `Collections.sort` e `list.sort(...)` ordenam.\n- `map.getOrDefault(k, 0)` e `map.merge(k, 1, Integer::sum)` ajudam a contar.',
    essencial:
      'List mantém ordem, Set evita repetidos e Map associa chaves a valores. Programe contra as interfaces.',
    guiado: 'Escolha:\n1. Ordem e índice? List.\n2. Valores únicos? Set.\n3. Busca por chave? Map.',
    tecnico:
      '`HashMap`/`HashSet` usam **hash** e dão busca média O(1), exigindo `equals` e `hashCode` coerentes. `TreeMap`/`TreeSet` mantêm **ordem** (O(log n)). `LinkedHashMap` mantém a ordem de inserção. `ArrayList` é rápida em acesso por índice; `LinkedList` raramente compensa. Coleções **não são thread-safe** por padrão; use `ConcurrentHashMap`.',
  },
  analogia: {
    titulo: 'Agenda, lista de convidados e dicionário',
    texto:
      'Lista de compras (List): ordem e repetições. Lista de convidados (Set): ninguém repetido. Dicionário (Map): você procura pela palavra e acha o significado.',
    limites: 'Esses itens são em papel; as coleções crescem e se buscam em milissegundos.',
  },
  demo: {
    titulo: 'Contando palavras',
    instrucoes: 'Equivale ao uso de Map com merge: conta quantas vezes cada palavra aparece.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: map.merge(p, 1, Integer::sum)\nconst contagem = {};\nfor (const p of "a b a c a".split(" ")) contagem[p] = (contagem[p] || 0) + 1;\nconsole.log(contagem);',
    },
  },
  tecnica: {
    titulo: 'Quem usa o quê',
    texto: '- List: ordem, repetidos.\n- Set: únicos.\n- Map: chave e valor.\n- TreeX: ordenado.',
  },
  diagrama: {
    titulo: 'Escolhendo a coleção',
    nos: [
      { forma: 'inicio', texto: 'Preciso de pares chave e valor?' },
      { forma: 'passo', texto: 'Sim: Map' },
      { forma: 'decisao', texto: 'Não: valores repetidos?' },
      { forma: 'fim', texto: 'Sim: List; não: Set' },
    ],
    descricao: 'Pense no uso.',
  },
  exemplo: {
    titulo: 'Lista e Map',
    codigo: {
      linguagem: 'java',
      fonte:
        'List<String> nomes = new ArrayList<>();\nnomes.add("Ana");\nMap<String, Integer> idades = new HashMap<>();\nidades.put("Ana", 20);\nSystem.out.println(idades.get("Ana"));',
    },
    comentarios: [
      { linha: 1, texto: 'Lista de textos.' },
      { linha: 3, texto: 'Mapa de nome para idade.' },
      { linha: 5, texto: 'Mostra 20.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Set<Integer> s = new HashSet<>(List.of(1, 1, 2));\nSystem.out.println(s.size());',
      ['2'],
      'O Set ignora o 1 repetido.',
      [{ resposta: '3', feedback: 'Sets não guardam repetidos.' }],
      [],
      'java',
    ),
    mc(
      'Para que serve um Map?',
      'Associar uma chave a um valor para busca rápida',
      [
        ['Guardar uma sequência ordenada sem chaves nem valores', 'Isso é uma List.'],
        ['Impedir que os valores sejam lidos por outras classes', 'Isso é encapsulamento.'],
      ],
      'Busca por chave.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'List<Integer> v = new ArrayList<>();\nv.add(5);\nv.add(7);\nSystem.out.println(v.get(1));',
      ['7'],
      'O índice 1 é o segundo elemento.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que declarar List<String> x = new ArrayList<>()?',
      'Para programar contra a interface e poder trocar a implementação',
      [
        ['Porque ArrayList não pode ser usado como tipo de variável', 'Pode ser usado.'],
        ['Porque List<String> acelera o acesso aos elementos', 'Não acelera.'],
      ],
      'Baixo acoplamento.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva contarPalavras(texto): devolva um objeto com a contagem de cada palavra (separadas por espaço).',
    'function contarPalavras(texto) {\n  // seu código aqui\n}',
    'function contarPalavras(texto) {\n  const c = {};\n  for (const p of texto.split(" ")) {\n    if (p === "") continue;\n    c[p] = (c[p] || 0) + 1;\n  }\n  return c;\n}',
    'contarPalavras',
    [
      { argumentos: ['a b a'], esperado: { a: 2, b: 1 } },
      { argumentos: [''], esperado: {} },
      { argumentos: ['x x x'], esperado: { x: 3 } },
    ],
    ['Divida o texto em palavras.', 'Some 1 a cada ocorrência.'],
    'É o padrão com HashMap e merge.',
  ),
  rec: [
    associar(
      'Associe a coleção ao uso.',
      [
        ['ArrayList', 'Lista com acesso por índice'],
        ['HashSet', 'Valores únicos'],
        ['HashMap', 'Pares chave e valor'],
        ['TreeMap', 'Chaves ordenadas'],
      ],
      'Coleções.',
    ),
    completar(
      'Complete para criar um Map.',
      'Map<String, Integer> m = new ___<>();',
      [{ aceitas: ['HashMap'], feedback: 'Implementação mais comum.' }],
      'Busca média O(1).',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar List, Set e Map.',
    modelo:
      'Uso List quando a ordem e a posição importam e repetidos são aceitos, Set quando os valores devem ser únicos, e Map quando preciso buscar um valor por uma chave.',
    rubrica: ['Descreveu List', 'Descreveu Set', 'Descreveu Map'],
  },
  resumo: [
    'List: ordem. Set: únicos. Map: chave e valor.',
    'Programe contra as interfaces.',
    'HashMap dá busca rápida.',
    'equals e hashCode importam.',
  ],
  cards: [
    ['Sem repetidos?', 'Set.'],
    ['Busca por chave?', 'Map.'],
    ['Ordenado?', 'TreeMap/TreeSet.'],
    ['Lista imutável?', 'List.of.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de dados: listas, conjuntos e tabelas hash.',
      'Python: list, set e dict.',
      'SQL: chaves e índices.',
    ],
    profissional: 'Escolher a coleção certa faz a diferença em desempenho e clareza.',
  },
  extra: {
    contexto:
      'Arrays têm tamanho fixo; o dia a dia pede listas que crescem, conjuntos sem repetição e dicionários. As coleções do Java (`List`, `Set`, `Map`) são usadas em praticamente todo programa.',
    fundamentos:
      '**Interfaces e implementações**\n- **`List`**: ordenada, permite repetidos, acesso por índice. `ArrayList` (acesso rápido), `LinkedList`.\n- **`Set`**: **sem repetidos**. `HashSet` (sem ordem), `LinkedHashSet` (ordem de inserção), `TreeSet` (ordenado).\n- **`Map`**: pares **chave → valor**. `HashMap`, `LinkedHashMap`, `TreeMap`.\n\n**Uso básico**\n`List<String> nomes = new ArrayList<>();` `nomes.add("Ana");` `nomes.get(0);` `nomes.size();` `nomes.remove("Ana");`\n`Map<String,Integer> idades = new HashMap<>();` `idades.put("Ana", 30);` `idades.getOrDefault("Beto", 0);`\n\n**Percorrer:** `for (String n : nomes)`; em Map: `for (var e : idades.entrySet())`.\n\n**Declare pela interface** (`List<String> x = new ArrayList<>();`), assim a implementação pode mudar.\n\n**Cuidados**\n- Para usar objetos em `Set`/chave de `Map`, implemente **`equals` e `hashCode`** de forma consistente.\n- **Modificar a lista durante o for-each** gera `ConcurrentModificationException`; use `Iterator.remove()` ou `removeIf`.\n- `List.of(...)` e `Map.of(...)` criam coleções **imutáveis**.\n\n**Ordenação:** `Collections.sort(lista)` ou `lista.sort(Comparator...)`.',
    casos:
      '**Caso 1 — eliminar duplicados.**\n`new HashSet<>(lista)` remove repetições; `new TreeSet<>(lista)` ainda ordena.\n\n**Caso 2 — contar ocorrências.**\nUm `Map<String,Integer>` com `merge(palavra, 1, Integer::sum)` conta palavras.\n\n**Caso 3 — remover dentro do laço.**\nEm vez de `for (x : lista) lista.remove(x)`, use `lista.removeIf(x -> x < 0)`.',
  },
});
