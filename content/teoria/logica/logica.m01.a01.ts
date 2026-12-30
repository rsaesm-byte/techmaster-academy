import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m01.a01',
  resumo:
    'Antes de programar, é preciso pensar em passos. Veja o que é um algoritmo, quais características ele precisa ter, como decompor problemas e como representá-los em texto e em fluxograma.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é um algoritmo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **algoritmo** é uma sequência **finita** e **ordenada** de passos **claros** que leva de uma situação inicial (entrada) a um resultado desejado (saída). Você já usa algoritmos o tempo todo: a receita de bolo, o passo a passo para trocar um pneu, o caminho ensinado a um motorista. A diferença na computação é que o executor, o computador, faz **exatamente** o que está escrito, sem adivinhar nada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Programar é, antes de escrever código, **pensar em passos**. A linguagem (Python, Java, JavaScript...) é só a forma de escrever o algoritmo para a máquina entender. Quem domina algoritmos aprende qualquer linguagem mais rápido.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Entrada',
                  texto:
                    'Os dados que o algoritmo recebe para trabalhar (ingredientes, números, um nome).',
                },
                {
                  termo: 'Processamento',
                  texto: 'Os passos que transformam a entrada (misturar, calcular, comparar).',
                },
                {
                  termo: 'Saída',
                  texto: 'O resultado produzido (o bolo, a média, uma mensagem na tela).',
                },
                { termo: 'Executor', texto: 'Quem segue os passos: uma pessoa ou um computador.' },
              ],
            },
          ],
        },
        {
          titulo: 'Por que a precisão importa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pessoas completam instruções vagas com bom senso: "adicione sal a gosto". O computador não tem gosto nem bom senso. Para ele, cada passo precisa ser **não ambíguo** (só uma interpretação possível) e **executável** (algo que ele realmente sabe fazer).',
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
          titulo: 'As cinco características de um bom algoritmo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Significa', 'Contraexemplo'],
              linhas: [
                [
                  'Finitude',
                  'termina depois de um número finito de passos',
                  '"Repita para sempre"',
                ],
                ['Clareza', 'cada passo tem um só sentido', '"Misture bem"'],
                [
                  'Ordem',
                  'a sequência está definida',
                  'passos fora de lugar (assar antes de misturar)',
                ],
                [
                  'Entrada e saída',
                  'recebe dados e produz um resultado',
                  'um procedimento que nunca entrega nada',
                ],
                ['Eficácia', 'cada passo é realmente executável', '"Adivinhe o número"'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Teste rápido: entregue o seu algoritmo a um colega **sem explicar nada**. Se ele conseguir chegar ao resultado, o texto está claro. Se perguntar "mas como assim?", há ambiguidade.',
            },
          ],
        },
        {
          titulo: 'Formas de representar um algoritmo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Forma', 'Como é', 'Quando usar'],
              linhas: [
                [
                  'Descrição narrativa',
                  'português comum, passo a passo',
                  'primeira ideia, conversa com outras pessoas',
                ],
                ['Fluxograma', 'símbolos e setas', 'visualizar decisões e repetições'],
                [
                  'Pseudocódigo',
                  'texto estruturado, parecido com código',
                  'antes de programar de verdade',
                ],
                ['Linguagem de programação', 'código executável', 'o produto final'],
              ],
              legenda:
                'Neste curso usamos pseudocódigo em português, com palavras como `leia`, `escreva`, `se`, `para`.',
            },
          ],
        },
        {
          titulo: 'Os símbolos básicos do fluxograma',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Símbolo', 'Representa'],
              linhas: [
                ['Oval', 'início ou fim'],
                ['Retângulo', 'um processamento (uma conta, uma atribuição)'],
                ['Paralelogramo', 'entrada ou saída de dados'],
                ['Losango', 'uma decisão, com saídas "sim" e "não"'],
                ['Seta', 'a ordem de execução'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'A palavra "algoritmo" vem do nome do matemático persa **al-Khwarizmi** (século IX), cujos livros difundiram os métodos de cálculo com números indo-arábicos.',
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
          titulo: 'Decompondo um problema',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entenda o problema',
                  texto: 'O que se quer? Qual é a entrada e qual deve ser a saída?',
                },
                {
                  titulo: 'Divida em partes menores',
                  texto:
                    'Um problema grande vira vários pequenos. É a técnica da **decomposição**.',
                },
                {
                  titulo: 'Escreva os passos em ordem',
                  texto: 'Comece em linguagem comum; seja específico.',
                },
                {
                  titulo: 'Teste na mão',
                  texto:
                    'Execute o algoritmo com um caso real, anotando cada passo (teste de mesa).',
                },
                {
                  titulo: 'Corrija e refine',
                  texto: 'Onde travou? Faltou um passo? Há uma ambiguidade?',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo resolvido: média de duas notas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**Entrada:** duas notas. **Saída:** a média e se foi aprovado (média 7 ou mais).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'inicio\n  leia(n1)\n  leia(n2)\n  media <- (n1 + n2) / 2\n  se media >= 7 entao\n    escreva("Aprovado")\n  senao\n    escreva("Não aprovado")\n  fimse\nfimalgoritmo',
              legenda:
                'Entrada nas linhas 2 e 3, processamento na 4, decisão e saída das linhas 5 a 9.',
            },
            {
              tipo: 'texto',
              texto:
                'Teste de mesa com n1 = 8 e n2 = 5: média = 13 ÷ 2 = 6,5. Como 6,5 não é ≥ 7, a saída é "Não aprovado".',
            },
          ],
        },
        {
          titulo: 'Exemplo do dia a dia: preparar um chá',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '1. Ferver 300 mL de água.',
                '2. Colocar um saquinho em uma xícara.',
                '3. Despejar a água na xícara.',
                '4. Esperar 3 minutos.',
                '5. Retirar o saquinho.',
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Note a ordem: inverter os passos 2 e 3 funcionaria, mas inverter 3 e 5 não. Em programação, mudar a ordem muda o resultado.',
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
          titulo: 'Erros de iniciante',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Passos vagos.** "Calcule o resultado" não diz como. Detalhe até que cada passo seja óbvio para quem executa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer um caso.** Um algoritmo que só trata "aprovado" e esquece o "reprovado" falha na metade das situações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Laço sem fim.** Se não há condição para parar, o algoritmo nunca termina e deixa de ser um algoritmo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pular o teste de mesa.** Ler o próprio algoritmo e achar que está certo não basta: execute-o com números reais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Pense nos **casos extremos**: zero, números negativos, lista vazia, texto em branco. É neles que os bugs moram.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes claros a tudo (`media`, `total`), nunca `x` e `y` sem sentido.',
                'Escreva primeiro o que o algoritmo deve fazer, depois como.',
                'Comece pequeno: resolva o caso mais simples e só então generalize.',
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
                ['Algoritmo', 'sequência finita, ordenada e clara de passos'],
                ['Entrada, processamento, saída', 'os três blocos de qualquer algoritmo'],
                ['Representações', 'narrativa, fluxograma, pseudocódigo, código'],
                ['Decomposição', 'dividir o problema em partes menores'],
                ['Teste de mesa', 'executar à mão com valores reais'],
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
                ['Uma receita sem as quantidades é um bom algoritmo?', 'não, falta clareza'],
                ['Qual símbolo do fluxograma representa uma decisão?', 'o losango'],
                ['O que é teste de mesa?', 'executar o algoritmo à mão, anotando os valores'],
                ['"Repita sempre" respeita qual característica?', 'nenhuma: viola a finitude'],
                ['Para que serve decompor um problema?', 'tratá-lo em partes pequenas e simples'],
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
                'Faça os exercícios e o laboratório da aula.',
                'Próxima aula: **variáveis, constantes e tipos**, onde os algoritmos passam a guardar dados.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
