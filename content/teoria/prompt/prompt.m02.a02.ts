import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m02.a02',
  resumo:
    'Decomposição e encadeamento de prompts: dividir tarefas, cadeia de prompts, saída de uma etapa como entrada da próxima, formato de passagem, revisão entre etapas, quando dividir, custo',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma linha de montagem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tarefas grandes e complexas costumam dar resultados melhores quando são **divididas em etapas menores**, cada uma com seu próprio prompt. Esse encadeamento lembra uma **linha de montagem**: cada posto faz uma coisa bem feita e entrega o resultado ao seguinte. Em vez de pedir "leia este relatório, extraia os problemas, priorize, escreva o e-mail e traduza" em uma única frase, você faz **uma etapa por vez**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma cozinha profissional separa **preparo, cozimento e montagem do prato**. Cada estação se concentra em uma tarefa e o resultado final é mais consistente do que uma pessoa fazendo tudo de uma vez.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prompt único', 'Cadeia de prompts'],
              linhas: [
                ['tudo misturado', 'uma tarefa por etapa'],
                ['difícil saber onde errou', 'dá para conferir cada saída'],
                ['formato incerto', 'formato definido em cada etapa'],
                ['menos controle', 'mais controle e reaproveitamento'],
              ],
              legenda: 'A cadeia troca **simplicidade** por **controle**.',
            },
          ],
        },
        {
          titulo: 'Quando dividir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Divida quando a tarefa tem **várias fases diferentes** (extrair, classificar, escrever, revisar), quando um erro no meio compromete tudo ou quando o resultado precisa de **conferência** antes de seguir. Para tarefas curtas, um prompt único costuma bastar.',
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
          titulo: 'Anatomia de uma cadeia',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Descrição', 'Exemplo'],
              linhas: [
                ['Etapa', 'um prompt com um objetivo', '"Extraia os problemas do texto"'],
                ['Saída', 'resultado da etapa, em formato definido', 'lista numerada'],
                ['Passagem', 'a saída vira entrada da próxima', 'colar a lista no prompt seguinte'],
                ['Verificação', 'conferência entre etapas', 'revisar a lista antes de priorizar'],
                ['Final', 'entrega ao usuário', 'e-mail pronto'],
              ],
              legenda:
                'Defina o **formato de passagem** entre etapas para que ninguém precise reescrever nada.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Etapa 1 (extrair):\n  "Liste em tópicos os problemas citados no texto abaixo."\n\nEtapa 2 (priorizar):\n  "Ordene esta lista por urgência e justifique em uma linha cada."\n\nEtapa 3 (redigir):\n  "Escreva um e-mail de 5 linhas para a equipe com os 3 primeiros itens."',
              legenda: 'Cada etapa tem **entrada clara, tarefa única e saída definida**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Use **formatos estáveis** (listas numeradas, JSON) para passar o resultado adiante. Coloque **revisão humana** nos pontos críticos e descreva o objetivo geral no início de cada etapa, para o modelo manter o contexto. Guarde os prompts de cada etapa como **modelos** reutilizáveis.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Se uma etapa falhar, você ajusta **só aquele prompt**, sem refazer a cadeia inteira. Essa é uma das maiores vantagens da divisão.',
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
          titulo: 'Montando uma cadeia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as fases da tarefa',
                  texto: 'Extrair, classificar, decidir, redigir, revisar.',
                },
                {
                  titulo: 'Escreva um prompt por fase',
                  texto: 'Objetivo único e formato de saída definido.',
                },
                { titulo: 'Defina a passagem', texto: 'Como a saída entra na etapa seguinte.' },
                { titulo: 'Teste cada etapa isolada', texto: 'Confira a saída antes de encadear.' },
                { titulo: 'Acrescente verificações', texto: 'Onde uma pessoa deve revisar.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tarefa (fictícia): resumir 20 avaliações de um curso e propor melhorias.\n\nEtapa A: classificar cada avaliação como elogio, crítica ou sugestão (formato: lista).\nEtapa B: agrupar as críticas em temas (formato: tema e quantidade).\nEtapa C: propor 3 melhorias para os 2 temas mais frequentes.\nEtapa D: redigir um resumo de 6 linhas para a coordenação.',
              legenda: 'Cada saída pode ser **conferida por uma pessoa** antes de seguir.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Divida "analisar um contrato e escrever um resumo" em **quatro etapas**.',
                'Defina o **formato de saída** de cada etapa da cadeia que você montou.',
                'Indique **onde colocar revisão humana** em uma cadeia de atendimento ao cliente.',
                'Explique uma situação em que um **prompt único** é melhor que uma cadeia.',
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
                '**Dividir demais**: cadeias enormes para tarefas simples aumentam custo e complexidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder contexto** entre as etapas: repita o objetivo geral no começo de cada prompt.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Propagar erros**: uma extração errada contamina todas as etapas seguintes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Formato instável** na passagem: o próximo prompt não entende a entrada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Cada etapa custa **tokens e tempo**. Divida onde houver ganho real de qualidade ou de controle.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a divisão melhora o resultado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um prompt com muitos objetivos obriga o modelo a equilibrar tarefas diferentes no mesmo texto, e ele tende a **cumprir bem uma e mal as outras**. Dividir permite usar **instruções específicas**, exemplos próprios e até configurações diferentes (como temperatura baixa na extração e mais alta na redação). Também facilita **testes**: você avalia a etapa de extração com casos conhecidos, independente das demais. Em sistemas maiores, cadeias podem incluir código comum (filtros, validações, consultas a bases de dados) entre as chamadas ao modelo, formando **fluxos de trabalho** automatizados.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é encadeamento de prompts?** Dividir uma tarefa em etapas, com saída de uma servindo de entrada da próxima.',
                '**Vantagem?** Mais controle, teste e reaproveitamento.',
                '**Desvantagem?** Mais custo e complexidade.',
                '**Onde colocar revisão?** Entre etapas críticas.',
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
                'Equipes usam cadeias em triagem de chamados, análise de documentos e geração de relatórios. O segredo é **tratar cada etapa como um componente**: com entrada, saída e testes próprios. Registre qual versão de cada prompt está em uso e quais casos de teste ela passou. Quando uma etapa muda, rode novamente os casos de teste da cadeia inteira para ter certeza de que o resultado final não piorou. Se possível, registre também o **tempo e o custo** de cada execução da cadeia, porque uma etapa a mais pode melhorar a qualidade, mas encarecer e atrasar o processo como um todo.',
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
                ['Cadeia', 'vários prompts em sequência'],
                ['Passagem', 'saída vira entrada da próxima etapa'],
                ['Formato estável', 'listas numeradas ou JSON'],
                ['Revisão', 'humana nos pontos críticos'],
                ['Prompt único', 'melhor para tarefas curtas'],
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
                ['Por que dividir?', 'mais controle e qualidade por etapa'],
                ['Risco da cadeia?', 'propagar erros'],
                ['Como evitar perda de contexto?', 'repetir o objetivo geral'],
                ['Quando não dividir?', 'tarefas curtas'],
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
                'Próxima aula: **Mensagem de sistema, papéis e persona**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
