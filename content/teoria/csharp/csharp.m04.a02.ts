import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m04.a02',
  resumo:
    'C# profissional: Web API com ASP.NET Core, minimal APIs e controllers, rotas, verbos HTTP, model binding, validação, DTOs, ProblemDetails, middleware, injeção de dependência, configuração e Swagger.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do C# à web',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ASP.NET Core** é o framework da Microsoft para criar **APIs REST** e aplicações web em .NET: rápido, multiplataforma e com injeção de dependência, configuração e logs integrados. Há duas formas de escrever APIs: **Minimal APIs** (poucas linhas, ideais para serviços pequenos) e **Controllers** (classes com atributos, mais estruturadas para projetos maiores).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O ASP.NET Core é um **restaurante com cozinha montada**: a infraestrutura (servidor, rotas, conversão JSON, validação, logs) já está pronta; você escreve as receitas, ou seja, as regras de negócio.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// Program.cs - Minimal API completa\nvar builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddEndpointsApiExplorer();\nbuilder.Services.AddSwaggerGen();\n\nvar app = builder.Build();\napp.UseSwagger();\napp.UseSwaggerUI();\n\nvar tarefas = new List<Tarefa>();\n\napp.MapGet("/tarefas", () => tarefas);\napp.MapGet("/tarefas/{id:int}", (int id) =>\n    tarefas.FirstOrDefault(t => t.Id == id) is { } t ? Results.Ok(t) : Results.NotFound());\napp.MapPost("/tarefas", (NovaTarefa dados) =>\n{\n    var t = new Tarefa(tarefas.Count + 1, dados.Titulo, false);\n    tarefas.Add(t);\n    return Results.Created($"/tarefas/{t.Id}", t);\n});\n\napp.Run();\n\nrecord Tarefa(int Id, string Titulo, bool Concluida);\nrecord NovaTarefa(string Titulo);',
              legenda:
                'Em poucas linhas: rotas, conversão de JSON para objetos e respostas com códigos HTTP.',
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
          titulo: 'Controllers',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '[ApiController]\n[Route("api/[controller]")]\npublic class ChamadosController(IServicoChamados servico) : ControllerBase\n{\n    [HttpGet("{id:int}")]\n    public async Task<ActionResult<ChamadoResposta>> Buscar(int id, CancellationToken ct)\n    {\n        var chamado = await servico.BuscarAsync(id, ct);\n        return chamado is null ? NotFound() : Ok(chamado);\n    }\n\n    [HttpPost]\n    public async Task<ActionResult<ChamadoResposta>> Abrir(NovoChamado dados, CancellationToken ct)\n    {\n        var criado = await servico.AbrirAsync(dados, ct);\n        return CreatedAtAction(nameof(Buscar), new { id = criado.Id }, criado);\n    }\n}\n\npublic record NovoChamado(\n    [property: Required, StringLength(100, MinimumLength = 5)] string Titulo,\n    [property: Required] string Prioridade);',
              legenda:
                '`[ApiController]` ativa a validação automática: dados inválidos já viram `400 Bad Request`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Atributo', 'Papel'],
              linhas: [
                [
                  '`[Route]`, `[HttpGet]`, `[HttpPost]`, `[HttpPut]`, `[HttpDelete]`',
                  'ligam métodos a rotas e verbos',
                ],
                ['`[FromBody]`, `[FromQuery]`, `[FromRoute]`', 'de onde vem o parâmetro'],
                ['`[Required]`, `[Range]`, `[StringLength]`', 'validação declarativa'],
                ['`[Authorize]`', 'exige autenticação/permissão'],
                ['`[ProducesResponseType]`', 'documenta as respostas'],
              ],
            },
          ],
        },
        {
          titulo: 'Pipeline de middlewares',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Requisição --> [Tratamento de erros] --> [HTTPS] --> [Autenticação] --> [Autorização]\n          --> [Rota/Endpoint: seu código] --> resposta volta pelo mesmo caminho',
              legenda:
                'Cada **middleware** processa a requisição e a passa adiante; a **ordem** de registro importa.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'app.UseExceptionHandler();           // captura exceções e gera ProblemDetails\napp.UseHttpsRedirection();\napp.UseAuthentication();\napp.UseAuthorization();\napp.MapControllers();\n\n// middleware próprio\napp.Use(async (contexto, proximo) =>\n{\n    var sw = System.Diagnostics.Stopwatch.StartNew();\n    await proximo();                                        // chama o próximo da cadeia\n    app.Logger.LogInformation("{Metodo} {Caminho} -> {Status} em {Ms} ms",\n        contexto.Request.Method, contexto.Request.Path, contexto.Response.StatusCode, sw.ElapsedMilliseconds);\n});',
              legenda:
                'Registrar tempo de resposta e status é um dos usos mais comuns de middleware.',
            },
          ],
        },
        {
          titulo: 'Códigos de status HTTP',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Significado', 'Quando usar'],
              linhas: [
                ['200 OK', 'sucesso', 'consulta ou atualização'],
                ['201 Created', 'criado', 'POST bem-sucedido (com `Location`)'],
                ['204 No Content', 'sem corpo', 'exclusão'],
                ['400 Bad Request', 'dados inválidos', 'falha de validação'],
                ['401 / 403', 'não autenticado / sem permissão', 'segurança'],
                ['404 Not Found', 'não existe', 'recurso inexistente'],
                ['409 Conflict', 'conflito', 'duplicidade, estado inválido'],
                ['500', 'erro inesperado', 'falha do servidor'],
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
          titulo: 'Erros padronizados com ProblemDetails',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'builder.Services.AddProblemDetails();\n\npublic class TratadorDeErros : IExceptionHandler\n{\n    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)\n    {\n        var (status, titulo) = ex switch\n        {\n            ChamadoNaoEncontrado => (404, "Chamado não encontrado"),\n            RegraDeNegocio       => (409, "Regra de negócio violada"),\n            _                    => (500, "Erro interno")\n        };\n        ctx.Response.StatusCode = status;\n        await ctx.Response.WriteAsJsonAsync(new ProblemDetails { Status = status, Title = titulo, Detail = status == 500 ? null : ex.Message }, ct);\n        return true;\n    }\n}\nbuilder.Services.AddExceptionHandler<TratadorDeErros>();',
              legenda:
                'Um único ponto converte exceções em respostas HTTP padronizadas (RFC 9457), sem `try/catch` em cada ação.',
            },
          ],
        },
        {
          titulo: 'Configuração por ambiente',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '// appsettings.json\n{ "ConnectionStrings": { "Banco": "Host=localhost;Database=chamados" },\n  "Sla": { "HorasCritico": 2 } }\n\n// uso fortemente tipado\nbuilder.Services.Configure<SlaOpcoes>(builder.Configuration.GetSection("Sla"));\npublic class SlaOpcoes { public int HorasCritico { get; set; } }',
              legenda:
                'Segredos (senhas, chaves) **não** vão no `appsettings.json` versionado: use variáveis de ambiente, *User Secrets* em desenvolvimento ou um cofre (Key Vault).',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar uma API',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Crie o projeto', texto: '`dotnet new webapi -n Chamados.Api`.' },
                {
                  titulo: 'Defina os contratos (DTOs como records)',
                  texto: 'Entrada e saída separadas das entidades.',
                },
                {
                  titulo: 'Implemente serviços com interfaces',
                  texto: 'Regras fora do controller.',
                },
                {
                  titulo: 'Valide e padronize erros',
                  texto: '`[ApiController]`, `ProblemDetails`.',
                },
                {
                  titulo: 'Documente e teste',
                  texto: 'Swagger e `WebApplicationFactory` para testes de integração.',
                },
                { titulo: 'Proteja', texto: 'Autenticação (JWT/OAuth2), HTTPS e CORS restrito.' },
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
                'ASP.NET Core é a base de grande parte dos back-ends corporativos em .NET: APIs para aplicativos móveis, portais e integrações. Um desenvolvedor produtivo domina rotas, validação, injeção de dependência, middlewares, configuração por ambiente e o fluxo de erros padronizados. Os mesmos conceitos aparecem em Spring (Java), NestJS (TypeScript) e FastAPI (Python), o que facilita migrar entre ecossistemas.',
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
                '**Expor entidades do banco diretamente** na API: vaza campos internos e acopla o contrato. Use DTOs.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras de negócio no controller:** ele deve só traduzir HTTP.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Retornar a mensagem e a stack trace de exceções** ao cliente: vaza detalhes internos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordem errada dos middlewares:** `UseAuthorization` antes de `UseAuthentication` quebra a segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**CORS liberado para todos** (`AllowAnyOrigin`) em produção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Segredos em `appsettings.json` versionado.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Bloquear threads** (`.Result`, `.Wait()`) em ações: derruba a escala; use `async`/`await`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sem autenticação, qualquer um chama sua API:** use HTTPS, JWT/OAuth2 e `[Authorize]`; valide **também** as permissões em cada recurso.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API de usuários devolvia a entidade completa, inclusive o campo `SenhaHash`, porque alguém esqueceu de ocultá-lo. A correção foi criar `UsuarioResposta` (record) só com os campos públicos e um teste de contrato que falha se um campo sensível aparecer no JSON. A regra passou a ser: **nunca devolver entidade do banco para fora**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: Kestrel, pipeline e injeção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma aplicação ASP.NET Core é, no fundo, um programa de console que hospeda o servidor **Kestrel**. Cada requisição passa pelo **pipeline de middlewares** construído em `Program.cs` e, ao chegar ao endpoint, o framework cria um **escopo** de injeção de dependência: serviços registrados como *Scoped* vivem durante aquela requisição (como o `DbContext`), os *Singleton* vivem a aplicação inteira e os *Transient* são criados a cada uso. Entender esses tempos de vida evita bugs clássicos, como um singleton que depende de um serviço scoped (o que o framework detecta em desenvolvimento).',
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
                ['Minimal API / Controllers', 'estilos de API'],
                ['DTO / record', 'contrato da API'],
                ['`[ApiController]`', 'validação e binding automáticos'],
                ['Middleware', 'pipeline em ordem'],
                ['`ProblemDetails`', 'erros padronizados'],
                ['Segredos', 'fora do código'],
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
                  'Qual a responsabilidade do controller?',
                  'traduzir HTTP e delegar às regras de negócio',
                ],
                [
                  'Por que usar DTOs?',
                  'para não expor entidades e manter o contrato independente do banco',
                ],
                [
                  'O que é um middleware?',
                  'um componente do pipeline que processa a requisição e a passa adiante',
                ],
                ['Que status HTTP devolver ao criar um recurso?', '201 Created'],
                [
                  'Onde guardar segredos?',
                  'em variáveis de ambiente, user secrets ou cofres, nunca no repositório',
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
                'Próxima aula: **Entity Framework Core**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
