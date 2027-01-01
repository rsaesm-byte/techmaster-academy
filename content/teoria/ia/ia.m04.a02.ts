import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m04.a02',
  resumo:
    'Prompt, RAG, fine-tuning ou agentes: quando usar cada técnica, prompt engineering, exemplos, RAG com embeddings, índice vetorial, chunking, busca híbrida, fine-tuning com dados rotulados, avaliação, agentes com planejamento memória e ferramentas, laços infinitos, permissões mínimas, custos e riscos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quatro caminhos, do mais simples ao mais complexo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para adaptar um modelo a uma necessidade, existem quatro caminhos principais, **em ordem crescente de esforço**: **prompt** (instruções e exemplos), **RAG** (consultar documentos), **fine-tuning** (treinar mais o modelo) e **agentes** (modelo que **planeja e usa ferramentas** em várias etapas). A regra prática: **comece pelo mais simples** e **só avance** se a avaliação mostrar que é preciso.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como ensinar um novo funcionário: primeiro **explicar a tarefa** (prompt); se ele precisa de informação, **dar acesso à biblioteca** (RAG); se precisa de um **jeito de trabalhar muito específico**, **treiná-lo por semanas** (fine-tuning); e, se a tarefa tem **várias etapas e sistemas**, **dar autonomia com ferramentas e supervisão** (agente).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Técnica indicada'],
              linhas: [
                ['formato, tom, papel, poucos exemplos', '**prompt**'],
                ['conhecimento que muda (manuais, políticas)', '**RAG**'],
                ['estilo ou tarefa muito específicos e estáveis', '**fine-tuning**'],
                ['tarefa com várias etapas e ações em sistemas', '**agente**'],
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
          titulo: 'Comparando custos e riscos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Custo', 'Riscos e cuidados'],
              linhas: [
                ['**Prompt**', 'baixo', 'limite de contexto; sensibilidade à redação'],
                [
                  '**RAG**',
                  'infraestrutura de busca e curadoria de documentos',
                  'respostas ruins se os documentos forem ruins ou desatualizados',
                ],
                [
                  '**Fine-tuning**',
                  'dados rotulados, treino, avaliação e manutenção a cada novo modelo base',
                  'dados sensíveis no treino; obsolescência; custo',
                ],
                [
                  '**Agente**',
                  'várias chamadas; custo e latência maiores',
                  'ações indevidas, laços infinitos, injeção de prompt',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Fine-tuning não é a melhor forma de "ensinar fatos".** Para conhecimento que muda, **RAG** é mais simples, atualizável e rastreável (cita a fonte).',
            },
          ],
        },
        {
          titulo: 'Como o RAG funciona',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Mini-RAG ilustrativo (dados FICTÍCIOS): recuperar o trecho mais relevante e montar o prompt\ndocs = {\n    "reset-senha": "Para redefinir a senha, use o portal de autoatendimento e confirme por MFA.",\n    "vpn":         "Para acessar a VPN, instale o cliente oficial e entre com seu usuário corporativo.",\n    "impressora":  "Se a impressora estiver sem toner, abra um chamado na categoria Impressão.",\n}\n\ndef pontuar(pergunta, texto):            # no mundo real: similaridade de embeddings\n    palavras = set(pergunta.lower().split())\n    return len(palavras & set(texto.lower().split()))\n\npergunta = "como redefinir minha senha?"\nmelhor = max(docs, key=lambda k: pontuar(pergunta, docs[k]))\nprompt = f"Responda apenas com base no trecho. Cite o título.\\n[{melhor}] {docs[melhor]}\\nPergunta: {pergunta}"\nprint(prompt)',
              legenda:
                'Fluxo do RAG: **buscar → inserir no prompt → responder com base nos trechos → citar a fonte**. A **qualidade da busca** determina a qualidade da resposta.',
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
          titulo: 'Roteiro: escolher a técnica',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva a necessidade e o critério de sucesso',
                  texto: 'O que é uma boa resposta? Como medir?',
                },
                { titulo: 'Comece com prompt', texto: 'Instruções claras e poucos exemplos.' },
                {
                  titulo: 'Avalie com casos reais',
                  texto: 'Onde falha? Falta conhecimento ou estilo?',
                },
                {
                  titulo: 'Se falta conhecimento atualizado, use RAG',
                  texto: 'Organize, divida e mantenha os documentos.',
                },
                {
                  titulo: 'Se falta estilo/formato estável, considere fine-tuning',
                  texto: 'Só com dados rotulados e boa avaliação.',
                },
                {
                  titulo: 'Se há várias etapas e sistemas, avalie um agente',
                  texto: 'Com permissões mínimas e limites de passos.',
                },
                { titulo: 'Compare custo, qualidade e risco', texto: 'Decida com dados.' },
                { titulo: 'Monitore e reavalie', texto: 'Modelos, preços e documentos mudam.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de decisão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso', 'Escolha', 'Motivo'],
              linhas: [
                [
                  'Responder dúvidas sobre manuais que mudam toda semana',
                  '**RAG**',
                  'conhecimento atualizado com fontes',
                ],
                [
                  'Padronizar o tom de respostas para clientes',
                  '**Prompt** (ou fine-tuning, se em grande escala)',
                  'o formato se resolve com instruções e exemplos',
                ],
                [
                  'Classificar milhares de chamados com rótulos históricos',
                  '**Fine-tuning** ou modelo de classificação',
                  'tarefa estável e dados rotulados',
                ],
                [
                  'Investigar um incidente consultando logs e abrindo chamado',
                  '**Agente** com supervisão',
                  'várias etapas e ferramentas',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Engenheiros de IA **valem pela escolha certa**, e não só pela técnica mais avançada. Muitos projetos falham por **usar agentes onde um prompt bastava** ou por **fazer fine-tuning sem avaliar**. **Medir antes e depois** é o que distingue projetos sérios.',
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
              texto: '**Pular direto para fine-tuning** sem tentar prompt e RAG.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**RAG com documentos ruins ou duplicados.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir documentos em trechos** sem considerar o sentido (cortar tabelas ou listas ao meio).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Agentes sem limites** de passos, custo e permissões.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Não avaliar** antes e depois.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Treinar com dados sensíveis** sem base legal e proteção.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Agentes podem agir.** Risco de **ações indevidas**, **laços infinitos** e **injeção de prompt** por conteúdo externo. Use **permissões mínimas**, **aprovação humana** para ações sensíveis, **limites de passos e custo** e **logs**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa queria um assistente sobre **políticas internas**. A primeira ideia era **fine-tuning**. Fizeram um **teste rápido com RAG** e **prompt**, e já obtiveram respostas **corretas e citadas**. Economizaram **semanas** e **ganharam facilidade de atualização** (bastava trocar os documentos).',
            },
          ],
        },
        {
          titulo: 'Por dentro: qualidade do RAG, fine-tuning e orquestração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A qualidade de um **RAG** depende de: **limpeza e curadoria** dos documentos; **divisão em trechos** (*chunking*) com **sobreposição** e **metadados** (título, data, versão, área); **busca híbrida** (vetorial + palavras-chave) e **reordenação** (*reranking*); **prompt de síntese** que exige **citações** e admite "não sei"; e **avaliação** (fidelidade, relevância, cobertura). **Problemas comuns**: **recuperação errada**, **contexto excessivo**, **conflito entre documentos** e **permissões** (o usuário só deve receber trechos que **pode acessar**). O **fine-tuning** pode ser **completo** ou **eficiente em parâmetros** (LoRA); exige **dados de qualidade**, **conjunto de avaliação separado** e planejamento de **manutenção** quando o modelo base muda; é indicado para **estilo**, **formato**, **classificação** e **redução de custo** (modelos menores especializados). Os **agentes** implementam ciclos de **planejar, agir, observar**; padrões incluem **ferramentas com esquemas**, **memória** (curto e longo prazo), **sub-agentes** e **aprovações**. **Confiabilidade** cai à medida que **aumentam os passos** (erros se acumulam). **Avaliação de agentes** usa **cenários e métricas de sucesso da tarefa**. **Segurança**: **sandbox**, **menor privilégio**, **tokens de curta duração**, **validação de argumentos** e **detecção de injeção**. Em todos os casos, **meça**, **versione** e **tenha plano de reversão**.',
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
                ['Ordem', 'prompt → RAG → fine-tuning → agentes'],
                ['RAG', 'conhecimento atualizado, com fontes'],
                ['Fine-tuning', 'estilo e tarefa estáveis; exige dados e manutenção'],
                ['Agentes', 'várias etapas e ações; exigem supervisão'],
                ['Regra', 'comece simples e meça'],
                ['Riscos', 'dados ruins, ações indevidas, custo'],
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
                  'Qual técnica combina com manuais que mudam toda semana?',
                  'RAG, porque consulta documentos atualizados e cita a fonte',
                ],
                [
                  'Quando considerar fine-tuning?',
                  'para estilo ou tarefa específicos e estáveis, com dados rotulados e avaliação',
                ],
                [
                  'Qual o principal risco dos agentes?',
                  'ações indevidas e laços infinitos, tratados com permissões mínimas e limites',
                ],
                [
                  'Por que começar pelo prompt?',
                  'porque é o caminho mais simples e barato, e pode bastar',
                ],
                [
                  'O que determina a qualidade de um RAG?',
                  'a qualidade dos documentos, da divisão em trechos e da busca',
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
                'Próxima aula: **Privacidade e LGPD no uso de IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
