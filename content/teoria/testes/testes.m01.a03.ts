import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'testes.m01.a03',
  resumo:
    'Casos de teste e técnicas de caixa-preta: pré-condição, passos, dados, resultado esperado, roteiro de teste, massa de dados, rastreabilidade, partição de equivalência, valor limite, tabela de decisão, transição de estado, LGPD',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é um bom caso de teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **caso de teste** é uma instrução para checar **uma** regra do sistema. Ele precisa ser entendido e executado por outra pessoa, no mesmo resultado. Os elementos essenciais são: **identificador**, **requisito relacionado**, **pré-condição**, **passos**, **dados de entrada** e **resultado esperado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O caso de teste é como uma **receita**: quem segue os passos com os mesmos ingredientes deve chegar ao mesmo prato. Se a receita é vaga, cada cozinheiro faz um prato diferente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Campo', 'Para que serve', 'Exemplo'],
              linhas: [
                ['ID e requisito', 'rastrear e medir cobertura', 'CT-014 / RF-03'],
                ['Pré-condição', 'o que precisa estar pronto', 'cliente cadastrado e logado'],
                ['Passos', 'repetir a execução', 'abrir, informar, confirmar'],
                ['Dados', 'a entrada usada', 'idade = 17'],
                ['Resultado esperado', 'decidir passou ou falhou', 'mensagem de idade mínima'],
              ],
              legenda:
                'Defina o **esperado antes** de executar, para não "ajustar" a expectativa ao que o sistema fez.',
            },
          ],
        },
        {
          titulo: 'Roteiro e massa de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **roteiro** agrupa casos numa sequência lógica, como "criar pedido, alterar, cancelar". A **massa de dados** é o conjunto de registros usados na execução. Ela deve ser **controlada**, **repetível** e, por causa da **LGPD**, **fictícia ou anonimizada**.',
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
          titulo: 'Técnicas de caixa-preta',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como funciona', 'Quando usar'],
              linhas: [
                [
                  'Partição de equivalência',
                  'divide entradas em grupos tratados igual e testa um por grupo',
                  'campos com faixas e categorias',
                ],
                ['Valor limite', 'testa as bordas de cada grupo', 'intervalos numéricos e datas'],
                [
                  'Tabela de decisão',
                  'combina condições e ações',
                  'regras de negócio com várias condições',
                ],
                [
                  'Transição de estado',
                  'segue estados, eventos e ações',
                  'fluxos como pedido novo, pago, enviado',
                ],
              ],
              legenda:
                'Use **mais de uma técnica** juntas: a partição escolhe os grupos e o valor limite reforça as bordas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function valoresLimite(min, max) {\n  return [min - 1, min, max, max + 1];\n}\nfunction valida(idade) {\n  return idade >= 18 && idade <= 65;\n}\nfor (const v of valoresLimite(18, 65)) {\n  console.log("idade " + v + " -> " + (valida(v) ? "aceita" : "recusada"));\n}',
              legenda:
                'Os valores **17, 18, 65 e 66** revelam erros clássicos como `>` no lugar de `>=`.',
            },
          ],
        },
        {
          titulo: 'Tabela de decisão em miniatura',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Cliente ativo', 'Compra acima de R$ 200', 'Ação esperada'],
              linhas: [
                ['Sim', 'Sim', 'Frete grátis e 5% de desconto'],
                ['Sim', 'Não', 'Frete normal'],
                ['Não', 'Sim', 'Pedir ativação do cadastro'],
                ['Não', 'Não', 'Pedir ativação do cadastro'],
              ],
              legenda:
                'Cada linha vira um caso de teste. Regras com **n** condições têm até **2ⁿ** combinações.',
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
          titulo: 'Do requisito ao caso',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Leia o requisito', texto: 'Procure campos, condições e regras.' },
                { titulo: 'Faça a partição', texto: 'Grupos válidos e inválidos.' },
                { titulo: 'Acrescente os limites', texto: 'Bordas e vizinhos de fora.' },
                {
                  titulo: 'Defina o esperado',
                  texto: 'Mensagem, valor ou estado, antes de executar.',
                },
                { titulo: 'Escreva o caso', texto: 'Com ID, passos e dados claros.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'ID: CT-014 (FICTÍCIO)  Requisito: RF-03\nPré-condição: cliente cadastrado e logado\nPassos: 1) abrir "Novo pedido"  2) informar idade 17  3) confirmar\nDados: idade = 17\nEsperado: mensagem "Idade mínima: 18 anos" e pedido não criado',
              legenda: 'Um caso completo cabe em poucas linhas: **clareza** vale mais que tamanho.',
            },
          ],
        },
        {
          titulo: 'Dicas de organização',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Um caso, **uma intenção**.',
                'Casos **independentes**: um não deve depender do resultado do outro.',
                'Nomes descritivos: "Pedido com cupom inválido".',
                'Reaproveite **massa de dados** e documente onde ela fica.',
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Na prática, a **qualidade dos dados de teste** pesa tanto quanto a dos casos: dados que não representam situações reais escondem defeitos. Inclua **clientes com nomes acentuados**, **campos vazios**, **valores máximos**, **datas de virada de mês e ano** e **caracteres especiais**. Guarde a massa no repositório da equipe, com instruções para restaurá-la, para que qualquer pessoa reproduza o cenário em minutos.',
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
              texto: '**Esperado vago**: "deve funcionar" não permite concluir nada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar só o caminho feliz** e esquecer vazios, negativos e limites.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Casos gigantes** que verificam dez coisas de uma vez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Copiar dados reais de produção** sem anonimizar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se um caso falha, o defeito pode estar no **caso** (esperado errado) e não só no sistema: revise os dois.',
            },
          ],
        },
        {
          titulo: 'Por dentro: valor limite de dois e de três valores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **valor limite de 2 valores** testa o limite e o vizinho imediatamente fora da faixa (por exemplo, 17 e 18). O de **3 valores** também testa o vizinho de dentro (18, 19 e 17). O segundo tem mais casos e detecta melhor alguns erros; a escolha depende do **risco** e do **tempo** disponível. Em ambos, é essencial conhecer a **precisão** do campo (inteiros, centavos, datas).',
            },
          ],
        },
        {
          titulo: 'Exemplos para treinar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Campo de **quantidade** que aceita de 1 a 99: teste 0, 1, 99 e 100, além de vazio e texto.',
                'Campo de **e-mail**: válido, sem arroba, sem domínio, com espaços, muito longo.',
                'Campo de **data de nascimento**: data futura, hoje, ano bissexto e formato inválido.',
                'Regra de **desconto por faixa de valor**: teste cada faixa e os valores exatos nos limites.',
                'Para cada exemplo, escreva o **esperado** antes de executar e ligue o caso a um requisito.',
              ],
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
                ['Caso de teste', 'ID, pré-condição, passos, dados, esperado'],
                ['Partição', 'um valor por grupo equivalente'],
                ['Valor limite', 'bordas e vizinhos'],
                ['Massa de dados', 'fictícia ou anonimizada'],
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
                ['Quais os valores limite de 18 a 65?', '17, 18, 65 e 66'],
                ['Quando usar tabela de decisão?', 'regras com várias condições combinadas'],
                ['Quando definir o esperado?', 'antes de executar'],
                ['Por que anonimizar dados?', 'LGPD e privacidade'],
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
                'Próxima aula: **Automação de testes e TestComplete**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
