import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sio04 = montar({
  id: 'sio.m01.a04',
  titulo: 'BI: dados que viram decisão',
  objetivo:
    'Entender o caminho dos dados até o painel (ETL, data warehouse) e calcular indicadores simples.',
  pre: ['sio.m01.a01', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'Para que serve o BI (Business Intelligence)?',
    'Transformar dados da empresa em informação para decidir',
    [
      ['Substituir o banco de dados da empresa', 'O BI usa dados já existentes, não os substitui.'],
      ['Registrar as vendas no caixa', 'Isso é função do sistema transacional.'],
    ],
    'Pense em painéis e relatórios para decidir.',
  ),
  simples: {
    titulo: 'Do dado espalhado ao painel',
    texto:
      '**BI** reúne dados de vários sistemas, organiza e mostra em painéis (dashboards) para quem decide.\n\nO caminho comum é:\n1. **Extrair** os dados dos sistemas (ERP, CRM, planilhas).\n2. **Transformar**: limpar, padronizar e calcular.\n3. **Carregar** em um repositório próprio para análise, o **data warehouse**.\n4. **Visualizar** em painéis com filtros.\n\nAs três primeiras etapas formam o **ETL**.',
    essencial: 'BI = dados confiáveis + indicadores claros + visualização para decidir.',
    guiado:
      'Para montar um indicador:\n1. Defina a pergunta de negócio.\n2. Identifique de onde vêm os dados.\n3. Limpe e padronize.\n4. Calcule o indicador.\n5. Mostre em um gráfico simples com a meta.',
    tecnico:
      'No data warehouse os dados ficam organizados em tabelas fato (medidas, como valor da venda) e dimensões (tempo, produto, cliente), o chamado modelo estrela. Consultas OLAP agregam por dimensão (soma por mês e região). Ferramentas: Power BI, Tableau, Metabase. Qualidade de dados e governança são pré-requisitos.',
  },
  analogia: {
    titulo: 'Painel do carro',
    texto:
      'O motor tem milhares de sensores, mas o painel mostra só velocidade, combustível e alertas. O BI faz o mesmo com a empresa: resume o essencial para decidir sem se afogar em dados.',
    limites: 'Um painel mostra o que foi medido; medir a coisa errada leva a decisões erradas.',
  },
  demo: {
    titulo: 'Variação mês a mês',
    instrucoes: 'Execute e troque os valores para ver a variação mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const vendas = [100, 120, 90, 135];\nfor (let i = 1; i < vendas.length; i++) {\n  const v = ((vendas[i] - vendas[i - 1]) / vendas[i - 1]) * 100;\n  console.log("mês " + (i + 1) + ": " + v.toFixed(1) + "%");\n}',
    },
  },
  tecnica: {
    titulo: 'Bons painéis',
    texto:
      'Cada gráfico deve responder a **uma pergunta**. Mostre a **meta** ao lado do resultado, use poucos indicadores e deixe claro o período e a fonte. Dados sujos produzem painéis bonitos e errados.',
  },
  diagrama: {
    titulo: 'ETL até o painel',
    nos: [
      { forma: 'inicio', texto: 'Dados no ERP, CRM e planilhas' },
      { forma: 'passo', texto: 'Extrair e transformar (limpeza)' },
      { forma: 'passo', texto: 'Carregar no data warehouse' },
      { forma: 'fim', texto: 'Painel com indicadores para decidir' },
    ],
    descricao: 'Cada etapa pode introduzir erros; a qualidade dos dados vem antes do gráfico.',
  },
  exemplo: {
    titulo: 'Ticket médio',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const pedidos = [80, 120, 100];\nconst ticket = pedidos.reduce((s, p) => s + p, 0) / pedidos.length;\nconsole.log("ticket médio:", ticket);',
    },
    comentarios: [{ linha: 2, texto: 'Total faturado dividido pelo número de pedidos.' }],
  },
  extra: {
    contexto:
      'Relatórios feitos à mão em planilhas atrasam e divergem. O BI automatiza a coleta e dá uma versão única dos números para toda a empresa.',
    fundamentos:
      '**ETL:** extrair, transformar e carregar.\n\n**Data warehouse:** repositório de dados históricos para análise.\n\n**Modelo estrela:** tabela fato cercada por dimensões.\n\n**OLAP:** análise agregada por várias dimensões.\n\n**Dashboard:** painel visual com indicadores.',
    casos:
      '**Caso 1: dois números diferentes.** Comercial e financeiro mostram faturamentos distintos porque definem "venda" de modos diferentes.\n\n**Caso 2: painel poluído.** Trinta gráficos e nenhuma decisão.\n\n**Caso 3: dado atrasado.** Um painel atualizado só uma vez por mês não ajuda na operação diária.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(((120 - 100) / 100) * 100);',
      ['20'],
      'Subiu 20 sobre 100, ou seja, 20%.',
      [{ resposta: '0.2', feedback: 'Multiplicamos por 100 para virar percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é um data warehouse?',
      'Um repositório de dados históricos organizado para análise',
      [
        ['Um servidor de e-mails', 'Não é uma ferramenta de comunicação.'],
        [
          'Uma planilha compartilhada',
          'Um warehouse é um banco estruturado para análise, não uma planilha.',
        ],
      ],
      'Pense em dados reunidos de várias fontes.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log([10, 20, 30].reduce((s, x) => s + x, 0) / 3);',
      ['20'],
      'A média de 10, 20 e 30 é 20.',
      [{ resposta: '60', feedback: '60 é a soma; falta dividir por 3.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual etapa do ETL padroniza e limpa os dados?',
      'Transformar',
      [
        ['Extrair', 'Extrair apenas busca os dados nas fontes.'],
        ['Carregar', 'Carregar grava no destino.'],
      ],
      'Pense em corrigir e padronizar.',
    ),
  ],
  desafio: programaJs(
    'Escreva variacoes(valores): recebe uma lista de valores mensais e devolve a lista das variações percentuais de cada mês em relação ao anterior, com 1 casa decimal (Math.round(x * 10) / 10). Se o valor anterior for 0, a variação é 0.',
    'function variacoes(valores) {\n  // seu código aqui\n}',
    'function variacoes(valores) {\n  const r = [];\n  for (let i = 1; i < valores.length; i++) {\n    const a = valores[i - 1];\n    r.push(a === 0 ? 0 : Math.round(((valores[i] - a) / a) * 1000) / 10);\n  }\n  return r;\n}',
    'variacoes',
    [
      { argumentos: [[100, 120, 90]], esperado: [20, -25] },
      { argumentos: [[50]], esperado: [] },
      { argumentos: [[0, 10]], esperado: [0] },
      { argumentos: [[3, 4]], esperado: [33.3] },
    ],
    [
      'Compare cada mês com o anterior a partir da posição 1.',
      'Variação = (atual − anterior) ÷ anterior × 100.',
      'Trate o anterior igual a zero.',
    ],
    'Variação mês a mês é um dos indicadores mais comuns em painéis de BI.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['ETL', 'Extrair, transformar e carregar dados'],
        ['Data warehouse', 'Repositório de dados para análise'],
        ['Dashboard', 'Painel visual de indicadores'],
        ['OLAP', 'Análise agregada por várias dimensões'],
      ],
      'Peças do caminho do dado até a decisão.',
    ),
    completar(
      'Complete: o processo de extrair, transformar e carregar dados é chamado de ___.',
      'processo = "___"',
      [{ aceitas: ['etl', 'ETL'], feedback: 'ETL: Extract, Transform, Load.' }],
      'ETL.',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a qualidade dos dados é tão importante para um painel de BI.',
    modelo:
      'O painel só mostra o que está nos dados. Se eles chegam duplicados, desatualizados ou com definições diferentes, os indicadores saem errados mesmo com gráficos bonitos, e a empresa decide com base em números enganosos. Por isso o ETL deve limpar e padronizar os dados antes da visualização.',
    rubrica: [
      'Relacionou qualidade do dado ao indicador',
      'Deu exemplo de erro (duplicidade, definição diferente)',
      'Citou a limpeza no ETL',
    ],
  },
  resumo: [
    'BI transforma dados em informação para decidir.',
    'ETL: extrair, transformar e carregar.',
    'Data warehouse guarda dados históricos para análise.',
    'Dado ruim gera painel errado.',
  ],
  cards: [
    ['O que é BI?', 'Conjunto de práticas e ferramentas que transformam dados em decisões.'],
    ['O que é ETL?', 'Extrair, transformar e carregar dados.'],
    ['O que é data warehouse?', 'Repositório de dados históricos para análise.'],
    ['O que é dashboard?', 'Painel com os principais indicadores.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: consultas e modelagem.',
      'Matemática e Estatística: médias, variações e percentuais.',
      'Inteligência Artificial: dados preparados alimentam modelos.',
    ],
    profissional:
      'Analistas de BI e engenheiros de dados constroem os pipelines e painéis que a diretoria usa para decidir.',
  },
});
