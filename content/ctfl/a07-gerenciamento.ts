import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct7 = montar({
  id: 'ctfl.m01.a07',
  titulo: 'Gerenciamento de testes: planejamento, riscos, métricas e defeitos',
  objetivo:
    'Explicar plano de teste, critérios de entrada e saída, estimativa, priorização, análise de risco, métricas, gestão de configuração e relatos de defeito.',
  pre: ['ctfl.m01.a06'],
  min: 55,
  simples: {
    titulo: 'Planejar, priorizar, acompanhar e registrar',
    texto:
      'O **plano de teste** define objetivos, escopo, abordagem, recursos, cronograma e riscos. **Critérios de entrada** (definição de pronto para começar) e **de saída** (definição de pronto para encerrar) controlam o fluxo. **Estimativas**: razão entre esforços, extrapolação, **Wideband Delphi**, **três pontos**. **Priorização**: por **risco**, por **cobertura** ou por **requisitos**. **Pirâmide de testes**: muitos testes rápidos na base, poucos de ponta a ponta no topo. **Quadrantes de teste** classificam testes por foco no negócio ou na tecnologia e por apoio à equipe ou crítica ao produto.\n\n**Riscos:** de **projeto** (atrasos, pessoas) e de **produto** (falhas de qualidade). Nível = **probabilidade x impacto**; a resposta envolve **mitigação** (reduzir) e **monitoramento** (acompanhar).\n\n**Monitoramento:** métricas de progresso, qualidade e custo; **relatórios** de progresso e de conclusão. **Gestão de configuração** controla versões. **Relato de defeito**: identificador, título, data, autor, ambiente, passos, resultado esperado e obtido, severidade e prioridade.',
    essencial:
      'Plano, critérios de entrada e saída, estimativa, priorização por risco, métricas, configuração e defeitos bem relatados.',
    guiado:
      'Em cada questão: 1) identifique a atividade (planejar, estimar, controlar) 2) em risco, calcule probabilidade x impacto 3) em defeito, confira se o relato permite reproduzir.',
    tecnico:
      'Nos **quadrantes**, Q1 e Q2 apoiam a equipe; Q3 e Q4 criticam o produto. A pirâmide sugere **mais testes automatizados de baixo nível**. **Três pontos**: estimativa = (otimista + 4 x provável + pessimista) ÷ 6. **Severidade** é o impacto do defeito; **prioridade** é a urgência de corrigir: podem diferir. **Métricas** comuns: casos executados e aprovados, defeitos abertos e fechados, cobertura, densidade de defeitos e taxa de conclusão.',
  },
  analogia: {
    titulo: 'O planejador de uma viagem',
    texto:
      'Escolher o roteiro (plano), definir quando sair e quando voltar (entrada e saída), estimar o tempo, priorizar os passeios que não podem faltar (risco), acompanhar o gasto (métricas), guardar a versão do roteiro (configuração) e anotar problemas com dados suficientes para resolver (defeitos).',
    limites:
      'Num projeto real, os planos são revisados quando a realidade muda: o plano serve de guia, não de camisa de força.',
  },
  demo: {
    titulo: 'Calculando o nível de risco',
    instrucoes: 'Execute e mude probabilidade e impacto para ver a classificação.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function nivel(prob, impacto) {\n  const r = prob * impacto;\n  if (r >= 15) return "alto";\n  if (r >= 6) return "medio";\n  return "baixo";\n}\nconsole.log(nivel(4, 5));\nconsole.log(nivel(2, 3));\nconsole.log(nivel(1, 2));',
    },
  },
  tecnica: {
    titulo: 'Análise de risco de produto',
    texto:
      '1. Liste os **riscos** (o que pode dar errado).\n2. Dê notas de **probabilidade** e de **impacto** (1 a 5).\n3. Multiplique e classifique.\n4. **Priorize** testes pelos riscos maiores.\n5. Reavalie ao longo do projeto.',
  },
  diagrama: {
    titulo: 'Do risco ao teste',
    nos: [
      { forma: 'inicio', texto: 'Identificar riscos de produto' },
      { forma: 'passo', texto: 'Avaliar probabilidade e impacto' },
      { forma: 'passo', texto: 'Definir resposta: mitigar e monitorar' },
      { forma: 'fim', texto: 'Priorizar e ajustar os testes' },
    ],
    descricao: 'Risco orienta a intensidade do teste.',
  },
  exemplo: {
    titulo: 'Relato de defeito (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'ID: BUG-204   Título: Total do carrinho ignora desconto\nAmbiente: homologação, navegador X, build 1.8.3\nPassos: 1) adicionar 2 itens  2) aplicar cupom FICTICIO10\nEsperado: total com 10% de desconto\nObtido: total sem desconto\nSeveridade: alta   Prioridade: alta',
    },
    comentarios: [
      { linha: 1, texto: 'Identificador e título claros.' },
      { linha: 2, texto: 'Ambiente e versão.' },
      { linha: 3, texto: 'Passos reproduzíveis.' },
      { linha: 4, texto: 'Esperado x obtido.' },
      { linha: 6, texto: 'Impacto e urgência.' },
    ],
  },
  explique: {
    enunciado: 'Explique como o risco ajuda a priorizar os testes.',
    modelo:
      'O nível de risco (probabilidade x impacto) indica onde uma falha seria mais provável e mais grave. Os testes de maior risco devem ser planejados primeiro e com mais profundidade, porque reduzem a maior parte da exposição com o tempo disponível.',
    rubrica: [
      'Citou probabilidade e impacto',
      'Disse que riscos altos recebem mais testes',
      'Relacionou a tempo limitado',
    ],
  },
  resumo: [
    'Plano, entrada e saída, estimativa e priorização.',
    'Risco = probabilidade x impacto; projeto x produto.',
    'Métricas e relatórios acompanham o progresso.',
    'Relato de defeito reproduzível; severidade x prioridade.',
  ],
  cards: [
    ['Risco de projeto x de produto?', 'Gestão do projeto x qualidade do produto.'],
    ['Três pontos?', '(O + 4P + Pe) ÷ 6.'],
    ['Quadrantes?', 'Negócio x tecnologia, apoiar equipe x criticar produto.'],
    ['Gestão de configuração?', 'Controle de versões dos itens.'],
  ],
  conexoes: {
    disciplinas: [
      'Gestão de projetos: planejamento e risco.',
      'Service Desk: registro de chamados.',
      'Estatística básica: médias e estimativas.',
    ],
    profissional:
      'Gerenciamento de teste é o segundo capítulo mais cobrado (9 questões, com 3 K3): treine estimativa e risco.',
  },
  diag: mc(
    'Como se calcula o nível de risco?',
    'Pela combinação da probabilidade com o impacto',
    [
      [
        'Somente pela quantidade de testes planejados',
        'A quantidade de testes não define o risco.',
      ],
      ['Somente pelo prazo disponível', 'Prazo é outro fator do projeto.'],
    ],
    'Risco é probabilidade e impacto.',
    0,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const prob = 3, impacto = 4;\nconsole.log(prob * impacto);',
      ['12'],
      '3 x 4 = 12.',
      [{ resposta: '7', feedback: 'É multiplicação, não soma.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é a diferença entre severidade e prioridade de um defeito?',
      'Severidade é o impacto; prioridade é a urgência de corrigir',
      [
        [
          'São sinônimos e sempre coincidem',
          'Podem diferir: defeito grave raro pode ter prioridade menor.',
        ],
        ['Severidade é o prazo; prioridade é o custo', 'Não é essa a definição.'],
      ],
      'Impacto x urgência.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual é um critério de saída típico?',
      'Cobertura mínima atingida e nenhum defeito crítico aberto',
      [
        [
          'Ambiente de teste disponível e requisitos aprovados',
          'Isso lembra critérios de entrada.',
        ],
        ['Equipe de teste contratada', 'Não é critério de saída.'],
      ],
      'Define quando o teste pode ser encerrado.',
      0,
    ),
    mc(
      'Em uma pirâmide de testes, o que fica na base?',
      'Muitos testes automatizados rápidos, de baixo nível',
      [
        ['Poucos testes manuais de ponta a ponta', 'Esses ficam no topo.'],
        ['Somente testes de aceite', 'Aceite fica mais acima.'],
      ],
      'Muitos, rápidos e baratos.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva nivelDeRisco(prob, impacto). Multiplique e devolva "alto" se o produto for 15 ou mais, "medio" se for 6 ou mais, senão "baixo".',
    'function nivelDeRisco(prob, impacto) {\n  // seu código aqui\n}',
    'function nivelDeRisco(prob, impacto) {\n  const r = prob * impacto;\n  if (r >= 15) return "alto";\n  if (r >= 6) return "medio";\n  return "baixo";\n}',
    'nivelDeRisco',
    [
      { argumentos: [4, 5], esperado: 'alto' },
      { argumentos: [2, 3], esperado: 'medio' },
      { argumentos: [1, 2], esperado: 'baixo' },
      { argumentos: [3, 5], esperado: 'alto' },
    ],
    ['Calcule o produto primeiro.', 'Verifique do maior para o menor limite.'],
    'Risco orienta a priorização.',
  ),
  rec: [
    associar(
      'Associe o termo à definição.',
      [
        ['Critério de entrada', 'Condições para começar uma atividade'],
        ['Critério de saída', 'Condições para considerar concluída'],
        ['Risco de produto', 'Possibilidade de falha de qualidade no produto'],
        ['Gestão de configuração', 'Controle de versões e itens do projeto'],
      ],
      'Cada termo tem um papel.',
    ),
    ordenar(
      'Ordene a gestão de riscos de produto.',
      [
        'Identificar riscos',
        'Avaliar probabilidade e impacto',
        'Definir respostas',
        'Priorizar e monitorar os testes',
      ],
      'Do risco à ação.',
    ),
  ],
});
