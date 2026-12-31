import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'aspnet-legado.m01.a03',
  resumo:
    'ASP.NET legado: estado com Session, Application, Cookies, Cache e ViewState, Web.config, appSettings, connectionStrings, transformações de configuração por ambiente, erros customizados, segurança e armadilhas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Onde guardar o que não pode se perder',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Como o HTTP é **sem estado**, o ASP.NET oferece vários lugares para guardar informação entre requisições, cada um com escopo e custo diferentes. A **configuração** da aplicação (conexões, chaves, regras de segurança) vive no **Web.config**, e as **transformações** adaptam esse arquivo para cada ambiente (desenvolvimento, homologação, produção).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Cookie** é uma ficha que você leva no bolso; **Session** é um armário com seu nome no servidor; **Application/Cache** é o quadro de avisos comum a todos; **ViewState** é o recado preso na própria página. Cada um serve a um propósito.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'Escopo', 'Onde fica', 'Observação'],
              linhas: [
                ['`ViewState`', 'uma página', 'campo oculto no navegador', 'pesa na página'],
                ['`Cookie`', 'um navegador', 'cliente', 'nunca guarde segredos'],
                [
                  '`Session`',
                  'um usuário',
                  'memória do servidor (padrão)',
                  'expira por inatividade',
                ],
                ['`Application`', 'todos os usuários', 'memória do servidor', 'precisa de `Lock`'],
                [
                  '`Cache`',
                  'todos, com expiração',
                  'memória do servidor',
                  'sai sozinho quando falta memória',
                ],
                [
                  '`TempData` (MVC)',
                  'próxima requisição',
                  'sessão',
                  'ideal para mensagens após redirect',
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
          titulo: 'Session e cookies',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// gravar e ler da sessão\nSession["usuario"] = usuario.Nome;\nstring nome = Session["usuario"] as string;       // pode ser null: sessão expirou!\n\n// encerrar\nSession.Abandon();\n\n// cookie com proteção\nvar cookie = new HttpCookie("tema", "escuro")\n{\n    HttpOnly = true,                              // JavaScript não lê\n    Secure = true,                                // só HTTPS\n    Expires = DateTime.Now.AddDays(30)\n};\nResponse.Cookies.Add(cookie);',
              legenda:
                'A sessão usa um cookie com o identificador (`ASP.NET_SessionId`); os dados ficam no servidor.',
            },
          ],
        },
        {
          titulo: 'O Web.config',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '<configuration>\n  <appSettings>\n    <add key="LimiteTentativas" value="5" />\n  </appSettings>\n  <connectionStrings>\n    <add name="Banco" connectionString="Server=srv01;Database=Chamados;Integrated Security=true"\n         providerName="System.Data.SqlClient" />\n  </connectionStrings>\n  <system.web>\n    <compilation debug="false" targetFramework="4.8" />\n    <sessionState mode="InProc" timeout="20" />\n    <customErrors mode="RemoteOnly" defaultRedirect="~/Erro" />\n    <httpRuntime maxRequestLength="4096" />\n  </system.web>\n</configuration>',
              legenda:
                'Lido com `ConfigurationManager.AppSettings["LimiteTentativas"]` e `ConfigurationManager.ConnectionStrings["Banco"]`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Seção', 'Função'],
              linhas: [
                ['`appSettings`', 'chaves e valores simples'],
                ['`connectionStrings`', 'conexões com bancos'],
                ['`system.web`', 'sessão, autenticação, erros, compilação'],
                ['`system.webServer`', 'configurações do IIS (módulos, regras de reescrita)'],
                ['`runtime/assemblyBinding`', 'redirecionamento de versões de DLLs'],
              ],
            },
          ],
        },
        {
          titulo: 'Transformações (Web.Release.config)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '<!-- Web.Release.config: aplicado na publicação -->\n<configuration xmlns:xdt="http://schemas.microsoft.com/XML-Document-Transform">\n  <connectionStrings>\n    <add name="Banco" connectionString="Server=prod01;Database=Chamados;Integrated Security=true"\n         xdt:Transform="SetAttributes" xdt:Locator="Match(name)" />\n  </connectionStrings>\n  <system.web>\n    <compilation xdt:Transform="RemoveAttributes(debug)" />\n    <customErrors mode="On" xdt:Transform="Replace" />\n  </system.web>\n</configuration>',
              legenda:
                'O `Web.config` base contém o desenvolvimento; as transformações **substituem** apenas o que muda em cada ambiente.',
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
          titulo: 'Sessão com segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public static class SessaoUsuario\n{\n    public static UsuarioLogado Atual\n    {\n        get => HttpContext.Current.Session["usuario"] as UsuarioLogado;\n        set => HttpContext.Current.Session["usuario"] = value;\n    }\n    public static bool Logado => Atual != null;\n}\n\n// em uma página ou controller\nif (!SessaoUsuario.Logado) Response.Redirect("~/Login?retorno=" + Server.UrlEncode(Request.RawUrl));',
              legenda:
                'Centralizar o acesso à sessão evita "strings mágicas" espalhadas e trata o caso de expiração em um só lugar.',
            },
          ],
        },
        {
          titulo: 'Cache para consultas caras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var lista = HttpRuntime.Cache["paises"] as List<Pais>;\nif (lista == null)\n{\n    lista = Repositorio.ListarPaises();\n    HttpRuntime.Cache.Insert("paises", lista, null,\n        DateTime.Now.AddMinutes(30), System.Web.Caching.Cache.NoSlidingExpiration);\n}',
              legenda:
                'Dados que mudam pouco e são lidos por todos são bons candidatos a cache, sempre com **prazo de validade**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para investigar um problema de configuração',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descubra o ambiente',
                  texto: 'Qual `Web.config` e qual transformação foram publicados?',
                },
                {
                  titulo: 'Compare o arquivo do servidor com o do repositório',
                  texto: 'Diferenças inesperadas explicam muita coisa.',
                },
                {
                  titulo: 'Verifique conexão, permissões e identidade do pool',
                  texto: 'Muitos erros vêm de permissões do IIS.',
                },
                {
                  titulo: 'Leia os logs (IIS, Event Viewer, aplicação)',
                  texto: 'Com `customErrors` ativado, a tela não mostra a causa.',
                },
                {
                  titulo: 'Corrija e documente',
                  texto: 'Ajuste na transformação, não só no servidor.',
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
                'Problemas de "funciona na minha máquina" em sistemas legados quase sempre passam por configuração: uma connection string diferente, uma chave ausente, `debug="true"` em produção, sessão expirando cedo demais ou pool de aplicativo sem permissão. Saber ler o Web.config e as transformações é uma das habilidades mais práticas de quem dá suporte a esses sistemas.',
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
                '**Esperar que a sessão exista:** ela expira; trate `null` e redirecione para o login.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar objetos grandes na Session:** consomem memória do servidor por usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sessão `InProc` com várias instâncias** atrás de balanceador: cada servidor tem a sua. Use sticky session ou estado externo (SQL, Redis).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reciclagem do pool de aplicativos** apaga a sessão `InProc` e logout em massa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`debug="true"` em produção:** lentidão e vazamento de informações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`customErrors="Off"` em produção:** a página de erro amarela mostra código e caminhos internos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos em texto simples no Web.config** versionado: use seções criptografadas, variáveis de ambiente ou cofres.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nunca confie em valor de cookie sem validar:** o cliente pode alterá-lo. Dados de autorização ficam no servidor.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usuários eram "deslogados" sem motivo no meio da tarde. A causa: o pool de aplicativos estava configurado para reciclar a cada 20 minutos de inatividade e, com a sessão em memória (`InProc`), cada reciclagem apagava todas as sessões. A solução foi ajustar o tempo de reciclagem e, no médio prazo, mover a sessão para um **SQL Server de estado** (`mode="SQLServer"`), tornando-a independente do processo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: herança de configuração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ASP.NET aplica configurações em **camadas**: `machine.config` (máquina) → `Web.config` raiz do .NET → `Web.config` do site → `Web.config` de cada subpasta, com as configurações mais próximas prevalecendo. Isso explica porque uma pasta pode ter regras próprias de autorização (`<location>`) ou limites de upload diferentes. Alterar o `Web.config` **reinicia a aplicação** (o domínio de aplicação é recarregado), derrubando as sessões `InProc`: por isso não se edita esse arquivo em produção em horário de pico sem planejar.',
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
                ['Estado', 'ViewState, Cookie, Session, Application, Cache'],
                ['`Web.config`', 'configuração em XML, por camadas'],
                ['Transformações', 'adaptam por ambiente'],
                ['`customErrors`', 'esconder detalhes em produção'],
                ['`InProc`', 'sessão na memória do processo'],
                ['Segredos', 'nunca em texto simples'],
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
                  'Onde ficam os dados da Session?',
                  'no servidor, ligados ao usuário por um cookie com o identificador',
                ],
                [
                  'Para que servem as transformações?',
                  'adaptar o Web.config para cada ambiente na publicação',
                ],
                ['O que acontece ao editar o Web.config?', 'a aplicação reinicia'],
                [
                  'Por que `debug="true"` é perigoso em produção?',
                  'reduz o desempenho e pode vazar informações',
                ],
                [
                  'Qual o problema da sessão InProc com balanceador?',
                  'cada servidor tem sua própria sessão',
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
                'Próxima aula: **Acesso a dados legado: ADO.NET e consultas parametrizadas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
