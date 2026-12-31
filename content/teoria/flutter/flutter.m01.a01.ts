import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'flutter.m01.a01',
  resumo:
    'Dart: a linguagem do Flutter, tipos, var, final e const, null safety, funções, classes, construtores nomeados, coleções, async e await, Future e Stream, extensões, records e padrões, e o ambiente de execução.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que Dart',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Flutter** é o framework do Google para criar aplicativos de **celular, web e desktop** com **um único código**, e sua linguagem é o **Dart**. Dart é **tipada**, orientada a objetos e parecida com Java, C# e TypeScript, então quem vem dessas linguagens se adapta rápido. Duas características importam muito: a **null safety** (o compilador impede erros de valor nulo) e a **compilação dupla**: *JIT* durante o desenvolvimento (o *hot reload* atualiza a tela em menos de um segundo) e *AOT* para o app final (código nativo rápido).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **escrever uma receita uma vez** e ter uma cozinha que a prepara em três restaurantes (Android, iOS, web). Dart é o idioma da receita; o Flutter, a cozinha.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "void main() {\n  var nome = 'Ana';                 // tipo inferido: String\n  final idade = 29;                 // atribuída uma vez (em tempo de execução)\n  const pi = 3.14159;               // constante de compilação\n  String? apelido;                  // pode ser nulo (por causa do ?)\n\n  print('Olá, $nome! Você tem $idade anos.');       // interpolação\n  print('Apelido: ${apelido ?? \"sem apelido\"}');    // ?? valor padrão\n}",
              legenda:
                '`print` mostra no console; `$variavel` e `${expressão}` interpolam em textos.',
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
          titulo: 'Tipos e null safety',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Declaração', 'Significado'],
              linhas: [
                ['`var x = 1;`', 'tipo inferido, valor pode mudar (mantendo o tipo)'],
                ['`final x = 1;`', 'só pode receber valor uma vez'],
                ['`const x = 1;`', 'constante já na compilação (valores imutáveis)'],
                ['`String nome`', '**nunca** nulo'],
                ['`String? nome`', 'pode ser nulo'],
                ['`late String x`', 'será inicializada antes do uso (promessa sua)'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "String? apelido = buscarApelido();\n\n// apelido.length;                       // ERRO de compilação: pode ser nulo\nprint(apelido?.length);                  // ?. só chama se não for nulo (senão, null)\nprint(apelido ?? 'sem apelido');         // ?? valor padrão\nif (apelido != null) {\n  print(apelido.length);                 // promoção: aqui o compilador sabe que não é nulo\n}\nfinal tamanho = apelido!.length;         // ! afirma que não é nulo (arriscado)",
              legenda: 'Evite o `!`: se o valor for nulo, o app **quebra** em execução.',
            },
          ],
        },
        {
          titulo: 'Funções e classes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "int somar(int a, int b) => a + b;                       // função de uma expressão\n\nString saudar(String nome, {String saudacao = 'Olá', bool formal = false}) {\n  return formal ? '$saudacao, Sr(a). $nome' : '$saudacao, $nome!';\n}\nsaudar('Ana', formal: true);                            // parâmetros nomeados\n\nclass Chamado {\n  final int id;\n  final String titulo;\n  bool aberto;\n\n  Chamado({required this.id, required this.titulo, this.aberto = true});   // construtor\n\n  Chamado.novo(String titulo) : this(id: 0, titulo: titulo);                 // construtor nomeado\n\n  void fechar() => aberto = false;\n  @override\n  String toString() => 'Chamado($id, $titulo)';\n}\n\nfinal c = Chamado(id: 1, titulo: 'Rede lenta');",
              legenda:
                'Parâmetros **nomeados** (`{ }`) com `required` deixam as chamadas legíveis, e o Flutter os usa o tempo todo.',
            },
          ],
        },
        {
          titulo: 'Coleções e programação funcional',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "final nomes = <String>['ana', 'bia', 'caio'];\nfinal idades = <String, int>{'ana': 29, 'bia': 25};\nfinal unicos = <int>{1, 2, 2, 3};                       // conjunto: {1, 2, 3}\n\nfinal maiusculos = nomes.map((n) => n.toUpperCase()).toList();\nfinal longos = nomes.where((n) => n.length > 3);\nfinal total = [1, 2, 3].fold(0, (soma, n) => soma + n);\n\nfinal todos = [...nomes, 'duda'];                        // spread\nfinal lista = [for (final n in nomes) if (n != 'bia') n];   // collection for/if",
              legenda: '`map`, `where` e `fold` são parentes do `map/filter/reduce` do JavaScript.',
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
          titulo: 'Assíncrono: Future e async/await',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "Future<String> buscarNome(int id) async {\n  await Future.delayed(const Duration(seconds: 1));      // simula uma espera\n  return 'Usuário $id';\n}\n\nFuture<void> main() async {\n  try {\n    final nome = await buscarNome(7);\n    print(nome);\n  } catch (e) {\n    print('Falhou: $e');\n  }\n\n  final resultados = await Future.wait([buscarNome(1), buscarNome(2)]);   // em paralelo\n}\n\n// Stream: vários valores ao longo do tempo\nStream<int> contador() async* {\n  for (var i = 1; i <= 3; i++) {\n    await Future.delayed(const Duration(seconds: 1));\n    yield i;\n  }\n}\nawait for (final n in contador()) print(n);",
              legenda: '`Future` = um valor futuro; `Stream` = uma sequência de valores futuros.',
            },
          ],
        },
        {
          titulo: 'Recursos modernos do Dart',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "// records: agrupar valores sem criar classe\n(String, int) par = ('Ana', 29);\nfinal (nome, idade) = par;\n\n// switch expression com padrões\nString classificar(int prioridade) => switch (prioridade) {\n  >= 3 => 'crítica',\n  2 => 'alta',\n  _ => 'normal',\n};\n\n// classes seladas e padrões para modelar estados\nsealed class Resultado {}\nclass Sucesso extends Resultado { final String dado; Sucesso(this.dado); }\nclass Falha extends Resultado { final String erro; Falha(this.erro); }\n\nString mostrar(Resultado r) => switch (r) {\n  Sucesso(:final dado) => 'OK: $dado',\n  Falha(:final erro) => 'Erro: $erro',\n};",
              legenda:
                'Classes **seladas** com `switch` obrigam a tratar todos os casos, ótimo para estados de tela.',
            },
          ],
        },
        {
          titulo: 'Roteiro para começar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Instale o Flutter SDK',
                  texto:
                    'Siga a documentação oficial e rode `flutter doctor` até tudo ficar verde.',
                },
                {
                  titulo: 'Pratique Dart puro',
                  texto: 'Use o DartPad (no navegador) ou `dart run`.',
                },
                {
                  titulo: 'Crie um app de teste',
                  texto: '`flutter create primeiro_app` e `flutter run`.',
                },
                {
                  titulo: 'Experimente o hot reload',
                  texto: 'Mude um texto e veja a tela atualizar sem reiniciar.',
                },
                {
                  titulo: 'Leia os erros do analisador',
                  texto: '`dart analyze` e o editor apontam problemas de null safety.',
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
                'Quem sabe Java, C# ou TypeScript aprende Dart em poucos dias, e o Flutter se tornou uma opção forte para equipes que precisam de **um app em várias plataformas** com um só código e boa aparência. Para quem trabalha com APIs (como as de Node, C# ou Python), é um caminho natural para criar o aplicativo que consome esses serviços.',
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
              texto: '**Abusar do `!`:** troca um erro de compilação por uma falha em execução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`late` sem inicializar:** `LateInitializationError` ao ler antes da hora.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `await`:** você recebe um `Future`, não o valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir `final` e `const`:** `const` exige valor conhecido na compilação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `dynamic`** para "fugir" do compilador: perde a segurança de tipos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar avisos do analisador:** muitos apontam bugs reais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar objetos com `==` sem sobrescrever `==` e `hashCode`:** comparam identidade, não conteúdo (use `record` ou o pacote `equatable`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Código assíncrono sem `try/catch`:** uma exceção em um `Future` não tratado pode passar despercebida.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um app fechava sozinho ao abrir o perfil de alguns usuários. O código fazia `usuario.apelido!.toUpperCase()` e, para quem não tinha apelido, o valor era nulo. A correção foi trocar o `!` por `usuario.apelido?.toUpperCase() ?? "Sem apelido"`. A null safety existe para evitar exatamente isso, mas só ajuda quando **não é desligada** com `!`.',
            },
          ],
        },
        {
          titulo: 'Por dentro: JIT, AOT e isolates',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em desenvolvimento, o Dart roda em uma **máquina virtual** com compilação *just-in-time*, o que viabiliza o **hot reload** (injeta o código novo mantendo o estado). Para o app publicado, o compilador **AOT** gera código nativo ARM/x64, mais rápido e sem VM de desenvolvimento; para a web, o Dart é compilado para JavaScript ou WebAssembly. Diferente de linguagens com threads de memória compartilhada, o Dart usa **isolates**: cada isolate tem sua memória e eles conversam por mensagens, evitando condições de corrida. A interface roda em um isolate principal, e cálculos pesados devem ir para outro (`Isolate.run`) para não travar a tela.',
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
                ['Dart', 'tipada, orientada a objetos, parecida com Java/C#'],
                ['Null safety', '`String` x `String?`, `?.`, `??`, evitar `!`'],
                ['`final` x `const`', 'uma atribuição / constante de compilação'],
                ['Parâmetros nomeados', '`{required ...}`'],
                ['`Future` / `Stream`', 'valor futuro / sequência de valores'],
                ['Hot reload', 'JIT em desenvolvimento, AOT em produção'],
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
                ['O que a null safety garante?', 'que variáveis não anuláveis nunca são nulas'],
                [
                  'Qual a diferença entre `final` e `const`?',
                  '`final` recebe valor uma vez; `const` é constante já na compilação',
                ],
                ['O que faz o operador `??`?', 'usa um valor padrão quando o da esquerda é nulo'],
                ['O que é um `Future`?', 'um valor que estará disponível mais tarde'],
                [
                  'Por que o hot reload é possível?',
                  'porque em desenvolvimento o Dart roda com compilação JIT',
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
                'Próxima aula: **Widgets: tudo é uma árvore de componentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
