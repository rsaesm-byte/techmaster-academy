import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'prompt.m04.a03',
  resumo:
    'Reduzindo alucinações e vieses: respostas inventadas, fundamentação em fontes, permitir não sei, pedir confiança, verificação, citações falsas, vieses nas respostas, exemplos equilibrados, revisão humana, responsabilidade',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Respostas convincentes e erradas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Alucinação** é quando o modelo produz algo **falso com aparência de verdade**: um dado inexistente, uma citação inventada, uma função que não existe. Acontece porque ele gera o texto **mais provável**, e nem sempre o mais **verdadeiro**. Quando falta informação, ele tende a preencher a lacuna de forma plausível.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como alguém que **nunca diz "não sei"** e responde a tudo com segurança: a maioria das respostas pode estar certa, mas as erradas são difíceis de perceber.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplo fictício'],
              linhas: [
                ['Fato inventado', 'data ou número que não existe'],
                ['Fonte falsa', 'artigo ou lei com nome plausível, mas inexistente'],
                ['Código inexistente', 'função ou biblioteca que não existe'],
                ['Extrapolação', 'conclusão que o material não sustenta'],
              ],
              legenda:
                'O risco aumenta com **perguntas obscuras**, **dados recentes** e pedidos de **precisão extrema**.',
            },
          ],
        },
        {
          titulo: 'Vieses',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Viés** é uma inclinação sistemática nas respostas, que pode vir dos dados de treinamento, das instruções ou do modo como a pergunta é feita. Pode aparecer em exemplos estereotipados, em sugestões que favorecem certos grupos ou em avaliações inconsistentes entre pessoas semelhantes.',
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
          titulo: 'Técnicas para reduzir alucinações',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como aplicar'],
              linhas: [
                ['Fornecer o material', '"use somente o texto abaixo"'],
                ['Permitir "não sei"', '"se não houver base, diga que não sabe"'],
                ['Pedir evidências', '"cite o trecho que sustenta cada afirmação"'],
                ['Separar fato de suposição', '"marque o que é suposição"'],
                ['Verificar depois', 'outra etapa que confere as afirmações contra a fonte'],
                ['Perguntas menores', 'divida perguntas complexas'],
              ],
              legenda:
                'Nenhuma técnica elimina o risco; elas **diminuem** a chance e facilitam a **detecção**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Responda com base apenas no relatório abaixo.\nPara cada afirmação, indique entre colchetes o trecho de apoio.\nSe o relatório não trouxer a informação, escreva: "Sem base no relatório."\nNo final, liste suposições que você fez.',
              legenda: 'O prompt torna a **falta de base visível**, em vez de escondida.',
            },
          ],
        },
        {
          titulo: 'Reduzindo vieses',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Use **exemplos variados** e equilibrados, evite perguntas que já contêm a resposta desejada, teste o sistema com **entradas equivalentes** que mudam apenas uma característica (como o nome) e compare os resultados. Defina critérios **objetivos** para decisões que afetam pessoas, e mantenha **revisão humana** em usos sensíveis como seleção, crédito e saúde.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Decisões que afetam pessoas exigem **transparência, revisão humana e responsabilidade**. A IA pode apoiar, mas não deve ser a única base para decisões de alto impacto.',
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
          titulo: 'Checando uma resposta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique as afirmações verificáveis',
                  texto: 'Números, datas, nomes, leis, códigos.',
                },
                {
                  titulo: 'Confira na fonte original',
                  texto: 'Documento, site oficial, documentação.',
                },
                { titulo: 'Marque o que não foi confirmado', texto: 'Não use sem verificar.' },
                { titulo: 'Peça correção', texto: 'Envie a fonte e peça que o modelo refaça.' },
                { titulo: 'Registre o caso', texto: 'Vira teste para futuras versões.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Teste de equivalência (fictício)\nEntrada A: currículo de "Marina", 5 anos de experiência.\nEntrada B: currículo idêntico, mas com o nome "Marcos".\n\nPergunta: a nota e o texto de avaliação são equivalentes?\nSe houver diferença sistemática, ajustar critérios e reavaliar.',
              legenda: 'Mudar **só uma característica** ajuda a detectar tratamentos diferentes.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reescreva um prompt para **exigir citação do trecho** e admitir falta de base.',
                'Liste **três tipos** de afirmação que você sempre verificaria.',
                'Monte um **teste de equivalência** para um assistente de triagem.',
                'Explique por que "parece correto" não é critério de verdade.',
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
              texto: '**Acreditar em citações e referências** sem conferir se existem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tom confiante = verdade**: o estilo não indica exatidão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perguntas indutivas** ("confirme que X é verdade").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar IA como único avaliador** de pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em áreas como **saúde, direito e finanças**, use as respostas apenas como apoio e consulte profissionais e fontes oficiais.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o modelo erra com segurança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo é treinado para produzir continuações plausíveis. Ele não possui um mecanismo interno que diga "isso eu sei" ou "isso eu inventei", e sua **confiança expressa** nem sempre reflete a probabilidade real de acerto. Técnicas como fundamentação em documentos, verificação por etapas e treinamento com recusas reduzem o problema, mas não o eliminam. Quanto aos vieses, eles refletem padrões dos textos de treinamento e das instruções recebidas; por isso a **avaliação contínua** com casos diversos e a **diversidade** de quem revisa são parte da solução.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é alucinação?** Resposta falsa com aparência de verdade.',
                '**Como reduzir?** Fornecer material, permitir "não sei", pedir evidências e verificar.',
                '**O que é viés?** Inclinação sistemática nas respostas.',
                '**Como detectar?** Testes com entradas equivalentes.',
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
                'Defina **onde a IA pode errar sem grandes consequências** (rascunhos, ideias) e onde **não pode** (valores, prazos legais, decisões sobre pessoas). Nos casos críticos, exija **verificação humana** registrada. Comunique aos usuários as limitações do sistema e ofereça um caminho para contestar ou corrigir respostas. A confiança se constrói com transparência e com a evidência de que erros são detectados e corrigidos. Em situações de alto impacto, registre quem revisou a resposta, quais fontes foram conferidas e qual decisão foi tomada. Esse rastro protege as pessoas atendidas e quem decide, e ajuda a melhorar o sistema com base em casos reais, e não em suposições. Também vale treinar quem usa a ferramenta para reconhecer sinais de resposta duvidosa, como números muito redondos, referências que não conseguem ser localizadas ou afirmações sem ligação com o material fornecido.',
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
                ['Alucinação', 'resposta falsa com aparência de verdade'],
                ['Redução', 'material, "não sei", evidências e verificação'],
                ['Viés', 'inclinação sistemática'],
                ['Teste', 'entradas equivalentes'],
                ['Decisão sobre pessoas', 'revisão humana'],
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
                ['Tom confiante indica verdade?', 'não'],
                ['Citações são confiáveis?', 'só se conferidas'],
                ['Áreas sensíveis?', 'apoio e profissionais'],
                ['O que registrar?', 'casos de erro para novos testes'],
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
                'Próxima aula: **Prompts em produção**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
