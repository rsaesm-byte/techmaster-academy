import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia08 = montar({
  id: 'ia.m02.a03',
  titulo: 'Arquivos, imagens e dados: use com cuidado',
  objetivo: 'Anexar documentos e imagens aos assistentes com eficiência e proteger dados pessoais.',
  pre: ['ia.m02.a02'],
  min: 25,
  diag: mc(
    'Antes de anexar uma planilha com dados de clientes a um assistente, o que fazer?',
    'Remover ou mascarar dados pessoais e checar a política da empresa',
    [
      [
        'Anexar direto, pois o assistente apaga os dados depois da resposta',
        'Não há garantia desse tipo: leia a política de dados do serviço.',
      ],
      [
        'Anexar e pedir ao assistente que prometa não guardar nada do conteúdo',
        'Promessas do modelo não são controle de privacidade.',
      ],
    ],
    'Proteja dados pessoais antes de enviar.',
    0,
  ),
  simples: {
    titulo: 'Seus arquivos viram contexto',
    texto:
      'Os assistentes aceitam **PDFs, documentos, planilhas e imagens**. O conteúdo vira **contexto** da conversa, e você pode pedir resumos, extração de dados, explicações de gráficos e mais.\n\n**Boas práticas:**\n- Diga **o que fazer** com o arquivo e **o formato** da resposta.\n- Peça **trechos citados** ou números de página.\n- Para planilhas grandes, peça **análises específicas** e confira as contas.\n- Em imagens, descreva o objetivo ("leia o texto", "explique o gráfico").\n\n**Cuidados:**\n- **Dados pessoais** (CPF, e-mail, saúde) e **segredos** (senhas, chaves) não devem ir sem necessidade.\n- Na empresa, siga a **política de uso de IA** e use contas aprovadas.\n- **Mascare** o que for possível antes de anexar.\n- Leitura de imagem e de PDF escaneado pode **errar**: confira números e nomes.',
    essencial:
      'Anexe e diga o que fazer, peça trechos citados e confira números. Proteja dados pessoais e siga a política da empresa.',
    guiado:
      'Antes de anexar:\n1. Tem dado pessoal ou segredo? Mascare.\n2. A política da empresa permite?\n3. Diga a tarefa e o formato.\n4. Confira a resposta no arquivo original.',
    tecnico:
      'O conteúdo anexado ocupa a **janela de contexto**; arquivos muito grandes podem ser cortados ou resumidos. Planilhas e PDFs podem passar por **extração de texto**, e tabelas complexas perdem estrutura. A **política de dados** define se as conversas são usadas para melhorar modelos; contas corporativas costumam ter controles específicos. A **minimização de dados** (enviar só o necessário) é um princípio da **LGPD**.',
  },
  analogia: {
    titulo: 'Entregar documentos a um terceiro',
    texto:
      'Antes de entregar uma pasta a um prestador, você tira o que não é necessário e confirma o contrato de confidencialidade. Com um assistente de IA vale o mesmo cuidado.',
    limites:
      'Um prestador assina contrato; com ferramentas de IA, o que vale é a política do serviço.',
  },
  demo: {
    titulo: 'Mascarando e-mails antes de enviar',
    instrucoes: 'Execute: o código troca e-mails por "[email]". Teste com outros textos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function mascararEmail(texto) {\n  return texto.replace(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, "[email]");\n}\nconsole.log(mascararEmail("Fale com ana@empresa.com ou joao@x.org"));',
    },
  },
  tecnica: {
    titulo: 'Checklist antes de anexar',
    texto:
      '- Dado pessoal ou sigiloso removido ou mascarado.\n- Conta e ferramenta aprovadas pela empresa.\n- Tarefa e formato definidos.\n- Plano para conferir números e citações.',
  },
  diagrama: {
    titulo: 'Anexando com segurança',
    nos: [
      { forma: 'inicio', texto: 'Arquivo a analisar' },
      { forma: 'passo', texto: 'Mascarar dados pessoais' },
      { forma: 'passo', texto: 'Pedir tarefa, formato e citações' },
      { forma: 'fim', texto: 'Conferir a resposta no original' },
    ],
    descricao: 'Segurança antes, conferência depois.',
  },
  exemplo: {
    titulo: 'Pedido com arquivo',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Anexo: contrato.pdf (dados pessoais mascarados)\n"Liste as multas por atraso, com o número da página de cada uma,\n em uma tabela de duas colunas: cláusula e valor."',
    },
    comentarios: [
      { linha: 1, texto: 'Arquivo já sem dados pessoais.' },
      { linha: 2, texto: 'Pede página citada, o que facilita conferir.' },
      { linha: 3, texto: 'Formato definido: tabela de duas colunas.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log("a@b.com".includes("@"));',
      ['true'],
      'O texto contém "@".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que pedir o número da página ao resumir um PDF?',
      'Para conferir a informação no documento original',
      [
        [
          'Para o modelo ler o PDF mais devagar e com mais atenção',
          'O número da página serve à sua conferência.',
        ],
        [
          'Para o arquivo ser apagado do serviço depois da resposta',
          'Citação de página não apaga dados.',
        ],
      ],
      'Citação conferível reduz erros.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("ana@x.com".split("@")[1]);',
      ['x.com'],
      'split divide no "@"; a posição 1 é o domínio.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual dado NÃO deve ser enviado a um assistente sem necessidade e autorização?',
      'Senhas, chaves de acesso e dados pessoais de clientes',
      [
        [
          'O texto de um e-mail público que você quer traduzir',
          'É conteúdo público, sem dados sensíveis.',
        ],
        ['Uma lista de ideias para o nome de um evento aberto', 'Não há dados sensíveis.'],
      ],
      'Segredos e dados pessoais exigem proteção.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva mascararEmail(texto): troque cada e-mail do texto por "[email]". Use uma expressão regular global.',
    'function mascararEmail(texto) {\n  // seu código aqui\n}',
    'function mascararEmail(texto) {\n  return texto.replace(/[\\w.+-]+@[\\w-]+\\.[\\w.]+/g, "[email]");\n}',
    'mascararEmail',
    [
      { argumentos: ['fale com ana@x.com agora'], esperado: 'fale com [email] agora' },
      { argumentos: ['sem email'], esperado: 'sem email' },
      { argumentos: ['a@b.co e c@d.org'], esperado: '[email] e [email]' },
    ],
    ['replace aceita uma expressão regular.', 'Use a flag g para trocar todos.'],
    'Mascarar dados antes de enviar é uma prática básica de privacidade.',
  ),
  rec: [
    associar(
      'Associe a prática ao motivo.',
      [
        ['Mascarar dados', 'Reduzir a exposição de dados pessoais'],
        ['Pedir página citada', 'Facilitar a conferência'],
        ['Política de uso de IA', 'Definir o que pode ser enviado'],
        ['Minimização', 'Enviar só o necessário'],
      ],
      'Práticas de uso seguro.',
    ),
    completar(
      'Complete: enviar só o necessário é a ___ de dados.',
      'Enviar apenas o necessário é a ___ de dados, princípio da LGPD.',
      [{ aceitas: ['minimização', 'minimizacao'], feedback: 'Menos dados, menos risco.' }],
      'Um princípio de proteção de dados.',
    ),
  ],
  explique: {
    enunciado: 'Descreva como anexar um contrato com segurança e obter uma análise conferível.',
    modelo:
      'Mascaro os dados pessoais, confirmo que a política da empresa permite, anexo o arquivo, digo a tarefa e o formato, peço o número da página de cada informação e depois confiro no original.',
    rubrica: [
      'Citou mascarar dados ou política da empresa',
      'Definiu tarefa e formato',
      'Citou citação de página e conferência',
    ],
  },
  resumo: [
    'Anexos viram contexto da conversa.',
    'Peça tarefa, formato e páginas citadas.',
    'Mascare dados pessoais e siga a política da empresa.',
    'Confira números e nomes no original.',
  ],
  cards: [
    ['O que fazer antes de anexar?', 'Mascarar dados e checar a política.'],
    ['Por que pedir página citada?', 'Para conferir no original.'],
    ['O que é minimização?', 'Enviar só o necessário.'],
    ['Leitura de imagem é perfeita?', 'Não: confira.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos de Cibersegurança: proteção de dados e confidencialidade.',
      'JavaScript: expressões regulares para mascarar textos.',
      'Modelagem e Projeto de Bancos de Dados: dados pessoais e sensíveis.',
    ],
    profissional: 'Quem protege dados ao usar IA ganha a confiança da empresa e dos clientes.',
  },
  extra: {
    contexto:
      'Assistentes modernos entendem **arquivos, imagens e planilhas**, não só texto. Isso permite resumir um PDF, ler um gráfico ou analisar dados, mas pede cuidado com privacidade e com a conferência dos números.',
    fundamentos:
      '**O que se pode enviar:** documentos (PDF, Word), imagens (foto, print, gráfico), planilhas/CSV, às vezes áudio.\n\n**Usos**\n- **Documentos:** resumir, extrair pontos, comparar versões, responder perguntas sobre o conteúdo.\n- **Imagens:** descrever, ler texto da imagem (OCR), interpretar gráficos e telas de erro.\n- **Dados:** limpar, calcular, gerar gráficos (com ferramenta de análise/código).\n\n**Boas práticas**\n1. Diga **o que quer** do arquivo e **o formato** da resposta.\n2. Peça para **citar o trecho/página** de onde tirou a informação (facilita conferir).\n3. Para planilhas, **confira os cálculos** (por amostragem ou refazendo); peça para mostrar o método.\n4. Em imagens, forneça **boa qualidade** e contexto.\n5. Arquivos muito longos podem ser **truncados**: divida ou peça por seções.\n\n**Privacidade:** não envie documentos com dados pessoais, financeiros ou sigilosos sem saber a política da ferramenta; anonimize quando possível.\n\n**Limites:** pode **ler mal** tabelas complexas e gráficos pequenos; erros numéricos acontecem.',
    casos:
      '**Caso 1 — contrato.**\n"Liste prazos e multas, citando a cláusula." Depois confira nas cláusulas.\n\n**Caso 2 — print de erro.**\nEnvie a captura da mensagem e diga o que tentava fazer.\n\n**Caso 3 — planilha.**\nPeça a média por mês e confira um mês manualmente.',
  },
});
