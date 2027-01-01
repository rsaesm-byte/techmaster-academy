import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const dv1 = montar({
  id: 'devops.m01.a01',
  titulo: 'Cultura DevOps e o ciclo de vida',
  objetivo:
    'Explicar o que é DevOps, o ciclo contínuo de entrega e as métricas que mostram se uma equipe entrega bem.',
  pre: ['github.m01.a04'],
  min: 30,
  simples: {
    titulo: 'Juntar quem constrói e quem mantém no ar',
    texto:
      '**DevOps** junta as palavras *development* (desenvolvimento) e *operations* (operação). É um conjunto de **cultura, práticas e ferramentas** para que quem programa e quem mantém o sistema no ar trabalhem **juntos**, entregando mudanças pequenas, frequentes e seguras.\n\nO ciclo é um **laço contínuo**: planejar, codificar, construir, testar, liberar, implantar, operar e monitorar, e voltar ao planejamento com o que foi aprendido.\n\nUma sigla útil é **CALMS**: **C**ultura, **A**utomação, **L**ean (fluxo enxuto), **M**edição e **S**haring (compartilhamento).',
    essencial:
      'DevOps é cultura + automação + medição. O ciclo nunca termina: construir, entregar, operar e aprender.',
    guiado:
      'Para entender um processo: 1) desenhe o caminho da ideia até o usuário; 2) marque onde há espera; 3) marque o que é manual; 4) meça o tempo de cada etapa.',
    tecnico:
      'As quatro métricas mais citadas (pesquisa **DORA**) são: **frequência de implantação**, **tempo de entrega** de uma mudança (do commit à produção), **taxa de falha** das mudanças e **tempo para restaurar** o serviço. Equipes que entregam **lotes pequenos** com frequência costumam ter **menos** falhas, porque cada mudança é fácil de entender e de desfazer. O oposto é o **silo**: desenvolvimento "joga por cima do muro" e a operação sofre com o resultado.',
  },
  analogia: {
    titulo: 'A cozinha e o salão',
    texto:
      'No restaurante, o salão quer pratos novos todo dia e a cozinha quer estabilidade. Se cada um trabalha isolado, o pedido chega errado e frio. Quando os dois compartilham a mesma **comanda**, ajustam o cardápio juntos e avaliam as reclamações, o prato chega melhor e mais rápido.',
    limites:
      'Diferente da cozinha, um sistema pode ser atualizado dezenas de vezes por dia, por isso a automação é parte do trabalho.',
  },
  demo: {
    titulo: 'Medindo a entrega',
    instrucoes: 'Execute, mude os resultados e veja a taxa de falha.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const implantacoes = [\n  { dia: 1, falhou: false },\n  { dia: 2, falhou: false },\n  { dia: 3, falhou: true },\n  { dia: 4, falhou: false },\n  { dia: 5, falhou: false },\n];\nconst total = implantacoes.length;\nconst falhas = implantacoes.filter((d) => d.falhou).length;\nconsole.log("Implantacoes: " + total);\nconsole.log("Taxa de falha: " + Math.round((falhas / total) * 100) + "%");',
    },
  },
  tecnica: {
    titulo: 'Mapa do fluxo de valor',
    texto:
      '1. Liste as **etapas** da ideia até o usuário.\n2. Marque o **tempo de trabalho** e o **tempo de espera** de cada uma.\n3. Circule o que é **manual** e repetitivo.\n4. Escolha **um gargalo** e automatize ou simplifique.\n5. **Meça de novo** para ver se melhorou.',
  },
  diagrama: {
    titulo: 'O laço DevOps',
    nos: [
      { forma: 'inicio', texto: 'Planejar a mudança' },
      { forma: 'passo', texto: 'Codificar, construir e testar' },
      { forma: 'passo', texto: 'Liberar e implantar' },
      { forma: 'fim', texto: 'Operar, monitorar e voltar ao planejamento' },
    ],
    descricao: 'O aprendizado do monitoramento alimenta o próximo planejamento.',
  },
  exemplo: {
    titulo: 'Quadro de fluxo de valor',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Fluxo: pedido de mudança até produção (FICTÍCIO)\nEtapa            Trabalho   Espera   Manual?\nAprovar pedido     1 h       2 dias    sim\nProgramar          6 h       0         não\nTestar             2 h       1 dia     sim\nImplantar          1 h       3 dias    sim\nTotal de espera: 6 dias para 10 h de trabalho',
    },
    comentarios: [
      { linha: 2, texto: 'Espera longa antes de começar.' },
      { linha: 4, texto: 'Teste manual atrasa o fluxo.' },
      { linha: 5, texto: 'A implantação manual concentra a espera.' },
      { linha: 6, texto: 'Muita espera para pouco trabalho: o alvo da melhoria.' },
    ],
  },
  explique: {
    enunciado: 'Explique com suas palavras o que é DevOps e por que ele não é só uma ferramenta.',
    modelo:
      'DevOps é uma cultura de colaboração entre desenvolvimento e operação apoiada por automação e medição. Ferramentas ajudam, mas sem compartilhar responsabilidade e aprender com os resultados a equipe continua em silos.',
    rubrica: [
      'Citou colaboração',
      'Citou automação e medição',
      'Explicou que ferramenta não basta',
    ],
  },
  resumo: [
    'DevOps é cultura, práticas e ferramentas.',
    'O ciclo é contínuo: planejar até monitorar.',
    'CALMS resume os pilares.',
    'Lotes pequenos e métricas DORA guiam a melhoria.',
  ],
  cards: [
    ['DevOps?', 'Colaboração entre desenvolvimento e operação.'],
    ['CALMS?', 'Cultura, Automação, Lean, Medição, Compartilhamento.'],
    ['DORA?', 'Quatro métricas de entrega e estabilidade.'],
    ['Silo?', 'Equipes isoladas que só trocam entregas.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: o ciclo de vida do sistema.',
      'Testes: qualidade construída no fluxo.',
      'GitHub: o ponto de partida do fluxo.',
    ],
    profissional:
      'Equipes de TI que entregam com frequência e segurança dependem de cultura DevOps e de métricas simples.',
  },
  diag: mc(
    'Qual é o principal objetivo do DevOps?',
    'Aproximar desenvolvimento e operação para entregar valor com mais rapidez e segurança',
    [
      [
        'Substituir a equipe de operação por programadores',
        'DevOps une as equipes, não elimina uma delas.',
      ],
      [
        'Comprar uma ferramenta única que automatiza tudo',
        'Ferramentas ajudam, mas DevOps começa na cultura.',
      ],
    ],
    'Pense em colaboração, automação e aprendizado contínuo.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const d = [true, false, false, false];\nconsole.log(Math.round((d.filter((x) => x).length / d.length) * 100));',
      ['25'],
      'Uma falha em quatro implantações é 25%.',
      [{ resposta: '1', feedback: 'É a quantidade de falhas, não o percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa "jogar por cima do muro"?',
      'Uma equipe entrega o trabalho à outra sem colaboração',
      [
        ['Implantar o sistema em vários servidores ao mesmo tempo', 'Isso é outra prática.'],
        ['Automatizar os testes do sistema', 'Isso é automação, não silo.'],
      ],
      'É a imagem de um silo organizacional.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual destas NÃO faz parte da sigla CALMS?',
      'Segurança',
      [
        ['Automação', 'Faz parte.'],
        ['Medição', 'Faz parte.'],
      ],
      'CALMS: cultura, automação, lean, medição, compartilhamento.',
      0,
    ),
    mc(
      'Por que lotes pequenos de mudança reduzem o risco?',
      'São mais fáceis de entender, testar e desfazer',
      [
        ['Porque dispensam os testes automatizados', 'Os testes continuam necessários.'],
        ['Porque dependem de menos pessoas da equipe', 'O motivo é o tamanho da mudança.'],
      ],
      'Menor mudança, menor impacto.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva taxaFalha(implantacoes). Receba uma lista de valores true (falhou) ou false (deu certo) e devolva o percentual de falhas, arredondado para inteiro. Lista vazia devolve 0.',
    'function taxaFalha(implantacoes) {\n  // seu código aqui\n}',
    'function taxaFalha(implantacoes) {\n  if (implantacoes.length === 0) return 0;\n  const falhas = implantacoes.filter((f) => f).length;\n  return Math.round((falhas / implantacoes.length) * 100);\n}',
    'taxaFalha',
    [
      { argumentos: [[true, false, false, false]], esperado: 25 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[false, false]], esperado: 0 },
      { argumentos: [[true, true, false]], esperado: 67 },
    ],
    ['Trate a lista vazia antes de dividir.', 'Conte os true com filter e use Math.round.'],
    'A taxa de falha é uma das métricas DORA.',
  ),
  rec: [
    associar(
      'Associe a métrica DORA ao que ela mede.',
      [
        ['Frequência de implantação', 'Quantas vezes se entrega em produção'],
        ['Tempo de entrega', 'Do commit até a produção'],
        ['Taxa de falha', 'Mudanças que causam problema'],
        ['Tempo de restauração', 'Quanto demora a voltar ao normal'],
      ],
      'As quatro juntas mostram velocidade e estabilidade.',
    ),
    ordenar(
      'Ordene o laço DevOps.',
      ['Planejar', 'Construir e testar', 'Implantar', 'Monitorar e aprender'],
      'O aprendizado volta ao planejamento.',
    ),
  ],
});
