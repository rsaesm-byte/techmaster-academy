import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engenharia-dados.m01.a01',
  resumo:
    'ETL: extrair, transformar e carregar, fonte, destino, ELT, limpeza, conversão de tipos, padronização de datas, data lake, data warehouse, pipeline, registros inválidos, log',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do dado bruto ao dado útil',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os dados das organizações nascem espalhados: planilhas, sistemas de vendas, arquivos exportados, APIs, bancos de dados, logs. Raramente estão prontos para análise. Eles têm **formatos diferentes**, **erros de digitação**, **campos vazios** e **regras próprias**. A **engenharia de dados** constrói os **caminhos automáticos** (pipelines) que levam esses dados das fontes até um destino onde podem ser **analisados com confiança**.',
            },
            {
              tipo: 'texto',
              texto:
                'O fluxo mais clássico é o **ETL**, com três etapas: **Extrair** (ler da fonte: arquivo, API, banco), **Transformar** (limpar, converter tipos, padronizar) e **Carregar** (gravar no destino, como um banco de análise).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **cozinha profissional**: os ingredientes chegam crus e sujos (extrair), são lavados, cortados e temperados (transformar) e só então vão ao prato que será servido (carregar).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que faz', 'Exemplo'],
              linhas: [
                [
                  'Extrair',
                  'lê os dados da origem sem alterá-los',
                  'ler um arquivo CSV de vendas do dia',
                ],
                ['Transformar', 'limpa, converte e padroniza', 'texto "12,50" vira o número 12.5'],
                ['Carregar', 'grava no destino final', 'inserir as linhas na tabela de vendas'],
              ],
              legenda: 'A maior parte do trabalho e do risco está em **transformar**.',
            },
          ],
        },
        {
          titulo: 'ETL e ELT',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **ELT**, a ordem muda: os dados são **carregados primeiro** no destino, geralmente um armazém de dados potente, e **transformados lá dentro**. É comum quando o destino é capaz de processar grandes volumes. A escolha depende de **custo**, **volume**, **governança** e das ferramentas disponíveis. Em ambos os casos, as etapas são as mesmas; só muda **onde** e **quando** a transformação ocorre.',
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
          titulo: 'O que se faz na transformação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Antes', 'Depois'],
              linhas: [
                ['Converter tipo', '"12,50"', '12.5'],
                ['Padronizar data', '"05/03/2027"', '"2027-03-05"'],
                ['Remover espaços', '"  Ana "', '"Ana"'],
                ['Padronizar texto', '"sp", "SP", "São Paulo"', '"SP"'],
                ['Tratar vazio', '""', 'valor padrão ou registro descartado'],
              ],
              legenda:
                'Padronizar é o que permite **juntar e comparar** dados de fontes diferentes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'bruto = ["12,50", " 8,00", "abc", "3,25"]\nvalores = []\nrejeitados = 0\nfor texto in bruto:\n    try:\n        valores.append(float(texto.strip().replace(",", ".")))\n    except ValueError:\n        rejeitados += 1\nprint(valores, rejeitados)   # [12.5, 8.0, 3.25] 1',
              legenda:
                'Valores inválidos **não somem em silêncio**: são contados para que alguém investigue.',
            },
          ],
        },
        {
          titulo: 'Origens e destinos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Destino', 'Característica', 'Uso'],
              linhas: [
                [
                  'Banco relacional',
                  'tabelas com esquema definido',
                  'sistemas e relatórios operacionais',
                ],
                [
                  'Data warehouse',
                  'dados organizados para análise',
                  'painéis e relatórios de negócio',
                ],
                [
                  'Data lake',
                  'arquivos brutos de vários formatos',
                  'guarda ampla e análises flexíveis',
                ],
              ],
              legenda: 'Muitas organizações combinam os três conforme a necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Guarde uma cópia do dado bruto.** Se descobrir um erro na transformação, você pode reprocessar sem depender da fonte original, que talvez já tenha mudado.',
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
          titulo: 'Um ETL pequeno, passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Extraia', texto: 'Leia os registros da fonte, sem alterá-los.' },
                { titulo: 'Valide o formato', texto: 'Confira colunas esperadas e tipos básicos.' },
                {
                  titulo: 'Transforme',
                  texto: 'Converta tipos, padronize datas e textos, descarte ou separe inválidos.',
                },
                {
                  titulo: 'Carregue',
                  texto: 'Grave no destino e registre quantas linhas entraram.',
                },
                {
                  titulo: 'Registre',
                  texto: 'Guarde quantas linhas foram lidas, aceitas e rejeitadas.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def extrair():\n    return [{"id": 1, "valor": "12,50"}, {"id": 2, "valor": "x"}, {"id": 3, "valor": "3,25"}]\n\ndef transformar(linhas):\n    ok, ruim = [], []\n    for l in linhas:\n        try:\n            ok.append({"id": l["id"], "valor": float(l["valor"].replace(",", "."))})\n        except ValueError:\n            ruim.append(l)\n    return ok, ruim\n\ndef carregar(destino, linhas):\n    destino.extend(linhas)\n\ndestino = []\nok, ruim = transformar(extrair())\ncarregar(destino, ok)\nprint(len(destino), len(ruim))   # 2 1',
              legenda:
                'Cada função tem **uma responsabilidade**, o que facilita testar e reaproveitar.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva a transformação de **datas** "DD/MM/AAAA" para "AAAA-MM-DD".',
                'Liste **três problemas** comuns em uma planilha exportada de um sistema.',
                'Explique a diferença entre **ETL** e **ELT** com suas palavras.',
                'Crie um registro de execução com **linhas lidas, aceitas e rejeitadas**.',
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
                '**Descartar linhas inválidas sem registrar**: ninguém sabe que dados foram perdidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Transformar na própria origem**: altere cópias, nunca o dado original.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Formatos de data e decimal ambíguos**: "01/02" pode ser 1º de fevereiro ou 2 de janeiro; "1,500" pode ser 1,5 ou 1500.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Codificação de caracteres errada**: acentos viram símbolos estranhos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Use **dados fictícios** em estudos e portfólio. Dados reais de pessoas ou empresas têm **regras de privacidade e sigilo**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pipeline como código confiável',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um pipeline de dados é **software** e deve ser tratado como tal: **versionado**, **testado**, **revisado** e **monitorado**. Testes simples, como "esta transformação converte 12,50 em 12.5", evitam regressões. O monitoramento verifica se a carga rodou, **quantas linhas** entraram e se o volume está dentro do esperado. Uma queda brusca na quantidade de registros costuma ser o primeiro sinal de que algo quebrou na origem.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é ETL?** Extrair, transformar e carregar dados.',
                '**ETL x ELT?** Transformar antes x depois de carregar no destino.',
                '**Por que guardar o dado bruto?** Para poder reprocessar em caso de erro.',
                '**O que fazer com registros inválidos?** Separá-los, contá-los e investigá-los.',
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
                'Quem trabalha com dados dedica boa parte do tempo a **entender a origem**: o que significa cada coluna, quem a preenche e quais são as exceções. Conversar com quem opera o sistema de origem evita interpretações erradas. Documentar cada transformação (o que entra, o que sai e por quê) facilita a manutenção e a auditoria, principalmente quando o resultado alimenta relatórios que influenciam decisões.',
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
                ['ETL', 'extrair, transformar, carregar'],
                ['ELT', 'carregar primeiro, transformar no destino'],
                ['Transformar', 'converter tipos, padronizar, tratar inválidos'],
                ['Dado bruto', 'guardar cópia para reprocessar'],
                ['Monitorar', 'linhas lidas, aceitas e rejeitadas'],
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
                ['Onde está o maior trabalho?', 'na transformação'],
                ['O que fazer com erros?', 'registrar e separar'],
                ['Por que não alterar a origem?', 'para não perder o original'],
                ['Que sinal indica problema na origem?', 'queda brusca no volume'],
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
                'Próxima aula: **Qualidade de dados: regras e validação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
