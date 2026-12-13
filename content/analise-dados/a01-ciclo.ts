import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ad01 = montar({
  id: 'analise-dados.m01.a01',
  titulo: 'O ciclo da análise e os tipos de dados',
  objetivo:
    'Descrever as etapas de uma análise, começar sempre por uma pergunta e reconhecer se uma coluna é numérica ou categórica.',
  pre: ['python.m01.a01', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'Qual deve ser o primeiro passo de uma análise de dados?',
    'Formular a pergunta que se quer responder',
    [
      ['Escolher o tipo de gráfico', 'O gráfico depende da pergunta, não o contrário.'],
      ['Baixar o máximo de dados possível', 'Sem pergunta, mais dados só trazem mais ruído.'],
    ],
    'Pense no objetivo da análise.',
  ),
  simples: {
    titulo: 'Dados só ajudam quando respondem algo',
    texto:
      'Analisar dados é seguir um **ciclo**:\n1. **Pergunta:** o que preciso decidir ou entender?\n2. **Coleta:** de onde vêm os dados e o que eles representam.\n3. **Limpeza:** corrigir faltas, repetições e erros.\n4. **Exploração:** resumir e olhar a forma dos dados.\n5. **Comunicação:** contar o resultado de forma clara.\n\nAs colunas de uma tabela têm **tipos**: **numéricas** (idade, valor, tempo) permitem contas; **categóricas** (cidade, status, setor) separam em grupos.',
    essencial:
      'Pergunta, coleta, limpeza, exploração e comunicação. E saber o tipo de cada coluna antes de qualquer conta.',
    guiado:
      'Para qualquer tabela:\n1. Escreva a pergunta em uma frase.\n2. Liste as colunas e o tipo de cada uma.\n3. Veja se a pergunta pode ser respondida com elas.\n4. Se faltar coluna, anote o que precisa ser coletado.',
    tecnico:
      'Os tipos orientam as operações: média faz sentido para variáveis numéricas contínuas ou discretas; contagem e moda para categóricas; nominais não têm ordem, ordinais têm (pequeno, médio, grande). Datas e horários pedem tratamento próprio. Uma boa pergunta é específica, mensurável e ligada a uma decisão.',
  },
  analogia: {
    titulo: 'Investigar um caso',
    texto:
      'Um detetive não sai coletando provas ao acaso: começa por uma pergunta (o que aconteceu?), reúne pistas, descarta o que é ruído, examina e só então conta a história. A análise de dados segue o mesmo caminho.',
    limites:
      'Ao contrário de um caso, nos dados raramente há uma única resposta certa; há respostas mais ou menos bem sustentadas.',
  },
  demo: {
    titulo: 'Classificando colunas',
    instrucoes: 'Execute e troque os valores para ver o tipo mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tabela = {\n  tempoMin: [12, 30, 8, 45],\n  setor: ["TI", "RH", "TI", "Financeiro"],\n};\nfor (const [nome, valores] of Object.entries(tabela)) {\n  const numerica = valores.every((v) => typeof v === "number");\n  console.log(nome + ": " + (numerica ? "numérica" : "categórica"));\n}',
    },
  },
  tecnica: {
    titulo: 'Dicionário de dados',
    texto:
      'Antes de analisar, escreva um **dicionário de dados**: nome da coluna, tipo, unidade e significado. "valor" é em reais ou dólares? "data" é abertura ou fechamento? Perguntar isso cedo evita conclusões erradas.',
  },
  diagrama: {
    titulo: 'Ciclo da análise',
    nos: [
      { forma: 'inicio', texto: 'Formular a pergunta' },
      { forma: 'passo', texto: 'Coletar e limpar os dados' },
      { forma: 'passo', texto: 'Explorar e resumir' },
      { forma: 'decisao', texto: 'A pergunta foi respondida?' },
      { forma: 'fim', texto: 'Sim: comunicar; não: voltar e refinar' },
    ],
    descricao: 'O ciclo é iterativo: o que se descobre costuma gerar novas perguntas.',
  },
  exemplo: {
    titulo: 'Tipo de uma coluna',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const tempos = [12, 30, 8];\nconst setores = ["TI", "RH", "TI"];\nconsole.log(tempos.every((v) => typeof v === "number"));\nconsole.log(setores.every((v) => typeof v === "number"));',
    },
    comentarios: [
      { linha: 3, texto: 'Todos os tempos são números: imprime true.' },
      { linha: 4, texto: 'Os setores são texto: imprime false.' },
    ],
  },
  extra: {
    contexto:
      'Empresas acumulam tabelas de chamados, vendas e acessos, mas poucas perguntas claras. A habilidade mais valiosa do analista é transformar uma dúvida do negócio em uma pergunta que os dados possam responder.',
    fundamentos:
      '**Pergunta:** o objetivo da análise.\n\n**Variável numérica:** valores medidos ou contados.\n\n**Variável categórica:** rótulos de grupos.\n\n**Dicionário de dados:** descrição das colunas.\n\n**Registro:** uma linha da tabela.',
    casos:
      '**Caso 1: dados sem pergunta.** Um painel enorme que ninguém usa para decidir.\n\n**Caso 2: coluna mal entendida.** Somar valores de moedas diferentes.\n\n**Caso 3: código como número.** Calcular média de CEP ou telefone, que são rótulos.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log([3, 5, 8].every((v) => typeof v === "number"));',
      ['true'],
      'Todos os elementos são números.',
      [{ resposta: 'false', feedback: 'Os três valores são números.' }],
      [],
      'javascript',
    ),
    mc(
      'A coluna "setor" (TI, RH, Financeiro) é de que tipo?',
      'Categórica',
      [
        ['Numérica', 'Não há medida nem contagem; são rótulos.'],
        ['Contínua', 'Contínuas são numéricas.'],
      ],
      'São grupos com nome.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(["TI", 5].every((v) => typeof v === "number"));',
      ['false'],
      '"TI" não é número.',
      [{ resposta: 'true', feedback: 'Há um texto na lista.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não faz sentido calcular a média de números de telefone?',
      'Porque são rótulos, não quantidades',
      [
        ['Porque são números muito grandes', 'O tamanho não é o problema.'],
        ['Porque têm parênteses', 'O formato não muda o tipo.'],
      ],
      'Telefone identifica, não mede.',
    ),
  ],
  desafio: programaJs(
    'Escreva tipoDaColuna(valores): ignora valores null, undefined e "" (texto vazio). Se não sobrar nenhum, devolve "vazia". Se todos os que sobraram forem números (typeof "number"), devolve "numerica". Caso contrário, devolve "categorica".',
    'function tipoDaColuna(valores) {\n  // seu código aqui\n}',
    'function tipoDaColuna(valores) {\n  const uteis = valores.filter((v) => v !== null && v !== undefined && v !== "");\n  if (uteis.length === 0) return "vazia";\n  return uteis.every((v) => typeof v === "number") ? "numerica" : "categorica";\n}',
    'tipoDaColuna',
    [
      { argumentos: [[12, 30, 8]], esperado: 'numerica' },
      { argumentos: [['TI', 'RH', 'TI']], esperado: 'categorica' },
      { argumentos: [[1, null, 3, '']], esperado: 'numerica' },
      { argumentos: [[null, '', undefined]], esperado: 'vazia' },
      { argumentos: [[1, 'dois', 3]], esperado: 'categorica' },
      { argumentos: [[]], esperado: 'vazia' },
    ],
    [
      'Primeiro filtre os valores que não são null, undefined nem "".',
      'Se a lista filtrada estiver vazia, devolva "vazia".',
      'Use every com typeof v === "number" para decidir.',
    ],
    'Saber o tipo da coluna define quais contas e gráficos fazem sentido.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Variável numérica', 'Valores medidos ou contados'],
        ['Variável categórica', 'Rótulos que separam em grupos'],
        ['Dicionário de dados', 'Descrição de cada coluna'],
        ['Registro', 'Uma linha da tabela'],
      ],
      'Vocabulário básico.',
    ),
    completar(
      'Complete: toda análise começa com uma ___.',
      '// toda análise começa com uma ___',
      [{ aceitas: ['pergunta'], feedback: 'A pergunta orienta todo o resto.' }],
      'Pergunta.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a análise deve começar por uma pergunta e não pelos dados.',
    modelo:
      'A pergunta define quais dados coletar, o que limpar, que resumos calcular e como apresentar. Sem ela, é fácil se perder em tabelas e gráficos que não ajudam a decidir nada. Com uma pergunta clara, também sabemos quando a análise terminou.',
    rubrica: [
      'Disse que a pergunta orienta as demais etapas',
      'Citou o risco de se perder em dados sem objetivo',
      'Mencionou saber quando a análise está concluída',
    ],
  },
  resumo: [
    'O ciclo: pergunta, coleta, limpeza, exploração e comunicação.',
    'Colunas são numéricas ou categóricas.',
    'O dicionário de dados evita mal-entendidos.',
    'Códigos e telefones são rótulos, não quantidades.',
  ],
  cards: [
    ['Primeiro passo da análise?', 'Formular a pergunta.'],
    ['Variável categórica?', 'Rótulos que separam em grupos.'],
    ['Para que serve o dicionário de dados?', 'Descrever nome, tipo e significado das colunas.'],
    ['Telefone é numérico?', 'Não: é um rótulo.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: medidas e tipos de variável.',
      'Python: estruturas para guardar tabelas.',
      'Bancos de Dados: colunas e tipos.',
    ],
    profissional:
      'Analistas, engenheiros de dados e cientistas de dados trabalham com perguntas de negócio traduzidas em tabelas.',
  },
});
