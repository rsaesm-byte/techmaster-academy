import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const sd1 = montar({
  id: 'sociedade.m01.a01',
  titulo: 'Tecnologia, sociedade e inclusão digital',
  objetivo:
    'Analisar como a tecnologia transforma a sociedade, reconhecer a desigualdade de acesso e medir a inclusão digital.',
  pre: ['devops.m01.a05'],
  min: 30,
  simples: {
    titulo: 'A tecnologia muda a sociedade, mas não chega igual para todos',
    texto:
      'A tecnologia altera **como trabalhamos, estudamos, nos comunicamos e consumimos**. Isso traz benefícios (serviços públicos online, telemedicina, ensino a distância) e também **desigualdades**: quem não tem internet, aparelho ou habilidade fica para trás.\n\nA **inclusão digital** tem três partes: **acesso** (conexão e equipamento), **habilidade** (saber usar) e **uso significativo** (a tecnologia resolver problemas reais da pessoa). Quem cria sistemas influencia diretamente quem consegue usá-los.',
    essencial:
      'Tecnologia transforma a sociedade. Inclusão digital = acesso + habilidade + uso com sentido.',
    guiado:
      'Ao projetar um sistema, pergunte: 1) quem pode ficar de fora? 2) funciona com internet lenta? 3) a linguagem é simples? 4) há alternativa sem o digital?',
    tecnico:
      'A **exclusão digital** se soma a outras desigualdades (renda, idade, região, deficiência). Serviços que passam a ser **só digitais** (bancos, benefícios, matrícula) criam **barreiras** para quem não tem acesso. Por isso existem conceitos como **design inclusivo**, **letramento digital** e **políticas públicas de conectividade**. Profissionais de TI têm **responsabilidade** sobre os efeitos sociais do que constroem, não só sobre o funcionamento técnico.',
  },
  analogia: {
    titulo: 'A ponte e o rio',
    texto:
      'Uma cidade que constrói uma ponte só no centro deixa quem mora do outro lado sem atravessar o rio. Um serviço digital que exige o último aparelho e internet rápida é uma ponte que nem todos alcançam.',
    limites:
      'Diferente de uma ponte, um sistema pode ser ajustado depois para ficar mais acessível, e isso deve ser planejado.',
  },
  demo: {
    titulo: 'Medindo o acesso',
    instrucoes: 'Execute, mude os números e compare as regiões.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const regioes = [\n  { nome: "Centro", pessoas: 1000, comAcesso: 920 },\n  { nome: "Periferia", pessoas: 1000, comAcesso: 610 },\n];\nfor (const r of regioes) {\n  const taxa = Math.round((r.comAcesso / r.pessoas) * 100);\n  console.log(r.nome + ": " + taxa + "% com acesso");\n}',
    },
  },
  tecnica: {
    titulo: 'Olhar de inclusão',
    texto:
      '1. Liste **quem vai usar** o sistema.\n2. Identifique **quem pode ficar de fora**.\n3. Teste em **condições ruins** (tela pequena, internet lenta).\n4. Ofereça **alternativas** (telefone, atendimento presencial).\n5. **Ouça** pessoas reais e ajuste.',
  },
  diagrama: {
    titulo: 'Projetar para todos',
    nos: [
      { forma: 'inicio', texto: 'Identificar quem vai usar o sistema' },
      { forma: 'passo', texto: 'Descobrir quem pode ficar de fora' },
      { forma: 'decisao', texto: 'Há barreiras de acesso, habilidade ou uso?' },
      { forma: 'fim', texto: 'Sim: criar alternativas e testar com pessoas reais' },
    ],
    descricao: 'Inclusão é verificada com as pessoas, não presumida.',
  },
  exemplo: {
    titulo: 'Checklist de inclusão (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Sistema: agendamento de consultas (FICTÍCIO)\nPúblico: moradores de toda a cidade\nRisco: pessoas sem internet ou sem celular\nAlternativas: telefone, balcão, atendente\nTeste: idosos e pessoas com pouca experiência digital\nMeta: 90% dos agendamentos concluídos sem ajuda',
    },
    comentarios: [
      { linha: 3, texto: 'Aponta quem pode ficar de fora.' },
      { linha: 4, texto: 'Alternativas reduzem a barreira.' },
      { linha: 5, texto: 'Teste com quem realmente tem dificuldade.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que a inclusão digital vai além de distribuir aparelhos.',
    modelo:
      'Porque é preciso também saber usar e ter um uso que faça sentido para a pessoa. Sem habilidade e sem serviços úteis e acessíveis, o aparelho sozinho não muda a situação de quem está excluído.',
    rubrica: ['Citou acesso', 'Citou habilidade', 'Citou uso significativo'],
  },
  resumo: [
    'A tecnologia traz benefícios e desigualdades.',
    'Inclusão digital: acesso, habilidade e uso significativo.',
    'Serviços só digitais podem excluir pessoas.',
    'Quem projeta tem responsabilidade social.',
  ],
  cards: [
    ['Exclusão digital?', 'Falta de acesso, habilidade ou uso da tecnologia.'],
    ['Letramento digital?', 'Uso crítico e consciente da tecnologia.'],
    ['Design inclusivo?', 'Projetar considerando a diversidade de pessoas.'],
    ['Alternativa offline?', 'Canal sem depender do digital.'],
  ],
  conexoes: {
    disciplinas: [
      'UX: pesquisa com usuários diversos.',
      'Engenharia de Requisitos: partes interessadas afetadas.',
      'Redes: infraestrutura de conectividade.',
    ],
    profissional:
      'Profissionais de TI em serviços públicos e empresas enfrentam diariamente o desafio de atender públicos com níveis diferentes de familiaridade digital.',
  },
  diag: mc(
    'O que é inclusão digital?',
    'Garantir que as pessoas tenham acesso e saibam usar a tecnologia de forma útil',
    [
      [
        'Distribuir aparelhos novos para todos sem treinamento',
        'Acesso sem uso com autonomia não basta.',
      ],
      ['Proibir o uso de tecnologia por crianças', 'Isso não define inclusão.'],
    ],
    'Envolve acesso, habilidade e uso com sentido.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const r = { pessoas: 200, comAcesso: 150 };\nconsole.log(Math.round((r.comAcesso / r.pessoas) * 100));',
      ['75'],
      '150 de 200 é 75%.',
      [{ resposta: '150', feedback: 'É a quantidade, não o percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que só oferecer atendimento digital pode excluir pessoas?',
      'Porque nem todos têm acesso, equipamento ou habilidade',
      [
        ['Porque o digital é sempre mais lento que o presencial', 'Não é o motivo.'],
        ['Porque a lei proíbe sistemas online', 'Não proíbe.'],
      ],
      'Pense em quem fica sem alternativa.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual destes é um exemplo de barreira de habilidade?',
      'Uma pessoa idosa que nunca usou um aplicativo de banco',
      [
        ['Uma rede elétrica instável no bairro', 'Isso é barreira de infraestrutura.'],
        ['Um aparelho com a tela quebrada', 'Isso é barreira de equipamento.'],
      ],
      'Habilidade é saber usar.',
      1,
    ),
    mc(
      'O que é letramento digital?',
      'Capacidade de usar a tecnologia com compreensão e senso crítico',
      [
        ['Saber programar em várias linguagens', 'É mais amplo que programar.'],
        ['Comprar os últimos lançamentos de aparelhos', 'Não tem relação.'],
      ],
      'Uso crítico, além do uso técnico.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva taxaAcesso(comAcesso, total). Devolva o percentual de pessoas com acesso, arredondado para inteiro. Se total for 0, devolva 0.',
    'function taxaAcesso(comAcesso, total) {\n  // seu código aqui\n}',
    'function taxaAcesso(comAcesso, total) {\n  if (total === 0) return 0;\n  return Math.round((comAcesso / total) * 100);\n}',
    'taxaAcesso',
    [
      { argumentos: [150, 200], esperado: 75 },
      { argumentos: [0, 0], esperado: 0 },
      { argumentos: [1, 3], esperado: 33 },
      { argumentos: [10, 10], esperado: 100 },
    ],
    ['Trate total igual a zero primeiro.', 'Use Math.round sobre o percentual.'],
    'Indicadores simples ajudam a enxergar desigualdades.',
  ),
  rec: [
    associar(
      'Associe a barreira ao exemplo.',
      [
        ['Acesso', 'Falta de internet no bairro'],
        ['Habilidade', 'Não saber usar o aplicativo'],
        ['Uso significativo', 'Serviço que não resolve o problema real'],
        ['Renda', 'Não poder pagar o aparelho'],
      ],
      'Barreiras diferentes pedem soluções diferentes.',
    ),
    ordenar(
      'Ordene o olhar de inclusão.',
      [
        'Listar quem vai usar',
        'Achar quem pode ficar de fora',
        'Testar em condições ruins',
        'Criar alternativas e ajustar',
      ],
      'Descobrir, testar e corrigir.',
    ),
  ],
});
