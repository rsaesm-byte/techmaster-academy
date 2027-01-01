import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m03.a02',
  resumo:
    'Análise de dados com assistentes: descrever dados, execução de código, fórmulas de planilha, exatidão de contas, valores ausentes, duplicatas, unidades, outliers, amostra, correlação e causalidade, gráficos, reprodutibilidade, documentar premissas, dados sensíveis.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Assistente para explorar, código para calcular',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes ajudam a **entender planilhas**, **sugerir fórmulas**, **limpar dados**, **escolher gráficos** e **interpretar resultados**. Mas há uma regra central: **modelos de linguagem não calculam, eles preveem texto**. Por isso **erram aritmética longa**. Para números confiáveis, use **execução de código** (Python) ou **fórmulas de planilha**, e **confira os totais**. Fluxo seguro: **descrever os dados → limpar → calcular com código → conferir → interpretar com cuidado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense num **colega que fala muito bem de números, mas faz as contas de cabeça**. Ele explica ótimos conceitos, só que **na hora de somar 200 linhas é melhor entregar-lhe uma calculadora** (código) e **conferir o resultado**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Melhor abordagem'],
              linhas: [
                ['explicar colunas e sugerir análises', 'conversa com o assistente'],
                ['somar, médias, agrupar', 'código ou fórmulas'],
                ['limpar dados', 'código + revisão humana'],
                ['gráficos', 'código/planilha; o assistente sugere o tipo'],
                ['interpretar e comunicar', 'assistente + seu julgamento'],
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
          titulo: 'Exemplo de análise reproduzível',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Análise simples e reproduzível (dados FICTÍCIOS): chamados por categoria\nimport csv, io\nfrom collections import defaultdict\n\ndados = """id,categoria,horas\n1,Rede,2.5\n2,Rede,1.0\n3,Impressora,0.5\n4,Impressora,\n5,Acesso,1.5\n5,Acesso,1.5\n"""\nlinhas = list(csv.DictReader(io.StringIO(dados)))\n\n# Checagens de qualidade\nids = [l["id"] for l in linhas]\nprint("Duplicatas de id:", {i for i in ids if ids.count(i) > 1})\nprint("Horas ausentes:", [l["id"] for l in linhas if not l["horas"]])\n\n# Cálculo (ignorando ausentes e duplicatas)\nvistos, totais = set(), defaultdict(float)\nfor l in linhas:\n    if l["id"] in vistos or not l["horas"]: continue\n    vistos.add(l["id"]); totais[l["categoria"]] += float(l["horas"])\nprint(dict(totais))',
              legenda:
                'O código mostra **o que foi feito com os dados**, e qualquer pessoa pode **repetir**. Isso é **auditável**, ao contrário de um número "dito no chat".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Checklist de qualidade', 'Pergunta'],
              linhas: [
                ['Valores ausentes', 'quantos? por quê? como tratar?'],
                ['Duplicatas', 'o mesmo registro aparece mais de uma vez?'],
                ['Unidades e formatos', 'horas × minutos? datas em formatos diferentes?'],
                ['Valores extremos', 'erro de digitação ou caso real?'],
                ['Amostra', 'representa a população que interessa?'],
              ],
            },
          ],
        },
        {
          titulo: 'Correlação não é causa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Duas coisas que variam juntas **não significam** que uma causa a outra. Vendas de sorvete e afogamentos sobem juntos no verão: a causa comum é o **calor**. Ao pedir conclusões ao assistente, peça **hipóteses alternativas** e **o que testar** para confirmar.',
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
          titulo: 'Roteiro: analisar uma planilha com IA',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Remova dados sensíveis',
                  texto: 'Mascare identificadores; use contas aprovadas.',
                },
                {
                  titulo: 'Peça uma descrição',
                  texto: 'Colunas, tipos, intervalos, valores ausentes.',
                },
                {
                  titulo: 'Defina a pergunta de negócio',
                  texto: 'Qual decisão a análise vai apoiar?',
                },
                {
                  titulo: 'Peça código ou fórmulas',
                  texto: 'Com comentários, e não só o resultado.',
                },
                { titulo: 'Execute e confira', texto: 'Totais batem com a planilha original?' },
                { titulo: 'Teste casos-limite', texto: 'Linhas vazias, duplicadas, extremos.' },
                { titulo: 'Escolha o gráfico', texto: 'Barras para comparar, linhas para tempo.' },
                { titulo: 'Documente premissas e limites', texto: 'Para outra pessoa reproduzir.' },
              ],
            },
          ],
        },
        {
          titulo: 'Escolhendo gráficos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Objetivo', 'Gráfico'],
              linhas: [
                ['comparar categorias', 'barras'],
                ['evolução no tempo', 'linhas'],
                ['partes de um todo (poucas)', 'barras empilhadas ou pizza simples'],
                ['relação entre duas variáveis', 'dispersão'],
                ['distribuição', 'histograma ou caixa'],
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
                'Analistas valorizados **mostram o método**: dados, limpeza, cálculo, premissas e limitações. A IA acelera o trabalho, mas **a credibilidade vem de números conferíveis**. Em **suporte de TI**, isso aparece em **indicadores de chamados**, **SLA** e **capacidade**.',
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
              texto: '**Pedir contas grandes direto no chat** sem executar código.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar em totais** sem conferir com a fonte.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar dados ausentes e duplicados.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tirar conclusões causais** de correlações.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Amostras pequenas ou enviesadas.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Gráficos enganosos** (eixos cortados, escalas diferentes).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Enviar dados pessoais** a ferramentas não aprovadas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Reprodutibilidade.** Se ninguém consegue **refazer** a análise a partir dos dados e do código, o resultado **não é confiável**. Guarde versões dos dados, o código e as premissas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um gestor pediu ao assistente "**a média de tempo dos chamados**" e recebeu um valor. Ao **recalcular no código**, o analista viu que **linhas em branco e duplicadas** distorciam o resultado. Com **limpeza e conferência**, a média mudou **em 18%**, e uma decisão de contratação foi **reavaliada**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: estatística básica que evita erros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Conheça **média, mediana e moda**: a mediana é **robusta a extremos**; para tempos de atendimento, **percentis (p90, p95)** mostram a "cauda longa". **Desvio padrão** mede dispersão. **Amostragem**: amostras **aleatórias e representativas** reduzem viés; o **tamanho** influencia a **margem de erro**. **Testes de hipótese** e **intervalos de confiança** ajudam a saber se uma diferença é **provavelmente real**. **P-valores** não medem a importância prática. **Viés de sobrevivência**, **viés de seleção** e o **paradoxo de Simpson** (tendências que se invertem ao agrupar dados) são armadilhas clássicas. Em **séries temporais**, cuidado com **sazonalidade** e **tendência**. Em **dados de negócio**, valide **definições** (o que conta como "chamado resolvido"?). Ferramentas como **pandas**, **SQL** e **planilhas** oferecem operações exatas; assistentes com **execução de código** as utilizam, e **você deve ler o código**. **Privacidade**: prefira **dados agregados** e **anonimizados**. E lembre que **visualização honesta** (eixos começando no zero em barras, escalas comparáveis) **faz parte** da análise.',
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
                ['Regra', 'LLM não calcula: use código ou fórmulas'],
                ['Qualidade', 'ausentes, duplicatas, unidades, extremos, amostra'],
                ['Correlação', 'não é causa'],
                ['Conferência', 'totais com a fonte original'],
                ['Reprodutibilidade', 'código, dados e premissas documentados'],
                ['Privacidade', 'mascarar e usar contas aprovadas'],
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
                  'Por que não confiar em contas longas feitas direto pelo modelo?',
                  'porque ele prevê texto e pode errar aritmética',
                ],
                [
                  'Como obter exatidão?',
                  'com execução de código ou fórmulas, conferindo os totais',
                ],
                [
                  'O que checar antes de analisar?',
                  'valores ausentes, duplicatas, unidades, extremos e representatividade',
                ],
                ['Correlação prova causa?', 'não, pode haver causa comum ou coincidência'],
                [
                  'Por que documentar a análise?',
                  'para que outra pessoa possa reproduzi-la e auditá-la',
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
                'Próxima aula: **Programação com assistentes de IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
