import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia11 = montar({
  id: 'ia.m03.a01',
  titulo: 'Escrita e comunicação com IA',
  objetivo:
    'Usar assistentes para redigir, revisar e adaptar textos mantendo sua voz e a responsabilidade pelo conteúdo.',
  pre: ['ia.m02.a05'],
  min: 25,
  diag: mc(
    'Qual é a melhor forma de usar a IA para escrever um e-mail importante?',
    'Dar contexto e objetivo, pedir um rascunho e revisar antes de enviar',
    [
      [
        'Pedir o e-mail pronto sem contexto e enviar exatamente como veio',
        'Sem contexto o texto sai genérico, e sem revisão você assume erros.',
      ],
      [
        'Evitar a IA, pois qualquer texto gerado tem aparência artificial',
        'Com bom contexto e revisão, o resultado pode ser ótimo.',
      ],
    ],
    'A IA redige; você decide e responde pelo texto.',
    0,
  ),
  simples: {
    titulo: 'Rascunho com a IA, decisão sua',
    texto:
      'Assistentes são ótimos para **rascunhar, reescrever, resumir e adaptar o tom** de textos.\n\n**Receita:**\n1. Diga **quem lê** e **o objetivo** do texto.\n2. Informe **tom** (formal, direto, acolhedor) e **tamanho**.\n3. Cole **fatos reais** (datas, valores, nomes) para ela não inventar.\n4. Peça **duas versões** e escolha.\n5. **Revise**: fatos, nomes, números e o que você realmente quer dizer.\n\n**Usos comuns:** e-mails, atas de reunião, respostas a chamados, posts, documentação e tradução com ajuste de tom.\n\n**Cuidados:** não envie dados sigilosos, não deixe a IA inventar fatos e **mantenha a sua voz**: mostre exemplos de textos seus e peça para imitar o estilo.',
    essencial:
      'Dê contexto, objetivo, tom e fatos reais. Peça versões, escolha e revise. Você responde pelo texto.',
    guiado:
      'Antes de pedir:\n1. Quem lê?\n2. Qual é o objetivo?\n3. Quais fatos são obrigatórios?\n4. Qual tom e qual tamanho?',
    tecnico:
      'Modelos geram texto **plausível**, não necessariamente verdadeiro; por isso **fatos devem vir do prompt**. Exemplos do seu estilo funcionam como **few-shot** para imitar a voz. Em textos longos, trabalhe por **seções** para manter o controle. Para tradução, peça **glossário** e confirme termos técnicos. Ferramentas de "detecção de IA" são **pouco confiáveis**; a responsabilidade pelo conteúdo é de quem assina.',
  },
  analogia: {
    titulo: 'Redator assistente',
    texto:
      'Um redator júnior prepara a primeira versão a partir do seu briefing. Quanto melhor o briefing, melhor o rascunho. Você ajusta e assina.',
    limites:
      'O redator júnior sabe o que viveu; o modelo só sabe o que está no prompt e no treino.',
  },
  demo: {
    titulo: 'Limite de tamanho',
    instrucoes:
      'Execute: a função confere se uma mensagem cabe em um limite de caracteres. Troque o texto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function dentroDoLimite(texto, limite) {\n  return texto.length <= limite;\n}\nconsole.log(dentroDoLimite("Olá, equipe!", 20));\nconsole.log(dentroDoLimite("Texto bem longo para o limite", 10));',
    },
  },
  tecnica: {
    titulo: 'Briefing de texto',
    texto:
      '- Público e objetivo.\n- Tom e tamanho.\n- Fatos obrigatórios.\n- O que evitar.\n- Exemplo do seu estilo.',
  },
  diagrama: {
    titulo: 'Do briefing ao envio',
    nos: [
      { forma: 'inicio', texto: 'Escrever o briefing' },
      { forma: 'passo', texto: 'Pedir duas versões' },
      { forma: 'passo', texto: 'Escolher e ajustar' },
      { forma: 'fim', texto: 'Revisar fatos e enviar' },
    ],
    descricao: 'O ciclo termina com a sua revisão.',
  },
  exemplo: {
    titulo: 'Briefing de e-mail',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Escreva um e-mail para a diretoria, tom formal e direto, até 120 palavras.\n Objetivo: pedir aprovação da troca de 20 notebooks.\n Fatos: custo R$ 80 mil, entrega em 30 dias.\n Dê duas versões."',
    },
    comentarios: [
      { linha: 1, texto: 'Público, tom e tamanho.' },
      { linha: 2, texto: 'Objetivo claro.' },
      { linha: 3, texto: 'Fatos reais, para não inventar.' },
      { linha: 4, texto: 'Duas versões para escolher.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log("Olá".length <= 3);',
      ['true'],
      '"Olá" tem 3 caracteres, então 3 <= 3 é true.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que colar fatos reais no pedido de um e-mail?',
      'Para o modelo não inventar datas, valores ou nomes',
      [
        [
          'Para o e-mail ficar sempre maior do que o limite pedido',
          'Fatos não servem para aumentar o texto.',
        ],
        [
          'Para o modelo traduzir o e-mail para outro idioma sozinho',
          'Tradução é outro pedido; fatos evitam invenção.',
        ],
      ],
      'Dados reais reduzem alucinação.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("abcde".length > 4);',
      ['true'],
      '5 é maior que 4.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Quem responde pelo conteúdo de um texto escrito com ajuda da IA?',
      'Quem assina e envia o texto, e responde por ele',
      [
        [
          'O modelo, pois foi quem gerou todas as palavras do texto',
          'O modelo não responde por nada.',
        ],
        [
          'A empresa que criou o assistente, em qualquer situação',
          'A responsabilidade sobre o uso é de quem usa.',
        ],
      ],
      'A responsabilidade é de quem publica.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva dentroDoLimite(texto, limite): devolva true se o texto tiver no máximo "limite" caracteres e false caso contrário.',
    'function dentroDoLimite(texto, limite) {\n  // seu código aqui\n}',
    'function dentroDoLimite(texto, limite) {\n  return texto.length <= limite;\n}',
    'dentroDoLimite',
    [
      { argumentos: ['abc', 3], esperado: true },
      { argumentos: ['abcd', 3], esperado: false },
      { argumentos: ['', 0], esperado: true },
    ],
    ['length dá o tamanho do texto.', 'Compare com o limite usando <=.'],
    'Controlar tamanho é o primeiro passo para adaptar textos a canais.',
  ),
  rec: [
    associar(
      'Associe o elemento do briefing à função.',
      [
        ['Público', 'Define linguagem e nível de detalhe'],
        ['Fatos obrigatórios', 'Evitam invenções do modelo'],
        ['Exemplo do seu estilo', 'Ajuda a manter a sua voz'],
        ['Revisão final', 'Garante a sua responsabilidade'],
      ],
      'Elementos de um bom briefing.',
    ),
    completar(
      'Complete: fatos devem vir do ___ para a IA não inventar.',
      'Os fatos devem vir do ___ para a IA não inventar dados.',
      [
        {
          aceitas: ['prompt', 'pedido'],
          feedback: 'O que não está no prompt, o modelo pode inventar.',
        },
      ],
      'Contexto real evita invenção.',
    ),
  ],
  explique: {
    enunciado: 'Explique como usar a IA para escrever um e-mail sem perder a sua voz.',
    modelo:
      'Faço um briefing com público, objetivo, tom, tamanho e fatos reais, mostro um exemplo do meu estilo, peço duas versões, escolho e ajusto, e reviso fatos e nomes antes de enviar, pois eu respondo pelo texto.',
    rubrica: [
      'Citou briefing com público e objetivo',
      'Citou fatos reais ou exemplo de estilo',
      'Citou revisão final',
    ],
  },
  resumo: [
    'Dê público, objetivo, tom, tamanho e fatos reais.',
    'Peça versões e escolha.',
    'Mostre exemplos do seu estilo.',
    'Revise: você responde pelo texto.',
  ],
  cards: [
    ['Receita de escrita?', 'Briefing, versões, escolha e revisão.'],
    ['Como evitar invenções?', 'Colar os fatos no prompt.'],
    ['Como manter a sua voz?', 'Dar exemplos do seu estilo.'],
    ['Quem responde?', 'Quem assina o texto.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: clareza e exemplos aplicados ao texto.',
      'UX/UI Design: tom e clareza na comunicação com o usuário.',
      'Engenharia de Software: documentação e mensagens de commit.',
    ],
    profissional: 'Textos claros e rápidos são uma vantagem em qualquer carreira de tecnologia.',
  },
  extra: {
    contexto:
      'Escrever é onde a IA mais poupa tempo: rascunhos, revisão, resumos, e-mails. O segredo é dar à IA **o seu contexto e a sua voz**, e depois revisar.',
    fundamentos:
      '**Fluxo de escrita com IA**\n1. **Briefing:** objetivo, público, tom, tamanho, o que não pode faltar.\n2. **Rascunho** da IA (ou o seu).\n3. **Refinar:** "mais direto", "corte 30%", "troque jargão por linguagem simples".\n4. **Revisar você mesmo:** fatos, nomes, números e a sua voz.\n\n**Usos**\n- Estruturar (tópicos antes do texto), **reescrever**, resumir, traduzir, corrigir gramática, adaptar tom (formal/informal), gerar variações de títulos.\n\n**Manter a sua voz:** cole **um texto seu** e peça "escreva neste estilo"; descreva o tom.\n\n**Cuidados**\n- **Texto genérico:** sem contexto, sai "cara de IA" (clichês). Dê detalhes específicos.\n- **Fatos inventados:** confira.\n- **Dados sensíveis:** não cole informações confidenciais.\n- **Responsabilidade:** o texto enviado é seu.\n\n**Prompt modelo:** "Você vai me ajudar a escrever [tipo] para [público]. Objetivo: [x]. Tom: [y]. Inclua: [pontos]. Tamanho: [n]. Primeiro faça 3 perguntas se faltar informação."',
    casos:
      '**Caso 1 — e-mail difícil.**\nInforme a situação e o resultado desejado; peça duas versões (firme e cordial) e escolha.\n\n**Caso 2 — resumo.**\nCole a ata e peça "5 decisões e responsáveis, em lista".\n\n**Caso 3 — texto sem personalidade.**\nAcrescente um exemplo real seu e peça para manter o estilo.',
  },
});
