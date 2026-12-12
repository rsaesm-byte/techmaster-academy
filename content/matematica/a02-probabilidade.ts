import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const mt02 = montar({
  id: 'matematica.m01.a02',
  titulo: 'Probabilidade e teorema de Bayes',
  objetivo:
    'Calcular probabilidades simples, combinar eventos independentes e atualizar uma crença com Bayes.',
  pre: ['matematica.m01.a01'],
  min: 35,
  diag: mc(
    'Um dado justo é lançado. Qual a probabilidade de sair um número par?',
    '1/2 (3 casos favoráveis em 6)',
    [
      ['1/6', 'Esse é o caso de um único número específico.'],
      ['1/3', 'Há 3 pares (2, 4, 6) em 6 faces, não 2.'],
    ],
    'Conte os casos favoráveis e divida pelo total.',
  ),
  simples: {
    titulo: 'Quão provável é?',
    texto:
      '**Probabilidade** é um número de 0 a 1 (ou de 0% a 100%): casos favoráveis ÷ casos possíveis, quando todos são igualmente prováveis.\n\n**Eventos independentes:** um não afeta o outro; multiplicam-se: P(A e B) = P(A) × P(B).\n\n**Probabilidade condicional:** P(A | B) é a chance de A sabendo que B aconteceu.\n\n**Bayes:** como mudar de ideia quando chega uma evidência nova.',
    essencial:
      'Probabilidade = favoráveis ÷ possíveis; independentes se multiplicam; Bayes atualiza a crença com evidência.',
    guiado:
      'Para o teste médico (Bayes):\n1. Quantos doentes existem (prevalência)?\n2. Quantos doentes testam positivo (sensibilidade)?\n3. Quantos saudáveis testam positivo (falso positivo)?\n4. Chance de estar doente dado positivo = doentes positivos ÷ todos os positivos.',
    tecnico:
      'Teorema de Bayes: P(D | +) = P(+ | D)·P(D) / [P(+ | D)·P(D) + P(+ | ¬D)·P(¬D)]. A probabilidade a priori (prevalência) pesa muito: com doença rara, até um teste bom gera muitos falsos positivos. Classificadores Naive Bayes usam exatamente esta regra.',
  },
  analogia: {
    titulo: 'Detetive e pistas',
    texto:
      'Um detetive começa com uma suspeita (a priori). Cada pista nova muda o quanto ele acredita nela (a posteriori). Se o crime é raríssimo, uma pista fraca não basta para condenar.',
    limites: 'Pistas reais raramente são independentes entre si como a conta simples supõe.',
  },
  demo: {
    titulo: 'O teste que "acerta 90%"',
    instrucoes:
      'Execute: com doença rara (1%), um teste positivo dá bem menos que 90% de chance. Mude a prevalência para 0.5.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const prevalencia = 0.01;\nconst sensibilidade = 0.9;\nconst falsoPositivo = 0.1;\nconst doenteEPositivo = prevalencia * sensibilidade;\nconst saudavelEPositivo = (1 - prevalencia) * falsoPositivo;\nconst p = doenteEPositivo / (doenteEPositivo + saudavelEPositivo);\nconsole.log("chance de estar doente dado positivo:", (p * 100).toFixed(1) + "%");',
    },
  },
  tecnica: {
    titulo: 'Tabela de frequências',
    texto:
      'Para não errar em Bayes, imagine 10 000 pessoas e conte: quantas doentes, quantas dessas dão positivo, quantas saudáveis dão positivo. Contar pessoas é mais seguro que decorar fórmula.',
  },
  diagrama: {
    titulo: 'Atualizando a crença',
    nos: [
      { forma: 'inicio', texto: 'Crença inicial (prevalência)' },
      { forma: 'passo', texto: 'Chega a evidência (teste positivo)' },
      { forma: 'passo', texto: 'Pesa acertos e falsos alarmes' },
      { forma: 'fim', texto: 'Crença atualizada (Bayes)' },
    ],
    descricao: 'A evidência não substitui a crença inicial: ela a ajusta.',
  },
  exemplo: {
    titulo: 'Filtro de spam simples',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const pSpam = 0.4;\nconst pPalavraSeSpam = 0.5;\nconst pPalavraSeNormal = 0.05;\nconst num = pPalavraSeSpam * pSpam;\nconst den = num + pPalavraSeNormal * (1 - pSpam);\nconsole.log((num / den).toFixed(2));',
    },
    comentarios: [
      { linha: 1, texto: '40% dos e-mails são spam.' },
      { linha: 4, texto: 'Spam que contém a palavra.' },
      { linha: 5, texto: 'Todos os e-mails que contêm a palavra.' },
    ],
  },
  extra: {
    contexto:
      'Quase toda IA lida com incerteza. Probabilidade é a linguagem para dizer "tenho 80% de confiança" sem fingir certeza.',
    fundamentos:
      '**Complemento:** P(não A) = 1 − P(A).\n\n**União:** P(A ou B) = P(A) + P(B) − P(A e B).\n\n**Independência:** só vale se um evento não muda a chance do outro; nem sempre é verdade.\n\n**Falácia da taxa-base:** ignorar a prevalência e achar que "teste de 90%" significa "90% de chance".',
    casos:
      '**Caso 1: spam.** Filtros Naive Bayes classificam e-mails.\n\n**Caso 2: segurança.** Um alerta com 1% de falso positivo gera milhares de alarmes falsos em milhões de eventos.\n\n**Caso 3: LLMs.** Um modelo de linguagem atribui probabilidade a cada próxima palavra, como no laboratório de temperatura.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const pCara = 0.5;\nconsole.log(pCara * pCara);',
      ['0.25'],
      'Duas caras seguidas: 0,5 × 0,5 = 0,25.',
      [{ resposta: '1', feedback: 'Só seria 1 se a cara fosse certa.' }],
      [],
      'javascript',
    ),
    mc(
      'Uma doença rara tem um teste com 95% de acerto. Por que um resultado positivo ainda pode ser provavelmente falso?',
      'Porque há muito mais saudáveis que doentes, então os falsos positivos somam muitos',
      [
        ['Porque o teste está quebrado', 'O teste pode ser bom; o problema é a raridade.'],
        ['Porque 95% é pouco', 'O número de saudáveis é o que pesa.'],
      ],
      'Imagine 10 000 pessoas e conte.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const pChuva = 0.3;\nconsole.log(1 - pChuva);',
      ['0.7'],
      'O complemento: 1 − 0,3 = 0,7.',
      [{ resposta: '0.3', feedback: 'Essa é a chance de chover; o código pede a de não chover.' }],
      [],
      'javascript',
    ),
    mc(
      'P(A e B) = P(A) × P(B) vale quando...',
      'Os eventos são independentes',
      [
        ['Sempre', 'Se forem dependentes, a conta muda.'],
        ['Quando A e B são impossíveis', 'Isso não tem relação com a regra.'],
      ],
      'Pense em lançar duas moedas.',
    ),
  ],
  desafio: programaJs(
    'Escreva bayes(prevalencia, sensibilidade, falsoPositivo): devolve a probabilidade de estar doente dado teste positivo, arredondada para 4 casas decimais (Math.round(x * 10000) / 10000).',
    'function bayes(prevalencia, sensibilidade, falsoPositivo) {\n  // seu código aqui\n}',
    'function bayes(prevalencia, sensibilidade, falsoPositivo) {\n  const a = prevalencia * sensibilidade;\n  const b = (1 - prevalencia) * falsoPositivo;\n  return Math.round((a / (a + b)) * 10000) / 10000;\n}',
    'bayes',
    [
      { argumentos: [0.01, 0.9, 0.1], esperado: 0.0833 },
      { argumentos: [0.5, 0.9, 0.1], esperado: 0.9 },
      { argumentos: [0.2, 0.8, 0.2], esperado: 0.5 },
      { argumentos: [0.1, 1, 0], esperado: 1 },
    ],
    [
      'Calcule doentes positivos: prevalência × sensibilidade.',
      'Calcule saudáveis positivos: (1 − prevalência) × falso positivo.',
      'Divida doentes positivos pela soma dos dois.',
    ],
    'Com prevalência de 1%, o resultado fica em 8,33%: a evidência ajusta a crença, não a substitui.',
  ),
  rec: [
    associar(
      'Associe o conceito à ideia.',
      [
        ['Eventos independentes', 'Probabilidades se multiplicam'],
        ['Complemento', '1 menos a probabilidade'],
        ['Prevalência', 'Chance inicial (a priori)'],
        ['Falso positivo', 'Teste positivo em quem não tem'],
      ],
      'Cada termo tem uma conta associada.',
    ),
    completar(
      'Complete: a chance de não chover é 1 menos a ___ da chuva.',
      'pNaoChuva = 1 - ___;',
      [
        {
          aceitas: ['probabilidade', 'a probabilidade', 'p', 'chance'],
          feedback: 'É 1 menos a probabilidade do evento.',
        },
      ],
      'Complemento de um evento.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um teste "90% preciso" para uma doença rara pode dar muitos falsos alarmes.',
    modelo:
      'Se a doença é rara, quase todas as pessoas são saudáveis. Mesmo uma pequena taxa de falsos positivos sobre muitos saudáveis gera mais positivos falsos que verdadeiros. Por isso é preciso considerar a prevalência (Bayes).',
    rubrica: [
      'Citou a raridade',
      'Citou falsos positivos sobre muitos saudáveis',
      'Citou Bayes ou prevalência',
    ],
  },
  resumo: [
    'Probabilidade: favoráveis ÷ possíveis.',
    'Independentes: multiplica.',
    'Bayes atualiza a crença com evidência.',
    'Ignorar a prevalência leva a conclusões erradas.',
  ],
  cards: [
    ['O que é probabilidade condicional?', 'A chance de A sabendo que B aconteceu.'],
    ['O que é a priori?', 'A crença antes da evidência.'],
    ['O que é falsa taxa-base?', 'Ignorar o quão rara é a ocorrência.'],
    ['Quando se multiplica?', 'Para eventos independentes.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: modelos de linguagem atribuem probabilidade a cada próxima palavra.',
      'Cibersegurança: alertas e falsos positivos.',
      'Engenharia de Software: estimativas de risco.',
    ],
    profissional:
      'Equipes de segurança e de dados precisam saber por que um alerta "preciso" ainda gera muito ruído.',
  },
});
