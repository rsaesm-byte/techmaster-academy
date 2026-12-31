import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m04.a04',
  resumo:
    'C# profissional: injeção de dependências, container do .NET, tempos de vida Singleton, Scoped e Transient, registro de serviços, Options, arquitetura em camadas, Clean Architecture, SOLID e testabilidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Peças que se encaixam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **injeção de dependências (DI)** é uma técnica em que uma classe **recebe** os objetos de que precisa (suas **dependências**) em vez de **criá-los**. O .NET traz um **contêiner de DI** embutido: você **registra** os serviços e ele os entrega, montados, a quem os pede no construtor. Isso gera código **desacoplado**, **testável** e **configurável**. Combinada a uma **arquitetura em camadas**, é o que mantém sistemas grandes compreensíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **cozinha com ajudantes**: o cozinheiro (classe) pede "preciso de um forno" e o gerente (contêiner) entrega o forno certo, que pode ser a gás em produção ou um forno de brinquedo nos testes. O cozinheiro não monta o forno.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// SEM injeção: a classe cria e fica acoplada ao concreto\npublic class ServicoRuim\n{\n    private readonly NotificadorEmail _n = new();          // difícil de trocar e de testar\n}\n\n// COM injeção: recebe a abstração\npublic class ServicoChamados(INotificador notificador, IRepositorioChamados repo)\n{\n    public async Task FecharAsync(int id) { /* usa notificador e repo */ }\n}\n\n// registro (Program.cs)\nbuilder.Services.AddScoped<IRepositorioChamados, RepositorioChamados>();\nbuilder.Services.AddSingleton<INotificador, NotificadorEmail>();\nbuilder.Services.AddScoped<ServicoChamados>();',
              legenda:
                'O contêiner percebe que `ServicoChamados` precisa de dois serviços e os cria na ordem certa.',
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
          titulo: 'Tempos de vida',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tempo de vida', 'Quando é criado', 'Uso típico', 'Cuidado'],
              linhas: [
                [
                  '`Transient`',
                  'a cada vez que é pedido',
                  'serviços leves e sem estado',
                  'muitos objetos pequenos',
                ],
                [
                  '`Scoped`',
                  'uma vez por **escopo** (por requisição web)',
                  '`DbContext`, serviços que usam o banco',
                  'não use em singletons',
                ],
                [
                  '`Singleton`',
                  'uma vez, para a aplicação toda',
                  'caches, configuração, clientes HTTP',
                  '**precisa ser seguro para threads**',
                ],
              ],
              legenda:
                'Regra: um serviço só deve depender de outros com tempo de vida **igual ou maior**. Singleton dependendo de Scoped é erro (*captive dependency*).',
            },
          ],
        },
        {
          titulo: 'Configuração com Options',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'builder.Services.Configure<EmailOpcoes>(builder.Configuration.GetSection("Email"));\n\npublic class EmailOpcoes { public string Servidor { get; set; } = ""; public int Porta { get; set; } = 587; }\n\npublic class NotificadorEmail(IOptions<EmailOpcoes> opcoes, ILogger<NotificadorEmail> log) : INotificador\n{\n    private readonly EmailOpcoes _cfg = opcoes.Value;\n    public void Enviar(string para, string msg) => log.LogInformation("Enviando para {Para} via {Servidor}", para, _cfg.Servidor);\n}',
              legenda:
                '`ILogger<T>` e `IOptions<T>` são exemplos de serviços já registrados pelo framework.',
            },
          ],
        },
        {
          titulo: 'Arquitetura em camadas e SOLID',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Api (controllers)  --->  Aplicacao (casos de uso)  --->  Dominio (regras, interfaces)\n                                ^                              ^\n                                |                              |\n                       Infraestrutura (EF, e-mail, arquivos) implementa as interfaces',
              legenda:
                'A infraestrutura **implementa** as interfaces definidas no domínio (Inversão de Dependência).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Ideia'],
              linhas: [
                ['S: Responsabilidade Única', 'uma classe, um motivo para mudar'],
                ['O: Aberto/Fechado', 'aberto para extensão, fechado para modificação'],
                ['L: Substituição de Liskov', 'derivadas funcionam onde a base é esperada'],
                ['I: Segregação de Interfaces', 'interfaces pequenas e específicas'],
                ['D: Inversão de Dependência', 'dependa de abstrações, não de concretos'],
              ],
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
          titulo: 'Testando com dublês injetados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '[Fact]\npublic async Task Fechar_NotificaSolicitante()\n{\n    var repo = new Mock<IRepositorioChamados>();\n    repo.Setup(r => r.BuscarAsync(1)).ReturnsAsync(new Chamado { Id = 1, SolicitanteEmail = "ana@e.com" });\n    var notificador = new Mock<INotificador>();\n\n    var servico = new ServicoChamados(notificador.Object, repo.Object);\n    await servico.FecharAsync(1);\n\n    notificador.Verify(n => n.Enviar("ana@e.com", It.IsAny<string>()), Times.Once);\n}',
              legenda:
                'Sem DI, esse teste exigiria enviar e-mails reais e usar um banco de verdade.',
            },
          ],
        },
        {
          titulo: 'Registrando e escolhendo implementações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// por ambiente\nif (builder.Environment.IsDevelopment())\n    builder.Services.AddSingleton<INotificador, NotificadorConsole>();\nelse\n    builder.Services.AddSingleton<INotificador, NotificadorEmail>();\n\n// várias implementações da mesma interface\nbuilder.Services.AddKeyedSingleton<INotificador, NotificadorEmail>("email");\nbuilder.Services.AddKeyedSingleton<INotificador, NotificadorSms>("sms");\npublic class Alertas([FromKeyedServices("sms")] INotificador sms) { }\n\n// IHttpClientFactory: clientes HTTP bem gerenciados\nbuilder.Services.AddHttpClient<ClienteCep>(c => c.BaseAddress = new Uri("https://viacep.com.br/"));',
              legenda:
                'A mesma interface pode ter implementações diferentes por ambiente, por chave ou por tipo de cliente.',
            },
          ],
        },
        {
          titulo: 'Roteiro para desacoplar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique dependências externas',
                  texto: 'Banco, e-mail, relógio, API de terceiros.',
                },
                {
                  titulo: 'Extraia uma interface para cada',
                  texto: 'Pequena e focada no que o código usa.',
                },
                {
                  titulo: 'Receba pelo construtor',
                  texto: 'Nada de `new` de serviços dentro das classes.',
                },
                { titulo: 'Registre no contêiner', texto: 'Com o tempo de vida correto.' },
                {
                  titulo: 'Escreva testes com dublês',
                  texto: 'Prova de que o desacoplamento funcionou.',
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
                'Em projetos .NET, a injeção de dependências é universal: controllers, serviços, repositórios, clientes HTTP e logs são todos entregues pelo contêiner. Equipes que adotam camadas e interfaces conseguem trocar tecnologias (banco, fila, provedor de e-mail) com poucas mudanças, testar rapidamente e dividir o trabalho. Também é uma pergunta clássica de entrevista: "qual a diferença entre Singleton, Scoped e Transient?".',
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
                '**Captive dependency:** singleton que captura um serviço *Scoped* (como `DbContext`) o mantém vivo para sempre, com dados velhos e problemas de concorrência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Service Locator:** pedir serviços ao contêiner dentro das classes (`provider.GetService<>`) esconde dependências e dificulta testes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Construtores com muitas dependências** (7, 8...): sinal de classe com responsabilidades demais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Singletons com estado mutável** sem proteção contra threads.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Interface para tudo**, mesmo sem variação ou necessidade de teste.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dependências circulares** (A precisa de B e B de A): o contêiner falha; reorganize.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de registrar o serviço:** erro "Unable to resolve service" na partida (ou na primeira chamada).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ative a validação de escopos** em desenvolvimento (`ValidateScopes`): ela detecta *captive dependencies* cedo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um cache de configurações foi registrado como `Singleton` e recebia um `DbContext` (Scoped) por construtor. Em desenvolvimento funcionou; em produção, depois de algumas horas, passou a mostrar valores antigos e a lançar erros de concorrência no banco. A correção foi fazer o singleton pedir um `IServiceScopeFactory` e criar um escopo curto a cada atualização do cache. O erro era de **tempo de vida**, não de lógica, e a validação de escopos o teria acusado no primeiro dia.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o contêiner resolve',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao construir o provedor, o .NET compila a lista de registros. Para criar um serviço, ele escolhe o **construtor mais adequado** (aquele cujas dependências consegue satisfazer), resolve cada parâmetro recursivamente e, conforme o tempo de vida, **reutiliza** ou **cria** a instância. Serviços `IDisposable` criados pelo contêiner são descartados quando o escopo termina, por isso você **não** deve chamar `Dispose` em objetos que ele entregou. Contêineres de terceiros (Autofac, Scrutor) acrescentam recursos como decoradores e registro por convenção, mas o embutido atende à maioria dos casos.',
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
                ['DI', 'receba dependências, não as crie'],
                ['`Transient`/`Scoped`/`Singleton`', 'tempos de vida'],
                ['Captive dependency', 'singleton com scoped é erro'],
                ['Options', 'configuração tipada'],
                ['Camadas', 'dependências apontam para o domínio'],
                ['SOLID', 'princípios de design'],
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
                  'O que é injeção de dependências?',
                  'entregar à classe os objetos de que ela precisa, em vez de ela criá-los',
                ],
                [
                  'Qual a diferença entre Scoped e Singleton?',
                  'Scoped vive por requisição; Singleton vive a aplicação inteira',
                ],
                [
                  'O que é uma captive dependency?',
                  'um serviço de vida longa que prende um de vida curta',
                ],
                ['Por que a DI facilita os testes?', 'permite substituir dependências por dublês'],
                [
                  'O que significa o D do SOLID?',
                  'depender de abstrações, não de implementações concretas',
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
                'Próxima aula: **Projeto final: API de tarefas em C#**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
