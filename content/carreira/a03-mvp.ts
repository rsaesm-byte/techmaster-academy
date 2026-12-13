import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cr03 = montar({
  id: 'carreira.m01.a03',
  titulo: 'MVP e validação de hipóteses',
  objetivo:
    'Testar uma ideia com um produto mínimo e decidir com base em números se persiste, ajusta ou abandona.',
  pre: ['carreira.m01.a01'],
  min: 30,
  diag: mc(
    'O que é um MVP?',
    'A menor versão do produto que permite aprender com clientes reais',
    [
      [
        'Um produto completo com todas as funções',
        'O objetivo é aprender com o mínimo, não entregar tudo.',
      ],
      ['Um protótipo que nunca é mostrado a ninguém', 'Sem clientes não há aprendizado.'],
    ],
    'MVP = produto mínimo viável.',
  ),
  simples: {
    titulo: 'Aprender rápido gastando pouco',
    texto:
      'Todo negócio novo é feito de **hipóteses**: "clientes têm esse problema", "pagariam este preço", "chegam por este canal". O **MVP** (produto mínimo viável) é a versão mais simples capaz de **testar uma hipótese** com clientes reais.\n\nO ciclo é **construir → medir → aprender**. Antes de testar, defina a **meta**: "se 5% dos visitantes se cadastrarem, a hipótese está validada". Depois do teste, decida: **perseverar**, **ajustar** (pivotar) ou **abandonar**.',
    essencial: 'Defina a meta antes do teste e deixe os números decidirem, não a vontade.',
    guiado:
      'Para validar uma ideia:\n1. Escreva a hipótese de forma testável.\n2. Defina o número que a confirmaria.\n3. Monte o MVP mais simples possível.\n4. Meça com pessoas reais.\n5. Decida: seguir, ajustar ou parar.',
    tecnico:
      'MVPs podem ser páginas de captura (landing page), protótipos clicáveis, "mágico de Oz" (parte manual por trás) ou concierge. Métricas: conversão, retenção, disposição a pagar. Evite métricas de vaidade (curtidas, visitas sem ação). Testes A/B comparam variações e exigem amostra suficiente. Um pivô muda uma parte da estratégia mantendo o aprendizado.',
  },
  analogia: {
    titulo: 'Provar a receita antes de abrir o restaurante',
    texto:
      'Antes de alugar um ponto e comprar fogão industrial, você cozinha o prato para 20 pessoas e vê se elas voltam e pagam. Se sim, investe mais. Se não, ajusta o prato, e não o ponto comercial.',
    limites: 'Em produtos regulados (saúde, finanças) o mínimo viável tem requisitos legais.',
  },
  demo: {
    titulo: 'Hipótese validada?',
    instrucoes: 'Execute e troque o número de cadastros para 30 para ver a decisão mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const visitantes = 800;\nconst cadastros = 36;\nconst meta = 5;\nconst taxa = (cadastros / visitantes) * 100;\nconsole.log("taxa:", taxa.toFixed(1) + "%");\nconsole.log(taxa >= meta ? "hipótese validada" : "ajustar ou abandonar");',
    },
  },
  tecnica: {
    titulo: 'Métricas que importam',
    texto:
      'Prefira métricas que mostram **comportamento** (cadastro, pagamento, retorno) a métricas de **vaidade** (curtidas, visualizações). Defina a meta **antes** de ver o resultado, para não moldar o critério ao que aconteceu.',
  },
  diagrama: {
    titulo: 'Ciclo construir-medir-aprender',
    nos: [
      { forma: 'inicio', texto: 'Hipótese e meta definidas' },
      { forma: 'passo', texto: 'Construir o MVP e medir' },
      { forma: 'decisao', texto: 'Atingiu a meta?' },
      { forma: 'fim', texto: 'Sim: persistir; não: pivotar ou parar' },
    ],
    descricao: 'Cada volta do ciclo transforma uma suposição em evidência.',
  },
  exemplo: {
    titulo: 'Comparando duas páginas (A/B)',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const a = { visitas: 500, cadastros: 20 };\nconst b = { visitas: 500, cadastros: 35 };\nconst taxa = (x) => (x.cadastros / x.visitas) * 100;\nconsole.log("A:", taxa(a) + "%", "B:", taxa(b) + "%");',
    },
    comentarios: [{ linha: 3, texto: 'Mesma conta para as duas versões.' }],
  },
  extra: {
    contexto:
      'Construir um produto completo antes de falar com clientes é a forma mais cara de descobrir que ninguém o quer.',
    fundamentos:
      '**Hipótese:** suposição testável.\n\n**MVP:** menor versão que testa a hipótese.\n\n**Pivô:** mudança de estratégia com base em evidência.\n\n**Métrica de vaidade:** número bonito que não mostra comportamento.\n\n**Teste A/B:** comparar duas versões com públicos equivalentes.',
    casos:
      '**Caso 1: página antes do app.** Uma landing page mede o interesse antes de programar.\n\n**Caso 2: meta definida depois.** Com 2% de cadastro, "foi ótimo"; com meta de 5%, foi fracasso.\n\n**Caso 3: amostra pequena.** 3 de 10 visitantes não prova nada.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((36 / 800) * 100);',
      ['4.5'],
      '36 ÷ 800 = 0,045, ou 4,5%.',
      [{ resposta: '0.045', feedback: 'Multiplicamos por 100 para virar percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é um exemplo de métrica de vaidade?',
      'Número de curtidas sem relação com compras',
      [
        ['Pedidos pagos', 'Mostra comportamento real.'],
        ['Clientes que voltaram a comprar', 'É uma métrica de retenção.'],
      ],
      'Bonito, mas não mostra ação de negócio.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(5 >= 5);',
      ['true'],
      'Igual conta para >=.',
      [{ resposta: 'false', feedback: '>= inclui o caso de igualdade.' }],
      [],
      'javascript',
    ),
    mc(
      'Quando definir a meta de um teste?',
      'Antes de ver os resultados',
      [
        ['Depois de ver os resultados', 'Isso permite ajustar o critério ao resultado.'],
        ['Nunca é preciso definir', 'Sem meta, não há decisão objetiva.'],
      ],
      'Evita enviesar a decisão.',
    ),
  ],
  desafio: programaJs(
    'Escreva avaliarTeste(visitantes, cadastros, metaPct): devolve "validada" se a taxa de cadastro (cadastros ÷ visitantes × 100) for maior ou igual à meta, e "ajustar" caso contrário. Se visitantes for 0, devolve "sem dados".',
    'function avaliarTeste(visitantes, cadastros, metaPct) {\n  // seu código aqui\n}',
    'function avaliarTeste(visitantes, cadastros, metaPct) {\n  if (visitantes === 0) return "sem dados";\n  return (cadastros / visitantes) * 100 >= metaPct ? "validada" : "ajustar";\n}',
    'avaliarTeste',
    [
      { argumentos: [800, 40, 5], esperado: 'validada' },
      { argumentos: [800, 36, 5], esperado: 'ajustar' },
      { argumentos: [0, 0, 5], esperado: 'sem dados' },
      { argumentos: [100, 5, 5], esperado: 'validada' },
    ],
    [
      'Trate primeiro o caso sem visitantes.',
      'Calcule a taxa em percentual.',
      'Compare com >= a meta.',
    ],
    'Decidir com um critério definido antes do teste torna a escolha objetiva.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['MVP', 'Menor versão que testa a hipótese'],
        ['Pivô', 'Mudança de estratégia com base em evidência'],
        ['Métrica de vaidade', 'Número bonito sem relação com resultado'],
        ['Teste A/B', 'Comparação entre duas versões'],
      ],
      'Vocabulário de validação.',
    ),
    completar(
      'Complete: o ciclo de aprendizado é construir, ___ e aprender.',
      'ciclo = ["construir", "___", "aprender"]',
      [{ aceitas: ['medir'], feedback: 'Construir, medir, aprender.' }],
      'Medir.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que se deve definir a meta de um teste antes de ver os resultados.',
    modelo:
      'Se a meta é definida depois, é tentador ajustá-la ao resultado e chamar qualquer número de sucesso. Definir antes cria um critério objetivo para decidir se a hipótese foi validada, se é preciso pivotar ou se é melhor abandonar a ideia.',
    rubrica: [
      'Citou o risco de ajustar a meta ao resultado',
      'Falou de critério objetivo',
      'Relacionou à decisão (persistir, pivotar ou parar)',
    ],
  },
  resumo: [
    'MVP testa uma hipótese com o mínimo de esforço.',
    'Defina a meta antes do teste.',
    'Prefira métricas de comportamento.',
    'Decida: persistir, pivotar ou parar.',
  ],
  cards: [
    ['O que é MVP?', 'Menor versão do produto capaz de testar uma hipótese.'],
    ['O que é pivô?', 'Mudança de estratégia com base no que se aprendeu.'],
    ['O que é métrica de vaidade?', 'Número que parece bom, mas não mostra resultado.'],
    ['Quando definir a meta?', 'Antes do teste.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: amostras e percentuais.',
      'UX/UI Design: testes com usuários.',
      'Engenharia de Software: entrega incremental.',
    ],
    profissional:
      'Product managers, designers e empreendedores usam MVPs e testes para reduzir riscos antes de investir.',
  },
});
