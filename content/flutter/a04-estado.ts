import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const fl04 = montar({
  id: 'flutter.m01.a04',
  titulo: 'Estado: setState, navegação e gerenciamento de estado',
  objetivo:
    'Atualizar a tela com setState, entender por que e quando usar gerenciadores de estado (Provider, Riverpod, Bloc) e navegar entre telas.',
  pre: ['flutter.m01.a03'],
  min: 45,
  diag: mc(
    'O que o setState faz?',
    'Avisa o Flutter que o estado mudou, para redesenhar a tela',
    [
      ['Salva o app no celular', 'Não persiste nada.'],
      ['Fecha o aplicativo', 'Não fecha.'],
    ],
    'setState dispara o rebuild.',
    0,
  ),
  simples: {
    titulo: 'Quando o dado muda, a tela muda',
    texto:
      'Em um **StatefulWidget** o dado que muda fica na classe de **estado**. Para alterá-lo você chama **`setState(() { ... })`**; o Flutter então executa `build` de novo e a tela mostra o valor novo. Sem o `setState`, o valor muda na memória, mas a tela não.\n\nO `setState` serve para estado **local** de um widget. Quando vários widgets em telas diferentes precisam do mesmo dado (o carrinho, o usuário logado), usa-se um **gerenciador de estado**: **Provider**, **Riverpod**, **Bloc** ou outros. A ideia comum é guardar o estado **fora** dos widgets e fazer a tela **reagir** às mudanças.\n\nPara mudar de tela, o Flutter mantém uma **pilha**: `Navigator.push` empilha uma tela e `Navigator.pop` volta. Pacotes como o **go_router** trabalham com rotas por endereço.',
    essencial:
      'setState redesenha o widget; para estado compartilhado use Provider, Riverpod ou Bloc. Navigator empilha telas.',
    guiado:
      'Para decidir onde guardar o estado:\n1. Só um widget usa? setState local.\n2. Vários widgets da mesma tela? Suba o estado para o pai.\n3. Várias telas? Um gerenciador de estado.',
    tecnico:
      'Prefira estado **imutável**: em vez de alterar a lista, crie uma nova lista com a mudança. Isso torna as mudanças fáceis de detectar e de testar. Em Bloc, a tela envia **eventos** e recebe **estados**; a lógica fica em uma classe sem Flutter, o que a torna fácil de testar. Não faça trabalho pesado ou chamadas de rede dentro do `build`: ele roda muitas vezes. Se um `setState` for chamado depois de o widget ser descartado (por exemplo, após um `await` longo), verifique `mounted` antes.',
  },
  analogia: {
    titulo: 'Placar de um jogo',
    texto:
      'O placar (estado) fica em um lugar só. Quando um ponto é marcado, o placar atualiza e todos que olham para ele veem o número novo. Cada torcedor manter a própria contagem causaria divergências.',
    limites:
      'O placar de um jogo é um só; num app grande, é preciso garantir que todas as telas olhem para a mesma fonte.',
  },
  demo: {
    titulo: 'Estado imutável',
    instrucoes: 'Execute: a lista antiga não muda.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const antes = [{ id: 1, qtd: 1 }];\nconst depois = antes.map((i) => (i.id === 1 ? { ...i, qtd: i.qtd + 1 } : i));\nconsole.log(antes[0].qtd, depois[0].qtd);',
    },
  },
  tecnica: {
    titulo: 'Estado no menor lugar possível',
    texto:
      'Comece com o estado no widget que o usa e só suba para um gerenciador quando um segundo lugar precisar do mesmo dado. Isso evita complexidade antes da hora.',
  },
  diagrama: {
    titulo: 'Fluxo de estado',
    nos: [
      { forma: 'inicio', texto: 'Usuário toca no botão' },
      { forma: 'passo', texto: 'Evento muda o estado' },
      { forma: 'passo', texto: 'Flutter chama build de novo' },
      { forma: 'fim', texto: 'Tela mostra o valor novo' },
    ],
    descricao: 'O estado é a fonte da tela.',
  },
  exemplo: {
    titulo: 'Contador com setState',
    codigo: {
      linguagem: 'java',
      fonte:
        'class Contador extends StatefulWidget {\n  const Contador({super.key});\n  @override\n  State<Contador> createState() => _ContadorState();\n}\n\nclass _ContadorState extends State<Contador> {\n  int _total = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return ElevatedButton(\n      onPressed: () => setState(() => _total++),\n      child: Text("Toques: $_total"),\n    );\n  }\n}',
    },
    comentarios: [
      { linha: 3, texto: 'O widget cria o seu objeto de estado.' },
      { linha: 8, texto: 'O valor que muda fica no State.' },
      { linha: 13, texto: 'setState avisa o Flutter, que chama build.' },
      { linha: 14, texto: 'A tela mostra o valor atual.' },
    ],
  },
  extra: {
    contexto:
      'Quase todo bug de interface em aplicativos vem de estado: dado desatualizado, duplicado ou fora de lugar. Organizá-lo bem é o que separa um app pequeno de um que cresce.',
    fundamentos:
      '**setState:** atualização local.\n\n**Provider/Riverpod/Bloc:** estado compartilhado.\n\n**Navigator:** pilha de telas.\n\n**Imutabilidade:** cria um novo estado em vez de alterar.',
    casos:
      '**Caso 1: carrinho.** Várias telas leem os itens.\n\n**Caso 2: usuário logado.** Estado global.\n\n**Caso 3: formulário.** Estado local com setState.',
  },
  guiado: [
    mc(
      'Para um dado usado em várias telas, o que costuma ser melhor?',
      'Um gerenciador de estado, como Provider ou Riverpod',
      [
        ['Várias variáveis soltas', 'Elas ficam divergentes.'],
        ['Chamar setState em todas as telas', 'setState é local a um widget.'],
      ],
      'Estado compartilhado precisa de um dono.',
      0,
    ),
    mc(
      'O que Navigator.push faz?',
      'Empilha uma tela nova sobre a atual',
      [
        ['Fecha o app', 'Não fecha.'],
        ['Apaga os dados', 'Não mexe nos dados.'],
      ],
      'Pilha de telas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const antes = [{ id: 1, qtd: 2 }];\nconst depois = antes.map((i) => ({ ...i, qtd: i.qtd + 1 }));\nconsole.log(antes[0].qtd, depois[0].qtd);',
      ['2 3'],
      'A lista antiga fica igual; a nova tem o valor atualizado.',
      [{ resposta: '3 3', feedback: 'O estado imutável não altera o objeto antigo.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não fazer chamadas de rede dentro do build?',
      'Porque o build roda muitas vezes',
      [
        ['Porque build não aceita texto', 'Aceita.'],
        ['Porque o Flutter proíbe internet', 'Não proíbe; o problema é a repetição.'],
      ],
      'build deve ser leve.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva reduzirCarrinho(estado, acao): estado é { itens: [{ id, qtd }] }. Ações: { tipo: "adicionar", id } soma 1 à quantidade do item (cria com qtd 1 se não existir); { tipo: "remover", id } subtrai 1 (e tira o item da lista se chegar a 0); { tipo: "limpar" } esvazia. Devolva um NOVO estado, sem modificar o recebido. Ação desconhecida devolve o estado igual.',
    'function reduzirCarrinho(estado, acao) {\n  // seu código aqui\n}\n',
    'function reduzirCarrinho(estado, acao) {\n  if (acao.tipo === "adicionar") {\n    const existe = estado.itens.some((i) => i.id === acao.id);\n    const itens = existe\n      ? estado.itens.map((i) => (i.id === acao.id ? { ...i, qtd: i.qtd + 1 } : i))\n      : [...estado.itens, { id: acao.id, qtd: 1 }];\n    return { itens };\n  }\n  if (acao.tipo === "remover") {\n    const itens = estado.itens\n      .map((i) => (i.id === acao.id ? { ...i, qtd: i.qtd - 1 } : i))\n      .filter((i) => i.qtd > 0);\n    return { itens };\n  }\n  if (acao.tipo === "limpar") return { itens: [] };\n  return estado;\n}\n',
    'reduzirCarrinho',
    [
      {
        argumentos: [{ itens: [] }, { tipo: 'adicionar', id: 'a' }],
        esperado: { itens: [{ id: 'a', qtd: 1 }] },
      },
      {
        argumentos: [{ itens: [{ id: 'a', qtd: 1 }] }, { tipo: 'adicionar', id: 'a' }],
        esperado: { itens: [{ id: 'a', qtd: 2 }] },
      },
      {
        argumentos: [{ itens: [{ id: 'a', qtd: 2 }] }, { tipo: 'remover', id: 'a' }],
        esperado: { itens: [{ id: 'a', qtd: 1 }] },
      },
      {
        argumentos: [
          {
            itens: [
              { id: 'a', qtd: 1 },
              { id: 'b', qtd: 3 },
            ],
          },
          { tipo: 'remover', id: 'a' },
        ],
        esperado: { itens: [{ id: 'b', qtd: 3 }] },
      },
      {
        argumentos: [{ itens: [{ id: 'a', qtd: 1 }] }, { tipo: 'limpar' }],
        esperado: { itens: [] },
      },
      {
        argumentos: [{ itens: [{ id: 'a', qtd: 1 }] }, { tipo: 'outra' }],
        esperado: { itens: [{ id: 'a', qtd: 1 }] },
      },
    ],
    [
      'Use map para atualizar um item sem mexer nos outros.',
      'Em "remover", depois do map use filter para tirar quantidades zeradas.',
      'Sempre devolva um objeto novo { itens }.',
    ],
    'É o padrão reducer, usado por Bloc, Redux e outros gerenciadores.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['setState', 'Estado local de um widget'],
        ['Provider/Riverpod', 'Estado compartilhado'],
        ['Bloc', 'Eventos e estados com lógica separada'],
        ['Navigator', 'Pilha de telas'],
      ],
      'Estado e navegação.',
    ),
    completar(
      'Complete: avisar o Flutter que o estado mudou.',
      '___(() => _total++);',
      [{ aceitas: ['setState'] }],
      'setState dispara o rebuild.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o estado imutável facilita a vida em apps Flutter.',
    modelo:
      'Porque, em vez de alterar um objeto no lugar, cria-se uma cópia nova com a mudança. Isso deixa claro quando algo mudou (o objeto é outro), evita alterações inesperadas por outras partes do app e facilita testar a lógica.',
    rubrica: [
      'Disse que cria uma cópia nova',
      'Falou em detectar a mudança',
      'Mencionou evitar efeitos inesperados ou testes',
    ],
  },
  resumo: [
    'setState atualiza a tela do widget.',
    'Estado compartilhado pede um gerenciador.',
    'Prefira estado imutável.',
    'Navigator empilha e desempilha telas.',
  ],
  cards: [
    ['O que o setState faz?', 'Redesenha o widget com o estado novo.'],
    ['Quando usar Provider ou Bloc?', 'Quando várias telas usam o mesmo dado.'],
    ['O que é estado imutável?', 'Mudar criando uma cópia nova.'],
    ['O que é a pilha de telas?', 'Telas empilhadas pelo Navigator.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: map e spread.',
      'Vue.js: estado reativo.',
      'Engenharia de Software: testes de lógica.',
    ],
    profissional: 'Gerenciar bem o estado é a base de apps que crescem.',
  },
});
