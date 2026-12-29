import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const an01 = montar({
  id: 'aspnet-legado.m01.a01',
  titulo: 'ASP.NET legado e Web Forms: páginas, controles e postback',
  objetivo:
    'Entender o que é o ASP.NET clássico, como funciona uma página Web Forms e o ciclo de vida de uma requisição com postback.',
  pre: ['csharp.m01.a01'],
  min: 40,
  diag: mc(
    'O que é um postback em Web Forms?',
    'A página enviar a si mesma ao servidor quando o usuário interage',
    [
      ['Um e-mail de confirmação', 'Postback é um ciclo da página, não e-mail.'],
      ['Uma cópia de segurança', 'Não tem relação com backup.'],
    ],
    'Postback = a página volta ao servidor.',
    0,
  ),
  simples: {
    titulo: 'Páginas com eventos, como no desktop',
    texto:
      'O **ASP.NET Web Forms** (.NET Framework) monta páginas `.aspx` com **controles de servidor** (`<asp:Button>`, `<asp:GridView>`) e um arquivo de código por trás (`.aspx.cs`, o *code-behind*). Você programa como em um aplicativo desktop: escreve o método do clique do botão (`Button1_Click`).\n\nPor baixo, cada clique faz a página inteira ir ao servidor (**postback**), o servidor executa o **ciclo de vida** da página e devolve o HTML novo. Para lembrar valores entre postbacks, o Web Forms usa o **ViewState**, um campo oculto na página.',
    essencial:
      'Web Forms: .aspx + code-behind, controles de servidor, eventos, postback e ViewState.',
    guiado:
      'Para entender uma página legada:\n1. Abra o .aspx e veja os controles.\n2. Abra o .aspx.cs e ache os eventos.\n3. Siga o ciclo: Init, Load, evento do controle, Render.\n4. Use IsPostBack para separar o primeiro acesso dos seguintes.',
    tecnico:
      'Eventos principais do ciclo: `Page_Init`, `Page_Load`, eventos de controle (como `Click`), `Page_PreRender` e `Render`. No primeiro acesso, `IsPostBack` é falso: carregue listas ali e não a cada postback. O ViewState pode ficar grande e pesar a página, por isso se desliga onde não é preciso (`EnableViewState="false"`). O Web Forms roda no .NET Framework, só no Windows/IIS.',
  },
  analogia: {
    titulo: 'Formulário em papel',
    texto:
      'Preencher uma ficha e entregar no balcão: a ficha inteira vai, o atendente responde e devolve a ficha atualizada. O ViewState é o que você anota na ficha para não esquecer.',
    limites: 'Na ficha de papel você só entrega o que mudou; no Web Forms a página inteira viaja.',
  },
  demo: {
    titulo: 'Primeiro acesso e postback',
    instrucoes: 'Execute e compare as duas listas de eventos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const ciclo = (post) => ["Init", "Load", post ? "Evento do controle" : null, "PreRender", "Render"].filter(Boolean);\nconsole.log(ciclo(false).join(" > "));\nconsole.log(ciclo(true).join(" > "));',
    },
  },
  tecnica: {
    titulo: 'Carregue só no primeiro acesso',
    texto:
      'Dentro de Page_Load, use if (!IsPostBack) para preencher listas e dados fixos. Assim você evita consultas repetidas a cada clique.',
  },
  diagrama: {
    titulo: 'Ciclo de uma requisição',
    nos: [
      { forma: 'inicio', texto: 'Usuário pede a página' },
      { forma: 'passo', texto: 'Init e Load' },
      { forma: 'decisao', texto: 'É postback?' },
      { forma: 'fim', texto: 'Sim: roda o evento do controle; sempre: PreRender e Render' },
    ],
    descricao: 'Cada requisição percorre o ciclo inteiro.',
  },
  exemplo: {
    titulo: 'Página com code-behind',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'protected void Page_Load(object sender, EventArgs e)\n{\n    if (!IsPostBack)\n    {\n        gridClientes.DataSource = Repositorio.ListarClientes();\n        gridClientes.DataBind();\n    }\n}\n\nprotected void btnSalvar_Click(object sender, EventArgs e)\n{\n    lblMensagem.Text = "Salvo!";\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Executa a cada requisição.' },
      { linha: 3, texto: 'Só no primeiro acesso, não no postback.' },
      { linha: 5, texto: 'DataBind liga os dados ao controle.' },
      { linha: 10, texto: 'Método do clique do botão (evento do servidor).' },
    ],
  },
  extra: {
    contexto:
      'Muitos sistemas internos de grandes empresas ainda rodam em Web Forms. Quem o entende consegue manter, corrigir e planejar a migração.',
    fundamentos:
      '**.aspx:** a página com controles.\n\n**Code-behind:** o C# da página.\n\n**Postback:** a página volta ao servidor.\n\n**ViewState:** estado guardado em campo oculto.\n\n**IIS:** servidor web do Windows.',
    casos:
      '**Caso 1: tela de cadastro antiga.** Botões e grids de servidor.\n\n**Caso 2: página lenta.** ViewState gigante.\n\n**Caso 3: lista que reinicia.** Faltou IsPostBack.',
  },
  guiado: [
    mc(
      'Para que serve IsPostBack?',
      'Saber se a página está voltando ao servidor ou é o primeiro acesso',
      [
        ['Verificar a conexão com o banco', 'Não é sobre banco.'],
        ['Enviar e-mail', 'Não envia nada.'],
      ],
      'Primeiro acesso x postback.',
      0,
    ),
    mc(
      'O que é o code-behind?',
      'O arquivo C# ligado à página .aspx',
      [
        ['Um backup do banco', 'Não é backup.'],
        ['O servidor IIS', 'O IIS é o servidor.'],
      ],
      '.aspx.cs.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const ciclo = (post) => ["Init", "Load", post ? "Evento" : null, "Render"].filter(Boolean);\nconsole.log(ciclo(true).join(">"));',
      ['Init>Load>Evento>Render'],
      'No postback o evento entra na lista.',
      [{ resposta: 'Init>Load>Render', feedback: 'Isso é o primeiro acesso.' }],
      [],
      'javascript',
    ),
    mc(
      'Onde o Web Forms guarda o estado da página entre postbacks?',
      'No ViewState, um campo oculto',
      [
        ['No banco de dados', 'O padrão é a própria página.'],
        ['No navegador, em cookies sempre', 'O ViewState vai no HTML.'],
      ],
      'ViewState.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva cicloDaPagina(ehPostBack): devolva a lista de eventos executados, nesta ordem: "Init", "Load", depois "Evento" (só se ehPostBack for verdadeiro), "PreRender" e "Render".',
    'function cicloDaPagina(ehPostBack) {\n  // seu código aqui\n}\n',
    'function cicloDaPagina(ehPostBack) {\n  const eventos = ["Init", "Load"];\n  if (ehPostBack) eventos.push("Evento");\n  eventos.push("PreRender", "Render");\n  return eventos;\n}\n',
    'cicloDaPagina',
    [
      { argumentos: [false], esperado: ['Init', 'Load', 'PreRender', 'Render'] },
      { argumentos: [true], esperado: ['Init', 'Load', 'Evento', 'PreRender', 'Render'] },
    ],
    [
      'Comece com a lista ["Init", "Load"].',
      'Acrescente "Evento" só no postback.',
      'Termine com "PreRender" e "Render".',
    ],
    'É a diferença entre o primeiro acesso e o postback.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Code-behind', 'C# por trás da página .aspx'],
        ['Postback', 'A página volta ao servidor'],
        ['ViewState', 'Estado guardado em campo oculto'],
        ['IIS', 'Servidor web do Windows'],
      ],
      'Vocabulário do Web Forms.',
    ),
    completar(
      'Complete: executar só no primeiro acesso.',
      'if (!___)',
      [{ aceitas: ['IsPostBack'] }],
      'IsPostBack é falso no primeiro acesso.',
      'csharp',
    ),
  ],
  explique: {
    enunciado:
      'Explique o que acontece quando o usuário clica em um botão em uma página Web Forms.',
    modelo:
      'A página inteira é enviada ao servidor (postback). O servidor executa o ciclo de vida: Init, Load, o evento do botão, PreRender e Render, e devolve o HTML atualizado. O estado dos controles viaja no ViewState.',
    rubrica: [
      'Citou o postback da página',
      'Citou o ciclo ou o evento do botão',
      'Mencionou ViewState ou HTML devolvido',
    ],
  },
  resumo: [
    'Web Forms: .aspx + code-behind.',
    'Cada interação gera um postback.',
    'IsPostBack separa o primeiro acesso.',
    'ViewState guarda estado, mas pesa.',
  ],
  cards: [
    ['O que é Web Forms?', 'Modelo do ASP.NET com controles de servidor e eventos.'],
    ['O que é postback?', 'A página volta ao servidor.'],
    ['Para que serve IsPostBack?', 'Distinguir primeiro acesso de postback.'],
    ['O que é ViewState?', 'Estado da página em campo oculto.'],
  ],
  conexoes: {
    disciplinas: [
      'C#: classes e eventos.',
      'Web: HTML e requisições.',
      'Engenharia de Software: manutenção de legado.',
    ],
    profissional: 'Sistemas internos antigos ainda são Web Forms.',
  },
});
