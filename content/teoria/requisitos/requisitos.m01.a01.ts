import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'requisitos.m01.a01',
  resumo:
    'O que são requisitos: necessidade, engenharia de requisitos, funcional, não funcional, regra de negócio, restrição, partes interessadas, níveis de requisito, ambiguidade, omissão, mudança',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que começar pelos requisitos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **requisito** é uma necessidade que o sistema precisa atender para ser útil. A **engenharia de requisitos** é o conjunto de atividades para **descobrir**, **escrever**, **validar** e **gerenciar** essas necessidades. Projetos costumam falhar menos por problemas de programação e mais por **não entenderem direito o que era preciso**: entregam algo que funciona, mas que ninguém queria.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como a **planta de uma casa**: antes de levantar paredes, combina-se quantos quartos, quanto gastar e que materiais usar. Mudar a planta no papel custa quase nada; mudar com a casa pronta custa muito.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Responde', 'Exemplo'],
              linhas: [
                ['Funcional (RF)', 'o que o sistema faz', 'cadastrar cliente, emitir nota'],
                [
                  'Não funcional (RNF)',
                  'como ele faz, com que qualidade',
                  'responder em até 2 segundos',
                ],
                ['Regra de negócio', 'política da empresa', 'desconto máximo de 10%'],
                ['Restrição', 'limite imposto à solução', 'usar o banco já contratado'],
              ],
              legenda: 'Todos entram no escopo, mesmo que alguns não sejam "funções" visíveis.',
            },
          ],
        },
        {
          titulo: 'Partes interessadas (stakeholders)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Stakeholders** são as pessoas e áreas afetadas pelo sistema ou que o influenciam: **usuários**, **clientes**, **gestores**, **TI**, **suporte**, **jurídico**, **auditoria**. Esquecer um grupo costuma gerar requisitos ausentes descobertos só depois do lançamento.',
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
          titulo: 'Níveis e tipos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Foco', 'Exemplo'],
              linhas: [
                ['Negócio', 'por que o projeto existe', 'reduzir em 30% o tempo de atendimento'],
                ['Usuário', 'o que as pessoas precisam fazer', 'abrir e acompanhar chamados'],
                [
                  'Sistema',
                  'o que o software deve fazer',
                  'permitir filtrar chamados por situação',
                ],
              ],
              legenda: 'Os requisitos de **sistema** devem ser rastreáveis até os de **negócio**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando ouvir "preciso de um botão para exportar", pergunte **por quê**. Muitas vezes a necessidade real é "enviar dados ao financeiro".',
            },
          ],
        },
        {
          titulo: 'Exemplos de não funcionais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Exemplo mensurável'],
              linhas: [
                ['Desempenho', 'tela carrega em até 2 segundos com 100 usuários'],
                ['Segurança', 'senhas com no mínimo 10 caracteres e bloqueio após 5 erros'],
                ['Disponibilidade', 'funcionar 99,5% do horário comercial'],
                ['Usabilidade', 'tarefa concluída em até 3 cliques'],
                [
                  'Compatibilidade',
                  'funcionar nas duas últimas versões dos navegadores principais',
                ],
              ],
              legenda: 'Não funcional **sem número** vira opinião e não pode ser testado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const lista = [\n  { texto: "Cadastrar cliente", tipo: "RF" },\n  { texto: "Resposta em ate 2 segundos", tipo: "RNF" },\n  { texto: "Emitir relatorio mensal", tipo: "RF" },\n  { texto: "Senha com 10 caracteres ou mais", tipo: "RNF" },\n];\nconst rf = lista.filter((r) => r.tipo === "RF").length;\nconsole.log("RF:" + rf + " RNF:" + (lista.length - rf));',
              legenda:
                'Contar e classificar ajuda a perceber se o projeto está **desequilibrado** (só funções, nada de qualidade).',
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
          titulo: 'Um levantamento inicial',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entenda o problema',
                  texto: 'Qual dor ou oportunidade originou o projeto?',
                },
                {
                  titulo: 'Liste os stakeholders',
                  texto: 'Quem usa, quem decide, quem é afetado.',
                },
                {
                  titulo: 'Colete as necessidades',
                  texto: 'Converse e observe; anote também o que dá errado hoje.',
                },
                { titulo: 'Classifique', texto: 'Funcional, não funcional, regra ou restrição.' },
                { titulo: 'Valide', texto: 'Devolva o resumo para as pessoas confirmarem.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sistema: controle de chamados (FICTÍCIO)\nRF01  O sistema deve permitir abrir um chamado com título e descrição.\nRF02  O sistema deve permitir encerrar um chamado.\nRNF01 A tela de abertura deve carregar em até 2 segundos.\nRN01  Chamado encerrado não pode ser reaberto após 30 dias.',
              legenda: 'Cada item tem **identificador** e tipo: isso facilita conversar e testar.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha um aplicativo que você usa e escreva **três RF** e **dois RNF** dele.',
                'Liste **cinco stakeholders** de um sistema de biblioteca escolar.',
                'Transforme "o sistema deve ser seguro" em **dois requisitos mensuráveis**.',
                'Separe uma **regra de negócio** de uma **restrição** em um sistema de vendas.',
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
                '**Confundir solução com necessidade**: "quero um menu" não diz o que a pessoa precisa fazer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar os requisitos não funcionais** até o sistema ficar lento ou inseguro em produção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ouvir só quem pede mais alto** e esquecer usuários silenciosos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Requisitos escondidos em e-mails e conversas**, sem registro central.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Requisitos **mudam**. O objetivo não é impedir a mudança, e sim **mudar com consciência**, registrando e avaliando o impacto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que os problemas de requisitos custam tanto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um defeito de requisito descoberto **no início** custa uma conversa; o mesmo defeito descoberto **depois da entrega** exige refazer projeto, código, testes e treinamento. As causas mais comuns são **ambiguidade** (duas pessoas entendem coisas diferentes), **omissão** (faltou perguntar), **inconsistência** (requisitos que se contradizem) e **mudança sem controle**. A engenharia de requisitos ataca cada uma com técnicas de conversa, escrita clara, revisão e rastreabilidade.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Qual a diferença entre RF e RNF?** O que o sistema faz e com que qualidade ele faz.',
                '**Quem são os stakeholders?** Todas as pessoas e áreas afetadas ou influentes.',
                '**Por que requisitos são importantes?** Porque alinham expectativas e reduzem retrabalho.',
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
                'No dia a dia, o analista de requisitos funciona como **tradutor** entre o negócio e a tecnologia. Ele escuta a linguagem da área, transforma em frases que o time técnico possa construir e testar, e devolve à área o que foi entendido. Por isso **clareza na escrita**, **curiosidade** e **organização dos registros** pesam tanto quanto o conhecimento técnico. Ter um repositório único com a lista de requisitos, suas versões e as decisões tomadas evita que informações importantes fiquem perdidas em conversas de corredor.',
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
                ['Requisito', 'necessidade que o sistema deve atender'],
                ['RF x RNF', 'o que faz x como faz'],
                ['Regra de negócio', 'política da empresa'],
                ['Restrição', 'limite à solução'],
                ['Stakeholders', 'todos os afetados'],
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
                ['Um requisito "fácil de usar" é bom?', 'não, é vago'],
                ['RNF precisa de quê?', 'medida verificável'],
                ['Requisitos mudam?', 'sim; controle e registre'],
                ['Qual o nível mais alto?', 'requisitos de negócio'],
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
                'Próxima aula: **Elicitação: descobrindo as necessidades**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
