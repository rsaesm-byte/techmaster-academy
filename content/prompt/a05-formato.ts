import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe05 = montar({
  id: 'prompt.m01.a05',
  titulo: 'Controlando o formato da resposta',
  objetivo: 'Pedir listas, tabelas, JSON, tom e tamanho para obter respostas prontas para uso.',
  pre: ['prompt.m01.a04'],
  min: 25,
  diag: mc(
    'Você vai usar a resposta do modelo em um programa. Qual formato é o mais indicado?',
    'JSON com os campos combinados',
    [
      [
        'Um parágrafo corrido, com a explicação em linguagem natural',
        'Texto corrido é difícil de processar por programas.',
      ],
      [
        'Uma lista de emojis que resuma a ideia da resposta',
        'Emojis não carregam dados estruturados.',
      ],
    ],
    'Para programas, use formatos estruturados e previsíveis, como JSON.',
  ),
  simples: {
    titulo: 'Peça a forma, não só o conteúdo',
    texto:
      'O modelo escolhe um formato se você não disser nenhum. Para a resposta já vir **pronta para uso**, peça:\n\n- **Estrutura:** lista, tópicos, tabela, passos numerados, JSON.\n- **Tamanho:** "em 3 linhas", "até 100 palavras", "5 itens".\n- **Tom:** formal, amigável, técnico.\n- **Idioma e nível:** português, para iniciantes.\n- **Ordem:** "comece pela conclusão".\n\nPara programas, prefira **JSON** e diga os **campos** esperados. Se a resposta for lida por pessoas, **tópicos curtos** costumam ser mais úteis do que blocos de texto.',
    essencial:
      'Peça estrutura, tamanho, tom e idioma. Para programas, use JSON com campos definidos.',
    guiado:
      'Antes de enviar:\n1. Quem vai usar a resposta: pessoa ou programa?\n2. Escolha a estrutura (tópicos, tabela, JSON).\n3. Defina tamanho e tom.\n4. Mostre um exemplo do formato, se precisar.',
    tecnico:
      'Para saídas de máquina, descreva o **esquema** (campos e tipos) e mostre um exemplo. Muitas plataformas oferecem **modo JSON** ou **saída estruturada** com esquema, que reduz erros de formato. Mesmo assim, **valide** a saída no seu código: o modelo pode errar uma vírgula ou um campo. Pedir "somente o JSON, sem texto antes ou depois" evita ruído.',
  },
  analogia: {
    titulo: 'Entregar em embalagem certa',
    texto:
      'O mesmo conteúdo pode vir em uma caixa, uma sacola ou um envelope. Se a sua prateleira só aceita caixas, precisa avisar a embalagem na hora do pedido.',
    limites:
      'Formato rígido demais pode cortar nuances; use texto livre quando o raciocínio importar mais que a forma.',
  },
  demo: {
    titulo: 'Lendo uma resposta em JSON',
    instrucoes:
      'Execute: o código lê uma resposta em JSON e usa seus campos. Estrague o JSON de propósito (tire uma aspa) e veja a falha em um programa real.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const resposta = \'{"titulo": "Redes", "nivel": "iniciante", "topicos": 3}\';\nconst dados = JSON.parse(resposta);\nconsole.log(dados.titulo + " (" + dados.nivel + "): " + dados.topicos + " tópicos");',
    },
  },
  tecnica: {
    titulo: 'Receita para saída estruturada',
    texto:
      '1. Diga "responda somente com JSON válido".\n2. Liste os campos e os tipos.\n3. Mostre um exemplo.\n4. Valide com JSON.parse no seu código.\n5. Se falhar, peça correção ou tente de novo.',
  },
  diagrama: {
    titulo: 'Escolhendo o formato',
    nos: [
      { forma: 'inicio', texto: 'Quem vai usar a resposta?' },
      { forma: 'decisao', texto: 'É um programa?' },
      { forma: 'passo', texto: 'Programa: JSON com campos definidos' },
      { forma: 'fim', texto: 'Pessoa: tópicos curtos, com tamanho e tom' },
    ],
    descricao: 'O leitor define o formato.',
  },
  exemplo: {
    titulo: 'Pedido com formato definido',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Resuma o chamado abaixo.\nResponda somente com JSON válido neste formato:\n{"categoria": "rede|acesso|hardware", "urgencia": "baixa|media|alta"}',
    },
    comentarios: [
      { linha: 2, texto: '"Somente JSON" evita texto solto antes ou depois.' },
      { linha: 3, texto: 'O formato lista os campos e os valores permitidos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const r = '{"nota": 8}';\nconsole.log(JSON.parse(r).nota);`,
      ['8'],
      'JSON.parse transforma o texto em objeto e .nota lê o campo.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que validar o JSON recebido do modelo no seu código?',
      'Porque o modelo pode errar um campo ou uma vírgula',
      [
        [
          'Porque o JSON do modelo é sempre inválido por definição',
          'Em geral vem válido, mas pode falhar; validar é prudência.',
        ],
        [
          'Porque a validação deixa o modelo mais criativo na próxima resposta',
          'A validação roda no seu código e não muda o modelo.',
        ],
      ],
      'Nunca confie cegamente em saída gerada: valide antes de usar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const itens = "a, b, c".split(", ");\nconsole.log(itens.length);`,
      ['3'],
      'split quebra o texto em 3 partes.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual pedido de formato é o mais claro?',
      'Responda em 3 tópicos curtos, de até 10 palavras cada, em português',
      [
        [
          'Responda de um jeito organizado e fácil de ler para qualquer pessoa',
          'Vago: o que é "organizado"?',
        ],
        [
          'Seja breve e objetivo quando possível',
          'Sem número ou formato: cada resposta sairá diferente.',
        ],
      ],
      'Formato claro tem estrutura, quantidade, tamanho e idioma.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva formatoValido(resposta, maximo): devolva true se a resposta tiver no máximo "maximo" linhas não vazias e todas começarem com "- ". Caso contrário, false.',
    'function formatoValido(resposta, maximo) {\n  // seu código aqui\n}',
    'function formatoValido(resposta, maximo) {\n  const linhas = resposta.split("\\n").filter((l) => l.trim() !== "");\n  return linhas.length <= maximo && linhas.every((l) => l.startsWith("- "));\n}',
    'formatoValido',
    [
      { argumentos: ['- a\n- b', 3], esperado: true },
      { argumentos: ['- a\nb', 3], esperado: false },
      { argumentos: ['- a\n- b\n- c\n- d', 3], esperado: false },
    ],
    ['Quebre a resposta em linhas e ignore as vazias.', 'every confere se todas começam com "- ".'],
    'Validar o formato é a primeira linha de defesa em sistemas com IA.',
  ),
  rec: [
    associar(
      'Associe a necessidade ao formato.',
      [
        ['Resposta lida por um programa', 'JSON com campos definidos'],
        ['Resumo rápido para pessoas', 'Tópicos curtos'],
        ['Comparar opções', 'Tabela'],
        ['Instruções de uso', 'Passos numerados'],
      ],
      'O formato segue o uso da resposta.',
    ),
    completar(
      'Complete: para programas, peça a resposta em ___.',
      'Para ler a resposta em um programa, peça o formato ___.',
      [{ aceitas: ['json', 'JSON'], feedback: 'Formato de dados muito usado.' }],
      'JSON é fácil de processar por código.',
    ),
  ],
  explique: {
    enunciado:
      'Explique como pedir uma resposta estruturada para um programa e por que validar depois.',
    modelo:
      'Peço "somente JSON válido", listo os campos e tipos e mostro um exemplo. Depois valido com JSON.parse e confiro os campos no código, porque o modelo pode errar um detalhe do formato.',
    rubrica: [
      'Pediu JSON com campos definidos',
      'Citou exemplo ou esquema',
      'Explicou a validação no código',
    ],
  },
  resumo: [
    'Peça estrutura, tamanho, tom e idioma.',
    'Para programas, use JSON com campos definidos.',
    'Mostre um exemplo do formato.',
    'Valide a saída antes de usar.',
  ],
  cards: [
    ['Qual formato é bom para programas?', 'JSON com campos definidos.'],
    ['Como evitar texto solto no JSON?', 'Pedir "somente JSON válido".'],
    ['Por que validar a saída?', 'O modelo pode errar o formato.'],
    ['O que pedir além da estrutura?', 'Tamanho, tom e idioma.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: JSON.parse e validação de dados.',
      'Modelagem e Projeto de Bancos de Dados: campos e tipos definem a estrutura.',
      'Engenharia de Software: contratos de dados entre sistemas.',
    ],
    profissional: 'Saída estruturada transforma um chat em uma peça de automação confiável.',
  },
  extra: {
    contexto:
      'O mesmo conteúdo pode vir como parágrafo, lista, tabela ou JSON. Definir o **formato de saída** poupa retrabalho e permite usar a resposta direto (em um documento, planilha ou programa).',
    fundamentos:
      '**Peça o formato explicitamente**\n- **Listas** com marcadores ou numeradas (passos).\n- **Tabela** com colunas nomeadas.\n- **Tamanho:** "em 3 frases", "até 100 palavras", "5 tópicos".\n- **Estrutura:** títulos e seções ("Resumo / Riscos / Próximos passos").\n- **Tom e estilo:** formal, didático, direto.\n- **Formato de máquina:** JSON, CSV, Markdown.\n\n**Boas práticas**\n1. **Mostre um modelo** do formato desejado.\n2. Informe **o que fazer se faltar informação** ("use \'não informado\'").\n3. Para **processar por programa**, peça **somente** o formato (sem texto extra) e defina os campos.\n4. Peça **ordem** (do mais importante ao menos).\n5. Defina **idioma e nível** de linguagem.\n\n**Estruturar o raciocínio:** "Primeiro liste os fatos, depois conclua".\n\n**Erros comuns:** esquecer o formato; pedir "resumo" sem tamanho; JSON com explicações antes e depois que quebram o programa.\n\n**Verifique** sempre se o formato foi respeitado antes de usar.',
    casos:
      '**Caso 1 — ata.**\n"Resuma em: Decisões (lista), Responsáveis (tabela: nome, tarefa, prazo)."\n\n**Caso 2 — JSON.**\n"Responda apenas com JSON: {nome, categoria, urgencia}" para integrar a um sistema.\n\n**Caso 3 — sem tamanho.**\nPediu "resumo" e veio uma página; peça "em 3 frases".',
  },
});
