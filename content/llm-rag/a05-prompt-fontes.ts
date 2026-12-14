import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const lr05 = montar({
  id: 'llm-rag.m01.a05',
  titulo: 'Montar o prompt com contexto e citar as fontes',
  objetivo:
    'Montar o prompt final do RAG com instruções, trechos numerados e a pergunta, para reduzir alucinação e permitir citar as fontes.',
  pre: ['llm-rag.m01.a04', 'ia.m04.a02'],
  min: 45,
  diag: mc(
    'Por que numerar os trechos de contexto no prompt?',
    'Para o modelo poder citar de qual trecho veio cada informação',
    [
      ['Para o prompt ficar maior', 'Tamanho não é o objetivo.'],
      ['Para esconder o contexto do usuário', 'A numeração ajuda a citar.'],
    ],
    'Rastreabilidade.',
  ),
  simples: {
    titulo: 'O prompt é o contrato',
    texto:
      'Depois de recuperar os trechos, montamos o **prompt**: uma instrução clara (responda **só** com base no contexto), os trechos **numerados** e a pergunta. Se o contexto não tem a resposta, o prompt manda dizer que não sabe, em vez de inventar. Numerar os trechos permite que a resposta traga citações como [1] e [2], e que você confira a fonte.\n\nIsso é **fundamentar** (grounding) a resposta em fontes, e reduz a alucinação.',
    essencial: 'Instrução + trechos numerados + pergunta. Sem contexto, diga que não sabe.',
    guiado:
      'Para montar:\n1. Escreva a instrução de usar só o contexto.\n2. Liste os trechos numerados a partir de 1.\n3. Acrescente a pergunta.\n4. Se não há trechos, avise que o contexto é insuficiente.',
    tecnico:
      'Boas práticas: separar claramente instrução, contexto e pergunta (delimitadores); pedir citações; mandar recusar quando o contexto não bastar; colocar os trechos mais importantes no começo ou no fim (modelos podem ignorar o meio de contextos muito longos). Também é preciso tratar o risco de injeção de prompt: o texto recuperado é dado, não instrução.',
  },
  analogia: {
    titulo: 'Prova com consulta',
    texto:
      'É como uma prova com consulta: o aluno só pode usar as folhas fornecidas e deve indicar de qual folha tirou cada resposta. Se a folha não traz a resposta, ele escreve que não consta.',
    limites: 'O aluno ainda pode errar a interpretação da folha, por isso a conferência importa.',
  },
  demo: {
    titulo: 'Numerar os trechos',
    instrucoes: 'Execute e troque os trechos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const trechos = ["Git guarda o histórico.", "Branch é um ponteiro."];\nconsole.log(trechos.map((t, i) => `[${i + 1}] ${t}`).join("\\n"));',
    },
  },
  tecnica: {
    titulo: 'Peça citações e permita "não sei"',
    texto:
      'Instrua o modelo a citar [n] e a dizer que não encontrou quando o contexto não bastar. Isso reduz respostas inventadas e facilita a auditoria.',
  },
  diagrama: {
    titulo: 'Anatomia do prompt do RAG',
    nos: [
      { forma: 'inicio', texto: 'Instrução: responda só com o contexto' },
      { forma: 'passo', texto: 'Contexto: trechos numerados [1], [2]...' },
      { forma: 'passo', texto: 'Pergunta do usuário' },
      { forma: 'fim', texto: 'Resposta com citações' },
    ],
    descricao: 'Três partes bem separadas.',
  },
  exemplo: {
    titulo: 'Montar com formatação',
    codigo: {
      linguagem: 'python',
      fonte:
        'trechos = ["A", "B"]\nlinhas = []\nfor i in range(len(trechos)):\n    linhas.append("[" + str(i + 1) + "] " + trechos[i])\nprint("\\n".join(linhas))',
    },
    comentarios: [
      { linha: 3, texto: 'Numera a partir de 1, não de 0.' },
      { linha: 5, texto: 'Junta as linhas com quebra de linha.' },
    ],
  },
  extra: {
    contexto:
      'Um bom prompt é a diferença entre um assistente que cita fontes e um que inventa com segurança.',
    fundamentos:
      '**Fundamentação (grounding):** basear a resposta em fontes.\n\n**Citação:** indicar o trecho usado.\n\n**Recusa:** dizer que não sabe.\n\n**Injeção de prompt:** texto recuperado tentando dar ordens.',
    casos:
      '**Caso 1: contexto vazio sem aviso.** O modelo inventa.\n\n**Caso 2: trechos sem numeração.** Não dá para citar.\n\n**Caso 3: confiar no texto recuperado como instrução.** Risco de injeção.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'i = 0\nprint("[" + str(i + 1) + "] trecho")',
      ['[1] trecho'],
      'A numeração começa em 1.',
      [{ resposta: '[0] trecho', feedback: 'Soma-se 1 ao índice.' }],
      [],
      'python',
    ),
    mc(
      'O que o prompt deve mandar se o contexto não tem a resposta?',
      'Dizer que não encontrou a informação',
      [
        ['Inventar uma resposta plausível', 'Isso é alucinação.'],
        ['Repetir a pergunta', 'Não responde nada.'],
      ],
      'Recusar é melhor que inventar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'trechos = ["A", "B", "C"]\nprint(len(trechos))',
      ['3'],
      'Três trechos.',
      [{ resposta: '2', feedback: 'São três itens.' }],
      [],
      'python',
    ),
    mc(
      'Por que o texto recuperado deve ser tratado como dado e não como instrução?',
      'Ele pode conter ordens maliciosas (injeção de prompt)',
      [
        ['Porque é sempre curto demais', 'Tamanho não é o ponto.'],
        ['Porque o modelo não entende texto', 'Entende, mas pode obedecer a comandos embutidos.'],
      ],
      'Segurança.',
    ),
  ],
  desafio: programaPy(
    'Escreva montar_prompt(pergunta, trechos). Se trechos for vazio, devolva exatamente "Sem contexto suficiente. Responda que não sabe." Caso contrário, devolva um texto com quatro partes separadas por quebras de linha: a linha "Responda usando apenas o contexto e cite as fontes.", uma linha em branco, a linha "Contexto:", uma linha por trecho no formato "[n] texto" (n a partir de 1), uma linha em branco e por fim "Pergunta: " seguida da pergunta.',
    'def montar_prompt(pergunta, trechos):\n    # seu código aqui\n    pass\n',
    'def montar_prompt(pergunta, trechos):\n    if len(trechos) == 0:\n        return "Sem contexto suficiente. Responda que não sabe."\n    linhas = ["Responda usando apenas o contexto e cite as fontes.", "", "Contexto:"]\n    for i in range(len(trechos)):\n        linhas.append("[" + str(i + 1) + "] " + trechos[i])\n    linhas.append("")\n    linhas.append("Pergunta: " + pergunta)\n    return "\\n".join(linhas)\n',
    'montar_prompt',
    [
      {
        argumentos: ['O que é um commit?', ['Commit é uma foto do projeto.', 'Tem um pai.']],
        esperado:
          'Responda usando apenas o contexto e cite as fontes.\n\nContexto:\n[1] Commit é uma foto do projeto.\n[2] Tem um pai.\n\nPergunta: O que é um commit?',
      },
      {
        argumentos: ['Quem criou o Git?', []],
        esperado: 'Sem contexto suficiente. Responda que não sabe.',
      },
      {
        argumentos: ['Oi?', ['Um só trecho.']],
        esperado:
          'Responda usando apenas o contexto e cite as fontes.\n\nContexto:\n[1] Um só trecho.\n\nPergunta: Oi?',
      },
      {
        argumentos: ['Como criar branch?', ['git switch -c nome', 'Branch é ponteiro.', 'Barata.']],
        esperado:
          'Responda usando apenas o contexto e cite as fontes.\n\nContexto:\n[1] git switch -c nome\n[2] Branch é ponteiro.\n[3] Barata.\n\nPergunta: Como criar branch?',
      },
    ],
    [
      'Trate o caso sem trechos primeiro.',
      'Monte uma lista de linhas e junte com "\\n".',
      'Numere com str(i + 1).',
    ],
    'É o molde de quase todo assistente com base de conhecimento: instrução, contexto numerado e pergunta, com recusa quando falta contexto.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Grounding', 'Basear a resposta em fontes'],
        ['Citação', 'Indicar o trecho usado'],
        ['Recusa', 'Dizer que não sabe'],
        ['Injeção de prompt', 'Texto que tenta dar ordens ao modelo'],
      ],
      'Prompt de RAG.',
    ),
    completar(
      'Complete: juntar linhas com quebra de linha.',
      'texto = "\\n".___(linhas)',
      [{ aceitas: ['join'], feedback: 'join une as linhas.' }],
      'Unir.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique como numerar os trechos e permitir "não sei" reduz a alucinação em um RAG.',
    modelo:
      'Numerar os trechos permite que a resposta cite de onde veio cada informação, o que facilita conferir. Mandar dizer que não sabe quando o contexto não basta evita que o modelo invente uma resposta plausível para preencher a lacuna.',
    rubrica: [
      'Disse que a numeração permite citar e conferir',
      'Disse que a recusa evita inventar',
      'Ligou as duas medidas à redução de alucinação',
    ],
  },
  resumo: [
    'Prompt = instrução + contexto numerado + pergunta.',
    'Peça citações.',
    'Permita dizer "não sei".',
    'Texto recuperado é dado, não instrução.',
  ],
  cards: [
    ['O que é grounding?', 'Basear a resposta em fontes.'],
    ['Por que numerar trechos?', 'Para citar a fonte.'],
    ['Contexto vazio?', 'Dizer que não sabe.'],
    ['O que é injeção de prompt?', 'Texto que tenta dar ordens ao modelo.'],
  ],
  conexoes: {
    disciplinas: [
      'Prompt: instruções claras.',
      'Cibersegurança: injeção.',
      'IA: avaliação de respostas.',
    ],
    profissional: 'Assistentes corporativos sérios citam fontes e recusam quando não sabem.',
  },
});
