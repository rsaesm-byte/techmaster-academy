import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'integrador.m01.a01',
  resumo:
    'Escolher o problema e priorizar o escopo: projeto integrador, problema real, usuário, funcionalidades, valor e esforço, MVP, backlog, escopo fechado, prazo de 3 a 4 semanas, o que fica de fora',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um projeto que junta tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **projeto integrador** reúne o que você aprendeu em algo que **funciona de ponta a ponta**: um problema, um sistema simples e uma apresentação. Ele vira a peça central do seu **portfólio**, pois mostra que você sabe transformar conhecimento em resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Montar uma **mala de viagem**: você não leva o guarda-roupa inteiro, escolhe o que tem mais utilidade por espaço ocupado. O resto fica em casa, no **backlog**. Uma mala bem escolhida torna a viagem possível.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Pergunta', 'Exemplo fictício'],
              linhas: [
                [
                  'Problema',
                  'o que incomoda alguém?',
                  'donos de pequenas lojas contam estoque à mão',
                ],
                ['Usuário', 'quem sofre com isso?', 'dono de loja com até 3 funcionários'],
                [
                  'Funcionalidades',
                  'o que o sistema poderia fazer?',
                  'cadastrar produto, dar baixa, avisar estoque baixo',
                ],
                ['Prioridade', 'o que faz primeiro?', 'o que tem maior valor por esforço'],
                ['Escopo', 'o que cabe no prazo?', '3 a 4 semanas'],
              ],
              legenda:
                'Um projeto **pequeno e terminado** vale mais do que um grande e abandonado.',
            },
          ],
        },
        {
          titulo: 'Escolha o problema certo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Escolha um problema **real que você conhece de perto** (da sua rotina, de um familiar, de um colega). Assim você consegue conversar com o usuário, entender o contexto e avaliar se a solução ajuda. Evite temas enormes ("um sistema de gestão completo") e temas distantes da sua realidade.',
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
          titulo: 'Priorizando por valor e esforço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Liste de 8 a 12 funcionalidades e dê duas notas de 1 a 5: **valor** para o usuário e **esforço** para construir. Divida valor por esforço: quanto maior o resultado, mais cedo a funcionalidade entra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Funcionalidade', 'Valor', 'Esforço', 'Valor ÷ esforço'],
              linhas: [
                ['Cadastrar produto', '5', '2', '2,5'],
                ['Dar baixa no estoque', '5', '2', '2,5'],
                ['Aviso de estoque baixo', '4', '2', '2,0'],
                ['Relatório em PDF', '3', '4', '0,75'],
                ['Login com rede social', '2', '5', '0,4'],
              ],
              legenda: 'Os itens de **maior razão** formam o MVP; os demais vão para o backlog.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const itens = [\n  { nome: "Cadastrar produto", valor: 5, esforco: 2 },\n  { nome: "Relatorio em PDF", valor: 3, esforco: 4 },\n  { nome: "Aviso de estoque baixo", valor: 4, esforco: 2 },\n];\nconst ordenados = itens\n  .map((i) => ({ ...i, razao: i.valor / i.esforco }))\n  .sort((a, b) => b.razao - a.razao);\nordenados.forEach((i) => console.log(i.nome + ": " + i.razao.toFixed(2)));',
              legenda:
                'A ordenação mostra **o que fazer primeiro**; o critério é simples e explicável.',
            },
          ],
        },
        {
          titulo: 'Escopo fechado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Defina também **o que não será feito** nesta versão. Escrever essa lista evita o crescimento silencioso do projeto e dá tranquilidade quando surgir uma ideia nova: ela vai para o backlog, não para o código.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Regra prática: se o projeto não cabe em **3 a 4 semanas** de estudo, corte funcionalidades até caber. Você sempre pode evoluir depois.',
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
          titulo: 'Definindo o seu escopo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva o problema em uma frase',
                  texto: 'Quem sofre, com o quê e quando.',
                },
                {
                  titulo: 'Descreva o usuário',
                  texto: 'Uma pessoa específica, real ou imaginada.',
                },
                { titulo: 'Liste de 8 a 12 funcionalidades', texto: 'Sem filtrar no início.' },
                { titulo: 'Pontue valor e esforço', texto: 'Notas de 1 a 5.' },
                {
                  titulo: 'Corte até caber no prazo',
                  texto: 'Defina o MVP e a lista "fora do escopo".',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Problema: donos de lojas perdem vendas por falta de produto.\nUsuário: dono de loja pequena, sem sistema.\nMVP: cadastrar produto, dar baixa, avisar estoque baixo.\nFora do escopo (por enquanto): relatórios, login social, app nativo.\nPrazo: 4 semanas, 5 horas por semana.',
              legenda:
                'Uma página com **problema, MVP, fora do escopo e prazo** orienta o projeto inteiro.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva **três problemas reais** que você conhece e escolha um, justificando.',
                'Liste **dez funcionalidades** e pontue valor e esforço.',
                'Defina o **MVP** com no máximo quatro funcionalidades.',
                'Escreva a lista de **"fora do escopo"** do seu projeto.',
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
              texto: '**Escopo gigante**: o projeto nunca termina.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher pela tecnologia**, e não pelo problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem usuário definido**: as decisões viram gosto pessoal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acrescentar funcionalidades no meio** sem cortar outras.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Use **dados fictícios** e não exponha sistemas ou informações do seu trabalho ou de clientes no projeto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que cortar escopo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetos pessoais costumam falhar por **excesso de ambição**, e não por falta de habilidade. Cada funcionalidade extra adiciona código, testes, documentação e possíveis erros, e o esforço cresce mais rápido do que o valor. A priorização por valor e esforço é uma forma simples de lidar com isso. Em projetos profissionais, a mesma lógica aparece em técnicas como **MoSCoW** (deve, deveria, poderia, não agora) e em **roteiros de produto** por fases. O importante é **decidir conscientemente** o que entra e o que fica de fora.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Como escolheu o problema?** Um problema real que conhece de perto, com usuário definido.',
                '**Como priorizou?** Valor dividido por esforço.',
                '**O que ficou fora?** Lista registrada no backlog.',
                '**Por que o escopo é pequeno?** Para terminar com qualidade.',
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
                'Em equipes, escopo mal definido é uma das maiores causas de atraso e retrabalho. Saber escrever o problema, delimitar o que entra e registrar o que não entra é uma habilidade valorizada em análise de sistemas, produto, suporte e desenvolvimento. Guarde o documento de escopo no repositório do projeto: ele também ajuda quem lê seu portfólio a entender as suas decisões.',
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
                ['Projeto integrador', 'problema real, sistema simples e apresentação'],
                ['Prioridade', 'valor ÷ esforço'],
                ['MVP', 'o essencial que resolve o problema'],
                ['Fora do escopo', 'lista escrita do que não será feito'],
                ['Prazo', '3 a 4 semanas'],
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
                ['Como escolher o problema?', 'real, conhecido, com usuário definido'],
                ['Onde vão as ideias novas?', 'no backlog'],
                ['O que vale mais?', 'um projeto pequeno e terminado'],
                ['Posso usar dados reais?', 'não, use fictícios'],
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
                'Próxima aula: **Histórias de usuário e critérios de aceite**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
