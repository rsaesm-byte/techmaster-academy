import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'flutter.m01.a04',
  resumo:
    'Flutter: estado local com setState, elevação de estado, Navigator e rotas, passagem de dados, go_router, gerenciamento de estado com Provider, Riverpod e Bloc, ChangeNotifier e persistência local.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estado é o que muda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Estado** é qualquer dado que, ao mudar, deve alterar a tela: um contador, o texto de um campo, a lista de chamados, o usuário logado. A fórmula do Flutter é **UI = função(estado)**: a tela é uma descrição do estado atual. Estados **locais** (de um só widget) usam `setState`; estados **compartilhados** entre várias telas pedem um mecanismo de **gerenciamento de estado**. A **navegação** (trocar de tela) é outro tema que depende do estado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O estado é o **placar de um jogo** e a tela é o telão: quando o placar muda, o telão mostra o novo valor. Se várias salas mostram o mesmo placar, ele não pode ficar anotado só em uma delas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de estado', 'Exemplo', 'Solução'],
              linhas: [
                [
                  'Efêmero (local)',
                  'aba selecionada, texto de um campo',
                  '`setState` no próprio widget',
                ],
                ['Compartilhado', 'carrinho, usuário logado, filtros', 'Provider, Riverpod, Bloc'],
                [
                  'Persistente',
                  'preferências, dados offline',
                  '`shared_preferences`, SQLite, Drift, Hive',
                ],
                ['Remoto', 'dados de uma API', 'repositórios + Futures/Streams'],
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
          titulo: 'Elevar o estado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando dois widgets irmãos precisam do mesmo dado, **eleve o estado** ao ancestral comum e passe o valor para baixo por parâmetros e as mudanças para cima por **callbacks**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class TelaFiltro extends StatefulWidget {\n  const TelaFiltro({super.key});\n  @override\n  State<TelaFiltro> createState() => _TelaFiltroState();\n}\n\nclass _TelaFiltroState extends State<TelaFiltro> {\n  String _status = 'aberto';                             // o estado vive no pai\n\n  @override\n  Widget build(BuildContext context) {\n    return Column(children: [\n      SeletorStatus(valor: _status, aoMudar: (v) => setState(() => _status = v)),  // desce valor, sobe evento\n      Expanded(child: ListaChamados(status: _status)),\n    ]);\n  }\n}",
              legenda: '"Dados descem, eventos sobem" torna o fluxo previsível.',
            },
          ],
        },
        {
          titulo: 'Navegação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "// ir para outra tela e esperar um resultado\nfinal salvo = await Navigator.of(context).push<bool>(\n  MaterialPageRoute(builder: (_) => TelaEditar(chamadoId: 42)),\n);\nif (salvo == true) recarregar();\n\n// voltar devolvendo um valor\nNavigator.of(context).pop(true);\n\n// com rotas declarativas (pacote go_router)\nfinal roteador = GoRouter(routes: [\n  GoRoute(path: '/', builder: (_, __) => const TelaLista()),\n  GoRoute(path: '/chamado/:id', builder: (_, estado) => TelaDetalhe(id: estado.pathParameters['id']!)),\n]);\ncontext.go('/chamado/42');",
              legenda: '`go_router` oferece URLs, *deep links* e funciona bem na web.',
            },
          ],
        },
        {
          titulo: 'Gerenciamento de estado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "// ChangeNotifier + Provider (simples e oficial)\nclass CarrinhoModelo extends ChangeNotifier {\n  final List<Item> _itens = [];\n  List<Item> get itens => List.unmodifiable(_itens);\n  double get total => _itens.fold(0, (s, i) => s + i.preco);\n\n  void adicionar(Item i) { _itens.add(i); notifyListeners(); }   // avisa quem está ouvindo\n}\n\n// no topo do app\nChangeNotifierProvider(create: (_) => CarrinhoModelo(), child: const MeuApp());\n\n// em qualquer tela\nfinal carrinho = context.watch<CarrinhoModelo>();                 // reconstrói quando mudar\nText('Total: ${carrinho.total}');\ncontext.read<CarrinhoModelo>().adicionar(item);                   // só chama, sem reconstruir",
              legenda: '`watch` ouve mudanças (use no `build`); `read` só acessa (use em eventos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Solução', 'Perfil'],
              linhas: [
                ['`setState`', 'estado local, simples'],
                ['Provider', 'simples, oficial, ótimo para começar'],
                ['Riverpod', 'evolução do Provider, seguro em compilação, testável'],
                ['Bloc/Cubit', 'fluxos de eventos e estados, muito usado em equipes grandes'],
                ['GetX, MobX, Redux', 'alternativas com adeptos'],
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
          titulo: 'Lista de tarefas com estado compartilhado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class TarefasModelo extends ChangeNotifier {\n  final List<Tarefa> _tarefas = [];\n  List<Tarefa> get tarefas => List.unmodifiable(_tarefas);\n  int get pendentes => _tarefas.where((t) => !t.feita).length;\n\n  void adicionar(String titulo) {\n    if (titulo.trim().isEmpty) return;\n    _tarefas.add(Tarefa(titulo.trim()));\n    notifyListeners();\n  }\n\n  void alternar(Tarefa t) { t.feita = !t.feita; notifyListeners(); }\n}\n\nclass TelaTarefas extends StatelessWidget {\n  const TelaTarefas({super.key});\n  @override\n  Widget build(BuildContext context) {\n    final modelo = context.watch<TarefasModelo>();\n    return Scaffold(\n      appBar: AppBar(title: Text('Tarefas (${modelo.pendentes} pendentes)')),\n      body: ListView(children: [\n        for (final t in modelo.tarefas)\n          CheckboxListTile(\n            title: Text(t.titulo),\n            value: t.feita,\n            onChanged: (_) => context.read<TarefasModelo>().alternar(t),\n          ),\n      ]),\n    );\n  }\n}",
              legenda: 'O estado vive no modelo; a tela só **reflete** e dispara ações.',
            },
          ],
        },
        {
          titulo: 'Guardando preferências',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "final prefs = await SharedPreferences.getInstance();\nawait prefs.setBool('modoEscuro', true);\nfinal escuro = prefs.getBool('modoEscuro') ?? false;",
              legenda: 'Para dados maiores ou consultas, use SQLite (Drift, sqflite) ou Hive/Isar.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escolher onde guardar o estado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte quem usa o dado',
                  texto: 'Só um widget? `setState`. Vários irmãos? Eleve ao pai.',
                },
                {
                  titulo: 'Dados usados por várias telas',
                  texto: 'Use um gerenciador (Provider/Riverpod/Bloc).',
                },
                { titulo: 'Dados que sobrevivem ao app fechado', texto: 'Persistência local.' },
                {
                  titulo: 'Dados que vêm da rede',
                  texto: 'Repositório + estados de carregamento e erro.',
                },
                {
                  titulo: 'Mantenha a lógica fora dos widgets',
                  texto: 'Modelos testáveis sem interface.',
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
                'Escolher **uma** estratégia de estado e segui-la com consistência é mais importante que escolher "a melhor". Equipes costumam padronizar em Riverpod ou Bloc, com regras claras sobre onde fica a lógica. Isso torna o app previsível, testável e fácil de passar para outra pessoa.',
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
              texto: '**Estado global para tudo:** acopla telas e dificulta testes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `notifyListeners()`:** o modelo muda e a tela não.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `context.watch` em callbacks** (ou `read` no `build`): use `watch` no `build` e `read` nos eventos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expor listas mutáveis** do modelo: qualquer um altera sem notificar. Devolva cópias ou listas imutáveis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `context` depois de `await`** sem checar `mounted`: crash ao navegar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Passar dados longos por parâmetros de rota** em vez de ids: prefira o id e carregue o dado na tela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar várias bibliotecas de estado** no mesmo app.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Persistência de dados sensíveis** (tokens): use armazenamento seguro (`flutter_secure_storage`), não `shared_preferences`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um app mostrava o contador do carrinho desatualizado após voltar da tela de pagamento. O dado estava guardado em `setState` dentro da tela da loja, e a tela de pagamento tinha sua cópia. Ao mover o carrinho para um `ChangeNotifier` provido no topo do app, as duas telas passaram a ler a **mesma fonte de verdade**, e o problema sumiu. Dois lugares guardando o mesmo dado são sempre uma fonte de bugs.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o Provider reconstrói só o necessário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um `ChangeNotifier` mantém uma lista de ouvintes. O `Provider` registra, para cada widget que chamou `context.watch`, uma dependência na árvore de elementos. Quando você chama `notifyListeners()`, o Provider marca **apenas esses elementos** como sujos, e o Flutter reconstrói somente eles. Para reduzir ainda mais o trabalho, use `context.select((M m) => m.total)`: o widget só reconstrói se **aquele** valor específico mudar. Esse refinamento é a base de interfaces fluidas em telas complexas.',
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
                ['Estado', 'o que muda e altera a tela'],
                ['Elevação', 'dados descem, eventos sobem'],
                ['`Navigator` / `go_router`', 'navegação por pilha / por rotas'],
                ['`ChangeNotifier`', 'modelo que avisa os ouvintes'],
                ['`watch` x `read`', 'ouvir x apenas acessar'],
                ['Persistência', '`shared_preferences` e bancos locais'],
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
                  'O que significa elevar o estado?',
                  'mover o estado ao ancestral comum para compartilhá-lo',
                ],
                ['Para que serve o `notifyListeners`?', 'avisar os widgets que o modelo mudou'],
                ['Quando usar `context.read`?', 'em eventos, quando não é preciso reconstruir'],
                [
                  'Qual a vantagem do `go_router`?',
                  'rotas por URL, links diretos e bom suporte à web',
                ],
                ['Onde guardar tokens?', 'em armazenamento seguro, não em preferências simples'],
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
                'Próxima aula: **Dados e API: HTTP, JSON, Future e estados da tela**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
