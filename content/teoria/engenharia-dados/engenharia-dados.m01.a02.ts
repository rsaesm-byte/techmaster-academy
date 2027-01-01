import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engenharia-dados.m01.a02',
  resumo:
    'Qualidade de dados: regras, campos obrigatórios, faixa de valores, duplicidade, formato, consistência, completude, unicidade, validade, relatório de qualidade, quarentena, limites de falha',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dado que não serve é pior que nenhum dado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Decisões tomadas sobre dados ruins são decisões ruins. Uma venda com valor negativo, um cliente sem identificador ou uma idade de 230 anos distorcem médias, somas e previsões. A **qualidade de dados** é o conjunto de **conferências** que garante que o dado **serve ao uso** pretendido. Cada conferência é uma **regra**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como o **controle de qualidade de uma fábrica**: cada peça passa por inspeções; as defeituosas são separadas e contadas, em vez de seguirem para o cliente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Dimensão', 'Pergunta', 'Exemplo de regra'],
              linhas: [
                ['Completude', 'falta algo obrigatório?', 'o campo e-mail não pode ser vazio'],
                ['Validade', 'o valor respeita o formato ou a faixa?', 'idade entre 0 e 120'],
                ['Unicidade', 'há duplicatas?', 'cada id aparece uma vez'],
                [
                  'Consistência',
                  'os dados combinam entre si?',
                  'data de entrega não anterior à data do pedido',
                ],
                ['Atualidade', 'o dado está recente?', 'última atualização há menos de 24 horas'],
              ],
              legenda:
                'Regras pertencem ao **negócio**: quem conhece o dado ajuda a definir o que é válido.',
            },
          ],
        },
        {
          titulo: 'Não esconda problemas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um bom pipeline **não esconde** os dados ruins: ele **conta** quantos registros falharam em cada regra e **avisa**. A equipe decide o que fazer: corrigir na origem, ajustar a regra ou aceitar o risco de forma consciente.',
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
          titulo: 'Regras básicas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'registros = [\n    {"id": 1, "idade": 30, "email": "a@x.com"},\n    {"id": 2, "idade": 130, "email": "b@x.com"},\n    {"id": 2, "idade": 25, "email": ""},\n]\nfalhas = {"obrigatorio": 0, "faixa": 0, "duplicado": 0}\nvistos = set()\nfor r in registros:\n    if not r["email"]:\n        falhas["obrigatorio"] += 1\n    if not 0 <= r["idade"] <= 120:\n        falhas["faixa"] += 1\n    if r["id"] in vistos:\n        falhas["duplicado"] += 1\n    vistos.add(r["id"])\nprint(falhas)',
              legenda:
                'Resultado: **1 falha em cada regra**. Um mesmo registro pode falhar em mais de uma regra.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Tipo', 'Se falhar'],
              linhas: [
                ['e-mail vazio', 'obrigatório', 'rejeitar ou corrigir na origem'],
                ['idade fora de 0 a 120', 'faixa', 'quarentena e revisão'],
                ['id repetido', 'unicidade', 'manter o mais recente ou investigar'],
              ],
              legenda:
                'A resposta a cada falha deve estar **definida antes**, não improvisada no dia.',
            },
          ],
        },
        {
          titulo: 'O que fazer com o dado ruim',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando usar', 'Cuidado'],
              linhas: [
                ['Rejeitar', 'o dado é inutilizável', 'registrar o motivo'],
                ['Quarentena', 'precisa de análise humana', 'alguém precisa olhar a fila'],
                [
                  'Corrigir automaticamente',
                  'a correção é óbvia e segura',
                  'registrar o que foi alterado',
                ],
                ['Aceitar com alerta', 'o impacto é pequeno', 'revisar periodicamente'],
              ],
              legenda: 'Jamais corrija em silêncio: a transformação precisa ser **rastreável**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Defina **limites de falha**: se mais de 5% dos registros falham em uma regra, **interrompa** a carga e avise. Uma porcentagem alta costuma indicar problema na origem, não nos dados individuais.',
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
          titulo: 'Criando um relatório de qualidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as regras',
                  texto: 'Com o negócio: obrigatório, faixa, formato, unicidade.',
                },
                { titulo: 'Aplique a cada registro', texto: 'Conte as falhas por regra.' },
                {
                  titulo: 'Calcule percentuais',
                  texto: 'Falhas divididas pelo total de registros.',
                },
                {
                  titulo: 'Decida a ação',
                  texto: 'Rejeitar, quarentena, corrigir ou interromper.',
                },
                { titulo: 'Publique o resultado', texto: 'Um resumo que a equipe consiga ler.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def relatorio(total, falhas):\n    linhas = []\n    for regra, n in falhas.items():\n        pct = round(100 * n / total, 1) if total else 0\n        linhas.append(regra + ": " + str(n) + " (" + str(pct) + "%)")\n    return linhas\n\nprint(relatorio(3, {"obrigatorio": 1, "faixa": 1, "duplicado": 1}))',
              legenda:
                'Mostrar **contagem e percentual** ajuda a priorizar o que corrigir primeiro.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva **cinco regras** de qualidade para uma tabela de clientes.',
                'Explique a diferença entre **completude** e **validade**.',
                'Decida o que fazer (rejeitar, quarentena ou corrigir) para **três tipos** de erro.',
                'Defina um **limite de falha** para uma carga diária e justifique.',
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
                '**Regras demais, apertadas demais**: rejeitam dados legítimos e criam retrabalho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras de menos**: o dado ruim chega ao relatório e ninguém percebe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Corrigir sem registrar**: impossível explicar por que um número mudou.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tratar a qualidade como uma etapa única**: os dados e as regras mudam com o tempo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Valores "plausíveis, mas errados" (como uma venda de 100 em vez de 10) **não são pegos** por regras simples. Compare com médias históricas e revise os casos extremos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: qualidade como processo contínuo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A qualidade de dados é um **processo**, não um projeto. Organizações maduras definem **donos dos dados** (quem responde pelo significado e pela correção), **catálogos** que documentam as colunas e **indicadores** de qualidade acompanhados ao longo do tempo. Ferramentas especializadas permitem declarar regras e executá-las automaticamente em cada carga. O mais importante é que a qualidade seja **visível**: um painel que mostra a evolução das falhas leva a **conversas** com as áreas que geram os dados e reduz o problema na origem.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é qualidade de dados?** Adequação do dado ao uso, verificada por regras.',
                '**Cite dimensões.** Completude, validade, unicidade, consistência e atualidade.',
                '**O que é quarentena?** Separar registros suspeitos para análise.',
                '**Por que contar as falhas?** Para tornar os problemas visíveis e priorizáveis.',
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
                'Em projetos reais, muitas falhas nascem de **processos humanos**: campos livres sem padrão, cadastros feitos com pressa, sistemas que não validam na entrada. Por isso a melhor correção costuma estar **na origem**, com validações nos formulários e treinamento. Quem atua em suporte conhece bem esses problemas e pode ajudar a engenharia de dados a entender **por que** certos erros aparecem e **onde** eles se repetem.',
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
                ['Qualidade de dados', 'conferir se o dado serve ao uso'],
                ['Regras', 'obrigatório, faixa, formato, unicidade, consistência'],
                ['Quarentena', 'separar suspeitos para análise'],
                ['Limite de falha', 'interromper a carga se falhar demais'],
                ['Rastreabilidade', 'registrar toda correção'],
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
                ['Um registro pode violar várias regras?', 'sim'],
                ['O que fazer com falha alta?', 'interromper e investigar a origem'],
                ['Onde corrigir melhor?', 'na origem'],
                ['Dado plausível porém errado?', 'exige comparação com o histórico'],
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
                'Próxima aula: **Formatos e particionamento de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
