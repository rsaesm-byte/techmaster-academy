import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz15 = montar({
  id: 'csharp.m03.a05',
  titulo: 'C#: delegates, eventos e lambdas',
  objetivo:
    'Tratar funções como valores com Func, Action e lambdas e comunicar objetos por eventos.',
  pre: ['csharp.m03.a04'],
  min: 30,
  diag: mc(
    'O que é uma expressão lambda?',
    'Uma função anônima escrita de forma curta com =>',
    [
      ['Uma classe que herda de várias classes base ao mesmo tempo', 'Não é herança.'],
      ['Uma variável global compartilhada por todo o programa', 'Não é variável global.'],
    ],
    'x => x * 2 é uma lambda.',
    0,
  ),
  simples: {
    titulo: 'Funções como valores',
    texto:
      '```\nFunc<int, int> dobro = x => x * 2;\nAction<string> exibir = s => Console.WriteLine(s);\nPredicate<int> par = n => n % 2 == 0;\n\nexibir(dobro(5).ToString());\n```\n\n- **Func<T,R>** devolve valor; **Action<T>** não devolve; **Predicate<T>** devolve bool.\n- **delegate** é o tipo que representa a assinatura de um método.\n- **Lambdas** alimentam o LINQ: `lista.Where(n => n > 3)`.\n- **Closure:** a lambda captura variáveis do escopo.\n\n**Eventos** (padrão observador):\n```\nclass Botao\n{\n    public event EventHandler? Clicado;\n    public void Clicar() => Clicado?.Invoke(this, EventArgs.Empty);\n}\n\nvar b = new Botao();\nb.Clicado += (s, e) => Console.WriteLine("Clicou!");\nb.Clicar();\n```\n\n- `+=` assina; `-=` cancela a assinatura.\n- `?.Invoke` evita erro se ninguém assinou.',
    essencial:
      'Delegates e lambdas passam comportamento como argumento; eventos avisam quem tiver interesse.',
    guiado:
      'Ao usar:\n1. Escolha Func, Action ou Predicate.\n2. Escreva a lambda.\n3. Cuidado com o que ela captura.\n4. Cancele assinaturas de eventos.',
    tecnico:
      'Eventos sem cancelamento de assinatura causam **vazamentos de memória**, pois o publicador mantém referência ao assinante. Delegates são **multicast** (várias funções). **Expression trees** (`Expression<Func<T,bool>>`) permitem traduzir lambdas em SQL no Entity Framework. Lambdas **estáticas** (`static x => x`) evitam capturas acidentais. O **System.Reactive** estende o padrão para fluxos.',
  },
  analogia: {
    titulo: 'Campainha e vizinhos',
    texto:
      'O botão da campainha (evento) toca, e quem se inscreveu (assinantes) reage: um abre a porta, outro late. O botão não sabe quem são.',
    limites: 'A campainha toca em um lugar; o evento chama métodos de qualquer objeto inscrito.',
  },
  demo: {
    titulo: 'Funções como argumento',
    instrucoes: 'Equivale a passar uma lambda para filtrar.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: Func<int, bool> par = n => n % 2 == 0;\nconst filtrar = (lista, regra) => lista.filter(regra);\nconsole.log(filtrar([1, 2, 3, 4], (n) => n % 2 === 0));',
    },
  },
  tecnica: {
    titulo: 'Tipos de delegate',
    texto:
      '- Func<T, R>: devolve valor.\n- Action<T>: sem retorno.\n- Predicate<T>: devolve bool.\n- EventHandler: eventos.',
  },
  diagrama: {
    titulo: 'Evento e assinante',
    nos: [
      { forma: 'inicio', texto: 'Assinar com +=' },
      { forma: 'passo', texto: 'O publicador dispara o evento' },
      { forma: 'passo', texto: 'Cada assinante é chamado' },
      { forma: 'fim', texto: 'Cancelar com -=' },
    ],
    descricao: 'Publicador e assinantes são desacoplados.',
  },
  exemplo: {
    titulo: 'Evento simples',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'class Botao\n{\n    public event EventHandler? Clicado;\n    public void Clicar() => Clicado?.Invoke(this, EventArgs.Empty);\n}',
    },
    comentarios: [
      { linha: 3, texto: 'O evento é declarado.' },
      { linha: 4, texto: 'Invoke avisa os assinantes, se existirem.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Func<int, int> dobro = x => x * 2;\nConsole.WriteLine(dobro(5));',
      ['10'],
      'A lambda dobra o valor.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual é a função de Action<T>?',
      'Representar um método que recebe T e não devolve valor',
      [
        ['Representar um método que sempre devolve true ou false', 'Isso é Predicate.'],
        ['Representar um método que devolve um valor do tipo T', 'Isso é Func.'],
      ],
      'Action não tem retorno.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o ?.Invoke evita?',
      'Clicado?.Invoke(this, EventArgs.Empty);',
      ['erro quando ninguém assinou', 'nulo', 'null'],
      'Sem assinantes o evento é nulo.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que cancelar assinaturas de eventos (-=)?',
      'Para evitar vazamentos de memória e chamadas indevidas',
      [
        ['Porque o compilador exige um -= para cada +=', 'O compilador não exige.'],
        ['Porque eventos só funcionam uma única vez por objeto', 'Funcionam várias vezes.'],
      ],
      'O publicador guarda referência ao assinante.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva contarEventos(eventos, tipo): devolva quantos eventos da lista têm o campo tipo igual ao tipo informado.',
    'function contarEventos(eventos, tipo) {\n  // seu código aqui\n}',
    'function contarEventos(eventos, tipo) {\n  return eventos.filter((e) => e.tipo === tipo).length;\n}',
    'contarEventos',
    [
      {
        argumentos: [[{ tipo: 'clique' }, { tipo: 'tecla' }, { tipo: 'clique' }], 'clique'],
        esperado: 2,
      },
      { argumentos: [[], 'clique'], esperado: 0 },
      { argumentos: [[{ tipo: 'tecla' }], 'clique'], esperado: 0 },
    ],
    ['Use filter com uma lambda.', 'Devolva o tamanho.'],
    'É o Count com predicado do LINQ.',
  ),
  rec: [
    associar(
      'Associe o tipo ao uso.',
      [
        ['Func', 'Devolve valor'],
        ['Action', 'Sem retorno'],
        ['Predicate', 'Devolve bool'],
        ['event', 'Avisa assinantes'],
      ],
      'Delegates e eventos.',
    ),
    completar(
      'Complete a assinatura do evento.',
      'botao.Clicado ___ (s, e) => Console.WriteLine("ok");',
      [{ aceitas: ['+='], feedback: '+= assina o evento.' }],
      'Dois símbolos.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é um evento e como o padrão observador se relaciona.',
    modelo:
      'Evento é um aviso que um objeto publica quando algo acontece. Quem tem interesse se inscreve com +=, e o publicador chama todos os assinantes sem conhecê-los, o que caracteriza o padrão observador.',
    rubrica: ['Definiu evento', 'Citou assinatura', 'Citou o desacoplamento'],
  },
  resumo: [
    'Func, Action e Predicate.',
    'Lambdas usam =>.',
    'Eventos assinam com +=.',
    'Cancele assinaturas.',
  ],
  cards: [
    ['Sem retorno?', 'Action.'],
    ['Devolve bool?', 'Predicate.'],
    ['Assinar?', '+=.'],
    ['Função anônima?', 'Lambda.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: callbacks e eventos.',
      'Python: funções de primeira classe.',
      'Arquitetura: padrão observador.',
    ],
    profissional: 'Eventos e lambdas sustentam interfaces gráficas e processamento de dados.',
  },
  extra: {
    contexto:
      'Delegates, eventos e lambdas permitem passar **comportamento** como dado: reagir a cliques, notificar quando algo acontece, configurar filtros. Estão por trás de LINQ, de eventos de interface e de muitas APIs.',
    fundamentos:
      '**Delegate:** tipo que representa uma **referência a método**.\n- `delegate int Operacao(int a, int b);` e `Operacao op = Somar; op(2, 3);`.\n- Prontos: **`Action<...>`** (sem retorno), **`Func<..., R>`** (com retorno), **`Predicate<T>`** (bool).\n\n**Lambda:** função anônima: `(a, b) => a + b`; com bloco `{ ... }`.\n- `Func<int,int,int> soma = (a, b) => a + b;`\n- Captura variáveis do contexto (**closure**); cuidado com variáveis alteradas depois.\n\n**Eventos:** **publicador/assinante**.\n- Publicador: `public event EventHandler<PedidoEventArgs>? PedidoCriado;` e dispara com `PedidoCriado?.Invoke(this, args);`.\n- Assinante: `servico.PedidoCriado += Handler;` e `-=` para cancelar (**evita vazamento de memória**).\n- Convenção `(object? sender, EventArgs e)`.\n- Só a classe dona dispara o evento (diferente de um delegate público).\n\n**Usos comuns:** callbacks, estratégias configuráveis (`Func<T, bool>` de filtro), notificações, LINQ (`Where(x => ...)`).\n\n**Boas práticas**\n- Prefira `Func`/`Action` a declarar delegates novos.\n- Cancele inscrições quando o objeto não for mais usado.\n- Cuidado com exceções dentro de manipuladores.\n- Em aplicações modernas, considere também `IObservable<T>` ou mensageria.',
    casos:
      '**Caso 1 — filtro configurável.**\n`Filtrar(lista, x => x.Idade > 30)` recebe a regra como `Func<Pessoa,bool>`.\n\n**Caso 2 — evento de pedido.**\n`PedidoCriado` notifica serviços de e-mail e estoque sem que o criador conheça cada um.\n\n**Caso 3 — vazamento.**\nAssinar um evento de um objeto de vida longa e nunca cancelar mantém o assinante na memória.',
  },
});
