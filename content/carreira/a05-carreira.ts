import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cr05 = montar({
  id: 'carreira.m01.a05',
  titulo: 'Carreira, portfólio e precificação de serviços',
  objetivo:
    'Planejar a carreira em TI e calcular o valor da hora para cobrar serviços de forma sustentável.',
  pre: ['carreira.m01.a02'],
  min: 30,
  diag: mc(
    'Um freelancer quer ganhar R$ 6.000 por mês e consegue faturar 100 horas produtivas. Qual o valor mínimo da hora?',
    'R$ 60',
    [
      ['R$ 6', 'Dividiu pelo número errado de horas.'],
      ['R$ 600', 'Esse seria o valor se só trabalhasse 10 horas.'],
    ],
    '6000 ÷ 100.',
  ),
  simples: {
    titulo: 'Construir carreira e cobrar o que o trabalho vale',
    texto:
      'Uma carreira em TI cresce com **aprendizado contínuo**, **projetos reais** e **visibilidade**. Um **portfólio** (repositórios no GitHub, sites publicados, estudos de caso) prova o que você sabe fazer. Redes de contato e comunicação clara também contam muito.\n\nPara cobrar serviços, calcule o **valor da hora**: some o que precisa ganhar e os custos do mês, divida pelas **horas produtivas** (não pelas 160 do mês: parte do tempo vai para reuniões, propostas e estudo) e acrescente uma **margem** para impostos e imprevistos.',
    essencial: 'Valor da hora = (renda desejada + custos) ÷ horas produtivas, com margem.',
    guiado:
      'Para precificar:\n1. Defina a renda mensal desejada.\n2. Some os custos (ferramentas, internet, impostos).\n3. Estime as horas realmente cobráveis.\n4. Divida o total pelas horas.\n5. Acrescente uma margem para imprevistos.',
    tecnico:
      'Modelos de cobrança: por hora, por projeto (preço fechado), por assinatura/retainer e por valor entregue. Projetos fechados exigem escopo claro e controle de mudanças. Pessoa física, MEI e empresa têm tributações e limites diferentes; consulte um contador. Trilhas: especialista técnico (individual contributor), liderança e empreendedorismo. Contratos devem prever escopo, prazo, pagamento, propriedade intelectual e confidencialidade.',
  },
  analogia: {
    titulo: 'Carro de aplicativo',
    texto:
      'Quem dirige o dia todo não ganha por hora ligada: parte do tempo é espera, combustível e manutenção. O ganho real por hora é menor que o bruto. O mesmo vale para o freelancer: nem toda hora do mês é faturável.',
    limites: 'Preço também depende do mercado, da experiência e do valor entregue ao cliente.',
  },
  demo: {
    titulo: 'Valor mínimo da hora',
    instrucoes: 'Execute e troque as horas produtivas para 80 para ver o valor subir.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const rendaDesejada = 6000;\nconst custos = 800;\nconst horas = 100;\nconst margem = 15;\nconst base = (rendaDesejada + custos) / horas;\nconst valorHora = base * (1 + margem / 100);\nconsole.log("base por hora:", base);\nconsole.log("valor da hora com margem:", valorHora.toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Projeto fechado',
    texto:
      'Para preço fechado, estime as horas (use a faixa **otimista-provável-pessimista**), multiplique pelo valor da hora e some uma **reserva** para mudanças. Combine por escrito o que está incluso e como as mudanças serão cobradas.',
  },
  diagrama: {
    titulo: 'Da proposta ao pagamento',
    nos: [
      { forma: 'inicio', texto: 'Entender o pedido do cliente' },
      { forma: 'passo', texto: 'Estimar horas e calcular o preço' },
      { forma: 'decisao', texto: 'Cliente aceita a proposta?' },
      { forma: 'fim', texto: 'Sim: contrato, execução e cobrança' },
    ],
    descricao: 'Contrato e escopo escritos evitam conflitos depois.',
  },
  exemplo: {
    titulo: 'Preço fechado de um projeto',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const horas = 40;\nconst valorHora = 70;\nconst reserva = 0.2;\nconsole.log(horas * valorHora * (1 + reserva));',
    },
    comentarios: [{ linha: 3, texto: 'Reserva de 20% para mudanças e imprevistos.' }],
  },
  extra: {
    contexto:
      'Muitos profissionais cobram o valor que pagariam a si mesmos como funcionários e esquecem impostos, férias, ferramentas e horas não faturáveis.',
    fundamentos:
      '**Portfólio:** projetos que demonstram habilidades.\n\n**Horas produtivas:** horas realmente cobráveis.\n\n**Preço por hora × fechado:** o primeiro cobra o tempo; o segundo cobra o resultado.\n\n**Escopo:** o que está incluso no serviço.\n\n**Retainer:** valor mensal por disponibilidade ou serviços recorrentes.',
    casos:
      '**Caso 1: preço subestimado.** Cobrar R$ 30 por hora por não contar as horas sem cliente.\n\n**Caso 2: escopo aberto.** Pedidos novos sem custo adicional consomem a margem.\n\n**Caso 3: portfólio vazio.** Sem exemplos públicos, o cliente não consegue avaliar o trabalho.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((6000 + 800) / 100);',
      ['68'],
      '6800 ÷ 100 = 68.',
      [{ resposta: '6800', feedback: 'Falta dividir pelas horas.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não dividir a renda desejada por todas as 160 horas do mês?',
      'Porque parte do tempo não é faturável (reuniões, propostas, estudo)',
      [
        [
          'Porque o mês tem menos de 160 horas',
          'O problema não é o total de horas, e sim as que são cobráveis.',
        ],
        ['Porque o imposto é cobrado por hora', 'Impostos seguem outras regras.'],
      ],
      'Pense nas horas realmente vendidas.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(40 * 70 * 1.2);',
      ['3360'],
      '40 × 70 = 2800; mais 20% = 3360.',
      [{ resposta: '2800', feedback: 'Falta somar a reserva de 20%.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma vantagem do preço fechado?',
      'O cliente sabe o custo total desde o início',
      [
        ['Nunca precisa de escopo definido', 'O preço fechado exige escopo claro.'],
        ['Elimina qualquer risco de atraso', 'Os riscos continuam, só mudam de lado.'],
      ],
      'Previsibilidade para quem contrata.',
    ),
  ],
  desafio: programaJs(
    'Escreva valorHora(renda, custos, horas, margemPct): devolve ((renda + custos) / horas) × (1 + margemPct / 100), arredondado para 2 casas decimais (Math.round(x * 100) / 100). Se horas for 0 ou negativo, devolve null.',
    'function valorHora(renda, custos, horas, margemPct) {\n  // seu código aqui\n}',
    'function valorHora(renda, custos, horas, margemPct) {\n  if (horas <= 0) return null;\n  return Math.round(((renda + custos) / horas) * (1 + margemPct / 100) * 100) / 100;\n}',
    'valorHora',
    [
      { argumentos: [6000, 800, 100, 15], esperado: 78.2 },
      { argumentos: [5000, 0, 100, 0], esperado: 50 },
      { argumentos: [4000, 500, 0, 10], esperado: null },
      { argumentos: [3000, 300, 80, 20], esperado: 49.5 },
    ],
    [
      'Trate horas menores ou iguais a zero.',
      'Some renda e custos e divida pelas horas.',
      'Multiplique por (1 + margem/100) e arredonde a 2 casas.',
    ],
    'Calcular o valor da hora a partir de renda, custos e horas produtivas evita cobrar abaixo do necessário.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Portfólio', 'Projetos que comprovam habilidades'],
        ['Horas produtivas', 'Horas realmente cobráveis'],
        ['Preço fechado', 'Valor total combinado pelo projeto'],
        ['Retainer', 'Valor mensal recorrente'],
      ],
      'Vocabulário de carreira e serviços.',
    ),
    completar(
      'Complete: para o preço do projeto, soma-se ao valor das horas uma ___ para mudanças e imprevistos.',
      'preco = horas * valorHora * (1 + ___)',
      [{ aceitas: ['reserva', 'margem'], feedback: 'Uma reserva ou margem.' }],
      'Reserva.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que o valor da hora de um freelancer deve ser calculado sobre as horas produtivas e não sobre todas as horas do mês.',
    modelo:
      'Parte do tempo vai para reuniões, propostas, estudo, tarefas administrativas e períodos sem cliente, e essas horas não são pagas. Dividir a renda desejada só pelas horas realmente cobráveis garante que o valor cubra a renda, os custos e os imprevistos do mês inteiro.',
    rubrica: [
      'Citou horas não faturáveis',
      'Relacionou ao cálculo da renda desejada',
      'Mencionou custos ou margem',
    ],
  },
  resumo: [
    'Portfólio e aprendizado contínuo constroem a carreira.',
    'Valor da hora = (renda + custos) ÷ horas produtivas.',
    'Acrescente margem para impostos e imprevistos.',
    'Escopo e contrato escritos protegem os dois lados.',
  ],
  cards: [
    ['O que é portfólio?', 'Conjunto de projetos que mostram o que você faz.'],
    ['Como calcular a hora?', '(Renda + custos) ÷ horas produtivas, com margem.'],
    ['Preço fechado × por hora?', 'Resultado combinado × tempo gasto.'],
    ['O que prever no contrato?', 'Escopo, prazo, pagamento e propriedade intelectual.'],
  ],
  conexoes: {
    disciplinas: [
      'Gestão de Projetos: escopo e estimativas.',
      'Ética: contratos e confidencialidade.',
      'Matemática: percentuais e médias.',
    ],
    profissional:
      'Desenvolvedores autônomos, consultores e tradutores técnicos precificam serviços e constroem portfólio para atrair clientes.',
  },
});
