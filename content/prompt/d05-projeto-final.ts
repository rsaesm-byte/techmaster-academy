import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe20 = montar({
  id: 'prompt.m04.a05',
  titulo: 'Projeto final: seu playbook de prompts',
  objetivo:
    'Reunir tudo em uma biblioteca de prompts reutilizáveis, portável entre Claude, ChatGPT e outros assistentes.',
  pre: ['prompt.m04.a04'],
  min: 35,
  diag: mc(
    'Você escreveu um bom prompt no ChatGPT e quer usá-lo no Claude. Qual é a atitude mais sensata?',
    'Reaproveitar o prompt, testar a resposta e ajustar o que mudar',
    [
      [
        'Descartar o prompt, pois cada assistente exige uma linguagem totalmente diferente',
        'Os princípios são os mesmos; em geral só pequenos ajustes são necessários.',
      ],
      [
        'Copiar e usar sem testar, pois o resultado será sempre idêntico',
        'Modelos diferentes respondem de formas diferentes: teste.',
      ],
    ],
    'Princípios portáteis, resultados a conferir.',
  ),
  simples: {
    titulo: 'Seu playbook pessoal',
    texto:
      'Depois de aprender a técnica, o diferencial é **organizar o que funciona**. Monte uma **biblioteca de prompts**: cada item com\n\n- **Nome** e **objetivo**.\n- **Template** com variáveis (`{texto}`, `{publico}`).\n- **Exemplo** de entrada e de saída boa.\n- **Casos de teste** e **versão**.\n- **Observações:** onde funcionou e onde falhou.\n\n**Portabilidade:** os princípios deste curso (clareza, contexto, exemplos, formato, verificação) valem para **Claude, ChatGPT e outros**. Os detalhes que mudam são os **nomes dos recursos** (instruções de projeto ou personalizadas, ferramentas, modos de raciocínio), os **limites** de contexto e **como cada um responde**. Teste o mesmo prompt nos dois e anote as diferenças.\n\n**Checklist final** antes de usar: tarefa clara, contexto suficiente, formato definido, restrições, exemplos quando necessário e plano de verificação.',
    essencial:
      'Guarde prompts como templates testados, com versão e observações. Os princípios valem em qualquer assistente: teste e ajuste ao trocar.',
    guiado:
      'Monte seu playbook:\n1. Escolha 5 tarefas que você repete.\n2. Escreva um template para cada.\n3. Teste em dois assistentes.\n4. Anote versão, resultados e ajustes.\n5. Revise a cada mês.',
    tecnico:
      'Para portabilidade, mantenha o prompt **separado do código** e use **seções com tags** (funcionam bem em vários modelos). Evite depender de recursos exclusivos de um produto sem um plano alternativo. Mantenha **testes** que rodem em qualquer modelo e compare **acurácia, custo e latência**. Revise os prompts quando surgirem **novos modelos**: o melhor prompt de hoje pode ser simplificado amanhã.',
  },
  analogia: {
    titulo: 'Caderno de receitas',
    texto:
      'Um bom cozinheiro mantém um caderno com receitas testadas, medidas e observações ("com forno a gás, 10 minutos a menos"). O seu playbook é esse caderno, e ele serve em qualquer cozinha, com pequenos ajustes de fogão.',
    limites: 'Receitas envelhecem: ingredientes e fornos mudam, assim como os modelos.',
  },
  demo: {
    titulo: 'Uma biblioteca de prompts',
    instrucoes:
      'Execute: o código lista os prompts da biblioteca com suas versões. Adicione um novo item.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const biblioteca = [\n  { nome: "resumo", versao: 2, testes: 12 },\n  { nome: "extrair-chamado", versao: 1, testes: 20 },\n  { nome: "revisar-codigo", versao: 3, testes: 8 },\n];\nfor (const p of biblioteca) {\n  console.log(p.nome + " (v" + p.versao + "): " + p.testes + " testes");\n}',
    },
  },
  tecnica: {
    titulo: 'Checklist final de um prompt',
    texto:
      '- Tarefa clara, com verbo.\n- Contexto e público definidos.\n- Formato, tamanho e tom pedidos.\n- Restrições positivas e mensuráveis.\n- Exemplos, quando o padrão é difícil de descrever.\n- Material delimitado e tratado como dado.\n- Plano de verificação e de testes.',
  },
  diagrama: {
    titulo: 'Do prompt ao playbook',
    nos: [
      { forma: 'inicio', texto: 'Tarefa que se repete' },
      { forma: 'passo', texto: 'Template com variáveis' },
      { forma: 'passo', texto: 'Testes em mais de um assistente' },
      { forma: 'fim', texto: 'Biblioteca versionada e revisada' },
    ],
    descricao: 'O que funciona vira patrimônio reutilizável.',
  },
  exemplo: {
    titulo: 'Uma ficha da biblioteca',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Nome: resumo-para-diretoria (v2)\nTemplate: Resuma <texto> em 3 tópicos de até 15 palavras,\n          para a diretoria, com tom neutro.\nTestes: 12 textos (3 difíceis)\nNotas: no assistente B, pedir "sem introdução" evita o preâmbulo.',
    },
    comentarios: [
      { linha: 1, texto: 'Nome e versão.' },
      { linha: 2, texto: 'Template com variável e restrições mensuráveis.' },
      { linha: 4, texto: 'Notas de portabilidade entre assistentes.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const lib = [{ nome: "resumo", versao: 2 }, { nome: "extrair", versao: 1 }];\nconsole.log(lib.map((p) => p.nome + "@" + p.versao).join(", "));`,
      ['resumo@2, extrair@1'],
      'map monta cada item como nome@versão e join une com vírgula e espaço.',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que muda, em geral, ao trocar de assistente de IA?',
      'Os nomes dos recursos, os limites e o estilo das respostas, não os princípios do prompt',
      [
        [
          'Todos os princípios de prompt, que passam a ser outros por completo a cada produto novo',
          'Clareza, contexto e formato continuam valendo.',
        ],
        [
          'Nada: todos os assistentes respondem exatamente da mesma forma',
          'Cada modelo tem um estilo e limites próprios.',
        ],
      ],
      'Princípios iguais, detalhes diferentes.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const lib = { resumo: { versao: 2 } };\nconsole.log(lib.resumo.versao + 1);`,
      ['3'],
      'A versão atual é 2; somando 1, dá 3.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual item NÃO deveria faltar na ficha de um prompt da biblioteca?',
      'Casos de teste e a versão do prompt',
      [
        [
          'Uma lista de todos os prompts que você já apagou',
          'Isso não ajuda a reutilizar o prompt.',
        ],
        ['Uma cópia das senhas usadas nos testes', 'Nunca guarde senhas nas fichas.'],
      ],
      'Teste e versão permitem confiar e evoluir o prompt.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva pontuarPrompt(prompt): conte quantos destes rótulos aparecem no texto: "Papel:", "Tarefa:", "Contexto:", "Formato:", "Restrições:". Devolva o total (de 0 a 5).',
    'function pontuarPrompt(prompt) {\n  // seu código aqui\n}',
    'function pontuarPrompt(prompt) {\n  const rotulos = ["Papel:", "Tarefa:", "Contexto:", "Formato:", "Restrições:"];\n  return rotulos.filter((r) => prompt.includes(r)).length;\n}',
    'pontuarPrompt',
    [
      { argumentos: ['Tarefa: x\nFormato: y'], esperado: 2 },
      { argumentos: [''], esperado: 0 },
      { argumentos: ['Papel: a Tarefa: b Contexto: c Formato: d Restrições: e'], esperado: 5 },
    ],
    ['Guarde os cinco rótulos em uma lista.', 'filter e includes contam quantos aparecem.'],
    'Um verificador de checklist é um bom primeiro item para a sua biblioteca.',
  ),
  rec: [
    associar(
      'Associe o item da ficha ao seu papel.',
      [
        ['Template', 'Prompt reutilizável com variáveis'],
        ['Casos de teste', 'Verificam se o prompt funciona'],
        ['Versão', 'Indica qual revisão está em uso'],
        ['Notas', 'Registram ajustes por assistente'],
      ],
      'Os itens de uma ficha de biblioteca.',
    ),
    completar(
      'Complete: os princípios de prompt valem para Claude, ChatGPT e outros; o que muda são os ___ dos recursos e dos limites.',
      'Ao trocar de assistente, mudam os nomes dos ___ e os limites, mas os princípios continuam.',
      [{ aceitas: ['recursos'], feedback: 'Funções específicas de cada produto.' }],
      'Princípios portáteis.',
    ),
  ],
  explique: {
    enunciado:
      'Descreva como você organizaria seu playbook de prompts e como testaria em dois assistentes.',
    modelo:
      'Criaria uma biblioteca com uma ficha por tarefa: nome, template com variáveis, exemplos, casos de teste, versão e notas. Testaria o mesmo template e os mesmos casos em dois assistentes, compararia qualidade, custo e estilo, anotaria os ajustes necessários e revisaria a biblioteca a cada novo modelo.',
    rubrica: [
      'Descreveu a ficha (template, testes, versão, notas)',
      'Testou nos dois assistentes com os mesmos casos',
      'Citou comparação, anotações ou revisão periódica',
    ],
  },
  resumo: [
    'Guarde prompts como templates testados e versionados.',
    'Princípios valem em qualquer assistente: teste ao trocar.',
    'Anote ajustes por assistente.',
    'Use o checklist final antes de usar um prompt.',
  ],
  cards: [
    ['O que tem a ficha de um prompt?', 'Nome, template, exemplos, testes, versão e notas.'],
    ['O que muda ao trocar de assistente?', 'Recursos, limites e estilo, não os princípios.'],
    ['Por que testar nos dois?', 'Cada modelo responde de um jeito.'],
    ['Quando revisar o playbook?', 'Ao surgirem novos modelos ou falhas.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: bibliotecas reutilizáveis, versionamento e testes.',
      'Inteligência Artificial: acompanhar a evolução dos modelos.',
      'Python: automatizar a execução do playbook.',
    ],
    profissional:
      'Um playbook bem cuidado é um portfólio: mostra método e economiza horas em qualquer função.',
  },
  extra: {
    contexto:
      'O projeto final reúne tudo em um **playbook**: um guia reutilizável de prompts, padrões e avaliações para você ou sua equipe. É a prova de que você domina a engenharia de prompts.',
    fundamentos:
      '**O que é um playbook:** documento vivo com os **melhores padrões** para tarefas recorrentes.\n\n**Estrutura sugerida**\n1. **Princípios:** clareza, contexto, formato, exemplos, iteração.\n2. **Biblioteca de prompts:** para cada caso (resumo, e-mail, extração, código, análise): objetivo, prompt-modelo, exemplo de entrada/saída, **quando usar/evitar**.\n3. **Prompts de sistema** padrão por tipo de assistente.\n4. **Padrões de formato** (JSON, tabelas).\n5. **Avaliação:** casos de teste e critérios de qualidade.\n6. **Segurança e privacidade:** o que **nunca** enviar; defesa contra injeção; LGPD.\n7. **Boas práticas de verificação** (fatos, números, fontes).\n8. **Custos e parâmetros** recomendados.\n9. **Versionamento** e responsável pela manutenção.\n\n**Como construir**\n- Comece com 5 a 10 tarefas reais suas.\n- Para cada uma: escreva, **teste em 5+ casos**, refine, documente.\n- Peça a um colega para **usar sem ajuda**; ajuste onde travar.\n\n**Pronto quando:** outra pessoa consegue obter bons resultados seguindo apenas o playbook.',
    casos:
      '**Caso 1 — equipe de suporte.**\nPrompts de resposta a clientes, com tom e política, testados em 30 chamados reais.\n\n**Caso 2 — pessoal.**\nBiblioteca para estudar: resumir aula, criar quiz, explicar com analogia.\n\n**Caso 3 — manutenção.**\nUm modelo novo muda o comportamento; rodar os testes do playbook mostra o que ajustar.',
  },
});
