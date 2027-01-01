import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'integrador.m01.a02',
  resumo:
    'Histórias de usuário e critérios de aceite: como, quero, para, critérios verificáveis, dado quando então, tamanho da história, divisão, definição de pronto, rastreabilidade, testes',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Requisitos em linguagem do usuário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **história de usuário** descreve uma necessidade em uma frase: **Como** [tipo de usuário], **quero** [ação] **para** [benefício]. Ela diz **o quê** e **por quê**, mas não **como** programar. É uma forma leve de combinar o que será feito, mantendo o foco em quem vai usar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Função', 'Exemplo'],
              linhas: [
                ['Como', 'quem precisa', 'dono de loja'],
                ['Quero', 'o que precisa fazer', 'ver os produtos com estoque baixo'],
                ['Para', 'o benefício', 'repor antes de faltar'],
              ],
              legenda:
                'Exemplo completo: "Como dono de loja, quero ver os produtos com estoque baixo para repor antes de faltar."',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A história é o **pedido** feito ao garçom; o critério de aceite é a **conferência** do prato: veio o que foi pedido, no ponto certo, na temperatura correta?',
            },
          ],
        },
        {
          titulo: 'Critérios de aceite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma história só está **pronta** quando atende a seus **critérios de aceite**: condições verificáveis que dizem como saber se ficou certo. Bons critérios são **específicos**, **testáveis** e descrevem resultados, não a implementação.',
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
          titulo: 'Escrevendo critérios verificáveis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fraco', 'Forte'],
              linhas: [
                [
                  '"A busca deve ser rápida"',
                  '"A busca mostra o resultado em até 2 segundos com 1.000 produtos"',
                ],
                [
                  '"O sistema deve ser fácil"',
                  '"Um usuário novo cadastra um produto em até 3 passos"',
                ],
                [
                  '"Mostrar avisos"',
                  '"Produtos com estoque menor que 5 aparecem em destaque na lista"',
                ],
              ],
              legenda: 'Se não dá para **testar** o critério, ele precisa ser reescrito.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'História: Como dono de loja, quero dar baixa em um produto\npara manter o estoque atualizado.\n\nCritérios de aceite:\n1. Dado um produto com 10 unidades, quando dou baixa de 3, então o estoque mostra 7.\n2. Dado um produto com 2 unidades, quando tento dar baixa de 5, então vejo uma mensagem de erro e o estoque continua 2.\n3. Dado um produto inexistente, quando busco, então vejo "produto não encontrado".',
              legenda:
                'O formato **Dado / Quando / Então** ajuda a escrever cenários claros e fáceis de transformar em testes.',
            },
          ],
        },
        {
          titulo: 'Tamanho da história',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma boa história cabe em **poucos dias de trabalho**. Se for grande demais, **divida**: por exemplo, "gerenciar produtos" vira "cadastrar", "editar", "dar baixa" e "excluir". Histórias pequenas permitem entregar valor cedo e acompanhar o progresso com clareza.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escreva também critérios de **erro** e de **limite**: campo vazio, valor negativo, texto muito longo. Esses casos causam a maioria dos defeitos.',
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
          titulo: 'Escrevendo suas histórias',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Identifique o usuário real', texto: 'Evite "o usuário" genérico.' },
                { titulo: 'Escreva a ação desejada', texto: 'Um verbo claro.' },
                { titulo: 'Escreva o benefício', texto: 'Por que isso importa?' },
                {
                  titulo: 'Liste 2 a 4 critérios verificáveis',
                  texto: 'Inclua pelo menos um caso de erro.',
                },
                { titulo: 'Confira o tamanho', texto: 'Se não cabe em poucos dias, divida.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function darBaixa(estoque, quantidade) {\n  if (quantidade > estoque) return { ok: false, estoque, erro: "estoque insuficiente" };\n  return { ok: true, estoque: estoque - quantidade };\n}\n\nconsole.log(darBaixa(10, 3).estoque);   // criterio 1: 7\nconsole.log(darBaixa(2, 5).erro);       // criterio 2: erro',
              legenda:
                'Cada critério vira uma **verificação simples** no código: a base dos testes.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva **cinco histórias** para o seu projeto, no formato Como, quero, para.',
                'Crie **três critérios** no formato Dado, Quando, Então para uma delas.',
                'Divida uma **história grande** em três menores.',
                'Reescreva um critério **vago** para que seja testável.',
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
                '**História que descreve a solução** ("quero um botão azul"), e não a necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Critérios subjetivos** ("bonito", "rápido", "intuitivo").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só o caminho feliz**: esquecer erros e limites.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Histórias enormes**, que nunca ficam prontas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Histórias são um **ponto de partida para conversa**, não um contrato fechado. Ajuste quando aprender algo novo sobre o usuário.',
            },
          ],
        },
        {
          titulo: 'Por dentro: da história ao teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada critério de aceite pode virar um **teste automatizado**: prepara-se o cenário (Dado), executa-se a ação (Quando) e verifica-se o resultado (Então). Essa prática é a base do desenvolvimento orientado a comportamento (**BDD**). Além de proteger contra regressões, ela mantém uma **rastreabilidade** simples: para cada história, existe um conjunto de testes, e para cada teste, a necessidade que ele protege. Em projetos pequenos, basta uma tabela ligando história, critérios e testes.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é uma história de usuário?** Uma necessidade descrita do ponto de vista de quem usa.',
                '**O que é critério de aceite?** Condição verificável para considerar a história pronta.',
                '**O que é Dado, Quando, Então?** Formato de cenário de teste.',
                '**Como dividir histórias grandes?** Em partes que entreguem valor.',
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
                'Escrever requisitos claros reduz mal-entendidos entre quem pede e quem constrói. Analistas de teste usam os critérios para planejar casos; desenvolvedores, para saber quando terminar; e pessoas de negócio, para validar a entrega. No portfólio, mostrar as histórias e critérios do seu projeto indica que você pensa no usuário e sabe **verificar** o que entrega. Guarde as histórias e os critérios em um arquivo no repositório (por exemplo, um documento de requisitos) e atualize-o quando algo mudar. Uma tabela simples ligando **história, critérios e testes** ajuda você a perceber lacunas e mostra organização a quem avaliar o projeto. Revise as histórias com outra pessoa antes de programar: uma leitura externa costuma revelar ambiguidades que passam despercebidas.',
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
                ['História', 'Como, quero, para'],
                ['Critério de aceite', 'condição verificável'],
                ['Dado/Quando/Então', 'formato de cenário'],
                ['Tamanho', 'poucos dias de trabalho'],
                ['Erros e limites', 'sempre incluir'],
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
                ['História descreve solução?', 'não, descreve necessidade'],
                ['Critério "rápido" serve?', 'não, precisa de medida'],
                ['Como ligar ao teste?', 'cada critério vira verificação'],
                ['Quando dividir?', 'quando não cabe em poucos dias'],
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
                'Próxima aula: **Construir em pequenos passos e acompanhar o progresso**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
