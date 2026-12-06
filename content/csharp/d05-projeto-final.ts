import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz20 = montar({
  id: 'csharp.m04.a05',
  titulo: 'Projeto final: API de tarefas em C#',
  objetivo:
    'Planejar e entregar uma API de tarefas com domínio, testes, persistência, documentação e publicação.',
  pre: ['csharp.m04.a04'],
  min: 45,
  diag: mc(
    'Qual é a melhor ordem para começar o projeto?',
    'Definir o domínio e as regras, escrever os testes e só então expor a API',
    [
      ['Criar primeiro as telas e deixar as regras para o fim', 'Regras guiam o resto.'],
      ['Escrever tudo em um único arquivo e dividir depois', 'Dificulta testes e manutenção.'],
    ],
    'Domínio, testes e exposição.',
    0,
  ),
  simples: {
    titulo: 'Juntando tudo',
    texto:
      '**Projeto:** uma API para gerenciar **tarefas** de uma equipe.\n\n1. **Domínio:** `Tarefa` (Id, Titulo, Descricao, Status, Prioridade, CriadaEm); enums `StatusTarefa` e `Prioridade`.\n2. **Regras:** título obrigatório; só se conclui uma tarefa em andamento; prioridade alta exige descrição.\n3. **Camadas:** Api → Aplicação → Domínio ← Infraestrutura (EF Core com SQLite ou PostgreSQL).\n4. **Endpoints:** `POST /tarefas`, `GET /tarefas?pagina=1`, `GET /tarefas/{id}`, `PATCH /tarefas/{id}/status`.\n5. **Validação e erros:** `ProblemDetails`, códigos 400, 404 e 409.\n6. **Testes:** xUnit para as regras e `WebApplicationFactory` para os endpoints.\n7. **Documentação:** Swagger e README.\n8. **CI:** GitHub Actions com `dotnet test`.\n9. **Publicação:** Docker e um serviço de nuvem.\n\n**Entrega esperada:** repositório limpo, testes verdes, README com como rodar e exemplos de requisições.',
    essencial:
      'Domínio, regras, camadas, endpoints, testes, documentação e CI formam a API completa.',
    guiado:
      'Roteiro:\n1. Modele o domínio.\n2. Escreva as regras e os testes.\n3. Persista com EF.\n4. Exponha, documente e publique.',
    tecnico:
      'Aplique **SOLID** e injeção de dependências. Use **migrações** versionadas. Adicione **logs estruturados** (Serilog) e **health checks**. Trate **concorrência** com tokens de versão. Garanta **idempotência** nas operações repetíveis. Proteja a API com **JWT** e **rate limiting**. Revise tudo em **Pull Requests** com os testes rodando.',
  },
  analogia: {
    titulo: 'Obra com planta',
    texto:
      'Primeiro a planta (domínio), depois a fundação (regras e testes), as paredes (camadas) e o acabamento (documentação e publicação).',
    limites: 'Uma obra tem fim; um software evolui, e os testes protegem as mudanças.',
  },
  demo: {
    titulo: 'Priorizando tarefas',
    instrucoes: 'Equivale à ordenação por prioridade.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const peso = { ALTA: 3, MEDIA: 2, BAIXA: 1 };\nconst fila = [{ id: 1, p: "BAIXA" }, { id: 2, p: "ALTA" }, { id: 3, p: "MEDIA" }];\nconsole.log(fila.sort((a, b) => peso[b.p] - peso[a.p]).map((t) => t.id));',
    },
  },
  tecnica: {
    titulo: 'Entrega',
    texto: '- Domínio e regras testados.\n- API documentada.\n- README e exemplos.\n- CI verde.',
  },
  diagrama: {
    titulo: 'Do plano à API',
    nos: [
      { forma: 'inicio', texto: 'Modelar o domínio' },
      { forma: 'passo', texto: 'Regras e testes' },
      { forma: 'passo', texto: 'Persistência e endpoints' },
      { forma: 'fim', texto: 'Documentar, publicar e medir' },
    ],
    descricao: 'Cada etapa apoia a seguinte.',
  },
  exemplo: {
    titulo: 'Regra de conclusão',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'public void Concluir()\n{\n    if (Status != StatusTarefa.EmAndamento)\n        throw new InvalidOperationException("Só conclui tarefa em andamento");\n    Status = StatusTarefa.Concluida;\n}',
    },
    comentarios: [
      { linha: 3, texto: 'Valida o estado atual.' },
      { linha: 5, texto: 'Muda o estado.' },
    ],
  },
  guiado: [
    prever(
      'O que ocorre?',
      'var t = new Tarefa(); // Status = Aberta\nt.Concluir();',
      ['InvalidOperationException', 'exceção', 'erro'],
      'Só se conclui uma tarefa em andamento.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Onde ficam as regras de negócio?',
      'No domínio ou no serviço de aplicação, com testes',
      [
        ['No endpoint, junto da conversão de JSON', 'O endpoint cuida do HTTP.'],
        ['No DbContext, junto das consultas ao banco', 'O contexto cuida da persistência.'],
      ],
      'Regras testáveis e isoladas.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual status HTTP indica conflito de estado, como concluir uma tarefa já concluída?',
      'PATCH /tarefas/1/status',
      ['409'],
      '409 Conflict.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Para que serve o README do projeto?',
      'Explicar como rodar, testar e usar a API',
      [
        ['Guardar as senhas de acesso ao banco de dados', 'Segredos não vão no README.'],
        ['Substituir os testes automatizados do projeto', 'Não substitui testes.'],
      ],
      'Porta de entrada do repositório.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva calcularFrete(peso, distancia): 5 + 0,5 por kg + 0,1 por km, arredondado para 2 casas; peso ou distância negativos devolvem -1.',
    'function calcularFrete(peso, distancia) {\n  // seu código aqui\n}',
    'function calcularFrete(peso, distancia) {\n  if (peso < 0 || distancia < 0) return -1;\n  return Math.round((5 + 0.5 * peso + 0.1 * distancia) * 100) / 100;\n}',
    'calcularFrete',
    [
      { argumentos: [10, 100], esperado: 20 },
      { argumentos: [0, 0], esperado: 5 },
      { argumentos: [-1, 5], esperado: -1 },
      { argumentos: [2, 5], esperado: 6.5 },
    ],
    ['Valide os negativos primeiro.', 'Some as três partes.'],
    'Regras de cálculo viram métodos testáveis.',
  ),
  rec: [
    associar(
      'Associe a etapa ao objetivo.',
      [
        ['Domínio', 'Modelar entidades e regras'],
        ['Testes', 'Proteger contra regressões'],
        ['Swagger', 'Documentar a API'],
        ['CI', 'Verificar a cada mudança'],
      ],
      'Etapas do projeto.',
    ),
    completar(
      'Complete o enum.',
      'enum StatusTarefa { Aberta, EmAndamento, ___ }',
      [{ aceitas: ['Concluida'], feedback: 'Estado final da tarefa.' }],
      'Completa o ciclo.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Resuma como construir a API de tarefas.',
    modelo:
      'Modelo o domínio com enums e regras, escrevo testes xUnit, persisto com EF Core, exponho endpoints com ASP.NET Core e injeção de dependências, trato erros com códigos HTTP, documento com Swagger e README e uso CI antes de publicar.',
    rubrica: ['Citou domínio e testes', 'Citou EF e endpoints', 'Citou documentação e CI'],
  },
  resumo: [
    'Domínio e regras primeiro.',
    'Testes protegem a evolução.',
    'Camadas, EF e DI organizam a API.',
    'README, CI e publicação fecham o projeto.',
  ],
  cards: [
    ['Primeiro passo?', 'Modelar o domínio.'],
    ['Conflito?', '409.'],
    ['Onde ficam as regras?', 'Domínio/serviço.'],
    ['Documentar?', 'Swagger e README.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: arquitetura, testes e CI.',
      'Bancos de Dados: modelo e migrações.',
      'Infraestrutura: Docker e deploy.',
    ],
    profissional: 'Uma API completa, testada e documentada é um excelente item de portfólio.',
  },
  extra: {
    contexto:
      'O projeto final junta tudo em uma **API de tarefas**: modelagem, validação, persistência, injeção de dependências, testes e documentação. É um portfólio completo de back-end em C#.',
    fundamentos:
      '**Escopo sugerido**\n- Entidade `Tarefa` (Id, Título, Descrição, Status, Prioridade, Criada em, Prazo) com **enums**.\n- **Endpoints:** `POST /tarefas`, `GET /tarefas?status=&pagina=`, `GET /tarefas/{id}`, `PUT /tarefas/{id}`, `PATCH /tarefas/{id}/concluir`, `DELETE /tarefas/{id}`.\n- **Regras:** título obrigatório (até 100 caracteres), prazo não pode estar no passado, tarefa concluída não volta a "aberta".\n\n**Arquitetura**\n1. **Domínio:** entidade e regras (métodos como `Concluir()` que validam).\n2. **Aplicação:** serviço com casos de uso e DTOs (records).\n3. **Infraestrutura:** EF Core (SQLite para começar), migrations.\n4. **Api:** controllers/minimal API, validação, `ProblemDetails`, Swagger.\n\n**Qualidade**\n- Testes **unitários** (domínio e serviço) e de **integração** (`WebApplicationFactory`).\n- **Logs** estruturados; tratamento global de erros.\n- Paginação e filtros eficientes (`AsNoTracking`, `Select`).\n- **Segredos** fora do repositório; `.gitignore`.\n\n**Passo a passo**\n1. Modelo e testes do domínio.\n2. Persistência.\n3. Endpoints e validação.\n4. Testes de integração.\n5. README com instruções, exemplos de requisição e decisões de arquitetura.\n\n**Extras:** autenticação JWT, Docker, CI no GitHub Actions.',
    casos:
      '**Caso 1 — regra no domínio.**\n`tarefa.Concluir()` lança erro se já estiver concluída; o serviço só chama o método.\n\n**Caso 2 — teste de integração.**\n`POST /tarefas` com título vazio devolve 400 com detalhes; com dados válidos, 201 e o `Location` da nova tarefa.\n\n**Caso 3 — README forte.**\nPassos `dotnet run`, exemplo `curl` e diagrama simples das camadas facilitam a avaliação do projeto.',
  },
});
