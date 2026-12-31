import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'analise-dados.m01.a01',
  resumo:
    'Ciclo da análise de dados: pergunta, coleta, limpeza, exploração, análise, visualização e comunicação; tipos de dados numéricos e categóricos, escalas nominal, ordinal, intervalar e razão; população e amostra; fontes; qualidade dos dados; viés.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Analisar é responder uma pergunta com dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Análise de dados** é transformar registros brutos em **respostas e decisões**. Ela não começa abrindo uma planilha, e sim com uma **pergunta clara**: "por que os chamados de VPN aumentaram?", "qual região vende mais?", "o tempo de atendimento melhorou depois do treinamento?". Sem pergunta, produzem-se gráficos bonitos que não ajudam ninguém. Com ela, cada passo tem um propósito e é possível saber quando o trabalho **terminou**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **investigação de um detetive**: primeiro a pergunta (quem fez?), depois a coleta de pistas (dados), a limpeza (descartar o que é irrelevante ou falso), a análise (ligar os fatos) e, por fim, a conclusão contada com clareza ao juiz (o gestor).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que se faz', 'Entrega'],
              linhas: [
                [
                  '1. Perguntar',
                  'definir o problema e a decisão que será apoiada',
                  'pergunta mensurável',
                ],
                [
                  '2. Coletar',
                  'obter dados de bancos, planilhas, APIs, sistemas',
                  'conjunto de dados bruto',
                ],
                ['3. Limpar', 'tratar faltas, duplicatas, erros de formato', 'dados confiáveis'],
                [
                  '4. Explorar',
                  'conhecer estrutura, distribuições, padrões',
                  'resumos e hipóteses',
                ],
                ['5. Analisar', 'agrupar, comparar, testar, modelar', 'resultados'],
                [
                  '6. Visualizar e comunicar',
                  'gráficos, tabelas, narrativa',
                  'relatório ou painel',
                ],
                ['7. Agir e acompanhar', 'decisão e medição do efeito', 'ciclo recomeça'],
              ],
              legenda:
                'O ciclo é **iterativo**: ao explorar, muitas vezes se volta para limpar ou refinar a pergunta.',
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
          titulo: 'Tipos de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de calcular, é preciso saber o **tipo** de cada coluna, pois ele define **que contas e gráficos fazem sentido**. Calcular a "média" de números de CEP, por exemplo, é um erro clássico: CEP é um **código** (categoria), embora seja escrito com dígitos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Subtipo', 'Exemplos', 'Operações com sentido'],
              linhas: [
                [
                  'Categórico',
                  'nominal (sem ordem)',
                  'cidade, setor, cor',
                  'contagem, moda, proporção',
                ],
                [
                  'Categórico',
                  'ordinal (com ordem)',
                  'prioridade (baixa < média < alta), nota 1 a 5',
                  'contagem, mediana, ordenação',
                ],
                [
                  'Numérico',
                  'discreto (contagem)',
                  'nº de chamados, nº de filhos',
                  'soma, média, mediana',
                ],
                [
                  'Numérico',
                  'contínuo (medida)',
                  'tempo em horas, peso, valor em R$',
                  'soma, média, desvio, correlação',
                ],
                [
                  'Data/hora',
                  'temporal',
                  'data de abertura',
                  'intervalos, tendências, sazonalidade',
                ],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Escala', 'Característica', 'Exemplo'],
              linhas: [
                ['Nominal', 'só diferencia', 'departamento'],
                [
                  'Ordinal',
                  'tem ordem, mas distâncias desiguais',
                  'satisfação: ruim, regular, bom',
                ],
                ['Intervalar', 'distâncias iguais, zero arbitrário', 'temperatura em °C'],
                ['Razão', 'distâncias iguais e zero absoluto', 'tempo de resolução, preço'],
              ],
              legenda:
                'Em razão, "o dobro" faz sentido (4 h é o dobro de 2 h). Em °C, 20° não é "o dobro" de 10°.',
            },
          ],
        },
        {
          titulo: 'População, amostra e fontes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Definição', 'Exemplo'],
              linhas: [
                ['População', 'todos os casos de interesse', 'todos os chamados do ano'],
                ['Amostra', 'parte observada da população', '500 chamados sorteados'],
                ['Registro (linha)', 'uma observação', 'um chamado'],
                ['Variável (coluna)', 'uma característica', 'prioridade, tempo'],
                ['Fonte primária', 'dados coletados para o estudo', 'pesquisa de satisfação'],
                ['Fonte secundária', 'dados já existentes', 'exportação do sistema de chamados'],
              ],
              legenda:
                'Uma amostra só representa a população se for **bem escolhida** (aleatória, sem viés).',
            },
          ],
        },
        {
          titulo: 'Qualidade dos dados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Dimensão', 'Pergunta', 'Falha típica'],
              linhas: [
                ['Completude', 'faltam valores?', 'campo "categoria" vazio em 20%'],
                ['Unicidade', 'há repetições?', 'mesmo chamado exportado duas vezes'],
                ['Validade', 'segue o formato e as regras?', 'data "31/02/2025"'],
                [
                  'Consistência',
                  'os dados concordam entre si?',
                  '"SP" e "São Paulo" para a mesma coisa',
                ],
                ['Exatidão', 'corresponde à realidade?', 'tempo registrado errado'],
                ['Atualidade', 'está em dia?', 'cadastro desatualizado'],
              ],
              legenda: 'A regra de ouro: **lixo entra, lixo sai** (*garbage in, garbage out*).',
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
          titulo: 'Da pergunta ao plano',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'PERGUNTA: O autoatendimento de senha reduziu os chamados de senha?\nDECISÃO APOIADA: manter ou ampliar o projeto.\nDADOS: chamados (data, categoria) de 3 meses antes e 3 meses depois.\nMÉTRICA: nº de chamados de senha por semana (por 1.000 colaboradores).\nCOMPARAÇÃO: antes x depois, ajustando por sazonalidade (férias, fechamento).\nLIMITAÇÕES: mudança de categorização no meio do período; dados de 1 unidade.\nENTREGA: gráfico de linhas semanal + conclusão em 3 frases.',
              legenda: 'Um plano de uma página já evita retrabalho. Exemplo fictício.',
            },
          ],
        },
        {
          titulo: 'Primeira olhada em um conjunto de dados',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Veja o tamanho', texto: 'Quantas linhas e colunas?' },
                {
                  titulo: 'Veja os tipos',
                  texto: 'Cada coluna é número, texto, data? Tem número guardado como texto?',
                },
                {
                  titulo: 'Veja amostras',
                  texto: 'As primeiras e últimas linhas, e algumas aleatórias.',
                },
                { titulo: 'Conte faltas e repetições', texto: 'Qual % de cada coluna está vazio?' },
                {
                  titulo: 'Veja valores únicos nas categorias',
                  texto: 'Variações de escrita aparecem aqui.',
                },
                {
                  titulo: 'Veja mínimos e máximos',
                  texto: 'Valores impossíveis (idade 200, tempo negativo) denunciam erros.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const chamados = [\n  { id: 1, categoria: "Senha", horas: 2 },\n  { id: 2, categoria: "senha ", horas: 1.5 },\n  { id: 3, categoria: "VPN", horas: null },\n  { id: 4, categoria: "Impressora", horas: 3 },\n];\n\nconsole.log("Linhas:", chamados.length);\nconsole.log("Colunas:", Object.keys(chamados[0]));\nconsole.log("Faltas em horas:", chamados.filter((c) => c.horas === null).length);\n\nconst categorias = new Set(chamados.map((c) => c.categoria));\nconsole.log("Categorias distintas:", [...categorias]);\n// ["Senha", "senha ", "VPN", "Impressora"] → "Senha" e "senha " são a mesma coisa!',
              legenda:
                'A exploração já revelou dois problemas: uma **falta** e uma **categoria escrita de dois jeitos**. Resolvê-los é a limpeza (próxima aula). Dados fictícios; código não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados estão em toda parte no TI: chamados, logs, inventário, tempos de resposta, consumo de licenças. Quem sabe **fazer perguntas boas** e **verificar a qualidade** antes de concluir é valorizado em qualquer área, e é a base para carreiras em **dados, BI e inteligência artificial**.',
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
              texto: '**Começar sem pergunta:** o resultado é um monte de gráficos sem decisão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar nos dados sem verificar:** erros de exportação, formatos misturados e duplicatas são comuns.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tratar códigos como números** (CEP, CPF, telefone): somar ou tirar a média não faz sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar o viés da amostra:** pesquisar só quem respondeu ao e-mail não representa quem não respondeu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder a rastreabilidade:** não saber de onde veio cada número ou que filtros foram aplicados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apagar o dado original** ao limpar: mantenha o bruto intocado e registre as transformações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar períodos ou unidades** (horas e minutos, reais e mil reais).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Privacidade:** dados de pessoas exigem cuidado (LGPD). Use o **mínimo necessário** e mascare identificadores quando possível.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um gestor pediu "um relatório de chamados". Em vez de montar tudo, o analista perguntou: **que decisão** esse relatório vai apoiar? Descobriu que era a necessidade de contratar mais uma pessoa no turno da noite. A pergunta virou: "a carga e o tempo de espera são piores à noite?". Com isso, bastavam **três** indicadores por faixa de horário, em vez de um relatório de 30 páginas. Perguntar primeiro economizou dias de trabalho.',
            },
          ],
        },
        {
          titulo: 'Por dentro: viés, causalidade e ética',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados refletem **como foram coletados**. O **viés de seleção** (quem entra na amostra), o **viés de sobrevivência** (só vemos o que "sobreviveu") e o **viés de confirmação** (buscar só o que confirma o que já se acredita) distorcem conclusões. Outra distinção central é **correlação x causalidade** (aula 5): duas coisas variarem juntas não significa que uma causa a outra. Há também a dimensão **ética**: decisões automatizadas com dados enviesados podem prejudicar pessoas, e a transparência sobre limitações faz parte do trabalho honesto. Um bom analista mostra **o que os dados dizem, o que não dizem e quão confiantes estamos**.',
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
                ['Ciclo', 'perguntar, coletar, limpar, explorar, analisar, comunicar, agir'],
                ['Tipos', 'categórico (nominal, ordinal) e numérico (discreto, contínuo)'],
                ['Códigos', 'CEP e CPF são categorias, não números'],
                ['Qualidade', 'completude, unicidade, validade, consistência'],
                ['Amostra', 'precisa representar a população'],
                ['Regra de ouro', 'lixo entra, lixo sai'],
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
                  'Por que começar por uma pergunta?',
                  'para dar propósito e critério de término à análise',
                ],
                [
                  'O que diferencia dado nominal de ordinal?',
                  'o ordinal tem ordem; o nominal só diferencia categorias',
                ],
                ['CEP é numérico ou categórico?', 'categórico, pois é um código'],
                ['O que é amostra?', 'parte da população efetivamente observada'],
                [
                  'Por que manter o dado bruto intocado?',
                  'para poder refazer e auditar as transformações',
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
                'Próxima aula: **Limpeza de dados: faltas, repetições e espaços**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
