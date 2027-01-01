import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sociedade.m01.a02',
  resumo:
    'Desenvolvimento sustentável: tripé ambiental, social e econômico, Agenda 2030, 17 ODS, ESG, governança, greenwashing, indicadores, metas, relatório de sustentabilidade',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Atender o presente sem comprometer o futuro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **desenvolvimento sustentável** busca atender às necessidades das pessoas de hoje **sem comprometer** a capacidade das gerações futuras de atenderem às suas. A ideia reconhece que recursos naturais são limitados, que o bem-estar social importa e que a atividade econômica precisa continuar viável. Ela costuma ser descrita por um **tripé**: **ambiental**, **social** e **econômico**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **banquinho de três pés** só fica em pé se os três estiverem firmes. Sem o pé ambiental, os recursos se esgotam; sem o social, a confiança das pessoas se perde; sem o econômico, a iniciativa não se sustenta no tempo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Dimensão', 'Foco', 'Exemplos'],
              linhas: [
                [
                  'Ambiental',
                  'uso de recursos e impacto no planeta',
                  'economizar energia, reduzir resíduos',
                ],
                [
                  'Social',
                  'pessoas, direitos e oportunidades',
                  'inclusão, educação, condições de trabalho',
                ],
                [
                  'Econômica',
                  'viabilidade e geração de valor',
                  'custos sustentáveis, emprego e renda',
                ],
              ],
              legenda: 'Boas decisões buscam **equilíbrio** entre as três.',
            },
          ],
        },
        {
          titulo: 'A Agenda 2030 e os ODS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em 2015, os países-membros da ONU adotaram a **Agenda 2030**, com **17 Objetivos de Desenvolvimento Sustentável (ODS)**. Eles tratam de temas como erradicação da pobreza, saúde, educação de qualidade, igualdade de gênero, energia limpa, trabalho decente, indústria e inovação, redução das desigualdades, consumo responsável e ação contra a mudança do clima. Governos, empresas e pessoas podem relacionar suas iniciativas a esses objetivos.',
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
          titulo: 'ESG nas empresas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A sigla **ESG** vem de *Environmental, Social and Governance*: **ambiental**, **social** e **governança**. É uma forma de avaliar como uma empresa cuida do seu impacto no planeta, das pessoas e da **qualidade da sua gestão**. Investidores, clientes e parceiros cada vez mais observam esses critérios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Foco', 'Exemplos de prática'],
              linhas: [
                [
                  'E',
                  'ambiental',
                  'eficiência energética, gestão de resíduos, redução de emissões',
                ],
                ['S', 'social', 'diversidade, segurança no trabalho, relação com a comunidade'],
                ['G', 'governança', 'transparência, ética, combate à corrupção, gestão de riscos'],
              ],
              legenda:
                'Governança é o "G" que garante que as promessas sejam cumpridas e verificadas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Greenwashing** é divulgar práticas sustentáveis que não existem ou que são exageradas. Para evitá-lo, use **dados verificáveis**, **metas com prazo** e **relatórios** transparentes.',
            },
          ],
        },
        {
          titulo: 'Metas e indicadores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma iniciativa sustentável precisa de **metas mensuráveis** e **indicadores**. Em vez de "reduzir o lixo", uma meta melhor é "encaminhar 80% dos equipamentos descartados à reciclagem em 12 meses". Assim, é possível acompanhar o resultado e corrigir o rumo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const iniciativas = [\n  { nome: "Reciclar equipamentos", dimensao: "ambiental" },\n  { nome: "Curso gratuito de informatica", dimensao: "social" },\n  { nome: "Reduzir custo de energia", dimensao: "economica" },\n  { nome: "Plantar arvores", dimensao: "ambiental" },\n];\nconst contagem = {};\nfor (const i of iniciativas) {\n  contagem[i.dimensao] = (contagem[i.dimensao] || 0) + 1;\n}\nconsole.log(JSON.stringify(contagem));',
              legenda:
                'Contar iniciativas por dimensão mostra se o programa está **desequilibrado**.',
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
          titulo: 'Da ideia à meta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Descreva a ideia', texto: 'Uma frase simples sobre o que será feito.' },
                {
                  titulo: 'Classifique',
                  texto: 'Qual dimensão do tripé ela afeta principalmente?',
                },
                { titulo: 'Relacione a um ODS', texto: 'Escolha o objetivo mais próximo.' },
                { titulo: 'Defina o indicador e a meta', texto: 'Como medir e até quando.' },
                {
                  titulo: 'Verifique efeitos colaterais',
                  texto: 'A iniciativa piora outra dimensão?',
                },
                { titulo: 'Meça e relate', texto: 'Publique resultados, inclusive os ruins.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Iniciativa: programa de reciclagem de equipamentos (FICTÍCIO)\nDimensão: ambiental\nODS relacionado: consumo e produção responsáveis\nIndicador: % de equipamentos encaminhados à reciclagem\nMeta: 80% em 12 meses\nRisco: custo de transporte (dimensão econômica)',
              legenda:
                'Note o **risco econômico**: toda iniciativa deve considerar os efeitos nas outras dimensões.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Classifique **cinco ações** de uma empresa de tecnologia nas dimensões ambiental, social e econômica.',
                'Escolha **um ODS** e proponha uma ação de TI que o apoie.',
                'Reescreva "economizar energia" como uma **meta mensurável**.',
                'Explique com um exemplo o que seria **greenwashing** em uma empresa de software.',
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
                '**Tratar sustentabilidade só como propaganda**: sem ações reais e dados, vira greenwashing.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Olhar só a dimensão ambiental** e esquecer pessoas e viabilidade econômica.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Metas vagas** sem prazo nem indicador: impossíveis de acompanhar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esconder resultados ruins** nos relatórios: a transparência é parte da governança.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Uma ação pode beneficiar uma dimensão e prejudicar outra. Avalie os **efeitos combinados** antes de decidir.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a agenda integrada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os ODS formam uma agenda **integrada**: avanços em um objetivo podem ajudar ou prejudicar outros. Por exemplo, ampliar a oferta de energia pode reduzir a pobreza, mas, se for baseada em fontes poluentes, prejudica a ação contra a mudança do clima. Por isso, a análise de sustentabilidade pede **visão sistêmica**: olhar as relações entre os objetivos e procurar soluções que tragam ganhos em várias frentes ao mesmo tempo.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é sustentabilidade?** Atender o presente sem comprometer o futuro.',
                '**Quais as três dimensões?** Ambiental, social e econômica.',
                '**O que é ESG?** Critérios ambientais, sociais e de governança das empresas.',
                '**O que são os ODS?** Os 17 objetivos da Agenda 2030 da ONU.',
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
                'Em empresas de grande porte, áreas de sustentabilidade pedem dados à TI: consumo de energia de data centers, quantidade de equipamentos descartados, indicadores de diversidade, relatórios de segurança da informação. Profissionais de sistemas constroem **painéis** e **rotinas** que coletam esses números com qualidade. Saber relacionar o trabalho técnico a um **objetivo maior** também ajuda a justificar projetos e a se comunicar com a gestão.',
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
                ['Sustentabilidade', 'atender o presente sem comprometer o futuro'],
                ['Tripé', 'ambiental, social e econômico'],
                ['ODS', '17 objetivos da Agenda 2030 da ONU'],
                ['ESG', 'ambiental, social e governança'],
                ['Greenwashing', 'sustentabilidade só na propaganda'],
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
                ['Quantos são os ODS?', '17'],
                ['O que é governança?', 'transparência, ética e gestão de riscos'],
                ['Meta boa tem o quê?', 'indicador e prazo'],
                ['Por que olhar efeitos em outras dimensões?', 'uma ação pode prejudicar outra'],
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
                'Próxima aula: **TI verde e descarte de equipamentos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
