import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'infra.m01.a01',
  resumo:
    'Servidores e disponibilidade: o que é um servidor, bare metal, máquina virtual, contêiner, nuvem, disponibilidade em noves, SLA, SLO, SLI, ponto único de falha, redundância, disponibilidade em série e em paralelo, manutenção planejada, capacidade e custo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quem atende os pedidos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **servidor** é um computador (ou um programa) que **atende pedidos** de clientes pela rede: páginas web, e-mail, arquivos, bancos de dados, autenticação. Ele roda em vários formatos: **físico** (*bare metal*, uma máquina dedicada), **virtual** (uma VM: vários servidores lógicos em uma máquina física), **contêiner** (processo isolado e leve) ou **nuvem** (infraestrutura alugada sob demanda). O que importa para quem usa é se o serviço **está disponível** quando precisa. **Disponibilidade** é a fração do tempo em que o serviço responde corretamente.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **padaria**: o forno (servidor) precisa estar aceso na hora do pão. Se só existe **um forno** e ele quebra, a padaria para (ponto único de falha). Com **dois fornos**, um cobre o outro. E um cartaz "abrimos das 6h às 20h, 99% dos dias" é o **acordo** com o cliente (SLA).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Disponibilidade', 'Parada por ano', 'Parada por mês (30 dias)'],
              linhas: [
                ['99%', 'cerca de 3,65 dias', 'cerca de 7,2 horas'],
                ['99,9%', 'cerca de 8,8 horas', 'cerca de 43 minutos'],
                ['99,99%', 'cerca de 53 minutos', 'cerca de 4,3 minutos'],
                ['99,999%', 'cerca de 5 minutos', 'cerca de 26 segundos'],
              ],
              legenda:
                'Cada "9" a mais reduz a parada permitida em 10 vezes, mas o custo e a complexidade sobem muito mais.',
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
          titulo: 'Onde o servidor roda',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Formato', 'O que é', 'Vantagem', 'Cuidado'],
              linhas: [
                [
                  'Físico (bare metal)',
                  'máquina dedicada',
                  'desempenho total, controle',
                  'compra, espaço, manutenção',
                ],
                [
                  'Máquina virtual',
                  'computador simulado sobre um físico',
                  'vários por máquina, isolamento forte',
                  'sistema operacional completo em cada',
                ],
                [
                  'Contêiner',
                  'processo isolado que compartilha o kernel',
                  'leve, inicia em segundos',
                  'isolamento menor que VM',
                ],
                [
                  'Nuvem',
                  'recursos alugados sob demanda',
                  'escala e pagamento por uso',
                  'custo imprevisível se não vigiado',
                ],
                [
                  'Serverless',
                  'você envia funções; a plataforma cuida do resto',
                  'sem gerenciar servidores',
                  'limites de tempo e de controle',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'SLA, SLO e SLI',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sigla', 'Significa', 'Quem define', 'Exemplo'],
              linhas: [
                ['SLI', 'indicador medido', 'a equipe técnica', '% de requisições com sucesso'],
                ['SLO', 'meta interna para o indicador', 'a equipe e o negócio', '99,9% no mês'],
                [
                  'SLA',
                  'compromisso contratual, geralmente com multa ou crédito',
                  'empresa e cliente',
                  '99,5%, com crédito se descumprido',
                ],
              ],
              legenda:
                'O SLO costuma ser **mais rígido** que o SLA, para haver margem antes de descumprir o contrato.',
            },
          ],
        },
        {
          titulo: 'Pontos únicos de falha e redundância',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **ponto único de falha** (SPOF) é um componente cuja queda derruba tudo: um só servidor, um só disco, um só link de internet, um só banco de dados, até uma única pessoa que sabe operar o sistema. A cura é a **redundância**: réplicas, discos em RAID, links duplos, fontes de energia duplicadas, servidores em mais de um local.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Disponibilidade combinada (cálculo simples, exemplo)\ndef em_serie(*disp):          # TODOS precisam funcionar\n    r = 1.0\n    for d in disp:\n        r *= d\n    return r\n\ndef em_paralelo(*disp):       # basta UM funcionar (redundância)\n    falha = 1.0\n    for d in disp:\n        falha *= (1 - d)\n    return 1 - falha\n\nprint(f"{em_serie(0.999, 0.999):.6f}")     # 0.998001  → ~99,80%: pior que cada peça\nprint(f"{em_paralelo(0.99, 0.99):.6f}")    # 0.999900  → 99,99%: melhor que cada peça',
              legenda:
                'Em **série**, a disponibilidade **cai** (multiplica). Em **paralelo**, a falha é que multiplica, e a disponibilidade **sobe**. Conferindo: 0,999 × 0,999 = 0,998001 e 1 − (0,01 × 0,01) = 0,9999. O modelo supõe falhas **independentes**, o que nem sempre é verdade. Exemplo não executado aqui.',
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
          titulo: 'Quanta parada eu posso ter?',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def parada_permitida(disponibilidade_pct, dias=30):\n    minutos_total = dias * 24 * 60\n    return minutos_total * (1 - disponibilidade_pct / 100)\n\nfor meta in (99.0, 99.9, 99.99):\n    print(f"{meta}% em 30 dias → {parada_permitida(meta):.1f} min")\n# 99.0%  → 432.0 min (7,2 h)\n# 99.9%  → 43.2 min\n# 99.99% → 4.3 min',
              legenda:
                'Conferindo: 43 200 minutos em 30 dias; 1% = 432 min; 0,1% = 43,2 min; 0,01% = 4,32 min. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para dimensionar um serviço',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o que "disponível" significa',
                  texto: 'Responde em quanto tempo? Com qual taxa de erro? Para quem?',
                },
                {
                  titulo: 'Escolha a meta (SLO)',
                  texto: 'Compare o custo de cada "9" com o prejuízo de parar.',
                },
                {
                  titulo: 'Calcule o tempo de parada permitido',
                  texto: 'E reserve parte dele para manutenção planejada.',
                },
                {
                  titulo: 'Liste os pontos únicos de falha',
                  texto: 'Hardware, rede, energia, banco, DNS, certificado, pessoas.',
                },
                {
                  titulo: 'Acrescente redundância onde compensa',
                  texto: 'Comece pelo que mais derruba o serviço.',
                },
                { titulo: 'Meça de verdade', texto: 'Monitoramento contínuo (aula 5).' },
                {
                  titulo: 'Ensaie a falha',
                  texto: 'Desligue uma réplica em horário combinado e veja o que acontece.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade e custo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Pergunta que responde'],
              linhas: [
                ['Capacidade', 'quantos pedidos por segundo aguento?'],
                ['Folga (headroom)', 'quanto sobra antes de saturar?'],
                ['Pico x média', 'o sistema foi dimensionado para o dia comum ou para o pior dia?'],
                ['Custo por hora', 'quanto paga a cada hora ligado, usando ou não?'],
                [
                  'Ambientes',
                  'desenvolvimento, teste (homologação) e produção devem ser separados',
                ],
              ],
              legenda: 'Um erro clássico é **testar em produção** por falta de ambiente de teste.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem trabalha com infraestrutura, suporte ou desenvolvimento ouve "qual é o SLA?" o tempo todo. Em **chamados**, a prioridade costuma nascer do **impacto na disponibilidade** (quantos usuários, qual serviço). Em **contratos com provedores** de nuvem, o SLA define o crédito que você recebe se houver falha, mas **não** reembolsa o prejuízo do seu negócio: por isso a arquitetura redundante é responsabilidade **sua**.',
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
              texto: '**Prometer 100%:** não existe. Todo sistema tem parada, planejada ou não.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medir só "o servidor está ligado":** o site pode estar fora do ar com a máquina ligada. Meça a **experiência** (a resposta correta).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar os SPOFs escondidos:** DNS, certificado vencido, cartão da nuvem expirado, um único administrador.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Redundância sem teste:** a réplica que nunca assumiu pode não funcionar quando precisar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Produção e teste misturados:** uma experiência derruba o sistema real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Contar a parada planejada e a não planejada como iguais** sem combinar no SLA: gera disputa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comprar 99,99% sem necessidade:** custo e complexidade altos para um sistema que tolera horas de parada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Redundância aumenta a complexidade:** mais peças, mais configuração, mais pontos de erro humano. Redundância útil é a que você **entende e testa**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa tinha dois servidores web e se considerava "redundante". Numa sexta, **o banco de dados** (único) travou, e os dois servidores ficaram inúteis por 3 horas. O SPOF era o banco. A solução incluiu uma **réplica do banco** com troca automática e um **ensaio trimestral** da falha. O aprendizado: redundância vale **na cadeia inteira**, e a cadeia é tão forte quanto seu elo mais fraco.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tipos de falha e MTBF/MTTR',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A disponibilidade pode ser estimada por **MTBF** (tempo médio entre falhas) e **MTTR** (tempo médio para reparar): **disponibilidade ≈ MTBF / (MTBF + MTTR)**. Isso mostra dois caminhos para melhorar: **falhar menos** (componentes melhores, testes, mudanças cuidadosas) ou **recuperar mais rápido** (automação, alertas, runbooks, *rollback*). Na prática, **reduzir o MTTR** costuma ser mais barato e eficaz que perseguir um MTBF infinito. As falhas também se classificam em **de hardware**, **de software** (bugs, vazamentos de memória), **de configuração** (a maior parte dos incidentes reais), **de capacidade** (pico de uso) e **humanas**. Em nuvem, a falha de uma **zona de disponibilidade** inteira é rara, mas real: espalhar o serviço em mais de uma zona protege contra ela.',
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
                ['Servidor', 'atende pedidos; físico, VM, contêiner, nuvem'],
                ['Disponibilidade', 'medida em noves; 99,9% ≈ 43 min/mês'],
                ['SLI/SLO/SLA', 'indicador, meta, contrato'],
                ['SPOF', 'componente cuja queda derruba tudo'],
                ['Série x paralelo', 'série reduz; paralelo aumenta'],
                ['MTTR', 'recuperar rápido também melhora'],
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
                  'O que é disponibilidade?',
                  'a fração do tempo em que o serviço responde corretamente',
                ],
                ['Quanta parada permite 99,9% em um mês de 30 dias?', 'cerca de 43 minutos'],
                [
                  'O que é um ponto único de falha?',
                  'um componente cuja queda derruba todo o serviço',
                ],
                [
                  'Qual a diferença entre SLO e SLA?',
                  'SLO é a meta interna; SLA é o compromisso contratual com o cliente',
                ],
                [
                  'Por que redundância precisa de teste?',
                  'porque uma réplica nunca testada pode falhar quando for necessária',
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
                'Próxima aula: **Linux no servidor: serviços e logs**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
