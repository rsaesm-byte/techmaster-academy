import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m03.a01',
  resumo:
    'Java: exceções checked e unchecked, hierarquia Throwable, try, catch, finally, throw e throws, try-with-resources, exceções personalizadas, encadeamento de causas, logs e boas práticas de tratamento de erros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando algo dá errado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Programas reais enfrentam situações inesperadas: arquivo inexistente, rede fora, entrada inválida, divisão por zero. Em Java, esses problemas são representados por **exceções**: objetos que **interrompem o fluxo normal** e sobem pela pilha de chamadas até alguém **tratar** o erro. Tratar bem as exceções separa o caminho feliz do caminho de erro e permite reagir de forma controlada, em vez de o programa simplesmente quebrar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **alarme de incêndio de um prédio**: quando algo grave acontece, o fluxo normal para, o alarme soa e o time de resposta (o `catch`) assume. Se ninguém atende, a evacuação (o encerramento do programa) acontece.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'try {\n    int resultado = 10 / divisor;               // pode lançar ArithmeticException\n    System.out.println(resultado);\n} catch (ArithmeticException e) {\n    System.out.println("Não é possível dividir por zero");\n} finally {\n    System.out.println("Sempre executa");       // limpeza\n}',
              legenda:
                '`try` envolve o código de risco; `catch` trata; `finally` executa sempre, com ou sem erro.',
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
          titulo: 'A hierarquia de exceções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Throwable\n ├── Error                    (problemas graves da JVM: OutOfMemoryError, StackOverflowError) - não trate\n └── Exception\n      ├── IOException, SQLException ...        CHECKED   (o compilador obriga a tratar ou declarar)\n      └── RuntimeException                      UNCHECKED (erros de programação)\n           ├── NullPointerException\n           ├── IllegalArgumentException\n           ├── IllegalStateException\n           └── ArrayIndexOutOfBoundsException',
              legenda:
                'As exceções verificadas (*checked*) forçam você a pensar no erro; as não verificadas indicam **bugs** a corrigir.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Obrigatório tratar?', 'Quando usar', 'Exemplo'],
              linhas: [
                [
                  'checked',
                  'sim (`try/catch` ou `throws`)',
                  'falhas **recuperáveis** externas',
                  'arquivo não existe, rede caiu',
                ],
                [
                  'unchecked',
                  'não',
                  'erros de **programação** ou uso inválido',
                  'argumento nulo, índice inválido',
                ],
                ['`Error`', 'não', 'nunca trate', 'memória esgotada'],
              ],
            },
          ],
        },
        {
          titulo: 'throw, throws e múltiplos catch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static void sacar(double saldo, double valor) {\n    if (valor > saldo) {\n        throw new IllegalArgumentException("Saldo insuficiente");   // lança\n    }\n}\n\nstatic String lerPrimeiraLinha(String caminho) throws java.io.IOException {   // declara\n    return java.nio.file.Files.readAllLines(java.nio.file.Path.of(caminho)).get(0);\n}\n\ntry {\n    lerPrimeiraLinha("dados.txt");\n} catch (java.nio.file.NoSuchFileException e) {          // mais específica primeiro\n    System.out.println("Arquivo não encontrado");\n} catch (java.io.IOException | RuntimeException e) {     // multi-catch\n    System.out.println("Falha: " + e.getMessage());\n}',
              legenda: 'Coloque o `catch` mais **específico** antes do mais genérico.',
            },
          ],
        },
        {
          titulo: 'try-with-resources',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Recursos como arquivos, conexões e fluxos precisam ser **fechados**. Com `try-with-resources`, qualquer objeto que implemente `AutoCloseable` é fechado **automaticamente**, mesmo se houver exceção, na ordem inversa da abertura.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'try (var leitor = new java.io.BufferedReader(new java.io.FileReader("dados.txt"))) {\n    String linha;\n    while ((linha = leitor.readLine()) != null) {\n        System.out.println(linha);\n    }\n} catch (java.io.IOException e) {\n    System.out.println("Erro ao ler: " + e.getMessage());\n}   // leitor.close() já foi chamado',
              legenda: 'Substitui o antigo padrão de `finally` com `close()` e seus erros sutis.',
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
          titulo: 'Exceção própria e encadeamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class SaldoInsuficienteException extends Exception {\n    private final double faltante;\n    public SaldoInsuficienteException(double faltante) {\n        super("Faltam R$ " + faltante);\n        this.faltante = faltante;\n    }\n    public double getFaltante() { return faltante; }\n}\n\npublic void sacar(double valor) throws SaldoInsuficienteException {\n    if (valor > saldo) throw new SaldoInsuficienteException(valor - saldo);\n    saldo -= valor;\n}\n\n// encadeando a causa original ao traduzir o erro\ntry {\n    repositorio.salvar(chamado);\n} catch (java.sql.SQLException e) {\n    throw new IllegalStateException("Não foi possível salvar o chamado " + chamado.id(), e);\n}',
              legenda:
                'Passar a exceção original (`e`) como **causa** preserva a stack trace completa para o diagnóstico.',
            },
          ],
        },
        {
          titulo: 'Lendo uma stack trace',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Exception in thread "main" java.lang.IllegalStateException: Não foi possível salvar o chamado 42\n    at br.com.app.servico.ServicoChamados.salvar(ServicoChamados.java:38)\n    at br.com.app.Principal.main(Principal.java:12)\nCaused by: java.sql.SQLException: Connection refused\n    at br.com.app.repo.Repositorio.conectar(Repositorio.java:21)',
              legenda:
                'Leia de **cima para baixo** para ver onde estourou e a seção **Caused by** para achar a causa raiz.',
            },
          ],
        },
        {
          titulo: 'Roteiro de tratamento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Valide cedo',
                  texto: 'Entradas inválidas viram `IllegalArgumentException` logo no início.',
                },
                {
                  titulo: 'Trate onde dá para agir',
                  texto:
                    'Capture a exceção no ponto onde existe uma resposta útil (tentar de novo, avisar o usuário).',
                },
                {
                  titulo: 'Traduza nas fronteiras',
                  texto: 'Converta exceções técnicas em exceções de negócio, mantendo a causa.',
                },
                {
                  titulo: 'Registre com contexto',
                  texto: 'Log com a mensagem, os dados relevantes e a stack trace.',
                },
                { titulo: 'Libere recursos', texto: '`try-with-resources` sempre que possível.' },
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
                'Em produção, ninguém está olhando a tela quando algo falha: o que existe é o **log**. Tratar exceções com mensagens claras, contexto (qual chamado, qual usuário) e a causa preservada é o que permite diagnosticar em minutos um problema que, sem isso, levaria dias. Em APIs, exceções de negócio são convertidas em respostas HTTP adequadas (400, 404, 409), e erros inesperados (500) disparam alertas.',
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
                '**`catch (Exception e) { }` vazio:** engole o erro e esconde o problema. Pior bug é o que ninguém vê.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Capturar `Exception` ou `Throwable` em todo lugar:** trata coisas que não deveria (incluindo bugs).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar exceção para controle de fluxo normal** (ex.: parar um laço): é lento e confuso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder a causa original:** `throw new X(e.getMessage())` descarta a stack trace. Passe `e` como causa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Logar e relançar** a mesma exceção em cada camada: o log fica com a mesma falha repetida dezenas de vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`return` dentro de `finally`:** engole exceções e confunde o fluxo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mensagens inúteis** ("Erro", "Falha"): inclua o que se tentava fazer e com quais dados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nunca registre senhas, tokens ou dados pessoais** em mensagens de exceção e logs.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema falhava às segundas sem deixar rastro: o `catch` vazio engolia um `IOException` ao ler um arquivo de integração que o outro sistema às vezes entregava atrasado. O programa seguia com dados antigos e ninguém percebia. Ao trocar o `catch` vazio por um log com o nome do arquivo e uma nova tentativa depois de 5 minutos, a causa apareceu em um dia, e o atraso do fornecedor passou a ser tratado, e não escondido.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o custo e o funcionamento das exceções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando uma exceção é lançada, a JVM **preenche a stack trace** (o que custa tempo) e **desenrola a pilha**, procurando o `catch` compatível em cada método, de dentro para fora. Esse custo é pequeno para erros raros e alto se usado em laços como controle de fluxo. Dentro do `try-with-resources`, se o corpo lança uma exceção e o `close()` também, a segunda é guardada como **suprimida** (`getSuppressed()`), preservando a causa principal. Também vale saber que, em lambdas e Streams, exceções verificadas não podem ser lançadas livremente, o que leva a encapsulá-las em exceções não verificadas.',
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
                ['`try/catch/finally`', 'trata e limpa'],
                ['Checked', 'obriga a tratar'],
                ['Unchecked', 'bugs de programação'],
                ['try-with-resources', 'fecha recursos sozinho'],
                ['Causa', 'sempre preserve a exceção original'],
                ['Nunca', '`catch` vazio'],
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
                  'Qual a diferença entre checked e unchecked?',
                  'as checked precisam ser tratadas ou declaradas; as unchecked não',
                ],
                ['Para que serve o `finally`?', 'executar limpeza com ou sem erro'],
                ['O que é try-with-resources?', 'fechar recursos automaticamente ao sair do bloco'],
                [
                  'Por que passar a causa ao criar uma nova exceção?',
                  'para manter a stack trace original',
                ],
                ['Por que evitar `catch` vazio?', 'esconde erros e dificulta o diagnóstico'],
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
                'Próxima aula: **Coleções (List, Set e Map)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
