import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a01',
  resumo:
    'Fundamentos do teste no CTFL 4.0: objetivos do teste, teste versus depuração, erro, defeito e falha, causa-raiz, os sete princípios do teste, exame de 40 questões, capítulo 1 com 8 questões',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que o exame cobra do capítulo 1',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **CTFL 4.0** é o exame de entrada do ISTQB. Ele tem **40 questões de múltipla escolha**, **60 minutos** e exige **65%** (26 acertos). O capítulo 1, **Fundamentos de teste**, vale **8 questões** e é o vocabulário de todo o resto: quem não domina esses termos erra questões dos outros capítulos por confundir palavras parecidas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no capítulo 1 como o **alfabeto** da prova. Você só consegue ler as perguntas dos capítulos seguintes se reconhecer as letras: erro, defeito, falha, teste, depuração, princípio.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado', 'Exemplo fictício'],
              linhas: [
                [
                  'Erro (engano)',
                  'ação humana que produz um resultado incorreto',
                  'pessoa entende que o desconto é de 10% e não de 100',
                ],
                [
                  'Defeito',
                  'imperfeição no produto de trabalho (código, requisito, documento)',
                  'a condição do desconto foi escrita com o sinal trocado',
                ],
                [
                  'Falha',
                  'comportamento observado diferente do esperado, durante a execução',
                  'o sistema cobra o dobro no caixa',
                ],
              ],
              legenda:
                'A cadeia é sempre **erro → defeito → falha**. A falha só aparece se o defeito for **executado**.',
            },
          ],
        },
        {
          titulo: 'Por que testar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Testar reduz o **risco** de falhas em produção e gera **informação** para quem decide. Os objetivos típicos do teste são: avaliar produtos de trabalho, provocar falhas e encontrar defeitos, garantir a cobertura exigida, reduzir o nível de risco, verificar requisitos, validar se atende às necessidades dos usuários, fornecer informação para decisões e cumprir exigências contratuais ou legais.',
            },
            {
              tipo: 'lista',
              itens: [
                '**Verificação** pergunta: estamos construindo o produto corretamente, conforme a especificação?',
                '**Validação** pergunta: estamos construindo o produto certo, que atende à necessidade?',
                '**Garantia da qualidade** atua no processo; **teste** atua no produto e é uma forma de controle da qualidade.',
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
          titulo: 'Teste não é depuração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Teste** mostra falhas. **Depuração** (debugging) é a atividade de desenvolvimento que **encontra a causa**, corrige o defeito e verifica a correção. No exame, a resposta certa costuma separar bem os papéis: o testador revela a falha, o desenvolvedor depura. O **teste de confirmação** depois da correção volta a ser atividade de teste.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Atividade', 'Quem costuma fazer', 'Resultado'],
              linhas: [
                ['Teste', 'testador ou desenvolvedor', 'revela uma falha'],
                ['Depuração', 'desenvolvedor', 'localiza e corrige o defeito'],
                ['Teste de confirmação', 'testador', 'confirma que a falha sumiu'],
              ],
              legenda: 'Três passos distintos, com objetivos distintos.',
            },
          ],
        },
        {
          titulo: 'Os sete princípios do teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Decore os sete princípios **com o sentido completo**, porque as questões descrevem uma situação e pedem o princípio aplicado.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nº', 'Princípio', 'Ideia central'],
              linhas: [
                [
                  '1',
                  'Teste mostra a presença de defeitos, não a ausência',
                  'nenhum resultado prova que não há defeitos',
                ],
                [
                  '2',
                  'Teste exaustivo é impossível',
                  'use risco e prioridade para escolher o que testar',
                ],
                [
                  '3',
                  'Teste antecipado economiza tempo e dinheiro',
                  'defeito achado cedo custa menos para corrigir',
                ],
                ['4', 'Defeitos se agrupam', 'poucos módulos concentram a maioria dos defeitos'],
                [
                  '5',
                  'Testes se desgastam',
                  'repetir os mesmos testes deixa de achar defeitos novos',
                ],
                [
                  '6',
                  'Teste depende do contexto',
                  'um jogo e um sistema bancário pedem abordagens diferentes',
                ],
                [
                  '7',
                  'Ausência de defeitos é uma falácia',
                  'um sistema sem defeitos conhecidos ainda pode não servir ao usuário',
                ],
              ],
              legenda:
                'O princípio 5 também é chamado de **paradoxo do pesticida** nas versões anteriores do programa.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const defeitosPorModulo = { login: 2, carrinho: 14, pagamento: 9, perfil: 1 };\nconst total = Object.values(defeitosPorModulo).reduce((a, b) => a + b, 0);\nconst ordenado = Object.entries(defeitosPorModulo).sort((a, b) => b[1] - a[1]);\nordenado.forEach(([nome, qtd]) => {\n  console.log(nome + ": " + ((qtd / total) * 100).toFixed(0) + "%");\n});',
              legenda:
                'Dados fictícios: o módulo com mais defeitos recebe mais teste, aplicando o princípio de **agrupamento de defeitos**.',
            },
          ],
        },
        {
          titulo: 'Causa-raiz e contexto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **análise de causa-raiz** procura a origem do problema para evitar que se repita, e não apenas corrigir o sintoma. Ela alimenta a **melhoria de processo**. O teste também depende do **contexto**: ciclo de vida, risco, domínio e restrições mudam o que é adequado.',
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
          titulo: 'Classificando situações',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia a situação',
                  texto: 'Identifique o que aconteceu antes de olhar as alternativas.',
                },
                {
                  titulo: 'Procure a ação humana',
                  texto: 'Se foi uma pessoa entendendo ou escrevendo errado, é **erro**.',
                },
                {
                  titulo: 'Procure o artefato',
                  texto: 'Se está no código, requisito ou documento, é **defeito**.',
                },
                {
                  titulo: 'Procure o comportamento',
                  texto: 'Se apareceu na execução, diferente do esperado, é **falha**.',
                },
                {
                  titulo: 'Confirme o princípio',
                  texto:
                    'Se a questão cita módulos, repetição ou contexto, ligue ao princípio certo.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Situação: analista escreve "maior que 18" em vez de "maior ou igual a 18".\n  -> erro: distração da analista\n  -> defeito: requisito com condição incorreta\n  -> falha: pessoa de 18 anos é barrada no cadastro',
              legenda:
                'Sempre nomeie os **três elos** da cadeia; isso elimina as alternativas enganosas.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva um exemplo fictício de **erro, defeito e falha** para um aplicativo de agenda.',
                'Associe cada situação aos **sete princípios**: poucos módulos com muitos defeitos, repetição inútil de testes, sistema perfeito que ninguém usa.',
                'Explique em duas frases a diferença entre **teste** e **depuração**.',
                'Diga por que **teste exaustivo** é impossível e o que fazer no lugar.',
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
                '**Confundir defeito com falha**: defeito é a causa no artefato; falha é o efeito observado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Dizer que teste **prova** que o software está correto: o princípio 1 afirma o contrário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Achar que **depurar** é parte do papel do testador na definição do programa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Na prova, alternativas com palavras absolutas como **sempre**, **nunca** e **todos** costumam estar erradas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que testar cedo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quanto mais tarde um defeito é achado, mais artefatos dependem dele, e mais caro fica corrigir. Um requisito ambíguo revisado na semana um custa uma conversa; o mesmo requisito descoberto em produção custa código, testes, implantação e reputação. Por isso o princípio 3 conecta-se ao **shift-left**, tema do capítulo 2, e aos **testes estáticos**, tema do capítulo 3.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capítulo 1: **8 questões**, em geral de níveis K1 e K2 (lembrar e entender).',
                'Treine dizer cada termo **com as próprias palavras**, sem decorar só a frase.',
                'Leia as quatro alternativas inteiras antes de marcar.',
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
                'Em um time real, usar os termos certos melhora os chamados: relatar a **falha observada**, apontar o **defeito provável** e evitar culpar pessoas pelo **erro** favorece uma cultura de melhoria. Essa precisão também ajuda em entrevistas para vagas de testes, em que o vocabulário do ISTQB é um padrão de conversa.',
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
                ['Cadeia', 'erro → defeito → falha'],
                ['Teste', 'revela falhas'],
                ['Depuração', 'localiza e corrige o defeito'],
                ['Princípios', 'sete, com o sentido completo'],
                ['Prova', '40 questões, 60 minutos, 65%'],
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
                ['Teste prova ausência de defeitos?', 'não, só mostra presença'],
                ['Quem depura?', 'o desenvolvimento'],
                ['Defeitos concentrados em poucos módulos?', 'agrupamento de defeitos'],
                ['Repetir os mesmos testes sempre?', 'os testes se desgastam'],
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
                'Próxima aula: **Atividades, testware, papéis e habilidades**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
