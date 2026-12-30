import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl17 = montar({
  id: 'claude.m03.a09',
  titulo: 'Layouts e estilos com personalidade: bento, brutalismo, retrô e mais',
  objetivo:
    'Conhecer um catálogo de estilos visuais (bento, neo-brutalismo, vidro, retrô, editorial, minimalista, maximalista, feito à mão) e de layouts, e pedir cada um ao Claude com palavras próprias, sem copiar marcas.',
  pre: ['claude.m03.a08'],
  min: 50,
  diag: mc(
    'O que é um layout em bento grid?',
    'Blocos de tamanhos diferentes organizados numa grade',
    [
      ['Uma lista simples de itens iguais', 'Isso é uma lista, não um bento.'],
      ['Um menu que desliza', 'Não tem relação com menus.'],
    ],
    'Blocos variados em grade.',
    0,
  ),
  simples: {
    titulo: 'Um cardápio de estilos',
    texto:
      'Estilos visuais citados em tendências de 2026 e como descrevê-los ao Claude (sempre em palavras suas, sem pedir a cópia de uma marca):\n- **Bento grid:** blocos de tamanhos variados, cantos arredondados, cada bloco conta uma coisa.\n- **Neo-brutalismo:** bordas grossas pretas, sombras duras, cores chapadas, tipografia pesada.\n- **Vidro e luz (glass):** painéis translúcidos, desfoque, brilho.\n- **Retrô-futurista e CRT:** linhas de varredura, fósforo verde ou âmbar, fonte monoespaçada.\n- **Editorial:** grade de revista, serifas elegantes, muito espaço em branco.\n- **Minimalismo cálido:** poucas cores, espaço generoso, detalhes finos.\n- **Maximalismo:** cores fortes, camadas, texturas e sobreposição.\n- **Feito à mão (handmade):** traços irregulares, ilustrações, recortes e carimbos.\n- **Dark neon:** fundo escuro com brilhos coloridos.\n\nO Webflow aponta o retorno de estilos vintage e feitos à mão, e o Wix Studio fala do "humano, do artesanal e do imperfeito" como reação ao visual limpo demais.',
    essencial:
      'Cada estilo é um conjunto de decisões: cor, forma, tipografia e movimento. Descreva as decisões, não a marca.',
    guiado:
      'Para pedir um estilo:\n1. Dê o nome do estilo e a sensação.\n2. Liste as decisões (bordas, sombras, cores).\n3. Dê o público e o dispositivo.\n4. Peça o estilo em tokens.\n5. Peça duas variações para comparar.',
    tecnico:
      'Misturar estilos exige disciplina: escolha um estilo principal e tome emprestado no máximo um traço de outro. Com grade, o CSS Grid resolve bento (`grid-template-columns: repeat(auto-fit, minmax(…, 1fr))`) e `grid-column: span 2` dá blocos maiores. Em telas pequenas, reduza para uma coluna. Fonte da lista de tendências: Webflow, Wix Studio (via Stacker), DesignRush, Elementor, conferidas em 30/12/2026.',
  },
  analogia: {
    titulo: 'Estilos de cozinha',
    texto:
      'Cozinha japonesa, italiana ou de rua usam ingredientes, técnicas e apresentações próprias. Cada estilo visual também tem seus ingredientes. Dá para fazer fusão, mas com um prato principal.',
    limites:
      'Na cozinha o sabor chega pelo paladar; no visual, a legibilidade chega antes do estilo.',
  },
  demo: {
    titulo: 'Quantas colunas cabem',
    instrucoes: 'Execute e mude a largura.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const largura = 700, minimo = 200, espaco = 16;\nconst colunas = Math.max(1, Math.floor((largura + espaco) / (minimo + espaco)));\nconsole.log(colunas, "colunas");',
    },
  },
  tecnica: {
    titulo: 'Peça duas variações',
    texto:
      'Escreva: "Faça duas versões da tela, uma neo-brutalista e outra editorial, ambas com os mesmos tokens de conteúdo, para eu comparar." Comparar acelera a escolha.',
  },
  diagrama: {
    titulo: 'Escolhendo o estilo',
    nos: [
      { forma: 'inicio', texto: 'Sensação e público' },
      { forma: 'decisao', texto: 'Combina com o conteúdo?' },
      { forma: 'passo', texto: 'Sim: defina as decisões' },
      { forma: 'fim', texto: 'Não: troque o estilo' },
    ],
    descricao: 'O estilo serve ao conteúdo.',
  },
  exemplo: {
    titulo: 'Pedido neo-brutalista em bento',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Crie a tela inicial de um app de tarefas em estilo neo-brutalista, em bento grid.\n\nDecisões de estilo:\n- bordas pretas de 3px, cantos retos\n- sombra dura deslocada 6px 6px, sem desfoque\n- cores chapadas: amarelo-limão, rosa e azul claro\n- títulos em fonte pesada e larga\n\nLayout:\n- bento com 4 blocos: tarefas de hoje (grande), progresso, atalho de nova tarefa, frase do dia\n- uma coluna em telas até 600px\n\nMovimento: ao passar o mouse, o bloco desloca 2px e a sombra encolhe.\nAcessibilidade: contraste 4,5:1 e prefers-reduced-motion.\nNão copie nenhuma marca existente.',
    },
    comentarios: [
      { linha: 1, texto: 'Nome do estilo e da tela.' },
      { linha: 3, texto: 'As decisões de estilo substituem referências a marcas.' },
      { linha: 8, texto: 'Layout descreve cada bloco.' },
      { linha: 12, texto: 'Movimento coerente com o estilo.' },
      { linha: 14, texto: 'Pedido explícito de originalidade.' },
    ],
  },
  extra: {
    contexto:
      'Conhecer vários estilos amplia o vocabulário para pedir ao Claude o que você imagina.',
    fundamentos:
      '**Bento:** blocos variados em grade.\n\n**Neo-brutalismo:** bordas e sombras duras.\n\n**Editorial:** inspirado em revistas.\n\n**Handmade:** traços feitos à mão.',
    casos:
      '**Caso 1: portfólio editorial.**\n\n**Caso 2: painel bento.**\n\n**Caso 3: jogo com CRT retrô.**',
  },
  guiado: [
    mc(
      'Como pedir um estilo sem copiar uma marca?',
      'Descrevendo suas decisões: cor, forma, tipografia e movimento',
      [
        ['Citando o nome da marca e pedindo igual', 'Isso é cópia e não dá identidade própria.'],
        ['Pedindo "faça diferente" e nada mais', 'Sem direção, o resultado é genérico.'],
      ],
      'Descreva as decisões.',
      0,
    ),
    mc(
      'O que fazer com o bento grid em telas pequenas?',
      'Reduzir para uma coluna',
      [
        ['Manter 6 colunas minúsculas', 'Ficaria ilegível.'],
        ['Esconder os blocos', 'Esconder o conteúdo é perder informação.'],
      ],
      'Responsividade.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quantas colunas cabem em 700px, com mínimo 200 e espaço 16?',
      'const l = 700, m = 200, e = 16;\nconsole.log(Math.max(1, Math.floor((l + e) / (m + e))));',
      ['3'],
      '716 / 216 = 3,31, arredondado para baixo: 3.',
      [{ resposta: '4', feedback: 'Arredondou para cima ou errou a conta.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma boa regra ao misturar estilos?',
      'Um estilo principal e no máximo um traço de outro',
      [
        ['Misturar o máximo possível', 'Fica sem identidade.'],
        ['Nunca misturar', 'Fusão pontual pode ser ótima.'],
      ],
      'Disciplina na mistura.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva colunasBento(largura, minimo, espaco): devolve quantas colunas de pelo menos "minimo" pixels cabem na largura, com "espaco" pixels entre elas: floor((largura + espaco) / (minimo + espaco)), mas nunca menos que 1.',
    'function colunasBento(largura, minimo, espaco) {\n  // seu código aqui\n}\n',
    'function colunasBento(largura, minimo, espaco) {\n  return Math.max(1, Math.floor((largura + espaco) / (minimo + espaco)));\n}\n',
    'colunasBento',
    [
      { argumentos: [700, 200, 16], esperado: 3 },
      { argumentos: [320, 200, 16], esperado: 1 },
      { argumentos: [1280, 240, 24], esperado: 4 },
      { argumentos: [100, 300, 10], esperado: 1 },
      { argumentos: [1000, 100, 0], esperado: 10 },
    ],
    [
      'Some o espaço à largura (a última coluna não tem espaço depois).',
      'Divida por minimo + espaco e arredonde para baixo.',
      'Use Math.max(1, ...).',
    ],
    'É a conta do auto-fit do CSS Grid.',
  ),
  rec: [
    associar(
      'Associe o estilo à sua marca registrada visual.',
      [
        ['Neo-brutalismo', 'Bordas grossas e sombras duras'],
        ['Bento grid', 'Blocos de tamanhos variados'],
        ['CRT retrô', 'Linhas de varredura e fonte monoespaçada'],
        ['Editorial', 'Grade de revista e serifas'],
      ],
      'Catálogo de estilos.',
    ),
    completar(
      'Complete o bloco que ocupa duas colunas.',
      'grid-column: ___ 2;',
      [{ aceitas: ['span'] }],
      'span 2 ocupa duas colunas.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria ao Claude uma tela em um estilo específico.',
    modelo:
      'Nomearia o estilo e a sensação, listaria as decisões (bordas, sombras, cores, tipografia e movimento), descreveria o layout em blocos e a versão para celular, exigiria contraste e movimento reduzido, e pediria duas variações para comparar, sem copiar marcas.',
    rubrica: [
      'Citou o estilo e suas decisões',
      'Citou layout ou celular',
      'Citou originalidade ou comparar variações',
    ],
  },
  resumo: [
    'Estilo é um conjunto de decisões.',
    'Bento, brutalista, editorial, retrô e handmade.',
    'Um estilo principal e um traço emprestado.',
    'Peça duas variações e nunca copie marcas.',
  ],
  cards: [
    ['O que é neo-brutalismo?', 'Bordas grossas, sombras duras e cores chapadas.'],
    ['Como fazer bento no CSS?', 'Grid com blocos que ocupam várias colunas.'],
    ['Como pedir um estilo?', 'Descrevendo as decisões, não a marca.'],
    ['Quantas variações pedir?', 'Duas, para comparar.'],
  ],
  conexoes: {
    disciplinas: ['Design: grade e hierarquia.', 'CSS Grid.', 'História do design gráfico.'],
    profissional: 'Vocabulário de estilos aumenta a clareza do pedido.',
  },
});
