import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe06 = montar({
  id: 'prompt.m02.a01',
  titulo: 'Raciocínio passo a passo',
  objetivo: 'Pedir etapas intermediárias em problemas de várias etapas e saber quando isso ajuda.',
  pre: ['prompt.m01.a05'],
  min: 25,
  diag: mc(
    'Por que pedir o raciocínio passo a passo costuma ajudar em problemas de várias etapas?',
    'Porque escrever as etapas intermediárias reduz erros de cálculo e de lógica',
    [
      [
        'Porque o modelo só responde quando a pergunta tem mais de uma frase',
        'O tamanho da pergunta não é o motivo: as etapas escritas ajudam a acertar.',
      ],
      [
        'Porque passos numerados fazem o modelo consultar a internet',
        'Numerar passos não ativa busca na internet.',
      ],
    ],
    'Dividir o problema em etapas escritas guia o modelo e permite conferir o caminho.',
  ),
  simples: {
    titulo: 'Pensar em voz alta',
    texto:
      'Em problemas de lógica, cálculo ou decisão com várias etapas, o modelo erra menos quando **escreve o caminho** antes da resposta. Isso se chama **raciocínio em cadeia** (chain of thought).\n\n**Como pedir:**\n- "Resolva passo a passo e, no fim, escreva **Resposta final:** ..."\n- "Liste as etapas antes de concluir."\n- "Confira o resultado antes de responder."\n\n**Quando usar:** contas, lógica, planejamento, comparação com critérios.\n**Quando dispensar:** perguntas simples e diretas, em que o passo a passo só aumenta o texto e o custo.\n\nAlguns modelos já **raciocinam por conta própria** antes de responder (modelos de raciocínio, disponíveis tanto no Claude quanto no ChatGPT). Com eles, descreva bem o objetivo e os critérios, em vez de ditar cada passo.',
    essencial:
      'Peça as etapas e uma "Resposta final:" separada. Use em problemas de várias etapas; dispense em perguntas simples.',
    guiado:
      'Para usar:\n1. Diga que quer o passo a passo.\n2. Peça uma linha final com a resposta.\n3. Peça uma conferência do resultado.\n4. Revise as etapas, não só a conclusão.',
    tecnico:
      'Escrever etapas dá ao modelo **espaço de cálculo** adicional: cada token gerado condiciona os próximos. Em tarefas aritméticas ou lógicas, isso reduz erros. O custo é maior (mais tokens e latência). Modelos de raciocínio fazem isso internamente, e instruir cada passo nem sempre ajuda. Atenção: o raciocínio escrito pode parecer convincente e estar errado; ele **ajuda a auditar**, mas não garante a correção.',
  },
  analogia: {
    titulo: 'Conta feita no papel',
    texto:
      'Fazer uma conta de cabeça pode dar certo para 2 + 2, mas contas longas ficam mais seguras no papel, com cada etapa visível e conferível. O passo a passo é o papel do modelo.',
    limites:
      'No papel, um erro de etapa também leva a uma conclusão errada; por isso, confira as etapas.',
  },
  demo: {
    titulo: 'Resolvendo em etapas',
    instrucoes:
      'Execute: o programa resolve um problema mostrando cada etapa e a resposta final. Mude os valores e acompanhe.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const preco = 20;\nconst qtd = 3;\nconst desconto = 10;\nconst subtotal = preco * qtd;\nconsole.log("Etapa 1: subtotal = " + subtotal);\nconst total = subtotal - desconto;\nconsole.log("Etapa 2: total = " + total);\nconsole.log("Resposta final: " + total);',
    },
  },
  tecnica: {
    titulo: 'Modelos de prompt para raciocínio',
    texto:
      '**Passo a passo:** "Resolva em etapas numeradas. Termine com Resposta final: ..."\n**Conferência:** "Revise o resultado e aponte qualquer inconsistência."\n**Critérios:** "Compare as opções pelos critérios A, B e C e justifique."',
  },
  diagrama: {
    titulo: 'Raciocínio em cadeia',
    nos: [
      { forma: 'inicio', texto: 'Problema com várias etapas' },
      { forma: 'passo', texto: 'Peça as etapas numeradas' },
      { forma: 'passo', texto: 'Peça a conferência do resultado' },
      { forma: 'fim', texto: 'Leia a Resposta final e revise as etapas' },
    ],
    descricao: 'O caminho visível permite auditar o resultado.',
  },
  exemplo: {
    titulo: 'Pedido com raciocínio',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Um curso custa R$ 20 por aula e tenho 10% de desconto em 5 aulas.\nCalcule o total em etapas numeradas, confira o resultado\ne termine com "Resposta final: R$ ...".',
    },
    comentarios: [
      { linha: 2, texto: 'Pede etapas, conferência e um formato fixo para a conclusão.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const preco = 20;\nconst qtd = 3;\nconst desconto = 10;\nconst subtotal = preco * qtd;\nconsole.log(subtotal - desconto);`,
      ['50'],
      '20 × 3 = 60; 60 − 10 = 50.',
      [{ resposta: '60', feedback: '60 é o subtotal; ainda falta subtrair o desconto.' }],
      [],
      'javascript',
    ),
    mc(
      'Quando o passo a passo costuma ser dispensável?',
      'Em perguntas simples e diretas, que não têm várias etapas',
      [
        [
          'Em contas longas e com vários critérios de decisão',
          'Nesses casos o passo a passo ajuda bastante.',
        ],
        [
          'Em problemas de lógica em que o erro é caro para você',
          'Aqui as etapas visíveis ajudam a conferir.',
        ],
      ],
      'Passo a passo custa tokens e tempo: use onde agrega.',
      2,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `let t = 0;\nfor (const n of [4, 6, 8]) {\n  t += n;\n}\nconsole.log(t / 3);`,
      ['6'],
      'A soma é 18 e a média, 6.',
      [{ resposta: '18', feedback: '18 é a soma; a saída divide por 3.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que não basta confiar no raciocínio escrito pelo modelo?',
      'Porque ele pode parecer convincente e ainda assim conter erros',
      [
        [
          'Porque o raciocínio escrito é sempre falso, por definição',
          'Não é sempre falso: apenas precisa ser conferido.',
        ],
        [
          'Porque o modelo não consegue mostrar etapas intermediárias',
          'Ele consegue; o ponto é conferir se estão certas.',
        ],
      ],
      'Etapas visíveis permitem auditoria, não garantem correção.',
    ),
  ],
  desafio: programaJs(
    'Escreva passosNumerados(lista): receba uma lista de textos e devolva as linhas "1. texto", "2. texto"... separadas por "\\n". Lista vazia devolve "".',
    'function passosNumerados(lista) {\n  // seu código aqui\n}',
    'function passosNumerados(lista) {\n  return lista.map((t, i) => (i + 1) + ". " + t).join("\\n");\n}',
    'passosNumerados',
    [
      { argumentos: [['abrir', 'ligar']], esperado: '1. abrir\n2. ligar' },
      { argumentos: [[]], esperado: '' },
      { argumentos: [['x']], esperado: '1. x' },
    ],
    ['map entrega o texto e a posição.', 'A posição começa em 0; some 1.'],
    'Etapas numeradas facilitam a leitura e a conferência.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Chain of thought', 'Raciocínio escrito em etapas'],
        ['Resposta final', 'Linha separada com a conclusão'],
        ['Conferência', 'Revisar o resultado antes de concluir'],
        ['Modelo de raciocínio', 'Raciocina internamente antes de responder'],
      ],
      'Vocabulário de raciocínio.',
    ),
    completar(
      'Complete: o raciocínio escrito em etapas é chamado de chain of ___.',
      'Raciocínio em cadeia: chain of ___.',
      [{ aceitas: ['thought'], feedback: '"Cadeia de pensamento", em inglês.' }],
      'Chain of thought é a técnica de raciocínio em etapas.',
    ),
  ],
  explique: {
    enunciado: 'Explique quando pedir passo a passo e uma limitação dessa técnica.',
    modelo:
      'Peço passo a passo em problemas de várias etapas, como cálculos, lógica e decisões por critérios, e uma "Resposta final:" separada. A limitação é que o raciocínio escrito pode parecer certo e estar errado, e que gasta mais tokens; por isso confiro as etapas.',
    rubrica: [
      'Citou problemas de várias etapas',
      'Citou a resposta final separada',
      'Citou uma limitação (erro convincente ou custo)',
    ],
  },
  resumo: [
    'Em problemas de várias etapas, peça o passo a passo.',
    'Peça uma "Resposta final:" separada e uma conferência.',
    'Dispense em perguntas simples.',
    'Etapas visíveis ajudam a auditar, não garantem acerto.',
  ],
  cards: [
    ['O que é chain of thought?', 'Raciocínio escrito em etapas antes da resposta.'],
    ['Quando dispensar o passo a passo?', 'Em perguntas simples e diretas.'],
    ['O que o passo a passo permite?', 'Auditar o caminho até a resposta.'],
    [
      'O que fazer com modelos de raciocínio?',
      'Descrever objetivo e critérios, sem ditar cada passo.',
    ],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: algoritmos também são sequências de passos.',
      'Fundamentos da Computação: o computador executa etapas em ordem.',
      'Engenharia de Software: depurar é seguir o raciocínio até achar o erro.',
    ],
    profissional:
      'Pedir etapas e conferência é uma prática simples para reduzir erros em análises feitas com IA.',
  },
  extra: {
    contexto:
      'Em problemas de lógica, contas e planejamento, a IA erra menos quando **raciocina por etapas**. Pedir que ela mostre o caminho melhora a precisão e permite você **conferir**.',
    fundamentos:
      '**Chain-of-thought (cadeia de raciocínio):** pedir que a IA resolva **passo a passo** antes da resposta final.\n- "Pense passo a passo e depois dê a resposta final."\n- Ajuda em **matemática, lógica, análise, planejamento e depuração**.\n\n**Por quê funciona:** o modelo gera texto sequencialmente; escrever etapas intermediárias dá "espaço" para calcular e reduz saltos errados.\n\n**Modelos com raciocínio embutido:** alguns já "pensam" antes de responder; ali, instruções simples e objetivas funcionam melhor que forçar passos detalhados.\n\n**Técnicas**\n1. **Passo a passo** explícito.\n2. **Divida** em subperguntas.\n3. **Peça verificação:** "revise sua resposta e procure erros".\n4. **Separe** raciocínio e resposta final (ex.: "Conclusão:").\n5. **Autoconsistência:** compare várias soluções.\n\n**Cuidados**\n- O raciocínio exibido **pode parecer lógico e ainda assim estar errado**: confira.\n- Em tarefas simples, passos extras só aumentam o tamanho.\n- Contas numéricas: prefira ferramenta de código.\n\n**Quando usar:** quando há várias etapas ou a precisão importa.',
    casos:
      '**Caso 1 — problema de palavras.**\n"Resolva passo a passo e indique a conta de cada etapa". Você confere cada linha.\n\n**Caso 2 — depuração.**\n"Liste hipóteses para o erro, depois indique a mais provável e como testar".\n\n**Caso 3 — resposta certa por motivo errado.**\nLeia o raciocínio, não só o resultado.',
  },
});
