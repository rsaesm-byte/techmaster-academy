import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'flutter.m01.a05',
  resumo:
    'Flutter com dados: pacote http, JSON, fromJson e toJson, Future, FutureBuilder, estados de carregamento, erro e vazio, repositórios, tratamento de erros, tempo limite, cache e boas práticas de segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do app ao servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maior parte dos apps consome **APIs**: busca dados em um servidor (como as que construímos em Node, C# ou Python), mostra na tela e envia ações do usuário. O ciclo é: **requisição HTTP** → **JSON** → **objetos Dart** → **widgets**. Como a rede é lenta e falha, toda tela com dados precisa tratar quatro estados: **carregando**, **sucesso**, **vazio** e **erro**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É **pedir comida por aplicativo**: enquanto o pedido não chega, você vê "preparando" (carregando); se chega, abre a caixa (sucesso); se a loja está sem nada, "cardápio vazio"; se o entregador some, "algo deu errado, tentar de novo" (erro).',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "import 'dart:convert';\nimport 'package:http/http.dart' as http;\n\nclass Chamado {\n  final int id;\n  final String titulo;\n  final String status;\n  Chamado({required this.id, required this.titulo, required this.status});\n\n  factory Chamado.fromJson(Map<String, dynamic> j) => Chamado(\n        id: j['id'] as int,\n        titulo: j['titulo'] as String,\n        status: j['status'] as String,\n      );\n\n  Map<String, dynamic> toJson() => {'id': id, 'titulo': titulo, 'status': status};\n}\n\nFuture<List<Chamado>> buscarChamados() async {\n  final resposta = await http\n      .get(Uri.parse('https://api.exemplo.com/chamados'))\n      .timeout(const Duration(seconds: 10));\n  if (resposta.statusCode != 200) throw Exception('Falha ${resposta.statusCode}');\n  final lista = jsonDecode(utf8.decode(resposta.bodyBytes)) as List<dynamic>;\n  return lista.map((e) => Chamado.fromJson(e as Map<String, dynamic>)).toList();\n}",
              legenda:
                '`fromJson` converte o mapa em objeto tipado; `timeout` evita esperar para sempre.',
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
          titulo: 'Os quatro estados da tela',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'O que mostrar', 'Widget típico'],
              linhas: [
                [
                  'Carregando',
                  'indicador de progresso ou esqueleto',
                  '`CircularProgressIndicator`',
                ],
                ['Sucesso', 'os dados', '`ListView.builder`'],
                ['Vazio', 'mensagem amigável e ação', '`Center` com texto e botão'],
                ['Erro', 'mensagem clara e "Tentar de novo"', '`Column` com ícone, texto e botão'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class TelaChamados extends StatefulWidget {\n  const TelaChamados({super.key});\n  @override\n  State<TelaChamados> createState() => _TelaChamadosState();\n}\n\nclass _TelaChamadosState extends State<TelaChamados> {\n  late Future<List<Chamado>> _futuro;\n\n  @override\n  void initState() { super.initState(); _futuro = buscarChamados(); }     // busca UMA vez\n\n  void _recarregar() => setState(() => _futuro = buscarChamados());\n\n  @override\n  Widget build(BuildContext context) {\n    return FutureBuilder<List<Chamado>>(\n      future: _futuro,\n      builder: (context, snap) {\n        if (snap.connectionState != ConnectionState.done) {\n          return const Center(child: CircularProgressIndicator());\n        }\n        if (snap.hasError) {\n          return Center(child: Column(mainAxisSize: MainAxisSize.min, children: [\n            const Text('Não foi possível carregar.'),\n            TextButton(onPressed: _recarregar, child: const Text('Tentar de novo')),\n          ]));\n        }\n        final dados = snap.data!;\n        if (dados.isEmpty) return const Center(child: Text('Nenhum chamado.'));\n        return ListView.builder(\n          itemCount: dados.length,\n          itemBuilder: (_, i) => ListTile(title: Text(dados[i].titulo), subtitle: Text(dados[i].status)),\n        );\n      },\n    );\n  }\n}",
              legenda:
                'O `Future` é criado no `initState`, **não** no `build`, para não repetir a chamada a cada reconstrução.',
            },
          ],
        },
        {
          titulo: 'Repositório e camadas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "abstract class ChamadosRepositorio {\n  Future<List<Chamado>> listar();\n  Future<Chamado> criar(String titulo);\n}\n\nclass ChamadosApi implements ChamadosRepositorio {\n  final http.Client _cliente;\n  final String _base;\n  ChamadosApi(this._cliente, this._base);\n\n  @override\n  Future<List<Chamado>> listar() async { /* GET e fromJson */ return []; }\n\n  @override\n  Future<Chamado> criar(String titulo) async {\n    final r = await _cliente.post(\n      Uri.parse('$_base/chamados'),\n      headers: {'Content-Type': 'application/json'},\n      body: jsonEncode({'titulo': titulo}),\n    );\n    if (r.statusCode != 201) throw Exception('Falha ao criar');\n    return Chamado.fromJson(jsonDecode(r.body) as Map<String, dynamic>);\n  }\n}",
              legenda:
                'A interface permite trocar a API real por uma **falsa** nos testes e por um cache offline depois.',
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
          titulo: 'Modelando o estado com classes seladas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "sealed class EstadoLista {}\nclass Carregando extends EstadoLista {}\nclass Vazio extends EstadoLista {}\nclass ComDados extends EstadoLista { final List<Chamado> itens; ComDados(this.itens); }\nclass ComErro extends EstadoLista { final String mensagem; ComErro(this.mensagem); }\n\nclass ListaModelo extends ChangeNotifier {\n  EstadoLista estado = Carregando();\n  final ChamadosRepositorio _repo;\n  ListaModelo(this._repo);\n\n  Future<void> carregar() async {\n    estado = Carregando(); notifyListeners();\n    try {\n      final itens = await _repo.listar();\n      estado = itens.isEmpty ? Vazio() : ComDados(itens);\n    } on TimeoutException {\n      estado = ComErro('Sem resposta do servidor. Verifique sua conexão.');\n    } catch (_) {\n      estado = ComErro('Algo deu errado. Tente novamente.');\n    }\n    notifyListeners();\n  }\n}",
              legenda:
                'Com classes seladas, o `switch` na tela é obrigado a tratar **todos** os estados.',
            },
          ],
        },
        {
          titulo: 'Enviando dados e tratando erros de validação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "try {\n  final novo = await repo.criar(titulo);\n  if (!mounted) return;                                     // a tela ainda existe?\n  ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Chamado criado!')));\n  Navigator.of(context).pop(novo);\n} on SocketException {\n  mostrarErro('Sem internet.');\n} catch (e) {\n  mostrarErro('Não foi possível criar o chamado.');\n}",
              legenda:
                'Mensagens ao usuário devem ser **claras e acionáveis**; detalhes técnicos vão para o log.',
            },
          ],
        },
        {
          titulo: 'Roteiro para integrar com uma API',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Combine o contrato',
                  texto: 'URLs, JSON, códigos de status e autenticação.',
                },
                {
                  titulo: 'Crie os modelos com `fromJson`/`toJson`',
                  texto: 'Ou gere o código com `json_serializable`.',
                },
                {
                  titulo: 'Isole a rede em um repositório',
                  texto: 'Uma classe para a API, uma interface para testes.',
                },
                { titulo: 'Modele os quatro estados', texto: 'Carregando, dados, vazio e erro.' },
                { titulo: 'Trate falhas', texto: 'Tempo limite, sem internet, 401 e 500.' },
                { titulo: 'Teste com uma API falsa', texto: 'Sem depender do servidor real.' },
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
                'Aplicativos móveis convivem com redes ruins, e a diferença entre um app amador e um profissional está no **tratamento dos estados**: sempre há indicação de carregamento, mensagens claras de erro, botões para tentar de novo e uso de cache. Também é aqui que o trabalho de back-end e mobile se encontram: boas respostas de API (status, erros padronizados, paginação) tornam o app mais simples.',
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
                '**Criar o `Future` dentro do `build`:** cada reconstrução refaz a chamada de rede.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem tempo limite** e sem tratamento de falhas: o app fica "carregando" para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar no JSON:** campos ausentes ou de outro tipo causam exceções de cast. Valide e use valores padrão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar `context` ou `setState` após o `await`** sem checar `mounted`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acentos quebrados:** decodifique com `utf8.decode(resposta.bodyBytes)`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Segredos no app:** chaves de API de servidor dentro do código do aplicativo podem ser extraídas. Segredos ficam no servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**HTTP sem criptografia** (`http://`): use HTTPS; plataformas modernas bloqueiam tráfego sem criptografia por padrão.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto: '**Não registre tokens e dados pessoais** em logs nem em mensagens de erro.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um app de consulta ficava com a tela em branco quando a API demorava. Não havia indicador de carregamento, e erros de rede lançavam exceções silenciosas. Ao modelar os quatro estados e adicionar timeout, uma mensagem de erro e o botão "Tentar de novo", as avaliações na loja de aplicativos melhoraram, sem mudar nada no servidor. A experiência do usuário em **situações de falha** é parte do produto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: JSON, isolates e cache',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Decodificar JSON grande na thread principal pode travar a interface; para respostas de centenas de KB, use `compute` ou `Isolate.run` para a conversão acontecer em outro isolate. Para reduzir o tráfego e permitir uso offline, camadas de **cache** (memória, SQLite) guardam as respostas e a tela mostra primeiro o que já existe, atualizando depois (*stale-while-revalidate*). Bibliotecas como `dio` acrescentam interceptadores (autenticação, logs, repetição) e `json_serializable`/`freezed` geram os modelos automaticamente, reduzindo erros de digitação em `fromJson`.',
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
                ['HTTP + JSON', 'requisição, `jsonDecode`, `fromJson`'],
                ['Quatro estados', 'carregando, dados, vazio, erro'],
                ['`FutureBuilder`', 'reconstrói conforme o `Future`'],
                ['Repositório', 'isola a rede e facilita testes'],
                ['`mounted`', 'checar após `await`'],
                ['Segurança', 'HTTPS, sem segredos no app'],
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
                  'Quais são os quatro estados de uma tela com dados?',
                  'carregando, sucesso, vazio e erro',
                ],
                [
                  'Onde criar o Future usado no FutureBuilder?',
                  'no `initState` (ou fora do `build`)',
                ],
                ['Para que serve `fromJson`?', 'converter o JSON em um objeto tipado'],
                ['Por que usar timeout?', 'para não esperar indefinidamente por um servidor lento'],
                [
                  'Por que não guardar segredos no app?',
                  'porque podem ser extraídos do aplicativo',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Flutter e Dart**.',
                'Pratique construindo um app que consome a API de chamados que você criou, com os quatro estados de tela.',
                'Próximo passo natural: **Suporte de TI**, aplicando tudo isso ao seu dia a dia profissional.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
