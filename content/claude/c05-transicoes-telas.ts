import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl13 = montar({
  id: 'claude.m03.a05',
  titulo: 'Transições entre telas e microinterações: orquestrando o movimento no sistema',
  objetivo:
    'Planejar o movimento do sistema como um todo: entradas e saídas de tela, estados de carregamento, feedback de ação e entrada em cascata, e saber pedir a orquestração ao Claude.',
  pre: ['claude.m03.a04'],
  min: 45,
  diag: mc(
    'Qual é a função principal de uma microinteração?',
    'Dar feedback claro sobre o que aconteceu',
    [
      ['Enfeitar sem motivo', 'Pesquisas de tendência falam em movimento com propósito.'],
      ['Esconder erros', 'Ela deve ajudar a entender o estado.'],
    ],
    'Movimento com propósito.',
    0,
  ),
  simples: {
    titulo: 'O movimento como idioma do sistema',
    texto:
      'Em vez de animar cada coisa solta, defina uma **linguagem de movimento**: poucas regras que valem para o sistema todo.\n- **Entrada:** como as telas e os itens aparecem (por exemplo, sobem 8 px e surgem em 250 ms).\n- **Saída:** mais rápida que a entrada (150 ms), pois a pessoa já decidiu seguir.\n- **Feedback:** botão que afunda ao clicar, campo que sacode ao dar erro, marca de "salvo" que aparece e some.\n- **Carregamento:** *skeleton* (esqueleto cinza no formato do conteúdo) no lugar de uma roda girando eterna.\n- **Cascata (stagger):** itens de uma lista entram com atraso crescente; o total precisa ser curto.\n- **Transição de tela:** continuidade entre telas, para a pessoa não se perder.\n\nGuarde os números em **tokens de movimento** (`--duracao-curta`, `--duracao-media`, `--curva-entrada`) e peça ao Claude para usá-los em todo lugar.',
    essencial:
      'Defina uma linguagem de movimento com tokens. Entrada mais longa que saída; feedback para toda ação; skeleton no carregamento; cascata curta.',
    guiado:
      'Para pedir orquestração:\n1. Peça os tokens de movimento.\n2. Descreva as regras de entrada, saída e feedback.\n3. Peça a cascata com tempo total máximo.\n4. Peça skeleton e estado de erro.\n5. Peça a versão sem movimento.',
    tecnico:
      'Segundo a MDN, a View Transition API permite animar entre duas visões de um site, tanto dentro de uma página (`startViewTransition()`) quanto entre páginas (`@view-transition`); os pseudoelementos `::view-transition-old()` e `::view-transition-new()` permitem estilizar a saída e a entrada. Em sistemas de página única como o TechMaster, a troca de rota é um bom ponto para uma transição curta. Mantenha o total da cascata baixo (por exemplo, até 400 ms): uma lista longa não pode atrasar a leitura. E toda transição precisa de uma alternativa para `prefers-reduced-motion`. Fontes: MDN (conferida em 30/12/2026) e artigos de tendências sobre movimento com função, não só enfeite.',
  },
  analogia: {
    titulo: 'Sinalização de um aeroporto',
    texto:
      'Placas, setas e luzes seguem uma lógica única para você nunca se perder. Se cada corredor tivesse uma linguagem diferente, haveria confusão. A linguagem de movimento faz o mesmo no sistema.',
    limites:
      'No aeroporto a sinalização é estática; no sistema, o movimento também mostra o que mudou.',
  },
  demo: {
    titulo: 'Atrasos em cascata',
    instrucoes: 'Execute: mostra o atraso de cada item.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const n = 5, passo = 60, duracao = 250;\nconst atrasos = Array.from({ length: n }, (_, i) => i * passo);\nconst total = (n - 1) * passo + duracao;\nconsole.log(atrasos.join(" | "), "total:", total, "ms");',
    },
  },
  tecnica: {
    titulo: 'Peça os tokens e o limite total',
    texto:
      'Escreva: "Crie tokens de movimento (curto 150 ms, médio 250 ms, longo 400 ms; curvas de entrada e saída) e aplique em todo o sistema. A cascata de listas não pode passar de 400 ms no total."',
  },
  diagrama: {
    titulo: 'Ciclo de feedback de uma ação',
    nos: [
      { forma: 'inicio', texto: 'Pessoa clica em Salvar' },
      { forma: 'passo', texto: 'Botão afunda e mostra carregando' },
      { forma: 'decisao', texto: 'Deu certo?' },
      { forma: 'passo', texto: 'Sim: marca de salvo' },
      { forma: 'fim', texto: 'Não: erro claro e sacudida curta' },
    ],
    descricao: 'Cada estado tem um feedback visível.',
  },
  exemplo: {
    titulo: 'Pedido de linguagem de movimento',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Crie a linguagem de movimento do sistema, só com CSS e tokens:\n\n- Tokens: --duracao-curta 150ms, --duracao-media 250ms, --duracao-longa 400ms; curva de entrada ease-out, de saída ease-in.\n- Entrada de tela: sobe 8px e aparece em --duracao-media.\n- Saída de tela: some em --duracao-curta.\n- Listas: itens entram em cascata de 50ms; total máximo 400ms.\n- Botões: afundam 1px ao clicar; mostram "Salvando" e depois "Salvo".\n- Carregamento: skeleton no formato do conteúdo.\n- Erro: sacudida curta no campo e mensagem de texto (não só cor).\n\nIncluir prefers-reduced-motion: troque movimentos por fade de 100ms.',
    },
    comentarios: [
      { linha: 3, texto: 'Os números ficam em tokens, fáceis de mudar.' },
      { linha: 6, texto: 'A cascata tem um teto total.' },
      { linha: 8, texto: 'Skeleton evita a roda eterna.' },
      { linha: 9, texto: 'Erro com texto, não só com cor ou movimento.' },
      { linha: 11, texto: 'Versão para movimento reduzido.' },
    ],
  },
  extra: {
    contexto:
      'A linguagem de movimento dá coerência ao sistema inteiro e ajuda as pessoas a entenderem o que aconteceu.',
    fundamentos:
      '**Microinteração:** pequeno feedback de uma ação.\n\n**Skeleton:** esqueleto do conteúdo durante o carregamento.\n\n**Stagger:** entrada em cascata.\n\n**Tokens de movimento:** durações e curvas reutilizáveis.',
    casos:
      '**Caso 1: formulário com feedback.**\n\n**Caso 2: lista de tarefas que entra em cascata.**\n\n**Caso 3: troca de rota com transição curta.**',
  },
  guiado: [
    mc(
      'Qual deve ser mais rápida: a entrada ou a saída de uma tela?',
      'A saída, pois a pessoa já decidiu seguir',
      [
        ['A entrada, sempre', 'Entrada pode ser um pouco mais longa para orientar.'],
        ['Ambas devem ser iguais e longas', 'Saídas longas dão sensação de lentidão.'],
      ],
      'Saída curta.',
      0,
    ),
    mc(
      'Por que usar skeleton em vez de uma roda girando?',
      'Porque mostra o formato do conteúdo e dá noção de progresso',
      [
        ['Porque é proibido usar rodas', 'Rodas são válidas em casos curtos.'],
        [
          'Porque skeleton carrega mais rápido',
          'Ele não acelera o carregamento; muda a percepção.',
        ],
      ],
      'Percepção de espera.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o tempo total?',
      'const n = 4, passo = 50, dur = 200;\nconsole.log((n - 1) * passo + dur);',
      ['350'],
      'O último item começa em 150 e dura 200: 350.',
      [{ resposta: '200', feedback: 'Faltou somar o atraso do último item.' }],
      [],
      'javascript',
    ),
    mc(
      'Como indicar um erro de forma acessível?',
      'Com texto e movimento curto, não só com cor',
      [
        ['Só com a cor vermelha', 'Quem tem daltonismo pode não perceber.'],
        ['Só com uma sacudida', 'Quem tem movimento reduzido não verá.'],
      ],
      'Mais de um sinal.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva linhaDoTempo(n, passo, duracao): n é o número de itens, passo é o atraso entre o começo de um item e o do próximo, e duracao é a duração de cada item (todos em milissegundos). Devolva { atrasos, total }: atrasos é a lista dos atrasos (0, passo, 2*passo, ...) e total é o instante em que o último item termina ((n - 1) * passo + duracao). Para n = 0, devolva { atrasos: [], total: 0 }.',
    'function linhaDoTempo(n, passo, duracao) {\n  // seu código aqui\n}\n',
    'function linhaDoTempo(n, passo, duracao) {\n  if (n <= 0) return { atrasos: [], total: 0 };\n  const atrasos = [];\n  for (let i = 0; i < n; i++) atrasos.push(i * passo);\n  return { atrasos, total: (n - 1) * passo + duracao };\n}\n',
    'linhaDoTempo',
    [
      { argumentos: [5, 60, 250], esperado: { atrasos: [0, 60, 120, 180, 240], total: 490 } },
      { argumentos: [1, 100, 300], esperado: { atrasos: [0], total: 300 } },
      { argumentos: [0, 50, 200], esperado: { atrasos: [], total: 0 } },
      { argumentos: [3, 0, 100], esperado: { atrasos: [0, 0, 0], total: 100 } },
      { argumentos: [4, 50, 200], esperado: { atrasos: [0, 50, 100, 150], total: 350 } },
    ],
    [
      'Trate n = 0 primeiro.',
      'Cada atraso é i * passo.',
      'O total termina no último item: (n - 1) * passo + duracao.',
    ],
    'É o cálculo por trás de qualquer entrada em cascata: o total precisa ficar dentro do seu limite.',
  ),
  rec: [
    associar(
      'Associe o recurso ao propósito.',
      [
        ['Skeleton', 'Mostrar o formato do conteúdo ao carregar'],
        ['Stagger', 'Entrada em cascata dos itens'],
        ['Tokens de movimento', 'Durações e curvas reutilizáveis'],
        ['Feedback de ação', 'Mostrar que o clique foi entendido'],
      ],
      'Peças da linguagem de movimento.',
    ),
    completar(
      'Complete o atraso de cada item da lista.',
      'animation-___: calc(var(--i) * 50ms);',
      [{ aceitas: ['delay'] }],
      'animation-delay define quando a animação começa.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria ao Claude uma linguagem de movimento para um sistema.',
    modelo:
      'Pediria tokens de movimento com durações e curvas, regras de entrada, saída e feedback, cascata com tempo total máximo, skeleton no carregamento e erro com texto. Incluiria a versão de movimento reduzido e pediria para aplicar os tokens em todo o sistema.',
    rubrica: [
      'Citou tokens de movimento',
      'Citou entrada, saída ou feedback',
      'Citou limite de cascata ou movimento reduzido',
    ],
  },
  resumo: [
    'Defina uma linguagem de movimento com tokens.',
    'Entrada e saída com tempos diferentes.',
    'Todo clique recebe feedback; carregamento usa skeleton.',
    'Cascata curta e versão sem movimento.',
  ],
  cards: [
    ['O que é uma microinteração?', 'Um pequeno feedback de uma ação.'],
    ['O que é skeleton?', 'Esqueleto do conteúdo durante o carregamento.'],
    ['O que limita a cascata?', 'O tempo total máximo.'],
    ['O que são tokens de movimento?', 'Durações e curvas reutilizáveis.'],
  ],
  conexoes: {
    disciplinas: [
      'UX: feedback e estados.',
      'CSS: animation-delay e variáveis.',
      'Acessibilidade: movimento reduzido.',
    ],
    profissional: 'Movimento coerente aumenta a confiança no produto.',
  },
});
