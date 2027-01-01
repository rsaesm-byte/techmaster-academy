import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct6 = montar({
  id: 'ctfl.m01.a06',
  titulo: 'Caixa-branca, técnicas baseadas em experiência e colaboração',
  objetivo:
    'Calcular cobertura de instrução e de decisão, aplicar técnicas baseadas em experiência e explicar histórias de usuário, critérios de aceite e ATDD.',
  pre: ['ctfl.m01.a05'],
  min: 50,
  simples: {
    titulo: 'Testar pela estrutura e pela experiência',
    texto:
      'Técnicas de **caixa-branca** usam a **estrutura** do código. **Cobertura de instrução** = instruções executadas ÷ total. **Cobertura de decisão** = resultados de decisão executados ÷ total de resultados (cada decisão tem 2). **100% de decisão implica 100% de instrução**, mas o contrário **não** vale.\n\nTécnicas **baseadas em experiência** usam o conhecimento de quem testa: **suposição de erro** (lista de erros prováveis), **teste exploratório** (aprender, projetar e executar ao mesmo tempo, com **carta de teste** e tempo limitado) e **baseado em checklist**.\n\n**Colaboração:** **história de usuário** (Cartão, Conversa, Confirmação) com critérios **INVEST**; **critérios de aceite** (por regra ou por cenário Dado, Quando, Então); **ATDD**: os testes de aceite são definidos antes do código.',
    essencial:
      'Instrução e decisão medem a estrutura; decisão 100% implica instrução 100%. Experiência: suposição de erro, exploratório e checklist. ATDD usa critérios de aceite.',
    guiado:
      'Em questões de cobertura: 1) conte instruções ou ramos 2) conte o que os testes executam 3) divida e converta em percentual. Em experiência, identifique a técnica pela palavra-chave.',
    tecnico:
      'O valor da caixa-branca é achar **defeitos em partes não cobertas** por testes de especificação e apoiar métricas objetivas. A caixa-preta e a branca se **complementam**. No **exploratório**, registra-se o que foi feito para permitir revisão. **Checklists** reduzem esquecimentos, mas precisam ser atualizados. Em histórias **INVEST**: independente, negociável, valiosa, estimável, pequena e testável.',
  },
  analogia: {
    titulo: 'Percorrer todas as ruas da cidade',
    texto:
      'Cobertura de instrução é passar por **todas as ruas**; cobertura de decisão é passar por **todos os caminhos de cada cruzamento** (à esquerda e à direita). Passar por todos os cruzamentos nos dois sentidos garante ter passado por todas as ruas, mas o inverso não.',
    limites:
      'Cobertura alta não garante ausência de defeitos: ela mede o que o teste tocou, não se os resultados foram verificados.',
  },
  demo: {
    titulo: 'Calculando cobertura',
    instrucoes: 'Execute e altere o número de ramos executados.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const totalRamos = 8;\nconst executados = 6;\nconsole.log("Cobertura de decisao: " + Math.round((executados / totalRamos) * 100) + "%");',
    },
  },
  tecnica: {
    titulo: 'Calculando a cobertura',
    texto:
      '1. Identifique as **decisões** (se, enquanto) e conte 2 resultados para cada.\n2. Liste quais resultados os testes executaram.\n3. Divida os executados pelo total.\n4. Confira se o problema pede **instrução** ou **decisão**.',
  },
  diagrama: {
    titulo: 'Escolhendo a técnica',
    nos: [
      { forma: 'inicio', texto: 'Há especificação ou código disponível?' },
      { forma: 'decisao', texto: 'Quer testar a estrutura?' },
      { forma: 'passo', texto: 'Sim: caixa-branca (instrução ou decisão)' },
      { forma: 'fim', texto: 'Não: caixa-preta ou baseada em experiência' },
    ],
    descricao: 'As técnicas se complementam.',
  },
  exemplo: {
    titulo: 'Carta de teste exploratório (fictícia)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Carta: explorar o cadastro de clientes com dados inesperados\nTempo: 60 minutos\nFoco: campos de texto e datas\nNotas: o campo telefone aceita letras (BUG-31)\nPróximos passos: explorar o upload de foto',
    },
    comentarios: [
      { linha: 1, texto: 'Objetivo da sessão.' },
      { linha: 2, texto: 'Tempo definido.' },
      { linha: 4, texto: 'Registro de achados.' },
      { linha: 5, texto: 'Sugestões para a próxima sessão.' },
    ],
  },
  explique: {
    enunciado: 'Explique a relação entre cobertura de decisão e cobertura de instrução.',
    modelo:
      'Cobertura de decisão de 100% implica cobertura de instrução de 100%, porque executar todos os resultados de todas as decisões percorre todas as instruções. O contrário não vale: pode-se executar todas as instruções sem exercitar todos os resultados de decisão.',
    rubrica: [
      'Afirmou que decisão 100% implica instrução 100%',
      'Disse que o contrário não vale',
      'Justificou com os resultados das decisões',
    ],
  },
  resumo: [
    'Instrução e decisão: estrutura do código.',
    'Decisão 100% implica instrução 100%.',
    'Experiência: suposição de erro, exploratório, checklist.',
    'Colaboração: história, critérios de aceite e ATDD.',
  ],
  cards: [
    ['Cobertura de instrução?', 'Instruções executadas ÷ total.'],
    ['Exploratório?', 'Aprender, projetar e executar em paralelo.'],
    ['Três C?', 'Cartão, Conversa, Confirmação.'],
    ['INVEST?', 'Independente, negociável, valiosa, estimável, pequena, testável.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação: estruturas condicionais.',
      'Testes de Software: automação.',
      'Metodologias ágeis: histórias e critérios.',
    ],
    profissional:
      'Cobertura e testes exploratórios aparecem em descrições de vaga para analistas de testes e de qualidade.',
  },
  diag: mc(
    'O que mede a cobertura de decisão (ramos)?',
    'A proporção de resultados de decisão (verdadeiro e falso) executados',
    [
      ['A proporção de linhas do arquivo que existem', 'Isso não é cobertura de decisão.'],
      ['A proporção de requisitos testados', 'Isso é cobertura de requisitos.'],
    ],
    'Cada decisão tem saídas verdadeira e falsa.',
    2,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'console.log(Math.round((3 / 4) * 100));',
      ['75'],
      '3 de 4 é 75%.',
      [{ resposta: '0.75', feedback: 'A conta multiplica por 100 antes de arredondar.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é suposição de erro (error guessing)?',
      'Usar experiência para listar erros prováveis e projetar testes para eles',
      [
        ['Escolher valores aleatórios sem critério', 'Não é aleatório: usa conhecimento.'],
        [
          'Gerar testes automaticamente a partir do código',
          'Isso se parece mais com geração automática.',
        ],
      ],
      'Base: erros cometidos no passado.',
      2,
    ),
  ],
  indep: [
    mc(
      'Se um teste atinge 100% de cobertura de decisão, o que se pode afirmar sobre a cobertura de instrução?',
      'Também é 100%',
      [
        [
          'Pode ser menor, pois são métricas independentes',
          '100% de decisão implica 100% de instrução.',
        ],
        ['É sempre 50%', 'Não há tal regra.'],
      ],
      'Decisão é mais forte.',
      0,
    ),
    mc(
      'O que caracteriza o teste exploratório?',
      'Aprender, projetar e executar testes ao mesmo tempo, com tempo limitado e registro',
      [
        ['Executar apenas scripts escritos com antecedência', 'Isso é teste roteirizado.'],
        ['Testar sem nenhum registro ou objetivo', 'O exploratório tem carta e notas.'],
      ],
      'Aprendizado durante a execução.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva cobertura(executados, total). Devolva o percentual de cobertura arredondado para inteiro. Se total for 0, devolva 0.',
    'function cobertura(executados, total) {\n  // seu código aqui\n}',
    'function cobertura(executados, total) {\n  if (total === 0) return 0;\n  return Math.round((executados / total) * 100);\n}',
    'cobertura',
    [
      { argumentos: [6, 8], esperado: 75 },
      { argumentos: [0, 0], esperado: 0 },
      { argumentos: [5, 5], esperado: 100 },
      { argumentos: [1, 3], esperado: 33 },
    ],
    ['Trate total igual a zero.', 'Use Math.round sobre o percentual.'],
    'Vale para instrução e para decisão.',
  ),
  rec: [
    associar(
      'Associe a técnica à descrição.',
      [
        ['Cobertura de instrução', 'Instruções executadas ÷ total'],
        ['Cobertura de decisão', 'Resultados de decisão executados ÷ total'],
        ['Teste exploratório', 'Aprender, projetar e executar em conjunto'],
        ['Checklist', 'Lista de itens a verificar baseada em experiência'],
      ],
      'Cada técnica tem sua base.',
    ),
    ordenar(
      'Ordene o fluxo do ATDD.',
      [
        'Discutir a história',
        'Definir critérios de aceite',
        'Escrever os testes de aceite',
        'Implementar e executar',
      ],
      'Teste antes do código.',
    ),
  ],
});
