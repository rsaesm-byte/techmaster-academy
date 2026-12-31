import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m02.a03',
  resumo:
    'Arquitetura de software: camadas, MVC, cliente-servidor, monolito x microsserviços, APIs REST, filas e eventos, escalabilidade, atributos de qualidade, ADRs e como decidir entre alternativas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'As decisões difíceis de mudar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Arquitetura de software** é o conjunto das decisões de **estrutura** do sistema: quais as grandes peças, como elas se comunicam, onde ficam os dados e quais tecnologias sustentam tudo. São as decisões **mais caras de mudar depois**, e por isso valem atenção no início. Uma boa arquitetura não é a mais sofisticada, e sim a que **atende aos requisitos de qualidade** (desempenho, segurança, manutenção) com a **menor complexidade necessária**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em uma casa, a arquitetura é a **estrutura e a planta**: onde ficam as paredes de carga, a rede elétrica e hidráulica. Trocar a cor da parede é fácil; mudar a posição do pilar exige obra. Em software, escolher o banco de dados ou dividir o sistema em serviços é de mesma natureza.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Atributo de qualidade', 'Pergunta', 'Táticas comuns'],
              linhas: [
                ['Desempenho', 'é rápido o bastante?', 'cache, índices, processamento assíncrono'],
                [
                  'Escalabilidade',
                  'aguenta crescer?',
                  'balanceamento, particionamento, serviços sem estado',
                ],
                [
                  'Disponibilidade',
                  'quanto tempo fica no ar?',
                  'redundância, failover, monitoramento',
                ],
                [
                  'Segurança',
                  'protege dados e acessos?',
                  'autenticação, mínimo privilégio, criptografia',
                ],
                [
                  'Manutenibilidade',
                  'dá para mudar com facilidade?',
                  'módulos coesos, testes, baixo acoplamento',
                ],
                [
                  'Observabilidade',
                  'dá para saber o que acontece?',
                  'logs, métricas, rastreamento',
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
          titulo: 'Arquitetura em camadas e MVC',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Apresentação (telas, API)      ← recebe requisições, mostra resultados\n       ↓\nAplicação / Serviços          ← regras de negócio, casos de uso\n       ↓\nDados (repositórios)          ← acesso ao banco, a outras APIs\n       ↓\nBanco de dados',
              legenda:
                'Cada camada só conversa com a de baixo: mudar o banco não deve exigir reescrever as telas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['MVC', 'Papel', 'Exemplo'],
              linhas: [
                ['Model', 'dados e regras', 'classe `Chamado`, validações'],
                ['View', 'apresentação', 'página HTML, tela'],
                ['Controller', 'recebe a ação e coordena', 'rota `/chamados/novo`'],
              ],
              legenda:
                'MVC e suas variações (MVVM, MVP) separam **o que** é mostrado de **como** o sistema decide.',
            },
          ],
        },
        {
          titulo: 'Monolito x microsserviços',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Monolito', 'Microsserviços'],
              linhas: [
                ['estrutura', 'uma aplicação única', 'vários serviços pequenos e independentes'],
                ['implantação', 'tudo junto', 'cada serviço separado'],
                [
                  'complexidade',
                  'menor (um processo, um banco)',
                  '**alta** (rede, versões, dados distribuídos)',
                ],
                ['escala', 'toda a aplicação junta', 'cada serviço conforme a demanda'],
                [
                  'times',
                  'funciona bem com equipes pequenas',
                  'indicado quando há muitas equipes autônomas',
                ],
                [
                  'quando escolher',
                  '**quase sempre, no início**',
                  'quando a escala e a organização exigem',
                ],
              ],
              legenda:
                'Um **monolito modular** (bem organizado em módulos) é um excelente ponto de partida.',
            },
          ],
        },
        {
          titulo: 'Estilos de comunicação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estilo', 'Ideia', 'Quando'],
              linhas: [
                ['REST/HTTP síncrono', 'pede e espera a resposta', 'consultas e ações imediatas'],
                [
                  'Mensageria / filas',
                  'envia a mensagem e segue; alguém processa depois',
                  'tarefas longas, picos de carga, desacoplamento',
                ],
                [
                  'Eventos',
                  'publica "aconteceu X" e quem interessa reage',
                  'integração entre áreas',
                ],
                [
                  'GraphQL / gRPC',
                  'alternativas para APIs flexíveis ou de alto desempenho',
                  'casos específicos',
                ],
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
          titulo: 'Uma API REST simples (FastAPI)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI()\nchamados = {}\n\nclass NovoChamado(BaseModel):\n    titulo: str\n    solicitante: str\n\n@app.post("/chamados", status_code=201)\ndef abrir(c: NovoChamado):\n    id_ = len(chamados) + 1\n    chamados[id_] = {"id": id_, **c.model_dump(), "aberto": True}\n    return chamados[id_]\n\n@app.get("/chamados/{id_}")\ndef consultar(id_: int):\n    if id_ not in chamados:\n        raise HTTPException(status_code=404, detail="Chamado não encontrado")\n    return chamados[id_]',
              legenda:
                'Verbos HTTP (GET, POST, PUT, DELETE) e códigos de status (200, 201, 404...) compõem o vocabulário de uma API REST.',
            },
          ],
        },
        {
          titulo: 'Como decidir: registro de decisão de arquitetura (ADR)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Seção', 'Conteúdo'],
              linhas: [
                ['Contexto', 'o problema e as restrições'],
                ['Alternativas', 'o que foi considerado, com prós e contras'],
                ['Decisão', 'o que foi escolhido e por quê'],
                ['Consequências', 'o que ganhamos e o que passamos a aceitar'],
                ['Status e data', 'proposta, aceita ou substituída'],
              ],
              legenda:
                'Um ADR curto no repositório evita a pergunta "por que fizeram assim?" meses depois.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os requisitos de qualidade que importam',
                  texto: 'Priorize: tudo não cabe em tudo.',
                },
                {
                  titulo: 'Considere 2 a 3 alternativas reais',
                  texto: 'Incluindo a mais simples.',
                },
                {
                  titulo: 'Avalie por critérios',
                  texto: 'Custo, risco, tempo, experiência da equipe.',
                },
                { titulo: 'Decida e registre', texto: 'Um ADR curto.' },
                { titulo: 'Reveja quando o contexto mudar', texto: 'Decisões não são eternas.' },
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
                'Mesmo sem ser arquiteto, você precisa entender a arquitetura dos sistemas que suporta: onde ficam o banco, o servidor de aplicação e as integrações; o que acontece quando um componente cai; por onde passa o tráfego. Um diagrama simples de "caixas e setas" dos sistemas críticos da empresa, mantido pela equipe, reduz muito o tempo de diagnóstico de incidentes: em vez de adivinhar, você sabe quais dependências verificar.',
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
                '**Microsserviços "porque a moda manda":** trazem problemas de rede, consistência e operação que um monolito não tem. Adote com motivo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Superengenharia:** camadas, filas e cache para um sistema com 20 usuários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acoplamento escondido:** vários serviços lendo diretamente o mesmo banco.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Decisão sem registro:** ninguém lembra o porquê e todos têm medo de mudar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ponto único de falha** ignorado (um banco, um servidor, uma pessoa que conhece o sistema).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança desde o projeto:** autenticação, autorização, validação de entradas e criptografia são decisões de arquitetura, não detalhes para "depois".',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema de chamados enviava e-mails dentro da própria requisição: se o servidor de e-mail estivesse lento, o usuário esperava e, às vezes, a abertura do chamado falhava. A mudança arquitetural foi simples: gravar o chamado, colocar o aviso em uma **fila** e deixar um processo em segundo plano enviar os e-mails. A abertura passou a levar milissegundos, e uma queda do servidor de e-mail deixou de afetar os usuários, apenas atrasando os avisos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o teorema CAP e a consistência em sistemas distribuídos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando os dados ficam espalhados em vários servidores, uma falha de rede obriga a escolher entre **consistência** (todos veem sempre o mesmo valor, pagando com indisponibilidade em caso de partição) e **disponibilidade** (todos continuam sendo atendidos, aceitando que alguns vejam dados momentaneamente diferentes). Um saldo bancário pede consistência; o contador de curtidas tolera consistência eventual. Entender essa tensão ajuda a ler diagramas de arquitetura distribuída e a perguntar a coisa certa: "o que acontece com os dados se a rede entre as partes falhar?".',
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
                ['Arquitetura', 'decisões estruturais difíceis de mudar'],
                ['Camadas / MVC', 'separação de responsabilidades'],
                ['Monolito x micro', 'comece simples'],
                ['Comunicação', 'síncrona (REST) ou por filas e eventos'],
                ['ADR', 'registre a decisão e o porquê'],
                ['Qualidade', 'requisitos não funcionais guiam a escolha'],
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
                  'O que é arquitetura de software?',
                  'as decisões estruturais de maior custo de mudança',
                ],
                [
                  'Quando adotar microsserviços?',
                  'quando a escala e as equipes autônomas justificam a complexidade',
                ],
                [
                  'Para que serve uma fila?',
                  'desacoplar e processar tarefas depois, absorvendo picos',
                ],
                [
                  'O que é um ADR?',
                  'registro de uma decisão de arquitetura, com contexto e consequências',
                ],
                [
                  'Por que começar com um monolito modular?',
                  'é mais simples e permite dividir depois, se preciso',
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
                'Próxima aula: **Scrum a fundo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
