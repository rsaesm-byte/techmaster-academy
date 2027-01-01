import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sociedade.m01.a04',
  resumo:
    'Ética, privacidade e LGPD: ética profissional, dado pessoal, dado sensível, princípios, base legal, consentimento, direitos do titular, ANPD, incidentes, viés algorítmico, propriedade intelectual',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Poder técnico exige responsabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Profissionais de TI têm acesso a **sistemas, dados e decisões** que afetam a vida de muitas pessoas: quem consegue crédito, quem é atendido primeiro, quais informações aparecem. Por isso, além de conhecimento técnico, é preciso **ética profissional**: agir com honestidade, respeitar a privacidade, cuidar da segurança, não causar dano e assumir responsabilidade pelos resultados do trabalho.',
            },
            {
              tipo: 'texto',
              texto:
                'No Brasil, a **LGPD** (Lei Geral de Proteção de Dados, Lei 13.709/2018) estabelece regras para o **tratamento de dados pessoais**. Ela vale para empresas, órgãos públicos e qualquer organização que colete, use, armazene ou compartilhe dados de pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Quem tem acesso a dados é como quem recebeu a **chave da casa** de alguém para um reparo: pode entrar para o que foi combinado, e tem o dever de cuidar e de não usar para outros fins.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de dado', 'Definição', 'Exemplos'],
              linhas: [
                [
                  'Dado pessoal',
                  'informação sobre pessoa identificada ou identificável',
                  'nome, e-mail, telefone, localização',
                ],
                [
                  'Dado pessoal sensível',
                  'revela aspectos delicados e pode gerar discriminação',
                  'saúde, religião, opinião política, origem racial, biometria, dado genético',
                ],
                [
                  'Dado anonimizado',
                  'não permite identificar a pessoa',
                  'estatísticas sem identificação',
                ],
              ],
              legenda: 'Dados sensíveis exigem **mais cuidado** e bases legais mais restritas.',
            },
          ],
        },
        {
          titulo: 'Quem é quem na LGPD',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Quem é'],
              linhas: [
                ['Titular', 'a pessoa a quem os dados se referem'],
                ['Controlador', 'quem decide como e por que os dados são tratados'],
                ['Operador', 'quem trata os dados em nome do controlador'],
                ['Encarregado (DPO)', 'canal de comunicação com titulares e com a autoridade'],
                ['ANPD', 'Autoridade Nacional de Proteção de Dados, que fiscaliza'],
              ],
              legenda: 'Conhecer os papéis ajuda a saber a quem recorrer em cada situação.',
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
          titulo: 'Princípios e bases legais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Ideia'],
              linhas: [
                ['Finalidade', 'usar os dados só para o motivo informado'],
                ['Adequação', 'o uso deve ser compatível com a finalidade'],
                ['Necessidade', 'coletar apenas o mínimo necessário'],
                ['Transparência', 'informar o titular com clareza'],
                ['Segurança', 'proteger contra acessos indevidos e incidentes'],
                ['Não discriminação', 'não usar dados para fins discriminatórios'],
                ['Responsabilização', 'demonstrar que as regras são seguidas'],
              ],
              legenda: 'Esses princípios orientam qualquer decisão sobre dados.',
            },
            {
              tipo: 'texto',
              texto:
                'O tratamento também precisa de uma **base legal**. Alguns exemplos: **consentimento** do titular, **cumprimento de obrigação legal**, **execução de contrato** e **proteção da vida**. O consentimento deve ser **livre, informado e específico**, e pode ser **revogado**.',
            },
          ],
        },
        {
          titulo: 'Direitos do titular',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Confirmar** se seus dados são tratados e **acessar** esses dados.',
                '**Corrigir** dados incompletos, inexatos ou desatualizados.',
                'Pedir **anonimização**, bloqueio ou **eliminação** de dados desnecessários.',
                'Solicitar a **portabilidade** a outro fornecedor.',
                'Saber com quem os dados foram **compartilhados**.',
                '**Revogar** o consentimento.',
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const sensiveis = ["saude", "religiao", "biometria", "opiniao politica", "origem racial"];\nfunction ehSensivel(campo) {\n  return sensiveis.includes(campo.toLowerCase());\n}\nconst campos = ["nome", "Saude", "email", "biometria"];\nfor (const c of campos) {\n  console.log(c + ": " + (ehSensivel(c) ? "sensivel" : "comum"));\n}',
              legenda: 'Classificar os campos é o primeiro passo de um **inventário de dados**.',
            },
          ],
        },
        {
          titulo: 'Ética algorítmica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas que decidem ou recomendam (crédito, contratação, conteúdo) aprendem com dados do passado e podem **reproduzir vieses** existentes, discriminando grupos de pessoas. Práticas de mitigação incluem **revisar os dados de treino**, **testar resultados por grupo**, manter **revisão humana** em decisões importantes e oferecer **explicações** e canais de contestação.',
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
          titulo: 'Revisão de privacidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os dados', texto: 'Todos os campos coletados por um sistema.' },
                { titulo: 'Marque os sensíveis', texto: 'Saúde, religião, biometria e similares.' },
                { titulo: 'Justifique a finalidade', texto: 'Para que cada dado é usado?' },
                { titulo: 'Remova o desnecessário', texto: 'Campos sem finalidade saem.' },
                {
                  titulo: 'Defina acesso e prazo',
                  texto: 'Quem acessa e por quanto tempo se guarda.',
                },
                { titulo: 'Crie um canal', texto: 'Para o titular exercer seus direitos.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sistema: cadastro de alunos (FICTÍCIO)\nDado          Finalidade             Sensível?  Guardar por\nNome          identificar            não        enquanto matriculado\nE-mail        enviar avisos          não        enquanto matriculado\nLaudo médico  adaptar avaliações     sim        até o fim do curso\nRevisão: remover o campo religião (sem finalidade)',
              legenda:
                'O inventário mostra **o que se coleta e por quê**: o que não tem motivo, não deve existir.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça o **inventário de dados** de um aplicativo que você usa, marcando os sensíveis.',
                'Explique por que **coletar tudo "para o futuro"** viola o princípio da necessidade.',
                'Dê **dois exemplos** de viés em um sistema de seleção de currículos.',
                'Escreva uma mensagem curta **informando o titular** sobre como seus dados serão usados.',
              ],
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
              texto:
                '**Compartilhar dados por conveniência**, como enviar planilhas com dados pessoais por aplicativos de mensagem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acessar dados sem necessidade**: curiosidade não é justificativa e o acesso costuma ser registrado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar dados para sempre** sem prazo nem finalidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar vazamentos**: incidentes devem ser comunicados internamente e seguir o procedimento da empresa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Copiar código, imagens ou textos de terceiros exige respeitar **licenças** e **direitos autorais**. Use material livre ou com a devida autorização e atribuição.',
            },
          ],
        },
        {
          titulo: 'Por dentro: privacidade desde a concepção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O princípio de **privacidade desde a concepção** (*privacy by design*) diz que a proteção de dados deve ser pensada **desde o início** do projeto, e não adicionada depois. Na prática: coletar o mínimo, usar **pseudonimização** quando possível, **criptografar** dados sensíveis, limitar **acessos** por função e registrar **quem acessou o quê**. Isso reduz o risco de incidentes e facilita demonstrar conformidade com a lei.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é a LGPD?** Lei que regula o tratamento de dados pessoais no Brasil.',
                '**Dado pessoal x sensível?** O sensível revela aspectos delicados, como saúde e religião.',
                '**Cite princípios.** Finalidade, necessidade, transparência e segurança.',
                '**O que é viés algorítmico?** Resultado injusto causado por dados ou modelo.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em suporte e administração de sistemas, é comum ter **acessos privilegiados**: ver caixas de e-mail, documentos e cadastros. Regras práticas: acessar **apenas o necessário para o chamado**, **registrar** o que foi feito, **não copiar** dados para locais pessoais e **comunicar** qualquer suspeita de vazamento. Essa postura protege as pessoas atendidas, a empresa e o próprio profissional, que pode ser responsabilizado por uso indevido.',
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
                ['LGPD', 'lei brasileira de proteção de dados pessoais'],
                ['Dado sensível', 'saúde, religião, biometria, origem racial e outros'],
                ['Princípios', 'finalidade, necessidade, transparência, segurança'],
                ['Titular', 'a pessoa a quem os dados se referem'],
                ['Privacy by design', 'pensar a privacidade desde o início'],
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
                ['O que é base legal?', 'justificativa legal para tratar dados'],
                ['O consentimento pode ser revogado?', 'sim'],
                ['Quem fiscaliza a LGPD?', 'a ANPD'],
                ['Acessar dados por curiosidade é aceitável?', 'não'],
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
                'Próxima aula: **Acessibilidade, diversidade e o futuro do trabalho**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
