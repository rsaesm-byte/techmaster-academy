import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m01.a03',
  resumo:
    'Avaliando modelos de ML: treino e teste, acurácia, matriz de confusão, verdadeiros e falsos positivos e negativos, precisão, recall, F1, overfitting, underfitting, validação cruzada, vazamento de dados, classes desbalanceadas, AUC, custo dos erros, hiperparâmetros.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Funciona de verdade?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um modelo que acerta tudo nos dados em que **treinou** pode errar muito no mundo real. Por isso, **avalie sempre em dados de teste**, que o modelo **nunca viu**. E escolha **métricas** coerentes com o problema: a **acurácia** (percentual de acertos) pode **enganar**, principalmente quando uma classe é rara. Entram então a **precisão**, o **recall** e o **F1**. Quando o modelo vai muito bem no treino e mal no teste, temos **overfitting**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um aluno que **decorou as respostas da lista de exercícios**: tira 10 na lista e vai mal na prova com questões novas. A **prova** é o conjunto de teste; decorar é o **overfitting**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Pergunta que responde'],
              linhas: [
                ['Acurácia', 'quantos acertos no total?'],
                ['Precisão', 'dos que eu disse "positivo", quantos eram mesmo?'],
                ['Recall', 'dos positivos reais, quantos eu encontrei?'],
                ['F1', 'equilíbrio entre precisão e recall'],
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
          titulo: 'Matriz de confusão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Previsto positivo', 'Previsto negativo'],
              linhas: [
                ['**Real positivo**', 'VP (verdadeiro positivo)', 'FN (falso negativo)'],
                ['**Real negativo**', 'FP (falso positivo)', 'VN (verdadeiro negativo)'],
              ],
            },
            {
              tipo: 'texto',
              texto:
                '**Precisão = VP ÷ (VP + FP)** · **Recall = VP ÷ (VP + FN)** · **Acurácia = (VP + VN) ÷ total** · **F1** é a média harmônica entre precisão e recall.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Métricas a partir de uma matriz de confusão (dados FICTÍCIOS): detector de fraude\nvp, fp, fn, vn = 8, 2, 12, 978      # 20 fraudes reais em 1000 transações\n\nacuracia = (vp + vn) / (vp + fp + fn + vn)\nprecisao = vp / (vp + fp)\nrecall   = vp / (vp + fn)\nf1 = 2 * precisao * recall / (precisao + recall)\n\nprint(f"Acurácia {acuracia:.1%} | Precisão {precisao:.1%} | Recall {recall:.1%} | F1 {f1:.1%}")\n# Um modelo que dissesse "nunca é fraude" teria 98% de acurácia e 0% de recall.',
              legenda:
                '**98,6% de acurácia** parece ótimo, mas o **recall de 40%** mostra que a maioria das fraudes **passa despercebida**.',
            },
          ],
        },
        {
          titulo: 'Precisão ou recall?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Priorize', 'Motivo'],
              linhas: [
                [
                  'triagem de doenças, fraude, segurança',
                  '**recall**',
                  'perder um caso positivo é grave',
                ],
                [
                  'bloquear conta, multar, marcar spam importante',
                  '**precisão**',
                  'falso alarme é caro',
                ],
                ['os dois importam', '**F1** ou curva precisão-recall', 'equilíbrio'],
              ],
              legenda:
                'O equilíbrio depende do **custo de cada tipo de erro**, que é uma decisão de **negócio**.',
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
          titulo: 'Roteiro: avaliar um modelo com honestidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Separe os dados antes de tudo',
                  texto: 'Treino, validação e teste; o teste fica "trancado".',
                },
                {
                  titulo: 'Defina a métrica pelo custo dos erros',
                  texto: 'Recall, precisão ou F1?',
                },
                {
                  titulo: 'Estabeleça uma linha de base',
                  texto: 'O "chute" da classe majoritária e uma regra simples.',
                },
                {
                  titulo: 'Treine e ajuste no treino/validação',
                  texto: 'Hiperparâmetros só com a validação.',
                },
                { titulo: 'Meça uma vez no teste', texto: 'Sem ficar ajustando até "dar bom".' },
                { titulo: 'Olhe a matriz de confusão', texto: 'Que tipo de erro predomina?' },
                { titulo: 'Analise grupos e casos difíceis', texto: 'Desempenho por subgrupos.' },
                { titulo: 'Reavalie com dados novos', texto: 'Depois da publicação.' },
              ],
            },
          ],
        },
        {
          titulo: 'Validação cruzada (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Validação cruzada em 4 partes (dados FICTÍCIOS): média e variação das notas\nnotas = []\ndados = list(range(40))                  # 40 exemplos fictícios\npartes = [dados[i::4] for i in range(4)] # 4 partes de 10\n\nfor i in range(4):\n    teste = partes[i]\n    treino = [x for j, p in enumerate(partes) if j != i for x in p]\n    # aqui entraria o treino/avaliação do modelo; usamos valores fictícios\n    notas.append([0.82, 0.79, 0.85, 0.80][i])\n\nmedia = sum(notas) / len(notas)\nprint("Notas por rodada:", notas, "| média:", round(media, 3))',
              legenda:
                'Em vez de uma divisão só, a **validação cruzada** usa **várias** e mostra **quanto o resultado varia**. Valores fictícios, só para ilustrar o fluxo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em reuniões, a pergunta que mais ajuda é: "**qual o custo de cada tipo de erro?**". Ela troca discussões vagas ("o modelo tem 95%!") por decisões sobre **limiares** e **processos de revisão humana**. Em **auditorias de IA**, também se exige **desempenho por grupos**.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Avaliar nos dados de treino.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só na acurácia** em classes raras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vazamento de dados**: informação do teste entra no treino (ex.: normalizar usando todos os dados).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ajustar o modelo olhando o teste** muitas vezes.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar o desempenho por grupos.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Medir só uma vez, num conjunto pequeno**, sem noção de incerteza.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados de teste precisam representar o mundo real.** Um modelo avaliado com dados de "laboratório" pode falhar com dados de produção (mudança de contexto, sazonalidade, novos perfis).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe celebrou **97% de acurácia** em um modelo de triagem. Ao olhar a matriz, viram que **só 3% dos casos eram graves**, e o modelo **quase nunca os detectava**. Ao **priorizar o recall** e mudar o limiar, passaram a pegar **a maioria dos casos graves**, aceitando mais falsos alarmes **revisados por uma pessoa**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: curvas, limiares e calibração',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos modelos produzem uma **probabilidade**, e um **limiar** (por exemplo, 0,5) a transforma em classe. Mudar o limiar **troca precisão por recall**. A **curva ROC** mostra a taxa de verdadeiros positivos contra a de falsos positivos para todos os limiares, e a **AUC** resume a qualidade (0,5 = chute; 1,0 = perfeito). Para **classes raras**, a **curva precisão-recall** é mais informativa. A **calibração** verifica se "80% de probabilidade" significa mesmo 80% de acerto. Em **regressão**, usam-se **MAE**, **RMSE** e **R²**. A **validação cruzada estratificada** mantém as proporções das classes. O **teste A/B** compara modelos em produção. **Intervalos de confiança** (por exemplo, por *bootstrap*) quantificam a incerteza. Para **justiça**, comparam-se métricas **por grupo** (ex.: igualdade de oportunidades). **Monitorar deriva** e **reavaliar periodicamente** fecha o ciclo. Defina **critérios de aceitação** antes de treinar, e não depois de ver os resultados.',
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
                ['Regra de ouro', 'avaliar em dados nunca vistos'],
                ['Acurácia', 'pode enganar com classes raras'],
                ['Precisão', 'VP ÷ (VP + FP)'],
                ['Recall', 'VP ÷ (VP + FN)'],
                ['Overfitting', 'ótimo no treino, ruim no teste'],
                ['Vazamento', 'informação do teste entrando no treino'],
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
                  'Por que separar dados de teste?',
                  'para medir o desempenho em dados que o modelo nunca viu',
                ],
                [
                  'Quando a acurácia engana?',
                  'quando uma classe é rara e o modelo acerta quase só a classe comum',
                ],
                ['O que mede o recall?', 'a fração dos positivos reais que o modelo encontrou'],
                ['O que é overfitting?', 'quando o modelo vai bem no treino e mal em dados novos'],
                [
                  'Quando priorizar o recall?',
                  'quando perder um caso positivo é grave, como doenças ou fraudes',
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
                'Próxima aula: **Redes neurais: o neurônio artificial**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
