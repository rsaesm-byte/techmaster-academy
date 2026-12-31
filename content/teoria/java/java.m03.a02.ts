import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m03.a02',
  resumo:
    'Java: framework de coleções, List, ArrayList, LinkedList, Set, HashSet, TreeSet, Map, HashMap, TreeMap, Queue e Deque, iteradores, ordenação com Comparable e Comparator, coleções imutáveis e complexidade das operações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estruturas prontas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arrays têm tamanho fixo. Para guardar quantidades variáveis de dados, o Java oferece o **framework de coleções** (`java.util`): estruturas prontas, eficientes e bem testadas. As três famílias principais são **List** (sequência ordenada, com repetidos), **Set** (sem repetidos) e **Map** (pares chave → valor).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**List** é uma fila de pessoas numeradas; **Set** é um conjunto de convidados (ninguém entra duas vezes); **Map** é uma agenda telefônica: você busca pelo nome (chave) e obtém o número (valor).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Interface', 'Característica', 'Implementações'],
              linhas: [
                [
                  '`List<E>`',
                  'ordem de inserção, acesso por índice, permite repetidos',
                  '`ArrayList`, `LinkedList`',
                ],
                [
                  '`Set<E>`',
                  'sem repetidos',
                  '`HashSet` (sem ordem), `LinkedHashSet` (ordem de inserção), `TreeSet` (ordenado)',
                ],
                ['`Map<K,V>`', 'chave única → valor', '`HashMap`, `LinkedHashMap`, `TreeMap`'],
                ['`Queue<E>` / `Deque<E>`', 'fila / fila dupla', '`ArrayDeque`, `PriorityQueue`'],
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
          titulo: 'Operações principais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'List<String> nomes = new ArrayList<>();\nnomes.add("Ana"); nomes.add("Bia"); nomes.add("Ana");\nnomes.get(0);                // "Ana"\nnomes.remove("Bia");\nnomes.size();                // 2\nnomes.contains("Ana");       // true\n\nSet<String> unicos = new HashSet<>(nomes);     // {"Ana"}\n\nMap<String, Integer> idades = new HashMap<>();\nidades.put("Ana", 29);\nidades.put("Caio", 34);\nidades.get("Ana");                              // 29\nidades.getOrDefault("Zé", 0);                   // 0\nidades.containsKey("Caio");                     // true\nfor (Map.Entry<String, Integer> e : idades.entrySet()) {\n    System.out.println(e.getKey() + " = " + e.getValue());\n}',
              legenda:
                'Declare pela **interface** (`List`, `Map`) e crie a implementação concreta: troca de implementação fica fácil.',
            },
          ],
        },
        {
          titulo: 'Escolhendo a estrutura',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Escolha', 'Custo típico'],
              linhas: [
                [
                  'lista com acesso por posição',
                  '`ArrayList`',
                  '`get(i)` rápido; inserir no meio, lento',
                ],
                ['muitas inserções/remoções nas pontas', '`ArrayDeque`', 'rápido nas duas pontas'],
                ['verificar presença, sem repetidos', '`HashSet`', 'quase instantâneo'],
                ['manter ordenado', '`TreeSet` / `TreeMap`', 'logarítmico'],
                ['buscar por chave', '`HashMap`', 'quase instantâneo'],
                [
                  'manter a ordem de inserção',
                  '`LinkedHashMap` / `LinkedHashSet`',
                  'quase instantâneo',
                ],
                ['sempre pegar o menor/maior', '`PriorityQueue`', 'logarítmico'],
              ],
              legenda:
                '`LinkedList` raramente é a melhor escolha: `ArrayList` e `ArrayDeque` costumam ser mais rápidas na prática.',
            },
          ],
        },
        {
          titulo: 'Ordenação: Comparable e Comparator',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'record Chamado(int id, String titulo, int prioridade) { }\n\nList<Chamado> lista = new ArrayList<>(List.of(\n    new Chamado(1, "Rede", 2), new Chamado(2, "Impressora", 1), new Chamado(3, "VPN", 2)));\n\nlista.sort(Comparator.comparingInt(Chamado::prioridade));            // por prioridade\nlista.sort(Comparator.comparingInt(Chamado::prioridade).reversed()\n           .thenComparing(Chamado::titulo));                         // desc, desempate pelo título\nCollections.sort(nomes);                                             // ordem natural (Comparable)',
              legenda:
                '`Comparable` define a ordem **natural** da classe; `Comparator` define ordens alternativas, passadas a quem ordena.',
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
          titulo: 'Contagem de palavras com Map',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'String texto = "java é java e java é muito java";\nMap<String, Integer> contagem = new TreeMap<>();\nfor (String palavra : texto.split(" ")) {\n    contagem.merge(palavra, 1, Integer::sum);           // soma 1 ou cria com 1\n}\nSystem.out.println(contagem);    // {e=1, java=4, muito=1, é=2}',
              legenda: '`merge` evita o padrão "se existe, soma; senão, cria".',
            },
          ],
        },
        {
          titulo: 'Agrupando e removendo com segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// agrupar chamados por prioridade\nMap<Integer, List<Chamado>> porPrioridade = new HashMap<>();\nfor (Chamado c : lista) {\n    porPrioridade.computeIfAbsent(c.prioridade(), k -> new ArrayList<>()).add(c);\n}\n\n// remover enquanto percorre: use removeIf ou Iterator, nunca remove() dentro do for-each\nlista.removeIf(c -> c.prioridade() > 1);\n\nvar imutavel = List.of(1, 2, 3);          // não aceita add/remove (UnsupportedOperationException)\nvar copia = new ArrayList<>(imutavel);    // cópia mutável',
              legenda: '`List.of`, `Set.of` e `Map.of` criam coleções **imutáveis**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escolher e usar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte: como vou acessar os dados?',
                  texto: 'Por posição, por chave, só verificar existência?',
                },
                {
                  titulo: 'Há repetidos? Importa a ordem?',
                  texto: 'Define List, Set ou Map e a variante.',
                },
                {
                  titulo: 'Declare pela interface',
                  texto: '`List<String> l = new ArrayList<>();`',
                },
                {
                  titulo: 'Defina `equals` e `hashCode`',
                  texto: 'Obrigatório para objetos usados em Set e como chave de Map.',
                },
                {
                  titulo: 'Meça se for crítico',
                  texto: 'Para milhares de itens, a escolha importa; para dezenas, não.',
                },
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
                'Coleções estão em todo código Java: listas de registros vindos do banco, mapas de configuração, conjuntos de permissões, filas de tarefas. Escolher a estrutura certa muda o desempenho de "minutos" para "milissegundos" em grandes volumes: procurar em uma `List` de 100 mil itens para cada um de outros 100 mil é lento; colocar os itens em um `HashMap` e consultar por chave é rápido. Esse é um dos ganhos de desempenho mais simples e frequentes em revisões de código.',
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
                '**`ConcurrentModificationException`:** alterar a coleção durante um for-each. Use `removeIf` ou `Iterator.remove()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Objeto sem `equals`/`hashCode` em `HashSet`/`HashMap`:** duplicados "invisíveis" e buscas que falham.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar um campo usado no `hashCode`** depois de inserir o objeto: ele "some" do mapa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`List.of` e `Arrays.asList` têm limites:** a primeira é imutável; a segunda tem tamanho fixo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Expor a coleção interna** da classe (quebra o encapsulamento).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tipos primitivos em coleções:** `List<int>` não existe; use `List<Integer>` (com *boxing*).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar `Integer` com `==`:** só funciona para valores pequenos em cache. Use `equals`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`HashMap` não é seguro para várias threads.** Use `ConcurrentHashMap` quando houver acesso concorrente.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rotina de conciliação comparava duas listas de 80 mil transações com dois laços aninhados e levava 40 minutos. Ao colocar uma das listas em um `HashSet` (usando o código da transação) e percorrer a outra consultando `contains`, o tempo caiu para menos de um segundo. O algoritmo passou de 80 mil x 80 mil comparações para 80 mil consultas quase instantâneas: a escolha da estrutura de dados foi a otimização inteira.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como funciona o HashMap',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `HashMap` guarda os pares em um array de "baldes". Para inserir ou buscar, calcula o `hashCode()` da chave, transforma o resultado em uma posição e procura ali; se vários objetos caírem no mesmo balde (**colisão**), eles são encadeados (e, em baldes grandes, organizados em árvore). Por isso funciona só quando objetos **iguais têm o mesmo hash** e o hash se espalha bem. Quando o mapa enche (fator de carga 0,75), é **redimensionado**, o que custa tempo; se você sabe o tamanho aproximado, informe na criação. O `TreeMap`, em outra linha, usa uma árvore balanceada e exige uma ordem (`Comparable` ou `Comparator`).',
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
                ['List', 'sequência, repetidos, índice'],
                ['Set', 'sem repetidos'],
                ['Map', 'chave → valor'],
                ['`equals`/`hashCode`', 'essenciais para Set e Map'],
                ['`Comparator`', 'ordem alternativa'],
                ['Declarar', 'pela interface'],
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
                ['Quando usar um Set?', 'quando não pode haver repetidos'],
                [
                  'O que causa `ConcurrentModificationException`?',
                  'alterar a coleção enquanto ela é percorrida',
                ],
                [
                  'Por que objetos em `HashSet` precisam de `hashCode`?',
                  'a busca usa o hash para achar o balde',
                ],
                [
                  'Como ordenar por mais de um critério?',
                  'encadeando `thenComparing` em um `Comparator`',
                ],
                ['Qual a vantagem de `HashMap` para buscas?', 'acesso por chave quase instantâneo'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Generics**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
