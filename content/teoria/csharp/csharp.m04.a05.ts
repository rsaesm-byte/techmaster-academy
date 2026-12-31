import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m04.a05',
  resumo:
    'Projeto final em C#: API de tarefas com ASP.NET Core, EF Core, xUnit, requisitos, modelagem, camadas, validação, regras de negócio, testes, documentação, empacotamento, CI e roteiro de evolução para portfólio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Juntando tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No projeto final, você reúne o que viu: **tipos e POO**, **LINQ**, **async/await**, **EF Core**, **ASP.NET Core**, **injeção de dependências**, **testes com xUnit** e **Git/GitHub**. O objetivo é construir uma **API de tarefas** (um gerenciador estilo Kanban), pequena, mas **completa e profissional**: regras claras, validação, testes, documentação e um pipeline de CI. É também um excelente **item de portfólio**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **trabalho de conclusão de um curso técnico**: não precisa ser enorme, mas deve mostrar que você sabe projetar, construir, testar e explicar um sistema de ponta a ponta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Descrição'],
              linhas: [
                [
                  'criar tarefa',
                  'título (obrigatório, 3 a 100 caracteres), descrição, prioridade, prazo opcional; status inicial A Fazer',
                ],
                ['listar', 'com filtros por status, prioridade e prazo; paginação e ordenação'],
                [
                  'mover no quadro',
                  'A Fazer → Em Andamento → Concluída (e voltar), respeitando regras',
                ],
                [
                  'limitar o trabalho em andamento',
                  'no máximo N tarefas em andamento por responsável (regra WIP)',
                ],
                ['comentários', 'adicionar comentários às tarefas'],
                ['atrasadas', 'relatório de tarefas com prazo vencido e não concluídas'],
                [
                  'erros claros',
                  'respostas padronizadas (`ProblemDetails`) com o código HTTP correto',
                ],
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
          titulo: 'Modelagem do domínio',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public enum StatusTarefa { AFazer, EmAndamento, Concluida }\npublic enum Prioridade { Baixa, Media, Alta }\n\npublic class Tarefa\n{\n    public int Id { get; private set; }\n    public string Titulo { get; private set; }\n    public Prioridade Prioridade { get; private set; }\n    public StatusTarefa Status { get; private set; } = StatusTarefa.AFazer;\n    public DateOnly? Prazo { get; private set; }\n    public string? Responsavel { get; private set; }\n\n    public Tarefa(string titulo, Prioridade prioridade, DateOnly? prazo = null)\n    {\n        if (string.IsNullOrWhiteSpace(titulo) || titulo.Length is < 3 or > 100)\n            throw new RegraDeNegocio("Título deve ter entre 3 e 100 caracteres");\n        Titulo = titulo; Prioridade = prioridade; Prazo = prazo;\n    }\n\n    public void Iniciar(string responsavel)\n    {\n        if (Status != StatusTarefa.AFazer) throw new RegraDeNegocio("Só tarefas \'A Fazer\' podem ser iniciadas");\n        Responsavel = responsavel;\n        Status = StatusTarefa.EmAndamento;\n    }\n\n    public void Concluir()\n    {\n        if (Status != StatusTarefa.EmAndamento) throw new RegraDeNegocio("Só tarefas em andamento podem ser concluídas");\n        Status = StatusTarefa.Concluida;\n    }\n\n    public bool Atrasada(DateOnly hoje) => Status != StatusTarefa.Concluida && Prazo is { } p && p < hoje;\n}',
              legenda:
                'As **regras de transição** ficam na entidade, que protege o próprio estado; EF Core consegue mapear propriedades com `private set`.',
            },
          ],
        },
        {
          titulo: 'Camadas e pastas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tarefas.sln\n ├── src/\n │    ├── Tarefas.Dominio/        Tarefa, enums, RegraDeNegocio, IRepositorioTarefas\n │    ├── Tarefas.Aplicacao/      ServicoTarefas, DTOs (records), validações\n │    ├── Tarefas.Infra/          TarefasContext (EF Core), RepositorioTarefas, migrações\n │    └── Tarefas.Api/            Program.cs, endpoints/controllers, tratamento de erros\n └── tests/\n      ├── Tarefas.Dominio.Testes/   regras de transição\n      └── Tarefas.Api.Testes/       testes de integração (WebApplicationFactory)',
              legenda:
                'Dependências apontam para o domínio: **Api → Aplicação → Domínio** e **Infra → Domínio**.',
            },
          ],
        },
        {
          titulo: 'Plano de endpoints',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Verbo e caminho', 'Ação', 'Resposta'],
              linhas: [
                ['`POST /tarefas`', 'criar', '201 + tarefa'],
                [
                  '`GET /tarefas?status=&prioridade=&pagina=`',
                  'listar com filtros',
                  '200 + página',
                ],
                ['`GET /tarefas/{id}`', 'consultar', '200 ou 404'],
                [
                  '`PATCH /tarefas/{id}/inicio`',
                  'iniciar (responsável no corpo)',
                  '200, 404 ou 409',
                ],
                ['`PATCH /tarefas/{id}/conclusao`', 'concluir', '200, 404 ou 409'],
                ['`POST /tarefas/{id}/comentarios`', 'comentar', '201'],
                ['`GET /relatorios/atrasadas`', 'tarefas vencidas', '200'],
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
          titulo: 'Roteiro de construção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie o repositório e a solução',
                  texto:
                    '`dotnet new sln`, projetos por camada, `.gitignore`, README inicial e primeiro commit.',
                },
                {
                  titulo: 'Modele o domínio com testes primeiro',
                  texto: 'Teste todas as transições, válidas e inválidas, antes do banco.',
                },
                {
                  titulo: 'Implemente a infraestrutura',
                  texto: 'EF Core com SQLite ou PostgreSQL, migrações e repositório.',
                },
                {
                  titulo: 'Exponha a API',
                  texto: 'Endpoints, DTOs (records), validação, `ProblemDetails`.',
                },
                {
                  titulo: 'Escreva testes de integração',
                  texto: '`WebApplicationFactory` com banco em memória/SQLite.',
                },
                {
                  titulo: 'Documente',
                  texto: 'Swagger/OpenAPI e README com exemplos de requisições.',
                },
                {
                  titulo: 'Automatize',
                  texto:
                    'Workflow do GitHub Actions rodando `dotnet build` e `dotnet test` em cada PR.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '[Fact]\npublic void NaoPermiteConcluirTarefaQueNaoEstaEmAndamento()\n{\n    var tarefa = new Tarefa("Escrever README", Prioridade.Media);\n    Assert.Throws<RegraDeNegocio>(() => tarefa.Concluir());\n}\n\n[Fact]\npublic void IniciarAtribuiResponsavelEMudaStatus()\n{\n    var tarefa = new Tarefa("Escrever README", Prioridade.Media);\n    tarefa.Iniciar("Carlos");\n    Assert.Equal(StatusTarefa.EmAndamento, tarefa.Status);\n    Assert.Equal("Carlos", tarefa.Responsavel);\n}',
              legenda: 'Os testes de domínio garantem as regras antes mesmo de existir a API.',
            },
          ],
        },
        {
          titulo: 'Teste de integração da API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class TarefasApiTests(WebApplicationFactory<Program> fabrica) : IClassFixture<WebApplicationFactory<Program>>\n{\n    [Fact]\n    public async Task PostTarefa_Valida_Retorna201()\n    {\n        var cliente = fabrica.CreateClient();\n        var resposta = await cliente.PostAsJsonAsync("/tarefas", new { titulo = "Escrever README", prioridade = "Media" });\n        Assert.Equal(HttpStatusCode.Created, resposta.StatusCode);\n    }\n\n    [Fact]\n    public async Task PostTarefa_TituloCurto_Retorna400()\n    {\n        var resposta = await fabrica.CreateClient().PostAsJsonAsync("/tarefas", new { titulo = "ab", prioridade = "Baixa" });\n        Assert.Equal(HttpStatusCode.BadRequest, resposta.StatusCode);\n    }\n}',
              legenda:
                'O teste sobe a API **em memória** e conversa com ela via HTTP, verificando status e corpo.',
            },
          ],
        },
        {
          titulo: 'Como apresentar no portfólio',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Conteúdo'],
              linhas: [
                [
                  'README',
                  'o que é, tecnologias, como rodar, exemplos de requisições, decisões de projeto',
                ],
                ['Diagrama', 'camadas e entidades (Mermaid no próprio README)'],
                ['Testes', 'selo do CI e instruções para executar'],
                ['Demonstração', 'Swagger publicado ou coleção Postman/Bruno'],
                ['Roadmap', 'o que faria a seguir (autenticação, paginação, filas)'],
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
                'Um projeto como este é exatamente o que entrevistadores pedem para discutir: por que essa estrutura de camadas, como protegeu as regras do domínio, como testou, como trataria autenticação e escala. Pode crescer com **autenticação JWT**, **paginação**, **migrações automatizadas no CI**, **cache**, **filas** de notificação, **observabilidade** (logs estruturados e métricas) e **implantação em contêiner**. Cada evolução vira uma nova conversa técnica e um novo commit no seu histórico.',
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
                '**Começar pela tecnologia e não pelas regras:** defina antes quais transições são válidas e quais erros existem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras de negócio no controller** ou duplicadas em vários lugares.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escopo gigante:** faça poucos requisitos, bem feitos, antes de ampliar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem testes de erro:** só o caminho feliz não prova robustez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dados reais ou segredos** (connection strings, chaves) no repositório.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Expor entidades** na API em vez de DTOs.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**README sem instruções que funcionem:** teste em uma pasta limpa antes de publicar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Projeto não é produto:** diga no README o que **não** está coberto (autenticação, alta disponibilidade), em vez de fingir que está.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao revisar o projeto de um colega, uma pessoa percebeu que concluir uma tarefa "A Fazer" era permitido e que duas pessoas podiam iniciar a mesma tarefa quase ao mesmo tempo. Os testes cobriam só o caminho comum. A equipe escreveu uma **tabela de transições válidas** (3 estados x 3 estados), um teste por par inválido e uma **coluna de versão** (`[Timestamp]`) para detectar concorrência. A tabela virou documentação e teste ao mesmo tempo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: próximos passos de um sistema real',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para levar o projeto a um nível de produção, considere: **autenticação e autorização** (JWT/OAuth2, papéis); **paginação** e ordenação nas listagens; **migrações** aplicadas por pipeline; **observabilidade** (Serilog, OpenTelemetry, *health checks*); **resiliência** (Polly: tentativas, *circuit breaker* e tempos limite ao chamar outros serviços); **mensageria** (RabbitMQ, Azure Service Bus) para notificações assíncronas; **cache** (Redis); e **implantação** em contêiner com configuração por ambiente. Cada item é uma boa evolução de portfólio e um tópico de estudo.',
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
                ['Domínio', 'regras de transição na entidade'],
                ['Camadas', 'Api → Aplicação → Domínio; Infra → Domínio'],
                ['Testes', 'domínio, serviço e integração'],
                ['Erros', '`ProblemDetails` e códigos HTTP corretos'],
                ['CI', '`dotnet test` em cada PR'],
                ['Portfólio', 'README, diagrama, demonstração'],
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
                ['Onde ficam as regras de transição de status?', 'no domínio, na própria entidade'],
                [
                  'Por que começar pelos testes de domínio?',
                  'para garantir as regras antes de depender do framework',
                ],
                ['Que código HTTP indica conflito de estado?', '409'],
                [
                  'O que um bom README deve incluir?',
                  'objetivo, tecnologias, como rodar, exemplos e decisões',
                ],
                [
                  'Que evolução aproxima o projeto de produção?',
                  'autenticação, paginação, observabilidade e implantação em contêiner',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **C#**.',
                'Pratique construindo a API de tarefas e publicando-a no GitHub com testes e CI.',
                'Próximos passos naturais: **ASP.NET (legado)** e **Node.js**, para comparar frameworks.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
