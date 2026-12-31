import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m02.a01',
  resumo:
    'Casos de uso e atores: diagrama de casos de uso UML, atores primários e secundários, relacionamentos include, extend e generalização, descrição textual de caso de uso, fluxos principal, alternativo e de exceção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quem faz o quê com o sistema',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **caso de uso** descreve **uma interação completa entre um usuário (ator) e o sistema para atingir um objetivo**: "Abrir chamado", "Aprovar compra", "Emitir segunda via". É uma forma de **conversar sobre requisitos** com clientes e programadores, sem entrar em detalhes técnicos. O **diagrama de casos de uso** da UML mostra, em uma única figura, quem usa o sistema e o que cada um consegue fazer.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no **cardápio de um restaurante visto pelo cliente**: ele não vê a cozinha, só o que pode pedir ("pedir uma refeição", "pedir a conta"). Cada item é um caso de uso; o cliente e o garçom são atores.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Ator',
                  texto:
                    'Quem interage com o sistema: pessoa, outro sistema ou o tempo (rotinas agendadas).',
                },
                { termo: 'Caso de uso', texto: 'Objetivo do ator que o sistema cumpre.' },
                {
                  termo: 'Fronteira do sistema',
                  texto: 'O que está dentro do sistema e o que está fora.',
                },
                { termo: 'Fluxo principal', texto: 'O caminho em que tudo dá certo.' },
                { termo: 'Fluxos alternativos e de exceção', texto: 'Variações e erros.' },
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
          titulo: 'Elementos do diagrama',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Desenho', 'Significado'],
              linhas: [
                ['Ator', 'boneco palito', 'papel desempenhado (não é uma pessoa específica)'],
                ['Caso de uso', 'elipse com verbo no infinitivo', 'objetivo do ator'],
                ['Associação', 'linha', 'o ator participa do caso de uso'],
                ['Fronteira', 'retângulo com o nome do sistema', 'limite do sistema'],
                ['«include»', 'seta tracejada', 'um caso de uso **sempre** usa o outro'],
                [
                  '«extend»',
                  'seta tracejada',
                  'um caso de uso **às vezes** acrescenta comportamento',
                ],
                [
                  'Generalização',
                  'seta com ponta vazada',
                  'um ator ou caso de uso especializa outro',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '          ┌──────────── Sistema de Chamados ────────────┐\nSolicitante ──── Abrir chamado ──«include»──▶ Autenticar\n     │            Acompanhar chamado\n     │                  ▲\nTécnico ──────── Atender chamado ──«extend»── Escalar para outro nível\n     │            Fechar chamado\nGestor ───────── Emitir relatório\n          └─────────────────────────────────────────────┘',
              legenda: 'Atores à esquerda ou à direita, casos de uso dentro da fronteira.',
            },
          ],
        },
        {
          titulo: 'Include x extend',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', '«include»', '«extend»'],
              linhas: [
                ['significa', '"sempre inclui"', '"opcionalmente estende"'],
                [
                  'quando usar',
                  'trecho comum a vários casos (ex.: autenticar)',
                  'comportamento condicional (ex.: aplicar cupom)',
                ],
                ['direção da seta', 'do principal para o incluído', 'do opcional para o principal'],
                ['exemplo', 'Abrir chamado → Autenticar', 'Escalar chamado → Atender chamado'],
              ],
              legenda: 'Se estiver em dúvida, evite os dois: diagramas simples comunicam melhor.',
            },
          ],
        },
        {
          titulo: 'Atores primários e secundários',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Papel', 'Exemplo'],
              linhas: [
                [
                  'Primário',
                  'inicia o caso de uso para atingir um objetivo',
                  'Solicitante abrindo um chamado',
                ],
                [
                  'Secundário',
                  'ajuda o sistema a cumprir o objetivo',
                  'serviço de e-mail, gateway de pagamento',
                ],
                ['Tempo', 'dispara rotinas agendadas', '"fechar chamados inativos após 7 dias"'],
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
          titulo: 'Descrição textual de um caso de uso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Campo', 'Conteúdo'],
              linhas: [
                ['Nome', 'Abrir chamado'],
                ['Ator primário', 'Solicitante'],
                ['Objetivo', 'registrar um problema para que a TI o atenda'],
                ['Pré-condições', 'solicitante autenticado'],
                [
                  'Pós-condições',
                  'chamado registrado com número e status "Aberto"; e-mail de confirmação enviado',
                ],
                [
                  'Fluxo principal',
                  '1. Solicitante escolhe "Novo chamado". 2. Sistema exibe o formulário. 3. Solicitante informa categoria, descrição e urgência. 4. Sistema valida os dados. 5. Sistema registra o chamado e gera o número. 6. Sistema envia confirmação.',
                ],
                [
                  'Fluxos alternativos',
                  '3a. Solicitante anexa arquivos (até 10 MB). 3b. Solicitante escolhe "Salvar rascunho".',
                ],
                [
                  'Exceções',
                  '4a. Descrição vazia: o sistema destaca o campo e pede para completar. 5a. Falha no banco: o sistema informa o erro e não perde o formulário.',
                ],
                ['Regras de negócio', 'urgência "crítica" notifica o plantão imediatamente'],
              ],
              legenda: 'Cada passo do fluxo principal vira, mais tarde, tela, código e teste.',
            },
          ],
        },
        {
          titulo: 'Como encontrar os casos de uso',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os atores',
                  texto:
                    'Quem usa, administra ou depende do sistema? Inclua sistemas externos e rotinas agendadas.',
                },
                {
                  titulo: 'Pergunte o objetivo de cada ator',
                  texto: '"O que você precisa conseguir fazer?"',
                },
                {
                  titulo: 'Nomeie com verbo + objeto',
                  texto: '"Emitir segunda via", e não "Boleto".',
                },
                {
                  titulo: 'Garanta que cada um entrega valor',
                  texto: 'Se não gera um resultado útil por si só, é um passo, não um caso de uso.',
                },
                { titulo: 'Desenhe e valide', texto: 'Mostre o diagrama aos usuários e ajuste.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Casos de uso são uma excelente ponte entre o **negócio** e a **tecnologia**: com um diagrama simples e algumas descrições de fluxos, gerentes, analistas e programadores concordam sobre o que será entregue antes de qualquer código. Muitos times migraram para as histórias de usuário, mas mantêm descrições de casos de uso para as funcionalidades mais complexas, com várias regras e exceções, em que a lista de fluxos ajuda a não esquecer nenhum cenário.',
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
                '**Casos de uso técnicos demais** ("gravar no banco", "validar CPF"): isso é detalhe interno, não objetivo do usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atores confundidos com pessoas:** o ator é um **papel**. Uma pessoa pode ter vários papéis; um papel pode ser exercido por várias pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Excesso de include e extend**, que deixa o diagrama ilegível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer fluxos de exceção:** é neles que mora a maioria dos bugs.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar interface com requisito** ("o usuário clica no botão azul"): descreva a intenção, não a tela.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Diagrama sem texto:** a elipse só dá o título; o valor está na descrição dos fluxos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao propor um portal de acesso à rede de visitantes, a equipe listou os atores: Visitante, Recepcionista, Anfitrião (colaborador), TI e o sistema de rede (secundário). Os casos de uso incluíam "Solicitar acesso", "Aprovar acesso" e "Revogar acesso ao fim da visita". Ao descrever as exceções, surgiu uma pergunta que ninguém havia feito: "e se o anfitrião não responder em 30 minutos?". A regra de escalonamento foi definida antes de programar, e não depois do primeiro visitante parado no saguão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: casos de uso e testes de aceitação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada fluxo de um caso de uso é um **cenário de teste** em potencial: um para o fluxo principal, um para cada alternativo e um para cada exceção. Por isso, boas descrições facilitam muito a vida de quem testa: a lista de cenários já está pronta, bastando transformar cada passo em ação e cada resultado em verificação. Em equipes maduras, esses cenários viram **testes automatizados de aceitação** (por exemplo, em Gherkin), mantendo requisitos e testes sempre alinhados.',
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
                ['Ator', 'papel que interage com o sistema'],
                ['Caso de uso', 'objetivo do ator'],
                ['Include', 'sempre usa'],
                ['Extend', 'às vezes acrescenta'],
                ['Fluxos', 'principal, alternativos e de exceção'],
                ['Nome', 'verbo + objeto'],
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
                  'O que é um ator?',
                  'um papel que interage com o sistema, podendo ser pessoa, sistema ou tempo',
                ],
                [
                  'Qual a diferença entre include e extend?',
                  'include é sempre usado; extend é opcional e condicional',
                ],
                ['Como nomear um caso de uso?', 'verbo no infinitivo mais objeto'],
                ['Por que descrever as exceções?', 'é onde costumam estar os erros'],
                ['Como casos de uso ajudam nos testes?', 'cada fluxo vira um cenário de teste'],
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
                'Próxima aula: **Diagrama de classes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
