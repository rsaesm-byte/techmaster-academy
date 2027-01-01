import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m04.a04',
  resumo:
    'Prompts em produção: versionamento, modelos de prompt, ambientes, testes antes de publicar, monitoramento, registros, custo, mudança de modelo, reversão, documentação, responsáveis, feedback',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do teste à rotina',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uso real, o prompt deixa de ser uma conversa e passa a ser **parte de um produto**. Ele atende muitas pessoas, todos os dias, e qualquer mudança pode afetar o resultado. Por isso exige práticas de **engenharia**: versão, testes, monitoramento, responsáveis e plano de reversão.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Objetivo'],
              linhas: [
                ['Versionamento', 'saber o que mudou e voltar atrás'],
                ['Modelos com variáveis', 'reaproveitar com segurança'],
                ['Ambientes (teste e produção)', 'experimentar sem afetar usuários'],
                ['Avaliação antes de publicar', 'evitar regressões'],
                ['Monitoramento', 'detectar problemas reais'],
                ['Documentação e responsável', 'manter e melhorar'],
              ],
              legenda: 'Trate prompts como **código**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma receita de restaurante: se muda o ingrediente, o cozinheiro **prova antes de servir**, registra a versão nova e sabe voltar à anterior se os clientes reclamarem.',
            },
          ],
        },
        {
          titulo: 'Modelos de prompt',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de montar o texto manualmente, use **modelos com variáveis** ("{nome_do_cliente}", "{documento}"). O modelo fixa as regras e o formato, e o sistema só preenche os campos, com **validação** do que entra.',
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
          titulo: 'Ciclo de vida',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Projetar', texto: 'Objetivo, critérios de sucesso, riscos.' },
                { titulo: 'Escrever e testar', texto: 'Conjunto de avaliação e revisão.' },
                {
                  titulo: 'Publicar com cuidado',
                  texto: 'Liberar gradualmente para um grupo pequeno.',
                },
                { titulo: 'Monitorar', texto: 'Qualidade, custo, latência e feedback.' },
                { titulo: 'Melhorar e versionar', texto: 'Ajustes com novos testes e registro.' },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['O que monitorar', 'Exemplo'],
              linhas: [
                ['Qualidade', 'taxa de respostas avaliadas como boas'],
                ['Falhas de formato', 'JSON inválido por dia'],
                ['Custo', 'tokens e valor por atendimento'],
                ['Latência', 'tempo médio de resposta'],
                ['Segurança', 'tentativas de manipulação registradas'],
                ['Feedback', 'polegar para cima/baixo e comentários'],
              ],
              legenda: 'Defina **limites de alerta** e quem será avisado.',
            },
          ],
        },
        {
          titulo: 'Mudança de modelo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Provedores atualizam e descontinuam modelos. Uma troca pode alterar estilo, formato e qualidade. Antes de migrar, rode o **conjunto de avaliação** no novo modelo, compare com o atual e ajuste o prompt se necessário. Tenha um **plano de reversão** e comunique aos usuários quando houver mudanças relevantes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Registro de versão (fictício)\nPrompt: triagem-chamados\nVersão: 1.4\nData: 12/03\nMudança: exemplo de borda acrescentado para problemas de Wi-Fi\nAvaliação: 28/30 casos corretos (antes: 26/30)\nResponsável: equipe de suporte\nReversão: voltar à versão 1.3',
              legenda: 'O registro permite **auditar e reverter** mudanças com rapidez.',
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
          titulo: 'Preparando um prompt para produção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escreva o modelo com variáveis',
                  texto: 'Valide o que entra em cada campo.',
                },
                {
                  titulo: 'Monte o conjunto de avaliação',
                  texto: 'Inclua casos reais anonimizados.',
                },
                {
                  titulo: 'Defina critérios de aprovação',
                  texto: 'Percentuais mínimos por critério.',
                },
                { titulo: 'Planeje a publicação', texto: 'Piloto, monitoramento e reversão.' },
                {
                  titulo: 'Documente',
                  texto: 'Objetivo, limites conhecidos, responsável e contatos.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Checklist de publicação\n[ ] Avaliação acima do limite mínimo\n[ ] Testes adversos executados\n[ ] Custo estimado e aprovado\n[ ] Monitoramento e alertas configurados\n[ ] Plano de reversão testado\n[ ] Responsável e documentação atualizados',
              legenda: 'Um checklist simples **reduz esquecimentos** na hora de publicar.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva um **modelo de prompt** com três variáveis e diga como validaria cada uma.',
                'Defina **quatro indicadores** para monitorar um assistente de atendimento.',
                'Monte o **registro de versão** de uma alteração imaginária.',
                'Descreva os passos para **trocar de modelo** com segurança.',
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
              texto: '**Editar o prompt direto em produção** sem testes nem registro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem dono**: ninguém responde por manter e melhorar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem monitoramento**: problemas só aparecem por reclamações.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Trocar de modelo sem avaliação**.' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Guarde registros com **cuidado de privacidade**: conversas podem conter dados pessoais. Defina prazo de retenção e acesso restrito.',
            },
          ],
        },
        {
          titulo: 'Por dentro: prompts como configuração viva',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O comportamento de um sistema com IA depende de **três partes que mudam**: o prompt, o modelo e os dados de contexto (como documentos recuperados). Qualquer uma pode mudar o resultado. Por isso a observabilidade envolve registrar qual **versão de cada parte** foi usada em cada atendimento, para investigar problemas depois. Em fluxos com várias etapas, registre também as **saídas intermediárias**. Esses registros permitem reproduzir falhas, medir melhorias e demonstrar o funcionamento a auditorias.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Por que versionar prompts?** Para auditar e reverter mudanças.',
                '**O que monitorar?** Qualidade, formato, custo, latência e segurança.',
                '**Como trocar de modelo?** Avaliar, ajustar e publicar gradualmente.',
                '**Quem é responsável?** Um dono definido, com documentação.',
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
                'Equipes maduras tratam o ciclo do prompt como qualquer ciclo de entrega: revisão por pares, integração com testes automatizados, publicação gradual e monitoramento contínuo. Um **manual de operação** descreve o que fazer quando a qualidade cai, quando o custo dispara ou quando o provedor muda algo. Essa preparação transforma incidentes em procedimentos conhecidos, e não em emergências improvisadas. Crie ainda uma rotina de **revisão de custos e uso**: quais fluxos consomem mais tokens, quais prompts podem ser enxugados e quais usuários dependem de cada função. Quando a equipe sabe quanto cada atendimento custa e qual benefício entrega, fica fácil justificar investimentos e priorizar melhorias com base em dados. Documente as decisões importantes em uma página curta, com data e responsável, para que nada dependa da memória de uma pessoa só. Por fim, combine um canal simples para receber sugestões e relatos de quem usa, e responda sempre com o que foi feito.',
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
                ['Versionamento', 'registro e reversão'],
                ['Modelo de prompt', 'variáveis validadas'],
                ['Avaliação', 'antes de publicar'],
                ['Monitoramento', 'qualidade, custo, latência, segurança'],
                ['Responsável', 'dono do prompt'],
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
                ['Editar direto em produção?', 'não'],
                ['Trocar de modelo?', 'avaliar antes'],
                ['Registros têm dados pessoais?', 'sim, proteja e limite a retenção'],
                ['O que muda o comportamento?', 'prompt, modelo e contexto'],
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
                'Próxima aula: **Projeto final: seu playbook de prompts**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
