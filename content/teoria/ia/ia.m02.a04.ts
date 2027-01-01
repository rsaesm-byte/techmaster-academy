import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m02.a04',
  resumo:
    'Pesquisa e estudo com IA: pesquisa com fontes, verificação, estudo ativo, recuperação espaçada, perguntas, flashcards, feedback, dificuldade desejável, integridade acadêmica, citação do uso de IA, referências inventadas, plano de estudos, explicar para um iniciante.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Usar IA para aprender, e não para terceirizar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A IA pode ser **uma ótima parceira de estudo**: explica de vários jeitos, cria **perguntas**, dá **feedback** e ajuda a **planejar**. Mas o risco é claro: pedir **respostas prontas** e **não aprender**. Para **pesquisa**, ela ajuda a **explorar temas, gerar palavras-chave e resumir fontes**, desde que você **confira as fontes** e **leia o original** quando importa. Para **estudo**, o ganho real vem do **esforço ativo**: responder antes de ver a resposta, explicar com suas palavras e revisar com intervalos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A IA é como um **personal trainer**: ele **monta o treino, corrige a postura e motiva**, mas **quem levanta o peso é você**. Se ele levantar tudo por você, a academia vira passeio.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso que ajuda', 'Uso que atrapalha'],
              linhas: [
                ['explicar de formas diferentes', 'copiar a resposta final'],
                [
                  'gerar perguntas e corrigir suas respostas',
                  'pedir o exercício resolvido sem tentar',
                ],
                ['apontar lacunas na sua explicação', 'substituir a leitura do material'],
                ['sugerir plano e cronograma', 'aceitar referências sem conferir'],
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
          titulo: 'Técnicas de estudo com boa evidência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como fazer com a IA'],
              linhas: [
                ['**Recuperação ativa**', 'peça perguntas e responda **sem consultar**'],
                ['**Repetição espaçada**', 'revise em intervalos crescentes (1, 3, 7, 21 dias)'],
                ['**Explicar com suas palavras**', 'explique e peça **o que ficou faltando**'],
                ['**Intercalação**', 'misture tipos de problema na mesma sessão'],
                ['**Exemplos variados**', 'peça casos diferentes do mesmo conceito'],
              ],
              legenda:
                'Estudo ativo e recuperação espaçada estão entre as técnicas com **melhor evidência** de aprendizado. Um pouco de **dificuldade** é **desejável**: facilitar demais reduz o aprendizado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Prompts de estudo (modelos):\n1) "Explique X para um iniciante e depois com mais detalhes."\n2) "Faça 5 perguntas sobre X, UMA por vez, e corrija as minhas respostas."\n3) "Aponte o que ficou faltando na minha explicação: [cole sua explicação]."\n4) "Crie 10 flashcards sobre X com pergunta e resposta curta."\n5) "Monte um plano de 2 semanas para aprender X, 40 min por dia, com revisões espaçadas."',
              legenda: 'Note o padrão: **você produz primeiro**, a IA **corrige e complementa**.',
            },
          ],
        },
        {
          titulo: 'Pesquisa com fontes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Boa prática'],
              linhas: [
                ['Explorar', 'peça mapa do assunto, termos e autores'],
                ['Buscar', 'use a busca/base acadêmica e abra os links'],
                ['Ler', 'leia o original; use a IA para tirar dúvidas'],
                ['Conferir', 'citação existe? diz o que se afirma?'],
                ['Registrar', 'guarde título, autor, ano e link'],
                ['Citar', 'cite as fontes reais e declare o uso de IA quando exigido'],
              ],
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
          titulo: 'Roteiro: uma sessão de estudo de 30 minutos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o objetivo', texto: '"Entender X e resolver 3 exercícios."' },
                { titulo: 'Leia ou assista ao material', texto: 'A fonte principal vem primeiro.' },
                { titulo: 'Explique com suas palavras', texto: 'Escreva sem consultar.' },
                { titulo: 'Peça correção e lacunas', texto: 'A IA aponta o que faltou.' },
                { titulo: 'Responda perguntas uma por vez', texto: 'Sem espiar; depois compare.' },
                { titulo: 'Faça exercícios sem ajuda', texto: 'Use a IA só para conferir.' },
                { titulo: 'Crie flashcards', texto: 'Dos pontos que errou.' },
                { titulo: 'Agende as revisões', texto: '1, 3, 7 e 21 dias.' },
              ],
            },
          ],
        },
        {
          titulo: 'Agenda de revisão espaçada (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Gerando datas de revisão espaçada (dados FICTÍCIOS)\nfrom datetime import date, timedelta\n\nestudou_em = date(2027, 1, 4)\nfor dias in (1, 3, 7, 21):\n    print(f"Revisar em {estudou_em + timedelta(days=dias)} (+{dias} dias)")',
              legenda:
                'Um **calendário simples** de revisões vale mais do que "estudar tudo na véspera".',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Aprender **continuamente** é requisito em tecnologia. Quem usa a IA para **aprender melhor** (e não só para "entregar mais rápido") **constrói competência real**, e consegue **explicar o que fez** em entrevistas e revisões.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Pedir a resposta antes de tentar.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar referências e citações** sem procurar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ilusão de aprendizado**: entender a explicação não é saber fazer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Estudar só com IA**, sem livros, aulas e prática.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Violar regras de integridade acadêmica.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em conteúdo técnico** sem testar (código, fórmulas).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Regras da instituição.** Cada escola, curso ou empresa define **quando e como** a IA pode ser usada e **como declarar** o uso. Em caso de dúvida, **pergunte antes** e **cite** quando exigido.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma estudante pedia à IA **a solução de cada lista** e, na prova, travava. Mudou o método: **tentava sozinha**, pedia **dicas** (não respostas), **explicava o raciocínio** e usava a IA para **criar questões novas**. Em um mês, **as notas subiram** e ela passou a **se sentir mais segura**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ciência do aprendizado e uso crítico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **curva do esquecimento** mostra que a memória decai rápido sem revisão; a **repetição espaçada** combate isso. O **efeito do teste** (*testing effect*) indica que **recuperar** informação fortalece a memória mais do que reler. A **carga cognitiva** e as **dificuldades desejáveis** (intercalação, variação, espaçamento) melhoram a **transferência** do aprendizado. A IA pode **adaptar a dificuldade**, mas tende a **ser excessivamente prestativa**: instrua-a a **não dar a resposta de imediato** ("aja como tutor socrático"). Em **pesquisa**, use a IA para **ampliar buscas** (sinônimos, termos em inglês), mas faça **leitura crítica**: avalie **autoria, método, data e conflitos de interesse**. **Referências inventadas** são um risco conhecido: valide em **bases acadêmicas** e **DOI**. Em textos, a **integridade acadêmica** pede **originalidade** e **transparência**. **Detectores de IA** são **pouco confiáveis**; a melhor proteção é **processo documentado** (rascunhos, notas, versões). Para **idiomas**, a IA é ótima para **conversação e correção**; para **matemática e ciências**, **verifique passo a passo**. Construa um **sistema pessoal**: anotações, flashcards e revisões, com a IA como **apoio**, e não como **muleta**.',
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
                ['Estudo ativo', 'responder antes de ver a resposta'],
                ['Espaçamento', 'revisões em 1, 3, 7, 21 dias'],
                ['Pesquisa', 'abrir e conferir as fontes'],
                ['Tutor', 'peça perguntas e correção, não só respostas'],
                ['Integridade', 'siga as regras e cite o uso de IA'],
                ['Cuidado', 'não terceirizar o aprendizado'],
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
                  'Por que responder antes de ver a resposta?',
                  'porque a recuperação ativa fortalece a memória e o aprendizado',
                ],
                [
                  'O que é repetição espaçada?',
                  'revisar o conteúdo em intervalos crescentes de tempo',
                ],
                [
                  'Como evitar referências inventadas?',
                  'procurando cada fonte em bases confiáveis e abrindo os links',
                ],
                [
                  'Como usar a IA como tutor?',
                  'pedindo perguntas, correção e lacunas, em vez de respostas prontas',
                ],
                [
                  'O que fazer sobre as regras de IA na escola ou no trabalho?',
                  'consultar e seguir a política, declarando o uso quando exigido',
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
                'Próxima aula: **Memória, projetos e instruções personalizadas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
