import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const gv03 = montar({
  id: 'governanca.m01.a03',
  titulo: 'LGPD: dados pessoais e direitos do titular',
  objetivo:
    'Reconhecer dado pessoal, saber que todo tratamento precisa de base legal e aplicar mascaramento de dados.',
  pre: ['governanca.m01.a02'],
  min: 35,
  diag: mc(
    'Qual destes é um dado pessoal?',
    'Nome completo com CPF',
    [
      ['A média de vendas da loja no mês', 'É um dado agregado da empresa, não de uma pessoa.'],
      ['A cor do logotipo', 'Não identifica nenhuma pessoa.'],
    ],
    'Dado pessoal identifica ou pode identificar uma pessoa.',
  ),
  simples: {
    titulo: 'Os dados são da pessoa, não da empresa',
    texto:
      'A **LGPD** (Lei 13.709/2018) regula o uso de **dados pessoais** no Brasil.\n\n- **Dado pessoal:** informação que identifica ou pode identificar uma pessoa (nome, CPF, e-mail, localização).\n- **Dado sensível:** exige cuidado extra (saúde, religião, origem racial, biometria, entre outros).\n- **Titular:** a pessoa a quem os dados se referem.\n- **Controlador:** quem decide como os dados são usados. **Operador:** quem trata em nome do controlador.\n- **Base legal:** todo tratamento precisa de uma justificativa prevista em lei (consentimento é uma delas, não a única).\n- **ANPD:** autoridade que fiscaliza.',
    essencial:
      'Todo tratamento de dado pessoal precisa de finalidade clara e base legal; o titular tem direitos.',
    guiado:
      'Antes de usar um dado pessoal:\n1. Para que vou usar (finalidade)?\n2. Preciso mesmo desse dado (necessidade)?\n3. Qual é a base legal?\n4. Por quanto tempo guardo e como protejo?\n5. Como o titular pode consultar, corrigir ou pedir exclusão?',
    tecnico:
      'Princípios do art. 6º: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação e responsabilização. Direitos do titular incluem confirmação, acesso, correção, anonimização, portabilidade e eliminação. Incidentes que possam causar risco ou dano relevante devem ser comunicados à ANPD e aos titulares. Sanções incluem advertência e multa, além de outras medidas.',
  },
  analogia: {
    titulo: 'Chave da casa emprestada',
    texto:
      'Seus dados são como a chave da sua casa. Quem recebe só pode usar para o motivo combinado, pelo tempo necessário, guardando com cuidado, e você pode perguntar onde a chave está e pedir de volta.',
    limites: 'Algumas obrigações legais permitem guardar dados mesmo sem pedido do titular.',
  },
  demo: {
    titulo: 'Mascarando um CPF',
    instrucoes:
      'Execute (CPF inventado) e troque pelo e-mail: mascarar reduz a exposição sem apagar o dado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const cpf = "000.111.222-33";\nconst mascarado = cpf.replace(/^\\d{3}/, "***").replace(/\\d{2}$/, "**");\nconsole.log(mascarado);',
    },
  },
  tecnica: {
    titulo: 'Minimizar e proteger',
    texto:
      '**Minimização:** colete só o necessário. **Mascaramento e pseudonimização:** esconda parte do dado. **Controle de acesso:** só quem precisa vê. **Retenção:** apague quando acabar a finalidade.',
  },
  diagrama: {
    titulo: 'Tratar dado pessoal',
    nos: [
      { forma: 'inicio', texto: 'Preciso de um dado pessoal' },
      { forma: 'decisao', texto: 'Tenho finalidade e base legal?' },
      { forma: 'passo', texto: 'Sim: coleta o mínimo e protege' },
      { forma: 'fim', texto: 'Não: não trate' },
    ],
    descricao: 'Sem finalidade e base legal, o tratamento não é permitido.',
  },
  exemplo: {
    titulo: 'Relatório sem expor dados',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const cliente = { nome: "Ana", cpf: "000.111.222-33" };\nconst publico = { nome: cliente.nome, cpf: "***.111.222-**" };\nconsole.log(publico.cpf);',
    },
    comentarios: [
      { linha: 1, texto: 'Dado completo guardado só onde é preciso.' },
      { linha: 2, texto: 'Versão mascarada para uso amplo.' },
    ],
  },
  extra: {
    contexto:
      'Toda empresa que tem clientes, funcionários ou usuários trata dados pessoais. A LGPD vira rotina de TI: acessos, logs, backups e descarte.',
    fundamentos:
      '**Anonimização:** o dado não identifica mais ninguém (deixa de ser pessoal). **Pseudonimização:** troca o identificador, mas é possível reverter com informação guardada à parte.\n\n**Encarregado (DPO):** canal entre a empresa, os titulares e a ANPD.\n\n**Relatório de impacto:** análise de riscos de um tratamento.\n\n**Compartilhamento:** exige base legal e deve ser informado.',
    casos:
      '**Caso 1: vazamento.** Uma planilha com dados de clientes é enviada ao e-mail errado: avalia-se o risco e, se relevante, comunica-se.\n\n**Caso 2: pedido do titular.** Um cliente pede cópia dos seus dados e a empresa precisa responder.\n\n**Caso 3: ambiente de teste.** Em vez de dados reais, usam-se dados fictícios ou mascarados.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const c = "123";\nconsole.log(c.replace(/^\\d/, "*"));',
      ['*23'],
      'O primeiro dígito vira asterisco.',
      [{ resposta: '123', feedback: 'O replace troca o primeiro dígito.' }],
      [],
      'javascript',
    ),
    mc(
      'O consentimento é a única base legal da LGPD?',
      'Não, existem outras, como obrigação legal e execução de contrato',
      [
        ['Sim, sempre precisa consentir', 'A lei prevê várias bases legais.'],
        ['Não precisa de nenhuma base', 'Todo tratamento exige base legal.'],
      ],
      'A lei lista várias hipóteses.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const email = "ana@exemplo.com";\nconsole.log(email.split("@")[1]);',
      ['exemplo.com'],
      'Depois do @ fica o domínio.',
      [{ resposta: 'ana', feedback: 'Isso é a parte antes do @.' }],
      [],
      'javascript',
    ),
    mc(
      'Quem fiscaliza a LGPD no Brasil?',
      'A ANPD',
      [
        ['A Anatel', 'Cuida de telecomunicações.'],
        ['O Banco Central', 'Cuida do sistema financeiro.'],
      ],
      'Autoridade Nacional de Proteção de Dados.',
    ),
  ],
  desafio: programaJs(
    'Escreva mascararCpf(cpf): recebe um CPF no formato "000.000.000-00", troca os 3 primeiros dígitos e os 2 últimos por asteriscos e devolve o texto. Ex.: "000.111.222-33" vira "***.111.222-**".',
    'function mascararCpf(cpf) {\n  // seu código aqui\n}',
    'function mascararCpf(cpf) {\n  return cpf.replace(/^\\d{3}/, "***").replace(/\\d{2}$/, "**");\n}',
    'mascararCpf',
    [
      { argumentos: ['000.111.222-33'], esperado: '***.111.222-**' },
      { argumentos: ['999.888.777-66'], esperado: '***.888.777-**' },
      { argumentos: ['111.111.111-11'], esperado: '***.111.111-**' },
    ],
    [
      'Troque os 3 primeiros dígitos com /^\\d{3}/.',
      'Troque os 2 últimos com /\\d{2}$/.',
      'Use replace duas vezes.',
    ],
    'Mascarar reduz a exposição, mas a empresa ainda guarda o dado completo onde ele é necessário.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Titular', 'A pessoa dona dos dados'],
        ['Controlador', 'Quem decide como usar os dados'],
        ['ANPD', 'Autoridade fiscalizadora'],
        ['Base legal', 'Justificativa prevista em lei'],
      ],
      'São os personagens e regras da LGPD.',
    ),
    completar(
      'Complete: usar só o necessário é o princípio da ___.',
      'princípio = "___"',
      [
        {
          aceitas: ['necessidade', 'minimizacao', 'minimização'],
          feedback: 'Necessidade: colete o mínimo.',
        },
      ],
      'Nada além do preciso.',
    ),
  ],
  explique: {
    enunciado: 'Explique como uma equipe de TI pode aplicar a LGPD no dia a dia.',
    modelo:
      'Coletando só o necessário, definindo a finalidade e a base legal, controlando quem acessa, mascarando dados em relatórios e testes, guardando por tempo limitado e tendo um fluxo para atender pedidos do titular e comunicar incidentes.',
    rubrica: [
      'Citou minimização ou finalidade',
      'Citou controle de acesso ou mascaramento',
      'Citou direitos do titular ou incidentes',
    ],
  },
  resumo: [
    'Dado pessoal identifica uma pessoa.',
    'Todo tratamento precisa de finalidade e base legal.',
    'O titular tem direitos (acesso, correção, eliminação).',
    'Minimize, proteja e descarte.',
  ],
  cards: [
    ['O que é dado pessoal?', 'Informação que identifica ou pode identificar uma pessoa.'],
    ['O que é base legal?', 'A justificativa prevista em lei para tratar dados.'],
    ['Quem é o titular?', 'A pessoa a quem os dados se referem.'],
    [
      'Qual a diferença de anonimizar e pseudonimizar?',
      'Anonimizado não identifica mais; pseudonimizado ainda pode ser revertido.',
    ],
  ],
  conexoes: {
    disciplinas: [
      'Bancos de Dados: controle de acesso e exclusão de registros.',
      'Cibersegurança: criptografia e vazamentos.',
      'IA: dados pessoais em treinamento e em prompts.',
    ],
    profissional:
      'Todo profissional de TI participa da proteção de dados: acessos, backups, logs e descarte.',
  },
});
