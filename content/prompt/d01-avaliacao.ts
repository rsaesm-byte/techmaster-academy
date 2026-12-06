import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe16 = montar({
  id: 'prompt.m04.a01',
  titulo: 'Avaliação de prompts',
  objetivo:
    'Medir a qualidade de um prompt com conjuntos de teste, rubricas e comparação entre versões.',
  pre: ['prompt.m03.a05'],
  min: 30,
  diag: mc(
    'Por que testar um prompt em um único exemplo não basta?',
    'Porque as respostas variam e um caso isolado pode ser sorte ou exceção',
    [
      [
        'Porque o modelo só aprende depois de ver pelo menos mil exemplos',
        'O modelo não aprende durante o teste; o ponto é a variação das respostas.',
      ],
      [
        'Porque um exemplo nunca pode ser executado mais de uma vez',
        'Pode ser executado várias vezes; justamente por isso convém testar mais de um caso.',
      ],
    ],
    'Vários casos mostram o desempenho real, inclusive nos casos difíceis.',
  ),
  simples: {
    titulo: 'Medir antes de confiar',
    texto:
      'Um prompt que funciona em um exemplo pode falhar em outros. Para saber se ele é bom, **avalie**:\n\n1. **Conjunto de teste:** de 20 a 100 casos reais, com a resposta esperada (o "gabarito").\n2. **Casos difíceis:** exceções, dados ausentes, textos confusos.\n3. **Métrica:** acurácia (% de acertos), ou uma **rubrica** (notas de 1 a 5 em critérios).\n4. **Comparação:** rode a versão A e a B nos mesmos casos.\n5. **Regressão:** ao mudar o prompt ou o modelo, rode tudo de novo.\n\nPara respostas abertas, pode-se usar **outro modelo como juiz** (LLM-as-judge) com uma rubrica clara, mas isso exige **verificação humana por amostragem**, pois o juiz também erra e tem vieses (por exemplo, preferir respostas longas).',
    essencial:
      'Teste em muitos casos, inclusive difíceis. Meça com acurácia ou rubrica. Compare versões e refaça os testes a cada mudança.',
    guiado:
      'Para avaliar:\n1. Reúna casos reais com gabarito.\n2. Inclua casos difíceis.\n3. Escolha a métrica.\n4. Rode as versões e compare.\n5. Guarde os resultados.',
    tecnico:
      'Para tarefas de classificação ou extração, use **acurácia**, **precisão** e **revocação** por classe. Para texto livre, use **rubricas** com critérios objetivos e **juízes** calibrados com exemplos. Separe os casos de **desenvolvimento** (que você usa para ajustar) dos de **validação** (que você não toca), para não "decorar" o teste (overfitting do prompt). Registre **modelo, data, parâmetros e versão do prompt** em cada execução.',
  },
  analogia: {
    titulo: 'Prova com gabarito',
    texto:
      'Um professor não conclui que o aluno sabe a matéria por uma única questão. Aplica uma prova com várias questões, fáceis e difíceis, e compara com o gabarito.',
    limites:
      'Se você ajusta o prompt olhando as respostas da própria prova, ele pode decorar o teste.',
  },
  demo: {
    titulo: 'Acurácia em um conjunto de teste',
    instrucoes:
      'Execute: o código compara as respostas do modelo com o gabarito. Troque uma resposta e veja a acurácia mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const gabarito = ["rede", "acesso", "hardware", "rede"];\nconst obtido = ["rede", "acesso", "rede", "rede"];\nconst acertos = gabarito.filter((g, i) => g === obtido[i]).length;\nconsole.log("Acurácia: " + (acertos / gabarito.length) * 100 + "%");',
    },
  },
  tecnica: {
    titulo: 'Rubrica para respostas abertas',
    texto:
      '**Critérios (nota 1 a 5):** fidelidade ao documento, clareza, formato pedido, completude.\n**Juiz:** dê a rubrica e exemplos de notas; peça nota e justificativa.\n**Controle:** compare com a nota humana em uma amostra.',
  },
  diagrama: {
    titulo: 'Ciclo de avaliação',
    nos: [
      { forma: 'inicio', texto: 'Conjunto de teste com gabarito' },
      { forma: 'passo', texto: 'Rodar a versão do prompt' },
      { forma: 'passo', texto: 'Calcular métricas e comparar' },
      { forma: 'fim', texto: 'Ajustar, repetir e registrar' },
    ],
    descricao: 'Decisões baseadas em dados, não em impressão.',
  },
  exemplo: {
    titulo: 'Tabela de comparação de versões',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Versão  Casos  Acertos  Acurácia\nv1      40     31       77,5%\nv2      40     36       90,0%\nDecisão: adotar a v2 e rodar a regressão a cada mudança.',
    },
    comentarios: [
      { linha: 2, texto: 'A v1 acerta 31 de 40.' },
      { linha: 3, texto: 'A v2 melhora para 36 de 40, nos mesmos casos.' },
      { linha: 4, texto: 'A decisão se baseia na medição.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const r = [true, false, true, true];\nconsole.log(r.filter(Boolean).length / r.length);`,
      ['0.75'],
      '3 acertos em 4 casos: 0,75.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que separar casos de desenvolvimento e de validação?',
      'Para não ajustar o prompt até decorar o teste e superestimar a qualidade',
      [
        [
          'Para o conjunto de teste ficar maior e mais pesado no computador',
          'O objetivo é evitar overfitting, não o tamanho.',
        ],
        [
          'Para o modelo aprender os casos de validação durante os testes',
          'Os casos de validação não devem ser usados para ajustar o prompt.',
        ],
      ],
      'A validação mede o desempenho em casos que você não usou para ajustar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const esperado = ["rede", "acesso"];\nconst obtido = ["rede", "hardware"];\nconsole.log(esperado.filter((e, i) => e === obtido[i]).length);`,
      ['1'],
      'Só o primeiro par coincide.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é um cuidado ao usar um modelo como juiz de respostas?',
      'Verificar por amostragem, pois o juiz também erra e tem vieses',
      [
        [
          'Confiar totalmente, pois o juiz nunca erra por ser um modelo',
          'Modelos juízes também erram.',
        ],
        [
          'Usar sempre a mesma nota, para a avaliação ser mais rápida',
          'Notas fixas não avaliam nada.',
        ],
      ],
      'Juízes automáticos precisam de calibração humana.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva acuracia(esperados, obtidos): devolva a fração de posições em que os dois vetores coincidem (um número entre 0 e 1). Para listas vazias, devolva 0.',
    'function acuracia(esperados, obtidos) {\n  // seu código aqui\n}',
    'function acuracia(esperados, obtidos) {\n  if (esperados.length === 0) return 0;\n  const acertos = esperados.filter((e, i) => e === obtidos[i]).length;\n  return acertos / esperados.length;\n}',
    'acuracia',
    [
      {
        argumentos: [
          ['a', 'b'],
          ['a', 'c'],
        ],
        esperado: 0.5,
      },
      { argumentos: [[], []], esperado: 0 },
      { argumentos: [['x'], ['x']], esperado: 1 },
    ],
    ['Cuide primeiro do caso da lista vazia.', 'Conte os acertos com filter e divida pelo total.'],
    'É a métrica mais simples para comparar versões de um prompt.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Gabarito', 'Respostas esperadas dos casos de teste'],
        ['Acurácia', 'Porcentagem de acertos'],
        ['Regressão', 'Piora inesperada após uma mudança'],
        ['LLM-as-judge', 'Modelo usado para avaliar respostas'],
      ],
      'Vocabulário de avaliação.',
    ),
    completar(
      'Complete: ao trocar o prompt ou o modelo, rode o teste de ___.',
      'Rodar os testes de novo a cada mudança é fazer o teste de ___.',
      [{ aceitas: ['regressão', 'regressao'], feedback: 'Garante que nada piorou.' }],
      'Regressão protege contra pioras silenciosas.',
    ),
  ],
  explique: {
    enunciado: 'Explique como avaliar duas versões de um prompt de classificação.',
    modelo:
      'Reúno de 20 a 100 casos reais com gabarito, incluindo casos difíceis, e separo parte para validação. Rodo as duas versões nos mesmos casos, calculo a acurácia (ou uma rubrica), comparo e registro modelo, data e versão. A cada mudança, repito os testes para detectar regressões.',
    rubrica: [
      'Usou conjunto de teste com gabarito e casos difíceis',
      'Comparou versões com uma métrica',
      'Citou regressão ou registro das execuções',
    ],
  },
  resumo: [
    'Avalie em muitos casos, inclusive difíceis.',
    'Use acurácia ou rubrica e compare versões.',
    'Separe desenvolvimento e validação.',
    'Rode testes de regressão a cada mudança.',
  ],
  cards: [
    ['O que é um gabarito?', 'As respostas esperadas dos casos de teste.'],
    ['O que é acurácia?', 'Porcentagem de acertos.'],
    ['Por que separar a validação?', 'Para não decorar o teste.'],
    ['Qual o risco do LLM como juiz?', 'Erros e vieses: verificar por amostragem.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: avaliação de modelos (acurácia, precisão e revocação).',
      'Engenharia de Software: testes automatizados e regressão.',
      'UX/UI Design: avaliar com usuários reais.',
    ],
    profissional:
      'Quem mede a qualidade dos prompts consegue evoluir e defender suas escolhas com dados.',
  },
  extra: {
    contexto:
      'Como saber se um prompt é **realmente bom**? Sem avaliação, você depende de impressão. Com um conjunto de testes e critérios, você melhora com **evidência**.',
    fundamentos:
      '**Ideia:** tratar prompts como software: ter **testes**.\n\n**Passos**\n1. **Defina o que é "bom":** critérios (correção, formato, tom, segurança, tamanho).\n2. **Monte um conjunto de casos** (20 a 100): típicos, bordas, difíceis, adversariais, com respostas esperadas quando existirem.\n3. **Rode** o prompt em todos e **pontue**.\n4. **Compare versões** (A/B) no mesmo conjunto.\n5. **Registre** resultados e mantenha o conjunto crescendo (todo bug vira caso).\n\n**Formas de pontuar**\n- **Automática:** comparação exata, regex, validação de JSON, execução de testes de código.\n- **Humana:** rubrica com notas.\n- **IA como juiz (LLM-as-judge):** um modelo avalia segundo uma rubrica; é rápido, mas tem **vieses** (favorece respostas longas, o próprio estilo); calibre com amostras humanas.\n\n**Métricas:** taxa de acerto, de formato válido, de recusas indevidas, custo, latência.\n\n**Cuidados**\n- Não "ajustar demais" ao conjunto (overfitting); mantenha casos **separados** de validação.\n- Variação aleatória: rode mais de uma vez.\n- Reavalie ao **trocar de modelo**.',
    casos:
      '**Caso 1 — nova versão.**\nv2 acerta 88% contra 80% da v1 no mesmo conjunto: decisão baseada em dados.\n\n**Caso 2 — regressão.**\nA v2 melhorou o tom mas quebrou o formato em 10% dos casos; o teste revela.\n\n**Caso 3 — juiz viciado.**\nO juiz IA sempre prefere a resposta mais longa; ajuste a rubrica.',
  },
});
