import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia18 = montar({
  id: 'ia.m04.a03',
  titulo: 'Privacidade e LGPD no uso de IA',
  objetivo:
    'Aplicar princípios da LGPD ao usar IA: minimização, base legal, transparência e segurança.',
  pre: ['ia.m04.a02'],
  min: 30,
  diag: mc(
    'Qual princípio da LGPD pede usar só os dados necessários para a finalidade?',
    'Necessidade, ou minimização dos dados tratados',
    [
      [
        'Livre acesso, que permite ao titular consultar seus dados',
        'É um direito do titular, não o princípio pedido.',
      ],
      [
        'Não discriminação, que proíbe usos para fins discriminatórios',
        'É outro princípio, sobre uso discriminatório.',
      ],
    ],
    'Minimização: só o necessário para a finalidade.',
    0,
  ),
  simples: {
    titulo: 'Dados pessoais e IA',
    texto:
      'A **LGPD** (Lei Geral de Proteção de Dados, Lei 13.709/2018) regula o tratamento de **dados pessoais** no Brasil. Ao usar IA, vale lembrar:\n\n- **Dado pessoal:** identifica uma pessoa (nome, CPF, e-mail). **Dado sensível:** saúde, religião, origem racial e outros, com proteção reforçada.\n- **Finalidade e necessidade:** use só o que precisa, para um propósito claro.\n- **Base legal:** consentimento ou outra hipótese prevista em lei.\n- **Transparência:** informe o titular sobre o uso.\n- **Segurança:** proteja contra vazamentos.\n- **Direitos do titular:** acesso, correção, eliminação e outros.\n\n**Na prática com assistentes:** anonimize ou **mascare** dados, use **contas corporativas aprovadas**, leia a **política de dados** do serviço, registre o uso e envolva o **encarregado (DPO)** em projetos maiores.\n\n*Este conteúdo é educativo e não substitui orientação jurídica.*',
    essencial:
      'Use só os dados necessários, com finalidade e base legal. Mascare, use contas aprovadas e envolva o responsável por proteção de dados.',
    guiado:
      'Antes de usar dados pessoais com IA:\n1. Preciso mesmo deles?\n2. Posso anonimizar?\n3. Há base legal e política da empresa?\n4. Como protejo e registro?',
    tecnico:
      '**Anonimização** (irreversível) difere de **pseudonimização** (reversível com informação adicional); dados pseudonimizados continuam sendo pessoais. A LGPD prevê o direito de **revisão de decisões automatizadas**. Em projetos de maior risco, faz-se um **relatório de impacto** (RIPD). Cuide de **transferência internacional** de dados e dos **contratos** com fornecedores de IA. Em caso de **incidente**, há deveres de comunicação.',
  },
  analogia: {
    titulo: 'Cofre e chave',
    texto:
      'Dados pessoais são como itens guardados para um fim específico. Você só pega o que precisa, registra quem acessou e protege com chave. Entregar tudo a um terceiro sem necessidade foge da regra.',
    limites:
      'No cofre, o objeto sai e volta; dados copiados em um serviço externo podem ser difíceis de recolher.',
  },
  demo: {
    titulo: 'Mascarando CPF',
    instrucoes: 'Execute: o código troca CPFs por asteriscos. Teste outros textos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function mascararCPF(t) {\n  return t.replace(/\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}/g, "***.***.***-**");\n}\nconsole.log(mascararCPF("CPF 123.456.789-09 do cliente"));',
    },
  },
  tecnica: {
    titulo: 'Checklist LGPD para IA',
    texto:
      '- Dados mínimos e finalidade clara.\n- Base legal e política da empresa.\n- Mascaramento ou anonimização.\n- Conta aprovada e controle de acesso.\n- Registro e plano para incidentes.',
  },
  diagrama: {
    titulo: 'Do dado ao uso responsável',
    nos: [
      { forma: 'inicio', texto: 'Definir finalidade' },
      { forma: 'passo', texto: 'Reduzir e mascarar dados' },
      { forma: 'passo', texto: 'Usar conta aprovada' },
      { forma: 'fim', texto: 'Registrar e proteger' },
    ],
    descricao: 'Minimize antes de enviar.',
  },
  exemplo: {
    titulo: 'Antes e depois',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Antes: "Maria, CPF 123.456.789-09, tem diabetes."\nDepois: "[cliente], CPF ***.***.***-**, [condição de saúde]."',
    },
    comentarios: [
      { linha: 1, texto: 'Contém dado pessoal e sensível.' },
      { linha: 2, texto: 'Dados trocados por marcadores.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log("123.456.789-09".replace(/\\d/g, "*"));',
      ['***.***.***-**'],
      'Cada dígito vira "*", mantendo pontos e hífen.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Dados pseudonimizados deixam de ser dados pessoais?',
      'Não: continuam sendo pessoais, pois podem ser reidentificados',
      [
        [
          'Sim: trocar o nome por um código elimina qualquer obrigação',
          'Se há como reidentificar, ainda são pessoais.',
        ],
        [
          'Sim: basta o assistente prometer que não os guardará',
          'Promessa não muda a natureza jurídica do dado.',
        ],
      ],
      'Anonimização irreversível é diferente.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("a1b2".replace(/\\d/g, "#"));',
      ['a#b#'],
      'Cada dígito vira "#".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Quem deve ser envolvido em projetos maiores de IA com dados pessoais?',
      'O encarregado de proteção de dados (DPO) e a área de segurança',
      [
        [
          'Somente a equipe de marketing, que cuida da divulgação',
          'Não cobre a proteção de dados.',
        ],
        [
          'Ninguém, pois a ferramenta já é compatível por padrão',
          'Conformidade não vem automaticamente.',
        ],
      ],
      'Governança desde o início.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva mascararCPF(texto): troque cada CPF no formato 000.000.000-00 por "***.***.***-**".',
    'function mascararCPF(texto) {\n  // seu código aqui\n}',
    'function mascararCPF(texto) {\n  return texto.replace(/\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}/g, "***.***.***-**");\n}',
    'mascararCPF',
    [
      { argumentos: ['CPF 123.456.789-09'], esperado: 'CPF ***.***.***-**' },
      { argumentos: ['sem cpf'], esperado: 'sem cpf' },
      {
        argumentos: ['111.222.333-44 e 555.666.777-88'],
        esperado: '***.***.***-** e ***.***.***-**',
      },
    ],
    ['Use uma regex com \\d{3}.', 'Escape os pontos com \\\\.'],
    'Mascarar antes de enviar é uma medida simples de minimização.',
  ),
  rec: [
    associar(
      'Associe o conceito da LGPD ao significado.',
      [
        ['Finalidade', 'Propósito claro para o uso dos dados'],
        ['Necessidade', 'Usar só o que for preciso'],
        ['Dado sensível', 'Categoria com proteção reforçada'],
        ['Titular', 'Pessoa a quem os dados se referem'],
      ],
      'Conceitos básicos da LGPD.',
    ),
    completar(
      'Complete: a sigla do encarregado de proteção de dados é ___.',
      'O encarregado de proteção de dados é conhecido pela sigla ___.',
      [{ aceitas: ['dpo'], feedback: 'Data Protection Officer.' }],
      'Canal entre empresa, titulares e autoridade.',
    ),
  ],
  explique: {
    enunciado: 'Explique três cuidados com dados pessoais ao usar IA no trabalho.',
    modelo:
      'Uso só os dados necessários para uma finalidade clara, mascaro ou anonimizo antes de enviar, e uso apenas contas e ferramentas aprovadas pela empresa, registrando o uso e envolvendo o responsável por proteção de dados quando o risco é maior.',
    rubrica: [
      'Citou minimização ou finalidade',
      'Citou mascarar ou anonimizar',
      'Citou conta aprovada ou DPO',
    ],
  },
  resumo: [
    'LGPD protege dados pessoais; sensíveis têm proteção reforçada.',
    'Use só o necessário, com finalidade e base legal.',
    'Mascare e use contas aprovadas.',
    'Conteúdo educativo, sem substituir orientação jurídica.',
  ],
  cards: [
    ['O que é dado sensível?', 'Saúde, religião, origem racial e outros.'],
    ['O que é minimização?', 'Usar só o necessário.'],
    ['Pseudonimizado ainda é pessoal?', 'Sim.'],
    ['Quem é o DPO?', 'Encarregado de proteção de dados.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos de Cibersegurança: confidencialidade e controle de acesso.',
      'Modelagem e Projeto de Bancos de Dados: dados pessoais no esquema.',
      'Engenharia de Software: privacidade desde o projeto.',
    ],
    profissional: 'Conhecer a LGPD é diferencial para qualquer profissional que lide com dados.',
  },
});
