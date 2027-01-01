import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m03.a05',
  resumo:
    'Prompts para código: descrever a tarefa, linguagem e versão, entradas e saídas, exemplos, restrições, testes, revisão, explicar o código, depuração com mensagem de erro, segurança, não colar segredos',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Assistente de programação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos de IA ajudam a **escrever, explicar, revisar e depurar código**. Os princípios dos prompts valem aqui, com cuidados extras: código precisa de **linguagem, versão, entradas, saídas e restrições** claras, e o resultado precisa ser **executado e testado**. Código gerado **não é código confiável por padrão**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Uso', 'Exemplo de pedido'],
              linhas: [
                [
                  'Gerar',
                  '"Escreva uma função em Python que valide CPF fictício (somente formato)."',
                ],
                ['Explicar', '"Explique linha a linha este trecho para um iniciante."'],
                ['Revisar', '"Aponte bugs e melhorias de legibilidade."'],
                ['Depurar', '"Este erro aparece ao rodar; quais as causas prováveis?"'],
                ['Testar', '"Escreva casos de teste para esta função."'],
              ],
              legenda: 'Defina sempre **linguagem, versão e contexto**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Trabalhar com um **colega júnior muito rápido**: produz rascunhos em segundos, mas você é quem **revisa, testa e assume a responsabilidade** pelo resultado.',
            },
          ],
        },
        {
          titulo: 'O que informar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Informe a **linguagem e a versão**, o **objetivo**, as **entradas e saídas** esperadas com exemplos, o **ambiente** (biblioteca, framework) e as **restrições** (sem dependências externas, desempenho, estilo do projeto).',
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
          titulo: 'Um bom pedido de código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Escreva uma função em Python 3.12 chamada total_com_desconto.\nEntrada: lista de preços (números) e percentual de desconto (0 a 100).\nSaída: total arredondado para 2 casas.\nRegras: levantar ValueError se o percentual estiver fora de 0 a 100.\nSem bibliotecas externas. Inclua 3 testes simples.\n\nExemplo: total_com_desconto([10, 20], 10) -> 27.0',
              legenda: 'O exemplo final serve de **especificação** e de **teste**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def total_com_desconto(precos, percentual):\n    if percentual < 0 or percentual > 100:\n        raise ValueError("percentual fora do intervalo")\n    total = sum(precos) * (1 - percentual / 100)\n    return round(total, 2)\n\nprint(total_com_desconto([10, 20], 10))',
              legenda:
                'Uma resposta assim é um **ponto de partida**: rode, teste casos extremos e revise antes de usar.',
            },
          ],
        },
        {
          titulo: 'Depuração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao pedir ajuda com um erro, forneça a **mensagem completa**, o **trecho relevante**, o que você esperava e o que ocorreu, e o que já tentou. Peça **hipóteses ordenadas** e **como verificar cada uma**, em vez de pedir só "a correção". Isso ensina e evita correções que escondem o problema.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Peça também **testes** que reproduzam o problema. Um teste que falha antes e passa depois é a melhor prova de que a correção funcionou.',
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
          titulo: 'Fluxo seguro com código gerado',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Especifique',
                  texto: 'Linguagem, versão, entradas, saídas, restrições e exemplos.',
                },
                { titulo: 'Leia o código', texto: 'Entenda cada parte antes de usar.' },
                { titulo: 'Execute com testes', texto: 'Casos normais, limites e erros.' },
                {
                  titulo: 'Revise segurança',
                  texto: 'Entradas externas, senhas, permissões, dependências.',
                },
                {
                  titulo: 'Registre e versione',
                  texto: 'Commit com mensagem clara e revisão de outra pessoa quando possível.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Pedido de depuração (fictício):\nLinguagem: JavaScript (Node 20)\nErro: "TypeError: cannot read properties of undefined (reading \'nome\')"\nTrecho: console.log(usuarios[3].nome)\nEsperado: imprimir o nome do quarto usuário\nJá tentei: conferir o nome do campo\n\nPeça: liste 3 causas prováveis e como verificar cada uma.',
              legenda:
                'Um pedido bem montado leva a **hipóteses verificáveis**, não a um palpite solto.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva um pedido de função com **entradas, saídas, restrições e um exemplo**.',
                'Monte um pedido de **depuração** com mensagem de erro, trecho e expectativa.',
                'Peça **três testes** para uma função que você já tem.',
                'Liste **cinco itens** de revisão de segurança para código gerado.',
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
                '**Usar sem entender**: você fica responsável por um código que não sabe explicar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Bibliotecas ou funções inexistentes**: o modelo pode inventar nomes; confira na documentação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Colar segredos** (senhas, chaves, tokens) ou dados reais em prompts.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vulnerabilidades**: código gerado pode ter falhas (entrada sem validação, consultas montadas por concatenação).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Respeite **licenças** e políticas da empresa sobre uso de IA e sobre enviar código interno a serviços externos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o código gerado falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo gera código **provável**, e não necessariamente **correto**. Ele pode misturar versões de bibliotecas, esquecer casos de borda ou produzir algo que "parece certo" mas tem um erro sutil. Quanto mais específica a tarefa e mais claros os exemplos, melhor o resultado, mas a verificação continua sendo indispensável. Execução de testes, análise estática e revisão por pares formam a **rede de proteção**. Em tarefas grandes, divida em funções pequenas, gere e teste uma por vez, e mantenha você o controle da arquitetura.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Código gerado por IA é confiável?** Só depois de revisado e testado.',
                '**O que informar no pedido?** Linguagem, versão, entradas, saídas e restrições.',
                '**O que evitar colar?** Segredos e dados reais.',
                '**Como depurar com IA?** Mensagem de erro, trecho, expectativa e hipóteses verificáveis.',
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
                'Equipes de software adotam assistentes de código com **regras claras**: o que pode ser enviado, como registrar o uso, quem revisa e como tratar licenças. O ganho de produtividade é real em **tarefas repetitivas**, **testes** e **explicações**, mas exige disciplina de revisão. Uma boa prática é pedir ao assistente **explicações e testes** junto com o código, e tratar tudo como uma contribuição de terceiros que passa pelo mesmo processo de revisão que qualquer outra. Nunca use código gerado em sistemas críticos sem análise humana cuidadosa. Por fim, combine com a equipe um **checklist de revisão** para código gerado: a função faz o que foi pedido, trata entradas inválidas, tem testes, não expõe segredos, usa apenas dependências aprovadas e está documentada. Um checklist curto, aplicado sempre, vale mais do que uma revisão longa feita só de vez em quando.',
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
                ['Pedido', 'linguagem, versão, entradas, saídas, restrições'],
                ['Exemplo', 'serve de especificação e de teste'],
                ['Depuração', 'erro completo, trecho e hipóteses verificáveis'],
                ['Segurança', 'sem segredos; revisar vulnerabilidades'],
                ['Responsabilidade', 'sua, não do modelo'],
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
                ['Posso colar minha chave de API?', 'não'],
                ['O código gerado precisa de teste?', 'sim'],
                ['O modelo pode inventar funções?', 'sim, confira a documentação'],
                ['Quem revisa?', 'você e a equipe'],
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
                'Próxima aula: **Avaliação de prompts**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
