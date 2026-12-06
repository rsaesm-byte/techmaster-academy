import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe11 = montar({
  id: 'prompt.m03.a01',
  titulo: 'Saída estruturada e extração de dados',
  objetivo:
    'Extrair dados de textos livres em esquemas fixos, tratando campos ausentes e validando o resultado.',
  pre: ['prompt.m02.a05'],
  min: 30,
  diag: mc(
    'O texto não traz o e-mail do cliente. O que um bom prompt de extração deve pedir para esse campo?',
    'Que o campo venha como null, sem inventar um valor',
    [
      [
        'Que o modelo invente um e-mail plausível, para o campo não ficar vazio',
        'Inventar dados é o erro que a extração deve evitar.',
      ],
      [
        'Que o modelo desista e não devolva nenhum campo',
        'O esquema deve ser mantido, com null onde faltar a informação.',
      ],
    ],
    'Dado ausente deve ser sinalizado (null), nunca inventado.',
  ),
  simples: {
    titulo: 'Transformar texto livre em dados',
    texto:
      'Um uso muito valioso dos modelos é **extrair dados** de textos livres (e-mails, chamados, contratos) para um **esquema fixo**.\n\n```\nTexto: "Oi, sou a Ana, o ramal 4700 está mudo desde ontem."\nSaída: {"nome": "Ana", "problema": "ramal mudo", "email": null}\n```\n\n**Boas práticas:**\n- Liste os **campos** e os **tipos**.\n- Defina **valores permitidos** (listas fechadas) quando fizer sentido.\n- Diga o que fazer com **dados ausentes**: use `null`, não invente.\n- Peça **somente JSON**.\n- **Valide** no seu código antes de usar.\n\nVárias plataformas oferecem **saída estruturada** com esquema (tanto no ecossistema do Claude quanto no do ChatGPT), o que garante o formato. Ainda assim, **o conteúdo** precisa ser conferido.',
    essencial:
      'Defina campos e tipos, use null para o que faltar, peça só JSON e valide no código.',
    guiado:
      'Para extrair:\n1. Liste os campos e os tipos.\n2. Diga o que fazer quando o dado não existir.\n3. Dê um exemplo.\n4. Valide o resultado (campos obrigatórios e tipos).',
    tecnico:
      'Um **esquema JSON** (JSON Schema) descreve tipos, campos obrigatórios e enumerações. Com saída estruturada, o formato é garantido, mas os **valores** podem estar errados. Proteja a extração: valide enumerações, normalize datas, trate `null` e registre as falhas. Em volume, **meça a acurácia** por campo em um conjunto de textos de teste.',
  },
  analogia: {
    titulo: 'Preencher um formulário',
    texto:
      'Ler uma carta e preencher um formulário: onde o dado não existe, você deixa em branco em vez de inventar. O esquema é o formulário e o modelo é quem preenche.',
    limites:
      'O modelo pode preencher com confiança um campo que deveria ficar em branco; por isso, validar.',
  },
  demo: {
    titulo: 'Conferindo campos obrigatórios',
    instrucoes: 'Execute: o código confere uma extração. Apague um campo do objeto e veja o aviso.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const obrigatorios = ["nome", "problema"];\nconst extracao = { nome: "Ana", problema: "", email: null };\nconst faltando = obrigatorios.filter((c) => !extracao[c]);\nconsole.log(faltando.length === 0 ? "OK" : "Faltando: " + faltando.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Checklist de extração',
    texto:
      '- Campos, tipos e valores permitidos definidos.\n- Regra para dado ausente (null).\n- Um exemplo no prompt.\n- Validação no código.\n- Teste com textos reais e difíceis.',
  },
  diagrama: {
    titulo: 'Fluxo de extração',
    nos: [
      { forma: 'inicio', texto: 'Texto livre' },
      { forma: 'passo', texto: 'Prompt com esquema e regras' },
      { forma: 'passo', texto: 'Modelo devolve JSON' },
      { forma: 'fim', texto: 'Seu código valida e usa os dados' },
    ],
    descricao: 'A validação fecha o ciclo.',
  },
  exemplo: {
    titulo: 'Prompt de extração',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Extraia do chamado os campos abaixo. Use null se o dado não existir.\nResponda somente com JSON válido.\n{"nome": string, "problema": string, "urgencia": "baixa"|"media"|"alta"}',
    },
    comentarios: [
      { linha: 1, texto: 'Regra explícita para dados ausentes.' },
      { linha: 2, texto: 'Evita texto solto ao redor do JSON.' },
      { linha: 3, texto: 'Tipos e valores permitidos definidos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const d = JSON.parse('{"nome": "Ana", "idade": null}');\nconsole.log(d.idade === null);`,
      ['true'],
      'O campo idade vale null, então a comparação é verdadeira.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que usar valores permitidos (enumerações) em um campo como urgência?',
      'Para a saída ficar previsível e fácil de validar no código',
      [
        [
          'Para o modelo escrever textos mais longos e detalhados',
          'Enumerações limitam, não aumentam o texto.',
        ],
        [
          'Para dispensar qualquer validação depois da resposta',
          'Ainda é preciso validar: o modelo pode errar.',
        ],
      ],
      'Listas fechadas permitem conferir facilmente se o valor é válido.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const campos = ["nome", "email"];\nconst obj = { nome: "A" };\nconsole.log(campos.filter((c) => !(c in obj)).join(","));`,
      ['email'],
      'Só o campo email não existe no objeto.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Mesmo com saída estruturada garantindo o formato, o que ainda precisa ser conferido?',
      'O conteúdo: os valores podem estar errados',
      [
        [
          'Nada, pois o formato correto garante os valores corretos',
          'Formato correto não garante conteúdo correto.',
        ],
        [
          'Apenas o tamanho do arquivo de saída, em kilobytes',
          'O problema são os valores, não o tamanho.',
        ],
      ],
      'Formato válido não é o mesmo que dado correto.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva camposFaltando(obj, campos): devolva a lista dos campos que estão ausentes no objeto, ou valem null ou "" (texto vazio), na ordem de "campos".',
    'function camposFaltando(obj, campos) {\n  // seu código aqui\n}',
    'function camposFaltando(obj, campos) {\n  return campos.filter((c) => obj[c] === undefined || obj[c] === null || obj[c] === "");\n}',
    'camposFaltando',
    [
      { argumentos: [{ nome: 'Ana', email: null }, ['nome', 'email']], esperado: ['email'] },
      { argumentos: [{ nome: 'Ana', email: 'a@b' }, ['nome', 'email']], esperado: [] },
      { argumentos: [{}, ['x']], esperado: ['x'] },
    ],
    ['Use filter sobre a lista de campos.', 'Considere undefined, null e "" como faltando.'],
    'A validação de campos obrigatórios é a primeira checagem de qualquer extração.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Esquema', 'Descrição dos campos, tipos e valores permitidos'],
        ['null', 'Sinal de que o dado não existe no texto'],
        ['Enumeração', 'Lista fechada de valores válidos'],
        ['Saída estruturada', 'Formato garantido pela plataforma'],
      ],
      'Vocabulário de extração.',
    ),
    completar(
      'Complete: quando o dado não existe no texto, o campo deve ser ___.',
      'Para dado ausente, o campo deve valer ___, e não um valor inventado.',
      [{ aceitas: ['null'], feedback: 'O valor que indica ausência.' }],
      'Nunca invente o dado.',
    ),
  ],
  explique: {
    enunciado: 'Explique como montar uma extração confiável de dados de e-mails.',
    modelo:
      'Defino o esquema com campos, tipos e valores permitidos, digo para usar null quando o dado não existir, peço somente JSON e dou um exemplo. Depois valido no código (campos obrigatórios e valores) e testo com e-mails reais, medindo a acurácia por campo.',
    rubrica: [
      'Definiu esquema com campos e tipos',
      'Tratou dados ausentes com null',
      'Citou validação e testes',
    ],
  },
  resumo: [
    'Extração transforma texto livre em esquema fixo.',
    'Use null para o dado ausente, sem inventar.',
    'Defina campos, tipos e valores permitidos.',
    'Valide o formato e o conteúdo.',
  ],
  cards: [
    ['O que é extração de dados com IA?', 'Transformar texto livre em campos de um esquema.'],
    ['Como tratar dado ausente?', 'Com null, sem inventar.'],
    ['O que o formato garantido não garante?', 'Que os valores estejam corretos.'],
    ['Para que servem enumerações?', 'Para limitar e validar valores.'],
  ],
  conexoes: {
    disciplinas: [
      'Modelagem e Projeto de Bancos de Dados: o esquema lembra as colunas de uma tabela.',
      'SQL: dados extraídos podem alimentar uma tabela.',
      'JavaScript: JSON.parse e validação.',
    ],
    profissional:
      'Extrair dados de documentos e e-mails é um dos usos de IA que mais economiza trabalho manual.',
  },
  extra: {
    contexto:
      'Quando a resposta vai alimentar um programa, planilha ou banco de dados, ela precisa ter **estrutura previsível**. Saída estruturada (JSON, CSV) transforma a IA em uma peça confiável de um sistema.',
    fundamentos:
      '**Formatos:** JSON (campos nomeados), CSV, XML, Markdown com seções fixas.\n\n**Como pedir**\n1. Defina o **esquema:** campos, tipos e valores permitidos (`urgencia: "baixa" | "media" | "alta"`).\n2. Dê **um exemplo** do resultado.\n3. Diga "**responda somente com o JSON**, sem texto extra".\n4. Defina o que fazer com **dados ausentes** (`null` ou "não informado").\n5. Peça para **não inventar** valores.\n\n**Recursos das plataformas:** muitas APIs têm **modo JSON / saída estruturada** com esquema, que **garante** formato válido; prefira-os a depender só do prompt.\n\n**Validar sempre no código:** faça `parse`, confira campos e tipos, e **tente de novo** em caso de falha.\n\n**Cuidados**\n- Aspas e caracteres especiais quebram JSON: peça escape correto.\n- Listas longas podem ser cortadas por limite de tokens.\n- Mesmo estruturada, a saída pode ter **conteúdo errado**: valide as regras de negócio.\n\n**Boa prática:** nomes de campos claros e descrição de cada um no prompt.',
    casos:
      '**Caso 1 — extrair pedido.**\nDo texto do cliente: `{"produto":..., "quantidade":..., "prazo":...}`.\n\n**Caso 2 — texto extra.**\nA IA escreveu "Claro! Aqui está:" antes do JSON e o programa quebrou. Use "somente JSON" ou saída estruturada.\n\n**Caso 3 — valor inventado.**\nCampo faltando virou um telefone fictício. Exija `null`.',
  },
});
