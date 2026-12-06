import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe07 = montar({
  id: 'prompt.m02.a02',
  titulo: 'Decomposição e encadeamento de prompts',
  objetivo: 'Dividir tarefas grandes em etapas, ligando a saída de um prompt à entrada do próximo.',
  pre: ['prompt.m02.a01'],
  min: 25,
  diag: mc(
    'O que é encadear prompts (prompt chaining)?',
    'Dividir uma tarefa em etapas, usando a saída de uma como entrada da próxima',
    [
      [
        'Enviar o mesmo prompt várias vezes seguidas até o modelo finalmente acertar',
        'Isso é tentar de novo. Encadear é dividir em etapas diferentes.',
      ],
      [
        'Juntar todos os pedidos em um único prompt muito longo',
        'Encadear é o contrário: separar em etapas menores.',
      ],
    ],
    'Cada etapa faz uma coisa bem feita, e o resultado alimenta a seguinte.',
  ),
  simples: {
    titulo: 'Uma linha de montagem',
    texto:
      'Tarefas grandes ("leia 20 e-mails, ache os problemas, priorize e escreva um relatório") rendem mais quando divididas em **etapas**. Cada etapa tem um prompt próprio e a **saída de uma vira a entrada da próxima**.\n\n**Exemplo de cadeia:**\n1. Extrair os problemas de cada e-mail.\n2. Agrupar por tipo.\n3. Priorizar por urgência.\n4. Redigir o relatório.\n\n**Vantagens:**\n- Cada etapa é mais simples e mais fácil de acertar.\n- Você confere o resultado no meio do caminho.\n- Dá para trocar uma etapa sem refazer tudo.\n\n**Custo:** mais chamadas ao modelo e mais passagens de dados entre etapas.',
    essencial:
      'Divida a tarefa em etapas. A saída de cada prompt vira a entrada do próximo. Confira no meio do caminho.',
    guiado:
      'Para montar:\n1. Liste as etapas da tarefa.\n2. Escreva um prompt por etapa.\n3. Defina o formato de saída de cada uma.\n4. Teste cada etapa isoladamente.',
    tecnico:
      'Cadeias facilitam **depuração** (você vê onde falhou), **avaliação por etapa** e uso de modelos diferentes por etapa (um menor e mais barato para extrair, um maior para redigir). O formato intermediário deve ser **estruturado** (JSON ou lista) para que a etapa seguinte o processe sem ambiguidade. É a base de **fluxos de trabalho** e **agentes**.',
  },
  analogia: {
    titulo: 'Linha de montagem',
    texto:
      'Em vez de um único funcionário fazer o carro inteiro, cada posto faz uma etapa e passa a peça adiante. Um defeito é achado no posto onde ocorre, não só no final.',
    limites:
      'Se um posto entrega uma peça ruim, o erro se propaga; por isso, valide entre as etapas.',
  },
  demo: {
    titulo: 'Uma cadeia de etapas',
    instrucoes:
      'Execute: cada etapa transforma a saída da anterior. Troque a ordem e veja o efeito.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const etapas = [\n  (t) => t.trim(),\n  (t) => t.toUpperCase(),\n  (t) => "[" + t + "]",\n];\nlet saida = "  chamado de rede  ";\nfor (const etapa of etapas) {\n  saida = etapa(saida);\n  console.log(saida);\n}',
    },
  },
  tecnica: {
    titulo: 'Boas práticas em cadeias',
    texto:
      '- Uma responsabilidade por etapa.\n- Saída intermediária estruturada.\n- Valide antes de passar adiante.\n- Registre as entradas e saídas para depurar.\n- Comece simples: duas ou três etapas bastam.',
  },
  diagrama: {
    titulo: 'Cadeia de prompts',
    nos: [
      { forma: 'inicio', texto: 'Material de entrada' },
      { forma: 'passo', texto: 'Etapa 1: extrair' },
      { forma: 'passo', texto: 'Etapa 2: classificar' },
      { forma: 'fim', texto: 'Etapa 3: redigir o relatório' },
    ],
    descricao: 'Cada saída alimenta a etapa seguinte.',
  },
  exemplo: {
    titulo: 'Duas etapas, dois prompts',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Prompt 1: "Extraia do texto os problemas citados, em JSON:\n          [{"problema": "...", "setor": "..."}]"\nPrompt 2: "Com este JSON, escreva um resumo de 3 linhas para\n          a diretoria, citando o setor mais afetado."',
    },
    comentarios: [
      { linha: 1, texto: 'A primeira etapa extrai dados em formato estruturado.' },
      { linha: 3, texto: 'A segunda usa o JSON como entrada para redigir.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const etapas = [(t) => t.trim(), (t) => t.toUpperCase()];\nlet r = "  oi ";\nfor (const e of etapas) r = e(r);\nconsole.log(r);`,
      ['OI'],
      'Primeiro tira os espaços e depois passa para maiúsculas.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma vantagem de dividir a tarefa em etapas?',
      'Dá para conferir o resultado no meio do caminho e achar onde falhou',
      [
        [
          'Evita qualquer erro, pois cada etapa é perfeita por construção',
          'Erros ainda acontecem; a vantagem é achá-los mais fácil.',
        ],
        [
          'Reduz o custo, pois sempre usa uma única chamada ao modelo',
          'Cadeias usam mais chamadas, não menos.',
        ],
      ],
      'Etapas isoladas são mais fáceis de testar e depurar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const f = (x) => x + 1;\nconst g = (x) => x * 2;\nconsole.log(g(f(3)));`,
      ['8'],
      'f(3) = 4; g(4) = 8.',
      [{ resposta: '7', feedback: 'Isso seria f(g(3)). Aqui, f roda primeiro.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual formato é melhor para passar dados de uma etapa para a outra?',
      'Um formato estruturado, como JSON ou uma lista',
      [
        [
          'Um texto livre e longo, para não perder nenhum detalhe',
          'Texto livre é ambíguo e difícil de processar na etapa seguinte.',
        ],
        [
          'Qualquer formato, pois o modelo sempre entende sozinho',
          'Sem formato definido, a saída varia e a cadeia quebra.',
        ],
      ],
      'Formato estruturado deixa a cadeia previsível.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva aplicarEtapas(texto, etapas): aplique, em ordem, as etapas da lista ("trim", "maiusculas", "minusculas") sobre o texto e devolva o resultado. Lista vazia devolve o texto original.',
    'function aplicarEtapas(texto, etapas) {\n  // seu código aqui\n}',
    'function aplicarEtapas(texto, etapas) {\n  let r = texto;\n  for (const e of etapas) {\n    if (e === "trim") r = r.trim();\n    else if (e === "maiusculas") r = r.toUpperCase();\n    else if (e === "minusculas") r = r.toLowerCase();\n  }\n  return r;\n}',
    'aplicarEtapas',
    [
      { argumentos: ['  Oi ', ['trim', 'maiusculas']], esperado: 'OI' },
      { argumentos: ['ABC', ['minusculas']], esperado: 'abc' },
      { argumentos: ['x', []], esperado: 'x' },
    ],
    ['Guarde o resultado parcial em uma variável.', 'Percorra a lista de etapas na ordem.'],
    'É o esqueleto de uma cadeia: a saída de cada etapa vira a entrada da seguinte.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Encadeamento', 'A saída de uma etapa alimenta a próxima'],
        ['Decomposição', 'Dividir uma tarefa grande em partes menores'],
        ['Saída intermediária', 'Resultado de uma etapa, passado adiante'],
        ['Validação entre etapas', 'Conferir antes de seguir para a próxima'],
      ],
      'Conceitos de cadeias de prompts.',
    ),
    completar(
      'Complete: a saída de uma etapa vira a ___ da próxima.',
      'Em uma cadeia, a saída de uma etapa vira a ___ da seguinte.',
      [{ aceitas: ['entrada'], feedback: 'O que a próxima etapa recebe.' }],
      'É isso que liga as etapas.',
    ),
  ],
  explique: {
    enunciado: 'Dê um exemplo de tarefa dividida em 3 etapas e uma vantagem de dividir.',
    modelo:
      'Para um relatório de chamados: 1) extrair os problemas de cada chamado em JSON; 2) agrupar por tipo e priorizar; 3) redigir um resumo para a diretoria. A vantagem é que cada etapa fica mais simples e eu posso conferir e corrigir no meio do caminho.',
    rubrica: [
      'Descreveu três etapas coerentes',
      'Mostrou a saída de uma alimentando a outra',
      'Citou uma vantagem (conferência, depuração ou simplicidade)',
    ],
  },
  resumo: [
    'Divida tarefas grandes em etapas.',
    'A saída de uma etapa vira a entrada da próxima.',
    'Use formato estruturado e valide entre etapas.',
    'Cadeias facilitam testar e depurar.',
  ],
  cards: [
    [
      'O que é prompt chaining?',
      'Encadear prompts, passando a saída de um como entrada do próximo.',
    ],
    ['Qual a vantagem principal?', 'Etapas simples, conferíveis e fáceis de depurar.'],
    ['Qual formato usar entre etapas?', 'Estruturado, como JSON ou listas.'],
    ['Qual o custo?', 'Mais chamadas ao modelo.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: decomposição de problemas.',
      'Engenharia de Software: pipelines e módulos com responsabilidade única.',
      'Python: scripts que orquestram várias chamadas.',
    ],
    profissional: 'Cadeias de prompts são a base de automações e agentes usados em empresas.',
  },
  extra: {
    contexto:
      'Tarefas grandes falham quando pedidas de uma vez. **Decompor** o trabalho em etapas, e encadear os prompts, produz resultados muito melhores e mais controláveis.',
    fundamentos:
      '**Decomposição:** quebrar um objetivo grande em passos menores, cada um com uma entrada e uma saída claras.\n\n**Encadeamento (prompt chaining):** a **saída de um prompt** vira a **entrada do próximo**.\nExemplo (artigo): 1) listar pontos-chave → 2) montar estrutura → 3) redigir cada seção → 4) revisar tom e consistência.\n\n**Vantagens**\n- **Qualidade:** foco em uma coisa por vez.\n- **Controle:** você revisa e corrige entre as etapas.\n- **Depuração:** descobre em qual passo falhou.\n- Facilita **automatizar**.\n\n**Boas práticas**\n1. Defina o **formato de saída** de cada etapa para servir de entrada à próxima.\n2. Verifique a saída antes de seguir (erros se propagam).\n3. Etapas **independentes** podem rodar em paralelo.\n4. Reenvie só o **contexto necessário** a cada passo (economiza tokens).\n5. Em conversa, diga "agora o passo 2".\n\n**Padrões úteis:** rascunhar → criticar → melhorar; extrair → transformar → formatar; planejar → executar.\n\n**Quando não dividir:** perguntas simples.',
    casos:
      '**Caso 1 — relatório.**\n1) extrair dados; 2) identificar 3 tendências; 3) redigir resumo executivo.\n\n**Caso 2 — erro que se propaga.**\nEstrutura ruim no passo 2 estraga tudo; corrija antes do passo 3.\n\n**Caso 3 — rascunho e crítica.**\nPeça um texto, depois "critique segundo estes critérios", depois "reescreva aplicando a crítica".',
  },
});
