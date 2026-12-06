import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz05 = montar({
  id: 'csharp.m01.a05',
  titulo: 'C#: métodos, parâmetros e retorno',
  objetivo: 'Criar métodos reutilizáveis com parâmetros, retorno, valores padrão e parâmetros out.',
  pre: ['csharp.m01.a04'],
  min: 30,
  diag: mc(
    'Qual palavra indica que um método não devolve valor?',
    'void',
    [
      ['null, que representa a ausência de um objeto', 'null é um valor, não um tipo de retorno.'],
      ['static, que indica um membro da classe inteira', 'static não é tipo de retorno.'],
    ],
    'void significa sem retorno.',
    0,
  ),
  simples: {
    titulo: 'Reaproveitar código',
    texto:
      '```\nstatic double Media(double a, double b)\n{\n    return (a + b) / 2;\n}\n\nConsole.WriteLine(Media(7, 8));\n```\n\n- **Assinatura:** tipo de retorno, nome e parâmetros.\n- **Expression-bodied:** `static int Dobro(int x) => x * 2;`\n- **Valor padrão:** `static string Saudar(string nome = "visitante")`.\n- **Argumentos nomeados:** `Saudar(nome: "Ana")`.\n- **out:** devolve mais de um valor: `int.TryParse(texto, out int n)`.\n- **Sobrecarga:** o mesmo nome com parâmetros diferentes.\n- **Funções locais** e **tuplas** (`(int soma, int dobro) F()`).\n\nUm bom método faz **uma coisa**, tem nome de verbo (`CalcularTotal`) e poucos parâmetros.',
    essencial: 'Métodos recebem parâmetros, fazem uma tarefa e devolvem um resultado.',
    guiado:
      'Ao criar um método:\n1. Dê um nome de verbo.\n2. Defina entradas e saída.\n3. Faça uma tarefa só.\n4. Teste com casos limite.',
    tecnico:
      'Tipos de valor são passados por **cópia**, e tipos de referência passam a referência (por valor). `ref` e `in` mudam isso. **Métodos de extensão** adicionam comportamento a tipos existentes. Métodos **assíncronos** (`async Task`) serão vistos adiante. Funções **puras** (sem efeitos colaterais) são mais fáceis de testar.',
  },
  analogia: {
    titulo: 'Receita com ingredientes',
    texto:
      'O método é uma receita: você informa os ingredientes (parâmetros), ela segue os passos e entrega o prato (retorno).',
    limites:
      'A receita é lida por pessoas; o método é executado pelo computador sem interpretação.',
  },
  demo: {
    titulo: 'Média em função',
    instrucoes: 'Equivale ao método Media e ao valor padrão.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: static double Media(double a, double b) => (a + b) / 2;\nconst media = (a, b) => (a + b) / 2;\nfunction saudar(nome = "visitante") { return "Olá, " + nome; }\nconsole.log(media(7, 8), saudar(), saudar("Ana"));',
    },
  },
  tecnica: {
    titulo: 'Partes de um método',
    texto: '- Tipo de retorno.\n- Nome em PascalCase.\n- Parâmetros.\n- return.',
  },
  diagrama: {
    titulo: 'Chamando um método',
    nos: [
      { forma: 'inicio', texto: 'Chamar Media(7, 8)' },
      { forma: 'passo', texto: 'Copiar os argumentos' },
      { forma: 'passo', texto: 'Executar o corpo' },
      { forma: 'fim', texto: 'Devolver 7.5' },
    ],
    descricao: 'O fluxo volta ao ponto da chamada.',
  },
  exemplo: {
    titulo: 'Método com valor padrão',
    codigo: {
      linguagem: 'csharp',
      fonte: 'static string Saudar(string nome = "visitante")\n{\n    return $"Olá, {nome}!";\n}',
    },
    comentarios: [
      { linha: 1, texto: 'O parâmetro tem valor padrão.' },
      { linha: 3, texto: 'Interpolação monta a saudação.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'static int Dobro(int x) => x * 2;\nConsole.WriteLine(Dobro(4));',
      ['8'],
      '4 vezes 2 é 8.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Para que serve o parâmetro out?',
      'Devolver um valor adicional pelo parâmetro',
      [
        ['Impedir que o método altere qualquer variável', 'Não é essa a função.'],
        ['Receber sempre uma cópia do valor passado', 'O out devolve valor.'],
      ],
      'TryParse usa out.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'static string F(string n = "X") => n;\nConsole.WriteLine(F());',
      ['X'],
      'Sem argumento, vale o padrão.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que é sobrecarga de métodos?',
      'Vários métodos com o mesmo nome e parâmetros diferentes',
      [
        ['Um método que chama a si mesmo até uma condição', 'Isso é recursão.'],
        ['Um método que roda mais devagar por ter muitas linhas', 'Não é o conceito.'],
      ],
      'O compilador escolhe pela assinatura.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva calcularMedia(notas) que devolva a média dos números da lista, arredondada para 1 casa decimal; lista vazia devolve 0.',
    'function calcularMedia(notas) {\n  // seu código aqui\n}',
    'function calcularMedia(notas) {\n  if (notas.length === 0) return 0;\n  const soma = notas.reduce((s, n) => s + n, 0);\n  return Math.round((soma / notas.length) * 10) / 10;\n}',
    'calcularMedia',
    [
      { argumentos: [[7, 8, 5]], esperado: 6.7 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[10]], esperado: 10 },
      { argumentos: [[6, 7]], esperado: 6.5 },
    ],
    ['Trate a lista vazia primeiro.', 'Arredonde com Math.round.'],
    'Métodos pequenos e testáveis facilitam o trabalho em equipe.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['void', 'Sem valor de retorno'],
        ['out', 'Devolve valor pelo parâmetro'],
        ['Sobrecarga', 'Mesmo nome, assinaturas diferentes'],
        ['=>', 'Método de uma expressão'],
      ],
      'Métodos em C#.',
    ),
    completar(
      'Complete o retorno.',
      'static int Soma(int a, int b) { ___ a + b; }',
      [{ aceitas: ['return'], feedback: 'Devolve o resultado.' }],
      'Palavra de uma sílaba em inglês.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que dividir um programa em métodos é útil.',
    modelo:
      'Métodos reaproveitam código, deixam o programa mais legível, permitem testar partes isoladas e facilitam a manutenção, pois cada método faz uma tarefa clara.',
    rubrica: ['Citou reutilização', 'Citou legibilidade ou testes', 'Citou manutenção'],
  },
  resumo: [
    'Métodos têm retorno, nome e parâmetros.',
    'void não devolve valor.',
    'Valores padrão e argumentos nomeados.',
    'Uma tarefa por método.',
  ],
  cards: [
    ['Sem retorno?', 'void.'],
    ['Atalho de uma linha?', '=>.'],
    ['Mais de um retorno?', 'out ou tupla.'],
    ['Mesmo nome?', 'Sobrecarga.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: funções.',
      'Engenharia de Software: código limpo.',
      'Python: funções e parâmetros.',
    ],
    profissional: 'Código organizado em métodos é a base de projetos de qualquer tamanho.',
  },
  extra: {
    contexto:
      'Métodos organizam o programa em partes pequenas, nomeadas e reutilizáveis. Entender parâmetros (inclusive `ref`/`out`) e retorno evita bugs e deixa o código legível.',
    fundamentos:
      '**Declaração:** `static double Media(double a, double b) { return (a + b) / 2; }`\n- **Assinatura:** modificadores, tipo de retorno (`void` se nada), nome, parâmetros.\n- **Expression-bodied:** `static int Dobro(int n) => n * 2;`.\n- **Sobrecarga:** mesmo nome, parâmetros diferentes.\n\n**Parâmetros**\n- **Valor (padrão):** o método recebe uma **cópia**.\n- **`ref`:** passa por referência (o original pode mudar); **`out`:** o método **devolve** valor por parâmetro (usado em `TryParse`); **`in`:** referência somente leitura.\n- **Opcionais:** `void Enviar(string msg, bool urgente = false)`; **nomeados:** `Enviar("oi", urgente: true)`.\n- **`params`:** quantidade variável: `static int Soma(params int[] n)`.\n\n**Retornar vários valores:** **tuplas** `(int min, int max) MinMax(int[] a)` e desestruturar: `var (menor, maior) = MinMax(v);`.\n\n**Referência e valor:** objetos de classe são passados como **referência** (por valor da referência): alterar suas propriedades dentro do método afeta o original; reatribuir o parâmetro, não.\n\n**Funções locais** dentro de métodos e **recursão** (caso base + passo recursivo).\n\n**Boas práticas:** um método, uma responsabilidade; nomes com verbo (`CalcularFrete`); poucos parâmetros; sem efeitos colaterais desnecessários.',
    casos:
      '**Caso 1 — TryParse.**\n`bool ok = int.TryParse(texto, out int n);` devolve `ok` e preenche `n`.\n\n**Caso 2 — tupla.**\n`(double soma, double media) Resumo(List<double> v)` devolve dois resultados sem criar classe.\n\n**Caso 3 — nomeados.**\n`CriarUsuario(nome: "Ana", admin: true)` fica mais claro que `CriarUsuario("Ana", true)`.',
  },
});
