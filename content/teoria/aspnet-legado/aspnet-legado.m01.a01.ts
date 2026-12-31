import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'aspnet-legado.m01.a01',
  resumo:
    'ASP.NET Web Forms: páginas .aspx e code-behind, controles de servidor, ciclo de vida da página, postback, IsPostBack, ViewState, eventos, controles de dados, UpdatePanel e como manter sistemas legados com segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é o Web Forms',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **ASP.NET Web Forms** foi lançado em 2002 com a promessa de tornar a web parecida com o desktop: você arrasta **controles** (botões, caixas de texto, grades) para uma página `.aspx`, escreve **eventos** como `Button_Click` em C# e o framework cuida do HTML. Roda no **.NET Framework** (somente Windows, servidor IIS). Está em manutenção, não recebe novidades, mas milhares de sistemas internos de empresas ainda o usam, e quem trabalha em TI corporativa encontra essas páginas com frequência.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um **formulário em papel preenchido pelo correio**: o servidor envia o formulário, você preenche, devolve inteiro (postback) e o servidor devolve o formulário novamente, já com suas respostas marcadas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<%@ Page Language="C#" CodeBehind="Clientes.aspx.cs" Inherits="Sistema.Clientes" %>\n<html>\n<body>\n  <form id="form1" runat="server">\n    <asp:TextBox ID="txtNome" runat="server" />\n    <asp:Button ID="btnBuscar" runat="server" Text="Buscar" OnClick="btnBuscar_Click" />\n    <asp:GridView ID="grid" runat="server" AutoGenerateColumns="true" />\n  </form>\n</body>\n</html>',
              legenda:
                'A tag `runat="server"` indica que o controle existe também no servidor, onde o C# pode manipulá-lo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public partial class Clientes : System.Web.UI.Page\n{\n    protected void Page_Load(object sender, EventArgs e)\n    {\n        if (!IsPostBack)                       // só no primeiro acesso\n            Carregar("");\n    }\n\n    protected void btnBuscar_Click(object sender, EventArgs e)\n    {\n        Carregar(txtNome.Text);\n    }\n\n    private void Carregar(string filtro)\n    {\n        grid.DataSource = Repositorio.Buscar(filtro);\n        grid.DataBind();\n    }\n}',
              legenda:
                'O arquivo **code-behind** (`.aspx.cs`) guarda a lógica; o `.aspx`, a estrutura visual.',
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
          titulo: 'Peças do Web Forms',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função'],
              linhas: [
                ['`.aspx`', 'página com marcação e controles'],
                ['`.aspx.cs` (code-behind)', 'eventos e lógica em C#'],
                ['`.aspx.designer.cs`', 'declarações geradas dos controles (não edite)'],
                ['`.master` (Master Page)', 'layout compartilhado com cabeçalho e menu'],
                ['`.ascx` (User Control)', 'bloco de interface reutilizável'],
                ['`.ashx` / `.asmx`', 'manipuladores HTTP e web services antigos'],
                ['`Global.asax`', 'eventos da aplicação (início, erro, sessão)'],
                ['`Web.config`', 'configuração da aplicação'],
              ],
            },
          ],
        },
        {
          titulo: 'Ciclo de vida da página',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada requisição recria a página inteira. A ordem dos eventos importa, porque é nela que você sabe **quando** pode ler valores, preencher controles e tratar cliques.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Evento', 'Uso típico'],
              linhas: [
                ['1', '`Page_PreInit`', 'trocar tema ou master dinamicamente'],
                ['2', '`Page_Init`', 'os controles existem, sem estado ainda'],
                ['3', '`Page_Load`', 'carregar dados (com `IsPostBack`)'],
                [
                  '4',
                  'eventos de controle (`Click`, `SelectedIndexChanged`)',
                  'tratar a ação do usuário',
                ],
                ['5', '`Page_PreRender`', 'últimos ajustes antes de gerar o HTML'],
                ['6', '`Render` e `Page_Unload`', 'HTML enviado; liberar recursos'],
              ],
              legenda: 'O evento de clique roda **depois** do `Page_Load` na mesma requisição.',
            },
          ],
        },
        {
          titulo: 'Postback e ViewState',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **postback** é o envio do formulário de volta para a mesma página. Para que os controles "lembrem" os valores, o Web Forms grava o estado em um campo oculto chamado **ViewState**, enviado ao navegador e devolvido a cada postback. É prático, mas pode ficar **muito grande** e deixar a página lenta.',
            },
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<!-- trecho gerado no navegador -->\n<input type="hidden" name="__VIEWSTATE" value="/wEPDwUKLTk2NTY3..." />\n<input type="hidden" name="__EVENTVALIDATION" value="/wEdAAL..." />',
              legenda:
                '`__EVENTVALIDATION` ajuda a barrar valores que não existiam na página original.',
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
          titulo: 'Lendo e alterando uma página antiga',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Abra o `.aspx` e o `.aspx.cs` lado a lado',
                  texto:
                    'Identifique os controles com `runat="server"` e os eventos ligados (`OnClick`).',
                },
                {
                  titulo: 'Siga o fluxo pelo ciclo de vida',
                  texto: 'Descubra o que ocorre em `Page_Load` e em cada evento.',
                },
                {
                  titulo: 'Procure acessos a dados',
                  texto:
                    'Consultas dentro do code-behind são comuns; observe se há concatenação de SQL.',
                },
                {
                  titulo: 'Verifique o ViewState e a Session',
                  texto: 'Veja o que é guardado e o quanto pesa.',
                },
                {
                  titulo: 'Altere pouco e teste o fluxo completo',
                  texto: 'Primeiro acesso, postback e o caso de erro.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Um padrão seguro de carregamento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'protected void Page_Load(object sender, EventArgs e)\n{\n    if (IsPostBack) return;                    // não recarrega nos cliques\n\n    ddlStatus.DataSource = Enum.GetNames(typeof(StatusChamado));\n    ddlStatus.DataBind();\n    gridChamados.DataSource = Servico.ListarAbertos();\n    gridChamados.DataBind();\n}\n\nprotected void gridChamados_RowCommand(object sender, GridViewCommandEventArgs e)\n{\n    if (e.CommandName == "Fechar")\n    {\n        int id = Convert.ToInt32(e.CommandArgument);\n        Servico.Fechar(id);\n        Response.Redirect(Request.RawUrl);     // evita reenvio ao atualizar a página\n    }\n}',
              legenda:
                '`Response.Redirect` após uma ação evita que F5 repita a operação (padrão Post-Redirect-Get).',
            },
          ],
        },
        {
          titulo: 'Reduzindo o ViewState',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'html',
              fonte:
                '<asp:GridView ID="grid" runat="server" EnableViewState="false" />\n<%@ Page EnableViewState="false" %>',
              legenda:
                'Desligue o ViewState de controles que são repreenchidos a cada requisição, como grades só de leitura.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em suporte e desenvolvimento corporativo, você raramente cria Web Forms novos; **lê, depura e mantém** os existentes: corrige um botão, ajusta uma consulta, descobre por que a página demora. Saber o ciclo de vida, o `IsPostBack` e o ViewState evita os erros mais comuns e permite diagnosticar lentidão (páginas de 2 MB por causa de ViewState) e comportamentos estranhos, como dados que "voltam" ao valor antigo.',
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
                '**Esquecer `IsPostBack`:** a lista é recarregada a cada clique e apaga o que o usuário digitou ou selecionou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Editar o `.designer.cs`:** o arquivo é regenerado e perde suas mudanças.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ler controles no momento errado:** valores digitados só estão disponíveis depois do `Page_Init`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**ViewState gigante:** grades com milhares de linhas deixam a página pesada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Lógica de negócio e SQL no code-behind:** dificulta testes e reaproveitamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reenvio ao atualizar a página (F5)** repetindo gravações: use redirecionamento após a ação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só na validação do navegador:** valide também no servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Não desative `ValidateRequest`/`EventValidation` por conveniência:** são camadas de proteção contra XSS e adulteração de formulário.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de cadastro "esquecia" o filtro escolhido sempre que o usuário clicava em Buscar. O motivo: `Page_Load` repreenchia o `DropDownList` sem `IsPostBack`, descartando a seleção antes do evento de clique rodar. A correção foi uma linha (`if (!IsPostBack)`), mas achá-la exigiu entender a **ordem do ciclo de vida**: o `Page_Load` roda antes do clique.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o Web Forms simula o desktop',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A web é **sem estado**: cada requisição é independente. O Web Forms cria a ilusão de estado reconstruindo a árvore de controles a cada requisição, restaurando seus valores a partir do ViewState e dos dados enviados no formulário, e então disparando os eventos correspondentes ao que o usuário fez. É um modelo poderoso para quem vinha do desktop, mas oculta o HTTP: o desenvolvedor raramente vê URL, verbos ou HTML, o que gera páginas pesadas, difíceis de testar e com URLs pouco amigáveis. Esse custo é a principal razão pela qual o ecossistema migrou para o MVC e depois para o ASP.NET Core.',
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
                ['`.aspx` + code-behind', 'marcação + lógica em C#'],
                ['Postback', 'página enviada de volta a si mesma'],
                ['`IsPostBack`', 'distingue o primeiro acesso'],
                ['ViewState', 'estado em campo oculto'],
                ['Ciclo de vida', 'Init, Load, eventos, PreRender, Render'],
                ['Master Page', 'layout compartilhado'],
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
                  'Para que serve o `IsPostBack`?',
                  'saber se é o primeiro acesso ou um retorno do formulário',
                ],
                ['O que é o ViewState?', 'estado dos controles guardado em campo oculto'],
                ['O evento de clique roda antes ou depois do `Page_Load`?', 'depois'],
                ['Por que não editar o `.designer.cs`?', 'ele é regenerado automaticamente'],
                ['Como evitar reenvio com F5?', 'redirecionar após a ação (Post-Redirect-Get)'],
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
                'Próxima aula: **ASP.NET MVC clássico: controller, view e rotas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
