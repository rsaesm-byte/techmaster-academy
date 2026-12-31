import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m03.a05',
  resumo:
    'C#: delegates, Func, Action e Predicate, expressões lambda, closures, eventos com EventHandler, publicadores e assinantes, métodos anônimos, funções como dados e padrão observador.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Funções como valores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em C#, é possível tratar **funções como dados**: guardá-las em variáveis, passá-las como argumentos e devolvê-las. O mecanismo é o **delegate**, um tipo que representa "uma função com esta assinatura". As **expressões lambda** são a forma curta de escrever essas funções, e os **eventos** são a forma segura de um objeto **avisar** outros quando algo acontece.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O delegate é um **cartão de receita** que você entrega a outra pessoa: ela não precisa saber qual é a receita, só que, ao executar o cartão, algo é feito. O evento é uma **lista de assinantes de uma newsletter**: quando sai uma edição, todos recebem.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'Func<int, int, int> somar = (a, b) => a + b;           // recebe 2 int, devolve int\nAction<string> saudar = nome => Console.WriteLine($"Olá, {nome}!");   // sem retorno\nPredicate<int> ehPar = n => n % 2 == 0;                // devolve bool\n\nConsole.WriteLine(somar(2, 3));       // 5\nsaudar("Ana");\nConsole.WriteLine(ehPar(4));          // True',
              legenda:
                '`Func`, `Action` e `Predicate` cobrem quase todos os casos; raramente é preciso declarar um delegate próprio.',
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
          titulo: 'Delegates prontos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Assinatura', 'Uso'],
              linhas: [
                [
                  '`Action`, `Action<T>`...',
                  'recebe 0 a 16 parâmetros, **não devolve**',
                  'executar algo (`ForEach`, callbacks)',
                ],
                [
                  '`Func<T, TResult>`...',
                  'recebe 0 a 16 parâmetros, **devolve** valor',
                  'transformar, calcular (`Select`)',
                ],
                ['`Predicate<T>`', 'recebe `T`, devolve `bool`', 'testes (`List.FindAll`)'],
                ['`Comparison<T>`', 'compara dois `T`', 'ordenação (`List.Sort`)'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static int Aplicar(int valor, Func<int, int> operacao) => operacao(valor);\n\nAplicar(5, x => x * 2);               // 10\nAplicar(5, x => x + 100);             // 105\n\nstatic Func<int, int> CriarMultiplicador(int fator) => x => x * fator;   // função que devolve função\nvar triplo = CriarMultiplicador(3);\nConsole.WriteLine(triplo(7));         // 21',
              legenda:
                'Passar comportamento como argumento torna o código **reutilizável**: o algoritmo é o mesmo, o detalhe muda.',
            },
          ],
        },
        {
          titulo: 'Lambdas e closures',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma lambda pode **capturar variáveis** do método onde foi criada (**closure**). A lambda "lembra" dessas variáveis mesmo depois que o método terminou. É poderoso, mas exige atenção: a lambda captura a **variável**, e não o valor naquele instante.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                "int limite = 10;\nFunc<int, bool> acima = n => n > limite;       // captura 'limite'\nConsole.WriteLine(acima(15));                   // True\nlimite = 20;\nConsole.WriteLine(acima(15));                   // False: viu a mudança!\n\n// lambdas estáticas não capturam nada (mais seguras e eficientes)\nFunc<int, int> dobro = static n => n * 2;",
              legenda:
                'Uma lambda pode ter várias linhas (`n => { ...; return x; }`), parâmetros tipados e, desde o C# 10, valores padrão.',
            },
          ],
        },
        {
          titulo: 'Eventos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Sensor\n{\n    public event EventHandler<TemperaturaEventArgs>? TemperaturaAlta;     // o evento\n\n    public void Medir(double graus)\n    {\n        if (graus > 40)\n            TemperaturaAlta?.Invoke(this, new TemperaturaEventArgs(graus));   // avisa os assinantes\n    }\n}\n\npublic class TemperaturaEventArgs(double graus) : EventArgs\n{\n    public double Graus { get; } = graus;\n}\n\nvar sensor = new Sensor();\nsensor.TemperaturaAlta += (origem, e) => Console.WriteLine($"ALERTA: {e.Graus} °C");   // assina\nsensor.TemperaturaAlta += (_, e) => Registrar(e.Graus);                                  // outro assinante\nsensor.Medir(45);\n// sensor.TemperaturaAlta -= ...;     // cancelar a assinatura',
              legenda:
                'Só a classe dona do evento consegue **disparar**; quem usa só pode assinar (`+=`) e cancelar (`-=`).',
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
          titulo: 'Estratégia por delegate',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class CalculadoraFrete(Func<decimal, decimal> regra)\n{\n    public decimal Calcular(decimal peso) => regra(peso);\n}\n\nvar economico = new CalculadoraFrete(p => 10m + p * 2m);\nvar expresso  = new CalculadoraFrete(p => 25m + p * 4m);\nConsole.WriteLine(economico.Calcular(3m));      // 16\nConsole.WriteLine(expresso.Calcular(3m));       // 37',
              legenda:
                'Uma lambda substitui uma interface com um único método: **menos código** para o mesmo efeito.',
            },
          ],
        },
        {
          titulo: 'Observador em um sistema de chamados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ServicoChamados\n{\n    public event Action<Chamado>? ChamadoFechado;\n\n    public void Fechar(Chamado c)\n    {\n        c.Fechar();\n        ChamadoFechado?.Invoke(c);                  // quem se interessa reage\n    }\n}\n\nvar servico = new ServicoChamados();\nservico.ChamadoFechado += c => Console.WriteLine($"E-mail: chamado {c.Id} fechado");\nservico.ChamadoFechado += c => Metricas.Registrar(c);\nservico.Fechar(new Chamado(42, "Rede"));',
              legenda:
                'O serviço não conhece e-mail nem métricas: eles **assinam** o evento (baixo acoplamento).',
            },
          ],
        },
        {
          titulo: 'Delegates e LINQ',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var nomes = new List<string> { "ana", "bia", "caio" };\nnomes.ForEach(n => Console.WriteLine(n.ToUpper()));\nvar longos = nomes.FindAll(n => n.Length > 3);\nnomes.Sort((a, b) => b.Length.CompareTo(a.Length));\nvar maiusculos = nomes.Select(n => n.ToUpper());',
              legenda:
                'Os operadores do LINQ são, essencialmente, métodos que **recebem lambdas**.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Lambdas e delegates estão em todo o C# moderno: LINQ, configuração de serviços do ASP.NET Core (`builder.Services.AddX(o => o.Opcao = ...)`), *middlewares*, testes e callbacks. Eventos são o padrão em interfaces gráficas (cliques, mudanças) e em integrações internas. Um bom entendimento de closures evita bugs sutis, e a prática de passar **comportamento** em vez de criar subclasses mantém o código enxuto e testável.',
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
                '**Vazamento por evento:** assinantes que não cancelam (`-=`) mantêm o objeto vivo enquanto o publicador existir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Disparar evento sem verificar `null`:** `TemperaturaAlta?.Invoke(...)` evita `NullReferenceException` quando não há assinantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Exceção em um assinante** interrompe os seguintes: considere tratar dentro de cada manipulador.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Closure sobre variável alterada:** a lambda vê o valor **atual**, não o do momento da criação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Lambdas longas e complexas:** extraia para um método com nome.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Eventos assíncronos com `async void`:** exceções não capturáveis; avalie alternativas (canais, filas).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Modificar coleção capturada** enquanto a lambda a usa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ordem de execução dos assinantes** não deve ser relevante para a correção; se for, o desenho está frágil.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de relatórios assinava um evento de "dados atualizados" cada vez que era aberta, mas nunca cancelava a assinatura. Após um dia de uso, havia centenas de assinantes antigos, cada um mantendo uma tela inteira na memória e redesenhando em segundo plano. A correção foi cancelar a assinatura no fechamento da tela. Esse é o clássico **vazamento de memória por evento**, e vale lembrar: toda assinatura (`+=`) merece um cancelamento (`-=`).',
            },
          ],
        },
        {
          titulo: 'Por dentro: delegates multicast e closures',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo delegate é **multicast**: guarda uma **lista** de métodos a chamar em sequência, e o operador `+=` acrescenta, enquanto `-=` remove. É por isso que um evento pode ter vários assinantes. Em uma **closure**, o compilador cria uma classe oculta com os campos capturados, e a lambda vira um método dessa classe; a variável capturada passa a viver no heap, por tanto tempo quanto a lambda existir. Esse detalhe explica tanto o poder das closures quanto os vazamentos sutis e as alocações extras em código sensível a desempenho.',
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
                ['Delegate', 'tipo que representa uma função'],
                ['`Func` / `Action` / `Predicate`', 'os modelos prontos'],
                ['Lambda', '`x => expressão`'],
                ['Closure', 'captura variáveis do contexto'],
                ['Evento', 'publicador avisa assinantes'],
                ['`-=`', 'cancele as assinaturas'],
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
                ['Qual a diferença entre `Func` e `Action`?', '`Func` devolve valor; `Action` não'],
                [
                  'O que é uma closure?',
                  'uma lambda que captura variáveis do método em que foi criada',
                ],
                ['Como assinar e cancelar um evento?', 'com `+=` e `-=`'],
                [
                  'Por que usar `?.Invoke` ao disparar um evento?',
                  'evitar exceção quando não há assinantes',
                ],
                ['Qual o risco de não cancelar assinaturas?', 'vazamento de memória'],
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
                'Próxima aula: **C# profissional: NuGet, projetos e testes com xUnit**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
