import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'carreira.m01.a01',
  resumo:
    'Proposta de valor e modelo de negócio: Canvas, segmento de clientes, problema, proposta de valor, canais, receitas, custos, hipóteses, entrevistas com clientes, validação',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um negócio começa com um problema',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo negócio existe para resolver o **problema de alguém** de um jeito que essa pessoa aceita pagar (ou apoiar de outra forma). Antes de programar qualquer coisa, vale descrever com clareza **quem** tem o problema, **qual** é o problema e **por que** sua solução é melhor do que as alternativas atuais. O **Canvas de Modelo de Negócio** ajuda a colocar tudo isso em **uma página**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em montar uma **barraca de feira**: você precisa saber quem passa por ali (clientes), o que elas querem (problema), o que você oferece (proposta), como avisa (canais), quanto cobra (receita) e quanto gasta (custos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bloco do Canvas', 'Pergunta', 'Exemplo fictício'],
              linhas: [
                ['Segmentos de clientes', 'quem são?', 'pequenas lojas de bairro'],
                [
                  'Proposta de valor',
                  'que problema resolvemos?',
                  'controle de estoque simples no celular',
                ],
                ['Canais', 'como chegamos até eles?', 'redes sociais e indicação'],
                ['Relacionamento', 'como nos relacionamos?', 'suporte por mensagem'],
                ['Receitas', 'como ganhamos?', 'assinatura mensal'],
                [
                  'Recursos e atividades',
                  'o que precisamos fazer e ter?',
                  'desenvolver e dar suporte',
                ],
                ['Parceiros', 'quem ajuda?', 'contador parceiro'],
                ['Custos', 'com o que gastamos?', 'hospedagem, ferramentas, tempo'],
              ],
              legenda:
                'Preencha primeiro **clientes e proposta de valor**; o restante decorre deles.',
            },
          ],
        },
        {
          titulo: 'Hipóteses, não certezas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tudo que você escreve no Canvas no início é uma **hipótese**: algo que você acredita, mas ainda não confirmou. O trabalho do empreendedor é **testar** essas hipóteses com pessoas reais antes de investir muito tempo e dinheiro.',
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
          titulo: 'Boa proposta de valor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma proposta de valor forte liga um **cliente específico** a um **problema importante** e a um **benefício claro**. "Aplicativo para todo mundo" é fraco; "aplicativo que avisa donos de pequenas lojas quando o estoque de um produto está acabando" é específico e testável.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Fraca', 'Forte'],
              linhas: [
                [
                  '"Sistema completo de gestão"',
                  '"Aviso automático de estoque baixo para pequenas lojas"',
                ],
                ['"Para todos os públicos"', '"Para lojas com até 3 funcionários"'],
                ['"Melhor e mais barato"', '"Economiza 2 horas por semana na contagem"'],
              ],
              legenda: 'Quanto mais **específica**, mais fácil de testar e de comunicar.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Modelo para descrever a proposta (preencha):\nPara [cliente específico]\nque tem [problema],\nnosso [produto]\noferece [benefício principal],\ndiferente de [alternativa atual],\nporque [motivo de ser melhor].',
              legenda: 'Uma frase bem escrita vira o **ponto de partida** de todo o projeto.',
            },
          ],
        },
        {
          titulo: 'Falar com clientes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A forma mais barata de testar uma ideia é **conversar com possíveis clientes**. Pergunte sobre **o que fazem hoje**, **o que mais incomoda** e **quanto isso custa em tempo ou dinheiro**. Evite perguntar "você compraria?", pois as pessoas tendem a dizer que sim por educação. Prefira perguntas sobre **comportamento passado**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Bom sinal não é elogio, é **ação**: a pessoa aceita testar, marca uma nova conversa ou oferece pagar um valor simbólico.',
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
          titulo: 'Montando seu Canvas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha um cliente específico',
                  texto: 'Descreva quem é, com um exemplo real ou imaginário.',
                },
                { titulo: 'Escreva o problema principal', texto: 'Com o que a pessoa sofre hoje?' },
                { titulo: 'Redija a proposta de valor', texto: 'Use o modelo de frase.' },
                {
                  titulo: 'Preencha os outros blocos',
                  texto: 'Canais, receitas, custos e parceiros.',
                },
                {
                  titulo: 'Liste as hipóteses',
                  texto: 'O que precisa ser verdade para isso funcionar?',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Hipóteses (exemplo fictício)\nH1: donos de pequenas lojas contam o estoque à mão toda semana.\nH2: eles perdem vendas por falta de produto.\nH3: pagariam R$ 30 por mês para evitar isso.\nTeste: conversar com 10 donos e registrar as respostas.',
              legenda: 'Hipóteses **escritas e numeradas** podem ser confirmadas ou descartadas.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Preencha os **nove blocos** do Canvas para uma ideia sua.',
                'Escreva **três hipóteses** da sua ideia e como testaria cada uma.',
                'Crie **cinco perguntas** de entrevista sobre comportamento passado.',
                'Reescreva uma proposta de valor **fraca** em uma versão específica.',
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
              texto: '**Apaixonar-se pela solução** antes de entender o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cliente genérico** ("todo mundo"): ninguém se sente chamado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perguntas indutivas** nas entrevistas, que só confirmam o que você já pensa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar alternativas atuais**: o concorrente também pode ser uma planilha ou o papel.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Não trate estimativas como **fatos**. Marque o que foi testado e o que ainda é suposição.',
            },
          ],
        },
        {
          titulo: 'Por dentro: encaixe entre problema e solução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Negócios novos costumam falhar menos por falta de tecnologia e mais por **falta de clientes com um problema real e urgente**. O conceito de **encaixe entre problema e solução** descreve o momento em que você confirma que um grupo de clientes tem a dor e aceita a sua resposta. Só depois disso faz sentido ampliar o produto, investir em divulgação e contratar. Antes, o objetivo é **aprender o mais rápido e barato possível**, e o Canvas funciona como um mapa que você redesenha a cada descoberta.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é o Canvas?** Uma página que resume o modelo de negócio em nove blocos.',
                '**O que é proposta de valor?** O benefício que resolve o problema de um cliente específico.',
                '**Por que testar hipóteses?** Para reduzir risco antes de investir.',
                '**Qual pergunta evitar?** "Você compraria?".',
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
                'Mesmo quem trabalha como empregado em TI usa essas ideias: entender **quem é o usuário**, **qual dor** o sistema resolve e **como medir** o valor entregue. Profissionais que conseguem explicar o problema de negócio, e não apenas a tecnologia, participam melhor das decisões e têm mais chances de crescer para funções de análise, produto e liderança. Quem pretende prestar serviços como autônomo também precisa desse olhar, pois vende resultado e não apenas horas de programação.',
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
                ['Canvas', 'nove blocos em uma página'],
                ['Proposta de valor', 'cliente específico, problema e benefício'],
                ['Hipótese', 'algo a ser testado'],
                ['Entrevista', 'perguntar sobre comportamento passado'],
                ['Bom sinal', 'ação do cliente, não elogio'],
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
                ['Por onde começar o Canvas?', 'clientes e proposta de valor'],
                ['Pergunta a evitar?', '"você compraria?"'],
                ['O que são as alternativas atuais?', 'o que o cliente faz hoje'],
                ['Como tratar estimativas?', 'como hipóteses'],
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
                'Próxima aula: **Custos, margem e ponto de equilíbrio**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
