import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ml-python.m01.a04',
  resumo:
    'Classificação e métricas: matriz de confusão, verdadeiro positivo, falso positivo, falso negativo, verdadeiro negativo, acurácia, precisão, revocação, F1, classes desbalanceadas, limiar, custo dos erros',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Classificar e medir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em **classificação**, o modelo escolhe uma **categoria**: spam ou não spam, fraude ou normal, doente ou saudável. Para saber se ele é bom, não basta contar os acertos: é preciso olhar **que tipos de erro** ele comete, porque eles têm **custos diferentes**. Deixar passar uma fraude é diferente de bloquear um cliente honesto.',
            },
            {
              tipo: 'texto',
              texto:
                'A ferramenta básica é a **matriz de confusão**, que cruza o que **realmente era** com o que o modelo **previu** em uma classe de interesse (a "positiva").',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Previu positivo', 'Previu negativo'],
              linhas: [
                ['Era positivo', 'VP (verdadeiro positivo)', 'FN (falso negativo)'],
                ['Era negativo', 'FP (falso positivo)', 'VN (verdadeiro negativo)'],
              ],
              legenda: 'Os acertos ficam na **diagonal**: VP e VN. Os erros são FP e FN.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **detector de fumaça**: FP é o alarme falso ao fazer torradas; FN é não tocar durante um incêndio real. Os dois são erros, mas com gravidades bem diferentes.',
            },
          ],
        },
        {
          titulo: 'Exemplo numérico',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em 4 casos, os valores reais são `[1, 0, 1, 1]` e as previsões `[1, 1, 1, 0]`. Há **2 VP**, **1 FP**, **1 FN** e **0 VN**. Com isso: **acurácia = 2/4 = 0,5**, **precisão = 2/3** e **revocação = 2/3**.',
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
          titulo: 'As métricas principais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Fórmula', 'Pergunta que responde'],
              linhas: [
                ['Acurácia', '(VP + VN) / total', 'quantas previsões estavam certas?'],
                ['Precisão', 'VP / (VP + FP)', 'dos que marquei como positivos, quantos eram?'],
                ['Revocação (recall)', 'VP / (VP + FN)', 'dos positivos reais, quantos encontrei?'],
                ['F1', '2·P·R / (P + R)', 'equilíbrio entre precisão e revocação'],
              ],
              legenda: 'Escolha a métrica conforme o **custo dos erros**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'reais = [1, 0, 1, 1]\nprev  = [1, 1, 1, 0]\nvp = sum(1 for r, p in zip(reais, prev) if r == 1 and p == 1)\nfp = sum(1 for r, p in zip(reais, prev) if r == 0 and p == 1)\nfn = sum(1 for r, p in zip(reais, prev) if r == 1 and p == 0)\nprint(vp / (vp + fp))   # precisao\nprint(vp / (vp + fn))   # revocacao',
              legenda: 'Os dois resultados são **0,667**, porque há um FP e um FN para dois VP.',
            },
          ],
        },
        {
          titulo: 'O engano da acurácia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se em 1000 exames apenas 10 são de pessoas doentes, um "modelo" que **sempre responde saudável** acerta 990 e tem **acurácia de 99%**, mas sua **revocação é zero**: não encontra nenhum doente. Em **classes desbalanceadas**, a acurácia engana; precisão, revocação e F1 contam a história real.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Acurácia alta em dados desbalanceados pode significar **modelo inútil**. Sempre olhe a matriz de confusão.',
            },
          ],
        },
        {
          titulo: 'Limiar de decisão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos modelos produzem uma **probabilidade** e o usuário escolhe um **limiar** (por exemplo, 0,5) para decidir. **Baixar o limiar** aumenta a revocação (acha mais positivos) e reduz a precisão (mais falsos alarmes). **Subir o limiar** faz o contrário. É um controle para ajustar o modelo ao **custo dos erros** do problema.',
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
          titulo: 'Escolhendo a métrica certa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o que é positivo', texto: 'Fraude, doença, spam, defeito.' },
                { titulo: 'Liste os custos', texto: 'Qual erro é mais caro: FP ou FN?' },
                {
                  titulo: 'Escolha a métrica',
                  texto:
                    'Revocação se perder um positivo custa caro; precisão se alarme falso custa caro.',
                },
                { titulo: 'Calcule na validação', texto: 'Use dados que o modelo não viu.' },
                { titulo: 'Ajuste o limiar', texto: 'Até chegar ao equilíbrio desejado.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def metricas(reais, prev):\n    vp = sum(1 for r, p in zip(reais, prev) if r == 1 and p == 1)\n    fp = sum(1 for r, p in zip(reais, prev) if r == 0 and p == 1)\n    fn = sum(1 for r, p in zip(reais, prev) if r == 1 and p == 0)\n    prec = vp / (vp + fp) if vp + fp else 0\n    rec = vp / (vp + fn) if vp + fn else 0\n    return prec, rec\n\nprint(metricas([1, 0, 1, 1], [1, 1, 1, 0]))',
              legenda:
                'A proteção contra **divisão por zero** evita erros quando o modelo não prevê nenhum positivo.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Monte a **matriz de confusão** para reais [1,1,0,0,1] e previsões [1,0,0,1,1].',
                'Em um filtro de spam, qual é pior: **FP ou FN**? E em um teste de doença grave?',
                'Calcule **acurácia, precisão e revocação** para VP=8, FP=2, FN=4, VN=86.',
                'Explique o que acontece com precisão e revocação ao **baixar o limiar**.',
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
              texto: '**Confiar só na acurácia** em classes desbalanceadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar métricas de conjuntos diferentes** sem perceber que a proporção de positivos muda.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer a divisão por zero** ao calcular precisão ou revocação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher o limiar no conjunto de teste**: faça a escolha na validação.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Precisão e revocação têm um compromisso**: melhorar uma costuma piorar a outra. Escolha com base no negócio, não só no número.',
            },
          ],
        },
        {
          titulo: 'Por dentro: curvas e médias entre classes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **curva ROC** mostra a taxa de verdadeiros positivos contra a taxa de falsos positivos para todos os limiares possíveis, e a área sob ela (**AUC**) resume a capacidade de separar as classes. A **curva precisão-revocação** é mais informativa com classes muito desbalanceadas. Quando há mais de duas classes, calcula-se a métrica por classe e depois se tira uma **média**: **macro** (cada classe pesa igual) ou **ponderada** (cada classe pesa conforme sua frequência).',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é precisão?** Dos positivos previstos, quantos eram de fato positivos.',
                '**O que é revocação?** Dos positivos reais, quantos o modelo encontrou.',
                '**Por que a acurácia engana?** Em dados desbalanceados um modelo inútil pode ter acurácia alta.',
                '**O que é F1?** A média harmônica entre precisão e revocação.',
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
                'Ao apresentar um modelo à área de negócio, é mais eficaz falar em **consequências**: "de cada 100 alertas, 80 são reais; e detectamos 70% das ocorrências". Isso traduz as métricas em decisões. Muitas empresas definem uma **meta mínima de revocação** para o caso crítico e otimizam a precisão dentro dela. Monitorar as métricas **depois** de colocar o modelo em produção também é essencial, pois os dados mudam com o tempo.',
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
                ['Matriz de confusão', 'VP, FP, FN e VN'],
                ['Acurácia', '(VP + VN) / total'],
                ['Precisão', 'VP / (VP + FP)'],
                ['Revocação', 'VP / (VP + FN)'],
                ['F1', 'média harmônica de precisão e revocação'],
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
                ['Quando priorizar revocação?', 'quando perder um positivo custa caro'],
                ['Quando priorizar precisão?', 'quando alarme falso custa caro'],
                ['Baixar o limiar faz o quê?', 'aumenta a revocação e reduz a precisão'],
                ['Por que cuidado com desbalanceamento?', 'a acurácia pode enganar'],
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
                'Próxima aula: **Agrupamento (k-means): aprender sem rótulos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
