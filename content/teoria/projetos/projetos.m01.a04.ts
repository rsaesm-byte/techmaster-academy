import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'projetos.m01.a04',
  resumo:
    'Controle de projetos por valor agregado (EVM): valor planejado, valor agregado, custo real, variações de prazo e custo, índices IDP e IDC, estimativa no término, EAC, ETC, curva S, interpretação, limites e relatórios de status.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Medir o progresso com dinheiro e tempo juntos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Acompanhar um projeto só pelo "quanto gastamos" ou só pelo "quanto passou do prazo" engana: pode-se gastar pouco por **ter feito pouco**, ou gastar muito por **ter feito muito**. O **EVM** (*Earned Value Management*, gerenciamento do valor agregado) integra **escopo, prazo e custo** em três números simples, comparando **o que foi planejado**, **o que foi realmente feito** e **o quanto custou**, e transforma isso em índices e previsões.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **reforma de uma casa**: você orçou R$ 100 mil para 10 cômodos e já gastou R$ 50 mil. Se **5 cômodos** estão prontos, está tudo bem; se só **3**, você está gastando mais do que produziu. O EVM avalia a **produção em reais**, e não só o gasto.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sigla (pt)', 'Sigla (en)', 'Nome', 'Pergunta que responde'],
              linhas: [
                [
                  'VP',
                  'PV',
                  'Valor Planejado',
                  'quanto **deveria** estar pronto até hoje (em R$)?',
                ],
                [
                  'VA',
                  'EV',
                  'Valor Agregado',
                  'quanto realmente **está pronto** (em R$ do orçamento)?',
                ],
                ['CR', 'AC', 'Custo Real', 'quanto **gastamos** até hoje?'],
                ['TOC', 'BAC', 'Orçamento no Término', 'orçamento total aprovado'],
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
          titulo: 'Variações e índices',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'VARIAÇÕES (diferenças, em R$)\n  VPR = VA − VP     (Variação de Prazo)   > 0 adiantado   < 0 atrasado\n  VC  = VA − CR     (Variação de Custo)   > 0 economia     < 0 estouro\n\nÍNDICES (razões; 1,00 = no plano)\n  IDP = VA / VP     (Índice de Desempenho de Prazo)   > 1 adiantado  < 1 atrasado\n  IDC = VA / CR     (Índice de Desempenho de Custo)   > 1 econômico  < 1 estourando',
              legenda:
                'O **VA** é o que liga prazo e custo: mede o **trabalho realmente concluído**, valorizado pelo orçamento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['IDP', 'IDC', 'Situação'],
              linhas: [
                ['> 1', '> 1', 'adiantado e abaixo do custo (ótimo)'],
                ['> 1', '< 1', 'adiantado, mas gastando demais'],
                ['< 1', '> 1', 'atrasado, mas econômico (talvez falta de equipe)'],
                ['< 1', '< 1', 'atrasado e estourando o custo (alerta)'],
              ],
            },
          ],
        },
        {
          titulo: 'Previsões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'EAC (Estimativa no Término) - quanto o projeto deve custar ao final:\n  1) Se o desempenho atual continuar:       EAC = TOC / IDC\n  2) Se o restante seguir o orçamento:      EAC = CR + (TOC − VA)\n  3) Se custo e prazo importam juntos:      EAC = CR + (TOC − VA) / (IDC × IDP)\n\nETC (Estimativa para Terminar) = EAC − CR      (quanto falta gastar)\nVNT (Variação no Término)      = TOC − EAC     (negativa = estouro previsto)\nIDCP (Índice para Concluir)    = (TOC − VA) / (TOC − CR)   (desempenho necessário daqui em diante)',
              legenda:
                'Escolher a fórmula depende de a causa do desvio ser pontual (2) ou persistente (1 ou 3).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Curva S:** o gráfico acumulado de VP, VA e CR ao longo do tempo tem formato de "S". Se a curva do VA fica **abaixo** da do VP, o projeto está **atrasado**; se a do CR fica **acima** da do VA, está **gastando mais** do que produz.',
            },
          ],
        },
        {
          titulo: 'Medindo o VA',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Como atribuir o valor agregado', 'Quando usar'],
              linhas: [
                ['0/100', '0% até concluir; 100% ao concluir', 'tarefas curtas'],
                ['50/50', '50% ao iniciar; 50% ao concluir', 'tarefas médias'],
                ['Marcos ponderados', '% do orçamento ao atingir marcos', 'tarefas longas'],
                ['% de conclusão', 'estimativa do avanço', 'com cuidado: subjetiva'],
              ],
              legenda: 'Regras objetivas (0/100, marcos) evitam o "90% pronto" eterno.',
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
          titulo: 'Exemplo completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Projeto: Troca de 100 notebooks (fictício)    Orçamento total (TOC) = R$ 200.000\nHoje (fim da semana 5 de 10):\n  VP  = R$ 100.000   (5/10 do plano: 50 notebooks deveriam estar entregues)\n  VA  = R$  80.000   (40 notebooks realmente entregues)\n  CR  = R$ 100.000   (gasto real até aqui)\n\nVPR = 80.000 − 100.000 = −20.000    → atrasado\nVC  = 80.000 − 100.000 = −20.000    → estourando\nIDP = 80.000 / 100.000 = 0,80       → 80% do ritmo planejado\nIDC = 80.000 / 100.000 = 0,80       → R$ 0,80 de trabalho para cada R$ 1,00 gasto\n\nEAC (tendência) = 200.000 / 0,80 = R$ 250.000   → previsão de estouro de R$ 50.000\nETC = 250.000 − 100.000 = R$ 150.000',
              legenda:
                'Os números mostram o problema **antes** de ele ficar visível a olho nu: atraso e custo, ambos em 20%.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Os valores acima são fictícios. Em projetos reais, a qualidade dos índices depende da qualidade do **orçamento** e da **medição do VA**.',
            },
          ],
        },
        {
          titulo: 'Roteiro para usar o EVM',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Tenha orçamento por pacote de trabalho',
                  texto: 'Do orçamento total ao custo de cada entrega.',
                },
                {
                  titulo: 'Estabeleça a linha de base',
                  texto: 'Cronograma e orçamento aprovados.',
                },
                {
                  titulo: 'Defina a regra de medição do VA',
                  texto: '0/100, marcos ou percentual.',
                },
                { titulo: 'Meça periodicamente', texto: 'Semanal ou quinzenal: VP, VA e CR.' },
                { titulo: 'Calcule índices e previsões', texto: 'IDP, IDC, EAC e ETC.' },
                { titulo: 'Investigue as causas', texto: 'Os números **apontam**, não explicam.' },
                {
                  titulo: 'Aja e comunique',
                  texto: 'Plano de recuperação, mudança de escopo ou novo orçamento.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório de status simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'STATUS (semana 5)           Cronograma: AMARELO    Custo: VERMELHO    Escopo: VERDE\nIndicadores:  IDP 0,80 | IDC 0,80 | EAC R$ 250 mil (TOC R$ 200 mil)\nRealizado:    40 de 100 notebooks entregues; imagem padrão homologada\nProblemas:    atraso de 1 semana na entrega do fornecedor; retrabalho de 12 máquinas (driver)\nAções:        reunião com o fornecedor (responsável: gerente); corrigir imagem (responsável: N2)\nDecisão pedida: aprovar compra emergencial de 20 equipamentos ou ampliar o prazo em 2 semanas',
              legenda: 'Um bom relatório é curto, usa semáforo e **pede decisões**.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O EVM está nas certificações de gestão (PMP, CAPM) e em projetos de qualquer porte. Mesmo em equipes pequenas, a lógica é útil: comparar "o que deveríamos ter feito", "o que fizemos" e "quanto gastamos" revela desvios cedo. Em métodos ágeis, equivalentes aparecem no **burndown** e no **burnup**, que mostram o trabalho restante e o concluído ao longo do tempo.',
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
              texto: '**Confundir CR com VA:** gastar muito não é produzir muito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**VA subjetivo** ("estamos 90% prontos"): use critérios objetivos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**IDP perto do fim do projeto:** o IDP tende a 1 quando o projeto termina, mesmo atrasado. Use o cronograma (caminho crítico) para o prazo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Orçamento mal feito:** os índices herdam o erro da linha de base.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Olhar só o índice, sem a causa:** a análise de variações precisa de explicação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Medir raramente:** quando o desvio aparece, já é grande.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esconder resultados ruins:** o EVM só ajuda se os dados forem honestos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Qualidade não aparece no EVM:** é possível "produzir" rápido entregando coisas ruins. Acompanhe também defeitos, retrabalho e aceite.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma migração de servidores, o gerente comemorava: "gastamos só 70% do orçamento e já estamos na metade". Ao calcular o EVM, o **VA era de 40%** (apenas dois dos cinco ambientes estavam realmente concluídos e aceitos), e o **IDC era de 0,57**. A previsão de custo final era quase o dobro. Como o dado foi visto **cedo**, foi possível renegociar escopo e reforçar a equipe, em vez de descobrir o estouro no fim.',
            },
          ],
        },
        {
          titulo: 'Por dentro: origem e variações do método',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O EVM nasceu nos anos 1960, no Departamento de Defesa dos EUA, para controlar grandes projetos militares com milhares de pacotes de trabalho. Foi normatizado (ANSI/EIA-748) e incorporado ao PMBOK. Uma extensão moderna é o **Earned Schedule** (cronograma agregado), que corrige a distorção do IDP no fim do projeto convertendo o VA em **tempo** (quanto tempo de plano já "ganhamos"), dando uma previsão de prazo mais confiável. Em ambientes ágeis, usa-se **velocidade** e **burndown**, que não precisam de orçamento por tarefa e são mais simples, mas respondem à mesma pergunta: "quanto realmente produzimos e quanto falta?".',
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
                ['VP, VA, CR', 'planejado, agregado (feito), custo real'],
                ['VPR e VC', 'VA − VP; VA − CR'],
                ['IDP e IDC', 'VA/VP; VA/CR (abaixo de 1 é ruim)'],
                ['EAC', 'TOC/IDC, ou CR + (TOC − VA)'],
                ['Curva S', 'acumulado ao longo do tempo'],
                ['Cuidado', 'VA objetivo e causas, não só números'],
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
                  'O que mede o valor agregado (VA)?',
                  'o valor do trabalho realmente concluído, no orçamento planejado',
                ],
                ['Como se calcula o IDC?', 'VA dividido pelo custo real'],
                [
                  'O que significa IDP = 0,8?',
                  'o projeto produz 80% do que foi planejado para o período',
                ],
                ['O que é o EAC?', 'a estimativa do custo total no término do projeto'],
                [
                  'Por que o IDP engana no final do projeto?',
                  'tende a 1 ao concluir, mesmo com atraso',
                ],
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
                'Próxima aula: **Métodos ágeis: Scrum e Kanban**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
