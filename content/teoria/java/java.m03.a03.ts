import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m03.a03',
  resumo:
    'Java: generics, classes e métodos genéricos, parâmetros de tipo, limites com extends, curingas, apagamento de tipos, segurança em tempo de compilação, e por que generics evitam casts e erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tipos como parâmetros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Generics** permitem escrever classes e métodos que funcionam com **vários tipos**, mantendo a **segurança de tipos** verificada pelo compilador. Em vez de uma lista "de qualquer coisa", temos `List<String>`: o compilador garante que só entram textos e que o que sai é texto, sem conversões manuais.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **caixa com etiqueta de conteúdo**: "caixa de maçãs", "caixa de livros". A fábrica de caixas é a mesma (classe genérica), mas o compilador impede colocar um livro na caixa de maçãs.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// sem generics (antigo): tudo é Object, erros só aparecem na execução\nList bruta = new ArrayList();\nbruta.add("texto"); bruta.add(42);\nString s = (String) bruta.get(1);          // ClassCastException em execução!\n\n// com generics: erro já na compilação\nList<String> lista = new ArrayList<>();\nlista.add("texto");\n// lista.add(42);                           // não compila\nString t = lista.get(0);                    // sem cast',
              legenda:
                'O `<>` (operador diamante) faz o compilador inferir o tipo do lado direito.',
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
          titulo: 'Classes e métodos genéricos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Caixa<T> {                    // T: parâmetro de tipo\n    private T conteudo;\n    public void guardar(T item) { this.conteudo = item; }\n    public T abrir() { return conteudo; }\n}\n\nCaixa<String> c1 = new Caixa<>();\nc1.guardar("Olá");\nString s = c1.abrir();\n\npublic static <T> T primeiro(List<T> lista) {          // método genérico\n    return lista.isEmpty() ? null : lista.get(0);\n}\nString p = primeiro(List.of("a", "b"));                 // T inferido como String',
              legenda:
                'Por convenção: `T` (tipo), `E` (elemento), `K`/`V` (chave/valor), `R` (retorno).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Uso comum'],
              linhas: [
                ['`T`', 'tipo genérico qualquer'],
                ['`E`', 'elemento de uma coleção'],
                ['`K`, `V`', 'chave e valor de um mapa'],
                ['`R`', 'tipo de retorno'],
                ['`?`', 'curinga (tipo desconhecido)'],
              ],
            },
          ],
        },
        {
          titulo: 'Limites de tipo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// T precisa ser comparável a si mesmo: assim podemos usar compareTo\npublic static <T extends Comparable<T>> T maior(T a, T b) {\n    return a.compareTo(b) >= 0 ? a : b;\n}\nmaior(3, 7);            // 7\nmaior("ana", "bia");    // "bia"\n// maior(new Object(), new Object());   // não compila: Object não é Comparable',
              legenda:
                '`extends` em generics significa "é deste tipo ou subtipo", mesmo para interfaces.',
            },
          ],
        },
        {
          titulo: 'Curingas (wildcards)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Significado', 'Quando usar'],
              linhas: [
                ['`List<?>`', 'lista de algo desconhecido', 'só ler como `Object`'],
                [
                  '`List<? extends Numero>`',
                  'de `Numero` ou subtipos',
                  '**ler** (produtor): "PE" (Producer Extends)',
                ],
                [
                  '`List<? super Integer>`',
                  'de `Integer` ou supertipos',
                  '**escrever** (consumidor): "CS" (Consumer Super)',
                ],
              ],
              legenda: 'Regra **PECS**: *Producer Extends, Consumer Super*.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static double somar(List<? extends Number> numeros) {     // lê Integer, Double...\n    double total = 0;\n    for (Number n : numeros) total += n.doubleValue();\n    return total;\n}\nsomar(List.of(1, 2, 3));        // 6.0\nsomar(List.of(1.5, 2.5));       // 4.0',
              legenda:
                '`List<Integer>` **não** é um `List<Number>`: generics são invariantes; o curinga resolve isso.',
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
          titulo: 'Um repositório genérico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public interface Repositorio<T, ID> {\n    void salvar(T entidade);\n    java.util.Optional<T> buscarPorId(ID id);\n    java.util.List<T> listarTodos();\n}\n\npublic class RepositorioMemoria<T, ID> implements Repositorio<T, ID> {\n    private final java.util.Map<ID, T> dados = new java.util.HashMap<>();\n    private final java.util.function.Function<T, ID> extratorId;\n\n    public RepositorioMemoria(java.util.function.Function<T, ID> extratorId) {\n        this.extratorId = extratorId;\n    }\n    public void salvar(T e) { dados.put(extratorId.apply(e), e); }\n    public java.util.Optional<T> buscarPorId(ID id) { return java.util.Optional.ofNullable(dados.get(id)); }\n    public java.util.List<T> listarTodos() { return java.util.List.copyOf(dados.values()); }\n}\n\nrecord Cliente(String cpf, String nome) { }\nvar repo = new RepositorioMemoria<Cliente, String>(Cliente::cpf);\nrepo.salvar(new Cliente("123", "Ana"));',
              legenda:
                'Uma só implementação serve para `Cliente`, `Chamado`, `Produto`... com tipos verificados.',
            },
          ],
        },
        {
          titulo: 'Um par genérico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public record Par<A, B>(A primeiro, B segundo) {\n    public <C> Par<A, C> comSegundo(C novo) { return new Par<>(primeiro, novo); }\n}\nvar par = new Par<>("Ana", 29);                 // Par<String, Integer>\nString nome = par.primeiro();\nint idade = par.segundo();',
              legenda:
                'Retornar dois valores relacionados sem criar uma classe nova para cada caso.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar generics',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Use os tipos genéricos das coleções sempre',
                  texto: 'Nunca use `List` "crua".',
                },
                {
                  titulo:
                    'Crie uma classe genérica quando o algoritmo for o mesmo para vários tipos',
                  texto: 'Repositórios, caches, pares, resultados.',
                },
                {
                  titulo: 'Restrinja com `extends` quando precisar de operações',
                  texto: 'Por exemplo, `Comparable`.',
                },
                {
                  titulo: 'Use curingas em parâmetros de métodos',
                  texto: '`List<? extends Number>` para aceitar mais tipos.',
                },
                {
                  titulo: 'Mantenha simples',
                  texto: 'Assinaturas genéricas complexas dificultam a leitura.',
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
                'Você consome generics todos os dias: `List<Chamado>`, `Map<String, Cliente>`, `Optional<Usuario>`, `ResponseEntity<Lista>`, `CompletableFuture<Resultado>`. Criar os seus é menos frequente, mas aparece em bibliotecas internas, repositórios, clientes de API e utilitários. Entender as mensagens de erro de generics (por exemplo, "incompatible types: List<Integer> cannot be converted to List<Number>") evita muita frustração na primeira vez que elas aparecem.',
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
                '**Tipos crus** (`List` sem `<>`): perdem a verificação e geram avisos *unchecked*.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar que `List<Integer>` seja `List<Number>`:** não é. Use `? extends Number`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tentar criar array genérico** (`new T[10]`) ou `new T()`: não é permitido por causa do apagamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`instanceof List<String>`:** o tipo genérico não existe em execução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tipos primitivos como parâmetro** (`Caixa<int>`): use `Caixa<Integer>`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Generics demais:** `Map<String, List<Map<Integer, Set<String>>>>` ilegível: crie um tipo com nome (record ou classe).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Suprimir avisos** (`@SuppressWarnings("unchecked")`) sem entender: esconde risco real.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Apagamento de tipos (type erasure):** após compilar, os parâmetros de tipo desaparecem; a segurança é só da compilação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma classe utilitária guardava "parâmetros do sistema" em um `Map<String, Object>` e a cada uso fazia `(Integer) mapa.get("limite")`. Um dia alguém gravou "10" (texto) e o sistema quebrou longe de onde o dado entrou. A solução foi criar uma classe genérica `Parametro<T>` com o tipo e o conversor, de modo que `Parametro<Integer> limite` só aceita inteiros e a leitura não exige cast. O erro passou a aparecer na hora de **gravar**, que é o lugar certo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: apagamento de tipos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para manter compatibilidade com código antigo, o compilador **apaga** os parâmetros de tipo: `Caixa<String>` e `Caixa<Integer>` viram apenas `Caixa` no bytecode, com `Object` no lugar de `T` e **casts inseridos automaticamente** onde necessário. Isso explica as restrições: não se cria `new T()`, não se testa `instanceof List<String>` e não se sobrecarregam métodos que só diferem pelo parâmetro de tipo. Há contornos, como passar um `Class<T>` ou uma `Supplier<T>` quando é preciso criar instâncias do tipo genérico.',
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
                ['Generics', 'tipos como parâmetros, seguros em compilação'],
                ['`<T>`', 'parâmetro de tipo'],
                ['`extends`', 'limite superior'],
                ['`? extends` / `? super`', 'PECS'],
                ['Invariância', '`List<Integer>` não é `List<Number>`'],
                ['Apagamento', 'tipos somem em execução'],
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
                ['Qual o benefício dos generics?', 'segurança de tipos em compilação, sem casts'],
                [
                  'O que significa `<T extends Comparable<T>>`?',
                  'T deve ser comparável consigo mesmo',
                ],
                [
                  'Para que serve o curinga `? extends`?',
                  'aceitar um tipo e seus subtipos para leitura',
                ],
                ['Por que não existe `new T()`?', 'o tipo é apagado em execução'],
                ['`List<Integer>` é um `List<Number>`?', 'não, generics são invariantes'],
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
                'Próxima aula: **Lambdas e Streams**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
