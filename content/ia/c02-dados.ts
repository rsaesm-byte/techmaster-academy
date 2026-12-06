import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia12 = montar({
  id: 'ia.m03.a02',
  titulo: 'Análise de dados com assistentes',
  objetivo: 'Usar IA para explorar planilhas e dados, sempre verificando cálculos e premissas.',
  pre: ['ia.m03.a01'],
  min: 25,
  diag: mc(
    'Qual é o maior risco ao pedir uma conta grande direto no chat, sem executar código?',
    'O modelo pode errar a aritmética e o erro passar despercebido',
    [
      [
        'O modelo recusar qualquer pergunta que envolva números',
        'Modelos respondem, às vezes com erros.',
      ],
      [
        'O resultado sair sempre idêntico em todas as execuções',
        'Isso não é um risco típico aqui; o problema é o erro.',
      ],
    ],
    'Cálculo exato deve ser feito por código ou planilha.',
    0,
  ),
  simples: {
    titulo: 'A IA explora, o código calcula',
    texto:
      'Assistentes ajudam a **entender e explorar dados**: descrever colunas, sugerir análises, montar fórmulas e gráficos, e explicar resultados.\n\n**Boas práticas:**\n- Peça a **descrição dos dados** primeiro (colunas, tipos, valores ausentes).\n- Prefira que ela **escreva e execute código** (Python, SQL, fórmulas) em vez de "calcular de cabeça".\n- Peça as **premissas** e os **passos** da análise.\n- **Confira** totais e amostras com a planilha original.\n- Diferencie **correlação** de **causa**.\n\n**Pedidos úteis:** "Quais problemas de qualidade você vê nestes dados?", "Escreva uma fórmula para somar por categoria", "Explique este gráfico para a diretoria".\n\n**Cuidados:** dados sensíveis, amostras enviesadas e conclusões fortes demais.',
    essencial:
      'Peça descrição dos dados, use código ou fórmulas para calcular e confira os totais. Cuidado com correlação e causa.',
    guiado:
      'Fluxo seguro:\n1. Descreva os dados.\n2. Peça a análise como código ou fórmula.\n3. Confira com a planilha.\n4. Peça a explicação em linguagem simples.',
    tecnico:
      'LLMs não calculam; eles **preveem texto**, e por isso erram aritmética longa. Ferramentas de **execução de código** dão exatidão e permitem reproduzir. Em dados, verifique **valores ausentes**, **duplicatas**, **unidades** e **outliers**. Conclusões estatísticas exigem tamanho de amostra e método adequados. Documente a **análise** (código e premissas) para outra pessoa reproduzir.',
  },
  analogia: {
    titulo: 'Calculadora e analista',
    texto:
      'O analista decide quais contas fazer e como interpretar; a calculadora garante o número exato. A IA é boa analista de apoio, mas a calculadora (código) deve fazer a conta.',
    limites: 'Uma calculadora nunca erra a conta; o modelo, se calcular por texto, pode errar.',
  },
  demo: {
    titulo: 'Resumo estatístico',
    instrucoes: 'Execute: o código calcula soma, média e máximo de uma lista. Altere os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const v = [10, 20, 30, 40];\nconst soma = v.reduce((a, b) => a + b, 0);\nconsole.log("soma:", soma, "média:", soma / v.length, "máx:", Math.max(...v));',
    },
  },
  tecnica: {
    titulo: 'Checklist de qualidade de dados',
    texto:
      '- Valores ausentes.\n- Duplicatas.\n- Unidades e formatos.\n- Valores extremos.\n- Amostra representativa.',
  },
  diagrama: {
    titulo: 'Análise com apoio de IA',
    nos: [
      { forma: 'inicio', texto: 'Dados' },
      { forma: 'passo', texto: 'Descrição e qualidade' },
      { forma: 'passo', texto: 'Código ou fórmula para calcular' },
      { forma: 'fim', texto: 'Conferir e explicar' },
    ],
    descricao: 'Calcule com código; interprete com cuidado.',
  },
  exemplo: {
    titulo: 'Pedido de análise',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Estes dados são vendas por mês e região.\n Liste problemas de qualidade, depois escreva código\n Python que calcule o total por região. Mostre as premissas."',
    },
    comentarios: [
      { linha: 1, texto: 'Contexto dos dados.' },
      { linha: 2, texto: 'Qualidade antes do cálculo.' },
      { linha: 3, texto: 'Código em vez de conta de cabeça.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log([2, 4, 6].reduce((a, b) => a + b, 0));',
      ['12'],
      '2 + 4 + 6 = 12.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que pedir código para calcular um total?',
      'Porque o código dá um resultado exato e reproduzível',
      [
        [
          'Porque o modelo fica mais rápido ao responder por texto',
          'Velocidade não é o motivo principal.',
        ],
        [
          'Porque o código dispensa a conferência dos dados de entrada',
          'Os dados continuam precisando de conferência.',
        ],
      ],
      'Código é determinístico.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.max(3, 9, 5));',
      ['9'],
      'Math.max devolve o maior valor.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Duas colunas variam juntas. O que se pode concluir?',
      'Há correlação; isso por si só não prova que uma causa a outra',
      [
        [
          'Uma coluna causa a outra, o que está provado pela variação conjunta',
          'Correlação não prova causa.',
        ],
        [
          'As colunas são idênticas e uma delas pode ser apagada sempre',
          'Variar junto não significa ser idêntica.',
        ],
      ],
      'Correlação é diferente de causa.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva resumir(valores): devolva {soma, media, max} dos números da lista. Para lista vazia, devolva {soma: 0, media: 0, max: 0}.',
    'function resumir(valores) {\n  // seu código aqui\n}',
    'function resumir(valores) {\n  if (valores.length === 0) return { soma: 0, media: 0, max: 0 };\n  const soma = valores.reduce((a, b) => a + b, 0);\n  return { soma, media: soma / valores.length, max: Math.max(...valores) };\n}',
    'resumir',
    [
      { argumentos: [[10, 20, 30]], esperado: { soma: 60, media: 20, max: 30 } },
      { argumentos: [[5]], esperado: { soma: 5, media: 5, max: 5 } },
      { argumentos: [[]], esperado: { soma: 0, media: 0, max: 0 } },
    ],
    ['reduce soma a lista.', 'Trate a lista vazia antes.'],
    'Esses três números são o primeiro resumo de quase qualquer análise.',
  ),
  rec: [
    associar(
      'Associe o problema de dados ao exemplo.',
      [
        ['Valor ausente', 'Célula de idade em branco'],
        ['Duplicata', 'Mesmo cliente repetido duas vezes'],
        ['Unidade diferente', 'Preço em reais e em dólares misturados'],
        ['Outlier', 'Venda mil vezes maior que as demais'],
      ],
      'Problemas de qualidade comuns.',
    ),
    completar(
      'Complete: LLMs preveem ___; por isso erram contas longas.',
      'LLMs preveem ___, e por isso podem errar contas longas.',
      [{ aceitas: ['texto'], feedback: 'Eles geram a próxima parte do texto.' }],
      'Não são calculadoras.',
    ),
  ],
  explique: {
    enunciado: 'Explique como analisar uma planilha com IA de forma confiável.',
    modelo:
      'Descrevo os dados, peço problemas de qualidade, peço código ou fórmula para calcular em vez de conta de cabeça, confiro totais com a planilha e distingo correlação de causa antes de concluir.',
    rubrica: [
      'Citou checar qualidade dos dados',
      'Citou usar código ou fórmula',
      'Citou conferir resultados',
    ],
  },
  resumo: [
    'IA explora; código ou fórmula calcula.',
    'Confira qualidade e totais.',
    'Correlação não é causa.',
    'Documente a análise.',
  ],
  cards: [
    ['Por que usar código?', 'Resultado exato e reproduzível.'],
    ['O que conferir nos dados?', 'Ausentes, duplicatas, unidades, extremos.'],
    ['Correlação é causa?', 'Não.'],
    ['Por que LLM erra contas?', 'Prevê texto, não calcula.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: consultas para agregar dados.',
      'Python: análise com código.',
      'Modelagem e Projeto de Bancos de Dados: qualidade e integridade dos dados.',
    ],
    profissional: 'Analisar dados com rigor é a base de áreas como engenharia de dados e IA.',
  },
  extra: {
    contexto:
      'A IA ajuda a **entender, limpar e explicar dados**, mesmo para quem não domina planilhas avançadas. Mas números exigem conferência: ela pode errar contas e interpretar mal.',
    fundamentos:
      '**Tarefas úteis**\n- **Explorar:** "que colunas existem? há valores ausentes ou duplicados?"\n- **Limpar:** padronizar datas, nomes, remover duplicatas.\n- **Calcular:** totais, médias, variações, tabelas dinâmicas.\n- **Visualizar:** sugerir e gerar gráficos adequados.\n- **Interpretar:** apontar tendências e **perguntas** que os dados levantam.\n- **Fórmulas:** gerar e explicar fórmulas de Excel/Sheets e consultas SQL.\n\n**Como pedir**\n1. Descreva as **colunas** e o **objetivo**.\n2. Peça o **método** passo a passo.\n3. Prefira ferramentas com **execução de código** (cálculo real) a "cálculo de cabeça" do modelo.\n\n**Verificar sempre**\n- Refaça um cálculo manualmente.\n- Cheque totais e contagem de linhas.\n- Desconfie de conclusões **causais** (correlação ≠ causa).\n\n**Privacidade:** remova nomes, CPFs e dados sensíveis antes de enviar.\n\n**Comunicar:** peça uma frase de **conclusão** e um gráfico simples para o público.',
    casos:
      '**Caso 1 — vendas.**\n"Quais meses tiveram queda acima de 10%? Mostre o cálculo." Confira dois meses.\n\n**Caso 2 — fórmula.**\nPeça uma fórmula de PROCV/XLOOKUP e que ela explique cada parte.\n\n**Caso 3 — correlação.**\nSorvete e afogamentos sobem juntos no verão; a causa é o calor, não o sorvete.',
  },
});
