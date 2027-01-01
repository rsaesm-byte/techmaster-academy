import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'devops.m01.a01',
  resumo:
    'Cultura DevOps e ciclo de vida: desenvolvimento e operação, ciclo contínuo, CALMS, silos, lotes pequenos, métricas DORA, fluxo de valor, automação, medição e compartilhamento',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O problema que o DevOps resolve',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Durante muito tempo, quem **desenvolvia** o sistema e quem o **operava** eram equipes separadas com objetivos opostos. O desenvolvimento era cobrado por **entregar novidades**; a operação, por **manter tudo estável**. Cada mudança nova era vista pela operação como risco, e cada bloqueio era visto pelo desenvolvimento como atraso. O resultado eram liberações raras, grandes e cheias de surpresas.',
            },
            {
              tipo: 'texto',
              texto:
                '**DevOps** nasceu para mudar isso. É um conjunto de **cultura**, **práticas** e **ferramentas** que aproxima as duas áreas para que mudanças **pequenas, frequentes e seguras** cheguem ao usuário. O foco não é uma ferramenta específica, e sim **como as pessoas trabalham juntas** e como o fluxo de entrega é automatizado e medido.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **cozinha de restaurante**: quando o salão e a cozinha dividem a mesma comanda e conversam sobre os pedidos, o prato chega melhor. DevOps é a comanda compartilhada entre quem constrói e quem mantém o sistema.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Antes (silos)', 'Com DevOps'],
              linhas: [
                ['Liberações raras e grandes', 'Liberações frequentes e pequenas'],
                [
                  'Responsabilidade dividida: "o código é meu, o servidor é seu"',
                  'Responsabilidade compartilhada pelo serviço no ar',
                ],
                ['Testes e implantação manuais', 'Testes e implantação automatizados'],
                ['Problemas descobertos só em produção', 'Feedback rápido em cada etapa'],
                ['Culpa quando algo falha', 'Aprendizado com cada falha'],
              ],
              legenda: 'A mudança é mais cultural do que técnica.',
            },
          ],
        },
        {
          titulo: 'O ciclo contínuo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O trabalho DevOps é representado como um **laço sem fim**: **planejar**, **codificar**, **construir**, **testar**, **liberar**, **implantar**, **operar** e **monitorar**. O que se aprende no monitoramento volta para o planejamento da próxima mudança. Não existe "projeto terminado": o sistema **evolui continuamente** enquanto estiver em uso.',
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
          titulo: 'CALMS: os pilares',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Pilar', 'Ideia central', 'Exemplo'],
              linhas: [
                [
                  'C',
                  'Cultura',
                  'confiança e responsabilidade compartilhada',
                  'desenvolvimento participa do plantão do serviço',
                ],
                [
                  'A',
                  'Automação',
                  'tudo que é repetitivo vira código',
                  'pipeline que constrói e testa sozinho',
                ],
                [
                  'L',
                  'Lean',
                  'fluxo enxuto, sem desperdício',
                  'reduzir esperas entre aprovação e implantação',
                ],
                ['M', 'Medição', 'decidir com dados', 'medir tempo de entrega e taxa de falha'],
                [
                  'S',
                  'Sharing',
                  'conhecimento aberto',
                  'documentação e revisão de código abertas a todos',
                ],
              ],
              legenda:
                'Se um pilar falta, os outros perdem força: automação sem cultura só automatiza o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando alguém disser "vamos fazer DevOps comprando uma ferramenta", lembre do **C** de cultura: a ferramenta ajuda, mas não muda sozinha a forma como as equipes conversam.',
            },
          ],
        },
        {
          titulo: 'Métricas DORA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A pesquisa **DORA** identificou quatro métricas que ajudam a saber se uma equipe entrega bem. Duas medem **velocidade** e duas medem **estabilidade**. Juntas mostram que rapidez e qualidade **não são opostas**: equipes de alto desempenho costumam ser boas nas duas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'O que mede', 'Tipo'],
              linhas: [
                ['Frequência de implantação', 'quantas vezes se entrega em produção', 'velocidade'],
                ['Tempo de entrega (lead time)', 'do commit até estar em produção', 'velocidade'],
                [
                  'Taxa de falha de mudanças',
                  'porcentagem de mudanças que causam problema',
                  'estabilidade',
                ],
                [
                  'Tempo para restaurar o serviço',
                  'quanto demora a voltar ao normal após uma falha',
                  'estabilidade',
                ],
              ],
              legenda: 'Meça a **equipe e o processo**, nunca para punir pessoas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const implantacoes = [\n  { dia: 1, falhou: false },\n  { dia: 2, falhou: false },\n  { dia: 3, falhou: true },\n  { dia: 4, falhou: false },\n  { dia: 5, falhou: false },\n];\nconst total = implantacoes.length;\nconst falhas = implantacoes.filter((d) => d.falhou).length;\nconsole.log("Implantacoes: " + total);\nconsole.log("Taxa de falha: " + Math.round((falhas / total) * 100) + "%");',
              legenda:
                'Uma falha em cinco implantações dá **20%**: um número simples que já permite conversar sobre melhoria.',
            },
          ],
        },
        {
          titulo: 'Por que lotes pequenos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma mudança grande reúne dezenas de alterações. Quando algo dá errado, ninguém sabe qual delas causou o problema, e voltar atrás é caro. Mudanças pequenas são **fáceis de revisar**, **fáceis de testar** e **fáceis de desfazer**. Por isso a regra de ouro do DevOps é entregar **pouco e com frequência**, em vez de muito e raramente.',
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
          titulo: 'Mapeando o fluxo de valor',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as etapas',
                  texto: 'Da ideia até o usuário: aprovar, programar, testar, implantar.',
                },
                {
                  titulo: 'Meça o trabalho e a espera',
                  texto: 'Tempo ativo de cada etapa e tempo parado entre elas.',
                },
                {
                  titulo: 'Marque o que é manual',
                  texto: 'Passos repetitivos são candidatos à automação.',
                },
                {
                  titulo: 'Escolha um gargalo',
                  texto: 'Comece por um só ponto, o de maior espera.',
                },
                {
                  titulo: 'Meça de novo',
                  texto: 'Confirme com números que a mudança melhorou o fluxo.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Fluxo: pedido de mudança até produção (FICTÍCIO)\nEtapa            Trabalho   Espera   Manual?\nAprovar pedido     1 h       2 dias    sim\nProgramar          6 h       0         não\nTestar             2 h       1 dia     sim\nImplantar          1 h       3 dias    sim\nTotal de espera: 6 dias para 10 h de trabalho',
              legenda:
                'A maior parte do tempo é **espera**, não trabalho: automatizar testes e implantação é o ganho mais provável.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Desenhe o fluxo de uma tarefa sua (por exemplo, publicar um trabalho da faculdade) e marque onde há **espera**.',
                'Escolha um pilar do **CALMS** e dê um exemplo prático de uma equipe de suporte.',
                'Calcule a **taxa de falha** de 20 implantações com 3 falhas.',
                'Explique por que entregar **todo mês** uma mudança enorme é mais arriscado do que entregar **todo dia** uma pequena.',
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
                '**Criar uma "equipe DevOps" isolada**, que vira mais um silo entre desenvolvimento e operação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comprar ferramentas sem mudar o processo**: o pipeline automatiza um fluxo confuso e os problemas continuam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar métricas para punir pessoas**: as pessoas passam a esconder falhas e os dados perdem valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Automatizar tudo de uma vez**: comece por um gargalo e melhore por etapas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Velocidade sem qualidade é risco; qualidade sem velocidade é atraso. As métricas DORA existem para **equilibrar** as duas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a cultura pesa mais que a ferramenta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas de automação são relativamente fáceis de instalar. O difícil é mudar hábitos: **compartilhar plantão**, **revisar o código dos colegas**, **admitir falhas sem medo** e **decidir com dados**. Organizações que adotam DevOps de verdade criam **objetivos comuns** entre desenvolvimento e operação, como a disponibilidade e a satisfação do usuário, em vez de metas que entram em conflito. Sem isso, a automação acelera a entrega de problemas.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é DevOps?** Cultura e práticas que integram desenvolvimento e operação com automação e medição.',
                '**Cite as métricas DORA.** Frequência de implantação, tempo de entrega, taxa de falha e tempo de restauração.',
                '**DevOps é uma ferramenta?** Não: ferramentas apoiam, mas o núcleo é a cultura colaborativa.',
                '**Por que lotes pequenos?** Reduzem risco e facilitam o diagnóstico e o rollback.',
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
                'Em uma equipe de TI, o sinal mais claro de DevOps saudável é que **ninguém tem medo de fazer uma liberação**. Ela acontece em horário comum, com plano de volta e monitoramento ativo. Profissionais de suporte, infraestrutura e desenvolvimento conversam sobre os mesmos painéis e os mesmos incidentes. Se você atua em suporte ou service desk, aprender a ler métricas e descrever problemas com clareza já é uma contribuição direta para o ciclo: o que você observa na ponta volta para o planejamento e evita que o mesmo problema se repita.',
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
                ['DevOps', 'cultura, práticas e ferramentas para unir desenvolvimento e operação'],
                ['CALMS', 'cultura, automação, lean, medição e compartilhamento'],
                ['DORA', 'frequência, tempo de entrega, taxa de falha, tempo de restauração'],
                ['Lotes pequenos', 'menos risco, mais fácil de testar e desfazer'],
                ['Silo', 'equipes isoladas que só trocam entregas'],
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
                ['DevOps é só uma ferramenta?', 'não, é principalmente cultura'],
                ['Quais métricas medem estabilidade?', 'taxa de falha e tempo de restauração'],
                ['Para que serve o mapa de fluxo de valor?', 'achar esperas e etapas manuais'],
                ['O ciclo DevOps termina?', 'não, é contínuo'],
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
                'Próxima aula: **Integração contínua (CI)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
