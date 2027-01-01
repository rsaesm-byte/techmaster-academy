import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'testes.m01.a01',
  resumo:
    'Fundamentos de teste: erro, defeito e falha, objetivos do teste, verificação e validação, depuração, os sete princípios do teste, teste exaustivo impossível, paradoxo do pesticida, agrupamento de defeitos, teste cedo, contexto, falácia da ausência de defeitos',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Para que serve testar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Testar** software é executá-lo (ou analisá-lo) com o objetivo de **encontrar defeitos**, **avaliar a qualidade** e **reduzir o risco** de que ele falhe com o usuário. Quem testa não "aprova" nem "reprova" pessoas: fornece **informação** para que a equipe decida se o produto está pronto. Por isso um bom testador é curioso, cuidadoso e claro ao comunicar o que viu.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no testador como o **inspetor de qualidade** de uma fábrica: ele não fabrica o produto, mas sabe onde ele costuma quebrar e avisa **antes** que chegue ao cliente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Objetivo', 'O que significa', 'Exemplo'],
              linhas: [
                [
                  'Achar defeitos',
                  'revelar problemas antes do usuário',
                  'o total do pedido soma errado',
                ],
                ['Avaliar qualidade', 'medir se atende ao esperado', 'tempo de resposta aceitável'],
                [
                  'Reduzir risco',
                  'diminuir a chance de falha grave',
                  'testar mais o que trava o faturamento',
                ],
                [
                  'Dar confiança',
                  'apoiar a decisão de liberar',
                  'relatório com o que passou e o que falhou',
                ],
              ],
              legenda:
                'Testar é uma atividade de **informação**: o resultado alimenta decisões de negócio.',
            },
          ],
        },
        {
          titulo: 'Erro, defeito e falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Esses três termos parecem sinônimos, mas descrevem **momentos diferentes** de uma mesma história. O **erro** é um engano humano (ler o requisito errado). O **defeito**, ou **bug**, é o resultado desse engano registrado no código, no requisito ou no projeto. A **falha** é o comportamento errado que só aparece **quando o defeito é executado**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nem todo defeito gera falha: um trecho errado que nunca é executado fica "dormindo". E uma falha também pode vir do **ambiente**, como radiação, configuração ou dados, e não apenas de código.',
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
          titulo: 'Os sete princípios do teste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Ideia central', 'Consequência prática'],
              linhas: [
                [
                  '1. Presença de defeitos',
                  'o teste mostra que há defeitos, não que não há',
                  'nunca diga "está 100% correto"',
                ],
                [
                  '2. Exaustivo é impossível',
                  'as combinações são infinitas',
                  'use técnicas e priorize por risco',
                ],
                [
                  '3. Testar cedo',
                  'defeito achado cedo custa menos',
                  'revise requisitos e teste desde o começo',
                ],
                [
                  '4. Defeitos se agrupam',
                  'poucos módulos concentram muitos bugs',
                  'foque onde os defeitos aparecem',
                ],
                [
                  '5. Paradoxo do pesticida',
                  'os mesmos testes deixam de achar defeitos novos',
                  'revise e varie os casos',
                ],
                [
                  '6. Depende do contexto',
                  'um sistema bancário não se testa como um jogo',
                  'adapte a estratégia ao risco',
                ],
                [
                  '7. Falácia da ausência de defeitos',
                  'software sem bugs pode não servir ao usuário',
                  'valide também a necessidade',
                ],
              ],
              legenda:
                'Decore pelo **sentido**: cada princípio responde a uma tentação comum na prática.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Comparando esperado e obtido: o coração de qualquer teste\nfunction testar(nome, esperado, obtido) {\n  const ok = esperado === obtido;\n  console.log((ok ? "PASSOU " : "FALHOU ") + nome);\n}\ntestar("soma", 5, 2 + 3);\ntestar("desconto", 90, 100 - 10);\ntestar("frete", 115, 100 + 5);',
              legenda:
                'Cada teste é uma **pergunta com resposta conhecida**. A terceira linha falha de propósito, mostrando como o testador descobre a diferença.',
            },
          ],
        },
        {
          titulo: 'Verificação, validação e depuração',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Atividade', 'Pergunta', 'Quem faz'],
              linhas: [
                [
                  'Verificação',
                  'construímos certo? (contra a especificação)',
                  'testadores e revisores',
                ],
                [
                  'Validação',
                  'construímos o produto certo? (contra a necessidade)',
                  'usuários e testadores',
                ],
                ['Depuração', 'onde está a causa e como corrigir?', 'desenvolvedores'],
              ],
              legenda:
                'O **teste** encontra a falha; a **depuração** localiza e corrige o defeito que a causou.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Guarde a frase: **verificação** confere o **documento**; **validação** confere o **desejo do usuário**. É pergunta clássica de prova.',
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
          titulo: 'Rastreando uma falha até a origem',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Reproduza a falha',
                  texto: 'Anote os passos exatos que levam ao comportamento errado.',
                },
                {
                  titulo: 'Compare com o esperado',
                  texto: 'Releia o requisito para confirmar que é mesmo uma falha.',
                },
                {
                  titulo: 'Localize o defeito',
                  texto:
                    'Em conjunto com quem desenvolve, ache o trecho ou o requisito com problema.',
                },
                {
                  titulo: 'Entenda o erro',
                  texto: 'Pergunte por que aconteceu: requisito ambíguo? pressa? falta de revisão?',
                },
                {
                  titulo: 'Reteste',
                  texto:
                    'Depois da correção, repita o caso e confira o que mais pode ter sido afetado.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Requisito:  frete grátis a partir de R$ 100\nCódigo:     se (total > 100) frete = 0\nTeste:      total = 100 -> frete cobrado (esperado: grátis)\nFalha:      o cliente de R$ 100,00 paga frete\nDefeito:    ">" no lugar de ">="\nErro:       entendeu "acima de" em vez de "a partir de"',
              legenda:
                'Note como a **causa** (erro) está longe do **sintoma** (falha). Bons testes ajudam a encurtar esse caminho.',
            },
          ],
        },
        {
          titulo: 'No dia a dia da equipe',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Testadores participam da **revisão de requisitos**: ambiguidade é defeito futuro.',
                'Registram o que foi testado, o que passou, o que falhou e o que **não** foi testado.',
                'Conversam com desenvolvedores de forma **objetiva e sem culpa**: o alvo é o defeito, não a pessoa.',
                'Usam o **risco** para decidir onde gastar mais esforço.',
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
          titulo: 'Armadilhas comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que testar prova que está tudo certo.** Só mostra a presença de defeitos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Deixar o teste para o fim do projeto.** Defeitos de requisito descobertos tarde custam caro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Repetir sempre os mesmos casos** e se surpreender quando bugs novos escapam (paradoxo do pesticida).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir os termos** erro, defeito e falha em relatórios e em provas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Usar dados reais de clientes** em testes sem anonimizar fere a LGPD: prefira dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o teste exaustivo é impossível',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um campo que aceita um número de 10 dígitos já tem **dez bilhões de valores**. Some vários campos, estados do sistema e ambientes diferentes e o total explode. Por isso se usam **técnicas** (partição, valor limite), **priorização por risco** e **automação** para cobrir o que importa com um número viável de testes. Decidir **o que não testar** também é uma decisão de engenharia, registrada e comunicada.',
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
                ['Erro', 'engano humano'],
                ['Defeito', 'problema no artefato'],
                ['Falha', 'comportamento errado observado'],
                ['Princípios', '7, do "presença de defeitos" à "falácia"'],
                ['Verificação x validação', 'certo o produto x o produto certo'],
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
                ['Qual a ordem de causa e efeito?', 'erro, defeito, falha'],
                ['Por que testar cedo?', 'defeitos achados cedo custam menos'],
                [
                  'O que é o paradoxo do pesticida?',
                  'testes repetidos deixam de achar defeitos novos',
                ],
                ['Testar prova ausência de defeitos?', 'não, só mostra presença'],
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
                'Próxima aula: **Níveis e tipos de teste**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
