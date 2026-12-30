import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl14 = montar({
  id: 'claude.m03.a06',
  titulo: 'Qualidade visual: acessibilidade, desempenho, tendências e checklist de pedido',
  objetivo:
    'Revisar o trabalho visual com critérios (acessibilidade, desempenho, consistência), acompanhar tendências de forma crítica e ter um modelo de pedido ao Claude que garante resultado com identidade.',
  pre: ['claude.m03.a05'],
  min: 50,
  diag: mc(
    'Qual destes é um critério de qualidade para animações?',
    'Funcionar sem travar e respeitar movimento reduzido',
    [
      ['Ter o máximo de efeitos possível', 'Quantidade não é qualidade.'],
      ['Ser igual ao site de um concorrente', 'Copiar não é critério de qualidade.'],
    ],
    'Qualidade é acessível, leve e consistente.',
    0,
  ),
  simples: {
    titulo: 'Bonito e responsável',
    texto:
      'Antes de aceitar o que o Claude gerou, passe por quatro filtros:\n- **Acessibilidade:** contraste de texto legível, foco visível no teclado, informações que não dependem só de cor ou movimento e respeito a `prefers-reduced-motion`.\n- **Desempenho:** animações com transform e opacity, poucos elementos animados, pausa quando a aba está oculta e teste em celular modesto. O alvo clássico é manter cerca de 60 quadros por segundo (um quadro a cada 16,7 ms).\n- **Consistência:** tudo usa os tokens; nada de cor ou duração "avulsa".\n- **Propósito:** cada efeito responde a "o que isso ajuda a pessoa a entender?".\n\nSobre **tendências**: elas ajudam a ter repertório, mas não são regra. Os artigos de 2026 consultados falam de movimento com função (micro-interações), estilos próprios e "ownable", tipografia ousada, tokens de design, 3D interativo e acessibilidade como base. Use-as como inspiração e crie a sua versão.',
    essencial:
      'Revise com quatro filtros: acessibilidade, desempenho, consistência e propósito. Tendências inspiram, não obrigam.',
    guiado:
      'Ciclo de revisão:\n1. Peça o resultado e os tokens usados.\n2. Verifique contraste, foco e movimento reduzido.\n3. Meça os quadros por segundo.\n4. Corte o efeito que não tem propósito.\n5. Peça ajustes pontuais, um por vez.',
    tecnico:
      'Tendências citadas (Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio, conferidas em 30/12/2026): movimento com propósito ("função antes do enfeite"), efeitos e estilos próprios, tipografia expressiva, rolagem animada, 3D interativo, tokens de design e acessibilidade. São análises de mercado de empresas que vendem ferramentas de design: leia com senso crítico e confira o que realmente serve ao seu usuário. A MDN registra que `prefers-reduced-motion` é Baseline "Widely available" desde janeiro de 2020 e que movimentos grandes podem incomodar pessoas com distúrbios vestibulares; trocar por efeitos suaves (fade) é a recomendação. Fonte: MDN, conferida em 30/12/2026.',
  },
  analogia: {
    titulo: 'Revisão de um prédio',
    texto:
      'Um prédio bonito ainda precisa de rampa, saída de emergência e estrutura firme. Acessibilidade, desempenho e consistência são a estrutura; o visual é o acabamento.',
    limites: 'Prédios são revisados uma vez; interfaces mudam sempre, então a revisão é contínua.',
  },
  demo: {
    titulo: 'Quadros por segundo',
    instrucoes: 'Execute: calcula o FPS médio de alguns quadros.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tempos = [16, 17, 16, 33, 16, 17];\nconst media = tempos.reduce((a, b) => a + b, 0) / tempos.length;\nconst lentos = tempos.filter(t => t > 16.7).length;\nconsole.log("FPS:", (1000 / media).toFixed(1), "| quadros lentos:", lentos);',
    },
  },
  tecnica: {
    titulo: 'Peça o relatório junto com o código',
    texto:
      'Acrescente: "Ao final, liste o contraste de cada par de cores, o que respeita prefers-reduced-motion, o que animei e o custo estimado." Assim a revisão já vem preparada.',
  },
  diagrama: {
    titulo: 'Revisão visual',
    nos: [
      { forma: 'inicio', texto: 'Resultado gerado' },
      { forma: 'decisao', texto: 'Acessível e leve?' },
      { forma: 'passo', texto: 'Sim: confira a consistência' },
      { forma: 'passo', texto: 'Não: peça o ajuste pontual' },
      { forma: 'fim', texto: 'Aprovado e documentado' },
    ],
    descricao: 'Revisar é parte do pedido.',
  },
  exemplo: {
    titulo: 'Modelo de pedido visual completo',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Papel: você é uma diretora de arte e engenheira de front-end.\n\nProjeto: painel interno de chamados (celular e desktop).\nSensação: calmo, organizado, com um toque de papel e tinta.\nPaleta: principal laranja queimado, apoio azul petróleo, neutros quentes; contraste mínimo 4,5:1.\nTipografia: títulos serifados, texto sem serifa.\nEfeito de assinatura: um selo de carimbo ao concluir um chamado.\nMovimento: tokens de 150/250/400 ms; entrada sobe 8px; cascata máxima 400ms.\nRestrições: só transform e opacity; sem bibliotecas; prefers-reduced-motion obrigatório.\nEntrega: tokens, CSS, e um relatório com contrastes e custo.\nEvite: degradês roxos, ícones genéricos e cantos muito arredondados.',
    },
    comentarios: [
      { linha: 3, texto: 'Sensação e público primeiro.' },
      { linha: 5, texto: 'Tipografia com dois papéis.' },
      { linha: 6, texto: 'Um efeito de assinatura, só um.' },
      { linha: 8, texto: 'Restrições técnicas explícitas.' },
      { linha: 10, texto: 'A entrega inclui um relatório.' },
    ],
  },
  extra: {
    contexto:
      'Qualidade é o que transforma um efeito bonito em um sistema confiável. Um bom modelo de pedido reduz as idas e vindas.',
    fundamentos:
      '**Acessibilidade:** contraste, foco e movimento reduzido.\n\n**Desempenho:** quadros por segundo e custo.\n\n**Consistência:** tudo vem dos tokens.\n\n**Propósito:** todo efeito responde a uma necessidade.',
    casos:
      '**Caso 1: auditar um visual existente.**\n\n**Caso 2: reduzir o custo de uma animação pesada.**\n\n**Caso 3: padronizar um sistema com tokens.**',
  },
  guiado: [
    mc(
      'Qual é o alvo clássico de tempo por quadro para 60 FPS?',
      'Cerca de 16,7 ms por quadro',
      [
        ['Cerca de 100 ms', 'Isso daria só 10 quadros por segundo.'],
        ['Cerca de 1 ms', 'Seria um alvo irreal; 60 FPS é cerca de 16,7 ms.'],
      ],
      '1000 ms dividido por 60.',
      0,
    ),
    mc(
      'Como tratar as tendências de design?',
      'Como inspiração crítica, criando a sua versão',
      [
        ['Como regras obrigatórias', 'Tendências mudam e nem sempre servem ao seu usuário.'],
        ['Ignorando todas por princípio', 'Elas dão repertório útil.'],
      ],
      'Repertório com senso crítico.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o FPS aproximado?',
      'const t = [20, 20, 20, 20];\nconsole.log(1000 / (t.reduce((a, b) => a + b, 0) / t.length));',
      ['50'],
      'A média é 20 ms; 1000 / 20 = 50 FPS.',
      [{ resposta: '20', feedback: 'Esse é o tempo por quadro, não os quadros por segundo.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual item deve entrar no relatório que você pede ao Claude?',
      'Contrastes, uso de movimento reduzido e custo estimado',
      [
        ['Apenas a cor favorita do Claude', 'Não é critério de qualidade.'],
        ['Nada: o código basta', 'O relatório torna a revisão rápida.'],
      ],
      'Revisão preparada.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva analisarQuadros(temposMs): temposMs é a lista da duração de cada quadro em milissegundos. Devolva { fps, lentos }: fps = 1000 / média dos tempos, arredondado para 1 casa decimal; lentos = quantidade de quadros com mais de 16,7 ms. Para lista vazia, devolva { fps: 0, lentos: 0 }.',
    'function analisarQuadros(temposMs) {\n  // seu código aqui\n}\n',
    'function analisarQuadros(temposMs) {\n  if (temposMs.length === 0) return { fps: 0, lentos: 0 };\n  const media = temposMs.reduce((a, b) => a + b, 0) / temposMs.length;\n  const lentos = temposMs.filter((t) => t > 16.7).length;\n  return { fps: Math.round((1000 / media) * 10) / 10, lentos };\n}\n',
    'analisarQuadros',
    [
      { argumentos: [[16, 17, 16, 33, 16, 17]], esperado: { fps: 52.2, lentos: 3 } },
      { argumentos: [[20, 20, 20, 20]], esperado: { fps: 50, lentos: 4 } },
      { argumentos: [[]], esperado: { fps: 0, lentos: 0 } },
      { argumentos: [[16.6, 16.7, 16.8]], esperado: { fps: 59.9, lentos: 1 } },
      { argumentos: [[8, 8, 8]], esperado: { fps: 125, lentos: 0 } },
    ],
    [
      'Trate a lista vazia primeiro.',
      'Média = soma / quantidade; fps = 1000 / média.',
      'Conte os tempos acima de 16,7 e arredonde o fps a 1 casa.',
    ],
    'É o resumo que ferramentas de desempenho mostram: FPS médio e quadros que estouraram o orçamento.',
  ),
  rec: [
    associar(
      'Associe o filtro de revisão à pergunta.',
      [
        ['Acessibilidade', 'O texto é legível e o movimento tem alternativa?'],
        ['Desempenho', 'Roda a cerca de 60 FPS em um celular modesto?'],
        ['Consistência', 'Tudo vem dos tokens?'],
        ['Propósito', 'O efeito ajuda a entender algo?'],
      ],
      'Quatro filtros de revisão.',
    ),
    completar(
      'Complete o tempo por quadro em 60 FPS.',
      '1000 / ___ ≈ 16,7 ms',
      [{ aceitas: ['60'] }],
      'Sessenta quadros por segundo dão cerca de 16,7 ms cada.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique como você revisaria uma animação gerada pelo Claude.',
    modelo:
      'Checaria o contraste e o foco, o comportamento com prefers-reduced-motion, se só transform e opacity foram animados e a fluidez em um celular modesto. Confirmaria que tudo usa os tokens e cortaria o efeito sem propósito. Depois pediria ajustes pontuais, um por vez.',
    rubrica: [
      'Citou acessibilidade ou movimento reduzido',
      'Citou desempenho ou FPS',
      'Citou tokens, propósito ou ajustes pontuais',
    ],
  },
  resumo: [
    'Revise com quatro filtros: acessibilidade, desempenho, consistência, propósito.',
    '60 FPS são cerca de 16,7 ms por quadro.',
    'Tendências inspiram; crie a sua versão.',
    'Peça o relatório junto com o código.',
  ],
  cards: [
    ['Qual é o orçamento de um quadro a 60 FPS?', 'Cerca de 16,7 ms.'],
    [
      'O que é Baseline "Widely available"?',
      'Recurso suportado de forma ampla nos navegadores principais há anos.',
    ],
    ['As tendências são regras?', 'Não: são inspiração com senso crítico.'],
    [
      'O que pedir junto com o código visual?',
      'Relatório de contraste, movimento reduzido e custo.',
    ],
  ],
  conexoes: {
    disciplinas: ['Acessibilidade web (WCAG).', 'Desempenho web.', 'Design de sistemas.'],
    profissional: 'Qualidade visual é o que mantém um produto agradável e inclusivo.',
  },
});
