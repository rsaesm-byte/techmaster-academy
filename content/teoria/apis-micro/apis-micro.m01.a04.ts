import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'apis-micro.m01.a04',
  resumo:
    'Microsserviços: monólito, serviços independentes, banco por serviço, comunicação síncrona e assíncrona, filas, eventos, saga, timeout, retry com backoff, idempotência, consistência eventual, DDD contextos, custos',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Monólito ou microsserviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **monólito** reúne tudo em um único programa publicado junto. Os **microsserviços** dividem o sistema em **serviços pequenos**, cada um com uma responsabilidade de negócio e seu **próprio banco de dados**. Não existe resposta certa para todos: é uma troca entre **simplicidade** e **independência**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O monólito é uma **cozinha única**; os microsserviços são uma **praça de alimentação**. Na praça, cada barraca cresce e muda sozinha, mas você precisa coordenar pedidos, pagamentos e filas entre elas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Monólito', 'Microsserviços'],
              linhas: [
                ['Publicação', 'tudo junto', 'cada serviço separado'],
                ['Escala', 'a aplicação inteira', 'só o serviço necessário'],
                ['Times', 'um grande código compartilhado', 'times autônomos por serviço'],
                [
                  'Falhas',
                  'um problema pode derrubar tudo',
                  'falhas parciais, mais difíceis de rastrear',
                ],
                ['Operação', 'simples', 'mais complexa: rede, contêineres, monitoramento'],
              ],
              legenda:
                'Comece simples. Divida quando o **custo de manter junto** superar o **custo de operar separado**.',
            },
          ],
        },
        {
          titulo: 'Quando vale a pena dividir',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Partes do sistema com **ritmos de mudança** muito diferentes.',
                '**Escala desigual**: um módulo recebe muito mais carga.',
                '**Times independentes** que precisam publicar sem esperar uns aos outros.',
                '**Limites de negócio claros** (clientes, pedidos, pagamentos).',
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
          titulo: 'Comunicação entre serviços',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Como funciona', 'Bom para', 'Cuidado'],
              linhas: [
                [
                  'Síncrona (API)',
                  'um serviço chama e espera a resposta',
                  'consultas rápidas',
                  'acopla os tempos; falhas se propagam',
                ],
                [
                  'Assíncrona (fila)',
                  'mensagens que outro serviço consome depois',
                  'eventos e tarefas demoradas',
                  'mensagens duplicadas ou fora de ordem',
                ],
                [
                  'Eventos',
                  'um serviço avisa que algo aconteceu',
                  'reagir a fatos do negócio',
                  'consistência eventual',
                ],
              ],
              legenda: 'Filas como RabbitMQ e Kafka desacoplam quem envia de quem recebe.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um serviço **não deve ler o banco de outro**: isso cria acoplamento escondido. Converse por **API** ou **mensagens**.',
            },
          ],
        },
        {
          titulo: 'Falhas são normais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda chamada de rede pode **demorar**, **falhar** ou **chegar duplicada**. Boas práticas: **timeout** em toda chamada; **retry** limitado com **espera crescente (backoff)**; operações **idempotentes** para que repetir não duplique efeitos; e um **plano B** (cache ou resposta reduzida).',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function esperas(tentativas, base) {\n  const lista = [];\n  for (let i = 0; i < tentativas; i++) lista.push(base * 2 ** i);\n  return lista;\n}\nconsole.log(esperas(4, 100).join(" ms, ") + " ms");',
              legenda:
                'O **backoff exponencial** dobra a espera a cada tentativa, dando tempo ao outro serviço para se recuperar.',
            },
          ],
        },
        {
          titulo: 'Consistência e sagas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem uma única transação cobrindo todos os bancos, os dados ficam **consistentes com o tempo** (consistência eventual). Para operações em várias etapas (reservar estoque, cobrar, enviar), usa-se uma **saga**: uma sequência de passos, cada um com uma **ação de compensação** para desfazer caso algo falhe adiante.',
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
          titulo: 'Fluxo de um pedido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Serviços (FICTÍCIO): clientes, catalogo, pedidos, pagamentos\nPOST /pedidos -> pedidos chama catalogo (síncrono)\npedidos publica "PedidoCriado" na fila\npagamentos consome a mensagem e cobra\npagamentos publica "PagamentoAprovado"\npedidos consome e marca o pedido como pago',
              legenda:
                'Note a mistura: **chamada síncrona** para validar e **eventos** para o restante do fluxo.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Mapeie o negócio',
                  texto: 'Quais contextos e responsabilidades existem.',
                },
                { titulo: 'Defina os limites', texto: 'Um serviço por responsabilidade clara.' },
                {
                  titulo: 'Escolha a comunicação',
                  texto: 'Síncrona para consultas, eventos para reações.',
                },
                {
                  titulo: 'Proteja as chamadas',
                  texto: 'Timeout, retry com backoff, idempotência.',
                },
                { titulo: 'Observe', texto: 'Logs, métricas e rastreamento entre serviços.' },
              ],
            },
          ],
        },
        {
          titulo: 'Perguntas antes de dividir',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'O time **consegue operar** vários serviços (publicação, monitoramento, plantão)?',
                'O limite de negócio é **claro e estável**?',
                'O ganho compensa a **complexidade de rede e dados**?',
                'Há **testes automatizados** suficientes para mudar com segurança?',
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
                '**Dividir cedo demais**: você acaba com um "monólito distribuído", pior que o original.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Serviços pequenos demais**, com dependências em cadeia para qualquer tarefa simples.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Banco compartilhado** entre serviços, que anula a independência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamadas sem timeout**, que travam a cadeia inteira quando um serviço demora.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Retry sem limite nem espera**, que piora a sobrecarga de um serviço já doente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mensagens podem chegar repetidas.** Projete consumidores idempotentes, por exemplo guardando o id das mensagens já processadas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: DDD e contextos delimitados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Domain-Driven Design (DDD)** sugere dividir por **contextos delimitados**: em cada contexto, as palavras têm **um único significado**. "Cliente" no contexto de **vendas** (quem compra) pode ser diferente de "cliente" no **suporte** (quem abre chamados). Serviços alinhados a esses contextos tendem a ter menos dependências e mais autonomia. Dividir por camadas técnicas (um serviço de "banco", outro de "telas") costuma dar errado.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha um sistema que você conhece, como um ERP, e separe seus módulos em possíveis serviços, justificando cada limite.',
                'Escolha duas ligações entre serviços e diga se deveriam ser **síncronas** ou por **mensagens**.',
                'Descreva o que acontece se o serviço de pagamentos ficar **30 segundos fora do ar** durante a criação de um pedido.',
                'Diga o que você **não** dividiria ainda, e por quê.',
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Lembre que **arquitetura é escolha com custo**: registre a decisão, o motivo e o que fará você rever a escolha no futuro. Assim, quando o sistema crescer, a equipe sabe por que dividiu ou por que manteve junto.',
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
                ['Monólito', 'aplicação única, mais simples'],
                ['Microsserviços', 'serviços independentes, com dados próprios'],
                ['Síncrono x assíncrono', 'chamada direta x mensagens'],
                ['Resiliência', 'timeout, retry com backoff, idempotência'],
                ['Saga', 'passos com compensações'],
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
                ['Um serviço lê o banco de outro?', 'não, use API ou mensagens'],
                ['O que é backoff?', 'espera crescente entre tentativas'],
                ['Por que consumidores idempotentes?', 'mensagens podem chegar repetidas'],
                [
                  'Quando evitar dividir?',
                  'sistema pequeno, sem limites claros ou sem time para operar',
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
                'Próxima aula: **Gateway, contêineres e resiliência**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
