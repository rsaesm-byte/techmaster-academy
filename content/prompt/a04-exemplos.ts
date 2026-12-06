import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe04 = montar({
  id: 'prompt.m01.a04',
  titulo: 'Exemplos: zero-shot e few-shot',
  objetivo: 'Usar exemplos no prompt para mostrar o padrão esperado e saber quando eles ajudam.',
  pre: ['prompt.m01.a03'],
  min: 25,
  diag: mc(
    'O que é um prompt few-shot?',
    'Um prompt que inclui alguns exemplos do resultado esperado',
    [
      [
        'Um prompt escrito com poucas palavras, sem nenhum detalhe',
        'O nome se refere ao número de exemplos, não ao tamanho do texto.',
      ],
      [
        'Um prompt que só funciona em modelos pequenos e rápidos',
        'Funciona em modelos de qualquer tamanho.',
      ],
    ],
    'Few-shot = "poucos exemplos" dentro do prompt.',
  ),
  simples: {
    titulo: 'Mostrar vale mais que explicar',
    texto:
      'Às vezes é mais fácil **mostrar** o que você quer do que descrever. É isso que os **exemplos** fazem:\n\n- **Zero-shot:** só a instrução, sem exemplos.\n- **One-shot:** um exemplo.\n- **Few-shot:** alguns exemplos (em geral 2 a 5).\n\n```\nCrítica: "Adorei!"  -> positivo\nCrítica: "Péssimo."  -> negativo\nCrítica: "Chegou rápido."  ->\n```\n\nO modelo percebe o **padrão** (formato e critério) e continua. Exemplos são ótimos para **formato**, **tom** e **classificações**. Escolha exemplos **variados** e **corretos**.',
    essencial:
      'Zero-shot: sem exemplos. Few-shot: 2 a 5 exemplos. Exemplos ensinam formato, tom e critério.',
    guiado:
      'Para usar:\n1. Escreva a instrução.\n2. Acrescente 2 a 5 exemplos no mesmo formato.\n3. Termine com a entrada nova, deixando a saída em branco.',
    tecnico:
      'Isso é **aprendizado em contexto**: o modelo infere a tarefa pelos exemplos, sem alterar seus pesos. A ordem e o equilíbrio dos exemplos influenciam o resultado (por exemplo, muitos exemplos de uma só classe enviesam). Exemplos ruins são copiados. Mantenha o **mesmo formato** em todos e inclua casos difíceis.',
  },
  analogia: {
    titulo: 'Treinar um estagiário',
    texto:
      'Em vez de explicar todas as regras de um formulário, você mostra três preenchidos corretamente. Ele aprende o padrão pelos exemplos e repete em um caso novo.',
    limites: 'Se os exemplos tiverem erros, o estagiário (e o modelo) repete os erros.',
  },
  demo: {
    titulo: 'Montando um prompt few-shot',
    instrucoes:
      'Execute: o código monta o prompt a partir de uma lista de exemplos. Adicione um exemplo e veja o prompt crescer.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const exemplos = [["Adorei!", "positivo"], ["Péssimo.", "negativo"]];\nconst entrada = "Chegou rápido.";\nconst linhas = exemplos.map(([e, s]) => e + " -> " + s);\nlinhas.push(entrada + " ->");\nconsole.log(linhas.join("\\n"));',
    },
  },
  tecnica: {
    titulo: 'Boas práticas com exemplos',
    texto:
      '- Use o mesmo formato em todos os exemplos.\n- Varie os casos (inclusive um difícil).\n- Equilibre as classes.\n- Confira se todos estão corretos.\n- Se a tarefa for simples, zero-shot pode bastar: teste primeiro.',
  },
  diagrama: {
    titulo: 'Escolhendo entre zero-shot e few-shot',
    nos: [
      { forma: 'inicio', texto: 'Tente primeiro sem exemplos' },
      { forma: 'decisao', texto: 'O formato ou o critério saiu errado?' },
      { forma: 'passo', texto: 'Acrescente 2 a 5 exemplos variados' },
      { forma: 'fim', texto: 'Teste de novo e ajuste os exemplos' },
    ],
    descricao: 'Exemplos entram quando só a instrução não basta.',
  },
  exemplo: {
    titulo: 'Classificação com exemplos',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Classifique o chamado como: rede, acesso ou hardware.\n\nChamado: "Não consigo entrar no sistema" -> acesso\nChamado: "O monitor não liga" -> hardware\nChamado: "O Wi-Fi caiu na sala 3" ->',
    },
    comentarios: [
      { linha: 1, texto: 'A instrução define as classes possíveis.' },
      { linha: 3, texto: 'Exemplos mostram o formato e o critério.' },
      { linha: 5, texto: 'A última linha fica em aberto para o modelo completar.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const exemplos = [["bom", "positivo"], ["ruim", "negativo"]];\nconsole.log(exemplos.length + " exemplos");`,
      ['2 exemplos'],
      'A lista tem dois pares.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Quando os exemplos são mais úteis?',
      'Quando é difícil descrever o formato ou o critério só com palavras',
      [
        [
          'Sempre que o prompt estiver curto demais, mesmo sem relação com o formato',
          'Tamanho do prompt não é o critério: o que importa é o padrão a ensinar.',
        ],
        [
          'Apenas em tarefas de matemática, onde há uma resposta única',
          'Servem para formato, tom e classificação, em muitas áreas.',
        ],
      ],
      'Mostrar o padrão costuma ser mais claro do que explicá-lo.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const ex = [["ótimo", "positivo"]];\nlet p = "";\nfor (const [e, r] of ex) {\n  p += e + " -> " + r;\n}\nconsole.log(p);`,
      ['ótimo -> positivo'],
      'O laço monta uma linha com a entrada, a seta e a resposta.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual cuidado é importante ao escolher exemplos?',
      'Usar o mesmo formato e incluir casos variados e corretos',
      [
        [
          'Usar só exemplos fáceis e todos da mesma classe, para não confundir',
          'Isso enviesa o modelo e não ensina os casos difíceis.',
        ],
        [
          'Misturar formatos diferentes, para o modelo ser mais criativo',
          'Formatos misturados geram saídas inconsistentes.',
        ],
      ],
      'Consistência e variedade ensinam o padrão certo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva montarFewShot(exemplos, entrada): receba uma lista de pares [texto, rótulo] e devolva uma linha "texto -> rótulo" para cada par, e por fim a linha "entrada ->". Separe as linhas com "\\n".',
    'function montarFewShot(exemplos, entrada) {\n  // seu código aqui\n}',
    'function montarFewShot(exemplos, entrada) {\n  const linhas = exemplos.map(([t, r]) => t + " -> " + r);\n  linhas.push(entrada + " ->");\n  return linhas.join("\\n");\n}',
    'montarFewShot',
    [
      { argumentos: [[['bom', 'positivo']], 'ruim'], esperado: 'bom -> positivo\nruim ->' },
      { argumentos: [[], 'x'], esperado: 'x ->' },
      {
        argumentos: [
          [
            ['a', 'b'],
            ['c', 'd'],
          ],
          'e',
        ],
        esperado: 'a -> b\nc -> d\ne ->',
      },
    ],
    ['Use map para transformar cada par em uma linha.', 'Depois adicione a última linha com push.'],
    'É assim que muitos sistemas montam prompts com exemplos automaticamente.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Zero-shot', 'Sem exemplos, só a instrução'],
        ['One-shot', 'Um exemplo'],
        ['Few-shot', 'Alguns exemplos no prompt'],
        ['Aprendizado em contexto', 'O modelo infere a tarefa pelos exemplos'],
      ],
      'Os nomes dizem quantos exemplos há.',
    ),
    completar(
      'Complete: um prompt com alguns exemplos é chamado de ___-shot.',
      'Um prompt com 2 a 5 exemplos é chamado de ___-shot.',
      [{ aceitas: ['few'], feedback: 'Em inglês, "poucos".' }],
      'Few-shot significa "poucos exemplos".',
    ),
  ],
  explique: {
    enunciado:
      'Explique quando usar few-shot em vez de zero-shot e dois cuidados ao escolher os exemplos.',
    modelo:
      'Uso few-shot quando só a instrução não garante o formato, o tom ou o critério esperado. Cuidados: manter o mesmo formato em todos os exemplos e usar casos variados, equilibrados e corretos.',
    rubrica: [
      'Disse quando few-shot ajuda',
      'Citou consistência de formato',
      'Citou variedade, equilíbrio ou correção dos exemplos',
    ],
  },
  resumo: [
    'Zero-shot: sem exemplos. Few-shot: alguns exemplos.',
    'Exemplos ensinam formato, tom e critério.',
    'Mantenha formato igual e casos variados.',
    'Teste primeiro sem exemplos.',
  ],
  cards: [
    ['O que é few-shot?', 'Prompt com alguns exemplos do resultado esperado.'],
    ['O que é zero-shot?', 'Prompt sem exemplos.'],
    ['Quantos exemplos usar?', 'Em geral, de 2 a 5.'],
    ['O que acontece com exemplos errados?', 'O modelo tende a repetir os erros.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: aprendizado de máquina também aprende por exemplos.',
      'Python: listas de exemplos podem gerar prompts automaticamente.',
      'Engenharia de Software: casos de teste funcionam como exemplos do comportamento esperado.',
    ],
    profissional:
      'Classificar chamados, e-mails e documentos com few-shot é um uso comum no trabalho.',
  },
  extra: {
    contexto:
      'Mostrar é mais forte do que descrever. **Exemplos** dentro do prompt ensinam à IA o padrão exato que você quer, e muitas vezes substituem parágrafos de explicação.',
    fundamentos:
      '**Zero-shot:** sem exemplos; só a instrução. Funciona para tarefas comuns.\n\n**Few-shot:** inclui **alguns exemplos** de entrada → saída antes do pedido real.\n`Texto: "Adorei!" → Positivo` / `Texto: "Odiei" → Negativo` / `Texto: "Chegou rápido" →`\n- O modelo **imita o padrão**: formato, tom, rótulos.\n\n**Quando usar few-shot**\n- Formato de saída específico ou incomum.\n- Classificação com rótulos próprios.\n- Estilo/tom particulares.\n- Quando a instrução sozinha não "pega".\n\n**Boas práticas**\n1. **2 a 5 exemplos** costumam bastar.\n2. **Variados** (cubra casos diferentes, incluindo difíceis), mas **consistentes** no formato.\n3. **Corretos:** erros nos exemplos são copiados.\n4. **Delimitados** claramente (ver delimitadores).\n5. Cuidado com **viés de repetição**: se 4 de 5 exemplos têm a mesma classe, ela será favorecida.\n\n**Exemplo negativo:** mostrar também o que **não** quer, com rótulo claro.\n\n**Custo:** exemplos consomem tokens; use só o necessário.',
    casos:
      '**Caso 1 — classificar.**\nTrês exemplos de reclamações com a categoria; a IA classifica a nova no mesmo formato.\n\n**Caso 2 — estilo.**\nDois e-mails seus como exemplo: "escreva o próximo neste estilo".\n\n**Caso 3 — exemplo errado.**\nUm exemplo com a resposta incorreta ensina o erro. Revise-os.',
  },
});
