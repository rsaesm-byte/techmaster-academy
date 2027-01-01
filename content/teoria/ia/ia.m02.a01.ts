import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m02.a01',
  resumo:
    'Assistentes de IA: Claude e ChatGPT, modelos de linguagem, interface, ferramentas, busca, arquivos, código, voz, planos gratuito e pago, limites de uso, política de dados, retenção, controles administrativos, integrações, como comparar sem depender de marca, teste comparativo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Assistentes: modelo + interface + ferramentas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Claude** e **ChatGPT** são **assistentes de conversa** construídos sobre **modelos de linguagem (LLMs)**. Por baixo, cada um combina três camadas: um **modelo** (ou uma família de modelos), uma **interface** (site, aplicativo, extensão) e **ferramentas** (busca na web, leitura de arquivos, execução de código, geração de imagens, integrações). A qualidade percebida depende **do modelo, do seu prompt e das ferramentas ativas**. Como produtos e planos **mudam com frequência**, vale aprender a **comparar por critérios**, e não decorar nomes de recursos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **carros**: o **motor** é o modelo, o **painel e os bancos** são a interface, e os **acessórios** (som, câmera de ré, piloto automático) são as ferramentas. Dois carros podem ter motores parecidos e experiências bem diferentes, e o que importa é **o que você precisa fazer com o carro**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'O que é', 'Exemplos'],
              linhas: [
                [
                  'Modelo',
                  'o "cérebro" que gera o texto',
                  'família de LLMs em versões rápida, equilibrada, avançada',
                ],
                ['Interface', 'onde você conversa', 'site, app no celular, extensão, API'],
                [
                  'Ferramentas',
                  'o que o assistente pode fazer além de conversar',
                  'buscar na web, ler arquivos, rodar código, gerar imagens',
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
          titulo: 'Critérios para comparar assistentes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Pergunta para fazer'],
              linhas: [
                ['Tarefas', 'vai bem em escrita, código, análise, pesquisa, idiomas?'],
                ['Recursos', 'lê arquivos? busca na web? tem modo de raciocínio? voz? projetos?'],
                ['Limites e custo', 'quantas mensagens por período? qual o preço por usuário?'],
                ['Privacidade', 'as conversas treinam modelos? por quanto tempo são guardadas?'],
                ['Integrações', 'conecta a e-mail, agenda, drive, repositórios?'],
                [
                  'Controles da empresa',
                  'administração, SSO, logs, retenção, bloqueio de recursos?',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nomes e limites mudam** com frequência. Consulte **a página oficial atual** do serviço antes de decidir, e **anote a data** da consulta.',
            },
          ],
        },
        {
          titulo: 'O que têm em comum',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para que serve'],
              linhas: [
                ['Conversa com contexto', 'pedidos encadeados e ajustes'],
                ['Anexar arquivos e imagens', 'analisar documentos e fotos'],
                ['Busca na web', 'fatos recentes, com links'],
                ['Modo de raciocínio', 'problemas de várias etapas'],
                ['Instruções e memória', 'preferências persistentes'],
                ['Projetos / espaços de trabalho', 'agrupar contexto por assunto'],
                ['Execução de código e análise de dados', 'contas e gráficos confiáveis'],
                ['Integrações e agentes', 'agir em outros aplicativos, com permissões'],
              ],
              legenda:
                'Esses recursos existem de formas **parecidas**, mas com **nomes e limites diferentes** entre serviços e planos.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Ficha de comparação (modelo; preencha com dados ATUAIS das páginas oficiais)\nTarefa-teste: "Resumir um relatório de 10 páginas em 5 tópicos, citando trechos."\n\n                     Assistente A     Assistente B\nQualidade do resumo  ____ /5          ____ /5\nFidelidade às fontes ____ /5          ____ /5\nTempo de resposta    ____ s           ____ s\nLimites do plano     ________         ________\nPolítica de dados    ________         ________\nCusto por usuário    ________         ________\nData da consulta:    __/__/____',
              legenda:
                'Compare com **a mesma tarefa real** e os **mesmos arquivos**. Uma impressão geral engana; uma **ficha** deixa o critério claro.',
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
          titulo: 'Roteiro: escolher e testar um assistente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as tarefas reais',
                  texto: 'Três tarefas do seu dia a dia, com exemplos.',
                },
                {
                  titulo: 'Defina critérios e pesos',
                  texto: 'Qualidade, privacidade, custo, integrações.',
                },
                {
                  titulo: 'Levante os dados oficiais',
                  texto: 'Planos, limites e políticas; anote a data.',
                },
                {
                  titulo: 'Teste com a mesma tarefa',
                  texto: 'Mesmo prompt e mesmos arquivos (sem dados sensíveis).',
                },
                { titulo: 'Avalie com a ficha', texto: 'Nota por critério e observações.' },
                {
                  titulo: 'Consulte a área de segurança e jurídico',
                  texto: 'Se for uso profissional.',
                },
                { titulo: 'Comece com um piloto', texto: 'Poucas pessoas, por tempo definido.' },
                { titulo: 'Reavalie a cada trimestre', texto: 'O mercado muda rápido.' },
              ],
            },
          ],
        },
        {
          titulo: 'Perguntas para fazer ao assistente sobre ele mesmo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Cuidado'],
              linhas: [
                [
                  '"Que recursos você tem nesta conta?"',
                  'confirme na página oficial: o assistente pode errar',
                ],
                [
                  '"Você guarda esta conversa?"',
                  'a resposta correta está na política de privacidade',
                ],
                ['"Qual a sua data de corte?"', 'ajuda a saber o que ele pode desconhecer'],
                ['"Você consegue acessar a internet?"', 'depende de a busca estar ativa'],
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
                'Em empresas, a escolha do assistente é uma **decisão de TI, segurança e negócio**: envolve **contratos**, **proteção de dados**, **controle de acesso** e **treinamento**. Quem sabe **comparar com critérios** ajuda a empresa a **não se prender à moda do momento**.',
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
              texto: '**Escolher pela propaganda** ou pela "fama".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar conta pessoal para dados da empresa.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Decorar recursos** que mudam em meses.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar na descrição que o próprio assistente faz de si.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Testar com tarefas fáceis demais.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar limites de uso** até ser bloqueado no meio do trabalho.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Conta gratuita ≠ conta corporativa.** Regras de **retenção, treinamento e privacidade** costumam variar entre planos. Confirme **antes** de inserir qualquer dado de trabalho.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de suporte testou dois assistentes com **a mesma tarefa**: transformar **10 chamados fictícios** em **artigos de base de conhecimento**. Um escrevia melhor; o outro **citava os trechos** do chamado. Escolheram pelo **critério "fidelidade às fontes"**, que era o **mais importante** para eles, e **documentaram** a decisão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: modelos, APIs e arquitetura de um assistente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um assistente é uma **aplicação** que chama um **modelo via API**. A aplicação monta o **prompt final**: **instruções do sistema** (regras do produto), **instruções do usuário**, **memória**, **arquivos anexados**, **resultados de ferramentas** e **histórico** da conversa, tudo dentro da **janela de contexto**. As **ferramentas** funcionam como **funções** que o modelo pede para executar (buscar, calcular, ler arquivos); a aplicação as executa e devolve o resultado. Famílias de modelos costumam ter versões **menores e rápidas** (baratas) e **maiores e mais capazes** (caras). **Planos** definem **quais modelos** e **quantas mensagens**. Para empresas, existem **SSO**, **auditoria**, **retenção configurável**, **regiões de dados** e **contratos de proteção de dados**. Há ainda **padrões abertos** para conectar ferramentas e dados (por exemplo, o protocolo **MCP**), que permitem **integrações entre assistentes e sistemas**. A avaliação profissional combina **testes com tarefas reais**, **revisão de segurança** e **custo total**. Lembre que **modelos são atualizados**: reteste quando houver mudanças importantes.',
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
                ['O que é um assistente', 'modelo + interface + ferramentas'],
                ['Comparar por', 'tarefas, recursos, limites/custo, privacidade, integrações'],
                ['Em comum', 'conversa, arquivos, busca, raciocínio, memória, projetos'],
                ['Cuidado', 'nomes e limites mudam: veja a fonte oficial atual'],
                ['Teste justo', 'mesma tarefa, mesmos arquivos, ficha de notas'],
                ['Empresa', 'conta corporativa, política de dados, controles'],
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
                ['De que camadas é feito um assistente?', 'de modelo, interface e ferramentas'],
                [
                  'Por que comparar por critérios e não por nomes de recursos?',
                  'porque nomes e limites mudam com frequência',
                ],
                [
                  'Como fazer um teste comparativo justo?',
                  'usando a mesma tarefa e os mesmos arquivos, com uma ficha de notas',
                ],
                [
                  'Por que evitar contas pessoais para dados da empresa?',
                  'porque as regras de retenção e privacidade podem não atender à política corporativa',
                ],
                ['Onde confirmar os limites de um plano?', 'na página oficial atual do serviço'],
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
                'Próxima aula: **Escolhendo o modelo e o modo certos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
