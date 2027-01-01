import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m01.a05',
  resumo:
    'Método de diagnóstico da camada física: roteiro do dispositivo ao uplink, isolamento por eliminação, escopo (um ponto, vários, andar, prédio), escalonamento para campo, rede, NOC, energia, evidências, comunicação, documentação, prevenção, indicadores de incidentes físicos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um método, e não um palpite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um bom diagnóstico físico é um **roteiro de eliminação**: vai do **usuário** até o **switch** e do **switch** até o **uplink**, **isolando** o ponto onde o problema aparece. Sem método, cada analista tenta coisas diferentes, **repete testes** e **demora**. Com método, você **reduz a zona de busca** a cada passo e, ao escalar, entrega **fatos** ao próximo nível. Esta aula **consolida o módulo 1** em um único procedimento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **achar um vazamento**: começa pela torneira da pia, depois o registro do cômodo, depois o registro geral. **A cada teste, você elimina uma parte** do encanamento, até achar **o trecho** onde a água sai. Fechar o registro geral é **radical** e afeta todos: só se faz quando necessário.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passo', 'Pergunta', 'Se a resposta for "não"...'],
              linhas: [
                [
                  '1. Dispositivo',
                  'adaptador ativo? LED de link? Wi-Fi desligado?',
                  'ativar/corrigir o dispositivo',
                ],
                ['2. Cordão do usuário', 'trocando o cordão, volta?', 'era o cordão'],
                ['3. Tomada', 'outro equipamento funciona nela?', 'suspeitar do trecho fixo'],
                [
                  '4. Patch panel e switch',
                  'a porta está ativa? VLAN certa?',
                  'corrigir a porta (se autorizado)',
                ],
                ['5. Outros usuários', 'só um ou todo o andar?', 'define o escopo'],
                ['6. Uplink', 'o switch do andar alcança o core?', 'escalar a rede/NOC'],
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
          titulo: 'Escopo define o responsável',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Escopo observado', 'Hipótese mais provável', 'Escalar a quem'],
              linhas: [
                ['**Um ponto**', 'cabo/tomada/dispositivo', 'técnico de campo/cabeamento'],
                [
                  '**Vários pontos do mesmo switch**',
                  'switch ou uplink, módulo, energia do rack',
                  'equipe de rede',
                ],
                [
                  '**Andar ou prédio inteiro**',
                  'falha de energia, switch de distribuição, link principal',
                  'rede/NOC, possivelmente energia e operadora',
                ],
                [
                  '**Vários prédios**',
                  'core, operadora, datacenter, segurança',
                  'NOC, gestão de incidentes, operadora',
                ],
                [
                  '**Intermitente, em horários**',
                  'equipamento sobrecarregado, interferência, rotinas',
                  'rede, com dados de monitoramento',
                ],
              ],
              legenda:
                'Medir o **escopo cedo** evita **investigar na ponta** um problema que está no **centro**, e vice-versa.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Compare sempre com um ponto que funciona.** A diferença entre dois pontos (cabo, porta, VLAN, switch) é o que mostra onde procurar.',
            },
          ],
        },
        {
          titulo: 'Escolhendo o sentido do diagnóstico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando', 'Exemplo'],
              linhas: [
                [
                  'De baixo para cima (física → aplicação)',
                  'suspeita de cabo/energia/equipamento',
                  'sem link em um ponto',
                ],
                [
                  'De cima para baixo (aplicação → física)',
                  'o aplicativo é o suspeito e a rede parece ok',
                  'só um sistema falha',
                ],
                [
                  'Dividir para conquistar',
                  'múltiplos componentes possíveis',
                  'testar o meio do caminho e descartar metade',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Evidências que o próximo nível precisa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Informação', 'Exemplo'],
              linhas: [
                ['Quem e onde', 'usuário, prédio, andar, sala, ponto, switch e porta'],
                ['Quando começou', 'horário e o que mudou antes (obras, energia, mudança)'],
                ['Escopo', 'um, alguns, todos'],
                ['O que foi testado', 'trocou cordão; testou outra tomada; outro equipamento'],
                ['O que se viu', 'LED, estado da porta, velocidade, erros'],
                ['Impacto', 'quantas pessoas e quais sistemas críticos'],
                ['Tentativas de contorno', 'uso de Wi-Fi, outro ponto, etc.'],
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
          titulo: 'Roteiro completo e registro do chamado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Receba e registre o chamado',
                  texto: 'Quem, onde, o que, desde quando, impacto.',
                },
                {
                  titulo: 'Defina o escopo',
                  texto: 'Pergunte se os vizinhos têm o mesmo problema; veja o monitoramento.',
                },
                {
                  titulo: 'Aplique o roteiro de baixo para cima',
                  texto: 'Dispositivo, cordão, tomada, patch, porta do switch, uplink.',
                },
                {
                  titulo: 'Isole e contorne',
                  texto: 'Mova o usuário a outro ponto ou Wi-Fi para seguir trabalhando.',
                },
                {
                  titulo: 'Corrija o que está ao seu alcance',
                  texto: 'Cordão, configuração autorizada, reinício seguro.',
                },
                {
                  titulo: 'Escale com evidências ao time certo',
                  texto: 'Campo, rede, NOC, energia, operadora.',
                },
                {
                  titulo: 'Comunique o usuário e os afetados',
                  texto: 'O que foi feito, próximo passo e previsão.',
                },
                { titulo: 'Feche e registre a causa', texto: 'Para tendência e prevenção.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de registro de chamado (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'CHAMADO FICTÍCIO #48211 - Sem rede no Andar 3 (ala B)\n  Aberto: 09:12 | Reportado por: Sala 3B-07 | Impacto: ~25 pessoas sem rede cabeada\n  Escopo: TODOS os pontos da ala B do 3o andar; ala A funciona.\n  Testes:\n    - Cordão e tomada trocados em 3 pontos: sem efeito.\n    - Switch SW-3B: LEDs de porta acesos, mas sem uplink (LED do SFP apagado).\n    - Switch SW-3A (ala A) ok.\n  Hipótese: uplink de fibra do SW-3B caído (módulo, fibra, energia do rack).\n  Ação: escalado à equipe de rede às 09:25 com as evidências; Wi-Fi orientado como contorno.\n  Atualização 09:50: fibra com conector sujo após manutenção; limpa; link restabelecido.\n  Causa final: conector contaminado no painel óptico. Preventivo: tampas e rotina de limpeza.',
              legenda:
                'Note: **escopo**, **testes**, **hipótese**, **ação**, **causa final** e **prevenção**: o que **qualquer analista** precisa para entender e aprender.',
            },
          ],
        },
        {
          titulo: 'Indicadores para melhorar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'Para que serve'],
              linhas: [
                ['Incidentes físicos por mês e por causa', 'achar padrões (cabos, obras, energia)'],
                ['Tempo para identificar o escopo', 'eficiência do diagnóstico'],
                ['Reincidência por ponto/rack', 'achar ativos problemáticos'],
                ['% de chamados resolvidos no primeiro nível', 'maturidade do roteiro'],
                ['Tempo de restauração por tipo', 'priorizar melhorias'],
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
                'Um analista que **domina o roteiro** e **registra bem** é visto como **referência**. O registro vira **base de conhecimento**, e a análise de causas físicas recorrentes leva a **melhorias** como **re-cabeamento, proteção de racks, energia e limpeza preventiva**, entregando valor **além do atendimento**.',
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
              texto: '**Pular o escopo** e investigar a ponta quando o problema está no centro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Trocar várias peças de uma vez**, sem saber qual resolveu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escalar sem evidências** ("não funciona, resolvam").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reiniciar o switch do andar** sem avisar nem entender o impacto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desconectar cabos no rack sem identificar.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não comunicar os afetados** enquanto investiga.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Fechar sem registrar a causa**, perdendo o aprendizado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Troque uma variável por vez.** Mudar várias coisas ao mesmo tempo impede saber a causa e pode criar novos problemas. Registre o que mudou e em que ordem.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe perdeu **duas horas** trocando cordões e computadores na ala B de um andar. Quando alguém **comparou com a ala A**, viu que **só o switch SW-3B** estava sem uplink. O caso foi escalado e **resolvido em minutos** (conector sujo). O **escopo** deveria ter sido **o primeiro passo**. Depois, o roteiro passou a ser **uma página impressa** em cada sala de suporte.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o método funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O diagnóstico por eliminação aproveita a **estrutura em camadas** e **hierárquica** da rede: um defeito em um nível **afeta tudo abaixo dele**. Por isso o **escopo** revela a **altura** do defeito: **um ponto** indica ponta; **vários** de um switch, o nível acima; **vários switches**, o nível seguinte. O **teste por substituição** (trocar uma peça conhecida boa) é poderoso por ser **barato, binário e de baixo risco**. A **comparação com um ponto funcional** aplica o princípio do **controle** em experimentos: a diferença explica o efeito. **Registros** e **monitoramento** fornecem a **linha de base**: sem saber como é o "normal", não se reconhece o "anormal". Em ambientes maduros, o roteiro é **codificado em runbooks e automações** (por exemplo, coleta automática de estado da porta ao abrir o chamado), o que **reduz o tempo médio de diagnóstico**. O **treinamento com simulados** (quebrar algo no laboratório e diagnosticar) consolida o método. Adapte o roteiro à estrutura da sua organização e às ferramentas disponíveis.',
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
                [
                  'Roteiro',
                  'dispositivo → cordão → tomada → patch/porta → outros usuários → uplink',
                ],
                ['Escopo', 'um ponto = campo; vários do switch = rede; andar/prédio = NOC'],
                ['Uma variável por vez', 'saber o que resolveu'],
                ['Compare', 'com um ponto que funciona'],
                ['Evidências', 'quem, onde, quando, escopo, testes, achados, impacto'],
                ['Registro', 'causa final e prevenção'],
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
                  'Por que definir o escopo logo no início?',
                  'porque mostra em que nível da rede está o problema e quem deve atuar',
                ],
                [
                  'A quem escalar quando apenas um ponto falha?',
                  'ao técnico de campo ou cabeamento',
                ],
                [
                  'Por que mudar uma variável por vez?',
                  'para saber qual mudança resolveu ou causou o efeito',
                ],
                [
                  'O que fazer para o usuário trabalhar durante o diagnóstico?',
                  'oferecer um contorno, como outro ponto ou o Wi-Fi',
                ],
                [
                  'Por que registrar a causa final?',
                  'para aprender, identificar padrões e prevenir reincidências',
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
                'Próxima aula: **Endereçamento IPv4 e CIDR na prática**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
