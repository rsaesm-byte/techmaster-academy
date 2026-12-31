import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'aspnet-legado.m01.a02',
  resumo:
    'ASP.NET MVC clássico (.NET Framework): padrão MVC, controllers e actions, views Razor, models, rotas, RouteConfig, model binding, filtros, validação e diferenças em relação ao Web Forms e ao ASP.NET Core.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Três papéis bem separados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ASP.NET MVC** (2009 em diante, ainda no .NET Framework) trouxe de volta o HTTP ao primeiro plano e separou a aplicação em três papéis: **Model** (dados e regras), **View** (a tela, em Razor) e **Controller** (recebe a requisição, chama o modelo e escolhe a view). A URL passa a ser **amigável** (`/Clientes/Detalhes/5`) e o código fica mais fácil de testar. Ainda é comum em sistemas corporativos que não foram migrados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **restaurante**: o cliente (navegador) faz o pedido ao **garçom** (controller), que consulta a **cozinha** (model) e serve o prato na **apresentação** adequada (view). Cada um cuida de uma coisa.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class ClientesController : Controller\n{\n    private readonly ClienteServico _servico = new ClienteServico();\n\n    // GET /Clientes\n    public ActionResult Index() => View(_servico.Listar());\n\n    // GET /Clientes/Detalhes/5\n    public ActionResult Detalhes(int id)\n    {\n        var cliente = _servico.Buscar(id);\n        if (cliente == null) return HttpNotFound();\n        return View(cliente);\n    }\n}',
              legenda:
                'Os métodos públicos do controller são as **actions**; `View(modelo)` renderiza a view com o modelo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '@model IEnumerable<Sistema.Models.Cliente>\n<h2>Clientes</h2>\n<table>\n@foreach (var c in Model)\n{\n    <tr>\n        <td>@c.Nome</td>\n        <td>@Html.ActionLink("Detalhes", "Detalhes", new { id = c.Id })</td>\n    </tr>\n}\n</table>',
              legenda:
                'Na view Razor, `@` alterna entre HTML e C#, e `@c.Nome` já faz a **codificação HTML** (proteção contra XSS).',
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
          titulo: 'Rotas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// App_Start/RouteConfig.cs\npublic static void RegisterRoutes(RouteCollection routes)\n{\n    routes.IgnoreRoute("{resource}.axd/{*pathInfo}");\n    routes.MapRoute(\n        name: "Default",\n        url: "{controller}/{action}/{id}",\n        defaults: new { controller = "Home", action = "Index", id = UrlParameter.Optional });\n}',
              legenda:
                'A URL `/Clientes/Detalhes/5` vira controller `Clientes`, action `Detalhes`, parâmetro `id = 5`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['URL', 'Controller', 'Action', 'id'],
              linhas: [
                ['`/`', 'Home', 'Index', '—'],
                ['`/Clientes`', 'Clientes', 'Index', '—'],
                ['`/Clientes/Detalhes/5`', 'Clientes', 'Detalhes', '5'],
                ['`/Pedidos/Novo`', 'Pedidos', 'Novo', '—'],
              ],
              legenda:
                'A **primeira** rota que combinar vence; por isso rotas específicas vêm antes da padrão.',
            },
          ],
        },
        {
          titulo: 'Retornos de uma action',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Retorno', 'Resultado'],
              linhas: [
                ['`View()`', 'HTML renderizado'],
                ['`RedirectToAction("Index")`', 'redireciona (302)'],
                ['`Json(obj, JsonRequestBehavior.AllowGet)`', 'dados em JSON'],
                ['`HttpNotFound()`', '404'],
                ['`new HttpStatusCodeResult(400)`', 'status personalizado'],
                ['`File(...)`', 'download de arquivo'],
                ['`PartialView()`', 'trecho de HTML (AJAX)'],
              ],
            },
          ],
        },
        {
          titulo: 'Model binding e validação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Cliente\n{\n    public int Id { get; set; }\n    [Required(ErrorMessage = "Informe o nome")]\n    [StringLength(100)]\n    public string Nome { get; set; }\n    [EmailAddress]\n    public string Email { get; set; }\n}\n\n[HttpPost]\n[ValidateAntiForgeryToken]\npublic ActionResult Criar(Cliente cliente)       // model binding preenche o objeto\n{\n    if (!ModelState.IsValid) return View(cliente);   // reexibe com as mensagens\n    _servico.Salvar(cliente);\n    return RedirectToAction("Index");\n}',
              legenda:
                'O **model binding** converte os campos do formulário em um objeto; `ModelState` guarda os erros de validação.',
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
          titulo: 'Seguindo uma requisição',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'A URL chega', texto: '`/Clientes/Detalhes/5`.' },
                {
                  titulo: 'As rotas escolhem controller e action',
                  texto: '`ClientesController.Detalhes(5)`.',
                },
                {
                  titulo: 'O model binding preenche os parâmetros',
                  texto: '`id = 5` vem da rota; formulários vêm do corpo.',
                },
                {
                  titulo: 'A action executa e escolhe o resultado',
                  texto: 'Chama o serviço e devolve `View(cliente)`.',
                },
                { titulo: 'A view Razor gera o HTML', texto: '`Views/Clientes/Detalhes.cshtml`.' },
                {
                  titulo: 'A resposta volta ao navegador',
                  texto: 'Passando pelos filtros de saída.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Formulário completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '@model Sistema.Models.Cliente\n@using (Html.BeginForm("Criar", "Clientes", FormMethod.Post))\n{\n    @Html.AntiForgeryToken()\n    @Html.LabelFor(m => m.Nome)\n    @Html.TextBoxFor(m => m.Nome)\n    @Html.ValidationMessageFor(m => m.Nome)\n    <input type="submit" value="Salvar" />\n}',
              legenda:
                'Os *helpers* `...For` ligam os campos às propriedades do modelo e exibem os erros de validação.',
            },
          ],
        },
        {
          titulo: 'Filtros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '[Authorize(Roles = "Suporte")]\npublic class ChamadosController : Controller\n{\n    [OutputCache(Duration = 60)]\n    public ActionResult Resumo() => View();\n}\n\npublic class LogAttribute : ActionFilterAttribute\n{\n    public override void OnActionExecuting(ActionExecutingContext ctx)\n        => Logger.Info("Executando " + ctx.ActionDescriptor.ActionName);\n}',
              legenda:
                'Filtros aplicam comportamentos transversais (autenticação, cache, log) sem repetir código.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O MVC clássico é a "ponte" entre o Web Forms e o ASP.NET Core: se você sabe MVC clássico, aprende o Core em poucos dias, pois controllers, views Razor, rotas e model binding são conceitualmente os mesmos. Em manutenção de sistemas, o dia a dia é ler controllers, achar a view correspondente e ajustar o modelo, geralmente com bastante lógica dentro das actions que precisa ser extraída para serviços.',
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
                '**Controller gordo:** regras de negócio e SQL na action. Extraia para classes de serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `[ValidateAntiForgeryToken]`** em POSTs: abre espaço para CSRF.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `@Html.Raw` com dados do usuário:** desativa a codificação e permite XSS.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Over-posting:** receber a entidade inteira (`Cliente`) permite que o usuário envie campos como `EhAdmin`. Use `[Bind]` ou um ViewModel.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Passar muitos dados por `ViewBag`:** perde a checagem de tipos; prefira ViewModels.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Rotas ambíguas:** duas rotas que casam com a mesma URL.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Retornar JSON com `AllowGet` sem pensar** em dados sensíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Valide no servidor sempre:** atributos como `[Required]` protegem de verdade só porque `ModelState` é checado no servidor.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma tela de edição de perfil, o modelo era a própria entidade `Usuario`, que tinha o campo `Perfil` (admin ou comum). Um usuário curioso adicionou `Perfil=admin` ao formulário pelo navegador e o model binding gravou o valor. O erro clássico de **over-posting** foi corrigido com um `PerfilViewModel` com apenas os campos editáveis, e com a regra: **a view nunca recebe nem devolve a entidade do banco**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pipeline do MVC',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A requisição passa pelo IIS, pelo módulo de roteamento (`UrlRoutingModule`), é entregue ao `MvcHandler`, que cria o controller por uma **fábrica** (`ControllerFactory`), seleciona a action, executa os **filtros** (autorização, ação, resultado, exceção), faz o **model binding**, roda o método e executa o `ActionResult` devolvido, que renderiza a view pelo **motor Razor**. Em MVC clássico, o controller é criado a cada requisição, e a injeção de dependências exige configuração extra (um `DependencyResolver`). No ASP.NET Core, tudo isso foi reescrito com um pipeline de middlewares e DI embutida.',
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
                ['MVC', 'Model, View, Controller'],
                ['Rota padrão', '`{controller}/{action}/{id}`'],
                ['Razor', '`@` mistura C# e HTML'],
                ['Model binding', 'formulário vira objeto'],
                ['`ModelState`', 'erros de validação'],
                ['Segurança', 'AntiForgery, ViewModels, sem `Html.Raw`'],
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
                  'Qual a função do controller?',
                  'receber a requisição, usar o modelo e escolher a view',
                ],
                [
                  'Como `/Clientes/Detalhes/5` é interpretado?',
                  'controller Clientes, action Detalhes, id 5',
                ],
                ['O que é over-posting?', 'o usuário enviar campos que não deveria alterar'],
                ['Para que serve o AntiForgeryToken?', 'proteger contra CSRF'],
                ['Como evitar over-posting?', 'usar ViewModels ou `[Bind]`'],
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
                'Próxima aula: **Estado e configuração: Session, Web.config e transformações**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
