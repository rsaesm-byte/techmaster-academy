import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const fl05 = montar({
  id: 'flutter.m01.a05',
  titulo: 'Dados e API: HTTP, JSON, Future e estados da tela',
  objetivo:
    'Consumir uma API REST no Flutter: requisições assíncronas com Future, conversão de JSON em objetos e os três estados da tela (carregando, erro e sucesso).',
  pre: ['flutter.m01.a04'],
  min: 45,
  diag: mc(
    'O que é um Future em Dart?',
    'Um valor que será entregue mais tarde',
    [
      ['Uma lista infinita', 'Isso seria um Stream.'],
      ['Um widget de data', 'Não é widget.'],
    ],
    'Future = valor futuro, como a Promise do JavaScript.',
    0,
  ),
  simples: {
    titulo: 'A tela conversa com o servidor',
    texto:
      'Um app móvel quase sempre busca dados em uma **API**. No Dart isso é **assíncrono**: uma chamada devolve um **Future** (parecido com a Promise do JavaScript) e você espera com **`await`** dentro de uma função **`async`**.\n\nA resposta chega em **JSON**. O app a converte em um objeto Dart com um construtor `fromJson`, para trabalhar com tipos e não com mapas soltos.\n\nA tela precisa tratar **três estados**: **carregando** (mostre um indicador), **erro** (mensagem e botão de tentar de novo) e **sucesso** (a lista). O widget **FutureBuilder** faz isso a partir de um Future; também dá para guardar o estado em Provider ou Bloc.',
    essencial:
      'Future + await buscam dados; fromJson transforma JSON em objeto; a tela trata carregando, erro e sucesso.',
    guiado:
      'Para listar dados da API:\n1. Faça a requisição com await.\n2. Converta o JSON em objetos.\n3. Mostre carregando enquanto espera.\n4. Trate o erro e mostre a lista no sucesso.',
    tecnico:
      'Use o pacote `http` ou o `dio` e cheque o **status** da resposta antes de converter. Valide o JSON: um campo ausente não pode derrubar o app (use tipos anuláveis ou valores padrão). **Nunca** coloque chaves secretas no app: qualquer um pode extraí-las do pacote instalado, então segredos ficam no servidor. Guarde tokens de login em armazenamento seguro (`flutter_secure_storage`), não em texto simples. Para modo offline, guarde uma cópia local (SQLite, Hive) e sincronize depois. Use **HTTPS** sempre.',
  },
  analogia: {
    titulo: 'Pedido por entregador',
    texto:
      'Você pede uma comida pelo aplicativo (a requisição). Enquanto não chega, o app mostra "preparando" (carregando). Pode chegar o pedido certo (sucesso) ou um aviso de que faltou ingrediente (erro).',
    limites:
      'Na entrega uma pessoa te avisa do problema; no app é você quem precisa programar a mensagem de erro.',
  },
  demo: {
    titulo: 'De JSON para objeto',
    instrucoes: 'Execute e remova o id para ver a recusa.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const json = JSON.parse(\'{"id": 7, "nome": "Ana", "ativo": true}\');\nconst cliente = typeof json.id === "number" && typeof json.nome === "string"\n  ? { id: json.id, nome: json.nome, ativo: json.ativo ?? false }\n  : null;\nconsole.log(cliente);',
    },
  },
  tecnica: {
    titulo: 'Sempre os três estados',
    texto:
      'Antes de dar uma tela por pronta, teste carregando, erro (desligue a internet) e vazio. Uma tela só pensada para o sucesso quebra na vida real.',
  },
  diagrama: {
    titulo: 'Ciclo de uma tela com dados',
    nos: [
      { forma: 'inicio', texto: 'Tela abre' },
      { forma: 'passo', texto: 'Mostra carregando e chama a API' },
      { forma: 'decisao', texto: 'Respondeu bem?' },
      { forma: 'fim', texto: 'Sim: mostra a lista; não: mostra o erro' },
    ],
    descricao: 'Três possibilidades, três telas.',
  },
  exemplo: {
    titulo: 'Buscando clientes',
    codigo: {
      linguagem: 'java',
      fonte:
        'Future<List<Cliente>> buscarClientes() async {\n  final r = await http.get(Uri.parse("$base/clientes"));\n  if (r.statusCode != 200) {\n    throw Exception("Erro ${r.statusCode}");\n  }\n  final lista = jsonDecode(r.body) as List;\n  return lista.map((j) => Cliente.fromJson(j)).toList();\n}',
    },
    comentarios: [
      { linha: 1, texto: 'async: a função devolve um Future.' },
      { linha: 2, texto: 'await espera a resposta sem travar a tela.' },
      { linha: 3, texto: 'Confere o status antes de usar o corpo.' },
      { linha: 6, texto: 'jsonDecode transforma o texto em lista e mapas.' },
      { linha: 7, texto: 'fromJson cria objetos tipados.' },
    ],
  },
  extra: {
    contexto:
      'O aplicativo móvel de uma empresa consome as mesmas APIs do site. Quem entende o contrato REST trabalha nos dois lados.',
    fundamentos:
      '**Future/async/await:** código assíncrono.\n\n**JSON e fromJson:** de texto para objeto.\n\n**FutureBuilder:** constrói a tela conforme o Future.\n\n**Três estados:** carregando, erro e sucesso.',
    casos:
      '**Caso 1: lista de pedidos.** GET /pedidos.\n\n**Caso 2: login.** POST com token guardado com segurança.\n\n**Caso 3: sem internet.** Mostrar o erro e tentar de novo.',
  },
  guiado: [
    mc(
      'Qual palavra espera o resultado de um Future?',
      'await',
      [
        ['setState', 'setState atualiza a tela.'],
        ['final', 'final define valores.'],
      ],
      'await dentro de async.',
      0,
    ),
    mc(
      'Onde guardar uma chave secreta de API?',
      'No servidor, nunca dentro do aplicativo',
      [
        ['No código do app', 'O app pode ser desmontado e a chave lida.'],
        ['No título da tela', 'Seria visível a todos.'],
      ],
      'Segredo fica no servidor.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const json = { id: 7, nome: "Ana" };\nconst ativo = json.ativo ?? false;\nconsole.log(ativo);',
      ['false'],
      'O campo está ausente: vale o padrão.',
      [{ resposta: 'undefined', feedback: 'O ?? troca o ausente pelo padrão false.' }],
      [],
      'javascript',
    ),
    mc(
      'Quais são os três estados de uma tela com dados?',
      'Carregando, erro e sucesso',
      [
        ['Ligado, desligado e dormindo', 'Não são estados de dados.'],
        ['Pequeno, médio e grande', 'Isso é tamanho.'],
      ],
      'Sempre tratar os três.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva deJson(mapa): converta um mapa JSON em { id, nome, ativo }. id deve ser número e nome deve ser texto; se algum faltar ou tiver o tipo errado, devolva null. ativo vale o que veio se for booleano, senão false. Ignore campos extras.',
    'function deJson(mapa) {\n  // seu código aqui\n}\n',
    'function deJson(mapa) {\n  if (mapa === null || typeof mapa !== "object") return null;\n  if (typeof mapa.id !== "number" || typeof mapa.nome !== "string") return null;\n  return { id: mapa.id, nome: mapa.nome, ativo: typeof mapa.ativo === "boolean" ? mapa.ativo : false };\n}\n',
    'deJson',
    [
      {
        argumentos: [{ id: 7, nome: 'Ana', ativo: true }],
        esperado: { id: 7, nome: 'Ana', ativo: true },
      },
      { argumentos: [{ id: 7, nome: 'Ana' }], esperado: { id: 7, nome: 'Ana', ativo: false } },
      { argumentos: [{ nome: 'Ana' }], esperado: null },
      { argumentos: [{ id: '7', nome: 'Ana' }], esperado: null },
      {
        argumentos: [{ id: 1, nome: 'Bia', ativo: 'sim', extra: 1 }],
        esperado: { id: 1, nome: 'Bia', ativo: false },
      },
      { argumentos: [null], esperado: null },
    ],
    [
      'Confira os tipos com typeof antes de montar o objeto.',
      'Devolva null se id ou nome estiverem errados.',
      'ativo só vale se for do tipo boolean.',
    ],
    'É o papel do construtor fromJson: tipos corretos ou recusa.',
  ),
  rec: [
    associar(
      'Associe o item à função.',
      [
        ['Future', 'Valor entregue mais tarde'],
        ['await', 'Espera um Future dentro de async'],
        ['fromJson', 'Cria um objeto a partir do JSON'],
        ['FutureBuilder', 'Monta a tela a partir de um Future'],
      ],
      'Dados e API.',
    ),
    completar(
      'Complete: esperar a resposta da API.',
      'final r = ___ http.get(url);',
      [{ aceitas: ['await'] }],
      'await espera o Future.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique por que uma tela precisa tratar carregando, erro e sucesso.',
    modelo:
      'Porque a resposta da API demora e pode falhar. Sem o estado de carregando, a tela fica vazia ou parece travada; sem o erro, o usuário não sabe o que houve nem como tentar de novo; só o sucesso mostra os dados. Tratar os três torna o app confiável.',
    rubrica: [
      'Citou a demora da resposta',
      'Citou a possibilidade de falha',
      'Disse que cada estado tem uma tela ou mensagem',
    ],
  },
  resumo: [
    'Future e await para dados remotos.',
    'fromJson converte JSON em objeto, validando.',
    'Trate carregando, erro e sucesso.',
    'Segredos ficam no servidor; use HTTPS.',
  ],
  cards: [
    ['O que é Future?', 'Valor entregue depois, como a Promise.'],
    ['O que faz o fromJson?', 'Cria um objeto a partir do JSON.'],
    ['Quais os três estados?', 'Carregando, erro e sucesso.'],
    ['Onde ficam os segredos?', 'No servidor, nunca no app.'],
  ],
  conexoes: {
    disciplinas: [
      'Node.js: a API que o app consome.',
      'Redes: HTTP e status.',
      'Cibersegurança: segredos e HTTPS.',
    ],
    profissional: 'Mobile e back-end conversam pelo contrato da API.',
  },
});
