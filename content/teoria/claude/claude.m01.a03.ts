import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m01.a03',
  resumo:
    'Raciocínio, esforço e contexto: raciocínio adaptativo, parâmetro effort, max_tokens, gerenciamento do contexto, resumo de conversas, alucinação, fontes, leitura de arquivos antes de responder, conversas longas, cache de prompt, compactação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pensar antes de responder, e lembrar só o que cabe',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nas versões mais novas, o Claude pode **raciocinar** antes de responder: gera um "pensamento" interno, **decompõe o problema**, testa caminhos e só então escreve a resposta final. A forma recomendada é o **raciocínio adaptativo**: **o próprio modelo decide quanto pensar**, e você influencia com o parâmetro de **esforço** (*effort*): **mais esforço**, mais profundidade (e mais custo e tempo); **menos esforço**, respostas mais rápidas e baratas. Já o **contexto** é o "caderno" do modelo: **finito**, e quanto mais cheio, mais caro e menos focado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O raciocínio é o **rascunho na prova**: para uma conta simples, você responde direto; para um problema difícil, rabisca, confere e só depois copia a resposta. O **esforço** é quanto tempo você decide dar à prova. O **contexto** é o **tamanho da mesa**: cabe uma quantidade de papéis, e uma mesa entulhada atrapalha encontrar o que importa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nível de esforço (ideia)', 'Quando usar'],
              linhas: [
                ['Baixo', 'tarefas simples, respostas rápidas, alto volume'],
                ['Médio', 'uso geral'],
                ['Alto', 'problemas difíceis, código complexo, análise com muitas etapas'],
                [
                  'Máximo (quando existir)',
                  'casos muito exigentes, onde qualidade vale mais que custo',
                ],
              ],
              legenda:
                'Os nomes dos níveis e os valores aceitos variam por versão: consulte a documentação do modelo que você usa.',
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
          titulo: 'Esforço não é teto de tamanho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O esforço **orienta** a profundidade, mas **não é um limite rígido**. O limite real de tamanho continua sendo o `max_tokens`. Em vez de roteiros rígidos de passo a passo, a documentação sugere instruções gerais, como "**pense com cuidado antes de responder**", e deixar o modelo escolher como decompor.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Forma ILUSTRATIVA de uma chamada com esforço (confira os nomes na documentação da sua versão)\nimport anthropic\n\nclient = anthropic.Anthropic()            # lê a chave da variável de ambiente ANTHROPIC_API_KEY\n\nresposta = client.messages.create(\n    model="NOME-DO-MODELO",               # substitua pelo modelo escolhido\n    max_tokens=4000,                      # limite rígido do tamanho da resposta\n    # esforço: orienta a profundidade do raciocínio (nome e forma variam por versão)\n    messages=[{"role": "user", "content": "Explique em 5 linhas por que o disco do servidor enche."}],\n)\nprint(resposta.content[0].text)\nprint(resposta.usage)                     # tokens de entrada e saída: base do custo',
              legenda:
                'O **nome do modelo**, o formato do parâmetro de esforço e os campos exatos mudam entre versões: o exemplo é **ilustrativo** e não foi executado aqui. Use sempre a documentação oficial da versão.',
            },
          ],
        },
        {
          titulo: 'Contexto: o que entra e o que sai',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fonte de contexto', 'Característica', 'Cuidado'],
              linhas: [
                ['Instruções (system)', 'estáveis', 'mantenha curtas e claras'],
                ['Histórico da conversa', 'cresce a cada turno', 'resuma o que já foi decidido'],
                ['Documentos anexados', 'ocupam muito espaço', 'envie só o necessário'],
                [
                  'Resultados de ferramentas',
                  'podem ser enormes',
                  'filtre antes de devolver ao modelo',
                ],
                ['Raciocínio interno', 'consome tokens', 'esforço alto = mais custo'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mais contexto não é sempre melhor.** Um contexto enorme e cheio de ruído dilui o que importa e pode piorar a resposta. Envie **o relevante**.',
            },
          ],
        },
        {
          titulo: 'Alucinação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Alucinação** é quando o modelo **afirma algo falso com confiança**: uma citação inexistente, um número inventado, uma função que a biblioteca não tem. Acontece mais quando falta informação e o modelo "completa" com o que parece plausível. **Reduza** dando a **fonte** no contexto, pedindo que **cite os trechos**, permitindo **"não sei"**, e **conferindo** o que for importante.',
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
          titulo: 'Gerenciando uma conversa longa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Perceba os sinais',
                  texto: 'Respostas que esquecem decisões, repetem erros ou ficam genéricas.',
                },
                {
                  titulo: 'Peça um resumo das decisões',
                  texto: '"Liste o que decidimos, o que falta e as restrições."',
                },
                {
                  titulo: 'Revise o resumo',
                  texto: 'Corrija o que estiver errado: ele será a nova base.',
                },
                {
                  titulo: 'Abra uma conversa nova com o resumo',
                  texto: 'Contexto limpo e focado.',
                },
                {
                  titulo: 'Separe assuntos',
                  texto: 'Um assunto por conversa, um projeto por espaço.',
                },
                {
                  titulo: 'Guarde o estável em instruções fixas',
                  texto: 'Regras que se repetem vão no projeto ou no system prompt.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Reduzindo alucinações em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Antes de responder, LEIA os arquivos a seguir e baseie-se apenas neles:\n  - src/servico/chamados.py\n  - src/servico/prioridade.py\n\nTarefa: explique por que a função calcular_prioridade retorna 3 para chamados de rede.\nRegras:\n  1. Cite o trecho do código (arquivo e linha) que sustenta cada afirmação.\n  2. Se não encontrar a informação nos arquivos, diga "não encontrei" em vez de supor.\n  3. Não altere nada; apenas explique.',
              legenda:
                'Em agentes de código, **ler antes de responder** evita inventar funções e caminhos. A instrução "cite arquivo e linha" torna a resposta **verificável**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Economizando contexto e custo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como ajuda'],
              linhas: [
                [
                  'Cache de prompt',
                  'reaproveita um prefixo repetido (instruções, documentos) a um custo menor',
                ],
                ['Resumo periódico', 'troca histórico longo por um resumo'],
                [
                  'Recuperação de trechos',
                  'envia só as partes relevantes dos documentos (busca, RAG)',
                ],
                [
                  'Saída objetiva',
                  'peça o formato e o tamanho; evite textos longos desnecessários',
                ],
                ['Esforço adequado', 'use menos esforço em tarefas simples'],
                ['Modelo menor em etapas simples', 'reserve o maior para o que exige'],
              ],
              legenda:
                'Confira nas **Atualizações** e na documentação quais recursos existem na sua versão e seus preços.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Gerenciar contexto e esforço é o que separa um **protótipo caro e inconsistente** de um **sistema confiável e econômico**. Em equipes, isso aparece como decisões de arquitetura: o que vai no prompt fixo, o que se busca sob demanda, o que se guarda fora do modelo (banco, arquivos) e o que se confere.',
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
              texto: '**Confundir esforço com limite de tamanho:** o teto é o `max_tokens`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escrever roteiros rígidos passo a passo** para o raciocínio, quando uma instrução geral funciona melhor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar esforço máximo em tudo:** mais lento e mais caro, sem ganho em tarefas simples.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Encher o contexto "para garantir":** ruído atrapalha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em citação sem conferir:** peça a fonte e verifique.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar assuntos** na mesma conversa longa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar parâmetros antigos:** parâmetros de versões anteriores (como orçamento fixo de raciocínio) podem ser **recusados** em versões novas. Leia a documentação da versão.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Raciocínio interno não é garantia de verdade.** Um raciocínio longo pode chegar a uma conclusão errada com aparência convincente. **Verifique** com testes, cálculo ou fontes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe usava uma conversa única, por semanas, para ajudar em um projeto. As respostas foram ficando **contraditórias** com decisões antigas. Eles pediram um **resumo das decisões vigentes**, corrigiram dois pontos e começaram uma conversa nova a partir dele; a partir daí, passaram a **manter o resumo num arquivo** do projeto. A qualidade voltou, e o custo por resposta **caiu**, pois o histórico deixou de ser reenviado inteiro.',
            },
          ],
        },
        {
          titulo: 'Por dentro: raciocínio, cache e limites',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando o modelo raciocina, gera **tokens de raciocínio** que contam como **saída** (e custam como tal), mesmo que nem sempre sejam mostrados por completo. O **raciocínio adaptativo** evita desperdício: poucas etapas em pedidos simples, mais em difíceis. Em modelos com **raciocínio preservado**, é importante manter o histórico **somente de acréscimo** e devolver os blocos de raciocínio **sem alterar**, para não perder o fio. O **cache de prompt** guarda o processamento de um **prefixo idêntico** reenviado em várias chamadas: por isso **o que é fixo vai no começo** e **o que muda vai no fim**. Mesmo com janelas enormes, a **qualidade pode variar ao longo do contexto**: informações no meio de textos muito longos podem ser menos aproveitadas, daí a recomendação de pôr a pergunta no fim e pedir citações. **Alucinação** não é um "defeito a ser eliminado por completo", e sim um risco a ser **gerido** com fontes, verificação e revisão humana.',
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
                ['Raciocínio adaptativo', 'o modelo decide quanto pensar'],
                ['Esforço', 'orienta a profundidade; custo e tempo sobem'],
                ['max_tokens', 'limite rígido da resposta'],
                ['Contexto', 'finito; relevante vale mais que volumoso'],
                ['Alucinação', 'reduzir com fonte, citação e "não sei"'],
                ['Conversa longa', 'resumir e recomeçar'],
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
                  'O que faz o parâmetro de esforço?',
                  'orienta a profundidade do raciocínio, com mais esforço gerando mais custo e tempo',
                ],
                ['O esforço é um limite máximo de tamanho?', 'não: o limite rígido é o max_tokens'],
                [
                  'Como reduzir alucinações?',
                  'dando a fonte, pedindo citações, permitindo "não sei" e conferindo',
                ],
                [
                  'O que fazer em uma conversa muito longa?',
                  'resumir as decisões e abrir uma conversa nova com o resumo',
                ],
                [
                  'Por que deixar o conteúdo fixo no começo do prompt?',
                  'para o cache de prompt aproveitar o prefixo repetido',
                ],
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
                'Próxima aula: **Claude nos aplicativos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
