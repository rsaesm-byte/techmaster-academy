import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const sd4 = montar({
  id: 'sociedade.m01.a04',
  titulo: 'Ética, privacidade e LGPD',
  objetivo:
    'Aplicar princípios éticos na TI, reconhecer dados pessoais e sensíveis e conhecer os direitos previstos na LGPD.',
  pre: ['sociedade.m01.a03'],
  min: 30,
  simples: {
    titulo: 'Poder técnico exige responsabilidade',
    texto:
      'Quem trabalha com TI tem acesso a **dados, sistemas e decisões** que afetam pessoas. A **ética profissional** pede honestidade, respeito à privacidade, cuidado com a segurança e recusa a práticas que causem dano.\n\nNo Brasil, a **LGPD** (Lei Geral de Proteção de Dados, Lei 13.709/2018) regula o tratamento de **dados pessoais**. Alguns são **sensíveis**: origem racial, religião, opinião política, saúde, vida sexual, dados genéticos e biométricos.\n\nAlguns princípios: **finalidade** (usar só para o motivo informado), **necessidade** (coletar o mínimo), **transparência**, **segurança** e **responsabilização**.',
    essencial:
      'Ética: honestidade, privacidade e cuidado. LGPD: finalidade, necessidade, transparência, segurança. Sensíveis exigem mais cuidado.',
    guiado:
      'Antes de coletar um dado: 1) por que preciso dele? 2) é o mínimo necessário? 3) quem terá acesso? 4) por quanto tempo vou guardar?',
    tecnico:
      'O tratamento de dados precisa de uma **base legal**, como **consentimento** do titular, **cumprimento de obrigação legal** ou **execução de contrato**. O titular tem **direitos**: saber se seus dados são tratados, acessar, corrigir, pedir eliminação, revogar consentimento e obter informações sobre compartilhamento. A **ANPD** é a autoridade nacional que fiscaliza. Além da lei, existe a **ética algorítmica**: sistemas de decisão podem reproduzir **vieses** dos dados de treino e discriminar pessoas. Por isso são importantes **revisão humana**, **explicabilidade** e **testes de viés**.',
  },
  analogia: {
    titulo: 'A chave da casa dos outros',
    texto:
      'Quem recebe a chave da casa de alguém para fazer um reparo pode entrar, mas só para aquilo que foi combinado, e deve cuidar bem. Quem tem acesso a dados é como quem guarda essa chave: pode usar para a finalidade combinada e tem o dever de proteger.',
    limites:
      'Diferente da chave física, cópias de dados se espalham com facilidade e são difíceis de recolher.',
  },
  demo: {
    titulo: 'Identificando dados sensíveis',
    instrucoes: 'Execute e teste outros campos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const sensiveis = ["saude", "religiao", "biometria", "opiniao politica", "origem racial"];\nfunction ehSensivel(campo) {\n  return sensiveis.includes(campo.toLowerCase());\n}\nconst campos = ["nome", "Saude", "email", "biometria"];\nfor (const c of campos) {\n  console.log(c + ": " + (ehSensivel(c) ? "sensivel" : "comum"));\n}',
    },
  },
  tecnica: {
    titulo: 'Revisão de privacidade em um sistema',
    texto:
      '1. **Liste** os dados coletados.\n2. Marque os **sensíveis**.\n3. Justifique a **finalidade** de cada um.\n4. Remova o que **não é necessário**.\n5. Defina **quem acessa** e por quanto tempo guarda.\n6. Crie um canal para **direitos do titular**.',
  },
  diagrama: {
    titulo: 'Tratamento responsável',
    nos: [
      { forma: 'inicio', texto: 'Necessidade de coletar um dado' },
      { forma: 'decisao', texto: 'Há finalidade clara e base legal?' },
      { forma: 'passo', texto: 'Sim: coletar o mínimo, proteger e informar' },
      { forma: 'fim', texto: 'Não: não coletar' },
    ],
    descricao: 'Sem finalidade, não se coleta.',
  },
  exemplo: {
    titulo: 'Inventário de dados (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Sistema: cadastro de alunos (FICTÍCIO)\nDado          Finalidade             Sensível?  Guardar por\nNome          identificar            não        enquanto matriculado\nE-mail        enviar avisos          não        enquanto matriculado\nLaudo médico  adaptar avaliações     sim        até o fim do curso\nRevisão: remover o campo religião (sem finalidade)',
    },
    comentarios: [
      { linha: 3, texto: 'Dado comum com finalidade clara.' },
      { linha: 5, texto: 'Dado sensível: acesso restrito.' },
      { linha: 6, texto: 'Campo sem finalidade deve sair.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre dado pessoal e dado pessoal sensível, com exemplos.',
    modelo:
      'Dado pessoal identifica ou pode identificar uma pessoa, como nome ou e-mail. O dado sensível revela aspectos mais delicados, como saúde, religião ou biometria, e exige cuidado maior por poder causar discriminação se for mal usado.',
    rubrica: ['Definiu dado pessoal', 'Definiu dado sensível', 'Deu exemplos'],
  },
  resumo: [
    'Ética: honestidade, privacidade e cuidado.',
    'LGPD regula o tratamento de dados pessoais.',
    'Princípios: finalidade, necessidade, transparência, segurança.',
    'Algoritmos podem ter vieses.',
  ],
  cards: [
    ['LGPD?', 'Lei Geral de Proteção de Dados.'],
    ['Titular?', 'Pessoa a quem os dados se referem.'],
    ['Base legal?', 'Justificativa legal para tratar dados.'],
    ['Viés algorítmico?', 'Resultado injusto vindo dos dados ou do modelo.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: proteção e incidentes de dados.',
      'Bancos de Dados: dados mínimos e retenção.',
      'IA: vieses e decisões automatizadas.',
    ],
    profissional:
      'Profissionais de suporte e de sistemas lidam com dados pessoais e precisam seguir as regras de acesso e de registro da empresa.',
  },
  diag: mc(
    'O que é um dado pessoal pela LGPD?',
    'Informação relacionada a uma pessoa identificada ou identificável',
    [
      ['Somente o número do CPF', 'O conceito é mais amplo.'],
      ['Qualquer dado guardado em um banco de dados', 'Depende de se refere a uma pessoa.'],
    ],
    'Nome, e-mail e localização podem ser dados pessoais.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const s = ["saude", "religiao"];\nconsole.log(s.includes("email"));',
      ['false'],
      '"email" não está na lista de sensíveis.',
      [{ resposta: 'true', feedback: 'A lista só tem saude e religiao.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa o princípio da necessidade?',
      'Coletar apenas os dados mínimos para a finalidade',
      [
        ['Coletar tudo que puder ser útil no futuro', 'Isso contraria o princípio.'],
        ['Guardar os dados para sempre', 'Também contraria o princípio.'],
      ],
      'Menos dados, menos risco.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual destes é dado pessoal sensível?',
      'Dado sobre a saúde de uma pessoa',
      [
        ['Um nome de produto no estoque', 'Não se refere a uma pessoa.'],
        ['O horário de funcionamento de uma loja', 'Não é dado pessoal.'],
      ],
      'Saúde, religião e biometria são sensíveis.',
      1,
    ),
    mc(
      'Qual é um direito do titular dos dados?',
      'Pedir a correção de dados incompletos ou incorretos',
      [
        ['Decidir sobre o preço dos produtos da empresa', 'Não é um direito da lei.'],
        ['Acessar os dados de outras pessoas', 'Isso violaria a privacidade dos outros.'],
      ],
      'Acesso, correção e eliminação estão entre os direitos.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva ehSensivel(campo). Devolva true se o campo (em minúsculas) estiver na lista "saude", "religiao", "biometria", "opiniao politica", "origem racial", "genetico"; senão, false.',
    'function ehSensivel(campo) {\n  // seu código aqui\n}',
    'function ehSensivel(campo) {\n  const lista = ["saude", "religiao", "biometria", "opiniao politica", "origem racial", "genetico"];\n  return lista.includes(campo.toLowerCase());\n}',
    'ehSensivel',
    [
      { argumentos: ['Saude'], esperado: true },
      { argumentos: ['nome'], esperado: false },
      { argumentos: ['BIOMETRIA'], esperado: true },
      { argumentos: [''], esperado: false },
    ],
    ['Converta o campo para minúsculas.', 'Use includes na lista.'],
    'Classificar campos é o primeiro passo de uma revisão de privacidade.',
  ),
  rec: [
    associar(
      'Associe o princípio ao significado.',
      [
        ['Finalidade', 'Usar só para o motivo informado'],
        ['Necessidade', 'Coletar o mínimo'],
        ['Transparência', 'Informar com clareza o titular'],
        ['Segurança', 'Proteger contra acessos indevidos'],
      ],
      'Princípios centrais da LGPD.',
    ),
    ordenar(
      'Ordene a revisão de privacidade.',
      [
        'Listar os dados coletados',
        'Justificar a finalidade de cada um',
        'Remover o que é desnecessário',
        'Definir acessos e prazo de guarda',
      ],
      'Só se guarda o que tem motivo.',
    ),
  ],
});
