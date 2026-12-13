import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ad02 = montar({
  id: 'analise-dados.m01.a02',
  titulo: 'Limpeza de dados: faltas, repetições e espaços',
  objetivo:
    'Identificar e tratar valores ausentes, registros duplicados e textos sujos antes de analisar.',
  pre: ['analise-dados.m01.a01'],
  min: 30,
  diag: mc(
    'Por que limpar os dados antes de calcular qualquer resumo?',
    'Porque erros e repetições distorcem os resultados',
    [
      ['Porque deixa a tabela mais bonita', 'O objetivo é a correção, não a aparência.'],
      ['Porque o computador exige', 'A conta roda, mas dá resultados enganosos.'],
    ],
    'Pense em um registro contado duas vezes.',
  ),
  simples: {
    titulo: 'Lixo entra, lixo sai',
    texto:
      'Dados reais vêm com problemas:\n- **Ausentes:** campos vazios (null, "", NaN).\n- **Duplicados:** o mesmo registro repetido.\n- **Sujos:** espaços extras, maiúsculas e minúsculas misturadas ("TI", "ti ", " Ti").\n- **Inconsistentes:** datas em formatos diferentes, unidades misturadas.\n\nA **limpeza** corrige ou remove esses problemas **e registra o que foi feito**, para que outra pessoa possa repetir e confiar.',
    essencial:
      'Trate ausentes, duplicados e textos sujos antes de analisar, e documente cada decisão.',
    guiado:
      'Para cada coluna:\n1. Conte quantos valores estão ausentes.\n2. Procure registros repetidos pelo identificador.\n3. Padronize textos (trim e caixa).\n4. Decida: remover, preencher ou manter, e anote o motivo.',
    tecnico:
      'Estratégias para ausentes: remoção do registro, preenchimento com estatística (média, mediana, moda), preenchimento por regra do negócio ou marcação explícita como "desconhecido". Cada escolha tem viés: remover muitos registros pode distorcer a amostra; preencher pela média reduz a variabilidade. Deduplicação deve usar uma chave bem definida. Preserve sempre os dados brutos e aplique a limpeza por um script reproduzível.',
  },
  analogia: {
    titulo: 'Lavar os ingredientes',
    texto:
      'Antes de cozinhar, lava-se, descasca-se e descarta-se o que estragou. Por melhor que seja a receita, ingredientes sujos estragam o prato. A limpeza é o preparo dos dados.',
    limites:
      'Diferente da comida, é preciso guardar os dados originais intactos para poder refazer o preparo.',
  },
  demo: {
    titulo: 'Padronizando textos e contando faltas',
    instrucoes: 'Execute e observe como o texto é normalizado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const setores = ["TI", " ti ", "RH", null, "Ti"];\nconst limpos = setores.filter((s) => s !== null).map((s) => s.trim().toUpperCase());\nconsole.log("ausentes:", setores.length - limpos.length);\nconsole.log(limpos);',
    },
  },
  tecnica: {
    titulo: 'Não apague o original',
    texto:
      'Faça a limpeza em uma **cópia** e escreva as regras em um script. Assim você pode corrigir uma regra e refazer tudo. Registre quantos registros foram removidos em cada passo.',
  },
  diagrama: {
    titulo: 'Fluxo de limpeza',
    nos: [
      { forma: 'inicio', texto: 'Dados brutos (guardados)' },
      { forma: 'passo', texto: 'Remover duplicados pela chave' },
      { forma: 'passo', texto: 'Tratar ausentes' },
      { forma: 'passo', texto: 'Padronizar textos e unidades' },
      { forma: 'fim', texto: 'Dados limpos e registro das mudanças' },
    ],
    descricao: 'Cada passo é registrado para que a limpeza seja reproduzível.',
  },
  exemplo: {
    titulo: 'Removendo duplicados por id',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const regs = [{ id: 1 }, { id: 2 }, { id: 1 }];\nconst vistos = new Set();\nconst unicos = regs.filter((r) => {\n  if (vistos.has(r.id)) return false;\n  vistos.add(r.id);\n  return true;\n});\nconsole.log(unicos.length);',
    },
    comentarios: [
      { linha: 2, texto: 'O Set guarda os ids já vistos.' },
      { linha: 4, texto: 'Se o id já apareceu, o registro é descartado.' },
      { linha: 8, texto: 'Imprime 2.' },
    ],
  },
  extra: {
    contexto:
      'Em projetos reais, uma parte grande do tempo de um analista é gasta limpando dados. Ferramentas ajudam, mas as decisões (o que fazer com cada falta) exigem conhecer o negócio.',
    fundamentos:
      '**Valor ausente:** campo sem informação.\n\n**Duplicado:** registro repetido.\n\n**Normalização de texto:** padronizar espaços e caixa.\n\n**Imputação:** preencher ausentes com uma estimativa.\n\n**Reprodutibilidade:** a limpeza pode ser refeita pelo script.',
    casos:
      '**Caso 1: cliente contado duas vezes.** A receita parece maior do que é.\n\n**Caso 2: "SP", "sp" e "São Paulo".** Três grupos que deveriam ser um.\n\n**Caso 3: zero no lugar de ausente.** A média cai por registros que nunca mediram nada.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(" Ti ".trim().toUpperCase());',
      ['TI'],
      'trim tira os espaços e toUpperCase coloca em maiúsculas.',
      [{ resposta: ' TI ', feedback: 'O trim remove os espaços das pontas.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é um risco de substituir todos os ausentes pela média?',
      'Reduzir a variabilidade real dos dados',
      [
        ['Aumentar o número de colunas', 'A quantidade de colunas não muda.'],
        ['Apagar o identificador', 'O identificador não é afetado.'],
      ],
      'Pense na dispersão dos valores.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(new Set([1, 2, 1, 3, 2]).size);',
      ['3'],
      'O Set guarda só os valores distintos: 1, 2 e 3.',
      [{ resposta: '5', feedback: 'O Set descarta repetidos.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que guardar os dados brutos intactos?',
      'Para poder refazer a limpeza se uma regra mudar',
      [
        ['Para ocupar mais espaço', 'Não é esse o motivo.'],
        ['Porque o original é sempre melhor', 'Ele tem problemas; o ponto é a reprodutibilidade.'],
      ],
      'Pense em desfazer.',
    ),
  ],
  desafio: programaJs(
    'Escreva limpar(registros): recebe uma lista de { id, nome, valor }. Devolve uma nova lista: (1) descarta os registros cujo valor seja null ou undefined; (2) descarta os repetidos por id, mantendo o primeiro que sobrou; (3) em cada registro mantido, remove os espaços das pontas do nome (trim). A ordem original é preservada.',
    'function limpar(registros) {\n  // seu código aqui\n}',
    'function limpar(registros) {\n  const vistos = new Set();\n  const saida = [];\n  for (const r of registros) {\n    if (r.valor === null || r.valor === undefined) continue;\n    if (vistos.has(r.id)) continue;\n    vistos.add(r.id);\n    saida.push({ id: r.id, nome: r.nome.trim(), valor: r.valor });\n  }\n  return saida;\n}',
    'limpar',
    [
      {
        argumentos: [
          [
            { id: 1, nome: ' Ana ', valor: 10 },
            { id: 2, nome: 'Bruno', valor: null },
            { id: 1, nome: 'Ana', valor: 12 },
            { id: 3, nome: ' Carla', valor: 7 },
          ],
        ],
        esperado: [
          { id: 1, nome: 'Ana', valor: 10 },
          { id: 3, nome: 'Carla', valor: 7 },
        ],
      },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            { id: 5, nome: 'Davi', valor: null },
            { id: 5, nome: ' Davi ', valor: 4 },
          ],
        ],
        esperado: [{ id: 5, nome: 'Davi', valor: 4 }],
      },
      {
        argumentos: [[{ id: 9, nome: 'Eva', valor: 0 }]],
        esperado: [{ id: 9, nome: 'Eva', valor: 0 }],
      },
    ],
    [
      'Percorra os registros em ordem e use um Set de ids já vistos.',
      'Pule o registro se o valor for null ou undefined, antes de registrar o id.',
      'Zero é um valor válido: não o descarte.',
    ],
    'Descartar o ausente antes de olhar o id faz o próximo registro com o mesmo id ser aproveitado.',
  ),
  rec: [
    associar(
      'Associe o problema ao tratamento.',
      [
        ['Registro repetido', 'Remover pela chave'],
        ['Texto com espaços extras', 'Aplicar trim'],
        ['Campo vazio', 'Remover, preencher ou marcar'],
        ['"sp" e "SP"', 'Padronizar a caixa'],
      ],
      'Cada problema tem um tratamento.',
    ),
    completar(
      'Complete: depois de limpar, é preciso ___ o que foi feito para a limpeza ser reproduzível.',
      '// depois de limpar, é preciso ___ o que foi feito',
      [{ aceitas: ['registrar', 'documentar', 'anotar'], feedback: 'Registrar cada decisão.' }],
      'Registrar.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que preencher ausentes é uma decisão com consequências e não só um detalhe técnico.',
    modelo:
      'Cada forma de tratar um ausente muda os resultados: remover pode distorcer a amostra, preencher pela média esconde a variação real e usar zero cria valores falsos. Por isso a escolha depende do significado do campo no negócio e deve ser registrada.',
    rubrica: [
      'Citou ao menos uma consequência de remover ou preencher',
      'Relacionou a escolha ao significado do dado',
      'Mencionou registrar a decisão',
    ],
  },
  resumo: [
    'Trate ausentes, duplicados e textos sujos.',
    'Cada escolha altera o resultado.',
    'Guarde os dados brutos e registre a limpeza.',
    'Zero não é o mesmo que ausente.',
  ],
  cards: [
    ['O que é imputação?', 'Preencher ausentes com uma estimativa.'],
    ['Como achar duplicados?', 'Por uma chave bem definida, como o id.'],
    ['Zero é ausente?', 'Não: zero é um valor medido.'],
    ['Por que guardar o original?', 'Para refazer a limpeza.'],
  ],
  conexoes: {
    disciplinas: [
      'Bancos de Dados: chaves, valores nulos e restrições.',
      'Python: listas, conjuntos e strings.',
      'Governança: qualidade de dados.',
    ],
    profissional:
      'Engenheiros e analistas de dados constroem rotinas de limpeza automáticas e auditáveis.',
  },
});
