import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m01.a05',
  resumo:
    'IA generativa e uso responsável: modelos de linguagem, tokens, próxima palavra, temperatura, janela de contexto, alucinação, viés, vazamento de dados, prompt bom, RAG, ajuste fino, RLHF, injeção de prompt, verificação, regulação, LGPD, uso ético.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Prever o próximo pedaço de texto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os **modelos de linguagem (LLMs)** geram texto **prevendo, passo a passo, o próximo token** (pedaço de palavra) mais provável, dado o que veio antes. Treinados com **enormes quantidades de texto**, eles aprendem **padrões de linguagem e de conhecimento**, e por isso conseguem **escrever, resumir, traduzir e programar**. Mas atenção: eles **não consultam uma base de fatos**. Geram texto **plausível**, que pode conter **erros convincentes** (as chamadas **alucinações**).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um **autocompletar superpoderoso**. Ao digitar "Bom dia, tudo", ele sugere "bem?". O LLM faz o mesmo em escala gigantesca: com **contexto suficiente**, as continuações parecem **raciocínio e conhecimento**, mas continuam sendo **previsões**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Vantagem', 'Risco'],
              linhas: [
                ['rascunhos e resumos rápidos', '**alucinações**: fatos inventados com confiança'],
                ['explica e adapta linguagem', '**viés** herdado dos dados'],
                ['ajuda a programar e analisar', '**vazamento** de dados sensíveis enviados'],
                ['disponível 24 h', '**dependência** e perda de habilidades'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Como o texto é gerado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significa'],
              linhas: [
                ['**Token**', 'pedaço de palavra, unidade que o modelo processa'],
                [
                  '**Distribuição de probabilidade**',
                  'o modelo atribui chance a cada próximo token',
                ],
                [
                  '**Temperatura**',
                  'baixa = respostas previsíveis; alta = mais variadas/criativas',
                ],
                ['**Janela de contexto**', 'limite de tokens que o modelo "enxerga" de uma vez'],
                ['**Alucinação**', 'resposta plausível, mas falsa ou sem fonte'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Gerando "próximo token" por sorteio ponderado (dados FICTÍCIOS)\nimport random\nrandom.seed(7)\n\n# Probabilidades fictícias do próximo token depois de "O gato subiu no"\nprobs = {"telhado": 0.5, "muro": 0.3, "sofá": 0.15, "Marte": 0.05}\n\ndef sortear(probs, temperatura=1.0):\n    pesos = [p ** (1 / temperatura) for p in probs.values()]   # temperatura baixa acentua o favorito\n    return random.choices(list(probs), weights=pesos)[0]\n\nfor t in (0.2, 1.0, 2.0):\n    print(f"temperatura {t}:", [sortear(probs, t) for _ in range(8)])',
              legenda:
                'Com **temperatura baixa**, o favorito domina; com **alta**, aparecem escolhas improváveis. É **variedade**, e não "criatividade" no sentido humano.',
            },
          ],
        },
        {
          titulo: 'Como melhorar as respostas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que faz'],
              linhas: [
                ['**Bom prompt**', 'papel, contexto, formato e exemplos claros'],
                ['**RAG**', 'consulta documentos externos antes de responder e cita trechos'],
                ['**Ajuste fino (fine-tuning)**', 'treina mais o modelo para um estilo ou tarefa'],
                ['**RLHF**', 'usa feedback humano para alinhar o comportamento'],
                ['**Ferramentas**', 'busca, cálculo e execução de código'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um **bom prompt** tem: **papel e objetivo** ("Você é um revisor de texto"), **contexto** (público e situação), **formato** ("3 tópicos") e **exemplos**. Depois, **itere** a partir da resposta.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Roteiro: usar IA generativa com senso crítico',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a tarefa e o resultado esperado',
                  texto: 'Quanto mais claro, melhor a resposta.',
                },
                {
                  titulo: 'Dê contexto sem dados sensíveis',
                  texto: 'Remova nomes, documentos e segredos.',
                },
                {
                  titulo: 'Peça formato e fontes',
                  texto: '"Cite onde encontrou" e "diga o que não sabe".',
                },
                {
                  titulo: 'Leia como revisor',
                  texto: 'Trate a resposta como rascunho de um estagiário.',
                },
                {
                  titulo: 'Verifique fatos e números',
                  texto: 'Em fontes primárias e com cálculos próprios.',
                },
                { titulo: 'Itere', texto: 'Peça ajustes e alternativas.' },
                { titulo: 'Assuma a autoria', texto: 'Você responde pelo que usar.' },
                {
                  titulo: 'Registre o uso, quando exigido',
                  texto: 'Escola, empresa e publicações.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Modelo de prompt (exemplo)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Papel:      Você é um revisor técnico de textos de suporte de TI.\nObjetivo:   Melhorar a clareza do texto abaixo sem mudar o sentido.\nContexto:   Público: usuários não técnicos. Tom: cordial e direto.\nFormato:    1) versão revisada; 2) lista de 3 mudanças principais.\nRestrições: Não invente informações; se faltar dado, pergunte.\nTexto:      [cole aqui o texto, sem dados pessoais]',
              legenda:
                'Instruções **claras** e **verificáveis** reduzem erros. Não inclua dados pessoais ou segredos no texto.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem usa IA com **método** (contexto, verificação, proteção de dados) **produz mais e erra menos**. Muitas organizações já definem **políticas de uso**: quais ferramentas são aprovadas, **que dados podem ser enviados** e **como citar o uso**. Conhecer essas regras faz parte do **profissionalismo**.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar sem verificar** (fatos, números, citações, links, leis).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Colar dados pessoais ou sigilosos** em ferramentas não aprovadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar e entregar** como se fosse seu, quando as regras exigem declarar o uso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acreditar que o modelo "sabe" o que é verdade.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar viés** em textos sobre pessoas e grupos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Seguir instruções escondidas** em documentos ou páginas que o modelo lê (injeção de prompt).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Injeção de prompt:** textos externos podem conter instruções que tentam manipular o modelo. Trate **conteúdo de terceiros como dado, não como comando**, e limite o que o modelo pode fazer (enviar e-mails, apagar arquivos).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um profissional pediu a um assistente **artigos científicos sobre um tema** e recebeu **referências convincentes**, mas **algumas não existiam**. Ele percebeu ao **procurar os títulos** nas bases acadêmicas. Desde então, usa o assistente para **ideias e estrutura** e **busca as fontes por conta própria** (ou com a função de busca, conferindo os links).',
            },
          ],
        },
        {
          titulo: 'Por dentro: arquitetura, alinhamento e regulação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os LLMs modernos usam a arquitetura **Transformer** com **atenção**, treinados em duas grandes fases: **pré-treino** (prever o próximo token em grande volume de texto) e **alinhamento** (ajuste fino supervisionado e **RLHF** ou métodos similares, para seguir instruções e reduzir saídas nocivas). A **temperatura** e outros parâmetros de amostragem (top-p, top-k) controlam a variedade. A **janela de contexto** limita o quanto se pode fornecer; por isso existem **RAG**, **resumos** e **memória externa**. **Alucinações** têm causas estatísticas (o modelo otimiza plausibilidade); mitigam-se com **fontes recuperadas**, **instruções para admitir incerteza**, **verificação automática** e **revisão humana**. Riscos de segurança: **injeção de prompt**, **vazamento de dados de treino**, **uso indevido** e **agentes com permissões excessivas**. Na regulação, a **LGPD** (Brasil) trata de **bases legais, minimização e transparência**; a **AI Act** europeia classifica sistemas **por nível de risco**; e há iniciativas de **marco legal da IA** em discussão em vários países. Consulte a **política da sua organização** e fontes oficiais, pois **as regras evoluem rápido**.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['LLM', 'prevê o próximo token; gera texto plausível'],
                ['Alucinação', 'resposta convincente, mas falsa'],
                ['Temperatura', 'baixa = previsível; alta = variada'],
                ['Bom prompt', 'papel, contexto, formato, exemplos, iteração'],
                ['RAG', 'consulta documentos antes de responder'],
                ['Uso responsável', 'verificar, proteger dados, assumir a autoria'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'Como um LLM gera texto?',
                  'prevendo o próximo token mais provável a partir do contexto',
                ],
                ['O que é alucinação?', 'uma resposta plausível, mas falsa ou inventada'],
                [
                  'Para que serve o RAG?',
                  'para consultar documentos externos e responder com base neles, reduzindo erros',
                ],
                [
                  'Por que não colar dados sigilosos em qualquer ferramenta?',
                  'porque podem vazar ou ferir a política da empresa e a LGPD',
                ],
                ['Quem responde pelo conteúdo gerado pela IA?', 'a pessoa que o usa e publica'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Conhecendo os assistentes: Claude e ChatGPT**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
