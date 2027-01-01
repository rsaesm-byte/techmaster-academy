import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m04.a05',
  resumo:
    'Projeto final: playbook de prompts, catálogo de modelos, critérios de avaliação, regras de segurança, exemplos, portfólio, documentação, revisão, uso responsável, próximos passos',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é um playbook',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **playbook de prompts** é um documento vivo que reúne **modelos prontos, regras e boas práticas** para tarefas que você ou sua equipe repetem. É a consolidação de tudo o que foi estudado: prompts claros, exemplos, formatos, cadeias, segurança, avaliação e uso responsável.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **caderno de receitas** da cozinha: cada receita tem ingredientes, modo de preparo, tempo e observações. Qualquer pessoa da equipe consegue repetir o prato com a mesma qualidade.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Seção do playbook', 'Conteúdo'],
              linhas: [
                ['Objetivo e escopo', 'para que serve e para quem'],
                ['Catálogo de modelos', 'prompts prontos com variáveis'],
                ['Exemplos', 'entradas e saídas aprovadas'],
                ['Avaliação', 'casos de teste e critérios'],
                ['Segurança e privacidade', 'o que nunca colocar e quais limites'],
                ['Manutenção', 'versão, responsável e histórico'],
              ],
              legenda: 'Um bom playbook é **curto, claro e testado**.',
            },
          ],
        },
        {
          titulo: 'Por que vale a pena',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ele economiza tempo, **padroniza a qualidade**, facilita a entrada de pessoas novas e serve como **portfólio** do seu domínio em IA aplicada: mostra método, e não apenas truques.',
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
          titulo: 'Estrutura de cada modelo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'MODELO: resumo-de-reuniao (v1.2)\nObjetivo: resumir atas para quem não participou.\nVariáveis: {ata}, {publico}, {limite_linhas}\nPrompt:\n  Papel: assistente de comunicação interna.\n  Tarefa: resuma a ata em até {limite_linhas} linhas para {publico}.\n  Regras: use só o que está na ata; liste decisões e responsáveis; sem invenção.\n  Material: <ata>{ata}</ata>\n  Formato: tópicos curtos, decisões primeiro.\nExemplo aprovado: (ata fictícia e resumo esperado)\nTestes: 10 atas fictícias, critério: decisões corretas em 100%.\nRiscos: dados pessoais na ata; anonimizar antes de usar.',
              legenda:
                'Cada modelo documenta **objetivo, variáveis, regras, exemplo, testes e riscos**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Critério de qualidade', 'Pergunta de verificação'],
              linhas: [
                ['Clareza', 'outra pessoa entende e usa sozinha?'],
                ['Testabilidade', 'há casos e critérios de aprovação?'],
                ['Segurança', 'deixa claro o que não colocar?'],
                ['Manutenção', 'tem versão, dono e data?'],
                ['Uso responsável', 'indica revisão humana quando necessário?'],
              ],
              legenda: 'Use a tabela como **checklist** antes de incluir um modelo no playbook.',
            },
          ],
        },
        {
          titulo: 'Uso responsável',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O playbook deve lembrar que a responsabilidade pelo resultado é **de quem usa**. Inclua orientações sobre **verificação de fatos**, **privacidade**, **direitos autorais**, **transparência** (quando informar que houve uso de IA) e **limites** de uso em decisões sobre pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Comece com **três modelos** que resolvam tarefas reais suas. Melhor um playbook pequeno e usado do que um grande e esquecido.',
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
          titulo: 'Construindo o seu playbook',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha três tarefas recorrentes',
                  texto: 'Resumos, respostas, classificações, revisão de textos.',
                },
                {
                  titulo: 'Escreva um modelo para cada',
                  texto: 'Com variáveis, regras e formato.',
                },
                {
                  titulo: 'Crie casos de teste',
                  texto: 'Cinco a dez por modelo, com dados fictícios.',
                },
                { titulo: 'Avalie e ajuste', texto: 'Use a rubrica e registre as versões.' },
                {
                  titulo: 'Documente e compartilhe',
                  texto: 'Objetivo, riscos, responsável e orientações de uso.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Índice do playbook (exemplo)\n1. Como usar este playbook\n2. Regras gerais (privacidade, verificação, transparência)\n3. Modelo A: resumo de reunião\n4. Modelo B: classificação de chamados (JSON)\n5. Modelo C: rascunho de resposta a cliente\n6. Como avaliar e versionar\n7. Histórico de mudanças',
              legenda:
                'Um índice simples já ajuda outras pessoas a **encontrar e reutilizar** os modelos.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha **três tarefas** e escreva o objetivo de cada modelo do seu playbook.',
                'Crie **cinco casos de teste** para um dos modelos, com dados fictícios.',
                'Escreva as **regras gerais** de privacidade e verificação do playbook.',
                'Revise um modelo seu usando a **tabela de qualidade** e liste melhorias.',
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
                '**Playbook sem testes**: vira uma coleção de textos que ninguém sabe se funcionam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Modelos genéricos demais**: sem variáveis nem contexto, ajudam pouco.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Incluir dados reais** (nomes, sistemas, documentos internos) nos exemplos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não atualizar**: modelos e necessidades mudam.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ao usar o playbook em portfólio público, use **apenas exemplos fictícios** e não exponha informações de empregadores ou clientes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: do texto ao processo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um prompt isolado é um texto. Um prompt **avaliado, versionado, documentado e com responsável** é parte de um **processo**. O playbook é a forma de registrar esse processo para que ele continue funcionando mesmo quando as pessoas mudam, o modelo é trocado ou o volume de uso aumenta. A mesma lógica vale para outras tecnologias: o que torna um profissional valioso não é conhecer um truque, mas saber **transformar uma técnica em um método confiável** e transmiti-la.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um playbook de prompts?** Coleção documentada e testada de modelos e boas práticas.',
                '**O que cada modelo deve ter?** Objetivo, variáveis, regras, exemplo, testes e riscos.',
                '**Quem é responsável pelo resultado?** Quem usa.',
                '**Como evitar exposição de dados?** Exemplos fictícios e anonimização.',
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
                'Em uma vaga, apresentar um **playbook real** (com dados fictícios) mostra que você sabe pedir, testar e documentar. Relacione cada modelo a um problema do dia a dia: atendimento, suporte, estudos, relatórios. Descreva **como mediu a qualidade** e quais **limites** reconhece. Esse tipo de material combina bem com formações em sistemas de informação, suporte, dados e desenvolvimento, e dá credibilidade ao uso de IA no trabalho. Lembre-se de revisar o playbook junto com colegas: uma pessoa de fora do assunto costuma achar as lacunas que o autor não enxerga. Peça que ela tente usar cada modelo sem ajuda e anote onde travou; essas anotações viram as próximas melhorias.',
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
                ['Playbook', 'modelos, regras, testes e histórico'],
                ['Modelo', 'objetivo, variáveis, regras, exemplo, testes, riscos'],
                ['Qualidade', 'clareza, testes, segurança, manutenção'],
                ['Uso responsável', 'verificar, proteger dados, informar quando preciso'],
                ['Portfólio', 'apenas dados fictícios'],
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
                ['Quantos modelos no começo?', 'três, bem testados'],
                ['Posso usar dados reais?', 'não'],
                ['Quem responde pelo resultado?', 'quem usa'],
                ['Como mantê-lo útil?', 'versão, dono e revisões periódicas'],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu **Engenharia de Prompt**: dos fundamentos às técnicas avançadas, passando por avaliação, segurança e produção.',
                'Monte o seu **playbook** com três modelos testados e mantenha-o atualizado.',
                'Próxima disciplina: **Carreira** (diga "Continue" para seguir).',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
