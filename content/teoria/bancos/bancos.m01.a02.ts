import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m01.a02',
  resumo:
    'Normalização: anomalias de repetição, 1FN, 2FN e 3FN, dependências funcionais, exemplo passo a passo, quando desnormalizar e armadilhas como listas em uma coluna.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Cada fato em um só lugar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Normalizar** é organizar as tabelas para que **cada fato seja guardado uma única vez**. Quando o endereço de um cliente aparece copiado em 200 pedidos, mudar o endereço exige 200 alterações, e esquecer uma deixa o banco **inconsistente**. Normalizar separa os dados em tabelas menores, ligadas por chaves, eliminando esses problemas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **agenda de contatos**: o telefone da Ana fica em um só cartão. Se ele estivesse copiado em cada bilhete que a menciona, trocar o número seria um pesadelo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Redundância', texto: 'Mesmo dado guardado em vários lugares.' },
                { termo: 'Anomalia de atualização', texto: 'Mudar em um lugar e esquecer outros.' },
                {
                  termo: 'Anomalia de inserção',
                  texto: 'Não poder cadastrar algo sem outra coisa existir.',
                },
                { termo: 'Anomalia de exclusão', texto: 'Apagar um dado e perder outro junto.' },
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
          titulo: 'As três primeiras formas normais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Regra', 'Problema que resolve'],
              linhas: [
                [
                  '1FN',
                  'valores **atômicos**, sem listas nem grupos repetidos em uma coluna',
                  'telefones "1111, 2222" numa célula',
                ],
                [
                  '2FN',
                  '1FN + todo atributo depende da chave **inteira**',
                  'atributo que depende só de parte da chave composta',
                ],
                [
                  '3FN',
                  '2FN + atributos não dependem de **outros atributos comuns** (sem dependência transitiva)',
                  'cidade depende do CEP, que depende do cliente',
                ],
              ],
              legenda:
                'Regra de bolso: "cada atributo depende da chave, da chave inteira, e nada além da chave".',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em quase todo sistema de negócios, chegar à **3FN** é o objetivo prático. Formas superiores (BCNF, 4FN, 5FN) aparecem em casos mais raros.',
            },
          ],
        },
        {
          titulo: 'Dependência funcional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dizemos que **B depende de A** (A → B) quando, sabendo A, existe um único valor de B. O CPF determina o nome; o código do produto determina o preço atual. Normalizar é, no fundo, **separar** as dependências: o que depende do produto vai para a tabela produto, o que depende do cliente vai para cliente.',
            },
          ],
        },
        {
          titulo: 'Exemplo de normalização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['pedido', 'cliente', 'cidade_cliente', 'produtos'],
              linhas: [
                ['1', 'Ana', 'Sorocaba', 'caneta, caderno'],
                ['2', 'Ana', 'Sorocaba', 'lápis'],
                ['3', 'Bruno', 'Itu', 'caneta'],
              ],
              legenda:
                'Antes: lista na coluna produtos (viola 1FN) e cidade repetida (dependência do cliente).',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Depois: cada fato em um lugar\nCREATE TABLE cliente (id INT PRIMARY KEY, nome VARCHAR(80), cidade VARCHAR(60));\nCREATE TABLE produto (id INT PRIMARY KEY, nome VARCHAR(80), preco DECIMAL(10,2));\nCREATE TABLE pedido  (id INT PRIMARY KEY, cliente_id INT REFERENCES cliente(id));\nCREATE TABLE item_pedido (\n  pedido_id  INT REFERENCES pedido(id),\n  produto_id INT REFERENCES produto(id),\n  PRIMARY KEY (pedido_id, produto_id)\n);',
              legenda: 'Agora trocar a cidade da Ana é uma única atualização.',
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
          titulo: 'Caminho da normalização',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Parta de uma tabela "larga"',
                  texto: 'Tudo junto, como na planilha original.',
                },
                {
                  titulo: 'Aplique a 1FN',
                  texto: 'Tire listas e grupos repetidos das células; cada linha, um fato.',
                },
                {
                  titulo: 'Aplique a 2FN',
                  texto:
                    'Identifique a chave. O que depende só de parte dela vai para outra tabela.',
                },
                {
                  titulo: 'Aplique a 3FN',
                  texto:
                    'Tire o que depende de outro atributo comum (CEP → cidade) para uma tabela própria.',
                },
                {
                  titulo: 'Confira com consultas',
                  texto: 'Teste se dá para reconstruir as informações originais com JOIN.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Desnormalizar de propósito',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Decisão'],
              linhas: [
                ['sistema de cadastro e transações (OLTP)', 'normalize até a 3FN'],
                [
                  'relatórios e análise (data warehouse)',
                  'desnormalize: modelos estrela com tabelas largas',
                ],
                [
                  'consulta lentíssima por muitos JOINs, comprovada por medição',
                  'cache, visão materializada ou coluna redundante controlada',
                ],
                [
                  'histórico de preço de uma venda',
                  'copie o preço para o item: o histórico não pode mudar',
                ],
              ],
              legenda:
                'Desnormalizar é uma **decisão consciente com motivo medido**, não preguiça de modelar.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Você vai encontrar os dois mundos: sistemas operacionais bem normalizados e bases de análise propositalmente desnormalizadas. Saber a diferença evita dois erros comuns: "consertar" uma tabela larga de relatório normalizando tudo, ou copiar dados em um sistema transacional por comodidade. Também é útil ao importar planilhas: quase sempre estão em 0FN e precisam ser arrumadas antes de entrar no banco.',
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
                '**Lista em uma coluna** ("a,b,c"): impede filtros, índices e integridade. Crie uma tabela filha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colunas repetidas** como `telefone1`, `telefone2`, `telefone3`: limita e complica consultas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Normalizar demais**, criando dezenas de tabelas minúsculas para dados que nunca mudam e complicando as consultas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer de migrar** dados antigos ao dividir uma tabela em duas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudança em produção:** dividir tabelas em um banco em uso exige plano de migração, backup e teste. Nunca faça direto em produção.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Considere uma planilha de chamados com as colunas número, solicitante, ramal do solicitante, setor do solicitante e técnicos responsáveis (vários separados por vírgula). Ela quebra duas regras: a coluna de técnicos contém lista (1FN) e ramal e setor dependem do solicitante, não do chamado (3FN). Ao normalizar, nascem as tabelas solicitante, tecnico, chamado e a associativa chamado_tecnico. Se o ramal de alguém mudar, a alteração é feita em uma linha só, e todos os chamados passam a mostrar o dado correto. Consultas que antes eram simples agora usam JOIN, e é justamente esse pequeno custo que se paga em troca de dados confiáveis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: BCNF e além',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **BCNF** (Boyce-Codd) é uma 3FN mais rigorosa: todo determinante precisa ser chave candidata. Casos em que 3FN e BCNF diferem são raros e envolvem várias chaves candidatas sobrepostas. A **4FN** trata dependências multivaloradas (uma pessoa com vários idiomas e vários hobbies independentes em uma só tabela gera combinações inúteis) e a **5FN** trata junções complexas. Na prática, quem domina a 3FN e entende de onde vêm as anomalias já resolve a maioria dos problemas reais.',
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
                ['1FN', 'valores atômicos'],
                ['2FN', 'depende da chave inteira'],
                ['3FN', 'nada além da chave'],
                ['Anomalias', 'atualização, inserção e exclusão'],
                ['Desnormalizar', 'só com motivo e medição'],
                ['Meta prática', 'chegar à 3FN'],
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
                ['Qual o objetivo da normalização?', 'guardar cada fato uma só vez'],
                ['O que a 1FN proíbe?', 'listas e grupos repetidos em uma coluna'],
                [
                  'O que é dependência transitiva?',
                  'atributo que depende de outro atributo comum, não da chave',
                ],
                ['Quando desnormalizar?', 'em análise e relatórios, ou com ganho medido'],
                [
                  'Por que copiar o preço no item do pedido?',
                  'para preservar o histórico da venda',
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
                'Próxima aula: **Chaves e integridade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
