import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'infra.m01.a04',
  resumo:
    'Nuvem e escalabilidade: computação em nuvem, IaaS, PaaS, SaaS, regiões e zonas de disponibilidade, escala vertical e horizontal, balanceador de carga, health check, aplicações stateless, auto scaling, cache, CDN, serverless, custos, FinOps, responsabilidade compartilhada.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Alugar em vez de comprar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Computação em nuvem** é usar recursos (servidores, armazenamento, bancos de dados, redes) **alugados sob demanda** pela internet, **pagando pelo uso**. Em vez de comprar servidores para o pior dia do ano, você aumenta e diminui a capacidade conforme a necessidade (**elasticidade**). O preço é a **dependência do provedor**, a necessidade de **controlar custos** e de entender o que é **responsabilidade sua**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **comprar um carro** e **usar aplicativo de transporte** ou **alugar** conforme a viagem: você não cuida da manutenção nem do estacionamento, paga pelo uso, e pode pedir um carro maior nos dias de mais passageiros. Em compensação, se não vigiar, a conta do mês surpreende.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Você gerencia', 'O provedor gerencia', 'Exemplo'],
              linhas: [
                [
                  'IaaS (infraestrutura)',
                  'sistema operacional, aplicações, dados',
                  'hardware, virtualização, rede física',
                  'máquinas virtuais em nuvem',
                ],
                [
                  'PaaS (plataforma)',
                  'código e dados',
                  'sistema, execução, escala',
                  'plataformas que rodam seu código',
                ],
                [
                  'SaaS (software)',
                  'apenas o uso e os dados',
                  'praticamente tudo',
                  'e-mail, planilhas online, CRM',
                ],
                [
                  'FaaS / Serverless',
                  'funções',
                  'servidores e escala',
                  'funções acionadas por eventos',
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
          titulo: 'Escalar: vertical e horizontal',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como', 'Vantagem', 'Limite'],
              linhas: [
                [
                  'Vertical (scale up)',
                  'máquina maior (mais CPU e RAM)',
                  'simples, sem mudar o código',
                  'tem teto; ponto único de falha; pode exigir parada',
                ],
                [
                  'Horizontal (scale out)',
                  'mais máquinas iguais atrás de um balanceador',
                  'sem teto prático; tolera falhas',
                  'a aplicação precisa ser projetada para isso (stateless)',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Se o restaurante lota, você pode **trocar a cozinha por uma maior** (vertical) ou **abrir mais cozinhas com um maître que distribui as mesas** (horizontal). A segunda opção continua funcionando se uma cozinha pegar fogo.',
            },
          ],
        },
        {
          titulo: 'Balanceador de carga',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **balanceador de carga** recebe os pedidos e os **distribui** entre vários servidores, verificando a **saúde** de cada um (*health check*) para **não enviar tráfego a quem caiu**. Também permite atualizar os servidores **um de cada vez**, sem parada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como distribui', 'Bom para'],
              linhas: [
                [
                  'Round-robin',
                  'um para cada servidor, em rodízio',
                  'servidores iguais e pedidos parecidos',
                ],
                [
                  'Menos conexões',
                  'o servidor com menos pedidos ativos',
                  'pedidos de duração variada',
                ],
                [
                  'Hash de IP / sessão fixa',
                  'o mesmo cliente vai ao mesmo servidor',
                  'quando há estado local (evite, se possível)',
                ],
                [
                  'Ponderada',
                  'servidores maiores recebem mais',
                  'servidores de tamanhos diferentes',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Simulação didática de round-robin com health check\nservidores = {"s1": True, "s2": True, "s3": True}     # True = saudável\nordem = ["s1", "s2", "s3"]\nposicao = 0\n\ndef escolher():\n    global posicao\n    for _ in range(len(ordem)):\n        nome = ordem[posicao % len(ordem)]\n        posicao += 1\n        if servidores[nome]:\n            return nome\n    raise RuntimeError("nenhum servidor saudável")\n\nservidores["s2"] = False                               # s2 caiu\nprint([escolher() for _ in range(5)])                  # [\'s1\', \'s3\', \'s1\', \'s3\', \'s1\']',
              legenda:
                'O servidor que falhou no health check é **pulado**. Conferindo: o rodízio segue s1, (pula s2), s3, s1, (pula s2), s3... Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Aplicação stateless',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma aplicação **sem estado** (*stateless*) não guarda, na própria memória ou disco local, nada que o próximo pedido precise. O estado (sessão do usuário, carrinho, arquivos enviados) vai para **fora**: um banco, um **cache** (Redis), um **armazenamento de objetos**. Assim, qualquer cópia atende qualquer pedido, e você pode **criar e destruir** cópias livremente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Dado', 'Onde guardar (em vez do disco local)'],
              linhas: [
                ['Sessão do usuário', 'cache compartilhado ou token assinado (JWT)'],
                ['Arquivos enviados', 'armazenamento de objetos (tipo S3)'],
                ['Configuração', 'variáveis de ambiente ou serviço de configuração'],
                ['Tarefas demoradas', 'fila de mensagens'],
                ['Logs', 'saída padrão, coletada por uma plataforma'],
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
          titulo: 'Arquitetura típica e regras de auto scaling',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '   Usuários\n      │\n   [ CDN ]  ← entrega arquivos estáticos perto do usuário\n      │\n [ Balanceador de carga ]  ← health checks; TLS\n    ┌──┴───┬───────┐\n  [app1] [app2]  [app3]    ← instâncias sem estado, em 2+ zonas de disponibilidade\n    └──┬───┴───────┘\n   [ Cache ]   [ Fila ]\n      │\n [ Banco de dados: primário + réplica ]',
              legenda:
                'Cada camada tem uma razão: a **CDN** alivia o tráfego de arquivos; o **balanceador** distribui e esconde falhas; as **instâncias** escalam; o **cache** reduz consultas; a **fila** absorve picos; o **banco** tem réplica. Desenho ilustrativo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra de auto scaling (exemplo)', 'Efeito'],
              linhas: [
                ['CPU média > 70% por 5 min', 'adiciona 1 instância'],
                ['CPU média < 30% por 15 min', 'remove 1 instância'],
                ['Mínimo 2 e máximo 10 instâncias', 'garante redundância e limita o custo'],
                ['Agenda (dias de promoção)', 'aumenta o mínimo antes do pico previsto'],
              ],
              legenda:
                'Use **tempo de espera** (*cooldown*) para não ficar ligando e desligando instâncias a cada oscilação.',
            },
          ],
        },
        {
          titulo: 'Roteiro para levar um serviço à nuvem com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Torne a aplicação stateless',
                  texto: 'Tire sessões e arquivos do disco local.',
                },
                {
                  titulo: 'Conteinerize ou automatize a criação',
                  texto: 'Imagem ou *template* reproduzível.',
                },
                {
                  titulo: 'Separe ambientes',
                  texto: 'Desenvolvimento, teste e produção (contas ou projetos diferentes).',
                },
                {
                  titulo: 'Use mais de uma zona',
                  texto: 'Uma queda de datacenter não derruba o serviço.',
                },
                {
                  titulo: 'Configure o balanceador e os health checks',
                  texto: 'E teste derrubando uma instância.',
                },
                {
                  titulo: 'Defina alertas de custo',
                  texto: 'Orçamento e aviso antes de estourar.',
                },
                {
                  titulo: 'Aplique o menor privilégio',
                  texto: 'Permissões mínimas para pessoas e serviços.',
                },
                {
                  titulo: 'Automatize com infraestrutura como código',
                  texto: 'Terraform, CloudFormation ou equivalente, versionado no Git.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Responsabilidade compartilhada',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Responsável', 'O quê'],
              linhas: [
                [
                  'Provedor',
                  'segurança **da** nuvem: prédios, hardware, energia, rede física, virtualização',
                ],
                [
                  'Você',
                  'segurança **na** nuvem: configuração, dados, acessos, aplicações, atualizações do sistema que você gerencia',
                ],
              ],
              legenda:
                'A maioria dos vazamentos na nuvem vem de **configuração errada do cliente** (armazenamento aberto ao público, chaves expostas), não de falha do provedor.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Conhecer nuvem é quase requisito em TI. Vale entender os **conceitos** (que valem para qualquer provedor) antes dos **nomes de produtos** (que mudam e variam). **FinOps** (gestão financeira de nuvem) virou função: quem consegue explicar **por que a conta subiu** e **como reduzi-la** sem perder desempenho é muito valorizado.',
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
                '**Recursos esquecidos ligados** (máquinas de teste, discos soltos, IPs reservados): a conta cresce sem valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Estado no disco local** e depois querer escalar horizontalmente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tudo em uma só zona:** um problema no datacenter derruba o serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Armazenamento público por engano:** dados expostos na internet.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Chaves de acesso no código ou no Git:** encontradas por robôs em minutos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escalar o problema errado:** se o gargalo é o **banco**, mais servidores de aplicação só aumentam a fila.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Auto scaling sem limite máximo:** um ataque ou um erro de laço gera uma conta enorme.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Migrar "do jeito que está" (lift and shift) não traz as vantagens da nuvem:** sem redesenhar para elasticidade, você paga mais por algo igual.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma loja virtual escalou de 2 para 20 servidores de aplicação na promoção, mas o site **ficou mais lento**. O gargalo era o **único banco de dados**, que passou a receber 10 vezes mais conexões. A solução foi um **cache** para consultas repetidas, uma **réplica de leitura** e um **limite de conexões**. Escalar só a camada visível, sem medir, é gastar dinheiro sem ganho.',
            },
          ],
        },
        {
          titulo: 'Por dentro: CAP, consistência e custos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em sistemas distribuídos vale o **teorema CAP**: diante de uma **partição de rede**, é preciso escolher entre **consistência** (todos veem o mesmo dado) e **disponibilidade** (todos recebem resposta). Bancos e caches diferentes fazem escolhas distintas, e a arquitetura precisa saber qual cabe a cada dado (saldo bancário x curtidas de uma postagem). A **consistência eventual** aceita que as réplicas se acertem com algum atraso. O **teste de carga** (com ferramentas como k6, JMeter ou Locust) mostra o ponto de saturação antes do dia real. Em custo, modelos variam: **sob demanda**, **reservado** (compromisso de 1 a 3 anos, mais barato), **spot** (ocioso do provedor, barato e interrompível). **Serverless** cobra por execução e escala a zero, mas tem **partida a frio** (*cold start*), limites de tempo e risco de **dependência** do provedor (*vendor lock-in*).',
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
                ['Nuvem', 'recursos sob demanda; paga pelo uso'],
                ['IaaS/PaaS/SaaS', 'quanto você gerencia diminui'],
                ['Escala', 'vertical = máquina maior; horizontal = mais máquinas'],
                ['Balanceador', 'distribui e usa health check'],
                ['Stateless', 'estado fora da aplicação'],
                ['Responsabilidade', 'provedor: da nuvem; você: na nuvem'],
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
                ['O que é elasticidade?', 'aumentar e reduzir a capacidade conforme a demanda'],
                [
                  'Qual a diferença entre escala vertical e horizontal?',
                  'vertical usa uma máquina maior; horizontal usa mais máquinas atrás de um balanceador',
                ],
                [
                  'Para que serve o health check?',
                  'para não enviar tráfego a servidores que não estão saudáveis',
                ],
                [
                  'Por que a aplicação deve ser stateless para escalar?',
                  'para que qualquer cópia atenda qualquer pedido',
                ],
                [
                  'Quem cuida da configuração de acesso na nuvem?',
                  'o cliente, pelo modelo de responsabilidade compartilhada',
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
                'Próxima aula: **Monitoramento e recuperação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
