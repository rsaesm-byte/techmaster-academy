import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m01.a03',
  resumo:
    'Testes automatizados: pirâmide de testes, unitários, integração e ponta a ponta, TDD, asserções, mocks, cobertura, pytest, testes de regressão, testes flaky e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Código que testa código',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **teste automatizado** é um programa que executa outro programa com entradas conhecidas e **confere o resultado esperado**. Roda em segundos, quantas vezes for preciso, e avisa na hora se uma mudança quebrou algo que funcionava. Isso troca o medo de mexer no código por **confiança**: com bons testes, você refatora, atualiza bibliotecas e adiciona recursos sabendo que, se algo se perder, o teste acusa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Testes são como a **lista de checagem de um piloto**: antes de cada decolagem, itens fixos são verificados rapidamente. Não impedem todos os problemas, mas pegam os esquecimentos previsíveis antes de ficarem caros.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'O que testa', 'Velocidade', 'Quantidade ideal'],
              linhas: [
                ['Unitário', 'uma função ou classe isolada', 'milissegundos', '**muitos**'],
                ['Integração', 'várias peças juntas (código + banco, API)', 'segundos', 'alguns'],
                [
                  'Ponta a ponta (E2E)',
                  'o sistema pela interface, como o usuário',
                  'dezenas de segundos',
                  '**poucos**, nos fluxos críticos',
                ],
              ],
              legenda:
                'É a **pirâmide de testes**: base larga de testes rápidos e topo estreito de testes lentos e caros.',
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
          titulo: 'Um teste unitário com pytest',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# calculo.py\ndef desconto(preco, percentual):\n    if not 0 <= percentual <= 100:\n        raise ValueError("percentual deve estar entre 0 e 100")\n    return round(preco * (1 - percentual / 100), 2)\n\n\n# test_calculo.py\nimport pytest\nfrom calculo import desconto\n\ndef test_desconto_comum():\n    assert desconto(200, 10) == 180.00\n\ndef test_desconto_zero_mantem_preco():\n    assert desconto(99.9, 0) == 99.9\n\ndef test_percentual_invalido():\n    with pytest.raises(ValueError):\n        desconto(100, 150)\n\n@pytest.mark.parametrize("preco,pct,esperado", [(100, 50, 50), (80, 25, 60), (10, 100, 0)])\ndef test_varios_casos(preco, pct, esperado):\n    assert desconto(preco, pct) == esperado',
              legenda:
                'Rode com `pytest`. Cada função `test_*` é um caso; `parametrize` repete o teste com várias entradas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Padrão', 'Significado'],
              linhas: [
                ['Arrange', 'prepare os dados e o cenário'],
                ['Act', 'execute a ação testada'],
                ['Assert', 'confira o resultado'],
              ],
              legenda: 'Organize todo teste em Preparar, Agir e Verificar (AAA).',
            },
          ],
        },
        {
          titulo: 'TDD: testes primeiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Vermelho',
                  texto:
                    'Escreva um teste para o comportamento desejado; ele falha (não existe ainda).',
                },
                { titulo: 'Verde', texto: 'Escreva o código mais simples que faz o teste passar.' },
                { titulo: 'Refatore', texto: 'Melhore o código mantendo os testes verdes.' },
                {
                  titulo: 'Repita',
                  texto: 'Cada ciclo leva minutos e acrescenta um pedaço de comportamento.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O TDD força a pensar em **como o código será usado** antes de escrevê-lo, o que costuma gerar interfaces mais simples e código mais fácil de testar.',
            },
          ],
        },
        {
          titulo: 'Dublês de teste: mocks e fakes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'O que é', 'Exemplo'],
              linhas: [
                [
                  'Stub',
                  'devolve respostas prontas',
                  'banco falso que sempre retorna a mesma lista',
                ],
                [
                  'Mock',
                  'verifica se foi chamado do jeito esperado',
                  'conferir que o e-mail foi "enviado" uma vez',
                ],
                [
                  'Fake',
                  'implementação simples e funcional',
                  'banco em memória no lugar do SQL Server',
                ],
                ['Spy', 'observa chamadas reais', 'registra quantas vezes a função rodou'],
              ],
              legenda:
                'Dublês isolam o código de dependências lentas ou perigosas (rede, e-mail, pagamento, relógio).',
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
          titulo: 'Testando com dublê',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from unittest.mock import Mock\n\ndef avisar_chamado_fechado(chamado, notificador):\n    if chamado["status"] == "fechado":\n        notificador.enviar(chamado["solicitante"], f"Chamado {chamado[\'id\']} fechado")\n        return True\n    return False\n\ndef test_avisa_quando_fechado():\n    notificador = Mock()\n    ok = avisar_chamado_fechado({"id": 7, "status": "fechado", "solicitante": "ana"}, notificador)\n    assert ok is True\n    notificador.enviar.assert_called_once_with("ana", "Chamado 7 fechado")\n\ndef test_nao_avisa_quando_aberto():\n    notificador = Mock()\n    assert avisar_chamado_fechado({"id": 8, "status": "aberto", "solicitante": "bia"}, notificador) is False\n    notificador.enviar.assert_not_called()',
              legenda: 'O teste não envia e-mail de verdade: usa um `Mock` e confere a chamada.',
            },
          ],
        },
        {
          titulo: 'O que testar primeiro',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prioridade', 'Alvo', 'Por quê'],
              linhas: [
                ['alta', 'regras de negócio e cálculos', 'o erro custa dinheiro ou dados'],
                [
                  'alta',
                  'casos de borda (zero, vazio, limite, nulo)',
                  'onde costumam estar os bugs',
                ],
                [
                  'alta',
                  'cada bug corrigido (**teste de regressão**)',
                  'garante que ele não volta',
                ],
                ['média', 'integrações (banco, API)', 'falham de modos que o unitário não vê'],
                ['baixa', 'código trivial (getters)', 'pouco retorno'],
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
                'Equipes sérias não aceitam alteração sem testes passando: o pipeline de integração contínua roda todos os testes a cada envio e **bloqueia** o merge se algum falhar. Para quem escreve automações, mesmo alguns testes das funções mais críticas (cálculos, tratamento de planilhas, regras de negócio) evitam o clássico "mudei uma coisa e quebrou outra". Na hora de corrigir um bug, o hábito de **primeiro escrever um teste que o reproduz** é uma das práticas mais valiosas que existem.',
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
                '**Testar a implementação, e não o comportamento:** o teste quebra a cada refatoração, mesmo com o resultado certo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testes que dependem uns dos outros ou da ordem de execução.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Testes "flaky" (instáveis):** passam e falham sem mudar o código (dependem de horário, rede ou aleatoriedade). Corrija ou isole; senão ninguém mais confia no resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perseguir 100% de cobertura** como meta: cobertura mostra o que **não** foi testado, mas não garante que o testado foi verificado de verdade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mocks demais:** o teste passa, mas o sistema real quebra, pois nada foi realmente integrado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Testes que acessam dados reais** (banco de produção, e-mail real) são perigosos. Use ambientes de teste e dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um script calculava prazos de SLA em horas úteis e, um dia, passou a errar em feriados. A correção veio junto de testes com datas de feriado, fim de semana, virada de ano e horário fora do expediente. Meses depois, uma alteração para suportar um novo calendário fez o teste do feriado falhar na mesma hora, antes de o script ir ao ar, evitando que relatórios errados chegassem à diretoria. O teste de regressão se pagou muitas vezes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: cobertura e testes de mutação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **cobertura** conta quais linhas ou ramos do código foram executados pelos testes. Um teste pode executar uma linha sem conferir nada sobre ela (sem `assert`), e a cobertura ficará alta, mas a proteção será falsa. Os **testes de mutação** atacam isso: a ferramenta altera o código de propósito (troca `>` por `>=`, remove uma linha) e roda os testes; se **nenhum falha**, aquele "mutante" sobreviveu, mostrando que os testes não detectam aquela mudança. É uma medida mais honesta da qualidade da suíte, embora mais lenta.',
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
                ['Pirâmide', 'muitos unitários, poucos E2E'],
                ['AAA', 'preparar, agir, verificar'],
                ['TDD', 'vermelho, verde, refatorar'],
                ['Dublês', 'mock, stub, fake'],
                ['Regressão', 'um teste para cada bug corrigido'],
                ['Cuidado', 'testes instáveis e cobertura como meta'],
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
                  'O que é um teste unitário?',
                  'testa uma unidade de código isolada, de forma rápida',
                ],
                ['Qual o ciclo do TDD?', 'vermelho, verde, refatorar'],
                ['Para que servem os mocks?', 'isolar dependências e verificar chamadas'],
                ['O que é um teste flaky?', 'um teste instável, que falha sem mudança no código'],
                [
                  'Por que escrever um teste ao corrigir um bug?',
                  'para garantir que ele não volte',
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
                'Próxima aula: **Requisitos e histórias de usuário**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
