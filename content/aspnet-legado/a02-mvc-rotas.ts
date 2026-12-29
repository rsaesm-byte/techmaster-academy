import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const an02 = montar({
  id: 'aspnet-legado.m01.a02',
  titulo: 'ASP.NET MVC clássico: controller, view e rotas',
  objetivo:
    'Entender o padrão MVC do ASP.NET MVC 5, como uma URL vira controller e action e o papel do Razor.',
  pre: ['aspnet-legado.m01.a01'],
  min: 45,
  diag: mc(
    'No MVC, quem recebe a requisição e decide o que responder?',
    'O controller',
    [
      ['A view', 'A view só desenha a resposta.'],
      ['O model', 'O model representa os dados e regras.'],
    ],
    'Controller decide.',
    0,
  ),
  simples: {
    titulo: 'Três papéis bem separados',
    texto:
      'No **ASP.NET MVC** (versão clássica, .NET Framework) a aplicação é dividida em:\n- **Model:** os dados e as regras de negócio.\n- **View:** o HTML (arquivos `.cshtml` com **Razor**).\n- **Controller:** recebe a requisição, chama o model e escolhe a view.\n\nA **rota** transforma a URL em controller e action. O padrão é `{controller}/{action}/{id}`: a URL `/Clientes/Detalhes/5` chama `ClientesController.Detalhes(5)`. Se faltar parte, valem os padrões: `Home` e `Index`.',
    essencial: 'Rota liga URL a controller e action. O controller usa o model e devolve uma view.',
    guiado:
      'Ao seguir uma requisição:\n1. Veja a rota que casa com a URL.\n2. Abra o controller e a action.\n3. Veja o model que ela monta.\n4. Abra a view .cshtml correspondente.',
    tecnico:
      'O Razor mistura HTML e C# com `@`: `@Model.Nome`. As actions devolvem `ActionResult` (`View()`, `RedirectToAction()`, `Json()`). O **model binding** converte dados da URL e do formulário em parâmetros e objetos. `[HttpPost]` restringe a action ao método POST, e `[ValidateAntiForgeryToken]` protege contra CSRF. Comparado ao Web Forms, o MVC dá controle total do HTML e é mais fácil de testar.',
  },
  analogia: {
    titulo: 'Restaurante',
    texto:
      'O garçom (controller) recebe o pedido, a cozinha (model) prepara e o prato (view) é montado para o cliente. A rota é o cardápio que liga o pedido à ação certa.',
    limites:
      'No restaurante o prato vai direto à mesa; no MVC o controller escolhe qual view mostrar.',
  },
  demo: {
    titulo: 'Resolvendo uma URL',
    instrucoes: 'Execute e troque a URL.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const url = "/Clientes/Detalhes/5";\nconst [controller = "Home", action = "Index", id = null] = url.split("/").filter(Boolean);\nconsole.log(controller, action, id);',
    },
  },
  tecnica: {
    titulo: 'Controller fino',
    texto:
      'Mantenha o controller só com a coordenação. Regras de negócio e acesso a dados ficam em classes de serviço, o que facilita testar e migrar.',
  },
  diagrama: {
    titulo: 'Da URL à tela',
    nos: [
      { forma: 'inicio', texto: 'URL chega ao IIS' },
      { forma: 'passo', texto: 'Rota escolhe controller e action' },
      { forma: 'passo', texto: 'Controller monta o model' },
      { forma: 'fim', texto: 'View Razor gera o HTML' },
    ],
    descricao: 'Cada papel tem uma função.',
  },
  exemplo: {
    titulo: 'Controller e view',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'public class ClientesController : Controller\n{\n    public ActionResult Detalhes(int id)\n    {\n        var cliente = _servico.Buscar(id);\n        if (cliente == null) return HttpNotFound();\n        return View(cliente);\n    }\n}\n// Detalhes.cshtml: <h1>@Model.Nome</h1>',
    },
    comentarios: [
      { linha: 1, texto: 'O nome termina em Controller.' },
      { linha: 3, texto: 'id vem da rota (/Clientes/Detalhes/5).' },
      { linha: 6, texto: 'Cliente inexistente: 404.' },
      { linha: 7, texto: 'Entrega o model para a view.' },
      { linha: 10, texto: 'Razor mostra o dado do model.' },
    ],
  },
  extra: {
    contexto:
      'Aplicações MVC 5 são comuns em empresas e costumam ser o primeiro passo da modernização de Web Forms.',
    fundamentos:
      '**Model / View / Controller:** os três papéis.\n\n**Rota:** URL para controller e action.\n\n**Razor:** HTML com C# usando @.\n\n**Model binding:** dados da requisição viram objetos.',
    casos:
      '**Caso 1: lista de clientes.** Index devolve a lista.\n\n**Caso 2: formulário.** GET mostra, POST grava.\n\n**Caso 3: API simples.** Json() para o front-end.',
  },
  guiado: [
    mc(
      'Qual controller e action atendem /Pedidos/Editar/7?',
      'PedidosController.Editar(7)',
      [
        ['EditarController.Pedidos(7)', 'Os papéis estão invertidos.'],
        ['HomeController.Index(7)', 'Home/Index é só o padrão quando faltam partes.'],
      ],
      'Controller/Action/Id.',
      0,
    ),
    mc(
      'O que o Razor permite?',
      'Misturar HTML e C# na view',
      [
        ['Acessar o banco direto na rota', 'Razor é a camada de visão.'],
        ['Compilar o JavaScript', 'Não faz isso.'],
      ],
      '@ marca o C#.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const url = "/Pedidos";\nconst [c = "Home", a = "Index", id = null] = url.split("/").filter(Boolean);\nconsole.log(c, a, id);',
      ['Pedidos Index null'],
      'Faltou a action e o id: valem os padrões.',
      [
        {
          resposta: 'Pedidos undefined undefined',
          feedback: 'Os padrões preenchem os valores faltantes.',
        },
      ],
      [],
      'javascript',
    ),
    mc(
      'Para que serve [ValidateAntiForgeryToken]?',
      'Proteger contra CSRF',
      [
        ['Acelerar a página', 'Não é desempenho.'],
        ['Criptografar o banco', 'Não é banco.'],
      ],
      'Anti-CSRF.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva resolverRota(url): a rota padrão é /{controller}/{action}/{id}. Devolva { controller, action, id }. Se faltar controller use "Home", se faltar action use "Index", se faltar id use null. Ignore barras repetidas e a barra final.',
    'function resolverRota(url) {\n  // seu código aqui\n}\n',
    'function resolverRota(url) {\n  const partes = url.split("/").filter(Boolean);\n  return { controller: partes[0] ?? "Home", action: partes[1] ?? "Index", id: partes[2] ?? null };\n}\n',
    'resolverRota',
    [
      { argumentos: ['/'], esperado: { controller: 'Home', action: 'Index', id: null } },
      {
        argumentos: ['/Clientes'],
        esperado: { controller: 'Clientes', action: 'Index', id: null },
      },
      {
        argumentos: ['/Clientes/Detalhes'],
        esperado: { controller: 'Clientes', action: 'Detalhes', id: null },
      },
      {
        argumentos: ['/Clientes/Detalhes/5'],
        esperado: { controller: 'Clientes', action: 'Detalhes', id: '5' },
      },
      {
        argumentos: ['//Pedidos//Editar/7/'],
        esperado: { controller: 'Pedidos', action: 'Editar', id: '7' },
      },
    ],
    [
      'Quebre a URL com split("/") e remova os vazios com filter(Boolean).',
      'Use ?? para o valor padrão de cada parte.',
      'O id padrão é null, não "Index".',
    ],
    'É a ideia da tabela de rotas do ASP.NET MVC.',
  ),
  rec: [
    associar(
      'Associe o papel à responsabilidade.',
      [
        ['Model', 'Dados e regras de negócio'],
        ['View', 'HTML da resposta'],
        ['Controller', 'Recebe a requisição e decide'],
        ['Rota', 'Liga a URL à action'],
      ],
      'Papéis do MVC.',
    ),
    completar(
      'Complete: devolver a view com o model.',
      'return ___(cliente);',
      [{ aceitas: ['View'] }],
      'View(model) renderiza a view.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre Web Forms e MVC.',
    modelo:
      'No Web Forms a página tem controles de servidor, eventos e ViewState, e o framework esconde o HTML. No MVC há separação entre model, view e controller, a URL é mapeada por rotas e o desenvolvedor controla o HTML, o que facilita testes e a evolução do código.',
    rubrica: [
      'Citou controles e eventos do Web Forms',
      'Citou model, view e controller',
      'Falou em controle do HTML ou testabilidade',
    ],
  },
  resumo: [
    'MVC separa model, view e controller.',
    'Rota: /Controller/Action/Id.',
    'Razor mistura HTML e C#.',
    'Mantenha o controller fino.',
  ],
  cards: [
    ['O que a rota faz?', 'Liga a URL a controller e action.'],
    ['O que é Razor?', 'HTML com C# usando @.'],
    ['O que é model binding?', 'Dados da requisição viram objetos.'],
    ['Por que controller fino?', 'Facilita testes e migração.'],
  ],
  conexoes: {
    disciplinas: [
      'C#: classes e herança.',
      'Web: URL e HTTP.',
      'FastAPI e APIs: rotas em outro framework.',
    ],
    profissional: 'MVC 5 é o degrau entre Web Forms e o ASP.NET Core.',
  },
});
