import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'flutter.m01.a03',
  resumo:
    'Flutter layout: Row, Column, Expanded, Flexible, Stack, Padding, Align, SizedBox, restrições (constraints), ListView, GridView, MediaQuery, LayoutBuilder, SafeArea, telas adaptáveis e overflow.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o Flutter organiza a tela',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O layout do Flutter segue uma regra simples: **as restrições descem, os tamanhos sobem, o pai posiciona**. O pai diz ao filho o espaço máximo e mínimo disponível (**constraints**); o filho escolhe um tamanho dentro disso; o pai decide onde colocá-lo. Dominar essa regra explica 90% dos erros de layout. Os widgets de organização mais comuns são `Row` (horizontal), `Column` (vertical) e `Stack` (sobreposto).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **jogo de encaixe em prateleiras**: o pai diz "você tem no máximo 300 px de largura", o filho responde "preciso de 200", e o pai decide em qual lugar da prateleira ele fica.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "Column(\n  crossAxisAlignment: CrossAxisAlignment.start,\n  children: [\n    const Text('Chamados', style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold)),\n    const SizedBox(height: 8),                           // espaço vertical\n    Row(\n      mainAxisAlignment: MainAxisAlignment.spaceBetween,\n      children: [\n        const Text('Abertos'),\n        Chip(label: const Text('12')),\n      ],\n    ),\n    const Divider(),\n  ],\n)",
              legenda:
                '`mainAxis` é o eixo da direção (vertical na `Column`); `crossAxis`, o perpendicular.',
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
          titulo: 'Row, Column e eixos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Valores comuns', 'Efeito'],
              linhas: [
                [
                  '`mainAxisAlignment`',
                  '`start`, `center`, `end`, `spaceBetween`, `spaceAround`, `spaceEvenly`',
                  'distribui ao longo da direção principal',
                ],
                [
                  '`crossAxisAlignment`',
                  '`start`, `center`, `end`, `stretch`',
                  'alinha no eixo perpendicular',
                ],
                ['`mainAxisSize`', '`min`, `max`', 'ocupa só o necessário ou o máximo'],
              ],
            },
          ],
        },
        {
          titulo: 'Expanded, Flexible e espaços',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "Row(\n  children: [\n    const Icon(Icons.person),\n    const SizedBox(width: 8),\n    Expanded(                                  // ocupa o espaço que sobrar\n      child: Text('Nome muito longo do solicitante do chamado', overflow: TextOverflow.ellipsis),\n    ),\n    const Text('14:30'),\n  ],\n)\n\nRow(children: [\n  Expanded(flex: 2, child: Container(color: Colors.blue, height: 40)),   // 2 partes\n  Expanded(flex: 1, child: Container(color: Colors.green, height: 40)),  // 1 parte\n])",
              legenda:
                '`Expanded` evita o erro de **overflow** quando o conteúdo é maior que o espaço.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Widget', 'Função'],
              linhas: [
                ['`Expanded`', 'força o filho a preencher o espaço restante'],
                ['`Flexible`', 'permite ocupar até o espaço restante (sem obrigar)'],
                ['`Spacer`', 'espaço elástico'],
                ['`SizedBox`', 'tamanho fixo ou espaçamento'],
                ['`Padding`', 'margem interna'],
                ['`Align` / `Center`', 'posiciona o filho'],
                ['`ConstrainedBox`', 'impõe limites de tamanho'],
              ],
            },
          ],
        },
        {
          titulo: 'Stack e listas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "Stack(\n  alignment: Alignment.bottomRight,\n  children: [\n    Image.network('https://exemplo.com/capa.jpg', width: double.infinity, fit: BoxFit.cover),\n    Padding(\n      padding: const EdgeInsets.all(8),\n      child: Chip(label: const Text('Novo')),\n    ),\n  ],\n)\n\nListView.builder(                              // cria só os itens visíveis\n  itemCount: chamados.length,\n  itemBuilder: (context, i) => CartaoChamado(titulo: chamados[i].titulo, status: chamados[i].status, aoToque: () {}),\n)\n\nGridView.count(crossAxisCount: 2, children: [ /* ... */ ])",
              legenda:
                '`ListView.builder` é essencial para listas longas: só constrói o que aparece.',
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
          titulo: 'Tela adaptável',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'class PainelAdaptavel extends StatelessWidget {\n  const PainelAdaptavel({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return SafeArea(                                        // evita entalhes e barras do sistema\n      child: LayoutBuilder(\n        builder: (context, restricoes) {\n          final larga = restricoes.maxWidth >= 720;\n          final lista = const ListaChamados();\n          final detalhe = const DetalheChamado();\n          return larga\n              ? Row(children: [\n                  Expanded(flex: 2, child: lista),          // tablet/desktop: duas colunas\n                  const VerticalDivider(width: 1),\n                  Expanded(flex: 3, child: detalhe),\n                ])\n              : lista;                                       // celular: uma coluna\n        },\n      ),\n    );\n  }\n}',
              legenda:
                '`LayoutBuilder` entrega o espaço **do pai**; `MediaQuery` entrega o da **tela inteira**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para montar um layout',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Desenhe os blocos', texto: 'Linhas, colunas e áreas empilhadas.' },
                {
                  titulo: 'Escolha o widget de cada bloco',
                  texto: '`Row`, `Column`, `Stack`, `ListView`.',
                },
                {
                  titulo: 'Dê flexibilidade ao conteúdo variável',
                  texto: '`Expanded` ou `Flexible` para textos e imagens.',
                },
                {
                  titulo: 'Teste em telas diferentes',
                  texto: 'Celular pequeno, grande, tablet, modo paisagem.',
                },
                {
                  titulo: 'Teste com textos longos e fonte ampliada',
                  texto: 'Acessibilidade revela os problemas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo: cabeçalho com avatar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                "Row(\n  crossAxisAlignment: CrossAxisAlignment.center,\n  children: [\n    const CircleAvatar(radius: 24, child: Text('RS')),\n    const SizedBox(width: 12),\n    Expanded(\n      child: Column(\n        crossAxisAlignment: CrossAxisAlignment.start,\n        mainAxisSize: MainAxisSize.min,\n        children: const [\n          Text('Ricardo Saes', style: TextStyle(fontWeight: FontWeight.bold)),\n          Text('Suporte de TI', style: TextStyle(color: Colors.grey)),\n        ],\n      ),\n    ),\n    IconButton(onPressed: () {}, icon: const Icon(Icons.settings)),\n  ],\n)",
              legenda:
                'Uma `Row` com um `Expanded` no meio é um dos padrões mais comuns de interface.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um app só é considerado "pronto" quando se comporta bem em diferentes tamanhos, orientações e escalas de fonte. Quem entende restrições e flexibilidade resolve os erros mais frequentes de layout, como o faixa amarela e preta de *overflow*, sem tentativa e erro, e entrega telas que funcionam em celulares, tablets e na web com o mesmo código.',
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
                '**Overflow (faixa amarela e preta):** conteúdo maior que o espaço. Use `Expanded`, `Flexible`, `Wrap`, `overflow: ellipsis` ou rolagem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`Expanded` fora de `Row`/`Column`/`Flex`:** erro de widget.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`ListView` dentro de `Column` sem altura definida:** erro de altura infinita. Use `Expanded` ou `shrinkWrap`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tamanhos fixos em pixels** para tudo: quebram em telas diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `SafeArea`:** conteúdo atrás do entalhe da câmera ou da barra de navegação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `Container` para tudo:** prefira `Padding`, `SizedBox` e `DecoratedBox` quando basta uma função.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar só em um aparelho:** orientações e escalas de fonte mudam o layout.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Acessibilidade:** respeite o tamanho da fonte do sistema e garanta áreas de toque de pelo menos 48 x 48 px.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de login funcionava no celular do desenvolvedor, mas em aparelhos menores o teclado cobria o botão e aparecia uma faixa de overflow. A solução foi envolver o conteúdo em um `SingleChildScrollView`, usar `Expanded`/`Spacer` com moderação e testar com o teclado aberto. A lição é que o layout precisa lidar com **espaço variável**, e não com um tamanho "ideal".',
            },
          ],
        },
        {
          titulo: 'Por dentro: restrições apertadas e soltas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As restrições têm um mínimo e um máximo para largura e altura. Se são **apertadas** (min = max), o filho não tem escolha: é o que faz `SizedBox(width: 100)` forçar o tamanho. Se são **soltas** (min = 0), o filho escolhe. `Row` e `Column` dão ao filho largura (ou altura) **ilimitada** no eixo principal, e é por isso que um `ListView` (que quer ocupar todo o espaço disponível) falha dentro de uma `Column` sem limite. Entender esse mecanismo transforma a mensagem "RenderBox was not laid out" ou "unbounded height" de um mistério em um diagnóstico direto.',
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
                ['Regra', 'restrições descem, tamanhos sobem, o pai posiciona'],
                ['`Row` / `Column`', 'horizontal / vertical'],
                ['`Expanded`', 'preenche o espaço restante'],
                ['`Stack`', 'sobrepõe widgets'],
                ['`ListView.builder`', 'listas longas e eficientes'],
                ['`LayoutBuilder` / `MediaQuery`', 'telas adaptáveis'],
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
                  'Qual a regra básica do layout do Flutter?',
                  'restrições descem, tamanhos sobem e o pai posiciona',
                ],
                [
                  'Para que serve o `Expanded`?',
                  'ocupar o espaço restante dentro de Row ou Column',
                ],
                ['Por que usar `ListView.builder`?', 'constrói apenas os itens visíveis'],
                ['O que causa o overflow?', 'conteúdo maior que o espaço disponível'],
                [
                  'Qual a diferença entre `LayoutBuilder` e `MediaQuery`?',
                  'o primeiro dá o espaço do pai; o segundo, o da tela',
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
                'Próxima aula: **Estado: setState, navegação e gerenciamento de estado**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
