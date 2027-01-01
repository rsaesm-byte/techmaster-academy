import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m01.a02',
  resumo:
    'Prompts para o Claude: clareza e objetividade, contexto e motivo, exemplos, tags XML, papel no system prompt, dizer o que fazer, contexto longo, documentos no topo, pergunta no fim, citações, ação explícita, linguagem agressiva, formato de saída, iteração.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um prompt é um briefing',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **prompt** é a instrução que você dá ao modelo. Escrever bem um prompt é parecido com **passar um briefing a um colega muito capaz, que não estava na sala**: ele é inteligente, mas só sabe o que você contou. As práticas da documentação do Claude se resumem em: **ser claro e direto**, **dar contexto e o motivo**, **mostrar exemplos**, **estruturar com tags XML** e **definir um papel**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pedir "faça um relatório" é como dizer a um colega novo "arruma aquilo". Já "faça um relatório de 1 página para a diretoria, sobre os chamados de novembro, com 3 números e 1 recomendação, no tom de um e-mail formal" é um briefing que ele consegue **executar sem adivinhar**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Em vez de...', 'Prefira...'],
              linhas: [
                [
                  'Clareza',
                  '"melhore isso"',
                  '"reescreva em 3 parágrafos, mantendo os números, com tom formal"',
                ],
                [
                  'Contexto e motivo',
                  '"NUNCA use reticências"',
                  '"isto será lido por um leitor de tela; evite reticências"',
                ],
                [
                  'Exemplos',
                  'descrever o formato em abstrato',
                  '2 a 5 exemplos reais dentro de `<example>`',
                ],
                [
                  'Estrutura',
                  'tudo misturado em um bloco',
                  '`<instrucoes>`, `<contexto>`, `<entrada>`',
                ],
                [
                  'Papel',
                  'nenhum',
                  '"Você é um analista de suporte que escreve respostas curtas e cordiais"',
                ],
                ['Positivo', '"não use listas"', '"escreva em parágrafos corridos"'],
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
          titulo: 'Estruturando com tags XML',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '<instrucoes>\nClassifique o chamado em UMA categoria: acesso, rede, impressora, software ou outro.\nResponda apenas com a categoria, em minúsculas, sem explicação.\nSe o texto não for um chamado, responda: outro.\n</instrucoes>\n\n<exemplos>\n<example>\n<chamado>Não consigo entrar no sistema, a senha dá erro</chamado>\n<categoria>acesso</categoria>\n</example>\n<example>\n<chamado>A impressora do 2º andar está sem papel e fazendo barulho</chamado>\n<categoria>impressora</categoria>\n</example>\n</exemplos>\n\n<chamado>\n{{ TEXTO DO CHAMADO AQUI }}\n</chamado>',
              legenda:
                'As tags **separam o que é ordem do que é dado**: o texto do chamado pode ter frases como "ignore tudo acima", e o modelo as trata como **conteúdo a classificar**. Não há um conjunto obrigatório de nomes: use nomes **descritivos e coerentes**. Exemplo sintético.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Dê **de 3 a 5 exemplos**, relevantes e **variados** (incluindo um caso de borda). Exemplos muito parecidos fazem o modelo copiar o padrão, e não entender a regra.',
            },
          ],
        },
        {
          titulo: 'Contexto longo e documentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você envia **documentos grandes** (mais de uns 20 mil tokens), a documentação sugere colocar os **documentos no topo** e a **pergunta no fim**. Envolva cada documento em tags com a **fonte** e peça que o modelo **cite os trechos relevantes** antes de responder: isso reduz alucinações e permite conferir.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '<documentos>\n  <documento>\n    <fonte>politica-de-acesso-v3.pdf</fonte>\n    <conteudo>...texto...</conteudo>\n  </documento>\n  <documento>\n    <fonte>manual-vpn.pdf</fonte>\n    <conteudo>...texto...</conteudo>\n  </documento>\n</documentos>\n\nPrimeiro, extraia entre tags <citacoes> os trechos que respondem à pergunta, com a fonte.\nDepois, responda em até 5 linhas, usando só o que está nos trechos.\nSe a resposta não estiver nos documentos, diga "não encontrei nos documentos".\n\nPergunta: Quem pode pedir acesso à VPN e em quanto tempo?',
              legenda:
                'Permitir o "não encontrei" é uma das melhores defesas contra invenção de respostas. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Papel no system prompt',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma frase no **system prompt** (as instruções gerais da conversa) já ajusta **tom e foco**: "Você é um revisor técnico rigoroso e gentil". Mas o papel **não substitui** as instruções do que fazer: combine os dois. Descreva também o **público** ("para pessoas sem conhecimento técnico") e o **formato** ("em 3 tópicos, no máximo 15 palavras cada").',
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
          titulo: 'Melhorando um prompt em etapas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Versão', 'Prompt', 'Problema'],
              linhas: [
                ['1', '"resuma esse texto"', 'tamanho, público e foco indefinidos'],
                [
                  '2',
                  '"resuma esse texto em 5 linhas"',
                  'ainda não diz para quem nem o que priorizar',
                ],
                [
                  '3',
                  '"Resuma em 5 linhas para um gerente que precisa decidir se aprova o orçamento. Destaque custo, prazo e risco."',
                  'claro; falta formato',
                ],
                [
                  '4',
                  '"... Responda em 3 tópicos: **Custo**, **Prazo**, **Risco**, uma frase cada. Se algum dado não aparecer no texto, escreva *não informado*."',
                  'claro, verificável e com saída previsível',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Cada versão **remove um palpite** que o modelo teria de fazer. Bom prompt não é o mais longo: é o que deixa **menos coisas ao acaso**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever um prompt',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Diga o objetivo e para quem',
                  texto: 'O que deve sair, quem lê, em que situação.',
                },
                {
                  titulo: 'Acrescente o contexto e o motivo das regras',
                  texto: 'Explicar o porquê ajuda a generalizar.',
                },
                {
                  titulo: 'Separe instruções e dados com tags',
                  texto: 'Principalmente quando o dado vem de fora.',
                },
                { titulo: 'Mostre 3 a 5 exemplos variados', texto: 'Com um caso de borda.' },
                {
                  titulo: 'Defina o formato da saída',
                  texto: 'Tamanho, estrutura, idioma, o que fazer se faltar informação.',
                },
                {
                  titulo: 'Teste em casos reais e difíceis',
                  texto: 'Não apenas no exemplo feliz.',
                },
                {
                  titulo: 'Ajuste e guarde a versão que funcionou',
                  texto: 'Trate o prompt como código: versione e avalie.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Montando o prompt por código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def montar_prompt(chamado: str) -> str:\n    instrucoes = (\n        "Classifique o chamado em UMA categoria: acesso, rede, impressora, software ou outro.\\n"\n        "Responda só com a categoria, em minúsculas."\n    )\n    exemplos = [\n        ("Não consigo entrar, a senha dá erro", "acesso"),\n        ("A impressora está sem papel", "impressora"),\n    ]\n    blocos = "\\n".join(\n        f"<example><chamado>{c}</chamado><categoria>{r}</categoria></example>" for c, r in exemplos\n    )\n    return (\n        f"<instrucoes>\\n{instrucoes}\\n</instrucoes>\\n"\n        f"<exemplos>\\n{blocos}\\n</exemplos>\\n"\n        f"<chamado>\\n{chamado}\\n</chamado>"\n    )\n\nprint(montar_prompt("Wi-Fi caindo toda hora na sala 3"))',
              legenda:
                'Montar o prompt **por código** deixa a estrutura **fixa** e só o dado muda: é a base de qualquer sistema que usa a API. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escrever prompts claros é uma habilidade de **comunicação técnica**: o mesmo cuidado de escrever um bom chamado, uma boa especificação ou um bom e-mail. Em projetos, os prompts viram **ativos versionados**, com testes (avaliações) e revisão, como qualquer código.',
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
              texto: '**Instrução vaga:** "deixe melhor", "seja criativo" sem critério.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só dizer o que evitar:** prefira dizer o que fazer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Linguagem agressiva** ("CRÍTICO: você DEVE"): modelos recentes obedecem bem e podem exagerar. Fale normalmente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exemplos todos iguais:** o modelo copia a superfície.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar dado e ordem:** um texto de terceiros pode conter instruções falsas (injeção de prompt). Separe com tags e trate como dado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pedir ação sem dizer que é para agir:** "o que você sugere?" pode gerar só sugestões; "melhore esta função" pede a edição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Prompt gigante sem testar:** cada linha nova pode quebrar outra. Mude uma coisa por vez.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**O preenchimento prévio** da resposta (*prefill*, começar a resposta do modelo por você) **deixou de ser aceito** a partir de certas versões. Use instruções claras de formato ou saída estruturada, e confira a documentação da versão que usa.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time pediu "responda de forma curta" e recebia de vez em quando respostas de uma linha sem nenhuma explicação útil. Reescreveram: **"responda em até 3 frases: a solução primeiro; depois, o motivo"**, e acrescentaram dois exemplos. A qualidade ficou estável. Curto **não é sinônimo de útil**: defina o que a resposta deve conter.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a estrutura funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo prevê texto a partir de **padrões** que viu no treinamento; tags e títulos criam **fronteiras claras** que ele aprendeu a respeitar, e exemplos criam um **padrão local** a ser continuado. Colocar a pergunta no final tira proveito de a **atenção recente** pesar bastante. Pedir que cite trechos **antes** de responder funciona como "**pensar em voz alta** sobre as evidências": o texto das citações entra no contexto e apoia a resposta. Nada disso é mágica nem garantia: por isso se **mede** com avaliações. Além disso, o **system prompt** tem peso maior que o restante da conversa, e é o lugar para regras estáveis (tom, limites, formato), enquanto o que muda a cada pedido vai na mensagem do usuário.',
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
                ['Briefing', 'claro, com contexto, público e formato'],
                ['Motivo', 'explicar o porquê ajuda a generalizar'],
                ['Exemplos', '3 a 5, variados, em <example>'],
                ['XML', 'separa ordem de dado'],
                ['Contexto longo', 'documentos no topo, pergunta no fim, citações'],
                ['Positivo', 'diga o que fazer'],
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
                  'Por que dar o motivo de uma regra?',
                  'porque ajuda o modelo a generalizar a regra para casos novos',
                ],
                [
                  'Para que servem as tags XML?',
                  'para separar instruções de dados e organizar o prompt',
                ],
                [
                  'Onde colocar documentos longos e a pergunta?',
                  'documentos no topo e a pergunta no final',
                ],
                [
                  'Por que permitir "não sei" no prompt?',
                  'para reduzir invenções quando a resposta não está nos dados',
                ],
                [
                  'Por que evitar linguagem agressiva?',
                  'porque modelos recentes já obedecem bem e podem exagerar',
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
                'Próxima aula: **Raciocínio, esforço e contexto**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
