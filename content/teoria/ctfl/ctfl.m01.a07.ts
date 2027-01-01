import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a07',
  resumo:
    'Gerenciamento de testes no CTFL 4.0: plano de teste, critérios de entrada e saída, estimativa, priorização, pirâmide de testes, quadrantes, riscos de projeto e de produto, monitoramento, métricas, relatório, gerenciamento de configuração, relatório de defeitos, capítulo 5 com 9 questões',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Planejar, acompanhar e comunicar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O capítulo 5 vale **9 questões** e mistura conceito com cálculo. Ele trata de **planejar** o teste, **estimar** esforço, **priorizar**, **gerenciar riscos**, **monitorar** o andamento, **relatar** e registrar **defeitos**. É o capítulo da visão gerencial, mas também interessa a quem só executa testes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Planejar testes é como planejar uma **viagem**: destino (objetivos), roteiro (abordagem), bagagem (recursos), prazo, e o que fazer se chover (riscos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conteúdo do plano', 'Pergunta'],
              linhas: [
                ['Contexto e escopo', 'o que será e o que não será testado?'],
                ['Premissas e restrições', 'que limites existem?'],
                ['Partes interessadas', 'quem precisa saber e quem decide?'],
                ['Comunicação', 'como e quando relatar?'],
                ['Riscos', 'o que pode dar errado?'],
                ['Critérios de entrada e saída', 'quando começar e quando parar?'],
                ['Orçamento e cronograma', 'quanto custa e quando fica pronto?'],
              ],
              legenda:
                'Um plano pode ser **curto**: o importante é decidir e escrever o que orienta a equipe.',
            },
          ],
        },
        {
          titulo: 'Critérios de entrada e de saída',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Critérios de entrada** definem quando o teste pode começar (ambiente pronto, build estável, requisitos revisados). **Critérios de saída** (ou definição de pronto) definem quando parar (cobertura atingida, defeitos críticos corrigidos, prazo). Sem eles, o teste nunca termina ou termina por cansaço.',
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
          titulo: 'Estimativa e priorização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Técnicas de estimativa do programa: **baseada em proporções** (usar dados de projetos anteriores), **extrapolação** (medir o início e projetar), **Delphi amplo** (especialistas estimam e discutem) e **estimativa de três pontos**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Estimativa de três pontos: (otimista + 4*provável + pessimista) / 6\nfunction tresPontos(a, m, b) {\n  return (a + 4 * m + b) / 6;\n}\nconst estimativa = tresPontos(6, 9, 18);  // dias fictícios\nconsole.log(estimativa);  // 10',
              legenda:
                'Com a=6, m=9 e b=18 o resultado é **10**. O desvio também é útil: (b − a) / 6 = **2**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Critério de priorização', 'Ideia'],
              linhas: [
                ['Baseada em risco', 'testar primeiro o que tem maior risco'],
                ['Baseada em cobertura', 'testar primeiro o que cobre mais'],
                ['Baseada em requisitos', 'seguir a prioridade dos requisitos'],
              ],
              legenda: 'Dependências técnicas podem **alterar a ordem** planejada.',
            },
          ],
        },
        {
          titulo: 'Pirâmide, quadrantes e riscos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **pirâmide de testes** recomenda **muitos** testes rápidos e baratos de componente, **menos** de integração e **poucos** de interface. Os **quadrantes de teste** classificam testes por voltados à tecnologia ou ao negócio e por apoiar o time ou criticar o produto. Quanto aos riscos, o **risco de projeto** afeta o sucesso do projeto (atraso, pessoas), e o **risco de produto** afeta a qualidade do produto (falha em função crítica). O nível de risco combina **probabilidade** e **impacto**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Risco', 'Exemplo fictício', 'Resposta típica'],
              linhas: [
                ['Projeto', 'pessoa-chave sai do time', 'plano de contingência'],
                ['Produto', 'falha no cálculo de pagamento', 'mais testes e revisão'],
              ],
              legenda: 'Risco de produto **orienta a priorização** dos testes.',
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
          titulo: 'Monitoramento e relatório',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Métricas** típicas: progresso de casos executados, defeitos achados e corrigidos, cobertura, custo e esforço. O **relatório de progresso** informa o andamento; o **relatório de conclusão** resume o resultado. O **gerenciamento de configuração** garante que testware e itens testados estejam **identificados e versionados**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'casos = {"planejados": 120, "executados": 90, "passaram": 75, "falharam": 15}\nprogresso = casos["executados"] / casos["planejados"] * 100\ntaxa_falha = casos["falharam"] / casos["executados"] * 100\nprint(round(progresso), round(taxa_falha))  # 75 17',
              legenda:
                'Números fictícios: **75%** executado e **17%** de falhas entre os executados.',
            },
          ],
        },
        {
          titulo: 'Relatório de defeitos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Identificador, título e resumo da anomalia.',
                'Data, autor, organização e ambiente.',
                'Passos para reproduzir, resultado esperado e resultado real.',
                'Gravidade, prioridade e status.',
                'Referências ao caso de teste e ao item testado.',
              ],
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule a **estimativa de três pontos** para a=4, m=8, b=18.',
                'Escreva **critérios de entrada e saída** para um teste de sistema.',
                'Classifique três riscos em **projeto** ou **produto**.',
                'Escreva um **relato de defeito** completo para um botão que não salva.',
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
          titulo: 'Armadilhas comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Confundir **risco de projeto** e **risco de produto**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Esquecer de dividir por **6** na estimativa de três pontos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Relatar defeito sem **passos de reprodução**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Gravidade** (impacto técnico) e **prioridade** (urgência de corrigir) são coisas diferentes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que gerenciar risco',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Como teste exaustivo é impossível, o risco é o que decide **onde gastar** o tempo de teste. Áreas de maior probabilidade de falha e maior impacto recebem testes mais profundos e mais cedo; as de baixo risco recebem menos. Reavaliar o risco ao longo do projeto evita ficar preso a uma análise antiga.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capítulo 5: **9 questões**, com 3 de nível K3 (aplicar).',
                'Treine **estimativa de três pontos** e leitura de relatórios.',
                'Decore os **elementos de um relato de defeito**.',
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
                'Gerentes de teste usam painéis com métricas para negociar prazo e escopo com base em dados. Um bom relato de defeito reduz idas e vindas com o desenvolvimento e mostra profissionalismo. Em vagas de testes júnior, saber escrever um relato claro vale tanto quanto conhecer técnicas. Lembre que métrica sem contexto engana: 90% executado com defeitos críticos abertos não é sinal de conclusão. Por fim, lembre que comunicar **riscos residuais** com clareza (o que não foi testado e por quê) é parte da honestidade profissional: quem decide o lançamento precisa saber o que está aceitando.',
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
                ['Plano', 'escopo, abordagem, recursos, riscos, entrada e saída'],
                ['Três pontos', '(a + 4m + b) ÷ 6'],
                ['Risco', 'probabilidade e impacto'],
                ['Pirâmide', 'muitos testes baixos e poucos de interface'],
                ['Relato de defeito', 'passos, esperado, real, gravidade'],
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
                ['Risco que atrasa o projeto?', 'de projeto'],
                ['Risco de falha em função crítica?', 'de produto'],
                ['Gerenciamento de configuração serve a quê?', 'identificar e versionar itens'],
                ['Gravidade é igual a prioridade?', 'não'],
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
                'Próxima aula: **Ferramentas e estratégia para a prova**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
