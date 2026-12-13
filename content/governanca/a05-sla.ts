import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const gv05 = montar({
  id: 'governanca.m01.a05',
  titulo: 'SLA, indicadores e melhoria contínua',
  objetivo: 'Medir o atendimento com SLA e indicadores e saber por que a média esconde atrasos.',
  pre: ['governanca.m01.a01', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'Um SLA diz que chamados críticos são resolvidos em 4 horas. Um chamado levou 6. O que ocorreu?',
    'O SLA foi violado',
    [
      ['O SLA foi cumprido', '6 horas passa das 4 combinadas.'],
      ['O SLA não se aplica', 'Se o chamado é crítico, o prazo vale.'],
    ],
    'Compare o tempo gasto com o prazo combinado.',
  ),
  simples: {
    titulo: 'Prometer, medir e melhorar',
    texto:
      '**SLA** (acordo de nível de serviço) é a promessa de prazo e qualidade entre a TI e quem usa o serviço, por exemplo "crítico: resolver em 4 h".\n\n**Indicador (KPI):** número que mostra se a promessa está sendo cumprida, como o **percentual de chamados dentro do SLA**.\n\n**Cuidado:** a média de tempo pode parecer boa e esconder chamados muito atrasados. Por isso se olham também mediana, percentil e o percentual dentro do prazo.',
    essencial: 'SLA é a meta; o indicador mostra se foi cumprida; a melhoria corrige o que falha.',
    guiado:
      'Para acompanhar o SLA:\n1. Defina o prazo por prioridade.\n2. Meça o tempo real de cada chamado.\n3. Calcule o percentual dentro do prazo.\n4. Investigue os que estouraram.\n5. Ajuste processo, equipe ou meta.',
    tecnico:
      'SLA é o acordo com o cliente; OLA é o acordo entre equipes internas; o contrato com fornecedores externos tem seus próprios níveis. Disponibilidade costuma ser medida em "noves": 99,9% ao mês permite cerca de 43 minutos de indisponibilidade. Indicadores comuns: tempo de primeira resposta, tempo de resolução, reabertura e satisfação (CSAT).',
  },
  analogia: {
    titulo: 'Entrega de pizza em 30 minutos',
    texto:
      'A promessa é 30 minutos (SLA). Anotar quantas pizzas chegaram dentro do prazo é o indicador. Se 9 em 10 chegam no tempo, o cumprimento é 90%. A média de 28 minutos pode esconder uma pizza que chegou em 1 hora.',
    limites: 'Em TI nem todo chamado tem o mesmo esforço, então o prazo varia por prioridade.',
  },
  demo: {
    titulo: 'Percentual dentro do SLA',
    instrucoes: 'Execute e troque o limite para 5 horas para ver o percentual subir.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const horas = [1, 2, 3, 8, 2];\nconst limite = 4;\nconst dentro = horas.filter((h) => h <= limite).length;\nconst media = horas.reduce((s, h) => s + h, 0) / horas.length;\nconsole.log("dentro do SLA:", (dentro / horas.length) * 100 + "%");\nconsole.log("média:", media, "h");',
    },
  },
  tecnica: {
    titulo: 'Bons indicadores',
    texto:
      'Um bom indicador é **claro**, **medível**, ligado a um **objetivo** e tem uma **meta**. Evite medir só o que é fácil: acompanhe também a satisfação do usuário.',
  },
  diagrama: {
    titulo: 'Ciclo de melhoria',
    nos: [
      { forma: 'inicio', texto: 'Meta de SLA' },
      { forma: 'passo', texto: 'Medir o tempo real' },
      { forma: 'decisao', texto: 'Dentro da meta?' },
      { forma: 'fim', texto: 'Não: investigar a causa e melhorar' },
    ],
    descricao: 'Medir sem agir sobre o resultado não melhora nada.',
  },
  exemplo: {
    titulo: 'Alerta de estouro',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const chamado = { aberto: 10, agora: 15, slaHoras: 4 };\nconst gasto = chamado.agora - chamado.aberto;\nconsole.log(gasto > chamado.slaHoras ? "estourou" : "no prazo");',
    },
    comentarios: [
      { linha: 2, texto: 'Horas desde a abertura.' },
      { linha: 3, texto: 'Compara com o prazo combinado.' },
    ],
  },
  extra: {
    contexto:
      'Sem número, a discussão vira opinião. Com SLA e indicadores, a equipe e o cliente sabem se o serviço está bom e onde melhorar.',
    fundamentos:
      '**KPI:** indicador-chave de desempenho.\n\n**Primeira resposta × resolução:** são prazos diferentes.\n\n**Disponibilidade:** percentual de tempo em que o serviço funciona (99,9% é diferente de 99%).\n\n**Pausa do relógio:** o tempo pode parar enquanto se espera o usuário.',
    casos:
      '**Caso 1: média enganosa.** Média de 3 h, mas 20% dos chamados levam mais de 24 h.\n\n**Caso 2: disponibilidade.** 99% ao mês parece ótimo, mas são cerca de 7 horas fora do ar.\n\n**Caso 3: reabertura.** Muitos chamados reabertos indicam solução incompleta.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const h = [1, 5, 2];\nconsole.log(h.filter((x) => x <= 3).length);',
      ['2'],
      'Só 1 e 2 estão dentro do limite de 3.',
      [{ resposta: '3', feedback: 'O 5 passa do limite.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não basta olhar só a média do tempo de atendimento?',
      'Ela pode esconder chamados muito atrasados',
      [
        ['Porque a média é sempre errada', 'A média é válida, mas incompleta.'],
        ['Porque ninguém usa média em TI', 'Ela é usada, junto com outras medidas.'],
      ],
      'Lembre da aula de estatística: outliers.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log((3 / 4) * 100);',
      ['75'],
      '3 de 4 é 75%.',
      [{ resposta: '0.75', feedback: 'Multiplicamos por 100 para virar percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é a diferença entre SLA e KPI?',
      'SLA é a meta acordada; KPI é o número que mede o desempenho',
      [
        ['São a mesma coisa', 'Um é o acordo, o outro é a medição.'],
        ['KPI é o contrato com o fornecedor', 'Isso é mais próximo de um SLA ou contrato.'],
      ],
      'Promessa × medição.',
    ),
  ],
  desafio: programaJs(
    'Escreva percentualSla(tempos, limite): recebe uma lista com o tempo (em horas) de cada chamado e o limite do SLA, e devolve o percentual de chamados com tempo menor ou igual ao limite, arredondado para 1 casa decimal (Math.round(x * 10) / 10). Lista vazia devolve 0.',
    'function percentualSla(tempos, limite) {\n  // seu código aqui\n}',
    'function percentualSla(tempos, limite) {\n  if (tempos.length === 0) return 0;\n  const dentro = tempos.filter((t) => t <= limite).length;\n  return Math.round((dentro / tempos.length) * 1000) / 10;\n}',
    'percentualSla',
    [
      { argumentos: [[2, 5, 8, 1], 4], esperado: 50 },
      { argumentos: [[1, 2, 3], 3], esperado: 100 },
      { argumentos: [[5, 6], 4], esperado: 0 },
      { argumentos: [[1, 2, 3], 2], esperado: 66.7 },
      { argumentos: [[], 4], esperado: 0 },
    ],
    [
      'Se a lista está vazia, devolva 0.',
      'Conte quantos tempos são menores ou iguais ao limite.',
      'Divida pelo total, multiplique por 100 e arredonde a 1 casa.',
    ],
    'Percentual dentro do prazo mostra a experiência da maioria dos usuários, algo que a média sozinha esconde.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['SLA', 'Acordo de prazo e qualidade'],
        ['KPI', 'Indicador de desempenho'],
        ['Disponibilidade', 'Percentual de tempo em que o serviço funciona'],
        ['Reabertura', 'Chamado que volta porque não foi resolvido'],
      ],
      'Cada termo ajuda a medir o serviço.',
    ),
    completar(
      'Complete: a disponibilidade de 99,9% é medida em ___ (a quantidade de noves).',
      'disponibilidade = "99,9%" // três ___',
      [{ aceitas: ['noves', 'nove'], feedback: 'Fala-se em "três noves" para 99,9%.' }],
      'Quantidade de noves.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um time de TI deve acompanhar o percentual dentro do SLA e não só o tempo médio.',
    modelo:
      'A média pode parecer boa mesmo com alguns chamados muito atrasados, porque valores extremos se diluem. O percentual dentro do SLA mostra quantos usuários foram atendidos no prazo prometido e aponta onde investigar e melhorar.',
    rubrica: [
      'Explicou que a média esconde atrasos',
      'Explicou o percentual dentro do SLA',
      'Falou de melhoria ou investigação',
    ],
  },
  resumo: [
    'SLA é a promessa; KPI é a medição.',
    'Percentual dentro do prazo complementa a média.',
    'Disponibilidade se mede em noves.',
    'Medir serve para melhorar.',
  ],
  cards: [
    ['O que é SLA?', 'Acordo de nível de serviço: prazo e qualidade prometidos.'],
    ['O que é KPI?', 'Indicador-chave de desempenho.'],
    ['Por que não só a média?', 'Ela esconde atrasos extremos.'],
    ['O que é OLA?', 'Acordo entre equipes internas.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: média, mediana e percentis.',
      'Suporte: prazos de atendimento.',
      'Infraestrutura: disponibilidade e redundância.',
    ],
    profissional:
      'Gestores de service desk e engenheiros de confiabilidade (SRE) reportam SLAs e indicadores à diretoria.',
  },
});
