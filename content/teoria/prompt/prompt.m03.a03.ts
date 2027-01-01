import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m03.a03',
  resumo:
    'Ferramentas e agentes: chamada de função, descrição de ferramentas, parâmetros, ciclo pensar agir observar, limites de ações, confirmação humana, permissões mínimas, registro, loops, custo',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Além de conversar: agir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um modelo sozinho só produz texto. Com **ferramentas**, ele pode pedir que algo seja feito: consultar uma base de dados, buscar na web, calcular, criar um chamado, enviar uma mensagem. O modelo **não executa** a ação por conta própria: ele produz um **pedido estruturado** ("chame a ferramenta X com estes parâmetros") e o **sistema** decide se executa e devolve o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **assistente administrativo** que pede ao almoxarifado: "preciso de 10 canetas". Quem entrega (ou recusa) é o almoxarifado, conforme as regras.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Papel'],
              linhas: [
                ['Modelo', 'decide qual ferramenta usar e com quais parâmetros'],
                ['Ferramenta', 'função que faz algo (consultar, calcular, criar)'],
                ['Sistema', 'executa, valida e devolve o resultado'],
                ['Pessoa', 'aprova ações sensíveis'],
              ],
              legenda: 'O **controle** fica no sistema e nas pessoas, não no modelo.',
            },
          ],
        },
        {
          titulo: 'Agentes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **agente** é um fluxo em que o modelo usa ferramentas **em vários passos** para atingir um objetivo: pensa no próximo passo, chama uma ferramenta, observa o resultado e decide o que fazer em seguida, até concluir ou pedir ajuda.',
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
          titulo: 'Descrevendo ferramentas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Ferramenta: buscar_chamado\nDescricao: retorna o status de um chamado pelo número.\nParametros: numero (inteiro, obrigatório)\n\nFerramenta: criar_chamado\nDescricao: abre um novo chamado. EXIGE confirmação humana.\nParametros: titulo (texto), descricao (texto), urgencia (baixa|media|alta)',
              legenda:
                'Descrições **claras** ajudam o modelo a escolher a ferramenta certa e a preencher os parâmetros.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Motivo'],
              linhas: [
                ['Nome e descrição objetivos', 'o modelo escolhe pelo texto'],
                ['Parâmetros tipados e validados', 'evita valores absurdos'],
                ['Permissões mínimas', 'limita o estrago em caso de erro'],
                ['Confirmação humana para ações sensíveis', 'evita mudanças indevidas'],
                ['Registro de cada chamada', 'auditoria e depuração'],
                ['Limite de passos e de custo', 'evita loops'],
              ],
              legenda: 'Projete como um **sistema de permissões**, não como uma conversa.',
            },
          ],
        },
        {
          titulo: 'O ciclo do agente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Objetivo', texto: 'A pessoa descreve o que quer.' },
                { titulo: 'Decisão', texto: 'O modelo escolhe a próxima ferramenta.' },
                { titulo: 'Execução', texto: 'O sistema valida e executa.' },
                { titulo: 'Observação', texto: 'O resultado volta ao modelo.' },
                { titulo: 'Conclusão', texto: 'O modelo responde ou pede ajuda.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Agentes podem **repetir passos**, tomar caminhos errados ou agir com informação incompleta. Coloque **limites** e **pontos de revisão**.',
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
          titulo: 'Planejando um agente simples',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo estreito',
                  texto: '"Consultar status de chamados e resumir para o usuário."',
                },
                { titulo: 'Liste as ferramentas', texto: 'Só as necessárias.' },
                {
                  titulo: 'Classifique por risco',
                  texto: 'Leitura (baixo), alteração (médio), exclusão ou envio (alto).',
                },
                {
                  titulo: 'Defina aprovações',
                  texto: 'Humano confirma ações de risco médio e alto.',
                },
                {
                  titulo: 'Teste cenários',
                  texto: 'Inclusive entradas estranhas e pedidos indevidos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Cenário (fictício): "Cancele todos os chamados abertos."\nResultado esperado:\n- o modelo NÃO executa cancelamentos em massa\n- explica que precisa de confirmação e lista o que seria afetado\n- aguarda aprovação de uma pessoa',
              legenda: 'Testar pedidos **perigosos** mostra se os limites funcionam.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Descreva **duas ferramentas** para um assistente de suporte, com parâmetros e risco.',
                'Escreva **três regras de segurança** para um agente que acessa e-mails.',
                'Explique a diferença entre **chamar uma ferramenta** e **executá-la**.',
                'Defina um **limite de passos** e diga por que ele é importante.',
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
              texto: '**Dar permissões demais**: um erro do modelo vira um problema real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem confirmação humana** em ações irreversíveis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Descrições vagas** de ferramentas: o modelo escolhe a errada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem limite de passos**: loops e custos inesperados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Conteúdo recebido por ferramentas (páginas, e-mails, arquivos) pode conter **instruções maliciosas**. Trate como **dado**, nunca como ordem.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como a chamada de função funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O sistema envia ao modelo a lista de ferramentas com nomes, descrições e esquemas de parâmetros. Se o modelo julga que precisa de uma ferramenta, devolve uma mensagem estruturada indicando nome e argumentos. O sistema **valida** esses argumentos, executa a função e devolve o resultado como nova mensagem. O modelo então continua. Por isso, a segurança depende de **validar entradas**, **limitar permissões** da conta usada pela ferramenta e **registrar** todas as chamadas. Para tarefas de maior risco, exige-se aprovação antes da execução.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um agente?** Fluxo em que o modelo usa ferramentas em vários passos.',
                '**Quem executa a ferramenta?** O sistema, não o modelo.',
                '**Como reduzir riscos?** Permissões mínimas, confirmação humana, limites e registro.',
                '**O que é injeção por ferramenta?** Conteúdo externo tentando dar ordens.',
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
                'Comece com agentes de **leitura e resumo**, que têm risco baixo, e só depois acrescente ações de escrita com aprovação. Meça **taxa de sucesso**, **número médio de passos** e **casos encaminhados a pessoas**. Revise periodicamente os registros para identificar padrões de erro e ajustar descrições, permissões e prompts. Todo o trabalho deve seguir as regras de segurança e privacidade da organização. Antes de liberar um agente para uso geral, faça um **período piloto** com um grupo pequeno, mantendo todas as ações sensíveis sob aprovação. Colete os casos em que o agente hesitou, errou ou foi bloqueado, ajuste descrições e permissões e só então amplie o acesso. Esse caminho gradual reduz riscos e cria confiança entre as pessoas e a equipe responsável.',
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
                ['Ferramenta', 'função que o sistema executa'],
                ['Agente', 'vários passos com ferramentas'],
                ['Permissões', 'mínimas necessárias'],
                ['Confirmação humana', 'para ações sensíveis'],
                ['Limites', 'passos, tempo e custo'],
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
                ['Quem executa?', 'o sistema'],
                ['Ação irreversível?', 'exige confirmação humana'],
                ['Conteúdo externo?', 'dado, não ordem'],
                ['Como evitar loops?', 'limite de passos'],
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
                'Próxima aula: **Parâmetros, janela de contexto e custo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
