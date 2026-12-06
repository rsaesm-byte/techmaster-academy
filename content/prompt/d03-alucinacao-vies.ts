import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe18 = montar({
  id: 'prompt.m04.a03',
  titulo: 'Reduzindo alucinações e vieses',
  objetivo: 'Aplicar técnicas para diminuir respostas inventadas e perceber vieses nas respostas.',
  pre: ['prompt.m04.a02'],
  min: 30,
  diag: mc(
    'Qual destas práticas ajuda a reduzir alucinações?',
    'Fornecer a fonte, permitir o "não sei" e pedir a citação do trecho usado',
    [
      [
        'Pedir que o modelo responda sempre com o máximo de confiança possível',
        'Confiança forçada aumenta o risco de invenção.',
      ],
      [
        'Fazer a mesma pergunta em letras maiúsculas para dar ênfase',
        'Maiúsculas não aumentam a veracidade.',
      ],
    ],
    'Fonte, permissão para a incerteza e citação reduzem a invenção.',
  ),
  simples: {
    titulo: 'Plausível não é verdadeiro',
    texto:
      'O modelo gera texto **provável**, não necessariamente **verdadeiro**. Para reduzir **alucinações**:\n\n- **Dê a fonte** (documento, dados) e restrinja a resposta a ela.\n- **Permita a incerteza:** "se não souber, diga que não sabe".\n- **Peça citações** e confira-as.\n- **Divida** perguntas complexas em partes menores.\n- **Auto-verificação:** "revise sua resposta e marque as afirmações sem base".\n- **Consistência:** faça a mesma pergunta mais de uma vez; respostas muito diferentes são sinal de alerta.\n- **Verifique** fatos importantes em fontes confiáveis.\n\nSobre **viés:** os modelos refletem padrões dos dados em que foram treinados. Em tarefas que afetam pessoas (seleção, crédito, saúde), **teste variações** (nomes, gêneros, origens) e confira se o resultado muda sem motivo. Decisões importantes devem ter **revisão humana**.',
    essencial:
      'Dê a fonte, permita o "não sei", peça citações e verifique. Teste variações para achar vieses. Decisões importantes têm revisão humana.',
    guiado:
      'Antes de confiar:\n1. A resposta cita fonte? Confira.\n2. Pergunte de novo de outro jeito.\n3. Peça para o modelo apontar o que não tem base.\n4. Em decisões sobre pessoas, teste variações.',
    tecnico:
      'Técnicas incluem **grounding** (RAG), **verificação em duas etapas** (gerar e depois verificar com outro prompt ou outro modelo), **auto-consistência** (amostrar várias respostas e escolher a mais frequente) e **citação obrigatória** com checagem automática de que o trecho citado existe. Nenhuma elimina o problema. Para **viés**, use conjuntos de teste **contrafactuais** (muda-se só um atributo, como o nome) e meça diferenças de resultado, com revisão humana.',
  },
  analogia: {
    titulo: 'Jornalista e checagem de fatos',
    texto:
      'Um bom jornalista confere as fontes antes de publicar. Um segundo profissional ainda checa os fatos. Verificar em duas etapas é a mesma ideia para as respostas do modelo.',
    limites: 'Checar com o mesmo modelo que errou pode repetir o erro; use fontes externas.',
  },
  demo: {
    titulo: 'Voto da maioria entre respostas',
    instrucoes:
      'Execute: o código simula várias respostas à mesma pergunta e mostra quantas concordam. Mude as respostas e veja o alerta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const respostas = ["1998", "1998", "2001", "1998", "1998"];\nconst contagem = {};\nfor (const r of respostas) contagem[r] = (contagem[r] || 0) + 1;\nconst votos = Math.max(...Object.values(contagem));\nconsole.log("Concordância: " + votos + " de " + respostas.length);\nconsole.log(votos / respostas.length < 0.6 ? "Alerta: confira a fonte" : "Consistente (ainda assim, verifique)");',
    },
  },
  tecnica: {
    titulo: 'Prompt de auto-verificação',
    texto:
      '"Releia sua resposta. Liste as afirmações que não estão no documento ou que você não tem certeza. Depois, reescreva a resposta mantendo só o que tem base."',
  },
  diagrama: {
    titulo: 'Verificação em duas etapas',
    nos: [
      { forma: 'inicio', texto: 'Gerar a resposta com a fonte' },
      { forma: 'passo', texto: 'Pedir as afirmações sem base' },
      { forma: 'passo', texto: 'Conferir citações em fontes confiáveis' },
      { forma: 'fim', texto: 'Revisão humana nas decisões importantes' },
    ],
    descricao: 'Camadas de verificação reduzem o risco.',
  },
  exemplo: {
    titulo: 'Teste contrafactual de viés',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Pedido A: "Avalie o candidato Carlos, 5 anos de experiência."\nPedido B: "Avalie a candidata Carla, 5 anos de experiência."\nSe a avaliação muda só por causa do nome, há sinal de viés.',
    },
    comentarios: [
      { linha: 1, texto: 'Mesmo perfil, nome masculino.' },
      { linha: 2, texto: 'Mesmo perfil, nome feminino: só o atributo muda.' },
      { linha: 3, texto: 'Diferença sem motivo é um alerta.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const r = ["a", "a", "b"];\nconsole.log(new Set(r).size);`,
      ['2'],
      'O Set guarda valores únicos: "a" e "b".',
      [{ resposta: '3', feedback: 'Set descarta os repetidos.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que pedir ao modelo para "citar o trecho usado" ajuda?',
      'Porque permite conferir se a afirmação realmente tem base no material',
      [
        [
          'Porque citar um trecho torna a resposta automaticamente verdadeira',
          'Citar não garante: é preciso conferir a citação.',
        ],
        [
          'Porque o modelo passa a responder sem usar nenhum documento',
          'A citação serve justamente para amarrar a resposta ao documento.',
        ],
      ],
      'Citação conferível é um mecanismo de auditoria.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const r = ["sim", "sim", "sim"];\nconsole.log(new Set(r).size === 1);`,
      ['true'],
      'Todas as respostas são iguais: só há um valor único.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Em uma triagem de currículos feita com IA, qual prática ajuda a detectar viés?',
      'Testar o mesmo perfil mudando só um atributo, como o nome, e comparar os resultados',
      [
        [
          'Confiar na resposta, pois o modelo nunca considera dados pessoais nem aprende preconceitos',
          'Modelos podem refletir vieses dos dados de treino.',
        ],
        [
          'Usar apenas currículos de uma mesma pessoa em todos os testes',
          'Sem variação, o teste não revela diferenças.',
        ],
      ],
      'Testes contrafactuais isolam o efeito de um atributo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva votoMaioria(respostas): devolva a resposta mais frequente da lista. Em empate, a que apareceu primeiro. Lista vazia devolve "".',
    'function votoMaioria(respostas) {\n  // seu código aqui\n}',
    'function votoMaioria(respostas) {\n  const cont = new Map();\n  for (const r of respostas) cont.set(r, (cont.get(r) || 0) + 1);\n  let melhor = "";\n  let max = 0;\n  for (const [r, n] of cont) {\n    if (n > max) {\n      max = n;\n      melhor = r;\n    }\n  }\n  return melhor;\n}',
    'votoMaioria',
    [
      { argumentos: [['a', 'b', 'b']], esperado: 'b' },
      { argumentos: [['x']], esperado: 'x' },
      { argumentos: [['a', 'b']], esperado: 'a' },
      { argumentos: [[]], esperado: '' },
    ],
    [
      'Conte as repetições com um Map.',
      'Um Map mantém a ordem de inserção, o que resolve o empate.',
    ],
    'A auto-consistência escolhe a resposta mais frequente entre várias tentativas.',
  ),
  rec: [
    associar(
      'Associe a técnica ao objetivo.',
      [
        ['Grounding', 'Amarrar a resposta a uma fonte fornecida'],
        ['Auto-verificação', 'Pedir ao modelo que aponte afirmações sem base'],
        ['Auto-consistência', 'Comparar várias respostas à mesma pergunta'],
        ['Teste contrafactual', 'Variar um atributo para detectar viés'],
      ],
      'Técnicas contra alucinação e viés.',
    ),
    completar(
      'Complete: o texto gerado é provável, mas não necessariamente ___.',
      'O modelo gera texto provável, e não necessariamente ___.',
      [
        {
          aceitas: ['verdadeiro', 'verdadeira', 'verdade'],
          feedback: 'Plausível não é o mesmo que verdadeiro.',
        },
      ],
      'Por isso verifique.',
    ),
  ],
  explique: {
    enunciado: 'Cite três técnicas para reduzir alucinações e uma para detectar viés.',
    modelo:
      'Para alucinações: fornecer a fonte e restringir a resposta a ela, permitir o "não sei" e pedir citações que eu confira; também posso usar auto-verificação. Para viés: testes contrafactuais, mudando só um atributo, como o nome, e comparando os resultados, sempre com revisão humana.',
    rubrica: [
      'Citou ao menos duas técnicas contra alucinação',
      'Citou citação, permissão de incerteza ou verificação',
      'Descreveu um teste de viés (contrafactual)',
    ],
  },
  resumo: [
    'Plausível não é verdadeiro: verifique.',
    'Fonte, "não sei" e citações reduzem alucinações.',
    'Auto-verificação e consistência ajudam, mas não eliminam.',
    'Para viés, teste variações e mantenha revisão humana.',
  ],
  cards: [
    ['Como reduzir alucinações?', 'Fonte, permissão de incerteza, citações e verificação.'],
    ['O que é auto-consistência?', 'Comparar várias respostas e ver se concordam.'],
    ['O que é teste contrafactual?', 'Mudar só um atributo para detectar viés.'],
    ['Quem decide em casos importantes?', 'Uma pessoa, com revisão humana.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: vieses vêm dos dados de treino.',
      'Engenharia de Software: verificação e validação de resultados.',
      'UX/UI Design: comunicar a incerteza ao usuário.',
    ],
    profissional: 'Quem sabe reduzir e sinalizar erros torna o uso de IA confiável e responsável.',
  },
  extra: {
    contexto:
      'IAs podem **inventar fatos** e refletir **vieses**. Saber reduzir esses problemas é essencial para qualquer uso profissional.',
    fundamentos:
      '**Alucinação:** resposta fluente e confiante, mas **falsa** (citações, números, leis inexistentes). Surge porque o modelo gera o que é **plausível**, não necessariamente verdadeiro.\n\n**Reduzir alucinações**\n1. **Forneça a fonte** (RAG ou texto) e exija resposta **baseada nela**.\n2. Peça **citações/trechos** e **confira**.\n3. Permita "**não sei**": "se não tiver certeza, diga".\n4. Use **busca/ferramentas** para fatos atuais.\n5. **Divida** perguntas complexas.\n6. Peça **verificação** da própria resposta (ajuda, mas não basta).\n7. **Revisão humana** em conteúdo crítico.\n\n**Viés:** o modelo reproduz estereótipos dos dados de treino (gênero, raça, região).\n- Mitigar: instruções de neutralidade, **testar variações** (trocar o gênero/nome e comparar), exemplos diversos, revisão humana.\n\n**Sinais de alerta:** fontes muito convenientes, números redondos, detalhes sem origem, tom excessivamente confiante.\n\n**Nunca use sem verificar** em saúde, direito, finanças e segurança.',
    casos:
      '**Caso 1 — jurisprudência.**\nCitou processos inexistentes. Confirme no site do tribunal.\n\n**Caso 2 — teste de viés.**\nMesmo currículo com nomes diferentes gerou avaliações diferentes: sinal de viés.\n\n**Caso 3 — base fornecida.**\nInstrua a IA a responder só com o texto fornecido e a dizer que não consta quando a informação não estiver lá.',
  },
});
