import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m01.a03',
  resumo:
    'Como um circuito "decide" algo usando só eletricidade: portas lógicas, tabelas-verdade e o caminho até somar números e guardar um bit.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Decidir com eletricidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **porta lógica** é um pequeno circuito que recebe um ou dois sinais (0 ou 1) e entrega um resultado conforme uma regra. Combinando milhões delas, constrói-se tudo: somadores, memórias e processadores inteiros. Esta aula mostra as portas básicas e como elas se juntam para fazer contas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Lógica e matemática se encontram no hardware: "verdadeiro" é 1, "falso" é 0. As mesmas regras que você usa em `if (a && b)` num programa existem como circuitos de verdade.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Transistor',
                  texto:
                    'Interruptor microscópico controlado por eletricidade; o tijolo das portas.',
                },
                { termo: 'Porta lógica', texto: 'Circuito que aplica uma regra lógica a bits.' },
                {
                  termo: 'Tabela-verdade',
                  texto: 'Lista de todas as entradas possíveis e da saída de cada uma.',
                },
                {
                  termo: 'Circuito combinacional',
                  texto: 'Saída depende só das entradas atuais (sem memória).',
                },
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
          titulo: 'As portas básicas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Porta', 'Regra em palavras', 'Em programação'],
              linhas: [
                ['NOT (NÃO)', 'inverte: 0 vira 1 e 1 vira 0', '!a'],
                ['AND (E)', 'saída 1 só se todas as entradas forem 1', 'a && b'],
                ['OR (OU)', 'saída 1 se pelo menos uma entrada for 1', 'a || b'],
                [
                  'XOR (OU exclusivo)',
                  'saída 1 se as entradas forem diferentes',
                  'a !== b (para booleanos)',
                ],
                ['NAND', 'NÃO-E: o contrário do AND', '!(a && b)'],
                ['NOR', 'NÃO-OU: o contrário do OR', '!(a || b)'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['A', 'B', 'AND', 'OR', 'XOR', 'NAND'],
              linhas: [
                ['0', '0', '0', '0', '0', '1'],
                ['0', '1', '0', '1', '1', '1'],
                ['1', '0', '0', '1', '1', '1'],
                ['1', '1', '1', '1', '0', '0'],
              ],
              legenda: 'Tabela-verdade das portas de duas entradas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Decore assim: AND é "todo mundo precisa"; OR é "qualquer um serve"; XOR é "só um dos dois, nunca ambos".',
            },
          ],
        },
        {
          titulo: 'Universalidade da porta NAND',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Curiosidade com consequência prática: **só com portas NAND** é possível construir todas as outras (NOT, AND, OR...). Por isso fabricantes podem produzir chips usando poucos tipos de bloco repetidos milhões de vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'NOT a = a NAND a. Se as duas entradas da NAND forem o mesmo sinal, ela só inverte. A partir do NOT e do NAND, obtém-se AND (NAND seguido de NOT) e OR (NAND das entradas invertidas).',
            },
          ],
        },
        {
          titulo: 'Lendo e montando expressões lógicas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Qualquer regra do dia a dia pode virar uma expressão com portas. Exemplo: um alarme só dispara se **o sistema estiver armado** E (**a porta abrir** OU **a janela abrir**). Em símbolos: armado AND (porta OR janela). Para conferir se a regra está certa, monte a tabela-verdade com todas as combinações das três entradas (8 linhas) e veja a saída de cada uma.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['armado', 'porta', 'janela', 'alarme'],
              linhas: [
                ['0', '1', '0', '0'],
                ['1', '0', '0', '0'],
                ['1', '1', '0', '1'],
                ['1', '0', '1', '1'],
                ['1', '1', '1', '1'],
              ],
              legenda:
                'Cinco das oito combinações: o alarme só toca quando está armado e algo abriu.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Com 3 entradas existem 2 elevado a 3 = 8 combinações; com 10 entradas, 1.024. A tabela-verdade completa só é prática para poucos sinais, e por isso projetistas dividem circuitos grandes em blocos pequenos e testados.',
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
          titulo: 'Somando um bit: o meio-somador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Some dois bits A e B. Há quatro casos: 0+0=0, 0+1=1, 1+0=1 e 1+1=10 (zero, "vai um"). Observe: o dígito da **soma** é um XOR, e o "vai um" (carry) é um AND.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['A', 'B', 'Soma (XOR)', 'Vai um (AND)'],
              linhas: [
                ['0', '0', '0', '0'],
                ['0', '1', '1', '0'],
                ['1', '0', '1', '0'],
                ['1', '1', '0', '1'],
              ],
              legenda: 'Um meio-somador usa 1 porta XOR e 1 porta AND.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Ligando vários somadores em fila (cada um recebe o "vai um" do anterior) soma-se um número de 8, 32 ou 64 bits. É assim que a unidade de aritmética do processador faz contas.',
            },
          ],
        },
        {
          titulo: 'Do circuito ao programa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const e = (a, b) => a && b;\nconst ou = (a, b) => a || b;\nconst xor = (a, b) => a !== b;\n\nfunction meioSomador(a, b) {\n  return { soma: xor(a, b), vaiUm: e(a, b) };\n}\nconsole.log(meioSomador(true, true)); // { soma: false, vaiUm: true }  => 1 + 1 = 10',
              legenda: 'A mesma lógica do circuito, escrita como funções.',
            },
          ],
        },
        {
          titulo: 'Guardando um bit: a ideia da memória',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Até aqui os circuitos "esquecem" tudo quando a entrada muda. Para lembrar, liga-se a saída de portas de volta à entrada, formando um **latch** ou **flip-flop**: um circuito que mantém o último valor gravado. Milhões deles formam registradores e a memória rápida do processador. Esse é o salto entre circuitos **combinacionais** (sem memória) e **sequenciais** (com memória).',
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
          titulo: 'Onde as pessoas se confundem',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir OR com XOR.** No português "ou" costuma ser exclusivo ("café ou chá"), mas o OR do computador também aceita os dois (1 OR 1 = 1). Para "um ou outro, não ambos", use XOR.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a ordem de avaliação.** Em expressões, NOT é aplicado antes de AND, e AND antes de OR. Use parênteses para deixar claro: (a AND b) OR c.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Na programação existe o **curto-circuito**: em `a && b`, se `a` já for falso, `b` nem é avaliado. Isso é uma regra da linguagem, não da porta física, e pode esconder efeitos colaterais.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Para entender um circuito, **monte a tabela-verdade** passo a passo, coluna por coluna.',
                'Nomeie sinais intermediários: "estaChovendo AND temGuardaChuva" é mais legível que expressões longas.',
                'Teste todos os casos de entrada: com poucos bits, dá para cobrir todas as combinações.',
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
                ['NOT', 'inverte'],
                ['AND', '1 só se todos forem 1'],
                ['OR', '1 se algum for 1'],
                ['XOR', '1 se forem diferentes'],
                ['NAND', 'universal: constrói todas as outras'],
                ['Meio-somador', 'soma = XOR; vai um = AND'],
                ['Flip-flop', 'circuito que guarda 1 bit'],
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
                ['1 XOR 1 = ?', '0'],
                ['1 NAND 1 = ?', '0'],
                ['Como obter NOT usando NAND?', 'ligar as duas entradas no mesmo sinal'],
                ['Qual porta gera o "vai um"?', 'AND'],
                [
                  'O que diferencia circuito sequencial de combinacional?',
                  'o sequencial tem memória',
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
                'Faça os exercícios e o laboratório de portas lógicas.',
                'Próxima aula: **CPU e memória**, onde essas portas se organizam para executar programas.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
