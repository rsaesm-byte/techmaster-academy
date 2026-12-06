import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz19 = montar({
  id: 'csharp.m04.a04',
  titulo: 'C# profissional: injeção de dependências e arquitetura',
  objetivo:
    'Usar o contêiner de injeção de dependências do .NET, entender os tempos de vida e organizar em camadas.',
  pre: ['csharp.m04.a03'],
  min: 30,
  diag: mc(
    'O que é injeção de dependências?',
    'Receber de fora as dependências, em vez de criá-las dentro da classe',
    [
      ['Gravar as dependências dentro do código em tempo de execução', 'Não é gravar código.'],
      ['Instalar pacotes do NuGet de forma automática', 'Isso é o NuGet.'],
    ],
    'A classe recebe o que precisa.',
    0,
  ),
  simples: {
    titulo: 'Montando as peças',
    texto:
      '```\ninterface IRelogio { DateTime Agora(); }\n\nclass RelogioReal : IRelogio\n{\n    public DateTime Agora() => DateTime.Now;\n}\n\nclass PedidoService\n{\n    private readonly IRelogio _relogio;\n    public PedidoService(IRelogio relogio) => _relogio = relogio;\n}\n\nbuilder.Services.AddScoped<IRelogio, RelogioReal>();\nbuilder.Services.AddScoped<PedidoService>();\n```\n\n**Tempos de vida:**\n- **Transient:** uma instância nova a cada pedido.\n- **Scoped:** uma por requisição HTTP.\n- **Singleton:** uma para toda a aplicação.\n\n**Camadas:** Api → Aplicação (serviços) → Domínio ← Infraestrutura (EF, e-mail).\n\n**Benefícios:** testes com dublês, baixo acoplamento e troca de implementações.\n\n**Configuração:** `IOptions<T>` lê o `appsettings.json`.',
    essencial:
      'O contêiner cria os objetos e injeta o que cada classe pede, o que reduz o acoplamento e facilita testes.',
    guiado:
      'Para aplicar:\n1. Defina interfaces.\n2. Receba-as no construtor.\n3. Registre no contêiner.\n4. Escolha o tempo de vida.',
    tecnico:
      'Dependência de vida **curta** dentro de **longa** (scoped em singleton) é erro clássico (captive dependency). Evite o **Service Locator** (`GetService` espalhado). **Inversão de dependência (SOLID)**: módulos de alto nível dependem de abstrações. Uma arquitetura **limpa** mantém o domínio sem referência a frameworks. O **DbContext** é registrado como scoped.',
  },
  analogia: {
    titulo: 'Tomadas e aparelhos',
    texto:
      'O contêiner é o eletricista: você diz que o aparelho precisa de uma tomada (interface), e ele liga a tomada certa; no teste, liga uma tomada de mentira.',
    limites: 'O eletricista age uma vez na obra; o contêiner age a cada criação de objeto.',
  },
  demo: {
    titulo: 'Escolhendo o tempo de vida',
    instrucoes: 'Equivale a decidir a regra de reuso.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: AddTransient / AddScoped / AddSingleton\nfunction vida(compartilhaEntreRequisicoes, compartilhaNaRequisicao) {\n  if (compartilhaEntreRequisicoes) return "Singleton";\n  return compartilhaNaRequisicao ? "Scoped" : "Transient";\n}\nconsole.log(vida(true, true), vida(false, true), vida(false, false));',
    },
  },
  tecnica: {
    titulo: 'Registros',
    texto: '- AddTransient<T>.\n- AddScoped<T>.\n- AddSingleton<T>.\n- IOptions<T>.',
  },
  diagrama: {
    titulo: 'Resolução de dependências',
    nos: [
      { forma: 'inicio', texto: 'Registrar interfaces no contêiner' },
      { forma: 'passo', texto: 'Pedido chega ao controlador' },
      { forma: 'passo', texto: 'O contêiner cria as dependências' },
      { forma: 'fim', texto: 'Injeta pelo construtor' },
    ],
    descricao: 'Quem usa não sabe como criar.',
  },
  exemplo: {
    titulo: 'Injeção no construtor',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'class PedidoService\n{\n    private readonly IRelogio _relogio;\n    public PedidoService(IRelogio relogio) => _relogio = relogio;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Depende da interface.' },
      { linha: 3, texto: 'O contêiner injeta a implementação.' },
    ],
  },
  guiado: [
    prever(
      'Qual tempo de vida cria uma instância por requisição HTTP?',
      'builder.Services.AddScoped<IRelogio, RelogioReal>();',
      ['scoped', 'Scoped', 'AddScoped'],
      'Scoped dura uma requisição.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que depender de interfaces facilita os testes?',
      'Porque a implementação real pode ser trocada por um dublê',
      [
        [
          'Porque interfaces tornam o código automaticamente mais rápido',
          'Não há relação com velocidade.',
        ],
        ['Porque elimina a necessidade de qualquer configuração', 'Ainda há registros.'],
      ],
      'Basta registrar outra implementação.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual tempo de vida cria uma instância nova a cada uso?',
      'AddTransient<T>()',
      ['transient', 'Transient', 'AddTransient'],
      'Transient não reaproveita.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que é a "captive dependency"?',
      'Uma dependência de vida curta presa dentro de uma de vida longa',
      [
        ['Uma dependência que impede o programa de iniciar', 'Não impede iniciar.'],
        ['Uma dependência que não possui interface associada', 'Não se relaciona a interfaces.'],
      ],
      'Ex.: scoped dentro de singleton.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva tempoDeVida(compartilhaTudo, compartilhaNaRequisicao): "Singleton" se compartilha tudo; senão "Scoped" se compartilha na requisição; senão "Transient".',
    'function tempoDeVida(compartilhaTudo, compartilhaNaRequisicao) {\n  // seu código aqui\n}',
    'function tempoDeVida(compartilhaTudo, compartilhaNaRequisicao) {\n  if (compartilhaTudo) return "Singleton";\n  return compartilhaNaRequisicao ? "Scoped" : "Transient";\n}',
    'tempoDeVida',
    [
      { argumentos: [true, true], esperado: 'Singleton' },
      { argumentos: [false, true], esperado: 'Scoped' },
      { argumentos: [false, false], esperado: 'Transient' },
    ],
    ['Teste o mais abrangente primeiro.', 'Depois o escopo da requisição.'],
    'Escolher o tempo de vida certo evita bugs sutis.',
  ),
  rec: [
    associar(
      'Associe o tempo de vida à regra.',
      [
        ['Transient', 'Nova instância a cada uso'],
        ['Scoped', 'Uma por requisição'],
        ['Singleton', 'Uma para a aplicação'],
        ['IOptions', 'Lê configurações'],
      ],
      'Injeção de dependências.',
    ),
    completar(
      'Complete o registro.',
      'builder.Services.___<PedidoService>();',
      [{ aceitas: ['AddScoped'], feedback: 'Registra com vida por requisição.' }],
      'Começa com Add.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a injeção de dependências e uma vantagem dela.',
    modelo:
      'É receber de fora as dependências de uma classe, geralmente pelo construtor, e o contêiner cria e entrega os objetos. A principal vantagem é o baixo acoplamento, que facilita trocar implementações e testar com dublês.',
    rubrica: ['Definiu a injeção', 'Citou o contêiner ou construtor', 'Citou uma vantagem'],
  },
  resumo: [
    'Dependências chegam pelo construtor.',
    'Transient, Scoped, Singleton.',
    'Programe para interfaces.',
    'Camadas com domínio no centro.',
  ],
  cards: [
    ['Uma por requisição?', 'Scoped.'],
    ['Uma para tudo?', 'Singleton.'],
    ['Receber de fora?', 'Injeção.'],
    ['Configuração?', 'IOptions.'],
  ],
  conexoes: {
    disciplinas: ['Engenharia de Software: SOLID.', 'Java: Spring.', 'Arquitetura: camadas.'],
    profissional: 'O contêiner de DI está embutido em todo projeto ASP.NET Core.',
  },
  extra: {
    contexto:
      'Código com dependências "fixas" (new em todo lugar) é difícil de testar e de mudar. A injeção de dependências (DI), nativa no ASP.NET Core, entrega a cada classe o que ela precisa e organiza a arquitetura em camadas claras.',
    fundamentos:
      '**Ideia:** uma classe **declara** do que depende (pelo construtor, normalmente como interface) e o **contêiner de DI** fornece a instância.\n`public class TarefaService(ITarefaRepositorio repo) { ... }`\n\n**Registro (`Program.cs`)**\n`builder.Services.AddScoped<ITarefaRepositorio, TarefaRepositorio>();`\n- **Tempos de vida:** **Transient** (nova a cada uso), **Scoped** (uma por requisição; padrão para `DbContext`), **Singleton** (uma para a aplicação, precisa ser **thread-safe**).\n- **Armadilha:** serviço singleton dependendo de scoped.\n\n**Benefícios:** baixo acoplamento, testes com **dublês** (fakes/mocks), troca de implementação sem alterar consumidores, configuração centralizada.\n\n**Arquitetura em camadas**\n- **Api** (controllers) → **Aplicação** (casos de uso/serviços) → **Domínio** (entidades e regras) ← **Infraestrutura** (EF, e-mail, APIs externas).\n- Dependências apontam **para o domínio**, que não conhece infraestrutura (**Clean/Hexagonal**).\n\n**Princípios SOLID:** responsabilidade única, aberto/fechado, substituição de Liskov, segregação de interfaces e **inversão de dependência**.\n\n**Padrões úteis:** Repositório, Unit of Work (o `DbContext` já é), Options (`IOptions<T>`), Mediator (MediatR).\n\n**Cuidado:** não crie camadas "por tradição"; simplicidade primeiro.',
    casos:
      '**Caso 1 — teste com falso.**\n`new TarefaService(new RepoEmMemoria())` testa a regra sem banco.\n\n**Caso 2 — troca de implementação.**\nRegistrar `EmailSmtp` em produção e `EmailFake` em desenvolvimento, sem mexer no serviço.\n\n**Caso 3 — tempo de vida errado.**\nUm `DbContext` Singleton compartilhado entre requisições causa erros de concorrência. Use Scoped.',
  },
});
