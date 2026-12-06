import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv13 = montar({
  id: 'java.m03.a03',
  titulo: 'Java: generics',
  objetivo: 'Usar tipos parametrizados para criar coleções e métodos seguros e reutilizáveis.',
  pre: ['java.m03.a02'],
  min: 30,
  diag: mc(
    'Qual é o principal benefício dos generics?',
    'Detectar erros de tipo na compilação e evitar casts',
    [
      ['Fazer o programa ocupar menos espaço em disco', 'Não é o objetivo.'],
      [
        'Permitir que qualquer tipo seja colocado em qualquer lista',
        'Os generics restringem para dar segurança.',
      ],
    ],
    'List<String> só aceita String.',
    0,
  ),
  simples: {
    titulo: 'Tipos como parâmetros',
    texto:
      '```\nList<String> nomes = new ArrayList<>();\nnomes.add("Ana");\n// nomes.add(10);   // erro de compilação\nString n = nomes.get(0);   // sem cast\n```\n\n**Criando o seu:**\n```\nclass Caixa<T> {\n    private T item;\n    Caixa(T item) { this.item = item; }\n    T get() { return item; }\n}\n\nCaixa<Integer> c = new Caixa<>(5);\n```\n\n**Método genérico:**\n```\nstatic <T> T primeiro(List<T> lista, T padrao) {\n    return lista.isEmpty() ? padrao : lista.get(0);\n}\n```\n\n- Convenção: `T` (tipo), `E` (elemento), `K`/`V` (chave/valor).\n- **Limites:** `<T extends Comparable<T>>` exige comparabilidade.\n- **Curinga:** `List<?>` e `List<? extends Number>`.\n- Generics **não aceitam primitivos**: use `Integer`, `Double` (autoboxing).',
    essencial:
      'Generics parametrizam tipos para segurança em compilação e código reutilizável sem casts.',
    guiado:
      'Para usar:\n1. Declare o tipo da coleção.\n2. Para criar o seu, use <T>.\n3. Limite com extends se precisar.',
    tecnico:
      'Java usa **type erasure**: os tipos genéricos somem no bytecode, o que limita `new T()` e `instanceof List<String>`. **Autoboxing** converte entre `int` e `Integer`, com custo e risco de `null`. O princípio **PECS** (producer extends, consumer super) guia o uso de curingas. Evite **tipos brutos** (`List` sem `<>`).',
  },
  analogia: {
    titulo: 'Caixas etiquetadas',
    texto:
      'Uma caixa com a etiqueta "só livros" não aceita ferramentas. O compilador confere a etiqueta antes que o erro apareça.',
    limites: 'Caixas físicas se abrem por engano; o compilador impede.',
  },
  demo: {
    titulo: 'Primeiro ou padrão',
    instrucoes: 'Mesma ideia do método genérico, em JS.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: static <T> T primeiro(List<T> l, T padrao)\nconst primeiro = (lista, padrao) => (lista.length === 0 ? padrao : lista[0]);\nconsole.log(primeiro([], "x"), primeiro([1, 2], 0));',
    },
  },
  tecnica: {
    titulo: 'Dicas',
    texto:
      '- Use <> (diamante).\n- Sem tipos brutos.\n- Wrappers no lugar de primitivos.\n- extends para limitar.',
  },
  diagrama: {
    titulo: 'Do tipo à segurança',
    nos: [
      { forma: 'inicio', texto: 'Declarar List<String>' },
      { forma: 'passo', texto: 'O compilador exige String' },
      { forma: 'passo', texto: 'Erro de tipo aparece na compilação' },
      { forma: 'fim', texto: 'Sem casts ao ler' },
    ],
    descricao: 'Segurança antes de rodar.',
  },
  exemplo: {
    titulo: 'Caixa genérica',
    codigo: {
      linguagem: 'java',
      fonte:
        'class Caixa<T> {\n    private T item;\n    Caixa(T item) { this.item = item; }\n    T get() { return item; }\n}\nCaixa<String> c = new Caixa<>("oi");\nSystem.out.println(c.get());',
    },
    comentarios: [
      { linha: 1, texto: 'T é um parâmetro de tipo.' },
      { linha: 6, texto: 'Com String, get devolve String.' },
    ],
  },
  guiado: [
    prever(
      'Compila?',
      'List<String> l = new ArrayList<>();\nl.add(10);',
      ['não', 'nao'],
      'Um int não é String; o erro aparece na compilação.',
      [{ resposta: 'sim', feedback: 'Generics checam o tipo.' }],
      [],
      'java',
    ),
    mc(
      'Por que List<int> não é permitido?',
      'Porque generics só aceitam tipos de referência, como Integer',
      [
        ['Porque int é um tipo que o Java não possui', 'int existe, mas é primitivo.'],
        ['Porque listas só aceitam textos como elementos', 'Aceitam qualquer tipo de referência.'],
      ],
      'Use List<Integer>.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'Caixa<Integer> c = new Caixa<>(7);\nSystem.out.println(c.get() + 1);',
      ['8'],
      'get devolve Integer 7; somar 1 dá 8.',
      [],
      [],
      'java',
    ),
    mc(
      'O que significa <T extends Comparable<T>>?',
      'Que T deve ser um tipo que sabe se comparar',
      [
        ['Que T é qualquer tipo, sem nenhuma restrição', 'Há restrição.'],
        ['Que T deve ser sempre um número inteiro', 'Comparable não é só int.'],
      ],
      'Limite superior do tipo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva primeiroOuPadrao(lista, padrao): devolva o primeiro elemento da lista, ou o padrão se ela estiver vazia.',
    'function primeiroOuPadrao(lista, padrao) {\n  // seu código aqui\n}',
    'function primeiroOuPadrao(lista, padrao) {\n  return lista.length === 0 ? padrao : lista[0];\n}',
    'primeiroOuPadrao',
    [
      { argumentos: [[], 'x'], esperado: 'x' },
      { argumentos: [[1, 2], 0], esperado: 1 },
      { argumentos: [['a'], 'b'], esperado: 'a' },
    ],
    ['Verifique se a lista está vazia.', 'Devolva o primeiro item ou o padrão.'],
    'É o método genérico primeiro<T>.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['<T>', 'Parâmetro de tipo'],
        ['Diamante <>', 'Inferência do tipo'],
        ['Autoboxing', 'int vira Integer automaticamente'],
        ['Type erasure', 'Os tipos somem no bytecode'],
      ],
      'Generics.',
    ),
    completar(
      'Complete para declarar a classe genérica.',
      'class Caixa___ {\n}',
      [{ aceitas: ['<T>'], feedback: 'Parâmetro de tipo.' }],
      'Usado nos atributos e métodos.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a vantagem dos generics.',
    modelo:
      'Os generics permitem parametrizar tipos, de modo que o compilador detecta erros de tipo, dispensa casts e permite reutilizar o mesmo código para vários tipos, como List<String> e List<Integer>.',
    rubrica: ['Citou segurança em compilação', 'Citou dispensar casts', 'Citou reutilização'],
  },
  resumo: [
    'Generics dão segurança de tipos.',
    'Use <> e evite tipos brutos.',
    'Só aceitam tipos de referência.',
    'extends limita o tipo.',
  ],
  cards: [
    ['O que é T?', 'Parâmetro de tipo.'],
    ['int em List?', 'Use Integer.'],
    ['Limite?', 'extends.'],
    ['Type erasure?', 'Tipos somem no bytecode.'],
  ],
  conexoes: {
    disciplinas: [
      'TypeScript: generics.',
      'Python: type hints genéricos.',
      'Engenharia de Software: reuso seguro.',
    ],
    profissional: 'Bibliotecas profissionais dependem de generics para APIs seguras.',
  },
  extra: {
    contexto:
      'Sem generics, uma lista guardaria qualquer objeto e você descobriria o erro só durante a execução. Generics trazem **segurança de tipos em tempo de compilação** e eliminam casts. Estão em toda coleção e API moderna.',
    fundamentos:
      '**A ideia:** parametrizar um tipo: `List<String>` é uma lista **só de textos**.\n- `List<int>` **não** é permitido: use a classe wrapper `List<Integer>` (autoboxing converte).\n\n**Classe genérica própria**\n`class Caixa<T> { private T conteudo; void guardar(T c) {...} T pegar() {...} }`\n`Caixa<String> c = new Caixa<>();` (o `<>` é o operador diamante: o compilador deduz o tipo).\n\n**Método genérico:** `static <T> void imprimir(List<T> lista) {...}`.\n\n**Limites (bounded types)**\n- `<T extends Comparable<T>>`: T precisa ser comparável (para ordenar ou achar o maior).\n\n**Curingas (wildcards)**\n- `List<?>`: lista de algo desconhecido (leitura).\n- `List<? extends Number>`: lista de Number ou subtipo (**produz**, só lê).\n- `List<? super Integer>`: aceita Integer ou superclasse (**consome**, só escreve). Regra **PECS**: *Producer Extends, Consumer Super*.\n\n**Apagamento de tipos (type erasure):** em tempo de execução os tipos genéricos "somem"; por isso não se faz `new T()` nem `instanceof List<String>`.\n\n**Benefícios:** menos casts, erros antecipados, código reutilizável.',
    casos:
      '**Caso 1 — erro pego na compilação.**\n`List<String> nomes`; `nomes.add(10)` **não compila**. Sem generics, quebraria só depois.\n\n**Caso 2 — maior elemento.**\n`static <T extends Comparable<T>> T maior(List<T> l)` funciona para números e textos.\n\n**Caso 3 — wildcard.**\nUm método `somar(List<? extends Number> l)` aceita `List<Integer>` e `List<Double>`.',
  },
});
