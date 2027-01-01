import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m04.a01',
  resumo:
    'Avaliação de prompts: casos de teste, critérios, rubrica, conjunto dourado, comparação de versões, avaliação humana, modelo como avaliador, regressão, métricas, amostragem',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como saber se o prompt é bom',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um prompt que funcionou em um exemplo não é necessariamente bom. **Avaliar** é medir o desempenho em um **conjunto de casos** com **critérios definidos**, antes e depois de cada mudança. Sem isso, melhorar um caso pode piorar outros sem ninguém perceber.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como testar um **novo procedimento de atendimento**: você não o aprova depois de um único cliente; verifica se ele funciona nos casos fáceis, nos difíceis e nos estranhos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Descrição', 'Exemplo'],
              linhas: [
                [
                  'Casos de teste',
                  'entradas representativas',
                  '20 chamados fictícios, de simples a ambíguos',
                ],
                ['Resposta esperada', 'o que seria correto', 'categoria "rede"'],
                ['Critérios', 'como julgar', 'formato, correção, tom, ausência de invenção'],
                ['Pontuação', 'nota ou aprovado/reprovado', '0 a 2 por critério'],
              ],
              legenda: 'Avaliar é **repetível**: as mesmas regras em cada versão.',
            },
          ],
        },
        {
          titulo: 'Tipos de avaliação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há verificações **automáticas** (o JSON é válido? a resposta tem 3 tópicos?), avaliação **humana** (a resposta é útil e correta?) e avaliação por **outro modelo**, que aplica uma rubrica. Cada uma tem vantagens e limites, e costumam ser combinadas.',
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
          titulo: 'Montando o conjunto de avaliação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de caso', 'Por que incluir'],
              linhas: [
                ['Típicos', 'mostram o desempenho normal'],
                ['Difíceis', 'revelam limites'],
                ['Raros e de borda', 'evitam surpresas em produção'],
                ['Adversos', 'testam segurança e recusas'],
                ['Erros reais já ocorridos', 'impedem regressão'],
              ],
              legenda: 'Use **dados fictícios ou anonimizados**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Rubrica (0 a 2 pontos por critério)\n1. Formato: segue exatamente o esquema pedido?\n2. Correção: a categoria/resumo corresponde ao texto?\n3. Fidelidade: usa só informações do material?\n4. Tom: adequado ao público?\n\nAprovação: média >= 1,6 e nenhum critério com 0.',
              legenda: 'Uma **rubrica clara** reduz a subjetividade e permite comparar versões.',
            },
          ],
        },
        {
          titulo: 'Modelo como avaliador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pode-se pedir a um modelo que aplique a rubrica e dê notas. Isso escala bem, mas exige cuidados: o avaliador pode **favorecer respostas longas**, ter preferências próprias e errar. Por isso, **revise amostras** com pessoas e confira se as notas automáticas coincidem com o julgamento humano.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const casos = [\n  { esperado: "rede", obtido: "rede" },\n  { esperado: "acesso", obtido: "acesso" },\n  { esperado: "hardware", obtido: "rede" },\n  { esperado: "rede", obtido: "rede" },\n];\nconst acertos = casos.filter((c) => c.esperado === c.obtido).length;\nconsole.log("Acurácia: " + (acertos / casos.length) * 100 + "%");',
              legenda:
                'Comparar **esperado x obtido** em muitos casos dá uma medida simples e repetível.',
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
          titulo: 'Avaliando duas versões',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Crie 15 a 30 casos',
                  texto: 'Varie dificuldade e inclua casos de borda.',
                },
                { titulo: 'Defina a rubrica', texto: 'Poucos critérios, verificáveis.' },
                { titulo: 'Rode as duas versões', texto: 'Mesmas condições e mesmos casos.' },
                { titulo: 'Pontue e compare', texto: 'Por critério e no total.' },
                { titulo: 'Analise as falhas', texto: 'Entenda os padrões antes de ajustar.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Versão A: acurácia 80%, formato válido em 100%\nVersão B: acurácia 87%, formato válido em 93%\n\nDecisão: B acerta mais, mas quebra o formato em 7% dos casos.\nAção: ajustar B para reforçar o formato e reavaliar.',
              legenda: 'Olhar **vários indicadores** evita escolher a versão que só parece melhor.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Monte **10 casos de teste** para um classificador de e-mails, incluindo dois difíceis.',
                'Escreva uma **rubrica** com três critérios para avaliar resumos.',
                'Explique **por que** um único exemplo bom não basta.',
                'Liste dois **riscos** de usar um modelo como avaliador.',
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
              texto: '**Testar só casos fáceis**: a avaliação fica otimista.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ajustar o prompt aos casos de teste** até "decorar" o conjunto: separe casos só para validação.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Critérios vagos** ("boa resposta").' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar cegamente no modelo avaliador**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Com **poucos casos**, números percentuais enganam: 1 caso a mais muda muito o resultado. Considere também a variação entre execuções.',
            },
          ],
        },
        {
          titulo: 'Por dentro: regressão e variação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **regressão** ocorre quando uma mudança melhora um aspecto e piora outro. A forma de detectá-la é rodar **todo o conjunto** a cada alteração de prompt, de modelo ou de parâmetros. Como as respostas variam entre execuções, rode cada caso algumas vezes e observe a **média e a dispersão**. Em projetos maiores, a avaliação é automatizada e executada a cada mudança, como os testes automatizados de um software, com limites mínimos de aprovação.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Por que avaliar prompts?** Para medir qualidade e evitar regressões.',
                '**O que é uma rubrica?** Critérios e pontuações definidos.',
                '**Modelo pode avaliar?** Sim, com revisão humana de amostras.',
                '**O que é regressão?** Piora em algo que antes funcionava.',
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
                'Tratar prompts como software significa ter **testes, versão e critérios de aprovação**. Mantenha o conjunto de avaliação atualizado com casos reais (anonimizados) e registre os resultados de cada versão. Quando um usuário relatar uma resposta ruim, adicione o caso ao conjunto e corrija. Com o tempo, esse acervo se torna o ativo mais valioso do projeto e facilita trocas de modelo, porque você saberá em minutos se a nova opção atende ao que já era exigido. Uma boa rotina é reservar um tempo fixo por mês para revisar os resultados: quais casos falharam, o que mudou nas respostas e se os critérios ainda refletem o que a equipe espera. Registre as decisões tomadas, para que quem chegar depois entenda por que cada regra existe.',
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
                ['Conjunto de casos', 'típicos, difíceis, de borda e adversos'],
                ['Rubrica', 'critérios e pontuação claros'],
                ['Regressão', 'piorar algo que funcionava'],
                ['Modelo avaliador', 'escala, mas exige revisão humana'],
                ['Validação', 'casos separados dos usados no ajuste'],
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
                ['Um caso basta?', 'não'],
                ['O que fazer com erros reais?', 'virar casos de teste'],
                ['Por que separar casos de validação?', 'evitar decorar o conjunto'],
                ['Variação entre execuções?', 'rodar várias vezes'],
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
                'Próxima aula: **Segurança: injeção de prompt e vazamentos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
