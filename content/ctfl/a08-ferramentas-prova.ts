import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct8 = montar({
  id: 'ctfl.m01.a08',
  titulo: 'Ferramentas de teste e estratégia para a prova',
  objetivo:
    'Reconhecer benefícios e riscos da automação e montar um plano de estudo e uma estratégia de prova para o CTFL 4.0.',
  pre: ['ctfl.m01.a07'],
  min: 50,
  simples: {
    titulo: 'Ferramentas ajudam, mas não substituem o raciocínio',
    texto:
      '**Ferramentas** apoiam a gestão de teste, testes estáticos, modelagem e preparação, execução e cobertura, desempenho e segurança. **Benefícios da automação**: execução rápida e repetível, menos erro humano, mais cobertura de regressão. **Riscos**: expectativas irreais, subestimar **manutenção**, usar a ferramenta onde não cabe, dependência de fornecedor.\n\n**A prova CTFL 4.0:** **40 questões** de múltipla escolha, **60 minutos**, aprovação com **65%** (26 acertos), cada questão vale 1 ponto, em níveis **K1** (lembrar, 8), **K2** (entender, 24) e **K3** (aplicar, 8). Peso por capítulo: **8** fundamentos, **6** ciclo de desenvolvimento, **4** estáticos, **11** análise e modelagem, **9** gerenciamento e **2** ferramentas. Valores, datas e regras do exame devem ser conferidos no **BSTQB**, pois podem mudar.',
    essencial:
      'Automação traz velocidade e repetibilidade, mas exige manutenção. A prova tem 40 questões, 60 minutos e 65% de aprovação.',
    guiado:
      'Estratégia: 1) leia cada enunciado até o fim 2) elimine alternativas absolutas 3) marque e volte nas K3 demoradas 4) reserve 5 minutos para revisar.',
    tecnico:
      'Distribuição sugerida do tempo: cerca de **1,5 minuto por questão**. Comece pelas mais fáceis (K1 e K2) e deixe as **K3** de cálculo para depois. Na dúvida, elimine as alternativas com "sempre", "nunca" e "garante". Use o **glossário oficial** do ISTQB para vocabulário. Faça **simulados oficiais** e erre em treino: cada erro revela um ponto a revisar. Não há penalidade por erro: **nunca deixe questão em branco**.',
  },
  analogia: {
    titulo: 'O reforço do time de obra',
    texto:
      'Uma betoneira (ferramenta) acelera a obra, mas não decide onde fica a parede. Automatizar testes acelera a regressão, mas alguém precisa decidir **o que** automatizar e manter os scripts em dia.',
    limites:
      'Automatizar o que é instável ou muda toda semana pode custar mais do que rodar à mão.',
  },
  demo: {
    titulo: 'Simulando a nota',
    instrucoes: 'Execute e mude o número de acertos para ver se passaria.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function aprovado(acertos, total) {\n  return acertos / total >= 0.65;\n}\nconsole.log(aprovado(26, 40));\nconsole.log(aprovado(25, 40));\nconsole.log(aprovado(13, 20));',
    },
  },
  tecnica: {
    titulo: 'Plano de estudo em quatro semanas',
    texto:
      '1. **Semana 1**: capítulos 1 e 2 e vocabulário.\n2. **Semana 2**: capítulos 3 e 4 (pratique as técnicas à mão).\n3. **Semana 3**: capítulos 5 e 6, estimativas e riscos.\n4. **Semana 4**: simulados completos, revisão dos erros e descanso antes da prova.',
  },
  diagrama: {
    titulo: 'Rotina de prova',
    nos: [
      { forma: 'inicio', texto: 'Ler o enunciado até o fim' },
      { forma: 'passo', texto: 'Eliminar alternativas absolutas ou incoerentes' },
      { forma: 'decisao', texto: 'Tem certeza da resposta?' },
      { forma: 'fim', texto: 'Sim: marque. Não: marque o palpite e volte depois' },
    ],
    descricao: 'Gerir o tempo vale tantos pontos quanto saber o conteúdo.',
  },
  exemplo: {
    titulo: 'Distribuição de questões (oficial)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Cap. 1 Fundamentos ................ 8\nCap. 2 Ciclo de desenvolvimento ... 6\nCap. 3 Testes estáticos ........... 4\nCap. 4 Análise e modelagem ........ 11\nCap. 5 Gerenciamento .............. 9\nCap. 6 Ferramentas ................ 2\nTotal ............................ 40',
    },
    comentarios: [
      { linha: 1, texto: 'Vocabulário e princípios.' },
      { linha: 4, texto: 'Mais peso: técnicas e K3.' },
      { linha: 5, texto: 'Risco, estimativa e defeitos.' },
    ],
  },
  explique: {
    enunciado: 'Descreva sua estratégia para fazer a prova do CTFL.',
    modelo:
      'Leio cada enunciado até o fim, elimino alternativas com absolutos e incoerências, faço primeiro as questões que domino e deixo as K3 de cálculo para depois, reservo um tempo final para revisar e não deixo nenhuma questão em branco.',
    rubrica: [
      'Citou eliminação de alternativas',
      'Citou gestão de tempo',
      'Citou não deixar em branco',
    ],
  },
  resumo: [
    'Ferramentas: benefícios e riscos da automação.',
    'Prova: 40 questões, 60 min, 65% (26).',
    'Pesos: 8, 6, 4, 11, 9 e 2.',
    'Estudo: vocabulário, técnicas à mão e simulados.',
  ],
  cards: [
    ['Mínimo para aprovar?', '26 de 40 acertos.'],
    ['Tempo por questão?', 'Cerca de 1,5 minuto.'],
    ['Penalidade por erro?', 'Não há: não deixe em branco.'],
    ['Onde confirmar regras?', 'No BSTQB, que pode alterar valores e datas.'],
  ],
  conexoes: {
    disciplinas: [
      'Testes de Software: automação e TestComplete.',
      'Carreira: certificações e portfólio.',
      'DevOps: automação na entrega contínua.',
    ],
    profissional:
      'O CTFL é citado na vaga; este capítulo fecha o plano de estudo e a estratégia do dia da prova.',
  },
  diag: mc(
    'Qual é um risco típico da automação de testes?',
    'Expectativas irreais e custo de manutenção dos scripts',
    [
      ['Impossibilidade de reexecutar testes', 'Reexecução é uma vantagem da automação.'],
      [
        'Redução obrigatória do número de testadores a zero',
        'Não é um risco típico nem um resultado garantido.',
      ],
    ],
    'Scripts precisam de manutenção.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'console.log(26 / 40 >= 0.65);',
      ['true'],
      '26 ÷ 40 = 0,65, que atinge o mínimo.',
      [{ resposta: 'false', feedback: '26 ÷ 40 é exatamente 65%.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é o capítulo com mais questões na prova?',
      'Análise e modelagem de testes (11)',
      [
        ['Fundamentos de teste (8)', 'Tem 8 questões.'],
        ['Gerenciamento de testes (9)', 'Tem 9 questões.'],
      ],
      'Contém as técnicas.',
      2,
    ),
  ],
  indep: [
    mc(
      'Quantas questões é preciso acertar para atingir 65% em 40?',
      '26',
      [
        ['24', 'Corresponde a 60%.'],
        ['28', 'É mais que o necessário.'],
      ],
      '0,65 x 40.',
      0,
    ),
    mc(
      'Qual é um benefício típico da automação de testes?',
      'Execução repetível e rápida de testes de regressão',
      [
        ['Eliminação total da necessidade de testes manuais', 'Teste manual continua necessário.'],
        ['Redução automática do custo de manutenção', 'A manutenção é um risco, não um benefício.'],
      ],
      'Regressão é o melhor caso.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva aprovado(acertos, total). Devolva true se acertos / total for no mínimo 0.65, senão false.',
    'function aprovado(acertos, total) {\n  // seu código aqui\n}',
    'function aprovado(acertos, total) {\n  return acertos / total >= 0.65;\n}',
    'aprovado',
    [
      { argumentos: [26, 40], esperado: true },
      { argumentos: [25, 40], esperado: false },
      { argumentos: [13, 20], esperado: true },
      { argumentos: [12, 20], esperado: false },
    ],
    ['Divida acertos por total.', 'Compare com 0.65 usando >=.'],
    'É a regra de aprovação do exame.',
  ),
  rec: [
    associar(
      'Associe o nível cognitivo ao que a questão pede.',
      [
        ['K1', 'Lembrar termos e fatos'],
        ['K2', 'Entender e explicar conceitos'],
        ['K3', 'Aplicar técnicas a um caso'],
        ['Nenhuma resposta', 'Nunca é boa ideia: não há penalidade por erro'],
      ],
      'Gerencie o tempo por tipo de questão.',
    ),
    ordenar(
      'Ordene a rotina para cada questão.',
      [
        'Ler o enunciado completo',
        'Eliminar alternativas erradas',
        'Escolher a melhor resposta',
        'Marcar e seguir',
      ],
      'Ler, eliminar, escolher, marcar.',
    ),
  ],
});
