import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'apis-micro.m01.a05',
  resumo:
    'Gateway, contêineres e resiliência: API Gateway, roteamento, Docker, contêineres, Kubernetes, health check, liveness, readiness, logs, id de correlação, métricas, rastreamento, circuit breaker, plano B, observabilidade',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Operar vários serviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um sistema vira muitos serviços, surgem perguntas novas: **por onde os clientes entram?**, **como empacotar e publicar cada serviço?**, **como saber se está saudável?** e **como evitar que uma falha derrube tudo?** As respostas são **gateway**, **contêineres**, **observabilidade** e **padrões de resiliência**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **hospital**: a recepção (gateway) direciona cada pessoa; os monitores (observabilidade) mostram o estado de cada leito; e os **disjuntores** de energia evitam que um curto apague o prédio todo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função', 'Exemplo'],
              linhas: [
                [
                  'API Gateway',
                  'porta de entrada: roteia, autentica, limita',
                  'Kong, Azure API Management, NGINX',
                ],
                ['Contêiner', 'empacota o serviço e suas dependências', 'Docker'],
                ['Orquestrador', 'cuida de muitos contêineres', 'Kubernetes'],
                ['Health check', 'informa se o serviço está saudável', '/saude'],
                ['Circuit breaker', 'para de chamar quem falha', 'bibliotecas de resiliência'],
              ],
              legenda: 'Cada peça resolve um problema específico do mundo distribuído.',
            },
          ],
        },
        {
          titulo: 'O que um gateway faz',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Roteia** /pedidos para o serviço de pedidos e /clientes para o de clientes.',
                '**Autentica** e valida tokens em um só lugar.',
                'Aplica **limites** e cotas de uso.',
                'Pode **agregar** respostas e **traduzir** protocolos.',
                'Centraliza **logs** e métricas de entrada.',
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
          titulo: 'Contêineres',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **contêiner** empacota o programa com **tudo de que ele precisa** (bibliotecas, configurações) e roda de forma **isolada** e **igual** em qualquer máquina. Isso acaba com o "na minha máquina funciona". Um **orquestrador** como o **Kubernetes** inicia, reinicia e escala contêineres conforme a demanda.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Contêineres são **efêmeros**: podem ser apagados a qualquer momento. Dados importantes ficam em **bancos** ou **volumes**, nunca só dentro do contêiner.',
            },
          ],
        },
        {
          titulo: 'Observabilidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sinal', 'Responde', 'Exemplo'],
              linhas: [
                ['Logs', 'o que aconteceu?', 'pedido 42 criado às 10h00'],
                ['Métricas', 'quanto e quão rápido?', 'erros por minuto, tempo de resposta'],
                ['Rastreamento', 'por onde a requisição passou?', 'gateway, pedidos, pagamentos'],
                ['Health check', 'o serviço está de pé?', '/saude devolve 200'],
              ],
              legenda:
                'Um **id de correlação** em todos os logs liga as pistas de uma mesma requisição.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'GET /saude -> 200 { "status": "ok", "banco": "ok" }   (FICTÍCIO)\n\nLog: 2027-01-01T10:00:00 id=ab12 servico=pedidos msg="chamando pagamentos" tempo=230ms',
              legenda:
                'Logs **estruturados** e com id de correlação permitem buscar o caminho completo.',
            },
          ],
        },
        {
          titulo: 'Circuit breaker',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O circuit breaker tem três estados: **fechado** (chamadas normais), **aberto** (depois de várias falhas seguidas, falha rápido sem chamar o serviço) e **meio aberto** (após um tempo, deixa passar poucas chamadas para testar se a recuperação aconteceu).',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function circuitoAberto(resultados, limite) {\n  if (resultados.length < limite) return false;\n  const ultimos = resultados.slice(resultados.length - limite);\n  return ultimos.every((r) => r === false);\n}\nconsole.log(circuitoAberto([true, false, false, false], 3));\nconsole.log(circuitoAberto([false, false, true, false], 3));',
              legenda: 'Aqui o circuito abre quando as **últimas** chamadas falham todas.',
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
          titulo: 'Checklist de um serviço pronto para produção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Endpoint de saúde', texto: 'Liveness e readiness, com dependências.' },
                {
                  titulo: 'Logs estruturados',
                  texto: 'Com id de correlação, sem dados sensíveis.',
                },
                { titulo: 'Métricas e alertas', texto: 'Erros, latência e uso de recursos.' },
                {
                  titulo: 'Timeouts e circuit breaker',
                  texto: 'Em todas as chamadas a outros serviços.',
                },
                {
                  titulo: 'Publicação repetível',
                  texto: 'Imagem de contêiner versionada e pipeline automatizada.',
                },
              ],
            },
            {
              tipo: 'lista',
              itens: [
                'Defina **limites de memória e CPU** para cada contêiner.',
                'Planeje **reinícios** sem perder dados.',
                'Tenha um **painel** com o estado dos serviços.',
                'Ensaie **falhas** (desligar um serviço de propósito) em ambiente de teste.',
              ],
            },
          ],
        },
        {
          titulo: 'Quando algo dá errado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Comece pelo **painel**: qual serviço aumentou erros ou latência? Siga o **id de correlação** nos logs para achar onde a requisição travou. Verifique se o **circuit breaker** abriu e se os **health checks** falham. Corrija, **publique** e acompanhe as métricas até normalizar; depois registre a lição aprendida.',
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
                '**Gateway com regra de negócio demais**: ele vira um novo monólito e ponto único de falha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Health check que sempre responde ok**, mesmo com o banco fora do ar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Logs sem id de correlação**: impossível seguir uma requisição entre serviços.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar dados só no contêiner**: tudo some ao reiniciar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Circuit breaker mal calibrado**, que abre à toa ou nunca abre.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segredos** (senhas e chaves) ficam em um cofre ou nas variáveis de ambiente do orquestrador, **nunca** dentro da imagem do contêiner.',
            },
          ],
        },
        {
          titulo: 'Por dentro: liveness e readiness',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Liveness** pergunta "o processo travou e precisa ser reiniciado?". **Readiness** pergunta "já posso receber tráfego?". Um serviço recém-iniciado pode estar vivo, mas ainda **não pronto** (carregando dados, conectando ao banco). Separar as duas perguntas evita reinícios desnecessários e evita enviar clientes a instâncias ainda inicializando.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Qual a diferença entre **contêiner** e **máquina virtual**? O contêiner compartilha o kernel do host e é mais leve.',
                'Para que serve um **gateway**? Centralizar entrada, autenticação e limites.',
                'Como evitar **falha em cadeia**? Timeouts, circuit breaker e plano B.',
              ],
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
                ['Gateway', 'porta de entrada dos serviços'],
                ['Contêiner', 'empacota serviço e dependências'],
                ['Observabilidade', 'logs, métricas e rastreamento'],
                ['Circuit breaker', 'fechado, aberto e meio aberto'],
                ['Health check', 'liveness e readiness'],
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
                ['Onde guardar dados importantes?', 'em bancos ou volumes, fora do contêiner'],
                ['O que liga logs entre serviços?', 'o id de correlação'],
                ['Quando o circuito abre?', 'após várias falhas seguidas'],
                ['Segredos na imagem do contêiner?', 'nunca'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu **Desenvolvimento de APIs e Microsserviços**: REST, projeto de API, segurança, microsserviços e resiliência.',
                'Revise os desafios de código e leia a documentação de uma API real para treinar.',
                'Próxima disciplina do 3º semestre: **Engenharia de Requisitos**. Diga **Continue**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
