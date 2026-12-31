import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m04.a02',
  resumo:
    'Desempenho e falhas do computador: CPU, memória, disco, rede, inicialização, atualizações, malware, temperatura, telas azuis, travamentos, eventos, memória virtual, SSD x HDD e quando trocar hardware.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que o computador fica lento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '"Meu computador está lento" é um sintoma vago com **muitas causas possíveis**. O primeiro passo é descobrir **qual recurso** está no limite: **CPU** (processamento), **memória** (RAM), **disco** (armazenamento) ou **rede**. Quando um deles chega a 90 ou 100% por muito tempo, vira **gargalo**: o computador espera por ele, e todo o resto fica lento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **trânsito de uma cidade**: não adianta ter ruas largas (CPU) se há um **único cruzamento** congestionado (disco). O trabalho do suporte é achar **onde está o engarrafamento**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso no limite', 'Sintoma', 'Causas comuns'],
              linhas: [
                [
                  'CPU',
                  'ventoinha alta, programas "engasgam"',
                  'processo travado, antivírus em varredura, malware, atualização',
                ],
                [
                  'Memória (RAM)',
                  'tudo fica lento ao abrir muitos programas',
                  'pouca RAM, vazamento de memória, muitas abas e aplicativos',
                ],
                [
                  'Disco (100%)',
                  'travadas, abertura lenta, mouse "pesado"',
                  'HDD antigo, pouco espaço, indexação, antivírus, atualizações, disco com defeito',
                ],
                [
                  'Rede',
                  'sistemas e downloads lentos',
                  'Wi-Fi fraco, VPN congestionada, proxy, uso intenso de upload',
                ],
                [
                  'Temperatura',
                  'desliga ou reduz o desempenho',
                  'poeira, ventoinha, pasta térmica, ambiente quente',
                ],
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
          titulo: 'Sinais e limites',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Normal', 'Alerta'],
              linhas: [
                ['CPU', 'picos curtos', 'acima de 90% por minutos com o computador ocioso'],
                ['Memória', 'até ~70-80%', 'acima de 90% e **uso do disco subindo** (paginação)'],
                ['Disco', 'picos', '100% constante por minutos'],
                ['Espaço livre no disco do sistema', 'mais de 15-20%', 'menos de 10%'],
                [
                  'Temperatura da CPU',
                  '40-70 °C em uso moderado',
                  'acima de 90 °C constantes (limite varia por modelo)',
                ],
              ],
              legenda:
                'Valores aproximados: o contexto (modelo, uso) importa. O que conta é o **padrão e a persistência**.',
            },
          ],
        },
        {
          titulo: 'SSD, HDD e memória',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Característica', 'Impacto'],
              linhas: [
                [
                  'HDD (disco mecânico)',
                  'lento (partes móveis), barato',
                  'computador com HDD como disco do sistema tende a ser lento; troca por SSD traz grande ganho',
                ],
                [
                  'SSD',
                  'rápido, sem partes móveis',
                  'inicialização e abertura de programas muito mais rápidas',
                ],
                [
                  'RAM',
                  'memória de trabalho',
                  'pouca RAM obriga o uso do disco (**memória virtual**), o que torna tudo lento',
                ],
                [
                  'Memória virtual (arquivo de paginação)',
                  'extensão da RAM no disco',
                  'útil, mas muito mais lenta que a RAM',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Falhas graves: telas azuis e travamentos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Possíveis causas', 'Investigação'],
              linhas: [
                [
                  'Tela azul (BSOD) recorrente',
                  'driver, memória defeituosa, disco com erros, superaquecimento',
                  'anotar o código de parada (STOP code); eventos e dumps',
                ],
                [
                  'Congela sem erro',
                  'disco, memória, temperatura, driver de vídeo',
                  'temperatura, eventos de disco, teste de memória',
                ],
                [
                  'Reinicia sozinho',
                  'fonte/bateria, superaquecimento, atualização, erro crítico',
                  'eventos "Kernel-Power", temperatura',
                ],
                [
                  'Não liga',
                  'energia, bateria, placa, tela',
                  'teste com carregador, sem periféricos; indicação de LEDs',
                ],
                [
                  'Barulho no disco',
                  'HDD com falha mecânica',
                  '**backup imediato** e substituição',
                ],
              ],
              legenda:
                'Quando há suspeita de disco defeituoso, a prioridade é o **backup dos dados**, e não "consertar o sistema".',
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
          titulo: 'Roteiro para lentidão',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Quando e como acontece?',
                  texto: 'Sempre ou em certos horários? Após abrir qual programa? Desde quando?',
                },
                {
                  titulo: 'Observe os recursos',
                  texto: 'Gerenciador de Tarefas por alguns minutos: qual recurso está no limite?',
                },
                {
                  titulo: 'Identifique o responsável',
                  texto: 'Qual processo consome? Antivírus, atualização, navegador, malware?',
                },
                {
                  titulo: 'Cheque o disco',
                  texto: 'Espaço livre, tipo (SSD/HDD), saúde (SMART) e erros nos eventos.',
                },
                {
                  titulo: 'Revise a inicialização',
                  texto: 'Programas que iniciam com o Windows e o impacto.',
                },
                {
                  titulo: 'Atualizações e segurança',
                  texto: 'Atualizações pendentes, varredura do antivírus, suspeita de malware.',
                },
                {
                  titulo: 'Hardware',
                  texto: 'Memória suficiente? Temperatura? Idade do equipamento?',
                },
                {
                  titulo: 'Decida a ação',
                  texto: 'Ajuste, limpeza, manutenção, troca de componente ou do equipamento.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Informações para decidir pela troca',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indício', 'Ação sugerida'],
              linhas: [
                [
                  'HDD como disco do sistema',
                  'trocar por SSD (se o equipamento e a política permitirem)',
                ],
                [
                  'Memória em uso constante acima de 90%',
                  'ampliar a RAM (se houver slot) ou trocar o equipamento',
                ],
                ['Disco com setores realocados/falhas (SMART)', 'backup e **troca do disco**'],
                ['Temperatura alta com poeira', 'limpeza e revisão do sistema de refrigeração'],
                [
                  'Bateria inchada, desligamentos súbitos',
                  'retirar de uso e acionar a assistência (risco físico)',
                ],
                [
                  'Equipamento com mais de 5-6 anos e várias falhas',
                  'avaliar a substituição pelo ciclo de renovação',
                ],
              ],
              legenda:
                'Decisões de troca seguem política de ativos e garantia: registre os dados no chamado.',
            },
          ],
        },
        {
          titulo: 'Telas azuis: o que coletar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Computador: NB-EXEMPLO-001 (fictício)   Modelo: (fabricante e modelo)   Windows: 11 (versão)\nQuando: 3 vezes nesta semana, sempre ao abrir videoconferência\nMensagem/código: DRIVER_IRQL_NOT_LESS_OR_EQUAL   (arquivo citado: nome do driver, se aparecer)\nMudanças recentes: atualização de driver de vídeo em (data)\nEventos: erro crítico Kernel-Power 41 às 14h32; aviso de disco às 14h31\nTestes: sem erros no diagnóstico de memória; temperatura normal; outro computador não apresenta\nHipótese: driver de vídeo incompatível. Pedido: reversão/atualização homologada pelo fabricante',
              legenda:
                'Anotar o **código de parada** e o contexto permite pesquisar e escalar com objetividade.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Diagnosticar desempenho exige **método e paciência** (observar o comportamento por tempo suficiente), e a recompensa é grande: resolver lentidão crônica de usuários que estão há meses "convivendo" com o problema. Também ensina a **ler dados de monitoramento** e a justificar decisões de compra com evidências (percentuais de uso, falhas registradas), o que é valorizado por gestores.',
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
                '**"Otimizadores" e limpadores de registro** de terceiros: promessas exageradas, riscos e, às vezes, malware.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar o antivírus** para "ganhar velocidade": expõe a máquina.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar serviços do Windows** sem saber para quê servem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Trocar peças sem diagnóstico:** gasta dinheiro e não resolve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Insistir em reparar o sistema** quando o disco está falhando: perde-se tempo e dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o backup** antes de qualquer intervenção maior.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a temperatura:** o calor reduz a vida útil e causa lentidão por *throttling*.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Baterias estufadas** (tampa que levanta, mouse sem assentar) são risco de incêndio: não carregue, não perfure, retire de uso e siga o descarte correto.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um notebook de 6 anos "levava 10 minutos para ligar". O Gerenciador de Tarefas mostrava **disco a 100%** na inicialização, e o SMART acusava setores realocados em um HDD. Em vez de limpar programas, a decisão foi **fazer backup, trocar o HDD por um SSD** e reinstalar a imagem. O tempo de inicialização caiu para menos de um minuto, e o equipamento teve sua vida útil prolongada por mais dois anos, a um custo bem menor que o de um novo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: paginação, cache e throttling',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a RAM acaba, o sistema **move páginas de memória pouco usadas para o disco** (paginação). Em um SSD isso é tolerável; em um HDD, causa a famosa "lentidão geral com disco a 100%". Ao mesmo tempo, o Windows usa a RAM livre como **cache de arquivos**, por isso é normal ver a memória "cheia" sem problema real: o que importa é a **taxa de erros de página** e se há memória realmente disponível. Já o **throttling térmico** faz a CPU reduzir a frequência para não superaquecer: o usuário percebe "o computador ficou muito lento de repente", e a causa é calor, não o processador. A leitura de **contadores** (fila de disco, páginas por segundo, frequência efetiva) distingue esses casos.',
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
                ['Gargalo', 'CPU, RAM, disco, rede ou temperatura'],
                ['HDD x SSD', 'SSD melhora muito a inicialização'],
                ['Memória', 'pouca RAM → paginação → disco a 100%'],
                ['Telas azuis', 'anotar código e eventos'],
                ['Disco ruim', 'backup primeiro'],
                ['Troca', 'só com evidência e dentro da política'],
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
                  'Como encontrar a causa da lentidão?',
                  'observando qual recurso está no limite e qual processo o consome',
                ],
                [
                  'Por que um HDD deixa o computador lento?',
                  'é mecânico e muito mais lento que um SSD',
                ],
                [
                  'O que fazer ao suspeitar de disco com defeito?',
                  'backup dos dados imediatamente',
                ],
                [
                  'O que registrar em uma tela azul?',
                  'o código de parada, contexto, mudanças e eventos',
                ],
                [
                  'Por que evitar "otimizadores"?',
                  'prometem demais, trazem riscos e podem ser malware',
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
                'Próxima aula: **Conectividade do usuário em camadas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
