import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m04.a04',
  resumo:
    'Ética, viés, direitos autorais e impacto no trabalho: viés de dados, razão de impacto desproporcional, regra dos quatro quintos, métricas de justiça, transparência, contestação, responsável humano, direitos autorais, declaração de uso de IA, regulação PL 2338 e AI Act, impacto no emprego, requalificação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'IA em sociedade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas de IA **afetam pessoas reais**: quem consegue crédito, emprego, atendimento ou visibilidade. Eles **herdam vieses dos dados**, podem **amplificar desigualdades** e levantam questões de **transparência**, **direitos autorais** e **impacto no trabalho**. Usar IA com **ética** significa **medir** os efeitos (por grupo), **ser transparente**, **manter um responsável humano** e **respeitar direitos de terceiros**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A IA é como um **espelho que aumenta**: se os dados históricos refletem **desigualdades**, o modelo tende a **reproduzi-las com aparência de neutralidade**. Olhar no espelho (medir por grupo) é o primeiro passo para **corrigir** o que ele mostra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tema', 'Pergunta central'],
              linhas: [
                ['**Viés e justiça**', 'o sistema trata grupos de forma desigual?'],
                ['**Transparência**', 'as pessoas sabem que é IA e como decide?'],
                ['**Responsabilidade**', 'quem responde por erros e danos?'],
                ['**Direitos autorais**', 'os dados e as saídas respeitam autores?'],
                ['**Trabalho**', 'como as tarefas e os empregos mudam?'],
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
          titulo: 'Medindo desigualdade entre grupos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma métrica simples é a **razão de impacto desproporcional**: a **taxa de aprovação de um grupo dividida pela do outro**. Valores muito distantes de **1** pedem análise. A regra dos **"4/5" (0,8)** é uma **referência** usada em alguns contextos, **não um veredito jurídico**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Razão de impacto desproporcional (dados FICTÍCIOS de uma triagem automática)\nresultado = {\n    "Grupo A": {"candidatos": 200, "aprovados": 80},\n    "Grupo B": {"candidatos": 150, "aprovados": 36},\n}\ntaxas = {g: d["aprovados"] / d["candidatos"] for g, d in resultado.items()}\nfor g, t in taxas.items():\n    print(f"{g}: taxa de aprovação {t:.0%}")\n\nrazao = min(taxas.values()) / max(taxas.values())\nprint(f"Razão de impacto: {razao:.2f}  ->", "investigar" if razao < 0.8 else "dentro da referência")',
              legenda:
                'Números assim **não explicam a causa**, mas **indicam onde olhar**. Depois vêm análises de **dados, variáveis e processo**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Métricas de justiça podem entrar em conflito** (igualdade de resultados × de oportunidades × de erros). Não existe métrica perfeita: **escolha com critérios claros** e **envolva as pessoas afetadas** e as áreas de risco e jurídico.',
            },
          ],
        },
        {
          titulo: 'Direitos autorais e autoria',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tema', 'Boas práticas'],
              linhas: [
                [
                  'Textos e imagens gerados',
                  'verifique as regras da ferramenta e da sua organização sobre uso e autoria',
                ],
                ['Material protegido como entrada', 'não cole obras de terceiros sem permissão'],
                ['Estilo de autores', 'cuidado ao imitar obras ou artistas específicos'],
                ['Citação', 'cite fontes reais e **declare o uso de IA** quando exigido'],
                ['Direito autoral varia', 'depende do país e do caso; consulte o jurídico'],
              ],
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
          titulo: 'Roteiro: revisar um sistema quanto a ética',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva a decisão e quem é afetado',
                  texto: 'Crédito, emprego, atendimento, acesso.',
                },
                { titulo: 'Levante os dados usados', texto: 'De onde vêm? Representam quem?' },
                { titulo: 'Meça por grupo', texto: 'Taxas de aprovação, de erro e de recusa.' },
                {
                  titulo: 'Investigue desigualdades',
                  texto: 'Variáveis proxy (CEP, escola) podem codificar viés.',
                },
                { titulo: 'Garanta transparência', texto: 'Informe que há IA e como contestar.' },
                {
                  titulo: 'Defina o responsável humano',
                  texto: 'Quem revisa casos de alto impacto?',
                },
                { titulo: 'Documente', texto: 'Dados, limites, decisões e riscos.' },
                { titulo: 'Monitore continuamente', texto: 'O viés pode surgir com o tempo.' },
              ],
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['medir resultados por grupo', 'expõe desigualdades invisíveis na média'],
                ['documentar dados e limites do modelo', 'transparência e auditoria'],
                ['canal de contestação', 'direito de revisão'],
                ['responsável humano em decisões de alto impacto', 'responsabilização'],
                ['declarar uso de IA quando exigido', 'honestidade e conformidade'],
                ['diversidade nas equipes e nos testes', 'enxerga mais riscos'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Empresas estão **criando políticas de IA responsável** e **comitês de ética**. Profissionais que sabem **medir, documentar e comunicar riscos** são cada vez mais requisitados. Sobre o **trabalho**: muitas **tarefas** mudam mais do que **profissões inteiras**; a **requalificação** e o uso inteligente da IA fazem diferença.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Achar que algoritmo é neutro.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Olhar só a média** e esconder desigualdades entre grupos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar variáveis proxy** (CEP, nome) que reproduzem discriminação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Decisões de alto impacto sem humano** e sem contestação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar obras protegidas** sem permissão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não declarar o uso de IA** quando exigido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Discurso extremo** ("a IA vai acabar com todos os empregos" ou "não muda nada"): ambos ignoram a evidência.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Regulação em evolução.** No Brasil, o **PL 2338/2023** propõe regras para IA; a **União Europeia** adotou o **AI Act**. Verifique **o estágio atual**, pois os textos e os prazos mudam. Este material é educativo e não substitui orientação jurídica.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma empresa testou uma ferramenta de **triagem de currículos**. Ao medir a **taxa de aprovação por grupo**, notou **razão de 0,55** entre dois grupos. A investigação revelou que **um critério proxy** (distância de casa) **penalizava** moradores de certas regiões. Eles **removeram o critério**, **reequilibraram** e passaram a **revisar** casos com um humano.',
            },
          ],
        },
        {
          titulo: 'Por dentro: viés, justiça e governança de IA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **viés** pode surgir em várias etapas: **coleta** (amostra não representativa), **rotulagem** (preconceitos dos anotadores), **modelagem** (função objetivo que ignora grupos), **implantação** (uso em contexto diferente) e **ciclos de retroalimentação** (decisões do modelo alteram os dados futuros). Definições de **justiça** incluem **paridade demográfica**, **igualdade de oportunidades** e **calibração por grupo**, que **não podem ser todas satisfeitas** simultaneamente em geral. Ferramentas: **auditorias**, **fichas de modelo (model cards)**, **fichas de dados (datasheets)**, **testes de estresse** e **avaliações de impacto algorítmico**. **Explicabilidade** (SHAP, LIME) ajuda, mas **tem limites**. Em **IA generativa**, preocupações adicionais: **desinformação**, **deepfakes**, **uso de obras em treino** (debates jurídicos em andamento), **segurança** e **impacto ambiental** (energia e água). Sobre o **trabalho**, estudos apontam **automação de tarefas**, **aumento de produtividade** em algumas funções e **desigualdades** nos efeitos; políticas de **requalificação**, **negociação coletiva** e **transparência** influenciam os resultados. **Governança**: **políticas de uso**, **comitês**, **avaliação de fornecedores**, **gestão de incidentes de IA** e **treinamento**. Alinhe-se a referências como os **princípios da OCDE**, o **NIST AI RMF** e a **ISO/IEC 42001**, consultando sempre as versões atuais.',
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
                ['Viés', 'os dados herdam desigualdades; a IA pode amplificá-las'],
                ['Medição', 'taxas por grupo; razão de impacto'],
                ['Transparência', 'informar o uso de IA e permitir contestação'],
                ['Responsável', 'humano em decisões de alto impacto'],
                ['Autoria', 'cite fontes; declare o uso quando exigido'],
                ['Regulação', 'PL 2338 e AI Act: verifique o estágio atual'],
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
                  'O que é a razão de impacto desproporcional?',
                  'a taxa de aprovação de um grupo dividida pela de outro',
                ],
                [
                  'Por que medir resultados por grupo?',
                  'porque a média pode esconder desigualdades',
                ],
                [
                  'O que são variáveis proxy?',
                  'variáveis que substituem indiretamente características protegidas, como o CEP',
                ],
                [
                  'Por que manter um responsável humano?',
                  'para garantir revisão, contestação e responsabilização em decisões de alto impacto',
                ],
                [
                  'O que fazer quanto aos direitos autorais?',
                  'respeitar obras de terceiros, citar fontes e declarar o uso de IA quando exigido',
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
                'Próxima aula: **Projeto final: plano de adoção de IA**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
