import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe02 = montar({
  id: 'prompt.m01.a02',
  titulo: 'Anatomia de um bom prompt',
  objetivo: 'Montar prompts com papel, tarefa, contexto, formato e restrições.',
  pre: ['prompt.m01.a01'],
  min: 25,
  diag: mc(
    'Qual elemento diz ao modelo COMO a resposta deve ser entregue?',
    'O formato de saída (por exemplo, três tópicos curtos)',
    [
      [
        'O papel (por exemplo, "você é um revisor de textos")',
        'O papel define a perspectiva do modelo, não a forma da entrega.',
      ],
      [
        'O contexto (por exemplo, o público que vai ler o texto)',
        'O contexto informa a situação; o formato define como entregar.',
      ],
    ],
    'O formato descreve a forma da resposta: lista, tabela, JSON, tamanho, tom.',
  ),
  simples: {
    titulo: 'Os cinco ingredientes',
    texto:
      'Um prompt completo costuma ter até cinco partes:\n\n1. **Papel:** quem o modelo deve ser ("revisor de textos", "professor de redes").\n2. **Tarefa:** o que fazer, com um verbo claro ("resuma", "compare", "corrija").\n3. **Contexto:** o que ele precisa saber (público, objetivo, material).\n4. **Formato:** como entregar (tópicos, tabela, JSON, número de linhas).\n5. **Restrições:** o que evitar ou respeitar (tom, tamanho, o que não incluir).\n\nNem todo prompt precisa dos cinco, mas **tarefa** e **contexto** quase sempre fazem falta. Funciona do mesmo jeito em Claude e ChatGPT.',
    essencial: 'Papel, tarefa, contexto, formato e restrições. Comece sempre por uma tarefa clara.',
    guiado:
      'Monte assim:\n1. Escreva a tarefa com um verbo.\n2. Acrescente o contexto essencial.\n3. Diga o formato.\n4. Se preciso, defina o papel e os limites.',
    tecnico:
      'O papel ajuda o modelo a escolher vocabulário e profundidade, mas não substitui contexto real. Restrições positivas ("use frases curtas") costumam funcionar melhor do que negativas ("não seja longo"). Em APIs, o papel e as regras estáveis ficam na mensagem de **sistema**, e o pedido do momento na mensagem do **usuário**.',
  },
  analogia: {
    titulo: 'Uma ordem de serviço',
    texto:
      'Uma boa ordem de serviço diz quem executa, o que fazer, em que local, com que prazo e como entregar. Um prompt completo é a mesma coisa: papel, tarefa, contexto, formato e limites.',
    limites: 'Ordem de serviço longa demais atrapalha: inclua só o que muda o resultado.',
  },
  demo: {
    titulo: 'Montando um prompt por partes',
    instrucoes:
      'Execute: o código junta as partes em um prompt. Troque os valores e veja o resultado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const partes = {\n  papel: "revisor de textos",\n  tarefa: "corrija a gramática",\n  formato: "devolva só o texto corrigido",\n};\nconst prompt = Object.entries(partes)\n  .map(([nome, valor]) => nome + ": " + valor)\n  .join("\\n");\nconsole.log(prompt);',
    },
  },
  tecnica: {
    titulo: 'Quando cada parte pesa mais',
    texto:
      '**Tarefa curta e objetiva:** tarefa + formato bastam.\n**Texto para analisar:** acrescente contexto e o material, bem separado.\n**Resultado para uso técnico:** formato rígido (JSON, tabela).\n**Tom específico:** papel e restrições.',
  },
  diagrama: {
    titulo: 'Montagem do prompt',
    nos: [
      { forma: 'inicio', texto: 'Defina a tarefa com um verbo' },
      { forma: 'passo', texto: 'Acrescente o contexto necessário' },
      { forma: 'passo', texto: 'Diga o formato esperado' },
      { forma: 'fim', texto: 'Se preciso, defina papel e restrições' },
    ],
    descricao: 'Do essencial para o refinamento.',
  },
  exemplo: {
    titulo: 'Prompt completo',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Papel: você é um professor de redes.\nTarefa: explique o que é DNS.\nContexto: o aluno é iniciante.\nFormato: 4 linhas, com uma analogia.\nRestrição: sem siglas não explicadas.',
    },
    comentarios: [
      { linha: 1, texto: 'Papel: define a perspectiva e a profundidade.' },
      { linha: 2, texto: 'Tarefa: verbo claro.' },
      { linha: 4, texto: 'Formato: tamanho e estrutura definidos.' },
      { linha: 5, texto: 'Restrição: um limite que evita jargão.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const partes = ["Tarefa: resumir", "Formato: 3 tópicos"];\nconsole.log(partes.join(" | "));`,
      ['Tarefa: resumir | Formato: 3 tópicos'],
      'join junta os itens usando o separador " | ".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual parte do prompt define o que o modelo deve fazer?',
      'A tarefa, escrita com um verbo claro',
      [
        [
          'O papel, que sozinho já define todas as ações',
          'O papel orienta a perspectiva, mas a ação vem da tarefa.',
        ],
        [
          'A restrição, que descreve o que evitar',
          'Restrições limitam; quem diz o que fazer é a tarefa.',
        ],
      ],
      'Sem tarefa clara, o modelo adivinha o que você quer.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const p = { tarefa: "traduzir", idioma: "inglês" };\nconsole.log(Object.keys(p).length);`,
      ['2'],
      'O objeto tem duas chaves: tarefa e idioma.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual restrição está redigida de forma positiva e clara?',
      'Use frases curtas, com no máximo 15 palavras',
      [
        [
          'Não escreva frases muito longas nem complicadas',
          'Restrição negativa e vaga: não diz o que fazer nem o limite.',
        ],
        ['Tente ser o mais curto possível sempre que puder', 'Vaga: não define o que é curto.'],
      ],
      'Restrições positivas e mensuráveis funcionam melhor.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva montarPrompt(campos): receba um objeto com as chaves opcionais papel, tarefa e formato e devolva as linhas "Papel: ...", "Tarefa: ..." e "Formato: ..." (nessa ordem), separadas por "\\n". Pule as chaves ausentes. Sem nenhuma chave, devolva "".',
    'function montarPrompt(campos) {\n  // seu código aqui\n}',
    'function montarPrompt(campos) {\n  const nomes = [["papel", "Papel"], ["tarefa", "Tarefa"], ["formato", "Formato"]];\n  const linhas = [];\n  for (const [chave, rotulo] of nomes) {\n    if (campos[chave]) linhas.push(rotulo + ": " + campos[chave]);\n  }\n  return linhas.join("\\n");\n}',
    'montarPrompt',
    [
      {
        argumentos: [{ papel: 'revisor', tarefa: 'corrigir', formato: 'tópicos' }],
        esperado: 'Papel: revisor\nTarefa: corrigir\nFormato: tópicos',
      },
      { argumentos: [{ tarefa: 'resumir' }], esperado: 'Tarefa: resumir' },
      { argumentos: [{}], esperado: '' },
    ],
    ['Percorra as chaves na ordem papel, tarefa, formato.', 'Use join("\\n") no final.'],
    'Montar prompts por código é a base de templates e automações.',
  ),
  rec: [
    associar(
      'Associe cada parte do prompt à sua função.',
      [
        ['Papel', 'Define a perspectiva do modelo'],
        ['Tarefa', 'Diz o que fazer'],
        ['Contexto', 'Informa a situação e o público'],
        ['Formato', 'Descreve como entregar a resposta'],
      ],
      'As quatro partes mais usadas.',
    ),
    completar(
      'Complete: o verbo claro do pedido forma a ___.',
      'A parte do prompt que diz o que fazer é a ___.',
      [{ aceitas: ['tarefa'], feedback: 'É o verbo do pedido.' }],
      'Tarefa é o núcleo do prompt.',
    ),
  ],
  explique: {
    enunciado: 'Cite as cinco partes de um prompt e dê um exemplo de restrição boa.',
    modelo:
      'Papel, tarefa, contexto, formato e restrições. Uma restrição boa é positiva e mensurável, como "use frases com no máximo 15 palavras".',
    rubrica: [
      'Citou as cinco partes (ou as principais)',
      'Deu exemplo de restrição',
      'Mostrou que a restrição é clara e mensurável',
    ],
  },
  resumo: [
    'Papel, tarefa, contexto, formato e restrições.',
    'A tarefa é o núcleo: use um verbo claro.',
    'Restrições positivas e mensuráveis funcionam melhor.',
    'Nem todo prompt precisa de todas as partes.',
  ],
  cards: [
    ['Quais as cinco partes de um prompt?', 'Papel, tarefa, contexto, formato e restrições.'],
    ['Qual parte é o núcleo?', 'A tarefa.'],
    ['Como escrever uma boa restrição?', 'De forma positiva e mensurável.'],
    ['Onde ficam as regras fixas em uma API?', 'Na mensagem de sistema.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: requisitos claros geram software melhor, e prompts claros geram respostas melhores.',
      'Lógica de Programação: decompor o pedido em partes bem definidas.',
      'UX/UI Design: pensar no público de quem vai ler a resposta.',
    ],
    profissional:
      'Um modelo de prompt reutilizável com essas partes poupa tempo em tarefas repetidas.',
  },
  extra: {
    contexto:
      'Todo bom prompt tem as mesmas peças. Conhecer a **anatomia** permite montar prompts eficazes rapidamente e descobrir **qual peça faltou** quando o resultado decepciona.',
    fundamentos:
      '**Peças de um prompt completo**\n1. **Papel (persona):** "Você é um professor de redes".\n2. **Tarefa:** o que fazer, com um **verbo claro** (explique, compare, classifique, reescreva).\n3. **Contexto:** situação, material, o que já se sabe.\n4. **Público:** para quem é.\n5. **Restrições:** tamanho, o que evitar, idioma, nível.\n6. **Formato de saída:** lista, tabela, JSON, passos.\n7. **Exemplos** (opcional): mostram o padrão desejado.\n\n**Modelo**\n"Você é [papel]. Tarefa: [verbo + objeto]. Contexto: [...]. Público: [...]. Restrições: [...]. Formato: [...]."\n\n**Diagnóstico**\n- Resposta genérica → falta **contexto/público**.\n- Resposta longa demais → falta **restrição de tamanho**.\n- Formato errado → falta **formato de saída**.\n- Tom inadequado → falta **papel/público**.\n- Não segue o padrão → faltam **exemplos**.\n\n**Nem todo prompt precisa de tudo:** perguntas simples pedem poucas peças; tarefas importantes pedem mais.\n\n**Prioridade:** tarefa + contexto + formato são as peças que mais fazem diferença.',
    casos:
      '**Caso 1 — antes e depois.**\nAntes: "Escreva um e-mail". Depois: papel (assistente de suporte), contexto (cliente atrasou), tom (cordial), tamanho (5 linhas).\n\n**Caso 2 — diagnosticar.**\nResposta cheia de jargão: faltou o público ("para leigos").\n\n**Caso 3 — modelo reutilizável.**\nSalve sua estrutura e troque apenas tarefa e contexto.',
  },
});
