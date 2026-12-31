import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ux.m01.a01',
  resumo:
    'UX e UI, o processo de design centrado no usuário (duplo diamante), pesquisa com usuários (entrevistas, observação, questionários), personas, jornadas, problemas a resolver e vieses comuns.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Projetar para pessoas reais, não para si mesmo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**UX** (*User Experience*, experiência do usuário) é tudo o que a pessoa sente e vive ao usar um produto: se achou o que queria, se entendeu o que fazer, se foi tratada com respeito, se resolveu o problema sem frustração. **UI** (*User Interface*) é a parte visível e tocável dessa experiência: botões, textos, cores, ícones, layout. Uma interface linda pode ter uma experiência péssima, e uma interface simples pode ser excelente: o que decide é se o produto **resolve o problema certo, do jeito certo**, para **quem vai usá-lo**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Regra de ouro do UX: **você não é o usuário**. O que parece óbvio para quem construiu o produto raramente é óbvio para quem o vê pela primeira vez. Por isso se pesquisa **antes** de desenhar e se testa **antes** de construir.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Usuário',
                  texto: 'Pessoa que usa o produto, com contexto, objetivos e limites próprios.',
                },
                {
                  termo: 'Problema',
                  texto: 'O que a pessoa precisa resolver; vem antes da solução.',
                },
                { termo: 'Hipótese', texto: 'Suposição a ser testada com dados reais.' },
                { termo: 'Iteração', texto: 'Ciclo de aprender, ajustar e testar de novo.' },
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
          titulo: 'O processo: duplo diamante',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fase', 'Objetivo', 'Atividades típicas'],
              linhas: [
                [
                  'Descobrir (abrir)',
                  'entender o contexto e as pessoas',
                  'entrevistas, observação, análise de dados, benchmarking',
                ],
                [
                  'Definir (fechar)',
                  'escolher o problema certo',
                  'síntese, personas, jornadas, enunciado do problema',
                ],
                [
                  'Desenvolver (abrir)',
                  'gerar muitas ideias de solução',
                  'brainstorming, esboços, comparação de alternativas',
                ],
                [
                  'Entregar (fechar)',
                  'escolher, testar e construir',
                  'protótipo, teste de usabilidade, versão final',
                ],
              ],
              legenda:
                'O desenho é de dois "diamantes": em cada um se **expande** (muitas possibilidades) e depois se **converge** (uma decisão).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Não existe processo linear: você volta várias vezes. Um teste de usabilidade pode revelar que o problema estava mal definido, e tudo bem. Descobrir cedo é barato; descobrir depois de programar é caro.',
            },
          ],
        },
        {
          titulo: 'Métodos de pesquisa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Responde a', 'Quando usar'],
              linhas: [
                [
                  'Entrevista individual',
                  '**por que** as pessoas fazem o que fazem',
                  'início do projeto, para entender motivações',
                ],
                [
                  'Observação (contextual)',
                  'o que **realmente** fazem',
                  'quando o relato difere do comportamento',
                ],
                [
                  'Questionário (survey)',
                  '**quantas** pessoas pensam X',
                  'validar padrões com muitas respostas',
                ],
                [
                  'Análise de dados de uso',
                  '**onde** as pessoas travam',
                  'produto já em funcionamento',
                ],
                [
                  'Teste de usabilidade',
                  '**se** o desenho funciona',
                  'protótipos e versões finais',
                ],
                ['Card sorting', 'como as pessoas agrupam conteúdo', 'criar menus e categorias'],
              ],
              legenda:
                'Pesquisa **qualitativa** (poucas pessoas, em profundidade) explica o porquê; **quantitativa** (muitas, em números) mede o quanto. Elas se completam.',
            },
          ],
        },
        {
          titulo: 'Artefatos de síntese',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Artefato', 'O que é', 'Cuidado'],
              linhas: [
                [
                  'Persona',
                  'perfil fictício **baseado em dados reais**: objetivos, dores, contexto',
                  'não invente; evite estereótipos',
                ],
                [
                  'Jornada do usuário',
                  'etapas, ações, emoções e oportunidades ao longo do uso',
                  'mostre também os momentos ruins',
                ],
                [
                  'Mapa de empatia',
                  'o que a pessoa vê, ouve, pensa e sente',
                  'serve para alinhar o time',
                ],
                [
                  'Declaração do problema',
                  '"Como podemos ajudar [quem] a [fazer o quê], considerando [limite]?"',
                  'sem solução embutida',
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
          titulo: 'Conduzindo uma entrevista',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo',
                  texto: 'O que você quer aprender? Escreva 3 a 5 perguntas de pesquisa.',
                },
                {
                  titulo: 'Recrute 5 pessoas do público real',
                  texto: 'Cinco entrevistas já revelam os problemas mais comuns.',
                },
                {
                  titulo: 'Prepare um roteiro aberto',
                  texto: 'Perguntas sobre **comportamento passado**, não opiniões hipotéticas.',
                },
                {
                  titulo: 'Escute mais do que fala',
                  texto:
                    'Pergunte "por quê?" e "me conte a última vez que..."; deixe o silêncio trabalhar.',
                },
                {
                  titulo: 'Registre com permissão',
                  texto: 'Grave ou anote, informando o uso dos dados (LGPD).',
                },
                {
                  titulo: 'Sintetize',
                  texto: 'Agrupe as falas em temas (diagrama de afinidade) e priorize.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta ruim', 'Pergunta boa'],
              linhas: [
                [
                  '"Você gostaria de um app de controle de gastos?"',
                  '"Conte como você controlou seus gastos no último mês."',
                ],
                [
                  '"Você acha o site fácil de usar?" (induz)',
                  '"Mostre-me como você faria para pagar uma conta."',
                ],
                [
                  '"Você usaria essa função?"',
                  '"Quando foi a última vez que precisou disso? O que fez?"',
                ],
              ],
              legenda:
                'As pessoas são péssimas em prever o que farão, mas ótimas em contar o que já fizeram.',
            },
          ],
        },
        {
          titulo: 'Exemplo: um caso do dia a dia de TI',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em um serviço de suporte, os chamados mais frequentes eram "não consigo acessar o sistema". Em vez de supor que o problema era a senha, a equipe **observou** cinco pessoas tentando o acesso: três erravam o endereço do site (havia dois parecidos), uma usava um navegador sem o certificado necessário, e outra não sabia que o acesso exigia VPN. A solução foi uma **página única de acessos** com instruções por cenário. Os chamados desse tipo caíram. Ninguém tinha "esquecido a senha".',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas, UX raramente é um trabalho de uma pessoa só. Designers, desenvolvedores, analistas de dados e gestores de produto colaboram, e a pesquisa serve de **argumento**: em vez de "eu acho", a discussão vira "vimos que 4 de 5 pessoas não encontraram o botão". Mesmo quem trabalha com suporte ou desenvolvimento se beneficia: os chamados são uma **mina de pesquisa**, mostram onde o produto confunde as pessoas e o que precisa melhorar.',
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
                '**Pular a pesquisa** porque "já sabemos o que o usuário quer". É a origem de funcionalidades que ninguém usa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perguntas que induzem a resposta.** "Você não acha que o menu é confuso?" já entrega o que você quer ouvir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Entrevistar só amigos e colegas.** Eles são educados, parecidos com você e não representam o público real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Personas inventadas** com foto de banco de imagens e frases criadas no escritório. Persona sem dado é ficção.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Privacidade:** ao gravar ou registrar pessoas, peça **consentimento claro**, explique a finalidade, guarde o mínimo e anonimize. A LGPD vale também para pesquisa.',
            },
          ],
        },
        {
          titulo: 'Vieses que atrapalham',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Viés', 'O que é', 'Como reduzir'],
              linhas: [
                [
                  'Confirmação',
                  'buscar só o que apoia a sua ideia',
                  'procure evidências contrárias',
                ],
                [
                  'Falso consenso',
                  'achar que os outros pensam como você',
                  'pesquise com pessoas diferentes',
                ],
                [
                  'Desejabilidade social',
                  'a pessoa responde o que "fica bem"',
                  'pergunte sobre fatos, não opiniões',
                ],
                [
                  'Sobrevivência',
                  'analisar só quem ficou, ignorando quem desistiu',
                  'converse também com quem abandonou',
                ],
                [
                  'Amostra pequena demais para números',
                  'tirar porcentagens de 5 pessoas',
                  'use qualitativo para entender, quantitativo para medir',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Por dentro: por que cinco pessoas bastam (às vezes)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Estudos clássicos de usabilidade mostram que **cerca de cinco participantes** já revelam em torno de 80% dos problemas mais comuns de uma interface, porque os erros graves se repetem. Isso vale para **achar problemas**, não para **medir porcentagens**: dizer que "60% dos usuários preferem X" exige uma amostra bem maior e um sorteio adequado. Por isso se recomenda testar em **ciclos pequenos**, de 3 a 5 pessoas, corrigindo entre as rodadas, em vez de uma única pesquisa grande no final.',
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
                ['UX x UI', 'experiência completa x parte visível'],
                ['Duplo diamante', 'descobrir, definir, desenvolver, entregar'],
                ['Entrevista', 'perguntas sobre comportamento passado'],
                ['Persona', 'baseada em dados, não em suposição'],
                ['Vieses', 'confirmação, falso consenso, desejabilidade'],
                ['Ética', 'consentimento e LGPD'],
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
                  'Qual a diferença entre UX e UI?',
                  'UX é a experiência inteira; UI é a interface visível',
                ],
                [
                  'Por que "você não é o usuário"?',
                  'o que é óbvio para quem constrói não é para quem usa',
                ],
                [
                  'Que tipo de pergunta evitar em entrevistas?',
                  'as que induzem ou pedem previsões hipotéticas',
                ],
                ['Quantas pessoas revelam a maioria dos problemas?', 'cerca de cinco por rodada'],
                ['O que é uma persona boa?', 'um perfil resumido de dados reais de pesquisa'],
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
                'Próxima aula: **Usabilidade e arquitetura da informação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
