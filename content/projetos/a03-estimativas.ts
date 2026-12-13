import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pj03 = montar({
  id: 'projetos.m01.a03',
  titulo: 'Estimativas e a técnica PERT',
  objetivo:
    'Estimar duração com três cenários (otimista, mais provável, pessimista) e calcular a média PERT.',
  pre: ['projetos.m01.a01', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'Por que estimar com um único número costuma dar errado?',
    'Porque esconde a incerteza: a tarefa pode levar bem menos ou bem mais',
    [
      ['Porque estimativas nunca são úteis', 'São úteis quando mostram a faixa de incerteza.'],
      [
        'Porque o computador não aceita só um número',
        'Não é uma limitação técnica, e sim de realismo.',
      ],
    ],
    'Pense em cenários bons e ruins.',
  ),
  simples: {
    titulo: 'Estimar com três números',
    texto:
      'Em vez de um único valor, estime **três cenários**:\n- **O** (otimista): tudo dá certo.\n- **M** (mais provável): o normal.\n- **P** (pessimista): tudo atrapalha.\n\nA **estimativa PERT** dá mais peso ao cenário mais provável:\n\n**E = (O + 4·M + P) ÷ 6**\n\nO **desvio-padrão** aproximado é **(P − O) ÷ 6**: quanto maior, maior a incerteza.',
    essencial: 'PERT = (O + 4M + P) ÷ 6; a distância entre P e O mede a incerteza.',
    guiado:
      'Para estimar uma tarefa:\n1. Pense no melhor caso (O).\n2. Pense no caso normal (M).\n3. Pense no pior caso (P).\n4. Aplique (O + 4M + P) ÷ 6.\n5. Informe também a incerteza (P − O) ÷ 6.',
    tecnico:
      'O PERT usa a distribuição beta: média ≈ (O+4M+P)/6, desvio ≈ (P−O)/6. A soma de estimativas de tarefas independentes soma as médias e as variâncias (não os desvios). Outras técnicas: estimativa análoga (por comparação), paramétrica (custo por unidade), por pontos de função e planning poker nos métodos ágeis. Reserva de contingência cobre riscos conhecidos.',
  },
  analogia: {
    titulo: 'Previsão de tempo da viagem',
    texto:
      'Para ir ao trabalho: sem trânsito 20 min, normal 30, com acidente 70. Média simples seria 40; o PERT pesa o dia normal e dá cerca de 35. Você sai de casa sabendo que pode levar de 20 a 70.',
    limites: 'A fórmula assume que os três números foram estimados com honestidade.',
  },
  demo: {
    titulo: 'Calculando o PERT',
    instrucoes: 'Execute e aumente o pessimista para 30 para ver a incerteza crescer.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const O = 4, M = 6, P = 14;\nconst e = (O + 4 * M + P) / 6;\nconst dp = (P - O) / 6;\nconsole.log("estimativa PERT:", e.toFixed(1), "dias");\nconsole.log("desvio aproximado:", dp.toFixed(1));',
    },
  },
  tecnica: {
    titulo: 'Somando estimativas',
    texto:
      'Para várias tarefas **independentes** em sequência, some as **médias**. A incerteza total cresce, mas menos do que a soma dos desvios: combine as **variâncias** (desvio ao quadrado) e tire a raiz.',
  },
  diagrama: {
    titulo: 'Da incerteza à estimativa',
    nos: [
      { forma: 'inicio', texto: 'Tarefa a estimar' },
      { forma: 'passo', texto: 'Definir O, M e P' },
      { forma: 'passo', texto: 'Calcular (O + 4M + P) ÷ 6' },
      { forma: 'fim', texto: 'Informar estimativa e faixa de incerteza' },
    ],
    descricao: 'A faixa entre O e P comunica o risco ao patrocinador.',
  },
  exemplo: {
    titulo: 'Soma de estimativas',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const pert = (o, m, p) => (o + 4 * m + p) / 6;\nconst total = pert(2, 4, 6) + pert(3, 5, 13);\nconsole.log(total);',
    },
    comentarios: [
      { linha: 1, texto: 'Função com a fórmula PERT.' },
      { linha: 2, texto: 'Soma as médias das duas tarefas.' },
    ],
  },
  extra: {
    contexto:
      'Estimativas únicas viram promessas. Dar uma faixa e uma média ajuda a negociar prazos de forma honesta e a reservar folga para riscos.',
    fundamentos:
      '**Otimista (O), mais provável (M), pessimista (P).**\n\n**Média PERT:** (O + 4M + P) ÷ 6.\n\n**Desvio aproximado:** (P − O) ÷ 6.\n\n**Contingência:** reserva de tempo ou dinheiro para riscos identificados.\n\n**Planning poker:** estimativa em equipe nos métodos ágeis.',
    casos:
      '**Caso 1: otimismo.** Só o melhor caso é informado; o prazo estoura em metade das tarefas.\n\n**Caso 2: gordura escondida.** Cada pessoa soma folga extra e o prazo total fica inflado.\n\n**Caso 3: tarefa desconhecida.** Uma estimativa com P muito alto mostra que falta conhecimento; vale um protótipo antes.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((2 + 4 * 4 + 6) / 6);',
      ['4'],
      '(2 + 16 + 6) ÷ 6 = 4.',
      [{ resposta: '24', feedback: 'Falta dividir por 6.' }],
      [],
      'javascript',
    ),
    mc(
      'O que um grande intervalo entre otimista e pessimista indica?',
      'Alta incerteza na estimativa',
      [
        ['Que a tarefa é fácil', 'Intervalo grande indica incerteza.'],
        ['Que a estimativa está perfeita', 'Ela é apenas menos precisa.'],
      ],
      'O desvio aproximado é (P − O) ÷ 6.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log((10 - 4) / 6);',
      ['1'],
      '6 ÷ 6 = 1.',
      [{ resposta: '6', feedback: 'Falta dividir por 6.' }],
      [],
      'javascript',
    ),
    mc(
      'Na fórmula PERT, qual cenário tem maior peso?',
      'O mais provável',
      [
        ['O otimista', 'Tem peso 1.'],
        ['O pessimista', 'Tem peso 1.'],
      ],
      'Olhe o "4" na fórmula.',
    ),
  ],
  desafio: programaJs(
    'Escreva pert(o, m, p): devolve a estimativa (o + 4m + p) / 6 arredondada para 1 casa decimal (Math.round(x * 10) / 10).',
    'function pert(o, m, p) {\n  // seu código aqui\n}',
    'function pert(o, m, p) {\n  return Math.round(((o + 4 * m + p) / 6) * 10) / 10;\n}',
    'pert',
    [
      { argumentos: [2, 4, 6], esperado: 4 },
      { argumentos: [4, 6, 14], esperado: 7 },
      { argumentos: [1, 2, 4], esperado: 2.2 },
      { argumentos: [0, 0, 0], esperado: 0 },
    ],
    ['Aplique a fórmula (o + 4m + p) / 6.', 'Arredonde: Math.round(x * 10) / 10.'],
    'O PERT dá uma estimativa mais realista que a média simples por ponderar o cenário mais provável.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Otimista', 'Melhor cenário'],
        ['Pessimista', 'Pior cenário'],
        ['Contingência', 'Reserva para riscos conhecidos'],
        ['Planning poker', 'Estimativa em equipe nos métodos ágeis'],
      ],
      'Termos de estimativa.',
    ),
    completar(
      'Complete: a fórmula PERT é (O + 4·M + P) dividido por ___.',
      'e = (o + 4 * m + p) / ___',
      [{ aceitas: ['6'], feedback: 'Os pesos somam 1 + 4 + 1 = 6.' }],
      'Seis.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que estimar com três cenários é melhor do que usar um único número.',
    modelo:
      'Três cenários mostram a incerteza real da tarefa: quão bem ou mal ela pode ir. A média PERT dá mais peso ao caso provável, e a distância entre o pessimista e o otimista informa o risco. Assim o prazo é negociado com honestidade e a equipe pode reservar contingência.',
    rubrica: [
      'Explicou que o número único esconde incerteza',
      'Citou a média PERT ou o peso do cenário provável',
      'Falou de risco ou contingência',
    ],
  },
  resumo: [
    'Estime com O, M e P.',
    'PERT = (O + 4M + P) ÷ 6.',
    'A faixa P − O mostra a incerteza.',
    'Reserve contingência para riscos.',
  ],
  cards: [
    ['Fórmula PERT?', '(O + 4M + P) ÷ 6.'],
    ['Desvio aproximado?', '(P − O) ÷ 6.'],
    ['O que é contingência?', 'Reserva de tempo ou custo para riscos.'],
    ['O que é planning poker?', 'Estimativa em equipe por cartas.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: média ponderada e desvio.',
      'Engenharia de Software: estimativas ágeis.',
      'Governança de TI: gestão de riscos.',
    ],
    profissional:
      'Gerentes e líderes técnicos estimam prazos com faixas e negociam entregas com patrocinadores.',
  },
});
