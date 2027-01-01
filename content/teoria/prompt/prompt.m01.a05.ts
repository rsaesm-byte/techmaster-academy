import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m01.a05',
  resumo:
    'Controlando o formato da resposta: estrutura, lista, tabela, passos numerados, JSON, tamanho, tom, idioma, nível, ordem, conclusão primeiro, campos esperados, validação da saída',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Resposta pronta para uso',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se você não diz o formato, o modelo **escolhe um**: geralmente um texto corrido de tamanho médio. Isso pode servir em uma conversa, mas atrapalha quando a resposta vai **para um e-mail, um slide, uma planilha ou um programa**. Pedir o formato certo evita a etapa de "reformatar" depois.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Exemplos de pedido'],
              linhas: [
                ['Estrutura', 'lista, tópicos, tabela, passos numerados, JSON'],
                ['Tamanho', '"em 3 linhas", "até 100 palavras", "5 itens"'],
                ['Tom', 'formal, amigável, técnico, neutro'],
                ['Idioma e nível', 'português, para iniciantes'],
                ['Ordem', '"comece pela conclusão", "do mais urgente ao menos"'],
              ],
              legenda: 'Cada item é uma decisão que você **tira do acaso**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Como pedir um **relatório** a um colega: "em uma página, com a conclusão no topo e três tópicos" já evita várias rodadas de correções.',
            },
          ],
        },
        {
          titulo: 'Quem vai ler?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O formato ideal depende do **leitor**. Para **pessoas**, tópicos curtos e conclusão primeiro costumam ser mais úteis que blocos de texto. Para **programas**, prefira **JSON** ou outro formato estruturado, com os **campos esperados** descritos.',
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
          titulo: 'Saída estruturada simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Resuma o chamado abaixo.\nResponda somente com JSON válido neste formato:\n{"categoria": "rede|acesso|hardware", "urgencia": "baixa|media|alta"}',
              legenda:
                'Ao **listar os valores permitidos**, você reduz respostas fora do padrão. "Somente" impede textos extras antes e depois do JSON.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Formato sugerido', 'Instrução útil'],
              linhas: [
                ['Comparar opções', 'tabela', '"Em uma tabela com colunas A, B e C"'],
                ['Instruções', 'passos numerados', '"Em no máximo 6 passos"'],
                ['Decisão rápida', 'tópicos + conclusão', '"Conclusão na primeira linha"'],
                ['Integração com sistema', 'JSON', '"Somente JSON, com estes campos"'],
                ['Texto para terceiros', 'parágrafo com tom', '"Tom cordial, 5 linhas"'],
              ],
              legenda: 'Escolha o formato pelo **uso** que a resposta terá.',
            },
          ],
        },
        {
          titulo: 'Tom, nível e idioma',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tom e nível mudam bastante o texto: "**explique para uma criança**", "**explique para um gerente**", "**explique para um especialista**" geram respostas diferentes do mesmo assunto. Diga também o **idioma** e, se for o caso, a **variante** (português do Brasil). Para textos a serem enviados, peça **duas versões** (formal e informal) e escolha.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando o formato é importante, inclua um **exemplo** do resultado desejado. Um modelo preenchido vale mais que uma descrição longa.',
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
          titulo: 'Especificando o formato',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina quem usa a resposta',
                  texto: 'Pessoa ou programa? Onde será colada?',
                },
                { titulo: 'Escolha a estrutura', texto: 'Tópicos, tabela, passos, JSON.' },
                {
                  titulo: 'Fixe tamanho e ordem',
                  texto: 'Número de itens ou palavras; conclusão primeiro, se for o caso.',
                },
                { titulo: 'Defina tom e nível', texto: 'Para quem e com que formalidade.' },
                {
                  titulo: 'Valide a saída',
                  texto: 'Confira se segue o formato; no caso de JSON, verifique se é válido.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Compare as duas opções de notebook abaixo.\nResponda em uma tabela com as colunas: Critério, Opção A, Opção B.\nUse no máximo 5 linhas e termine com uma recomendação de uma frase,\nem tom neutro, para um comprador iniciante.',
              legenda:
                'O pedido define **estrutura**, **tamanho**, **tom** e **público** de uma só vez.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Peça o mesmo resumo em **três formatos**: tópicos, tabela e uma frase.',
                'Defina os **campos** de um JSON para extrair dados de um e-mail de solicitação de acesso.',
                'Reescreva "Explique computação em nuvem" para **dois públicos** diferentes.',
                'Explique por que "**somente JSON**" é melhor que "responda em JSON".',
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
                '**JSON sem validação**: a resposta pode vir com texto extra ou com vírgulas erradas. Valide antes de usar em um programa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tamanho impreciso**: "curto" varia; use números.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Formato incompatível com o destino**: tabelas complexas não colam bem em alguns aplicativos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar só no formato**: uma resposta bem formatada pode conter informação errada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Formato **não garante** correção de conteúdo. Uma tabela impecável pode ter dados inventados: **verifique os fatos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: saídas estruturadas em sistemas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao integrar um modelo em um sistema, a saída precisa ser **previsível**. Boas práticas: descrever o **esquema** (campos, tipos e valores permitidos), pedir **apenas o JSON**, usar **temperatura baixa**, **validar** a resposta contra o esquema e ter um **plano B** (tentar de novo ou enviar para revisão humana) quando a validação falhar. Alguns serviços oferecem recursos para **forçar** uma saída estruturada, o que aumenta a confiabilidade, mas a validação no lado do sistema continua sendo recomendada.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Por que especificar o formato?** Para a resposta vir pronta para uso.',
                '**Como pedir JSON?** Descrevendo os campos e pedindo somente JSON válido.',
                '**O que validar?** Se segue o esquema e se os fatos estão corretos.',
                '**O que muda com o público?** Tom, nível de detalhe e estrutura.',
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
                'Em rotinas de suporte e operações, formatos fixos economizam muito: **resumos de chamados** em 3 tópicos, **mensagens-padrão** com tom institucional, **tabelas** para comparar fornecedores. Quando a saída alimenta um sistema, o formato vira **contrato**: qualquer mudança no prompt precisa ser testada para garantir que o sistema continue a interpretar a resposta. Guardar os modelos de formato junto com exemplos aprovados mantém a **consistência** entre as pessoas.  Lembre também de definir **o que acontece quando a resposta sai fora do padrão**: reenviar o pedido, aplicar uma correção automática simples ou encaminhar para uma pessoa. Essa decisão, tomada antes, evita que falhas raras virem grandes problemas.',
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
                ['Formato', 'estrutura, tamanho, tom, idioma, ordem'],
                ['Para pessoas', 'tópicos curtos, conclusão primeiro'],
                ['Para programas', 'JSON com campos descritos'],
                ['"Somente JSON"', 'evita texto extra'],
                ['Validação', 'confira o formato e os fatos'],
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
                ['Por que dizer o tamanho?', 'para evitar respostas longas demais'],
                ['JSON precisa de validação?', 'sim, antes de usar'],
                ['Formato garante correção?', 'não'],
                [
                  'Como reduzir respostas fora do padrão?',
                  'listar os valores permitidos e dar exemplo',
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
                'Próxima aula: **Raciocínio passo a passo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
