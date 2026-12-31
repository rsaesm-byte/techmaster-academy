import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ux.m01.a02',
  resumo:
    'Usabilidade: as 10 heurísticas de Nielsen, carga cognitiva, leis de UX (Hick, Fitts, Miller), arquitetura da informação (organização, rotulagem, navegação, busca), card sorting e árvore de decisão de menus.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fácil de aprender, rápido de usar, difícil de errar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Usabilidade** mede **o quanto um produto é fácil de usar** por pessoas específicas, para objetivos específicos. Os critérios clássicos são: **facilidade de aprender**, **eficiência** (rapidez para quem já sabe), **facilidade de lembrar** depois de um tempo sem usar, **poucos erros** (e fácil de se recuperar deles) e **satisfação**. A **arquitetura da informação (AI)** cuida da outra metade do problema: **como o conteúdo é organizado, nomeado e encontrado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Quando alguém diz "não achei", o problema raramente é a pessoa. É quase sempre **organização** (o item estava em lugar inesperado), **rótulo** (o nome não faz sentido para ela) ou **sobrecarga** (opções demais ao mesmo tempo).',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Heurística', texto: 'Regra prática de avaliação de interfaces.' },
                { termo: 'Carga cognitiva', texto: 'Esforço mental exigido para usar a tela.' },
                {
                  termo: 'Arquitetura da informação',
                  texto: 'Organização, rotulagem e navegação do conteúdo.',
                },
                {
                  termo: 'Modelo mental',
                  texto: 'Como a pessoa **imagina** que o sistema funciona.',
                },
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
          titulo: 'As 10 heurísticas de Nielsen',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Heurística', 'Em uma frase', 'Exemplo'],
              linhas: [
                [
                  '1. Visibilidade do status do sistema',
                  'sempre informe o que está acontecendo',
                  'barra de progresso, "Salvo às 14:32"',
                ],
                [
                  '2. Correspondência com o mundo real',
                  'use a linguagem da pessoa',
                  '"Carrinho", e não "Registro de seleção"',
                ],
                [
                  '3. Controle e liberdade',
                  'facilite desfazer e sair',
                  'botão "Desfazer", "Cancelar"',
                ],
                [
                  '4. Consistência e padrões',
                  'o mesmo gesto, o mesmo resultado',
                  'botão principal sempre no mesmo lugar',
                ],
                [
                  '5. Prevenção de erros',
                  'evite o problema antes que aconteça',
                  'confirmar antes de apagar; desabilitar opções inválidas',
                ],
                [
                  '6. Reconhecer em vez de lembrar',
                  'mostre as opções, não exija memória',
                  'histórico, sugestões, listas',
                ],
                [
                  '7. Flexibilidade e eficiência',
                  'atalhos para experientes',
                  'teclas de atalho, favoritos',
                ],
                [
                  '8. Design estético e minimalista',
                  'nada além do necessário',
                  'esconda o raro, destaque o frequente',
                ],
                [
                  '9. Ajudar a reconhecer e corrigir erros',
                  'mensagens claras com solução',
                  '"Senha precisa de 8 caracteres" (e não "Erro 0x80")',
                ],
                [
                  '10. Ajuda e documentação',
                  'quando necessário, fácil de achar',
                  'perguntas frequentes, dicas no contexto',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use as 10 como **lista de checagem**: percorra a tela e anote em qual item ela falha. É uma *avaliação heurística*, rápida e barata, que pega muitos problemas antes de qualquer teste com pessoas.',
            },
          ],
        },
        {
          titulo: 'Leis de UX',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Lei', 'Enunciado', 'Consequência prática'],
              linhas: [
                [
                  'Hick',
                  'mais opções, mais tempo para decidir',
                  'reduza e agrupe escolhas; destaque a recomendada',
                ],
                [
                  'Fitts',
                  'alvos maiores e mais próximos são mais fáceis de acertar',
                  'botões principais grandes; ações perigosas longe das comuns',
                ],
                [
                  'Miller',
                  'lembramos cerca de 7 (±2) itens por vez',
                  'agrupe em blocos (telefone, cartão de crédito)',
                ],
                [
                  'Jakob',
                  'as pessoas esperam que o seu site funcione como os outros que conhecem',
                  'siga convenções; inove onde importa',
                ],
                [
                  'Proximidade',
                  'itens próximos parecem relacionados',
                  'espaçamento comunica agrupamento',
                ],
                ['Pareto', '80% do uso vem de 20% das funções', 'destaque o essencial'],
              ],
            },
          ],
        },
        {
          titulo: 'Arquitetura da informação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Pergunta', 'Exemplo'],
              linhas: [
                [
                  'Organização',
                  'como o conteúdo é agrupado?',
                  'por tarefa, por assunto, por público, por ordem alfabética ou cronológica',
                ],
                ['Rotulagem', 'como é nomeado?', 'termos do usuário, curtos e específicos'],
                [
                  'Navegação',
                  'como a pessoa se desloca?',
                  'menu principal, migalhas (*breadcrumbs*), links relacionados',
                ],
                ['Busca', 'como encontra direto?', 'campo de busca, filtros, sugestões'],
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
          titulo: 'Descobrindo a melhor organização: card sorting',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste 20 a 40 itens de conteúdo',
                  texto: 'Cada um em um cartão, com o nome e uma breve descrição.',
                },
                {
                  titulo: 'Peça a 5 a 10 pessoas que agrupem',
                  texto: 'Elas criam grupos e dão nome (ordenação **aberta**).',
                },
                {
                  titulo: 'Observe e pergunte "por quê?"',
                  texto: 'O raciocínio importa mais que o resultado.',
                },
                {
                  titulo: 'Compare os agrupamentos',
                  texto: 'Itens que sempre ficam juntos devem ficar juntos no menu.',
                },
                {
                  titulo: 'Valide com um teste de árvore (*tree test*)',
                  texto: 'Peça para a pessoa achar um item em uma estrutura só de texto.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em um portal de suporte interno, o menu tinha "Serviços de TI", "Solicitações" e "Catálogo". Três nomes diferentes para a mesma coisa, e as pessoas não sabiam em qual clicar. No card sorting, todos agruparam esses itens como "Pedir algo". Com um único rótulo, os cliques errados caíram.',
            },
          ],
        },
        {
          titulo: 'Avaliando uma tela com as heurísticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema encontrado', 'Heurística violada', 'Correção'],
              linhas: [
                [
                  'botão "Enviar" sem retorno depois do clique',
                  '1. Visibilidade do status',
                  'mostrar "Enviando..." e depois "Enviado"',
                ],
                [
                  '"Excluir" ao lado de "Editar", sem confirmação',
                  '5. Prevenção de erros',
                  'separar, usar cor de aviso e confirmar',
                ],
                [
                  'mensagem "Falha na operação"',
                  '9. Ajudar a corrigir erros',
                  'explicar o que houve e como resolver',
                ],
                ['menu "Gestão de Ativos Corporativos"', '2. Mundo real', '"Equipamentos"'],
                [
                  'um botão principal em cada canto da tela',
                  '4. Consistência',
                  'um padrão por tela',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Padrões de navegação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Padrão', 'Bom para', 'Atenção'],
              linhas: [
                ['menu superior', 'sites com poucas seções', 'limite de itens (5 a 7)'],
                [
                  'menu lateral',
                  'painéis e apps com muitas áreas',
                  'pode ocupar espaço no celular',
                ],
                [
                  'barra inferior (mobile)',
                  '3 a 5 ações principais, ao alcance do polegar',
                  'não coloque tudo ali',
                ],
                ['menu "hambúrguer"', 'secundários em telas pequenas', 'escondido = menos usado'],
                [
                  'migalhas de pão',
                  'estruturas profundas',
                  'mostre o caminho, não substitua o menu',
                ],
                [
                  'busca',
                  'muito conteúdo',
                  'resultados relevantes e tolerantes a erros de digitação',
                ],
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
                '**Estrutura que espelha a empresa**, e não a tarefa do usuário ("Diretoria", "Departamento X"). As pessoas pensam no que querem fazer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Rótulos internos e siglas.** O que é "SGI" para quem está de fora? Use o vocabulário do público.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esconder funções importantes** em menus profundos ou ícones sem texto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Opções demais de uma vez** (a "tela do avião"). Priorize e revele o restante sob demanda (divulgação progressiva).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Padrões enganosos (*dark patterns*):** botões que dificultam cancelar, opções pré-marcadas contra o interesse da pessoa, urgência falsa. Além de antiéticos, podem violar o Código de Defesa do Consumidor e a LGPD.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Profissionais de UX e de produto realizam **avaliações heurísticas** em reuniões curtas: cada pessoa examina a tela sozinha, anota problemas por heurística e depois o grupo consolida e prioriza por gravidade. É rápido, barato e deixa o time com uma linguagem comum para discutir qualidade. Quem trabalha com suporte tem uma vantagem: vê, nos chamados, quais rótulos confundem e quais caminhos as pessoas não encontram, e pode levar esses dados à equipe de produto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: modelo mental e carga cognitiva',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada pessoa constrói um **modelo mental** de como o sistema funciona, com base em outros produtos e na experiência. Quando a interface **respeita esse modelo**, parece "natural"; quando o contraria, cria **carga cognitiva extra**, e o usuário precisa parar para pensar. A carga pode ser **intrínseca** (a complexidade da tarefa em si), **extrínseca** (causada por um desenho ruim) ou **pertinente** (esforço que ajuda a aprender). O papel do design é **cortar a extrínseca** para sobrar atenção à tarefa.',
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
                ['Usabilidade', 'aprender, eficiência, memorização, erros, satisfação'],
                ['Heurísticas de Nielsen', '10 regras para avaliar telas'],
                ['Hick e Fitts', 'menos opções; alvos grandes e próximos'],
                ['Arquitetura da informação', 'organizar, rotular, navegar e buscar'],
                ['Card sorting', 'descobre como as pessoas agrupam'],
                ['Dark patterns', 'evitar; podem ser ilegais'],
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
                  'Qual heurística pede mostrar "Salvando..."?',
                  'visibilidade do status do sistema',
                ],
                ['O que diz a lei de Hick?', 'mais opções aumentam o tempo de decisão'],
                ['Para que serve o card sorting?', 'descobrir como as pessoas agrupam conteúdo'],
                ['O que é carga cognitiva extrínseca?', 'esforço causado por um desenho ruim'],
                ['Por que evitar siglas internas nos menus?', 'o público não as conhece'],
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
                'Próxima aula: **Cor, contraste e acessibilidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
