import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'matematica.m01.a05',
  resumo:
    'Como uma máquina aprende: a derivada como inclinação, o gradiente que aponta a subida mais íngreme e o gradiente descendente, que desce até o menor erro.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Aprender é reduzir o erro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Treinar um modelo de IA é, em essência, **ajustar números (pesos)** para que o **erro** fique o menor possível. O erro é medido por uma função, chamada **função de perda**. Como saber para que lado mexer cada peso? Com a **derivada**, que diz como a função muda quando mexemos um pouco em um número.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine estar vendado no alto de uma montanha e querer chegar ao vale. Você sente com o pé a **inclinação** do chão e dá um passo **para baixo**. Repetindo isso muitas vezes, chega ao fundo. Esse é o **gradiente descendente**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Derivada',
                  texto: 'Taxa de variação (inclinação) da função em um ponto.',
                },
                {
                  termo: 'Gradiente',
                  texto:
                    'Vetor com as derivadas em relação a cada variável; aponta para onde a função mais cresce.',
                },
                { termo: 'Taxa de aprendizado', texto: 'O tamanho do passo dado a cada iteração.' },
                { termo: 'Mínimo', texto: 'O ponto onde a função é a menor possível.' },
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
          titulo: 'Derivada como inclinação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                "A derivada de f em x, escrita f'(x), é o quanto f muda por unidade de x **naquele ponto**. Se for **positiva**, f está subindo; se for **negativa**, descendo; se for **zero**, está plana (possível máximo ou mínimo).",
            },
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'Derivada', 'Em x = 3'],
              linhas: [
                ['f(x) = x²', '2x', '6 (subindo)'],
                ['f(x) = x³', '3x²', '27'],
                ['f(x) = 5x + 2', '5', '5 (reta de inclinação constante)'],
                ['f(x) = (x - 3)²', '2(x - 3)', '0 (é o mínimo)'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                "Você pode **aproximar** a derivada numericamente sem fórmula: f'(x) ≈ (f(x + h) - f(x)) ÷ h, com h bem pequeno (por exemplo, 0,0001). É o que ferramentas de teste fazem para checar derivadas.",
            },
          ],
        },
        {
          titulo: 'O algoritmo do gradiente descendente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Comece em um ponto qualquer', texto: 'Por exemplo, x = 5.' },
                { titulo: 'Calcule a derivada', texto: 'Mostra a direção da subida.' },
                {
                  titulo: 'Dê um passo contrário',
                  texto: 'x_novo = x - taxa × derivada. O sinal de menos faz descer.',
                },
                {
                  titulo: 'Repita',
                  texto: 'Até a derivada ficar quase zero ou até um número máximo de passos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'x <- 5\ntaxa <- 0.1\npara passo de 1 ate 30 faca\n  derivada <- 2 * x\n  x <- x - taxa * derivada\nfimpara',
              legenda: 'Minimiza f(x) = x². A cada passo, x é multiplicado por 0,8 (1 - 0,1 × 2).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passo', 'x', 'f(x) = x²'],
              linhas: [
                ['0', '5', '25'],
                ['1', '4', '16'],
                ['2', '3,2', '10,24'],
                ['3', '2,56', '6,55'],
                ['30', '≈ 0,006', '≈ 0,00004'],
              ],
              legenda: 'x vai se aproximando de 0, o mínimo da função.',
            },
          ],
        },
        {
          titulo: 'Mais de uma variável: o gradiente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos têm milhões de pesos. O **gradiente** é o vetor com a derivada em relação a cada peso. O passo é o mesmo, aplicado a todos de uma vez: **pesos_novos = pesos - taxa × gradiente**. Em redes neurais, o gradiente é calculado de forma eficiente pelo algoritmo de **retropropagação** (*backpropagation*), que usa a regra da cadeia.',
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
          titulo: 'Em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function gradienteDescendente(derivada, x0, taxa, passos) {\n  let x = x0;\n  for (let i = 0; i < passos; i++) x -= taxa * derivada(x);\n  return x;\n}\n// minimizar f(x) = (x - 3)^2, derivada 2(x - 3)\nconsole.log(gradienteDescendente((x) => 2 * (x - 3), 10, 0.1, 100)); // ~3',
              legenda:
                'Passando outra função derivada, o mesmo código minimiza qualquer função suave.',
            },
          ],
        },
        {
          titulo: 'A taxa de aprendizado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Taxa (em f(x) = x², começando em x = 5)', 'O que acontece'],
              linhas: [
                ['0,01', 'converge, mas muito devagar (x × 0,98 a cada passo)'],
                ['0,1', 'converge bem (x × 0,8)'],
                ['0,5', 'chega ao mínimo em um passo (x × 0)'],
                ['1,1', '**diverge**: x × (1 - 2,2) = x × (-1,2) cresce em módulo e oscila'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A taxa é o hiperparâmetro mais delicado: pequena demais desperdiça tempo; grande demais ultrapassa o vale e o erro explode. Na prática, usa-se uma taxa que diminui ao longo do treino, ou otimizadores como o Adam.',
            },
          ],
        },
        {
          titulo: 'Exemplo real: ajustar uma reta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dados (x, y): (1, 2), (2, 4), (3, 6). Queremos y = w·x. O erro é a média de (w·x - y)². Começando em w = 0 e usando gradiente descendente, w converge para 2, a inclinação que descreve os dados. É uma **regressão linear**, e é exatamente o mesmo processo que treina redes gigantes, só que com muito mais pesos.',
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
                '**Sinal trocado.** Somar o gradiente em vez de subtrair leva a **subir** em vez de descer (maximiza o erro).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Taxa de aprendizado inadequada.** Se o erro cresce ou vira NaN (não é número), a taxa provavelmente está alta demais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Parar cedo ou tarde demais.** Cedo: o modelo não aprendeu. Tarde: decorou os dados de treino (sobreajuste) e erra em dados novos. Monitore também um conjunto de validação.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Funções complexas têm **mínimos locais** (vales que não são o mais fundo) e **platôs** (regiões planas). O gradiente descendente pode ficar preso. Variações como o gradiente estocástico (SGD) com ruído ajudam a escapar.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Normalize os dados de entrada: facilita a descida.',
                'Registre a perda a cada época e veja a curva: ela deve cair.',
                'Comece com taxas pequenas (0,001 a 0,1) e ajuste.',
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
                ['Derivada', 'inclinação da função no ponto'],
                ['Gradiente', 'derivadas de todas as variáveis; aponta a subida'],
                ['Regra de atualização', 'x = x - taxa × derivada'],
                ['Taxa de aprendizado', 'tamanho do passo'],
                ['Perda', 'mede o erro do modelo'],
                ['Retropropagação', 'calcula o gradiente nas redes'],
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
                ['Derivada de x² em x = 4?', '8'],
                ['Se a derivada é positiva, mexo x para onde?', 'para menos (diminuo x)'],
                ['Por que há sinal de menos na atualização?', 'para descer, contra o gradiente'],
                ['O que acontece com taxa muito grande?', 'diverge ou oscila'],
                ['Para que serve a retropropagação?', 'calcular gradientes em redes neurais'],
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
                'Faça os exercícios e o laboratório de gradiente.',
                'Você concluiu a teoria de **Matemática**. Próxima disciplina: **Python**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
