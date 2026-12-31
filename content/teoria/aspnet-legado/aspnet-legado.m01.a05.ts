import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'aspnet-legado.m01.a05',
  resumo:
    'Migração de sistemas ASP.NET legados: avaliação, testes de caracterização, padrão Strangler Fig, extração de camadas, .NET Upgrade Assistant, YARP, migração de dados, riscos, ordem de migração e plano gradual rumo ao .NET moderno.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que e como migrar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas em **.NET Framework** funcionam, mas têm limites: só rodam no Windows, recebem apenas correções, não aproveitam a plataforma moderna (contêineres, desempenho, ferramentas) e tornam difícil contratar e manter pessoas. A migração para o **.NET moderno** (8 ou superior) traz ganhos, mas **reescrever tudo de uma vez costuma falhar**: o sistema antigo continua mudando enquanto o novo é construído. A abordagem profissional é **incremental**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É **reformar uma casa morando nela**: você troca um cômodo de cada vez, mantém a casa habitável e nunca fica sem cozinha. Demolir e reconstruir deixaria todo mundo na rua por meses.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Descrição', 'Risco'],
              linhas: [
                [
                  'Reescrever do zero ("big bang")',
                  'novo sistema substitui o antigo de uma vez',
                  '**alto**: longo, caro, funcionalidades esquecidas',
                ],
                [
                  'Portar no lugar',
                  'atualizar projeto a projeto para o .NET moderno',
                  'médio: depende do uso de APIs só do Framework',
                ],
                [
                  '**Strangler Fig** (estrangulamento)',
                  'novo sistema assume rotas/funções aos poucos',
                  '**baixo**: entregas pequenas e reversíveis',
                ],
                [
                  'Manter e isolar',
                  'não migrar; encapsular e reduzir mudanças',
                  'baixo, mas adia o problema',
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
          titulo: 'O padrão Strangler Fig',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '                 +--> [Sistema NOVO (.NET 8)]   <- rotas já migradas (ex.: /chamados)\nUsuário --> [Proxy / roteador]\n                 +--> [Sistema LEGADO (Framework)] <- todo o resto\n\nA cada etapa, mais rotas passam para o novo; no fim, o legado é desligado.',
              legenda:
                'Um **proxy reverso** (como o YARP, no .NET, ou IIS/NGINX) decide para onde cada URL vai.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '// appsettings.json do proxy YARP (conceito)\n"ReverseProxy": {\n  "Routes": {\n    "novo":    { "ClusterId": "novo",    "Match": { "Path": "/chamados/{**resto}" } },\n    "legado":  { "ClusterId": "legado",  "Match": { "Path": "/{**resto}" }, "Order": 100 }\n  },\n  "Clusters": {\n    "novo":   { "Destinations": { "d1": { "Address": "https://novo.interno/" } } },\n    "legado": { "Destinations": { "d1": { "Address": "https://legado.interno/" } } }\n  }\n}',
              legenda: 'As rotas específicas têm prioridade; o restante continua no legado.',
            },
          ],
        },
        {
          titulo: 'Camadas e testes de caracterização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de migrar, é preciso **entender e proteger** o comportamento atual. Os **testes de caracterização** registram o que o sistema faz hoje (mesmo que "errado") para que a migração não mude nada sem querer. Em paralelo, extraia a lógica de negócio das páginas e controllers para **bibliotecas de classes** (camada de domínio e de serviços) que possam ser reaproveitadas pelo sistema novo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// teste de caracterização: documenta o comportamento ATUAL da regra\n[Theory]\n[InlineData(100, 0, 100)]       // sem desconto\n[InlineData(1000, 10, 900)]     // 10% de desconto\n[InlineData(1000, 100, 0)]      // limite\npublic void Preco_ComDesconto(decimal valor, int percentual, decimal esperado)\n    => Assert.Equal(esperado, CalculadoraLegada.Aplicar(valor, percentual));',
              legenda:
                'Se o teste passar antes e depois da migração, o comportamento foi preservado.',
            },
          ],
        },
        {
          titulo: 'Caminhos técnicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Parte do sistema', 'Caminho para o .NET moderno'],
              linhas: [
                [
                  'Bibliotecas de classes (regras)',
                  'multi-alvo `netstandard2.0` ou migração direta; **mais fácil**',
                ],
                ['MVC clássico', 'portar para ASP.NET Core MVC (conceitos parecidos)'],
                [
                  'Web Forms',
                  '**sem equivalente direto**: reescrever em MVC/Razor Pages/Blazor, tela a tela',
                ],
                ['WCF / ASMX', 'CoreWCF ou reescrever como APIs REST/gRPC'],
                [
                  'Entity Framework 6',
                  'EF6 funciona no .NET moderno; migrar para EF Core quando conveniente',
                ],
                [
                  '`System.Web`, `HttpContext.Current`',
                  '**remover o acoplamento** antes de migrar',
                ],
                ['Autenticação (Forms/Windows)', 'Identity, OIDC/OAuth2 e cookies do ASP.NET Core'],
              ],
              legenda:
                'Ferramentas como o **.NET Upgrade Assistant** e o **.NET Portability Analyzer** ajudam a mapear o que será difícil.',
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
          titulo: 'Plano de migração em fases',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Inventário e avaliação',
                  texto:
                    'Liste telas, bibliotecas, dependências e APIs só do Framework; classifique por risco e valor.',
                },
                {
                  titulo: 'Rede de segurança',
                  texto:
                    'Backups, ambiente de homologação, testes de caracterização e monitoramento.',
                },
                {
                  titulo: 'Extrair o núcleo',
                  texto: 'Mover a lógica para bibliotecas sem `System.Web`.',
                },
                {
                  titulo: 'Montar o proxy e a primeira fatia',
                  texto: 'Escolha uma funcionalidade pequena, valiosa e independente.',
                },
                {
                  titulo: 'Migrar fatia por fatia',
                  texto: 'Entregar, comparar com o legado, aposentar a parte antiga.',
                },
                {
                  titulo: 'Migrar dados e identidade',
                  texto: 'Compartilhar o banco primeiro; separar depois, se necessário.',
                },
                {
                  titulo: 'Desligar o legado',
                  texto: 'Só quando nenhuma rota ou integração depender dele.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Compartilhando sessão e autenticação durante a transição',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Durante a convivência, o usuário não deve perceber a troca. Uma opção é usar **cookies de autenticação compartilhados** entre as duas aplicações (com a mesma chave de proteção de dados) ou um **provedor de identidade** único. Estados de `Session` do legado não são compartilháveis diretamente com o novo: guarde o que for necessário em banco, cache distribuído (Redis) ou tokens.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// ASP.NET Core: compartilhar a proteção de dados com o legado (conceito)\nbuilder.Services.AddDataProtection()\n    .SetApplicationName("sistema-chamados")\n    .PersistKeysToFileSystem(new DirectoryInfo(@"\\\\servidor\\chaves"));',
              legenda:
                'O nome da aplicação e as chaves precisam ser **os mesmos** nas duas pontas.',
            },
          ],
        },
        {
          titulo: 'Escolhendo a primeira fatia',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Boa primeira fatia'],
              linhas: [
                ['Tamanho', 'pequena, entregável em semanas'],
                ['Valor', 'alguém sente a melhora (rapidez, usabilidade)'],
                ['Acoplamento', 'poucas dependências do restante'],
                ['Risco', 'erro tolerável; fácil de reverter'],
                ['Aprendizado', 'ensina o caminho que as próximas seguirão'],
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
                'Modernização de legado é um dos trabalhos mais comuns e mais bem valorizados em TI corporativa. A habilidade principal não é escrever código novo, e sim **entender o antigo, reduzir riscos, medir e entregar em pequenas etapas**. Quem consegue explicar o plano ("começamos pelo módulo X, com testes, atrás de um proxy, e desligamos o legado em seis marcos") demonstra maturidade de engenharia, além de conhecimento de C#.',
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
                '**Reescrita total:** meses sem entregar valor, o legado continua mudando e o novo nasce desatualizado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Migrar sem testes:** ninguém sabe se o comportamento foi preservado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar o design ruim para o código novo:** migrar não é só trocar o framework; extraia regras e camadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer integrações** (arquivos, jobs agendados, relatórios, e-mails, sistemas externos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dois sistemas gravando as mesmas tabelas sem regras:** conflitos e dados inconsistentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar o fator humano:** usuários, treinamento e suporte durante a transição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem plano de reversão:** toda fatia deve poder voltar ao legado rapidamente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Não prometa prazos de "migração completa" sem inventário:** estimativas vêm da avaliação, não de palpite.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa tentou reescrever seu sistema de pedidos em Web Forms e, depois de 14 meses, o novo sistema ainda não cobria 30% das regras que o antigo tinha acumulado em 12 anos. Foi retomado com outra abordagem: um proxy na frente, o módulo de **consulta de pedidos** migrado primeiro (somente leitura, baixo risco), depois a emissão de notas, cada etapa com testes de caracterização. Em 18 meses, 80% do tráfego já estava no sistema novo, com entregas a cada mês.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que atrapalha a portabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O maior obstáculo costuma ser o **acoplamento a `System.Web`**: `HttpContext.Current`, `Session`, `Request`/`Response` usados em qualquer classe, inclusive nas de negócio. Esses tipos não existem no ASP.NET Core (que usa `HttpContext` injetado e middlewares). A estratégia é **introduzir abstrações** (por exemplo, `IUsuarioAtual`, `IArmazenamentoSessao`) no código legado, tornando as classes independentes do ambiente web, para depois trocá-las por implementações do Core. Também é comum depender de bibliotecas antigas sem versão moderna, de componentes COM, do GAC ou do Windows (registro, caminhos); cada um precisa de decisão: substituir, encapsular ou manter isolado.',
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
                ['Strangler Fig', 'novo sistema assume o legado aos poucos'],
                ['Proxy', 'roteia por rota (YARP, IIS, NGINX)'],
                ['Caracterização', 'testes que registram o comportamento atual'],
                ['`System.Web`', 'principal acoplamento a remover'],
                ['Web Forms', 'sem caminho direto; reescrever tela a tela'],
                ['Reversão', 'sempre ter plano de volta'],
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
                  'Por que evitar a reescrita total?',
                  'é longa, arriscada e deixa de entregar valor enquanto o legado continua mudando',
                ],
                [
                  'Como funciona o Strangler Fig?',
                  'um proxy direciona rotas migradas ao sistema novo e o resto ao legado',
                ],
                [
                  'O que são testes de caracterização?',
                  'testes que registram o comportamento atual antes de mudar',
                ],
                ['Qual o principal obstáculo técnico?', 'o acoplamento ao `System.Web`'],
                ['Por onde começar a migração?', 'por uma fatia pequena, valiosa e pouco acoplada'],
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
                'Você concluiu a teoria de **ASP.NET legado**.',
                'Você consegue ler, manter e planejar a modernização de sistemas Web Forms e MVC clássicos.',
                'Próximo passo natural: **Node.js**, para ver outra forma de construir back-ends.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
