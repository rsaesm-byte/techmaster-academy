import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cr04 = montar({
  id: 'carreira.m01.a04',
  titulo: 'Ética profissional, licenças e uso responsável de dados',
  objetivo:
    'Aplicar princípios éticos, entender licenças de software e proteger dados pessoais com técnicas simples.',
  pre: ['governanca.m01.a03'],
  min: 30,
  diag: mc(
    'Um colega copia um código de outro projeto sem verificar a licença e o usa em um produto comercial. Qual é o problema?',
    'Pode violar a licença e os direitos autorais do projeto original',
    [
      [
        'Nenhum, todo código na internet é livre',
        'Código público não é necessariamente livre; a licença define o uso.',
      ],
      ['O código ficará mais lento', 'O problema aqui é legal e ético, não de desempenho.'],
    ],
    'Pense em quem escreveu o código e nas condições que ele definiu.',
  ),
  simples: {
    titulo: 'Fazer o certo, mesmo quando ninguém vê',
    texto:
      'Profissionais de TI têm acesso a dados, sistemas e decisões que afetam muita gente. Por isso seguem princípios: **honestidade**, **responsabilidade**, **confidencialidade**, **respeito à lei** e **cuidado com o impacto** de suas criações.\n\nTrês pontos aparecem todo dia:\n- **Licenças:** todo software tem regras de uso. As **permissivas** (MIT, Apache) permitem quase tudo; as **copyleft** (GPL) exigem que derivados também sejam abertos; as **proprietárias** restringem.\n- **Dados pessoais:** usar só o necessário (minimização) e proteger (LGPD).\n- **IA responsável:** transparência, revisão humana e atenção a vieses.',
    essencial:
      'Ético é respeitar licenças, proteger dados e assumir responsabilidade pelo que se constrói.',
    guiado:
      'Diante de uma dúvida ética:\n1. Quem pode ser afetado?\n2. O que a lei, a licença ou o código de conduta diz?\n3. Eu me sentiria à vontade se isso fosse público?\n4. Se ainda houver dúvida, consulte o responsável.',
    tecnico:
      'Códigos de ética relevantes: ACM e IEEE, além de códigos corporativos. Direito autoral protege a expressão do código, e a licença é a permissão do titular. Compatibilidade entre licenças deve ser analisada antes de combinar projetos. Técnicas de proteção: minimização, anonimização (irreversível, sai do escopo da LGPD) e pseudonimização (reversível com informação adicional). Sistemas de IA exigem avaliação de viés, explicabilidade e supervisão humana.',
  },
  analogia: {
    titulo: 'Chave da casa do vizinho',
    texto:
      'Se o vizinho viaja e deixa a chave para regar as plantas, você pode entrar para isso. Entrar para olhar as gavetas seria abuso, mesmo que a porta abra. Acesso técnico não é autorização.',
    limites: 'Em TI as regras de acesso ficam em políticas e contratos, nem sempre tão claras.',
  },
  demo: {
    titulo: 'Mascarando um e-mail',
    instrucoes: 'Execute e troque o e-mail para ver como o dado fica menos identificável.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function mascarar(email) {\n  const [usuario, dominio] = email.split("@");\n  return usuario[0] + "***@" + dominio;\n}\nconsole.log(mascarar("ana.silva@exemplo.com"));',
    },
  },
  tecnica: {
    titulo: 'Checklist rápido',
    texto:
      'Antes de usar uma biblioteca, dado ou modelo de IA, pergunte: **posso usar?** (licença), **preciso de tudo isso?** (minimização), **está seguro?** (proteção) e **quem pode ser prejudicado?** (impacto).',
  },
  diagrama: {
    titulo: 'Decisão ética',
    nos: [
      { forma: 'inicio', texto: 'Surge uma dúvida (usar dados, código ou IA)' },
      { forma: 'passo', texto: 'Verificar lei, licença e política' },
      { forma: 'decisao', texto: 'Está permitido e é justo?' },
      { forma: 'fim', texto: 'Sim: seguir com registro; não: pedir orientação' },
    ],
    descricao: 'Na dúvida, perguntar antes é mais barato do que corrigir depois.',
  },
  exemplo: {
    titulo: 'Minimização de dados',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const cliente = { nome: "Ana", cpf: "000.000.000-00", cidade: "Sorocaba" };\nconst { cidade } = cliente;\nconsole.log("para o relatório regional, só preciso de:", cidade);',
    },
    comentarios: [{ linha: 2, texto: 'Pega apenas o campo necessário para a finalidade.' }],
  },
  extra: {
    contexto:
      'Falhas éticas em TI atingem muita gente de uma vez: vazamentos, algoritmos enviesados e uso indevido de código. Boas práticas protegem pessoas e a carreira do profissional.',
    fundamentos:
      '**Direito autoral:** protege a obra; **licença:** autoriza o uso.\n\n**Permissiva × copyleft:** a permissiva (MIT) permite uso fechado; a copyleft (GPL) exige abrir derivados.\n\n**Minimização:** coletar só o necessário.\n\n**Anonimização × pseudonimização:** a primeira é irreversível; a segunda pode ser revertida com informação extra.\n\n**Viés:** erro sistemático que prejudica um grupo.',
    casos:
      '**Caso 1: licença GPL em produto fechado.** Misturar sem observar a licença pode obrigar a abrir o código.\n\n**Caso 2: dados demais.** Pedir CPF para baixar um e-book contraria a minimização.\n\n**Caso 3: IA no recrutamento.** Um modelo treinado com dados históricos reproduz discriminações do passado.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const [u, d] = "ana@x.com".split("@");\nconsole.log(d);',
      ['x.com'],
      'O trecho depois do @ é o domínio.',
      [{ resposta: 'ana', feedback: 'ana é a primeira parte, antes do @.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual licença exige que trabalhos derivados também sejam abertos?',
      'GPL (copyleft)',
      [
        ['MIT', 'É permissiva e permite uso em código fechado.'],
        ['Proprietária', 'Normalmente restringe a distribuição e a modificação.'],
      ],
      'Copyleft mantém a liberdade nos derivados.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("ana"[0] + "***");',
      ['a***'],
      '"ana"[0] é "a".',
      [{ resposta: 'ana***', feedback: 'Só a primeira letra é mantida.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa minimização de dados?',
      'Coletar e guardar só o que é necessário para a finalidade',
      [
        ['Guardar tudo por precaução', 'Isso contraria o princípio.'],
        ['Comprimir os arquivos', 'Compressão é outra coisa.'],
      ],
      'Menos dados, menos risco.',
    ),
  ],
  desafio: programaJs(
    'Escreva mascararEmail(email): devolve o e-mail com a parte antes do @ substituída pela primeira letra seguida de "***". Exemplo: "ana.silva@exemplo.com" vira "a***@exemplo.com". Se o texto não tiver "@", devolve "***".',
    'function mascararEmail(email) {\n  // seu código aqui\n}',
    'function mascararEmail(email) {\n  const i = email.indexOf("@");\n  if (i < 1) return "***";\n  return email[0] + "***" + email.slice(i);\n}',
    'mascararEmail',
    [
      { argumentos: ['ana.silva@exemplo.com'], esperado: 'a***@exemplo.com' },
      { argumentos: ['b@x.org'], esperado: 'b***@x.org' },
      { argumentos: ['semarroba'], esperado: '***' },
      { argumentos: ['@dominio.com'], esperado: '***' },
    ],
    [
      'Ache a posição do @ com indexOf.',
      'Se não houver usuário antes do @, devolva "***".',
      'Use email.slice(i) para pegar do @ em diante.',
    ],
    'Mascarar dados em relatórios e logs reduz o risco de exposição e respeita a minimização.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['MIT', 'Licença permissiva'],
        ['GPL', 'Licença copyleft'],
        ['Anonimização', 'Impede identificar a pessoa de forma irreversível'],
        ['Viés', 'Erro sistemático que prejudica um grupo'],
      ],
      'Conceitos de ética e licenças.',
    ),
    completar(
      'Complete: coletar só os dados necessários é o princípio da ___ de dados.',
      'principio = "___ de dados"',
      [{ aceitas: ['minimização', 'minimizacao'], feedback: 'Minimização.' }],
      'Minimização.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que ter acesso técnico a um dado não significa que se pode usá-lo livremente.',
    modelo:
      'Acesso técnico é só uma capacidade. O uso depende de autorização, finalidade legítima e das regras da empresa e da lei, como a LGPD. Usar dados além do necessário ou fora da finalidade viola a confiança e pode causar danos às pessoas e responsabilizar o profissional.',
    rubrica: [
      'Separou acesso técnico de autorização',
      'Citou finalidade ou lei (LGPD)',
      'Falou de responsabilidade ou dano',
    ],
  },
  resumo: [
    'Ética em TI: honestidade, responsabilidade e confidencialidade.',
    'Licença define o que se pode fazer com o código.',
    'Colete só os dados necessários.',
    'IA exige atenção a vieses e supervisão humana.',
  ],
  cards: [
    ['Permissiva × copyleft?', 'Permissiva permite uso fechado; copyleft exige abrir derivados.'],
    ['O que é minimização?', 'Coletar apenas o necessário.'],
    ['Anonimizar × pseudonimizar?', 'Irreversível × reversível com informação extra.'],
    ['O que é viés?', 'Erro sistemático que prejudica um grupo.'],
  ],
  conexoes: {
    disciplinas: [
      'Governança de TI: LGPD e riscos.',
      'Cibersegurança: proteção de dados.',
      'Inteligência Artificial: viés e uso responsável.',
    ],
    profissional:
      'Desenvolvedores, analistas e encarregados de dados (DPO) aplicam estes princípios em decisões diárias.',
  },
});
