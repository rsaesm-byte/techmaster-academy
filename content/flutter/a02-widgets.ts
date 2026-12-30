import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const fl02 = montar({
  id: 'flutter.m01.a02',
  titulo: 'Widgets: tudo é uma árvore de componentes',
  objetivo:
    'Entender que a interface do Flutter é uma árvore de widgets, a diferença entre StatelessWidget e StatefulWidget e como o método build descreve a tela.',
  pre: ['flutter.m01.a01'],
  min: 45,
  diag: mc(
    'No Flutter, o que forma a interface?',
    'Uma árvore de widgets',
    [
      ['Arquivos HTML', 'Flutter não usa HTML.'],
      ['Telas XML separadas', 'Isso é o Android nativo antigo.'],
    ],
    'Tudo é widget.',
    0,
  ),
  simples: {
    titulo: 'Peças que se encaixam',
    texto:
      'No Flutter **tudo é um widget**: o texto, o botão, a margem, a linha que organiza os itens. Os widgets se encaixam como blocos e formam uma **árvore**: o widget de cima contém os de baixo.\n\nExistem dois tipos principais:\n- **StatelessWidget:** não muda sozinho. Dado o que recebeu, desenha sempre o mesmo.\n- **StatefulWidget:** guarda um **estado** que muda (um contador, um campo digitado) e se redesenha quando isso acontece.\n\nO método **`build`** devolve a descrição da tela naquele momento. Quando o estado muda, o Flutter chama `build` de novo e atualiza só o que mudou na tela.',
    essencial:
      'A tela é uma árvore de widgets. Stateless não muda; Stateful guarda estado. build descreve a tela.',
    guiado:
      'Ao montar uma tela:\n1. Desenhe a árvore no papel.\n2. Escolha os widgets de layout (Column, Row).\n3. Coloque os widgets visíveis (Text, Image).\n4. Decida o que precisa de estado.',
    tecnico:
      'Widgets são **descrições leves e imutáveis**: o Flutter os recria o tempo todo, e é barato. Por isso divida a tela em widgets pequenos e reutilizáveis (um `CartaoCliente`) em vez de um `build` gigante. O **MaterialApp** e o **Scaffold** dão a estrutura (barra superior, corpo, botão flutuante) no estilo Material; há também o estilo Cupertino (iOS). Use `const` em widgets que nunca mudam: o Flutter os reaproveita. As **chaves** (`Key`) ajudam a identificar itens de uma lista quando eles mudam de posição.',
  },
  analogia: {
    titulo: 'Blocos de montar',
    texto:
      'A tela é um brinquedo de encaixe: cada bloco é um widget e blocos grandes guardam blocos menores. Trocar a cor de um bloco não obriga a refazer o brinquedo todo.',
    limites:
      'Os blocos de plástico são fixos; os widgets são leves e o Flutter os recria a cada mudança.',
  },
  demo: {
    titulo: 'Contando os widgets de uma árvore',
    instrucoes: 'Execute e adicione um filho.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tela = { tipo: "Scaffold", filhos: [\n  { tipo: "AppBar", filhos: [] },\n  { tipo: "Column", filhos: [{ tipo: "Text", filhos: [] }, { tipo: "Button", filhos: [] }] },\n] };\nconst contar = (w) => 1 + w.filhos.reduce((s, f) => s + contar(f), 0);\nconsole.log(contar(tela));',
    },
  },
  tecnica: {
    titulo: 'Divida em widgets pequenos',
    texto:
      'Quando um build passar de umas 40 linhas, extraia uma parte para um widget próprio. A leitura melhora e o Flutter redesenha menos coisa.',
  },
  diagrama: {
    titulo: 'A árvore de uma tela',
    nos: [
      { forma: 'inicio', texto: 'MaterialApp' },
      { forma: 'passo', texto: 'Scaffold: barra e corpo' },
      { forma: 'passo', texto: 'Column com os itens' },
      { forma: 'fim', texto: 'Text e Button nas folhas' },
    ],
    descricao: 'Pais contêm filhos.',
  },
  exemplo: {
    titulo: 'Um StatelessWidget',
    codigo: {
      linguagem: 'java',
      fonte:
        'class CartaoCliente extends StatelessWidget {\n  final String nome;\n  const CartaoCliente({super.key, required this.nome});\n\n  @override\n  Widget build(BuildContext context) {\n    return Card(\n      child: Padding(\n        padding: const EdgeInsets.all(16),\n        child: Text(nome),\n      ),\n    );\n  }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Não guarda estado: só desenha o que recebe.' },
      { linha: 2, texto: 'Dado fixo, passado pelo construtor.' },
      { linha: 5, texto: 'build devolve a descrição da tela.' },
      { linha: 7, texto: 'Card contém um Padding, que contém um Text.' },
    ],
  },
  extra: {
    contexto:
      'A divisão em widgets é a habilidade central do Flutter. Telas bem divididas são mais fáceis de manter, testar e reaproveitar.',
    fundamentos:
      '**Widget:** peça da interface.\n\n**Árvore:** widgets dentro de widgets.\n\n**Stateless/Stateful:** sem ou com estado.\n\n**build:** descreve a tela.',
    casos:
      '**Caso 1: lista de clientes.** Um widget por linha.\n\n**Caso 2: formulário.** Campos com estado.\n\n**Caso 3: tema do app.** Widget no topo da árvore.',
  },
  guiado: [
    mc(
      'Qual widget usar para um contador que muda ao tocar?',
      'StatefulWidget',
      [
        ['StatelessWidget', 'Stateless não guarda estado que muda.'],
        ['MaterialApp', 'É a raiz do app.'],
      ],
      'Estado que muda = Stateful.',
      0,
    ),
    mc(
      'O que o método build devolve?',
      'A descrição da tela naquele momento',
      [
        ['O banco de dados', 'build não acessa o banco.'],
        ['Um arquivo HTML', 'Flutter não usa HTML.'],
      ],
      'build monta a árvore.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quantos widgets tem a árvore?',
      'const t = { tipo: "Column", filhos: [{ tipo: "Text", filhos: [] }, { tipo: "Text", filhos: [] }] };\nconst contar = (w) => 1 + w.filhos.reduce((s, f) => s + contar(f), 0);\nconsole.log(contar(t));',
      ['3'],
      'A coluna mais os dois textos.',
      [{ resposta: '2', feedback: 'A própria Column também conta.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve usar const em um widget?',
      'Para o Flutter reaproveitá-lo, pois nunca muda',
      [
        ['Para deixá-lo invisível', 'const não esconde nada.'],
        ['Para pedir o estado ao banco', 'Não tem relação.'],
      ],
      'const economiza trabalho.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva contarWidgets(arvore): cada nó tem { tipo, filhos } (filhos é uma lista de nós). Devolva o total de nós da árvore, contando o raiz.',
    'function contarWidgets(arvore) {\n  // seu código aqui\n}\n',
    'function contarWidgets(arvore) {\n  let total = 1;\n  for (const f of arvore.filhos) total += contarWidgets(f);\n  return total;\n}\n',
    'contarWidgets',
    [
      { argumentos: [{ tipo: 'Text', filhos: [] }], esperado: 1 },
      {
        argumentos: [
          {
            tipo: 'Column',
            filhos: [
              { tipo: 'Text', filhos: [] },
              { tipo: 'Text', filhos: [] },
            ],
          },
        ],
        esperado: 3,
      },
      {
        argumentos: [
          {
            tipo: 'Scaffold',
            filhos: [
              { tipo: 'AppBar', filhos: [] },
              {
                tipo: 'Column',
                filhos: [
                  {
                    tipo: 'Row',
                    filhos: [
                      { tipo: 'Icon', filhos: [] },
                      { tipo: 'Text', filhos: [] },
                    ],
                  },
                  { tipo: 'Button', filhos: [] },
                ],
              },
            ],
          },
        ],
        esperado: 7,
      },
    ],
    [
      'O raiz já conta 1.',
      'Some o resultado de contarWidgets para cada filho.',
      'Folha: lista de filhos vazia, devolve 1.',
    ],
    'É uma recursão sobre a árvore de widgets.',
  ),
  rec: [
    associar(
      'Associe o widget à função.',
      [
        ['Scaffold', 'Estrutura da tela (barra e corpo)'],
        ['Column', 'Organiza os filhos na vertical'],
        ['Text', 'Mostra um texto'],
        ['StatefulWidget', 'Guarda estado que muda'],
      ],
      'Widgets comuns.',
    ),
    completar(
      'Complete: o método que descreve a tela.',
      'Widget ___(BuildContext context)',
      [{ aceitas: ['build'] }],
      'build devolve o widget raiz da parte.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre StatelessWidget e StatefulWidget.',
    modelo:
      'Stateless desenha sempre o mesmo resultado a partir do que recebeu e não guarda dados que mudam. Stateful guarda um estado que muda (um contador, um texto digitado) e, quando o estado muda, o Flutter chama build de novo para atualizar a tela.',
    rubrica: [
      'Disse que um não guarda estado',
      'Disse que o outro guarda estado que muda',
      'Mencionou rebuild ou redesenhar a tela',
    ],
  },
  resumo: [
    'Tudo no Flutter é widget.',
    'A tela é uma árvore.',
    'Stateless não muda; Stateful guarda estado.',
    'Divida em widgets pequenos.',
  ],
  cards: [
    ['O que é um widget?', 'Uma peça da interface.'],
    ['O que faz o build?', 'Descreve a tela naquele momento.'],
    ['Quando usar Stateful?', 'Quando há estado que muda.'],
    ['Por que const?', 'Permite reaproveitar widgets.'],
  ],
  conexoes: {
    disciplinas: [
      'POO: classes e herança.',
      'Vue.js: componentes em árvore.',
      'UX: hierarquia visual da tela.',
    ],
    profissional: 'Pensar em componentes serve para Flutter, Vue e qualquer interface moderna.',
  },
});
