import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia17 = montar({
  id: 'ia.m04.a02',
  titulo: 'Prompt, RAG, fine-tuning ou agentes?',
  objetivo: 'Escolher a técnica certa para cada necessidade e entender o que cada uma custa.',
  pre: ['ia.m04.a01'],
  min: 30,
  diag: mc(
    'Sua empresa tem manuais que mudam toda semana. Qual técnica combina mais?',
    'RAG, buscando nos manuais atualizados na hora da pergunta',
    [
      [
        'Fine-tuning a cada semana para o modelo decorar os manuais novos',
        'É caro e lento para conteúdo que muda sempre.',
      ],
      [
        'Apenas um prompt com os manuais antigos colados e sem atualização',
        'Conteúdo antigo gera respostas desatualizadas.',
      ],
    ],
    'Para conhecimento que muda, RAG costuma ser a escolha.',
    0,
  ),
  simples: {
    titulo: 'A ferramenta certa para cada problema',
    texto:
      'Da mais simples para a mais complexa:\n\n1. **Prompt melhor:** instruções, exemplos e formato. Barato e rápido; resolve muita coisa.\n2. **RAG:** busca documentos atualizados e os coloca no contexto. Ideal para **conhecimento que muda** e para citar fontes.\n3. **Fine-tuning:** treina o modelo com exemplos para um **estilo, formato ou tarefa** específicos. Bom para comportamento consistente; **não é a melhor forma de ensinar fatos novos**.\n4. **Agentes:** o modelo usa **ferramentas** e executa **várias etapas** para atingir um objetivo. Poderoso, mas exige **limites, logs e revisão**.\n\n**Regra:** comece pelo prompt, depois RAG, e só então considere fine-tuning ou agentes. Combine quando fizer sentido (um agente pode usar RAG).\n\nOs recursos de cada produto mudam: verifique o que o seu fornecedor oferece.',
    essencial:
      'Prompt primeiro, RAG para conhecimento atualizado, fine-tuning para estilo e tarefa, agentes para ações em várias etapas.',
    guiado:
      'Perguntas-guia:\n1. O conhecimento muda? RAG.\n2. Preciso de estilo ou formato fixos? Fine-tuning.\n3. Preciso agir em sistemas? Agente.\n4. O prompt já resolve? Fique nele.',
    tecnico:
      'RAG usa **embeddings** e um **índice vetorial**; a qualidade depende da **divisão em trechos**, da busca e do **prompt de síntese**. Fine-tuning exige **dados rotulados**, **avaliação** e manutenção a cada nova versão do modelo base. Agentes combinam **planejamento, memória e ferramentas**; riscos incluem **laços infinitos**, custo e **ações indevidas**, tratados com **permissões mínimas**, aprovações e **limites de passos**.',
  },
  analogia: {
    titulo: 'Aprender uma tarefa no trabalho',
    texto:
      'Para uma dúvida simples, você lê as instruções (prompt). Para fatos que mudam, consulta o manual atual (RAG). Para uma habilidade nova, faz treinamento (fine-tuning). Para uma missão, age com autonomia e ferramentas (agente).',
    limites: 'Pessoas aprendem sem reiniciar; modelos precisam de novo treino ou de novo contexto.',
  },
  demo: {
    titulo: 'Escolhendo a técnica',
    instrucoes: 'Execute: regras simples sugerem a técnica. Mude os valores do objeto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function escolher(n) {\n  if (n.acoes) return "agente";\n  if (n.conhecimentoMuda) return "rag";\n  if (n.estiloFixo) return "fine-tuning";\n  return "prompt";\n}\nconsole.log(escolher({ conhecimentoMuda: true }));\nconsole.log(escolher({}));',
    },
  },
  tecnica: {
    titulo: 'Custos e riscos',
    texto:
      '- Prompt: barato, limite de contexto.\n- RAG: infraestrutura de busca e qualidade dos documentos.\n- Fine-tuning: dados, treino e manutenção.\n- Agente: custo, ações indevidas e supervisão.',
  },
  diagrama: {
    titulo: 'Escada de complexidade',
    nos: [
      { forma: 'inicio', texto: 'Melhorar o prompt' },
      { forma: 'decisao', texto: 'Falta conhecimento atualizado?' },
      { forma: 'passo', texto: 'Sim: RAG' },
      { forma: 'fim', texto: 'Estilo fixo ou ações: fine-tuning ou agente' },
    ],
    descricao: 'Suba só quando precisar.',
  },
  exemplo: {
    titulo: 'Quatro necessidades',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '1. "Respostas mais claras" -> prompt\n2. "Política que muda sempre" -> RAG\n3. "Sempre no tom da marca" -> fine-tuning\n4. "Abrir chamado e avisar a equipe" -> agente',
    },
    comentarios: [
      { linha: 1, texto: 'Instrução resolve.' },
      { linha: 2, texto: 'Conhecimento atualizado.' },
      { linha: 3, texto: 'Estilo consistente.' },
      { linha: 4, texto: 'Ação em sistemas.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const n = { acoes: false, conhecimentoMuda: true };\nconsole.log(n.acoes ? "agente" : n.conhecimentoMuda ? "rag" : "prompt");',
      ['rag'],
      'acoes é falso e conhecimentoMuda é verdadeiro.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Fine-tuning é a melhor forma de ensinar fatos novos e atuais?',
      'Não: para fatos que mudam, RAG costuma ser melhor',
      [
        ['Sim: basta treinar uma vez e o modelo nunca mais erra', 'Treino não elimina erros.'],
        ['Sim: é sempre mais barato do que consultar documentos', 'Em geral é mais caro.'],
      ],
      'RAG para fatos, fine-tuning para comportamento.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log({ a: 1 }.b ? "x" : "prompt");',
      ['prompt'],
      'b não existe (undefined), então vale "prompt".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual cuidado é essencial com agentes que usam ferramentas?',
      'Dar permissões mínimas, limitar passos e registrar o que fazem',
      [
        [
          'Dar acesso total para eles não pedirem aprovação em nada',
          'Acesso total aumenta o risco.',
        ],
        [
          'Desligar os logs para o sistema responder um pouco mais rápido',
          'Sem logs não há auditoria.',
        ],
      ],
      'Autonomia exige controle.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva escolherTecnica({acoes, conhecimentoMuda, estiloFixo}): se acoes for verdadeiro devolva "agente"; senão, se conhecimentoMuda, "rag"; senão, se estiloFixo, "fine-tuning"; caso contrário "prompt".',
    'function escolherTecnica(n) {\n  // seu código aqui\n}',
    'function escolherTecnica(n) {\n  if (n.acoes) return "agente";\n  if (n.conhecimentoMuda) return "rag";\n  if (n.estiloFixo) return "fine-tuning";\n  return "prompt";\n}',
    'escolherTecnica',
    [
      { argumentos: [{ acoes: true }], esperado: 'agente' },
      { argumentos: [{ conhecimentoMuda: true }], esperado: 'rag' },
      { argumentos: [{ estiloFixo: true }], esperado: 'fine-tuning' },
      { argumentos: [{}], esperado: 'prompt' },
    ],
    ['Teste na ordem: ações, conhecimento, estilo.', 'Se nada se aplicar, devolva "prompt".'],
    'A ordem reflete a escada de complexidade.',
  ),
  rec: [
    associar(
      'Associe a necessidade à técnica.',
      [
        ['Conhecimento que muda', 'RAG'],
        ['Estilo e formato fixos', 'Fine-tuning'],
        ['Ações em várias etapas', 'Agente'],
        ['Instruções e exemplos', 'Prompt melhor'],
      ],
      'Necessidades e técnicas.',
    ),
    completar(
      'Complete: o RAG busca documentos e os coloca no ___ do modelo.',
      'O RAG busca documentos e os coloca no ___ do modelo.',
      [{ aceitas: ['contexto'], feedback: 'A janela de contexto recebe o material.' }],
      'O modelo responde usando esse contexto.',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar RAG e quando usar fine-tuning.',
    modelo:
      'Uso RAG quando o conhecimento muda ou preciso citar fontes, buscando documentos atualizados na hora. Uso fine-tuning quando quero um estilo, formato ou tarefa consistentes, e não para ensinar fatos novos.',
    rubrica: [
      'Associou RAG a conhecimento atualizado',
      'Associou fine-tuning a estilo ou tarefa',
      'Distinguiu fatos de comportamento',
    ],
  },
  resumo: [
    'Comece pelo prompt.',
    'RAG para conhecimento que muda.',
    'Fine-tuning para estilo e tarefa.',
    'Agentes exigem limites e supervisão.',
  ],
  cards: [
    ['Quando RAG?', 'Conhecimento que muda ou precisa de fontes.'],
    ['Quando fine-tuning?', 'Estilo e tarefa consistentes.'],
    ['Quando agente?', 'Ações em várias etapas.'],
    ['Por onde começar?', 'Pelo prompt.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: RAG, ferramentas e agentes (módulo 3).',
      'Bancos de dados: índices e busca.',
      'Infraestrutura e Servidores: custo e operação de soluções de IA.',
    ],
    profissional: 'Escolher a técnica mais simples que resolve é sinal de maturidade técnica.',
  },
  extra: {
    contexto:
      'Como fazer a IA **saber coisas específicas da sua empresa**, ou agir no mundo? Existem três caminhos principais: **prompt, RAG e fine-tuning**, e os **agentes**, que combinam IA com ferramentas.',
    fundamentos:
      '**Três formas de adaptar um modelo**\n1. **Prompt (com exemplos):** instruções e exemplos na conversa. Mais simples e barato; comece por aqui.\n2. **RAG (Retrieval-Augmented Generation):** **busca** trechos relevantes em seus documentos e os coloca no prompt para o modelo responder **com base neles**.\n   - Bom para conhecimento que **muda** ou é privado; permite **citar fontes**; reduz alucinação.\n3. **Fine-tuning:** treinar mais o modelo com seus exemplos.\n   - Bom para **estilo, formato, tarefas específicas**; **não** é a melhor forma de "ensinar fatos"; mais caro e difícil de atualizar.\n\n**Como escolher:** primeiro prompt → se faltar conhecimento, **RAG** → se faltar comportamento consistente, **fine-tuning**.\n\n**Passos do RAG:** dividir documentos em trechos → gerar **embeddings** → guardar em um **banco vetorial** → para cada pergunta, buscar os trechos mais parecidos → montar o prompt → responder.\n\n**Agentes:** o modelo **decide** passos e usa **ferramentas** (busca, código, APIs) em ciclo (planejar → agir → observar) até concluir.\n- Poder maior, **risco maior**: limite permissões, registre ações e exija aprovação humana em passos críticos.\n\n**Avaliar sempre:** com perguntas de teste reais.',
    casos:
      '**Caso 1 — política da empresa.**\nRAG com o manual de RH responde citando o trecho, e atualizar o manual atualiza as respostas.\n\n**Caso 2 — tom da marca.**\nFine-tuning com centenas de respostas exemplares fixa o estilo.\n\n**Caso 3 — agente com permissão demais.**\nUm agente com acesso de apagar pode causar danos; dê só o necessário.',
  },
});
