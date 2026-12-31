import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'flutter.m01.a02',
  resumo:
    'Flutter: widgets, árvore de widgets, StatelessWidget e StatefulWidget, build, BuildContext, Material, Scaffold, Text, Image, botões, Theme, const, keys, widgets compostos e árvore de elementos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tudo é um widget',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No Flutter, **tudo na tela é um widget**: um texto, um botão, um espaçamento, um alinhamento, até o aplicativo. Widgets se **encaixam em árvore**: um widget contém outros, formando a interface. Você não "altera" a tela; **descreve** como ela deve ficar para um dado estado, e o Flutter reconstrói apenas o necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **jogo de blocos de montar**: cada peça tem uma função (texto, botão, caixa) e peças maiores são feitas de peças menores. Para mudar o desenho, você monta de novo com outras peças, e o Flutter troca só o que difere.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "import 'package:flutter/material.dart';\n\nvoid main() => runApp(const MeuApp());\n\nclass MeuApp extends StatelessWidget {\n  const MeuApp({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return MaterialApp(\n      title: 'Chamados',\n      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),\n      home: const TelaInicial(),\n    );\n  }\n}\n\nclass TelaInicial extends StatelessWidget {\n  const TelaInicial({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Início')),\n      body: const Center(child: Text('Olá, Flutter!')),\n      floatingActionButton: FloatingActionButton(\n        onPressed: () => print('clicou'),\n        child: const Icon(Icons.add),\n      ),\n    );\n  }\n}",
              legenda:
                'Árvore: `MaterialApp` → `Scaffold` → (`AppBar`, `Center` → `Text`, `FloatingActionButton`).',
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
          titulo: 'Stateless e Stateful',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Guarda estado?', 'Uso'],
              linhas: [
                [
                  '`StatelessWidget`',
                  'não',
                  'telas e componentes que dependem só dos parâmetros recebidos',
                ],
                [
                  '`StatefulWidget`',
                  'sim (em um objeto `State`)',
                  'contadores, formulários, animações, qualquer coisa que muda',
                ],
                [
                  '`InheritedWidget` / providers',
                  'estado compartilhado pela árvore',
                  'tema, usuário logado, dados da aplicação',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class Contador extends StatefulWidget {\n  const Contador({super.key});\n  @override\n  State<Contador> createState() => _ContadorState();\n}\n\nclass _ContadorState extends State<Contador> {\n  int _valor = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return Column(\n      children: [\n        Text('Cliques: $_valor', style: Theme.of(context).textTheme.headlineMedium),\n        ElevatedButton(\n          onPressed: () => setState(() => _valor++),     // avisa que o estado mudou\n          child: const Text('Somar'),\n        ),\n      ],\n    );\n  }\n}",
              legenda: '`setState` marca o widget como "sujo" e o Flutter chama `build` de novo.',
            },
          ],
        },
        {
          titulo: 'Widgets mais usados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Grupo', 'Widgets', 'Para quê'],
              linhas: [
                ['Texto e mídia', '`Text`, `Image`, `Icon`', 'conteúdo'],
                [
                  'Botões',
                  '`ElevatedButton`, `TextButton`, `IconButton`, `FloatingActionButton`',
                  'ações',
                ],
                ['Entrada', '`TextField`, `Checkbox`, `Switch`, `DropdownButton`', 'formulários'],
                [
                  'Estrutura',
                  '`Scaffold`, `AppBar`, `Drawer`, `BottomNavigationBar`',
                  'esqueleto da tela',
                ],
                ['Listas', '`ListView`, `GridView`, `Card`, `ListTile`', 'coleções'],
                [
                  'Espaçamento e estilo',
                  '`Padding`, `SizedBox`, `Container`, `DecoratedBox`',
                  'aparência',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Tema e BuildContext',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'final tema = ThemeData(\n  colorSchemeSeed: const Color(0xFF3F51B5),\n  useMaterial3: true,\n  textTheme: const TextTheme(bodyMedium: TextStyle(fontSize: 16)),\n);\n\n// usar as cores do tema (em vez de cores fixas)\nContainer(color: Theme.of(context).colorScheme.primaryContainer);\n\n// o BuildContext é a "posição do widget na árvore": permite buscar tema,\n// navegação, tamanho da tela...\nfinal largura = MediaQuery.of(context).size.width;',
              legenda:
                'Usar o **tema** mantém o visual consistente e permite o modo escuro quase de graça.',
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
          titulo: 'Um cartão de chamado reutilizável',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class CartaoChamado extends StatelessWidget {\n  final String titulo;\n  final String status;\n  final VoidCallback aoToque;\n\n  const CartaoChamado({super.key, required this.titulo, required this.status, required this.aoToque});\n\n  @override\n  Widget build(BuildContext context) {\n    final cores = Theme.of(context).colorScheme;\n    return Card(\n      child: ListTile(\n        leading: Icon(Icons.support_agent, color: cores.primary),\n        title: Text(titulo),\n        subtitle: Text(status),\n        trailing: const Icon(Icons.chevron_right),\n        onTap: aoToque,\n      ),\n    );\n  }\n}\n\n// uso\nCartaoChamado(titulo: 'Rede lenta', status: 'Aberto', aoToque: () => print('abrir'));",
              legenda: 'Componentes pequenos e com parâmetros claros são o coração do Flutter.',
            },
          ],
        },
        {
          titulo: 'Formulário simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "class FormularioLogin extends StatefulWidget {\n  const FormularioLogin({super.key});\n  @override\n  State<FormularioLogin> createState() => _FormularioLoginState();\n}\n\nclass _FormularioLoginState extends State<FormularioLogin> {\n  final _chave = GlobalKey<FormState>();\n  final _email = TextEditingController();\n\n  @override\n  void dispose() { _email.dispose(); super.dispose(); }         // libera o controlador\n\n  @override\n  Widget build(BuildContext context) {\n    return Form(\n      key: _chave,\n      child: Column(children: [\n        TextFormField(\n          controller: _email,\n          decoration: const InputDecoration(labelText: 'E-mail'),\n          validator: (v) => (v == null || !v.contains('@')) ? 'E-mail inválido' : null,\n        ),\n        ElevatedButton(\n          onPressed: () { if (_chave.currentState!.validate()) print(_email.text); },\n          child: const Text('Entrar'),\n        ),\n      ]),\n    );\n  }\n}",
              legenda:
                'Controladores precisam de `dispose`, pois são recursos que o framework não libera sozinho.',
            },
          ],
        },
        {
          titulo: 'Roteiro para construir uma tela',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Desenhe a árvore no papel',
                  texto: 'Qual a estrutura? (AppBar, corpo, lista, botões).',
                },
                { titulo: 'Comece pelo `Scaffold`', texto: 'Barra, corpo e botão de ação.' },
                {
                  titulo: 'Extraia componentes',
                  texto: 'Cada bloco repetido vira um widget com parâmetros.',
                },
                { titulo: 'Use `const` onde puder', texto: 'Reduz reconstruções.' },
                {
                  titulo: 'Aplique o tema',
                  texto: 'Cores e tipografia do `Theme`, não valores soltos.',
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
                'Em equipes Flutter, a qualidade da interface vem de **widgets pequenos e reutilizáveis**, de um **tema central** e de telas que só descrevem a composição. Isso também facilita testes (`flutter_test` verifica widgets sem um aparelho) e revisões de código, pois cada arquivo cuida de uma peça.',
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
                '**Um `build` gigante:** quebre em widgets menores; fica legível e reconstrói menos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `setState`:** a variável muda, mas a tela não.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fazer trabalho pesado ou chamadas de rede dentro do `build`:** ele roda muitas vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não usar `const`:** widgets idênticos são recriados sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `dispose`** de controladores, assinaturas e animações: vazamento de memória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cores e tamanhos fixos espalhados:** use `Theme` e constantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `BuildContext` depois de um `await`** sem checar `mounted`: o widget pode ter saído da tela.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Funções que devolvem widgets** em vez de classes perdem otimizações: prefira criar classes de widgets.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de lista ficava lenta ao rolar. O `build` fazia uma consulta e formatava datas para cada item, e o widget do item não era `const`. Mover a consulta para fora do `build`, calcular os textos uma vez e transformar o item em um widget próprio fez a rolagem voltar a 60 quadros por segundo. Regra prática: o `build` deve ser **rápido e sem efeitos colaterais**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: três árvores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Flutter mantém três árvores: a de **widgets** (descrições imutáveis e baratas, recriadas a todo momento), a de **elementos** (instâncias que ligam cada widget à sua posição e guardam o estado) e a de **render objects** (que calculam o layout e pintam na tela). Quando o estado muda, o Flutter reconstrói widgets, **compara** com os anteriores (mesmo tipo e `key`?) e só atualiza os elementos e a pintura do que mudou. É por isso que widgets são "descartáveis" e baratos, e por que as **keys** importam em listas que reordenam itens: ajudam o Flutter a casar o widget certo com o elemento certo.',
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
                ['Widget', 'tudo é widget, em árvore'],
                ['`StatelessWidget`', 'sem estado'],
                ['`StatefulWidget`', 'estado em `State`, com `setState`'],
                ['`build`', 'descreve a tela; rápido e sem efeitos'],
                ['Tema', '`Theme.of(context)`'],
                ['`const`', 'evita reconstruções'],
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
                  'Qual a diferença entre Stateless e Stateful?',
                  'Stateful guarda estado mutável em um objeto State',
                ],
                ['O que faz o `setState`?', 'avisa que o estado mudou e pede nova construção'],
                ['Por que usar `const` nos widgets?', 'reduz reconstruções desnecessárias'],
                ['Para que serve o `dispose`?', 'liberar recursos como controladores'],
                [
                  'O que é o `BuildContext`?',
                  'a posição do widget na árvore, usada para achar tema, navegação etc.',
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
                'Próxima aula: **Layout: Row, Column, Expanded e telas adaptáveis**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
