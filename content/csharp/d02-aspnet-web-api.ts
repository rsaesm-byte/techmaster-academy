import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz17 = montar({
  id: 'csharp.m04.a02',
  titulo: 'C# profissional: Web API com ASP.NET Core',
  objetivo:
    'Criar endpoints REST com ASP.NET Core, validar dados e devolver códigos HTTP corretos.',
  pre: ['csharp.m04.a01'],
  min: 30,
  diag: mc(
    'Qual código HTTP indica que um recurso foi criado?',
    '201',
    [
      ['200, que indica sucesso genérico em leituras', '201 é o específico para criação.'],
      ['404, que indica recurso não encontrado', 'É erro.'],
    ],
    'POST bem-sucedido costuma devolver 201.',
    0,
  ),
  simples: {
    titulo: 'Do C# à web',
    texto:
      '```\nvar app = WebApplication.CreateBuilder(args).Build();\n\napp.MapGet("/cursos/{id}", (int id) =>\n    id > 0 ? Results.Ok(new { id, nome = "C#" }) : Results.NotFound());\n\napp.MapPost("/cursos", (CursoDto dto) =>\n    Results.Created($"/cursos/1", dto));\n\napp.Run();\n\nrecord CursoDto(string Nome);\n```\n\n- **Minimal APIs** ou **Controllers** (`[ApiController]`).\n- **Roteamento:** `MapGet`, `MapPost`, `MapPut`, `MapDelete`.\n- **Model binding:** o JSON vira objeto.\n- **Validação:** `[Required]`, `[Range]`, FluentValidation.\n- **HTTP:** GET lê (200), POST cria (201), PUT/PATCH atualiza, DELETE remove (204); erros 400, 401, 403, 404, 409, 500.\n- **Middleware:** pipeline com autenticação, logs e tratamento de erros.\n- **Swagger/OpenAPI** documenta a API.\n- **Projetos de teste** com `WebApplicationFactory`.',
    essencial:
      'Rotas mapeiam URLs para métodos; o ASP.NET converte JSON em objetos e códigos HTTP comunicam o resultado.',
    guiado:
      'Para uma API:\n1. dotnet new webapi.\n2. Modele os DTOs.\n3. Mapeie as rotas.\n4. Documente com Swagger.',
    tecnico:
      'O pipeline de **middleware** é uma cadeia; a ordem importa (`UseAuthentication` antes de `UseAuthorization`). Use **ProblemDetails** (RFC 9457) para erros padronizados. **DTOs** evitam expor entidades. **Autenticação** com JWT e **autorização** por políticas. **Rate limiting** e **CORS** protegem a API. Configure por **appsettings** e **variáveis de ambiente**, sem segredos no repositório.',
  },
  analogia: {
    titulo: 'Balcão de atendimento',
    texto:
      'A rota é o guichê: cada pedido vai para o guichê certo, o atendente consulta os dados e responde com um carimbo (código HTTP).',
    limites: 'O guichê é fixo; as rotas dependem do método HTTP e da URL.',
  },
  demo: {
    titulo: 'Escolhendo o status',
    instrucoes: 'Equivale à regra de escolher o código HTTP.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: Results.Created / Results.NotFound / Results.NoContent\nfunction status(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  return metodo === "DELETE" ? 204 : 200;\n}\nconsole.log(status("GET", true), status("GET", false), status("POST", false));',
    },
  },
  tecnica: {
    titulo: 'Rotas',
    texto: '- MapGet: lê.\n- MapPost: cria.\n- MapPut: atualiza.\n- MapDelete: remove.',
  },
  diagrama: {
    titulo: 'Pedido HTTP',
    nos: [
      { forma: 'inicio', texto: 'Requisição chega' },
      { forma: 'passo', texto: 'Middleware (logs, autenticação)' },
      { forma: 'passo', texto: 'A rota executa o método' },
      { forma: 'fim', texto: 'Resposta JSON com status' },
    ],
    descricao: 'Cada etapa pode interromper o fluxo.',
  },
  exemplo: {
    titulo: 'Endpoint',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'app.MapGet("/cursos/{id}", (int id) =>\n    id > 0 ? Results.Ok(new { id }) : Results.NotFound());',
    },
    comentarios: [
      { linha: 1, texto: 'Rota com parâmetro.' },
      { linha: 2, texto: 'Devolve 200 ou 404.' },
    ],
  },
  guiado: [
    prever(
      'Qual status HTTP indica recurso não encontrado?',
      'GET /cursos/999',
      ['404'],
      '404 Not Found.',
      [{ resposta: '500', feedback: '500 é erro do servidor.' }],
      [],
      'csharp',
    ),
    mc(
      'O que faz o model binding?',
      'Converte o JSON da requisição em um objeto C#',
      [
        ['Escolhe o banco de dados que será usado pela API', 'Isso é configuração.'],
        ['Define as rotas disponíveis pelos nomes das classes', 'As rotas são mapeadas.'],
      ],
      'Desserialização automática.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual status HTTP devolver após DELETE bem-sucedido sem corpo?',
      'DELETE /cursos/1',
      ['204'],
      '204 No Content.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que usar DTOs em vez de expor as entidades?',
      'Para controlar o contrato da API sem acoplar ao banco',
      [
        ['Para a API ficar mais lenta e mais segura ao mesmo tempo', 'Não é o objetivo.'],
        ['Porque o ASP.NET não aceita entidades em endpoints', 'Aceita, mas não é recomendado.'],
      ],
      'Separa o contrato da persistência.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva validarPedido(qtd, estoque): qtd menor ou igual a zero devolve 400; qtd maior que estoque devolve 409; caso contrário devolve 201.',
    'function validarPedido(qtd, estoque) {\n  // seu código aqui\n}',
    'function validarPedido(qtd, estoque) {\n  if (qtd <= 0) return 400;\n  if (qtd > estoque) return 409;\n  return 201;\n}',
    'validarPedido',
    [
      { argumentos: [0, 5], esperado: 400 },
      { argumentos: [6, 5], esperado: 409 },
      { argumentos: [5, 5], esperado: 201 },
      { argumentos: [-1, 5], esperado: 400 },
    ],
    ['Valide a quantidade primeiro.', 'Depois compare com o estoque.'],
    'Cada erro de negócio tem um status adequado.',
  ),
  rec: [
    associar(
      'Associe o recurso à função.',
      [
        ['MapGet', 'Rota que lê'],
        ['Middleware', 'Etapa do pipeline'],
        ['Swagger', 'Documentação da API'],
        ['DTO', 'Contrato de entrada e saída'],
      ],
      'ASP.NET Core.',
    ),
    completar(
      'Complete a resposta de criação.',
      'return Results.___("/cursos/1", dto);',
      [{ aceitas: ['Created'], feedback: 'Devolve 201 com a localização.' }],
      'Sete letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique como uma requisição HTTP é tratada no ASP.NET Core.',
    modelo:
      'A requisição passa pelo pipeline de middleware, a rota correspondente executa o método, o model binding converte o JSON em objeto, as regras são aplicadas e a resposta volta com um código HTTP adequado.',
    rubrica: ['Citou middleware', 'Citou a rota e o model binding', 'Citou o código HTTP'],
  },
  resumo: [
    'Minimal APIs ou Controllers.',
    'Rotas mapeiam métodos HTTP.',
    'Códigos HTTP comunicam o resultado.',
    'Swagger documenta.',
  ],
  cards: [
    ['Criado?', '201.'],
    ['Não achou?', '404.'],
    ['Conflito?', '409.'],
    ['Documentar?', 'Swagger.'],
  ],
  conexoes: {
    disciplinas: ['Redes de Computadores: HTTP e REST.', 'Java: Spring Boot.', 'Python: FastAPI.'],
    profissional: 'ASP.NET Core é uma das bases de APIs corporativas.',
  },
  extra: {
    contexto:
      'Web APIs em ASP.NET Core são a base de muitos sistemas corporativos: front-ends, apps móveis e outros serviços as consomem por HTTP e JSON. É um dos caminhos mais comuns para vagas em C#.',
    fundamentos:
      '**REST e HTTP:** recursos em URLs e verbos: `GET` (ler), `POST` (criar), `PUT/PATCH` (atualizar), `DELETE`. Status: 200, 201, 204, 400, 401, 403, 404, 409, 500.\n\n**Minimal API:** `app.MapGet("/tarefas/{id}", (int id) => ...);` — direto e enxuto.\n**Controllers:** `[ApiController]`, `[Route("api/[controller]")]`, `[HttpGet("{id}")]`, retornando `ActionResult<T>` (`Ok()`, `NotFound()`, `Created()`).\n\n**Binding e validação**\n- `[FromBody]`, `[FromRoute]`, `[FromQuery]`.\n- **DataAnnotations:** `[Required]`, `[StringLength(100)]`, `[Range(1,5)]`; `[ApiController]` devolve **400 automaticamente** quando inválido.\n- **DTOs** (records) em vez de expor entidades.\n\n**Pipeline e middleware:** a requisição passa por componentes (`UseAuthentication`, `UseAuthorization`, tratamento de erros, CORS, logging).\n\n**Tratamento de erros:** `ProblemDetails` (padrão RFC 7807) e `UseExceptionHandler`.\n\n**Segurança:** HTTPS, **autenticação** (JWT/OAuth), **autorização** por papéis/políticas, **nunca** segredos no código (use User Secrets/variáveis de ambiente).\n\n**Documentação:** Swagger/OpenAPI (`/swagger`) gera interface para testar.\n\n**Configuração:** `appsettings.json` e variáveis por ambiente.\n\n**Testes:** `WebApplicationFactory` para testes de integração.',
    casos:
      '**Caso 1 — endpoint com 404.**\n`GET /tarefas/99` devolve `NotFound()` se não existir, com status 404 e corpo padronizado.\n\n**Caso 2 — validação automática.**\nPOST com título vazio retorna 400 e detalhes por campo, sem código manual.\n\n**Caso 3 — não expor a entidade.**\nA resposta usa `TarefaDto`; campos internos (como hash de senha) nunca vazam.',
  },
});
