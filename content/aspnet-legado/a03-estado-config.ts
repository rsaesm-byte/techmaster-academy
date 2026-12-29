import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const an03 = montar({
  id: 'aspnet-legado.m01.a03',
  titulo: 'Estado e configuração: Session, Web.config e transformações',
  objetivo:
    'Saber onde o ASP.NET legado guarda estado (Session, Cache, ViewState) e como o Web.config e suas transformações configuram cada ambiente.',
  pre: ['aspnet-legado.m01.a02'],
  min: 45,
  diag: mc(
    'Para que serve o Web.config?',
    'Guardar a configuração da aplicação, como conexões e opções',
    [
      ['Guardar o código C# compilado', 'O código compilado fica em DLLs.'],
      ['Desenhar a página', 'A página é feita no .aspx ou .cshtml.'],
    ],
    'Configuração em XML.',
    0,
  ),
  simples: {
    titulo: 'Onde guardar o que não pode se perder',
    texto:
      'O HTTP não tem memória: cada requisição é nova. O ASP.NET legado oferece lugares para guardar estado:\n- **ViewState:** só da página, vai no HTML.\n- **Session:** por usuário, fica no servidor (memória, SQL Server ou serviço de estado).\n- **Cache:** compartilhado entre usuários, para dados caros de buscar.\n- **Cookie:** pequeno, fica no navegador.\n\nA configuração fica no **Web.config** (XML): `appSettings`, `connectionStrings`, autenticação, erros. Para cada ambiente (Debug, Release) existem **transformações** (`Web.Release.config`) que sobrescrevem só o que muda, como a string de conexão.',
    essencial:
      'ViewState na página, Session por usuário, Cache compartilhado. Web.config configura; transformações trocam valores por ambiente.',
    guiado:
      'Antes de guardar algo:\n1. É só desta página? ViewState.\n2. É de um usuário? Session.\n3. É de todos e caro de buscar? Cache.\n4. É configuração? Web.config.',
    tecnico:
      'Session em memória some quando o pool de aplicativos reinicia e não funciona em vários servidores sem estado compartilhado (use SQL Server ou um serviço de estado). Nunca guarde segredos (senhas, chaves) em texto no Web.config versionado: use criptografia da seção, variáveis de ambiente ou um cofre. Os `connectionStrings` e `appSettings` são lidos por `ConfigurationManager`.',
  },
  analogia: {
    titulo: 'Ficha, armário e quadro',
    texto:
      'ViewState é anotar na própria ficha; Session é o armário com o seu nome; Cache é o quadro de avisos de todos; Web.config é o manual de funcionamento da casa.',
    limites: 'O armário (Session) pode ser esvaziado se o prédio for reiniciado.',
  },
  demo: {
    titulo: 'Sobrescrevendo a configuração',
    instrucoes: 'Execute: a transformação troca só a conexão.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const base = { conexao: "Server=dev", debug: true, tema: "azul" };\nconst release = { conexao: "Server=prod", debug: false };\nconsole.log({ ...base, ...release });',
    },
  },
  tecnica: {
    titulo: 'Nada de segredo no repositório',
    texto:
      'Mantenha senhas fora do Web.config versionado. Use a transformação por ambiente ou variáveis de ambiente, e nunca publique uma conexão de produção no GitHub.',
  },
  diagrama: {
    titulo: 'Qual estado usar',
    nos: [
      { forma: 'inicio', texto: 'Preciso guardar um dado' },
      { forma: 'decisao', texto: 'É de quem?' },
      { forma: 'passo', texto: 'Página: ViewState. Usuário: Session. Todos: Cache' },
      { forma: 'fim', texto: 'Configuração: Web.config' },
    ],
    descricao: 'Escolha pelo alcance do dado.',
  },
  exemplo: {
    titulo: 'Lendo a configuração',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'string conexao = ConfigurationManager\n    .ConnectionStrings["Principal"].ConnectionString;\nstring tema = ConfigurationManager.AppSettings["Tema"] ?? "azul";\n\nSession["UsuarioId"] = 42;\nint id = (int)Session["UsuarioId"];',
    },
    comentarios: [
      { linha: 1, texto: 'Lê a string de conexão pelo nome.' },
      { linha: 3, texto: 'AppSettings devolve null se a chave não existir.' },
      { linha: 5, texto: 'Guarda no servidor, por usuário.' },
      { linha: 6, texto: 'Session devolve object: precisa de conversão.' },
    ],
  },
  extra: {
    contexto:
      'Muitos problemas de produção em sistemas legados vêm de configuração errada: conexão do ambiente trocado, sessão perdida ou segredos expostos.',
    fundamentos:
      '**Session:** estado por usuário no servidor.\n\n**Cache:** estado compartilhado.\n\n**Web.config:** configuração em XML.\n\n**Transformação:** troca valores por ambiente.',
    casos:
      '**Caso 1: usuário deslogado do nada.** Pool reiniciou e a Session sumiu.\n\n**Caso 2: homologação lendo o banco de produção.** Conexão errada.\n\n**Caso 3: lista cara.** Guardar em Cache.',
  },
  guiado: [
    mc(
      'Qual estado é por usuário e fica no servidor?',
      'Session',
      [
        ['ViewState', 'O ViewState vai na página.'],
        ['Cache', 'O Cache é compartilhado.'],
      ],
      'Session = por usuário.',
      0,
    ),
    mc(
      'Para que servem as transformações do Web.config?',
      'Trocar valores por ambiente, como a conexão',
      [
        ['Compilar o projeto', 'Não compilam.'],
        ['Criar usuários', 'Não têm relação.'],
      ],
      'Web.Release.config.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const base = { a: 1, b: 2 };\nconst t = { b: 9 };\nconsole.log({ ...base, ...t }.b);',
      ['9'],
      'A transformação vence a base.',
      [{ resposta: '2', feedback: 'Esse é o valor da base.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não guardar senhas no Web.config versionado?',
      'Porque qualquer pessoa com acesso ao repositório as veria',
      [
        ['Porque o XML não aceita senhas', 'Aceita, e é esse o perigo.'],
        ['Porque deixa o site lento', 'Não é desempenho.'],
      ],
      'Segredo fora do repositório.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva mesclarConfig(base, transformacao): devolva um NOVO objeto com todas as chaves de base, sobrescritas pelas de transformacao. Se o valor for um objeto (não lista, não nulo), mescle-o recursivamente em vez de substituir. Não modifique os objetos recebidos.',
    'function mesclarConfig(base, transformacao) {\n  // seu código aqui\n}\n',
    'function mesclarConfig(base, transformacao) {\n  const ehObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);\n  const saida = { ...base };\n  for (const k of Object.keys(transformacao)) {\n    saida[k] = ehObj(saida[k]) && ehObj(transformacao[k]) ? mesclarConfig(saida[k], transformacao[k]) : transformacao[k];\n  }\n  return saida;\n}\n',
    'mesclarConfig',
    [
      { argumentos: [{ a: 1, b: 2 }, { b: 9 }], esperado: { a: 1, b: 9 } },
      { argumentos: [{ a: 1 }, { c: 3 }], esperado: { a: 1, c: 3 } },
      {
        argumentos: [
          { conexao: { servidor: 'dev', porta: 1433 }, debug: true },
          { conexao: { servidor: 'prod' }, debug: false },
        ],
        esperado: { conexao: { servidor: 'prod', porta: 1433 }, debug: false },
      },
      { argumentos: [{}, {}], esperado: {} },
      { argumentos: [{ lista: [1, 2] }, { lista: [3] }], esperado: { lista: [3] } },
    ],
    [
      'Comece copiando base com o operador de espalhamento.',
      'Percorra as chaves de transformacao.',
      'Se os dois valores forem objetos, chame mesclarConfig de novo; senão, substitua.',
    ],
    'É a lógica de uma transformação de Web.config por ambiente.',
  ),
  rec: [
    associar(
      'Associe o estado ao alcance.',
      [
        ['ViewState', 'Só a página'],
        ['Session', 'Um usuário, no servidor'],
        ['Cache', 'Todos os usuários'],
        ['Cookie', 'Pequeno, no navegador'],
      ],
      'Onde guardar o estado.',
    ),
    completar(
      'Complete: ler uma configuração.',
      'ConfigurationManager.___["Tema"]',
      [{ aceitas: ['AppSettings'] }],
      'AppSettings lê chaves simples.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a Session em memória pode causar problemas em produção.',
    modelo:
      'A Session em memória fica presa a um servidor e ao processo: se o pool reinicia ou se há vários servidores atrás de um balanceador, o usuário perde a sessão. A solução é usar estado compartilhado (SQL Server ou serviço de estado) ou reduzir a dependência de Session.',
    rubrica: [
      'Disse que a memória é perdida ao reiniciar',
      'Citou vários servidores ou balanceador',
      'Propôs estado compartilhado ou menos Session',
    ],
  },
  resumo: [
    'ViewState: página; Session: usuário; Cache: todos.',
    'Web.config guarda a configuração.',
    'Transformações trocam valores por ambiente.',
    'Segredos fora do repositório.',
  ],
  cards: [
    ['O que é Session?', 'Estado por usuário no servidor.'],
    ['O que o Web.config guarda?', 'Configuração da aplicação em XML.'],
    ['O que é transformação?', 'Sobrescreve valores por ambiente.'],
    ['Cuidado com a Session?', 'Some ao reiniciar e não escala sem estado compartilhado.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: gestão de segredos.',
      'Redes: balanceadores e vários servidores.',
      'GitHub: o que não versionar.',
    ],
    profissional: 'Erros de configuração são causa comum de incidentes.',
  },
});
