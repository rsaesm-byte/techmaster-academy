import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'requisitos.m01.a05',
  resumo:
    'Priorização, rastreabilidade e mudanças: MoSCoW, valor e esforço, risco, dependências, matriz de rastreabilidade, baseline, gestão de mudanças, impacto, scope creep, comitê de mudanças, refinamento de backlog',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Escolher o que fazer primeiro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quase sempre existem **mais pedidos do que tempo e orçamento**. **Priorizar** é escolher, com critério, o que entra primeiro e o que fica para depois. Sem isso, a equipe atende quem pede mais alto, e não o que traz mais valor.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **mala de viagem**: documentos entram sempre; roupa, quase sempre; o livro, se sobrar espaço; a bicicleta, não desta vez. Cada item novo exige **tirar outro** ou trocar de mala.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Como funciona', 'Bom para'],
              linhas: [
                ['MoSCoW', "Must, Should, Could, Won't", 'negociar escopo de uma entrega'],
                [
                  'Valor x esforço',
                  'alto valor e baixo esforço primeiro',
                  'escolher entre muitas ideias',
                ],
                [
                  'Matriz de risco',
                  'o que mais ameaça o projeto vem antes',
                  'projetos com incerteza',
                ],
                ['Votação ponderada', 'as partes distribuem pontos', 'decisões de grupo'],
              ],
              legenda: 'Use **um método** de forma consistente e registre os critérios.',
            },
          ],
        },
        {
          titulo: 'Rastreabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Rastrear** é poder seguir um requisito **para trás** (quem pediu, por quê) e **para frente** (projeto, código, testes). Com isso, responde-se rápido: "se esta regra mudar, o que será afetado?"',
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
          titulo: 'MoSCoW',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Significa', 'Regra prática'],
              linhas: [
                ['Must have', 'obrigatório', 'sem ele, a entrega não faz sentido'],
                ['Should have', 'importante', 'dói se faltar, mas há solução temporária'],
                ['Could have', 'desejável', 'só entra se sobrar tempo'],
                ["Won't have", 'não nesta entrega', 'registrado para o futuro'],
              ],
              legenda: 'Limite os **Must** (muitos Must = nenhuma prioridade).',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const itens = [["Relatorio", 8, 2], ["Exportar PDF", 4, 4], ["Tema escuro", 2, 3]];\nitens.sort((a, b) => b[1] / b[2] - a[1] / a[2]);\nfor (const i of itens) console.log(i[0] + ": " + (i[1] / i[2]).toFixed(2));',
              legenda:
                'A razão **valor ÷ esforço** ordena candidatos. Os números são estimativas fictícias, discutidas em grupo.',
            },
          ],
        },
        {
          titulo: 'Matriz de rastreabilidade e baseline',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Requisito', 'Origem', 'Componente', 'Caso de teste'],
              linhas: [
                ['RF01', 'Atendimento', 'tela_abertura', 'CT-001, CT-002'],
                ['RF02', 'Atendimento', 'tela_encerrar', 'CT-003'],
                ['RNF01', 'TI', 'carga_tela', 'CT-010'],
              ],
              legenda:
                'A matriz mostra **cobertura** (algum requisito sem teste?) e **impacto** de mudanças.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Baseline** é a versão **aprovada** dos requisitos. Mudanças partem dela e criam uma nova baseline.',
            },
          ],
        },
        {
          titulo: 'Gestão de mudanças',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Registrar** o pedido com motivo e quem pediu.',
                '**Analisar o impacto** em prazo, custo, risco, testes e documentação.',
                '**Decidir** com quem tem autoridade (comitê ou dono do produto).',
                '**Atualizar** requisitos, rastreabilidade e planos.',
                '**Comunicar** aos envolvidos.',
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
          titulo: 'Negociando um escopo apertado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste tudo o que foi pedido', texto: 'Sem julgar, em uma só lista.' },
                {
                  titulo: 'Classifique por MoSCoW',
                  texto: 'Com as partes interessadas na mesma sala.',
                },
                { titulo: 'Estime o esforço', texto: 'Com o time técnico.' },
                { titulo: 'Corte com critério', texto: "Comece pelos Could e Won't." },
                { titulo: 'Registre e comunique', texto: 'Escopo, exclusões e motivos.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Pedido de mudança PM-07 (FICTÍCIO)\nQuem pediu: Financeiro   Motivo: nova regra de imposto\nImpacto: RF14 e RF15 alteram; 6 casos de teste; +3 dias\nDecisão: aprovado pelo dono do produto, entra na versão 1.2',
              legenda: 'Um registro simples **evita disputas** depois.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Classifique em **MoSCoW** os pedidos de um site de uma loja: carrinho, cupom, avaliação, tema escuro, frete.',
                'Monte uma **matriz de rastreabilidade** com cinco requisitos e seus testes.',
                'Analise o impacto de trocar o **formato da nota fiscal** em um sistema de vendas.',
                'Escreva um **pedido de mudança** completo com motivo, impacto e decisão.',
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
              texto: '**Tudo é prioridade máxima**: sem hierarquia, nada é priorizado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Aceitar mudança "só uma pequena"** sem analisar o impacto, repetidas vezes (scope creep).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Priorizar por quem pede mais alto** ou pelo cargo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Matriz de rastreabilidade desatualizada**, pior que nenhuma.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Requisitos legais e de segurança** geralmente entram como Must, mesmo com esforço alto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: requisitos mudam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mudança é normal: o negócio evolui, o mercado muda e as pessoas aprendem ao usar o sistema. Em projetos **tradicionais**, mudanças passam por um **comitê** e por um processo formal; em projetos **ágeis**, o **backlog** é reordenado a cada ciclo. Nos dois casos, o essencial é **transparência**: todos sabem o que mudou, por quê e com que custo. O que não funciona é **fingir que não vai mudar** ou **aceitar tudo sem avaliar**.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é MoSCoW?** Método de priorização em quatro níveis.',
                '**O que é rastreabilidade?** Ligar requisitos à origem, ao código e aos testes.',
                '**Como lida com um pedido de mudança?** Registra, avalia o impacto, decide com a autoridade e comunica.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a pressão por prazo aumenta, a tentação é **cortar a análise**. Resista: as decisões de escopo tomadas com clareza custam minutos; as tomadas às pressas custam semanas. Mantenha sempre visível uma lista curta do que está **dentro** e do que está **fora** da entrega atual, com os motivos. Assim, quando alguém pedir "só mais uma coisa", a conversa parte de fatos e não de impressões, e a negociação de prioridades fica muito mais tranquila.',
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
                ['Priorização', 'valor, esforço, risco e dependências'],
                ['MoSCoW', "Must, Should, Could, Won't"],
                ['Rastreabilidade', 'origem, requisito, código e teste'],
                ['Baseline', 'versão aprovada'],
                ['Mudança', 'registrar, avaliar impacto, decidir, comunicar'],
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
                ['O que é scope creep?', 'escopo crescendo sem controle'],
                ['Para que serve a matriz?', 'ver cobertura e impacto'],
                ['Quantos Must são ideais?', 'poucos'],
                ['Quem decide a mudança?', 'quem tem autoridade, após a análise de impacto'],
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
                'Você concluiu **Engenharia de Requisitos**: tipos de requisito, elicitação, escrita, histórias e gestão de mudanças.',
                'Treine reescrevendo requisitos vagos de sistemas que você conhece.',
                'Próxima disciplina do 3º semestre: **Práticas em Desenvolvimento e Operação (DevOps)**. Diga **Continue**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
