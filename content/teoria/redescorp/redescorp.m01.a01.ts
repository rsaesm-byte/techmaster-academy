import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m01.a01',
  resumo:
    'Cabeamento de par trançado: UTP e STP, categorias Cat5e Cat6 Cat6a, T568A e T568B, cabo direto e crossover, RJ45, patch panel, keystone, limite de 100 metros, crimpagem, teste de cabeamento, NEXT, atenuação, interferência, PoE, organização de rack.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O caminho físico de tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **par trançado** (UTP sem blindagem, STP/FTP com blindagem) liga computadores, telefones IP, impressoras e access points ao **switch**. Os fios ficam **trançados em pares** para que a **interferência** que atinge um fio atinja o outro igualmente e seja cancelada. Antes de qualquer configuração de rede, **existe um cabo**: uma boa parte dos problemas de "internet" nasce na **camada física**, e quem sabe reconhecê-los **economiza horas** de diagnóstico.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no cabo como uma **estrada**. O tipo de pista (categoria) define a **velocidade máxima**; os buracos (mau contato, crimpagem ruim) causam **solavancos** (perda de pacotes); e o trânsito ao lado (cabos de energia, motores) pode **atrapalhar** (interferência). Uma estrada boa com um carro excelente ainda é limitada pelo **pior trecho**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Velocidade típica', 'Observação'],
              linhas: [
                ['Cat5e', 'até 1 Gbps', 'comum em instalações antigas e básicas'],
                [
                  'Cat6',
                  '1 Gbps (10 Gbps só em distâncias curtas)',
                  'padrão de muitas instalações atuais',
                ],
                ['Cat6a', '10 Gbps até 100 m', 'escritórios novos e uplinks de APs'],
                [
                  'Cat7/Cat8',
                  'usos específicos (datacenter)',
                  'distâncias curtas, conectores próprios',
                ],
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
          titulo: 'Padrões, limites e componentes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os padrões **T568A** e **T568B** definem a **ordem dos fios** no conector RJ45. Um cabo **direto** usa o **mesmo padrão nas duas pontas** e é o que se usa hoje; o **crossover** (A de um lado, B do outro) era necessário entre equipamentos iguais, mas a maioria das portas modernas tem **Auto-MDIX** e se ajusta sozinha. O importante é **manter um único padrão** na instalação (o mais usado é o T568B) para evitar confusão.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função', 'Cuidado'],
              linhas: [
                [
                  'Cordão (patch cord)',
                  'liga o equipamento à tomada e o patch panel ao switch',
                  'trocar é o teste mais barato',
                ],
                [
                  'Tomada/keystone',
                  'ponto de conexão na parede',
                  'conexão mal feita causa falhas intermitentes',
                ],
                [
                  'Cabeamento horizontal (fixo)',
                  'vai do patch panel à tomada',
                  '**até 90 m** fixos + cordões, **100 m** no total',
                ],
                ['Patch panel', 'organiza e identifica os pontos no rack', 'etiquetar cada porta'],
                ['Switch de acesso', 'recebe os pontos dos usuários', 'porta e VLAN corretas'],
                ['Canaletas/eletrodutos', 'proteção e organização', 'separar de cabos de energia'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O limite de **100 metros** vale para o **canal completo** (cordões + cabo fixo). Passar disso causa **atenuação** e **erros**, e a conexão pode negociar velocidade menor ou falhar de forma intermitente.',
            },
          ],
        },
        {
          titulo: 'Problemas físicos comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Teste simples'],
              linhas: [
                [
                  'Sem link (LED apagado)',
                  'cabo rompido, conector, porta desligada',
                  'trocar o cordão, testar outra tomada',
                ],
                [
                  'Link em 100 Mbps em vez de 1 Gbps',
                  'par com mau contato, cabo de baixa categoria, crimpagem ruim',
                  'testador de cabos; refazer a terminação',
                ],
                [
                  'Quedas intermitentes',
                  'conector frouxo, cabo dobrado ou esmagado',
                  'mexer no cabo e ver se oscila (com cuidado)',
                ],
                [
                  'Lentidão e erros (CRC)',
                  'interferência, atenuação, cabo longo demais',
                  'ver contadores da porta; certificar o cabo',
                ],
                [
                  'Só alguns pontos falham',
                  'trecho comum danificado, patch panel',
                  'comparar com pontos vizinhos',
                ],
                ['Falha após obra', 'cabo cortado, dobrado ou arrancado', 'inspecionar o trajeto'],
              ],
            },
          ],
        },
        {
          titulo: 'Teste e certificação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **testador simples** verifica a **continuidade** e a **ordem dos pares** (detecta fios invertidos, abertos ou em curto). Um **certificador** mede parâmetros como **comprimento**, **atenuação**, **NEXT** (interferência entre pares) e **perda de retorno**, e emite um relatório **aprova/reprova** conforme a categoria. Em obras novas, o **laudo de certificação** é a prova de que o cabeamento atende o padrão.',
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
          titulo: 'Roteiro: "o ponto de rede não funciona"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o equipamento',
                  texto: 'Placa de rede ativa? LED de link? Wi-Fi desligado não conta.',
                },
                {
                  titulo: 'Troque o cordão do usuário',
                  texto: 'É a causa mais barata e frequente.',
                },
                {
                  titulo: 'Teste outro equipamento na mesma tomada',
                  texto: 'Separa o problema do dispositivo do problema do ponto.',
                },
                {
                  titulo: 'Teste o ponto em outra tomada',
                  texto: 'Se funciona, o trecho fixo é suspeito.',
                },
                {
                  titulo: 'Veja o patch panel e o cordão do rack',
                  texto: 'Conectores soltos, porta errada.',
                },
                {
                  titulo: 'Veja a porta do switch',
                  texto: 'Link, velocidade, VLAN, erros (próxima aula).',
                },
                { titulo: 'Compare com os vizinhos', texto: 'Outros pontos do andar funcionam?' },
                {
                  titulo: 'Escale ao técnico de campo com o que testou',
                  texto: 'Ponto, andar, o que foi trocado e o resultado.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Raciocínio sobre distância (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Conferir se um canal respeita o limite de 100 m (dados FICTÍCIOS)\ncabo_fixo_m = 86\ncordao_usuario_m = 5\ncordao_rack_m = 3\n\ntotal = cabo_fixo_m + cordao_usuario_m + cordao_rack_m\nprint(f"Canal total: {total} m")\nif cabo_fixo_m > 90:\n    print("Cabo fixo acima de 90 m: fora do padrão")\nif total > 100:\n    print("Canal acima de 100 m: risco de erros e link instável")\nelse:\n    print("Dentro do limite de distância")',
              legenda:
                'O **limite** de distância é uma das primeiras coisas a checar em pontos "distantes" que falham. Valores fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de instalação e organização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Padrão único (T568B) em toda a instalação', 'evita confusão'],
                ['Raio de curvatura respeitado, sem esmagar ou esticar', 'preserva os pares'],
                ['Organização e etiquetas no rack e nas tomadas', 'diagnóstico rápido'],
                ['Separar de cabos de energia', 'reduz interferência'],
                ['Certificar os pontos novos e guardar o laudo', 'comprova a qualidade'],
                [
                  'Categoria adequada à necessidade (Cat6a para APs de alta velocidade)',
                  'evita refazer',
                ],
                ['Cordões de qualidade e do comprimento certo', 'menos falhas e rack limpo'],
                ['Documentar o mapa de pontos', 'saber o que liga a quê'],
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
                'Técnicos que **resolvem o ponto de rede em poucos minutos** com um roteiro de eliminação são muito valorizados. E quem entende cabeamento **fala a língua do time de campo**, o que agiliza o escalonamento e evita idas desnecessárias ao local.',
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
              texto: '**Emendar cabo de rede** ou usar "joelhos" improvisados: degrada o sinal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Passar do limite de 100 m** e culpar o switch.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar padrões T568A/B** na mesma instalação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esmagar ou dobrar** cabos ao fechar canaletas e racks.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cabos de rede colados a cabos de energia** por longos trechos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cordões baratos e sem certificação** em links importantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desconectar cabos sem identificar**, o que causa "queda misteriosa".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mexer em racks e cabos pode derrubar vários usuários de uma vez.** Desconecte apenas o que identificou, avise quem for afetado e fotografe antes de reorganizar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Vários pontos de uma sala ficavam **lentos** e com quedas. O switch estava bem e os cordões foram trocados sem efeito. Ao medir, um **trecho do cabo fixo** tinha sido **esmagado pela tampa da canaleta** durante uma reforma. A **certificação** reprovou o ponto por **NEXT** e o trecho foi **refeito**. O problema era **físico**, e ficaria horas em "rede lenta" sem o roteiro de eliminação.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que trançar e o que é NEXT',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada par transmite um sinal **diferencial** (um fio com o sinal e o outro com o sinal invertido); o receptor subtrai os dois, **anulando o ruído comum** que atinge ambos. O **trançamento** mantém os fios **igualmente expostos** ao ruído externo e **reduz a diafonia** entre pares. A **diafonia** (*crosstalk*, ou **NEXT** quando medida na ponta próxima) é o sinal de um par vazando para o outro; um **destrançamento** excessivo no conector aumenta o NEXT, por isso se **destrança o mínimo** ao crimpar. Em **Gigabit Ethernet**, os **quatro pares** transmitem em **ambos os sentidos** ao mesmo tempo, usando cancelamento de eco; em 100 Mbps apenas dois pares são usados, o que explica por que um par ruim pode derrubar um link para **100 Mbps** em vez de cair de vez. O **PoE** (alimentação pelo cabo) aquece o cabo em feixes grandes e exige categoria e bitola adequadas. **Blindagem** só funciona com **aterramento correto**; mal aterrada, pode piorar. Consulte os padrões (ANSI/TIA, ISO) e o projeto da instalação.',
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
                ['Categorias', 'Cat5e 1G; Cat6 1G (10G curto); Cat6a 10G até 100 m'],
                ['Limite', '100 m de canal (90 m fixos)'],
                ['Padrão', 'um único: T568B é o mais comum'],
                ['Teste', 'trocar cordão, tomada, equipamento; certificar'],
                ['Sintomas', 'sem link, 100 Mbps, intermitência, CRC'],
                ['Cuidado', 'não esmagar, não emendar, etiquetar'],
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
                  'Qual o limite de distância de um canal de par trançado?',
                  '100 metros, sendo até 90 metros de cabo fixo',
                ],
                [
                  'Por que os fios são trançados?',
                  'para que a interferência atinja os dois fios de um par e seja cancelada',
                ],
                ['O que é NEXT?', 'a diafonia entre pares medida na ponta próxima'],
                [
                  'Qual o primeiro teste barato num ponto sem link?',
                  'trocar o cordão de rede do usuário',
                ],
                [
                  'Por que manter um único padrão de crimpagem?',
                  'para evitar confusão e erros de ligação na instalação',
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
                'Próxima aula: **Fibra óptica, SFP e PoE**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
