import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl10 = montar({
  id: 'claude.m03.a02',
  titulo: 'Animações e transições em CSS: o básico que dá vida ao sistema',
  objetivo:
    'Entender transition, keyframes, duração, atraso e curvas (easing), animar com transform e opacity e saber pedir cada animação ao Claude com precisão.',
  pre: ['claude.m03.a01'],
  min: 45,
  diag: mc(
    'Qual propriedade costuma ser a mais segura para animar com fluidez?',
    'transform (e opacity)',
    [
      ['width', 'Mexe no layout e pode causar travadas.'],
      ['top e left', 'Também mexem no layout a cada quadro.'],
    ],
    'transform e opacity são baratas para o navegador.',
    0,
  ),
  simples: {
    titulo: 'Dois jeitos de mover coisas',
    texto:
      'No CSS existem duas ferramentas principais:\n- **`transition`:** anima a mudança entre dois estados quando algo acontece (passar o mouse, focar, adicionar uma classe). Você escreve a propriedade, a duração e a curva: `transition: transform 200ms ease-out;`.\n- **`@keyframes` + `animation`:** define uma sequência com vários passos (0%, 50%, 100%) que roda sozinha, repete ou alterna: um pulsar, um carregamento, uma entrada de tela.\n\nTrês ideias definem o "sentimento" do movimento:\n- **Duração:** de 100 a 300 ms para respostas a cliques; mais longa só para entradas grandes.\n- **Curva (easing):** `ease-out` começa rápido e freia (natural para entradas); `ease-in` acelera (saídas); `linear` é mecânico.\n- **Atraso (delay)** e **escalonamento (stagger)**: itens que entram um depois do outro.\n\nPara fluidez, prefira animar **transform** (mover, escalar, girar) e **opacity** (aparecer e sumir).',
    essencial:
      'transition anima entre dois estados; keyframes cria sequências. Duração, curva e atraso dão o sentimento. Prefira transform e opacity.',
    guiado:
      'Para pedir uma animação ao Claude:\n1. Diga o elemento e o gatilho (hover, clique, entrada).\n2. Diga o que muda (sobe 4px, aparece).\n3. Dê duração e curva.\n4. Peça a versão para movimento reduzido.\n5. Peça só transform e opacity.',
    tecnico:
      'O navegador consegue animar `transform` e `opacity` sem recalcular o layout, por isso são mais fluidas; animar `width`, `height`, `top` ou `left` força recálculo a cada quadro. Use `will-change` com parcimônia. Respeite quem prefere menos movimento com `@media (prefers-reduced-motion: reduce)`: segundo a MDN, o recurso é Baseline "Widely available" desde janeiro de 2020, e recomenda trocar movimentos grandes (escalar, deslizar) por efeitos suaves como fade. Fonte: MDN, conferida em 30/12/2026.',
  },
  analogia: {
    titulo: 'Uma porta com mola',
    texto:
      'Uma porta pode abrir seca ou com uma mola que freia no final. O que muda é a curva: o mesmo movimento, com outro sentimento. A duração é a pressa da porta; o atraso é a hora em que ela começa.',
    limites: 'No CSS você descreve a mola em números, e pode dar a cada elemento a sua.',
  },
  demo: {
    titulo: 'Curvas de movimento',
    instrucoes: 'Execute: compara o progresso de cada curva em 5 instantes.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const curvas = { linear: t => t, entrada: t => t * t, saida: t => 1 - (1 - t) * (1 - t) };\nfor (const [nome, f] of Object.entries(curvas)) {\n  const pontos = [0, 0.25, 0.5, 0.75, 1].map(t => f(t).toFixed(2));\n  console.log(nome.padEnd(8), pontos.join("  "));\n}',
    },
  },
  tecnica: {
    titulo: 'Peça os números e a razão',
    texto:
      'Em vez de "anime suavemente", diga "200 ms, ease-out, subir 4px e aparecer" e peça ao Claude que explique por que escolheu essa curva. Números claros dão resultados repetíveis.',
  },
  diagrama: {
    titulo: 'Escolhendo a animação',
    nos: [
      { forma: 'inicio', texto: 'Algo precisa de feedback' },
      { forma: 'decisao', texto: 'Dois estados simples?' },
      { forma: 'passo', texto: 'Sim: transition' },
      { forma: 'fim', texto: 'Não: @keyframes em sequência' },
    ],
    descricao: 'transition para estados, keyframes para sequências.',
  },
  exemplo: {
    titulo: 'Botão com transição e entrada com keyframes',
    codigo: {
      linguagem: 'css',
      fonte:
        '.botao {\n  transition: transform 150ms ease-out, box-shadow 150ms ease-out;\n}\n.botao:hover { transform: translateY(-2px); }\n\n@keyframes entrar {\n  from { opacity: 0; transform: translateY(8px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.cartao { animation: entrar 300ms ease-out both; }\n\n@media (prefers-reduced-motion: reduce) {\n  .cartao { animation: none; }\n  .botao { transition: none; }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Só transform e sombra mudam: barato para o navegador.' },
      { linha: 3, texto: 'translateY negativo sobe o botão 2px.' },
      { linha: 5, texto: '@keyframes descreve a sequência.' },
      { linha: 10, texto: 'Respeita quem pediu menos movimento.' },
    ],
  },
  extra: {
    contexto:
      'Animações bem escolhidas dão feedback e orientação; mal escolhidas atrapalham e causam travadas.',
    fundamentos:
      '**transition:** muda entre estados.\n\n**@keyframes:** sequência de passos.\n\n**easing:** curva de velocidade.\n\n**stagger:** atraso entre itens.',
    casos:
      '**Caso 1: botão que reage ao toque.**\n\n**Caso 2: lista que entra em cascata.**\n\n**Caso 3: indicador de carregamento.**',
  },
  guiado: [
    mc(
      'Para animar um cartão aparecendo e subindo, o que é melhor animar?',
      'opacity e transform',
      [
        ['height e margin', 'Forçam recálculo de layout.'],
        ['top e left', 'Também mexem no layout.'],
      ],
      'Barato para o navegador.',
      0,
    ),
    mc(
      'Qual curva costuma ser natural para algo que entra na tela?',
      'ease-out, que começa rápido e freia',
      [
        ['linear, sempre', 'Parece mecânico para entradas.'],
        ['ease-in, que começa lento e acelera', 'É mais usada em saídas.'],
      ],
      'Entrada freia; saída acelera.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual progresso a curva "saida" tem no meio (t = 0,5)?',
      'const saida = t => 1 - (1 - t) * (1 - t);\nconsole.log(saida(0.5));',
      ['0.75'],
      '1 - 0,5 × 0,5 = 0,75: a curva avança rápido no começo.',
      [{ resposta: '0.5', feedback: 'Isso seria linear; a curva de saída adianta o progresso.' }],
      [],
      'javascript',
    ),
    mc(
      'O que faz @media (prefers-reduced-motion: reduce)?',
      'Aplica estilos para quem pediu menos movimento no dispositivo',
      [
        ['Reduz o tamanho do arquivo CSS', 'Não tem relação com tamanho.'],
        [
          'Desliga todas as animações do site automaticamente',
          'Você precisa escrever as regras dentro dele.',
        ],
      ],
      'Acessibilidade de movimento.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva interpolar(de, para, t, curva): devolve o valor entre "de" e "para" no instante t (de 0 a 1; limite t a esse intervalo). A curva pode ser "linear" (p = t), "entrada" (p = t*t), "saida" (p = 1 - (1-t)*(1-t)) ou "suave" (p = t*t*(3 - 2*t)). Resultado = de + (para - de) * p, arredondado para 3 casas decimais. Curva desconhecida usa "linear".',
    'function interpolar(de, para, t, curva) {\n  // seu código aqui\n}\n',
    'function interpolar(de, para, t, curva) {\n  const x = Math.min(1, Math.max(0, t));\n  let p = x;\n  if (curva === "entrada") p = x * x;\n  else if (curva === "saida") p = 1 - (1 - x) * (1 - x);\n  else if (curva === "suave") p = x * x * (3 - 2 * x);\n  return Math.round((de + (para - de) * p) * 1000) / 1000;\n}\n',
    'interpolar',
    [
      { argumentos: [0, 100, 0.5, 'linear'], esperado: 50 },
      { argumentos: [0, 100, 0.5, 'entrada'], esperado: 25 },
      { argumentos: [0, 100, 0.5, 'saida'], esperado: 75 },
      { argumentos: [10, 20, 0.25, 'suave'], esperado: 11.563 },
      { argumentos: [0, 100, 2, 'linear'], esperado: 100 },
      { argumentos: [0, 100, -1, 'saida'], esperado: 0 },
      { argumentos: [5, 15, 0.3, 'xyz'], esperado: 8 },
    ],
    [
      'Limite t com Math.min e Math.max.',
      'Calcule o progresso p conforme a curva.',
      'Arredonde: Math.round(valor * 1000) / 1000.',
    ],
    'É o coração de qualquer animação: converter o tempo em posição usando uma curva.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao uso.',
      [
        ['transition', 'Muda suavemente entre dois estados'],
        ['@keyframes', 'Sequência com vários passos'],
        ['ease-out', 'Começa rápido e freia'],
        ['prefers-reduced-motion', 'Respeita quem quer menos movimento'],
      ],
      'Ferramentas de animação em CSS.',
    ),
    completar(
      'Complete a transição de 200 ms.',
      'transition: transform ___ ease-out;',
      [{ aceitas: ['200ms', '0.2s', '.2s'] }],
      'A duração vem depois da propriedade.',
      'css',
    ),
  ],
  explique: {
    enunciado:
      'Explique como você pediria ao Claude uma animação de entrada para uma lista de cartões.',
    modelo:
      'Descreveria o elemento e o gatilho (a lista aparece), o que muda (opacity de 0 a 1 e subir 8px), a duração de 300 ms com ease-out e um atraso crescente de 50 ms por item. Pediria só transform e opacity e a regra de prefers-reduced-motion que remove o movimento.',
    rubrica: [
      'Citou o que muda e o gatilho',
      'Citou duração e curva',
      'Citou movimento reduzido ou transform e opacity',
    ],
  },
  resumo: [
    'transition entre estados; keyframes em sequência.',
    'Duração, curva e atraso dão o sentimento.',
    'Prefira transform e opacity.',
    'Sempre ofereça a versão de movimento reduzido.',
  ],
  cards: [
    ['transition ou keyframes?', 'Dois estados: transition. Sequência: keyframes.'],
    ['O que animar para ser fluido?', 'transform e opacity.'],
    ['Para que serve o stagger?', 'Entrada dos itens um depois do outro.'],
    ['O que faz prefers-reduced-motion?', 'Aplica regras para quem pediu menos movimento.'],
  ],
  conexoes: {
    disciplinas: [
      'CSS: propriedades e variáveis.',
      'Matemática: interpolação.',
      'Acessibilidade: movimento reduzido.',
    ],
    profissional: 'Animações com propósito melhoram a usabilidade.',
  },
});
