import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sociedade.m01.a03',
  resumo:
    'TI verde: ciclo de vida, consumo de energia, kWh, data center, PUE, nuvem, lixo eletrônico, logística reversa, apagamento seguro de dados, reuso, reciclagem, vida útil',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tecnologia também gasta recursos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'É comum imaginar a tecnologia como algo "limpo" e virtual, mas ela tem **impacto físico**. Equipamentos consomem **energia** enquanto funcionam e, para serem fabricados, exigem **metais, água, energia e transporte**. Ao fim da vida útil, viram **resíduos** que, se descartados de forma errada, podem contaminar o ambiente. A **TI verde** reúne práticas para **reduzir esse impacto** ao longo de todo o ciclo de vida.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Fase do ciclo', 'Impacto principal', 'Como reduzir'],
              linhas: [
                [
                  'Fabricação',
                  'extração de recursos e energia',
                  'usar por mais tempo, comprar só o necessário',
                ],
                ['Transporte', 'emissões', 'priorizar fornecedores próximos e embalagens menores'],
                ['Uso', 'consumo de energia', 'modo economia, desligar o que não é usado'],
                ['Descarte', 'resíduos e contaminação', 'conserto, reuso, reciclagem certificada'],
              ],
              legenda: 'A fabricação costuma pesar muito no impacto total de um equipamento.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um celular usado por **dois anos** e trocado vira resíduo com metais valiosos. Usado por **cinco**, consertado e depois reciclado, o impacto por ano de uso cai bastante. Prolongar a vida útil é a atitude mais simples.',
            },
          ],
        },
        {
          titulo: 'Data centers e nuvem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Data centers** concentram milhares de servidores e consomem muita energia para **processar** e para **refrigerar**. Um indicador muito usado é o **PUE** (*Power Usage Effectiveness*): a energia total do data center dividida pela energia usada apenas pelos equipamentos de TI. Quanto mais perto de 1, mais eficiente. A **computação em nuvem** pode reduzir o desperdício ao compartilhar recursos entre muitos clientes, mas isso depende de como é usada.',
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
          titulo: 'Calculando o consumo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A energia consumida por um equipamento é medida em **quilowatt-hora (kWh)**: a **potência** em watts, multiplicada pelas **horas de uso** e dividida por 1000. Assim é possível **comparar** equipamentos e estimar o custo de mantê-los ligados.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const equipamentos = [\n  { nome: "Desktop", watts: 150, horasPorDia: 8 },\n  { nome: "Notebook", watts: 45, horasPorDia: 8 },\n];\nconst dias = 22;\nfor (const e of equipamentos) {\n  const kwh = (e.watts * e.horasPorDia * dias) / 1000;\n  console.log(e.nome + ": " + kwh.toFixed(1) + " kWh por mes");\n}',
              legenda:
                'O mesmo trabalho pode consumir **muito menos** em um equipamento mais eficiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Potência', 'Horas por dia', 'Dias', 'Consumo'],
              linhas: [
                ['100 W', '8', '30', '24 kWh'],
                ['65 W', '10', '22', '14,3 kWh'],
                ['250 W', '24', '30', '180 kWh'],
              ],
              legenda: 'Equipamentos ligados 24 horas por dia somam muito ao longo do mês.',
            },
          ],
        },
        {
          titulo: 'Lixo eletrônico e logística reversa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **lixo eletrônico** inclui computadores, celulares, baterias e cabos descartados. Contém materiais valiosos (que podem ser recuperados) e substâncias perigosas (que não devem ir para o lixo comum). No Brasil, a **logística reversa** prevê que fabricantes, importadores e comerciantes **recebam de volta** os eletroeletrônicos usados para dar a eles um destino adequado. Empresas costumam contratar **recicladoras certificadas** e exigir **certificado de destinação**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Antes de qualquer destino (doação, venda ou reciclagem), **apague os dados com segurança**. Um disco descartado sem apagamento pode expor informações pessoais e da empresa.',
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
          titulo: 'Plano de descarte responsável',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Levante',
                  texto: 'Liste os equipamentos sem uso, com modelo e número de patrimônio.',
                },
                {
                  titulo: 'Apague os dados',
                  texto: 'Use apagamento seguro ou destruição do disco.',
                },
                {
                  titulo: 'Avalie reuso',
                  texto: 'O equipamento pode ser consertado, redistribuído ou doado?',
                },
                {
                  titulo: 'Encaminhe à reciclagem',
                  texto: 'Escolha uma recicladora com certificação.',
                },
                { titulo: 'Registre', texto: 'Guarde quantidade, data, responsável e destino.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Lote de descarte: 12 computadores (FICTÍCIO)\nPasso 1: verificar se há dados (apagamento seguro)\nPasso 2: separar os que podem ser doados (5)\nPasso 3: encaminhar 7 à reciclagem com certificado\nRegistro: quantidade, data, responsável, destino',
              legenda: 'O **registro** comprova o destino correto se houver auditoria.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule o consumo mensal de um computador de **120 W** usado **9 horas por dia**, por 22 dias.',
                'Liste **quatro práticas** para reduzir o consumo de energia em um escritório.',
                'Explique por que **consertar** pode ser melhor que **trocar** um equipamento.',
                'Escreva um **procedimento de descarte** de cinco passos para uma equipe de TI.',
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
                '**Descartar no lixo comum**: metais pesados e baterias contaminam o solo e a água.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Doar ou vender sem apagar os dados**: informações pessoais podem ser recuperadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Trocar equipamentos por moda**: gera resíduos sem ganho real.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Manter equipamentos ligados sem uso**: o consumo em espera também soma.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Nem toda permanência é boa: equipamentos muito antigos podem ter **falhas de segurança** sem atualização e consumir mais. Avalie caso a caso.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a fabricação pesa tanto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Produzir um computador envolve mineração de metais, processos químicos, fabricação de componentes e transporte entre vários países. Boa parte da energia e das emissões de um equipamento ocorre **antes** de ele ser ligado pela primeira vez. Por isso, estender a vida útil de um notebook de três para seis anos pode reduzir o impacto **por ano de uso** quase pela metade, mesmo que o modelo novo seja um pouco mais eficiente no consumo. O melhor equilíbrio combina **manutenção**, **atualização de peças** e **renovação planejada**.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é TI verde?** Práticas para reduzir o impacto ambiental da tecnologia.',
                '**Como calcular kWh?** Potência em watts vezes horas, dividido por 1000.',
                '**O que é logística reversa?** O retorno dos produtos usados para destino adequado.',
                '**Por que apagar dados no descarte?** Para impedir o vazamento de informações.',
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
                'Equipes de suporte e infraestrutura cuidam do **inventário** dos ativos: quais equipamentos existem, onde estão, qual a idade e o estado. Esse controle permite planejar **renovações**, **reaproveitar** equipamentos entre áreas e descartar com segurança. Em empresas grandes, o descarte é um **processo formal**, com etiquetas, lotes, termos de responsabilidade e certificados. Quem conhece o ciclo de vida dos equipamentos contribui ao mesmo tempo para a economia, para a segurança e para o meio ambiente.',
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
                ['TI verde', 'reduzir o impacto da tecnologia em todo o ciclo de vida'],
                ['kWh', 'potência × horas ÷ 1000'],
                ['PUE', 'eficiência energética do data center'],
                ['Logística reversa', 'retorno de eletroeletrônicos usados'],
                ['Apagamento seguro', 'eliminar dados sem recuperação'],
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
                ['Onde está o maior impacto de um notebook?', 'muitas vezes na fabricação'],
                ['O que fazer antes de doar um computador?', 'apagar os dados com segurança'],
                ['Como comprovar o destino?', 'com certificado e registro'],
                ['Nuvem sempre reduz o impacto?', 'não, depende do uso'],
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
                'Próxima aula: **Ética, privacidade e LGPD**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
