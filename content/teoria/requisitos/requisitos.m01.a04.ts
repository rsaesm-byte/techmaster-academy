import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'requisitos.m01.a04',
  resumo:
    'Histórias de usuário e casos de uso: Como quero para, papel, benefício, critérios de aceite, INVEST, épico, casos de uso, ator, fluxo principal, fluxos alternativos, exceções, UML',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Histórias: requisitos em linguagem humana',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em métodos ágeis, os requisitos costumam ser escritos como **histórias de usuário**: frases curtas, na voz de quem usa o sistema. O modelo clássico é **"Como [papel], quero [ação], para [benefício]"**. A história é um **convite à conversa**: os detalhes são combinados entre negócio e time e registrados nos **critérios de aceite**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **bilhete de pedido** em uma cozinha: "Como cliente, quero pagar no cartão, para não depender de dinheiro". O bilhete basta para começar; os detalhes (bandeiras, limite) vêm na conversa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Pergunta', 'Exemplo'],
              linhas: [
                ['Papel', 'quem quer?', 'atendente'],
                ['Ação', 'o que quer fazer?', 'filtrar chamados por situação'],
                ['Benefício', 'por que quer?', 'achar rapidamente os pendentes'],
                ['Critérios de aceite', 'quando está pronta?', 'Dado, Quando, Então'],
              ],
              legenda: 'Se não sabe o **benefício**, questione a necessidade da história.',
            },
          ],
        },
        {
          titulo: 'O modelo INVEST',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Significa', 'Pergunta'],
              linhas: [
                ['I', 'Independente', 'dá para fazer sem esperar outra?'],
                ['N', 'Negociável', 'os detalhes podem ser conversados?'],
                ['V', 'Valiosa', 'entrega valor a alguém?'],
                ['E', 'Estimável', 'o time consegue estimar?'],
                ['S', 'Small (pequena)', 'cabe em um ciclo de trabalho?'],
                ['T', 'Testável', 'há critérios de aceite claros?'],
              ],
              legenda:
                'Histórias que falham no INVEST normalmente precisam ser **divididas** ou **reescritas**.',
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
          titulo: 'Dividindo histórias grandes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma história grande demais é um **épico**. Divida por **fluxo** (criar, alterar, cancelar), por **perfil** (atendente, gerente), por **variação de regra** ou por **caminho feliz primeiro**, deixando exceções para depois.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function montarHistoria(papel, acao, beneficio) {\n  return "Como " + papel + ", quero " + acao + ", para " + beneficio + ".";\n}\nconsole.log(montarHistoria("atendente", "filtrar chamados por situacao", "achar os pendentes"));',
              legenda: 'Padronizar a frase facilita a leitura do **backlog** inteiro.',
            },
          ],
        },
        {
          titulo: 'Casos de uso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **caso de uso** descreve, em passos, a interação entre um **ator** e o sistema para atingir um objetivo. Ele traz **pré-condições**, **fluxo principal**, **fluxos alternativos**, **exceções** e **pós-condições**. É útil em processos complexos, com várias regras e exceções.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Exemplo (fictício)'],
              linhas: [
                ['Ator', 'Atendente'],
                ['Objetivo', 'Encerrar um chamado'],
                ['Pré-condição', 'Chamado aberto e atendente logado'],
                [
                  'Fluxo principal',
                  '1) abrir chamado; 2) registrar solução; 3) confirmar encerramento',
                ],
                ['Alternativo', 'Solução exige aprovação: encaminhar ao gerente'],
                ['Exceção', 'Chamado já encerrado: exibir mensagem'],
              ],
              legenda:
                'Diagramas UML de casos de uso mostram **atores** e **funcionalidades** em uma só figura.',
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
          titulo: 'Uma história completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Como atendente, quero filtrar chamados por situação,\npara achar rapidamente os pendentes.   (FICTÍCIO)\n\nCritérios de aceite:\n- Dado que existem chamados abertos e encerrados,\n  quando escolho "Abertos", então vejo só os abertos.\n- Quando limpo o filtro, vejo todos.',
              legenda: 'Cada critério vira um **caso de teste** simples.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Identifique o papel', texto: 'Quem usa de verdade?' },
                { titulo: 'Escreva a ação', texto: 'Sem citar tecnologia.' },
                { titulo: 'Explique o benefício', texto: 'O "para quê".' },
                { titulo: 'Verifique o INVEST', texto: 'Pequena, testável, estimável.' },
                { titulo: 'Acrescente critérios', texto: 'Caminho feliz e exceções principais.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva **três histórias** para um aplicativo de biblioteca, cada uma com dois critérios de aceite.',
                'Divida o épico "**Gerenciar empréstimos**" em pelo menos quatro histórias.',
                'Monte um **caso de uso** para "pagar multa", com um fluxo alternativo e uma exceção.',
                'Revise uma história com o **INVEST** e diga qual letra falha.',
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
                '**História técnica disfarçada**: "Como desenvolvedor, quero criar a tabela X".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem benefício**: a história vira lista de tarefas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tamanho excessivo**: nunca termina em um ciclo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem conversa**: a história vira contrato escrito e perde o propósito.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Histórias não substituem toda a documentação.** Regras complexas e requisitos legais continuam precisando de registro detalhado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: definição de pronto e de preparado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Times ágeis usam duas combinações: a **Definição de Preparada** (a história está clara e pequena o bastante para entrar no ciclo) e a **Definição de Pronto** (código feito, testado, revisado e aceito pelo negócio). Os **critérios de aceite** de cada história se somam à definição de pronto da equipe, que cobre itens comuns como testes automatizados e documentação mínima.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é INVEST?** Um conjunto de seis características de boas histórias.',
                '**História ou caso de uso?** História para conversar e planejar rápido; caso de uso para fluxos complexos.',
                '**Como você dividiria um épico?** Por fluxo, perfil ou variação de regra.',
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
                'Histórias também ganham com **exemplos concretos**: um cenário real, com nomes e números fictícios, vale mais que uma definição abstrata e ajuda o time a testar cedo. Na rotina de um time ágil, o **refinamento do backlog** é o momento em que histórias são discutidas, divididas e recebem critérios de aceite antes de entrarem em um ciclo. Participam negócio, desenvolvimento e teste, cada um com um olhar diferente: valor, viabilidade e verificabilidade. Histórias que saem do refinamento bem entendidas reduzem interrupções durante o ciclo, porque as dúvidas já foram resolvidas de antemão e as exceções mais importantes já estão registradas.',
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
                ['História', 'Como papel, quero ação, para benefício'],
                ['INVEST', 'Independente, Negociável, Valiosa, Estimável, Small, Testável'],
                ['Épico', 'história grande, a dividir'],
                ['Caso de uso', 'ator, fluxos principal, alternativo e exceções'],
                ['Critério de aceite', 'quando está pronta'],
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
                ['O que revela o "para..."?', 'o benefício'],
                ['Caso de uso tem exceções?', 'sim'],
                ['Quando dividir uma história?', 'quando é grande demais ou mistura ideias'],
                ['O que vem com cada história?', 'critérios de aceite'],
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
                'Próxima aula: **Priorização, rastreabilidade e mudanças**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
