import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl20 = montar({
  id: 'claude.m03.a12',
  titulo: 'Biblioteca de pedidos visuais: receitas prontas e como iterar com o Claude',
  objetivo:
    'Ter uma biblioteca de pedidos visuais prontos (por estilo, efeito e movimento), um formato fixo de pedido e um método para iterar e refinar com o Claude até chegar a algo único.',
  pre: ['claude.m03.a11'],
  min: 55,
  diag: mc(
    'Qual é a melhor forma de refinar um resultado visual com o Claude?',
    'Pedir ajustes pontuais, um de cada vez',
    [
      ['Pedir tudo diferente de novo', 'Perde o que já estava bom.'],
      ['Aceitar o primeiro resultado sempre', 'O primeiro resultado raramente é o melhor.'],
    ],
    'Iteração pontual.',
    0,
  ),
  simples: {
    titulo: 'Receitas que você reaproveita',
    texto:
      'Um pedido visual completo tem sempre as mesmas partes: **estilo, sensação, paleta, tipografia, efeito de assinatura, movimento, restrições e o que evitar**. Guarde seus pedidos como receitas e troque só os detalhes.\n\nReceitas curtas (use como ponto de partida e adapte):\n- **Vidro e luz:** "painéis de vidro fosco sobre malha de cor azul e violeta, bordas finas claras, brilho suave, entrada de 300 ms".\n- **Neo-brutalismo:** "bordas de 3px, sombra dura, cores chapadas, fonte larga e pesada, hover desloca 2px".\n- **CRT retrô:** "fundo quase preto, texto âmbar, fonte monoespaçada, linhas de varredura sutis, cursor piscante".\n- **Editorial:** "grade de 12 colunas, títulos serifados grandes, muito espaço em branco, legendas pequenas".\n- **Dark neon:** "fundo escuro azulado, brilhos ciano e magenta, números monoespaçados, movimento seco".\n- **Handmade:** "traços irregulares, texturas de papel, carimbos e recortes, tons terrosos".\n- **Minimalismo cálido:** "poucas cores quentes, espaço generoso, detalhes de 1px".\n\nPara iterar: **peça variações, escolha uma e refine** ("mantenha tudo, mas deixe a sombra 20% mais suave").',
    essencial:
      'Receita fixa de pedido, biblioteca de estilos e iteração pontual levam a algo único.',
    guiado:
      'Método de iteração:\n1. Peça 3 variações curtas.\n2. Escolha uma e diga o que gostou.\n3. Peça um ajuste por vez.\n4. Congele em tokens.\n5. Revise acessibilidade e desempenho.',
    tecnico:
      'Ao pedir variações, diga o que deve ficar fixo (conteúdo e tokens de espaço) e o que pode mudar (estilo e paleta). Se o Claude gerar algo parecido demais com uma marca conhecida, peça outra versão sem esse parecido. Para guardar suas receitas, crie um arquivo com os pedidos (por exemplo, no `CLAUDE.md` do projeto ou em uma Skill de visual), de modo que toda nova conversa comece com a identidade já definida. A aula sobre Skills do módulo 2 mostra como. Fontes de tendências (conferidas em 30/12/2026): Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio; são análises de mercado, use como inspiração.',
  },
  analogia: {
    titulo: 'Livro de receitas',
    texto:
      'Quem cozinha bem tem receitas base e ajusta tempero. Uma biblioteca de pedidos visuais permite trocar o "tempero" sem recomeçar a receita.',
    limites: 'Receita de comida é fixa; a de design deve sempre ser adaptada ao conteúdo.',
  },
  demo: {
    titulo: 'Montando um pedido',
    instrucoes: 'Execute e troque os campos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const campos = { estilo: "Neo-brutalismo", sensacao: "divertido e direto", paleta: ["amarelo-limão", "rosa", "preto"], evitar: ["degradê roxo"] };\nconst linhas = [];\nlinhas.push("Estilo: " + campos.estilo);\nlinhas.push("Sensação: " + campos.sensacao);\nlinhas.push("Paleta: " + campos.paleta.join(", "));\nlinhas.push("Evite: " + campos.evitar.join(", "));\nconsole.log(linhas.join("\\n"));',
    },
  },
  tecnica: {
    titulo: 'Congele o que gostou',
    texto:
      'Quando um resultado agradar, peça: "Extraia os tokens e as regras desta tela e guarde-os como o guia de estilo do projeto." A próxima tela já começa igual.',
  },
  diagrama: {
    titulo: 'Ciclo de iteração visual',
    nos: [
      { forma: 'inicio', texto: 'Pedido com a receita' },
      { forma: 'passo', texto: 'Três variações' },
      { forma: 'decisao', texto: 'Alguma agrada?' },
      { forma: 'passo', texto: 'Sim: ajuste pontual' },
      { forma: 'fim', texto: 'Não: mude o estilo e repita' },
    ],
    descricao: 'Variar, escolher, refinar.',
  },
  exemplo: {
    titulo: 'Pedido de variações e refinamento',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Passo 1 (variações):\nCrie 3 variações da tela de login do app Órbita (tarefas e chamados), todas com o mesmo conteúdo e os mesmos espaços:\nA) editorial calmo\nB) neo-brutalista\nC) dark neon\nDescreva em duas linhas a sensação de cada uma.\n\nPasso 2 (refinar a escolhida):\nFicamos com a B. Mantenha tudo, mas:\n- suavize a sombra em 20%\n- troque o rosa por um laranja queimado\n- adicione um carimbo que aparece ao concluir uma tarefa\n\nPasso 3 (congelar):\nExtraia os tokens e escreva o guia de estilo em 10 linhas.',
    },
    comentarios: [
      { linha: 2, texto: 'Mesmo conteúdo, estilos diferentes: comparação justa.' },
      { linha: 8, texto: 'O refinamento diz o que mantém e o que muda.' },
      { linha: 13, texto: 'O guia de estilo vira a memória do projeto.' },
    ],
  },
  extra: {
    contexto:
      'Uma biblioteca de receitas economiza tempo e mantém a identidade entre telas e projetos.',
    fundamentos:
      '**Receita:** pedido visual reaproveitável.\n\n**Variação:** alternativa do mesmo conteúdo.\n\n**Guia de estilo:** tokens e regras guardados.\n\n**Iteração:** ajuste pontual repetido.',
    casos:
      '**Caso 1: portfólio em três estilos.**\n\n**Caso 2: painel interno com a cara da equipe.**\n\n**Caso 3: jogo com identidade neon.**',
  },
  guiado: [
    mc(
      'Qual é a vantagem de pedir três variações com o mesmo conteúdo?',
      'Comparar estilos de forma justa',
      [
        ['Gastar mais tokens à toa', 'O ganho é a comparação.'],
        ['Evitar escolher', 'Você ainda escolhe a melhor.'],
      ],
      'Variação com conteúdo fixo.',
      0,
    ),
    mc(
      'O que fazer quando um resultado agradar?',
      'Extrair os tokens e guardar como guia de estilo',
      [
        ['Esquecer e pedir tudo de novo na próxima tela', 'Perderia a coerência.'],
        ['Apagar o resultado', 'Desperdiça o que deu certo.'],
      ],
      'Congele a identidade.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o console mostra?',
      'const c = { estilo: "Editorial", evitar: ["roxo", "sombra"] };\nconsole.log("Estilo: " + c.estilo + " | Evite: " + c.evitar.join(", "));',
      ['Estilo: Editorial | Evite: roxo, sombra'],
      'Junta o estilo com a lista de itens a evitar.',
      [{ resposta: 'Estilo: Editorial', feedback: 'Faltou a parte do Evite.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual ajuste é mais eficaz em uma iteração?',
      '"Mantenha tudo, mas suavize a sombra em 20%"',
      [
        ['"Mude tudo, está feio"', 'É vago e perde o que está bom.'],
        ['"Faça melhor"', 'Sem direção, não melhora de forma previsível.'],
      ],
      'Ajuste específico.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva montarPedidoVisual(campos): campos pode ter estilo, sensacao, paleta (lista), efeito, movimento e evitar (lista). Devolva uma linha por campo presente, nesta ordem e com estes rótulos: "Estilo: ", "Sensação: ", "Paleta: " (itens unidos por ", "), "Efeito de assinatura: ", "Movimento: ", "Evite: " (itens unidos por ", "). Campos ausentes, vazios ou listas vazias são omitidos. Una as linhas com "\\n"; se não houver nenhuma, devolva "".',
    'function montarPedidoVisual(campos) {\n  // seu código aqui\n}\n',
    'function montarPedidoVisual(campos) {\n  const partes = [\n    ["Estilo: ", campos.estilo],\n    ["Sensação: ", campos.sensacao],\n    ["Paleta: ", campos.paleta],\n    ["Efeito de assinatura: ", campos.efeito],\n    ["Movimento: ", campos.movimento],\n    ["Evite: ", campos.evitar],\n  ];\n  const linhas = [];\n  for (const [rotulo, valor] of partes) {\n    const texto = Array.isArray(valor) ? valor.join(", ") : valor;\n    if (texto) linhas.push(rotulo + texto);\n  }\n  return linhas.join("\\n");\n}\n',
    'montarPedidoVisual',
    [
      {
        argumentos: [
          {
            estilo: 'Neo-brutalismo',
            sensacao: 'divertido',
            paleta: ['amarelo', 'rosa'],
            evitar: ['roxo'],
          },
        ],
        esperado: 'Estilo: Neo-brutalismo\nSensação: divertido\nPaleta: amarelo, rosa\nEvite: roxo',
      },
      { argumentos: [{}], esperado: '' },
      {
        argumentos: [{ paleta: [], efeito: 'carimbo' }],
        esperado: 'Efeito de assinatura: carimbo',
      },
      {
        argumentos: [{ movimento: 'seco, 150 ms', estilo: 'CRT' }],
        esperado: 'Estilo: CRT\nMovimento: seco, 150 ms',
      },
    ],
    [
      'Monte uma lista de pares [rótulo, valor] na ordem pedida.',
      'Se o valor for lista, una com ", ".',
      'Pule os vazios e una as linhas com "\\n".',
    ],
    'É um gerador de pedidos: transforma campos em um prompt completo e consistente.',
  ),
  rec: [
    associar(
      'Associe o passo da iteração ao seu objetivo.',
      [
        ['Variações', 'Comparar estilos com o mesmo conteúdo'],
        ['Ajuste pontual', 'Mudar uma coisa sem perder o resto'],
        ['Guia de estilo', 'Guardar tokens e regras'],
        ['Revisão', 'Conferir acessibilidade e desempenho'],
      ],
      'Método de iteração.',
    ),
    completar(
      'Complete o pedido de variações.',
      'Crie ___ variações da tela com o mesmo conteúdo.',
      [{ aceitas: ['3', 'três'] }],
      'Três variações dão boa comparação.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado:
      'Explique como você chegaria a um visual único com o Claude partindo de uma ideia vaga.',
    modelo:
      'Escreveria um pedido com sensação, público, paleta, tipografia e restrições, pediria três variações com o mesmo conteúdo, escolheria uma e refinaria com ajustes pontuais, congelaria os tokens em um guia de estilo e revisaria acessibilidade e desempenho.',
    rubrica: [
      'Citou variações e escolha',
      'Citou ajustes pontuais',
      'Citou tokens ou guia de estilo e revisão',
    ],
  },
  resumo: [
    'Pedido fixo: estilo, sensação, paleta, tipografia, efeito, movimento, restrições, evitar.',
    'Receitas reaproveitáveis aceleram o trabalho.',
    'Variar, escolher e refinar.',
    'Congele a identidade em tokens e guia de estilo.',
  ],
  cards: [
    [
      'O que tem um bom pedido visual?',
      'Estilo, sensação, paleta, tipografia, efeito, movimento, restrições e o que evitar.',
    ],
    ['Por que pedir variações?', 'Para comparar estilos com o mesmo conteúdo.'],
    ['O que é guia de estilo?', 'Tokens e regras guardados.'],
    ['Como refinar?', 'Ajuste pontual, um de cada vez.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: iteração.',
      'Skills e CLAUDE.md do módulo 2.',
      'Design de sistemas.',
    ],
    profissional: 'Uma biblioteca de pedidos mantém a identidade em todos os seus projetos.',
  },
});
