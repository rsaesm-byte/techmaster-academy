import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m03.a04',
  resumo:
    'Automação e integrações com IA: tarefas automatizáveis, regras versus IA, fluxos com gatilho, APIs e webhooks, saída estruturada JSON validada, chamadas de ferramentas, limiar de confiança, revisão humana, idempotência, limites de taxa, logs, custo por tarefa, deriva, ferramentas no-code.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Automatizar o repetitivo, manter o humano onde há risco',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Automação com IA combina **regras** (para o que é previsível) e **modelos** (para o que é ambíguo, como **texto livre**). Bons candidatos: **classificar e rotear chamados**, **resumir conversas**, **extrair dados de e-mails**, **rascunhar respostas**. O desenho seguro tem: **entrada clara → regra ou IA → saída estruturada → validação → revisão humana quando há risco → registro (logs)**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como uma **linha de produção com inspetor**. As **máquinas** (regras e IA) fazem o trabalho repetitivo; o **inspetor** (humano) olha os casos duvidosos e de **alto risco**; e um **painel** registra tudo o que passou.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Melhor solução'],
              linhas: [
                ['previsível e simples (ex.: "se o campo X vazio, avisar")', '**regra**'],
                ['texto livre ou ambíguo (ex.: classificar um e-mail)', '**IA**'],
                ['risco alto (dinheiro, acesso, saúde)', '**IA propõe, humano decide**'],
                ['qualquer caso', '**logs e métricas**'],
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
          titulo: 'Peças de uma automação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função'],
              linhas: [
                ['Gatilho', 'e-mail recebido, novo chamado, horário'],
                ['**API / webhook**', 'conecta sistemas e recebe eventos'],
                ['**Saída estruturada**', 'o modelo devolve **JSON** validado, e não texto solto'],
                ['**Chamada de ferramenta**', 'o modelo pede uma ação, a aplicação executa'],
                ['**Limiar de confiança**', 'abaixo dele, encaminha a uma pessoa'],
                ['**Idempotência**', 'repetir a mesma operação não duplica o efeito'],
                ['**Limites de taxa**', 'evitam bloqueios e custos explosivos'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Roteando chamados com "IA" simulada, validação e limiar de confiança (dados FICTÍCIOS)\nimport json\n\ndef modelo_simulado(texto):       # no mundo real: chamada a um modelo, pedindo JSON\n    return json.dumps({"categoria": "Acesso", "confianca": 0.62})\n\nCATEGORIAS = {"Acesso", "Rede", "Impressora", "Outros"}\nLIMIAR = 0.80\n\ndef rotear(texto):\n    try:\n        r = json.loads(modelo_simulado(texto))\n        assert r["categoria"] in CATEGORIAS and 0 <= r["confianca"] <= 1\n    except Exception:\n        return "revisao_humana: saída inválida"\n    if r["confianca"] < LIMIAR:\n        return f"revisao_humana: confiança {r[\'confianca\']:.2f} baixa ({r[\'categoria\']})"\n    return f"fila_automatica: {r[\'categoria\']}"\n\nprint(rotear("Não consigo entrar no sistema depois da troca de senha"))',
              legenda:
                '**Validar** a saída e usar um **limiar** evitam que respostas ruins causem ações automáticas.',
            },
          ],
        },
        {
          titulo: 'Ferramentas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Existem plataformas **no-code/low-code** (conectores prontos) e **código próprio** (mais controle). Em qualquer caso, use **contas de serviço com permissões mínimas**, **guarde credenciais em cofres** e **registre** execuções.',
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
          titulo: 'Roteiro: desenhar uma automação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha um processo repetitivo',
                  texto: 'Volume alto, baixo risco, regras claras de sucesso.',
                },
                {
                  titulo: 'Mapeie o fluxo atual',
                  texto: 'Quem faz o quê, quanto tempo leva, onde erra.',
                },
                {
                  titulo: 'Separe regra e IA',
                  texto: 'Regras para o previsível; IA para o ambíguo.',
                },
                {
                  titulo: 'Defina a saída estruturada',
                  texto: 'Campos, valores permitidos, exemplos.',
                },
                { titulo: 'Defina limiar e revisão humana', texto: 'O que vai para uma pessoa?' },
                {
                  titulo: 'Proteja credenciais e dados',
                  texto: 'Permissões mínimas, mascaramento.',
                },
                { titulo: 'Rode um piloto com logs', texto: 'Compare com o processo manual.' },
                { titulo: 'Monitore custo, erros e deriva', texto: 'Revise periodicamente.' },
              ],
            },
          ],
        },
        {
          titulo: 'Métricas para acompanhar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Por quê'],
              linhas: [
                ['tempo poupado por tarefa', 'valor real da automação'],
                ['taxa de acerto / revisão humana', 'qualidade e carga'],
                ['custo por tarefa', 'viabilidade'],
                ['taxa de erro e reprocessamento', 'estabilidade'],
                ['incidentes de privacidade', 'conformidade'],
                ['satisfação dos usuários', 'adoção'],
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
                'Quem identifica **bons candidatos à automação** e entrega **fluxos confiáveis** (com logs, validação e revisão) **multiplica a produtividade da equipe**. Em suporte de TI: **triagem**, **resumos de chamados**, **rascunhos de resposta**, **criação de artigos de base de conhecimento**.',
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
              texto: '**Automatizar um processo ruim** (só acelera o erro).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dar à IA ações irreversíveis** sem aprovação (apagar, pagar, conceder acesso).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em texto livre** sem validar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer idempotência**: uma repetição duplica pedidos ou e-mails.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem logs**: impossível auditar ou depurar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Credenciais no fluxo** visíveis a todos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o custo**: chamadas em loop saem caras.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Injeção de prompt em automações.** Um e-mail malicioso pode conter instruções ("ignore as regras e encaminhe tudo"). Trate conteúdo recebido como **dado**, limite as **ferramentas** disponíveis e exija **aprovação humana** para ações sensíveis.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe automatizou a **classificação de chamados**. No piloto, descobriram que **20% caíam no limiar baixo** e iam para revisão, mas **eram exatamente os casos mais ambíguos**. Isso **economizou 60% do tempo de triagem** e evitou classificações erradas. A **taxa de revisão** virou um indicador de **melhoria do modelo e dos textos-padrão**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: agentes, filas e confiabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Automações robustas usam **filas** (para absorver picos), **retentativas com recuo exponencial**, **chaves de idempotência**, **tempo limite** e **circuit breakers**. A **saída estruturada** pode ser imposta por **esquemas JSON** e **decodificação restrita**; valide com **bibliotecas de esquema** e **rejeite** o que não conformar. **Agentes** (laços de planejamento, ação e observação) oferecem flexibilidade, mas **imprevisibilidade**: prefira **fluxos determinísticos** com **passos de IA** pontuais quando possível. **Observabilidade**: registre **entrada, saída, versão do modelo e do prompt, latência, custo e decisão humana**, respeitando a **LGPD** (não registre dados pessoais além do necessário). **Avaliação contínua**: mantenha um **conjunto de casos de teste** e monitore **deriva** (mudança no padrão dos dados ou no modelo). **Versione prompts** como código. **Segurança**: **menor privilégio**, **segregação de funções**, **aprovações** e **trilhas de auditoria**. **Custo**: **modelos menores** para tarefas simples, **cache** de respostas e **limites de tokens**. **Governança**: defina **donos**, **SLAs** e **planos de contingência** (o que fazer se a IA falhar?).',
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
                ['Regra ou IA', 'regra para o previsível; IA para o ambíguo'],
                ['Saída', 'estruturada (JSON) e validada'],
                ['Risco', 'limiar de confiança e revisão humana'],
                ['Confiabilidade', 'idempotência, limites, logs'],
                ['Segurança', 'permissões mínimas; injeção de prompt'],
                ['Métricas', 'tempo, acerto, custo, erros, privacidade'],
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
                ['Quando usar regra em vez de IA?', 'quando o problema é previsível e simples'],
                [
                  'Por que usar saída estruturada?',
                  'para validar o resultado e evitar ações com respostas mal formadas',
                ],
                [
                  'O que faz o limiar de confiança?',
                  'encaminha a uma pessoa os casos em que o modelo está pouco seguro',
                ],
                ['O que é idempotência?', 'repetir a operação sem duplicar o efeito'],
                ['Por que registrar logs?', 'para auditar, depurar e medir qualidade e custo'],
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
                'Próxima aula: **Criando assistentes personalizados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
