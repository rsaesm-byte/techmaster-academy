import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m01.a02',
  resumo:
    'Fibra óptica, SFP e PoE: monomodo OS2, multimodo OM3 OM4, conectores LC SC ST, polaridade Tx Rx, transceptores SFP SFP+ QSFP, comprimento de onda, compatibilidade, limpeza, potência óptica DOM, PoE 802.3af at bt, orçamento de potência, classes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Luz em vez de eletricidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **fibra óptica** transmite **pulsos de luz** por um fio de vidro. Suporta **distâncias e velocidades maiores** que o cobre, é **imune a interferência eletromagnética** e não conduz eletricidade. É a base de **uplinks entre switches**, **interligação de prédios**, **datacenters** e dos **links das operadoras**. O **SFP** é o **módulo encaixável** no switch que converte o sinal elétrico em luz e define o **tipo de fibra e a velocidade**. O **PoE** (Power over Ethernet) é o outro recurso que você precisa dominar: alimenta **APs, câmeras e telefones IP** pelo próprio cabo de rede.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A fibra é uma **mangueira de luz**: quanto **mais fina** (monomodo), a luz viaja **reta e longe**; quanto **mais larga** (multimodo), a luz **quica** e perde força antes, mas o custo é menor. O SFP é o **"bocal"** que se encaixa na mangueira: precisa ser do **tipo certo** e do **mesmo modelo nas duas pontas**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de fibra', 'Alcance típico', 'Uso'],
              linhas: [
                [
                  'Multimodo OM3/OM4',
                  'centenas de metros (varia com a velocidade)',
                  'dentro do prédio e do datacenter; mais barata',
                ],
                ['Monomodo OS2', 'quilômetros', 'entre prédios, campus e operadoras'],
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
          titulo: 'Conectores, polaridade e módulos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Detalhe', 'Cuidado'],
              linhas: [
                [
                  'Conectores',
                  '**LC** (o mais comum em SFP), **SC**, **ST**',
                  'adaptar com cordões de conversão adequados',
                ],
                [
                  'Polaridade',
                  'o **Tx** de um lado liga ao **Rx** do outro',
                  'par invertido = sem link; inverter o par resolve',
                ],
                [
                  'SFP / SFP+ / QSFP',
                  '1G / 10G / 40G-100G',
                  'porta e módulo precisam ser compatíveis',
                ],
                [
                  'Comprimento de onda',
                  '850 nm (multimodo), 1310/1550 nm (monomodo)',
                  '**as duas pontas** devem combinar',
                ],
                [
                  'Alcance do módulo',
                  'SR (curto), LR (longo), ER (extra longo)',
                  'escolher conforme a distância real',
                ],
                [
                  'DOM',
                  'monitora potência, temperatura e tensão do módulo',
                  'útil para diagnosticar',
                ],
              ],
              legenda:
                'Um módulo **multimodo** em uma fibra **monomodo** (ou o contrário) **não funciona bem**, e módulos de **comprimentos de onda diferentes** não se entendem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Alguns equipamentos só aceitam **módulos do próprio fabricante** (ou geram alerta). Consulte a lista de compatibilidade e a política da organização antes de usar módulos de terceiros.',
            },
          ],
        },
        {
          titulo: 'Limpeza e manuseio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **sujeira** é a causa mais comum de falhas em fibra: uma poeira no conector **bloqueia a luz**. Use **tampas** sempre que desconectar e **ferramentas de limpeza** apropriadas (lenços, canetas de limpeza), **nunca** o dedo ou a boca. **Nunca olhe** diretamente para um conector ou SFP **energizado**: o laser **pode causar lesão ocular**, mesmo invisível. Evite **curvas fechadas** (podem quebrar o vidro ou perder luz).',
            },
          ],
        },
        {
          titulo: 'PoE: alimentação pelo cabo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Padrão', 'Potência na porta (aprox.)', 'Usos típicos'],
              linhas: [
                ['802.3af (PoE)', 'até cerca de 15 W', 'telefones IP, APs simples'],
                ['802.3at (PoE+)', 'até cerca de 30 W', 'APs, câmeras'],
                [
                  '802.3bt (PoE++)',
                  'até cerca de 60-90 W',
                  'APs de alto desempenho, câmeras PTZ, displays',
                ],
              ],
              legenda:
                'O switch tem um **orçamento total de potência** (*PoE budget*). Somar o consumo dos dispositivos evita **portas que desligam** por falta de potência.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Orçamento PoE de um switch (dados FICTÍCIOS)\norcamento_w = 370          # potência total reservada para PoE no switch\ndispositivos = [("AP-sala-1", 25), ("AP-sala-2", 25), ("AP-corredor", 30),\n                ("telefones (10 x 6 W)", 60), ("camera-1", 15), ("camera-2", 15)]\n\nconsumo = sum(w for _, w in dispositivos)\nfolga = orcamento_w - consumo\nprint(f"Consumo: {consumo} W | Orçamento: {orcamento_w} W | Folga: {folga} W")\nprint("Atenção: folga pequena" if folga < 0.2 * orcamento_w else "Folga confortável")',
              legenda:
                'Conferir o **orçamento PoE** ao adicionar APs e câmeras evita quedas por falta de potência. Valores fictícios; use os dados reais do datasheet.',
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
          titulo: 'Roteiro: "o uplink de fibra não sobe"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o estado dos dois lados',
                  texto: 'Link, LED, estado da porta; o problema é de um lado só?',
                },
                {
                  titulo: 'Confira os módulos',
                  texto: 'Mesmo tipo e comprimento de onda nos dois lados? Compatível com a porta?',
                },
                {
                  titulo: 'Confira o tipo de fibra',
                  texto: 'Multimodo com multimodo, monomodo com monomodo.',
                },
                {
                  titulo: 'Inverta o par (polaridade)',
                  texto: 'Tx↔Rx: erro frequente em instalação nova.',
                },
                {
                  titulo: 'Limpe os conectores',
                  texto: 'Com ferramentas adequadas e sem olhar para a luz.',
                },
                {
                  titulo: 'Leia o DOM do módulo',
                  texto: 'Potência de transmissão/recepção dentro da faixa?',
                },
                { titulo: 'Troque o cordão de fibra e o módulo', texto: 'Uma peça por vez.' },
                {
                  titulo: 'Escale com dados',
                  texto: 'Módulos, modelos, leituras de potência e o que foi trocado.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interpretando leituras ópticas (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Leitura FICTÍCIA do DOM do módulo no uplink:\n  Tx Power:   -2.1 dBm   (faixa do módulo: -8 a 0 dBm)   OK\n  Rx Power:  -19.5 dBm   (faixa do módulo: -14 a -1 dBm) FORA (muito baixo)\n  Temperatura: 41 C      OK\n\nLeitura:\n  - O transmissor local está bom; o recebimento está muito fraco.\n  - Suspeitas: conector sujo, fibra dobrada/esmagada, emenda ruim, distância/atenuação acima do previsto.\n  - Ações: limpar conectores, inspecionar o trajeto, testar com cordão curto e medir com OTDR ou power meter (campo).',
              legenda:
                'Os números do **DOM** indicam **qual lado** tem problema e se é **perda no caminho** ou falha do módulo.',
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
                ['Tampas nos conectores e portas', 'evitam poeira'],
                ['Limpeza antes de conectar', 'maior causa de falhas'],
                ['Etiquetar fibras e pares (Tx/Rx)', 'evita inversão'],
                ['Documentar modelo de módulo e distância', 'reposição e diagnóstico'],
                ['Guardar sobressalentes compatíveis', 'reparo rápido'],
                ['Somar o orçamento PoE antes de adicionar APs e câmeras', 'evitar quedas'],
                ['Respeitar o raio de curvatura', 'preserva a fibra'],
                ['Segurança do laser', 'nunca olhar para conectores energizados'],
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
                'Fibra e PoE aparecem em **uplinks, prédios, APs e câmeras**. Quem entende **compatibilidade de módulos, polaridade, limpeza e orçamento de PoE** evita idas ao campo e compras erradas, e **comunica melhor** com fornecedores e operadoras.',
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
              texto: '**Olhar para o conector de fibra energizado.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Módulos incompatíveis** entre si (tipo de fibra, comprimento de onda ou velocidade).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conector sujo** ou tocado com os dedos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Curvas fechadas** e fibra esmagada em canaletas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tx ligado a Tx** (polaridade invertida).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exceder o orçamento PoE** e desligar portas importantes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar switch não PoE** e acreditar que o AP "estragou".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança primeiro.** Laser invisível pode ferir a visão. Desligue ou use equipamentos de proteção e **nunca inspecione conectores energizados a olho nu**. Em PoE, cuidado com equipamentos não padronizados, que podem queimar dispositivos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **uplink** entre dois prédios caiu após uma obra. Os módulos estavam ok, mas o **Rx** estava em **-22 dBm**. A equipe **limpou** os conectores (sem efeito) e descobriu que um **cordão de manobra** tinha sido **pisado e dobrado** em uma caixa. Trocado o cordão, a leitura voltou a **-6 dBm** e o link subiu. **Medir** (DOM) apontou o caminho: sem a leitura, trocariam os módulos sem resultado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: modos, dispersão e orçamento de potência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em fibras **multimodo**, vários **modos** (caminhos) de luz se propagam e chegam em momentos ligeiramente diferentes, o que causa **dispersão modal** e limita a distância conforme a velocidade sobe. **OM3/OM4** otimizam a fibra para **lasers VCSEL a 850 nm**. Em **monomodo**, só um modo se propaga, com **núcleo muito fino** (cerca de 9 micrômetros), permitindo dezenas de quilômetros. O **orçamento de potência óptica** soma as **perdas** (atenuação por km, conectores, emendas) e compara com a **sensibilidade do receptor**: se a perda passa da **margem**, o link falha. O **OTDR** mede o **perfil da fibra** e localiza **quebras e emendas** pela reflexão. Módulos **BiDi** usam **uma só fibra** com dois comprimentos de onda; **CWDM/DWDM** multiplicam canais numa fibra. No **PoE**, o switch (**PSE**) **detecta** o dispositivo (**PD**), classifica e só então energiza, o que evita queimar equipamentos não PoE; a **classe** informa o consumo máximo. Consulte os datasheets para limites reais.',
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
                ['Fibra', 'multimodo (perto, barata) x monomodo (longe)'],
                ['SFP', 'módulo; tipo, velocidade e comprimento de onda devem combinar'],
                ['Polaridade', 'Tx ↔ Rx'],
                ['Limpeza', 'maior causa de falhas; nunca olhar para o laser'],
                ['DOM', 'leituras de potência, temperatura e tensão'],
                ['PoE', 'af/at/bt; respeitar o orçamento do switch'],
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
                  'Qual a diferença entre fibra multimodo e monomodo?',
                  'a multimodo alcança menores distâncias e é mais barata; a monomodo alcança quilômetros',
                ],
                [
                  'Por que o comprimento de onda dos módulos deve combinar?',
                  'porque módulos de comprimentos diferentes não se entendem',
                ],
                ['Qual a maior causa de falhas em fibra?', 'a sujeira nos conectores'],
                [
                  'O que é o orçamento PoE?',
                  'a potência total que o switch pode fornecer aos dispositivos alimentados',
                ],
                [
                  'Por que nunca olhar para um conector de fibra energizado?',
                  'porque o laser invisível pode causar lesão ocular',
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
                'Próxima aula: **Switches: MAC, STP e agregação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
